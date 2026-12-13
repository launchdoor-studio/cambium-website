import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('../build/', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const host = 'https://www.getcambiumapp.com';
const slugs = readdirSync(new URL('plant-health/', root))
  .filter((name) => name.endsWith('.html'))
  .map((name) => name.replace(/\.html$/, ''));
const paths = ['/', '/download', '/support', '/privacy', '/terms', '/delete-account', '/plant-health',
  ...slugs.map((slug) => `/plant-health/${slug}`)];
const titles = new Set();

for (const path of paths) {
  const file = path === '/' ? 'index.html' : `${path.slice(1)}.html`;
  const html = read(file);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title, `Missing title: ${path}`);
  assert.ok(!titles.has(title), `Duplicate title: ${title}`);
  titles.add(title);
  assert.match(html, /<meta name="description" content="[^"]+"\s*\/>/, `Missing description: ${path}`);
  assert.ok(html.includes(`<link rel="canonical" href="${host}${path === '/' ? '' : path}"`), `Wrong canonical: ${path}`);
  assert.match(html, /<h1[ >]/, `Missing heading: ${path}`);
  const socialImage = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  assert.ok(socialImage?.startsWith(`${host}/images/`), `Missing photographic social image: ${path}`);
  assert.ok(existsSync(new URL(socialImage.slice(host.length + 1), root)), `Missing social image asset: ${path}`);
  assert.ok(html.includes(`<meta name="twitter:image" content="${socialImage}"`), `X image differs from Open Graph image: ${path}`);
  if (path === '/download') {
    assert.ok(html.includes('apps.apple.com/us/app/cambium-ai-plant-identifier/id6790491406'), 'Missing App Store link on download page');
    assert.ok(html.includes('play.google.com/store/apps/details?id=com.maskedsyntax.cambium'), 'Missing Google Play link on download page');
    assert.match(html, /<h2[^>]*id="choose-store"[^>]*>Download Cambium<\/h2>/, 'Missing store choices on download page');
  }
  assert.match(html, /<meta property="og:image:alt" content="[^"]+"/, `Missing social image alt text: ${path}`);
  assert.match(html, /<meta name="twitter:image:alt" content="[^"]+"/, `Missing X image alt text: ${path}`);
  assert.match(html, /<meta name="twitter:card" content="summary_large_image"/, `Missing large X card: ${path}`);
  assert.ok(html.includes(`<meta property="og:image:type" content="${path.startsWith('/plant-health/') ? 'image/webp' : 'image/jpeg'}"`), `Wrong social image type: ${path}`);

  if (path.startsWith('/plant-health/')) {
    assert.ok(html.includes('apps.apple.com/us/app/cambium-ai-plant-identifier/id6790491406'), `Missing iPhone link: ${path}`);
    assert.ok(html.includes('id="app-cta-title"'), `Missing end-of-guide app prompt: ${path}`);
    assert.ok(html.includes('play.google.com/store/apps/details?id=com.maskedsyntax.cambium'), `Missing Android link: ${path}`);
    assert.match(html, /Sources and further reading/, `Missing sources: ${path}`);
    assert.match(html, /<time datetime="2026-\d\d-\d\d"/, `Missing visible date: ${path}`);
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)]
      .map((match) => JSON.parse(match[1]));
    assert.ok(blocks.some((item) => item['@type'] === 'Article'), `Missing Article schema: ${path}`);
    assert.ok(blocks.some((item) => item['@type'] === 'BreadcrumbList'), `Missing breadcrumb schema: ${path}`);
    assert.ok(html.includes('aria-label="In this guide"'), `Missing section navigation: ${path}`);
    for (const [, id] of html.matchAll(/href="#(section-[a-z0-9-]+)"/g)) {
      assert.ok(html.includes(`id="${id}"`), `Broken section link ${id} on ${path}`);
    }
    const article = blocks.find((item) => item['@type'] === 'Article');
    const photo = html.match(/<img\b[^>]*src="(\/images\/plant-health\/[^"]+)"[^>]*>/)?.[0];
    assert.ok(photo, `Missing guide photograph: ${path}`);
    assert.match(photo, /alt="[^"]+"/, `Missing photo alt text: ${path}`);
    assert.match(photo, /srcset="[^"]+"/, `Missing responsive images: ${path}`);
    const photoPath = photo.match(/src="([^"]+)"/)[1];
    assert.ok(existsSync(new URL(photoPath.slice(1), root)), `Missing photo asset: ${photoPath}`);
    assert.equal(article.image, `${host}${photoPath}`, `Article image differs from visible photograph: ${path}`);
    assert.ok(html.includes(`<meta property="og:image" content="${article.image}"`), `Missing photo social preview: ${path}`);
    const credit = JSON.parse(read('images/plant-health/credits.json'))[path.split('/').pop()];
    assert.ok(credit?.author && credit.source && credit.licenseUrl && credit.changes, `Incomplete photo credit: ${path}`);
    assert.ok(html.includes(credit.source.replace(/&/g, '&amp;')) && html.includes(credit.licenseUrl), `Missing visible source/license links: ${path}`);
    for (const date of [article.datePublished, article.dateModified]) {
      assert.ok(html.includes(`datetime="${date}"`), `Schema date not visible on ${path}`);
    }
  }

  for (const [, href] of html.matchAll(/<a\b[^>]*href="(\/plant-health(?:\/[a-z-]+)?)"/g)) {
    const linked = href === '/plant-health' ? 'plant-health.html' : `${href.slice(1)}.html`;
    assert.ok(existsSync(new URL(linked, root)), `Broken guide link ${href} on ${path}`);
  }
}

const sitemap = read('sitemap.xml');
assert.ok(!sitemap.includes('<priority>') && !sitemap.includes('<changefreq>'));
for (const path of paths) {
  assert.ok(sitemap.includes(`<loc>${host}${path}</loc>`), `Missing sitemap URL: ${path}`);
}
assert.equal((sitemap.match(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g) ?? []).length, paths.length);
assert.ok(read('robots.txt').includes(`Sitemap: ${host}/sitemap.xml`));
assert.match(read('robots.txt'), /User-agent: OAI-SearchBot\s+Allow: \//);
const hub = read('plant-health.html');
const collection = [...hub.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)]
  .map((match) => JSON.parse(match[1])).find((item) => item['@type'] === 'CollectionPage');
assert.ok(collection, 'Missing library CollectionPage schema');
assert.equal(collection.mainEntity.itemListElement.length, slugs.length);
for (const slug of slugs) {
  assert.ok(collection.mainEntity.itemListElement.some((item) => item.url === `${host}/plant-health/${slug}`), `Guide missing from library schema: ${slug}`);
}
console.log(`SEO validation passed for ${paths.length} pages, including ${slugs.length} guides.`);
