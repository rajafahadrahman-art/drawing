// Drawinging.com Illustration System v2 — LIZARD master artwork.
// ONE master illustration, divided into 8 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Subject: cute gecko-style lizard, side view facing LEFT.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const F = (d, fill, c) =>
  `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round"/>`;
const CIRC = (cx, cy, r, c) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c}" stroke-width="${SW}"/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
const HEAD_D =
  'M255 462 C205 470 176 512 174 566 C172 622 196 668 244 688 C292 707 352 702 392 676 C424 655 440 616 438 566 C436 512 408 474 362 460 C326 449 288 455 255 462 Z';
// Joined head outline, used from step 3 onward (once the body exists):
// the head's right arc is split at the back-line junction (424.9,511.8)
// and at the side-line junction (437.1,594.6), and the segment between
// them — which sat inside the body silhouette as a construction edge —
// is dropped, so the head flows into the body. The lower arc segment is
// kept whole: below the side line it is the belly band's left edge.
const HEAD_JOINED_D =
  'M255 462 C205 470 176 512 174 566 C172 622 196 668 244 688 C292 707 352 702 392 676 C417.6 659.2 433 630.9 437.1 594.6 M424.9 511.8 C412.1 486.6 390.5 468.7 362 460 C326 449 288 455 255 462';
const SMILE_D = 'M194 610 C226 640 270 649 308 637 C316 634 322 628 326 620';
const BACK_D =
  'M428 512 C560 452 758 450 898 498 C952 517 984 552 990 598 C994 636 982 668 950 688';
const BELLY_D = 'M400 684 C545 722 762 726 950 688';
// Tail: thick base at the body rear, tapering right into a long sweep, tip
// flicking up in a curl. It starts at the belly-line end and retraces the
// body's rear curve upward, so its base edge never draws a stray line
// inside the body.
const TAIL_D =
  'M950 688 C982 668 994 636 990 598 C986 574 976 560 962 552 C1030 540 1100 556 1132 592 C1150 612 1150 634 1136 644 C1126 651 1114 645 1116 632 C1118 618 1102 608 1082 614 C1030 630 982 652 950 688 Z';
// Legs: one open outline each — down the front edge, around the foot
// (foot points forward/left, far hind foot points back/right), up the back edge.
// Tops start on the belly line; feet rest on the ground line (~y 810-818).
const LEG_FF_D =
  'M568 712 C556 734 550 758 556 782 C540 788 520 791 505 792 C492 794 491 808 504 808 L580 810 C586 756 584 728 568 712';
const LEG_FN_D =
  'M448 686 C466 724 454 754 460 782 C430 790 388 796 354 799 C336 801 334 817 350 817 L490 817 C498 784 500 734 498 696';
const LEG_HF_D =
  'M950 694 C946 722 946 750 954 776 C990 782 1020 785 1042 788 C1058 790 1058 804 1044 805 L968 806 C976 760 976 726 950 694';
const LEG_HN_D =
  'M858 718 C844 744 842 768 850 788 C820 795 786 798 756 800 C738 802 736 817 752 817 L940 816 C952 782 954 730 946 692';
// Toe-pad circles: [cx, cy, r] per foot, fanned along the foot's top edge.
const TOES_FF = [[512, 784, 9], [534, 779, 9], [556, 777, 9]];
const TOES_FN = [[360, 788, 12], [388, 785, 12], [416, 783, 12], [444, 782, 11]];
const TOES_HF = [[1050, 780, 9], [1028, 776, 9], [1006, 774, 9]];
const TOES_HN = [[760, 790, 12], [788, 786, 12], [816, 784, 12], [844, 783, 11]];
// Soft spots: blobby closed paths.
const blob = (cx, cy, rx, ry) =>
  `M${cx - rx} ${cy} C${cx - rx} ${cy - ry} ${cx - rx * 0.4} ${cy - ry - 3} ${cx} ${cy - ry} C${cx + rx * 0.5} ${cy - ry + 2} ${cx + rx} ${cy - ry * 0.5} ${cx + rx} ${cy} C${cx + rx} ${cy + ry * 0.6} ${cx + rx * 0.4} ${cy + ry} ${cx} ${cy + ry} C${cx - rx * 0.5} ${cy + ry - 2} ${cx - rx} ${cy + ry * 0.5} ${cx - rx} ${cy} Z`;
