// Drawinging.com Illustration System v2 — KOALA master artwork.
// ONE master illustration, divided into 9 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
//
// Join discipline: the two huge ears are drawn (layer 3) as OUTER ARCS only.
// Their endpoints land exactly on the head/body outline junctions, and the
// head top + body outline (layer 5) connects those same endpoints, so the
// outline passes BEHIND the ears — no arc ever cuts through an ear, and no
// shared construction edge survives inside the silhouette.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
// Big oval nose, centred on the face (x=600) between the eyes (505 / 695).
const NOSE_D =
  'M600 418 C636 418 654 452 654 492 C654 534 632 568 600 568 C568 568 546 534 546 492 C546 452 564 418 600 418 Z';
// Ear outer arcs. Endpoints are the head-outline junctions:
// left ear joins the outline at (517,305) top and (418,435) lower.
const EAR_L_D =
  'M517 305 C500 258 462 228 415 225 C356 222 312 268 310 328 C308 382 352 428 418 435';
const EAR_R_D =
  'M683 305 C700 258 738 228 785 225 C844 222 888 268 890 328 C892 382 848 428 782 435';
// Inner-ear fluff: two soft concentric arcs per ear, fully inside the ear.
const FLUFF_L1_D =
  'M476 264 C440 244 388 252 364 282 C344 308 344 348 364 378 C378 400 398 410 420 412';
const FLUFF_L2_D = 'M446 290 C420 276 390 282 376 302 C364 320 366 346 380 364';
const FLUFF_R1_D =
  'M724 264 C760 244 812 252 836 282 C856 308 856 348 836 378 C822 400 802 410 780 412';
const FLUFF_R2_D = 'M754 290 C780 276 810 282 824 302 C836 320 834 346 820 364';
// Head top arc between the two ear junctions.
const HEAD_TOP_D = 'M517 305 C545 288 655 288 683 305';
// Head + body outline: one open sweep from the left ear's lower junction,
// down around the round body and up to the right ear's lower junction.
const BODY_D =
  'M418 435 C398 500 392 570 398 640 C404 720 380 780 372 850 C366 940 420 1000 500 1018 C550 1028 650 1028 700 1018 C780 1000 834 940 828 850 C820 780 796 720 802 640 C808 570 802 500 782 435';
// Belly patch, fully inside the body outline.
const BELLY_D =
  'M600 682 C690 682 748 748 748 832 C748 916 688 978 600 978 C512 978 452 916 452 832 C452 748 510 682 600 682 Z';
// Little arms. Left: a closed loop resting on the belly's left side, fully
// inside the silhouette. Right: ONE short open curve reaching out from the
// body's right edge (at belly height, clear of the belly patch) to where the
// paw grips the sprig in step 8 — no loop, no crossings.
const ARM_L_D =
  'M438 684 C404 706 388 762 398 818 C404 854 428 874 452 866 C474 858 480 830 470 796 C460 758 452 716 438 684 Z';
const ARM_R_D = 'M798 714 C826 706 854 711 880 720';
// Eucalyptus sprig: held OUTSIDE the body's right edge. The stem runs in open
// space, clear of the body outline along its whole length; the four round
// leaves fan from the stem's upper part only, each overlapping the stem so it
// reads as attached; the paw is ONE small oval overlapping the stem at grip
// height (906,724), exactly where the right arm curve ends.
const STEM_D = 'M908 812 C902 724 904 610 920 498';
const LEAF_A_D =
  'M872 502 C891 502 906 517 906 536 C906 555 891 570 872 570 C853 570 838 555 838 536 C838 517 853 502 872 502 Z';
const LEAF_B_D =
  'M942 550 C963 550 978 565 978 584 C978 603 963 618 942 618 C921 618 906 603 906 584 C906 565 921 550 942 550 Z';
const LEAF_C_D =
  'M870 590 C889 590 902 605 902 624 C902 643 889 658 870 658 C851 658 838 643 838 624 C838 605 851 590 870 590 Z';
const LEAF_D_D =
  'M944 622 C965 622 980 637 980 656 C980 675 965 690 944 690 C923 690 908 675 908 656 C908 637 923 622 944 622 Z';
const PAW_D =
  'M906 702 C921 702 933 712 933 724 C933 736 921 746 906 746 C891 746 879 736 879 724 C879 712 891 702 906 702 Z';
