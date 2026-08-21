/* ===========================================================================
   LAYOUT — the HTML shell, header and footer shared by every page.
   =========================================================================== */
import { site, contact, img, nav, navCta, footer } from './config.mjs';

const year = new Date().getFullYear();

/* --- header -------------------------------------------------------------- */
function navItem(item, current) {
  const active = current === item.href || (item.href !== '/' && current.startsWith(item.href));
  if (!item.children) {
    return `<li class="nav-item">
          <a class="nav-link${active ? ' is-active' : ''}" href="${item.href}">${item.label}</a>
        </li>`;
  }
  const panel = item.children
    .map(
      (c) => `<li><a class="mega-link" href="${c.href}">
                <span class="mega-link-label">${c.label}</span>
                <span class="mega-link-desc">${c.desc || ''}</span>
              </a></li>`
    )
    .join('\n              ');
  /* A link, not a button: on a pointer device hovering opens the panel and a
     click follows through to the section page; on touch the first tap opens
     the panel and the second follows the link. */
  return `<li class="nav-item has-mega">
          <a class="nav-link nav-toggle${active ? ' is-active' : ''}" href="${item.href}" aria-expanded="false">
            ${item.label}<svg class="chev" width="10" height="6" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
          </a>
          <div class="mega">
            <ul class="mega-list">
              ${panel}
            </ul>
          </div>
        </li>`;
}

function mobileItem(item) {
  if (!item.children) return `<li><a href="${item.href}">${item.label}</a></li>`;
  const kids = item.children.map((c) => `<li><a href="${c.href}">${c.label}</a></li>`).join('');
  return `<li class="m-group">
            <button class="m-toggle" type="button" aria-expanded="false">${item.label}
              <svg class="chev" width="12" height="8" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
            </button>
            <ul class="m-sub">${kids}</ul>
          </li>`;
}

function header(current) {
  return `<a class="skip-link" href="#main">Skip to content</a>
<div class="utility">
  <div class="wrap utility-inner">
    <p class="utility-tag">${site.tagline} &mdash; safety, quality and integrity since ${site.founded}</p>
    <p class="utility-contact">
      <a href="${contact.salesPhoneHref}">Sales: ${contact.salesPhone}</a>
      <span aria-hidden="true">&middot;</span>
      <a href="${contact.tollFreeHref}">${contact.tollFree}</a>
    </p>
  </div>
</div>
<header class="site-header" id="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="/" aria-label="${site.legalName} — home">
      <img class="brand-mark" src="${img.logo}" alt="${site.legalName}" width="180" height="52"
           onerror="this.classList.add('is-missing')">
      <span class="brand-fallback" aria-hidden="true">P.J. <strong>KEATING</strong></span>
    </a>
    <nav class="primary-nav" aria-label="Primary">
      <ul class="nav-list">
        ${nav.map((i) => navItem(i, current)).join('\n        ')}
      </ul>
    </nav>
    <div class="header-actions">
      <a class="btn btn-primary btn-sm" href="${navCta.href}">${navCta.label}</a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</header>
<div class="mobile-nav" id="mobile-nav" hidden>
  <ul class="m-list">
    ${nav.map(mobileItem).join('\n    ')}
    <li><a href="${navCta.href}">${navCta.label}</a></li>
  </ul>
  <div class="m-foot">
    <a class="btn btn-primary" href="${contact.salesPhoneHref}">Call ${contact.salesPhone}</a>
  </div>
</div>`;
}

/* --- footer -------------------------------------------------------------- */
function footerHtml() {
  const cols = footer.columns
    .map(
      (col) => `<div class="f-col">
        <h2 class="f-title">${col.title}</h2>
        <ul>${col.links.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join('')}</ul>
      </div>`
    )
    .join('\n      ');

  return `<footer class="site-footer">
  <div class="wrap footer-top">
    <div class="f-brand">
      <img class="brand-mark is-invert" src="${img.logo}" alt="${site.legalName}" width="200" height="58"
           onerror="this.classList.add('is-missing')">
      <span class="brand-fallback is-invert" aria-hidden="true">P.J. <strong>KEATING</strong></span>
      <p class="f-blurb">The primary supplier of asphalt, aggregates, recycled products and construction
        services in Massachusetts and Central Rhode Island. ${site.tagline}.</p>
      <address class="f-address">
        ${contact.hq.street}<br>
        ${contact.hq.city}, ${contact.hq.state} ${contact.hq.zip}<br>
        <a href="${contact.salesPhoneHref}">${contact.salesPhone}</a> &middot;
        <a href="${contact.tollFreeHref}">${contact.tollFree}</a>
      </address>
    </div>
    <div class="f-cols">
      ${cols}
    </div>
  </div>
  <div class="wrap footer-bottom">
    <p>&copy; ${year} ${site.legalName}. All rights reserved.</p>
    <p class="f-values">Safety &middot; Quality &middot; Integrity</p>
  </div>
</footer>`;
}

/* --- page shell ---------------------------------------------------------- */
export function page({ title, description, current = '/', body, bodyClass = '' }) {
  const desc = description || site.descriptionDefault;
  const canonical = site.origin.replace(/\/$/, '') + current;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${img.hero}">
<meta name="theme-color" content="#232e3a">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Source+Sans+3:ital,wght@0,300;0,400;0,600;0,700;1,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/site.css">
</head>
<body class="${bodyClass}">
${header(current)}
<main id="main">
${body}
</main>
${footerHtml()}
<script src="/assets/js/site.js" defer></script>
</body>
</html>
`;
}
