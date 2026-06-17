import { useEffect, useRef } from 'react'

const clamp = (v, min, max) => Math.max(min, Math.min(max, v))

/**
 * Scroll-synced cinematic video hero (isolated — remove <HeroScrollVideo/> from
 * App.jsx to disable).
 *
 * Architecture:
 *  - .hero-scroll-wrap  → tall (400vh) runway; its scroll progress drives the video.
 *  - .hero-sticky       → sticks full-screen while the runway scrolls past.
 *  - <video>            → object-cover, muted/playsinline/preload, NO autoplay/loop.
 *
 * The video's currentTime is mapped 1:1 to scroll progress (scrubbing). A cream
 * panel masks the video's baked-in "VOGUE" text on the LEFT and carries our own
 * real, selectable HTML branding, which fades out as you scroll in.
 *
 * Asset: place the file at  public/assets/hero-fashion.mp4  (served at
 * /assets/hero-fashion.mp4).
 */
export function HeroScrollVideo() {
  const wrapRef = useRef(null)
  const videoRef = useRef(null)
  const overlayRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const video = videoRef.current
    if (!wrap || !video) return

    video.load()

    // iOS Safari: wake the decoder on the first gesture so seeking is reliable.
    const kick = () => video.play().then(() => video.pause()).catch(() => {})
    window.addEventListener('pointerdown', kick, { once: true })
    window.addEventListener('touchstart', kick, { once: true })

    // Continuous rAF: read the runway's REAL position every frame (robust with
    // Lenis smooth scroll) → map onto the video playhead, with a little lerp.
    let raf = 0
    let smooth = 0
    const loop = () => {
      const scrollable = wrap.offsetHeight - window.innerHeight
      const scrolled = -wrap.getBoundingClientRect().top
      const progress = scrollable > 0 ? clamp(scrolled / scrollable, 0, 1) : 0
      const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 8

      const target = progress * dur
      smooth += (target - smooth) * 0.2 // smoothing — reduces seek stutter
      if (video.readyState >= 1 && Math.abs(video.currentTime - smooth) > 0.01) {
        try {
          video.currentTime = smooth
        } catch (_) {}
      }

      // The baked-in "VOGUE" text plays from 0s and is gone by ~4.0s (~50% of
      // the scroll). Keep the cream mask + branding fully opaque until then,
      // then hide them right after — revealing the full face-zoom video.
      const HIDE_START = 0.5 // ≈ 4.0s / 8.04s — moment the baked-in text is gone
      const HIDE_END = 0.58
      if (overlayRef.current) {
        overlayRef.current.style.opacity = String(clamp((HIDE_END - progress) / (HIDE_END - HIDE_START), 0, 1))
      }

      // On phones the cream side-panel is gone, so we pan the video instead:
      // start on the model (right, baked-in text cropped out) and ease toward
      // centre for the face zoom. On desktop it stays centred (panel hides text).
      const isMobile = !window.matchMedia('(min-width: 1024px)').matches
      video.style.objectPosition = isMobile ? `${(74 - progress * 24).toFixed(1)}% 50%` : '50% 50%'

      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointerdown', kick)
      window.removeEventListener('touchstart', kick)
    }
  }, [])

  return (
    // Outer runway — its length (≈400vh) is the scroll distance for the video.
    <section ref={wrapRef} className="hero-scroll-wrap relative h-[280vh] bg-[#f4ecd9] sm:h-[340vh] lg:h-[400vh]">
      {/* Sticky stage — keeps the video full-screen while the runway scrolls. */}
      <div className="hero-sticky sticky top-0 h-screen w-full overflow-hidden">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src="/assets/hero-fashion.mp4"
          muted
          playsInline
          preload="auto"
          /* deliberately no autoplay / no loop — scroll drives the playhead */
        />

        {/* Branding layer: cream mask + our own text. Stays fully opaque while
            the baked-in "VOGUE" is on screen, then fades out right after it
            disappears (driven by the rAF loop above). */}
        <div ref={overlayRef} className="absolute inset-0">
          {/* Dark gradient at the bottom for legibility (the video has no
              baked-in text anymore, so no cream mask is needed). */}
          <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent" />

          {/* Our REAL, selectable branding — bottom-left, cream, all sizes. */}
          <div className="absolute inset-x-0 bottom-0 flex flex-col px-7 pb-16 text-cream sm:px-10 lg:w-[60%] lg:px-20 lg:pb-20">
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.45em]">Autumn Collection</span>
            <h1 className="mt-3 font-serif text-[clamp(3.25rem,15vw,8rem)] font-semibold uppercase leading-[0.95] tracking-tight">
              Atelier
            </h1>
            <span className="mt-3 text-sm font-semibold uppercase tracking-[0.4em]">Haute Couture</span>

            <span className="mt-10 text-[0.65rem] uppercase tracking-[0.3em] opacity-60 lg:mt-12">Kaydır ↓</span>
          </div>
        </div>
      </div>
    </section>
  )
}
