# MECENTRA — Atelier

A premium, cinematic fashion-house portfolio experience. Scroll-synced video hero,
restyle-on-hover hero, kinetic collections, a 2-world editorial section, and a
card-stacked story — all funnelling to the MECENTRA storefront.

## Stack

- **React 18 + Vite**
- **Tailwind CSS**
- **GSAP** (ScrollTrigger + MotionPathPlugin) & **Lenis** smooth scroll
- **Three.js** via @react-three/fiber + drei (hero particle field)

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the build
```

## Store link

The "Mağazamız" buttons point to `STORE_URL` in [`src/config.js`](src/config.js).
Locally it targets the storefront on `http://localhost:5174`; swap it for the
production store URL on deploy.

## Hero video

Place the hero clip at `public/assets/hero-fashion.mp4` (served at
`/assets/hero-fashion.mp4`). Its playhead is driven by scroll (scroll-scrubbing).
