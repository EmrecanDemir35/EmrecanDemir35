import { useEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap.js'
import { setScrollLocked } from '../lib/useSmoothScroll.js'

export const INTRO_MS = 2200

/**
 * Couture-house intro: a count to 100 with the wordmark, then two panels
 * peel away to reveal the page. Locks scroll while it owns the screen.
 */
export function Preloader({ onDone }) {
  const root = useRef(null)
  const countRef = useRef(null)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    setScrollLocked(true)

    let finished = false
    const finish = () => {
      if (finished) return
      finished = true
      setScrollLocked(false)
      setGone(true)
      onDone?.()
    }

    if (prefersReducedMotion()) {
      finish()
      return
    }

    // Safety net: if requestAnimationFrame is throttled (e.g. the tab loads in
    // the background), GSAP's RAF-driven timeline can stall — this timer fires
    // regardless, so the curtain always lifts.
    const fallback = setTimeout(finish, INTRO_MS + 900)

    const counter = { v: 0 }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: finish })

      tl.to(counter, {
        v: 100,
        duration: 1.5,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (countRef.current) countRef.current.textContent = String(Math.round(counter.v)).padStart(3, '0')
        },
      })
        .from('.intro-word span', { yPercent: 120, duration: 0.9, ease: 'power4.out', stagger: 0.06 }, 0.15)
        .to('.intro-meta', { opacity: 1, duration: 0.5 }, 0.4)
        .to(['.intro-word', '.intro-foot'], { yPercent: -110, opacity: 0, duration: 0.6, ease: 'power3.in' }, '+=0.15')
        .to('.intro-panel', { scaleY: 0, duration: 0.9, ease: 'power4.inOut', stagger: 0.08, transformOrigin: 'top' }, '-=0.2')
    }, root)

    return () => {
      clearTimeout(fallback)
      ctx.revert()
    }
  }, [onDone])

  if (gone) return null

  return (
    <div ref={root} className="fixed inset-0 z-[100] overflow-hidden">
      <div className="absolute inset-0 flex">
        <div className="intro-panel h-full w-1/2 bg-ink" />
        <div className="intro-panel h-full w-1/2 bg-ink" />
      </div>

      <div className="absolute inset-0 grid place-items-center px-6">
        <div className="text-center">
          <h1 className="intro-word overflow-hidden font-display text-[clamp(2.5rem,9vw,7rem)] font-extrabold leading-none tracking-tight text-cream">
            <span className="inline-block">MECENTRA</span>
          </h1>
          <p className="intro-meta mt-4 text-xs font-semibold uppercase tracking-[0.5em] text-cream/60 opacity-0">
            Her bedene, her stile
          </p>
        </div>
      </div>

      <div className="intro-foot absolute bottom-8 left-0 right-0 flex items-end justify-between px-6 sm:px-10">
        <span className="text-xs uppercase tracking-[0.3em] text-cream/50">Online Mağaza · TR</span>
        <span ref={countRef} className="tick font-display text-2xl font-bold text-cream/90">
          000
        </span>
      </div>
    </div>
  )
}
