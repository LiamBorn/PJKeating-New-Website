/* ===========================================================================
   PRODUCTS & SERVICES pages.
   =========================================================================== */
import { img, products, contact } from '../config.mjs';
import {
  billboard,
  breadcrumb,
  sectionHead,
  productCard,
  ctaBand,
  specTable,
  featureList,
  icons,
} from '../components.mjs';

const crumbProducts = { label: 'Products &amp; Services', href: '/products/' };
const crumbHome = { label: 'Home', href: '/' };

/* --- index --------------------------------------------------------------- */
const index = {
  path: '/products/',
  title: 'High-Quality Construction Materials for Paving Projects | P.J. Keating',
  description:
    'Aggregates, asphalt, recycled products and construction services from P.J. Keating — supplying Massachusetts and Central Rhode Island since 1923.',
  body: `
${billboard({
  eyebrow: 'Products &amp; Services',
  title: 'Materials the region is built on',
  sub: 'P.J. Keating manufactures high-quality construction materials that are vital to the infrastructure of Massachusetts and Rhode Island — and installs them with our own crews.',
  image: img.quarry,
  imageAlt: 'A P.J. Keating trap rock quarry, the working face cut back in benches.',
  cta: 'Request a Quote',
  ctaHref: '/contact-us/',
})}
${breadcrumb([crumbHome, { label: 'Products &amp; Services' }])}

<section class="section">
  <div class="wrap">
    ${sectionHead({
      eyebrow: 'What we supply',
      title: 'Four ways we support your project',
      body: 'Every product leaves our plants tested to MassDOT and RIDOT specifications, from a network of five locations across two states.',
      center: true,
    })}
    <div class="p-grid">
      ${products.map(productCard).join('\n      ')}
    </div>
  </div>
</section>

<section class="section is-tint">
  <div class="wrap split">
    <div class="split-media reveal">
      <img src="${img.crew}" alt="A P.J. Keating crew at work on a Massachusetts paving job."
           loading="lazy" decoding="async" onerror="this.classList.add('is-missing')">
    </div>
    <div class="split-copy reveal">
      ${sectionHead({
        eyebrow: 'Quality control',
        title: 'Tested continually, not occasionally',
        body: 'Our certified quality control technicians sample and test product mixes for strength, durability and uniformity throughout the production day.',
      })}
      ${featureList([
        'Plants approved to MassDOT and RIDOT specifications',
        'Warm mix asphalt produced with less energy and less oil',
        'Gradations documented on published product data sheets',
        'Recycled content engineered into the mix, not added to it',
      ])}
      <a class="btn btn-primary" href="/resources/product-data-sheets/">View product data sheets</a>
    </div>
  </div>
</section>
${ctaBand()}`,
};

