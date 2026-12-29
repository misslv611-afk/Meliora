'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { dateLabel, durationLabel, endTime, labDate, slotTime, starts } from '@/lib/lab-schedule'
import { Action, Art, Asset, Dialog, Field, Support, icons } from './ui'
import { lab, labName, labelStatus, referenceLabel, useLab, workstationName, type Account, type Booking, type PC, type Project, type Report, type Waiting } from './client'
import Wizard from './wizard'

type View = 'details' | 'overview' | 'book' | 'bookings' | 'qr' | 'history' | 'waiting' | 'reports' | 'submit-report' | 'notifications'
type Identity = { name: string; usn: string }
const sample = { name: 'Sample Student', usn: '1VE25CS075' }
const sessionStart = { user: null as Account | null }
const headings = { bookings: 'My Bookings', qr: 'My Booking QR Codes', history: 'Session History', waiting: 'Waiting List', reports: 'My Reports', 'submit-report': 'Submit a Report', notifications: 'Notifications' }
export const eyebrow = 'font-inter-semibold text-[11px] leading-4 font-semibold tracking-[1.5px] uppercase'
export const box = 'rounded-xl border border-lilac bg-white p-6 sm:p-8'
export const selectClass = 'min-h-12 w-full rounded-xl border border-lilac bg-white px-4 py-2 text-sm'
const brand = 'font-brand text-[32px] leading-10 font-light tracking-[.5px]'

export function ErrorLine({ text }: { text: string }) { return text ? <p role="alert" className="rounded-lg border border-[#750a1a]/35 bg-rose px-4 py-3 text-sm text-[#750a1a]">{text}</p> : null }
export function Pill({ value }: { value: string }) {
  return <span className={`rounded-full px-4 py-1.5 font-inter text-xs ${['available', 'confirmed', 'completed', 'resolved'].includes(value) ? 'bg-sky' : ['cancelled', 'rejected', 'maintenance', 'pending', 'high'].includes(value) ? 'bg-rose' : 'bg-lilac'}`}>{labelStatus(value)}</span>
}

export function AccountForm({ role = 'student', identity = sample, onSuccess }: { role?: 'student' | 'operator'; identity?: Identity; onSuccess: (user: Account) => void }) {
  const [signup, setSignup] = useState(false), [show, setShow] = useState(false), [busy, setBusy] = useState(false), [error, setError] = useState('')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true); setError('')
    const values = new FormData(event.currentTarget)
    try {
      const { user } = await lab<{ user: Account }>(`session/${signup ? 'signup' : 'login'}`, { ...identity, ...Object.fromEntries(values), remember: values.has('remember'), role })
      onSuccess(user)
    } catch (e) { setError((e as Error).message) } finally { setBusy(false) }
  }
  return <form onSubmit={submit} className="grid gap-4 font-inter">
    {signup && <><Field label="Student Name" name="name" required defaultValue={identity.name} maxLength={100} /><Field label="USN" name="usn" required defaultValue={identity.usn} pattern="[A-Za-z0-9\\-]{5,24}" maxLength={24} /></>}
    <Field label={role === 'operator' ? 'Admin Username / Email' : 'Email'} type="email" name="email" required autoComplete="username" hint={role === 'operator' ? 'Use your administrator account.' : undefined} />
    <Field label="Password" type={show ? 'text' : 'password'} name="password" required minLength={signup ? 12 : undefined} maxLength={128} autoComplete={signup ? 'new-password' : 'current-password'} hint={role === 'operator' ? 'Your password is kept private.' : signup ? 'Use at least 12 characters.' : undefined} />
    <div className="flex flex-wrap items-center justify-between gap-2 font-label text-sm font-semibold">
      <button type="button" className="min-h-11" aria-pressed={show} onClick={() => setShow(!show)}>{show ? 'Hide password' : 'Show password'}</button>
      {role === 'operator' && <Dialog label="Forgot Password?" title="Reset administrator access"><p className="font-inter text-sm">Contact the laboratory account administrator to reset access. Automated password reset is not configured.</p></Dialog>}
    </div>
    <label className="flex min-h-11 items-center gap-3 font-label text-sm font-semibold"><input type="checkbox" name="remember" /> Remember Me</label>
    <ErrorLine text={error} />
    <Action type="submit" disabled={busy} tone={role === 'operator' ? 'gradient' : 'dark'} className={role === 'operator' ? 'rounded-lg' : ''}>{busy ? 'Please wait…' : signup ? 'Create account' : 'Sign In'}</Action>
    {role === 'student' && <button type="button" className="min-h-11 text-sm underline" onClick={() => { setError(''); setSignup(!signup) }}>{signup ? 'Already registered? Sign in' : 'Create a student account'}</button>}
    {role === 'operator' && <Action href="/" tone="blue" className="rounded-lg">Back to Home</Action>}
  </form>
}

