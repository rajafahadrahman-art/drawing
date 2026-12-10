// Drawinging.com Illustration System v2 — BULL master artwork.
// ONE master illustration, divided into 10 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Subject: cute bull in side view facing LEFT — big head with a wide
// muzzle, two horns sweeping up, ears under the horns, shoulder hump,
// sturdy body, four legs with hooves, tail with tuft, gold nose ring.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const GOLD = '#DFA32E';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
const HEAD_D =
  'M330 296 C402 294 450 330 464 402 C476 464 468 542 432 594 C400 638 332 654 270 638 C208 622 178 562 180 472 C182 380 242 298 330 296 Z';
// Wide muzzle: a closed oval fully inside the head outline (no shared edge).
const MUZZLE_D =
  'M276 486 C326 484 358 514 359 562 C360 608 326 638 277 640 C228 642 194 614 193 563 C192 514 226 488 276 486 Z';
// Near horn: roots wide on the poll, sweeps up and HOOKS forward — a
// thick curved crescent, tip pointing up-left.
const HORN_NEAR_D =
  'M274 312 C246 282 224 248 218 208 C217 196 228 191 238 199 C256 232 286 268 334 298 C316 311 290 317 274 312 Z';
// Far horn: a touch smaller, sweeps up and hooks back, tip clear of the
// near horn so the two never tangle.
const HORN_FAR_D =
  'M386 302 C400 268 420 238 440 212 C448 203 459 209 459 220 C460 252 452 282 438 308 C422 314 398 310 386 302 Z';
// Near ear: ONE open curve that leaves the head's front edge, bulges out
// into a broad blade pointing left, and lands back on the head edge —
// the head edge itself is the ear's inner boundary, so no second curve
// ever knots against it (goat-ear construction).
const EAR_NEAR_D =
  'M228 326 C176 308 124 318 114 348 C105 377 132 402 168 404 C178 405 188 402 194 398';
// Far ear: small leaf tucked right behind the far horn's base, mostly on
// the head, clear above the back line so it never crosses it.
const EAR_FAR_D =
  'M424 312 C444 286 482 278 500 292 C490 318 458 330 438 324 C428 321 420 318 424 312 Z';
const INNER_EAR_NEAR_D = 'M200 344 C168 332 138 338 132 356 C127 372 140 386 158 386';
const INNER_EAR_FAR_D = 'M448 304 C464 292 482 290 490 296';
// Back line: from the head's top-back, up over the shoulder hump, along
// the back and down the rump to belly level.
const BACK_D =
  'M455 352 C515 328 565 312 622 315 C665 317 692 331 745 333 C835 336 945 338 983 364 C1010 383 1021 426 1013 480 C1009 545 993 628 958 690';
const CHEST_D = 'M432 594 C462 630 492 664 516 698';
const LEG_NF_D =
  'M524 694 C520 766 520 842 523 912 C524 920 578 920 579 912 C582 840 582 768 578 702';
const LEG_FF_D =
  'M594 702 C592 770 592 844 594 908 C595 915 642 915 643 908 C645 842 645 772 642 708';
const BELLY_D = 'M520 700 C650 714 815 705 952 684';
const LEG_NH_D =
  'M906 688 C903 762 903 842 906 912 C907 920 961 920 962 912 C965 840 965 764 960 694';
const LEG_FH_D =
  'M840 694 C838 766 838 842 840 906 C841 913 886 913 887 906 C889 840 889 768 886 698';
// Tail: ONE clean strand leaving the rump's top corner and bowing out
// clear of the silhouette, ending in a closed tuft — no crossings.
const TAIL_D = 'M1008 402 C1042 470 1052 560 1040 646';
const TUFT_D =
  'M1028 634 C1050 648 1056 684 1044 714 C1036 732 1018 730 1012 708 C1006 682 1012 650 1028 634 Z';
// Nose ring: ONE clean circle hanging from the centre of the muzzle's
// bottom edge, crossing the chin line at its flattest point.
const RING_D =
  'M272 644 C287 644 300 657 300 672 C300 687 287 700 272 700 C257 700 244 687 244 672 C244 657 257 644 272 644 Z';
const NOSTRIL_L_D =
  'M230 561 C238 561 243 566 243 573 C243 580 238 585 230 585 C222 585 217 580 217 573 C217 566 222 561 230 561 Z';
const NOSTRIL_R_D =
  'M302 564 C310 564 315 569 315 576 C315 583 310 588 302 588 C294 588 289 583 289 576 C289 569 294 564 302 564 Z';
const MOUTH_D = 'M212 614 C242 630 284 630 310 612';

// Eyes: filled ovals (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}