// Feet: open bumps whose endpoints land on the body's bottom edge.
const FOOT_L_D = 'M448 998 C440 1040 470 1068 510 1068 C548 1068 572 1052 564 1024';
const FOOT_R_D = 'M752 998 C760 1040 730 1068 690 1068 C652 1068 628 1052 636 1024';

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
    eye(505, 430, 20, 26, c) +
    eye(695, 430, 20, 26, c) +
    S('M478 384 Q505 370 532 384', c) +
    S('M668 384 Q695 370 722 384', c),
  // 2 — big oval nose + short line under it + smile
  (c) =>
    S(NOSE_D, c) +
    S('M600 578 L600 594', c) +
    S('M574 602 Q600 622 626 602', c),
  // 3 — two huge round ears (outer arcs; the outline completes them in step 5)
  (c) => S(EAR_L_D, c) + S(EAR_R_D, c),
  // 4 — fluffy inner-ear arcs
  (c) => S(FLUFF_L1_D, c) + S(FLUFF_L2_D, c) + S(FLUFF_R1_D, c) + S(FLUFF_R2_D, c),
  // 5 — head top + round head-and-body outline (passes behind the ears)
  (c) => S(HEAD_TOP_D, c) + S(BODY_D, c),
  // 6 — belly patch
  (c) => S(BELLY_D, c),
  // 7 — two little arms
  (c) => S(ARM_L_D, c) + S(ARM_R_D, c),
  // 8 — eucalyptus sprig held in the right paw (stem + 4 leaves + paw grip)
  (c) =>
    S(STEM_D, c) +
    S(LEAF_A_D, c) +
    S(LEAF_B_D, c) +
    S(LEAF_C_D, c) +
    S(LEAF_D_D, c) +
    S(PAW_D, c),
  // 9 — feet + toe lines + head tuft
  (c) =>
    S(FOOT_L_D, c) +
    S(FOOT_R_D, c) +
    S('M484 1034 C482 1044 482 1052 484 1060', c) +
    S('M514 1036 C512 1046 512 1054 514 1062', c) +
    S('M716 1034 C718 1044 718 1052 716 1060', c) +
    S('M686 1036 C688 1046 688 1054 686 1062', c) +
    S('M576 291 C572 272 584 258 598 257 C594 269 597 281 606 289 C614 275 628 269 640 277 C633 284 629 289 627 292', c),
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
// Closed silhouette fill: ear arcs + body sweep + head top, traced as one loop
// using the SAME geometry as the outline strokes, so the fill ends exactly
// at the outline — nothing hangs outside any line.
const SILHOUETTE_FILL_D =
  'M517 305 C500 258 462 228 415 225 C356 222 312 268 310 328 C308 382 352 428 418 435 ' +
  'C398 500 392 570 398 640 C404 720 380 780 372 850 C366 940 420 1000 500 1018 C550 1028 650 1028 700 1018 C780 1000 834 940 828 850 C820 780 796 720 802 640 C808 570 802 500 782 435 ' +
  'C848 428 892 382 890 328 C888 268 844 222 785 225 C738 228 700 258 683 305 ' +
  'C655 288 545 288 517 305 Z';
// White fluff regions inside the ears (outer fluff arc + an interior closing
// curve that stays well inside the ear, so the fill never crosses a line).
const FLUFF_FILL_L_D =
  'M476 264 C440 244 388 252 364 282 C344 308 344 348 364 378 C378 400 398 410 420 412 C458 384 480 322 476 264 Z';
const FLUFF_FILL_R_D =
  'M724 264 C760 244 812 252 836 282 C856 308 856 348 836 378 C822 400 802 410 780 412 C742 384 720 322 724 264 Z';
// Foot fills: foot bump arc + a closing curve just inside the body's bottom
// edge (same grey as the body, so the overlap is invisible).
const FOOT_FILL_L_D =
  'M448 998 C440 1040 470 1068 510 1068 C548 1068 572 1052 564 1024 C520 1030 484 1016 448 998 Z';
const FOOT_FILL_R_D =
  'M752 998 C760 1040 730 1068 690 1068 C652 1068 628 1052 636 1024 C680 1030 716 1016 752 998 Z';

const FUR = '#B7BEC7'; // soft grey
const BELLY_FILL = '#FFF1DC'; // warm cream-white belly
const NOSE_FILL = '#44546C'; // dark navy-grey nose
const LEAF_FILL = '#79B473'; // eucalyptus green

export function colorInner() {
  return [
    // body + head + ears + feet in soft grey (fills end at the outline)
    `<path d="${SILHOUETTE_FILL_D}" fill="${FUR}"/>`,
    `<path d="${FOOT_FILL_L_D}" fill="${FUR}"/><path d="${FOOT_FILL_R_D}" fill="${FUR}"/>`,
    // white ear fluff
    `<path d="${FLUFF_FILL_L_D}" fill="#FFFFFF"/><path d="${FLUFF_FILL_R_D}" fill="#FFFFFF"/>`,
    // cream belly patch
    `<path d="${BELLY_D}" fill="${BELLY_FILL}"/>`,
    // left arm in fur grey, resting over the belly's left edge (the right arm
    // is an open curve — stroke only, no fill)
    `<path d="${ARM_L_D}" fill="${FUR}"/>`,
    // eucalyptus leaves
    [LEAF_A_D, LEAF_B_D, LEAF_C_D, LEAF_D_D]
      .map((d) => `<path d="${d}" fill="${LEAF_FILL}"/>`)
      .join(''),
    // paw gripping the stem, in fur grey over the stem
    `<path d="${PAW_D}" fill="${FUR}"/>`,
    // big nose + soft shine
    `<path d="${NOSE_D}" fill="${NOSE_FILL}"/>`,
    `<ellipse cx="572" cy="462" rx="11" ry="17" fill="#FFFFFF" opacity="0.30" transform="rotate(-18 572 462)"/>`,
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
