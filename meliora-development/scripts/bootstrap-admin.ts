import config from '@payload-config'
import { createPayloadRequest, getPayload, registerFirstUserOperation } from 'payload'

if (process.env.ALLOW_PAYLOAD_ADMIN_BOOTSTRAP !== 'true') {
  throw new Error('Set ALLOW_PAYLOAD_ADMIN_BOOTSTRAP=true to confirm one-time CMS admin provisioning.')
}

const email = process.env.PAYLOAD_ADMIN_EMAIL?.trim().toLowerCase()
const password = process.env.PAYLOAD_ADMIN_PASSWORD
if (!email || !password || password.length < 16 || password.length > 128) {
  throw new Error('Set PAYLOAD_ADMIN_EMAIL and a unique PAYLOAD_ADMIN_PASSWORD of 16-128 characters.')
}
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  throw new Error('PAYLOAD_ADMIN_EMAIL must be a valid email address.')
}

const payload = await getPayload({ config })

try {
  const req = await createPayloadRequest({ payload })
  await registerFirstUserOperation({
    collection: payload.collections.admins,
    data: { email, password },
    req,
  })
  console.info('Initial Payload CMS administrator provisioned.')
} finally {
  await payload.destroy()
}
