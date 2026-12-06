// Drawinging.com Illustration System v2 — SLOTH master artwork.
// ONE master illustration, divided into 9 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Composition: a cute sloth hanging below a horizontal branch. The branch
// (step 8) shares exact coordinates with the arms (steps 4-5) and the
// claws (step 6): arm tops end at the branch underside (y~268-272),
// claw hooks arc over the branch top edge (y~221) and curl down its front.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
const HEAD_D =
  'M600 362 C656 362 700 408 702 464 C704 522 658 564 600 564 C542 564 496 522 498 464 C500 408 544 362 600 362 Z';
const EAR_L_D =
  'M510 396 C488 388 464 396 461 413 C458 430 472 444 490 443 C502 442 510 432 511 418 C511 409 511 402 510 396 Z';
const EAR_R_D =
  'M690 396 C712 388 736 396 739 413 C742 430 728 444 710 443 C698 442 690 432 689 418 C689 409 689 402 690 396 Z';
// Soft sloth eye patches: tilted beans around each eye.
const PATCH_L_D =
  'M540 436 C564 432 586 450 588 478 C590 504 574 522 552 520 C530 518 516 496 518 468 C520 450 528 439 540 436 Z';
const PATCH_R_D =
  'M660 436 C636 432 614 450 612 478 C610 504 626 522 648 520 C670 518 684 496 682 468 C680 450 672 439 660 436 Z';
const NOSE_D =
  'M600 510 C615 510 625 519 624 531 C623 544 613 551 600 551 C587 551 577 544 576 531 C575 519 585 510 600 510 Z';
const SMILE_D = 'M577 562 C588 572 612 572 623 562';
const BODY_D =
  'M522 546 C497 606 487 678 493 750 C499 822 541 872 600 872 C659 872 701 822 707 750 C713 678 703 606 678 546';
const BODY_FILL_D = BODY_D + ' C655 528 545 528 522 546 Z';
// Long arms: outer + inner curves. Tops end at the branch underside.
const ARM_L_OUT = 'M494 648 C458 580 420 500 392 420 C372 362 360 312 356 268';
const ARM_L_IN = 'M536 578 C512 520 480 450 452 380 C432 332 420 300 402 270';
const ARM_R_OUT = 'M706 648 C742 580 780 500 808 420 C828 362 840 312 844 268';
const ARM_R_IN = 'M664 578 C688 520 720 450 748 380 C768 332 780 300 798 270';
const ARM_L_FILL =
  'M494 648 C458 580 420 500 392 420 C372 362 360 312 356 268 C372 264 388 266 402 270 C420 300 432 332 452 380 C480 450 512 520 536 578 C522 604 508 626 494 648 Z';
const ARM_R_FILL =
  'M706 648 C742 580 780 500 808 420 C828 362 840 312 844 268 C828 264 812 266 798 270 C780 300 768 332 748 380 C720 450 688 520 664 578 C678 604 692 626 706 648 Z';
// Claw hooks: base on the paw top, apex above the branch top edge (y~221),
// tip curling down the branch's front face. Three per paw (three-toed sloth).
const claw = (x) =>
  `M${x} 274 C${x - 3} 246 ${x + 1} 222 ${x + 10} 214 C${x + 18} 218 ${x + 19} 238 ${x + 14} 254`;
const CLAWS_L = [358, 374, 390].map(claw);
const CLAWS_R = [806, 822, 838].map(claw);
// Short dangling legs + feet.
const LEG_L_D =
  'M524 846 C515 874 515 900 525 924 C537 938 563 938 575 924 C585 900 585 874 576 850';
const LEG_R_D =
  'M676 846 C685 874 685 900 675 924 C663 938 637 938 625 924 C615 900 615 874 624 850';
const FOOT_CLAWS_L = [
  'M534 934 C532 944 534 952 539 956',
  'M550 938 C550 948 552 954 556 957',
  'M566 934 C568 944 566 952 561 956',
];
const FOOT_CLAWS_R = [
  'M666 934 C668 944 666 952 661 956',
  'M650 938 C650 948 648 954 644 957',
  'M634 934 C632 944 634 952 639 956',
];
// Branch: one long log across the upper third (shared coords with arms/claws).
const BRANCH_D =
  'M112 234 C300 216 500 224 700 220 C880 216 1010 222 1088 236 C1101 239 1101 257 1088 261 C990 275 820 271 640 273 C460 275 260 273 112 259 C99 256 99 238 112 234 Z';
