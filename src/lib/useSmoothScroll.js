import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap.js'

/**
 * Wires Lenis smooth scrolling to GSAP's ticker and ScrollTrigger so every
 * scroll-driven animation in the app reads from a single, buttery timeline.
 * Also handles in-page anchor links. Skipped entirely for reduced-motion.
 *
 * Returns nothing — it owns its own lifecycle and cleans up on unmount.
 */
export function useSmoothScroll(enabled = true) {
  useEffect(() => {
    if (!enabled || prefersReducedMotion()) return

    // lerp (vs. duration) gives the trailing, momentum-heavy feel of
    // award-style sites like landonorris.com — scroll glides to a stop.
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.8,
    })

    window.__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const onTick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)

    // Smooth anchor navigation honoring each target's scroll-margin-top.
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href').slice(1)
      if (!id) return
      const el = document.getElementById(id)
      if (!el) return
      e.preventDefault()
      const offset = -(parseFloat(getComputedStyle(el).scrollMarginTop) || 0)
      lenis.scrollTo(el, { offset, duration: 1.4 })
    }
    document.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('click', onClick)
      gsap.ticker.remove(onTick)
      lenis.destroy()
      window.__lenis = null
    }
  }, [enabled])
}

/** Stop/start the global Lenis instance (e.g. while a preloader owns the screen). */
export function setScrollLocked(locked) {
  const lenis = typeof window !== 'undefined' ? window.__lenis : null
  if (!lenis) {
    document.documentElement.style.overflow = locked ? 'hidden' : ''
    return
  }
  if (locked) lenis.stop()
  else lenis.start()
}
