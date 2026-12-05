// Drawinging.com Illustration System v2 — SPIDER master artwork.
// ONE master illustration, divided into 9 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// A real spider (never Spider-Man) made friendly: big eyes, round abdomen,
// smaller front body, EIGHT legs (a pair per step), hanging from one strand.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
// Front body (cephalothorax): small round section that carries eyes + legs.
const FRONT_BODY_D =
  'M600 348 C665 348 706 396 708 458 C710 516 668 562 600 564 C532 562 490 516 492 458 C494 396 535 348 600 348 Z';
// Abdomen: big round section below the front body. Open at the top — its ends
// tuck onto the front body's lower sides, so no line crosses the front body.
const ABDOMEN_D =
  'M512 545 C448 585 408 650 412 722 C416 806 500 878 600 880 C700 878 784 806 788 722 C792 650 752 585 688 545';
// Closed version of the abdomen, only used for the colour fill (the closing
// curve hides behind the front-body fill).
const ABDOMEN_FILL_D =
  'M512 545 C448 585 408 650 412 722 C416 806 500 878 600 880 C700 878 784 806 788 722 C792 650 752 585 688 545 C640 526 560 526 512 545 Z';
// Web strand: one silk line from the top of the page to the front body.
const STRAND_D = 'M600 2 C597 110 603 230 600 346';
// Legs: four per side, every leg bends once at a joint (tent-pole shape).
const LEG_L1_D = 'M508 398 C452 352 392 320 332 302 C282 326 240 370 208 424';
const LEG_R1_D = 'M692 398 C748 352 808 320 868 302 C918 326 960 370 992 424';
const LEG_L2_D = 'M493 452 C420 428 352 420 292 424 C240 462 198 510 172 566';
const LEG_R2_D = 'M707 452 C780 428 848 420 908 424 C960 462 1002 510 1028 566';
const LEG_L3_D = 'M497 502 C428 508 356 530 300 560 C252 606 216 652 196 706';
const LEG_R3_D = 'M703 502 C772 508 844 530 900 560 C948 606 984 652 1004 706';
const LEG_L4_D = 'M522 540 C466 556 408 592 356 640 C322 690 288 744 268 800';
const LEG_R4_D = 'M678 540 C734 556 792 592 844 640 C878 690 912 744 932 800';
// Joint positions (the bend of each leg) — dotted in the details step.
const JOINTS = [
  [332, 302], [868, 302],
  [292, 424], [908, 424],
  [300, 560], [900, 560],
  [356, 640], [844, 640],
];
// Abdomen spots (details step).
const SPOTS_D = [
  'M515 618 C541 617 555 633 554 655 C553 678 538 692 514 692 C491 692 477 677 478 654 C479 633 491 619 515 618 Z',
  'M688 684 C709 683 719 696 718 712 C717 730 706 741 687 741 C669 741 659 729 660 712 C661 695 670 685 688 684 Z',
  'M585 773 C601 773 608 783 607 795 C606 808 598 816 584 816 C571 816 564 807 565 794 C566 782 572 773 585 773 Z',
];
const SMILE_D = 'M566 502 C580 520 620 520 634 502';

// Eyes: filled ovals (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="7.5" fill="${CREAM}"/>`;
}

// ---- The 9 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — two big eyes
  (c) => eye(548, 428, 30, 40, c) + eye(652, 428, 30, 40, c),
  // 2 — front body (small round section around the eyes)
  (c) => S(FRONT_BODY_D, c),
  // 3 — big round abdomen below the front body
  (c) => S(ABDOMEN_D, c),
  // 4 — first pair of legs (front pair, one on each side)
  (c) => S(LEG_L1_D, c) + S(LEG_R1_D, c),
  // 5 — second pair of legs
  (c) => S(LEG_L2_D, c) + S(LEG_R2_D, c),
  // 6 — third pair of legs
  (c) => S(LEG_L3_D, c) + S(LEG_R3_D, c),
  // 7 — fourth pair of legs
  (c) => S(LEG_L4_D, c) + S(LEG_R4_D, c),
  // 8 — web strand from the top of the page
  (c) => S(STRAND_D, c),
  // 9 — details: smile, abdomen spots, a dot on every leg joint
  (c) =>
    S(SMILE_D, c) +
    SPOTS_D.map((d) => S(d, c)).join('') +
    JOINTS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7.5" fill="${c}"/>`).join(''),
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
const BELLY_D =
  'M492 742 C540 776 660 776 708 742 C700 812 656 852 600 854 C544 852 500 812 492 742 Z';

export function colorInner() {
  const legStroke = (d) =>
    `<path d="${d}" fill="none" stroke="#8478B5" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>`;
  return [
    // silk strand (pale, behind everything)
    `<path d="${STRAND_D}" fill="none" stroke="#B4C6D2" stroke-width="9" stroke-linecap="round"/>`,
    // legs as soft purple strokes (fills drawn first, tops tuck under the body)
    [LEG_L1_D, LEG_R1_D, LEG_L2_D, LEG_R2_D, LEG_L3_D, LEG_R3_D, LEG_L4_D, LEG_R4_D]
      .map(legStroke).join(''),
    // abdomen fill + lighter belly patch
    `<path d="${ABDOMEN_FILL_D}" fill="#ADA3D2"/>`,
    `<path d="${BELLY_D}" fill="#D9D2F0" opacity="0.9"/>`,
    // front body fill
    `<path d="${FRONT_BODY_D}" fill="#968BC4"/>`,
    // spots fill
    SPOTS_D.map((d) => `<path d="${d}" fill="#7E72AC"/>`).join(''),
    // joint dots (darker purple)
    JOINTS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7.5" fill="#6B5FA6"/>`).join(''),
    // eyes (navy with cream highlights, same as the outline master)
    eye(548, 428, 30, 40, NAVY) + eye(652, 428, 30, 40, NAVY),
    // navy outlines on top: front body, abdomen, spots, smile
    S(FRONT_BODY_D, NAVY) +
      S(ABDOMEN_D, NAVY) +
      SPOTS_D.map((d) => S(d, NAVY)).join('') +
      S(SMILE_D, NAVY),
  ].join('\n');
}

export function pageWrap(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
<rect width="1200" height="1200" fill="${CREAM}"/>
${inner}
</svg>`;
}
