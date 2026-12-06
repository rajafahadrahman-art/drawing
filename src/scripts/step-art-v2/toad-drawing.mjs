// Drawinging.com Illustration System v2 — TOAD master artwork.
// ONE master illustration, divided into 8 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Subject: cute front-facing sitting toad — wide squat body, eyes on bumps,
// wide smile, front legs, big folded hind feet, cream belly, friendly bumps.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// Circle as a path (two arcs), used for the friendly bumps and spots.
const circ = (cx, cy, r) =>
  `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;

// ---- Shared path constants (single source of truth for outline + colour) ----
// Eye bumps: open humps whose bases (y=428) are exactly where the body
// outline begins, so the bumps sit ON the head's top edge.
const BUMP_L_D = 'M372 428 C378 346 404 304 445 304 C486 304 512 346 518 428';
const BUMP_R_D = 'M682 428 C688 346 714 304 755 304 C796 304 822 346 828 428';
// Body: one wide squat shape — sides + flat bottom (ground line y=920).
const BODY_D =
  'M372 428 C296 442 238 512 222 612 C208 702 216 802 258 862 C284 898 332 916 420 920 L780 920 C868 916 916 898 942 862 C984 802 992 702 978 612 C962 512 904 442 828 428';
// Shallow dip of the head's top edge between the two eye bumps.
const DIP_D = 'M518 428 C560 452 640 452 682 428';
const SMILE_D = 'M430 600 C505 645 695 645 770 600';
const DIMPLE_L_D = 'M404 586 C398 595 396 605 400 614';
const DIMPLE_R_D = 'M796 586 C802 595 804 605 800 614';
const NOSTRIL_L_D =
  'M522 564 C528 564 532 568 532 574 C532 580 528 584 522 584 C516 584 510 580 510 574 C510 568 516 564 522 564 Z';
const NOSTRIL_R_D =
  'M678 564 C684 564 688 568 688 574 C688 580 684 584 678 584 C672 584 668 580 668 574 C668 568 672 564 678 564 Z';
// Front legs: plump columns with a domed top, feet flat on the ground line.
const LEG_L_D =
  'M378 754 C364 754 356 798 358 850 C359 884 364 918 372 920 L428 920 C436 918 441 882 441 836 C441 790 434 756 422 754 C408 751 392 754 378 754 Z';
const LEG_R_D =
  'M822 754 C836 754 844 798 842 850 C841 884 836 918 828 920 L772 920 C764 918 759 882 759 836 C759 790 766 756 778 754 C792 751 808 754 822 754 Z';
const FOOTLINE_L_D = 'M366 886 C386 880 414 880 436 886';
const FOOTLINE_R_D = 'M764 886 C786 880 814 880 834 886';
// Big folded hind feet lying along the ground at the body's sides.
const HFOOT_L_D =
  'M262 792 C200 800 152 836 146 876 C142 902 166 920 214 920 C262 920 300 896 306 862 C310 830 292 800 262 792 Z';
const HFOOT_R_D =
  'M938 792 C1000 800 1048 836 1054 876 C1058 902 1034 920 986 920 C938 920 900 896 894 862 C890 830 908 800 938 792 Z';
// Belly patch: big oval on the lower front, clear of smile, legs and feet.
const BELLY_D =
  'M600 672 C688 672 740 732 736 802 C732 860 688 890 600 890 C512 890 468 860 464 802 C460 732 512 672 600 672 Z';
// Friendly bumps (step 7) and smaller spots (step 8).
const BUMPS = [
  [318, 540, 20],
  [872, 520, 22],
  [350, 668, 15],
  [845, 655, 16],
  [600, 500, 14],
];
const SPOTS = [
  [415, 560, 10],
  [788, 552, 11],
  [330, 735, 9],
  [870, 735, 9],
  [655, 505, 8],
];

// Eyes: filled ovals (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}

// ---- The 8 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eye bumps + big eyes
  (c) => S(BUMP_L_D, c) + S(BUMP_R_D, c) + eye(445, 372, 27, 34, c) + eye(755, 372, 27, 34, c),
  // 2 — head and body outline (one wide shape) + dip between the bumps
  (c) => S(BODY_D, c) + S(DIP_D, c),
  // 3 — wide smile + nostrils + cheek dimples
  (c) =>
    S(SMILE_D, c) +
    S(DIMPLE_L_D, c) +
    S(DIMPLE_R_D, c) +
    S(NOSTRIL_L_D, c) +
    S(NOSTRIL_R_D, c),
  // 4 — front legs + foot lines + toe ticks
  (c) =>
    S(LEG_L_D, c) +
    S(LEG_R_D, c) +
    S(FOOTLINE_L_D, c) +
    S(FOOTLINE_R_D, c) +
    S('M388 888 C387 897 387 906 388 915', c) +
    S('M412 888 C411 897 411 906 412 915', c) +
    S('M812 888 C813 897 813 906 812 915', c) +
    S('M788 888 C789 897 789 906 788 915', c),
  // 5 — big hind feet + toe lines
  (c) =>
    S(HFOOT_L_D, c) +
    S(HFOOT_R_D, c) +
    S('M176 852 C184 862 188 874 188 888', c) +
    S('M204 846 C212 858 216 870 215 884', c) +
    S('M1024 852 C1016 862 1012 874 1012 888', c) +
    S('M996 846 C988 858 984 870 985 884', c),
  // 6 — belly patch
  (c) => S(BELLY_D, c),
  // 7 — friendly bumps on the back and sides
  (c) => BUMPS.map(([x, y, r]) => S(circ(x, y, r), c)).join(''),
  // 8 — spots
  (c) => SPOTS.map(([x, y, r]) => S(circ(x, y, r), c)).join(''),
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
const OLIVE = '#7FA653';
const OLIVE_LIGHT = '#A9C46B';
const OLIVE_DARK = '#67853A';
const BELLY_FILL = '#FFF3D6';
// Closed silhouette for the body fill: over both eye bumps, the dip,
// and around the body — same geometry as BUMP/DIP/BODY constants.
const BODY_FILL_D =
  'M372 428 C378 346 404 304 445 304 C486 304 512 346 518 428 C560 452 640 452 682 428 C688 346 714 304 755 304 C796 304 822 346 828 428 C904 442 962 512 978 612 C992 702 984 802 942 862 C916 898 868 916 780 920 L420 920 C332 916 284 898 258 862 C216 802 208 702 222 612 C238 512 296 442 372 428 Z';

export function colorInner() {
  return [
    // hind feet first (body fill tucks over their inner edge)
    `<path d="${HFOOT_L_D}" fill="${OLIVE}"/><path d="${HFOOT_R_D}" fill="${OLIVE}"/>`,
    // body + head silhouette (includes the eye bumps)
    `<path d="${BODY_FILL_D}" fill="${OLIVE}"/>`,
    // front legs
    `<path d="${LEG_L_D}" fill="${OLIVE}"/><path d="${LEG_R_D}" fill="${OLIVE}"/>`,
    // cream belly
    `<path d="${BELLY_D}" fill="${BELLY_FILL}"/>`,
    // bumps lighter, spots darker
    BUMPS.map(([x, y, r]) => `<path d="${circ(x, y, r)}" fill="${OLIVE_LIGHT}"/>`).join(''),
    SPOTS.map(([x, y, r]) => `<path d="${circ(x, y, r)}" fill="${OLIVE_DARK}"/>`).join(''),
    // soft pink cheeks (colour version only, no outline)
    `<ellipse cx="365" cy="615" rx="30" ry="20" fill="#F6A9BC" opacity="0.5"/>`,
    `<ellipse cx="835" cy="615" rx="30" ry="20" fill="#F6A9BC" opacity="0.5"/>`,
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
