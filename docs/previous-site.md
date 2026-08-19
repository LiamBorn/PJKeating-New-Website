# The previous P.J. Keating site — recovery notes

## What happened

The file `index-previous-backup.html` (55,610 bytes) held the previous version of this
site. It was deleted on 18 Aug 2026 while tidying the repo for GitHub Pages. It is
**not recoverable**: there is no Time Machine destination on this machine, the only APFS
snapshot is on the sealed system volume, and no Claude session log contains the file's
contents — the logs hold the *prompt* that generated it, not the output.

What follows is everything about that page that did survive, which is enough to rebuild
an equivalent from scratch.

## What the page was

A single self-contained `index.html` built from a template called **"Ascend"**, re-skinned
with P.J. Keating content. A fixed, full-viewport WebGL planet (a DRACO-compressed GLTF
Earth with a day/night-city-lights/ocean-glint/rim shader, blue atmosphere halo, three
drifting cloud shells, ambient motes, a twinkling starfield and golden radar-ping land
markers, composited through bloom + a corner-flame final pass). Four glassmorphism
sections — hero, features, showcase+stats, CTA/footer — scrolled over it. Lenis smooth
scroll; staggered fade-up reveals. Three.js pinned to r0.143.0, Inter from Google Fonts.

Title: `P.J. Keating — Quality Construction Materials Since 1923`

## Design tokens (verbatim)

```css
:root{
  --bg:#04060f; --bg-2:#060a18; --ink:#f3f6ff; --muted:#9aa6c4; --muted-2:#6b7796;
  --line:rgba(150,175,230,.12); --line-strong:rgba(150,175,230,.22);
  --accent:#5df0a8; --accent-2:#2fd38a; --accent-ink:#032018;
  --glass:rgba(12,18,38,.55); --glass-2:rgba(16,24,48,.65);
  --radius:18px; --radius-lg:26px; --maxw:1180px;
  --shadow:0 30px 80px -30px rgba(0,0,0,.75);
  --font:'Inter',-apple-system,BlinkMacSystemFont,system-ui,sans-serif;
}
```

## Scene CONFIG (verbatim)

```js
const CONFIG = {
  rimColor:'#c1faff', rimPower:2.4, nightLights:10, terrainDepth:0.33, terrainShade:1.3,
  oceanGlint:0.45, oceanDeep:0.12, oceanFlow:3, oceanFlowSpeed:0.8, oceanFlowScale:2.1,
  glowColor:'#3a6cff', glowIntensity:3.35, planetRadius:1.95, spin:0.03, initRotation:2.07,
  tilt:0.37, autoRotate:0,
  cloud1Height:1.005, cloud1Opacity:0.6, cloud1Spin:0.06,
  cloud2Height:1.03, cloud2Opacity:0.5, cloud2Spin:0.14,
  cloud3Height:1.075, cloud3Opacity:0.5, cloud3Spin:0.1,
  bgColor:'#040a1e', flameColor:'#3a6cff', flameColor2:'#c1faff', flameAmt:0.15,
  atmoColor:'#9fc4ff', atmoCount:320, atmoSize:22, atmoSpeed:0.8,
  starColor:'#cfe0ff', starCount:1400, starSize:1.6, starFlicker:1,
  markerColor:'#ffd27a', markerCount:60, markerSize:16, markerSpeed:0.5,
};
const LAYERS = { NONE:0, TORUS_SCENE:1, BLOOM_SCENE:2, ENTIRE_SCENE:3 };
```

Scroll choreography keyframes:

```js
const STOPS_X = [{p:0,v:0},{p:0.32,v:-3.1},{p:0.64,v:3.2},{p:1,v:0}];
const STOPS_Y = [{p:0,v:-4.5},{p:0.32,v:0.55},{p:0.64,v:0.45},{p:1,v:0.15}];
const STOPS_S = [{p:0,v:2.15},{p:0.32,v:1.0},{p:0.64,v:0.92},{p:1,v:1.12}];
```

## Assets — still live, verified 19 Aug 2026

Base: `https://api.getlayers.ai/storage/v1/object/public/public/assets/ascend-d9857ad1f2`

| file | size |
|---|---|
| `planet.glb` (DRACO) | 1,110,036 b |
| `planet-lights.glb` | 184,096 b |
| `planet-clouds.png` | 634,184 b |

DRACO decoder: `https://www.gstatic.com/draco/versioned/decoders/1.5.5/`

## The bug that build hit, and its fix

The original spec defines a three-composer chain but never says which objects go on which
layer. The natural reading — glowy things on the bloom layer — breaks depth occlusion: the
atmosphere halo composites *over* the globe instead of peeking out behind it, washing the
planet into a blown-out white/cyan ball, and stars shine through it.

Fix: **the planet, clouds, glow mesh, starfield and markers all render on `TORUS_SCENE`**
so the globe's depth buffer occludes the halo and stars. Only the motes go on
`BLOOM_SCENE`.

## Full original spec

The complete prompt is preserved in the Claude session **"Ascend SaaS landing page"**
(`local_00267267-bbdf-4b0a-88b5-317ab1595f87`, cwd this folder, 14–15 Aug 2026).
Open that session to read it in full before any rebuild.
