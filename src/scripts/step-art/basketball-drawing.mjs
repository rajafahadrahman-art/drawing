// Basketball Drawing — FINAL (2026-12-04)
// Layers map EXACTLY to the written tutorial steps (basketball-drawing.md):
// L1 ball circle; L2 curved seams (horizontal equator curve + two side arcs);
// L3 straight seam (vertical centre seam); L4 backboard + hoop rim;
// L5 net; L6 court floor lines; L7 clean step (empty layer).
// Step 8 is colorArt. Pebble dots and the white highlight appear ONLY in
// colorArt — no written step covers them.
// Every shape is defined ONCE as a constant and reused in layers AND colorArt,
// so the drawing never morphs between steps.
// Composition: big ball as HERO (lower-centre, r138), hoop above it —
// rectangular backboard up top, rim ellipse below it, net hanging from the rim,
// ball below / in front of the hoop (ball overlaps the net's bottom tip).
// Canvas 900x900, drawing area x150-750, y210-760.

// ---- Ball ----
const BALL = `<circle cx="450" cy="615" r="138"/>`;
const SEAM_H = `M312 615 Q450 655 588 615`;
const SEAM_V = `M450 477 V753`;
const SEAM_L = `M365 520 Q425 615 365 710`;
const SEAM_R = `M535 520 Q475 615 535 710`;
const SEAMS = `${SEAM_H} M${SEAM_V.slice(1)} M${SEAM_L.slice(1)} M${SEAM_R.slice(1)}`;
// Step 2 (curved seams): equator curve + the two curved side arcs.
const SEAMS_CURVED = `${SEAM_H} M${SEAM_L.slice(1)} M${SEAM_R.slice(1)}`;
// Step 3 (straight seam): the straight vertical centre seam.
const SEAM_STRAIGHT = SEAM_V;

// Pebble dots — positions defined once, used ONLY in colorArt.
const PEBBLE_CIRCLES = [
  [382, 538], [422, 522], [482, 528], [518, 558], [348, 598], [402, 578],
  [498, 592], [552, 622], [378, 652], [428, 682], [482, 665], [522, 695],
  [408, 722], [472, 730], [342, 668], [545, 555], [365, 485], [505, 488],
  [330, 555], [568, 665], [445, 558], [395, 625], [505, 638], [450, 700],
].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="4.2"/>`).join('');

// ---- Hoop ----
const BACKBOARD = `M275 218 H625 V368 H275 Z`;
const BACKBOARD_INNER = `M380 272 H520 V368 H380 Z`;
const BACKBOARD_BOLTS = [
  [292, 235], [608, 235], [292, 350], [608, 350],
].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="4.5"/>`).join('');
const MOUNT = `M432 368 H468 V390 H432 Z`;
const RIM = `<ellipse cx="450" cy="390" rx="102" ry="20"/>`;

// Net: 6 strands + 2 curved cross-bands + bottom ring — defined once.
const NET_STRANDS = `M356 398 C368 438 388 472 406 502 M390 406 C398 442 412 474 424 502 M428 410 C432 444 438 474 442 502 M472 410 C468 444 462 474 458 502 M510 406 C502 442 488 474 476 502 M544 398 C532 438 512 472 494 502`;
const NET_BANDS = `M364 432 Q450 456 536 432 M382 470 Q450 492 518 470`;
const NET_DIAG = `M378 440 L410 478 M420 448 L448 484 M480 448 L512 476 M522 440 L492 478 M450 452 L450 486`;
const NET_RING = `<ellipse cx="450" cy="504" rx="46" ry="10"/>`;
const NET_ALL = `${NET_STRANDS} M${NET_BANDS.slice(1)} M${NET_DIAG.slice(1)}`;

// ---- Court ----
const COURT_LINE = `M170 758 H730`;
const COURT_ARC = `M258 758 Q450 686 642 758`;

