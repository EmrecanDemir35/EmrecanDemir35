import { useEffect, useState } from 'react'
import { Magnetic } from './Magnetic.jsx'
import { STORE_URL } from '../config.js'

const LINKS = [
  { label: 'Koleksiyon', href: '#collections' },
  { label: 'Keşfet', href: '#drive' },
  { label: 'Hikâye', href: '#story' },
  { label: 'İletişim', href: '#contact' },
]

export function Nav({ introDelay = 0 }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Freeze background scroll while the full-screen mobile menu is open.
  useEffect(() => {
    const lenis = typeof window !== 'undefined' ? window.__lenis : null
    if (open) lenis?.stop()
    else lenis?.start()
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 bg-transparent"
      style={{ animation: `nav-in 0.9s cubic-bezier(0.16,1,0.3,1) ${introDelay}s both` }}
    >
      <style>{`@keyframes nav-in{from{opacity:0;transform:translateY(-14px)}to{opacity:1;transform:none}}`}</style>

      <nav className="edge flex h-[4.6rem] items-center justify-between">
        <a href="#top" className="group flex items-end gap-1.5" data-cursor aria-label="MECENTRA — ana sayfa">
          <span className="font-display text-xl font-extrabold tracking-tight text-espresso">MECENTRA</span>
          <span className="mb-1.5 h-1.5 w-1.5 rounded-full bg-raspberry transition-transform duration-300 group-hover:scale-150" />
        </a>

        {/* Center links — lift up and fade out the moment the page scrolls. */}
        <div
          className="hidden items-center gap-9 transition-[transform,opacity] duration-500 ease-out-expo md:flex"
          style={{
            transform: scrolled ? 'translateY(-150%)' : 'translateY(0)',
            opacity: scrolled ? 0 : 1,
            pointerEvents: scrolled ? 'none' : 'auto',
          }}
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-cursor
              className="group relative text-sm font-semibold text-espresso/80 transition-colors hover:text-espresso"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-berry transition-all duration-300 ease-out-expo group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Magnetic>
            <a href={STORE_URL} className="btn-primary hidden h-11 px-6 py-0 text-xs sm:inline-flex" data-cursor>
              Mağazamız
              <span aria-hidden>↗</span>
            </a>
          </Magnetic>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menü"
            className="grid h-11 w-11 place-items-center rounded-full border border-espresso/20 md:hidden"
          >
            <span className="relative block h-3 w-5">
              <span
                className="absolute left-0 top-0 h-0.5 w-full bg-espresso transition-transform duration-300"
                style={{ transform: open ? 'translateY(5px) rotate(45deg)' : 'none' }}
              />
              <span
                className="absolute bottom-0 left-0 h-0.5 w-full bg-espresso transition-transform duration-300"
                style={{ transform: open ? 'translateY(-5px) rotate(-45deg)' : 'none' }}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile full-screen menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col bg-cream transition-[opacity,visibility] duration-500 ease-out-expo md:hidden ${
          open ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0'
        }`}
      >
        <nav className="edge flex flex-1 flex-col justify-center gap-1 pt-[4.6rem]">
          {LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-espresso/10 py-4 font-display text-[2.1rem] font-extrabold leading-none tracking-tight text-espresso transition-all duration-500 ease-out-expo"
              style={{
                transform: open ? 'none' : 'translateY(16px)',
                opacity: open ? 1 : 0,
                transitionDelay: open ? `${0.1 + i * 0.06}s` : '0s',
              }}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="edge pb-12">
          <a href={STORE_URL} onClick={() => setOpen(false)} className="btn-primary w-full">
            Mağazamız <span aria-hidden>↗</span>
          </a>
          <p className="mt-6 text-center text-xs uppercase tracking-[0.3em] text-cocoa">Her bedene, her stile</p>
        </div>
      </div>
    </header>
  )
}
