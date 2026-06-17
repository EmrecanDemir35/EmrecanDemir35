import { useState } from 'react'
import { MaskLines, Reveal } from './Reveal.jsx'
import { Magnetic } from './Magnetic.jsx'
import { STORE_URL } from '../config.js'

function Field({ label, type = 'text', name, textarea }) {
  const cls =
    'peer w-full border-b border-espresso/20 bg-transparent pt-5 pb-2 text-espresso outline-none transition-colors focus:border-berry'
  return (
    <label className="relative block">
      {textarea ? (
        <textarea name={name} rows={3} required placeholder=" " className={cls} />
      ) : (
        <input name={name} type={type} required placeholder=" " className={cls} />
      )}
      <span className="pointer-events-none absolute left-0 top-5 text-cocoa transition-all duration-300 ease-out-expo peer-focus:-translate-y-4 peer-focus:text-xs peer-focus:text-berry peer-[:not(:placeholder-shown)]:-translate-y-4 peer-[:not(:placeholder-shown)]:text-xs">
        {label}
      </span>
    </label>
  )
}

export function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-cream py-24 scroll-mt-24 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute -right-32 top-10 h-[28rem] w-[28rem] rounded-full bg-blush/40 blur-[120px]" />

      <div className="edge grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <span className="eyebrow">
            <span className="h-px w-8 bg-berry" /> İletişim
          </span>
          <h2 className="mt-6 font-display text-[clamp(2.2rem,5.4vw,4.25rem)] font-extrabold leading-[0.96] tracking-tight text-espresso">
            <MaskLines lines={['Bize']} />
            <MaskLines lines={[<span key="g" className="italic text-berry">yaz.</span>]} />
          </h2>
          <Reveal as="p" className="mt-7 max-w-md text-base leading-relaxed text-cocoa sm:text-lg">
            Sipariş, beden ya da stil danışmanlığı — aklındaki her şey için buradayız.
            Genellikle 24 saat içinde dönüyoruz.
          </Reveal>

          <div className="mt-9">
            <Magnetic>
              <a href={STORE_URL} className="btn-primary group" data-cursor>
                Mağazamıza git
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
              </a>
            </Magnetic>
          </div>

          <div className="mt-10 space-y-3 text-espresso">
            <a href="mailto:merhaba@mecentra.com" className="block font-display text-lg font-bold hover:text-berry sm:text-xl" data-cursor>
              merhaba@mecentra.com
            </a>
            <p className="text-cocoa">Online mağaza · Türkiye geneli kargo</p>
            <div className="flex gap-5 pt-2 text-sm font-semibold text-cocoa">
              <a href="#" className="hover:text-berry" data-cursor>Instagram</a>
              <a href="#" className="hover:text-berry" data-cursor>Pinterest</a>
              <a href="#" className="hover:text-berry" data-cursor>TikTok</a>
            </div>
          </div>
        </div>

        {/* Form card */}
        <div className="rounded-[2rem] border border-espresso/10 bg-white/70 p-7 shadow-soft backdrop-blur-sm sm:p-9">
          {sent ? (
            <div className="grid min-h-[20rem] place-items-center text-center">
              <div>
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-espresso text-2xl text-cream">✓</div>
                <h3 className="mt-5 font-display text-2xl font-extrabold text-espresso">Teşekkürler!</h3>
                <p className="mt-2 text-cocoa">Mesajın bize ulaştı. En kısa sürede döneceğiz.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-7">
              <Field label="Adın" name="name" />
              <Field label="E-posta" name="email" type="email" />
              <Field label="Mesajın" name="message" textarea />
              <Magnetic>
                <button type="submit" className="btn-primary w-full" data-cursor>
                  Mesajı gönder →
                </button>
              </Magnetic>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
