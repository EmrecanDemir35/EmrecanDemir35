import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap.js'

const STATS = [
  { to: 120, suffix: '+', label: 'seçili parça' },
  { to: 8, suffix: '', label: 'beden · XS–4X' },
  { to: 48, suffix: ' saat', label: 'içinde kargo' },
  { to: 30, suffix: ' gün', label: 'koşulsuz iade' },
]

function Stat({ to, suffix, label }) {
  const numRef = useRef(null)

  useEffect(() => {
    const el = numRef.current
    if (!el) return
    if (prefersReducedMotion()) {
      el.textContent = to.toLocaleString('tr-TR') + suffix
      return
    }
    const obj = { v: 0 }
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        v: to,
        duration: 1.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        onUpdate: () => {
          el.textContent = Math.round(obj.v).toLocaleString('tr-TR') + suffix
        },
      })
    })
    return () => ctx.revert()
  }, [to, suffix])

  return (
    <div className="text-center">
      <div ref={numRef} className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-none tracking-tight text-cream tick">
        0{suffix}
      </div>
      <div className="mt-3 text-xs font-semibold uppercase tracking-[0.22em] text-cream/55">{label}</div>
    </div>
  )
}

export function Stats() {
  return (
    <section className="bg-espresso py-20 lg:py-24">
      <div className="edge grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
        {STATS.map((s) => (
          <Stat key={s.label} {...s} />
        ))}
      </div>
    </section>
  )
}
