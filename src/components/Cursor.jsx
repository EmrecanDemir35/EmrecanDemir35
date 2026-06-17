import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../lib/gsap.js'

/**
 * Minimal premium cursor: a small solid dot at the pointer plus a thin ring
 * that springs along behind it. On first appearance the ring contracts in from
 * a larger scale and fades up (the "starting animation"). The ring grows over
 * interactive elements. Rendered in `mix-blend-mode: difference` so it stays
 * legible on any background. Fine-pointer + motion-OK devices only.
 */
export function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [appeared, setAppeared] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine || prefersReducedMotion()) return
    setEnabled(true)
    document.documentElement.classList.add('has-cursor')

    const target = { x: innerWidth / 2, y: innerHeight / 2 }
    // s = entrance scale, eases from large → 1 the first time the cursor shows
    const ring = { x: target.x, y: target.y, s: 2.6 }
    let raf
    let seen = false

    const onMove = (e) => {
      target.x = e.clientX
      target.y = e.clientY
      if (!seen) {
        seen = true
        setAppeared(true)
      }
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`
      const hit = e.target.closest?.('a, button, [data-cursor], input, textarea, label')
      setHovering(!!hit)
    }

    const loop = () => {
      ring.x += (target.x - ring.x) * 0.16
      ring.y += (target.y - ring.y) * 0.16
      ring.s += (1 - ring.s) * 0.08
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) scale(${ring.s.toFixed(3)})`
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    window.addEventListener('pointermove', onMove)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])

  if (!enabled) return null

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[90] hidden transition-opacity duration-500 ease-out lg:block"
      style={{ mixBlendMode: 'difference', opacity: appeared ? 1 : 0 }}
    >
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-white transition-opacity duration-200"
        style={{ opacity: hovering ? 0 : 1 }}
      />
      <div
        ref={ringRef}
        className="absolute left-0 top-0 rounded-full border border-white transition-[width,height,opacity] duration-300 ease-out-expo"
        style={{
          width: hovering ? 52 : 30,
          height: hovering ? 52 : 30,
          opacity: hovering ? 0.9 : 0.55,
        }}
      />
    </div>
  )
}
