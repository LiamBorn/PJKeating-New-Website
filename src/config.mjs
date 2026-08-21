/* ===========================================================================
   SITE CONFIG — every string, link, colour and asset the site uses.
   Edit here; `npm run build` (or `node build.mjs`) regenerates every page.
   =========================================================================== */

export const site = {
  name: 'P.J. Keating',
  legalName: 'P.J. Keating Company',
  tagline: 'A CRH Company',
  founded: 1923,
  descriptionDefault:
    'P.J. Keating is a primary supplier of asphalt, aggregates, recycled products and construction services across Massachusetts and Central Rhode Island. A CRH Company, since 1923.',
  /* Set this to the deployed origin before publishing — used for canonical +
     Open Graph tags only. */
  origin: 'https://www.pjkeating.com',
};

/* --------------------------------------------------------------------------
   BRAND — sampled from pjkeating.com.
   -------------------------------------------------------------------------- */
export const brand = {
  red: '#cf3931',
  redDeep: '#da2128',
  redDark: '#a72a24',
  ink: '#232e3a',
  inkDeep: '#182029',
  grey: '#555b60',
  mist: '#d8d9d9',
  sand: '#f4f4f2',
};

/* --------------------------------------------------------------------------
   CONTACT
   -------------------------------------------------------------------------- */
export const contact = {
  salesPhone: '978-582-5200',
  salesPhoneHref: 'tel:+19785825200',
  tollFree: '800-441-4119',
  tollFreeHref: 'tel:+18004414119',
  hq: {
    street: '998 Reservoir Road',
    city: 'Lunenburg',
    state: 'MA',
    zip: '01462',
  },
  truckingEmail: 'bwalker@pjkeating.com',
  /* TODO: replace with the live CRH Americas applicant-tracking URL. */
  careersPortal: '/careers/',
};

/* --------------------------------------------------------------------------
   ASSETS — served from the P.J. Keating HubSpot CDN.
   -------------------------------------------------------------------------- */
const HUB = 'https://www.pjkeating.com/hubfs';
export const img = {
  logo: `${HUB}/assets/images/logos/pj-keating-logo-small.png`,
  hero: `${HUB}/assets/images/billboard/homepage-header.jpg`,
  crew: `${HUB}/513A0192.jpg`,
  paving: `${HUB}/513A0934.jpg`,
  milling: `${HUB}/Tandem%20Milling%20Worcester%20Airport.gif`,
  quarry: `${HUB}/assets/images/billboard/quarry-location-billboard.jpg`,
  plant: `${HUB}/assets/images/billboard/our-sotry.jpg`,
};

/* --------------------------------------------------------------------------
   NAVIGATION — top-level items, with dropdown children where the live site
   has them. `href` values are root-relative so the site works from any host.
   -------------------------------------------------------------------------- */
export const nav = [
  {
    label: 'Products &amp; Services',
    href: '/products/',
    children: [
      { label: 'Aggregates', href: '/products/crushed-stone-base-materials/', desc: 'Crushed stone, sand &amp; gravel' },
      { label: 'Asphalt', href: '/products/asphalt/', desc: 'Hot mix and warm mix' },
      { label: 'Recycled Products', href: '/products/recycle/', desc: 'RAP, RAS and crushed concrete' },
      { label: 'Construction Services', href: '/products/construction-services/', desc: 'Paving, milling and trucking' },
    ],
  },
  { label: 'Locations', href: '/locations/' },
  {
    label: 'About',
    href: '/about/',
    children: [
      { label: 'Safety. Quality. Integrity.', href: '/about/', desc: 'Our core values' },
      { label: 'Our Story', href: '/about/our-story/', desc: 'A century of building' },
    ],
  },
  {
    label: 'Resources',
    href: '/resources/',
    children: [
      { label: 'Materials Calculators', href: '/resources/materials-calculators/', desc: 'Estimate tonnage' },
      { label: 'Product Data Sheets', href: '/resources/product-data-sheets/', desc: 'Gradations and specs' },
    ],
  },
  { label: 'Careers', href: '/careers/' },
];

export const navCta = { label: 'Contact Us', href: '/contact-us/' };

/* --------------------------------------------------------------------------
   PRODUCTS — the four category cards used on the home and products pages.
   -------------------------------------------------------------------------- */
export const products = [
  {
    key: 'aggregates',
    title: 'Aggregates',
    href: '/products/crushed-stone-base-materials/',
    image: img.quarry,
    imageAlt: 'A P.J. Keating trap rock quarry, the working face cut back in benches.',
    blurb:
      'Robust crushed stone aggregates for strong and durable construction foundations.',
    icon: 'aggregate',
  },
  {
    key: 'asphalt',
    title: 'Asphalt',
    href: '/products/asphalt/',
    image: img.paving,
    imageAlt: 'A paving crew laying warm mix asphalt behind a paver.',
    blurb:
      'Premium warm mix asphalt solutions that deliver resilient, enduring surfaces for all paving projects.',
    icon: 'asphalt',
  },
  {
    key: 'recycle',
    title: 'Recycled Products',
    href: '/products/recycle/',
    image: img.plant,
    imageAlt: 'An asphalt plant with recycling silos against the sky.',
    blurb:
      'A strong, eco-friendly base combining recycled asphalt pavement, recycled asphalt shingles and crushed concrete.',
    icon: 'recycle',
  },
  {
    key: 'services',
    title: 'Construction Services',
    href: '/products/construction-services/',
    image: img.milling,
    imageAlt: 'Tandem milling machines resurfacing an airport apron.',
    blurb:
      'Specialized paving, milling and transportation services that create and maintain the roadways connecting people and businesses.',
    icon: 'services',
  },
];

