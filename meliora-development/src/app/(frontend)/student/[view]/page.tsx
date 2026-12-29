import { notFound } from 'next/navigation'
import Student from '../../meliora/student'

const views = ['details', 'overview', 'book', 'bookings', 'qr', 'history', 'waiting', 'reports', 'submit-report', 'notifications'] as const
export function generateStaticParams() { return views.map((view) => ({ view })) }

export default async function StudentPage({ params }: { params: Promise<{ view: string }> }) {
  const { view } = await params
  const route = views.find((item) => item === view)
  if (!route) notFound()
  return <Student view={route} />
}
