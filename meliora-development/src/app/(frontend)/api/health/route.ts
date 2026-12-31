import { getLabPayload } from '@/lib/app-auth'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const payload = await getLabPayload()
    await payload.find({ collection: 'workstations', limit: 1, overrideAccess: true })
    return Response.json({ status: 'ok', database: 'connected' })
  } catch (error) {
    console.error('Meliora backend health check failed', error)
    return Response.json(
      { status: 'error', database: 'unavailable', error: 'Backend initialization or database connection failed.' },
      { status: 503 },
    )
  }
}
