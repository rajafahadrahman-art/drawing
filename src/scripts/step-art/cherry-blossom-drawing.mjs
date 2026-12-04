// Cherry Blossom Drawing — FINAL (2026-12-04)
// Layers map exactly to the written steps in cherry-blossom-drawing.md:
// L1 branch, L2 twigs, L3 first (hero) blossoms, L4 blossom clusters,
// L5 flower centres, L6 buds + falling petals, L7 clean (empty).
// Bark lines appear in the written text only as colouring detail, so they
// stay colour-only (in colorArt) and are not an outline layer.
//
// Design: a curved dark branch sweeping diagonally from bottom-left to top-right,
// with smaller twigs, clusters of five-petal blossoms (3 large heroes + 4 smaller),
// round buds and a few falling petals. Every blossom is built from ONE reusable
// petal path (with a small notch at the tip), rotated 5x — so the drawing can
// never morph between the outline layers and colorArt: both reuse the exact
// same shape constants / functions below.

const f = (n) => Math.round(n * 10) / 10;

// ---- ONE reusable petal shape (notched tip), pointing up from the blossom centre ----
function petalD(r) {
  return `M0 0 C ${f(-0.58 * r)} ${f(-0.30 * r)}, ${f(-0.62 * r)} ${f(-0.82 * r)}, ${f(-0.20 * r)} ${f(-1.02 * r)} L 0 ${f(-0.84 * r)} L ${f(0.20 * r)} ${f(-1.02 * r)} C ${f(0.62 * r)} ${f(-0.82 * r)}, ${f(0.58 * r)} ${f(-0.30 * r)}, 0 0 Z`;
}

// One blossom = the same petal rotated 5x around its centre.
function blossom(b) {
  return `<g transform="translate(${b.x} ${b.y}) rotate(${b.rot})">${[0, 72, 144, 216, 288]
    .map((a) => `<g transform="rotate(${a})"><path d="${petalD(b.r)}"/></g>`)
    .join('')}</g>`;
}

// ---- Blossom placement (canvas 900x900, art area x150-750, y210-760) ----
const HERO = [
  { x: 282, y: 602, r: 62, rot: 12 },
  { x: 452, y: 442, r: 68, rot: -8 },
  { x: 612, y: 302, r: 64, rot: 20 },
];
const SMALL = [
  { x: 202, y: 482, r: 34, rot: 30 },
  { x: 362, y: 338, r: 36, rot: -18 },
  { x: 532, y: 542, r: 40, rot: 8 },
  { x: 700, y: 384, r: 37, rot: -26 },
];
const ALL_BLOSSOMS = [...HERO, ...SMALL];

// ---- Branch + twigs ----
const BRANCH = `M175 725 C260 640 340 560 430 468 C520 398 610 325 735 245`;
const TWIGS = [
  `M338 548 C290 525 245 505 206 488`,
  `M472 422 C440 392 402 366 368 346`,
  `M468 452 C492 482 514 510 530 536`,
  `M618 318 C650 335 676 356 696 378`,
  `M560 362 C600 340 640 300 690 262`,
];
const BARK = [
  `M250 655 C262 640 276 626 292 612`,
  `M405 495 C418 480 432 466 448 452`,
  `M575 350 C590 336 606 324 624 312`,
];

// ---- Buds: one reusable round bud shape ----
function budD() {
  return `M0 -21 C12 -11 14 7 0 23 C-14 7 -12 -11 0 -21 Z`;
}
const BUDS = [
  { x: 728, y: 228, rot: 38, stem: `M700 262 C714 252 722 242 727 232` },
  { x: 158, y: 612, rot: -52, stem: `M196 654 C182 640 168 628 160 616` },
  { x: 486, y: 258, rot: 14, stem: `M512 292 C502 280 494 270 488 262` },
];
function bud(b) {
  return `<g transform="translate(${b.x} ${b.y}) rotate(${b.rot})"><path d="${budD()}"/></g>`;
}

// ---- Falling petals: the same single petal, smaller ----
const FALLING = [
  { x: 318, y: 712, r: 36, rot: 118 },
  { x: 586, y: 682, r: 33, rot: -64 },
  { x: 684, y: 612, r: 30, rot: 152 },
];
function falling(p) {
  return `<g transform="translate(${p.x} ${p.y}) rotate(${p.rot})"><path d="${petalD(p.r)}"/></g>`;
}

