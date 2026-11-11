import { useEffect, useRef, useState } from 'react'
import { PageHeader, Location, Reveal, btn, ContactLines, eyebrow, h2 } from '../ui'
import { business } from '../data'
import { useLanguage } from '../i18n'

const field = 'w-full rounded-xl border border-white/10 bg-white/[.04] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-cyan-200/50 focus:bg-white/[.06]'

function PaperCourier({ cycle, active }) {
  return (
    <div key={cycle} className={`courier-animation ${active ? 'courier-active' : ''}`} aria-hidden="true">
      <div className="courier-paper">
        <span />
        <span />
        <span />
      </div>
      <svg className="courier-person" viewBox="0 0 90 125" fill="none">
        <circle cx="47" cy="17" r="10" fill="#CBD5E1" />
        <path d="M37 33c3-5 17-5 20 0l8 34H29l8-34Z" fill="#24364B" stroke="#90A4B8" strokeWidth="1.5" />
        <path d="m37 39-15 18m35-17 13 13" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />
        <path d="m39 67-8 39m20-39 9 39" stroke="#90A4B8" strokeWidth="6" strokeLinecap="round" />
        <path d="M24 57c5 0 8 3 8 8v7c-7 0-13-3-15-8-1-3 3-7 7-7Z" fill="#65798F" />
        <path d="M66 54c5-3 9-1 11 2 2 3-1 8-7 10l-8-5 4-7Z" fill="#CBD5E1" />
      </svg>
    </div>
  )
}

export default function Contact() {
  const { t } = useLanguage()
  const card = useRef()
  const [cycle, setCycle] = useState(0)
  const [visible, setVisible] = useState(false)
  const [status, setStatus] = useState('')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true)
    }, { threshold: 0.2 })
    observer.observe(card.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setCycle((current) => current + 1)
    const timer = window.setInterval(() => setCycle((current) => current + 1), 120000)
    return () => window.clearInterval(timer)
  }, [visible])

  const send = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const body = [
      `${t('Name')}: ${data.get('name')}`,
      `${t('Email')}: ${data.get('email') || t('Not provided')}`,
      `${t('Phone')}: ${data.get('phone') || t('Not provided')}`,
      `${t('Interested in')}: ${data.get('interest')}`,
      '',
      data.get('message'),
    ].join('\n')
    const whatsappUrl = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(body)}`
    const whatsappWindow = window.open(whatsappUrl, '_blank')
    if (whatsappWindow) whatsappWindow.opener = null
    setStatus(whatsappUrl)
  }

  return (
    <main>
      <PageHeader eyebrow="Let’s talk technology" title="Start a conversation" text="Tell us what you are looking for. Our team can help you compare options and find a setup that fits your work and budget." />
      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-24 lg:grid-cols-[.8fr_1.2fr]">
        <Reveal from="left" className="pt-4">
          <p className={eyebrow + ' mb-4'}>{t('A real conversation, a considered recommendation')}</p>
          <h2 className={h2}>{t('Good technology starts with the right questions.')}</h2>
          <p className="mt-6 leading-relaxed text-white/65">{t('Whether you are choosing one device or equipping a team, share a little about what you need. We will help you make sense of the options without the jargon.')}</p>
          <div className="mt-10 border-t border-white/10 pt-6">
            <p className="text-sm font-medium text-white">{business.legal}</p>
            <p className="mt-2 text-sm leading-relaxed text-white/60">{t(business.address)}</p>
            <ContactLines />
          </div>
        </Reveal>

        <Reveal from="right">
          <div ref={card} className="contact-card relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#132137]/90 to-[#0b111c] p-6 pt-10 sm:p-9">
            <PaperCourier cycle={cycle} active={visible} />
            <div className="relative z-10 mb-8 border-b border-white/10 pb-6 pr-24 sm:pr-28">
              <p className={eyebrow + ' mb-3'}>{t('Tell us what you need')}</p>
              <h2 className="font-display text-2xl font-medium text-white sm:text-3xl">{t('How can we help?')}</h2>
              <p className="mt-2 text-sm text-white/55">{t('A few details help us make our response more useful.')}</p>
            </div>
            <form onSubmit={send} className={`contact-form relative z-10 space-y-4 ${visible ? 'contact-form-visible' : ''}`}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-xs text-white/65">{t('Your name')}
                  <input name="name" required autoComplete="name" placeholder={t('e.g. Alex Uwase')} className={field} />
                </label>
                <label className="space-y-2 text-xs text-white/65">{t('Email address')} <span className="text-white/35">({t('optional')})</span>
                  <input name="email" type="email" autoComplete="email" placeholder={t('you@example.com')} className={field} />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-xs text-white/65">{t('Phone')} <span className="text-white/35">({t('optional')})</span>
                  <input name="phone" type="tel" autoComplete="tel" placeholder="+250 ..." className={field} />
                </label>
                <label className="space-y-2 text-xs text-white/65">{t('I’m interested in')}
                  <select name="interest" defaultValue="" required className={field}>
                    <option value="" disabled>{t('Select a category')}</option>
                    <option value="Laptops & computers">{t('Laptops & computers')}</option>
                    <option value="Displays & accessories">{t('Displays & accessories')}</option>
                    <option value="Gaming equipment">{t('Gaming equipment')}</option>
                    <option value="Smart devices">{t('Smart devices')}</option>
                    <option value="Business & team solutions">{t('Business & team solutions')}</option>
                    <option value="Advice or setup support">{t('Advice or setup support')}</option>
                  </select>
                </label>
              </div>
              <label className="block space-y-2 text-xs text-white/65">{t('A little more about what you need')}
                <textarea name="message" required rows="4" placeholder={t('What are you hoping to use your new device for?')} className={field + ' resize-y'} />
              </label>
              <div className="flex flex-col items-start gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <button className={btn} type="submit">{t('Send enquiry on WhatsApp')} <span className="ml-2" aria-hidden="true">↗</span></button>
                <p className="max-w-[17rem] text-xs leading-relaxed text-white/45">{t('WhatsApp opens with your message ready to send.')}</p>
              </div>
              {status && (
                <p role="status" className="rounded-xl border border-cyan-200/15 bg-cyan-200/5 p-3 text-sm text-cyan-50/80">
                  {t('If WhatsApp did not open, use this link')}{' '}
                  <a href={status} target="_blank" rel="noopener noreferrer" className="font-medium text-cyan-100 underline underline-offset-4">{t('Open WhatsApp to send your message')}</a>
                </p>
              )}
            </form>
          </div>
        </Reveal>
      </section>
      <Location />
    </main>
  )
}
