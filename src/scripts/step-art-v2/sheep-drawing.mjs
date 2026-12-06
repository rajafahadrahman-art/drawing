// Drawinging.com Illustration System v2 — SHEEP master artwork.
// ONE master illustration, divided into 8 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Sheep in side view facing LEFT: a soft grey-brown face peeking from the
// front of one big scalloped cloud-wool body, slim legs, tiny tail.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// Catmull-Rom -> cubic Bezier segments through an OPEN chain of points.
// Segment i runs from pts[i] to pts[i+1]; neighbours are clamped at the
// ends, so one chain can be split across two layers and rejoin seamlessly.
function chainSegments(pts) {
  const segs = [];
  const P = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const c1x = Math.round(p1[0] + (p2[0] - p0[0]) / 6), c1y = Math.round(p1[1] + (p2[1] - p0[1]) / 6);
    const c2x = Math.round(p2[0] - (p3[0] - p1[0]) / 6), c2y = Math.round(p2[1] - (p3[1] - p1[1]) / 6);
    segs.push(`C${c1x} ${c1y} ${c2x} ${c2y} ${p2[0]} ${p2[1]}`);
  }
  return segs;
}
const chainPath = (pts, from, to) =>
  `M${pts[from][0]} ${pts[from][1]} ` + chainSegments(pts).slice(from, to).join(' ');

// Scalloped-ellipse point ring (crest/valley alternating) — the raw points
// the wool body's outline is built from.
function scallopPoints(cx, cy, rx, ry, bumps, depth) {
  const pts = [];
  const N = bumps * 2;
  for (let i = 0; i < N; i++) {
    const t = (i / N) * Math.PI * 2;
    const f = i % 2 === 0 ? 1 : 1 - depth;
    pts.push([Math.round(cx + rx * f * Math.cos(t)), Math.round(cy + ry * f * Math.sin(t))]);
  }
  return pts;
}

// ---- Shared path constants (single source of truth for outline + colour) ----
const FACE_D =
  'M408 432 C368 396 300 398 272 440 C244 482 240 530 258 566 C276 602 324 620 364 608 C400 597 414 552 412 496 C411 468 411 448 408 432 Z';
// near ear: leaf sticking out to the left from the top of the face
const EAR_NEAR_D =
  'M282 436 C246 408 198 402 186 424 C175 445 204 472 246 478 C264 480 278 462 282 436 Z';
const INNER_EAR_D = 'M262 440 C238 424 210 420 202 432 C196 442 210 456 232 460';
const INNER_EAR_FILL_D =
  'M262 440 C238 424 210 420 202 432 C196 442 210 456 232 460 C246 462 258 454 262 440 Z';
// THE wool outline: ONE open scalloped chain (no separate topknot, no far
// ear). It starts ON the face's back edge, rises into bumps directly above
// the face — the wool itself is the topknot — sweeps around the body and
// ends back ON the face's back edge, so the face meets the wool along the
// face's own edge: a single clean boundary curve, cow-style. The chain is
// split across steps 3 (front-top bumps) and 4 (the rest of the body).
const ELL = scallopPoints(688, 552, 318, 232, 13, 0.075);
const WOOL_PTS = [
  // hand-placed front-top bumps above the face
  [410, 452], [420, 404], [442, 362], [476, 344], [508, 318], [566, 332],
  // the scalloped ellipse, from its top around the back/bottom to lower-left
  ...[19, 20, 21, 22, 23, 24, 25, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => ELL[i]),
  // closing run back up to the face's back edge
  [415, 610], [408, 578],
];
const WOOL_BUMPS_D = chainPath(WOOL_PTS, 0, 4); // bumps above the face (step 3)
const WOOL_BODY_D = chainPath(WOOL_PTS, 4, WOOL_PTS.length - 1); // the body (step 4)
const WOOL_FILL_D = chainPath(WOOL_PTS, 0, WOOL_PTS.length - 1) + ' Z';
// legs: open outlines (down one side, across the bottom, up the other side);
// tops start tucked inside the wool so the legs emerge from the fluff
const LEG_FF_D = 'M570 738 C568 810 568 885 570 942 C571 950 598 950 599 942 C601 882 601 812 598 742'; // far front
const LEG_FN_D = 'M498 710 C496 790 496 880 498 942 C499 950 526 950 527 942 C529 880 529 792 526 714'; // near front
const LEG_HF_D = 'M916 688 C914 770 914 875 916 940 C917 948 944 948 945 940 C947 872 947 765 944 692'; // far hind
const LEG_HN_D = 'M848 725 C846 800 846 885 848 942 C849 950 876 950 877 942 C879 882 879 805 876 729'; // near hind
const HOOF_LINES = [
  'M498 916 C508 913 518 913 527 916',
  'M570 916 C580 913 590 913 599 916',
  'M848 916 C858 913 868 913 877 916',
  'M916 912 C926 909 936 909 945 912',
];
const TAIL_D =
  'M998 478 C1024 466 1046 480 1047 502 C1048 525 1024 539 999 530 C1010 516 1010 494 998 478 Z';
