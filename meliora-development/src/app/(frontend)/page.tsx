import Link from 'next/link'
import { Action, Art, Asset, Support } from './meliora/ui'

const studies = [
  { role: 'Student', tag: '01 / FOR STUDENTS', image: '32780487c5d601b2.png', study: 'STUDY 02 / PERSONAL COMPUTING', lines: ['Your next productive session starts here.', 'Find an available PC and make it yours.'], href: '/student/details', footer: 'VIEW AVAILABLE PCs / BOOK & MANAGE SLOTS', end: 'LEARN & EXPLORE' },
  { role: 'Admin', tag: '02 / LAB ADMINISTRATION', image: '07aea7fa4b1c231b.png', study: 'STUDY 03 / CONTROL SYSTEMS', lines: ['Keep your computer lab running smoothly.', 'Manage bookings, PCs, and lab availability.'], href: '/staff/sign-in', footer: 'RESERVATIONS / PCs / LAB AVAILABILITY', end: 'MANAGE & SUPPORT' },
]

const steps = [
  ['Sign in', 'Use your college credentials.'],
  ['Choose your slot', 'Find a PC and a time that suits you.'],
  ['Make room for ideas', 'Show up, log in, and get started.'],
]

const caption = 'font-caption text-[11px] leading-[1.5] tracking-[.5px] text-[#42454b]'