/* --------------------------------------------------------------------------
   LOCATIONS
   NOTE: every street address below is a verified public address except
   Rochester, MA — the live site lists the facility but the street address was
   not verifiable at build time. Fill in `street`/`zip` there when confirmed.
   -------------------------------------------------------------------------- */
export const locations = [
  {
    name: 'Lunenburg',
    state: 'MA',
    hq: true,
    street: '998 Reservoir Road',
    city: 'Lunenburg',
    zip: '01462',
    phone: '978-582-5200',
    phoneHref: 'tel:+19785825200',
    facilities: ['Corporate headquarters', 'Trap rock quarry', 'Asphalt plant', 'Recycling'],
  },
  {
    name: 'Dracut',
    state: 'MA',
    street: '2140 Bridge Street',
    city: 'Dracut',
    zip: '01826',
    phone: '978-582-5200',
    phoneHref: 'tel:+19785825200',
    facilities: ['Trap rock quarry', 'Asphalt plant', 'Recycling'],
  },
  {
    name: 'Acushnet',
    state: 'MA',
    street: '72 South Main Street',
    city: 'Acushnet',
    zip: '02743',
    phone: '978-582-5200',
    phoneHref: 'tel:+19785825200',
    facilities: ['Trap rock quarry', 'Asphalt plant', 'Recycling'],
  },
  {
    name: 'Rochester',
    state: 'MA',
    street: '',
    city: 'Rochester',
    zip: '',
    phone: '978-582-5200',
    phoneHref: 'tel:+19785825200',
    facilities: ['Asphalt plant', 'Recycling'],
  },
  {
    name: 'Cranston',
    state: 'RI',
    street: '875 Phenix Avenue',
    city: 'Cranston',
    zip: '02921',
    phone: '978-582-5200',
    phoneHref: 'tel:+19785825200',
    facilities: ['Trap rock quarry', 'Asphalt plant', 'Recycling'],
  },
];

/* --------------------------------------------------------------------------
   COMPANY MILESTONES — Our Story timeline.
   -------------------------------------------------------------------------- */
export const milestones = [
  {
    year: '1923',
    title: 'Paul J. Keating starts the company',
    body: 'P.J. Keating opens its doors as a manufacturer of crushed aggregate products for the construction industry.',
  },
  {
    year: '1933',
    title: 'Sand and gravel processing',
    body: 'A sand and gravel processing plant begins operating off Route 2, near the Fitchburg–Lunenburg line.',
  },
  {
    year: '1937',
    title: 'A first for North Worcester County',
    body: 'The plant moves to Buttrick Avenue in Fitchburg — the first ready-mixed concrete plant built in North Worcester County.',
  },
  {
    year: '2016',
    title: 'Leading the Commonwealth',
    body: 'P.J. Keating becomes the leading producer and provider of asphalt paving in Massachusetts.',
  },
  {
    year: '2023',
    title: 'One hundred years',
    body: 'P.J. Keating turns 100 and celebrates a century of building stronger communities across Massachusetts and Rhode Island.',
  },
];

export const stats = [
  { value: 100, suffix: '+', label: 'Years in business' },
  { value: 5, suffix: '', label: 'Locations across MA &amp; RI' },
  { value: 4, suffix: '', label: 'Trap rock quarries' },
  { value: 2, suffix: '', label: 'Full milling crews' },
];

export const values = [
  {
    title: 'Safety',
    body: 'Nothing we produce is worth an injury. Safety leads every plan, every shift and every job — for our people, our customers and the travelling public.',
  },
  {
    title: 'Quality',
    body: 'Certified quality control technicians test our mixes continually for strength, durability and uniformity, to MassDOT and RIDOT specifications.',
  },
  {
    title: 'Integrity',
    body: 'We do what we say we will do. A century of repeat customers across two states is built on exactly that.',
  },
];

/* --------------------------------------------------------------------------
   FOOTER
   -------------------------------------------------------------------------- */
export const footer = {
  columns: [
    {
      title: 'Products &amp; Services',
      links: [
        { label: 'Aggregates', href: '/products/crushed-stone-base-materials/' },
        { label: 'Asphalt', href: '/products/asphalt/' },
        { label: 'Recycled Products', href: '/products/recycle/' },
        { label: 'Construction Services', href: '/products/construction-services/' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about/' },
        { label: 'Our Story', href: '/about/our-story/' },
        { label: 'Locations', href: '/locations/' },
        { label: 'Careers', href: '/careers/' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Materials Calculators', href: '/resources/materials-calculators/' },
        { label: 'Product Data Sheets', href: '/resources/product-data-sheets/' },
        { label: 'Contact Us', href: '/contact-us/' },
      ],
    },
  ],
};
