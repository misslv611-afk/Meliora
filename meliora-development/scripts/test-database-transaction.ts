import { randomUUID } from 'node:crypto'
import config from '@payload-config'
import { createPayloadRequest, getPayload } from 'payload'

const payload = await getPayload({ config })
const code = `PC-TX-${randomUUID().replaceAll('-', '').slice(0, 12).toUpperCase()}`
let transactionID: number | string | null = null

try {
  transactionID = await payload.db.beginTransaction()
  if (transactionID === null) throw new Error('The database adapter did not start a transaction.')

  const req = await createPayloadRequest({ payload, req: { transactionID } })
  const created = await payload.create({
    collection: 'workstations',
    data: { code, lab: 'Transaction Test', specifications: 'Temporary rollback fixture', status: 'available' },
    overrideAccess: true,
    req,
  })

  const found = await payload.findByID({ collection: 'workstations', id: created.id, overrideAccess: true, req })
  if (found.code !== code) throw new Error('The created workstation could not be read in its transaction.')

  await payload.update({
    collection: 'workstations',
    id: created.id,
    data: { status: 'maintenance' },
    overrideAccess: true,
    req,
  })
  await payload.delete({ collection: 'workstations', id: created.id, overrideAccess: true, req })

  const { docs: auditDocs } = await payload.find({
    collection: 'lab-audit',
    limit: 10,
    overrideAccess: true,
    req,
    where: { resourceId: { equals: String(created.id) } },
  })
  const workstationEvents = auditDocs.filter((entry) => entry.resource === 'workstations')
  if (workstationEvents.length !== 3) {
    throw new Error(`Expected create, update, and delete audit events inside the transaction; received ${workstationEvents.length}.`)
  }

  await payload.db.rollbackTransaction(transactionID)
  transactionID = null

  const verifyReq = await createPayloadRequest({ payload })
  const persisted = await payload.find({
    collection: 'workstations',
    limit: 1,
    overrideAccess: true,
    req: verifyReq,
    where: { code: { equals: code } },
  })
  if (persisted.docs.length !== 0) throw new Error('The transaction rollback did not remove the temporary workstation.')

  console.info('PostgreSQL create/read/update/delete, audit hooks, and transaction rollback checks passed.')
} finally {
  try {
    if (transactionID !== null) await payload.db.rollbackTransaction(transactionID)
  } finally {
    await payload.destroy()
  }
}
