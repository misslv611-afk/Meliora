'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { dateLabel, durationLabel, endTime, labDate } from '@/lib/lab-schedule'
import { lab, labelStatus, referenceLabel, studentName, useLab, workstationName, type Account, type Booking, type PC, type Report, type Waiting } from './client'
import { Action, Art, Asset, Dialog, Field, icons } from './ui'
import { AccountForm, BookingFields, ErrorLine, Pill, QRDialog, eyebrow, selectClass } from './student'
import ProjectManagement from './staff-projects'

type View = 'sign-in' | 'dashboard' | 'requests' | 'bookings' | 'projects' | 'pcs' | 'inventory' | 'maintenance' | 'sessions' | 'reports' | 'waiting' | 'students' | 'settings' | 'availability' | 'verification'
const headings: Record<View, string> = { 'sign-in': 'Welcome Back, Admin', dashboard: 'Admin Dashboard', requests: 'Booking Requests', bookings: 'Booking Management', projects: 'Project Management', pcs: 'PC Management', inventory: 'PC inventory', maintenance: 'Maintenance & Reports', sessions: 'Session Reports & Lab Usage', reports: 'Reports & Complaints', waiting: 'Waiting List Management', students: 'Student Management', settings: 'Admin Settings', availability: 'PC availability', verification: 'QR Verification' }
const nav: [string, View, string][] = [
  ['Dashboard Overview', 'dashboard', icons.monitor], ['Booking Requests', 'requests', icons.clock], ['Booking Management', 'bookings', icons.check],
  ['Waiting List', 'waiting', icons.clock], ['PC Management', 'pcs', icons.monitor], ['Student Management', 'students', '380fc2704ebaffe8.svg'], ['Project Management', 'projects', icons.check],
  ['Reports & Analytics', 'sessions', icons.arrow], ['Settings', 'settings', icons.wrench],
]
const operations: [string, View, string][] = [['PC overview', 'pcs', icons.wrench], ['Maintenance', 'maintenance', icons.wrench], ['Sessions', 'sessions', icons.wrench], ['Lab Management', 'availability', ''], ['QR Verification', 'verification', ''], ['Reports & Complaints', 'reports', '']]
const pane = 'rounded-xl bg-paper p-6'
const subheading = 'font-label text-2xl leading-8 font-semibold'