const TWIG_D = 'M946 228 C968 196 992 172 1022 156';
const BARK_D = [
  'M240 240 C262 236 284 236 304 240',
  'M700 242 C722 238 744 238 764 242',
  'M560 246 C580 242 600 242 620 246',
];
// Simple leaf: base -> tip with a soft bulge on each side.
function leafD(bx, by, tx, ty, w) {
  const mx = (bx + tx) / 2, my = (by + ty) / 2;
  const dx = tx - bx, dy = ty - by;
  const len = Math.hypot(dx, dy) || 1;
  const px = (-dy / len) * w, py = (dx / len) * w;
  return `M${bx} ${by} Q${mx + px} ${my + py} ${tx} ${ty} Q${mx - px} ${my - py} ${bx} ${by} Z`;
}
const LEAF_A = leafD(1022, 156, 1090, 100, 36);
const LEAF_B = leafD(996, 180, 946, 120, 32);
const LEAF_C = leafD(1014, 166, 1082, 182, 30);
// Face + belly patches (colour) and step-9 details.
const FACE_D =
  'M600 392 C652 392 686 428 686 472 C686 522 650 556 600 556 C550 556 514 522 514 472 C514 428 548 392 600 392 Z';
// Belly patch: kept fully inside the body outline (body bottom edge is
// y=872 at centre) with a clear margin on every side.
const BELLY_D =
  'M600 648 C644 648 670 694 668 748 C666 796 640 826 600 826 C560 826 534 796 532 748 C530 694 556 648 600 648 Z';
const TUFT_D = 'M564 370 L577 350 L591 366 L604 348 L617 366 L629 352 L638 372';
const CHEEK_L_D = 'M503 508 C495 519 493 532 498 545';
const CHEEK_R_D = 'M697 508 C705 519 707 532 702 545';

// Eyes: filled ovals (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}

// ---- The 9 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eye patches + eyes
  (c) => S(PATCH_L_D, c) + S(PATCH_R_D, c) + eye(557, 479, 16, 20, c) + eye(643, 479, 16, 20, c),
  // 2 — head outline + ears + nose + smile
  (c) => S(HEAD_D, c) + S(EAR_L_D, c) + S(EAR_R_D, c) + S(NOSE_D, c) + S(SMILE_D, c),
  // 3 — body outline
  (c) => S(BODY_D, c),
  // 4 — left arm reaching up to the branch line
  (c) => S(ARM_L_OUT, c) + S(ARM_L_IN, c),
  // 5 — right arm reaching up to the branch line
  (c) => S(ARM_R_OUT, c) + S(ARM_R_IN, c),
  // 6 — claws hooking over the branch (branch itself arrives in step 8)
  (c) => CLAWS_L.map((d) => S(d, c)).join('') + CLAWS_R.map((d) => S(d, c)).join(''),
  // 7 — short legs, feet + foot claws dangling
  (c) =>
    S(LEG_L_D, c) + S(LEG_R_D, c) +
    FOOT_CLAWS_L.map((d) => S(d, c)).join('') +
    FOOT_CLAWS_R.map((d) => S(d, c)).join(''),
  // 8 — branch + twig + leaves + bark ticks
  (c) =>
    S(BRANCH_D, c) + S(TWIG_D, c) +
    S(LEAF_A, c) + S(LEAF_B, c) + S(LEAF_C, c) +
    BARK_D.map((d) => S(d, c)).join(''),
  // 9 — belly patch + head tuft + cheek fur tufts
  (c) => S(BELLY_D, c) + S(TUFT_D, c) + S(CHEEK_L_D, c) + S(CHEEK_R_D, c),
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
const FUR = '#A68B6B';       // warm grey-brown
const FACE_FILL = '#FFF3D6'; // cream face
const PATCH_FILL = '#7A5C3E'; // darker brown eye patches
const BELLY_FILL = '#F7E8CC';
const NOSE_FILL = '#4A3F35';
const BRANCH_FILL = '#8A5A33';
const LEAF_FILL = '#6FB457';

export function colorInner() {
  return [
    // branch + leaves (behind the arms that hook over it)
    `<path d="${BRANCH_D}" fill="${BRANCH_FILL}"/>`,
    `<path d="${LEAF_A}" fill="${LEAF_FILL}"/><path d="${LEAF_B}" fill="${LEAF_FILL}"/><path d="${LEAF_C}" fill="${LEAF_FILL}"/>`,
    // arms, body, head in fur
    `<path d="${ARM_L_FILL}" fill="${FUR}"/><path d="${ARM_R_FILL}" fill="${FUR}"/>`,
    `<path d="${BODY_FILL_D}" fill="${FUR}"/>`,
    `<path d="${LEG_L_D} Z" fill="${FUR}"/><path d="${LEG_R_D} Z" fill="${FUR}"/>`,
    `<path d="${HEAD_D}" fill="${FUR}"/>`,
    `<path d="${EAR_L_D}" fill="${FUR}"/><path d="${EAR_R_D}" fill="${FUR}"/>`,
    // cream face + belly, brown eye patches, dark nose
    `<path d="${FACE_D}" fill="${FACE_FILL}"/>`,
    `<path d="${BELLY_D}" fill="${BELLY_FILL}"/>`,
    `<path d="${PATCH_L_D}" fill="${PATCH_FILL}"/><path d="${PATCH_R_D}" fill="${PATCH_FILL}"/>`,
    `<path d="${NOSE_D}" fill="${NOSE_FILL}"/>`,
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
