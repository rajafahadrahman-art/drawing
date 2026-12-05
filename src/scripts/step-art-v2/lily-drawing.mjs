// Drawinging.com Illustration System v2 — LILY master artwork.
// ONE master illustration, divided into 8 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Subject: one elegant lily — six petals fanning from the rim of a small
// throat cup (never from a single point), a cluster of stamens rising
// from inside the cup, a gently curving stem, and two long ribbon
// leaves. No face (flower tutorial).

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// ---- Petal geometry helper (single source of truth for outline + colour) ----
// A petal is a flame/teardrop path from base (bx,by) to tip (tx,ty),
// bulging to half-width ~w, its tip flicked sideways by `curl` (the lily
// backward-curl read). Slight left/right width asymmetry = hand-drawn feel.
const f1 = (v) => Math.round(v * 10) / 10;
function petalGeo(bx, by, tx, ty, w, curl = 0, s0 = 0.15, s1 = 0.55) {
  const dx = tx - bx, dy = ty - by;
  const L = Math.hypot(dx, dy);
  const px = -dy / L, py = dx / L;
  const pt = (t, off) => `${f1(bx + dx * t + px * off)} ${f1(by + dy * t + py * off)}`;
  const tip = `${f1(tx + px * curl)} ${f1(ty + py * curl)}`;
  const d = `M${bx} ${by} C${pt(0.28, w * 0.5)} ${pt(0.72, w * 0.44)} ${tip} C${pt(0.72, -w * 0.48)} ${pt(0.28, -w * 0.54)} ${bx} ${by} Z`;
  // Centre detail line between parameters s0..s1, gently bowed.
  const stripe = `M${pt(s0, 2)} Q${pt((s0 + s1) / 2, 4)} ${pt(s1, 1)}`;
  // Smaller twin of the petal, used in the colour version: the white inner
  // petal leaves the full petal showing as a soft pink rim around it.
  const inner = petalGeoRaw(bx, by, bx + dx * 0.86, by + dy * 0.86, w * 0.68, curl * 0.6);
  return { d, stripe, inner };
}
function petalGeoRaw(bx, by, tx, ty, w, curl = 0) {
  const dx = tx - bx, dy = ty - by;
  const L = Math.hypot(dx, dy);
  const px = -dy / L, py = dx / L;
  const pt = (t, off) => `${f1(bx + dx * t + px * off)} ${f1(by + dy * t + py * off)}`;
  const tip = `${f1(tx + px * curl)} ${f1(ty + py * curl)}`;
  return `M${bx} ${by} C${pt(0.28, w * 0.5)} ${pt(0.72, w * 0.44)} ${tip} C${pt(0.72, -w * 0.48)} ${pt(0.28, -w * 0.54)} ${bx} ${by} Z`;
}

// ---- Throat cup: a small wide U where the stem meets the bloom. Petal
// bases attach SPREAD ALONG ITS RIM (x 560-640) instead of all converging
// on one point — that single-point convergence was the old throat knot. ----
const CUP_D =
  'M560 446 C580 437 620 437 640 446 C641 476 625 493 600 493 C575 493 559 476 560 446 Z';

// ---- Six petals: one tall centre-back, two mid petals angled up behind,
// two wide side petals, and one front petal hanging down-forward from the
// cup's front (its base tucked just inside the cup's bottom curve). ----
const PET = {
  backC: petalGeo(600, 444, 600, 148, 134, -6, 0.55, 0.85), // tall back centre petal
  backL: petalGeo(582, 446, 428, 196, 82, -10, 0.3, 0.62), // mid petal, up-left behind
  backR: petalGeo(618, 446, 772, 196, 82, 10, 0.3, 0.62), // mid petal, up-right behind
  left: petalGeo(564, 452, 326, 318, 124, -16), // wide left side petal
  right: petalGeo(636, 452, 874, 318, 124, 16), // wide right side petal
  front: petalGeo(600, 488, 597, 604, 98, 0, 0.2, 0.6), // front petal drooping down-forward
};
const PETAL_ORDER_BACK = [PET.backC, PET.backL, PET.backR];
const PETAL_ORDER_FRONT = [PET.left, PET.right, PET.front];
const ALL_PETALS = [...PETAL_ORDER_BACK, ...PETAL_ORDER_FRONT];