const SPOTS_D = [
  blob(505, 562, 24, 15),
  blob(548, 526, 32, 20),
  blob(668, 506, 36, 22),
  blob(792, 514, 32, 20),
  blob(898, 552, 26, 18),
  blob(1002, 596, 18, 12),
  blob(1042, 598, 13, 9),
];
const SIDE_D = 'M442 594 C580 636 782 642 938 622';

// Eye: filled oval (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="7" fill="${CREAM}"/>`;
}
const toes = (list, c) => list.map(([x, y, r]) => CIRC(x, y, r, c)).join('');

// ---- The 8 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eye + eyebrow
  (c) => eye(300, 548, 30, 38, c) + S('M262 494 Q302 477 342 494', c),
  // 2 — head outline + smile (full oval: the body is not drawn yet)
  (c) => S(HEAD_D, c) + S(SMILE_D, c),
  // 3 — back line + belly line
  (c) => S(BACK_D, c) + S(BELLY_D, c),
  // 4 — long tail with a curl at the tip
  (c) => S(TAIL_D, c),
  // 5 — front legs + toe circles
  (c) => S(LEG_FF_D, c) + toes(TOES_FF, c) + S(LEG_FN_D, c) + toes(TOES_FN, c),
  // 6 — back legs + toe circles
  (c) => S(LEG_HF_D, c) + toes(TOES_HF, c) + S(LEG_HN_D, c) + toes(TOES_HN, c),
  // 7 — spots on the back and tail
  (c) => SPOTS_D.map((d) => S(d, c)).join(''),
  // 8 — details: nostril, side line, tail bands
  (c) =>
    CIRC(214, 576, 7, c) +
    S(SIDE_D, c) +
    S('M1024 554 C1030 580 1030 602 1024 620', c) +
    S('M1078 560 C1083 576 1083 594 1078 608', c),
];

// Head layer as it appears once the body exists (step 3 onward, final,
// colour outline): joined outline with no interior construction edge.
const headJoined = (c) => S(HEAD_JOINED_D, c) + S(SMILE_D, c);

// Inner SVG for step k (1..8): layers before k in navy, layer k in coral.
export function stepInner(k) {
  const parts = [];
  for (let i = 0; i < k - 1; i++) {
    parts.push(i === 1 && k >= 3 ? headJoined(NAVY) : LAYERS[i](NAVY));
  }
  parts.push(LAYERS[k - 1](CORAL));
  return parts.join('\n');
}

// Inner SVG for the final outline: every layer navy, head in joined form.
export function finalInner() {
  return LAYERS.map((l, i) => (i === 1 ? headJoined(NAVY) : l(NAVY))).join('\n');
}

// ---- Fully coloured version of the same master ----
const GREEN = '#79C25F';
const BELLY_FILL_D =
  'M442 594 C580 636 782 642 938 622 C944 644 948 666 950 688 C762 726 545 722 400 684 C408 652 422 620 442 594 Z';
const BODY_FILL_D =
  'M428 512 C560 452 758 450 898 498 C952 517 984 552 990 598 C994 636 982 668 950 688 C762 726 545 722 400 684 C414 622 424 564 428 512 Z';
const toeFills = (list) =>
  list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#F6A9BC"/>`).join('');

export function colorInner() {
  return [
    // tail (behind body)
    `<path d="${TAIL_D}" fill="${GREEN}"/>`,
    // far legs
    `<path d="${LEG_FF_D}" fill="${GREEN}"/><path d="${LEG_HF_D}" fill="${GREEN}"/>`,
    // body + belly + head fills
    `<path d="${BODY_FILL_D}" fill="${GREEN}"/>`,
    `<path d="${BELLY_FILL_D}" fill="#FFF1CF"/>`,
    `<path d="${HEAD_D}" fill="${GREEN}"/>`,
    // near legs
    `<path d="${LEG_FN_D}" fill="${GREEN}"/><path d="${LEG_HN_D}" fill="${GREEN}"/>`,
    // spots (light green) + toe pads (pink)
    SPOTS_D.map((d) => `<path d="${d}" fill="#B9E39D"/>`).join(''),
    toeFills(TOES_FF) + toeFills(TOES_FN) + toeFills(TOES_HF) + toeFills(TOES_HN),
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
