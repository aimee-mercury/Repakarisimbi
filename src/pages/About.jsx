import { Link } from 'react-router-dom'
import { Reveal, PageHeader, Photo, PartnerStrip, btn, eyebrow, h2 } from '../ui'
import { standards, photos } from '../data'
import { useLanguage } from '../i18n'

const approach = [
  ['Listen before recommending', 'We ask how you work, what you already own, and what you want your next device to do.'],
  ['Make the details understandable', 'We translate specifications into practical differences you can use to make a confident choice.'],
  ['Stay useful after the decision', 'We want setup questions and future upgrades to feel just as approachable as your first visit.'],
]

export default function About() {
  const { t } = useLanguage()
  return (
    <main>
      <PageHeader eyebrow="People, not just products" title="Technology should feel personal." text="REPA KARISIMBI GROUP LTD is an independent technology business in Kigali, built around helpful conversations and considered recommendations." />
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 md:grid-cols-[1.05fr_.95fr]">
        <Reveal from="left" className="relative">
          <Photo src={photos.about} alt={t('Laptop computer selected for modern work')} className="about-photo-image image-frame aspect-[4/3] w-full rounded-3xl border border-white/10" />
          <span className="absolute bottom-5 left-5 rounded-full border border-white/15 bg-[#070b12]/75 px-4 py-2 text-[9px] tracking-[.2em] text-white/75 backdrop-blur">{t('BASED IN KIGALI, RWANDA')}</span>
        </Reveal>
        <Reveal from="right">
          <p className={eyebrow + ' mb-4'}>{t('Our point of view')}</p>
          <h2 className={h2}>{t('The best device is the one that works for you.')}</h2>
          <p className="mt-6 leading-relaxed text-white/65">{t('Buying a computer should not mean decoding a page of specifications on your own. We help people and organisations find technology that fits the way they actually work and live.')}</p>
          <p className="mt-4 leading-relaxed text-white/65">{t('That means giving you room to ask questions, comparing options clearly, and recommending for long-term usefulness rather than a specification sheet.')}</p>
          <Link to="/services" className={btn + ' mt-8'}>{t('Explore our approach')}</Link>
        </Reveal>
      </section>
      <PartnerStrip />
      <section className="border-y border-white/10 bg-[#0b111c] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal><p className={eyebrow + ' mb-4'}>{t('A thoughtful process')}</p><h2 className={h2}>{t('How we help you choose.')}</h2></Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {approach.map(([title, text], index) => (
              <Reveal key={title} from={index === 1 ? 'up' : index ? 'right' : 'left'} delay={index * 100}>
                <article className="about-step h-full rounded-2xl border border-white/10 bg-white/[.025] p-7">
                  <span className="font-display text-4xl text-cyan-100/35">0{index + 1}</span>
                  <h3 className="mt-7 font-display text-xl">{t(title)}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/55">{t(text)}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal><p className={eyebrow + ' mb-4'}>{t('What guides us')}</p><h2 className={h2}>{t('The standards behind every recommendation.')}</h2></Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {standards.map(([title, description], index) => (
            <Reveal key={title} from={index % 2 ? 'right' : 'left'} delay={index * 90}>
              <div className="border-t border-cyan-200/30 pt-5">
                <h3 className="font-display text-xl">{t(title)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{t(description)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="px-6 pb-24">
        <Reveal className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-gradient-to-r from-[#122237] to-[#0b111c] p-8 sm:p-12 md:flex-row md:items-center">
          <div><p className={eyebrow + ' mb-3'}>{t('Come and meet us')}</p><h2 className="font-display text-2xl sm:text-3xl">{t('A better technology choice starts with a conversation.')}</h2></div>
          <Link to="/contact" className={btn + ' shrink-0'}>{t('Visit or contact us')}</Link>
        </Reveal>
      </section>
    </main>
  )
}
