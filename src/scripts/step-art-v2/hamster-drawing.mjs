// Drawinging.com Illustration System v2 — HAMSTER master artwork.
// ONE master illustration, divided into 9 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Design: front-facing sitting hamster — head and body almost one round
// shape, with the stuffed cheek pouches as smooth bulges OF the outline.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
// One big round body; the sides bulge OUT at the cheeks (y ~553-700).
const BODY_D =
  'M600 250 C730 250 830 330 862 440 C878 494 877 520 885 553 C907 597 907 653 885 700 C869 737 857 800 820 852 C772 916 690 938 600 938 C510 938 428 916 380 852 C343 800 331 737 315 700 C293 653 293 597 315 553 C323 520 322 494 338 440 C370 330 470 250 600 250 Z';
// Body outline as STROKED: same silhouette as BODY_D but with the two
// segments that pass behind the ears removed (the ear arcs close the gaps).
const BODY_OUTLINE_D =
  'M816.3 351 C836.9 377.1 852.5 407.2 862 440 C878 494 877 520 885 553 C907 597 907 653 885 700 C869 737 857 800 820 852 C772 916 690 938 600 938 C510 938 428 916 380 852 C343 800 331 737 315 700 C293 653 293 597 315 553 C323 520 322 494 338 440 C347.5 407.2 363.1 377.1 383.7 351 M468.8 280.9 C507.1 261.2 551.4 250 600 250 C648.6 250 692.9 261.2 731.2 280.9';
// Ears sit ON the body outline: only each ear's outer arc is stroked, with
// its endpoints lying exactly on the body outline, and the body outline
// itself has matching gaps (BODY_OUTLINE_D below) so the outline passes
// BEHIND the ears — no outline crosses an ear, no ear arc inside the head.
const EAR_L_ARC_D =
  'M468.8 280.9 C463.3 251.4 439.5 230 408 230 C372 230 346 258 346 294 C346 321.1 360.8 342.6 383.5 351.5';
const EAR_R_ARC_D =
  'M731.2 280.9 C736.7 251.4 760.5 230 792 230 C828 230 854 258 854 294 C854 321.1 839.2 342.6 816.5 351.5';
// Closed ear fill shapes: outer arc + a closing curve through the head
// interior (fur on fur in the colour version, so the closing edge never shows).
const EAR_L_FILL_D = EAR_L_ARC_D + ' C400 330 430 305 468.8 280.9 Z';
const EAR_R_FILL_D = EAR_R_ARC_D + ' C800 330 770 305 731.2 280.9 Z';
const NOSE_D =
  'M578 540 C578 530 588 522 600 522 C612 522 622 530 622 540 C622 552 612 560 600 560 C588 560 578 552 578 540 Z';
const TOOTH_D = 'M590 578 L610 578 L609 600 C608 607 592 607 591 600 Z';
const POUCH_L_D = 'M358 548 C334 588 334 646 358 690';
const POUCH_R_D = 'M842 548 C866 588 866 646 842 690';
const BELLY_D =
  'M600 700 C685 700 745 748 745 805 C745 862 685 905 600 905 C515 905 455 862 455 805 C455 748 515 700 600 700 Z';
// Seed + paws cluster sits clear ABOVE the belly patch's top edge (y=700):
// seed bottom 682, paw bottoms 692, and the paws flank the seed's base
// without their outlines touching the seed's outline — three separate shapes.
const SEED_D =
  'M600 606 C628 630 638 650 636 664 C634 678 620 686 600 686 C580 686 566 678 564 664 C562 650 572 630 600 606 Z';
const PAW_L_D =
  'M534 646 C546 646 555 656 555 670 C555 684 546 694 534 694 C522 694 513 684 513 670 C513 656 522 646 534 646 Z';
const PAW_R_D =
  'M666 646 C678 646 687 656 687 670 C687 684 678 694 666 694 C654 694 645 684 645 670 C645 656 654 646 666 646 Z';
const FOOT_L_D =
  'M462 915 C496 915 522 927 522 942 C522 957 496 969 462 969 C428 969 402 957 402 942 C402 927 428 915 462 915 Z';
const FOOT_R_D =
  'M738 915 C772 915 798 927 798 942 C798 957 772 969 738 969 C704 969 678 957 678 942 C678 927 704 915 738 915 Z';
