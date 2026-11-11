import { Link } from 'react-router-dom'
import { Reveal, Photo, PageHeader, btn, eyebrow, h2 } from '../ui'
import { offerings } from '../data'
import { useLanguage } from '../i18n'

export default function Services() {
  const { t } = useLanguage()
  return (
    <main>
      <PageHeader eyebrow="Equipment & expertise" title="The right tools for the way you work." text="Explore dependable computers, thoughtful accessories and practical support for individuals, creators and growing teams." />
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <Reveal className="mb-12 flex flex-col justify-between gap-5 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className={eyebrow + ' mb-3'}>{t('Explore our range')}</p>
            <h2 className={h2}>{t('Technology, with a purpose.')}</h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/55">{t('Tell us how you plan to use it. We will help you focus on the features that matter to you.')}</p>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {offerings.map((item, index) => (
            <Reveal key={item.n} from={index % 2 ? 'right' : 'left'} delay={(index % 3) * 80}>
              <article className="service-detail-card group h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[.025]">
                <div className="service-image-sheen relative overflow-hidden">
                  <Photo src={item.img} alt={t(item.n)} className="aspect-[16/10] w-full transition duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#070b12]/70 px-3 py-1 text-[9px] tracking-[.2em] text-white/75 backdrop-blur">0{index + 1} / 06</span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-medium">{t(item.n)}</h3>
                  <p className="mt-3 min-h-[4.5rem] text-sm leading-relaxed text-white/60">{t(item.d)}</p>
                  <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-cyan-100/80 transition hover:text-white">{t('Ask us about this')} <span aria-hidden="true">↗</span></Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="border-y border-white/10 bg-[#0b111c] px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[.8fr_1.2fr] md:items-center">
          <Reveal from="left">
            <p className={eyebrow + ' mb-4'}>{t('More than the product')}</p>
            <h2 className={h2}>{t('Advice you can actually use.')}</h2>
          </Reveal>
          <Reveal from="right" className="grid gap-5 sm:grid-cols-3">
            {[
              ['Understand', 'We begin with your needs, workflow, and budget.'],
              ['Compare', 'We explain useful differences in clear language.'],
              ['Get started', 'We help you leave with a setup that makes sense.'],
            ].map(([title, text], index) => (
              <div key={title} className="border-l border-cyan-200/35 pl-4">
                <span className="text-[10px] tracking-[.2em] text-cyan-100/60">0{index + 1}</span>
                <h3 className="mt-2 font-display text-lg">{t(title)}</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/50">{t(text)}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
      <div className="px-6 py-20 text-center"><Link to="/contact" className={btn}>{t('Talk with our team')}</Link></div>
    </main>
  )
}
