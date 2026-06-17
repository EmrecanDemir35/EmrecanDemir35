import { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap.js'
import { MaskLines } from './Reveal.jsx'

/** The morphing couture "form" — a draped, liquid-metal sculpture. */
function Sculpture({ progress }) {
  const mesh = useRef()
  const mat = useRef()

  useFrame((state, delta) => {
    const p = progress.current.v
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.25
      mesh.current.rotation.x = -0.2 + p * Math.PI * 0.5
      const s = 1 + p * 0.35
      mesh.current.scale.set(s, s, s)
    }
    if (mat.current) {
      mat.current.distort = 0.28 + p * 0.42
      mat.current.speed = 1.4 + p * 1.6
    }
  })

  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.7}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.5, 24]} />
        <MeshDistortMaterial
          ref={mat}
          color="#9E2342"
          roughness={0.28}
          metalness={0.45}
          emissive="#2A0A16"
          emissiveIntensity={0.35}
          distort={0.3}
          speed={1.6}
        />
      </mesh>
    </Float>
  )
}

function Orbits() {
  const group = useRef()
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.z += delta * 0.06
  })
  return (
    <group ref={group}>
      {[2.6, 3.1, 3.7].map((r, i) => (
        <mesh key={i} rotation={[Math.PI / 2 + i * 0.3, i * 0.4, 0]}>
          <torusGeometry args={[r, 0.006, 12, 160]} />
          <meshBasicMaterial color={i === 1 ? '#E8B53A' : '#E2415A'} transparent opacity={0.35} />
        </mesh>
      ))}
    </group>
  )
}

export function Atelier3D() {
  const sectionRef = useRef(null)
  const progress = useRef({ v: 0 })

  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      // Hold the 3D stage fixed until the Keşfet panel below has risen up and
      // covered it — a card-stack so the next section "climbs over" the 3D.
      // The morph (progress) plays out across that same span.
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        endTrigger: '#drive',
        end: 'top top',
        pin: '.atelier-stage',
        pinSpacing: true,
        anticipatePin: 1,
        scrub: true,
        // Snap so the page settles either on the 3D or fully covered by Keşfet,
        // never stranded mid-transition before Section 5.
        snap: {
          snapTo: [0, 1],
          duration: { min: 0.25, max: 0.6 },
          delay: 0.06,
          ease: 'power2.inOut',
        },
        onUpdate: (self) => {
          // Morph completes in the first half of the pin, then the form holds
          // still while the Keşfet panel rises and climbs over it.
          progress.current.v = Math.min(1, self.progress / 0.5)
        },
      })

      gsap.from('.atelier-reveal', {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: section, start: 'top 70%', once: true },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="atelier" className="relative bg-ink text-cream scroll-mt-0">
      <div className="atelier-stage relative h-screen w-full overflow-hidden">
        {/* 3D canvas */}
        <div className="absolute inset-0">
          <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 6], fov: 45 }} gl={{ antialias: true, alpha: true }}>
            <ambientLight intensity={0.55} />
            <directionalLight position={[5, 6, 5]} intensity={1.1} />
            {/* Coloured key lights — rich look without depending on an env map */}
            <pointLight position={[4, 2, 4]} intensity={55} color="#F2C84B" />
            <pointLight position={[-5, -1, 3]} intensity={45} color="#E2415A" />
            <pointLight position={[0, 3, -4]} intensity={40} color="#FAF4EC" />
            <Sculpture progress={progress} />
            <Orbits />
          </Canvas>
        </div>

        {/* radial vignette */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(18,10,6,0.7)_100%)]" />

        {/* Copy overlay */}
        <div className="relative z-10 flex h-full flex-col justify-between py-16">
          <div className="edge">
            <span className="atelier-reveal eyebrow text-gold">
              <span className="h-px w-8 bg-gold" /> Estetik
            </span>
          </div>

          <div className="edge">
            <h2 className="font-display text-[clamp(2.4rem,7vw,5.75rem)] font-extrabold leading-[0.92] tracking-tight">
              <MaskLines lines={['Form,']} className="block" />
              <MaskLines lines={[<span key="g" className="text-gold">akışkan.</span>]} className="block" />
            </h2>
            <p className="atelier-reveal mt-6 max-w-md text-base text-cream/70 sm:text-lg">
              Her silüet, dökümlü kumaşın hareketinden doğar. Kaydırdıkça formun
              nasıl değiştiğini izle — MECENTRA’nın akışkan estetiğine bir bakış.
            </p>
          </div>

          <div className="edge flex items-end justify-between text-xs uppercase tracking-[0.25em] text-cream/40">
            <span>MECENTRA · 2026</span>
            <span className="hidden sm:block">Kaydırarak keşfet ↓</span>
          </div>
        </div>
      </div>
    </section>
  )
}
