
'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { dateLabel, durations, durationLabel, endTime, labDate, slotAllows, slotTime, starts, validDay } from '@/lib/lab-schedule'
import { lab, referenceLabel, useLab, type Account, type Booking, type PC, type Project } from './client'
import { Action, Art, Asset, Dialog, Field, Support, icons } from './ui'
import { AccountForm, ErrorLine, Pill, QRDialog, box, eyebrow, selectClass } from './student'

const stepNames = ['Your details', 'Project', 'Workstation', 'Schedule', 'Review', 'Confirmed']
const headings = ['Book a Premium AI PC', 'Select Your Project', 'Choose Your Premium AI PC', 'Schedule Your AI PC Session', 'Booking Summary', 'Booking Request Received']
const descriptions = ['Complete your details to begin your workstation booking.', '', 'Current PC status is shown below. Choose a workstation to continue.', 'Choose an available date, time and duration for your session.', 'Review your booking details before confirming.', '']
const sectionTitle = 'font-serif-book text-[26px] leading-[34px]'
const flag = 'rounded-xl bg-sky px-6 py-4 text-sm'

export default function Wizard({ identity, onIdentityChange, account, onSignIn, pcs, pcError }: { identity: { name: string; usn: string }; onIdentityChange: (identity: { name: string; usn: string }) => void; account: Account | null; onSignIn: (user: Account) => void; pcs: PC[]; pcError: string }) {
  const [step, setStep] = useState(0), [manual, setManual] = useState(false), [kind, setKind] = useState<'individual' | 'group'>('individual')
  const [department, setDepartment] = useState(''), [project, setProject] = useState<Project | null>(null), [pcId, setPcId] = useState('')
  const [day, setDay] = useState(''), [start, setStart] = useState(''), [minutes, setMinutes] = useState(60), [purpose, setPurpose] = useState('')
  const [monthShift, setMonthShift] = useState(0), [result, setResult] = useState<Booking | null>(null), [busy, setBusy] = useState(false), [error, setError] = useState('')
  const importedPreference = useRef(false)
  const projects = useLab(account ? 'projects' : null, { docs: [] as Project[] })

  // Compare IDs as strings to avoid number/string mismatches.
  const pc = pcs.find((item) => String(item.id) === String(pcId))

  const slots = useLab(step === 3 && pc && day ? `availability?pc=${encodeURIComponent(pc.id)}&day=${encodeURIComponent(day)}` : null, { slots: [] as { start: string; available: boolean }[] })
  const selectedAvailable = slots.data.slots.some((slot) => slot.start === start && slot.available)

  useEffect(() => {
    const preference = new URLSearchParams(window.location.hash.slice(1))
    const value = preference.get('pc'), preferredDay = preference.get('day'), preferredStart = preference.get('start')
    if (value) setPcId(value)
    const today = labDate()
    if (preferredDay && validDay(preferredDay)) {
      setDay(preferredDay)
      const [currentYear, currentMonth] = today.split('-').map(Number)
      const [preferredYear, preferredMonth] = preferredDay.split('-').map(Number)
      setMonthShift((preferredYear - currentYear) * 12 + preferredMonth - currentMonth)
    } else setDay(today)
    if (preferredStart && slotAllows(preferredStart, 60)) setStart(preferredStart)
  }, [])

  useEffect(() => {
    if (!account || step !== 0 || importedPreference.current) return
    const id = new URLSearchParams(window.location.hash.slice(1)).get('project')
    const entry = projects.data.docs.find((item) => String(item.id) === String(id))
    if (entry) {
      importedPreference.current = true
      setProject(entry)
      setPurpose(entry.description || '')
      setStep(2)
    }
  }, [account, projects.data.docs, step])

  const today = labDate()
  const base = slotTime(today, '12:00')
  const month = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth() + monthShift, 1))
  const yearMonth = month.toISOString().slice(0, 7)
  const last = new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + 1, 0)).getUTCDate()
  const days = Array.from({ length: last }, (_, index) => `${yearMonth}-${String(index + 1).padStart(2, '0')}`)
  const shift = (month.getUTCDay() + 6) % 7
  const horizon = labDate(new Date(Date.now() + 90 * 86_400_000))
  const time = start ? `${start}–${endTime(start, minutes)} IST` : 'Choose a start time'
  const name = `${identity.name} / ${identity.usn}`

  function move(next: number) {
    setStep(next)
    setError('')
    setManual(false)
    window.scrollTo({ top: 0 })
  }

  async function addProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      const { doc } = await lab<{ doc: Project }>('projects', Object.fromEntries(new FormData(event.currentTarget)))
      setProject(doc)
      setPurpose(doc.description || '')
      projects.refresh()
      move(2)
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  async function confirm() {
    setBusy(true)
    setError('')
    try {
      if (!project || !pc) throw new Error('Select a project and workstation.')
      const { doc } = await lab<{ doc: Booking }>('bookings', {
        project: project.id,
        pc: pc.id,
        day,
        start,
        minutes,
        purpose,
        type: kind
      })
      setResult({ ...doc, workstation: pc, project })
      move(5)
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const signIn = <Dialog label="Sign in" title="Student Sign In" triggerClass="font-label font-semibold underline">
    <AccountForm identity={identity} onSuccess={(user) => { onSignIn(user); document.activeElement?.closest('dialog')?.close() }} />
  </Dialog>

  const pcPicker = <Dialog label="Choose from all PCs" title="Select an Available PC" triggerClass="min-h-12 w-full border border-ink bg-sky px-6 text-sm sm:w-[320px]">
    <ul className="grid gap-3">
      {pcs.map((record) => (
        <li key={record.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white px-4 py-2">
          <div>
            <strong>{record.code}</strong>
            <p className="text-sm">{record.specifications}</p>
          </div>
          {record.status === 'available' ? (
            <button type="button" className="min-h-11 underline" onClick={() => { setPcId(String(record.id)); setStart(''); document.activeElement?.closest('dialog')?.close() }}>
              Select {record.code}
            </button>
          ) : <Pill value={record.status} />}
        </li>
      ))}
    </ul>
    {!pcs.length && <p>No workstations are available in inventory.</p>}
  </Dialog>

  return <main className="min-h-dvh bg-white font-inter text-ink">
    <header className="bg-paper">
      <div className="mx-auto flex min-h-[88px] max-w-[1440px] flex-wrap items-center justify-between gap-x-6 px-[5.56%]">
        <Link href="/" className="font-brand text-[32px] leading-10 font-light tracking-[.5px]">MELIORA</Link>
        <nav className="flex flex-wrap items-center gap-x-5 font-label text-sm font-semibold lg:gap-x-[clamp(20px,5vw,80px)]" aria-label="Portals">
          <Link className="flex min-h-11 items-center" href="/#computers">Computers</Link>
          <Link className="flex min-h-11 items-center border-b-2 border-ink" href="/student/overview">Student Portal</Link>
          <Link className="flex min-h-11 items-center" href="/staff/sign-in">Admin Portal</Link>
          <Support label="Help↗" />
        </nav>
        <Dialog label={name} title="Student Details" triggerClass="font-inter-medium text-sm font-medium">
          <p>{name}</p>
          {!account && signIn}
        </Dialog>
      </div>
    </header>

    <div className="mx-auto max-w-[1440px] px-[5.56%]">
      <div className="flex flex-wrap justify-between gap-4 pt-6">
        <p className={eyebrow}>Student Workspace</p>
        <p className="text-xs xl:w-1/4">AI Lab / New reservation</p>
      </div>

      <ol className="mt-6 grid min-h-[68px] grid-cols-2 items-center gap-x-4 gap-y-3 rounded-xl bg-paper px-6 py-4 sm:grid-cols-3 lg:grid-cols-6" aria-label="Booking progress">
        {stepNames.map((item, index) => (
          <li key={item} className="flex items-center gap-2.5 font-inter-medium text-sm font-medium" aria-current={index === step ? 'step' : undefined}>
            <span className={`relative grid size-7 shrink-0 place-items-center text-xs ${index === step ? 'text-white' : ''}`}>
              <Asset file={index < step ? '16c764cfea43f6b7.svg' : index === step ? '801bc9197fd393ac.svg' : '3324a9df3af2f7c1.svg'} size={28} className="absolute inset-0" />
              <span className="relative">{index < step ? '✓' : `0${index + 1}`}</span>
            </span>
            {item}
            {index < 5 && <span aria-hidden="true" className="ml-auto hidden h-px w-4 bg-ink/18 xl:block" />}
          </li>
        ))}
      </ol>

      <div className="mt-9 mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className={eyebrow}>Premium AI Workstations</p>
          <h1 className="mt-2 font-serif-book text-[40px] leading-[48px]">{manual ? 'Enter Your Project Details' : headings[step]}</h1>
          <p className="mt-2 leading-6">{manual ? 'Tell us what you’re building.' : descriptions[step] || name}</p>
        </div>
        {step === 2 && pcPicker}
      </div>

      <ErrorLine text={error || (step === 2 ? pcError : step === 3 ? slots.error : '')} />

      {step === 0 && <div className="grid gap-6 md:grid-cols-[280px_1fr]">
        <aside className="min-w-0 rounded-xl bg-lilac p-6 sm:p-8">
          <p className={eyebrow}>Think big. Build better.</p>
          <h2 className="mt-5 font-serif-book text-[32px] leading-10">Power for<br />your next<br />breakthrough.</h2>
          <Art src="32780487c5d601b2.png" alt="Premium AI workstation" className="mt-7 aspect-[232/180] rounded-xl" />
          <p className="mt-5 text-sm leading-[22px]">Your ideas.<br />A dedicated AI workspace.</p>
          <p className="mt-5 text-sm leading-[22px]">Create, train and explore.<br />We’ll take care of the space.</p>
        </aside>
        <section className={`${box} shadow-[0_12px_30px_#20232a0a]`}>
          <h2 className={sectionTitle}>Student &amp; project information</h2>
          <p className="mt-2 text-sm">Tell us who you are and what you’re building.</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field label="Student Name *" value={identity.name} readOnly={Boolean(account)} maxLength={100} onChange={(e) => onIdentityChange({ ...identity, name: e.target.value })} hint="Use your name as per college records." />
            <Field label="USN / Student ID *" value={identity.usn} readOnly={Boolean(account)} maxLength={24} onChange={(e) => onIdentityChange({ ...identity, usn: e.target.value.toUpperCase() })} hint="Example: 1VE25CS075" />
            <Field label="Department" placeholder="Computer Science & Engineering" value={department} onChange={(e) => setDepartment(e.target.value)} hint="Optional · not saved with the request." />
          </div>
          <fieldset className="mt-6">
            <legend className="mb-3 font-inter-medium text-sm font-medium">Project Booking Type *</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              {(['individual', 'group'] as const).map((value) => (
                <label key={value} className={`flex min-h-12 items-center gap-3 rounded-lg border border-lilac px-4 text-sm ${kind === value ? 'bg-lilac' : 'bg-paper'}`}>
                  <input type="radio" name="booking-kind" checked={kind === value} onChange={() => setKind(value)} />
                  {value === 'individual' ? 'Individual booking' : 'Group booking'}
                </label>
              ))}
            </div>
          </fieldset>
          <p className="mt-10 rounded-full bg-paper px-5 py-1 text-sm capitalize">{kind}</p>
        </section>
      </div>}

      {step === 1 && !manual && <>
        <div className="grid gap-8 md:grid-cols-2">
          <section className={`${box} min-h-[456px]`}>
            <p className={eyebrow}>01 / Pick up where you left off</p>
            <h2 className={`${sectionTitle} mt-5`}>Select Existing Project</h2>
            <p className="mt-2 text-sm">Your registered projects, all in one place.</p>
            <p className={`${eyebrow} mt-8`}>{projects.data.docs.length} registered projects · Open the selector</p>
            {account ? <>
              <label className="mt-3 grid gap-2 font-inter-medium text-sm font-medium">
                Select Project
                <select
                  className={selectClass}
                  value={project ? String(project.id) : ''}
                  onChange={(e) => {
                    const entry = projects.data.docs.find(
                      (item) => String(item.id) === String(e.target.value)
                    ) || null
                    setProject(entry)
                    setPurpose(entry?.description || '')
                  }}
                >
                  <option value="">Choose a registered project</option>
                  {projects.data.docs.map((entry) => (
                    <option key={entry.id} value={String(entry.id)}>
                      {entry.title}
                    </option>
                  ))}
                </select>
              </label>
              <ErrorLine text={projects.error} />
            </> : <div className="mt-4">
              <p className="text-sm">Sign in to see your registered projects.</p>
              {signIn}
            </div>}
          </section>

          <section className="min-h-[456px] rounded-xl bg-lilac p-6 sm:p-8">
            <p className={eyebrow}>02 / Start something new</p>
            <h2 className={`${sectionTitle} mt-5`}>Create New Project</h2>
            <p className="mt-2 text-sm">A new idea deserves a powerful place to begin.</p>
            <div className="mt-9 rounded-xl bg-white p-6">
              <h3 className={sectionTitle}>From possibility<br />to your next breakthrough.</h3>
              <p className="mt-5 text-sm">Add your project details and set a deadline to get started.</p>
            </div>
            <p className="mt-5 text-sm">Register once. Book whenever you need to build.</p>
            <Action className="mt-5 w-64 max-w-full" onClick={() => setManual(true)}>Add Project</Action>
          </section>
        </div>
        <div className={`${flag} mt-6`}>
          <p>A project connects every session to a bigger goal.</p>
          <p className="mt-1 text-xs">Open the selector, choose a registered project, then Continue. Or add a new project.</p>
        </div>
      </>}

      {step === 1 && manual && <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
        <form id="project-form" onSubmit={addProject} className={`${box} grid gap-4`}>
          <h2 className={sectionTitle}>Project information</h2>
          <p className="text-sm">Every great session starts with a clear idea.</p>
          <div className="grid gap-5 sm:grid-cols-[3fr_2fr]">
            <Field label="Project Name *" name="title" required maxLength={120} hint="A short, memorable name for your project." />
            <label className="grid content-start gap-2 text-sm">
              Project category
              <select className={selectClass} name="category">
                {['Computer Vision', 'Machine Learning', 'Natural Language Processing', 'Data Science', 'Other'].map((category) => <option key={category}>{category}</option>)}
              </select>
            </label>
          </div>
          <label className="grid gap-2 text-sm">Project Description *<textarea name="description" required maxLength={500} className={`${selectClass} min-h-32`} /></label>
          <Field label="Project Deadline *" name="deadline" type="date" required min={today} max={horizon} hint="Choose a future date for your project." />
          {!account && <div><p className="text-sm">Sign in to save your project.</p>{signIn}</div>}
          <Action type="submit" disabled={!account || busy}>{busy ? 'Saving…' : 'Save Project & Continue'}</Action>
        </form>
        <aside className="rounded-xl bg-sky p-8">
          <Asset file={icons.clock} />
          <h2 className={`${sectionTitle} mt-6`}>A little context.<br />A better booking.</h2>
          <p className="mt-8">Your project deadline helps determine waiting list priority.</p>
          <p className="mt-5 text-sm leading-relaxed">Add an accurate deadline so available lab time can be allocated fairly when demand is high.</p>
          <p className="mt-12 rounded-xl bg-white p-5 text-sm">Your project stays saved for future sessions.</p>
        </aside>
      </div>}

      {step === 2 && <div className="grid gap-6 lg:grid-cols-[1fr_1fr_.8fr]">
        {pcs.slice(0, 2).map((item) => <div key={item.id} className="grid gap-6">
          <article className={`rounded-xl border bg-paper p-6 ${String(pcId) === String(item.id) ? 'border-ink ring-1 ring-ink' : 'border-lilac'}`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-label text-[40px] leading-none font-semibold">{item.code}</h2>
              <Pill value={item.status} />
            </div>
            <p className="mt-5 text-sm">{item.specifications}</p>
            <Art src="32780487c5d601b2.png" alt="AI workstation illustration" className="mt-5 h-[136px]" />
            <Action className="mt-8 w-64 max-w-full" disabled={item.status !== 'available'} onClick={() => { setPcId(String(item.id)); setStart('') }}>
              {String(pcId) === String(item.id) ? 'Choose workstation' : 'Select workstation'}
            </Action>
          </article>
          <div className={`min-h-32 rounded-xl p-6 ${String(pcId) === String(item.id) ? 'bg-lilac' : 'bg-paper'}`}>
            <p className={eyebrow}>{String(pcId) === String(item.id) ? 'Selected inventory workstation' : 'Model development'}</p>
            <p className="mt-3 text-sm">{item.specifications}</p>
            <p className="mt-2 text-xs">{String(pcId) === String(item.id) ? `✓ Selected for ${project?.title}` : labelFor(item.status)}</p>
          </div>
        </div>)}
        {!pcs.length && <p className={`${box} lg:col-span-2`}>No workstations are available. Contact the laboratory to confirm its inventory.</p>}
        <aside className="rounded-xl bg-sky p-7">
          <h2 className={sectionTitle}>Power, reserved<br />just for you.</h2>
          <p className="mt-5 text-sm leading-[22px]">Dedicated workstations for your most ambitious ideas.</p>
          <p className={`${eyebrow} mt-10`}>Built for your project</p>
          <p className="mt-5">GPU-accelerated training<br />Preconfigured AI tools<br />A focused lab environment</p>
          <div className="mt-8 grid gap-3 rounded-xl bg-white p-5 text-sm">
            <p>Workstation status</p>
            <p className="flex items-center gap-2"><Asset file="3f91c586c66b4181.svg" size={8} /> Available</p>
            <p className="flex items-center gap-2"><Asset file="c64ed9f12a2c7213.svg" size={8} /> Booked</p>
            <p className="flex items-center gap-2"><Asset file="e03f33ec81108644.svg" size={8} /> Under Maintenance</p>
          </div>
        </aside>
      </div>}

      {step === 3 && <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
        <section className="rounded-xl bg-paper p-6 sm:p-7">
          <h2 className={sectionTitle}>Session date</h2>
          <div className="mt-3 flex items-center justify-between gap-2 text-sm">
            <button className="size-11" aria-label="Previous month" disabled={!monthShift} onClick={() => setMonthShift(monthShift - 1)}>←</button>
            <span>{new Intl.DateTimeFormat('en', { year: 'numeric', month: 'long', timeZone: 'UTC' }).format(month)}</span>
            <button className="size-11" aria-label="Next month" disabled={yearMonth >= horizon.slice(0, 7)} onClick={() => setMonthShift(monthShift + 1)}>→</button>
          </div>
          <div className="mt-3 grid grid-cols-7 gap-1 text-center">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((name, i) => <span key={i} className="py-2 text-xs">{name}</span>)}
            {Array.from({ length: shift }, (_, i) => <span key={`empty-${i}`} />)}
            {days.map((value, i) => (
              <button key={value} aria-label={dateLabel(value, true)} aria-pressed={day === value} type="button" disabled={value < today || value > horizon} onClick={() => { setDay(value); setStart(''); slots.setData({ slots: [] }) }} className={`min-h-11 rounded-lg text-sm disabled:opacity-40 ${value === day ? 'bg-lilac ring-1 ring-ink' : value >= today && value <= horizon ? 'border border-ink' : ''}`}>
                {i + 1}
              </button>
            ))}
          </div>
          <div className="mt-5 rounded-xl bg-lilac p-5">
            <p className={eyebrow}>{dateLabel(day)}</p>
            <p className="mt-3 text-sm">{pc?.code}</p>
            <p className="mt-3 text-xs">Lab hours 08:00–20:00 · IST</p>
          </div>
        </section>

        <section>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className={sectionTitle}>Available time slots</h2>
            <p className="text-xs">All times in IST (UTC+05:30)</p>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {starts.map((item) => {
              const available = !slots.loading && !slots.error && slots.data.slots.some((slot) => slot.start === item && slot.available)
              return <button key={item} disabled={!available} aria-pressed={start === item} className={`grid min-h-[72px] gap-1 rounded-xl border px-5 py-3 text-left text-sm disabled:bg-paper ${start === item ? 'border-ink' : 'border-lilac'}`} onClick={() => { setStart(item); if (!slotAllows(item, minutes)) setMinutes(60) }}>
                {item} start
                <span className="text-xs">{slots.loading ? 'Checking availability…' : start === item ? '✓ Selected' : available ? 'Available' : 'Not selectable'}</span>
              </button>
            })}
          </div>
          <fieldset className="mt-8">
            <legend className="text-sm">Session duration <span className="ml-2 text-xs">Maximum 2 hours per session</span></legend>
            <div className="mt-3 flex flex-wrap gap-3">
              {durations.map((duration) => <button key={duration} type="button" disabled={Boolean(start && !slotAllows(start, duration))} aria-pressed={minutes === duration} onClick={() => setMinutes(duration)} className={`min-h-11 rounded-xl border border-ink px-4 text-sm disabled:opacity-50 ${minutes === duration ? 'bg-paper' : ''}`}>
                {durationLabel(duration)}{duration === minutes && ' ✓'}
              </button>)}
            </div>
          </fieldset>
          <label className="mt-6 grid gap-3 text-sm">Session purpose *<textarea className="min-h-20 rounded-xl bg-paper p-4 text-base" value={purpose} maxLength={1400} onChange={(e) => setPurpose(e.target.value)} /></label>
          <div className={`${flag} mt-5`}>
            {dateLabel(day)} / {time} / {durationLabel(minutes)}
            <p className="mt-1 text-xs">Availability is rechecked when you confirm.</p>
          </div>
        </section>
      </div>}

      {(step === 4 || step === 5) && <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
        <section className={box}>
          {step === 5 ? (
            <div className="-mx-6 -mt-6 flex items-center gap-5 rounded-xl bg-lilac px-6 py-8 sm:-mx-8 sm:-mt-8 sm:px-8">
              <span className="relative grid size-[72px] shrink-0 place-items-center">
                <Asset file="f79730732ea3b9e1.svg" size={72} className="absolute inset-0" />
                <Asset file="3a68f9f36fae991e.svg" size={32} className="relative" />
              </span>
              <div>
                <h2 className="font-serif-book text-[36px] leading-tight">Your request is in!</h2>
                <p className="mt-3 text-sm">Project / {project?.title} · Awaiting administrator approval.</p>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className={sectionTitle}>Your reservation</h2>
              <p className="rounded-xl bg-sky px-4 py-2 text-xs">Ready to confirm</p>
            </div>
          )}
          <dl className="my-8 grid grid-cols-2 gap-x-6 gap-y-8">
            {(step === 5 ? [['Booking ID', result ? referenceLabel(result.reference) : '—'], ['Selected PC ID', pc?.code], ['Booking date', dateLabel(day, true)], ['Time slot', time], ['Session duration', durationLabel(minutes)], ['Laboratory', pc?.lab]] : [['Student Information', identity.name], ['Project Information', project?.title], ['USN', identity.usn], ['Project Deadline', dateLabel(project?.deadline || '')], ['Workstation Information', pc?.code], ['Session Information', dateLabel(day, true)], ['Session Duration', durationLabel(minutes)], ['Time Slot', time]]).map(([label, value]) => (
              <div key={label}>
                <dt className={eyebrow}>{label}</dt>
                <dd className="mt-3 break-words">{value}</dd>
              </div>
            ))}
          </dl>
          {step === 4 ? (
            <div className="rounded-xl bg-paper p-5">
              <p className={eyebrow}>Session purpose</p>
              <p className="mt-3 text-sm">{purpose}</p>
            </div>
          ) : <div className={flag}>Pending approval</div>}
        </section>

        <aside className={`rounded-xl p-7 ${step === 4 ? 'bg-lilac' : 'bg-paper'}`}>
          <h2 className={sectionTitle}>{step === 4 ? <>One last look.<br />Then it’s yours.</> : 'Booking Rules'}</h2>
          <p className="mt-5 leading-6">{step === 4 ? 'Confirm your details and we’ll send your workstation request if the slot is still available.' : 'A little preparation. A better session.'}</p>
          <div className="mt-7 grid gap-4 rounded-xl bg-white p-5 text-sm">
            {(step === 4 ? ['Your session is ready for confirmation', 'Session within the 2-hour limit', 'Workstation availability is checked at confirmation.'] : ['Your QR pass becomes available after approval.', 'Maximum booking duration: 2 hours.', 'Check-in grace period: 10 minutes.']).map((item) => (
              <p key={item} className="flex items-start gap-3"><Asset file={icons.check} className="shrink-0" />{item}</p>
            ))}
          </div>
        </aside>
      </div>}

      <div className="mt-6 mb-2 flex flex-wrap items-center justify-between gap-4 text-sm">
        {step === 0 && <Action href="/student/overview" tone="blue" className="w-64 max-w-full" arrow={false}>← Back</Action>}
        {step > 0 && step < 5 && <Action tone="blue" className="w-64 max-w-full" arrow={false} onClick={() => { if (manual) { setManual(false); setError('') } else move(step === 4 ? 0 : step - 1) }}>
          {step === 4 ? 'Edit Details' : '← Back'}
        </Action>}
        {step === 0 && <p>Your information is used only for lab reservations.</p>}
        {step === 1 && !manual && !project && <p>Select a project, then choose Continue.</p>}
        {step === 2 && pc && <p>{pc.code} selected</p>}
        {step === 3 && start && <p>{dateLabel(day)} / {time} / {durationLabel(minutes)}</p>}
        {step === 4 && error && <button type="button" className="min-h-11 underline" onClick={() => { setStart(''); move(3) }}>Choose another time</button>}

        {step < 4 && !manual && (step !== 1 || project) && <Action
          className="w-64 max-w-full"
          disabled={(step === 0 && (!identity.name.trim() || !/^[A-Z0-9-]{5,24}$/.test(identity.usn))) || (step === 2 && pc?.status !== 'available') || (step === 3 && (!day || !selectedAvailable || !purpose.trim() || slots.loading || !!slots.error))}
          onClick={() => move(step + 1)}
        >
          Continue
        </Action>}

        {step === 4 && <Action className="w-64 max-w-full" disabled={busy || !account} onClick={confirm}>
          {busy ? 'Submitting…' : 'Confirm Booking'}
        </Action>}

        {step === 5 && result && <>
          <p>Arrive within 10 minutes of your selected start time after approval.</p>
          <QRDialog entry={result} label="View session QR" />
          <Action href="/student/bookings">Go to My Bookings</Action>
        </>}
      </div>

      <footer className="flex flex-wrap justify-between gap-3 border-t border-ink/10 py-4 text-xs">
        <p>MELIORA / Built for your next breakthrough.</p>
        <p>AI Laboratory · All times shown in IST</p>
      </footer>
    </div>
  </main>
}

function labelFor(value: PC['status']) {
  return value === 'available' ? 'Available' : value === 'maintenance' ? 'Under Maintenance' : 'Offline'
}
