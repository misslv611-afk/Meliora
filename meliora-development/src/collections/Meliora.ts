import { APIError, type Access, type CollectionConfig, type FieldAccess } from 'payload'
import { labDate, slotAllows, slotTime, validDay } from '@/lib/lab-schedule'

export const pcStates = ['available', 'maintenance', 'offline'] as const
export const bookingStates = ['pending', 'confirmed', 'active', 'completed', 'cancelled', 'rejected'] as const
export const categories = ['Computer Vision', 'Machine Learning', 'Natural Language Processing', 'Data Science', 'Other'] as const
const deny = () => false
const cms: Access = ({ req }) => req.user?.collection === 'admins'
const operator: Access = ({ req }) => req.user?.collection === 'users' && req.user.role === 'operator'
const inventoryWrite: Access = (args) => Boolean(cms(args) || operator(args))
const own: Access = ({ req }) => req.user?.collection === 'users' ? { owner: { equals: req.user.id } } : false
const privateRead: Access = (args) => operator(args) || own(args)
const ownNotification: Access = ({ req }) => req.user?.collection === 'users' ? { recipient: { equals: req.user.id } } : false
const notificationAccess: Access = (args) => operator(args) || ownNotification(args)
const notificationContentWrite: FieldAccess = ({ req }) => req.user?.collection === 'users' && req.user.role === 'operator'
const notificationReadAtWrite: FieldAccess = ({ req }) => req.user?.collection === 'users'
const trusted: Access = ({ req }) => req.user?.collection === 'users' && req.context?.melioraWrite === true
const formOnly: FieldAccess = ({ req }) => req.context?.melioraWrite === true
const roleWrite: FieldAccess = ({ req }) => req.user?.collection === 'admins'
const profile: Access = ({ req }) => req.user?.collection === 'users' ? { id: { equals: req.user.id } } : false
const auditActor = (req: { user?: { collection?: string; id: string | number } | null }, resource: string, docID: string | number) => {
  if (req.user?.collection === 'users' || req.user?.collection === 'admins') {
    return { relationTo: req.user.collection, value: req.user.id }
  }
  if (resource === 'users' || resource === 'admins') return { relationTo: resource, value: docID }
  return null
}
export const auditHooks = (resource: string): NonNullable<CollectionConfig['hooks']> => ({
  afterChange: [async ({ doc, operation, req }) => {
    await req.payload.create({
      collection: 'lab-audit',
      data: {
        action: operation,
        resource,
        resourceId: String(doc.id),
      },
      context: {
        melioraAuditWrite: true,
        melioraAuditActor: auditActor(req, resource, doc.id),
      },
      overrideAccess: true,
      req,
    })
    return doc
  }],
  afterDelete: [async ({ doc, req }) => {
    await req.payload.create({
      collection: 'lab-audit',
      data: {
        action: 'delete',
        resource,
        resourceId: String(doc.id),
      },
      context: {
        melioraAuditWrite: true,
        melioraAuditActor: auditActor(req, resource, doc.id),
      },
      overrideAccess: true,
      req,
    })
    return doc
  }],
})
const bookingHooks = auditHooks('lab-bookings')

export const Users: CollectionConfig = {
  slug: 'users',
  auth: { tokenExpiration: 60 * 60 * 24 * 7, maxLoginAttempts: 5, lockTime: 10 * 60 * 1000 },
  admin: { useAsTitle: 'name' },
  access: { read: (args) => cms(args) || (args.req.context?.melioraPopulate === true && operator(args) && { role: { equals: 'student' } }) || profile(args), create: (args) => cms(args) || args.req.context?.melioraSignup === true, update: (args) => cms(args) || profile(args), delete: deny, admin: deny },
  hooks: auditHooks('users'),
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 100 },
    { name: 'usn', type: 'text', maxLength: 24 },
    { name: 'role', type: 'select', options: ['student', 'operator'], required: true, defaultValue: 'student', saveToJWT: false, access: { create: roleWrite, update: roleWrite } },
  ],
}

