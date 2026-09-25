# Cambium website

Marketing site for [www.getcambiumapp.com](https://www.getcambiumapp.com) - SvelteKit + static adapter.

Design tokens and UI language match the native app (`Cambium/DesignSystem/` and
`cambium-spec.md`): warm off-white / near-black backgrounds, deep moss accent,
terracotta/amber/moss health bands, and a calm premium plant-shop tone.

## Develop

```sh
cd website
npm install
npm run dev
```

## Build

```sh
npm run build
npm run test:seo  # inspect generated metadata, sitemap, and guide links
npm run preview   # local check of the static output in build/
```

Output is fully prerendered static HTML/CSS/JS under `build/` - deploy to any static host (Cloudflare Pages, Netlify, S3, etc.).

## Structure

```
src/
  app.css                 # design tokens (light + dark)
  lib/components/         # Header, Footer, Button, HealthRing, phone mockup
  routes/
    +page.svelte          # landing
    privacy/+page.svelte  # privacy policy
```

## Notes

- Support and privacy contact: `support@getcambiumapp.com`.
- Plant-health articles live in `src/lib/content/plant-health/*.md`. Add front matter for
  title, description, summary, publication and update dates, related guide slugs, and
  named source links. The hub, article routes, and sitemap read the files at build time.
  Change `updated` only when the article is meaningfully revised. Keep claims specific
  to the currently released iPhone and Android apps.
- The canonical host is `www.getcambiumapp.com`. Keep the hosting redirect, SEO tags,
  structured data, and sitemap on that host.
- Vercel Web Analytics measures aggregate visits and referrals. Store clicks are sent
  to the separate `website-clicks` Cloudflare Worker because the linked Vercel team is
  on Hobby, which does not report custom events. Review Search Console, Bing Webmaster
  Tools, and analytics at 30, 60, and 90 days after publication.
