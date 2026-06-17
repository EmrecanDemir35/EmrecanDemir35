import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap.js'
import { MaskLines, Reveal } from './Reveal.jsx'

const STEPS = [
  ['01', 'Seçki', 'Her sezon, dünyanın dört bir yanından parçaları tek tek seçiyoruz.'],
  ['02', 'Her beden', 'XS’ten 4X’e, her silüetin hak ettiği kalıbı sunuyoruz.'],
  ['03', 'Kalite', 'Kumaş, dikiş ve düşüş — hepsini elimize alıp deniyoruz.'],
  ['04', 'Sorumluluk', 'Daha az, daha iyi: uzun ömürlü ve bilinçli bir gardırop.'],
]

export function Story() {
  const ref = useRef(null)
  const imgRef = useRef(null)

  // Subtle, smooth zoom-in on the image as the section scrolls through view.
  useEffect(() => {
    const img = imgRef.current
    if (!img || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { scale: 1 },
        {
          scale: 1.12,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} id="story" className="panel-top overlap relative bg-cream py-24 scroll-mt-24 lg:py-32">
      <div className="edge grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Sticky image */}
        <div className="lg:sticky lg:top-24">
          <div className="relative overflow-hidden rounded-[2rem] bg-white shadow-lift ring-1 ring-espresso/10">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                ref={imgRef}
                src="/photo/look-gold.png"
                alt="MECENTRA seçkisinden bir look"
                draggable="false"
                className="h-full w-full object-cover object-center will-change-transform"
              />
            </div>
            <div className="absolute bottom-5 left-5 rounded-full bg-cream/90 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-espresso backdrop-blur">
              Seçki · 2026
            </div>
          </div>
        </div>

        {/* Narrative */}
        <div>
          <span className="eyebrow">
            <span className="h-px w-8 bg-berry" /> Hikâye
          </span>

          <h2 className="mt-6 font-display text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold leading-[1.02] tracking-tight text-espresso">
            <MaskLines lines={['Her beden için']} />
            <MaskLines lines={[<>özenle <span className="italic text-berry">seçildi.</span></>]} />
          </h2>

          <Reveal as="p" className="mt-7 max-w-md text-base leading-relaxed text-cocoa sm:text-lg">
            MECENTRA bir seçki markası: her sezon, her bedeni kucaklayan parçaları
            tek tek seçiyor, deniyor ve gardırobuna en iyilerini taşıyoruz. Trende
            değil, sana yakışana inanıyoruz.
          </Reveal>

          <div className="mt-12 divide-y divide-espresso/10 border-y border-espresso/10">
            {STEPS.map(([no, title, desc], i) => (
              <Reveal key={no} delay={i * 0.05} className="group flex items-start gap-6 py-6">
                <span className="font-display text-sm font-bold text-berry tick">{no}</span>
                <div>
                  <h3 className="font-display text-xl font-bold text-espresso">{title}</h3>
                  <p className="mt-1 text-cocoa">{desc}</p>
                </div>
                <span className="ml-auto translate-x-0 text-espresso/30 transition-all duration-300 ease-out-expo group-hover:translate-x-1 group-hover:text-berry">
                  →
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
