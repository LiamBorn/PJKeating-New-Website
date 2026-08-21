/* ===========================================================================
   RESOURCES — hub, materials calculators, product data sheets.
   =========================================================================== */
import { img } from '../config.mjs';
import {
  billboard,
  breadcrumb,
  sectionHead,
  ctaBand,
  specTable,
  icons,
} from '../components.mjs';

const crumbHome = { label: 'Home', href: '/' };
const crumbRes = { label: 'Resources', href: '/resources/' };

const hub = {
  path: '/resources/',
  title: 'Resources | P.J. Keating',
  description:
    'Materials calculators and product data sheets to help you specify and order P.J. Keating materials.',
  body: `
${billboard({
  eyebrow: 'Resources',
  title: 'Specify it, estimate it, order it',
  sub: 'Tools and technical documents for engineers, estimators and contractors working with our materials.',
  image: img.plant,
  imageAlt: 'A P.J. Keating asphalt plant, silos against the sky.',
})}
${breadcrumb([crumbHome, { label: 'Resources' }])}

<section class="section">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Tools', title: 'What you need before you order', center: true })}
    <div class="duo-grid">
      <a class="duo-card reveal" href="/resources/materials-calculators/">
        <span class="tri-icon">${icons.calc}</span>
        <h3>Materials Calculators</h3>
        <p>Work out the tonnage of asphalt or aggregate your area, depth and material density call for.</p>
        <span class="link-arrow">Open the calculators
          <svg width="16" height="10" viewBox="0 0 16 10" aria-hidden="true"><path d="M1 5h13M10 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
      </a>
      <a class="duo-card reveal" href="/resources/product-data-sheets/">
        <span class="tri-icon">${icons.doc}</span>
        <h3>Product Data Sheets</h3>
        <p>Gradations, typical applications and specification references for our aggregate and asphalt products.</p>
        <span class="link-arrow">View data sheets
          <svg width="16" height="10" viewBox="0 0 16 10" aria-hidden="true"><path d="M1 5h13M10 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
      </a>
    </div>
  </div>
</section>
${ctaBand({
  title: 'Need a specification checked?',
  body: 'Our quality control team can confirm which of our products meets the spec your project is written to.',
})}`,
};

const calculators = {
  path: '/resources/materials-calculators/',
  title: 'Materials Calculators | P.J. Keating',
  description:
    'Estimate asphalt and aggregate tonnage for your project area, depth and material density.',
  body: `
${billboard({
  eyebrow: 'Resources',
  title: 'Materials calculators',
  sub: 'Estimate the tonnage your job needs. Results are an estimate only — confirm quantities with our sales team before ordering.',
  image: img.paving,
  imageAlt: 'A paving crew placing a mat of warm mix asphalt.',
})}
${breadcrumb([crumbHome, crumbRes, { label: 'Materials Calculators' }])}

<section class="section">
  <div class="wrap calc-layout">

    <form class="calc-card reveal" id="calc-rect">
      <h2 class="calc-title">Rectangular area</h2>
      <p class="calc-sub">For lots, driveways, roadways and pads.</p>
      <div class="field-row">
        <p class="field"><label for="r-len">Length (feet)</label>
          <input id="r-len" type="number" min="0" step="any" value="100"></p>
        <p class="field"><label for="r-wid">Width (feet)</label>
          <input id="r-wid" type="number" min="0" step="any" value="24"></p>
      </div>
      <div class="field-row">
        <p class="field"><label for="r-depth">Depth (inches)</label>
          <input id="r-depth" type="number" min="0" step="any" value="3"></p>
        <p class="field"><label for="r-mat">Material</label>
          <select id="r-mat">
            <option value="145">Asphalt &mdash; 145 lb/ft&sup3;</option>
            <option value="150">Asphalt, dense binder &mdash; 150 lb/ft&sup3;</option>
            <option value="135">Crushed stone &mdash; 135 lb/ft&sup3;</option>
            <option value="140">Dense graded base &mdash; 140 lb/ft&sup3;</option>
            <option value="130">Processed gravel &mdash; 130 lb/ft&sup3;</option>
            <option value="125">Sand &mdash; 125 lb/ft&sup3;</option>
            <option value="custom">Custom density&hellip;</option>
          </select></p>
      </div>
      <p class="field is-hidden" id="r-custom-wrap"><label for="r-custom">Custom density (lb/ft&sup3;)</label>
        <input id="r-custom" type="number" min="1" step="any" value="145"></p>
      <output class="calc-out" id="r-out"></output>
    </form>

    <form class="calc-card reveal" id="calc-circ">
      <h2 class="calc-title">Circular area</h2>
      <p class="calc-sub">For cul-de-sacs, tanks pads and round patches.</p>
      <div class="field-row">
        <p class="field"><label for="c-dia">Diameter (feet)</label>
          <input id="c-dia" type="number" min="0" step="any" value="40"></p>
        <p class="field"><label for="c-depth">Depth (inches)</label>
          <input id="c-depth" type="number" min="0" step="any" value="3"></p>
      </div>
      <p class="field"><label for="c-mat">Material</label>
        <select id="c-mat">
          <option value="145">Asphalt &mdash; 145 lb/ft&sup3;</option>
          <option value="135">Crushed stone &mdash; 135 lb/ft&sup3;</option>
          <option value="140">Dense graded base &mdash; 140 lb/ft&sup3;</option>
          <option value="130">Processed gravel &mdash; 130 lb/ft&sup3;</option>
          <option value="125">Sand &mdash; 125 lb/ft&sup3;</option>
        </select></p>
      <output class="calc-out" id="c-out"></output>
    </form>

    <form class="calc-card reveal" id="calc-conv">
      <h2 class="calc-title">Volume to tons</h2>
      <p class="calc-sub">Already know your cubic yards? Convert them.</p>
      <div class="field-row">
        <p class="field"><label for="v-yards">Cubic yards</label>
          <input id="v-yards" type="number" min="0" step="any" value="50"></p>
        <p class="field"><label for="v-dens">Density (lb/ft&sup3;)</label>
          <input id="v-dens" type="number" min="1" step="any" value="145"></p>
      </div>
      <output class="calc-out" id="v-out"></output>
    </form>

  </div>

  <div class="wrap narrow">
    <div class="callout">
      <h2>How the estimate is made</h2>
      <p>Tons = area (ft&sup2;) &times; depth (ft) &times; density (lb/ft&sup3;) &divide; 2,000. Densities vary
        with gradation, moisture and compaction, so treat every result as a planning figure. For a firm
        quantity and price, talk to our sales team — they will confirm the mix, the density and the
        delivered tonnage for your job.</p>
      <a class="btn btn-primary" href="/contact-us/">Confirm with sales</a>
    </div>
  </div>
</section>
${ctaBand()}`,
};

