import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/gsap.js'

const WORDS = ['Couture', 'İç Giyim', 'Hazır Giyim', 'El İşçiliği', 'Sürdürülebilir', 'İstanbul', 'Her Beden']

/**
 * Kinetic marquee, landonorris.com style: it drifts on its own, but scroll
 * velocity speeds it up and flips its direction — so the type reacts to how
 * you move through the page. Pure transform, wraps seamlessly.
 */
function Row({ direction = 1, baseSpeed = 0.6 }) {
  const trackRef = useRef(null)
  const offset = useRef(Math.random() * -200)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    if (prefersReducedMotion()) {
      track.style.transform = 'translateX(0)'
      return
    }

    let raf
    const half = () => track.scrollWidth / 2 || 1

    const loop = () => {
      const v = window.__lenis?.velocity || 0
      // base drift + scroll velocity (direction-aware), with a little boost
      offset.current -= direction * (baseSpeed + Math.abs(v) * 0.35) + v * 0.6
      const h = half()
      // keep within [-h, 0] for a seamless loop of the duplicated content
      if (offset.current <= -h) offset.current += h
      if (offset.current > 0) offset.current -= h
      track.style.transform = `translate3d(${offset.current}px,0,0)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [direction, baseSpeed])

  const row = [...WORDS, ...WORDS, ...WORDS, ...WORDS]
  return (
    <div className="mask-fade-x overflow-hidden">
      <div ref={trackRef} className="flex w-max items-center gap-10 will-change-transform">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{w}</span>
            <span className="h-2 w-2 shrink-0 rounded-full bg-raspberry" />
          </span>
        ))}
      </div>
    </div>
  )
}

export function Marquee() {
  return (
    <section aria-hidden className="panel-top overlap space-y-3 overflow-hidden bg-espresso py-7 text-cream">
      <Row direction={1} baseSpeed={0.7} />
      <div className="opacity-40">
        <Row direction={-1} baseSpeed={0.45} />
      </div>
    </section>
  )
}
