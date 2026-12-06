// Drawinging.com Illustration System v2 — RAT master artwork.
// ONE master illustration, divided into 9 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Subject: a real pet rat in side view facing LEFT — pointed snout, big
// round ear, plump body, little front paws, one long slim hind foot, and
// a long tapering tail curving behind the rump.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
const HEAD_TOP_D = 'M172 566 C190 505 245 452 330 432 C395 417 455 432 492 472';
const HEAD_JAW_D = 'M172 566 C186 616 228 654 290 669 C348 683 402 677 446 652';
const EAR_D =
  'M392 428 C368 362 396 288 462 282 C528 276 568 330 556 398 C548 442 510 466 472 456';
const INNER_EAR_D = 'M424 402 C412 354 430 316 462 311 C494 306 516 336 509 378 C503 408 481 423 459 417';
const BACK_D = 'M492 472 C600 420 760 425 852 492 C902 528 926 596 918 676';
const BELLY_D = 'M446 650 C500 740 600 790 720 792 C810 793 880 770 912 726';
const NOSE_D = 'M164 546 C176 536 194 542 198 556 C202 570 192 582 178 582 C164 582 156 562 164 546 Z';
// Tail edges share points with the back line so the tail branches cleanly
// off the rump: the top edge starts ON the back curve at (920,638) and the
// bottom edge starts exactly at the back line's end point (918,676).
const TAIL_TOP_D = 'M920 638 C1000 650 1052 710 1046 782 C1041 838 992 868 936 868';
const TAIL_BOT_D = 'M918 676 C988 686 1028 732 1024 786 C1020 830 984 856 936 868';

// Eyes: filled ovals (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}

// ---- The 9 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eye + eyebrow
  (c) => eye(330, 522, 22, 27, c) + S('M304 480 Q330 465 357 478', c),
  // 2 — head outline: forehead over the pointed snout + jaw underneath
  (c) => S(HEAD_TOP_D, c) + S(HEAD_JAW_D, c),
  // 3 — big round ear + inner ear
  (c) => S(EAR_D, c) + S(INNER_EAR_D, c),
  // 4 — back line + rump
  (c) => S(BACK_D, c),
  // 5 — belly line + near front leg and foot
  (c) =>
    S(BELLY_D, c) +
    S('M478 692 C470 762 471 824 477 868', c) +
    S('M524 716 C520 780 521 826 524 862', c) +
    S('M477 868 C490 880 512 880 524 862', c),
  // 6 — near hind leg: rear edge down from the rump, slim elongated foot
  // along the ground (rounded toe, low top edge), then the leg's front
  // edge bends up from the ankle and ends ON the belly line; a short fold
  // line sits just above the foot at the ankle
  (c) =>
    S('M918 676 C912 748 902 816 888 878', c) +
    S('M888 878 C820 886 756 886 706 884', c) +
    S('M706 884 C690 883 688 868 702 858', c) +
    S('M702 858 C750 852 810 845 850 838 C860 810 870 775 878 745', c) +
    S('M808 847 C822 837 836 833 848 836', c),
  // 7 — far front leg
  (c) =>
    S('M552 740 C546 786 547 820 553 850', c) +
    S('M596 762 C593 800 593 822 591 846', c) +
    S('M553 850 C565 861 582 860 591 846', c),
  // 8 — long tail curving behind the rump (two edges meeting at the tip)
  (c) => S(TAIL_TOP_D, c) + S(TAIL_BOT_D, c),
  // 9 — details: nose, smile, whiskers, tail rings, toe lines
  (c) =>
    `<path d="${NOSE_D}" fill="${c}"/>` +
    S('M198 608 C220 620 246 620 264 608', c) +
    S('M206 552 C158 540 112 540 76 552', c) +
    S('M208 572 C162 570 118 576 84 590', c) +
    S('M210 590 C174 598 142 612 118 630', c) +
    S('M986 654 C980 666 979 678 983 690', c) +
    S('M1032 760 C1026 772 1025 784 1028 794', c) +
    S('M1002 822 C996 830 992 838 991 846', c) +
    S('M486 868 C492 874 500 874 506 869', c) +
    S('M562 852 C568 857 576 857 582 853', c) +
    S('M708 874 C714 880 724 881 730 877', c) +
    S('M734 877 C740 882 750 882 756 878', c),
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
const GREY = '#C9CED8'; // soft grey fur
const GREY_FAR = '#D8DCE3'; // lighter grey for far-side limbs
const PINK = '#F6A9BC';
const PINK_DEEP = '#F28BB4';

