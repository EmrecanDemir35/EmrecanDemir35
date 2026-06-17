import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap.js'

/**
 * Generic scroll-in reveal: fades + lifts its children when they enter view.
 * `as` lets you pick the element; extra props pass straight through.
 */
export function Reveal({ as: Tag = 'div', children, className = '', delay = 0, y = 34, ...rest }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) {
      gsap.set(el, { opacity: 1, y: 0 })
      return
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 1.4,
          delay,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        },
      )
    })
    return () => ctx.revert()
  }, [delay, y])

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}

/**
 * Editorial heading that reveals line-by-line from behind a mask.
 * Pass an array of strings (one per visual line). Lines stagger upward.
 */
export function MaskLines({ lines = [], className = '', innerClassName = '', start = 'top 88%', stagger = 0.14, delay = 0 }) {
  const ref = useRef(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const inners = root.querySelectorAll('.line-inner')
    if (prefersReducedMotion()) {
      gsap.set(inners, { yPercent: 0 })
      return
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        inners,
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 1.55,
          delay,
          ease: 'expo.out',
          stagger,
          scrollTrigger: { trigger: root, start, once: true },
        },
      )
    }, root)
    return () => ctx.revert()
  }, [delay, stagger, start])

  return (
    <span ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="line-mask">
          <span className={`line-inner ${innerClassName}`}>{line}</span>
        </span>
      ))}
    </span>
  )
}
