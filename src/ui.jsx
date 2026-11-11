import { Children, useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { business, mapQuery, faqs } from './data'
import { useLanguage } from './i18n'

export const btn = 'inline-flex items-center justify-center rounded-full bg-gold px-7 py-3 text-sm font-semibold text-ink transition hover:bg-[#e6c974]'
export const btn2 = 'inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-3 text-sm text-white transition hover:border-gold hover:bg-gold/10 hover:text-gold'
export const eyebrow = 'text-xs tracking-[.3em] text-gold uppercase'
export const h2 = 'font-display text-[clamp(1.75rem,5vw,3rem)] font-medium tracking-tight'

export function Reveal({ children, from = 'up', delay = 0, className = '' }) {
  const ref = useRef(); const [on, setOn] = useState(false)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); o.disconnect() } }, { threshold: 0.12 })
    o.observe(ref.current); return () => o.disconnect()
  }, [])
  const off = { left: '-translate-x-8', right: 'translate-x-8', up: 'translate-y-10' }[from]
  return (
    <div ref={ref} style={{ transitionDelay: delay + 'ms' }}
      className={`reveal-on-scroll transition-all duration-1000 ease-[cubic-bezier(.2,.8,.2,1)] ${on ? 'opacity-100 translate-x-0 translate-y-0' : 'opacity-0 ' + off} ${className}`}>
      {children}
    </div>
  )
}

// Shows a real photo from /public/images; until you add it, a refined branded placeholder appears.
export function Photo({ src, alt, className = '', fit = 'cover', eager = false }) {
  const [bad, setBad] = useState(false)
  if (bad) return (
    <div role="img" aria-label={alt} className={`relative flex items-center justify-center bg-gradient-to-br from-[#1a2c5a] via-navy to-ink ${className}`}>
      <span className="h-px w-1/3 bg-gradient-to-r from-transparent via-cyan-200/50 to-transparent" aria-hidden="true" />
    </div>
  )
  return <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setBad(true)} className={`${fit === 'contain' ? 'object-contain' : 'object-cover'} ${className}`} />
}

const partners = [
  { name: 'Pollo Tech Solutions', logo: '/images/partner-pollo-tech.png', logoClass: 'h-8 w-12' },
  { name: 'HP', logo: '/images/partner-hp.svg', logoClass: 'h-8 w-8' },
  { name: 'Canon', logo: '/images/partner-canon.svg', logoClass: 'h-6 w-20' },
  { name: 'Poly Studio', logo: '/images/partner-poly.svg', logoClass: 'h-8 w-16' },
  { name: 'HPE', logo: '/images/partner-hpe.svg', logoClass: 'h-7 w-20' },
  { name: 'Lenovo', logo: '/images/partner-lenovo.svg', logoClass: 'h-7 w-20' },
  { name: 'Dell', logo: '/images/partner-dell.svg', logoClass: 'h-8 w-8' },
  { name: 'Powerlap' },
  { name: 'Logitech', logo: '/images/partner-logitech.svg', logoClass: 'h-7 w-24' },
  { name: 'Seeken' },
  { name: 'TP-Link', logo: '/images/partner-tplink.svg', logoClass: 'h-7 w-7' },
  { name: 'Epson', logo: '/images/partner-epson.svg', logoClass: 'h-6 w-20' },
]

export function PartnerStrip() {
  const { t } = useLanguage()
  const items = (duplicate = false) => (
    <ul className="partner-marquee-group" aria-hidden={duplicate || undefined}>
      {partners.map(({ name, logo, logoClass }) => (
        <li key={name} className="partner-marquee-item">
          {logo && <img src={logo} alt="" loading="eager" decoding="async" className={`${logoClass} max-w-full object-contain`} />}
          <span>{name}</span>
        </li>
      ))}
    </ul>
  )
  return (
    <section aria-label={t('Our partners')} className="border-y border-white/10 bg-[#0b111c] py-5 sm:py-6">
      <p className="mb-3 text-center text-[9px] font-medium tracking-[.28em] text-white/40">{t('Our partners')}</p>
      <div className="partner-marquee-viewport">
        <div className="partner-marquee-track">
          {items()}
          {items(true)}
        </div>
      </div>
    </section>
  )
}

export function ServiceCard({ s, index }) {
  const { t } = useLanguage()
  return (
    <article className="service-card group relative h-80 overflow-hidden rounded-2xl border border-white/10 transition duration-500 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-[0_25px_60px_-20px_rgba(201,168,76,.35)]">
      <Photo src={s.img} alt={t(s.n)} className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/65 to-ink/5" />
      <span className="absolute right-5 top-5 rounded-full border border-white/20 bg-ink/45 px-3 py-1 text-[10px] tracking-[.2em] text-white/80 backdrop-blur">{String(index + 1).padStart(2, '0')}</span>
      <div className="absolute inset-x-0 bottom-0 p-6">
        <h3 className="font-display text-2xl font-semibold">{t(s.n)}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/70">{t(s.d)}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-gold">{t('Explore this service')} <span aria-hidden="true">↗</span></span>
      </div>
    </article>
  )
}

