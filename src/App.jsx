import { useEffect, useMemo, useState } from 'react'
import { motion, useScroll, AnimatePresence } from 'motion/react'
import {
  ArrowRight, Baby, BadgeCheck, BookOpen, CalendarCheck, ChevronDown, Clock,
  GraduationCap, HeartHandshake, MapPin, Menu, MessageCircle,
  Navigation, Phone, ShieldCheck, Sparkles, Stethoscope, X, ZoomIn,
} from 'lucide-react'
import data from './data/data.json'
import hero from './assets/hero.webp'
import heroSupplied from './assets/hero-supplied.webp'
import doctorSupplied from './assets/doctor-supplied.webp'
import heroDentist from './assets/hero-dentist.webp'
import heroRoom from './assets/hero-room.webp'
import reception from './assets/reception.webp'
import receptionLeft from './assets/reception-left.webp'
import receptionRight from './assets/reception-right.webp'
import treatment from './assets/treatment.webp'
import treatmentLeft from './assets/treatment-left.webp'
import treatmentRight from './assets/treatment-right.webp'
import detail from './assets/detail.webp'
import detailLeft from './assets/detail-left.webp'
import detailRight from './assets/detail-right.webp'

const images = { hero, heroSupplied, doctorSupplied, heroDentist, heroRoom, reception, receptionLeft, receptionRight, treatment, treatmentLeft, treatmentRight, detail, detailLeft, detailRight }
const { clinic, doctor } = data
const wa = (text) => `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(text)}`
const waGeneral = wa(`Assalamu alaikum, ${clinic.name}. I would like to book a dental appointment. Please share the available chamber time.`)

function Molar({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="currentColor">
      <path d="M32 7c-4.2-3.2-10.5-4.4-15.6-1.2C9.6 10.1 8.2 19.4 11.4 28.6c1.9 5.5 2.9 11.8 4 18.2.8 4.9 6.8 5.1 8 .2 1.1-5.6 2.2-11.6 8.6-11.6s7.5 6 8.6 11.6c1.2 4.9 7.2 4.7 8-.2 1.1-6.4 2.1-12.7 4-18.2 3.2-9.2 1.8-18.5-5-22.8C42.5 2.6 36.2 3.8 32 7Z" />
    </svg>
  )
}

function FacebookIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5Z" />
    </svg>
  )
}

function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.6, delay, ease: 'easeOut' }}>
      {children}
    </motion.div>
  )
}

function SiteImg({ src, alt, className = '', imgClassName = '', eager = false }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'}
        className={`h-full w-full object-cover ${imgClassName}`} />
    </div>
  )
}

function SectionHead({ eyebrow, title, text, dark = false }) {
  return (
    <Reveal className="mx-auto mb-10 max-w-2xl text-center">
      <p className={`text-xs font-bold uppercase tracking-[0.22em] ${dark ? 'text-rose-300' : 'text-berry-700'}`}>{eyebrow}</p>
      <h2 className={`mt-2 font-display text-4xl font-semibold leading-tight sm:text-5xl ${dark ? 'text-white' : 'text-plum-900'}`}>{title}</h2>
      {text && <p className={`mt-3 text-base leading-relaxed ${dark ? 'text-blush-200' : 'text-plum-900/70'}`}>{text}</p>}
    </Reveal>
  )
}

const btnPrimary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-berry-700 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-berry-700/25 transition hover:bg-plum-800 active:scale-[0.98]'
const btnWa = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#1da851] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-green-600/25 transition hover:bg-[#178a43] active:scale-[0.98]'
const btnGhost = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-plum-900/20 bg-white/70 px-6 py-3 text-sm font-bold text-plum-900 transition hover:border-berry-700 hover:text-berry-700 active:scale-[0.98]'