const dataSheets = {
  path: '/resources/product-data-sheets/',
  title: 'Product Data Sheets | P.J. Keating',
  description:
    'Gradations, applications and specification references for P.J. Keating aggregate and asphalt products.',
  body: `
${billboard({
  eyebrow: 'Resources',
  title: 'Product data sheets',
  sub: 'Typical gradations, applications and specification references. Availability varies by location — confirm with the plant before you specify.',
  image: img.quarry,
  imageAlt: 'A P.J. Keating quarry, the working face cut back in benches.',
})}
${breadcrumb([crumbHome, crumbRes, { label: 'Product Data Sheets' }])}

<section class="section">
  <div class="wrap">
    ${sectionHead({
      eyebrow: 'Aggregates',
      title: 'Crushed stone, base and sand',
      body: 'Produced from trap rock at Lunenburg, Dracut and Acushnet, Massachusetts, and Cranston, Rhode Island.',
    })}
    ${specTable(
      'Typical aggregate products, sizes and applications',
      ['Product', 'Nominal size', 'Typical application', 'Typical density'],
      [
        ['3/8" Crushed Stone', '3/8 in.', 'Surface mixes, bedding, walkways', '135 lb/ft&sup3;'],
        ['3/4" Crushed Stone', '3/4 in.', 'Drainage, base mixes, driveways', '135 lb/ft&sup3;'],
        ['1-1/2" Crushed Stone', '1-1/2 in.', 'Sub-base, drainage blanket, fill', '135 lb/ft&sup3;'],
        ['Dense Graded Base', '3/4 in. minus', 'Roadway and lot base course', '140 lb/ft&sup3;'],
        ['Processed Gravel', '1-1/2 in. minus', 'Sub-base and structural fill', '130 lb/ft&sup3;'],
        ['Screened Sand', 'Fine', 'Bedding, backfill, mix component', '125 lb/ft&sup3;'],
        ['Rip Rap', '6&ndash;24 in.', 'Slope protection, erosion control', '&mdash;'],
      ]
    )}
  </div>
</section>

<section class="section is-tint">
  <div class="wrap">
    ${sectionHead({
      eyebrow: 'Asphalt',
      title: 'Mixes by course',
      body: 'All plants meet the specifications and approvals of MassDOT and RIDOT. Job mix formulas are issued per project.',
    })}
    ${specTable(
      'Typical asphalt mixes by course',
      ['Course', 'Typical use', 'Notes'],
      [
        ['Surface course', 'Wearing surface for roads, lots and drives', 'Available as warm mix'],
        ['Binder course', 'Intermediate structural layer', 'Available as warm mix'],
        ['Base course', 'Lower structural layer on heavy pavements', 'Higher nominal aggregate size'],
        ['Dense graded mixes', 'General state and municipal work', 'To MassDOT / RIDOT job mix formula'],
        ['Recycled content mixes', 'Where RAP and RAS are permitted', 'Engineered into the mix design'],
      ]
    )}
  </div>
</section>

<section class="section">
  <div class="wrap narrow">
    <div class="callout">
      <h2>Need the signed data sheet?</h2>
      <p>Stamped gradation reports and job mix formulas are issued per plant and per project by our
        quality control department. Contact us with the plant, the product and the specification you
        are working to, and we will send the current documentation.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contact-us/">Request documentation</a>
        <a class="btn btn-outline" href="/resources/materials-calculators/">Estimate tonnage</a>
      </div>
    </div>
  </div>
</section>
${ctaBand()}`,
};

export default [hub, calculators, dataSheets];