const NOSTRIL_D =
  'M272 515 C279 515 283 519 283 526 C283 533 279 537 272 537 C265 537 261 533 261 526 C261 519 265 515 272 515 Z';
const CURLS_D = [
  'M560 470 C542 452 516 458 514 478 C512 496 530 506 544 496',
  'M760 560 C742 542 716 548 714 568 C712 586 730 596 744 586',
  'M620 660 C604 644 580 649 578 667 C576 683 592 692 604 684',
];

// Eye: filled oval (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}

// ---- The 8 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eye + eyebrow
  (c) => eye(322, 500, 22, 28, c) + S('M294 460 Q320 447 346 459', c),
  // 2 — face outline + smile
  (c) => S(FACE_D, c) + S('M272 552 C290 570 318 572 336 561', c),
  // 3 — near ear + wool bumps above the face (start of the wool chain)
  (c) => S(EAR_NEAR_D, c) + S(WOOL_BUMPS_D, c),
  // 4 — fluffy cloud wool body (the rest of the wool chain)
  (c) => S(WOOL_BODY_D, c),
  // 5 — two front legs
  (c) => S(LEG_FF_D, c) + S(LEG_FN_D, c),
  // 6 — two back legs
  (c) => S(LEG_HF_D, c) + S(LEG_HN_D, c),
  // 7 — tiny tail + hoof lines
  (c) => S(TAIL_D, c) + HOOF_LINES.map((d) => S(d, c)).join(''),
  // 8 — details: inner ear, nostril, wool curls
  (c) => S(INNER_EAR_D, c) + S(NOSTRIL_D, c) + CURLS_D.map((d) => S(d, c)).join(''),
];

// Inner SVG for step k (1..8): layers before k in navy, layer k in coral.
export function stepInner(k) {
  const parts = [];
  for (let i = 0; i < k - 1; i++) parts.push(LAYERS[i](NAVY));
  parts.push(LAYERS[k - 1](CORAL));
  return parts.join('\n');
}

// Inner SVG for the final outline: every layer navy.
export function finalInner() {
  return LAYERS.map((l) => l(NAVY)).join('\n');
}

// ---- Fully coloured version of the same master ----
const FACE_FILL = '#8A7360'; // soft grey-brown face + legs
const HOOVES = [
  'M497 916 L528 916 L527 942 C526 950 499 950 498 942 Z',
  'M569 916 L600 916 L599 942 C598 950 571 950 570 942 Z',
  'M847 916 L878 916 L877 942 C876 950 849 950 848 942 Z',
  'M915 912 L946 912 L945 940 C944 948 917 948 916 940 Z',
];
const legFill = (d) => `<path d="${d} Z" fill="${FACE_FILL}"/>`;

export function colorInner() {
  return [
    // tail (behind the wool)
    `<path d="${TAIL_D}" fill="#FFFFFF"/>`,
    // ALL leg fills first: the wool fill covers their tops so the legs
    // emerge from under the fluff
    legFill(LEG_FF_D) + legFill(LEG_FN_D) + legFill(LEG_HF_D) + legFill(LEG_HN_D),
    // face
    `<path d="${FACE_D}" fill="${FACE_FILL}"/>`,
    // wool body: its fill closes along the face's back edge, overlapping it
    // (and the leg tops) — the face's own edge stays the only boundary line
    `<path d="${WOOL_FILL_D}" fill="#FFFFFF"/>`,
    // near ear (in front of the face) + pink inner ear
    `<path d="${EAR_NEAR_D}" fill="${FACE_FILL}"/>`,
    `<path d="${INNER_EAR_FILL_D}" fill="#F6A9BC"/>`,
    // hooves
    HOOVES.map((d) => `<path d="${d}" fill="#4A3F35"/>`).join(''),
    // full navy outline of the master on top
    finalInner(),
  ].join('\n');
}

export function pageWrap(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
<rect width="1200" height="1200" fill="${CREAM}"/>
${inner}
</svg>`;
}
