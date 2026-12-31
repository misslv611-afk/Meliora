const baseUrl = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '')

async function check(name, path, expectedStatus, options) {
  const response = await fetch(`${baseUrl}${path}`, options)
  const body = await response.json().catch(() => null)
  if (response.status !== expectedStatus) {
    throw new Error(`${name}: expected HTTP ${expectedStatus}, received ${response.status}: ${JSON.stringify(body)}`)
  }
  return body
}

const health = await check('health', '/api/health', 200)
if (health.status !== 'ok' || health.database !== 'connected') {
  throw new Error(`health: unexpected response ${JSON.stringify(health)}`)
}

await check('public PCs', '/api/meliora/pcs', 200)
await check(
  'same-origin validation',
  '/api/meliora/projects',
  403,
  {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Origin: 'https://example.invalid',
      'Sec-Fetch-Site': 'cross-site',
    },
    body: '{}',
  },
)

console.log('Meliora API smoke tests passed.')
