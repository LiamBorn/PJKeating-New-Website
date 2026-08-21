/* ===========================================================================
   HOME, ABOUT, OUR STORY, LOCATIONS, CAREERS, CONTACT.
   =========================================================================== */
import { img, products, locations, milestones, stats, values, contact, site } from '../config.mjs';
import {
  billboard,
  breadcrumb,
  sectionHead,
  productCard,
  locationCard,
  ctaBand,
  featureList,
  icons,
} from '../components.mjs';

const crumbHome = { label: 'Home', href: '/' };

/* --- home ---------------------------------------------------------------- */
const home = {
  path: '/',
  title: 'Commercial Paving Materials & Services in Massachusetts | P.J. Keating',
  description: site.descriptionDefault,
  body: `
<section class="hero">
  <img class="hero-img" src="${img.hero}"
       alt="A P.J. Keating paving crew laying warm mix asphalt on a highway job."
       loading="eager" decoding="async" onerror="this.classList.add('is-missing')">
  <div class="hero-scrim"></div>
  <div class="wrap hero-inner">
    <p class="eyebrow is-light">${site.tagline} &mdash; since ${site.founded}</p>
    <h1 class="hero-title">The trusted name<br><span class="hero-title-em">for over 100 years</span></h1>
    <p class="hero-sub">Asphalt, aggregates, recycled products and construction services across
      Massachusetts and Central Rhode Island.</p>
    <div class="btn-row">
      <a class="btn btn-primary" href="/contact-us/">Request a Quote</a>
      <a class="btn btn-ghost" href="/products/">Explore products &amp; services</a>
    </div>
  </div>
  <div class="hero-values">
    <div class="wrap hero-values-inner">
      <span>Safety</span><span>Quality</span><span>Integrity</span>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead({
      eyebrow: 'Products &amp; Services',
      title: 'Everything your project is built on',
      body: 'P.J. Keating manufactures high-quality construction materials that are vital to the infrastructure throughout Massachusetts and Rhode Island — relied upon to perform to the highest standards and specifications.',
      center: true,
    })}
    <div class="p-grid">
      ${products.map(productCard).join('\n      ')}
    </div>
  </div>
</section>

<section class="section is-dark">
  <div class="wrap split">
    <div class="split-copy reveal">
      ${sectionHead({
        eyebrow: 'About P.J. Keating',
        title: 'A century of building stronger communities',
        body: 'Since 1923, our team has been dedicated to creating stronger communities through an unwavering commitment to safety, quality and integrity. Today P.J. Keating is the primary supplier of asphalt, aggregates, recycled products and construction services in Massachusetts and Central Rhode Island.',
      })}
      ${featureList([
        'Five locations across two states',
        'Four trap rock quarries and a full asphalt plant network',
        'Recycle operations at every location',
        'Part of CRH, the leading building materials business',
      ])}
      <a class="btn btn-primary" href="/about/our-story/">Read our story</a>
    </div>
    <div class="split-media reveal">
      <img src="${img.crew}" alt="A P.J. Keating crew at work on a Massachusetts paving job."
           loading="lazy" decoding="async" onerror="this.classList.add('is-missing')">
    </div>
  </div>
</section>

<section class="stats-band">
  <div class="wrap stats-inner">
    ${stats
      .map(
        /* The final figure is in the markup so the band still reads correctly
           with JavaScript off; the counter rewinds to zero before animating. */
        (s) => `<div class="stat">
        <span class="stat-value" data-count="${s.value}" data-suffix="${s.suffix}">${s.value}${s.suffix}</span>
        <span class="stat-label">${s.label}</span>
      </div>`
      )
      .join('\n    ')}
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead({
      eyebrow: 'Locations',
      title: 'Find the location closest to your job',
      body: 'Five plants — Lunenburg, Dracut, Acushnet and Rochester, Massachusetts, and Cranston, Rhode Island — supplying asphalt, aggregates and recycled products across two states.',
      center: true,
    })}
    <div class="loc-grid">
      ${locations.map(locationCard).join('\n      ')}
    </div>
  </div>
</section>

<section class="section is-tint">
  <div class="wrap split is-reverse">
    <div class="split-media reveal">
      <img src="${img.plant}" alt="A P.J. Keating asphalt plant, silos against the sky."
           loading="lazy" decoding="async" onerror="this.classList.add('is-missing')">
    </div>
    <div class="split-copy reveal">
      ${sectionHead({
        eyebrow: 'Careers',
        title: 'Rewarding careers, not just jobs',
        body: 'For over a century we have invested in our people. From seasonal crew roles to plant operations, quality control and engineering, a career at P.J. Keating comes with training, mentoring and a genuine path forward.',
      })}
      <a class="btn btn-primary" href="/careers/">See career opportunities</a>
    </div>
  </div>
</section>
${ctaBand()}`,
};

