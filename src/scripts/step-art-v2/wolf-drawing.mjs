// Drawinging.com Illustration System v2 — WOLF master artwork.
// ONE master illustration (friendly wolf HEAD portrait with fur ruff and
// chest, per the wolf-drawing tutorial's head-only framing), divided into
// 9 cumulative layers. Every step image is a reveal of THIS module:
// previous layers in navy, only the newest layer in coral.
// Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
//
// Composition notes (fix round): the head is BROAD and short (wide cheeks,
// narrower chin). The ears are part of the silhouette — the head outline
// leaves gaps at the ear bases and step 4's ear paths close them, so no
// head arc ever crosses inside an ear. The cheek fur is zigzag EDGES of
// the head outline itself (step 3 leaves the cheek sections open, step 6
// closes them with fur points). The head outline has NO chin arc: the
// step-7 zigzag ruff is the bottom edge of the fur mass, and the cream
// chest hangs from that same zigzag as one connected shape.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// ---- Shared segment constants (single source of truth) ----
// Key points: ear bases A (outer) / B (inner), cheek gap T (top) / Bo
// (bottom), jaw points J where the ruff begins.
const A_L = [352, 330], B_L = [478, 268], TIP_L = [392, 168];
const A_R = [848, 330], B_R = [722, 268], TIP_R = [808, 168];
const T_L = [292, 596], BO_L = [318, 700], J_L = [404, 766];
const T_R = [908, 596], BO_R = [882, 700], J_R = [796, 766];

// Head outline segments (step 3). Gaps are left at the ear bases (closed
// by step 4), at the cheek fur sections (closed by step 6) and along the
// bottom (closed by the step-7 ruff).
const HEAD_TOP_D = 'M478 268 C530 250 670 250 722 268';
const HEAD_SIDE_L_D = 'M352 330 C306 380 282 450 282 520 C282 548 286 574 292 596';
const HEAD_LOWER_L_D = 'M318 700 C340 730 368 752 404 766';
const HEAD_SIDE_R_D = 'M848 330 C894 380 918 450 918 520 C918 548 914 574 908 596';
const HEAD_LOWER_R_D = 'M882 700 C860 730 832 752 796 766';
// Ears (step 4): open paths from outer base, around the tip, to inner base —
// they complete the silhouette with no arc crossing inside.
const EAR_L_D = 'M352 330 C338 268 356 208 392 168 C420 206 452 240 478 268';
const EAR_R_D = 'M722 268 C748 240 780 206 808 168 C844 208 862 268 848 330';
const INNER_EAR_L_D = 'M382 292 C372 252 376 214 392 188';
const INNER_EAR_R_D = 'M818 292 C828 252 824 214 808 188';
// Cheek fur (step 6): zigzag edges of the head outline, points jutting
// outward from the cheek line, closing the gaps left by step 3.
const TUFT_L_D = 'M292 596 L256 620 L292 638 L260 666 L296 684 L318 700';
const TUFT_R_D = 'M908 596 L944 620 L908 638 L940 666 L904 684 L882 700';
// Ruff (step 7): bold zigzag under the chin, jaw to jaw — the bottom edge
// of the fur mass and the top edge of the chest.
const RUFF_D =
  'M404 766 L452 838 L500 784 L548 844 L600 780 L652 844 L700 784 L748 838 L796 766';
// Muzzle: wide, soft rounded shape in the lower centre of the face,
// its bottom edge clearing the ruff's highest points.
const MUZZLE_D =
  'M600 592 C688 592 742 640 740 696 C738 736 680 760 600 760 C520 760 462 736 460 696 C458 640 512 592 600 592 Z';
// Nose: big rounded triangle capping the muzzle.
const NOSE_D =
  'M600 684 C562 684 536 662 540 638 C544 616 570 604 600 604 C630 604 656 616 660 638 C664 662 638 684 600 684 Z';
// Neck + chest (step 8): sides flowing down from the ruff ends (the jaw
// points), zigzag fur bottom edge.
const CHEST_L_D = 'M404 766 C380 850 372 950 380 1032';
const CHEST_R_D = 'M796 766 C820 850 828 950 820 1032';
const CHEST_BOTTOM_D = 'M380 1032 L452 1062 L524 1036 L600 1066 L676 1036 L748 1062 L820 1032';
// Head fill region (colour version): the FULL silhouette — ears included,
// cheek zigzags as the side edges, ruff zigzag as the bottom edge.
const HEAD_FILL_D =
  'M352 330 C338 268 356 208 392 168 C420 206 452 240 478 268 ' +
  'C530 250 670 250 722 268 C748 240 780 206 808 168 C844 208 862 268 848 330 ' +
  'C894 380 918 450 918 520 C918 548 914 574 908 596 ' +
  'L944 620 L908 638 L940 666 L904 684 L882 700 C860 730 832 752 796 766 ' +
  'L748 838 L700 784 L652 844 L600 780 L548 844 L500 784 L452 838 L404 766 ' +
  'C368 752 340 730 318 700 L296 684 L260 666 L292 638 L256 620 L292 596 ' +
  'C286 574 282 548 282 520 C282 450 306 380 352 330 Z';
// Chest fill region (colour version): ruff zigzag top edge + sides + bottom.
const CHEST_FILL_D =
  'M404 766 L452 838 L500 784 L548 844 L600 780 L652 844 L700 784 L748 838 L796 766 ' +
  'C820 850 828 950 820 1032 L748 1062 L676 1036 L600 1066 L524 1036 L452 1062 L380 1032 ' +
  'C372 950 380 850 404 766 Z';
