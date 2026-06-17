import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/gsap.js'

/**
 * THE centerpiece interaction.
 *
 * Two perfectly-aligned shots of the same model in two looks are stacked.
 * The base look (gold) shows by default; a soft, breathing "spotlight" follows
 * the cursor and reveals the alternate look (emerald) only where you hover.
 *
 * The spotlight is animated: it gently pulses, trails behind quick movements
 * like a comet, and — once the cursor stops or leaves — fades out with a short
 * delay instead of snapping off.
 *
 * - Fine pointer  → spotlight tracks the cursor (smoothed) and leaves a trail.
 * - Coarse/touch  → spotlight drifts on its own so the effect still reads.
 * - Reduced motion → static split, no animation.
 */
export function RestyleImage({
  base = '/photo/look-gold.png',
  reveal = '/photo/look-teal.png',
  baseAlt = 'Model, altın elbise içinde',
  revealAlt = 'Aynı model, zümrüt abiye içinde',
}) {
  const wrapRef = useRef(null)
  const topRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const top = topRef.current
    if (!wrap || !top) return

    // Reduced motion: show a fixed half-and-half split, no tracking.
    if (prefersReducedMotion()) {
      const split = 'linear-gradient(to right, transparent 50%, #000 50%)'
      top.style.maskImage = split
      top.style.webkitMaskImage = split
      return
    }

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches

    const HEAD = { x: 0.5, y: 0.45, tx: 0.5, ty: 0.45 }
    const trail = [] // { x, y, life } — life decays each frame; smaller life → smaller dot
    const MAX = 22
    const DECAY = 0.04 // ~0.42s tail → the "delayed erase"
    let raf
    let t = 0
    let active = false

    const baseRadius = () => Math.max(wrap.clientWidth, wrap.clientHeight) * 0.24
    const ease = (v) => 1 - Math.pow(1 - v, 3)

    const apply = () => {
      if (!trail.length) {
        const none = 'radial-gradient(circle 0px at 50% 50%, #000 0, rgba(0,0,0,0) 0)'
        top.style.maskImage = none
        top.style.webkitMaskImage = none
        return
      }
      const R = baseRadius()
      const pulse = 1 + Math.sin(t * 4.5) * 0.06
      const parts = trail.map((p) => {
        const r = (R * (0.28 + 0.72 * ease(p.life)) * pulse).toFixed(1)
        const inner = (r * 0.5).toFixed(1)
        const px = (p.x * 100).toFixed(2)
        const py = (p.y * 100).toFixed(2)
        return `radial-gradient(circle ${r}px at ${px}% ${py}%, #000 ${inner}px, rgba(0,0,0,0) ${r}px)`
      })
      // Stacked gradients composite source-over → union of all spotlights.
      const g = parts.join(', ')
      top.style.maskImage = g
      top.style.webkitMaskImage = g
    }

    const loop = () => {
      t += 0.016

      if (!fine) {
        // Touch / coarse pointer: drift along a gentle Lissajous path.
        active = true
        HEAD.tx = 0.5 + Math.cos(t) * 0.26
        HEAD.ty = 0.5 + Math.sin(t * 1.35) * 0.22
      }

      // Smooth the head toward its target (springy follow).
      HEAD.x += (HEAD.tx - HEAD.x) * 0.2
      HEAD.y += (HEAD.ty - HEAD.y) * 0.2

      // While active, keep feeding the head so a resting cursor stays lit and
      // a moving one paints a trail.
      if (active) trail.unshift({ x: HEAD.x, y: HEAD.y, life: 1 })

      // Age + cull.
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= DECAY
        if (trail[i].life <= 0) trail.splice(i, 1)
      }
      if (trail.length > MAX) trail.length = MAX

      apply()
      raf = requestAnimationFrame(loop)
    }

    const onMove = (e) => {
      if (!fine) return
      const rect = wrap.getBoundingClientRect()
      HEAD.tx = (e.clientX - rect.left) / rect.width
      HEAD.ty = (e.clientY - rect.top) / rect.height
      active = true
    }
    const onLeave = () => {
      // Stop feeding the trail — existing dots fade out over ~0.4s.
      active = false
    }

    if (fine) {
      wrap.addEventListener('pointermove', onMove)
      wrap.addEventListener('pointerleave', onLeave)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      wrap.removeEventListener('pointermove', onMove)
      wrap.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={wrapRef}
      data-cursor
      data-cursor-label="restyle"
      className="group relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-white shadow-lift ring-1 ring-espresso/10"
    >
      {/* Base look (gold) */}
      <img
        src={base}
        alt={baseAlt}
        draggable="false"
        className="absolute inset-0 h-full w-full select-none object-cover object-[center_18%]"
      />
      {/* Revealed look (emerald) — masked to the spotlight trail */}
      <img
        ref={topRef}
        src={reveal}
        alt={revealAlt}
        draggable="false"
        className="absolute inset-0 h-full w-full select-none object-cover object-[center_18%]"
        style={{
          maskImage: 'radial-gradient(circle 0px at 50% 50%, #000 0, rgba(0,0,0,0) 0)',
          WebkitMaskImage: 'radial-gradient(circle 0px at 50% 50%, #000 0, rgba(0,0,0,0) 0)',
        }}
      />

      {/* Soft inner frame */}
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/40" />

      {/* Look tags */}
      <div className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-gold/90 px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ink backdrop-blur-sm">
        Look 01 · Saffron
      </div>
      <div className="pointer-events-none absolute right-4 top-4 rounded-full bg-navy-deep/85 px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-cream backdrop-blur-sm">
        Look 02 · Indigo
      </div>
    </div>
  )
}
