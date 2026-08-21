/* ===========================================================================
   COMPONENTS — small helpers the pages compose.
   =========================================================================== */
import { contact } from './config.mjs';

export const icons = {
  aggregate: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19l4-9 5 4 3-6 4 11z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>`,
  asphalt: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20L9 4h6l6 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 7v2m0 3v2m0 3v2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  recycle: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8L4 13h4m8-5l3 5h-4M9.5 20l2.5-4 2.5 4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 4l2.2 3.8M12 4L9.8 7.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  services: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17h18M6 17V9h5l3 3h4v5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="8" cy="19.5" r="1.6" fill="currentColor"/><circle cx="17" cy="19.5" r="1.6" fill="currentColor"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.4 7-11a7 7 0 10-14 0c0 4.6 7 11 7 11z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="10" r="2.6" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 005 5L15 13l5 2v4a1 1 0 01-1.1 1A16 16 0 014 5.1 1 1 0 015 4z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>`,
  check: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  doc: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M14 3v4h4M9 12h6M9 16h6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  calc: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8 7h8M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
};

export function mapsHref(loc) {
  const q = [loc.street, `${loc.city}, ${loc.state} ${loc.zip}`].filter(Boolean).join(', ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `P.J. Keating ${q}`
  )}`;
}

/* Full-bleed page banner used at the top of every interior page. */
export function billboard({ eyebrow, title, sub, image, imageAlt = '', cta, ctaHref, tall = false }) {
  return `<section class="billboard${tall ? ' is-tall' : ''}">
  <img class="billboard-img" src="${image}" alt="${imageAlt}" loading="eager" decoding="async"
       onerror="this.classList.add('is-missing')">
  <div class="billboard-scrim"></div>
  <div class="wrap billboard-inner">
    ${eyebrow ? `<p class="eyebrow is-light">${eyebrow}</p>` : ''}
    <h1 class="billboard-title">${title}</h1>
    ${sub ? `<p class="billboard-sub">${sub}</p>` : ''}
    ${cta ? `<a class="btn btn-primary" href="${ctaHref}">${cta}</a>` : ''}
  </div>
</section>`;
}

export function breadcrumb(trail) {
  const items = trail
    .map((t, i) =>
      i === trail.length - 1
        ? `<li aria-current="page">${t.label}</li>`
        : `<li><a href="${t.href}">${t.label}</a></li>`
    )
    .join('');
  return `<nav class="crumbs" aria-label="Breadcrumb"><div class="wrap"><ol>${items}</ol></div></nav>`;
}

export function sectionHead({ eyebrow, title, body, center = false }) {
  return `<div class="section-head${center ? ' is-center' : ''}">
    ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
    <h2 class="section-title">${title}</h2>
    ${body ? `<p class="section-body">${body}</p>` : ''}
  </div>`;
}

export function productCard(p) {
  return `<article class="p-card reveal">
      <a class="p-card-link" href="${p.href}">
        <span class="p-card-media">
          <img src="${p.image}" alt="${p.imageAlt}" loading="lazy" decoding="async"
               onerror="this.classList.add('is-missing')">
        </span>
        <span class="p-card-body">
          <span class="p-card-icon">${icons[p.icon] || ''}</span>
          <span class="p-card-title">${p.title}</span>
          <span class="p-card-blurb">${p.blurb}</span>
          <span class="p-card-more">Learn more<svg width="16" height="10" viewBox="0 0 16 10" aria-hidden="true"><path d="M1 5h13M10 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        </span>
      </a>
    </article>`;
}

export function locationCard(loc) {
  const addr = loc.street
    ? `${loc.street}<br>${loc.city}, ${loc.state} ${loc.zip}`
    : `${loc.city}, ${loc.state}`;
  return `<article class="loc-card reveal">
      <div class="loc-head">
        <h3 class="loc-name">${loc.name}, ${loc.state}</h3>
        ${loc.hq ? '<span class="pill">Headquarters</span>' : ''}
      </div>
      <p class="loc-addr">${icons.pin}<span>${addr}</span></p>
      <p class="loc-phone">${icons.phone}<a href="${loc.phoneHref}">${loc.phone}</a></p>
      <ul class="loc-facilities">
        ${loc.facilities.map((f) => `<li>${icons.check}${f}</li>`).join('')}
      </ul>
      <a class="link-arrow" href="${mapsHref(loc)}" target="_blank" rel="noopener">Get directions
        <svg width="16" height="10" viewBox="0 0 16 10" aria-hidden="true"><path d="M1 5h13M10 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </article>`;
}

/* The red band that closes most pages. */
export function ctaBand({
  title = 'Ready to start your next project?',
  body = `Talk to our sales team about materials, scheduling and delivery across Massachusetts and Rhode Island.`,
  primary = { label: 'Request a Quote', href: '/contact-us/' },
  secondary = { label: `Call ${contact.salesPhone}`, href: contact.salesPhoneHref },
} = {}) {
  return `<section class="cta-band">
  <div class="wrap cta-inner">
    <div>
      <h2 class="cta-title">${title}</h2>
      <p class="cta-body">${body}</p>
    </div>
    <div class="cta-actions">
      <a class="btn btn-white" href="${primary.href}">${primary.label}</a>
      ${secondary ? `<a class="btn btn-ghost" href="${secondary.href}">${secondary.label}</a>` : ''}
    </div>
  </div>
</section>`;
}

export function specTable(caption, headers, rows) {
  return `<div class="table-wrap">
    <table class="spec-table">
      <caption>${caption}</caption>
      <thead><tr>${headers.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>
      <tbody>
        ${rows
          .map(
            (r) =>
              `<tr>${r
                .map((c, i) => (i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`))
                .join('')}</tr>`
          )
          .join('\n        ')}
      </tbody>
    </table>
  </div>`;
}

export function featureList(items) {
  return `<ul class="feature-list">
    ${items.map((i) => `<li>${icons.check}<span>${i}</span></li>`).join('\n    ')}
  </ul>`;
}