// Soft darker marking across the top of the head (colour version).
const FOREHEAD_MARK_D =
  'M486 308 C540 280 660 280 714 308 C682 332 644 342 600 342 C556 342 518 332 486 308 Z';
// Inner-ear fill slivers (colour version).
const INNER_EAR_FILL_L =
  'M380 296 C368 252 372 210 390 182 C404 216 408 254 402 290 C396 300 386 302 380 296 Z';
const INNER_EAR_FILL_R =
  'M820 296 C832 252 828 210 810 182 C796 216 792 254 798 290 C804 300 814 302 820 296 Z';

// Eyes: filled ovals (in the layer colour) with a permanent cream highlight.
function eyePath(cx, cy, w, h) {
  return `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
}
function eye(cx, cy, w, h, c) {
  return `<path d="${eyePath(cx, cy, w, h)}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}
const BROW_L_D = 'M454 398 Q492 378 532 398';
const BROW_R_D = 'M668 398 Q708 378 746 398';

// Whisker dots: tiny filled circles in the layer colour.
function dots(c) {
  const pts = [[508, 682], [486, 704], [534, 706], [692, 682], [714, 704], [666, 706]];
  return pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="${c}"/>`).join('');
}

// ---- The 9 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eyes + eyebrows
  (c) =>
    eye(492, 452, 30, 39, c) +
    eye(708, 452, 30, 39, c) +
    S(BROW_L_D, c) +
    S(BROW_R_D, c),
  // 2 — muzzle outline
  (c) => S(MUZZLE_D, c),
  // 3 — head outline (side + top sections; ears, cheek fur and ruff close
  // the remaining gaps in later steps)
  (c) =>
    S(HEAD_TOP_D, c) +
    S(HEAD_SIDE_L_D, c) +
    S(HEAD_LOWER_L_D, c) +
    S(HEAD_SIDE_R_D, c) +
    S(HEAD_LOWER_R_D, c),
  // 4 — ears + inner ear lines (ear paths complete the head silhouette)
  (c) => S(EAR_L_D, c) + S(EAR_R_D, c) + S(INNER_EAR_L_D, c) + S(INNER_EAR_R_D, c),
  // 5 — nose + mouth
  (c) =>
    S(NOSE_D, c) +
    S('M600 684 C600 696 600 706 600 716', c) +
    S('M600 716 C582 736 556 740 542 724 M600 716 C618 736 644 740 658 724', c),
  // 6 — cheek fur tufts (zigzag edges of the head outline)
  (c) => S(TUFT_L_D, c) + S(TUFT_R_D, c),
  // 7 — zigzag fur ruff under the chin (bottom edge of the fur mass)
  (c) => S(RUFF_D, c),
  // 8 — neck + chest outline
  (c) => S(CHEST_L_D, c) + S(CHEST_R_D, c) + S(CHEST_BOTTOM_D, c),
  // 9 — fur texture strokes + whisker dots
  (c) =>
    S('M492 892 C486 924 486 954 494 982', c) +
    S('M600 912 C598 946 598 978 604 1004', c) +
    S('M708 892 C714 924 714 954 706 982', c) +
    dots(c),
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
const FUR = '#C7D0DB';       // soft grey coat
const FUR_DARK = '#9FB0C2';  // forehead marking
const CREAM_FILL = '#FFF6E6'; // muzzle
const CHEST_FILL = '#FFF1D6'; // chest / throat
const PINK = '#F6A9BC';       // inner ears
const NOSE_FILL = '#2F2B33';  // dark nose
const AMBER = '#F2A93B';      // amber eyes

export function colorInner() {
  // Amber eyes with dark pupils, drawn over the fills (layer 1 handled here,
  // not via finalInner, so the eyes stay amber instead of navy).
  const amberEye = (cx, cy, w, h) =>
    `<path d="${eyePath(cx, cy, w, h)}" fill="${AMBER}"/>` +
    `<path d="${eyePath(cx, cy + 3, w * 0.52, h * 0.58)}" fill="${NAVY}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
  const outlines = LAYERS.slice(1).map((l) => l(NAVY)).join('\n');
  return [
    // chest fill first (head fill covers its top edge along the ruff)
    `<path d="${CHEST_FILL_D}" fill="${CHEST_FILL}"/>`,
    // full head silhouette (ears + cheek zigzags + ruff bottom) in grey fur
    `<path d="${HEAD_FILL_D}" fill="${FUR}"/>`,
    `<path d="${FOREHEAD_MARK_D}" fill="${FUR_DARK}" opacity="0.55"/>`,
    `<path d="${INNER_EAR_FILL_L}" fill="${PINK}"/><path d="${INNER_EAR_FILL_R}" fill="${PINK}"/>`,
    // cream muzzle + dark nose
    `<path d="${MUZZLE_D}" fill="${CREAM_FILL}"/>`,
    `<path d="${NOSE_D}" fill="${NOSE_FILL}"/>`,
    // navy outlines of layers 2-9 on top of the fills
    outlines,
    // amber eyes + navy brows on top
    amberEye(492, 452, 30, 39) + amberEye(708, 452, 30, 39) +
      S(BROW_L_D, NAVY) + S(BROW_R_D, NAVY),
  ].join('\n');
}

export function pageWrap(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
<rect width="1200" height="1200" fill="${CREAM}"/>
${inner}
</svg>`;
}