/* --- about --------------------------------------------------------------- */
const about = {
  path: '/about/',
  title: 'SAFETY. QUALITY. INTEGRITY. | P.J. Keating',
  description:
    'Safety, quality and integrity are the core values behind everything P.J. Keating produces and installs across Massachusetts and Rhode Island.',
  body: `
${billboard({
  eyebrow: 'About Us',
  title: 'Safety. Quality. Integrity.',
  sub: 'Three words that decide how every ton is made, every mat is laid and every commitment is kept.',
  image: img.crew,
  imageAlt: 'A P.J. Keating crew at work on a Massachusetts paving job.',
})}
${breadcrumb([crumbHome, { label: 'About Us' }])}

<section class="section">
  <div class="wrap">
    ${sectionHead({
      eyebrow: 'Our core values',
      title: 'What the trusted name is built on',
      body: 'Since 1923, our team has been dedicated to creating stronger communities. P.J. Keating is committed to delivering exceptional quality, service and value to our customers — and the values below are how we get there.',
      center: true,
    })}
    <div class="tri-grid">
      ${values
        .map(
          (v) => `<div class="tri-card reveal">
        <span class="tri-icon">${icons.check}</span>
        <h3>${v.title}</h3>
        <p>${v.body}</p>
      </div>`
        )
        .join('\n      ')}
    </div>
  </div>
</section>

<section class="section is-tint">
  <div class="wrap split">
    <div class="split-copy reveal">
      ${sectionHead({
        eyebrow: 'Part of CRH',
        title: 'Local crews, global backing',
        body: 'P.J. Keating is part of CRH&rsquo;s Americas Materials division. That means the material, the plants and the people are local to Massachusetts and Rhode Island, while the standards, safety programmes and technical resources behind them come from one of the world&rsquo;s leading building materials businesses.',
      })}
      ${featureList([
        'Local knowledge of MassDOT and RIDOT specifications',
        'Shared safety and environmental standards across the group',
        'Technical and quality resources beyond a regional producer',
        'A century of continuity in the same communities',
      ])}
      <a class="btn btn-primary" href="/about/our-story/">Our story since 1923</a>
    </div>
    <div class="split-media reveal">
      <img src="${img.quarry}" alt="A P.J. Keating quarry, the working face cut back in benches."
           loading="lazy" decoding="async" onerror="this.classList.add('is-missing')">
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead({
      eyebrow: 'Community',
      title: 'Long-term relationships, lasting impact',
      body: 'We work where we live. Our aim is a lasting, positive impact on the communities that host our quarries and plants — through local employment, responsible operations and support for the organisations that hold those communities together.',
      center: true,
    })}
  </div>
</section>
${ctaBand({
  title: 'Want to work with us?',
  body: 'Whether you need materials, a paving crew or a career, our team is ready to help.',
})}`,
};

