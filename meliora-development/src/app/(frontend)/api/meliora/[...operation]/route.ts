import { APIError, AuthenticationError, type Where } from 'payload'
import QRCode from 'qrcode'
import { getLabPayload, labAuth } from '@/lib/app-auth'
import { bookingStates, categories, pcStates } from '@/collections/Meliora'
import { labDate, slotTime, starts, validDay } from '@/lib/lab-schedule'

type Params = { params: Promise<{ operation: string[] }> }
const respond = (body: unknown, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'private, no-store' } })
const fail = (error: string, status: number) => respond({ error }, status)
const string = (value: unknown, max = 120) => typeof value === 'string' && value.trim().length <= max ? value.trim() : ''
const relationID = (value: string) => {
  if (!/^[1-9]\d*$/.test(value)) return null
  const id = Number(value)
  return Number.isSafeInteger(id) ? id : null
}
const access = { overrideAccess: false as const, depth: 0 }
const write = { ...access, context: { melioraWrite: true } }
const profile = (user: { id: string | number; name: string; usn?: string | null; role: string }) => ({ id: user.id, name: user.name, usn: user.usn, role: user.role })
const bookingView = { reference: true, owner: true, workstation: true, project: true, day: true, start: true, minutes: true, status: true, purpose: true, type: true, reason: true } as const
const publicError = (error: unknown) => {
  if (error instanceof APIError && [400, 403, 404, 409].includes(error.status)) {
    return fail(error.message, error.status)
  }
  console.error('Meliora API request failed', error)
  return fail('The laboratory service could not complete the request. Please try again.', 503)
}

function appOrigin(request: Request) {
  const origin = request.headers.get('origin')
  if (request.headers.get('sec-fetch-site') === 'cross-site') return false
  if (!origin) return true
  return [request.url, process.env.NEXT_PUBLIC_SITE_URL]
    .some((url) => { try { return url && new URL(url).origin === origin } catch { return false } }) ||
    request.headers.get('sec-fetch-site') === 'same-origin'
}

