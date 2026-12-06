// Drawinging.com Illustration System v2 — HIPPO master artwork.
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

// ---- Shared path constants (single source of truth for outline + colour) ----
// Head and muzzle are ONE merged silhouette: the outline runs up the left
// side, over the top, down the right side to the muzzle corner (474,566),
// then follows the muzzle's own bottom arc back to (190,572). There is no
// separate head bottom arc, so nothing crosses inside the muzzle.
const HEAD_D =
  'M190 572 C176 516 174 462 180 398 C188 308 250 252 338 250 C434 248 504 318 513 410 C518 468 508 524 474 566 C476 618 410 650 326 651 C242 652 192 624 190 572 Z';
// The muzzle's top arc: one clean interior line, endpoints exactly on the
// silhouette at the muzzle corners.
const MUZZLE_TOP_D =
  'M190 572 C188 520 240 482 326 480 C410 478 472 514 474 566';
// Closed muzzle region (top arc + bottom arc) for the colour fill.
const MUZZLE_FILL_D =
  'M190 572 C188 520 240 482 326 480 C410 478 472 514 474 566 C476 618 410 650 326 651 C242 652 192 624 190 572 Z';
const EAR_L_D =
  'M222 262 C200 240 164 240 152 264 C140 288 158 314 186 316 C208 317 222 300 224 282 C225 274 224 267 222 262 Z';
const EAR_R_D =
  'M448 250 C470 230 506 232 518 254 C529 276 512 300 486 300 C464 300 450 284 449 268 C449 261 449 255 448 250 Z';
const BUMP_L_D = 'M212 490 C210 466 224 452 242 452 C260 452 272 466 272 490';
const BUMP_R_D = 'M330 486 C328 462 342 448 360 448 C378 448 390 462 390 486';
const SMILE_D = 'M212 592 C280 620 400 618 452 588';
// Teeth hang FROM the smile line (endpoints sit on the smile curve) and
// stop well above the muzzle's bottom arc — fully inside the muzzle.
const TOOTH_L_D = 'M258 610 C257 626 261 636 273 636 C285 636 289 626 288 614';
const TOOTH_R_D = 'M356 617 C355 630 359 640 371 640 C383 640 387 629 386 613';
const INNER_EAR_L_D = 'M196 268 C182 260 166 264 164 276 C162 288 174 298 188 296';
const INNER_EAR_R_D = 'M474 256 C490 248 506 250 508 260 C510 270 500 280 488 279';
// Tail: ONE single open curve leaving the rump's rear edge and sweeping
// outward, away from the body edge (no parallel run, no loop, no fill),
// ending in a tiny tuft of 2 short strokes at its tip.
const TAIL_D = 'M1050 428 C1076 444 1090 470 1091 500';
const TAIL_TUFT_1_D = 'M1091 500 C1100 506 1104 514 1102 524';
const TAIL_TUFT_2_D = 'M1091 500 C1083 507 1080 515 1082 525';

// Eyes: filled ovals (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}

// Nostril: small filled oval (in the layer colour).
function nostril(cx, cy, c) {
  return `<ellipse cx="${cx}" cy="${cy}" rx="9" ry="6" fill="${c}"/>`;
}