// ---- Stamens: six threads rising from INSIDE the cup, arcing outward
// into an open fan across the middle of the bloom (anther centres span
// x 493-707) at VARYING heights — outer pair lowest, inner pair highest,
// like a real lily's spray — never reaching the side-petal tips. Each
// anther sits just past its thread's end, tilted along the thread, with
// the thread visible below it. The pistil rises tallest at the centre. ----
const FILAMENTS = [
  'M574 456 C552 438 528 424 508 408',
  'M586 452 C570 424 558 398 546 374',
  'M593 450 C588 418 580 384 570 352',
  'M607 450 C612 418 620 384 630 352',
  'M614 452 C630 424 642 398 654 374',
  'M626 456 C648 438 672 424 692 408',
];
const PISTIL_D = 'M600 452 C602 408 604 362 605 322';
// Chunky oval pollen tip (anther): a bean path centred (cx,cy), half-length w,
// half-width h, long axis rotated angDeg.
function blobD(cx, cy, w, h, angDeg) {
  const a = (angDeg * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
  const pt = (x, y) => `${f1(cx + x * ca - y * sa)} ${f1(cy + x * sa + y * ca)}`;
  return `M${pt(-w, 0)} C${pt(-w, -h)} ${pt(w, -h)} ${pt(w, 0)} C${pt(w, h)} ${pt(-w, h)} ${pt(-w, 0)} Z`;
}
const ANTHERS = [
  blobD(493, 396, 20, 12, 39),
  blobD(537, 357, 20, 12, 63),
  blobD(564, 334, 20, 12, 73),
  blobD(636, 334, 20, 12, 107),
  blobD(663, 357, 20, 12, 117),
  blobD(707, 396, 20, 12, 141),
];
const STIGMA_D = blobD(606, 312, 19, 14, 40);

// ---- Stem: slim (~18px wide) with a gentle S-curve — no pillar. Its top
// starts at y~598, emerging from behind the front petal's tip (the petal
// hangs in front of the stem, so the stem must not draw through it).
// Two long ribbon leaves at DIFFERENT heights, tips drooping naturally. ----
const STEM_L = 'M588 598 C582 690 606 830 588 1018';
const STEM_R = 'M606 598 C600 690 624 830 606 1018';
const STEM_FILL =
  'M588 598 C582 690 606 830 588 1018 L606 1018 C624 830 600 690 606 598 Z';
const LEAF_L = 'M596 692 C496 684 396 712 318 780 C408 800 512 764 600 724';
const VEIN_L = 'M590 706 C500 702 420 724 344 770';
const LEAF_R = 'M618 828 C716 830 812 862 884 922 C792 940 694 908 614 866';
const VEIN_R = 'M622 844 C710 848 796 874 862 916';

// ---- The 8 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — throat cup + tall back centre petal + front petal
  (c) => S(CUP_D, c) + S(PET.backC.d, c) + S(PET.front.d, c),
  // 2 — left side petal
  (c) => S(PET.left.d, c),
  // 3 — right side petal
  (c) => S(PET.right.d, c),
  // 4 — back petals peeking in the gaps (upper left + upper right)
  (c) => S(PET.backL.d, c) + S(PET.backR.d, c),
  // 5 — stamen cluster: six threads with pollen tips + central pistil,
  // all rising from inside the cup
  (c) =>
    FILAMENTS.map((d) => S(d, c)).join('') +
    S(PISTIL_D, c) +
    ANTHERS.map((d) => S(d, c)).join('') +
    S(STIGMA_D, c),
  // 6 — stem
  (c) => S(STEM_L, c) + S(STEM_R, c),
  // 7 — two long ribbon leaves, each with its centre vein
  (c) => S(LEAF_L, c) + S(VEIN_L, c) + S(LEAF_R, c) + S(VEIN_R, c),
  // 8 — petal detail lines: one centre line on each of the six petals
  (c) => ALL_PETALS.map((p) => S(p.stripe, c)).join(''),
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
const GREEN = '#57B06A';
const PETAL_PINK = '#F9C7D8';
const STRIPE_PINK = '#F28BB4';
const ANTHER_ORANGE = '#FFA62B';
const STIGMA_YELLOW = '#FFD977';

export function colorInner() {
  const petalFill = (p) =>
    `<path d="${p.d}" fill="${PETAL_PINK}"/><path d="${p.inner}" fill="#FFFFFF"/>`;
  return [
    // stem + leaves (behind the bloom)
    `<path d="${STEM_FILL}" fill="${GREEN}"/>`,
    `<path d="${LEAF_L} Z" fill="${GREEN}"/>`,
    `<path d="${LEAF_R} Z" fill="${GREEN}"/>`,
    // throat cup in green, sitting on the stem
    `<path d="${CUP_D}" fill="${GREEN}"/>`,
    // petals: back three first, then front three — white with pink rims
    PETAL_ORDER_BACK.map(petalFill).join(''),
    PETAL_ORDER_FRONT.map(petalFill).join(''),
    // soft pink centre stripes
    ALL_PETALS.map(
      (p) =>
        `<path d="${p.stripe}" fill="none" stroke="${STRIPE_PINK}" stroke-width="6" stroke-linecap="round"/>`
    ).join(''),
    // pollen tips in warm orange, stigma in sunshine yellow
    ANTHERS.map((d) => `<path d="${d}" fill="${ANTHER_ORANGE}"/>`).join(''),
    `<path d="${STIGMA_D}" fill="${STIGMA_YELLOW}"/>`,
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
