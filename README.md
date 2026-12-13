# Cambium website

Marketing site for [www.getcambiumapp.com](https://www.getcambiumapp.com) - SvelteKit + static adapter.

Design tokens and UI language match the native app (`Cambium/DesignSystem/` and
`cambium-spec.md` in the private app repo): warm off-white / near-black backgrounds, deep moss accent,
terracotta/amber/moss health bands, and a calm premium plant-shop tone.

## Develop

```sh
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

- Support and privacy contact: `hello@maskedsyntax.com`.
- Plant-health articles live in `src/lib/content/plant-health/*.md`. Add front matter for
  title, description, summary, `appTip` (one sentence on how Cambium helps with the topic,
  shown in the download prompt at the end of the guide), publication and update dates, related guide slugs, and
  named source links. The hub, article routes, and sitemap read the files at build time.
  Change `updated` only when the article is meaningfully revised. Keep claims specific
  to the currently released iPhone and Android apps.
- The canonical host is `www.getcambiumapp.com`. Keep the hosting redirect, SEO tags,
  structured data, and sitemap on that host.
- Vercel Web Analytics measures aggregate visits and referrals. Store clicks are sent
  to the separate `website-clicks` Cloudflare Worker because the linked Vercel team is
  on Hobby, which does not report custom events. Review Search Console, Bing Webmaster
  Tools, and analytics at 30, 60, and 90 days after publication.

## Search and AI search discovery

- The library now covers symptoms, watering, repotting, and pests. Topic selection is
  based on recurring beginner care questions, not verified keyword-volume estimates.
  Use Search Console queries to refine the next batch instead of producing near-duplicate pages.
- Articles are rendered into HTML with direct answers, source links, section anchors,
  visible dates, Article and BreadcrumbList schema. The hub includes a CollectionPage
  and ItemList matching its visible guide links.
- `robots.txt` allows Googlebot and Bingbot through the wildcard rule and explicitly
  allows OAI-SearchBot for ChatGPT search. This is independent of GPTBot training access;
  no training-crawler policy was changed. Hosting/CDN rules must also permit legitimate
  crawlers. A request with a crawler user agent is a fetch smoke check, not proof that
  the crawler's real IP range is unblocked or that a page is indexed.
- After publication, inspect new URLs in Search Console and Bing Webmaster Tools,
  confirm the sitemap is fetched, and monitor query impressions and identifiable AI
  referrals in Vercel Analytics. Search and AI citations cannot be guaranteed.
- Guidance checked September 27, 2026:
  [Google AI features](https://developers.google.com/search/docs/appearance/ai-features),
  [OpenAI crawlers](https://developers.openai.com/api/docs/bots).