// ---- Centres + stamens (same geometry in outline and colour) ----
function stamenLines(b) {
  let out = '';
  for (let i = 0; i < 7; i++) {
    const a = ((i * 51 + b.rot) * Math.PI) / 180;
    const x2 = f(b.x + Math.cos(a) * b.r * 0.38);
    const y2 = f(b.y + Math.sin(a) * b.r * 0.38);
    out += `<path d="M${b.x} ${b.y} L${x2} ${y2}"/><circle cx="${x2}" cy="${y2}" r="3.6" class="tip"/>`;
  }
  return out + `<circle cx="${b.x}" cy="${b.y}" r="${f(b.r * 0.14)}" class="core"/>`;
}
// Petal veins (colour art only): one line from centre toward each petal tip.
function veins(b) {
  let out = '';
  for (let i = 0; i < 5; i++) {
    const a = ((i * 72 + b.rot - 90) * Math.PI) / 180;
    out += `<path d="M${f(b.x + Math.cos(a) * b.r * 0.22)} ${f(b.y + Math.sin(a) * b.r * 0.22)} L${f(b.x + Math.cos(a) * b.r * 0.66)} ${f(b.y + Math.sin(a) * b.r * 0.66)}"/>`;
  }
  return out;
}

const guides = `<g stroke="#ddd2bd" stroke-width="2.5" stroke-dasharray="9 11" fill="none"><circle cx="450" cy="485" r="120"/><circle cx="450" cy="485" r="215"/><path d="M205 485 H695 M450 240 V730"/></g>`;

// ---- Final layers, one per written step (step 8 is colorArt) ----
const L1 = (s) => `<g fill="none" stroke="${s}" stroke-width="21" stroke-linecap="round"><path d="${BRANCH}"/></g>`;
const L2 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linecap="round">${TWIGS.map((d) => `<path d="${d}"/>`).join('')}</g>`;
const L3 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linejoin="round">${HERO.map(blossom).join('')}</g>`;
const L4 = (s) => `<g fill="none" stroke="${s}" stroke-width="4.5" stroke-linejoin="round">${SMALL.map(blossom).join('')}</g>`;
const L5 = (s) => `<g fill="none" stroke="${s}" stroke-width="3.2" stroke-linecap="round">${ALL_BLOSSOMS.map(stamenLines).join('')}</g>`;
const L6 = (s) => `<g fill="none" stroke="${s}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">${BUDS.map((b) => `<path d="${b.stem}"/>`).join('')}${BUDS.map(bud).join('')}${FALLING.map(falling).join('')}</g>`;
const L7 = () => ``; // clean step — nothing new, guides drop off

// ---- FINAL COLOUR ARTWORK (step 8) ----
// Pink blossoms in 2 tones, deep pink centres, brown branch, yellow stamen tips.
const INK = '#2b2620';
const colorArt = `<g stroke-linejoin="round" stroke-linecap="round">
<g fill="none" stroke="#6b4232" stroke-linecap="round"><path d="${BRANCH}" stroke-width="21"/>${TWIGS.map((d) => `<path d="${d}" stroke-width="10"/>`).join('')}</g>
<g fill="none" stroke="#54301f" stroke-width="3.5" opacity="0.6">${BARK.map((d) => `<path d="${d}"/>`).join('')}</g>
<g fill="none" stroke="#6b4232" stroke-width="6" stroke-linecap="round">${BUDS.map((b) => `<path d="${b.stem}"/>`).join('')}</g>
<g fill="#e75480" stroke="${INK}" stroke-width="4">${BUDS.map(bud).join('')}</g>
<g fill="#fbc2d6" stroke="${INK}" stroke-width="4">${FALLING.map(falling).join('')}</g>
<g fill="#f78fb0" stroke="${INK}" stroke-width="4.5">${HERO.map(blossom).join('')}</g>
<g fill="#fbc2d6" stroke="${INK}" stroke-width="4.5">${SMALL.map(blossom).join('')}</g>
<g fill="none" stroke="#c2255c" stroke-width="2.6" opacity="0.55">${ALL_BLOSSOMS.map(veins).join('')}</g>
<g stroke="#d6336c" stroke-width="3" fill="#ffd93d">${ALL_BLOSSOMS.map((b) => stamenLines(b).replaceAll('class="tip"', '')).join('')}</g>
<g fill="#d6336c">${ALL_BLOSSOMS.map((b) => `<circle cx="${b.x}" cy="${b.y}" r="${f(b.r * 0.14)}"/>`).join('')}</g>
</g>`;

export default {
  slug: 'cherry-blossom-drawing',
  subject: 'Cherry Blossom Drawing',
  captions: [
    'Draw the curved branch.',
    'Add the twigs.',
    'Sketch the first blossoms.',
    'Add blossom clusters.',
    'Draw the flower centres.',
    'Add buds and falling petals.',
    'Clean the guide lines.',
    'Colour the blossoms and finish.',
  ],
  guides,
  layers: [L1, L2, L3, L4, L5, L6, L7],
  colorArt,
};