function ProfileForm({ identity, save }: { identity: Identity; save: (details: Identity) => void }) {
  const [name, setName] = useState(identity.name), [usn, setUsn] = useState(identity.usn)
  return <form className="grid gap-4" onSubmit={(event) => { event.preventDefault(); if (name.trim()) save({ name: name.trim(), usn: usn.trim().toUpperCase() }) }}>
    <Field label="Student Name" value={name} onChange={(event) => setName(event.target.value)} onClear={() => setName('')} hint="Your name as per college records." required maxLength={100} />
    <Field label="USN (University Seat Number)" value={usn} onChange={(event) => setUsn(event.target.value.toUpperCase())} onClear={() => setUsn('')} hint="Example: 1VE25CS075" required pattern="[A-Z0-9\\-]{5,24}" maxLength={24} />
    <Action type="submit">Continue</Action>
  </form>
}

const overviewLinks = [
  ['Overview', '/student/overview', "font-['SirinStencil:Regular']"],
  ['Book a PC', '/student/book', "font-['Sunshiney:Regular']"],
  ['My Bookings', '/student/bookings', "font-['ZCOOL_KuaiLe:Regular']"],
  ['Waiting List', '/student/waiting', "font-['ZCOOL_KuaiLe:Regular']"],
  ['PC Availability', '/student/overview#availability', "font-['Supermercado:Regular']"],
]