/* --- aggregates ---------------------------------------------------------- */
const aggregates = {
  path: '/products/crushed-stone-base-materials/',
  title: 'Premium Crushed Stone and Aggregate Materials | P.J. Keating',
  description:
    'Crushed stone, sand, gravel and dense graded base from four P.J. Keating trap rock quarries in Massachusetts and Rhode Island.',
  body: `
${billboard({
  eyebrow: 'Aggregates',
  title: 'Crushed stone with a hard-rock reputation',
  sub: 'Four trap rock quarries — Lunenburg, Dracut and Acushnet, Massachusetts, and Cranston, Rhode Island — producing aggregate for foundations, base, drainage and surface courses.',
  image: img.quarry,
  imageAlt: 'The benched working face of a trap rock quarry.',
  cta: 'Request a Quote',
  ctaHref: '/contact-us/',
})}
${breadcrumb([crumbHome, crumbProducts, { label: 'Aggregates' }])}

<section class="section">
  <div class="wrap split">
    <div class="split-copy reveal">
      ${sectionHead({
        eyebrow: 'Aggregates',
        title: 'A full range of sizes, from one hard source',
        body: 'P.J. Keating offers a wide range of high-quality aggregate materials suitable for any construction project. Sand, gravel and crushed stone are conveniently located across Massachusetts and Rhode Island, and every location holds to the same strict quality guidelines so material meets the stringent specifications your project is written to.',
      })}
      ${featureList([
        'Trap rock — dense, durable and highly skid resistant',
        'Dense graded base and sub-base for roadway structure',
        'Drainage stone and rip rap for water management',
        'Screened sands and manufactured fines',
        'Loaded and weighed on certified scales at every plant',
      ])}
    </div>
    <div class="split-media reveal">
      <img src="${img.plant}" alt="Stockpiles and silos at a P.J. Keating plant."
           loading="lazy" decoding="async" onerror="this.classList.add('is-missing')">
    </div>
  </div>
</section>

<section class="section is-tint">
  <div class="wrap">
    ${sectionHead({
      eyebrow: 'Typical products',
      title: 'Common gradations and where they are used',
      body: 'Availability varies by location. Confirm current stock and gradations with the plant before you order.',
    })}
    ${specTable(
      'Representative P.J. Keating aggregate products and typical applications',
      ['Product', 'Typical size', 'Common application'],
      [
        ['3/8" Crushed Stone', '3/8 in.', 'Surface course mixes, pipe bedding, walkways'],
        ['3/4" Crushed Stone', '3/4 in.', 'Drainage, base course mixes, driveways'],
        ['1-1/2" Crushed Stone', '1-1/2 in.', 'Sub-base, drainage blankets, heavy fill'],
        ['Dense Graded Base', '3/4 in. minus', 'Roadway and parking lot base'],
        ['Processed Gravel', '1-1/2 in. minus', 'Sub-base and structural fill'],
        ['Screened Sand', 'Fine', 'Bedding, backfill and mix component'],
        ['Rip Rap', '6&ndash;24 in.', 'Slope protection and erosion control'],
      ]
    )}
    <div class="btn-row">
      <a class="btn btn-primary" href="/resources/materials-calculators/">Estimate your tonnage</a>
      <a class="btn btn-outline" href="/locations/">Find your nearest quarry</a>
    </div>
  </div>
</section>
${ctaBand({
  title: 'Need aggregate on site this week?',
  body: 'Our sales team will confirm gradation, availability and delivery from the location closest to your job.',
})}`,
};

/* --- asphalt ------------------------------------------------------------- */
const asphalt = {
  path: '/products/asphalt/',
  title: 'Superior Hot Mix Asphalt Solutions for Paving Projects | P.J. Keating',
  description:
    'MassDOT and RIDOT approved hot mix and warm mix asphalt from P.J. Keating plants across Massachusetts and Central Rhode Island.',
  body: `
${billboard({
  eyebrow: 'Asphalt',
  title: 'Hot mix and warm mix, made to spec',
  sub: 'P.J. Keating asphalt plants meet the specifications and approvals of MassDOT and RIDOT, and produce warm mix asphalt using less energy and less oil.',
  image: img.paving,
  imageAlt: 'A paving crew laying warm mix asphalt behind a paver.',
  cta: 'Request a Quote',
  ctaHref: '/contact-us/',
})}
${breadcrumb([crumbHome, crumbProducts, { label: 'Asphalt' }])}

<section class="section">
  <div class="wrap split">
    <div class="split-media reveal">
      <img src="${img.hero}" alt="A P.J. Keating paving crew laying warm mix asphalt on a highway job."
           loading="lazy" decoding="async" onerror="this.classList.add('is-missing')">
    </div>
    <div class="split-copy reveal">
      ${sectionHead({
        eyebrow: 'Asphalt',
        title: 'Premium mixes for every course',
        body: 'From heavy-duty interstate mixes to fine surface courses for municipal streets and commercial lots, our mixes are designed for the traffic they will carry and tested continually by certified quality control technicians for strength, durability and uniformity.',
      })}
      ${featureList([
        'Warm mix asphalt — lower production temperatures, longer haul windows',
        'Binder, base and surface course mixes',
        'State-approved job mix formulas for public work',
        'Recycled asphalt pavement engineered into the mix design',
        'Plants positioned to keep mix hot and haul times short',
      ])}
      <a class="btn btn-primary" href="/products/construction-services/">See our paving crews</a>
    </div>
  </div>
</section>

<section class="section is-tint">
  <div class="wrap">
    ${sectionHead({
      eyebrow: 'Why warm mix',
      title: 'The same durability, produced with less',
      center: true,
    })}
    <div class="tri-grid">
      <div class="tri-card reveal"><span class="tri-icon">${icons.asphalt}</span>
        <h3>Lower temperatures</h3>
        <p>Warm mix is produced and placed at reduced temperatures, cutting the energy and oil burned to make every ton.</p></div>
      <div class="tri-card reveal"><span class="tri-icon">${icons.check}</span>
        <h3>Longer working window</h3>
        <p>Cooler mix stays workable further from the plant, which widens haul distances and extends the paving season.</p></div>
      <div class="tri-card reveal"><span class="tri-icon">${icons.recycle}</span>
        <h3>Cleaner job sites</h3>
        <p>Reduced temperatures mean fewer emissions and fumes for the crews on the mat and the neighbours next to it.</p></div>
    </div>
  </div>
</section>
${ctaBand({
  title: 'Scheduling a paving job?',
  body: 'Tell us the mix, the tonnage and the dates. We will confirm the plant, the price and the delivery window.',
})}`,
};

