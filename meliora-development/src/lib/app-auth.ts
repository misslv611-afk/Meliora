import 'server-only'
import config from '@payload-config'
import { cookies } from 'next/headers'
import { getPayload, JWTAuthentication } from 'payload'

export const getLabPayload = () => getPayload({ config })

export function createAppAuth(collection: 'users') {
  const cookieName = 'app-session'
  return {
    async currentUser() {
      const token = (await cookies()).get(cookieName)?.value
      if (!token) return null
      const { user } = await JWTAuthentication({
        payload: await getLabPayload(),
        headers: new Headers({ Authorization: `Bearer ${token}`, DisableAutologin: 'true' }),
      })
      return user?.collection === collection ? user : null
    },
    async login(email: string, password: string, role: 'student' | 'operator', remember: boolean) {
      const { user, token } = await (await getLabPayload()).login({ collection, data: { email, password }, overrideAccess: false })
      if (!token || user?.role !== role) return null
      const cookieStore = await cookies()
      const embedded = process.env.NODE_ENV !== 'production' && process.env.FIGMA_PUBLIC_URL?.startsWith('https://') === true
      cookieStore.set(cookieName, token, { httpOnly: true, secure: embedded || process.env.NODE_ENV === 'production', sameSite: embedded ? 'none' : 'lax', partitioned: embedded, path: '/', ...(remember ? { maxAge: 7 * 86_400 } : {}) })
      return user
    },
    async logout() {
      const cookieStore = await cookies()
      const embedded = process.env.NODE_ENV !== 'production' && process.env.FIGMA_PUBLIC_URL?.startsWith('https://') === true
      cookieStore.set(cookieName, '', { path: '/', maxAge: 0, httpOnly: true, secure: embedded || process.env.NODE_ENV === 'production', sameSite: embedded ? 'none' : 'lax', partitioned: embedded })
    },
  }
}

export const labAuth = createAppAuth('users')
