import { useEffect, useRef, useState } from 'react'

/**
 * Slim vertical scroll gauge — a nod to the "vertical drive" concept. Tracks
 * page progress and shows a live percentage. Pure scroll-event driven, so it
 * stays accurate under Lenis smooth scroll.
 */
export function ScrollProgress() {
  const fillRef = useRef(null)
  const [pct, setPct] = useState(0)

  useEffect(() => {
    let ticking = false
    const update = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${p})`
      setPct(Math.round(p * 100))
      ticking = false
    }
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex">
      <span className="font-display text-[0.7rem] font-bold tracking-widest text-espresso/50 tabular-nums tick">
        {String(pct).padStart(2, '0')}
      </span>
      <span className="relative block h-32 w-px overflow-hidden bg-espresso/15">
        <span
          ref={fillRef}
          className="absolute inset-0 origin-top bg-berry"
          style={{ transform: 'scaleY(0)' }}
        />
      </span>
      <span className="h-1.5 w-1.5 rounded-full bg-berry/60" />
    </div>
  )
}
