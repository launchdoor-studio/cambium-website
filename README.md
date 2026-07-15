# Cambium website

Marketing site for [getcambiumapp.com](https://getcambiumapp.com) - SvelteKit + static adapter.

Design tokens and UI language match the Flutter app (`cambium_app/lib/core/design_system`
and `cambium-spec.md` §2): warm off-white / near-black backgrounds, deep moss accent,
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

- App Store badge links to a placeholder URL until the listing is live - update in `+page.svelte` (`#download`).
- Contact email defaults to `hello@getcambiumapp.com`.
