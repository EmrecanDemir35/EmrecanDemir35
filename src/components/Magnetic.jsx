import { useRef } from 'react'
import { prefersReducedMotion } from '../lib/gsap.js'

/**
 * Pulls the wrapped element a few px toward the cursor — pure transform, so
 * it's GPU-cheap. Disabled for reduced-motion / coarse pointers.
 */
export function Magnetic({ children, strength = 14, className = '' }) {
  const ref = useRef(null)

  const onMove = (e) => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const r = el.getBoundingClientRect()
    const x = e.clientX - (r.left + r.width / 2)
    const y = e.clientY - (r.top + r.height / 2)
    el.style.transform = `translate3d(${(x / r.width) * strength}px, ${(y / r.height) * strength * 1.5}px, 0)`
  }
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = ''
  }

  return (
    <span
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`inline-block transition-transform duration-300 ease-out-expo ${className}`}
    >
      {children}
    </span>
  )
}
