// Drawinging.com Illustration System v2 — MONKEY master artwork.
// ONE master illustration, divided into 9 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Subject: cute sitting monkey, front view — big round head, heart-shaped
// tan face patch, big round ears at eye level, fur tuft, pear body with
// belly patch, long arms to the ground, splayed feet, long tail that
// sweeps out to the right and ends in a spiral curl.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
const HEAD_D =
  'M600 192 C708 190 794 282 795 396 C796 502 714 596 606 598 C498 600 408 506 406 398 C404 292 494 194 600 192 Z';
// Heart-shaped face patch: two humps over the eyes, dip in the middle,
// wide rounded muzzle at the bottom.
const FACE_PATCH_D =
  'M600 322 C574 295 538 287 510 302 C477 319 462 357 466 403 C470 453 480 493 504 521 C531 552 565 565 600 565 C635 565 669 552 696 521 C720 493 730 453 734 403 C738 357 723 319 690 302 C662 287 626 295 600 322 Z';
const EAR_L_D =
  'M376 312 C420 312 454 350 455 397 C456 446 422 484 378 484 C332 484 298 447 297 398 C296 350 332 312 376 312 Z';
const EAR_R_D =
  'M824 312 C868 312 902 350 903 397 C904 446 870 484 826 484 C780 484 746 447 745 398 C744 350 780 312 824 312 Z';
const TUFT_D =
  'M558 200 C552 172 568 150 584 160 C588 138 608 130 618 146 C632 134 650 148 644 170 C656 174 660 190 650 202';
const BODY_D =
  'M600 586 C680 584 730 660 735 750 C740 836 724 914 688 950 C658 976 542 976 512 950 C476 914 460 836 465 750 C470 660 520 588 600 586 Z';
const BELLY_D =
  'M600 680 C650 682 688 732 689 795 C690 858 650 908 602 910 C552 912 512 860 511 796 C510 734 550 678 600 680 Z';
// Arms: one continuous trace — down the outer edge, around the hand,
// back up the inner edge; both ends land on the body outline.
const ARM_L_D =
  'M478 658 C430 700 402 786 400 872 C399 904 392 928 398 946 C404 964 450 966 457 950 C463 935 460 900 461 856 C462 776 466 714 478 658';
const ARM_R_D =
  'M722 658 C770 700 798 786 800 872 C801 904 808 928 802 946 C796 964 750 966 743 950 C737 935 740 900 739 856 C738 776 734 714 722 658';
const FOOT_L_D =
  'M592 932 C550 922 496 926 473 945 C455 959 459 981 483 988 C523 999 573 990 589 965 C597 951 600 940 592 932 Z';
const FOOT_R_D =
  'M608 932 C650 922 704 926 727 945 C745 959 741 981 717 988 C677 999 627 990 611 965 C603 951 600 940 608 932 Z';
// Tail root tucks behind the right arm (root point sits on the arm's outer
// edge) and sweeps up the right side into a spiral curl.
const TAIL_D =
  'M792 762 C876 738 938 672 950 584 C958 534 932 496 898 500 C868 504 858 534 876 552 C890 569 915 563 917 542';
const INNER_EAR_L_D = 'M358 348 C332 362 320 384 324 408 C328 434 346 448 364 444';
const INNER_EAR_R_D = 'M842 348 C868 362 880 384 876 408 C872 434 854 448 836 444';
const GRIN_D = 'M510 488 C552 524 648 524 690 488';