export function HScroll({ children, height = '320vh' }) {
  const outer = useRef(), track = useRef()
  useEffect(() => {
    const f = () => {
      const max = outer.current.offsetHeight - innerHeight
      const p = Math.min(Math.max(-outer.current.getBoundingClientRect().top / max, 0), 1)
      track.current.style.transform = `translate3d(${-p * Math.max(track.current.scrollWidth - innerWidth, 0)}px,0,0)`
    }
    f(); addEventListener('scroll', f); addEventListener('resize', f)
    return () => { removeEventListener('scroll', f); removeEventListener('resize', f) }
  }, [])
  return (
    <div ref={outer} style={{ height }} className="overflow-x-clip">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div ref={track} className="flex gap-6 px-[8vw] will-change-transform">{children}</div>
      </div>
    </div>
  )
}

export function ScrollSequence({ children, height }) {
  const outer = useRef()
  const [active, setActive] = useState(0)
  const activeRef = useRef(0)
  const slides = Children.toArray(children)

  useEffect(() => {
    const update = () => {
      if (!outer.current || slides.length < 2) return
      const range = Math.max(outer.current.offsetHeight - innerHeight, 1)
      const progress = Math.min(Math.max(-outer.current.getBoundingClientRect().top / range, 0), 1)
      const next = Math.min(Math.round(progress * (slides.length - 1)), slides.length - 1)
      if (next !== activeRef.current) {
        activeRef.current = next
        setActive(next)
      }
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  }, [slides.length])

  return (
    <div ref={outer} style={{ height }} className="overflow-x-clip">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.key ?? index}
            aria-hidden={index !== active}
            className={`scroll-sequence-slide absolute inset-0 flex items-center justify-center px-4 sm:px-6 ${index === active ? 'is-active' : ''}`}
            style={{
              opacity: index === active ? 1 : 0,
              pointerEvents: index === active ? 'auto' : 'none',
              transform: `translate3d(${(index - active) * 100}%, 0, 0)`,
              zIndex: index === active ? 1 : 0,
            }}
          >
            {slide}
          </div>
        ))}
      </div>
    </div>
  )
}

export function PageHeader({ eyebrow: e, title, text }) {
  const { t } = useLanguage()
  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-40 text-center">
      <div className="hero-glow absolute inset-x-0 top-0 h-[30rem]" />
      <Reveal className="relative mx-auto max-w-4xl">
        <p className={eyebrow + ' mb-5'}>{t(e)}</p>
        <h1 className="font-display text-[clamp(2.25rem,8vw,4.5rem)] font-semibold tracking-tight glow-text md:text-[clamp(3.75rem,7vw,4.5rem)] lg:text-7xl">{t(title)}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/65">{t(text)}</p>
      </Reveal>
    </section>
  )
}

