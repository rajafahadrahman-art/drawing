// Drawinging.com Illustration System v2 — CHERRY BLOSSOM master artwork.
// ONE master illustration, divided into 9 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const F = (d, fill, c) =>
  `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round"/>`;

// ---- Path-building helpers (rotate local shapes into place) ----
const f1 = (n) => Math.round(n * 10) / 10;
function rotPt(x, y, deg) {
  const r = (deg * Math.PI) / 180, co = Math.cos(r), si = Math.sin(r);
  return [x * co - y * si, x * si + y * co];
}
// Build a path from a local start point + cubic segments, rotated by deg
// around (cx, cy). Local space: shape points UP (-y), base at origin.
function shapePath(cx, cy, deg, start, segs, close = true) {
  const P = (x, y) => {
    const [a, b] = rotPt(x, y, deg);
    return `${f1(cx + a)} ${f1(cy + b)}`;
  };
  let d = `M${P(start[0], start[1])}`;
  for (const s of segs) d += ` C${P(s[0], s[1])} ${P(s[2], s[3])} ${P(s[4], s[5])}`;
  return close ? d + ' Z' : d;
}

// One cherry petal: rounded sides, two lobes, tiny V notch at the tip.
// The petal is an OPEN path (no base edge): its two base endpoints sit
// just inside the centre circle's rim (radius 0.96*cr, +/-28 deg off the
// petal axis), so the five petals MEET at the centre circle — drawn
// after them in every layer, its stroke band covers the endpoints —
// instead of five base arcs converging into a tangled knot.
function petalSegs(len, wid, cr) {
  const bx = cr * 0.45; // base endpoint half-width
  const by = cr * 0.85; // base endpoint depth along the axis
  const Y = (y) => y - by;
  return {
    start: [-bx, -by],
    segs: [
      [-wid * 0.95, Y(-len * 0.18), -wid * 0.98, Y(-len * 0.62), -wid * 0.36, Y(-len * 0.95)],
      [-wid * 0.22, Y(-len * 1.05), -wid * 0.07, Y(-len * 0.99), 0, Y(-len * 0.82)],
      [wid * 0.07, Y(-len * 0.99), wid * 0.22, Y(-len * 1.05), wid * 0.36, Y(-len * 0.95)],
      [wid * 0.98, Y(-len * 0.62), wid * 0.95, Y(-len * 0.18), bx, -by],
    ],
  };
}
const JIT_A = [0, 3, -2, 2, -3]; // per-petal angle jitter (hand-drawn feel)
const JIT_L = [0, -4, 3, -2, 2]; // per-petal length jitter
function petalsOf(b) {
  const out = [];
  for (let i = 0; i < 5; i++) {
    const { start, segs } = petalSegs(b.len + JIT_L[i], b.wid, b.cr);
    out.push(shapePath(b.cx, b.cy, b.rot + i * 72 + JIT_A[i], start, segs, false));
  }
  return out;
}
function centrePath(cx, cy, r) {
  return `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
}
// Centre mask: a filled disc painted under the centre ring that erases
// any earlier ink inside the disc (petal base caps — and, for the hero
// blossom, the branch edge that passes behind its centre), so every
// centre interior stays perfectly clean. Cream for outline/step images;
// colorInner switches it to the centre pink so the colour version's
// disc is repainted AFTER the branch outline has been drawn.
let MASK_FILL = CREAM;
const centreMask = (b) => `<path d="${centrePath(b.cx, b.cy, b.cr)}" fill="${MASK_FILL}"/>`;
// Stamen ring: exactly 5 short stamens, one in each gap between petals,
// each a single thin line radiating OUTWARD from the centre circle's rim
// with one small dot on its tip. Nothing starts inside the circle and
// nothing crosses a petal outline.
function stamens(b, c) {
  let out = '';
  for (let i = 0; i < 5; i++) {
    const jMid = (JIT_A[i] + JIT_A[(i + 1) % 5]) / 2; // centre of the gap
    const a = ((b.rot + i * 72 + 36 + jMid) * Math.PI) / 180;
    const dx = Math.sin(a), dy = -Math.cos(a);
    const x1 = b.cx + dx * (b.cr - 1), y1 = b.cy + dy * (b.cr - 1);
    const x2 = b.cx + dx * (b.cr + 8), y2 = b.cy + dy * (b.cr + 8);
    const x3 = b.cx + dx * (b.cr + 12), y3 = b.cy + dy * (b.cr + 12);
    out += `<path d="M${f1(x1)} ${f1(y1)} L${f1(x2)} ${f1(y2)}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`;
    out += `<circle cx="${f1(x3)}" cy="${f1(y3)}" r="3.2" fill="${c}"/>`;
  }
  return out;
}
// A simple pointed leaf (base at origin, pointing up in local space).
function leafSegs(len, wid) {
  return {
    start: [0, 0],
    segs: [
      [-wid, -len * 0.3, -wid * 0.82, -len * 0.7, 0, -len],
      [wid * 0.82, -len * 0.7, wid, -len * 0.3, 0, 0],
    ],
  };
}
function leafVein(len) {
  return {
    start: [0, -len * 0.08],
    segs: [[3, -len * 0.35, -3, -len * 0.62, 0, -len * 0.88]],
  };
}
// A tight teardrop bud (base at origin, tip up in local space).
function budSegs(len, wid) {
  return {
    start: [-wid * 0.42, 0],
    segs: [
      [-wid * 0.6, -len * 0.18, -wid * 0.55, -len * 0.58, -wid * 0.17, -len * 0.86],
      [-wid * 0.09, -len * 0.99, -wid * 0.03, -len, 0, -len],
      [wid * 0.04, -len * 0.99, wid * 0.14, -len * 0.95, wid * 0.17, -len * 0.86],
      [wid * 0.55, -len * 0.58, wid * 0.6, -len * 0.18, wid * 0.42, 0],
      [wid * 0.15, len * 0.08, -wid * 0.15, len * 0.08, -wid * 0.42, 0],
    ],
  };
}
function sepalSegs(len, wid) {
  return {
    start: [-wid * 0.58, 0],
    segs: [[-wid * 0.25, len * 0.16, wid * 0.25, len * 0.16, wid * 0.58, 0]],
  };
}

