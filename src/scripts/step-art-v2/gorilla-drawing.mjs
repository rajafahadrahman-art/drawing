// Drawinging.com Illustration System v2 — GORILLA (baby) master artwork.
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
const HEAD_D =
  'M600 192 C722 192 818 288 818 402 C818 505 738 598 600 598 C462 598 382 505 382 402 C382 288 478 192 600 192 Z';
// Heart-shaped face patch: two soft lobes at the top, tapering to the chin.
const FACE_D =
  'M600 338 C588 306 552 284 508 290 C458 297 434 342 441 398 C448 452 494 500 544 528 C568 542 584 550 600 550 C616 550 632 542 656 528 C706 500 752 452 759 398 C766 342 742 297 692 290 C648 284 612 306 600 338 Z';
const NOSE_D =
  'M543 468 C543 447 568 438 600 438 C632 438 657 447 657 468 C657 491 631 506 600 506 C569 506 543 491 543 468 Z';
const EAR_L_D =
  'M382 346 C411 346 434 370 434 400 C434 430 410 452 382 452 C354 452 330 428 330 398 C330 368 354 346 382 346 Z';
const EAR_R_D =
  'M818 346 C789 346 766 370 766 400 C766 430 790 452 818 452 C846 452 870 428 870 398 C870 368 846 346 818 346 Z';
// Inner ears: open arcs in the outline (a closed leaf reads as an "eye");
// the colour version fills a small leaf shape underneath the arc.
const INNER_EAR_L_D = 'M362 380 C350 392 350 408 362 420';
const INNER_EAR_R_D = 'M838 380 C850 392 850 408 838 420';
const INNER_EAR_FILL_L = 'M362 380 C350 392 350 408 362 420 C370 408 370 392 362 380 Z';
const INNER_EAR_FILL_R = 'M838 380 C850 392 850 408 838 420 C830 408 830 392 838 380 Z';
// Body outline: open at the top, shoulders tucked in beside the chin.
const BODY_D =
  'M498 582 C446 654 408 740 410 834 C412 908 437 952 483 961 C545 970 655 970 717 961 C763 952 788 908 790 834 C792 740 754 654 702 582';
// Long arms hanging down the body's sides, hands resting on the ground.
const ARM_L_D =
  'M458 630 C420 706 400 816 406 914 C408 942 418 956 436 957 C454 958 464 946 465 922 C464 832 474 744 500 664 C490 636 472 624 458 630 Z';
const ARM_R_D =
  'M742 630 C780 706 800 816 794 914 C792 942 782 956 764 957 C746 958 736 946 735 922 C736 832 726 744 700 664 C710 636 728 624 742 630 Z';
// Feet: two DISTINCT plump ovals side by side at the base, a clear gap
// between them (594 -> 606), tops tucked up under the body's bottom edge.
// (The old pair overlapped by ~44px in the middle and read as one pretzel.)
const FOOT_L_D =
  'M486 956 C486 936 508 926 540 926 C572 926 594 936 594 956 C594 979 570 996 540 996 C510 996 486 979 486 956 Z';
const FOOT_R_D =
  'M714 956 C714 936 692 926 660 926 C628 926 606 936 606 956 C606 979 630 996 660 996 C690 996 714 979 714 956 Z';
const CHEST_D =
  'M600 645 C655 645 690 680 690 726 C690 772 652 803 600 803 C548 803 510 772 510 726 C510 680 545 645 600 645 Z';
const TUFT_D = 'M548 206 Q560 168 580 200 Q592 164 610 196 Q624 166 642 202';

// Eyes: filled ovals (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}

// ---- The 9 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eyes + eyebrows
  (c) =>
    eye(533, 398, 22, 28, c) +
    eye(667, 398, 22, 28, c) +
    S('M503 350 Q533 335 563 350', c) +
    S('M637 350 Q667 335 697 350', c),
  // 2 — heart-shaped face patch
  (c) => S(FACE_D, c),
  // 3 — nose + nostrils + mouth
  (c) =>
    S(NOSE_D, c) +
    `<circle cx="573" cy="477" r="9" fill="${c}"/>` +
    `<circle cx="627" cy="477" r="9" fill="${c}"/>` +
    S('M600 506 C600 513 600 517 600 521', c) +
    S('M552 530 Q600 556 648 530', c),
  // 4 — head outline + ears
  (c) => S(HEAD_D, c) + S(EAR_L_D, c) + S(EAR_R_D, c),
  // 5 — body outline
  (c) => S(BODY_D, c),
  // 6 — arms + hands (long arms down to the ground)
  (c) => S(ARM_L_D, c) + S(ARM_R_D, c),
  // 7 — feet
  (c) => S(FOOT_L_D, c) + S(FOOT_R_D, c),
  // 8 — fingers + toes
  (c) =>
    S('M420 914 C418 928 420 940 426 946', c) +
    S('M436 917 C435 931 437 943 442 948', c) +
    S('M452 912 C451 926 452 938 457 944', c) +
    S('M780 914 C782 928 780 940 774 946', c) +
    S('M764 917 C765 931 763 943 758 948', c) +
    S('M748 912 C749 926 748 938 743 944', c) +
    S('M514 960 C512 970 512 978 515 984', c) +
    S('M540 962 C539 972 539 980 541 986', c) +
    S('M566 960 C568 970 568 978 565 984', c) +
    S('M634 960 C632 970 632 978 635 984', c) +
    S('M660 962 C661 972 661 980 659 986', c) +
    S('M686 960 C688 970 688 978 685 984', c),
  // 9 — fur tuft + chest patch + inner ears
  (c) => S(TUFT_D, c) + S(CHEST_D, c) + S(INNER_EAR_L_D, c) + S(INNER_EAR_R_D, c),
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
const FUR = '#75808E'; // soft charcoal-grey
const TAN = '#F0CD9F'; // face patch, chest, inner ears
const NOSE_FILL = '#59636F';
const BODY_FILL_D =
  'M498 582 C446 654 408 740 410 834 C412 908 437 952 483 961 C545 970 655 970 717 961 C763 952 788 908 790 834 C792 740 754 654 702 582 C660 602 540 602 498 582 Z';

export function colorInner() {
  return [
    // body, then arms and feet in front of it, then the head on top
    `<path d="${BODY_FILL_D}" fill="${FUR}"/>`,
    // gentle shade hugging the inside of the body's bottom edge
    `<path d="M490 950 C550 959 650 959 710 950 C690 966 640 974 596 973 C548 972 508 964 490 950 Z" fill="#646F7D" opacity="0.55"/>`,
    `<path d="${ARM_L_D}" fill="${FUR}"/><path d="${ARM_R_D}" fill="${FUR}"/>`,
    `<path d="${FOOT_L_D}" fill="${FUR}"/><path d="${FOOT_R_D}" fill="${FUR}"/>`,
    `<path d="${HEAD_D}" fill="${FUR}"/>`,
    `<path d="${EAR_L_D}" fill="${FUR}"/><path d="${EAR_R_D}" fill="${FUR}"/>`,
    // tan face patch + chest patch, nose, inner ears
    `<path d="${FACE_D}" fill="${TAN}"/>`,
    `<path d="${CHEST_D}" fill="${TAN}"/>`,
    `<path d="${NOSE_D}" fill="${NOSE_FILL}"/>`,
    `<path d="${INNER_EAR_FILL_L}" fill="${TAN}"/><path d="${INNER_EAR_FILL_R}" fill="${TAN}"/>`,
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