const BODY_FILL_D =
  'M172 566 C190 505 245 452 330 432 C395 417 455 432 492 472 C600 420 760 425 852 492 C902 528 926 596 918 676 C916 694 914 712 912 726 C880 770 810 793 720 792 C600 790 500 740 446 651 C402 677 348 683 290 669 C228 654 186 616 172 566 Z';
const TAIL_FILL_D =
  'M920 638 C1000 650 1052 710 1046 782 C1041 838 992 868 936 868 C984 856 1020 830 1024 786 C1028 732 988 686 918 676 C917 663 918 650 920 638 Z';
const BELLY_PATCH_D =
  'M470 664 C506 734 602 780 714 784 C772 786 838 776 888 748 C850 792 756 810 652 798 C556 787 494 730 470 664 Z';
const EAR_FILL_D =
  'M392 428 C368 362 396 288 462 282 C528 276 568 330 556 398 C548 442 510 466 472 456 C446 440 418 432 392 428 Z';
const INNER_EAR_FILL_D =
  'M424 402 C412 354 430 316 462 311 C494 306 516 336 509 378 C503 408 481 423 459 417 C444 415 430 410 424 402 Z';
const NEAR_FRONT_FILL_D =
  'M478 692 C470 762 471 824 477 868 C490 880 512 880 524 862 C521 826 520 780 524 716 C509 700 492 694 478 692 Z';
const NEAR_FRONT_PAW_D =
  'M477 868 C490 880 512 880 524 862 C524 854 523 847 521 841 C507 851 491 851 479 843 C477 851 476 860 477 868 Z';
const FAR_FRONT_FILL_D =
  'M552 740 C546 786 547 820 553 850 C565 861 582 860 591 846 C593 822 593 800 596 762 C582 748 566 742 552 740 Z';
const FAR_FRONT_PAW_D =
  'M553 850 C565 861 582 860 591 846 C591 840 590 834 589 829 C578 837 564 838 555 832 C554 838 553 844 553 850 Z';
// Near hind leg + foot silhouette (grey like the leg): rear edge, ground
// edge, rounded toe, low foot top and leg front edge up to the belly line,
// closing back along the rump — matching layer 6.
const NEAR_HIND_FILL_D =
  'M918 676 C912 748 902 816 888 878 C820 886 756 886 706 884 C690 883 688 868 702 858 C750 852 810 845 850 838 C860 810 870 775 878 745 C892 722 906 698 918 676 Z';
// Pink only on the toe end (front third of the foot).
const NEAR_HIND_FOOT_D =
  'M702 858 C722 855 738 853 755 851 C751 862 751 874 755 885 C730 886 714 885 706 884 C690 883 688 868 702 858 Z';

export function colorInner() {
  return [
    // tail (behind body)
    `<path d="${TAIL_FILL_D}" fill="${PINK}"/>`,
    // far-side limbs (lighter grey, pink paws)
    `<path d="${FAR_FRONT_FILL_D}" fill="${GREY_FAR}"/>`,
    `<path d="${FAR_FRONT_PAW_D}" fill="${PINK}"/>`,
    // body + soft white belly patch
    `<path d="${BODY_FILL_D}" fill="${GREY}"/>`,
    `<path d="${BELLY_PATCH_D}" fill="#FBF3E4" opacity="0.85"/>`,
    // near hind leg (grey) with pink only on the toe end of its slim foot
    `<path d="${NEAR_HIND_FILL_D}" fill="${GREY}"/>`,
    `<path d="${NEAR_HIND_FOOT_D}" fill="${PINK}"/>`,
    // near front leg (grey) with pink paw
    `<path d="${NEAR_FRONT_FILL_D}" fill="${GREY}"/>`,
    `<path d="${NEAR_FRONT_PAW_D}" fill="${PINK}"/>`,
    // ear + pink inner ear
    `<path d="${EAR_FILL_D}" fill="${GREY}"/>`,
    `<path d="${INNER_EAR_FILL_D}" fill="${PINK}"/>`,
    // full navy outline of the master on top
    finalInner(),
    // pink nose with navy outline (finalInner paints it navy-filled)
    `<path d="${NOSE_D}" fill="${PINK_DEEP}" stroke="${NAVY}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round"/>`,
  ].join('\n');
}

export function pageWrap(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
<rect width="1200" height="1200" fill="${CREAM}"/>
${inner}
</svg>`;
}
