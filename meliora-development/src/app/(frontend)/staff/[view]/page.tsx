import { notFound } from 'next/navigation'
import Staff from '../../meliora/staff'

const views = ['sign-in', 'dashboard', 'requests', 'bookings', 'projects', 'pcs', 'inventory', 'maintenance', 'sessions', 'reports', 'waiting', 'students', 'settings', 'availability', 'verification'] as const
export function generateStaticParams() { return views.map((view) => ({ view })) }

export default async function StaffPage({ params }: { params: Promise<{ view: string }> }) {
  const { view } = await params
  const route = views.find((item) => item === view)
  if (!route) notFound()
  return <Staff view={route} />
}
