# P.J. Keating — website

A static, dependency-free rebuild of the P.J. Keating site: fourteen pages covering
every category on the live site, in the live site's brand colours, generated from one
set of source templates.

## Run it

```bash
node build.mjs          # regenerate every page
python3 -m http.server 8391   # then open http://localhost:8391
```

`npm run build` and `npm start` do the same two things.

## How it is put together

There is no framework and there are no dependencies. `build.mjs` wraps each page's body
in the shared shell and writes plain HTML to the repo root, so the output can be served
by GitHub Pages, S3, Netlify or any static host with no build step on their side.

```
src/config.mjs        brand colours, contact details, nav, locations, products, footer
src/layout.mjs        <head>, utility bar, header/nav, footer — the shared shell
src/components.mjs    billboards, cards, tables, CTA band, breadcrumbs, icons
src/pages/main.mjs        home, about, our story, locations, careers, contact
src/pages/products.mjs    products hub + aggregates, asphalt, recycle, services
src/pages/resources.mjs   resources hub, materials calculators, product data sheets
assets/css/site.css   the whole stylesheet
assets/js/site.js     nav, reveals, stat counters, calculators, form validation
build.mjs             the generator (also emits 404.html, sitemap.xml, robots.txt)
concept/index.html    the earlier single-page WebGL concept, kept for reference
```

**Edit `src/`, not the generated HTML** — the root-level `index.html` and the page
directories are build output and are overwritten on every run. `node build.mjs --clean`
removes the generated directories first.

The build fails loudly (exit 1) if any nav or footer link points at a page that was not
generated, so a broken internal link cannot ship silently.

## Pages

| URL | Page |
|---|---|
| `/` | Home |
| `/products/` | Products & Services hub |
| `/products/crushed-stone-base-materials/` | Aggregates |
| `/products/asphalt/` | Asphalt |
| `/products/recycle/` | Recycled Products |
| `/products/construction-services/` | Construction Services |
| `/locations/` | Locations |
| `/about/` | About — Safety. Quality. Integrity. |
| `/about/our-story/` | Our Story |
| `/careers/` | Careers |
| `/resources/` | Resources hub |
| `/resources/materials-calculators/` | Materials Calculators |
| `/resources/product-data-sheets/` | Product Data Sheets |
| `/contact-us/` | Contact Us |

Plus `404.html`, `sitemap.xml` and `robots.txt`.

## Brand

Sampled from the live site and set once, in `src/config.mjs` and the `:root` block of
`assets/css/site.css`:

| Token | Value | Used for |
|---|---|---|
| `--red` | `#cf3931` | Primary buttons, accents, the stats band, the CTA band |
| `--red-deep` | `#da2128` | The logo red |
| `--red-dark` | `#a72a24` | Button hover |
| `--ink` | `#232e3a` | Headings, dark sections |
| `--ink-deep` | `#182029` | Utility bar and footer |
| `--grey` | `#555b60` | Body copy |
| `--mist` | `#d8d9d9` | Borders, image placeholders |
| `--sand` | `#f4f4f2` | Tinted section backgrounds |

Type is Barlow Condensed for headings and UI (matching the site's condensed uppercase
headline treatment) over Source Sans 3 for body copy, both from Google Fonts, each with
a system fallback stack.

## Images and the logo

Photography and the wordmark are referenced from the P.J. Keating HubSpot CDN
(`www.pjkeating.com/hubfs/...`), listed in `img` in `src/config.mjs`. Every `<img>`
carries an `onerror` hook that hides the element if it fails to load; the header and
footer then fall back to a typographic **P.J. KEATING** wordmark, so a CDN outage
degrades rather than breaks the page. **Before go-live, copy those assets into
`assets/img/` and repoint `img` at the local copies** rather than hot-linking another
host.

## Things that need real endpoints before launch

These are marked in the source and are the only placeholders in the build:

- **Contact form** (`/contact-us/`) validates on the client and stops there. Point it at
  your CRM/form endpoint in `assets/js/site.js` (`quote-form` handler).
- **Careers link** — `contact.careersPortal` in `src/config.mjs` currently points back at
  `/careers/`. Set it to the CRH Americas applicant-tracking URL.
- **Rochester, MA street address** — `locations` in `src/config.mjs` has the facility and
  its services but no street address; it was the one address that could not be verified.
- **Product data sheets** are rendered as on-page tables of typical gradations and
  applications. If signed PDF data sheets should be downloadable, drop them in and link
  them from `src/pages/resources.mjs`.
- **`site.origin`** in `src/config.mjs` feeds the canonical and sitemap URLs. Set it to
  the domain you deploy to.

## Accessibility and behaviour notes

- Skip link, landmark regions, breadcrumbs, visible focus rings on a 3px red outline.
- The Products/About/Resources nav items are links, not buttons: hovering opens the
  panel on a pointer device and a click goes to the section page; on touch the first tap
  opens the panel and the second follows the link. Keyboard focus opens the panel via
  `:focus-within`.
- Reveal animations, the stat count-up and smooth scrolling all yield to
  `prefers-reduced-motion`.
- The materials calculators, the mobile drawer and the nav all work without JavaScript
  being decorative — the pages remain readable and navigable if `site.js` fails to load.
- A print stylesheet drops the chrome and the hero imagery.