export function ContactLines() {
  const { t } = useLanguage()
  const { phone, whatsapp, hours } = business
  const a = 'text-white hover:text-gold transition'
  return (
    <ul className="mt-6 space-y-2 text-sm text-white/65">
      {phone && <li>{t('Phone')}: <a className={a} href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a></li>}
      {whatsapp && <li>{t('WhatsApp')}: <a className={a} href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">{t('Chat with us')}</a></li>}
      {hours && <li>{t('Hours')}: {hours}</li>}
    </ul>
  )
}

export function Location() {
  const { t } = useLanguage()
  const q = encodeURIComponent(mapQuery)
  return (
    <section id="location" className="relative z-10 bg-ink px-6 py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-5">
        <Reveal from="left" className="lg:col-span-2">
          <p className={eyebrow + ' mb-4'}>{t('Visit us')}</p>
          <h2 className={h2}>{t('Find our location')}</h2>
          <p className="mt-5 text-white/65">{business.legal}<br />{t(business.address)}</p>
          <ContactLines />
          <div className="mt-8 flex flex-wrap gap-3">
            <a className={btn} href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noopener noreferrer">{t('Get directions')}</a>
            <a className={btn2} href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer">{t('Open in Google Maps')}</a>
          </div>
        </Reveal>
        <Reveal from="right" className="h-[300px] overflow-hidden rounded-3xl border border-gold/25 sm:h-[380px] lg:col-span-3 lg:h-[460px]">
          <iframe title={t('Map showing REPA KARISIMBI near Makuza Plaza, Kigali')} src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="h-full w-full border-0" />
        </Reveal>
      </div>
    </section>
  )
}

export function FAQ() {
  const { t } = useLanguage()
  return (
    <section className="relative z-10 bg-ink px-6 py-28">
      <div className="mx-auto max-w-3xl">
        <Reveal><p className={eyebrow + ' mb-4'}>{t('Questions')}</p><h2 className={h2}>{t('Frequently asked questions')}</h2></Reveal>
        <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {faqs.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer items-center justify-between gap-6 text-lg">{t(q)}<span className="plus text-2xl text-gold transition" aria-hidden="true">+</span></summary>
              <p className="mt-3 text-white/60">{t(a)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

const L = [['/', 'Home'], ['/services', 'Services'], ['/about', 'About'], ['/contact', 'Contact']]
export function Nav() {
  const [o, setO] = useState(false)
  const { language, setLanguage, t } = useLanguage()
  const cls = ({ isActive }) => `text-sm transition ${isActive ? 'text-gold' : 'text-white/70 hover:text-white'}`
  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0a1229]/90 backdrop-blur-xl">
      <div className="border-b border-white/[.07] bg-[#080d18]/90">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between px-4 sm:px-6">
          <p className="text-[9px] tracking-[.12em] text-white/45 sm:text-[10px] sm:tracking-[.2em]">KIGALI <span className="text-gold/70">/</span> RWANDA</p>
          <div className="flex items-center gap-1.5 sm:gap-2" role="group" aria-label={t('Language')}>
            <span className="mr-1 hidden text-[9px] tracking-[.18em] text-white/40 sm:inline">{t('Language')}</span>
            {[
              ['en', '🇬🇧', 'English'],
              ['fr', '🇫🇷', 'Français'],
              ['rw', '🇷🇼', 'Kinyarwanda'],
            ].map(([code, flag, name]) => (
              <button
                key={code}
                type="button"
                onClick={() => setLanguage(code)}
                aria-label={name}
                aria-pressed={language === code}
                className={`min-h-7 min-w-8 rounded-full px-2 py-1 text-[10px] transition sm:px-2.5 ${language === code ? 'bg-white/10 text-white' : 'text-white/45 hover:text-white/80'}`}
              >
                <span aria-hidden="true">{flag}</span><span className="ml-1 hidden sm:inline">{name}</span><span className="ml-1 sm:hidden">{code.toUpperCase()}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5" aria-label="REPA home">
          <img src="/images/logo-transparent.png" alt="" className="h-10 w-9 object-contain" />
          <span className="flex flex-col font-display text-sm font-semibold tracking-[.22em] sm:text-base">REPA<span className="mt-0.5 text-[8px] font-normal tracking-[.34em] text-white/45">KARISIMBI</span></span>
        </Link>
        <nav aria-label={t('Main navigation')} className="hidden gap-8 md:flex">{L.map(([path, label]) => <NavLink key={path} to={path} end className={cls}>{t(label)}</NavLink>)}</nav>
        <Link to="/contact" className="hidden rounded-full bg-gold px-5 py-2 text-sm font-semibold text-ink transition hover:bg-[#e6c974] md:block">{t('Visit us')}</Link>
        <button className="min-h-10 rounded-full border border-white/15 px-4 py-2 text-xs font-medium tracking-widest text-white/80 transition hover:border-gold hover:text-gold md:hidden" aria-label={o ? t('Close navigation menu') : t('Open navigation menu')} aria-expanded={o} onClick={() => setO(!o)}>{o ? t('CLOSE') : t('MENU')}</button>
      </div>
      {o && <nav aria-label={t('Mobile navigation')} className="flex flex-col gap-4 border-t border-white/10 px-6 py-5 md:hidden">{L.map(([path, label]) => <NavLink key={path} to={path} end className={cls} onClick={() => setO(false)}>{t(label)}</NavLink>)}</nav>}
    </header>
  )
}

export function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#080f24] px-6 py-16">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-lg font-semibold tracking-[.18em] text-white">REPA KARISIMBI</p>
          <p className="mt-2 text-[10px] tracking-[.3em] text-white/40">GROUP LTD</p>
          <p className="mt-4 text-sm text-gold">{t(business.tagline)}</p>
        </div>
        <div className="text-sm text-white/60">
          <p className="mb-3 text-white">{t('Explore')}</p>
          <ul className="space-y-2">{L.map(([path, label]) => <li key={path}><Link className="hover:text-gold" to={path}>{t(label)}</Link></li>)}</ul>
        </div>
        <div className="text-sm text-white/60">
          <p className="mb-3 text-white">{business.legal}</p>
          <p>{t(business.address)}</p>
          <ContactLines />
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-xs text-white/35">© {new Date().getFullYear()} {business.legal}. {t('All rights reserved.')}</p>
    </footer>
  )
}