function useRoute() {
  const [hash, setHash] = useState(() => window.location.hash.replace(/^#/, '') || '/')
  useEffect(() => {
    const on = () => { setHash(window.location.hash.replace(/^#/, '') || '/'); window.scrollTo({ top: 0 }) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return hash
}
const go = (path) => { window.location.hash = path }
function goAnchor(id) {
  if ((window.location.hash.replace(/^#/, '') || '/') !== '/') {
    window.location.hash = '/'
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 120)
  } else {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }
}

function Navbar({ route, onBook }) {
  const [open, setOpen] = useState(false)
  const links = [
    { label: 'Home', act: () => go('/') },
    { label: 'About', act: () => goAnchor('about') },
    { label: 'Services', act: () => go('/services') },
    { label: 'Doctors', act: () => go('/doctors') },
    { label: 'Gallery', act: () => go('/gallery') },
    { label: 'Blog', act: () => go('/blog') },
    { label: 'FAQ', act: () => goAnchor('faq') },
    { label: 'Contact', act: () => go('/contact') },
  ]
  return (
    <header className="sticky top-0 z-40 border-b border-blush-200 bg-cream-50/92 backdrop-blur-md">
      <div className="bg-plum-900 text-blush-100">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 py-2 text-center text-xs font-medium sm:justify-between sm:px-6">
          <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-rose-300" />{clinic.address}</span>
          <span className="hidden items-center gap-1.5 md:inline-flex"><Clock className="h-3.5 w-3.5 text-rose-300" />{clinic.days} · {clinic.hoursNote}</span>
          <a href={clinic.phoneHref} className="inline-flex min-h-6 items-center gap-1.5 font-bold text-white hover:text-rose-300"><Phone className="h-3.5 w-3.5" />{clinic.phoneDisplay}</a>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button onClick={() => go('/')} className="flex min-h-11 items-center gap-3 text-left" aria-label={`${clinic.name} home`}>
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-berry-700 text-white shadow-md shadow-berry-700/30"><Molar className="h-6 w-6" /></span>
          <span className="leading-tight">
            <span className="block whitespace-nowrap font-display text-lg font-bold text-plum-900 sm:text-[22px]">{clinic.name}</span>
            <span className="block whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.18em] text-berry-700 sm:text-[11px]">{clinic.area}</span>
          </span>
        </button>
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
          {links.map((l) => (
            <button key={l.label} onClick={l.act}
              className={`min-h-11 rounded-full px-3.5 text-sm font-semibold transition hover:bg-blush-100 hover:text-berry-700 ${route === `/${l.label.toLowerCase()}` ? 'text-berry-700' : 'text-plum-900/80'}`}>
              {l.label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={onBook} className={`${btnPrimary} !px-5 max-sm:!hidden`}><CalendarCheck className="h-4 w-4" />Book Appointment</button>
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}
            className="grid h-11 w-11 place-items-center rounded-full border border-plum-900/15 bg-white text-plum-900 xl:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-blush-200 bg-cream-50 xl:hidden" aria-label="Mobile">
            <div className="mx-auto grid max-w-[1280px] gap-1 px-4 py-3 sm:grid-cols-2">
              {links.map((l) => (
                <button key={l.label} onClick={() => { setOpen(false); l.act() }}
                  className="min-h-11 rounded-xl px-4 text-left text-[15px] font-semibold text-plum-900 hover:bg-blush-100">{l.label}</button>
              ))}
              <button onClick={() => { setOpen(false); onBook() }} className={`${btnPrimary} mt-2 sm:col-span-2`}><CalendarCheck className="h-4 w-4" />Book Appointment</button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

function Hero({ onBook }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-cream-50 via-blush-100 to-blush-200">
      <div className="relative mx-auto grid max-w-[1280px] items-stretch gap-8 px-4 pb-14 pt-6 sm:px-6 lg:grid-cols-[44%_56%] lg:gap-10 lg:py-16">
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}
          className="order-1 flex items-center lg:order-2">
          {/* Simple plain blush gradient behind the doctor — no pattern or decoration.
              The cutout's visible subject sits right of centre in its file
              (transparent space on the left), so it is shifted left by its
              visible centre (57.7%) to sit truly centred in the arch, sized
              big with the head near the top and arms/tooth inside the arch.
              The waist runs past the arch bottom and fades into the blush. */}
          <div className="relative aspect-[0.9] w-full overflow-hidden rounded-[2rem] bg-gradient-to-b from-cream-100 via-blush-100 to-blush-200 shadow-2xl shadow-plum-900/20 sm:mx-auto sm:aspect-[1.05] sm:max-w-[620px] lg:aspect-[1.02] lg:max-w-none lg:rounded-t-[11rem]">
            <img src={images.heroSupplied} alt="Dentist holding a tooth model" loading="eager" fetchPriority="high"
              style={{ background: 'transparent' }}
              className="absolute left-1/2 top-[16px] w-[112%] max-w-none -translate-x-[57.7%] sm:top-[22px] sm:w-[104%] lg:top-[26px] lg:w-[110%]" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-blush-200 via-blush-200/45 to-transparent" />
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
          className="order-2 flex flex-col justify-center lg:order-1">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-berry-700 shadow-sm">
            <HeartHandshake className="h-4 w-4" /> Women &amp; Children Dental Care · Mirpur-1
          </p>
          <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.04] text-plum-900 sm:text-6xl xl:text-7xl">
            Gentle dental care, <span className="italic text-berry-700">made for her</span> — and her little one.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-plum-900/75">
            {clinic.name} focuses on women and children dental checkup, conservative dentistry and endodontics
            at Kathaltola, opposite BCIC College on Zoo Road, Mirpur-1.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button onClick={onBook} className={btnPrimary}><CalendarCheck className="h-4 w-4" />Book Appointment</button>
            <a href={waGeneral} target="_blank" rel="noreferrer" className={btnWa}><MessageCircle className="h-4 w-4" />WhatsApp Booking</a>
            <a href={clinic.phoneHref} className={btnGhost}><Phone className="h-4 w-4" />{clinic.phoneDisplay}</a>
          </div>
          <div className="mt-8 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { icon: Clock, t: clinic.days, s: 'Confirm time on WhatsApp' },
              { icon: GraduationCap, t: 'BDS · FCPS Part 2', s: 'Conservative & Endodontics' },
              { icon: MapPin, t: 'Opposite BCIC College', s: 'Zoo Road, Mirpur-1' },
            ].map((c) => (
              <div key={c.t} className="rounded-2xl bg-white/75 p-4 shadow-sm backdrop-blur">
                <c.icon className="h-5 w-5 text-berry-700" />
                <p className="mt-2 text-sm font-bold text-plum-900">{c.t}</p>
                <p className="text-xs text-plum-900/65">{c.s}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="scroll-mt-32 bg-cream-50 py-16 sm:py-20">
      <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-berry-700">About the Clinic</p>
          <h2 className="mt-2 font-display text-4xl font-semibold leading-tight text-plum-900 sm:text-5xl">A calm corner for women&apos;s and children&apos;s dental care in Mirpur-1</h2>
          <p className="mt-4 leading-relaxed text-plum-900/75">
            {clinic.name} is located at Kathaltola, opposite BCIC College on Chiriakhana / Zoo Road, Mirpur-1, Dhaka.
            The clinic&apos;s public focus is dental checkup for women and children, together with conservative dentistry
            and endodontics — care that aims to relieve pain while preserving natural teeth wherever possible.
          </p>
          <p className="mt-3 leading-relaxed text-plum-900/75">
            Appointments are arranged directly on WhatsApp at {clinic.phoneDisplay}. The clinic listing shows
            {' '}{clinic.days}; {clinic.hoursNote.toLowerCase()}
          </p>
          <ul className="mt-6 space-y-3">
            {clinic.focus.map((f) => (
              <li key={f} className="flex items-center gap-3 font-semibold text-plum-900">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-blush-100 text-berry-700"><BadgeCheck className="h-4 w-4" /></span>{f}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <button onClick={() => go('/services')} className={btnPrimary}>Explore Services<ArrowRight className="h-4 w-4" /></button>
            <a href={clinic.facebook} target="_blank" rel="noreferrer" className={btnGhost}><FacebookIcon className="h-4 w-4" />Facebook Page</a>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <SiteImg src={images.reception} alt="Rose and plum dental clinic reception concept"
            className="h-80 w-full rounded-[2rem] shadow-xl shadow-plum-900/15 sm:h-[480px] lg:rounded-t-[9rem]" />
        </Reveal>
      </div>
    </section>
  )
}

const serviceIcons = { 'women-dental-checkup': HeartHandshake, 'children-dental-checkup': Baby, 'conservative-dentistry': ShieldCheck, 'endodontics-root-canal': Stethoscope, 'scaling-polishing': Sparkles, 'tooth-coloured-fillings': Molar }

function ServiceCards({ onBook }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {data.services.map((s, i) => {
        const Icon = serviceIcons[s.id] || Sparkles
        return (
          <Reveal key={s.id} delay={(i % 3) * 0.08}>
            <article className="group flex h-full flex-col overflow-hidden rounded-[1.6rem] bg-white shadow-md shadow-plum-900/8 ring-1 ring-blush-200 transition hover:-translate-y-1 hover:shadow-xl">
              <SiteImg src={images[s.image]} alt={`Image for ${s.title}`} className="h-48 w-full" imgClassName="transition duration-500 group-hover:scale-105" />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-blush-100 text-berry-700"><Icon className="h-5 w-5" /></span>
                  <span className={`rounded-full px-3 py-1 text-[11px] font-bold ${s.status === 'Clinic focus' ? 'bg-berry-700/10 text-berry-700' : 'bg-gold-500/15 text-[#8a6d1f]'}`}>{s.status}</span>
                </div>
                <h3 className="mt-4 font-display text-[26px] font-semibold leading-snug text-plum-900">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-plum-900/70">{s.short}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <button onClick={() => go(`/service/${s.id}`)} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-plum-900/15 px-4 text-sm font-bold text-plum-900 transition hover:border-berry-700 hover:text-berry-700">Learn More<ArrowRight className="h-4 w-4" /></button>
                  <button onClick={() => onBook(s.title)} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-berry-700 px-4 text-sm font-bold text-white transition hover:bg-plum-800"><CalendarCheck className="h-4 w-4" />Book</button>
                </div>
              </div>
            </article>
          </Reveal>
        )
      })}
    </div>
  )
}

function DoctorCard({ onBook, detailed = false }) {
  return (
    <Reveal>
      <article className="mx-auto grid max-w-4xl overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-plum-900/10 ring-1 ring-blush-200 md:grid-cols-[42%_58%]">
        <div className="relative min-h-[480px] overflow-hidden bg-gradient-to-br from-plum-900 via-berry-700 to-rose-500 text-white md:min-h-full">
          <div className="pointer-events-none absolute left-1/2 top-8 h-64 w-64 -translate-x-1/2 rounded-full bg-white/20 blur-3xl" />
          <img src={images.doctorSupplied} alt="Dentist with arms crossed" loading="lazy"
            style={{ background: 'transparent' }}
            className="absolute inset-0 h-full w-full object-contain object-bottom" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-plum-950/90 via-plum-950/55 to-transparent px-6 pb-5 pt-16 text-center">
            <p className="font-display text-3xl font-semibold leading-tight">{doctor.label}</p>
            <p className="mx-auto mt-1 max-w-[32ch] text-sm text-blush-200">{doctor.nameNote}.</p>
          </div>
        </div>
        <div className="p-7 sm:p-9">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-berry-700">Verified credentials from clinic listing</p>
          <ul className="mt-4 space-y-3">
            {doctor.credentials.map((c) => (
              <li key={c} className="flex gap-3 font-semibold text-plum-900">
                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-berry-700" />{c}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-berry-700">Focus areas</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {doctor.focusAreas.map((f) => (
              <span key={f} className="rounded-full bg-blush-100 px-3.5 py-1.5 text-[13px] font-semibold text-plum-900">{f}</span>
            ))}
          </div>
          <p className="mt-5 flex items-start gap-2 text-sm text-plum-900/70">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-berry-700" />
            Chamber days: {clinic.days}. {clinic.hoursNote}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={() => onBook()} className={btnPrimary}><CalendarCheck className="h-4 w-4" />Book with Doctor</button>
            <a href={waGeneral} target="_blank" rel="noreferrer" className={btnWa}><MessageCircle className="h-4 w-4" />WhatsApp</a>
            {!detailed && <button onClick={() => go('/doctors')} className={btnGhost}>Doctor Details</button>}
          </div>
        </div>
      </article>
    </Reveal>
  )
}

function BookingForm({ preselect }) {
  const today = useMemo(() => new Date().toLocaleDateString('en-CA'), [])
  const [form, setForm] = useState({ name: '', phone: '', service: '', doctor: doctor.bookingOption, date: '', time: '', message: '' })
  const [errors, setErrors] = useState({})
  const [preview, setPreview] = useState(false)
  useEffect(() => { if (preselect) setForm((f) => ({ ...f, service: preselect })) }, [preselect])
  const set = (k, v) => { setForm((f) => ({ ...f, [k]: v })); setErrors((e) => ({ ...e, [k]: '' })); setPreview(false) }
  const validate = () => {
    const e = {}
    if (form.name.trim().length < 3) e.name = 'Please enter the patient name.'
    const digits = form.phone.replace(/[\s-]/g, '')
    if (!/^(\+880|880|0)1[3-9]\d{8}$/.test(digits)) e.phone = 'Enter a valid Bangladesh mobile number, e.g. 01XXXXXXXXX.'
    if (!form.service) e.service = 'Please choose a service.'
    if (!form.date) e.date = 'Please choose a preferred date.'
    else if (form.date < today) e.date = 'Please choose today or a future date.'
    else if (new Date(`${form.date}T00:00:00`).getDay() === 5) e.date = 'The clinic listing shows Saturday–Thursday. Please choose another day, or confirm on WhatsApp.'
    if (!form.time) e.time = 'Please choose a preferred time.'
    setErrors(e)
    return Object.keys(e).length === 0
  }
  const messageText = [
    `Assalamu alaikum, ${clinic.name}. I would like to book an appointment.`,
    '',
    `Patient Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `Service: ${form.service}`,
    `Preferred Doctor: ${form.doctor}`,
    `Preferred Date: ${form.date}`,
    `Preferred Time: ${form.time} (please confirm exact chamber time)`,
    form.message ? `Message: ${form.message}` : null,
  ].filter(Boolean).join('\n')
  const inputCls = 'min-h-12 w-full rounded-xl border border-plum-900/15 bg-white px-4 py-3 text-[15px] text-plum-900 outline-none transition focus:border-berry-700 focus:ring-4 focus:ring-berry-700/15'
  const Field = ({ label, error, children }) => (
    <label className="block">
      <span className="mb-1.5 block text-sm font-bold text-plum-900">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-sm font-medium text-red-700">{error}</span>}
    </label>
  )
  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-xl shadow-plum-900/10 ring-1 ring-blush-200 sm:p-8">
      {!preview ? (
        <form noValidate onSubmit={(ev) => { ev.preventDefault(); if (validate()) setPreview(true) }} className="grid gap-5 sm:grid-cols-2">
          <Field label="Patient Name *" error={errors.name}>
            <input className={inputCls} value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="e.g. Fatema Rahman" autoComplete="name" />
          </Field>
          <Field label="Phone (WhatsApp) *" error={errors.phone}>
            <input className={inputCls} value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="01XXXXXXXXX" inputMode="tel" autoComplete="tel" />
          </Field>
          <Field label="Service *" error={errors.service}>
            <select className={inputCls} value={form.service} onChange={(e) => set('service', e.target.value)}>
              <option value="">Choose a service</option>
              {data.services.map((s) => <option key={s.id} value={s.title}>{s.title}{s.status !== 'Clinic focus' ? ' (demo — to confirm)' : ''}</option>)}
              <option value="General dental consultation">General dental consultation</option>
            </select>
          </Field>
          <Field label="Preferred Doctor">
            <select className={inputCls} value={form.doctor} onChange={(e) => set('doctor', e.target.value)}>
              <option value={doctor.bookingOption}>{doctor.bookingOption}</option>
              <option value="No preference">No preference</option>
            </select>
          </Field>
          <Field label="Preferred Date *" error={errors.date}>
            <input type="date" min={today} className={inputCls} value={form.date} onChange={(e) => set('date', e.target.value)} />
          </Field>
          <Field label="Preferred Time *" error={errors.time}>
            <select className={inputCls} value={form.time} onChange={(e) => set('time', e.target.value)}>
              <option value="">Choose a time</option>
              <option>Morning</option><option>Afternoon</option><option>Evening</option>
            </select>
          </Field>
          <div className="sm:col-span-2">
            <Field label="Message">
              <textarea rows={3} className={inputCls} value={form.message} onChange={(e) => set('message', e.target.value)} placeholder="Describe your dental concern, pain, or any question…" />
            </Field>
          </div>
          <p className="text-sm text-plum-900/65 sm:col-span-2">
            Chamber days: {clinic.days}. {clinic.hoursNote} Your details open in WhatsApp — nothing is sent until you press send there.
          </p>
          <button type="submit" className={`${btnPrimary} sm:col-span-2`}><CalendarCheck className="h-4 w-4" />Preview Appointment Request</button>
        </form>
      ) : (
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
          <h3 className="font-display text-3xl font-semibold text-plum-900">Check your appointment request</h3>
          <dl className="mt-5 space-y-3 rounded-2xl bg-blush-100/70 p-5 text-[15px]">
            {[['Patient Name', form.name], ['Phone', form.phone], ['Service', form.service], ['Preferred Doctor', form.doctor], ['Preferred Date', form.date], ['Preferred Time', `${form.time} (exact chamber time to confirm)`], ['Message', form.message || '—']].map(([k, v]) => (
              <div key={k} className="grid gap-0.5 sm:grid-cols-[180px_1fr]"><dt className="font-bold text-plum-900">{k}</dt><dd className="text-plum-900/80">{v}</dd></div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={wa(messageText)} target="_blank" rel="noreferrer" className={btnWa}><MessageCircle className="h-4 w-4" />Send on WhatsApp</a>
            <button onClick={() => setPreview(false)} className={btnGhost}>Edit Details</button>
          </div>
          <p className="mt-4 text-sm text-plum-900/65">This opens WhatsApp to {clinic.phoneDisplay} with the message ready. Please press send in WhatsApp to complete your request.</p>
        </motion.div>
      )}
    </div>
  )
}

function MapBlock() {
  return (
    <div className="overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-plum-900/10 ring-1 ring-blush-200">
      <iframe title={`Map — ${clinic.name}, ${clinic.address}`} src={clinic.mapEmbed} loading="lazy"
        className="h-80 w-full border-0 sm:h-96" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      <div className="flex flex-wrap items-center justify-between gap-3 p-5">
        <p className="flex items-start gap-2 font-semibold text-plum-900"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-berry-700" />{clinic.address}</p>
        <div className="flex flex-wrap gap-2">
          <a href={clinic.mapOpen} target="_blank" rel="noreferrer" className={btnGhost}><MapPin className="h-4 w-4" />Open in Google Maps</a>
          <a href={clinic.mapDirections} target="_blank" rel="noreferrer" className={btnPrimary}><Navigation className="h-4 w-4" />Get Directions</a>
        </div>
      </div>
    </div>
  )
}

function ContactCards() {
  const cards = [
    { icon: MapPin, t: 'Clinic Address', s: clinic.address, href: clinic.mapDirections, cta: 'Get Directions' },
    { icon: Phone, t: 'Call the Clinic', s: clinic.phoneDisplay, href: clinic.phoneHref, cta: 'Call Now' },
    { icon: MessageCircle, t: 'WhatsApp Booking', s: clinic.phoneDisplay, href: waGeneral, cta: 'Message on WhatsApp' },
    { icon: Clock, t: 'Chamber Days', s: `${clinic.days}. ${clinic.hoursNote}`, href: waGeneral, cta: 'Confirm Time' },
    { icon: FacebookIcon, t: 'Facebook Page', s: 'facebook.com/femininedentalcare', href: clinic.facebook, cta: 'Visit Page' },
  ]
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => (
        <Reveal key={c.t}>
          <div className="flex h-full flex-col rounded-[1.6rem] bg-white p-6 shadow-md shadow-plum-900/8 ring-1 ring-blush-200">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blush-100 text-berry-700"><c.icon className="h-5 w-5" /></span>
            <h3 className="mt-4 font-display text-2xl font-semibold text-plum-900">{c.t}</h3>
            <p className="mt-1 flex-1 text-sm leading-relaxed text-plum-900/70">{c.s}</p>
            <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-bold text-berry-700 hover:text-plum-800">{c.cta}<ArrowRight className="h-4 w-4" /></a>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {data.faqs.map((f, i) => (
        <Reveal key={f.q}>
          <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-blush-200">
            <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}
              className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-plum-900">
              {f.q}
              <ChevronDown className={`h-5 w-5 shrink-0 text-berry-700 transition ${open === i ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                  <p className="px-5 pb-5 leading-relaxed text-plum-900/75">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

function GalleryGrid({ limit, onOpen }) {
  const items = limit ? data.gallery.slice(0, limit) : data.gallery
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {items.map((g, i) => (
        <Reveal key={g.caption} delay={(i % 4) * 0.06}>
          <button onClick={() => onOpen(i)} className="group relative block w-full overflow-hidden rounded-[1.4rem] text-left shadow-md shadow-plum-900/10" aria-label={`Open gallery image: ${g.caption}`}>
            <img src={images[g.image]} alt={g.caption} loading="lazy" className="h-44 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-56" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-plum-950/80 to-transparent p-3 pt-8 text-xs font-semibold text-white sm:text-sm">{g.caption}</span>
            <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/85 text-plum-900 opacity-0 transition group-hover:opacity-100"><ZoomIn className="h-4 w-4" /></span>
          </button>
        </Reveal>
      ))}
    </div>
  )
}

function BlogCards({ limit }) {
  const items = limit ? data.blog.slice(0, limit) : data.blog
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {items.map((b, i) => (
        <Reveal key={b.id} delay={i * 0.08}>
          <article className="group flex h-full flex-col overflow-hidden rounded-[1.6rem] bg-white shadow-md shadow-plum-900/8 ring-1 ring-blush-200 transition hover:-translate-y-1 hover:shadow-xl">
            <SiteImg src={images[b.image]} alt={`Image for article: ${b.title}`} className="h-48 w-full" imgClassName="transition duration-500 group-hover:scale-105" />
            <div className="flex flex-1 flex-col p-6">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-berry-700"><BookOpen className="h-4 w-4" />{b.category} · Demo article</p>
              <h3 className="mt-3 font-display text-[26px] font-semibold leading-snug text-plum-900">{b.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-plum-900/70">{b.excerpt}</p>
              <button onClick={() => go(`/blog/${b.id}`)} className="mt-5 inline-flex min-h-11 w-fit items-center gap-1.5 font-bold text-berry-700 hover:text-plum-800">Read Article<ArrowRight className="h-4 w-4" /></button>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  )
}

function HomePage({ onBook, preselect, openLightbox }) {
  return (
    <>
      <Hero onBook={() => onBook()} />
      <About />
      <section id="services" className="scroll-mt-32 bg-gradient-to-b from-blush-100/70 to-cream-50 py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <SectionHead eyebrow="Dental Services" title="Care focused on women, children and saving natural teeth"
            text="The clinic focus services below are from its public listing. Demo services are clearly marked and should be confirmed on WhatsApp." />
          <ServiceCards onBook={onBook} />
        </div>
      </section>
      <section id="doctors" className="scroll-mt-32 bg-cream-50 py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <SectionHead eyebrow="Meet Our Doctors" title="Qualified, gentle and focused on conservative care"
            text="Doctor name and photo will be added once confirmed by the clinic. The credentials below are from the clinic listing." />
          <DoctorCard onBook={onBook} />
        </div>
      </section>
      <section className="bg-plum-900 py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <SectionHead dark eyebrow="Why Choose Us" title="Why patients choose Feminine Dental Care" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.whyChoose.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.07}>
                <div className="h-full rounded-[1.6rem] bg-white/8 p-6 ring-1 ring-white/15 backdrop-blur transition hover:bg-white/12">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-rose-500/25 text-rose-300">
                    {[HeartHandshake, GraduationCap, MessageCircle, MapPin][i] && (() => { const I = [HeartHandshake, GraduationCap, MessageCircle, MapPin][i]; return <I className="h-5 w-5" /> })()}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-white">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-blush-200">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-cream-50 py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <SiteImg src={images.treatment} alt="Modern dental treatment room concept" className="h-80 w-full rounded-[2rem] shadow-xl shadow-plum-900/15 sm:h-[460px]" />
          </Reveal>
          <div>
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-berry-700">Dental Technology</p>
              <h2 className="mt-2 font-display text-4xl font-semibold leading-tight text-plum-900 sm:text-5xl">Modern care, explained honestly</h2>
              <p className="mt-3 leading-relaxed text-plum-900/70">Equipment and process details will be published here once confirmed by the clinic. The cards below are demo content for this website concept.</p>
            </Reveal>
            <div className="mt-6 space-y-4">
              {data.technology.map((t) => (
                <Reveal key={t.title}>
                  <div className="rounded-2xl bg-white p-5 ring-1 ring-blush-200">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-2xl font-semibold text-plum-900">{t.title}</h3>
                      <span className="rounded-full bg-gold-500/15 px-3 py-1 text-[11px] font-bold text-[#8a6d1f]">{t.status}</span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-plum-900/70">{t.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-gradient-to-b from-blush-100/80 to-cream-50 py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <SectionHead eyebrow="Patient Experience" title="Find us, follow us, share your experience"
            text="Real patient words belong to patients, so this demo does not display invented reviews. Visit the clinic Facebook page, find the location on Google Maps, and share your own experience after your visit." />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { icon: FacebookIcon, t: 'Follow on Facebook', s: 'See clinic updates and message the page directly.', href: clinic.facebook, cta: 'Open Facebook Page' },
              { icon: MapPin, t: 'Find Us on Google Maps', s: clinic.address, href: clinic.mapOpen, cta: 'Open in Google Maps' },
              { icon: MessageCircle, t: 'Share Your Experience', s: 'After your visit, tell the clinic how your care felt on WhatsApp.', href: wa(`Assalamu alaikum, ${clinic.name}. I would like to share my experience after my visit.`), cta: 'Message on WhatsApp' },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 0.07}>
                <div className="flex h-full flex-col rounded-[1.6rem] bg-white p-6 shadow-md shadow-plum-900/8 ring-1 ring-blush-200">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blush-100 text-berry-700"><c.icon className="h-5 w-5" /></span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-plum-900">{c.t}</h3>
                  <p className="mt-1 flex-1 text-sm leading-relaxed text-plum-900/70">{c.s}</p>
                  <a href={c.href} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-bold text-berry-700 hover:text-plum-800">{c.cta}<ArrowRight className="h-4 w-4" /></a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section id="appointment" className="scroll-mt-32 bg-cream-50 py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-4 sm:px-6 lg:grid-cols-[38%_62%]">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-berry-700">Appointment Booking</p>
            <h2 className="mt-2 font-display text-4xl font-semibold leading-tight text-plum-900 sm:text-5xl">Book your visit on WhatsApp in one minute</h2>
            <p className="mt-4 leading-relaxed text-plum-900/75">Fill in the form, check the preview, and send it through WhatsApp to {clinic.phoneDisplay}. The clinic can then confirm your exact chamber time.</p>
            <div className="mt-6 space-y-3 text-[15px] font-semibold text-plum-900">
              <p className="flex gap-3"><Clock className="h-5 w-5 shrink-0 text-berry-700" />{clinic.days} · {clinic.hoursNote}</p>
              <p className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-berry-700" />{clinic.address}</p>
              <p className="flex gap-3"><Phone className="h-5 w-5 shrink-0 text-berry-700" />{clinic.phoneDisplay}</p>
            </div>
            <SiteImg src={images.detail} alt="Dental model and instruments concept" className="mt-7 hidden h-56 w-full rounded-[1.6rem] shadow-lg lg:block" />
          </Reveal>
          <Reveal delay={0.1}><BookingForm preselect={preselect} /></Reveal>
        </div>
      </section>
      <section className="bg-gradient-to-b from-blush-100/70 to-cream-50 py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <SectionHead eyebrow="Gallery" title="Inside the clinic — concept gallery" text="Concept images showing the intended look and feel. Real clinic photos will replace these once provided by the clinic." />
          <GalleryGrid limit={4} onOpen={openLightbox} />
          <div className="mt-8 text-center"><button onClick={() => go('/gallery')} className={btnPrimary}>View Full Gallery<ArrowRight className="h-4 w-4" /></button></div>
        </div>
      </section>
      <section id="faq" className="scroll-mt-32 bg-cream-50 py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <SectionHead eyebrow="FAQ" title="Questions patients often ask" />
          <Faq />
        </div>
      </section>
      <section className="bg-gradient-to-b from-blush-100/70 to-cream-50 py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <SectionHead eyebrow="Blog" title="Dental care guidance for you and your family" text="Demo articles for this website concept — general information only, not a substitute for personal dental advice." />
          <BlogCards />
        </div>
      </section>
      <section id="contact" className="scroll-mt-32 bg-cream-50 py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <SectionHead eyebrow="Contact" title="Visit Feminine Dental Care in Mirpur-1" text={`${clinic.days}. ${clinic.hoursNote}`} />
          <ContactCards />
          <div className="mt-8"><Reveal><MapBlock /></Reveal></div>
        </div>
      </section>
    </>
  )
}

function PageShell({ eyebrow, title, text, children }) {
  return (
    <section className="bg-gradient-to-b from-blush-100/80 via-cream-50 to-cream-50 py-14 sm:py-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <SectionHead eyebrow={eyebrow} title={title} text={text} />
        {children}
      </div>
    </section>
  )
}

function Footer({ onBook }) {
  return (
    <footer className="bg-plum-950 pb-[max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px))] text-blush-200">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-berry-700 text-white"><Molar className="h-6 w-6" /></span>
            <div className="leading-tight">
              <p className="font-display text-[22px] font-bold text-white">{clinic.name}</p>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-rose-300">{clinic.area}</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed">{clinic.tagline}. Conservative dentistry and endodontics with a gentle, respectful approach.</p>
          <span className="mt-4 inline-block rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white ring-1 ring-white/20">Demo Concept Website</span>
        </div>
        <nav aria-label="Footer">
          <h3 className="font-display text-2xl font-semibold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-1 text-sm font-medium">
            {[['Home', () => go('/')], ['About', () => goAnchor('about')], ['Services', () => go('/services')], ['Doctors', () => go('/doctors')], ['Gallery', () => go('/gallery')], ['Blog', () => go('/blog')], ['FAQ', () => goAnchor('faq')], ['Contact', () => go('/contact')]].map(([label, act]) => (
              <li key={label}><button onClick={act} className="inline-flex min-h-9 items-center hover:text-white">{label}</button></li>
            ))}
          </ul>
        </nav>
        <div>
          <h3 className="font-display text-2xl font-semibold text-white">Services</h3>
          <ul className="mt-4 space-y-1 text-sm font-medium">
            {data.services.map((s) => (
              <li key={s.id}><button onClick={() => go(`/service/${s.id}`)} className="inline-flex min-h-9 items-center text-left hover:text-white">{s.title}{s.status !== 'Clinic focus' ? ' (demo — to confirm)' : ''}</button></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-2xl font-semibold text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed">
            <li className="flex gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />{clinic.address}</li>
            <li><a href={clinic.phoneHref} className="flex min-h-9 items-center gap-2.5 font-bold text-white hover:text-rose-300"><Phone className="h-4 w-4 text-rose-300" />{clinic.phoneDisplay}</a></li>
            <li className="flex gap-2.5"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" /><span>{clinic.days}. {clinic.hoursNote}</span></li>
            <li><a href={clinic.facebook} target="_blank" rel="noreferrer" className="flex min-h-9 items-center gap-2.5 font-bold text-white hover:text-rose-300"><FacebookIcon className="h-4 w-4 text-rose-300" />Facebook Page</a></li>
          </ul>
          <button onClick={() => onBook()} className={`${btnWa} mt-5`}><MessageCircle className="h-4 w-4" />Book on WhatsApp</button>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-4 py-5 text-xs sm:px-6">
          <p>© {new Date().getFullYear()} {clinic.name}, {clinic.area}. Demo Concept — details to be confirmed by the clinic.</p>
          <p>Women &amp; children dental checkup · Conservative dentistry · Endodontics</p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const route = useRoute()
  const [preselect, setPreselect] = useState('')
  const [lightbox, setLightbox] = useState(-1)
  const { scrollYProgress } = useScroll()
  const onBook = (service = '') => {
    if (service) setPreselect(service)
    if (route === '/') document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })
    else go('/appointment')
  }
  useEffect(() => {
    const titles = { '/': `${clinic.name} — Mirpur-1, Dhaka`, '/services': `Services — ${clinic.name}`, '/doctors': `Doctors — ${clinic.name}`, '/gallery': `Gallery — ${clinic.name}`, '/blog': `Blog — ${clinic.name}`, '/contact': `Contact — ${clinic.name}`, '/appointment': `Book Appointment — ${clinic.name}` }
    document.title = titles[route] || `${clinic.name} — Mirpur-1, Dhaka`
  }, [route])

  let page
  if (route === '/services') {
    page = <PageShell eyebrow="Dental Services" title="Our dental services" text="Clinic focus services are from the public listing. Demo services are clearly marked — please confirm availability on WhatsApp."><ServiceCards onBook={onBook} /></PageShell>
  } else if (route.startsWith('/service/')) {
    const s = data.services.find((x) => x.id === route.split('/')[2]) || data.services[0]
    page = (
      <PageShell eyebrow={s.status} title={s.title} text={s.short}>
        <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-2">
          <Reveal><SiteImg src={images[s.image]} alt={`Image for ${s.title}`} className="h-80 w-full rounded-[2rem] shadow-xl sm:h-[440px]" /></Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-[2rem] bg-white p-7 shadow-lg ring-1 ring-blush-200 sm:p-8">
              <p className="leading-relaxed text-plum-900/80">{s.detail}</p>
              <ul className="mt-5 space-y-3">
                {s.points.map((p) => <li key={p} className="flex gap-3 font-semibold text-plum-900"><BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-berry-700" />{p}</li>)}
              </ul>
              <p className="mt-5 flex gap-2 text-sm text-plum-900/70"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-berry-700" />{clinic.days}. {clinic.hoursNote}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={() => onBook(s.title)} className={btnPrimary}><CalendarCheck className="h-4 w-4" />Book This Service</button>
                <a href={wa(`Assalamu alaikum, ${clinic.name}. I would like to know more about ${s.title}.`)} target="_blank" rel="noreferrer" className={btnWa}><MessageCircle className="h-4 w-4" />Ask on WhatsApp</a>
                <button onClick={() => go('/services')} className={btnGhost}>All Services</button>
              </div>
            </div>
          </Reveal>
        </div>
      </PageShell>
    )
  } else if (route === '/doctors') {
    page = (
      <PageShell eyebrow="Meet Our Doctors" title="Doctor at Feminine Dental Care" text="Doctor name and photo will be added once confirmed by the clinic. Credentials below are from the clinic listing — no photo is presented as the real doctor.">
        <DoctorCard onBook={onBook} detailed />
        <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-3">
          {doctor.credentials.map((c) => (
            <Reveal key={c}><div className="h-full rounded-[1.6rem] bg-white p-6 text-center shadow-md ring-1 ring-blush-200">
              <GraduationCap className="mx-auto h-8 w-8 text-berry-700" /><p className="mt-3 font-bold text-plum-900">{c}</p>
            </div></Reveal>
          ))}
        </div>
      </PageShell>
    )
  } else if (route === '/gallery') {
    page = <PageShell eyebrow="Gallery" title="Clinic concept gallery" text="Concept images showing the intended look and feel. Real clinic photos will replace these once provided by the clinic. Tap any image to view it larger."><GalleryGrid onOpen={setLightbox} /></PageShell>
  } else if (route === '/blog') {
    page = <PageShell eyebrow="Blog" title="Dental care guidance" text="Demo articles for this website concept — general information only."><BlogCards /></PageShell>
  } else if (route.startsWith('/blog/')) {
    const b = data.blog.find((x) => x.id === route.split('/')[2]) || data.blog[0]
    page = (
      <PageShell eyebrow={`${b.category} · Demo article`} title={b.title} text={b.excerpt}>
        <div className="mx-auto max-w-3xl">
          <Reveal><SiteImg src={images[b.image]} alt={`Image for article: ${b.title}`} className="h-72 w-full rounded-[2rem] shadow-xl sm:h-96" /></Reveal>
          <Reveal delay={0.08}>
            <article className="mt-8 rounded-[2rem] bg-white p-7 shadow-lg ring-1 ring-blush-200 sm:p-9">
              {b.body.map((p) => <p key={p.slice(0, 24)} className="mb-4 leading-[1.85] text-plum-900/85 last:mb-0">{p}</p>)}
              <div className="mt-7 flex flex-wrap gap-3 border-t border-blush-200 pt-6">
                <button onClick={() => onBook()} className={btnPrimary}><CalendarCheck className="h-4 w-4" />Book Appointment</button>
                <button onClick={() => go('/blog')} className={btnGhost}>All Articles</button>
              </div>
            </article>
          </Reveal>
        </div>
      </PageShell>
    )
  } else if (route === '/contact') {
    page = (
      <PageShell eyebrow="Contact" title="Contact Feminine Dental Care" text={`${clinic.days}. ${clinic.hoursNote}`}>
        <ContactCards />
        <div className="mt-8"><Reveal><MapBlock /></Reveal></div>
      </PageShell>
    )
  } else if (route === '/appointment') {
    page = (
      <PageShell eyebrow="Appointment Booking" title="Book your appointment" text={`Fill in the form, check the preview, and send it through WhatsApp to ${clinic.phoneDisplay}.`}>
        <div className="mx-auto max-w-3xl"><Reveal><BookingForm preselect={preselect} /></Reveal></div>
      </PageShell>
    )
  } else {
    page = <HomePage onBook={onBook} preselect={preselect} openLightbox={setLightbox} />
  }

  return (
    <div className="min-h-screen">
      <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-rose-500 via-berry-700 to-plum-900" />
      <Navbar route={route} onBook={() => onBook()} />
      <main>{page}</main>
      <Footer onBook={onBook} />
      <a href={waGeneral} target="_blank" rel="noreferrer" aria-label="Book on WhatsApp"
        className="fixed bottom-[calc(1.1rem+max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))] right-4 z-40 flex min-h-14 items-center gap-2 rounded-full bg-[#1da851] px-4 py-3 font-bold text-white shadow-2xl shadow-green-700/40 transition hover:bg-[#178a43] active:scale-95 sm:right-6">
        <MessageCircle className="h-6 w-6" /><span className="hidden sm:inline">WhatsApp Booking</span>
      </a>
      <AnimatePresence>
        {lightbox >= 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] grid place-items-center bg-plum-950/92 p-4" onClick={() => setLightbox(-1)} role="dialog" aria-label="Gallery image viewer">
            <motion.figure initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="max-h-full w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
              <img src={images[data.gallery[lightbox].image]} alt={data.gallery[lightbox].caption} className="max-h-[78vh] w-full rounded-[1.6rem] object-contain bg-plum-900" />
              <figcaption className="mt-3 flex items-center justify-between gap-3 text-white">
                <span className="font-semibold">{data.gallery[lightbox].caption}</span>
                <span className="flex gap-2">
                  <button aria-label="Previous image" onClick={() => setLightbox((lightbox + data.gallery.length - 1) % data.gallery.length)} className="min-h-11 rounded-full bg-white/15 px-4 font-bold hover:bg-white/25">Prev</button>
                  <button aria-label="Next image" onClick={() => setLightbox((lightbox + 1) % data.gallery.length)} className="min-h-11 rounded-full bg-white/15 px-4 font-bold hover:bg-white/25">Next</button>
                  <button aria-label="Close viewer" onClick={() => setLightbox(-1)} className="grid h-11 w-11 place-items-center rounded-full bg-white text-plum-900"><X className="h-5 w-5" /></button>
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
