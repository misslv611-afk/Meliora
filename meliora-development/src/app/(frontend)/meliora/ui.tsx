'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState, type InputHTMLAttributes, type ReactNode } from 'react'

const assetPathPrefix = '/assets'
export const icons = { arrow: 'b91a70c1d5b27701.svg', whiteArrow: '6333b33922e1b6ba.svg', check: '5fd9f16dab19bf64.svg', clock: '7fcc2a23292926b8.svg', monitor: '4f973c7338905c8b.svg', profile: 'ef617e82bbe6d766.svg', chevron: 'dfb474d829a50c87.svg', wrench: '0775f18c9bdd58f2.svg' }

export function Asset({ file, size = 20, className }: { file: string; size?: number; className?: string }) {
  return <Image unoptimized src={`${assetPathPrefix}/${file}`} alt="" width={size} height={size} className={`object-contain ${className || ''}`} />
}

export function Art({ src, alt, className = '', contain = false, priority = false }: { src: string; alt: string; className?: string; contain?: boolean; priority?: boolean }) {
  const [failed, setFailed] = useState(false)
  return <div className={`relative overflow-hidden bg-paper ${className}`}>
    {failed ? <p className="grid h-full min-h-20 place-items-center px-4 text-center text-sm">{alt} — image unavailable</p> :
      <Image unoptimized src={`${assetPathPrefix}/${src}`} fill preload={priority} className={contain ? 'object-contain' : 'object-cover'} alt={alt} onError={() => setFailed(true)} />}
  </div>
}

const tones = { dark: 'bg-ink text-white', blue: 'border border-ink bg-sky text-ink', lilac: 'border border-ink bg-lilac text-ink', glass: 'border border-ink/25 bg-white/60 text-ink backdrop-blur-sm', gradient: 'bg-[linear-gradient(160deg,#d9cbef,#c5e2f5)] text-ink' }

export function Action({ children, href, onClick, tone = 'dark', type = 'button', form, className = '', disabled = false, diagonal = false, arrow = true }: {
  children: ReactNode; href?: string; onClick?: () => void; tone?: keyof typeof tones; type?: 'button' | 'submit'; form?: string; className?: string; disabled?: boolean; diagonal?: boolean; arrow?: boolean
}) {
  const classes = `inline-flex min-h-14 items-center justify-between gap-3 rounded-[2px] px-6 text-left font-label text-sm leading-5 font-semibold disabled:cursor-not-allowed disabled:opacity-55 ${tones[tone]} ${className}`
  const content = <><span>{children}</span>{arrow && (diagonal ? <span aria-hidden="true" className="text-2xl font-normal">↗</span> : <span className="grid size-6 shrink-0 place-items-center"><Asset file={tone === 'dark' ? icons.whiteArrow : icons.arrow} /></span>)}</>
  if (href) return href.startsWith('#') ? <a className={classes} href={href}>{content}</a> : <Link className={classes} href={href}>{content}</Link>
  return <button type={type} form={form} className={classes} onClick={onClick} disabled={disabled}>{content}</button>
}

export function Field({ label, hint, onClear, className = '', ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; onClear?: () => void }) {
  return <div className={`min-w-0 ${className}`}>
    <label className="block font-label text-sm font-semibold leading-5">{label}
      <span className="relative mt-2 block"><input {...props} className={`h-14 w-full rounded-lg border border-ink bg-paper px-4 font-manrope text-base font-normal ${onClear ? 'pr-12' : ''}`} />
        {onClear && <button type="button" className="absolute inset-y-0 right-0 w-11 text-xl font-normal" aria-label={`Clear ${label}`} onClick={onClear}>×</button>}</span>
    </label>
    {hint && <p className="mt-[15px] font-robotomono text-xs leading-[18px] font-light tracking-[.5px]">{hint}</p>}
  </div>
}

export function Dialog({ label, title, children, triggerClass = '' }: { label: ReactNode; title: string; children: ReactNode; triggerClass?: string }) {
  const ref = useRef<HTMLDialogElement>(null)
  return <>
    <button type="button" className={`inline-flex min-h-11 items-center text-left ${triggerClass}`} onClick={() => ref.current?.showModal()}>{label}</button>
    <dialog ref={ref} aria-label={title} className="fixed inset-0 m-auto max-h-[90dvh] w-[min(640px,calc(100%-32px))] overflow-auto rounded-xl bg-paper p-6 text-ink backdrop:bg-ink/60 sm:p-8">
      <div className="mb-5 flex items-start justify-between gap-3"><h2 className="font-brand text-[40px] leading-tight font-light">{title}</h2><button type="button" className="size-11 text-xl" aria-label="Close" onClick={() => ref.current?.close()}>×</button></div>
      {children}
    </dialog>
  </>
}

export function Support({ label = 'Help & Support' }: { label?: string }) {
  return <Dialog label={label} title="Help & Support" triggerClass="text-sm">
    <p className="leading-relaxed">Need a hand? Contact your lab administrator.</p>
    <div className="mt-5 flex flex-wrap gap-3"><Action href="/student/overview" tone="blue">Student Portal</Action><Action href="/staff/sign-in">Admin Portal</Action></div>
  </Dialog>
}