export default function Staff({ view }: { view: View }) {
  const router = useRouter()
  const session = useLab('session', { user: null as Account | null })
  const operator = session.data.user?.role === 'operator' ? session.data.user : null
  const scope = view !== 'sign-in' && operator
  const pcs = useLab(scope ? 'pcs' : null, { docs: [] as PC[] })
  const bookings = useLab(scope ? 'bookings?scope=staff' : null, { docs: [] as Booking[] })
  const reports = useLab(scope && (view === 'reports' || view === 'maintenance') ? 'reports' : null, { docs: [] as Report[] })
  const waiting = useLab(scope && (view === 'waiting' || view === 'dashboard') ? 'waiting?scope=staff' : null, { docs: [] as Waiting[] })
  const [feedback, setFeedback] = useState('')
  async function logout() {
    try { await lab('session/logout', {}); session.setData({ user: null }); router.push('/staff/sign-in') } catch (e) { setFeedback((e as Error).message) }
  }
  if (view === 'sign-in') return <main className="relative grid min-h-dvh place-items-center overflow-hidden bg-[linear-gradient(115deg,#686371,#5d6b73)] px-4 py-8 font-inter text-ink" data-node-id="466:2352">
    <Art src="74e6898747923c3e.png" alt="MELIORA optical AI illustration" className="absolute top-1/2 -left-[160px] h-[min(70dvh,700px)] w-[min(62vw,840px)] -translate-y-1/2 rounded-xl opacity-52" />
    <section className="relative z-10 grid w-full max-w-[536px] gap-4 rounded-xl bg-paper px-6 py-8 shadow-[0_20px_70px_#54457517] sm:px-12 sm:py-10">
      <p className="text-center font-brand text-[32px] leading-10 font-light tracking-[.5px]">MELIORA</p>
      <p className="text-center text-xs">LABORATORY ADMINISTRATION</p>
      <h1 className="text-center font-brand text-[clamp(44px,5.6vw,64px)] leading-[1.06] font-light tracking-[-.5px]">Welcome Back, Admin</h1>
      <p className="text-center leading-6">Sign in to manage PC bookings and laboratory sessions.</p>
      {operator ? <div className="grid gap-3"><Action href="/staff/dashboard">Continue to dashboard</Action><Action tone="blue" onClick={logout}>Sign out</Action><Action href="/" tone="blue">Back to Home</Action></div> : <AccountForm role="operator" onSuccess={(user) => { session.setData({ user }); router.push('/staff/dashboard') }} />}
      <ErrorLine text={feedback} />
      <p className="text-center text-xs">Secure access · Authorized administrators only</p>
    </section>
  </main>
  if (!operator) return <main className="grid min-h-dvh place-items-center bg-paper p-5 text-ink"><section className="rounded-xl bg-white p-8"><h1 className="mb-4 font-brand text-5xl font-light">MELIORA</h1>{session.loading ? <p>Checking administrator access…</p> : <><p className="mb-4">Sign in with a laboratory administrator account.</p><Action href="/staff/sign-in">Sign In</Action></>}<ErrorLine text={session.error} /></section></main>

  const entries = bookings.data.docs
  const computers = pcs.data.docs
  const pending = entries.filter((entry) => entry.status === 'pending')
  const active = entries.filter((entry) => entry.status === 'active')
  const available = computers.filter((pc) => pc.status === 'available' && !active.some((entry) => (typeof entry.workstation === 'object' ? entry.workstation?.id : entry.workstation) === pc.id))
  const stat = (label: string, value: number, note: string, color: string, target: View) => <Link key={label} href={`/staff/${target}`} className={`grid min-h-[145px] gap-2 rounded-xl p-6 ${color}`}><span className="flex items-center gap-3 text-xs"><Asset file={icons.monitor} />{note}</span><b className="text-4xl font-semibold">{value}</b><span className="text-sm">{label}</span></Link>

  return <main className="mx-auto grid min-h-dvh max-w-[1920px] font-inter text-ink lg:grid-cols-[240px_minmax(0,1fr)]">
    <aside className="bg-paper p-4">
      <Link href="/" className="mx-2 block font-brand text-[32px] leading-10 font-light">MELIORA</Link><p className="mx-2 mt-2 mb-6 text-xs">ADMIN WORKSPACE</p>
      <nav aria-label="Admin workspace" className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-1">
        {nav.map(([name, target, icon]) => <NavItem key={target} name={name} target={target} icon={icon} current={view} />)}
        <button type="button" className="flex min-h-11 items-center gap-3 p-3 text-left text-sm" onClick={logout}><Asset file={icons.arrow} /> Logout</button>
      </nav>
      <div className="mt-8 px-2"><p className="text-xs">LABORATORY A</p><p className="mt-2 text-sm">Systems running smoothly</p><p className="mt-2 text-xs">{computers.length} workstations · Campus north</p></div>
      <nav aria-label="Laboratory operations" className="mt-8 grid grid-cols-2 gap-1 sm:grid-cols-3 lg:mt-16 lg:grid-cols-1">{operations.map(([name, target, icon]) => <NavItem key={target} name={name} target={target} icon={icon} current={view} />)}</nav>
    </aside>
    <div className="min-w-0">
      <header className="flex min-h-20 flex-wrap items-center justify-between gap-x-4 bg-paper px-5 text-sm sm:px-10">
        <span>The digital commons</span><span>Laboratory A / Admin portal</span>
        <Dialog label={<><Asset file={icons.clock} /> {pending.length} new</>} title="Admin notifications" triggerClass="gap-2"><p className="mb-4">{pending.length} booking {pending.length === 1 ? 'request is' : 'requests are'} awaiting review.</p><Action href="/staff/requests">Review requests</Action></Dialog><span>{operator.name}</span>
      </header>
      <div className="grid gap-6 px-5 py-7 sm:px-10 lg:py-8">
        <div className="flex flex-wrap items-center justify-between gap-5"><div><p className={eyebrow}>{view === 'projects' ? 'Admin Workspace' : 'Admin Booking Management'}</p><h1 className="mt-2 font-brand text-[clamp(46px,5vw,64px)] leading-[1.06] font-light">{headings[view]}</h1>
          <p className="mt-3">{view === 'dashboard' ? 'Your laboratory overview, booking activity and student session management.' : view === 'pcs' ? 'A live view of your workstations, availability and assigned student sessions.' : view === 'inventory' ? 'Manage your campus PCs, specifications and availability.' : view === 'requests' ? 'Review and respond to student booking requests.' : view === 'sessions' || view === 'maintenance' ? 'Monitor workstation health, resolve technical issues and track laboratory usage.' : ''}</p></div>
          {view === 'dashboard' && <Action href="/staff/requests" className="min-w-52 rounded-lg">Review requests</Action>}
        </div>
        <ErrorLine text={feedback || pcs.error || bookings.error || reports.error || waiting.error} />
        {view === 'dashboard' && <>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
            {stat('Total PCs', computers.length, 'Across all laboratories', 'bg-white', 'inventory')}{stat('Available PCs', available.length, 'Ready to book', 'bg-sky', 'inventory')}{stat('Active Sessions', active.length, 'Current sessions', 'bg-white', 'sessions')}
            {stat('Total Bookings', entries.length, 'Shared booking records', 'bg-lilac', 'requests')}{stat('Upcoming Bookings', entries.filter((entry) => entry.status === 'confirmed' && entry.day >= labDate()).length, 'Confirmed future sessions', 'bg-white', 'bookings')}{stat('Waiting List', waiting.data.docs.filter((entry) => entry.status === 'waiting').length, 'Requests awaiting an offer', 'bg-rose', 'waiting')}
          </div>
          <div className="grid gap-5 xl:grid-cols-[1.6fr_1fr]">
            <section className={pane}><h2 className={subheading}>Student Booking Overview</h2><div className="my-4 grid gap-3">
              {entries.slice(0, 3).map((entry) => <div key={entry.id} className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm">{referenceLabel(entry.reference)}</p><p className="font-robotomono text-xs font-light">{studentName(entry)} / {workstationName(entry)}</p></div><Pill value={entry.status} /><StaffBookingDialog entry={entry} refresh={bookings.refresh} /></div>)}
              {!entries.length && <p className="text-sm">{bookings.loading ? 'Loading booking activity…' : 'No student bookings yet.'}</p>}
            </div><Action href="/staff/bookings" tone="blue" className="min-w-56">Booking Management</Action></section>
            <section className={pane}><h2 className={subheading}>PC Availability Overview</h2><p className="mt-4 flex items-center gap-4"><b className="text-4xl">{available.length}</b><Pill value="available" /></p><div aria-hidden="true" className="mt-4 flex h-4 overflow-hidden rounded-full bg-lilac"><span className="bg-sky" style={{ width: `${computers.length ? available.length * 100 / computers.length : 0}%` }} /></div><Link href="/staff/inventory" className="mt-3 inline-flex min-h-11 items-center text-sm">View PC Management →</Link></section>
            <section className={pane}><h2 className={subheading}>Lab sessions · {dateLabel(labDate())}</h2><div className="mt-4 grid gap-3">{active.length ? active.map((entry) => <div key={entry.id} className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm">{workstationName(entry)} · {studentName(entry)}</p><StaffBookingDialog entry={entry} refresh={bookings.refresh} label="Open current session" /></div>) : <p className="text-sm">No active lab sessions.</p>}</div></section>
            <section className={pane}><h2 className={subheading}>Waiting List Overview</h2><p className="my-4 text-sm">Review waiting requests by project deadline and offer an available slot.</p><Action href="/staff/waiting" tone="blue">Manage waiting list</Action></section>
            <section className={pane}><h2 className={subheading}>Upcoming Project Deadlines</h2><ul className="mt-4 grid gap-2 text-sm">{entries.filter((entry) => typeof entry.project === 'object' && entry.project?.deadline >= labDate()).slice(0, 3).map((entry) => typeof entry.project === 'object' && <li key={entry.id}>{dateLabel(entry.project.deadline)} · {entry.project.title}</li>)}</ul>{!entries.length && <p className="mt-3 text-sm">No project deadlines from reservations yet.</p>}</section>
            <section className={pane}><h2 className={subheading}>Recent Admin Activity</h2><p className="mt-3 text-sm">Review the latest status of requests in Booking Management.</p><Action href="/staff/bookings" tone="blue" className="mt-4">View bookings</Action></section>
          </div>
        </>}
        {(view === 'requests' || view === 'bookings') && <StaffBookings bookings={view === 'requests' ? pending : entries} refresh={bookings.refresh} />}
        {view === 'projects' && <ProjectManagement />}
        {(view === 'pcs' || view === 'availability') && <><Action href="/staff/inventory" className="w-fit min-w-52 rounded-lg">View inventory</Action><div className="flex flex-wrap gap-3"><span className="rounded-full bg-sky px-4 py-2 text-xs">{available.length} Available</span><span className="rounded-full bg-lilac px-4 py-2 text-xs">{active.length} In use</span><span className="rounded-full bg-rose px-4 py-2 text-xs">{computers.filter((entry) => entry.status === 'maintenance').length} Maintenance</span></div>
          <div className="grid gap-5 md:grid-cols-2">{computers.map((pc) => <Link href="/staff/inventory" key={pc.id} className={pane}><Asset file={icons.monitor} /><div className="mt-4 flex flex-wrap items-center justify-between gap-2"><h2 className={subheading}>{pc.code}</h2><Pill value={pc.status === 'available' && !available.some((item) => item.id === pc.id) ? 'in-use' : pc.status} /></div><p className="mt-3 text-sm">{pc.lab} · {pc.specifications}</p></Link>)}</div>{!computers.length && <p>No PCs in inventory.</p>}</>}
        {view === 'inventory' && <Inventory pcs={computers} refresh={pcs.refresh} />}
        {(view === 'reports' || view === 'maintenance') && <Reports rows={reports.data.docs} pcs={computers} refresh={() => { reports.refresh(); pcs.refresh() }} maintenance={view === 'maintenance'} />}
        {view === 'sessions' && <Sessions rows={entries} />}
        {view === 'verification' && <VerifyQR refresh={bookings.refresh} />}
        {view === 'waiting' && <StaffWaiting entries={waiting.data.docs} refresh={waiting.refresh} />}
        {view === 'students' && <div className={pane}><h2 className={subheading}>Students with bookings</h2><ul className="mt-4 grid gap-3">{[...new Map(entries.flatMap((entry) => typeof entry.owner === 'object' && entry.owner ? [[entry.owner.id, entry.owner] as const] : [])).values()].map((user) => <li key={user.id}>{user.name} · {user.usn || 'No student ID'}</li>)}</ul>{!entries.length && <p>No students with bookings yet.</p>}</div>}
        {view === 'settings' && <section className={pane}><h2 className={subheading}>Administrator account</h2><p className="mt-3">{operator.name} · Laboratory operator</p><p className="mt-2">Account provisioning and password resets are managed by your laboratory administrator.</p><Action onClick={logout} tone="blue" className="mt-5">Sign out</Action></section>}
      </div>
    </div>
  </main>
}

function StaffWaiting({ entries, refresh }: { entries: Waiting[]; refresh: () => void }) {
  const [busy, setBusy] = useState(''), [error, setError] = useState(''), [notice, setNotice] = useState('')
  async function offer(entry: Waiting) {
    setBusy(entry.id); setError(''); setNotice('')
    try { await lab(`waiting/${entry.id}/offer`, {}); setNotice('Slot offered. The student can review it in their waiting list.'); refresh() } catch (e) { setError((e as Error).message) } finally { setBusy('') }
  }
  return <section className="grid gap-4"><h2 className={subheading}>Waiting requests</h2><p>Requests are sorted by project deadline, then joining time. An offer does not reserve the slot.</p><ErrorLine text={error} />{notice && <p role="status">{notice}</p>}
    <DataTable labels={['Student', 'Workstation', 'Requested session', 'Project deadline', 'Status', 'Actions']} rows={entries.map((entry) => [
      typeof entry.owner === 'object' ? entry.owner.name : 'Student',
      typeof entry.workstation === 'object' ? entry.workstation.code : 'Workstation',
      `${dateLabel(entry.day)} · ${entry.start} IST`, dateLabel(entry.deadline),
      <Pill key={entry.id} value={entry.status} />,
      entry.status === 'waiting' ? <Action key={entry.id} tone="blue" disabled={Boolean(busy)} onClick={() => offer(entry)}>{busy === entry.id ? 'Checking…' : 'Offer slot'}</Action> : 'Offer sent',
    ])} />
  </section>
}

function NavItem({ name, target, icon, current }: { name: string; target: View; icon: string; current: View }) {
  return <Link href={`/staff/${target}`} aria-current={current === target ? 'page' : undefined} className={`flex min-h-11 items-center gap-3 rounded-lg p-3 text-sm ${current === target ? 'bg-lilac' : ''}`}>{icon && <Asset file={icon} />}{name}</Link>
}

function StaffBookingDialog({ entry, refresh, label = 'View Details' }: { entry: Booking; refresh: () => void; label?: string }) {
  return <Dialog label={<>{label}<Asset file={icons.arrow} /></>} title="Selected booking details" triggerClass="min-h-11 gap-3 border border-ink bg-sky px-4 text-sm">
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><h3 className={subheading}>{referenceLabel(entry.reference)}</h3><Pill value={entry.status} /></div>
    <BookingFields entry={entry} /><p className="my-5 text-sm">{entry.purpose}</p>
    <Decision entry={entry} refresh={refresh} />
  </Dialog>
}

function Decision({ entry, refresh }: { entry: Booking; refresh: () => void }) {
  const [busy, setBusy] = useState(false), [reason, setReason] = useState(''), [reject, setReject] = useState(false), [message, setMessage] = useState(''), [error, setError] = useState('')
  async function change(action: string) {
    setBusy(true); setError(''); setMessage('')
    try { const { doc } = await lab<{ doc: Booking }>(`bookings/${entry.id}/${action}`, { reason }); setMessage(`Booking ${labelStatus(doc.status).toLowerCase()}.`); setReject(false); refresh() } catch (e) { setError((e as Error).message) } finally { setBusy(false) }
  }
  return <div className="grid gap-3">
    <ErrorLine text={error} />{message && <p role="status" className="rounded-lg bg-sky p-3 text-sm">{message}</p>}
    <div className="flex flex-wrap gap-3">
      {entry.status === 'pending' && !message && <><Action disabled={busy} onClick={() => change('approve')}>Approve Booking</Action><Action disabled={busy} tone="blue" onClick={() => setReject(!reject)}>Reject Booking</Action></>}
      {entry.status === 'confirmed' && !message && <><QRDialog entry={entry} /><Action disabled={busy} onClick={() => change('check-in')}>Check in</Action></>}
      {entry.status === 'active' && !message && <Action disabled={busy} onClick={() => change('complete')}>Complete session</Action>}
    </div>
    {reject && <form className="grid gap-4" onSubmit={(e) => { e.preventDefault(); void change('reject') }}><label className="grid gap-2 text-sm">Rejection reason<textarea className={selectClass} value={reason} onChange={(e) => setReason(e.target.value)} required maxLength={500} /></label><Action type="submit" disabled={busy || !reason.trim()}>Confirm rejection</Action></form>}
  </div>
}

function StaffBookings({ bookings, refresh }: { bookings: Booking[]; refresh: () => void }) {
  const [query, setQuery] = useState(''), [status, setStatus] = useState(''), [sort, setSort] = useState('new'), [date, setDate] = useState('')
  const visible = bookings.filter((entry) => `${entry.reference} ${studentName(entry)} ${workstationName(entry)}`.toLowerCase().includes(query.toLowerCase()) && (!status || status === entry.status) && (!date || date === entry.day))
  if (sort === 'old') visible.reverse()
  return <>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Field label="Search booking requests" value={query} onChange={(e) => setQuery(e.target.value)} />
      <Field label="Booking date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <label className="grid gap-2 text-sm">Booking status<select className={selectClass} value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All statuses</option>{['pending', 'confirmed', 'active', 'completed', 'rejected', 'cancelled'].map((value) => <option value={value} key={value}>{labelStatus(value)}</option>)}</select></label>
      <label className="grid gap-2 text-sm">Sort requests<select className={selectClass} value={sort} onChange={(e) => setSort(e.target.value)}><option value="new">Newest first</option><option value="old">Oldest first</option></select></label>
    </div>
    <div className="grid gap-5">{visible.map((entry) => <article key={entry.id} className={`${pane} grid gap-4`}><div className="flex flex-wrap items-center justify-between gap-3"><h2 className={subheading}>{referenceLabel(entry.reference)}</h2><Pill value={entry.status} /></div><BookingFields entry={entry} /><div className="flex flex-wrap items-start gap-3"><StaffBookingDialog entry={entry} refresh={refresh} /><Decision entry={entry} refresh={refresh} /></div></article>)}</div>
    {!visible.length && <p className={pane}>No bookings match this view.</p>}
  </>
}

function Inventory({ pcs, refresh }: { pcs: PC[]; refresh: () => void }) {
  const [query, setQuery] = useState(''), [status, setStatus] = useState(''), [location, setLocation] = useState('')
  const visible = pcs.filter((pc) => `${pc.code} ${pc.lab}`.toLowerCase().includes(query.toLowerCase()) && (!status || status === pc.status) && (!location || location === pc.lab))
  return <>
    <div className="flex flex-wrap items-center justify-between gap-3"><p>Manage your campus PCs, specifications and availability.</p><PCFormDialog refresh={refresh} /></div>
    <div className="grid gap-4 sm:grid-cols-3">{[['Total PCs', pcs.length, 'Registered workstations'], ['Available', pcs.filter((item) => item.status === 'available').length, 'Ready for student bookings'], ['Maintenance Required', pcs.filter((item) => item.status === 'maintenance').length, 'Needs administrator attention']].map(([name, value, note]) => <section key={name} className={pane}><h2 className="text-sm">{name}</h2><p className="my-2 text-4xl font-semibold">{value}</p><p className="text-sm">{note}</p></section>)}</div>
    <div className="grid gap-4 sm:grid-cols-3"><Field label="Search PC ID or lab" value={query} onChange={(e) => setQuery(e.target.value)} /><label className="grid gap-2 text-sm">Laboratory<select className={selectClass} value={location} onChange={(e) => setLocation(e.target.value)}><option value="">All labs</option>{[...new Set(pcs.map((item) => item.lab))].map((value) => <option key={value}>{value}</option>)}</select></label><label className="grid gap-2 text-sm">Status<select className={selectClass} value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All statuses</option>{['available', 'maintenance', 'offline'].map((value) => <option value={value} key={value}>{labelStatus(value)}</option>)}</select></label></div>
    <p className="text-sm">Showing {visible.length} of {pcs.length} PCs</p>
    <DataTable labels={['PC ID', 'Location', 'Specifications', 'Status', 'Actions']} rows={visible.map((pc) => [pc.code, pc.lab, pc.specifications, <Pill key={pc.id} value={pc.status} />, <PCFormDialog key={pc.id} pc={pc} refresh={refresh} />])} />
  </>
}

function PCFormDialog({ pc, refresh }: { pc?: PC; refresh: () => void }) {
  const [busy, setBusy] = useState(false), [error, setError] = useState('')
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError('')
    const form = event.currentTarget
    try { await lab(pc ? `pcs/${pc.id}` : 'pcs', Object.fromEntries(new FormData(form))); if (!pc) form.reset(); form.closest('dialog')?.close(); refresh() } catch (e) { setError((e as Error).message) } finally { setBusy(false) }
  }
  return <Dialog title={pc ? 'Edit PC details' : 'Add new PC'} label={pc ? 'Edit details →' : 'Add new PC →'} triggerClass="min-h-11 rounded border border-ink bg-sky px-4 text-sm">
    <form onSubmit={save} className="grid gap-4"><Field label="PC ID" name="code" placeholder="PC-01" defaultValue={pc?.code} maxLength={24} required /><Field label="Location" name="lab" defaultValue={pc?.lab || 'AI Laboratory'} maxLength={80} required /><Field label="Specifications" name="specifications" defaultValue={pc?.specifications} maxLength={240} required />
      <label className="grid gap-2 text-sm">Status<select className={selectClass} name="status" defaultValue={pc?.status || 'available'}><option value="available">Available</option><option value="maintenance">Maintenance Required</option><option value="offline">Offline</option></select></label>
      <ErrorLine text={error} /><Action type="submit" disabled={busy}>{busy ? 'Saving…' : pc ? 'Save Changes' : 'Add PC'}</Action>
    </form>
  </Dialog>
}

function DataTable({ labels, rows }: { labels: string[]; rows: ReactNode[][] }) {
  return <div className="overflow-x-auto rounded-xl border border-ink/10"><table className="w-full border-collapse text-left text-sm"><thead className="bg-paper"><tr>{labels.map((label) => <th scope="col" className="px-4 py-4 font-semibold" key={label}>{label}</th>)}</tr></thead><tbody>{rows.map((row, index) => <tr key={index} className="border-t border-ink/10">{row.map((cell, column) => <td key={column} className="px-4 py-3">{cell}</td>)}</tr>)}</tbody></table>{!rows.length && <p className="px-4 py-5 text-sm">No records match this view.</p>}</div>
}

function Reports({ rows, pcs, refresh, maintenance }: { rows: Report[]; pcs: PC[]; refresh: () => void; maintenance: boolean }) {
  const [query, setQuery] = useState(''), [category, setCategory] = useState(''), [priority, setPriority] = useState(''), [status, setStatus] = useState('')
  const shown = rows.filter((item) => (!category || item.category === category) && (!priority || item.priority === priority) && (!status || item.status === status) && `${item.title} ${item.id}`.toLowerCase().includes(query.toLowerCase()))
  return <>
    {maintenance && <><div className="flex flex-wrap gap-3"><Action href="/staff/maintenance">Maintenance Management</Action><Action href="/staff/sessions" tone="blue">Session Reports &amp; Lab Usage</Action></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[['Total Issues Reported', rows.length], ['New Issues', rows.filter((item) => item.status === 'submitted').length], ['Under Maintenance', pcs.filter((pc) => pc.status === 'maintenance').length], ['Resolved Issues', rows.filter((item) => item.status === 'resolved').length]].map(([label, value]) => <div key={label} className={pane}><p className="text-sm">{label}</p><b className="mt-2 block text-4xl">{value}</b></div>)}</div></>}
    <h2 className={subheading}>{maintenance ? 'Maintenance Reports' : 'Reports & Complaints'}</h2>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Field label="Search report ID or title" value={query} onChange={(e) => setQuery(e.target.value)} />
      {[['Category', category, setCategory, ['hardware', 'software', 'qr', 'other']], ['Priority', priority, setPriority, ['low', 'normal', 'high']], ['Status', status, setStatus, ['submitted', 'in-review', 'resolved']]].map(([label, value, setter, options]) => <label key={String(label)} className="grid gap-2 text-sm">{String(label)}<select className={selectClass} value={String(value)} onChange={(e) => (setter as (value: string) => void)(e.target.value)}><option value="">All {String(label).toLowerCase()}</option>{(options as string[]).map((option) => <option key={option} value={option}>{labelStatus(option)}</option>)}</select></label>)}
    </div>
    <DataTable labels={['Title', 'Workstation', 'Category', 'Priority', 'Status', 'Actions']} rows={shown.map((entry) => [entry.title, pcs.find((pc) => pc.id === entry.workstation)?.code || '—', labelStatus(entry.category), labelStatus(entry.priority), <Pill key={entry.id} value={entry.status} />, <ReportDialog key={entry.id} report={entry} pc={pcs.find((pc) => pc.id === entry.workstation)} refresh={refresh} />])} />
  </>
}

function ReportDialog({ report, pc, refresh }: { report: Report; pc?: PC; refresh: () => void }) {
  const [busy, setBusy] = useState(false), [error, setError] = useState(''), [note, setNote] = useState('')
  async function resolve(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError('')
    const form = event.currentTarget
    try { await lab(`reports/${report.id}`, Object.fromEntries(new FormData(form))); form.closest('dialog')?.close(); refresh() } catch (e) { setError((e as Error).message) } finally { setBusy(false) }
  }
  return <Dialog label="View Details ↗" title={report.title} triggerClass="underline"><p className="mb-5">{report.description}</p>
    <form className="grid gap-4" onSubmit={resolve}>
      <label className="grid gap-2 text-sm">Change status<select className={selectClass} name="status" defaultValue={report.status}><option value="submitted">Submitted</option><option value="in-review">Under Review</option><option value="resolved">Resolved</option></select></label>
      <label className="grid gap-2 text-sm">Update priority<select className={selectClass} name="priority" defaultValue={report.priority}><option value="low">Low</option><option value="normal">Normal</option><option value="high">High</option></select></label>
      <label className="grid gap-2 text-sm">Admin response / Resolution notes<textarea className={selectClass} defaultValue={report.response} name="response" maxLength={2000} /></label>
      <ErrorLine text={error} />{note && <p role="status">{note}</p>}
      <div className="flex flex-wrap gap-3"><Action type="submit" disabled={busy}>Save report</Action>{pc && pc.status !== 'maintenance' && <Action tone="blue" disabled={busy} onClick={async () => { setBusy(true); try { await lab(`pcs/${pc.id}`, { ...pc, status: 'maintenance' }); setNote(`${pc.code} is under maintenance.`); refresh() } catch (e) { setError((e as Error).message) } finally { setBusy(false) } }}>Mark Under Maintenance</Action>}</div>
    </form>
  </Dialog>
}

function Sessions({ rows }: { rows: Booking[] }) {
  const [filter, setFilter] = useState('')
  const completed = rows.filter((entry) => entry.status === 'completed')
  const shown = completed.filter((entry) => !filter || entry.day === filter)
  const avg = shown.length ? Math.round(shown.reduce((total, entry) => total + entry.minutes, 0) / shown.length) : 0
  return <>
    <div className="flex flex-wrap gap-3"><Action href="/staff/maintenance" tone="blue">Maintenance Management</Action><Action href="/staff/sessions">Session Reports &amp; Lab Usage</Action></div>
    <Field label="Session date" type="date" value={filter} onChange={(e) => setFilter(e.target.value)} onClear={() => setFilter('')} className="max-w-72" />
    <div className="grid gap-5 sm:grid-cols-2"><div className={pane}><p>Total Sessions</p><b className="mt-2 block text-4xl">{shown.length}</b><p className="mt-2 text-sm">Completed sessions</p></div><div className={pane}><p>Average Session</p><b className="mt-2 block text-4xl">{avg} min</b><p className="mt-2 text-sm">Average reserved duration</p></div></div>
    <h2 className={subheading}>Session Reports</h2>
    <DataTable labels={['Session ID', 'Student', 'PC ID', 'Session Time', 'Duration', 'Session Status']} rows={shown.map((entry) => [referenceLabel(entry.reference), studentName(entry), workstationName(entry), `${dateLabel(entry.day)} · ${entry.start}–${endTime(entry.start, entry.minutes)} IST`, durationLabel(entry.minutes), labelStatus(entry.status)])} />
  </>
}

function VerifyQR({ refresh }: { refresh: () => void }) {
  const [entry, setEntry] = useState<Booking | null>(null), [error, setError] = useState(''), [busy, setBusy] = useState(false)
  const [camera, setCamera] = useState(false), [code, setCode] = useState('')
  const video = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    if (!camera) return
    let active = true, stream: MediaStream | undefined, timer: ReturnType<typeof setTimeout> | undefined
    const preview = video.current
    const Detector = (window as Window & { BarcodeDetector?: new (settings: { formats: string[] }) => { detect: (source: HTMLVideoElement) => Promise<{ rawValue: string }[]> } }).BarcodeDetector
    async function scan() {
      try {
        if (!Detector || !preview || !navigator.mediaDevices?.getUserMedia) throw new Error('Camera QR scanning is not supported here. Paste the scanned code instead.')
        const detector = new Detector({ formats: ['qr_code'] })
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false })
        if (!active) { stream.getTracks().forEach((track) => track.stop()); return }
        preview.srcObject = stream
        await preview.play()
        async function readFrame() {
          if (!active || !preview) return
          try {
            const [result] = await detector.detect(preview)
            if (!active) return
            if (result?.rawValue) { setCode(result.rawValue.slice(0, 100)); setCamera(false); return }
            timer = setTimeout(readFrame, 250)
          } catch { if (active) { setError('Could not read the camera feed. Paste the scanned code instead.'); setCamera(false) } }
        }
        void readFrame()
      } catch (e) { if (active) { setError(e instanceof DOMException ? 'Could not access the camera. Check permission or paste the scanned code.' : (e as Error).message); setCamera(false) } }
    }
    void scan()
    return () => { active = false; clearTimeout(timer); stream?.getTracks().forEach((track) => track.stop()); if (preview) preview.srcObject = null }
  }, [camera])
  async function verify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setCamera(false); setBusy(true); setError(''); setEntry(null)
    try { const { doc } = await lab<{ doc: Booking }>('verify-qr', { code }); setEntry(doc) } catch (e) { setError((e as Error).message) } finally { setBusy(false) }
  }
  return <section className={`${pane} grid gap-4`}><h2 className={subheading}>Verify a booking QR pass</h2><p className="text-sm">Scan with a supported camera or paste the full QR value. Then select Verify QR.</p>
    <Action tone="blue" disabled={busy} className="w-fit" onClick={() => { setError(''); setCamera(!camera) }}>{camera ? 'Stop camera' : 'Scan with camera'}</Action>
    {camera && <video aria-label="QR camera preview" ref={video} playsInline muted className="aspect-video w-full max-w-lg rounded-lg bg-ink" />}
    <form className="grid max-w-lg gap-3" onSubmit={verify}><Field label="Scanned booking code" name="code" maxLength={100} value={code} onChange={(event) => { setCode(event.target.value); setEntry(null) }} required /><Action disabled={busy} type="submit">Verify QR</Action></form><ErrorLine text={error} />{entry && <p role="status">{referenceLabel(entry.reference)} · {labelStatus(entry.status)} · {dateLabel(entry.day)}. Check in from Booking Management.</p>}{entry && <Action tone="blue" href="/staff/bookings" onClick={refresh}>Booking Management</Action>}</section>
}