export function Student({ view }: { view: View }) {
  const router = useRouter()
  const [identity, setIdentity] = useState(sample)
  const session = useLab('session', sessionStart)
  const account = session.data.user?.role === 'student' ? session.data.user : null
  const bookingState = useLab(account && view !== 'details' ? 'bookings' : null, { docs: [] as Booking[] })
  const pcs = useLab(view !== 'details' ? 'pcs' : null, { docs: [] as PC[] })
  const rows = account ? bookingState.data.docs : []
  useEffect(() => {
    try {
      const value = JSON.parse(sessionStorage.getItem('meliora-student') || 'null') as Identity | null
      if (value?.name && value.usn) setIdentity(value)
    } catch {}
  }, [])
  const student = account ? { name: account.name, usn: account.usn || identity.usn } : identity
  function save(value: Identity) {
    setIdentity(value)
    try { sessionStorage.setItem('meliora-student', JSON.stringify(value)) } catch {}
  }
  function signedIn(user: Account) {
    session.setData({ user }); session.refresh(); bookingState.refresh()
  }
  const accountDialog = <Dialog label={account ? `${student.name} / ${student.usn}` : 'Sign in'} title={account ? 'Student Details' : 'Student Sign In'}>
    {account ? <div className="grid gap-4"><p>{student.name} · {student.usn}</p><button className="min-h-11 text-left underline" onClick={async () => { try { await lab('session/logout', {}); session.setData({ user: null }); session.refresh() } catch { session.refresh() } }}>Sign out</button></div> :
      <AccountForm identity={student} onSuccess={(user) => { signedIn(user); document.activeElement?.closest('dialog')?.close() }} />}
  </Dialog>
  if (view === 'details') return <main className="grid min-h-dvh place-items-center bg-[linear-gradient(115deg,#686371,#5d6b73)] px-4 py-8 text-ink">
    <section className="w-full max-w-[536px] rounded-xl bg-paper p-6 sm:p-8" data-node-id="618:4879">
      <p className={brand}>MELIORA</p><h1 className="mt-4 mb-4 font-brand text-[clamp(44px,5vw,64px)] leading-[1.06] font-light tracking-[-.5px]">Student Details</h1>
      <ProfileForm key={student.usn} identity={student} save={(value) => { save(value); router.push('/student/overview') }} />
      <Action href="/" tone="blue" className="mt-4 w-full">Back to Home</Action>
    </section>
  </main>
  if (view === 'book') return <Wizard identity={student} onIdentityChange={save} account={account} onSignIn={signedIn} pcs={pcs.data.docs} pcError={pcs.error} />
  if (view === 'waiting') return <WaitingList account={account} identity={student} pcs={pcs.data.docs} signIn={accountDialog} />
  if (view === 'overview') {
    const latest = rows.find((item) => item.status === 'active') ?? rows[0]
    const stats = [
      { label: 'Latest session', value: latest ? workstationName(latest) : '—', note: latest ? labelStatus(latest.status) : 'No sessions yet', color: 'bg-lilac', icon: icons.check, href: '/student/bookings' },
      { label: 'Upcoming Sessions', value: rows.filter((row) => row.status === 'confirmed').length, note: 'Your next reservations', color: 'bg-sky', icon: icons.clock, href: '/student/bookings' },
      { label: 'Available Computers', value: String(pcs.data.docs.filter((pc) => pc.status === 'available').length).padStart(2, '0'), note: 'PCs available to book', color: 'bg-rose', icon: icons.monitor, href: '#availability' },
      { label: 'Completed Sessions', value: rows.filter((row) => row.status === 'completed').length, note: 'View session history →', color: 'bg-[#ededef]', icon: icons.clock, href: '/student/history' },
    ]
    const actions = [['Report a PC Issue', 'Experiencing a PC problem? Let us know.', 'submit-report'], ['Manage lab session', 'View your booking pass and session status.', 'qr'], ['Submit a Report', 'Report a problem or share a concern.', 'submit-report'], ['My Reports', 'Track responses and resolution.', 'reports']]
    return <main className="min-h-dvh bg-[#faf9f7] text-ink" data-node-id="386:927">
      <div className="mx-auto max-w-[1440px] px-[5%]">
        <header className="flex min-h-[88px] flex-wrap items-center justify-between gap-x-5 border-b border-ink text-[#750a1a]">
          <Link href="/" className={`${brand} py-2`}>MELIORA</Link>
          <nav className="flex flex-wrap items-center gap-x-5 lg:gap-x-[clamp(20px,3vw,45px)]" aria-label="Student navigation">
            {overviewLinks.map(([label, href, font], i) => <Link key={href} href={href} aria-current={i === 0 ? 'page' : undefined} className={`flex min-h-11 items-center text-xl ${font} ${i === 0 ? 'underline underline-offset-[10px]' : ''}`}>{label}</Link>)}
            <Support />
            <Dialog label={<><span className="font-['Vast_Shadow:Regular']">Profile</span><Asset file={icons.profile} size={24} /></>} title="Student details" triggerClass="gap-4">
              {account ? <p>{student.name} · {student.usn}</p> : <ProfileForm identity={student} save={(value) => { save(value); document.activeElement?.closest('dialog')?.close() }} />}
              <div className="mt-4">{accountDialog}</div>
            </Dialog>
          </nav>
        </header>
        <div className="flex flex-wrap items-center justify-between gap-x-4 py-4">
          <Link href="/" className="inline-flex min-h-11 items-center font-['Langar:Regular'] text-xl text-[#750a1a] underline [font-variation-settings:'CTGR'_0,'wdth'_100]">← Back to homepage</Link>
          <p className="font-['Jacques_Francois_Shadow:Regular'] text-base uppercase text-[#975070]" suppressHydrationWarning>{new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).format(new Date())}</p>
        </div>
        <div className="grid items-start gap-8 md:grid-cols-[7fr_5fr]">
          <div className="pt-1">
            <h1 className="font-['Gurajada:Regular'] text-[clamp(48px,4.45vw,64px)] leading-none">Your space. Your time.<br />Your workstation.</h1>
            <p className="mt-10 max-w-[560px] font-trade text-base leading-[1.45] text-[#750a1a]">Welcome to MELIORA. Discover available computers, reserve your workspace and make every minute productive.</p>
            <div className="mt-11 flex flex-wrap gap-4"><Action href="/student/book" className="w-[256px]">Reserve a Workstation</Action><Action href="#availability" tone="lilac" className="w-[244px]">Explore Available PCs</Action></div>
          </div>
          <Art src="32780487c5d601b2.png" alt="Glass workstation with a monitor, keyboard and optical circuitry" className="aspect-[544/398] w-full" contain priority />
        </div>
        <div className="mt-1 flex justify-between gap-4 border-t border-ink pt-4">
          <div><p className="font-['Squada_One:Regular'] text-xl text-[#975070]">{student.name}</p><p className="font-['Konkhmer_Sleokchher:Regular'] text-xs text-[#975070]">AI Laboratory / Student workspace</p><p className="mt-2 font-robotomono text-xs font-light tracking-[.5px]">{student.usn}</p></div>
          <Dialog label="Edit details ↗" title="Student details" triggerClass="self-start font-['Spirax:Regular']">
            {account ? <p>Signed in as {student.name} / {student.usn}.</p> : <ProfileForm identity={student} save={(value) => { save(value); document.activeElement?.closest('dialog')?.close() }} />}
          </Dialog>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, i) => <div key={stat.label}>
            <Link href={stat.href} className={`block min-h-[156px] rounded-lg p-5 font-space ${stat.color}`}>
              <p className="flex justify-between gap-2 text-[13px]">{stat.label}<Asset file={stat.icon} /></p><p className="mt-2 font-instrument text-[44px] leading-none">{stat.value}</p><p className="mt-5 text-[11px]">{stat.note}</p>
            </Link>
            <Action href={`/student/${actions[i][2]}`} tone={i % 2 ? 'blue' : 'dark'} className="mt-3 w-full">{actions[i][0]}</Action><p className="mt-2 font-robotomono text-xs font-light tracking-[.5px]">{actions[i][1]}</p>
          </div>)}
        </div>
      </div>
      <section id="availability" className="mt-9 bg-paper text-ink"><div className="mx-auto max-w-[1440px] px-[5%] py-12">
        <p className={eyebrow}>AI LAB / STUDENT WORKSPACE</p><h2 className="mt-3 font-brand text-[54px] leading-none font-light">Live PC Availability</h2>
        <ErrorLine text={pcs.error} />
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pcs.data.docs.map((pc) => <article key={pc.id} className={box}><div className="flex items-center justify-between gap-2"><h3 className="font-serif-book text-[26px]">{pc.code}</h3><Pill value={pc.status} /></div><p className="my-4 text-sm">{pc.lab} · {pc.specifications}</p>{pc.status === 'available' && <Action href={`/student/book#pc=${encodeURIComponent(pc.id)}`} className="w-full">Book a slot</Action>}</article>)}
        </div>
        {!pcs.data.docs.length && !pcs.error && <p className="mt-4">{pcs.loading ? 'Checking PC inventory…' : 'No workstations have been added yet.'}</p>}
      </div></section>
    </main>
  }
  return <main className="mx-auto min-h-dvh max-w-[1560px] px-[3%] pb-12 font-manrope text-ink">
    <header className="border-b border-ink py-4">
      <div className="flex flex-wrap items-center justify-between gap-x-4"><Link href="/" className={brand}>MELIORA</Link>{accountDialog}</div>
      <nav aria-label="Student workspace" className="mt-2 flex flex-wrap justify-between gap-x-4 font-label text-sm font-semibold">
        {[['Dashboard', 'overview'], ['Book a Slot', 'book'], ['My Bookings', 'bookings'], ['QR Access', 'qr'], ['Session History', 'history'], ['My Reports', 'reports'], ['Waiting List', 'waiting']].map(([name, route]) => <Link key={route} aria-current={view === route ? 'page' : undefined} href={`/student/${route}`} className={`inline-flex min-h-11 items-center px-3 ${view === route ? 'bg-lilac' : ''}`}>{name}</Link>)}
      </nav>
    </header>
    <p className={`${eyebrow} mt-8`}>YOUR SPACE TO CREATE / STUDENT WORKSPACE</p>
    <h1 className="mt-2 font-brand text-[clamp(48px,5vw,64px)] leading-[1.06] font-light">{headings[view]}</h1>
    {view === 'bookings' && <p className="mt-3 text-lg">Manage your reservations, QR passes and laboratory sessions in one place.</p>}
    {session.error && <div className="mt-4"><ErrorLine text={session.error} /></div>}
    {!account && <section className="mt-7 rounded-xl bg-paper p-6"><p>{session.loading ? 'Checking your session…' : 'Sign in with a student account to access your records.'}</p>{!session.loading && <div className="mt-2">{accountDialog}</div>}</section>}
    {account && ['bookings', 'qr', 'history', 'notifications'].includes(view) && <BookingList view={view} rows={rows} refresh={bookingState.refresh} error={bookingState.error} loading={bookingState.loading} />}
    {account && (view === 'reports' || view === 'submit-report') && <StudentReports submit={view === 'submit-report'} pcs={pcs.data.docs} />}
  </main>
}