/* --- recycle ------------------------------------------------------------- */
const recycle = {
  path: '/products/recycle/',
  title: 'High-Quality Recycled Products for Construction | P.J. Keating',
  description:
    'Recycled asphalt pavement, recycled asphalt shingles and crushed concrete from P.J. Keating recycling operations at all five locations.',
  body: `
${billboard({
  eyebrow: 'Recycled Products',
  title: 'Yesterday&rsquo;s roadway, back in the mix',
  sub: 'Recycle operations run at every one of our locations — Lunenburg, Acushnet, Dracut and Rochester, Massachusetts, and Cranston, Rhode Island.',
  image: img.plant,
  imageAlt: 'An asphalt plant with recycling silos against the sky.',
  cta: 'Request a Quote',
  ctaHref: '/contact-us/',
})}
${breadcrumb([crumbHome, crumbProducts, { label: 'Recycled Products' }])}

<section class="section">
  <div class="wrap split">
    <div class="split-copy reveal">
      ${sectionHead({
        eyebrow: 'Recycled Products',
        title: 'Strength and sustainability in one base',
        body: 'Our recycled blend combines reclaimed asphalt pavement and recycled asphalt shingles for enhanced durability and real environmental benefit. Crushed concrete provides a reliable, sustainable alternative for construction, ensuring strength and longevity on every project.',
      })}
      ${featureList([
        'RAP — reclaimed asphalt pavement, milled and processed on site',
        'RAS — recycled asphalt shingles, adding binder back to the blend',
        'Crushed concrete for base, fill and sub-base',
        'Material accepted for recycling at all five locations',
        'Diverts millings and demolition material from landfill',
      ])}
    </div>
    <div class="split-media reveal">
      <img src="${img.milling}" alt="Tandem milling machines resurfacing an airport apron."
           loading="lazy" decoding="async" onerror="this.classList.add('is-missing')">
    </div>
  </div>
</section>

<section class="section is-tint">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'How it works', title: 'A closed loop, two states wide', center: true })}
    <ol class="steps">
      <li class="reveal"><span class="step-n">1</span><h3>We mill it</h3>
        <p>Our milling crews remove worn pavement from interstates, state routes and local roads, and haul it away as part of the job.</p></li>
      <li class="reveal"><span class="step-n">2</span><h3>We process it</h3>
        <p>Millings, shingles and demolition concrete are crushed and screened at our recycle operations into consistent, specified sizes.</p></li>
      <li class="reveal"><span class="step-n">3</span><h3>We put it back to work</h3>
        <p>Processed material returns as recycled base products or as engineered content in new asphalt mixes.</p></li>
    </ol>
  </div>
</section>
${ctaBand({
  title: 'Have material to recycle?',
  body: 'Call the plant nearest your job to confirm accepted materials, hours and tipping arrangements.',
  primary: { label: 'Find a location', href: '/locations/' },
})}`,
};