// Eyes: filled ovals (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}
const dot = (cx, cy, r, c) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/>`;

// ---- The 9 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eyes + eyebrows
  (c) =>
    eye(543, 388, 25, 30, c) +
    eye(657, 388, 25, 30, c) +
    S('M511 334 Q542 319 573 335', c) +
    S('M627 335 Q658 319 689 334', c),
  // 2 — head outline + heart-shaped face patch
  (c) => S(HEAD_D, c) + S(FACE_PATCH_D, c),
  // 3 — big round ears + fur tuft
  (c) => S(EAR_L_D, c) + S(EAR_R_D, c) + S(TUFT_D, c),
  // 4 — pear-shaped body + belly oval
  (c) => S(BODY_D, c) + S(BELLY_D, c),
  // 5 — long arms with hands
  (c) => S(ARM_L_D, c) + S(ARM_R_D, c),
  // 6 — feet at the base of the body
  (c) => S(FOOT_L_D, c) + S(FOOT_R_D, c),
  // 7 — long tail with spiral curl
  (c) => S(TAIL_D, c),
  // 8 — nostril dots + wide grin
  (c) => dot(563, 455, 8, c) + dot(637, 455, 8, c) + S(GRIN_D, c),
  // 9 — finishing details: inner ears, finger lines, toe lines
  (c) =>
    S(INNER_EAR_L_D, c) +
    S(INNER_EAR_R_D, c) +
    S('M412 934 C410 944 411 952 415 958', c) +
    S('M433 938 C432 948 433 955 437 961', c) +
    S('M788 934 C790 944 789 952 785 958', c) +
    S('M767 938 C768 948 767 955 763 961', c) +
    S('M494 968 C492 976 493 983 497 988', c) +
    S('M520 972 C519 980 520 987 524 991', c) +
    S('M546 970 C545 978 546 985 550 989', c) +
    S('M706 968 C708 976 707 983 703 988', c) +
    S('M680 972 C681 980 680 987 676 991', c) +
    S('M654 970 C655 978 654 985 650 989', c),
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
const FUR = '#8B5E34';
const TAN = '#F5DCBC';
const PINK = '#F6A9BC';
const HAND_FILL_L =
  'M402 908 C399 926 396 940 401 951 C407 965 449 965 455 951 C459 939 456 922 452 908 C436 914 418 914 402 908 Z';
const HAND_FILL_R =
  'M798 908 C801 926 804 940 799 951 C793 965 751 965 745 951 C741 939 744 922 748 908 C764 914 782 914 798 908 Z';
const INNER_EAR_FILL_L =
  'M358 348 C332 362 320 384 324 408 C328 434 346 448 364 444 C352 418 352 376 358 348 Z';
const INNER_EAR_FILL_R =
  'M842 348 C868 362 880 384 876 408 C872 434 854 448 836 444 C848 418 848 376 842 348 Z';

export function colorInner() {
  return [
    // tail (behind everything): brown core with a navy edge
    `<path d="${TAIL_D}" fill="none" stroke="${NAVY}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="${TAIL_D}" fill="none" stroke="${FUR}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
    // ears + arms in fur (head/body fills drawn later cover their inner overlaps)
    `<path d="${EAR_L_D}" fill="${FUR}"/><path d="${EAR_R_D}" fill="${FUR}"/>`,
    `<path d="${ARM_L_D} Z" fill="${FUR}"/><path d="${ARM_R_D} Z" fill="${FUR}"/>`,
    // body + belly
    `<path d="${BODY_D}" fill="${FUR}"/>`,
    `<path d="${BELLY_D}" fill="${TAN}"/>`,
    // soft shade hugging the bottom of the belly patch
    `<path d="M528 856 C558 890 642 890 672 856 C662 892 632 912 600 912 C568 912 538 892 528 856 Z" fill="#E8C9A0" opacity="0.7"/>`,
    // head + face patch
    `<path d="${HEAD_D}" fill="${FUR}"/>`,
    `<path d="${FACE_PATCH_D}" fill="${TAN}"/>`,
    // feet + hands in tan, inner ears in pink
    `<path d="${FOOT_L_D}" fill="${TAN}"/><path d="${FOOT_R_D}" fill="${TAN}"/>`,
    `<path d="${HAND_FILL_L}" fill="${TAN}"/><path d="${HAND_FILL_R}" fill="${TAN}"/>`,
    `<path d="${INNER_EAR_FILL_L}" fill="${PINK}"/><path d="${INNER_EAR_FILL_R}" fill="${PINK}"/>`,
    // full navy outline of the master on top
    finalInner(),
  ].join('\n');
}

export function pageWrap(inner) {
  // Art is centred as a group: monkey body sits at x~600, tail extends right.
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
<rect width="1200" height="1200" fill="${CREAM}"/>
<g transform="translate(-26 36)">
${inner}
</g>
</svg>`;
}
