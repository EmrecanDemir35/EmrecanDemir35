import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap.js'
import { MaskLines } from './Reveal.jsx'
import { Magnetic } from './Magnetic.jsx'
import { RestyleImage } from './RestyleImage.jsx'
import { HeroParticles } from './HeroParticles.jsx'
import { STORE_URL } from '../config.js'

export function Hero({ introDelay = 0 }) {
  const sectionRef = useRef(null)
  const copyRef = useRef(null)
  const mediaRef = useRef(null)

  // Entrance + scroll parallax
  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        opacity: 0,
        y: 24,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
        delay: introDelay + 0.2,
      })
      gsap.fromTo(
        mediaRef.current,
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 1.1, ease: 'power3.out', delay: introDelay + 0.15 },
      )

      // Gentle copy drift as the hero scrolls away (the photo stays put).
      gsap.to(copyRef.current, {
        y: 80,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, section)

    return () => ctx.revert()
  }, [introDelay])

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative min-h-screen overflow-hidden pt-28 sm:pt-32"
    >
      {/* Atmospheric color fields */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20">
        <div className="absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full bg-clay/40 blur-[120px]" />
        <div className="absolute right-[-10rem] top-24 h-[30rem] w-[30rem] rounded-full bg-blush/40 blur-[120px]" />
        <div className="absolute bottom-[-6rem] left-1/3 h-[26rem] w-[26rem] rounded-full bg-gold/15 blur-[120px]" />
      </div>

      {/* Subtle 3D ember field */}
      <div aria-hidden className="absolute inset-0 -z-10 opacity-70">
        <HeroParticles />
      </div>

      <div className="edge grid min-h-[calc(100vh-8rem)] grid-cols-1 items-center gap-12 pb-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
        {/* Copy */}
        <div ref={copyRef} className="relative z-10 max-w-xl">
          <span className="hero-stagger eyebrow">
            <span className="h-px w-8 bg-berry" /> Yeni Sezon · 2026 Koleksiyonu
          </span>

          <h1 className="mt-6 font-display text-[clamp(2.9rem,7.2vw,5.6rem)] font-extrabold leading-[0.92] tracking-tight text-espresso">
            <MaskLines lines={['Bir poz,']} delay={introDelay + 0.25} />
            <MaskLines lines={['sonsuz']} delay={introDelay + 0.34} />
            <MaskLines
              lines={[
                <span key="s" className="relative inline-block">
                  <span className="italic text-berry">silüet.</span>
                  <svg className="absolute -bottom-3 left-0 w-full text-raspberry" viewBox="0 0 320 18" fill="none" aria-hidden>
                    <path d="M3 13C70 4 150 4 317 9" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </span>,
              ]}
              delay={introDelay + 0.43}
            />
          </h1>

          <p className="hero-stagger mt-7 max-w-md text-base leading-relaxed text-cocoa sm:text-lg">
            İmleci modelin üzerinde gezdir — kıyafet, parmaklarının altında değişsin.
            MECENTRA, <strong className="text-espresso">her bedene göre seçilmiş</strong> bir stil deneyimi.
          </p>

          <div className="hero-stagger mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#collections" className="btn-primary group" data-cursor>
                Koleksiyonu keşfet
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </Magnetic>
            <a href={STORE_URL} className="btn-ghost" data-cursor>
              Mağazaya git
            </a>
          </div>

          <div className="hero-stagger mt-12 flex items-center gap-8">
            {[
              ['XS–4X', 'her beden'],
              ['12', 'imza silüet'],
              ['2026', 'sezon'],
            ].map(([k, v]) => (
              <div key={k}>
                <div className="font-display text-2xl font-extrabold text-espresso">{k}</div>
                <div className="text-xs uppercase tracking-[0.18em] text-cocoa">{v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Media */}
        <div ref={mediaRef} className="relative z-10">
          <div className="relative mx-auto w-full max-w-[21rem] sm:max-w-[23rem] lg:max-w-[26rem]">
            <RestyleImage />

            {/* Hover hint chip */}
            <div className="absolute -left-3 -bottom-4 z-20 hidden items-center gap-2 rounded-full border border-espresso/10 bg-cream/95 px-4 py-2.5 text-xs font-semibold text-espresso shadow-soft backdrop-blur-md sm:flex">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-espresso text-cream">↺</span>
              İmleci gezdir, stili değiştir
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-cocoa lg:flex">
        <span className="text-[0.65rem] uppercase tracking-[0.3em]">Kaydır</span>
        <span className="block h-10 w-px overflow-hidden bg-espresso/15">
          <span className="block h-1/2 w-full animate-[scrolltick_1.8s_ease-in-out_infinite] bg-berry" />
        </span>
      </div>
      <style>{`@keyframes scrolltick{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  )
}
