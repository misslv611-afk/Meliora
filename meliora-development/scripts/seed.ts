import { readFile } from 'node:fs/promises'
import path from 'node:path'
import config from '@payload-config'
import { getPayload } from 'payload'

if (process.env.NODE_ENV === 'production') {
  throw new Error('The MELIORA development seed cannot run in production.')
}

if (process.env.ALLOW_MELIORA_SEED !== 'true') {
  throw new Error('Set ALLOW_MELIORA_SEED=true to confirm development seeding.')
}

const source = path.resolve(process.cwd(), 'docs/seed-workstations.json')
const seed = JSON.parse(await readFile(source, 'utf8')) as {
  slug: string
  documents: {
    data: {
      code: string
      lab: string
      specifications: string
      status: 'available' | 'maintenance' | 'offline'
    }
  }[]
}

if (seed.slug !== 'workstations') {
  throw new Error('The seed file must target the workstations collection.')
}

if (seed.documents.some(({ data }) =>
  !/^PC-[A-Z0-9-]{1,20}$/.test(data.code) ||
  !data.lab.trim() ||
  !data.specifications.trim() ||
  !['available', 'maintenance', 'offline'].includes(data.status),
)) {
  throw new Error('The seed file contains invalid workstation data.')
}

const payload = await getPayload({ config })
let created = 0
let existing = 0

try {
  for (const { data } of seed.documents) {
    const result = await payload.find({
      collection: 'workstations',
      overrideAccess: true,
      limit: 1,
      where: { code: { equals: data.code } },
    })

    if (result.docs.length > 0) {
      existing += 1
      continue
    }

    await payload.create({
      collection: 'workstations',
      data,
      overrideAccess: true,
    })
    created += 1
  }
} finally {
  await payload.destroy()
}

console.info(`Development seed complete: ${created} workstation(s) created, ${existing} already present.`)
