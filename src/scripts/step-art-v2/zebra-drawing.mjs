// Drawinging.com Illustration System v2 — ZEBRA master artwork.
// ONE master illustration, divided into 10 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Side view facing LEFT: head at left, upright mane along the neck,
// bold stripes added last so they always sit inside the finished outline.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const F = (d, fill, c) =>
  `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round"/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
const HEAD_D =
  'M318 288 C386 286 430 336 438 408 C444 470 428 534 384 572 C344 606 272 612 228 580 C186 550 172 492 178 424 C184 344 244 290 318 288 Z';
const MUZZLE_D =
  'M246 498 C278 495 304 511 306 539 C308 566 282 585 246 586 C214 587 192 570 191 542 C190 517 214 501 246 498 Z';
const EAR_NEAR_D =
  'M302 304 C282 266 288 224 314 208 C340 192 366 218 362 254 C358 286 334 306 302 304 Z';
const EAR_FAR_D =
  'M376 300 C362 264 370 228 394 216 C418 204 440 228 434 260 C429 288 406 304 376 300 Z';
const INNER_EAR_NEAR_D = 'M318 284 C308 258 312 234 326 222';
const INNER_EAR_FAR_D = 'M392 278 C386 254 390 234 402 226';
// Upright mane: zigzag of spikes whose bases sit exactly on the neck top line
// (drawn in layer 4), tips leaning slightly back. First base touches the head.
const MANE_D =
  'M428 322 L441 291 L461 336 L474 305 L494 350 L507 319 L526 364 L539 333 L559 378 L572 347 L592 392';
// Fill closes along the neck top curve (NECK_BACK_D reversed), NOT a straight
// chord — the chord left thin white slashes between the mane and the neck stripes.
const MANE_FILL_D = MANE_D + ' C530 378 470 350 428 322 Z';
const NECK_BACK_D =
  'M428 322 C470 350 530 378 592 392 C700 372 850 372 940 388 C986 396 1006 440 1008 508 C1010 570 1000 624 972 656';
const THROAT_D = 'M410 536 C440 580 490 624 540 650';
const BELLY_D = 'M540 650 C640 668 760 670 860 662 C900 659 940 660 968 654';
const LEG_NEAR_F_D =
  'M552 662 C550 758 550 856 553 942 C554 950 606 950 607 942 C609 856 609 764 606 670';
const LEG_FAR_F_D =
  'M618 666 C617 756 617 850 619 938 C620 945 664 945 665 938 C666 852 666 762 663 672';
const LEG_NEAR_H_D =
  'M852 660 C850 756 850 856 853 942 C854 950 906 950 907 942 C909 854 909 762 906 668';
const LEG_FAR_H_D =
  'M918 664 C917 754 917 848 919 938 C920 945 964 945 965 938 C966 850 966 760 963 670';
const TAIL_A_D = 'M1004 470 C1024 556 1026 648 1016 728';
const TAIL_B_D = 'M1012 500 C1030 580 1032 660 1024 730';
const TUFT_D =
  'M1014 714 C1038 728 1044 764 1032 794 C1024 812 1004 810 999 788 C994 760 1000 728 1014 714 Z';
// Body stripes: tapered bands, tops on the back line, tips ending above the
// belly so the belly stays white. All fully inside the silhouette.
const BODY_STRIPES_D = [
  'M634 390 C650 384 664 390 668 404 C673 458 671 522 660 566 C656 584 652 594 649 596 C646 594 641 584 637 564 C629 520 628 452 634 390 Z',
  'M722 384 C738 378 752 384 756 398 C761 452 759 518 748 562 C744 580 740 590 737 592 C734 590 729 580 725 560 C717 516 716 448 722 384 Z',
  'M810 384 C826 378 840 384 844 398 C849 450 847 514 836 558 C832 576 828 586 825 588 C822 586 817 576 813 554 C805 512 804 446 810 384 Z',
  'M892 390 C908 386 920 394 922 408 C925 452 921 512 908 556 C903 572 898 580 894 582 C890 580 886 570 883 552 C877 506 880 442 892 390 Z',
];
// Neck stripes: tapered bands across the upper neck, tips ending well above
// the throat line so they read as stripes, not pills.
const NECK_STRIPES_D = [
  'M458 342 C474 336 488 342 491 356 C496 402 495 452 488 492 C484 508 478 516 474 518 C470 516 465 506 462 488 C457 444 455 392 458 342 Z',
  'M518 376 C534 372 546 380 548 394 C551 436 550 486 544 528 C541 544 535 552 531 554 C527 552 522 542 519 524 C515 478 514 424 518 376 Z',
];
// Leg stripes: one short band near the top of each leg, inside the leg edges.
const LEG_STRIPES_D = [
  'M553 706 C570 700 592 700 606 706 C607 718 606 730 604 738 C588 733 570 733 555 738 C553 728 552 716 553 706 Z',
  'M619 710 C634 704 652 704 664 710 C665 721 664 732 662 739 C648 734 633 734 621 739 C619 730 618 719 619 710 Z',
  'M853 706 C870 700 892 700 906 706 C907 718 906 730 904 738 C888 733 870 733 855 738 C853 728 852 716 853 706 Z',
  'M919 710 C934 704 952 704 964 710 C965 721 964 732 962 739 C948 734 933 734 921 739 C919 730 918 719 919 710 Z',
];
const HOOF_LINES_D = [
  'M554 908 C570 904 590 904 606 908',
  'M620 902 C634 899 650 899 664 902',
  'M854 908 C870 904 890 904 906 908',
  'M920 902 C934 899 950 899 964 902',
];

// Eye: filled oval (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}

// ---- The 10 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eye + eyebrow
  (c) => eye(258, 415, 22, 28, c) + S('M232 372 Q258 358 284 372', c),
  // 2 — head outline + muzzle
  (c) => S(HEAD_D, c) + S(MUZZLE_D, c),
  // 3 — ears + upright mane
  (c) => S(EAR_NEAR_D, c) + S(EAR_FAR_D, c) + S(MANE_D, c),
  // 4 — neck + back + rump, throat/chest, belly line
  (c) => S(NECK_BACK_D, c) + S(THROAT_D, c) + S(BELLY_D, c),
  // 5 — front legs (near + far)
  (c) => S(LEG_NEAR_F_D, c) + S(LEG_FAR_F_D, c),
  // 6 — hind legs (near + far)
  (c) => S(LEG_NEAR_H_D, c) + S(LEG_FAR_H_D, c),
  // 7 — tail with tuft
  (c) => S(TAIL_A_D, c) + S(TAIL_B_D, c) + S(TUFT_D, c),
  // 8 — body stripes
  (c) => BODY_STRIPES_D.map((d) => S(d, c)).join(''),
  // 9 — neck stripes + leg stripes
  (c) =>
    NECK_STRIPES_D.map((d) => S(d, c)).join('') +
    LEG_STRIPES_D.map((d) => S(d, c)).join(''),
  // 10 — details: nostril, smile, inner ears, hoof lines
  (c) =>
    S('M224 526 C232 526 237 531 237 538 C237 545 232 550 224 550 C216 550 211 545 211 538 C211 531 216 526 224 526 Z', c) +
    S('M206 566 C226 578 254 578 272 562', c) +
    S(INNER_EAR_NEAR_D, c) +
    S(INNER_EAR_FAR_D, c) +
    HOOF_LINES_D.map((d) => S(d, c)).join(''),
];

// Inner SVG for step k (1..10): layers before k in navy, layer k in coral.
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
// The chest segment follows the head edge up to (410,536) and then traces
// THROAT_D exactly — an earlier freehand chest curve bowed outside the throat
// line and left a white wedge under the chest/neck junction.
const BODY_FILL_D =
  'M318 288 C244 290 184 344 178 424 C172 492 186 550 228 580 C272 612 344 606 384 572 C396 556 404 545 410 536 C440 580 490 624 540 650 C640 668 760 670 860 662 C900 659 940 660 968 654 C1000 624 1010 570 1008 508 C1006 440 986 396 940 388 C850 372 700 372 592 392 C530 378 470 350 428 322 C424 306 380 288 318 288 Z';
const HOOVES = [
  'M553 906 C570 902 590 902 606 906 L607 942 C606 950 555 950 553 942 Z',
  'M620 900 C634 897 650 897 664 900 L665 938 C664 945 621 945 619 938 Z',
  'M853 906 C870 902 890 902 906 906 L907 942 C906 950 855 950 853 942 Z',
  'M920 900 C934 897 950 897 964 900 L965 938 C964 945 921 945 919 938 Z',
];
const INNER_EAR_FILL_NEAR =
  'M318 284 C308 258 312 234 326 222 C320 248 319 268 318 284 Z';
const INNER_EAR_FILL_FAR =
  'M392 278 C386 254 390 234 402 226 C397 250 396 266 392 278 Z';
const LEG_FILL = (d) => `<path d="${d}" fill="#FFFFFF"/>`;

export function colorInner() {
  const legNearF = LEG_NEAR_F_D + ' Z';
  const legFarF = LEG_FAR_F_D + ' Z';
  const legNearH = LEG_NEAR_H_D + ' Z';
  const legFarH = LEG_FAR_H_D + ' Z';
  return [
    // tail (behind body): navy strokes + navy tuft
    S(TAIL_A_D, NAVY) + S(TAIL_B_D, NAVY) + `<path d="${TUFT_D}" fill="${NAVY}"/>`,
    // far legs (behind body fill bottom edge is open; legs drawn first)
    LEG_FILL(legFarF) + LEG_FILL(legFarH),
    // body + head + neck: one white silhouette fill; it ends exactly at the
    // belly line (BELLY_D segment) — no shade band below or along the belly
    `<path d="${BODY_FILL_D}" fill="#FFFFFF"/>`,
    // near legs
    LEG_FILL(legNearF) + LEG_FILL(legNearH),
    // ears white + pink inners
    `<path d="${EAR_NEAR_D}" fill="#FFFFFF"/><path d="${EAR_FAR_D}" fill="#FFFFFF"/>`,
    `<path d="${INNER_EAR_FILL_NEAR}" fill="#F6A9BC"/><path d="${INNER_EAR_FILL_FAR}" fill="#F6A9BC"/>`,
    // mane: solid navy band (zebra mane), stripes: solid navy
    `<path d="${MANE_FILL_D}" fill="${NAVY}"/>`,
    BODY_STRIPES_D.map((d) => `<path d="${d}" fill="${NAVY}"/>`).join(''),
    NECK_STRIPES_D.map((d) => `<path d="${d}" fill="${NAVY}"/>`).join(''),
    LEG_STRIPES_D.map((d) => `<path d="${d}" fill="${NAVY}"/>`).join(''),
    // dark muzzle + hooves
    `<path d="${MUZZLE_D}" fill="#6E5B4A"/>`,
    HOOVES.map((d) => `<path d="${d}" fill="#4A3F35"/>`).join(''),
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