export const Workstations: CollectionConfig = {
  slug: 'workstations',
  admin: { useAsTitle: 'code', defaultColumns: ['code', 'lab', 'status', 'specifications'] },
  access: { read: () => true, create: inventoryWrite, update: inventoryWrite, delete: deny },
  hooks: auditHooks('workstations'),
  fields: [
    { name: 'code', type: 'text', required: true, unique: true, maxLength: 24, validate: (value: unknown) => typeof value === 'string' && /^PC-[A-Z0-9-]{1,20}$/.test(value) || 'Use a PC code such as PC-01.' },
    { name: 'lab', type: 'text', required: true, defaultValue: 'AI Laboratory', maxLength: 80 },
    { name: 'specifications', type: 'text', required: true, maxLength: 240 },
    { name: 'status', type: 'select', options: [...pcStates], required: true, defaultValue: 'available', index: true },
  ],
}

export const Projects: CollectionConfig = {
  slug: 'lab-projects',
  admin: { useAsTitle: 'title', hidden: true },
  access: { read: privateRead, create: trusted, update: deny, delete: deny },
  hooks: {
    ...auditHooks('lab-projects'),
    beforeValidate: [({ req, data, operation }) => operation === 'create' ? { ...data, owner: req.user?.id } : data],
  },
  fields: [
    { name: 'owner', type: 'relationship', relationTo: 'users', required: true, index: true, access: { create: formOnly, update: deny } },
    { name: 'title', type: 'text', required: true, maxLength: 120 },
    { name: 'category', type: 'select', options: [...categories], defaultValue: 'Other' },
    { name: 'description', type: 'textarea', required: true, maxLength: 1400 },
    { name: 'deadline', type: 'text', required: true, maxLength: 10 },
  ],
}

