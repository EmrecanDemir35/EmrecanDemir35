import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap.js'

/**
 * The landonorris.com signature: an element glides along a smooth Bézier
 * S-curve between fixed anchor points, driven 1:1 by scroll (scrub, ease:none)
 * via GSAP MotionPathPlugin. Anchors are given in % of the host section so the
 * curve recomputes proportionally on resize (invalidate on refresh).
 *
 * Drop inside a `position: relative` section. Purely decorative.
 */
export function CurvedFloat({
  points,
  width = 96,
  ratio = 1,
  curviness = 1.4,
  scaleFrom = 0.7,
  scaleTo = 1,
  start = 'top bottom',
  end = 'bottom top',
  className = '',
  children,
}) {
  const height = width * ratio
  const wrapRef = useRef(null)
  const dotRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const dot = dotRef.current
    if (!wrap || !dot) return

    if (prefersReducedMotion()) {
      // Park it at the middle anchor, no motion.
      const mid = points[Math.floor(points.length / 2)]
      gsap.set(dot, { left: `${mid.x}%`, top: `${mid.y}%`, xPercent: -50, yPercent: -50, scale: scaleTo })
      return
    }

    let tween
    const build = () => {
      tween?.scrollTrigger?.kill()
      tween?.kill()
      const w = wrap.clientWidth
      const h = wrap.clientHeight
      if (!w || !h) return
      const pts = points.map((p) => ({ x: (p.x / 100) * w, y: (p.y / 100) * h }))
      gsap.set(dot, { left: 0, top: 0 })
      tween = gsap.to(dot, {
        motionPath: { path: pts, curviness, autoRotate: false, alignOrigin: [0.5, 0.5] },
        scale: scaleTo,
        ease: 'none',
        scrollTrigger: { trigger: wrap, start, end, scrub: 1, invalidateOnRefresh: true },
      })
      gsap.set(dot, { scale: scaleFrom })
    }

    build()
    const onRefresh = () => build()
    ScrollTrigger.addEventListener('refreshInit', onRefresh)
    return () => {
      ScrollTrigger.removeEventListener('refreshInit', onRefresh)
      tween?.scrollTrigger?.kill()
      tween?.kill()
    }
  }, [points, curviness, scaleFrom, scaleTo, start, end])

  return (
    <div ref={wrapRef} aria-hidden className={`pointer-events-none absolute inset-0 overflow-visible ${className}`}>
      <div ref={dotRef} className="absolute will-change-transform" style={{ width, height }}>
        {children}
      </div>
    </div>
  )
}