/* --- our story ----------------------------------------------------------- */
const story = {
  path: '/about/our-story/',
  title: 'Our Story | P.J. Keating',
  description:
    'From a 1923 crushed stone producer to the leading asphalt paving provider in Massachusetts — the P.J. Keating story.',
  body: `
${billboard({
  eyebrow: 'Our Story',
  title: 'One hundred years in the making',
  sub: 'Since 1923, P.J. Keating has been a leader in manufacturing construction earth products and providing expert installation of hot and warm mix asphalt.',
  image: img.plant,
  imageAlt: 'A P.J. Keating asphalt plant, silos against the sky.',
})}
${breadcrumb([crumbHome, { label: 'About Us', href: '/about/' }, { label: 'Our Story' }])}

<section class="section">
  <div class="wrap narrow">
    ${sectionHead({
      eyebrow: 'A century of building',
      title: 'From crushed stone to the Commonwealth&rsquo;s roads',
      body: 'What began as a single crushed aggregate producer now runs five locations, four quarries and a network of asphalt plants across Massachusetts and Central Rhode Island — with recycling built into every one of them.',
    })}
  </div>
  <div class="wrap">
    <ol class="timeline">
      ${milestones
        .map(
          (m) => `<li class="tl-item reveal">
        <span class="tl-year">${m.year}</span>
        <div class="tl-body">
          <h3>${m.title}</h3>
          <p>${m.body}</p>
        </div>
      </li>`
        )
        .join('\n      ')}
    </ol>
  </div>
</section>

<section class="section is-dark">
  <div class="wrap split">
    <div class="split-media reveal">
      <img src="${img.paving}" alt="A P.J. Keating paving crew placing a mat."
           loading="lazy" decoding="async" onerror="this.classList.add('is-missing')">
    </div>
    <div class="split-copy reveal">
      ${sectionHead({
        eyebrow: 'The next hundred',
        title: 'Still the trusted name',
        body: 'The equipment has changed — mills, warm mix, recycled binder, certified quality labs. The reason customers call has not. We do what we say we will do, and we build things meant to last.',
      })}
      <a class="btn btn-primary" href="/careers/">Build your career with us</a>
    </div>
  </div>
</section>
${ctaBand()}`,
};

/* --- locations ----------------------------------------------------------- */
const locationsPage = {
  path: '/locations/',
  title: 'Locations | P.J. Keating',
  description:
    'P.J. Keating locations in Lunenburg, Dracut, Acushnet and Rochester, Massachusetts, and Cranston, Rhode Island.',
  body: `
${billboard({
  eyebrow: 'Locations',
  title: 'Five locations, two states',
  sub: 'Quarries, asphalt plants and recycle operations positioned to keep haul times short and mix hot.',
  image: img.quarry,
  imageAlt: 'A P.J. Keating quarry, the working face cut back in benches.',
  cta: 'Request a Quote',
  ctaHref: '/contact-us/',
})}
${breadcrumb([crumbHome, { label: 'Locations' }])}

<section class="section">
  <div class="wrap">
    ${sectionHead({
      eyebrow: 'Find us',
      title: 'The location closest to your job',
      body: 'We have incorporated recycle operations at each of our locations — Lunenburg, Acushnet, Dracut and Rochester, Massachusetts, and Cranston, Rhode Island. Call ahead to confirm hours, product availability and scale times.',
      center: true,
    })}
    <div class="loc-grid is-wide">
      ${locations.map(locationCard).join('\n      ')}
    </div>
  </div>
</section>

<section class="section is-tint">
  <div class="wrap narrow">
    ${sectionHead({
      eyebrow: 'Before you arrive',
      title: 'Ordering and pickup',
    })}
    ${featureList([
      'Call the plant to confirm product availability and scale hours',
      'Have your project specification and required gradation ready',
      'Recycled material is accepted at every location — confirm accepted types first',
      'For delivery, our sales team will schedule trucking to your site',
    ])}
    <div class="btn-row">
      <a class="btn btn-primary" href="/contact-us/">Contact sales</a>
      <a class="btn btn-outline" href="${contact.salesPhoneHref}">Call ${contact.salesPhone}</a>
    </div>
  </div>
</section>
${ctaBand({ title: 'Not sure which location to call?', body: 'Tell us where the job is and we will point you at the right plant.' })}`,
};

