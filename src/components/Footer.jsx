import { STORE_URL } from '../config.js'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="panel-top overlap bg-ink text-cream">
      <div className="edge py-16">
        {/* Wordmark */}
        <a href="#top" className="block" data-cursor aria-label="Başa dön">
          <span className="flex items-end font-display text-[clamp(2.5rem,11vw,7.5rem)] font-extrabold leading-[0.85] tracking-tight">
            MECENTRA
            <span className="mb-1.5 ml-2 h-2.5 w-2.5 rounded-full bg-raspberry sm:mb-3 sm:h-4 sm:w-4" />
          </span>
        </a>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-9 border-t border-cream/10 pt-10 lg:grid-cols-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cream/40">Mağaza</p>
            <a href={STORE_URL} className="mt-3 block font-display text-lg font-bold hover:text-gold" data-cursor>
              Mağazamıza git ↗
            </a>
            <p className="mt-2 text-sm text-cream/70">Online · Türkiye geneli kargo</p>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cream/40">İletişim</p>
            <a href="mailto:merhaba@mecentra.com" className="mt-3 block text-cream/80 hover:text-gold">merhaba@mecentra.com</a>
            <a href="tel:+902120000000" className="mt-1 block text-cream/80 hover:text-gold">+90 212 000 00 00</a>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cream/40">Keşfet</p>
            <div className="mt-3 flex flex-col gap-1 text-cream/80">
              <a href="#collections" className="hover:text-gold">Koleksiyon</a>
              <a href="#drive" className="hover:text-gold">Keşfet</a>
              <a href="#story" className="hover:text-gold">Hikâye</a>
              <a href="#contact" className="hover:text-gold">İletişim</a>
            </div>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cream/40">Sosyal</p>
            <div className="mt-3 flex flex-col gap-1 text-cream/80">
              <a href="#" className="hover:text-gold">Instagram</a>
              <a href="#" className="hover:text-gold">Pinterest</a>
              <a href="#" className="hover:text-gold">TikTok</a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-6 text-xs text-cream/40 sm:flex-row">
          <p>© {year} MECENTRA. Tüm hakları saklıdır.</p>
          <p>Her bedene, her stile.</p>
        </div>
      </div>
    </footer>
  )
}
