# Senvia — React site

React (Vite + [vite-react-ssg](https://github.com/Daydreamer-riri/vite-react-ssg)) rebuild of the Senvia landing page and account-deletion page. Content, copy, layout and interactions are a 1:1 port of the original `.dc.html` files in the parent folder.

## Structure

- `src/pages/Home.jsx` — the landing page, assembled from `src/components/*`
- `src/pages/AccountDeletion.jsx` — `/account-deletion`
- `src/i18n/translations.js` — all HR/EN copy (edit here to change site text)
- `src/context/LanguageContext.jsx` — HR/EN switcher, persisted to `localStorage` under `senvia-lang`
- `src/components/SEO.jsx` — per-page `<title>`, meta description, Open Graph/Twitter tags, JSON-LD
- `public/` — static assets (icons, `robots.txt`, `sitemap.xml`, app screenshots, store badges)
- `scripts/generate-icons.mjs` — regenerates favicons, apple/android icons and the OG share image from `public/uploads/1024x1024bb.png`

## Commands

```bash
npm install
npm run dev        # local dev server (CSR)
npm run build      # static-site build (prerenders / and /account-deletion) -> dist/
npm run preview    # serve the production build locally
npm run gen:icons  # regenerate favicons/app icons/OG image from the app logo
```

## Responsive design

The original was a fixed desktop-only layout (1020px min-width). It's now fully responsive via CSS Modules per component (`*.module.css` next to each component), mobile-first with breakpoints roughly at `639px` (phone) and `900px`–`1023px` (tablet, varies slightly per section). The header collapses into a hamburger menu below `959px`. Verified with no horizontal overflow and no console/hydration errors at 375px, 768px and 1440px viewports.

## SEO notes

- Pages are statically prerendered at build time (`vite-react-ssg`), so crawlers get full HTML content, not an empty SPA shell.
- Canonical URLs, Open Graph/Twitter card tags, and JSON-LD (`Organization`, `MobileApplication`, `FAQPage`) are set in `src/components/SEO.jsx` and assume the production domain `https://senviaapp.com` (see `src/lib/seo.js`) — update that if the real domain differs.
- The HR/EN switcher is client-side only (not per-URL), so crawlers will index the default Croatian copy — the same behavior as the original page's default language.
- `public/robots.txt` and `public/sitemap.xml` reference `senviaapp.com`; update both if the domain changes.
- Regenerate `public/og-image.png` and the favicon set any time the logo changes: `npm run gen:icons`.

## Deploying

`npm run build` outputs a static `dist/` folder — deploy it to any static host (Vercel, Netlify, Cloudflare Pages, etc.). The only routing requirement is that clean URLs resolve to `<route>.html` (e.g. `/account-deletion` → `dist/account-deletion.html`), which Vercel and Netlify handle by default.
