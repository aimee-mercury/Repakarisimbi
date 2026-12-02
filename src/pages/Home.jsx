import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Reveal, Photo, HScroll, ScrollSequence, Location, PartnerStrip, btn, btn2, eyebrow, h2 } from '../ui'
import { why, faqs, u } from '../data'
import { useLanguage } from '../i18n'

const completedClients = [
  'Singita Hotel',
  'EquiP Rwanda',
  'One Acre Fund',
  'ASKA Logistics',
  'SPICE Rwanda',
  'Polyclinic du Plateau',
  'NGALI Energy',
  'MAHAVIRA Telecom Ltd / Nokia Agency',
  'APPEK Kamuhoza',
  'Le Pionniers',
  'FAIR Construction',
  'Choice Africa Investments',
  'Synohyoko',
  'Bion Food Solution',
  'Solida Engineering',
  'Content Craft Kigali',
  'World Relief',
  'Coopthevigi',
  'Sonrise High School',
  'ES Rwahi',
  'Flight Management',
  'Gloria Company',
  'Nkase Beddings',
  'DSSA',
]

const projectSlides = Array.from(
  { length: Math.ceil(completedClients.length / 5) },
  (_, index) => completedClients.slice(index * 5, index * 5 + 5),
)

function Hero() {
  const { t } = useLanguage()
  const heroProducts = [
    { brand: 'HP', name: 'Laptops', image: 'photo-1498050108023-c5249f4df085', alt: 'HP laptop computer' },
    { brand: 'APPLE', name: 'iPhone', image: 'photo-1511707171634-5f897ff02aa9', alt: 'iPhone smartphone' },
    { brand: 'SAMSUNG', name: 'Galaxy phones', image: 'photo-1523206489230-c012c64b2b48', alt: 'Samsung smartphone' },
    { brand: 'DELL', name: 'Desktops', image: 'photo-1587202372775-e229f172b9d7', alt: 'Dell desktop computer' },
    { brand: 'OMEN', name: 'Gaming', image: 'photo-1593305841991-05c297ba4575', alt: 'OMEN gaming computer' },
  ]
  return (
    <section className="repa-hero relative isolate overflow-hidden bg-[#080d17] px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:min-h-[min(900px,100svh)] lg:px-12 lg:pb-20">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-30" />
      <div className="hero-ambient pointer-events-none absolute -right-36 top-16 h-[32rem] w-[32rem] rounded-full bg-cyan-400/[.08] blur-[120px]" />
      <div className="relative mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 lg:min-h-[660px] lg:grid-cols-[.88fr_1.12fr] lg:gap-8">
        <div className="hero-copy relative z-10 max-w-2xl">
          <p className="mb-6 inline-flex items-center gap-3 text-[10px] font-medium tracking-[.24em] text-cyan-100/75 sm:text-xs">
            <span className="h-px w-8 bg-gold" /> {t('Independent technology, thoughtfully chosen.')}
          </p>
             <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-medium leading-[.95] tracking-[-.05em] text-white">
            <span className="text-white/45">REPA KARISIMBI</span><br />{t('Got Better tools.')}<br />{t('With Bigger possibilities.')}
          </h1>
       
          <p className="mt-7 max-w-xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8">{t('Discover useful computers, phones and accessories, selected for the way you work and live. Get clear, personal guidance from our team in Kigali.')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#completed-projects-title" className={btn}>{t('Explore completed projects')} <span className="ml-2" aria-hidden="true">↓</span></a>
            <Link to="/contact" className={btn2}>{t('Talk to our team')} <span className="ml-2" aria-hidden="true">↗</span></Link>
          </div>
          <div className="mt-12 flex items-center gap-5 border-t border-white/10 pt-5 text-[9px] tracking-[.2em] text-white/40 sm:gap-8 sm:text-[10px]">
            <span>01 — {t('COMPUTERS')}</span><span className="h-1 w-1 rounded-full bg-gold/70" /><span>02 — {t('SMART DEVICES')}</span><span className="hidden h-1 w-1 rounded-full bg-gold/70 sm:block" /><span className="hidden sm:inline">03 — {t('ACCESSORIES')}</span>
          </div>
        </div>
        <div className="hero-product-stage relative mx-auto grid h-[420px] w-full max-w-[680px] grid-cols-2 grid-rows-3 gap-2.5 sm:h-[540px] sm:gap-3.5 lg:h-[660px]" aria-label="HP, iPhone, Samsung, Dell and OMEN products">
          {heroProducts.map((product, index) => (
            <article key={product.brand} className={`group relative min-h-0 overflow-hidden rounded-2xl border border-white/15 bg-[#111c2c] shadow-[0_22px_60px_rgba(0,0,0,.32)] transition duration-500 hover:-translate-y-1 hover:border-cyan-100/40 sm:rounded-3xl ${index === 0 ? 'row-span-2' : ''}`}>
              <Photo src={u(product.image, index === 0 ? 1000 : 700)} alt={product.alt} eager className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className={`absolute inset-0 ${index === 0 ? 'bg-gradient-to-t from-[#07101f]/90 via-[#07101f]/10 to-[#07101f]/10' : 'bg-gradient-to-t from-[#07101f]/90 via-[#07101f]/15 to-transparent'}`} />
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                <p className="text-[8px] font-medium tracking-[.24em] text-cyan-100/75 sm:text-[9px]">{product.brand}</p>
                <h3 className={`mt-1 font-display font-medium leading-tight text-white ${index === 0 ? 'text-xl sm:text-3xl' : 'text-sm sm:text-lg'}`}>{t(product.name)}</h3>
              </div>
              {index === 0 && <span className="absolute right-3 top-3 rounded-full border border-white/25 bg-ink/45 px-2.5 py-1 text-[7px] tracking-[.18em] text-white/80 backdrop-blur sm:right-4 sm:top-4 sm:text-[8px]">{t('CHOSEN FOR YOU')}</span>}
            </article>
          ))}
        </div>
      </div>
      <div className="hero-marquee pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden border-t border-white/[.07] py-3 text-[8px] tracking-[.35em] text-white/25 sm:text-[9px]">
        <div className="hero-marquee-track flex w-max gap-10"><span>REPA KARISIMBI — TECHNOLOGY FOR WHAT’S NEXT</span><span>REPA KARISIMBI — TECHNOLOGY FOR WHAT’S NEXT</span><span>REPA KARISIMBI — TECHNOLOGY FOR WHAT’S NEXT</span></div>
      </div>
    </section>
  )
}

function CompletedProjects() {
  const { t } = useLanguage()
  const [activeSlide, setActiveSlide] = useState(0)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (reducedMotion) return undefined
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % projectSlides.length)
    }, 30000)
    return () => window.clearInterval(timer)
  }, [reducedMotion])

  const goToSlide = (index) => {
    setActiveSlide((index + projectSlides.length) % projectSlides.length)
  }
  const firstProject = activeSlide * 5 + 1
  const lastProject = firstProject + projectSlides[activeSlide].length - 1
  const groupLabel = activeSlide < 4
    ? `${t('PROJECT GROUP')} ${String(activeSlide + 1).padStart(2, '0')}`
    : t('ADDITIONAL PROJECTS')

  return (
    <section aria-labelledby="completed-projects-title" className="relative isolate overflow-hidden bg-ink px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-12">
      <div className="pointer-events-none absolute -right-28 -top-32 h-[34rem] w-[34rem] rounded-full border border-cyan-100/[.08]" />
      <div className="pointer-events-none absolute -right-12 -top-16 h-[27rem] w-[27rem] rounded-full border border-gold/[.12]" />
      <div className="pointer-events-none absolute -bottom-40 -left-28 h-[30rem] w-[30rem] rounded-full bg-cyan-300/[.06] blur-[100px]" />
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-end md:pb-10">
            <div className="max-w-3xl">
              <p className={eyebrow + ' mb-4'}>{t('A record of work delivered')}</p>
              <h2 id="completed-projects-title" className="font-display text-[clamp(2.2rem,6vw,5rem)] font-medium leading-[.98] tracking-[-.065em] text-white">{t('Completed projects, built on trust.')}</h2>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/60 sm:text-base">
                {t('Every name here represents a project we have completed in partnership with a client. We are grateful for the trust behind each one.')}
              </p>
            </div>
            <div className="flex items-end justify-between gap-6 md:min-w-64 md:justify-end">
              <div className="flex items-end gap-3">
                <span className="font-display text-7xl font-medium leading-[.8] tracking-[-.08em] text-white sm:text-8xl">{String(completedClients.length).padStart(2, '0')}</span>
                <span className="max-w-24 border-l border-gold pb-1 pl-3 text-[9px] font-medium leading-4 tracking-[.17em] text-white/55">{t('CLIENT PARTNERS')}</span>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0b111c] p-3 shadow-[0_30px_90px_rgba(0,0,0,.24)] sm:rounded-[2.25rem] sm:p-5 lg:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-2 pb-5 sm:px-3">
            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-[#c9a84c]/40 text-xs font-medium text-[#e2c36e]">{String(activeSlide + 1).padStart(2, '0')}</span>
              <div>
                <p className="text-[10px] font-semibold tracking-[.22em] text-[#e2c36e]">{groupLabel}</p>
                <p className="mt-1 text-xs text-white/45">{String(firstProject).padStart(2, '0')}–{String(lastProject).padStart(2, '0')} <span className="mx-1 text-white/20">/</span> {String(completedClients.length).padStart(2, '0')}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => goToSlide(activeSlide - 1)} aria-label={t('Previous group')} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/75 transition hover:border-[#e2c36e] hover:text-[#e2c36e]">←</button>
              <button type="button" onClick={() => goToSlide(activeSlide + 1)} aria-label={t('Next group')} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/75 transition hover:border-[#e2c36e] hover:text-[#e2c36e]">→</button>
            </div>
          </div>

        <ul key={activeSlide} aria-live="polite" className="projects-slide grid auto-rows-[minmax(150px,1fr)] grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:grid-rows-2">
          {projectSlides[activeSlide].map((client, index) => {
            const projectNumber = firstProject + index
            return (
              <li key={client} className={`min-w-0 ${index === 0 ? 'col-span-2 md:col-span-1 md:row-span-2' : ''}`}>
                <article className={`project-client-card group relative flex h-full min-h-40 flex-col justify-between overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 sm:rounded-[1.4rem] sm:p-6 ${index === 0 ? 'border-cyan-100/20 bg-gradient-to-br from-[#172b43] to-[#101b2c] md:min-h-[320px] md:p-8' : 'border-white/10 bg-white/[.035] hover:border-cyan-100/25 hover:bg-white/[.055]'}`}>
                  {index === 0 && <span className="pointer-events-none absolute -right-12 -top-14 h-56 w-56 rounded-full border border-cyan-100/10 sm:h-72 sm:w-72" />}
                  {index === 0 && <span className="pointer-events-none absolute -right-2 -top-4 h-40 w-40 rounded-full border border-gold/10 sm:h-52 sm:w-52" />}
                  <div className="relative flex items-start justify-between gap-3">
                    <span className={`font-display text-4xl font-medium leading-none tracking-[-.07em] ${index === 0 ? 'text-cyan-100/35 sm:text-6xl' : 'text-white/20 sm:text-5xl'}`}>{String(projectNumber).padStart(2, '0')}</span>
                    <span className={`rounded-full border px-3 py-1.5 text-[8px] font-medium tracking-[.14em] ${index === 0 ? 'border-cyan-100/20 text-cyan-50/60' : 'border-white/15 text-white/45'}`}>{t('COMPLETED PROJECT')}</span>
                  </div>
                  <div className="relative mt-8">
                    <span className="mb-3 block h-px w-9 bg-gold/70 transition-all duration-300 group-hover:w-14" />
                    <h3 className={`break-words font-display font-medium leading-[1.08] tracking-[-.035em] ${index === 0 ? 'max-w-sm text-2xl text-white sm:text-4xl' : 'text-base text-white/90 transition-colors group-hover:text-white sm:text-lg'}`}>{client}</h3>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 px-2 sm:px-3">
          <div className="flex items-center gap-2" role="group" aria-label={t('Project groups')}>
            {projectSlides.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goToSlide(index)}
                aria-label={`${t('Go to group')} ${index + 1}`}
                aria-current={index === activeSlide ? 'step' : undefined}
                className={`h-1.5 rounded-full transition-all ${index === activeSlide ? 'w-10 bg-[#e2c36e]' : 'w-4 bg-white/25 hover:bg-white/55'}`}
              />
            ))}
          </div>
          <p className="text-[9px] tracking-[.1em] text-white/40 sm:text-[10px]">{reducedMotion ? t('Rotation paused') : t('Auto-advances every 30 seconds')}</p>
        </div>
        </div>

        <Reveal>
          <div className="mt-7 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-white/60">{t('Have a project in mind? We would be glad to talk.')}</p>
            <Link to="/contact" className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-gold transition hover:text-white">
              {t('Start a conversation')} <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Why() {
  const { t } = useLanguage()
  return (
    <section className="relative z-10 bg-ink">
      <div className="mx-auto max-w-7xl px-6 pt-24"><Reveal><p className={eyebrow + ' mb-4'}>{t('Why choose us')}</p><h2 className={h2}>{t('What you can expect')}</h2></Reveal></div>
      <HScroll>
        {why.map(([title, description], k) => (
          <div key={title} className="flex h-[55vh] w-[78vw] shrink-0 flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-br from-navy to-transparent p-8 md:w-[34vw]">
            <span className="font-display text-6xl text-gold/70">0{k + 1}</span>
            <div><h3 className="font-display text-2xl">{t(title)}</h3><p className="mt-3 text-white/60">{t(description)}</p></div>
          </div>
        ))}
      </HScroll>
    </section>
  )
}

function Questions() {
  const { t } = useLanguage()
  return (
    <section aria-label={t('Frequently asked questions')} className="relative z-10 overflow-x-clip bg-[#080d17] px-4 pt-20 sm:px-6 sm:pt-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_22%,rgba(201,168,76,.09),transparent_35%),radial-gradient(ellipse_at_85%_76%,rgba(57,201,243,.08),transparent_38%)]" />
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <p className={eyebrow + ' mb-4'}>{t('A little clarity goes a long way')}</p>
          <h2 className="max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl md:text-7xl">{t('Good questions.')}<br /><span className="text-white/45">{t('Straight answers.')}</span></h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">{t('Choosing technology should feel clear, not complicated. Scroll for practical answers about our products, guidance, and Kigali location.')}</p>
        </Reveal>
      </div>
      <ScrollSequence height={`${faqs.length * 100}vh`}>
        {faqs.map(([question, answer], i) => (
          <article key={question} className="faq-answer-card relative grid h-[min(70vh,680px)] min-h-[440px] w-[min(94vw,1160px)] grid-rows-[auto_1fr] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0b1321]/95 p-5 shadow-[0_35px_110px_rgba(0,0,0,.4)] sm:rounded-[2rem] sm:p-8 md:p-12">
            <div className="faq-answer-orb pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-cyan-300/10 blur-[90px]" />
            <div className="relative flex items-center justify-between gap-5 border-b border-white/10 pb-4 sm:pb-6">
              <span className="text-[9px] font-medium tracking-[.2em] text-white/50 sm:text-[10px] sm:tracking-[.25em]">REPA <span className="text-gold/80">/ {t('CUSTOMER GUIDE')}</span></span>
              <div className="flex shrink-0 items-center gap-1.5" aria-label={`${t('QUESTION')} ${i + 1}`}>
                {faqs.map((_, dot) => <span key={dot} className={`h-1 w-3 rounded-full transition-colors duration-500 sm:w-5 ${dot === i ? 'bg-gold' : 'bg-white/15'}`} />)}
              </div>
            </div>
            <div className="relative grid min-h-0 grid-rows-[1fr_auto] gap-5 pt-5 sm:gap-7 sm:pt-8 md:grid-cols-[1.08fr_.92fr] md:grid-rows-1 md:items-center md:gap-12">
              <div className="faq-question-copy flex min-h-0 flex-col justify-center">
                <p className="mb-3 text-[9px] tracking-[.24em] text-cyan-100/70 sm:mb-5 sm:text-[10px]">{t('QUESTION')} <span className="ml-2 text-white/35">{String(i + 1).padStart(2, '0')}</span></p>
                <h3 className="max-w-2xl font-display text-[clamp(1.65rem,6vw,4.5rem)] font-medium leading-[1.04] tracking-[-.045em] text-white">{t(question)}</h3>
                <p className="mt-3 max-w-md text-xs leading-relaxed text-white/45 sm:mt-5 sm:text-sm">{t('We believe the right choice begins with knowing what to expect.')}</p>
              </div>
              <div className="faq-answer-copy relative rounded-xl border border-white/[.07] bg-white/[.035] p-4 sm:rounded-2xl sm:p-6 md:p-8">
                <p className="mb-2 text-[9px] font-medium tracking-[.24em] text-gold sm:mb-4 sm:text-[10px]">{t('THE ANSWER')}</p>
                <p className="text-xs leading-relaxed text-white/70 sm:text-sm sm:leading-7 md:text-base">{t(answer)}</p>
                {i === faqs.length - 1 ? (
                  <Link to="/contact" className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-cyan-100 transition hover:text-white sm:mt-6 sm:text-sm">{t('Talk with our team')} <span aria-hidden="true">↗</span></Link>
                ) : (
                  <p className="mt-4 text-[9px] tracking-[.16em] text-white/35 sm:mt-6 sm:text-[10px] sm:tracking-[.2em]">{t('SCROLL FOR THE NEXT ANSWER')} <span aria-hidden="true">↓</span></p>
                )}
              </div>
            </div>
          </article>
        ))}
      </ScrollSequence>
    </section>
  )
}

function ContactCallout() {
  const { t } = useLanguage()
  return (
    <section className="relative z-10 overflow-hidden bg-[#080f24] px-6 py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_50%,rgba(57,201,243,.12),transparent_48%)]" />
      <Reveal className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 rounded-[2rem] border border-white/10 bg-white/[.025] p-8 sm:p-12 md:flex-row md:items-center md:p-16">
        <div className="max-w-2xl">
          <p className={eyebrow + ' mb-4'}>{t('Your next upgrade starts here')}</p>
          <h2 className={h2}>{t('Find the right technology. Feel the difference.')}</h2>
          <p className="mt-5 max-w-xl leading-relaxed text-white/60">{t('Visit us in Kigali for thoughtful advice, premium devices, and a setup that works for you.')}</p>
        </div>
        <Link to="/contact" className={btn + ' shrink-0'}>{t('Talk to our team')} <span className="ml-2" aria-hidden="true">↗</span></Link>
      </Reveal>
    </section>
  )
}

export default function Home() {
  return (<div className="relative z-10"><Hero /><PartnerStrip /><CompletedProjects /><Why /><ContactCallout /><Questions /><Location /></div>)
}
