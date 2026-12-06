// Drawinging.com Illustration System v2 — RACCOON master artwork.
// ONE master illustration, divided into 9 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Front-facing sitting raccoon: mask band across the eyes, cream muzzle
// and belly, big ringed tail curling up beside the body (viewer's right).

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const F = (d, fill, c) =>
  `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round"/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
const HEAD_D =
  'M580 208 C668 208 736 262 762 344 C786 420 772 500 716 548 C676 582 628 592 580 590 C520 592 462 576 424 538 C382 496 368 424 386 350 C406 266 486 208 580 208 Z';
// Bandit mask: one clean band across the face, tapered points at the cheeks,
// shallow dip in the middle so both eyes sit comfortably inside it.
const MASK_D =
  'M396 366 C448 334 520 326 580 328 C640 326 712 334 764 366 C762 402 736 434 692 448 C646 461 612 448 580 448 C548 448 514 461 468 448 C424 434 398 402 396 366 Z';
const EAR_L_D =
  'M446 272 C424 236 414 192 420 150 C452 162 490 192 508 230 C494 262 468 278 446 272 Z';
const EAR_R_D =
  'M714 272 C736 236 746 192 740 150 C708 162 670 192 652 230 C666 262 692 278 714 272 Z';
const INNER_EAR_L_D = 'M446 240 C437 218 433 198 435 179 C452 191 467 207 475 225';
const INNER_EAR_R_D = 'M714 240 C723 218 727 198 725 179 C708 191 693 207 685 225';
const INNER_EAR_FILL_L =
  'M448 242 C438 220 434 199 437 180 C454 192 469 208 477 226 C468 239 457 246 448 242 Z';
const INNER_EAR_FILL_R =
  'M712 242 C722 220 726 199 723 180 C706 192 691 208 683 226 C692 239 703 246 712 242 Z';
const MUZZLE_D =
  'M580 460 C638 460 676 490 674 526 C672 560 634 582 580 583 C526 582 488 560 486 526 C484 490 522 460 580 460 Z';
const NOSE_D =
  'M557 490 C569 482 591 482 603 490 C605 504 595 516 580 516 C565 516 555 504 557 490 Z';
const BODY_L_D = 'M448 500 C398 578 372 676 378 786 C383 886 452 960 580 966';
const BODY_R_D = 'M712 500 C762 578 788 676 782 786 C777 886 708 960 580 966';
const BELLY_D =
  'M580 622 C660 622 712 694 710 782 C708 866 654 928 580 928 C506 928 452 866 450 782 C448 694 500 622 580 622 Z';
const ARM_L_D =
  'M456 644 C426 708 420 794 440 864 C447 886 469 888 477 870 C490 806 490 724 480 660 C475 646 464 636 456 644 Z';
const ARM_R_D =
  'M704 644 C734 708 740 794 720 864 C713 886 691 888 683 870 C670 806 670 724 680 660 C685 646 696 636 704 644 Z';
const FOOT_L_D =
  'M336 970 C334 944 368 926 412 926 C456 926 488 944 486 968 C484 990 452 1000 412 1000 C372 1000 338 992 336 970 Z';
const FOOT_R_D =
  'M676 968 C674 944 706 926 748 926 C790 926 824 944 822 968 C820 992 788 1000 748 1000 C708 1000 678 990 676 968 Z';
// Big bushy tail standing beside the body, root tucked at the body's
// lower-right, tip rounded at the top.
const TAIL_D =
  'M758 902 C860 922 962 878 992 762 C1012 668 1000 572 936 544 C892 526 852 552 842 606 C830 690 818 796 792 884 C786 900 772 906 758 902 Z';
// Ring lines across the tail, following its curve (inset from the edges so
// the thick colour bands stay inside the tail).
const RINGS_D = [
  'M838 846 C884 858 932 850 962 812',
  'M852 730 C900 742 946 736 968 706',
  'M868 622 C900 634 934 630 954 602',
];

// Eye shape path (shared by step layers and the colour version).
function eyeD(cx, cy, w, h) {
  return `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
}
// Eyes: filled ovals (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  return `<path d="${eyeD(cx, cy, w, h)}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}
const dot = (cx, cy, c) => `<circle cx="${cx}" cy="${cy}" r="4.5" fill="${c}"/>`;

// Step-9 small details EXCEPT the tail rings (kept separate so the colour
// version can render the rings as filled bands instead of thin lines).
function details9(c) {
  return (
    S(INNER_EAR_L_D, c) +
    S(INNER_EAR_R_D, c) +
    dot(522, 524, c) + dot(514, 540, c) + dot(638, 524, c) + dot(646, 540, c) +
    // finger lines on the paws
    S('M452 846 C450 854 450 862 452 870', c) +
    S('M468 848 C466 856 466 864 468 872', c) +
    S('M692 848 C694 856 694 864 692 872', c) +
    S('M708 846 C710 854 710 862 708 870', c) +
    // toe lines on the feet
    S('M388 940 C386 950 386 960 388 970', c) +
    S('M436 940 C434 950 434 960 436 970', c) +
    S('M724 940 C722 950 722 960 724 970', c) +
    S('M772 940 C770 950 770 960 772 970', c)
  );
}

