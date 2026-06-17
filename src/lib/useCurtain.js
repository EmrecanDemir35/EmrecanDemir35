import { useEffect } from 'react'
import { gsap, prefersReducedMotion } from './gsap.js'

/**
 * Section-transition "curtain": as the panel enters, it unrolls top→down
 * (clip-path inset from the bottom) so it appears to drop over the section
 * behind it. Scrubbed to scroll. Pairs with the `.panel-top` / `.overlap`
 * styling for the stacked-panel look of award sites.
 *
 * NOTE: never call this on a section that contains a pinned (position:fixed)
 * child — clip-path would establish a containing block and break the pin.
 */
export function useCurtain(ref, { start = 'top 94%', end = 'top 52%' } = {}) {
  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: 'inset(0 0 100% 0)' },
        {
          clipPath: 'inset(0 0 0% 0)',
          ease: 'none',
          scrollTrigger: { trigger: el, start, end, scrub: true },
        },
      )
    }, el)
    return () => ctx.revert()
  }, [ref, start, end])
}
