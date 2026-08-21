#!/usr/bin/env node
/* ===========================================================================
   BUILD — assembles every page from src/ into static HTML at the repo root.
   No dependencies. Run: node build.mjs
   =========================================================================== */
import { mkdir, writeFile, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { page } from './src/layout.mjs';
import { site, nav, navCta, footer } from './src/config.mjs';
import mainPages from './src/pages/main.mjs';
import productPages from './src/pages/products.mjs';
import resourcePages from './src/pages/resources.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const pages = [...mainPages, ...productPages, ...resourcePages];

/* Every href the nav, footer and CTA reference — used as a link check. */
function internalTargets() {
  const set = new Set([navCta.href]);
  for (const item of nav) {
    set.add(item.href);
    for (const c of item.children || []) set.add(c.href);
  }
  for (const col of footer.columns) for (const l of col.links) set.add(l.href);
  return [...set];
}

function outPath(routePath) {
  const clean = routePath.replace(/^\/+|\/+$/g, '');
  return clean ? join(ROOT, clean, 'index.html') : join(ROOT, 'index.html');
}

async function build() {
  const built = [];

  for (const p of pages) {
    const html = page({
      title: p.title,
      description: p.description,
      current: p.path,
      body: p.body,
      bodyClass: p.bodyClass || '',
    });
    const file = outPath(p.path);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html, 'utf8');
    built.push({ path: p.path, file: file.replace(ROOT + '/', ''), bytes: html.length });
  }

  /* 404 page reuses the shell so a stray URL still lands somewhere branded. */
  const notFound = page({
    title: 'Page not found | P.J. Keating',
    description: 'The page you were looking for could not be found.',
    current: '/404',
    body: `<section class="section">
  <div class="wrap narrow" style="text-align:center">
    <p class="eyebrow">404</p>
    <h1 class="section-title">We could not find that page</h1>
    <p class="section-body">The link may be out of date. Try our products, locations or contact page.</p>
    <div class="btn-row" style="justify-content:center">
      <a class="btn btn-primary" href="/">Back to home</a>
      <a class="btn btn-outline" href="/products/">Products &amp; services</a>
    </div>
  </div>
</section>`,
  });
  await writeFile(join(ROOT, '404.html'), notFound, 'utf8');

  /* sitemap + robots */
  const origin = site.origin.replace(/\/$/, '');
  const sitemap =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    pages.map((p) => `  <url><loc>${origin}${p.path}</loc></url>`).join('\n') +
    `\n</urlset>\n`;
  await writeFile(join(ROOT, 'sitemap.xml'), sitemap, 'utf8');
  await writeFile(
    join(ROOT, 'robots.txt'),
    `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
    'utf8'
  );
  /* GitHub Pages otherwise runs the output through Jekyll. */
  await writeFile(join(ROOT, '.nojekyll'), '', 'utf8');

  /* link check — every nav/footer target must have been generated */
  const generated = new Set(pages.map((p) => p.path));
  const missing = internalTargets().filter((t) => t.startsWith('/') && !generated.has(t));

  for (const b of built) console.log(`  ${b.path.padEnd(42)} → ${b.file} (${b.bytes} b)`);
  console.log(`\n  ${built.length} pages + 404.html + sitemap.xml + robots.txt`);

  if (missing.length) {
    console.error(`\n  ✗ nav/footer links with no page: ${missing.join(', ')}`);
    process.exitCode = 1;
  } else {
    console.log('  ✓ every nav and footer link resolves to a generated page');
  }
}

/* `node build.mjs --clean` removes generated directories first. */
if (process.argv.includes('--clean')) {
  for (const dir of ['about', 'products', 'locations', 'careers', 'resources', 'contact-us']) {
    await rm(join(ROOT, dir), { recursive: true, force: true });
  }
}

await build();
