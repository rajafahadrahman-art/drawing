// Drawinging.com Illustration System v2 — ELEPHANT master artwork.
// ONE master illustration, divided into 9 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Subject: cute baby elephant, side view facing LEFT — big floppy ear,
// long trunk curving down, four sturdy legs, thin tail with tuft.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

const SKIN = '#A8BED8';
const SKIN_SHADE = '#93A9C4';
const PINK = '#F6A9BC';
const TOENAIL = '#F7ECD2';

// ---- Shared path constants (single source of truth for outline + colour) ----
const HEAD_D =
  'M315 315 C395 310 455 355 465 430 C473 495 450 565 400 605 C355 640 285 642 240 610 C198 580 185 510 192 440 C199 365 245 320 315 315 Z';
const TRUNK_D =
  'M232 430 C205 500 192 590 198 680 C202 735 214 778 240 792 C258 800 272 790 274 768 C272 700 268 610 272 540 C274 495 268 455 252 432 Z';
const EAR_D =
  'M424 360 C452 362 474 394 480 446 C485 498 474 538 454 558 C445 568 433 564 427 550 C412 514 404 468 406 428 C408 396 412 368 424 360 Z';
const INNER_EAR_D = 'M433 396 C454 401 466 428 468 464 C470 498 463 523 450 537';
const INNER_EAR_FILL_D =
  'M433 396 C454 401 466 428 468 464 C470 498 463 523 450 537 C443 544 434 539 431 528 C422 502 418 468 420 439 C422 416 425 402 433 396 Z';
const BACK_D =
  'M470 402 C560 362 720 350 858 364 C948 373 1000 412 1006 480 C1010 545 1000 622 970 678';
const BELLY_D = 'M418 622 C442 692 545 738 672 743 C792 747 908 735 964 694';
const LEG_NF_D = 'M524 728 C522 788 522 850 524 902 C525 910 580 910 581 902 C583 848 583 788 580 734';
const LEG_FF_D = 'M598 720 C596 780 596 844 598 902 C599 910 652 910 653 902 C655 842 655 782 652 726';
const LEG_NH_D = 'M838 716 C836 786 836 850 838 902 C839 910 892 910 893 902 C895 848 895 786 892 722';
const LEG_FH_D = 'M908 706 C906 772 906 844 908 902 C909 910 960 910 961 902 C963 840 962 770 954 700';
const TAIL_A_D = 'M1016 448 C1032 528 1036 604 1028 666';
const TAIL_B_D = 'M1010 478 C1020 545 1022 608 1016 660';
const TUFT_D =
  'M1018 652 C1036 668 1040 702 1030 728 C1022 746 1004 742 998 720 C992 694 1002 664 1018 652 Z';

// Toenail domes: small half-domes sitting on the ground line (y=910),
// clustered at the front (left) edge of each foot.
const dome = (x) =>
  `M${x} 910 C${x} 901 ${x + 3} 897 ${x + 7.5} 897 C${x + 12} 897 ${x + 15} 901 ${x + 15} 910`;
const TOENAILS_D = [
  dome(528), dome(546), dome(563), // near front foot
  dome(602), dome(619), // far front foot
  dome(842), dome(860), dome(877), // near hind foot
  dome(912), dome(929), // far hind foot
];

// Eye: filled oval (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}

// ---- The 9 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eye + eyebrow
  (c) => eye(322, 452, 20, 26, c) + S('M294 410 Q322 395 350 410', c),
  // 2 — head outline + trunk outline
  (c) => S(HEAD_D, c) + S(TRUNK_D, c),
  // 3 — big floppy ear + inner ear curve
  (c) => S(EAR_D, c) + S(INNER_EAR_D, c),
  // 4 — back + rump + belly line (body outline)
  (c) => S(BACK_D, c) + S(BELLY_D, c),
  // 5 — two front legs
  (c) => S(LEG_NF_D, c) + S(LEG_FF_D, c),
  // 6 — two hind legs
  (c) => S(LEG_NH_D, c) + S(LEG_FH_D, c),
  // 7 — thin tail + tuft
  (c) => S(TAIL_A_D, c) + S(TAIL_B_D, c) + S(TUFT_D, c),
  // 8 — toenails on all four feet
  (c) => TOENAILS_D.map((d) => S(d, c)).join(''),
  // 9 — finishing details: trunk wrinkles + smile
  (c) =>
    S('M205 556 C222 548 246 548 262 556', c) +
    S('M200 644 C220 636 248 636 266 644', c) +
    S('M268 588 C282 600 302 602 316 594', c),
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
const BODY_FILL_D =
  'M452 402 C560 360 720 348 858 362 C950 371 1004 412 1010 480 C1014 548 1002 626 968 682 C966 688 965 691 964 694 C908 735 792 747 672 743 C545 738 442 692 418 622 C428 545 438 465 452 402 Z';
const legFill = (d) => `<path d="${d} Z" fill="${SKIN}"/>`;

export function colorInner() {
  return [
    // tail (behind body)
    S(TAIL_A_D, NAVY) + S(TAIL_B_D, NAVY) + `<path d="${TUFT_D}" fill="${NAVY}"/>`,
    // far legs
    legFill(LEG_FF_D) + legFill(LEG_FH_D),
    // body + head + trunk skin fills
    `<path d="${BODY_FILL_D}" fill="${SKIN}"/>`,
    // gentle shade hugging the inside of the belly line
    `<path d="M560 718 C660 735 780 737 880 722 C800 738 670 738 578 727 C568 724 562 721 560 718 Z" fill="${SKIN_SHADE}" opacity="0.5"/>`,
    `<path d="${HEAD_D}" fill="${SKIN}"/>`,
    `<path d="${TRUNK_D}" fill="${SKIN}"/>`,
    // near legs
    legFill(LEG_NF_D) + legFill(LEG_NH_D),
    // ear: skin flap + pink inner ear
    `<path d="${EAR_D}" fill="${SKIN}"/>`,
    `<path d="${INNER_EAR_FILL_D}" fill="${PINK}"/>`,
    // cream toenails
    TOENAILS_D.map((d) => `<path d="${d} Z" fill="${TOENAIL}"/>`).join(''),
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