export async function GET(request: Request, context: Params) {
  const { operation: [resource, id, action] } = await context.params
  const query = new URL(request.url).searchParams
  try {
    const db = await getLabPayload()
    if (resource === 'pcs' && !id) {
      const { docs } = await db.find({ collection: 'workstations', ...access, sort: 'code', limit: 100 })
      return respond({ docs })
    }
    if (resource === 'availability' && !id) {
      const workstation = query.get('pc') ?? '', day = query.get('day') ?? ''
      if (!workstation || !validDay(day)) return fail('Choose a workstation and a valid date.', 400)
      const pc = await db.findByID({ collection: 'workstations', id: workstation, ...access })
      // System-only occupancy read. No booking identity or metadata leaves this endpoint.
      const { docs } = await db.find({
        collection: 'lab-bookings', depth: 0, overrideAccess: true, limit: 8,
        where: { and: [{ workstation: { equals: pc.id } }, { day: { equals: day } }, { status: { in: ['pending', 'confirmed', 'active', 'completed'] } }] },
        select: { start: true },
      })
      return respond({ slots: starts.map((start) => ({ start, available: pc.status === 'available' && slotTime(day, start).getTime() > Date.now() && !docs.some((entry) => entry.start === start) })) })
    }
    const user = await labAuth.currentUser()
    if (resource === 'session' && !id) return respond({ user: user ? profile(user) : null })
    if (!user) return fail('Sign in to continue.', 401)
    if (resource === 'projects' && !id) {
      const { docs } = await db.find({ ...access, collection: 'lab-projects', user, sort: '-createdAt', limit: 100 })
      return respond({ docs })
    }
    if (resource === 'reports' && !id) {
      const { docs } = await db.find({ ...access, collection: 'lab-reports', user, sort: '-createdAt', limit: 100 })
      return respond({ docs })
    }
    if (resource === 'maintenance') {
      if (user.role !== 'operator') return fail('Administrator access is required.', 403)
      const { docs } = await db.find({ ...access, collection: 'lab-maintenance', user, sort: '-createdAt', limit: 100 })
      return respond({ docs })
    }
    if (resource === 'notifications' && !id) {
      const { docs } = await db.find({ ...access, collection: 'lab-notifications', user, sort: '-createdAt', limit: 100, where: { recipient: { equals: user.id } } })
      return respond({ docs })
    }
    if (resource === 'sessions' && !id) {
      const conditions: Where[] = user.role === 'operator' ? [] : [{ owner: { equals: user.id } }]
      const { docs } = await db.find({ ...access, collection: 'lab-sessions', user, sort: '-createdAt', limit: 100, where: conditions.length ? { and: conditions } : {} })
      return respond({ docs })
    }
    if (resource === 'appropriate-use') {
      if (user.role !== 'operator') return fail('Administrator access is required.', 403)
      const { docs } = await db.find({ ...access, collection: 'lab-appropriate-use', user, sort: '-createdAt', limit: 100 })
      return respond({ docs })
    }
    if (resource === 'audit' && !id) {
      if (user.role !== 'operator') return fail('Administrator access is required.', 403)
      const { docs } = await db.find({ ...access, collection: 'lab-audit', user, sort: '-createdAt', limit: 100 })
      return respond({ docs })
    }
    if (resource === 'admin' && id === 'management') {
      if (user.role !== 'operator') return fail('Administrator access is required.', 403)
      const [users, workstations, bookings, reports, maintenance, waiting] = await Promise.all([
        db.count({ collection: 'users', overrideAccess: true }),
        db.find({ collection: 'workstations', overrideAccess: true, limit: 100, sort: 'code' }),
        db.count({ collection: 'lab-bookings', overrideAccess: true }),
        db.count({ collection: 'lab-reports', overrideAccess: true }),
        db.count({ collection: 'lab-maintenance', overrideAccess: true, where: { status: { in: ['open', 'in-progress'] } } }),
        db.count({ collection: 'lab-waiting', overrideAccess: true, where: { status: { in: ['waiting', 'offered'] } } }),
      ])
      return respond({ users: users.totalDocs, workstations: workstations.docs, bookings: bookings.totalDocs, reports: reports.totalDocs, maintenance: maintenance.totalDocs, waiting: waiting.totalDocs })
    }
    if (resource === 'waiting' && !id) {
      const staff = query.get('scope') === 'staff'
      if (staff && user.role !== 'operator') return fail('Administrator access is required.', 403)
      const conditions: Where[] = [{ status: { in: ['waiting', 'offered'] } }, { day: { greater_than_equal: labDate() } }]
      if (!staff) conditions.push({ owner: { equals: user.id } })
      const { docs } = await db.find({
        ...access, collection: 'lab-waiting', user, limit: 100, depth: 1, sort: ['deadline', 'createdAt'], context: { melioraPopulate: staff },
        where: { and: conditions },
        populate: { users: { name: true, usn: true }, workstations: { code: true, lab: true }, 'lab-projects': { title: true } },
      })
      if (staff) return respond({ docs })
      const ranked = await Promise.all(docs.map(async (entry) => {
        if (entry.status === 'offered') return { ...entry, position: null }
        const workstation = typeof entry.workstation === 'object' ? entry.workstation.id : entry.workstation
        // Aggregate counts only; other students' requests stay private.
        const { totalDocs } = await db.count({ collection: 'lab-waiting', overrideAccess: true, where: {
          and: [{ workstation: { equals: workstation } }, { day: { equals: entry.day } }, { start: { equals: entry.start } }, { status: { equals: 'waiting' } }, { or: [
            { deadline: { less_than: entry.deadline } },
            { and: [{ deadline: { equals: entry.deadline } }, { createdAt: { less_than: entry.createdAt } }] },
          ] }],
        } })
        return { ...entry, position: totalDocs + 1 }
      }))
      return respond({ docs: ranked })
    }
    if (resource === 'bookings' && !id) {
      const staff = query.get('scope') === 'staff'
      if (staff && user.role !== 'operator') return fail('Administrator access is required.', 403)
      const conditions: Where[] = staff ? [] : [{ owner: { equals: user.id } }]
      const status = query.get('status')
      if (status && bookingStates.some((value) => value === status)) conditions.push({ status: { equals: status } })
      const { docs } = await db.find({
        ...access, collection: 'lab-bookings', user, depth: 1, limit: 100, sort: ['-day', '-start'], context: { melioraPopulate: staff },
        select: bookingView, populate: { users: { name: true, usn: true }, workstations: { code: true, lab: true, status: true, specifications: true }, 'lab-projects': { title: true, deadline: true } },
        where: conditions.length ? { and: conditions } : {},
      })
      return respond({ docs })
    }
    if (resource === 'bookings' && id && action === 'qr') {
      const booking = await db.findByID({ ...access, collection: 'lab-bookings', user, id, select: bookingView })
      if (!['confirmed', 'active'].includes(booking.status)) return fail('QR access is only available for confirmed or active sessions.', 409)
      const bytes = await QRCode.toBuffer(`MELIORA:${booking.reference}`, { type: 'png', width: 320, margin: 4 })
      return new Response(new Uint8Array(bytes), { headers: {
        'Content-Type': 'image/png', 'Cache-Control': 'private, no-store',
        ...(query.get('download') === '1' ? { 'Content-Disposition': `attachment; filename="${booking.reference}.png"` } : {}),
      } })
    }
    return fail('Not found.', 404)
  } catch (error) { return publicError(error) }
}