// ---- The 9 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eyes
  (c) => eye(502, 390, 25, 31, c) + eye(658, 390, 25, 31, c),
  // 2 — bandit mask band across the eyes
  (c) => S(MASK_D, c),
  // 3 — head outline + two pointed ears
  (c) => S(HEAD_D, c) + S(EAR_L_D, c) + S(EAR_R_D, c),
  // 4 — muzzle + nose + mouth
  (c) =>
    S(MUZZLE_D, c) +
    S(NOSE_D, c) +
    S('M580 516 L580 530', c) +
    S('M580 530 C568 542 554 542 546 534', c) +
    S('M580 530 C592 542 606 542 614 534', c),
  // 5 — body outline (two sides meeting at the bottom, top tucked behind head)
  (c) => S(BODY_L_D, c) + S(BODY_R_D, c),
  // 6 — belly patch
  (c) => S(BELLY_D, c),
  // 7 — arms with paws + feet
  (c) => S(ARM_L_D, c) + S(ARM_R_D, c) + S(FOOT_L_D, c) + S(FOOT_R_D, c),
  // 8 — big tail beside the body
  (c) => S(TAIL_D, c),
  // 9 — tail rings + inner ears + whisker dots + finger/toe lines
  (c) => details9(c) + RINGS_D.map((d) => S(d, c)).join(''),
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
const FUR = '#AEB9C4';       // soft grey fur
const MASK_FILL = '#46536A'; // dark navy-grey mask / tail bands
const PATCH = '#FFF1D6';     // cream muzzle + belly
const PINK = '#F6A9BC';
const NOSE_FILL = '#2E3440';
const BODY_FILL_D =
  'M448 500 C398 578 372 676 378 786 C383 886 452 960 580 966 C708 960 777 886 782 786 C788 676 762 578 712 500 C672 548 632 566 580 566 C528 566 488 548 448 500 Z';

// Outline for the colour version: every layer navy, but the tail rings are
// drawn as thick filled bands (below), so only the non-ring details of
// layer 9 are stroked here.
function colorOutline() {
  const parts = [];
  for (let i = 0; i < 8; i++) parts.push(LAYERS[i](NAVY));
  parts.push(details9(NAVY));
  return parts.join('\n');
}

export function colorInner() {
  // Bright eyes for the dark mask: cream eye shape + navy pupil + highlight.
  const brightEye = (cx, cy, w, h) =>
    `<path d="${eyeD(cx, cy, w, h)}" fill="${CREAM}"/>` +
    `<circle cx="${cx}" cy="${cy + 3}" r="12" fill="${NAVY}"/>` +
    `<circle cx="${cx - 5}" cy="${cy - 4}" r="5" fill="${CREAM}"/>`;
  return [
    // tail first (root tucks behind the body), rings as thick dark bands
    `<path d="${TAIL_D}" fill="${FUR}"/>`,
    RINGS_D.map(
      (d) =>
        `<path d="${d}" fill="none" stroke="${MASK_FILL}" stroke-width="36" stroke-linecap="round"/>`
    ).join(''),
    // body + head fills
    `<path d="${BODY_FILL_D}" fill="${FUR}"/>`,
    `<path d="${HEAD_D}" fill="${FUR}"/>`,
    // ears + inner ears
    `<path d="${EAR_L_D}" fill="${FUR}"/><path d="${EAR_R_D}" fill="${FUR}"/>`,
    `<path d="${INNER_EAR_FILL_L}" fill="${PINK}"/><path d="${INNER_EAR_FILL_R}" fill="${PINK}"/>`,
    // arms + feet fills
    `<path d="${ARM_L_D}" fill="${FUR}"/><path d="${ARM_R_D}" fill="${FUR}"/>`,
    `<path d="${FOOT_L_D}" fill="${FUR}"/><path d="${FOOT_R_D}" fill="${FUR}"/>`,
    // cream patches, mask, nose
    `<path d="${BELLY_D}" fill="${PATCH}"/>`,
    `<path d="${MUZZLE_D}" fill="${PATCH}"/>`,
    `<path d="${MASK_D}" fill="${MASK_FILL}"/>`,
    `<path d="${NOSE_D}" fill="${NOSE_FILL}"/>`,
    // full navy outline of the master on top (rings handled as bands above)
    colorOutline(),
    // bright eyes inside the mask
    brightEye(502, 390, 25, 31) + brightEye(658, 390, 25, 31),
  ].join('\n');
}

export function pageWrap(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
<rect width="1200" height="1200" fill="${CREAM}"/>
${inner}
</svg>`;
}
