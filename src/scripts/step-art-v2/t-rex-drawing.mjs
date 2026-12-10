// Drawinging.com Illustration System v2 — T REX master artwork.
// ONE master illustration, divided into 10 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Side view facing LEFT: big friendly head, tiny two-finger arm, chunky
// body, two big hind legs with three-toed feet, long tapering tail.
//
// Join handling (systematic check #2): the head is drawn as a FULL closed
// outline while it stands alone (steps 2-3). From step 4 onward, when the
// body exists, the head is drawn JOINED: the back-of-head arc between the
// two junctions J1 (back line branch) and J2 (chest line landing) is erased
// so head + body read as one merged silhouette — no interior seam.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round"/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
// Head outline, built from segments so the joined variant can drop segment C+D.
// A: snout front up over the skull front. B: skull top to J1 (455,332).
// C: back of head down. D: to J2 (446,500). E: jaw bottom forward. F: chin up.
const HEAD_A = 'M182 428 C176 356 228 300 308 293';
const HEAD_B = 'C380 287 432 302 455 332';
const HEAD_CD = 'C472 356 478 420 470 458 C466 478 458 492 446 500';
const HEAD_EF = 'C400 522 300 528 246 518 C210 511 188 478 182 428 Z';
const HEAD_D = `${HEAD_A} ${HEAD_B} ${HEAD_CD} ${HEAD_EF}`;
// Joined head: one open path from J2 around the front/top to J1.
const HEAD_JOINED_D =
  'M446 500 C400 522 300 528 246 518 C210 511 188 478 182 428 C176 356 228 300 308 293 C380 287 432 302 455 332';

const SMILE_D = 'M196 462 C280 484 380 486 448 472';
// Six small rounded teeth hanging from the smile line (open U bumps).
const TEETH_D = [
  'M224 469 C225 484 229 491 235 491 C241 491 245 484 246 468',
  'M264 476 C265 491 269 498 275 498 C281 498 285 491 286 475',
  'M304 479 C305 494 309 501 315 501 C321 501 325 494 326 478',
  'M344 480 C345 495 349 502 355 502 C361 502 365 495 366 479',
  'M382 477 C383 492 387 499 393 499 C399 499 403 492 404 476',
  'M412 472 C413 487 417 494 423 494 C429 494 433 487 434 471',
];
const NOSTRIL_D =
  'M222 380 C232 380 238 385 238 392 C238 399 232 404 222 404 C212 404 206 399 206 392 C206 385 212 380 222 380 Z';

const BACK_D = 'M455 332 C545 298 668 298 750 342 C800 366 822 402 836 452';
const CHEST_D = 'M446 500 C482 542 508 584 520 630';
const BELLY_D = 'M520 630 C570 678 660 696 735 690 C795 686 830 650 842 590';

const ARM_D = 'M564 560 C550 580 544 598 548 614';
const FINGERS_D = [
  'M536 612 C534 622 538 630 545 630 C552 630 555 623 554 615',
  'M554 615 C553 623 557 630 564 629 C571 628 573 620 570 612',
];

// Near hind leg (front line, back line, foot) — foot bottom y=916.
const LEG_NEAR = [
  'M616 680 C602 732 597 788 600 840',
  'M700 691 C707 742 709 796 706 850',
  'M600 840 C570 848 544 862 532 882 C519 901 528 916 552 916 L684 916 C700 916 707 904 698 888 C694 868 690 858 706 850',
];
// Far hind leg — shifted right so its foot clears the near leg entirely;
// foot bottom y=916 (grounded evenly with the near foot).
const LEG_FAR = [
  'M798 665 C788 724 786 788 790 842',
  'M842 596 C850 672 852 780 846 842',
  'M790 842 C766 850 744 864 734 882 C724 900 732 916 754 916 L866 916 C880 916 886 903 879 888 C876 868 862 852 846 842',
];

const TAIL_D = 'M836 452 C922 452 1002 496 1075 560 C1005 592 920 602 842 590';

// Belly patch arc: stays INSIDE the body everywhere — at every x it sits
// clearly above the belly outline (belly bottoms out at y~690 mid-body).
const BELLY_PATCH_D =
  'M575 640 C615 660 672 666 730 657 C776 650 810 640 828 622';
const TOE_LINES_D = [
  'M560 862 C552 876 552 894 560 908',
  'M592 852 C584 868 584 892 592 906',
  'M762 856 C754 870 754 888 762 902',
  'M792 846 C784 862 784 886 792 900',
];
const TAIL_LINE_D = 'M868 488 C932 498 990 524 1032 560';
const SPOTS_D = [
  'M672 388 C690 378 714 382 720 396 C726 410 712 424 692 424 C674 424 662 402 672 388 Z',
  'M772 424 C786 416 804 420 808 431 C812 442 801 452 786 452 C772 452 764 436 772 424 Z',
];

// Eye: filled oval (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}

