// Drawinging.com Illustration System v2 — PENGUIN master artwork.
// ONE master illustration, divided into 8 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const ORANGE = '#FF9F2E';
const PINK = '#F6A9BC';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
// Egg-shaped body: head and body are ONE shape, wider at the bottom.
const BODY_D =
  'M600 210 C706 210 796 296 820 424 C840 530 838 690 816 800 C796 896 712 945 600 945 C488 945 404 896 384 800 C362 690 360 530 380 424 C404 296 494 210 600 210 Z';
// Small rounded-triangle beak, pointing down, just below the eyes.
const BEAK_D =
  'M554 454 C578 447 622 447 646 454 C638 480 622 500 600 512 C578 500 562 480 554 454 Z';
// White belly + face patch: one oval from above the eyes down to near the feet.
const PATCH_D =
  'M600 330 C692 330 750 432 758 566 C764 684 750 802 706 880 C682 900 518 900 494 880 C450 802 436 684 442 566 C450 432 508 330 600 330 Z';
// Flippers angle outward like little arms, tapered to a soft point.
const FLIPPER_L_D =
  'M398 505 C348 548 300 640 284 726 C280 750 292 762 310 754 C348 736 376 664 386 590 C390 552 392 524 398 505 Z';
const FLIPPER_R_D =
  'M802 505 C852 548 900 640 916 726 C920 750 908 762 890 754 C852 736 824 664 814 590 C810 552 808 524 802 505 Z';
// Flat feet at the base, pointing slightly outward.
const FOOT_L_D =
  'M462 916 C428 924 398 950 392 978 C388 998 402 1010 430 1010 L552 1010 C576 1010 588 996 580 974 C570 946 540 924 506 915 C490 911 476 911 462 916 Z';
const FOOT_R_D =
  'M738 916 C772 924 802 950 808 978 C812 998 798 1010 770 1010 L648 1010 C624 1010 612 996 620 974 C630 946 660 924 694 915 C710 911 724 911 738 916 Z';
// Toe grooves: two short curves per foot.
const TOES_L_D = [
  'M448 976 C452 986 452 996 448 1004',
  'M508 976 C512 986 512 996 508 1004',
];
const TOES_R_D = [
  'M752 976 C748 986 748 996 752 1004',
  'M692 976 C688 986 688 996 692 1004',
];
// Soft round cheek dots, one on each side of the beak.
const CHEEK_L_D =
  'M470 486 C470 478 480 472 490 472 C500 472 510 478 510 486 C510 494 500 500 490 500 C480 500 470 494 470 486 Z';
const CHEEK_R_D =
  'M690 486 C690 478 700 472 710 472 C720 472 730 478 730 486 C730 494 720 500 710 500 C700 500 690 494 690 486 Z';
// Eyebrow arcs (re-stroked in cream on the navy cap in the colour version).
const BROW_L_D = 'M516 324 Q545 307 574 324';
const BROW_R_D = 'M626 324 Q655 307 684 324';
// Little head tuft: three short curves sprouting from the top of the head.
const TUFT_D = [
  'M566 218 C560 204 560 192 566 182',
  'M600 212 C598 196 602 182 612 172',
  'M634 218 C640 204 640 192 634 182',
];

// Eyes: filled ovals (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}

// ---- The 8 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eyes + eyebrows
  (c) =>
    eye(545, 395, 26, 34, c) +
    eye(655, 395, 26, 34, c) +
    S(BROW_L_D, c) +
    S(BROW_R_D, c),
  // 2 — egg-shaped body outline + beak
  (c) => S(BODY_D, c) + S(BEAK_D, c),
  // 3 — belly + face patch
  (c) => S(PATCH_D, c),
  // 4 — left flipper
  (c) => S(FLIPPER_L_D, c),
  // 5 — right flipper
  (c) => S(FLIPPER_R_D, c),
  // 6 — feet
  (c) => S(FOOT_L_D, c) + S(FOOT_R_D, c),
  // 7 — toe grooves + cheek dots
  (c) =>
    TOES_L_D.map((d) => S(d, c)).join('') +
    TOES_R_D.map((d) => S(d, c)).join('') +
    S(CHEEK_L_D, c) +
    S(CHEEK_R_D, c),
  // 8 — head tuft
  (c) => TUFT_D.map((d) => S(d, c)).join(''),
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
export function colorInner() {
  return [
    // feet first (orange), so the body fill tucks their tops behind the body
    `<path d="${FOOT_L_D}" fill="${ORANGE}"/><path d="${FOOT_R_D}" fill="${ORANGE}"/>`,
    // navy coat: body + flippers
    `<path d="${BODY_D}" fill="${NAVY}"/>`,
    `<path d="${FLIPPER_L_D}" fill="${NAVY}"/><path d="${FLIPPER_R_D}" fill="${NAVY}"/>`,
    // white belly + face patch
    `<path d="${PATCH_D}" fill="#FFFFFF"/>`,
    // gentle shade hugging the inside of the belly patch's bottom edge
    `<path d="M514 878 C544 892 656 892 686 878 C668 894 638 898 600 898 C562 898 532 894 514 878 Z" fill="#F3E9D2" opacity="0.8"/>`,
    // orange beak + pink cheeks
    `<path d="${BEAK_D}" fill="${ORANGE}"/>`,
    `<path d="${CHEEK_L_D}" fill="${PINK}"/><path d="${CHEEK_R_D}" fill="${PINK}"/>`,
    // full navy outline of the master on top
    finalInner(),
    // eyebrows sit on the navy cap: re-stroke them in cream so they stay visible
    S(BROW_L_D, CREAM) + S(BROW_R_D, CREAM),
  ].join('\n');
}

export function pageWrap(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
<rect width="1200" height="1200" fill="${CREAM}"/>
${inner}
</svg>`;
}