const INNER_EAR_L_D = 'M382 262 C368 276 362 294 366 314';
const INNER_EAR_R_D = 'M818 262 C832 276 838 294 834 314';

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
    eye(520, 468, 24, 30, c) +
    eye(680, 468, 24, 30, c) +
    S('M492 420 Q520 405 548 420', c) +
    S('M652 420 Q680 405 708 420', c),
  // 2 — nose + mouth + tooth
  (c) =>
    S(NOSE_D, c) +
    S('M600 560 L600 574', c) +
    S('M600 574 C591 586 577 588 567 580', c) +
    S('M600 574 C609 586 623 588 633 580', c) +
    S(TOOTH_D, c),
  // 3 — two small round ears (outer arcs; they land on the outline in step 4)
  (c) => S(EAR_L_ARC_D, c) + S(EAR_R_ARC_D, c),
  // 4 — round body outline (cheek bulges are part of the outline; the
  // outline passes behind the ears, which close its two top gaps)
  (c) => S(BODY_OUTLINE_D, c),
  // 5 — cheek pouch curves (inside the bulges)
  (c) => S(POUCH_L_D, c) + S(POUCH_R_D, c),
  // 6 — belly patch
  (c) => S(BELLY_D, c),
  // 7 — sunflower seed + two paws holding it
  (c) =>
    S(SEED_D, c) +
    S('M586 636 C582 650 582 664 586 674', c) +
    S('M614 636 C618 650 618 664 614 674', c) +
    S(PAW_L_D, c) +
    S(PAW_R_D, c),
  // 8 — two feet + toe lines
  (c) =>
    S(FOOT_L_D, c) +
    S(FOOT_R_D, c) +
    S('M440 928 C438 938 438 948 440 958', c) +
    S('M468 926 C466 937 466 950 468 960', c) +
    S('M732 926 C730 937 730 950 732 960', c) +
    S('M760 928 C758 938 758 948 760 958', c),
  // 9 — whiskers + inner ears + fur tuft
  (c) =>
    S('M652 536 C716 524 786 526 842 542', c) +
    S('M658 568 C724 564 792 570 844 588', c) +
    S('M652 600 C712 610 772 624 818 644', c) +
    S('M548 536 C484 524 414 526 358 542', c) +
    S('M542 568 C476 564 408 570 356 588', c) +
    S('M548 600 C488 610 428 624 382 644', c) +
    S(INNER_EAR_L_D, c) +
    S(INNER_EAR_R_D, c) +
    S('M558 254 C556 232 572 220 590 230 C596 218 612 216 622 228 C638 220 652 232 650 254', c),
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
const FUR = '#F2A93B';
const CREAM_FILL = '#FFF6E6';
const CHEEK_FILL = '#FFF1D6';
const PINK = '#F6A9BC';
const INNER_EAR_FILL_L =
  'M382 262 C368 276 362 294 366 314 C376 300 380 280 382 262 Z';
const INNER_EAR_FILL_R =
  'M818 262 C832 276 838 294 834 314 C824 300 820 280 818 262 Z';
// Cream slivers between each pouch curve and the outline bulge.
const POUCH_FILL_L =
  'M358 548 C334 588 334 646 358 690 C342 696 326 699 315 700 C293 653 293 597 315 553 C330 549 345 547 358 548 Z';
const POUCH_FILL_R =
  'M842 548 C866 588 866 646 842 690 C858 696 874 699 885 700 C907 653 907 597 885 553 C870 549 855 547 842 548 Z';

export function colorInner() {
  return [
    // feet (behind body bottom edge)
    `<path d="${FOOT_L_D}" fill="${PINK}"/><path d="${FOOT_R_D}" fill="${PINK}"/>`,
    // body + ears in golden fur
    `<path d="${BODY_D}" fill="${FUR}"/>`,
    `<path d="${EAR_L_FILL_D}" fill="${FUR}"/><path d="${EAR_R_FILL_D}" fill="${FUR}"/>`,
    `<path d="${INNER_EAR_FILL_L}" fill="${PINK}"/><path d="${INNER_EAR_FILL_R}" fill="${PINK}"/>`,
    // cream cheek pouches + belly
    `<path d="${POUCH_FILL_L}" fill="${CHEEK_FILL}"/><path d="${POUCH_FILL_R}" fill="${CHEEK_FILL}"/>`,
    `<path d="${BELLY_D}" fill="${CREAM_FILL}"/>`,
    // seed (tan shell; its stripes come from the navy outline on top)
    `<path d="${SEED_D}" fill="#A98A68"/>`,
    // paws pink, nose pink, tooth white
    `<path d="${PAW_L_D}" fill="${PINK}"/><path d="${PAW_R_D}" fill="${PINK}"/>`,
    `<path d="${NOSE_D}" fill="#F28BB4"/>`,
    `<path d="${TOOTH_D}" fill="#FFFFFF"/>`,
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
