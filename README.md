# Company website (Vite + React)

    npm install
    npm run dev      # http://localhost:5173
    npm run build
    npm run preview

## Before launch
- `lib/site.ts`: company name, domain (or set VITE_SITE_URL), description. Keep the
  domain in `public/robots.txt` and `public/sitemap.xml` in sync.
- `public/logo.svg`, `public/logos/*`, `public/ratings/*`: replace the placeholders.
  Same file names need no code change; for PNGs, update `src` in `lib/site.ts`.
- Star ratings are in `lib/site.ts`. Make sure they match the real listings.
- Marquee speed and smoothness: constants at the top of `components/BrandMarquee.tsx`.
- Global styles load Tailwind CSS v4; component-specific styles remain in CSS modules.

## Adding sections
Create a component in `components/`, render it in `app/page.tsx` below the first screen,
and give it the matching id (about, services, clients, case-study, contact).

Case study pages use React Router. Static hosting must serve `index.html` for
unknown paths so direct visits to `/case-studies/<slug>` resolve correctly.