// ---- Final layers, one per written step ----
const L1 = (s) => `<g fill="none" stroke="${s}" stroke-width="5.5">${BALL}</g>`;
const L2 = (s) => `<g fill="none" stroke="${s}" stroke-width="6" stroke-linecap="round"><path d="${SEAMS_CURVED}"/></g>`;
const L3 = (s) => `<g fill="none" stroke="${s}" stroke-width="6" stroke-linecap="round"><path d="${SEAM_STRAIGHT}"/></g>`;
const L4 = (s) => `<g fill="none" stroke="${s}" stroke-width="6" stroke-linejoin="round"><path d="${BACKBOARD}"/><path d="${BACKBOARD_INNER}" stroke-width="5"/><path d="${MOUNT}"/>${RIM}<g fill="${s}" stroke="none">${BACKBOARD_BOLTS}</g></g>`;
const L5 = (s) => `<g fill="none" stroke="${s}" stroke-width="4.5" stroke-linecap="round"><path d="${NET_ALL}"/>${NET_RING}</g>`;
const L6 = (s) => `<g fill="none" stroke="${s}" stroke-width="4.5" stroke-linecap="round"><path d="${COURT_LINE}"/><path d="${COURT_ARC}"/></g>`;
const L7 = (s) => ``; // clean step — no new art, guides drop and all layers go dark

// guides: null — CLARITY PASS 2026-12-04: the custom dashed construction guides
// were removed entirely; they cluttered this set (a stray dashed line floated
// above the ball in the early steps) and no written step needs them.

// ---- FINAL COLOUR ARTWORK ----
// Order: court behind, backboard, mount, rim, net, then ball in front
// (ball top overlaps the net's bottom ring slightly, as if just dropped through).
const colorArt = `<g stroke-linejoin="round" stroke-linecap="round">
<path d="${COURT_LINE}" fill="none" stroke="#b08968" stroke-width="5"/>
<path d="${COURT_ARC}" fill="none" stroke="#b08968" stroke-width="4.5"/>
<path d="${BACKBOARD}" fill="#ffffff" stroke="#2b2620" stroke-width="6"/>
<path d="${BACKBOARD_INNER}" fill="none" stroke="#e64a0e" stroke-width="5.5"/>
<g fill="#2b2620">${BACKBOARD_BOLTS}</g>
<path d="${MOUNT}" fill="#2b2620" stroke="#2b2620" stroke-width="4.5"/>
<g fill="none"><path d="${NET_ALL}" stroke="#2b2620" stroke-width="8"/><path d="${NET_ALL}" stroke="#ffffff" stroke-width="4.5"/>${NET_RING.replace('/>', ' stroke="#2b2620" stroke-width="5"/>')}</g>
<ellipse cx="450" cy="390" rx="102" ry="20" fill="#f6e8d8" stroke="#d93a0e" stroke-width="7"/>
<circle cx="450" cy="615" r="138" fill="#f07d18" stroke="#2b2620" stroke-width="5.5"/>
<clipPath id="bbclip"><circle cx="450" cy="615" r="138"/></clipPath>
<g clip-path="url(#bbclip)"><path d="${SEAMS}" fill="none" stroke="#2b2620" stroke-width="6"/><g fill="#c85a0d">${PEBBLE_CIRCLES}</g><ellipse cx="382" cy="528" rx="42" ry="24" fill="#ffffff" opacity="0.28" transform="rotate(-32 382 528)"/></g>
</g>`;

export default {
  clarity: true,
  slug: 'basketball-drawing',
  subject: 'Basketball Drawing',
  captions: [
    'Draw the ball circle.',
    'Add the curved seam lines.',
    'Draw the straight side seams.',
    'Sketch the backboard and hoop.',
    'Add the net.',
    'Draw the court floor.',
    'Clean the guide lines.',
    'Colour the basketball and finish.',
  ],
  guides: null,
  layers: [L1, L2, L3, L4, L5, L6, L7],
  colorArt,
};