// ---- The 9 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eyes + eyebrows
  (c) =>
    eye(292, 392, 24, 30, c) +
    eye(392, 386, 22, 28, c) +
    S('M264 346 Q292 331 318 346', c) +
    S('M364 340 Q390 327 414 342', c),
  // 2 — head outline + wide muzzle (merged: silhouette + muzzle top arc)
  (c) => S(HEAD_D, c) + S(MUZZLE_TOP_D, c),
  // 3 — ears + nostril bumps + nostril dots
  (c) =>
    S(EAR_L_D, c) +
    S(EAR_R_D, c) +
    S(BUMP_L_D, c) +
    S(BUMP_R_D, c) +
    nostril(242, 474, c) +
    nostril(360, 470, c),
  // 4 — smile + two teeth
  (c) => S(SMILE_D, c) + S(TOOTH_L_D, c) + S(TOOTH_R_D, c),
  // 5 — chest + back line + rump + belly line (the barrel body)
  (c) =>
    S('M460 606 C492 642 528 676 552 706', c) +
    S('M500 350 C600 306 820 296 936 310 C1018 320 1052 386 1054 486 C1056 586 1036 668 990 704', c) +
    S('M556 712 C690 738 860 736 962 706', c),
  // 6 — front legs (near + far), short and sturdy
  (c) =>
    S('M572 716 C570 776 570 838 573 894 C574 902 628 902 629 894 C631 836 631 780 628 722', c) +
    S('M656 722 C654 778 654 836 656 888 C657 895 702 895 703 888 C705 834 705 778 702 724', c),
  // 7 — hind legs (near + far)
  (c) =>
    S('M884 712 C882 774 882 838 885 894 C886 902 932 902 933 894 C935 836 934 776 930 714', c) +
    S('M940 700 C939 760 939 826 941 888 C942 895 984 895 985 888 C987 826 986 756 978 694', c),
  // 8 — tiny tail + toenails
  (c) =>
    S(TAIL_D, c) +
    S(TAIL_TUFT_1_D, c) +
    S(TAIL_TUFT_2_D, c) +
    S('M584 884 C589 876 597 876 601 884', c) +
    S('M606 884 C611 876 619 876 623 884', c) +
    S('M664 878 C669 871 676 871 680 878', c) +
    S('M684 878 C689 871 696 871 700 878', c) +
    S('M893 884 C898 876 906 876 910 884', c) +
    S('M914 884 C919 876 927 876 931 884', c) +
    S('M949 878 C954 871 961 871 965 878', c) +
    S('M968 878 C973 871 980 871 984 878', c),
  // 9 — finishing details: inner ears + cheek lines
  (c) =>
    S(INNER_EAR_L_D, c) +
    S(INNER_EAR_R_D, c) +
    S('M206 538 C198 554 198 572 206 588', c) +
    S('M458 534 C466 550 466 568 458 582', c),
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
const SKIN = '#B8B3D1'; // soft grey-lavender
const BODY_FILL_D =
  'M500 350 C600 306 820 296 936 310 C1018 320 1052 386 1054 486 C1056 586 1036 668 990 704 C962 716 940 712 900 712 C800 730 660 732 556 712 C530 680 494 644 460 606 C456 536 474 428 500 350 Z';
const INNER_EAR_FILL_L =
  'M196 268 C182 260 166 264 164 276 C162 288 174 298 188 296 C184 284 186 274 196 268 Z';
const INNER_EAR_FILL_R =
  'M474 256 C490 248 506 250 508 260 C510 270 500 280 488 279 C490 268 484 260 474 256 Z';

export function colorInner() {
  const legNearF = 'M572 716 C570 776 570 838 573 894 C574 902 628 902 629 894 C631 836 631 780 628 722 Z';
  const legFarF = 'M656 722 C654 778 654 836 656 888 C657 895 702 895 703 888 C705 834 705 778 702 724 Z';
  const legNearH = 'M884 712 C882 774 882 838 885 894 C886 902 932 902 933 894 C935 836 934 776 930 714 Z';
  const legFarH = 'M940 700 C939 760 939 826 941 888 C942 895 984 895 985 888 C987 826 986 756 978 694 Z';
  const LEG_FILL = (d) => `<path d="${d}" fill="${SKIN}"/>`;
  return [
    // tail (behind body)
    S(TAIL_D, NAVY) + S(TAIL_TUFT_1_D, NAVY) + S(TAIL_TUFT_2_D, NAVY),
    // far legs (body fill covers their tops)
    LEG_FILL(legFarF) + LEG_FILL(legFarH),
    // body + head skin fills
    `<path d="${BODY_FILL_D}" fill="${SKIN}"/>`,
    // gentle shade hugging the inside of the belly line (its lower edge
    // stays ~10px ABOVE the belly outline everywhere — no sliver below)
    `<path d="M566 696 C696 720 856 718 952 692 C946 706 916 718 862 722 C742 727 620 714 566 696 Z" fill="#CFC9E4" opacity="0.7"/>`,
    `<path d="${HEAD_D}" fill="${SKIN}"/>`,
    LEG_FILL(legNearF) + LEG_FILL(legNearH),
    // ears + inner ears
    `<path d="${EAR_L_D}" fill="${SKIN}"/><path d="${EAR_R_D}" fill="${SKIN}"/>`,
    `<path d="${INNER_EAR_FILL_L}" fill="#F6A9BC"/><path d="${INNER_EAR_FILL_R}" fill="#F6A9BC"/>`,
    // pink muzzle + cream teeth
    `<path d="${MUZZLE_FILL_D}" fill="#F4B8C9"/>`,
    `<path d="${TOOTH_L_D} Z" fill="#FFF6E6"/><path d="${TOOTH_R_D} Z" fill="#FFF6E6"/>`,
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
