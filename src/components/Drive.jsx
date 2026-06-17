import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/gsap.js'
import { STORE_URL } from '../config.js'
import { Story } from './Story.jsx'

/**
 * Card-reveal between Keşfet (World) and Hikâye (Story).
 *
 * World is the sticky BASE layer (lower z-index): it locks to the viewport.
 * Story sits after it in the flow with a higher z-index and a solid background,
 * so as you scroll it moves up with the document and slides directly OVER the
 * static World like a deck of cards. Pure CSS sticky — no scroll-jacking.
 * `isolate` keeps the z-index from leaking onto the next section.
 */
function World({ side, img, imgRef, kicker, title, desc }) {
  const right = side === 'right'
  return (
    <div className="relative flex min-h-[58vh] items-center overflow-hidden lg:h-full lg:min-h-0">
      <img
        ref={imgRef}
        src={img}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full scale-110 object-cover object-[center_16%] opacity-75 will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/45" />

      <div className={`relative z-10 w-full px-7 py-16 sm:px-10 lg:px-14 ${right ? 'lg:text-right' : 'lg:text-left'}`}>
        <span className={`eyebrow text-gold ${right ? 'lg:flex-row-reverse' : ''}`}>
          <span className="h-px w-8 bg-gold" /> {kicker}
        </span>

        <h2 className="mt-5 font-display text-[clamp(2.1rem,4.3vw,4.25rem)] font-extrabold uppercase leading-[0.92] tracking-tight">
          {title}
        </h2>

        <p className={`mt-5 max-w-[15rem] text-sm leading-relaxed text-cream/70 sm:max-w-xs sm:text-base ${right ? 'lg:ml-auto' : ''}`}>
          {desc}
        </p>

        <a
          href={STORE_URL}
          data-cursor
          className={`group mt-8 inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.18em] text-cream ${right ? 'lg:flex-row-reverse' : ''}`}
        >
          <span className="grid h-12 w-12 place-items-center rounded-full border border-cream/40 transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
            <span className="transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5">↗</span>
          </span>
          Keşfet
        </a>
      </div>
    </div>
  )
}

export function Drive() {
  const leftImg = useRef(null)
  const rightImg = useRef(null)

  // Subtle opposing mouse-parallax on the two world images (desktop).
  useEffect(() => {
    if (prefersReducedMotion()) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    let raf
    const targ = { x: 0 }
    const cur = { x: 0 }
    const onMove = (e) => {
      targ.x = e.clientX / window.innerWidth - 0.5
    }
    const loop = () => {
      cur.x += (targ.x - cur.x) * 0.06
      if (leftImg.current) leftImg.current.style.transform = `scale(1.1) translate3d(${(cur.x * -24).toFixed(2)}px,0,0)`
      if (rightImg.current) rightImg.current.style.transform = `scale(1.1) translate3d(${(cur.x * 24).toFixed(2)}px,0,0)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    window.addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <section className="relative isolate">
      {/* World (Keşfet) — sticky base layer (lower z). Sticky on desktop only. */}
      <div
        id="drive"
        className="relative z-0 bg-ink text-cream lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:h-full lg:grid-cols-2">
          <World
            side="right"
            imgRef={leftImg}
            img="/photo/look-teal.png"
            kicker="Abiye & Davet"
            title="Gece"
            desc="Gecenin en iddialı silüetleri — saten, dantel ve heykelsi kalıplar."
          />
          <World
            side="left"
            imgRef={rightImg}
            img="/photo/look-gold.png"
            kicker="Hazır Giyim"
            title="Gündüz"
            desc="Her güne yakışan, rahat ama her zaman şık günlük parçalar."
          />
          <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-cream/15 lg:block" />
        </div>
      </div>

      {/* Story (Hikâye) — rises up and slides over the sticky World (higher z, opaque). */}
      <div className="cover-panel relative z-10 bg-cream">
        <Story />
      </div>
    </section>
  )
}
