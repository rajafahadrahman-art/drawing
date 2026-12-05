// Drawinging.com Illustration System v2 — TIGER master artwork.
// ONE master illustration (cute front-facing tiger HEAD), divided into
// 8 cumulative layers. Every step image is a reveal of THIS module:
// previous layers in navy, only the newest layer in coral.
// Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const W = (d, c) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
const FW = (d, c) => `<path d="${d}" fill="${c}"/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
// Big round face, wider than tall, full cheeks. Centre ~ (600, 644).
const FACE_D =
  'M600 336 C726 334 824 402 862 516 C894 612 888 730 830 822 C772 912 692 952 600 952 C508 952 428 912 370 822 C312 730 306 612 338 516 C376 402 474 338 600 336 Z';
// Wide muzzle patch: two rounded hills with a soft valley at the top centre.
const MUZZLE_D =
  'M600 728 C570 702 518 696 482 718 C446 740 436 790 460 828 C484 866 540 886 600 886 C660 886 716 866 740 828 C764 790 754 740 718 718 C682 696 630 702 600 728 Z';
// Round teddy ears at the top corners of the head, overlapping the face outline.
const EAR_L_D =
  'M278 453 C246 421 242 351 282 309 C316 269 382 273 414 313 C440 347 432 407 396 435 C362 457 312 469 278 453 Z';
const EAR_R_D =
  'M922 453 C954 421 958 351 918 309 C884 269 818 273 786 313 C760 347 768 407 804 435 C838 457 888 469 922 453 Z';
const INNER_EAR_L_D =
  'M310 417 C288 393 288 355 310 333 C334 313 368 317 382 339 C394 359 386 391 364 407 C344 421 324 427 310 417 Z';
const INNER_EAR_R_D =
  'M890 417 C912 393 912 355 890 333 C866 313 832 317 818 339 C806 359 814 391 836 407 C856 421 876 427 890 417 Z';
// Broad rounded-triangle nose sitting on top of the muzzle.
const NOSE_D =
  'M600 706 C642 706 670 724 668 750 C666 778 636 798 600 798 C564 798 534 778 532 750 C530 724 558 706 600 706 Z';
const MOUTH_D = [
  'M600 798 C600 810 600 816 600 824',
  'M600 824 C586 846 562 850 546 834',
  'M600 824 C614 846 638 850 654 834',
];
const CHIN_D = 'M546 908 C570 926 630 926 654 908';
// Whiskers: three per side, fanning out from the muzzle.
const WHISKERS_L = [
  'M452 762 C388 746 322 744 262 756',
  'M448 796 C380 794 312 800 252 816',
  'M454 830 C390 846 328 862 276 886',
];
const WHISKERS_R = [
  'M748 762 C812 746 878 744 938 756',
  'M752 796 C820 794 888 800 948 816',
  'M746 830 C810 846 872 862 924 886',
];
// Forehead stripes: bold wedges, wide at the top edge, pointed tips, never meeting.
const FOREHEAD_STRIPES = [
  'M577 342 C588 380 595 416 600 452 C605 416 612 380 623 342 C608 334 592 334 577 342 Z',
  'M462 358 C472 388 490 416 508 438 C506 404 498 374 486 348 C476 346 466 350 462 358 Z',
  'M738 358 C728 388 710 416 692 438 C694 404 702 374 714 348 C724 346 734 350 738 358 Z',
];
// Cheek stripes: three chunky wedges per cheek, starting just inside the face
// edge, tips pointing inward. Kept clear of the whisker fan below.
const CHEEK_STRIPES_L = [
  'M330 538 C366 548 400 558 428 572 C400 584 368 590 338 594 C330 576 328 556 330 538 Z',
  'M324 632 C362 640 396 650 424 662 C396 674 364 680 332 686 C324 668 322 650 324 632 Z',
  'M338 706 C372 700 402 698 428 700 C410 722 382 740 352 752 C340 738 334 722 338 706 Z',
];
const CHEEK_STRIPES_R = [
  'M870 538 C834 548 800 558 772 572 C800 584 832 590 862 594 C870 576 872 556 870 538 Z',
  'M876 632 C838 640 804 650 776 662 C804 674 836 680 868 686 C876 668 878 650 876 632 Z',
  'M862 706 C828 700 798 698 772 700 C790 722 818 740 848 752 C860 738 866 722 862 706 Z',
];
// Small stripes under the eyes.
const UNDEREYE_STRIPES = [
  'M454 616 C472 634 482 650 481 678 C465 658 455 638 454 616 Z',
  'M746 616 C728 634 718 650 719 678 C735 658 745 638 746 616 Z',
];
// Fluffy fur zigzags on the lower cheeks, clear of the whisker fan.
const FUR_L = 'M416 878 L386 898 L424 910 L396 932 L434 942';
const FUR_R = 'M784 878 L814 898 L776 910 L804 932 L766 942';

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
    eye(488, 556, 30, 37, c) +
    eye(712, 556, 30, 37, c) +
    S('M452 488 Q488 468 524 488', c) +
    S('M676 488 Q712 468 748 488', c),
  // 2 — face outline + muzzle patch
  (c) => S(FACE_D, c) + S(MUZZLE_D, c),
  // 3 — ears + inner ears
  (c) => S(EAR_L_D, c) + S(EAR_R_D, c) + S(INNER_EAR_L_D, c) + S(INNER_EAR_R_D, c),
  // 4 — nose + mouth + chin
  (c) => S(NOSE_D, c) + MOUTH_D.map((d) => S(d, c)).join('') + S(CHIN_D, c),
  // 5 — whiskers
  (c) => WHISKERS_L.map((d) => W(d, c)).join('') + WHISKERS_R.map((d) => W(d, c)).join(''),
  // 6 — forehead stripes
  (c) => FOREHEAD_STRIPES.map((d) => FW(d, c)).join(''),
  // 7 — cheek stripes
  (c) =>
    CHEEK_STRIPES_L.map((d) => FW(d, c)).join('') +
    CHEEK_STRIPES_R.map((d) => FW(d, c)).join(''),
  // 8 — under-eye stripes + cheek fur zigzags
  (c) => UNDEREYE_STRIPES.map((d) => FW(d, c)).join('') + S(FUR_L, c) + S(FUR_R, c),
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
const FUR_ORANGE = '#F68B1F';
const MUZZLE_CREAM = '#FFF1D6';
const PINK = '#F6A9BC';
const NOSE_PINK = '#F2789F';

export function colorInner() {
  return [
    // ears (behind the face edge they overlap), then the face fill
    `<path d="${EAR_L_D}" fill="${FUR_ORANGE}"/><path d="${EAR_R_D}" fill="${FUR_ORANGE}"/>`,
    `<path d="${FACE_D}" fill="${FUR_ORANGE}"/>`,
    // cream muzzle, pink inner ears, pink nose
    `<path d="${MUZZLE_D}" fill="${MUZZLE_CREAM}"/>`,
    `<path d="${INNER_EAR_L_D}" fill="${PINK}"/><path d="${INNER_EAR_R_D}" fill="${PINK}"/>`,
    `<path d="${NOSE_D}" fill="${NOSE_PINK}"/>`,
    // full navy outline of the master on top (stripes + eyes are filled navy in the layers)
    finalInner(),
  ].join('\n');
}

export function pageWrap(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
<rect width="1200" height="1200" fill="${CREAM}"/>
${inner}
</svg>`;
}