/* --- careers ------------------------------------------------------------- */
const careers = {
  path: '/careers/',
  title: 'Career Opportunity | P.J. Keating',
  description:
    'Careers at P.J. Keating — crew, plant, quality, engineering and internship opportunities across Massachusetts and Rhode Island.',
  body: `
${billboard({
  eyebrow: 'Careers',
  title: 'Rewarding careers, not just jobs',
  sub: 'For over a century we have invested in our people — recruiting for careers with training, mentoring and a genuine path forward.',
  image: img.crew,
  imageAlt: 'A P.J. Keating crew at work.',
  cta: 'Get in touch',
  ctaHref: '/contact-us/',
})}
${breadcrumb([crumbHome, { label: 'Careers' }])}

<section class="section">
  <div class="wrap">
    ${sectionHead({
      eyebrow: 'Why P.J. Keating',
      title: 'A place where people stay',
      body: 'Our people are the reason the name has been trusted for a hundred years. We hire for the long term and we promote from within.',
      center: true,
    })}
    <div class="tri-grid">
      <div class="tri-card reveal"><span class="tri-icon">${icons.check}</span>
        <h3>Safety first, always</h3>
        <p>Every role starts with training and a culture where stopping work over a safety concern is expected, not tolerated.</p></div>
      <div class="tri-card reveal"><span class="tri-icon">${icons.services}</span>
        <h3>Learn the trade properly</h3>
        <p>Crew, plant, laboratory, transportation and engineering roles, with specialists in the field mentoring as you go.</p></div>
      <div class="tri-card reveal"><span class="tri-icon">${icons.pin}</span>
        <h3>Work close to home</h3>
        <p>Five locations across Massachusetts and Central Rhode Island — the work is local and so is the crew.</p></div>
    </div>
  </div>
</section>

<section class="section is-tint">
  <div class="wrap split">
    <div class="split-copy reveal">
      ${sectionHead({
        eyebrow: 'Internships',
        title: 'Hands-on from day one',
        body: 'Our internship program offers hands-on learning experience and career growth from day one. Each intern is mentored by team members who are specialists in their field, on real projects with real deadlines.',
      })}
      ${featureList([
        'Field, plant, quality control and estimating placements',
        'Mentoring from specialists in each discipline',
        'Real project work, not shadowing',
        'A route into full-time roles after graduation',
      ])}
      <a class="btn btn-primary" href="${contact.careersPortal}">View openings</a>
    </div>
    <div class="split-media reveal">
      <img src="${img.paving}" alt="A paving crew working behind the paver."
           loading="lazy" decoding="async" onerror="this.classList.add('is-missing')">
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap narrow">
    ${sectionHead({ eyebrow: 'Roles we hire for', title: 'Where you might fit' })}
    <div class="chip-grid">
      ${[
        'Paving crew',
        'Milling crew',
        'Equipment operators',
        'CDL drivers',
        'Plant operators',
        'Quality control technicians',
        'Mechanics &amp; welders',
        'Estimators',
        'Project managers',
        'Safety',
        'Dispatch &amp; scales',
        'Interns',
      ]
        .map((r) => `<span class="chip">${r}</span>`)
        .join('\n      ')}
    </div>
  </div>
</section>
${ctaBand({
  title: 'Ready to apply?',
  body: 'Send us your details and our team will get back to you about current openings.',
  primary: { label: 'Contact us', href: '/contact-us/' },
})}`,
};

