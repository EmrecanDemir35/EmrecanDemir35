import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap.js'

/**
 * Scroll-velocity reactivity — the signature "kinetic" feel of award sites
 * like landonorris.com. While the page is scrolling, the wrapped content
 * skews and squashes slightly in the direction of travel, then springs back
 * to neutral the instant the scroll settles. Reads the global Lenis velocity.
 */
export function VelocitySkew({
  as: Tag = 'div',
  max = 5,
  squash = 0.05,
  className = '',
  children,
  ...rest
}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return

    const setSkew = gsap.quickTo(el, 'skewY', { duration: 0.5, ease: 'power3' })
    const setScaleY = gsap.quickTo(el, 'scaleY', { duration: 0.5, ease: 'power3' })

    let raf
    const loop = () => {
      const v = window.__lenis?.velocity || 0
      setSkew(gsap.utils.clamp(-max, max, v * 0.11))
      setScaleY(1 - Math.min(squash, Math.abs(v) * 0.0008))
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [max, squash])

  return (
    <Tag ref={ref} className={className} style={{ transformOrigin: 'center', willChange: 'transform' }} {...rest}>
      {children}
    </Tag>
  )
}