export const Bookings: CollectionConfig = {
  slug: 'lab-bookings',
  admin: { useAsTitle: 'reference', hidden: true },
  access: { read: privateRead, create: trusted, update: (args) => trusted(args) && privateRead(args), delete: deny },
  hooks: {
    ...bookingHooks,
    afterChange: [
      ...(bookingHooks.afterChange ?? []),
      async ({ doc, previousDoc, req }) => {
        if (doc.status === 'active' && previousDoc?.status === 'confirmed') {
          await req.payload.create({
            collection: 'lab-sessions',
            data: {
              booking: doc.id,
              owner: typeof doc.owner === 'object' ? doc.owner.id : doc.owner,
              workstation: typeof doc.workstation === 'object' ? doc.workstation.id : doc.workstation,
              reference: `SES-${doc.reference}`,
              checkInAt: new Date().toISOString(),
              status: 'active',
            },
            overrideAccess: true,
            req,
          })
        }

        if (doc.status === 'completed' && previousDoc?.status === 'active') {
          const { docs } = await req.payload.find({
            collection: 'lab-sessions',
            depth: 0,
            limit: 1,
            overrideAccess: true,
            req,
            where: { booking: { equals: doc.id } },
          })
          if (docs[0]) {
            await req.payload.update({
              collection: 'lab-sessions',
              id: docs[0].id,
              data: { checkOutAt: new Date().toISOString(), status: 'completed' },
              overrideAccess: true,
              req,
            })
          }
        }

        return doc
      },
    ],
    beforeValidate: [async ({ req, data, operation, originalDoc }) => {
      if (!data) return data
      if (operation === 'create') {
        if (req.user?.collection !== 'users' || req.user.role !== 'student') throw new APIError('A student account is required.', 403)
        const { day, start, minutes, workstation, project } = data
        if (typeof day !== 'string' || !validDay(day) || typeof start !== 'string' || typeof minutes !== 'number' || !slotAllows(start, minutes) || slotTime(day, start).getTime() <= Date.now()) throw new APIError('Choose an available future session.', 400)
        const [pc, entry] = await Promise.all([
          req.payload.findByID({ collection: 'workstations', id: workstation, req, user: req.user, overrideAccess: false }),
          req.payload.findByID({ collection: 'lab-projects', id: project, req, user: req.user, overrideAccess: false }),
        ])
        if (pc.status !== 'available' || !entry) throw new APIError('This workstation or project is unavailable.', 409)
        const reference = `MEL-${labDate().slice(0, 4)}-${crypto.randomUUID().toUpperCase()}`
        return { ...data, owner: req.user.id, reference, slotKey: `${pc.id}|${day}|${start}`, status: 'pending' }
      }
      if (!originalDoc) throw new APIError('Booking not found.', 404)
      const status = data.status
      const previous = originalDoc.status
      const staff = req.user?.collection === 'users' && req.user.role === 'operator'
      const allowed =
        (status === 'cancelled' && ['pending', 'confirmed'].includes(previous) && slotTime(originalDoc.day, originalDoc.start).getTime() > Date.now()) ||
        (staff && ((previous === 'pending' && ['confirmed', 'rejected'].includes(status)) || (previous === 'confirmed' && status === 'active') || (previous === 'active' && status === 'completed')))
      if (!allowed) throw new APIError('This booking cannot make that transition.', 409)
      if (status === 'confirmed' || status === 'active') {
        const workstation = typeof originalDoc.workstation === 'object' ? originalDoc.workstation.id : originalDoc.workstation
        const pc = await req.payload.findByID({ collection: 'workstations', id: workstation, req, user: req.user, overrideAccess: false })
        const start = slotTime(originalDoc.day, originalDoc.start).getTime()
        if (pc.status !== 'available' || (status === 'confirmed' && start <= Date.now()) || (status === 'active' && (Date.now() < start - 10 * 60_000 || Date.now() > start + 10 * 60_000))) throw new APIError('Workstation unavailable or outside the session window.', 409)
      }
      return {
        ...data, status, reason: status === 'rejected' ? data.reason : originalDoc.reason,
        ...(['cancelled', 'rejected'].includes(status) ? { slotKey: `closed|${originalDoc.reference}` } : {}),
      }
    }],
  },
  fields: [
    { name: 'owner', type: 'relationship', relationTo: 'users', required: true, index: true, access: { create: formOnly, update: deny } },
    { name: 'workstation', type: 'relationship', relationTo: 'workstations', required: true, index: true, access: { update: deny } },
    { name: 'project', type: 'relationship', relationTo: 'lab-projects', required: true, access: { update: deny } },
    { name: 'reference', type: 'text', required: true, unique: true, access: { create: formOnly, update: deny } },
    { name: 'slotKey', type: 'text', required: true, unique: true, hidden: true, access: { create: formOnly, update: formOnly, read: deny } },
    { name: 'day', type: 'text', required: true, index: true, access: { update: deny } },
    { name: 'start', type: 'text', required: true, access: { update: deny } },
    { name: 'minutes', type: 'number', required: true, access: { update: deny } },
    { name: 'purpose', type: 'textarea', required: true, maxLength: 1400, access: { update: deny } },
    { name: 'type', type: 'select', options: ['individual', 'group'], defaultValue: 'individual', required: true, access: { update: deny } },
    { name: 'status', type: 'select', options: [...bookingStates], defaultValue: 'pending', required: true, index: true, access: { create: formOnly, update: formOnly } },
    { name: 'reason', type: 'textarea', maxLength: 500, access: { create: deny, update: formOnly } },
  ],
}