// ---- Shared geometry constants (single source of truth) ----
// Main branch: one elegant diagonal sweep, thick at lower-left, fine tip top-right.
const BRANCH_D =
  'M160 1022 C240 985 300 945 337 920 C420 865 465 820 504 783 C560 730 600 680 636 635 C685 575 720 525 764 493 C815 455 845 410 876 370 C915 320 950 285 985 255 C952 278 908 318 864 360 C820 408 785 450 746 477 C700 510 660 560 614 615 C565 672 520 720 476 757 C415 810 355 855 303 890 C245 930 180 965 120 988 C130 1006 142 1018 160 1022 Z';
// Twigs: each starts on the branch's upper edge and ends at its blossom.
// (Blossom 1 crowns the branch tip itself, so it needs no twig.)
const TWIGS_D = [
  'M720 502 C722 485 725 470 729 455', // to blossom 2
  'M519 708 C515 692 516 676 518 662', // to blossom 3
  'M336 852 C334 834 336 814 340 797', // to blossom 4
  'M614 618 C634 592 654 564 674 538', // bud twig
];
const BLOSSOMS = [
  { cx: 948, cy: 288, len: 100, wid: 58, rot: -12, cr: 14 }, // hero, at branch tip
  { cx: 752, cy: 385, len: 80, wid: 47, rot: 18, cr: 12 },
  { cx: 528, cy: 598, len: 70, wid: 42, rot: -28, cr: 11 },
  { cx: 348, cy: 742, len: 60, wid: 36, rot: 32, cr: 10 },
];
const BUD_A = { cx: 674, cy: 538, deg: 14, len: 54, wid: 30 }; // on the bud twig
const BUD_B = { cx: 450, cy: 754, deg: -8, len: 48, wid: 27 }; // on its own little stem
const BUD_B_STEM_D = 'M448 792 C444 776 445 766 450 754';
const LEAVES = [
  { cx: 712, cy: 545, deg: 190, len: 95, wid: 44 },
  { cx: 766, cy: 492, deg: 149, len: 88, wid: 42 },
  { cx: 270, cy: 959, deg: 190, len: 78, wid: 36 },
];
const BARK_D = [
  'M232 962 C262 942 292 924 320 906',
  'M352 872 C384 848 414 826 442 804',
];