/* --- contact ------------------------------------------------------------- */
const contactPage = {
  path: '/contact-us/',
  title: 'Contact Us | P.J. Keating',
  description:
    'Contact P.J. Keating for asphalt, aggregates, recycled products, paving services and careers. Sales: 978-582-5200.',
  body: `
${billboard({
  eyebrow: 'Contact',
  title: 'Let us help you',
  sub: 'Starting a new project, or have questions about our products, services and career opportunities? Our team is ready.',
  image: img.plant,
  imageAlt: 'A P.J. Keating asphalt plant, silos against the sky.',
})}
${breadcrumb([crumbHome, { label: 'Contact Us' }])}

<section class="section">
  <div class="wrap contact-layout">
    <div class="contact-form-wrap reveal">
      ${sectionHead({ eyebrow: 'Request a quote', title: 'Tell us about your project' })}
      <form class="contact-form" id="quote-form" novalidate>
        <div class="field-row">
          <p class="field"><label for="f-first">First name *</label>
            <input id="f-first" name="first" type="text" autocomplete="given-name" required></p>
          <p class="field"><label for="f-last">Last name *</label>
            <input id="f-last" name="last" type="text" autocomplete="family-name" required></p>
        </div>
        <div class="field-row">
          <p class="field"><label for="f-email">Email *</label>
            <input id="f-email" name="email" type="email" autocomplete="email" required></p>
          <p class="field"><label for="f-phone">Phone</label>
            <input id="f-phone" name="phone" type="tel" autocomplete="tel"></p>
        </div>
        <div class="field-row">
          <p class="field"><label for="f-company">Company</label>
            <input id="f-company" name="company" type="text" autocomplete="organization"></p>
          <p class="field"><label for="f-topic">I am enquiring about *</label>
            <select id="f-topic" name="topic" required>
              <option value="">Please choose&hellip;</option>
              <option>Aggregates</option>
              <option>Asphalt</option>
              <option>Recycled products</option>
              <option>Construction services</option>
              <option>Trucking</option>
              <option>Careers</option>
              <option>Something else</option>
            </select></p>
        </div>
        <p class="field"><label for="f-location">Nearest location</label>
          <select id="f-location" name="location">
            <option value="">No preference</option>
            ${locations.map((l) => `<option>${l.name}, ${l.state}</option>`).join('\n            ')}
          </select></p>
        <p class="field"><label for="f-message">How can we help? *</label>
          <textarea id="f-message" name="message" rows="5" required></textarea></p>
        <p class="form-note">Fields marked * are required. This form is a front-end demonstration —
          connect it to your CRM endpoint before go-live.</p>
        <button class="btn btn-primary" type="submit">Send enquiry</button>
        <p class="form-status" id="form-status" role="status" aria-live="polite"></p>
      </form>
    </div>

    <aside class="contact-aside reveal">
      <div class="contact-card">
        <h2>Sales</h2>
        <p class="contact-big"><a href="${contact.salesPhoneHref}">${contact.salesPhone}</a></p>
        <p><a class="inline-link" href="${contact.tollFreeHref}">Toll free ${contact.tollFree}</a></p>
      </div>
      <div class="contact-card">
        <h2>Corporate office</h2>
        <address>
          ${contact.hq.street}<br>
          ${contact.hq.city}, ${contact.hq.state} ${contact.hq.zip}
        </address>
      </div>
      <div class="contact-card">
        <h2>PJK Trucking</h2>
        <p>Owner-operators: request an application and return it to the transportation department.</p>
        <p><a class="inline-link" href="mailto:${contact.truckingEmail}">${contact.truckingEmail}</a></p>
      </div>
      <div class="contact-card">
        <h2>Locations</h2>
        <ul class="plain-list">
          ${locations
            .map((l) => `<li><a class="inline-link" href="/locations/">${l.name}, ${l.state}</a></li>`)
            .join('\n          ')}
        </ul>
      </div>
    </aside>
  </div>
</section>`,
};

export default [home, about, story, locationsPage, careers, contactPage];