export async function POST(request: Request, context: Params) {
  const { operation: [resource, id, action] } = await context.params
  if (!appOrigin(request) || !request.headers.get('content-type')?.startsWith('application/json')) return fail('Send a same-origin JSON request.', 403)
  const raw = await request.json().catch(() => null)
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return fail('Invalid request.', 400)
  const body = raw as Record<string, unknown>
  try {
    const db = await getLabPayload()
    if (resource === 'session' && id === 'logout' && !action) {
      await labAuth.logout()
      return respond({ user: null })
    }
    if (resource === 'session' && (id === 'login' || id === 'signup') && !action) {
      const role = body.role === 'operator' ? 'operator' : 'student'
      const email = string(body.email, 254).toLowerCase()
      const password = typeof body.password === 'string' ? body.password : ''
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password || password.length > 128) return fail('Enter a valid email and password.', 400)
      if (id === 'signup') {
        const name = string(body.name, 100), usn = string(body.usn, 24).toUpperCase()
        if (role !== 'student' || password.length < 12 || !name || !/^[A-Z0-9-]{5,24}$/.test(usn)) return fail('Enter your name, a valid USN, and a password with at least 12 characters.', 400)
        try {
          await db.create({ ...access, collection: 'users', context: { melioraSignup: true }, data: { email, password, name, usn, role: 'student' } })
        } catch (error) {
          if (error instanceof APIError && [400, 409].includes(error.status)) {
            return fail('Could not create the account. If you already have one, sign in.', 400)
          }
          throw error
        }
      }
      let user
      try {
        user = await labAuth.login(email, password, role, body.remember === true)
      } catch (error) {
        if (error instanceof AuthenticationError) return fail('The email or password is incorrect for this portal.', 401)
        throw error
      }
      return user ? respond({ user: profile(user) }) : fail('The email or password is incorrect for this portal.', 401)
    }
    const user = await labAuth.currentUser()
    if (!user) return fail('Sign in to continue.', 401)
    if (resource === 'projects' && !id && user.role === 'student') {
      const title = string(body.title), description = string(body.description, 1400), deadline = string(body.deadline, 10)
      if (!title || !description || !validDay(deadline)) return fail('Enter a title, description, and deadline within the next 90 days.', 400)
      const category = categories.find((value) => value === body.category) || 'Other'
      const doc = await db.create({ ...write, collection: 'lab-projects', user, data: { owner: user.id, title, description, deadline, category } })
      return respond({ doc }, 201)
    }
    if (resource === 'waiting' && !id && user.role === 'student') {
      const day = string(body.day, 10), start = string(body.start, 5), pc = string(body.pc, 160), project = string(body.project, 160)
      const workstationID = relationID(pc), projectID = relationID(project)
      if (!workstationID || !projectID || !validDay(day) || !starts.some((value) => value === start)) return fail('Choose a valid project, workstation, date, and time.', 400)
      const doc = await db.create({ ...write, collection: 'lab-waiting', user, data: { day, start, owner: user.id, workstation: workstationID, project: projectID, deadline: '', queueKey: '', status: 'waiting' } })
      return respond({ doc }, 201)
    }
    if (resource === 'waiting' && id && (action === 'offer' || action === 'remove')) {
      if (action === 'offer' && user.role !== 'operator') return fail('Administrator access is required.', 403)
      const doc = await db.update({ ...write, collection: 'lab-waiting', user, id, data: { status: action === 'offer' ? 'offered' : 'removed' } })
      return respond({ doc })
    }
    if (resource === 'bookings' && !id && user.role === 'student') {
      const day = string(body.day, 10), start = string(body.start, 5), purpose = string(body.purpose, 1400)
      const pc = string(body.pc, 160), project = string(body.project, 160), minutes = body.minutes
      const workstationID = relationID(pc), projectID = relationID(project)
      if (!day || !start || !purpose || !workstationID || !projectID || typeof minutes !== 'number') return fail('Complete all booking details first.', 400)
      try {
        const doc = await db.create({
          ...write, user, collection: 'lab-bookings', select: bookingView,
          data: { owner: user.id, day, start, minutes, purpose, workstation: workstationID, project: projectID, type: body.type === 'group' ? 'group' : 'individual', status: 'pending', slotKey: '', reference: '' },
        })
        return respond({ doc }, 201)
      } catch (error) {
        if (error instanceof APIError && ![400, 409].includes(error.status)) throw error
        return fail('This time is no longer available or the session is invalid. Choose another slot.', 409)
      }
    }
    if (resource === 'bookings' && id && action) {
      const transitions = { approve: 'confirmed', reject: 'rejected', cancel: 'cancelled', 'check-in': 'active', complete: 'completed' } as const
      const match = Object.entries(transitions).find(([key]) => key === action)
      if (!match) return fail('Not found.', 404)
      if (action !== 'cancel' && user.role !== 'operator') return fail('Administrator access is required.', 403)
      const status = match[1], reason = string(body.reason, 500)
      if (status === 'rejected' && !reason) return fail('Enter a rejection reason.', 400)
      const doc = await db.update({ ...write, collection: 'lab-bookings', user, id, select: bookingView, data: { status, ...(reason ? { reason } : {}) } })
      return respond({ doc })
    }
    if (resource === 'verify-qr' && !id && user.role === 'operator') {
      const value = string(body.code, 100).replace(/^MELIORA:/, '')
      const { docs: [doc] } = await db.find({ ...access, collection: 'lab-bookings', user, limit: 1, select: bookingView, where: { reference: { equals: value } } })
      if (!doc || !['confirmed', 'active'].includes(doc.status) || doc.day !== labDate()) return fail('No valid session pass for today matches that code.', 404)
      return respond({ doc })
    }
    if (resource === 'maintenance' && user.role === 'operator') {
      const workstation = string(body.pc, 160)
      const title = string(body.title, 120)
      const description = string(body.description, 2000)
      const status = (['open', 'in-progress', 'resolved'] as const).find((value) => value === body.status) ?? 'open'
      const workstationID = relationID(workstation)
      if (!workstationID || !title || !description) return fail('Choose a workstation and enter the maintenance title and description.', 400)
      const workstationDoc = await db.findByID({ ...access, collection: 'workstations', id: workstationID, user })
      const data = {
        workstation: workstationDoc.id,
        title,
        description,
        status,
        startedAt: new Date().toISOString(),
        ...(status === 'resolved' ? { resolvedAt: new Date().toISOString() } : {}),
      }
      const doc = id
        ? await db.update({ ...write, collection: 'lab-maintenance', user, id, data })
        : await db.create({ ...write, collection: 'lab-maintenance', user, data })
      return respond({ doc }, id ? 200 : 201)
    }
    if (resource === 'notifications' && !id && user.role === 'operator') {
      const recipient = string(body.recipient, 160)
      const title = string(body.title, 120)
      const message = string(body.message, 2000)
      const type = (['info', 'booking', 'waiting', 'maintenance', 'report'] as const).find((value) => value === body.type)
      const recipientID = relationID(recipient)
      if (!recipientID || !title || !message || !type) return fail('Choose a student and enter a title, message, and valid notification type.', 400)
      const target = await db.findByID({ collection: 'users', id: recipientID, overrideAccess: true })
      if (target.role !== 'student') return fail('Notifications can only be sent to a student account.', 400)
      const doc = await db.create({ ...write, collection: 'lab-notifications', user, data: { recipient: target.id, title, message, type } })
      return respond({ doc }, 201)
    }
    if (resource === 'notifications' && id && action === 'read') {
      const doc = await db.update({ ...write, collection: 'lab-notifications', user, id, data: { readAt: new Date().toISOString() } })
      return respond({ doc })
    }
    if (resource === 'appropriate-use' && user.role === 'operator') {
      const title = string(body.title, 120)
      const description = string(body.description, 2000)
      const severity = (['low', 'medium', 'high'] as const).find((value) => value === body.severity) ?? 'medium'
      const status = (['open', 'investigating', 'resolved'] as const).find((value) => value === body.status) ?? 'open'
      if (!title || !description) return fail('Enter a title and description.', 400)
      const bookingID = body.booking ? relationID(string(body.booking, 160)) : undefined
      const ownerID = body.owner ? relationID(string(body.owner, 160)) : undefined
      const workstationID = body.pc ? relationID(string(body.pc, 160)) : undefined
      if ((body.booking && !bookingID) || (body.owner && !ownerID) || (body.pc && !workstationID)) return fail('Related booking, student, or workstation ID is invalid.', 400)
      const data = {
        title,
        description,
        severity,
        status,
        ...(bookingID ? { booking: bookingID } : {}),
        ...(ownerID ? { owner: ownerID } : {}),
        ...(workstationID ? { workstation: workstationID } : {}),
      }
      const doc = id
        ? await db.update({ ...write, collection: 'lab-appropriate-use', user, id, data })
        : await db.create({ ...write, collection: 'lab-appropriate-use', user, data })
      return respond({ doc }, id ? 200 : 201)
    }
    if (resource === 'pcs' && !action && user.role === 'operator') {
      const code = string(body.code, 24).toUpperCase(), lab = string(body.lab, 80), specifications = string(body.specifications, 240)
      const status = pcStates.find((item) => item === body.status)
      if (!/^PC-[A-Z0-9-]{1,20}$/.test(code) || !lab || !specifications || !status) return fail('Enter a valid PC code, lab, specifications and status.', 400)
      const data = { code, lab, specifications, status }
      const doc = id ? await db.update({ ...access, collection: 'workstations', user, id, data }) : await db.create({ ...access, collection: 'workstations', user, data })
      return respond({ doc }, id ? 200 : 201)
    }
    if (resource === 'reports' && !id && user.role === 'student') {
      const title = string(body.title), description = string(body.description, 2000), pc = string(body.pc, 160)
      const category = (['hardware', 'software', 'qr', 'other'] as const).find((value) => value === body.category)
      const priority = (['low', 'normal', 'high'] as const).find((value) => value === body.priority)
      if (!title || !description || !category || !priority) return fail('Fill in the required report details.', 400)
      const workstationID = pc ? relationID(pc) : undefined
      if (pc && !workstationID) return fail('Choose a valid workstation.', 400)
      const workstation = workstationID ? await db.findByID({ ...access, collection: 'workstations', id: workstationID, user }) : undefined
      const doc = await db.create({ ...write, collection: 'lab-reports', user, data: { owner: user.id, title, description, category, priority, ...(workstation ? { workstation: workstation.id } : {}), status: 'submitted' } })
      return respond({ doc }, 201)
    }
    if (resource === 'reports' && id && !action && user.role === 'operator') {
      const response = string(body.response, 2000)
      const status = (['submitted', 'in-review', 'resolved'] as const).find((value) => value === body.status)
      const priority = (['low', 'normal', 'high'] as const).find((value) => value === body.priority)
      if (!status || !priority || (status === 'resolved' && !response)) return fail('Choose a status and priority. Resolved reports require a response.', 400)
      const doc = await db.update({ ...write, collection: 'lab-reports', user, id, data: { response, status, priority } })
      return respond({ doc })
    }
    return fail('This action is not available for your account.', 403)
  } catch (error) { return publicError(error) }
}
