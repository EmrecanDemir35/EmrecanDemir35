import { useEffect, useState } from 'react'
import { useSmoothScroll } from './lib/useSmoothScroll.js'
import { ScrollTrigger, prefersReducedMotion } from './lib/gsap.js'
import { Preloader } from './components/Preloader.jsx'
import { Cursor } from './components/Cursor.jsx'
import { Nav } from './components/Nav.jsx'
import { HeroScrollVideo } from './components/HeroScrollVideo.jsx'
import { Hero } from './components/Hero.jsx'
import { Marquee } from './components/Marquee.jsx'
import { Collections } from './components/Collections.jsx'
import { Drive } from './components/Drive.jsx'
import { Stats } from './components/Stats.jsx'
import { Contact } from './components/Contact.jsx'
import { Footer } from './components/Footer.jsx'
import { ScrollProgress } from './components/ScrollProgress.jsx'

export default function App() {
  const reduced = prefersReducedMotion()
  // Show the intro preloader only once per tab session — refreshes (F5) skip it
  // so the page starts instantly instead of replaying the ~2s curtain.
  const introSeen = (() => {
    try {
      return sessionStorage.getItem('mc-intro-seen') === '1'
    } catch {
      return false
    }
  })()
  const skipIntro = reduced || introSeen
  const [introDone, setIntroDone] = useState(skipIntro)

  // One smooth-scroll engine for the whole page, synced to GSAP.
  useSmoothScroll(true)

  // Hero + Nav schedule their entrances to land right as the intro curtain lifts.
  const introDelay = introDone ? 0 : 1.9

  // Keep ScrollTrigger measurements honest as fonts, images and the intro settle.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    const t1 = setTimeout(refresh, 400)
    const t2 = setTimeout(refresh, 1200)
    if (document.fonts?.ready) document.fonts.ready.then(refresh)
    return () => {
      window.removeEventListener('load', refresh)
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  useEffect(() => {
    if (introDone) ScrollTrigger.refresh()
  }, [introDone])

  return (
    <div className="grain relative">
      {!skipIntro && (
        <Preloader
          onDone={() => {
            try {
              sessionStorage.setItem('mc-intro-seen', '1')
            } catch {}
            setIntroDone(true)
          }}
        />
      )}
      <Cursor />
      <ScrollProgress />

      <a
        href="#collections"
        className="sr-only left-4 top-4 z-[90] rounded-full bg-espresso px-5 py-3 text-sm font-semibold text-cream focus:not-sr-only focus:fixed"
      >
        İçeriğe geç
      </a>

      <Nav introDelay={introDelay} />

      <main>
        {/* Scroll-synced video intro — sits above all existing content */}
        <HeroScrollVideo />
        <Hero introDelay={introDelay} />
        <Marquee />
        <Collections />
        <Drive />
        <Stats />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