export const WaitingRequests: CollectionConfig = {
  slug: 'lab-waiting',
  admin: { hidden: true, useAsTitle: 'day' },
  access: { read: privateRead, create: trusted, update: (args) => trusted(args) && privateRead(args), delete: deny },
  hooks: { ...auditHooks('lab-waiting'), beforeValidate: [async ({ req, data, operation, originalDoc }) => {
    if (!data) return data
    if (operation === 'create') {
      if (req.user?.collection !== 'users' || req.user.role !== 'student') throw new APIError('A student account is required.', 403)
      if (!validDay(data.day) || !slotAllows(data.start, 60) || slotTime(data.day, data.start).getTime() <= Date.now()) throw new APIError('Choose a future date and time.', 400)
      const [pc, project] = await Promise.all([
        req.payload.findByID({ collection: 'workstations', id: data.workstation, req, user: req.user, overrideAccess: false }),
        req.payload.findByID({ collection: 'lab-projects', id: data.project, req, user: req.user, overrideAccess: false }),
      ])
      if (!pc || !project) throw new APIError('Choose a valid project and workstation.', 400)
      return { ...data, owner: req.user.id, status: 'waiting', deadline: project.deadline, queueKey: `${req.user.id}|${pc.id}|${data.day}|${data.start}` }
    }
    if (!originalDoc) throw new APIError('Waiting request not found.', 404)
    const status = data.status
    const canOffer = status === 'offered' && originalDoc.status === 'waiting' && req.user?.collection === 'users' && req.user.role === 'operator'
    if (canOffer) {
      const pcId = typeof originalDoc.workstation === 'object' ? originalDoc.workstation.id : originalDoc.workstation
      const pc = await req.payload.findByID({ collection: 'workstations', id: pcId, overrideAccess: false, req })
      const busy = await req.payload.count({ collection: 'lab-bookings', overrideAccess: true, req, where: { workstation: { equals: pc.id }, day: { equals: originalDoc.day }, start: { equals: originalDoc.start }, status: { in: ['pending', 'confirmed', 'active', 'completed'] } } })
      if (pc.status !== 'available' || busy.totalDocs || slotTime(originalDoc.day, originalDoc.start).getTime() <= Date.now()) throw new APIError('The preferred slot is not available.', 409)
      return { ...data, status }
    }
    if (status === 'removed' && originalDoc.status !== 'removed') return { ...data, status, queueKey: `removed|${originalDoc.id}` }
    throw new APIError('This waiting request cannot make that transition.', 409)
  }] },
  fields: [
    { name: 'owner', type: 'relationship', relationTo: 'users', required: true, index: true, access: { create: formOnly, update: deny } },
    { name: 'workstation', type: 'relationship', relationTo: 'workstations', required: true, index: true, access: { update: deny } },
    { name: 'project', type: 'relationship', relationTo: 'lab-projects', required: true, access: { update: deny } },
    { name: 'day', type: 'text', required: true, index: true, access: { update: deny } },
    { name: 'start', type: 'text', required: true, access: { update: deny } },
    { name: 'deadline', type: 'text', required: true, access: { create: formOnly, update: deny } },
    { name: 'status', type: 'select', options: ['waiting', 'offered', 'removed'], defaultValue: 'waiting', required: true, index: true, access: { create: formOnly, update: formOnly } },
    { name: 'queueKey', type: 'text', required: true, unique: true, hidden: true, access: { create: formOnly, update: formOnly, read: deny } },
  ],
}

export const LabReports: CollectionConfig = {
  slug: 'lab-reports',
  admin: { useAsTitle: 'title', hidden: true },
  access: { read: privateRead, create: trusted, update: (args) => trusted(args) && operator(args), delete: deny },
  hooks: {
    ...auditHooks('lab-reports'),
    beforeValidate: [({ req, data, operation }) => operation === 'create' ? { ...data, owner: req.user?.id, status: 'submitted' } : data],
  },
  fields: [
    { name: 'owner', type: 'relationship', relationTo: 'users', required: true, index: true, access: { create: formOnly, update: deny } },
    { name: 'workstation', type: 'relationship', relationTo: 'workstations', access: { update: deny } },
    { name: 'title', type: 'text', required: true, maxLength: 120, access: { update: deny } },
    { name: 'description', type: 'textarea', required: true, maxLength: 2000, access: { update: deny } },
    { name: 'category', type: 'select', options: ['hardware', 'software', 'qr', 'other'], required: true, access: { update: deny } },
    { name: 'priority', type: 'select', options: ['low', 'normal', 'high'], required: true, defaultValue: 'normal' },
    { name: 'status', type: 'select', options: ['submitted', 'in-review', 'resolved'], required: true, defaultValue: 'submitted', access: { create: formOnly, update: formOnly } },
    { name: 'response', type: 'textarea', maxLength: 2000, access: { create: deny, update: formOnly } },
  ],
}

export const Sessions: CollectionConfig = {
  slug: 'lab-sessions',
  admin: { useAsTitle: 'reference', hidden: true },
  access: { read: privateRead, create: trusted, update: trusted, delete: deny },
  hooks: auditHooks('lab-sessions'),
  fields: [
    { name: 'booking', type: 'relationship', relationTo: 'lab-bookings', required: true, unique: true, index: true },
    { name: 'owner', type: 'relationship', relationTo: 'users', required: true, index: true },
    { name: 'workstation', type: 'relationship', relationTo: 'workstations', required: true, index: true },
    { name: 'reference', type: 'text', required: true, unique: true, maxLength: 80 },
    { name: 'checkInAt', type: 'date', index: true },
    { name: 'checkOutAt', type: 'date', index: true },
    { name: 'status', type: 'select', required: true, defaultValue: 'scheduled', options: ['scheduled', 'active', 'completed', 'aborted'], index: true },
  ],
}