export default function HomePage() {
  return (
    <main className="font-space text-ink">
      <header id="home" className="border border-[#6a1557]">
        <div className="mx-auto flex min-h-[94px] max-w-[1440px] flex-wrap items-center gap-x-6 px-[5%] py-2">
          <a href="#welcome" className="inline-flex min-h-11 items-center font-irish text-[32px] tracking-[1.4px]">MELIORA</a>
          <span className="font-kirang text-xl tracking-[.5px] lg:ml-[64px]">THE DIGITAL COMMONS</span>
          <nav aria-label="Portals" className="flex flex-wrap items-center gap-x-6 xl:ml-auto xl:mr-[8%] xl:gap-x-10">
            <a href="#computers" className="inline-flex min-h-11 items-center font-sour text-xl [font-variation-settings:'wdth'_100]">Computers</a>
            <Link href="/student/details" className="inline-flex min-h-11 items-center font-zen text-base">Student Portal</Link>
            <Link href="/staff/sign-in" className="inline-flex min-h-11 items-center font-trade text-xl">Admin Portal</Link>
          </nav>
        </div>
      </header>
      <nav aria-label="Homepage sections" className="flex flex-wrap items-center justify-center gap-x-3 px-4 py-2 font-label text-sm font-semibold sm:gap-x-8">
        {[['Home', 'welcome'], ['About', 'about'], ['Features', 'computers']].map(([label, anchor]) => <a key={anchor} className="grid h-14 place-items-center px-4 sm:w-[120px]" href={`#${anchor}`}>{label}</a>)}
        <Action href="#portals" className="w-[200px]">Get Started</Action>
      </nav>
      <section id="welcome" className="overflow-hidden bg-[linear-gradient(180deg,#f5fafc,#fdf9fb)]" data-node-id="386:1445">
        <div className="mx-auto max-w-[1440px] px-[5%] pt-[clamp(32px,3.33vw,48px)]">
          <div className={`${caption} flex flex-wrap justify-between gap-3`}>
            <span>COLLEGE COMPUTER LABORATORY / PC SLOT BOOKING</span><span className="md:w-[25%]">OPTICS × SYSTEMS × POSSIBILITY</span>
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-[5fr_7fr] md:gap-5">
            <div>
              <p className={caption}>01 / A NEW WAY IN</p>
              <h1 className="mt-[clamp(24px,2.45vw,35px)] font-instrument-italic text-[clamp(57px,5.7vw,82px)] leading-none tracking-[-.8px] italic">Where ideas<br />find a seat.</h1>
              <p className="mt-[clamp(32px,3.8vw,55px)] text-lg leading-[1.65] text-[#42454b]">Reserve a PC. Plan your time.<br />Make room for your next big idea.</p>
              <Action href="#portals" className="mt-[clamp(36px,4.35vw,63px)] w-[280px] max-w-full font-space-medium font-medium" diagonal>Find your portal</Action>
              <a className="mt-6 flex min-h-11 w-fit items-center font-space-medium text-sm font-medium" href="#computers">Explore the computers ↓</a>
            </div>
            <figure className="min-w-0">
              <div className="relative">
                <Art src="74e6898747923c3e.png" alt="Optical lens with holographic circuitry and glass" className="aspect-[74/58]" />
                <span className={`${caption} absolute top-5 left-6`}></span>
                <span aria-hidden="true" className="absolute bottom-5 left-6 text-ink/20">+</span>
                <figcaption className="absolute right-[3.25%] bottom-[5.5%] w-[46%] min-w-[145px] rounded-[3px] border border-white/90 bg-white/70 p-[clamp(10px,1.4vw,20px)] backdrop-blur-[9px]">
                  <p className={caption}>MELIORA / DIGITAL COMMONS</p>
                  <p className="mt-2 font-instrument text-[22px] leading-[1.3]">A place for what’s next.</p>
                </figcaption>
              </div>
              <p className={`${caption} py-7`}>OPTICAL HARDWARE / WOVEN SIGNALS / LIQUID GLASS</p>
            </figure>
          </div>
          <div className="border-t border-ink/16 pt-[clamp(28px,2.2vw,32px)]">
            <p aria-hidden="true" className="-ml-2 font-brand text-[clamp(78px,20.8vw,300px)] leading-none font-light tracking-[-1.57px]">MELIORA</p>
          </div>
        </div>
      </section>
      <section id="portals" aria-label="Choose a portal" className="mx-auto grid max-w-[1440px] gap-6 px-[5%] py-8 md:grid-cols-2">
        {studies.map((item, index) => (
          <article key={item.role} className={`flex min-w-0 flex-col p-6 sm:p-8 ${index ? 'bg-lilac' : 'bg-[linear-gradient(90deg,#f2c8d538,transparent),linear-gradient(#f4f5f7,#f4f5f7)]'}`}>
            <p className={caption}>{item.tag}</p>
            <h2 className="mt-6 font-instrument text-[clamp(64px,6.5vw,94px)] leading-[1.05]">{item.role}<span className="mt-2 block font-space text-[50px] leading-[1.1] tracking-[-1.8px]">Portal</span></h2>
            <Art src={item.image} alt={index ? 'Laboratory control room with holographic consoles' : 'Glass and silver workstation'} className="mt-4 h-[212px]" />
            <p className={`${caption} mt-6 border-b border-ink/16 pb-4`}>{item.study}</p>
            <p className="mt-8 text-lg leading-[1.65] text-[#42454b]">{item.lines[0]}<br />{item.lines[1]}</p>
            <Action href={item.href} tone={index ? 'glass' : 'dark'} diagonal className="mt-10 w-full font-space-medium">Enter {item.role} Portal</Action>
            <p className={`${caption} mt-6`}>{item.footer}</p><p className={`${caption} mt-4`}>{item.end}</p>
          </article>
        ))}
      </section>
      <section id="computers" className="bg-paper">
        <div className="mx-auto max-w-[1440px] px-[5%] pt-16 pb-12">
          <p className={caption}>AVAILABLE COMPUTERS / PREVIEW</p>
          <div className="my-8 grid items-center gap-6 lg:grid-cols-[2fr_1fr]">
            <h2 className="font-instrument text-[clamp(48px,5.55vw,80px)] leading-[1.1]">Your next workstation.</h2>
            <div><p className="text-sm">Sample availability · Sign in for current slots.</p><p className={`${caption} mt-5`}>CURRENT INVENTORY / SELECT AN AVAILABLE PC</p></div>
          </div>
          <p className="text-[17px]">Explore laboratory PCs and choose a slot that fits your day.</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {studies.map(({ image }, i) => <Link key={image} href="/student/details" className="border-t border-ink/16 pt-[30px]">
              <Art src={image} alt={`Hardware study 0${i + 1}`} className="aspect-[306/176]" />
              <div className="mt-7 flex flex-wrap items-center justify-between gap-2"><h3 className="font-instrument text-[44px]">PC-0{i + 1}</h3><span className="rounded-full bg-sky px-4 py-2 text-xs">View PC</span></div>
              <p className="mt-4 text-sm">{i ? 'In use' : 'Available'}</p>
            </Link>)}
          </div>
          <p className="mt-14 border-t border-ink/16 pt-7 text-sm">Availability follows the shared inventory. PCs under maintenance cannot be booked.</p>
        </div>
      </section>
      <section id="about" className="mx-auto max-w-[1440px] px-[5%] py-[66px]">
        <p className={caption}>03 / THE LABORATORY</p>
        <div className="mt-10 grid gap-8 md:grid-cols-[2fr_1fr]">
          <h2 className="font-instrument text-[clamp(48px,5.4vw,78px)] leading-[1.05]">Space to think.<br />Tools to build.</h2>
          <div className="text-lg leading-[1.65]"><p>A closer look at the systems that power<br className="hidden xl:block" /> our digital commons.</p><p className={`${caption} mt-8 border-t border-ink/16 pt-7`}>PROCESSORS / CIRCUITS / POSSIBILITY</p></div>
        </div>
        <Art src="b5e2f95284b4edde.png" alt="Macro study of an electronic processor landscape" className="mt-16 aspect-[1296/500] min-h-44" />
        <div className={`${caption} mt-10 flex flex-wrap justify-between gap-3`}><span>STUDY 04 / ELECTRONIC LANDSCAPES</span><span>LAB STUDY / CAMPUS COMPUTING</span></div>
      </section>
      <section className="bg-sky">
        <div className="mx-auto max-w-[1440px] px-[5%] py-[62px]">
          <p className={caption}>04 / THE BOOKING SEQUENCE</p>
          <h2 className="mt-8 font-instrument-italic text-[clamp(48px,4.72vw,68px)] leading-[1.15] italic">From login to logged in.</h2>
          <ol className="mt-16 grid gap-8 md:grid-cols-3">
            {steps.map(([title, text], i) => <li className="grid grid-cols-[48px_1fr] gap-x-4 border-t border-ink/16 pt-5" key={title}><span className="font-barlow text-[30px] font-bold">0{i + 1}</span><div><h3 className="font-space-medium text-lg font-medium">{title}</h3><p className="mt-3">{text}</p></div></li>)}
          </ol>
        </div>
      </section>
      <footer className="bg-paper"><div className="mx-auto grid max-w-[1440px] gap-4 px-[5%] py-10 md:grid-cols-[2fr_1fr]">
        <div><a href="#home" className="inline-flex min-h-11 items-center font-instrument text-[46px] tracking-[1.6px]">MELIORA</a><p className="mt-3 text-sm">More access. More possibilities.</p></div>
        <div><Support label="Need a hand? Contact your lab administrator." /><p className={`${caption} mt-5`}>CAMPUS / PC BOOKING</p></div>
      </div></footer>
    </main>
  )
}
