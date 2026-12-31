import assert from 'node:assert/strict'

const baseURL = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '')
const operatorEmail = process.env.MELIORA_TEST_OPERATOR_EMAIL
const operatorPassword = process.env.MELIORA_TEST_OPERATOR_PASSWORD

if (process.env.NODE_ENV === 'production') throw new Error('Integration tests must not run in production.')
if (process.env.MELIORA_TEST_ALLOW_WRITE !== 'true') {
  throw new Error('Set MELIORA_TEST_ALLOW_WRITE=true only for a disposable integration-test database.')
}
if (!operatorEmail || !operatorPassword) {
  throw new Error('Set MELIORA_TEST_OPERATOR_EMAIL and MELIORA_TEST_OPERATOR_PASSWORD for the test operator.')
}

function cookieFrom(response) {
  const cookies = response.headers.getSetCookie?.() ?? []
  return cookies.map((cookie) => cookie.split(';', 1)[0]).join('; ')
}

async function request(path, { cookie, method = 'GET', body } = {}) {
  const response = await fetch(`${baseURL}${path}`, {
    method,
    headers: {
      ...(cookie ? { Cookie: cookie } : {}),
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  })
  const contentType = response.headers.get('content-type') || ''
  const data = contentType.includes('application/json') ? await response.json() : null
  return { response, data, cookie: cookieFrom(response) }
}

async function expectStatus(name, result, status) {
  assert.equal(result.response.status, status, `${name}: expected HTTP ${status}, received ${result.response.status}; body=${JSON.stringify(result.data)}`)
}

async function registerStudent(suffix) {
  const result = await request('/api/meliora/session/signup', {
    method: 'POST',
    body: {
      name: `Integration ${suffix}`,
      usn: `TST${suffix}`,
      email: `meliora-${suffix}@example.test`,
      password: `MELIORA-Test-${suffix}-Password`,
      role: 'student',
    },
  })
  await expectStatus(`student signup ${suffix}`, result, 200)
  assert.ok(result.cookie, 'signup should set an app-session cookie')
  return { cookie: result.cookie, user: result.data.user }
}

const suffix = `${Date.now()}${Math.floor(Math.random() * 1000)}`
let passed = 0
let skipped = 0
const check = (name, condition) => {
  assert.ok(condition, name)
  passed += 1
  console.log(`PASS ${name}`)
}

const health = await request('/api/health')
await expectStatus('database health', health, 200)
check('health endpoint confirms database connectivity', health.data?.database === 'connected')

const operatorLogin = await request('/api/meliora/session/login', {
  method: 'POST',
  body: { email: operatorEmail, password: operatorPassword, role: 'operator' },
})
await expectStatus('operator authentication', operatorLogin, 200)
const operator = { cookie: operatorLogin.cookie, user: operatorLogin.data.user }
check('operator authentication returns operator role', operator.user?.role === 'operator' && Boolean(operator.cookie))

const deniedOperatorSignup = await request('/api/meliora/session/signup', {
  method: 'POST',
  body: {
    name: 'Must not become operator',
    usn: `DENY${suffix}`,
    email: `meliora-denied-${suffix}@example.test`,
    password: `MELIORA-Test-${suffix}-Password`,
    role: 'operator',
  },
})
await expectStatus('public operator signup denial', deniedOperatorSignup, 400)
check('public signup cannot create operator accounts', true)

const studentA = await registerStudent(suffix)
const studentB = await registerStudent(`${suffix}B`)

const projectA = await request('/api/meliora/projects', {
  method: 'POST',
  cookie: studentA.cookie,
  body: { title: `Integration project ${suffix}`, description: 'Disposable integration fixture', deadline: futureDate(), category: 'Other' },
})
await expectStatus('student project create', projectA, 201)
const projectsB = await request('/api/meliora/projects', { cookie: studentB.cookie })
await expectStatus('student ownership read', projectsB, 200)
check('a student cannot read another student project', !projectsB.data.docs.some((doc) => doc.id === projectA.data.doc.id))

const pc = await request('/api/meliora/pcs', {
  method: 'POST',
  cookie: operator.cookie,
  body: { code: `PC-TEST-${suffix.slice(-12)}`, lab: 'Integration Test Lab', specifications: 'Disposable integration fixture', status: 'available' },
})
await expectStatus('operator workstation create', pc, 201)
const audit = await request('/api/meliora/audit', { cookie: operator.cookie })
await expectStatus('operator audit access', audit, 200)
const pcAudit = audit.data.docs.find((entry) => entry.resource === 'workstations' && entry.resourceId === String(pc.data.doc.id))
const actorID = pcAudit?.actor?.value?.id ?? pcAudit?.actor?.value ?? pcAudit?.actor
check('workstation mutation creates an audit record with operator identity', pcAudit?.actor && String(actorID) === String(operator.user.id))

const studentAudit = await request('/api/meliora/audit', { cookie: studentA.cookie })
await expectStatus('student audit denial', studentAudit, 403)
check('students cannot read audit records', true)
const auditMutation = await request(`/api/meliora/audit/${pcAudit.id}`, {
  method: 'POST',
  cookie: operator.cookie,
  body: { resource: 'tampered' },
})
await expectStatus('audit mutation denial', auditMutation, 403)
check('audit records cannot be changed through the application API', true)
const auditCreate = await request('/api/meliora/audit', {
  method: 'POST',
  cookie: operator.cookie,
  body: { action: 'create', resource: 'forged', resourceId: 'forged' },
})
await expectStatus('audit creation denial', auditCreate, 403)
check('operators cannot forge audit records through the application API', true)

const notification = await request('/api/meliora/notifications', {
  method: 'POST',
  cookie: operator.cookie,
  body: { recipient: studentA.user.id, title: 'Integration notification', message: 'Recipient access test', type: 'info' },
})
await expectStatus('operator notification create', notification, 201)
const notificationsA = await request('/api/meliora/notifications', { cookie: studentA.cookie })
const notificationsB = await request('/api/meliora/notifications', { cookie: studentB.cookie })
check('notification is visible to recipient only', notificationsA.data.docs.some((doc) => doc.id === notification.data.doc.id) && !notificationsB.data.docs.some((doc) => doc.id === notification.data.doc.id))
const foreignRead = await request(`/api/meliora/notifications/${notification.data.doc.id}/read`, { method: 'POST', cookie: studentB.cookie, body: {} })
await expectStatus('foreign notification update denial', foreignRead, 404)
const contentChange = await request(`/api/meliora/notifications/${notification.data.doc.id}`, {
  method: 'POST',
  cookie: studentA.cookie,
  body: { title: 'Tampered title' },
})
await expectStatus('notification content update denial', contentChange, 403)
const ownRead = await request(`/api/meliora/notifications/${notification.data.doc.id}/read`, { method: 'POST', cookie: studentA.cookie, body: {} })
await expectStatus('recipient notification update', ownRead, 200)
check('recipient can update their own read state', Boolean(ownRead.data.doc.readAt))

const available = await findAvailableSlot(pc.data.doc.id)
if (!available) throw new Error('No future workstation slot was returned as available.')
const bookingBody = {
  day: available.day,
  start: available.start,
  minutes: 60,
  purpose: 'Disposable integration transaction fixture',
  pc: pc.data.doc.id,
  project: projectA.data.doc.id,
  type: 'individual',
}
const booking = await request('/api/meliora/bookings', { method: 'POST', cookie: studentA.cookie, body: bookingBody })
await expectStatus('booking create', booking, 201)
const duplicate = await request('/api/meliora/bookings', { method: 'POST', cookie: studentA.cookie, body: bookingBody })
await expectStatus('duplicate slot rejection', duplicate, 409)
const bookingsB = await request('/api/meliora/bookings', { cookie: studentB.cookie })
check('duplicate slot is rejected and booking is owner-scoped', !bookingsB.data.docs.some((doc) => doc.id === booking.data.doc.id))

if (available.startsAt.getTime() - Date.now() <= 10 * 60_000) {
  const approved = await request(`/api/meliora/bookings/${booking.data.doc.id}/approve`, { method: 'POST', cookie: operator.cookie, body: {} })
  await expectStatus('booking approval', approved, 200)
  const checkedIn = await request(`/api/meliora/bookings/${booking.data.doc.id}/check-in`, { method: 'POST', cookie: operator.cookie, body: {} })
  await expectStatus('booking check-in', checkedIn, 200)
  const sessions = await request('/api/meliora/sessions', { cookie: studentA.cookie })
  const session = sessions.data.docs.find((entry) => entry.booking === booking.data.doc.id || entry.booking?.id === booking.data.doc.id)
  check('check-in creates a session in the booking transaction', Boolean(session?.checkInAt && session.status === 'active'))
  const completed = await request(`/api/meliora/bookings/${booking.data.doc.id}/complete`, { method: 'POST', cookie: operator.cookie, body: {} })
  await expectStatus('booking completion', completed, 200)
  const sessionsAfter = await request('/api/meliora/sessions', { cookie: studentA.cookie })
  const completedSession = sessionsAfter.data.docs.find((entry) => entry.id === session.id)
  check('booking completion checks out its session in the same transaction', Boolean(completedSession?.checkOutAt && completedSession.status === 'completed'))
} else {
  skipped += 1
  console.log('SKIP transaction check-in/check-out: no available slot is currently inside the allowed 10-minute check-in window.')
}

function futureDate() {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(Date.now() + 2 * 86_400_000))
}

async function findAvailableSlot(workstationID) {
  for (let offset = 0; offset < 90; offset += 1) {
    const date = new Date(Date.now() + offset * 86_400_000)
    const day = new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date)
    const result = await request(`/api/meliora/availability?pc=${encodeURIComponent(workstationID)}&day=${day}`)
    if (result.response.status !== 200) continue
    const slot = result.data.slots.find((entry) => entry.available)
    if (slot) return { day, start: slot.start, startsAt: new Date(`${day}T${slot.start}:00+05:30`) }
  }
  return null
}

console.log(`Integration checks complete: ${passed} passed, ${skipped} skipped.`)
