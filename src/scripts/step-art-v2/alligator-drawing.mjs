// Drawinging.com Illustration System v2 — ALLIGATOR master artwork.
// ONE master illustration, divided into 10 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Subject: cute alligator in side view facing LEFT — long snout, eyes on
// top of the head, soft scutes along the back, four short legs, long
// tapering tail curving slightly at the tip.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const F = (d, fill, c) =>
  `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round"/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
// Head: long flat snout to the left, rounded tip, jaw line back to the neck.
const HEAD_D =
  'M500 545 C430 528 350 524 285 536 C220 548 168 574 152 600 C142 618 144 640 160 652 C230 676 350 684 425 680 C465 678 492 668 496 636 C499 606 501 572 500 545 Z';
// Merged head outline for step 4 onward (body added): identical head
// geometry, but WITHOUT the rear edge (the last two curves of HEAD_D).
// That edge lies INSIDE the combined head+body silhouette, so drawing it
// leaves a vertical construction seam at the join. The bottom edge is
// extended with the same corner-rounding segment the colour fill uses,
// ending exactly at the belly line's start point (450,678).
const HEAD_MERGED_D =
  'M500 545 C430 528 350 524 285 536 C220 548 168 574 152 600 C142 618 144 640 160 652 C230 676 350 684 425 680 C433 679 442 678 450 678';
// Eye bumps: two soft hills on top of the head that the eyes sit on.
const BUMP_1_D = 'M328 530 C334 502 348 488 366 488 C384 488 398 503 404 530';
const BUMP_2_D = 'M410 528 C416 501 429 488 446 488 C463 488 476 502 482 528';
// Smile along the snout + three tiny blunt teeth bumps hanging below it.
const SMILE_D = 'M168 630 C240 646 340 652 428 648';
const TEETH_D = [
  'M205 638 C207 652 227 653 229 640',
  'M260 644 C262 658 282 659 284 646',
  'M315 648 C317 662 337 663 339 650',
];
// Two nostril bumps on top of the snout near the tip.
const NOSTRIL_1_D = 'M182 562 C186 549 202 547 206 560';
const NOSTRIL_2_D = 'M226 552 C230 539 246 537 250 550';
// Back line flowing into the tail: top edge, rounded tip, bottom edge back
// to the rear underside point (838, 688). Tail tapers smoothly, no pinch.
const BACK_TAIL_D =
  'M482 550 C570 524 700 516 812 530 C900 541 962 560 1010 584 C1050 604 1078 600 1092 588 C1098 596 1094 612 1078 624 C1000 652 920 676 838 688';
// Belly line: starts ON the head's bottom edge where the jaw meets the
// neck (450,678) — never pokes out from under the chin — and runs along
// the underside to the same rear underside point as the tail (838,688).
const BELLY_D = 'M450 678 C518 705 598 720 690 722 C760 720 806 706 838 688';
// Short stubby legs; every foot bottoms out at y=806 (one ground line).
const LEG_NF_D =
  'M522 712 C518 746 518 778 522 806 C523 812 574 812 575 806 C578 776 578 746 574 718';
const LEG_FF_D =
  'M586 716 C583 748 583 778 586 805 C587 811 630 811 631 805 C633 776 633 748 629 720';
const LEG_NB_D =
  'M726 716 C722 748 722 778 726 806 C727 812 778 812 779 806 C782 776 782 748 778 720';
const LEG_FB_D =
  'M786 714 C783 746 783 776 786 804 C787 810 830 810 831 804 C833 774 832 746 828 718';
// Soft triangle scutes sitting ON the back line (base ends on the line).
const SCUTES_BACK_D = [
  'M537 535 Q548 508 560 500 Q573 509 583 533',
  'M592 527 Q603 500 615 492 Q628 501 638 525',
  'M647 522 Q658 495 670 487 Q683 496 693 520',
  'M702 523 Q713 496 725 488 Q738 497 748 521',
  'M757 528 Q768 501 780 493 Q793 502 803 526',
  'M809 536 Q820 510 832 502 Q845 511 855 534',
];
// Smaller scutes following the tail's top edge; bases sampled exactly on
// the tail curve so they sit ON the line with no feet poking through.
const SCUTES_TAIL_D = [
  'M850 535 Q861 523 870 518 Q877 526 883 542',
  'M914 549 Q926 537 936 533 Q942 542 946 558',
  'M967 565 Q980 555 991 552 Q996 561 998 578',
];
const CHEEK_D = 'M438 596 C456 618 458 644 446 664';
// Toe lines: two short strokes at the front of each foot.
const TOES_D = [
  'M534 806 C534 797 535 790 538 784',
  'M552 806 C552 797 553 790 556 784',
  'M598 805 C598 796 599 789 602 783',
  'M616 805 C616 796 617 789 620 783',
  'M738 806 C738 797 739 790 742 784',
  'M756 806 C756 797 757 790 760 784',
  'M799 804 C799 795 800 788 803 782',
  'M815 804 C815 795 816 788 819 782',
];
// Gentle belly wrinkle arcs, kept inside the cream belly band.
const WRINKLES_D = ['M575 695 Q622 709 665 697', 'M645 693 Q675 703 695 698'];

// Eyes: filled ovals (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}

// ---- The 10 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eye bumps + eyes
  (c) =>
    S(BUMP_1_D, c) +
    S(BUMP_2_D, c) +
    eye(366, 510, 13, 17, c) +
    eye(446, 508, 13, 17, c),
  // 2 — head outline + long snout
  (c) => S(HEAD_D, c),
  // 3 — smile + nostril bumps/dots + tiny teeth
  (c) =>
    S(SMILE_D, c) +
    TEETH_D.map((d) => S(d, c)).join('') +
    S(NOSTRIL_1_D, c) +
    S(NOSTRIL_2_D, c) +
    `<circle cx="194" cy="556" r="4" fill="${c}"/>` +
    `<circle cx="238" cy="546" r="4" fill="${c}"/>`,
  // 4 — back line + tail outline
  (c) => S(BACK_TAIL_D, c),
  // 5 — belly line
  (c) => S(BELLY_D, c),
  // 6 — front legs (near + far)
  (c) => S(LEG_NF_D, c) + S(LEG_FF_D, c),
  // 7 — back legs (near + far)
  (c) => S(LEG_NB_D, c) + S(LEG_FB_D, c),
  // 8 — scutes along the back
  (c) => SCUTES_BACK_D.map((d) => S(d, c)).join(''),
  // 9 — tail scutes + cheek curve
  (c) => SCUTES_TAIL_D.map((d) => S(d, c)).join('') + S(CHEEK_D, c),
  // 10 — toe lines + belly wrinkles
  (c) => TOES_D.map((d) => S(d, c)).join('') + WRINKLES_D.map((d) => S(d, c)).join(''),
];

// Inner SVG for step k (1..10): layers before k in navy, layer k in coral.
// From step 4 on, the body exists, so the head (layer 2) is drawn in its
// merged form — rear edge erased — while steps 1-3 keep the full head.
export function stepInner(k) {
  const parts = [];
  for (let i = 0; i < k - 1; i++) {
    parts.push(i === 1 && k >= 4 ? S(HEAD_MERGED_D, NAVY) : LAYERS[i](NAVY));
  }
  parts.push(LAYERS[k - 1](CORAL));
  return parts.join('\n');
}

// Inner SVG for the final outline: every layer navy, head in merged form.
export function finalInner() {
  return LAYERS.map((l, i) => (i === 1 ? S(HEAD_MERGED_D, NAVY) : l(NAVY))).join('\n');
}

// ---- Fully coloured version of the same master ----
const GREEN = '#74C365';
const DARK_GREEN = '#4E9B47';
const BELLY_CREAM = '#FFF3D6';
// One closed silhouette: head + jaw, belly, tail bottom, tip, tail top, back.
// The lower edge from the jaw onward is the EXACT BELLY_D curve, so the
// green fill meets the navy belly line precisely — no sliver, no overshoot.
const BODY_FILL_D =
  'M500 545 C430 528 350 524 285 536 C220 548 168 574 152 600 C142 618 144 640 160 652 C230 676 350 684 425 680 C433 679 442 678 450 678 C518 705 598 720 690 722 C760 720 806 706 838 688 C920 676 1000 652 1078 624 C1094 612 1098 596 1092 588 C1078 600 1050 604 1010 584 C962 560 900 541 812 530 C700 516 570 524 490 548 C494 549 497 548 500 545 Z';
const BUMP_FILL_1_D =
  'M328 530 C334 502 348 488 366 488 C384 488 398 503 404 530 C382 521 350 521 328 530 Z';
const BUMP_FILL_2_D =
  'M410 528 C416 501 429 488 446 488 C463 488 476 502 482 528 C460 520 432 520 410 528 Z';
const NOSTRIL_FILL_1_D = 'M182 562 C186 549 202 547 206 560 C198 566 190 566 182 562 Z';
const NOSTRIL_FILL_2_D = 'M226 552 C230 539 246 537 250 550 C242 556 234 556 226 552 Z';
// Cream underside band INSIDE the silhouette: its bottom edge is the belly
// line itself (same curve), spanning from the jaw/neck junction (450,678)
// to the front edge of the hind leg (726,718); the top edge is a smooth
// offset curve back to the start, so the band tapers at both ends and
// never crosses the body's outline.
const BELLY_BAND_D =
  'M450 678 C518 705 598 720 690 722 C705 721 716 719 726 718 C716 699 706 692 688 689 C615 683 540 685 498 688 C474 692 459 686 450 678 Z';
const LEG_FILL = (d) => `<path d="${d} Z" fill="${GREEN}"/>`;

export function colorInner() {
  return [
    // far legs first (body fill covers their tops)
    LEG_FILL(LEG_FF_D) + LEG_FILL(LEG_FB_D),
    // body + head silhouette
    `<path d="${BODY_FILL_D}" fill="${GREEN}"/>`,
    // eye-bump + nostril-bump fills (their interiors sit above the head line)
    `<path d="${BUMP_FILL_1_D}" fill="${GREEN}"/><path d="${BUMP_FILL_2_D}" fill="${GREEN}"/>`,
    `<path d="${NOSTRIL_FILL_1_D}" fill="${GREEN}"/><path d="${NOSTRIL_FILL_2_D}" fill="${GREEN}"/>`,
    // cream belly band
    `<path d="${BELLY_BAND_D}" fill="${BELLY_CREAM}"/>`,
    // near legs
    LEG_FILL(LEG_NF_D) + LEG_FILL(LEG_NB_D),
    // scutes in darker green (closed at the base, outline drawn on top later)
    SCUTES_BACK_D.map((d) => `<path d="${d} Z" fill="${DARK_GREEN}"/>`).join(''),
    SCUTES_TAIL_D.map((d) => `<path d="${d} Z" fill="${DARK_GREEN}"/>`).join(''),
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