/* --- construction services ----------------------------------------------- */
const services = {
  path: '/products/construction-services/',
  title: 'Construction Services | P.J. Keating',
  description:
    'Commercial paving, milling and trucking services from one of the premier paving contractors in Massachusetts and Rhode Island.',
  body: `
${billboard({
  eyebrow: 'Construction Services',
  title: 'One of the premier paving contractors in the region',
  sub: 'P.J. Keating is one of the premier commercial paving contractors in Massachusetts and Rhode Island, with our own crews, our own mills and our own trucks.',
  image: img.milling,
  imageAlt: 'Tandem milling machines resurfacing an airport apron.',
  cta: 'Talk to our team',
  ctaHref: '/contact-us/',
})}
${breadcrumb([crumbHome, crumbProducts, { label: 'Construction Services' }])}

<section class="section">
  <div class="wrap split">
    <div class="split-media reveal">
      <img src="${img.paving}" alt="A P.J. Keating paving crew placing a mat."
           loading="lazy" decoding="async" onerror="this.classList.add('is-missing')">
    </div>
    <div class="split-copy reveal">
      ${sectionHead({
        eyebrow: 'Paving',
        title: 'Highways, streets and commercial lots',
        body: 'Our specialized paving, milling and transportation services are essential in creating and maintaining the roadways that connect people, businesses and industries — from interstate resurfacing down to a single commercial parking lot.',
      })}
      ${featureList([
        'Interstate, state and municipal roadway paving',
        'Commercial and industrial parking lots',
        'Airport aprons, taxiways and heavy-duty pavements',
        'Material supplied from our own plants, on our own schedule',
      ])}
    </div>
  </div>
</section>

<section class="section is-tint">
  <div class="wrap split is-reverse">
    <div class="split-media reveal">
      <img src="${img.crew}" alt="A milling crew and support equipment on a highway job."
           loading="lazy" decoding="async" onerror="this.classList.add('is-missing')">
    </div>
    <div class="split-copy reveal">
      ${sectionHead({
        eyebrow: 'Milling',
        title: 'Two full milling crews, fully supported',
        body: 'P.J. Keating operates two full milling crews equipped with state-of-the-art mills, as well as trimmers, sweepers, brooms and water trucks, working on interstate highways and state and local roadways. We offer full-service pricing that includes trucking and removal of all milled material.',
      })}
      ${featureList([
        'Full-depth and surface milling to profile',
        'Trimmers, sweepers, brooms and water trucks in support',
        'Full-service pricing including trucking and removal',
        'Milled material recycled through our own operations',
      ])}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap split">
    <div class="split-copy reveal">
      ${sectionHead({
        eyebrow: 'PJK Trucking',
        title: 'Transportation that keeps the mat moving',
        body: `Our transportation group moves material between our plants and your job so paving stays continuous. Owner-operators interested in hauling for P.J. Keating can request a PJK Trucking Application and return it to the transportation department at <a class="inline-link" href="mailto:${contact.truckingEmail}">${contact.truckingEmail}</a>.`,
      })}
      <a class="btn btn-primary" href="mailto:${contact.truckingEmail}?subject=PJK%20Trucking%20Application">Email the transportation department</a>
    </div>
    <div class="split-media reveal">
      <img src="${img.hero}" alt="Trucks delivering asphalt to a highway paving operation."
           loading="lazy" decoding="async" onerror="this.classList.add('is-missing')">
    </div>
  </div>
</section>
${ctaBand({
  title: 'Put a P.J. Keating crew on your job',
  body: 'Paving, milling and trucking across Massachusetts and Central Rhode Island — with material from our own plants.',
})}`,
};

export default [index, aggregates, asphalt, recycle, services];