function WaitingList({ account, identity, pcs, signIn }: { account: Account | null; identity: Identity; pcs: PC[]; signIn: ReactNode }) {
  const requests = useLab(account ? 'waiting' : null, { docs: [] as Waiting[] })
  const projects = useLab(account ? 'projects' : null, { docs: [] as Project[] })
  const [error, setError] = useState(''), [busy, setBusy] = useState(false)
  async function join(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setBusy(true); setError('')
    const form = e.currentTarget
    try { await lab('waiting', Object.fromEntries(new FormData(form))); form.closest('dialog')?.close(); requests.refresh() } catch (err) { setError((err as Error).message) } finally { setBusy(false) }
  }
  return <main className="mx-auto min-h-dvh max-w-[1440px] px-[3.33%] py-10 font-manrope text-ink" data-node-id="688:5028">
    <div className="flex flex-wrap items-center justify-between gap-3"><Link href="/" className="font-brand text-6xl font-light">MELIORA</Link>{signIn}</div>
    <nav aria-label="Waiting list navigation" className="mt-4 grid gap-3 sm:grid-cols-3">{[['Dashboard', 'overview'], ['My Bookings', 'bookings'], ['Session History', 'history']].map(([label, view]) => <Action key={view} href={`/student/${view}`} tone="blue">{label}</Action>)}</nav>
    <p className="mt-6 font-robotomono text-sm">{identity.name} · {identity.usn}</p>
    <h1 className="mt-5 font-label text-[40px] font-semibold">Waiting List</h1>
    <p className="mt-4">Your place in line is not a confirmed booking. A session QR is available only after a booking is confirmed.</p>
    <div className="mt-6 grid gap-6 lg:grid-cols-[2.45fr_1fr]">
      <section className="grid content-start gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-label text-2xl font-semibold">Current waiting request</h2><p className="font-robotomono text-xs">{account ? requests.data.docs.length : 0} REQUESTS</p></div>
        <ErrorLine text={requests.error || projects.error || error} />
        {!account && <p className="rounded-xl bg-paper p-5">Sign in to see or join the waiting list.</p>}
        {account && requests.data.docs.map((entry) => {
          const pc = typeof entry.workstation === 'object' ? entry.workstation : pcs.find((item) => item.id === entry.workstation)
          return <article key={entry.id} className="grid gap-5 rounded-xl border border-ink p-6 md:grid-cols-[1fr_.9fr]">
            <div className="grid gap-3">
              <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="font-label text-[40px] leading-none font-semibold">{pc?.code || 'Preferred workstation'}</h3><Pill value={entry.status} /></div>
              <p className="text-sm">{pc?.lab || 'AI Laboratory'} / Preferred workstation</p><p>{dateLabel(entry.day)}<br />{entry.start} IST</p>
              <Dialog label="Remove from Waiting List" title="Remove waiting request?" triggerClass="w-fit rounded-lg bg-rose px-4 font-label text-sm font-semibold">
                <p className="mb-4">You will lose your place in line for this session.</p><ErrorLine text={error} />
                <Action disabled={busy} onClick={async () => { setBusy(true); setError(''); try { await lab(`waiting/${entry.id}/remove`, {}); requests.refresh() } catch (err) { setError((err as Error).message) } finally { setBusy(false) } }}>Remove request</Action>
              </Dialog>
            </div>
            <div className="rounded-xl bg-lilac p-6">
              <p className="font-robotomono text-sm">YOUR PLACE IN LINE</p>
              {entry.position ? <><p className="mt-2 font-brand text-5xl font-light">Position #{entry.position}</p><p className="mt-3 text-sm">{entry.position - 1} ahead of you</p><div className="mt-5 flex items-center gap-2 text-sm"><span>AHEAD</span><span className="h-px flex-1 bg-ink" /><b className="rounded-full bg-ink px-3 py-2 text-white">YOU</b><span className="h-px flex-1 bg-ink" /><span>LATER</span></div></> : <><p className="my-4 text-sm">A slot was offered. It is not reserved until you book.</p><Action href={`/student/book#${new URLSearchParams({ pc: pc?.id || '', day: entry.day, start: entry.start, project: typeof entry.project === 'object' ? entry.project.id : entry.project })}`} tone="blue">Review available slot</Action></>}
            </div>
          </article>
        })}
        {account && !requests.data.docs.length && <p className="rounded-xl bg-paper p-6">{requests.loading ? 'Loading your requests…' : 'No current waiting requests.'}</p>}
        {account && (projects.data.docs.length ? <Dialog label="Join selected session waiting list" title="Join waiting list" triggerClass="w-fit rounded bg-ink px-5 font-label text-sm text-white">
          <form className="grid gap-4" onSubmit={join}>
            <label className="grid gap-2 text-sm">Preferred workstation<select className={selectClass} name="pc" required><option value="">Select PC</option>{pcs.map((pc) => <option key={pc.id} value={pc.id}>{pc.code}</option>)}</select></label>
            <label className="grid gap-2 text-sm">Project<select className={selectClass} name="project" required>{projects.data.docs.map((project) => <option key={project.id} value={project.id}>{project.title}</option>)}</select></label>
            <Field label="Requested date" type="date" name="day" min={labDate()} required />
            <label className="grid gap-2 text-sm">Requested start (IST)<select className={selectClass} name="start" required>{[...starts].sort().map((slot) => <option key={slot}>{slot}</option>)}</select></label>
            <ErrorLine text={error} /><Action type="submit" disabled={busy}>Join waiting list</Action>
          </form>
        </Dialog> : !projects.loading && <p>Register a project in <Link href="/student/book" className="underline">Book a PC</Link> to join the queue.</p>)}
      </section>
      <aside className="grid content-start gap-4 rounded-xl bg-paper p-6"><h2 className="font-label text-2xl font-semibold">A fair queue. A clearer next step.</h2><p>01 / Priority follows project deadline, then joining time.</p><p>02 / A slot offer is not a booking. Review availability before confirming.</p><p>03 / QR access belongs to confirmed sessions, never to waiting requests.</p>{account && <Action tone="blue" onClick={requests.refresh}>Refresh availability</Action>}</aside>
    </div>
    <div className="mt-6 grid gap-4 sm:grid-cols-3"><Action href="/student/overview" tone="blue">Back to Dashboard</Action><Action href="/student/bookings" tone="blue">My Bookings</Action><Action href="/student/overview#availability" tone="blue">View available PCs</Action></div>
  </main>
}

export function BookingFields({ entry }: { entry: Booking }) {
  const fields = [['Student name', typeof entry.owner === 'object' ? entry.owner?.name : 'You'], ['Student ID', typeof entry.owner === 'object' ? entry.owner?.usn : '—'], ['Laboratory', labName(entry)], ['Assigned PC', workstationName(entry)], ['Booking date', dateLabel(entry.day, true)], ['Start time', entry.start], ['End time', endTime(entry.start, entry.minutes)], ['Session duration', durationLabel(entry.minutes)]]
  return <dl className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-4">{fields.map(([label, value]) => <div key={label}><dt className="font-robotomono text-xs font-light tracking-[.5px]">{label}</dt><dd className="mt-1 text-sm">{value || '—'}</dd></div>)}</dl>
}

function QRContent({ entry }: { entry: Booking }) {
  const [failed, setFailed] = useState(false)
  const allowed = ['confirmed', 'active'].includes(entry.status)
  const url = `/api/meliora/bookings/${encodeURIComponent(entry.id)}/qr`
  return <div className="grid gap-5">
    <p className="text-sm">{referenceLabel(entry.reference)} · {workstationName(entry)} · {dateLabel(entry.day)}</p>
    {allowed ? <>
      {failed ? <ErrorLine text="The session pass is unavailable. Refresh the booking and try again." /> : <Image unoptimized src={url} alt={`QR pass for ${referenceLabel(entry.reference)}`} width={320} height={320} onError={() => setFailed(true)} className="mx-auto h-auto max-w-full rounded-lg bg-white" />}
      {!failed && <a href={`${url}?download=1`} className="flex min-h-14 items-center justify-between rounded bg-ink px-6 text-sm text-white" download>Download QR Code <Asset file={icons.whiteArrow} /></a>}
    </> : <p className="rounded-lg bg-lilac p-4 text-sm">{entry.status === 'pending' ? 'QR not available until confirmed.' : 'This session pass is no longer available.'}</p>}
  </div>
}

export function QRDialog({ entry, label = 'View QR Code' }: { entry: Booking; label?: string }) {
  return <Dialog title="Booking QR pass" label={<>{label}<Asset file={icons.whiteArrow} /></>} triggerClass="min-h-14 justify-between gap-4 rounded-[2px] bg-ink px-5 font-label text-sm font-semibold text-white"><QRContent entry={entry} /></Dialog>
}

function BookingList({ view, rows, refresh, error, loading }: { view: string; rows: Booking[]; refresh: () => void; error: string; loading: boolean }) {
  const [tab, setTab] = useState('All Bookings'), [query, setQuery] = useState(''), [day, setDay] = useState(''), [pc, setPc] = useState(''), [status, setStatus] = useState(''), [sort, setSort] = useState('new'), [message, setMessage] = useState('')
  const [cancelling, setCancelling] = useState(false)
  const filters = ['All Bookings', 'Upcoming', 'Active', 'Completed', 'Cancelled']
  const tests = [(row: Booking) => Boolean(row), (row: Booking) => ['pending', 'confirmed'].includes(row.status), (row: Booking) => row.status === 'active', (row: Booking) => row.status === 'completed', (row: Booking) => row.status === 'cancelled']
  const shown = rows.filter((row) => (view !== 'history' || row.status === 'completed') && (view !== 'qr' || ['confirmed', 'active'].includes(row.status)) && tests[filters.indexOf(tab)](row) && row.reference.toLowerCase().includes(query.toLowerCase()) && (!day || row.day === day) && (!pc || workstationName(row) === pc) && (!status || row.status === status))
  if (sort === 'old') shown.reverse()
  const filterField = (label: string, content: ReactNode) => <Dialog key={label} label={label} title="Search and filters" triggerClass="w-full min-h-14 border border-ink bg-sky px-5 font-label text-sm font-semibold"><div className="grid gap-4">{content}<p className="text-sm">Changes apply to the booking list immediately.</p></div></Dialog>
  return <div className="mt-7 grid gap-6">
    {view === 'bookings' && <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">{['Total Bookings', 'Upcoming Bookings', 'Active Sessions', 'Completed Bookings', 'Cancelled Bookings'].map((name, i) => <button key={name} onClick={() => setTab(filters[i])} aria-pressed={tab === filters[i]} className={`grid min-h-32 gap-2 p-5 text-left ${['bg-paper', 'bg-sky', 'bg-lilac', 'bg-paper', 'bg-rose'][i]}`}><Asset file={[icons.monitor, icons.clock, icons.clock, icons.check, icons.clock][i]} /><b className="font-label text-4xl">{rows.filter(tests[i]).length}</b><span className="text-sm">{name}</span></button>)}</div>
      <div className="grid gap-3 sm:grid-cols-3"><Action href="/student/book">Book a Slot</Action><Action href="/student/qr" tone="blue">My Booking QR Codes</Action><Action href="/student/history" tone="blue">Session History</Action></div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-5">{filters.map((name) => <button key={name} onClick={() => setTab(name)} aria-pressed={name === tab} className={`min-h-14 border border-ink px-4 text-left font-label text-sm ${name === tab ? 'bg-ink text-white' : 'bg-sky'}`}>{name} <span aria-hidden="true">→</span></button>)}</div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {filterField('Search Booking ID', <Field label="Booking ID" value={query} onChange={(e) => setQuery(e.target.value)} />)}
        {filterField('Booking date', <Field label="Booking date" type="date" value={day} onChange={(e) => setDay(e.target.value)} />)}
        {filterField('PC number', <label className="grid gap-2 text-sm">PC number<select className={selectClass} value={pc} onChange={(e) => setPc(e.target.value)}><option value="">All PCs</option>{[...new Set(rows.map(workstationName))].map((name) => <option key={name}>{name}</option>)}</select></label>)}
        {filterField('Booking status', <label className="grid gap-2 text-sm">Status<select className={selectClass} value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All statuses</option>{['pending', 'confirmed', 'active', 'completed', 'cancelled', 'rejected'].map((name) => <option value={name} key={name}>{labelStatus(name)}</option>)}</select></label>)}
        {filterField('Sort by date', <label className="grid gap-2 text-sm">Sort by date<select className={selectClass} value={sort} onChange={(e) => setSort(e.target.value)}><option value="new">Newest first</option><option value="old">Oldest first</option></select></label>)}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-label text-2xl font-semibold">{tab}</h2><Action tone="blue" onClick={() => { setTab(filters[0]); setQuery(''); setDay(''); setPc(''); setStatus(''); setSort('new') }}>Clear filters</Action></div>
    </>}
    <ErrorLine text={error || message} />
    <div className="grid gap-5 lg:grid-cols-2">
      {shown.map((entry, i) => <article key={entry.id} className={`grid gap-4 rounded-xl bg-paper p-5 ${i === 0 && view === 'bookings' ? 'lg:col-span-2' : ''}`}>
        <header className="flex flex-wrap items-center justify-between gap-3"><h3 className="font-label text-2xl font-semibold">{referenceLabel(entry.reference)}</h3><Pill value={entry.status} /></header>
        <BookingFields entry={entry} />
        <p className="font-robotomono text-xs font-light">{entry.status === 'pending' ? 'QR not available until confirmed' : entry.reason || 'Dates and times are in IST'}</p>
        <div className="flex flex-wrap gap-3">
          <Dialog label="View Details →" title="Booking details" triggerClass="min-h-14 rounded-[2px] border border-ink bg-sky px-5 font-label text-sm font-semibold"><BookingFields entry={entry} /><p className="mt-5 text-sm">{entry.purpose}</p></Dialog>
          <QRDialog entry={entry} />
          {['pending', 'confirmed'].includes(entry.status) && slotTime(entry.day, entry.start).getTime() > Date.now() && <Dialog label="Cancel Booking →" title="Cancel selected booking" triggerClass="min-h-14 rounded-[2px] border border-ink bg-sky px-5 font-label text-sm font-semibold">
            <p className="mb-4">Cancel {referenceLabel(entry.reference)} and release its time slot?</p>
            <ErrorLine text={message} /><Action disabled={cancelling} onClick={async () => { const dialog = document.activeElement?.closest('dialog'); setMessage(''); setCancelling(true); try { await lab(`bookings/${entry.id}/cancel`, {}); dialog?.close(); refresh() } catch (e) { setMessage((e as Error).message) } finally { setCancelling(false) } }}>{cancelling ? 'Cancelling…' : 'Cancel Booking'}</Action>
          </Dialog>}
        </div>
      </article>)}
    </div>
    {!shown.length && !error && <p className="rounded-xl bg-paper p-6">{loading ? 'Loading reservations…' : view === 'qr' ? 'Your confirmed session passes will appear here.' : 'No bookings match this view.'}</p>}
  </div>
}

function StudentReports({ submit, pcs }: { submit: boolean; pcs: PC[] }) {
  const router = useRouter()
  const report = useLab(submit ? null : 'reports', { docs: [] as Report[] })
  const [busy, setBusy] = useState(false), [error, setError] = useState(''), [query, setQuery] = useState(''), [status, setStatus] = useState('')
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError('')
    try { await lab('reports', Object.fromEntries(new FormData(event.currentTarget))); router.push('/student/reports') } catch (e) { setError((e as Error).message) } finally { setBusy(false) }
  }
  return <section className="mt-6 grid gap-5">
    <nav className="flex flex-wrap gap-3" aria-label="Reports"><Action href="/student/overview" tone="blue" arrow={false}>← Dashboard</Action><Action href="/student/submit-report" tone={submit ? 'dark' : 'blue'}>Submit a Report</Action><Action href="/student/reports" tone={!submit ? 'dark' : 'blue'}>My Reports</Action></nav>
    <ErrorLine text={error || report.error} />
    {submit ? <div className="grid gap-6 lg:grid-cols-[2fr_1fr]"><form onSubmit={send} className={`${box} grid gap-4`}>
      <label className="grid gap-2 text-sm">Report category *<select name="category" required className={selectClass}><option value="hardware">Hardware issue</option><option value="software">Software / AI tool issue</option><option value="qr">QR scanning issue</option><option value="other">Other</option></select></label>
      <label className="grid gap-2 text-sm">Priority *<select name="priority" className={selectClass} defaultValue="normal"><option value="low">Low</option><option value="normal">Normal</option><option value="high">High</option></select></label>
      <Field label="Complaint title *" name="title" required maxLength={120} />
      <label className="grid gap-2 text-sm">Related PC<select name="pc" className={selectClass}><option value="">Choose a workstation (optional)</option>{pcs.map((pc) => <option key={pc.id} value={pc.id}>{pc.code}</option>)}</select></label>
      <label className="grid gap-2 text-sm">Detailed description *<textarea className={`${selectClass} min-h-28`} name="description" required maxLength={2000} /></label>
      <Action type="submit" disabled={busy}>{busy ? 'Submitting…' : 'Submit Report'}</Action>
    </form><aside className="rounded-xl bg-lilac p-7"><h2 className="font-brand text-4xl font-light">A better lab, together.</h2><p className="mt-3 leading-relaxed">Describe the issue clearly. Urgent safety issue? Contact the lab administrator directly.</p></aside></div> :
      <><div className="grid gap-3 sm:grid-cols-2"><Field label="Search report ID or title" value={query} onChange={(e) => setQuery(e.target.value)} /><label className="grid gap-2 text-sm">Status<select className={selectClass} value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All statuses</option><option value="submitted">Submitted</option><option value="in-review">In Review</option><option value="resolved">Resolved</option></select></label></div>
        {report.data.docs.filter((doc) => (!status || status === doc.status) && `${doc.title} ${doc.id}`.toLowerCase().includes(query.toLowerCase())).map((doc) => <article key={doc.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-paper p-5"><div><h2 className="font-label text-xl">{doc.title}</h2><p className="text-sm">{labelStatus(doc.category)} · {labelStatus(doc.priority)}</p></div><Pill value={doc.status} /><Dialog label="View Details ↗" title={doc.title}><p>{doc.description}</p><p className="mt-4 rounded-lg bg-white p-4 text-sm">{doc.response || 'No administrator response yet.'}</p></Dialog></article>)}
        {!report.data.docs.length && !report.error && <p>{report.loading ? 'Loading reports…' : 'No reports submitted yet.'}</p>}
      </>}
  </section>
}

export default Student
