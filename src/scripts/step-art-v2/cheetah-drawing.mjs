// Drawinging.com Illustration System v2 — CHEETAH master artwork.
// ONE master illustration, divided into 10 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Subject: cute cheetah in side view facing LEFT, standing — slim body,
// long legs, small round head, signature tear line, spots last.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
const HEAD_D =
  'M215 345 C245 312 315 305 350 332 C380 355 390 400 382 442 C374 486 340 518 292 520 C246 522 210 498 198 458 C187 420 192 372 215 345 Z';
const NOSE_D =
  'M198 446 C210 438 228 441 232 453 C235 464 226 475 212 476 C198 477 190 467 192 457 C193 452 195 449 198 446 Z';
const MOUTH_D = 'M192 484 C210 496 234 497 250 489';
const TEAR_D = 'M240 430 C230 448 218 464 204 478';
const EAR_NEAR_D =
  'M268 326 C258 294 274 272 298 272 C322 272 334 296 326 322 C310 310 284 312 268 326 Z';
const EAR_FAR_D =
  'M334 336 C328 306 342 284 364 286 C386 288 394 312 384 334 C370 324 348 325 334 336 Z';
const BACK_D =
  'M382 366 C480 326 640 314 790 322 C882 328 944 350 964 396 C978 428 976 480 960 524 C950 552 936 572 918 584';
const CHEST_D = 'M336 498 C382 522 420 556 448 592';
const BELLY_D = 'M512 602 C600 582 790 582 872 594 C890 597 904 594 918 588';
const FRONT_NEAR_D =
  'M448 588 C444 680 443 790 445 884 C446 894 500 894 501 884 C503 788 502 688 498 594';
const FRONT_FAR_D =
  'M518 594 C515 684 514 790 516 884 C517 894 568 894 569 884 C571 786 570 686 564 596';
const HIND_NEAR_D =
  'M852 588 C838 644 838 716 850 786 C858 828 862 862 863 886 C864 894 916 894 917 886 C919 812 916 734 928 654 C936 618 924 596 896 590';
const HIND_NEAR_FILL_D = HIND_NEAR_D + ' C880 587 864 587 852 588 Z';
const HIND_FAR_D =
  'M934 592 C924 648 922 718 932 784 C940 826 943 860 944 886 C945 894 987 894 988 886 C990 810 984 722 968 652 C958 620 950 600 934 592 Z';
const TAIL_A_D = 'M958 400 C1022 440 1064 518 1072 610 C1079 690 1058 754 1010 782';
const TAIL_B_D = 'M944 448 C994 490 1024 554 1028 624 C1031 684 1016 730 986 752';
const TAIL_LINK_D = 'M986 752 C992 766 1000 776 1010 782';