// ---- The 10 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eye + eyebrow
  (c) => eye(322, 430, 23, 29, c) + S('M292 386 Q322 371 352 386', c),
  // 2 — head outline + muzzle
  (c) => S(HEAD_D, c) + S(MUZZLE_D, c),
  // 3 — two horns + two ears
  (c) => S(HORN_FAR_D, c) + S(HORN_NEAR_D, c) + S(EAR_FAR_D, c) + S(EAR_NEAR_D, c),
  // 4 — back line over the hump + rump, and the chest line
  (c) => S(BACK_D, c) + S(CHEST_D, c),
  // 5 — near front leg
  (c) => S(LEG_NF_D, c),
  // 6 — far front leg + belly line
  (c) => S(LEG_FF_D, c) + S(BELLY_D, c),
  // 7 — near hind leg
  (c) => S(LEG_NH_D, c),
  // 8 — far hind leg + tail with tuft
  (c) => S(LEG_FH_D, c) + S(TAIL_D, c) + S(TUFT_D, c),
  // 9 — nose ring
  (c) => S(RING_D, c),
  // 10 — details: nostrils, mouth, inner ears, hoof lines
  (c) =>
    S(NOSTRIL_L_D, c) +
    S(NOSTRIL_R_D, c) +
    S(MOUTH_D, c) +
    S(INNER_EAR_NEAR_D, c) +
    S(INNER_EAR_FAR_D, c) +
    S('M524 878 C542 874 560 874 578 878', c) +
    S('M595 872 C610 869 626 869 642 872', c) +
    S('M907 878 C924 874 943 874 961 878', c) +
    S('M841 870 C856 867 871 867 886 870', c),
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
// Body fill reuses the exact BACK / BELLY / CHEST segments, so the fill
// ends precisely at the outline — nothing hangs below the belly line.
// The closing segment runs up inside the head's back edge; the head fill
// (same coat colour) is drawn over it, so the seam is invisible.
const BODY_FILL_D =
  'M455 352 C515 328 565 312 622 315 C665 317 692 331 745 333 C835 336 945 338 983 364 C1010 383 1021 426 1013 480 C1009 545 993 628 958 690 C815 705 650 714 520 700 C492 664 462 630 432 594 C452 520 458 430 455 352 Z';
const COAT = '#B57E52';
const LEG_FILL = (d) => `<path d="${d}" fill="${COAT}"/>`;
const HOOVES = [
  'M524 878 C542 874 560 874 578 878 L579 912 C578 920 525 920 523 912 Z',
  'M595 872 C610 869 626 869 642 872 L643 908 C642 915 596 915 594 908 Z',
  'M907 878 C924 874 943 874 961 878 L962 912 C961 920 908 920 906 912 Z',
  'M841 870 C856 867 871 867 886 870 L887 906 C886 913 842 913 840 906 Z',
];
// Closed fill region for the near ear: the ear curve plus a return line
// that hugs just inside the head edge (both fills are the coat colour,
// so the seam is invisible under the navy outline drawn on top).
const EAR_NEAR_FILL_D =
  'M228 326 C176 308 124 318 114 348 C105 377 132 402 168 404 C178 405 188 402 194 398 C206 374 216 350 228 326 Z';
const INNER_EAR_FILL_NEAR =
  'M200 344 C168 332 138 338 132 356 C127 372 140 386 158 386 C150 368 172 352 200 344 Z';
const INNER_EAR_FILL_FAR =
  'M448 304 C464 292 482 290 490 296 C478 304 462 306 448 304 Z';

export function colorInner() {
  const legNearF = 'M524 694 C520 766 520 842 523 912 C524 920 578 920 579 912 C582 840 582 768 578 702 C560 697 542 695 524 694 Z';
  const legFarF = 'M594 702 C592 770 592 844 594 908 C595 915 642 915 643 908 C645 842 645 772 642 708 C626 704 610 702 594 702 Z';
  const legNearH = 'M906 688 C903 762 903 842 906 912 C907 920 961 920 962 912 C965 840 965 764 960 694 C942 690 924 688 906 688 Z';
  const legFarH = 'M840 694 C838 766 838 842 840 906 C841 913 886 913 887 906 C889 840 889 768 886 698 C870 696 855 694 840 694 Z';
  return [
    // tail (behind body): strand stroked, tuft filled dark brown
    S(TAIL_D, NAVY) +
      `<path d="${TUFT_D}" fill="#6B4A2F"/>`,
    // far legs (behind body fill's lower edge)
    LEG_FILL(legFarF) + LEG_FILL(legFarH),
    // body + head coat fills
    `<path d="${BODY_FILL_D}" fill="${COAT}"/>`,
    // gentle shade hugging the inside of the belly line (never below it)
    `<path d="M545 703 C665 715 805 706 930 686 C880 695 790 701 700 701 C620 701 570 702 545 703 Z" fill="#8A5A34" opacity="0.35"/>`,
    `<path d="${HEAD_D}" fill="${COAT}"/>`,
    LEG_FILL(legNearF) + LEG_FILL(legNearH),
    // ears + inner ears
    `<path d="${EAR_NEAR_FILL_D}" fill="${COAT}"/><path d="${EAR_FAR_D}" fill="${COAT}"/>`,
    `<path d="${INNER_EAR_FILL_NEAR}" fill="#D89B77"/><path d="${INNER_EAR_FILL_FAR}" fill="#D89B77"/>`,
    // horns (pale) + muzzle (cream)
    `<path d="${HORN_NEAR_D}" fill="#EAD9B0"/><path d="${HORN_FAR_D}" fill="#EAD9B0"/>`,
    `<path d="${MUZZLE_D}" fill="#F5E7CE"/>`,
    // hooves
    HOOVES.map((d) => `<path d="${d}" fill="#4A3F35"/>`).join(''),
    // full navy outline of the master on top
    finalInner(),
    // nose ring re-stroked in gold on top of the outline
    S(RING_D, GOLD),
  ].join('\n');
}

export function pageWrap(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
<rect width="1200" height="1200" fill="${CREAM}"/>
${inner}
</svg>`;
}
