import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap.js'

const LOOKS = [
  {
    kind: 'photo',
    src: '/photo/look-teal.png',
    no: '01',
    name: 'Indigo Abiye',
    tag: 'Abiye · Saten',
    accent: '#27324F',
  },
  {
    kind: 'photo',
    src: '/photo/look-gold.png',
    no: '02',
    name: 'Saffron Mini',
    tag: 'Hazır giyim · Drape jersey',
    accent: '#E8B53A',
  },
  {
    kind: 'type',
    no: '03',
    name: 'Noir Corsetterie',
    tag: 'İç giyim · Fransız dantel',
    from: '#190E09',
    to: '#3A2418',
    fg: '#FAF4EC',
  },
  {
    kind: 'type',
    no: '04',
    name: 'Blush Bridal',
    tag: 'Davet · Dantel',
    from: '#F6CFC6',
    to: '#EAD9C8',
    fg: '#2A1B14',
  },
  {
    kind: 'type',
    no: '05',
    name: 'Raspberry Cut',
    tag: 'Abiye · Heykelsi kalıp',
    from: '#8E1F38',
    to: '#E2415A',
    fg: '#FAF4EC',
  },
]

function Card({ look }) {
  return (
    <article
      data-cursor
      data-cursor-label="incele"
      className="h-panel group relative h-[66vh] w-[80vw] shrink-0 snap-center overflow-hidden rounded-[2rem] shadow-lift sm:w-[58vw] lg:h-[72vh] lg:w-[40vw]"
      style={look.kind === 'type' ? { background: `linear-gradient(150deg, ${look.from}, ${look.to})` } : { background: '#fff' }}
    >
      {look.kind === 'photo' ? (
        <img
          src={look.src}
          alt={look.name}
          draggable="false"
          className="absolute inset-0 h-full w-full object-cover object-[center_15%] transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.06]"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center" style={{ color: look.fg }}>
          <span className="font-display text-[7rem] font-extrabold leading-none tracking-tight opacity-15">
            {look.no}
          </span>
        </div>
      )}

      {/* gradient veil for legibility */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/70 to-transparent" />

      <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-7">
        <div className="flex items-center justify-between">
          <span
            className="grid h-10 w-10 place-items-center rounded-full text-sm font-bold"
            style={{ background: look.accent || look.fg, color: look.kind === 'photo' ? '#FAF4EC' : look.from }}
          >
            {look.no}
          </span>
          <span className="rounded-full bg-cream/15 px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-cream backdrop-blur-sm">
            2026
          </span>
        </div>
        <div className="text-cream">
          <h3 className="font-display text-3xl font-extrabold tracking-tight">{look.name}</h3>
          <p className="mt-1 text-sm text-cream/75">{look.tag}</p>
        </div>
      </div>
    </article>
  )
}

export function Collections() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    const mm = gsap.matchMedia()

    // Desktop + motion OK → pinned horizontal scroll
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const getDistance = () => track.scrollWidth - window.innerWidth + window.innerWidth * 0.12

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => '+=' + getDistance(),
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })

      // subtle parallax of each card's image as it crosses the viewport
      return () => tween.kill()
    })

    return () => mm.revert()
  }, [])

  return (
    <section ref={sectionRef} id="collections" className="relative overflow-hidden bg-cream py-16 scroll-mt-24 lg:py-0">
      <div className="lg:flex lg:h-screen lg:items-center">
        {/* Track — a native snap carousel on phones, a GSAP-pinned rail on desktop */}
        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-5 sm:px-8 lg:w-max lg:snap-none lg:flex-row lg:items-stretch lg:gap-8 lg:overflow-visible lg:px-[6vw] lg:pb-0"
        >
          {/* Intro panel — first slide on mobile, lead panel on desktop */}
          <div className="flex w-[80vw] shrink-0 snap-center flex-col justify-center sm:w-[58vw] lg:h-[72vh] lg:w-[42vw] lg:pr-10">
            <span className="eyebrow">
              <span className="h-px w-8 bg-berry" /> Seçili Silüetler
            </span>
            <h2 className="mt-5 font-display text-[clamp(2.4rem,9vw,3.6rem)] font-extrabold leading-[1.02] tracking-tight text-espresso">
              2026 <span className="text-berry">Koleksiyonu.</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-cocoa sm:text-lg">
              Her parçayı tek tek seçiyor, deniyor ve yalnızca en iyilerini koleksiyona
              alıyoruz. Kartları yana kaydırarak gezin.
            </p>
            <div className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-berry">
              Yana kaydır <span aria-hidden>→</span>
            </div>
          </div>

          {LOOKS.map((look) => (
            <Card key={look.no} look={look} />
          ))}
        </div>
      </div>
    </section>
  )
}