// Spots: small solid dots [cx, cy, r]. Body set first, extras second.
const SPOTS_BODY = [
  [490, 395, 12], [575, 360, 11], [580, 465, 13], [665, 415, 12], [735, 350, 11],
  [745, 495, 13], [820, 425, 12], [880, 365, 11], [885, 495, 12], [655, 535, 11],
];
const SPOTS_MORE = [
  [425, 415, 9], [440, 485, 9],           // neck
  [330, 470, 8], [300, 352, 8],           // head
  [470, 680, 8], [542, 660, 8],           // front legs
  [880, 690, 8], [958, 700, 8],           // hind legs
  [1038, 520, 9], [1049, 610, 9],         // tail
];
const dot = (cx, cy, r, c) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/>`;

// Eye: filled oval (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}

// ---- The 10 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eye + eyebrow
  (c) => eye(255, 408, 20, 26, c) + S('M233 368 Q256 356 279 368', c),
  // 2 — head outline + nose + mouth
  (c) => S(HEAD_D, c) + S(NOSE_D, c) + S(MOUTH_D, c),
  // 3 — ears + tear line
  (c) => S(EAR_NEAR_D, c) + S(EAR_FAR_D, c) + S(TEAR_D, c),
  // 4 — back + rump, chest, belly line
  (c) => S(BACK_D, c) + S(CHEST_D, c) + S(BELLY_D, c),
  // 5 — front legs (near + far)
  (c) => S(FRONT_NEAR_D, c) + S(FRONT_FAR_D, c),
  // 6 — hind legs (near + far)
  (c) => S(HIND_NEAR_D, c) + S(HIND_FAR_D, c),
  // 7 — tail
  (c) => S(TAIL_A_D, c) + S(TAIL_B_D, c) + S(TAIL_LINK_D, c),
  // 8 — spots on the body
  (c) => SPOTS_BODY.map(([x, y, r]) => dot(x, y, r, c)).join(''),
  // 9 — spots on the neck, head, legs and tail
  (c) => SPOTS_MORE.map(([x, y, r]) => dot(x, y, r, c)).join(''),
  // 10 — details: inner ears, paw lines, tail rings, whisker dots
  (c) =>
    S('M286 302 C290 290 302 284 312 290', c) +
    S('M354 310 C358 298 368 293 377 298', c) +
    S('M475 854 C474 866 474 876 476 886', c) +
    S('M542 852 C541 864 541 874 543 884', c) +
    S('M890 854 C889 866 889 876 891 886', c) +
    S('M966 852 C965 864 965 874 967 884', c) +
    S('M1029 588 C1043 598 1058 598 1070 590', c) +
    S('M1030 630 C1044 640 1059 640 1071 632', c) +
    dot(244, 464, 3.5, c) + dot(258, 472, 3.5, c) + dot(240, 478, 3.5, c),
];

// Inner SVG for step k (1..10): layers before k in navy, layer k in coral.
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
const COAT = '#F2C063';
const BELLY_CREAM = '#FFF3D6';
const TAIL_FILL_D =
  'M958 400 C1022 440 1064 518 1072 610 C1079 690 1058 754 1010 782 C1000 776 992 766 986 752 C1016 730 1031 684 1028 624 C1024 554 994 490 944 448 C948 428 952 412 958 400 Z';
const TAIL_TIP_D =
  'M1030 655 C1044 668 1060 668 1075 655 C1078 690 1058 754 1010 782 C1000 776 992 766 986 752 C1016 730 1031 684 1030 655 Z';
const BODY_FILL_D =
  'M382 366 C480 326 640 314 790 322 C882 328 944 350 964 396 C978 428 976 480 960 524 C950 552 936 572 918 584 C904 594 890 597 872 594 C790 582 600 582 512 602 C480 608 460 604 448 592 C420 556 382 522 336 498 C330 452 344 402 382 366 Z';
// Belly patch: its lower edge IS the belly outline segment (512,602 -> 872,594,
// the exact BELLY_D curve), so the cream fill ends AT the belly line and never
// hangs below the silhouette. The return curve bows up inside the body.
const BELLY_PATCH_D =
  'M512 602 C600 582 790 582 872 594 C790 556 610 556 512 602 Z';
// Nose fill: a small pad inside the nose outline ring, tucked to the muzzle
// (left) side and clear of the tear line's diagonal, so the tear line stays
// visible against the coat all the way down to the mouth. (Filling the whole
// NOSE_D interior made a solid disc that swallowed the tear line's lower end.)
const NOSE_FILL_D =
  'M201 447 C208 447 212 452 212 459 C212 466 208 471 201 471 C194 471 190 466 190 459 C190 452 194 447 201 447 Z';

export function colorInner() {
  return [
    // tail (behind body): coat fill + cream tip
    `<path d="${TAIL_FILL_D}" fill="${COAT}"/>`,
    `<path d="${TAIL_TIP_D}" fill="${BELLY_CREAM}"/>`,
    // legs (body fill covers their tops)
    `<path d="${FRONT_FAR_D} Z" fill="${COAT}"/>`,
    `<path d="${FRONT_NEAR_D} Z" fill="${COAT}"/>`,
    `<path d="${HIND_FAR_D}" fill="${COAT}"/>`,
    `<path d="${HIND_NEAR_FILL_D}" fill="${COAT}"/>`,
    // body + belly patch
    `<path d="${BODY_FILL_D}" fill="${COAT}"/>`,
    `<path d="${BELLY_PATCH_D}" fill="${BELLY_CREAM}"/>`,
    // head + ears
    `<path d="${HEAD_D}" fill="${COAT}"/>`,
    `<path d="${EAR_NEAR_D}" fill="${COAT}"/><path d="${EAR_FAR_D}" fill="${COAT}"/>`,
    // nose + spots
    `<path d="${NOSE_FILL_D}" fill="${NAVY}"/>`,
    SPOTS_BODY.map(([x, y, r]) => dot(x, y, r, NAVY)).join('') +
      SPOTS_MORE.map(([x, y, r]) => dot(x, y, r, NAVY)).join(''),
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