// ---- The 9 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — the main curved branch
  (c) => S(BRANCH_D, c),
  // 2 — four thin twigs
  (c) => TWIGS_D.map((d) => S(d, c)).join(''),
  // 3 — blossom 1: five notched petals
  (c) => petalsOf(BLOSSOMS[0]).map((d) => S(d, c)).join(''),
  // 4 — blossom 1: round centre (mask first, then the ring)
  (c) =>
    centreMask(BLOSSOMS[0]) +
    S(centrePath(BLOSSOMS[0].cx, BLOSSOMS[0].cy, BLOSSOMS[0].cr), c),
  // 5 — blossom 2: petals + centre
  (c) =>
    petalsOf(BLOSSOMS[1]).map((d) => S(d, c)).join('') +
    centreMask(BLOSSOMS[1]) +
    S(centrePath(BLOSSOMS[1].cx, BLOSSOMS[1].cy, BLOSSOMS[1].cr), c),
  // 6 — blossoms 3 and 4: petals + centres
  (c) =>
    petalsOf(BLOSSOMS[2]).map((d) => S(d, c)).join('') +
    centreMask(BLOSSOMS[2]) +
    S(centrePath(BLOSSOMS[2].cx, BLOSSOMS[2].cy, BLOSSOMS[2].cr), c) +
    petalsOf(BLOSSOMS[3]).map((d) => S(d, c)).join('') +
    centreMask(BLOSSOMS[3]) +
    S(centrePath(BLOSSOMS[3].cx, BLOSSOMS[3].cy, BLOSSOMS[3].cr), c),
  // 7 — two tight buds (with sepals; bud B gets its little stem too)
  (c) => {
    const a = budSegs(BUD_A.len, BUD_A.wid);
    const as = sepalSegs(BUD_A.len, BUD_A.wid);
    const b = budSegs(BUD_B.len, BUD_B.wid);
    const bs = sepalSegs(BUD_B.len, BUD_B.wid);
    return (
      S(shapePath(BUD_A.cx, BUD_A.cy, BUD_A.deg, a.start, a.segs), c) +
      S(shapePath(BUD_A.cx, BUD_A.cy, BUD_A.deg, as.start, as.segs, false), c) +
      S(BUD_B_STEM_D, c) +
      S(shapePath(BUD_B.cx, BUD_B.cy, BUD_B.deg, b.start, b.segs), c) +
      S(shapePath(BUD_B.cx, BUD_B.cy, BUD_B.deg, bs.start, bs.segs, false), c)
    );
  },
  // 8 — three leaves with centre veins
  (c) =>
    LEAVES.map((lf) => {
      const o = leafSegs(lf.len, lf.wid);
      const v = leafVein(lf.len);
      return (
        S(shapePath(lf.cx, lf.cy, lf.deg, o.start, o.segs), c) +
        S(shapePath(lf.cx, lf.cy, lf.deg, v.start, v.segs, false), c)
      );
    }).join(''),
  // 9 — stamen dots around every centre + two short bark lines
  (c) =>
    BLOSSOMS.map((b) => stamens(b, c)).join('') +
    BARK_D.map((d) => S(d, c)).join(''),
];

// Inner SVG for step k (1..9): layers before k in navy, layer k in coral.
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
export function colorInner() {
  const budFill = (bud, fill) => {
    const s = budSegs(bud.len, bud.wid);
    return `<path d="${shapePath(bud.cx, bud.cy, bud.deg, s.start, s.segs)}" fill="${fill}"/>`;
  };
  const leafFill = (lf, fill) => {
    const s = leafSegs(lf.len, lf.wid);
    return `<path d="${shapePath(lf.cx, lf.cy, lf.deg, s.start, s.segs)}" fill="${fill}"/>`;
  };
  // Outline pass with the centre masks in centre pink, so each disc is
  // repainted (and any branch ink inside it erased) over the outlines.
  MASK_FILL = '#F28BB4';
  const outline = finalInner();
  MASK_FILL = CREAM;
  return [
    // branch fill (warm brown) — twigs stay navy strokes via the outline pass
    `<path d="${BRANCH_D}" fill="#8A5A33"/>`,
    // leaf fills (fresh green)
    LEAVES.map((lf) => leafFill(lf, '#8CC084')).join(''),
    // bud fills (strong rose)
    budFill(BUD_A, '#F076A6') + budFill(BUD_B, '#F076A6'),
    // petal fills (soft pink), blossom by blossom
    BLOSSOMS.map((b) => petalsOf(b).map((d) => `<path d="${d}" fill="#FBDCE9"/>`).join('')).join(''),
    // centre fills (deeper pink)
    BLOSSOMS.map((b) => `<path d="${centrePath(b.cx, b.cy, b.cr)}" fill="#F28BB4"/>`).join(''),
    // full navy outline of the master on top
    outline,
  ].join('\n');
}

export function pageWrap(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
<rect width="1200" height="1200" fill="${CREAM}"/>
${inner}
</svg>`;
}