export const MaintenanceRecords: CollectionConfig = {
  slug: 'lab-maintenance',
  admin: { useAsTitle: 'title', hidden: true },
  access: { read: operator, create: inventoryWrite, update: inventoryWrite, delete: deny },
  hooks: auditHooks('lab-maintenance'),
  fields: [
    { name: 'workstation', type: 'relationship', relationTo: 'workstations', required: true, index: true },
    { name: 'title', type: 'text', required: true, maxLength: 120 },
    { name: 'description', type: 'textarea', required: true, maxLength: 2000 },
    { name: 'status', type: 'select', required: true, defaultValue: 'open', options: ['open', 'in-progress', 'resolved'], index: true },
    { name: 'startedAt', type: 'date', required: true },
    { name: 'resolvedAt', type: 'date' },
  ],
}

export const Notifications: CollectionConfig = {
  slug: 'lab-notifications',
  admin: { useAsTitle: 'title', hidden: true },
  access: { read: notificationAccess, create: operator, update: notificationAccess, delete: deny },
  hooks: auditHooks('lab-notifications'),
  fields: [
    { name: 'recipient', type: 'relationship', relationTo: 'users', required: true, index: true, access: { update: deny } },
    { name: 'title', type: 'text', required: true, maxLength: 120, access: { update: notificationContentWrite } },
    { name: 'message', type: 'textarea', required: true, maxLength: 2000, access: { update: notificationContentWrite } },
    { name: 'type', type: 'select', required: true, defaultValue: 'info', options: ['info', 'booking', 'waiting', 'maintenance', 'report'], access: { update: notificationContentWrite } },
    { name: 'readAt', type: 'date', access: { update: notificationReadAtWrite } },
  ],
}

export const AppropriateUseReports: CollectionConfig = {
  slug: 'lab-appropriate-use',
  admin: { useAsTitle: 'title', hidden: true },
  access: { read: operator, create: operator, update: operator, delete: deny },
  hooks: auditHooks('lab-appropriate-use'),
  fields: [
    { name: 'booking', type: 'relationship', relationTo: 'lab-bookings', index: true },
    { name: 'owner', type: 'relationship', relationTo: 'users', index: true },
    { name: 'workstation', type: 'relationship', relationTo: 'workstations', index: true },
    { name: 'title', type: 'text', required: true, maxLength: 120 },
    { name: 'description', type: 'textarea', required: true, maxLength: 2000 },
    { name: 'severity', type: 'select', required: true, defaultValue: 'medium', options: ['low', 'medium', 'high'] },
    { name: 'status', type: 'select', required: true, defaultValue: 'open', options: ['open', 'investigating', 'resolved'] },
  ],
}

export const AuditRecords: CollectionConfig = {
  slug: 'lab-audit',
  admin: { useAsTitle: 'action', hidden: true },
  access: {
    read: (args) => operator(args) || cms(args),
    create: ({ req }) => req.context?.melioraAuditWrite === true,
    update: deny,
    delete: deny,
  },
  hooks: {
    beforeValidate: [({ data, req }) => {
      if (req.context?.melioraAuditWrite !== true) throw new APIError('Audit records are created by the system.', 403)
      return { ...data, actor: req.context.melioraAuditActor ?? null }
    }],
    beforeChange: [({ operation }) => {
      if (operation !== 'create') throw new APIError('Audit records cannot be changed.', 403)
    }],
    beforeDelete: [() => {
      throw new APIError('Audit records cannot be deleted.', 403)
    }],
  },
  fields: [
    { name: 'actor', type: 'relationship', relationTo: ['users', 'admins'], access: { create: deny, update: deny } },
    { name: 'action', type: 'text', required: true, maxLength: 120 },
    { name: 'resource', type: 'text', required: true, maxLength: 120 },
    { name: 'resourceId', type: 'text', required: true, maxLength: 160 },
    { name: 'details', type: 'json' },
  ],
}