// Head layer: full closed outline while standalone, joined once body exists.
const headLayer = (c, joined) =>
  S(joined ? HEAD_JOINED_D : HEAD_D, c) + S(SMILE_D, c);

// ---- The 10 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eye + eyebrow
  (c) => eye(300, 395, 24, 30, c) + S('M268 348 Q300 332 332 350', c),
  // 2 — head outline + smile (jaw) line [joined variant handled in stepInner]
  (c) => headLayer(c, false),
  // 3 — teeth + nostril
  (c) => TEETH_D.map((d) => S(d, c)).join('') + S(NOSTRIL_D, c),
  // 4 — back line + neck/chest line
  (c) => S(BACK_D, c) + S(CHEST_D, c),
  // 5 — belly line
  (c) => S(BELLY_D, c),
  // 6 — tiny arm + two fingers
  (c) => S(ARM_D, c) + FINGERS_D.map((d) => S(d, c)).join(''),
  // 7 — near hind leg + foot
  (c) => LEG_NEAR.map((d) => S(d, c)).join(''),
  // 8 — far hind leg + foot
  (c) => LEG_FAR.map((d) => S(d, c)).join(''),
  // 9 — long tail
  (c) => S(TAIL_D, c),
  // 10 — belly patch + toe lines + tail line + back spots
  (c) =>
    S(BELLY_PATCH_D, c) +
    TOE_LINES_D.map((d) => S(d, c)).join('') +
    S(TAIL_LINE_D, c) +
    SPOTS_D.map((d) => S(d, c)).join(''),
];

// Inner SVG for step k (1..10): layers before k in navy, layer k in coral.
// Head renders JOINED from step 4 onward (body present), full before that.
export function stepInner(k) {
  const parts = [];
  for (let i = 0; i < k; i++) {
    const c = i === k - 1 ? CORAL : NAVY;
    if (i === 1) parts.push(headLayer(c, k >= 4));
    else parts.push(LAYERS[i](c));
  }
  return parts.join('\n');
}

// Inner SVG for the final outline: every layer navy, head joined.
export function finalInner() {
  return LAYERS.map((l, i) => (i === 1 ? headLayer(NAVY, true) : l(NAVY))).join('\n');
}

// ---- Fully coloured version of the same master ----
// Systematic check #1: every fill is bounded by the exact outline curves
// (or tucked safely inside them), so no fill crosses any outline line.
const GREEN = '#58B368';
const GREEN_DARK = '#489E54';
const BELLY_FILL = '#FFF3D9';

const BODY_FILL_D =
  'M455 332 C545 298 668 298 750 342 C800 366 822 402 836 452 C842 500 844 548 842 590 C830 650 795 686 735 690 C660 696 570 678 520 630 C508 584 482 542 446 500 C448 440 450 380 455 332 Z';
const TAIL_FILL_D =
  'M836 452 C922 452 1002 496 1075 560 C1005 592 920 602 842 590 C838 545 836 498 836 452 Z';
const LEG_NEAR_FILL_D =
  'M616 680 C602 732 597 788 600 840 C570 848 544 862 532 882 C519 901 528 916 552 916 L684 916 C700 916 707 904 698 888 C694 868 690 858 706 850 C709 796 707 742 700 691 C672 690 642 688 616 680 Z';
const LEG_FAR_FILL_D =
  'M798 665 C788 724 786 788 790 842 C766 850 744 864 734 882 C724 900 732 916 754 916 L866 916 C880 916 886 903 879 888 C876 868 862 852 846 842 C852 780 850 672 842 596 C828 626 812 646 798 665 Z';
// Belly patch fill: patch arc on top; lower edge follows the belly curve
// but stays above it at every x, so no cream ever crosses the outline.
const BELLY_PATCH_FILL_D =
  'M575 640 C615 660 672 666 730 657 C776 650 810 640 828 622 C824 634 800 652 762 662 C720 672 660 676 610 664 C592 659 580 650 575 640 Z';

export function colorInner() {
  return [
    // tail + far leg (behind body)
    `<path d="${TAIL_FILL_D}" fill="${GREEN}"/>`,
    `<path d="${LEG_FAR_FILL_D}" fill="${GREEN}"/>`,
    // body + head fills (head uses the full closed outline)
    `<path d="${BODY_FILL_D}" fill="${GREEN}"/>`,
    `<path d="${HEAD_D}" fill="${GREEN}"/>`,
    // near leg (in front of the belly line's lower edge)
    `<path d="${LEG_NEAR_FILL_D}" fill="${GREEN}"/>`,
    // belly patch + back spots
    `<path d="${BELLY_PATCH_FILL_D}" fill="${BELLY_FILL}"/>`,
    SPOTS_D.map((d) => `<path d="${d}" fill="${GREEN_DARK}"/>`).join(''),
    // white teeth (closed U bumps, tucked under the smile line)
    TEETH_D.map((d) => `<path d="${d} Z" fill="#FFFFFF"/>`).join(''),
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
