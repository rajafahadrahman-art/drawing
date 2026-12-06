// Drawinging.com Illustration System v2 — OTTER master artwork.
// ONE master illustration, divided into 9 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Subject: a cute otter floating on its back — head upper-left, long sleek
// body angling down-right, paws together on its chest, hind feet sticking
// up at the far end, long tail sweeping into the water line, waves below.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
const HEAD_D =
  'M385 298 C462 298 512 352 514 428 C516 498 462 556 388 560 C314 564 256 512 254 434 C252 358 308 298 385 298 Z';
const EAR_L_D =
  'M280 277 C301 277 318 294 318 315 C318 336 301 353 280 353 C259 353 242 336 242 315 C242 294 259 277 280 277 Z';
const EAR_R_D =
  'M478 272 C497 272 512 287 512 306 C512 325 497 340 478 340 C459 340 444 325 444 306 C444 287 459 272 478 272 Z';
const MUZZLE_D =
  'M382 446 C440 446 472 466 472 494 C472 524 434 544 382 544 C330 544 292 524 292 494 C292 466 324 446 382 446 Z';
const NOSE_D =
  'M382 456 C399 456 409 464 407 475 C405 486 395 492 382 492 C369 492 359 486 357 475 C355 464 365 456 382 456 Z';
// Body outline: open path, starts and ends on the head's edge so the body
// tucks behind the head (head fill covers the junction in the colour version).
const BODY_D =
  'M492 470 C600 408 776 424 890 498 C950 538 974 592 952 638 C930 684 852 702 746 694 C648 686 552 648 492 596 C474 578 462 560 458 546';
const BELLY_D =
  'M560 545 C650 505 800 512 872 562 C900 585 888 625 830 645 C740 672 610 648 565 600 C548 580 545 560 560 545 Z';
// Front paws: ONE merged outline (two bumps, shared base) resting fully
// INSIDE the belly patch, so no paw arc ever crosses the belly edge.
const PAWS_D =
  'M612 600 C600 600 592 586 594 568 C596 552 606 542 620 542 C634 542 644 550 650 560 C656 550 666 542 680 542 C694 542 704 552 706 568 C708 586 700 600 686 600 C674 600 664 596 650 590 C636 596 624 600 612 600 Z';
// Hind feet: OPEN bump paths whose endpoints land ON the body outline —
// the feet sprout from the body's top edge, sharing it as their base,
// so there is no closed oval crossing the body line.
const FOOT_L_D =
  'M846 472 C838 438 850 410 876 404 C902 398 922 422 924 452 C925 474 920 494 910 506';
const FOOT_R_D =
  'M923 526 C920 494 934 466 957 461 C980 456 997 479 995 508 C993 535 978 555 950 560';
// Tail: OPEN path attached to the body edge at both ends (rear edge and
// bottom edge) — the body edge between the attach points is the tail's
// base, so the tail flows out of the body with no crossings.
const TAIL_D =
  'M960 595 C1020 600 1072 640 1096 700 C1106 726 1094 748 1068 751 C1018 757 962 712 938 656';

const WHISKERS_D = [
  'M300 478 C262 468 228 470 198 482',
  'M298 500 C262 500 230 506 204 518',
  'M302 520 C272 528 246 538 226 552',
  'M464 478 C500 466 532 466 560 478',
  'M466 500 C500 498 528 502 552 512',
  'M462 520 C490 526 512 534 530 546',
];
const WAVES_D = [
  'M150 785 C210 765 260 805 320 785 C380 765 430 805 490 785 C550 765 600 805 660 785 C720 765 770 805 830 785 C890 765 940 805 1000 785',
  'M300 862 C360 844 410 880 470 862 C530 844 580 880 640 862 C700 844 750 880 810 862 C860 848 900 872 950 862',
  'M120 700 C160 684 200 716 240 700 C275 687 305 710 335 700',
];
const WHISKERS = (c) => WHISKERS_D.map((d) => S(d, c)).join('');
const WAVES = (c) => WAVES_D.map((d) => S(d, c)).join('');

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
    eye(335, 415, 20, 26, c) +
    eye(425, 418, 20, 26, c) +
    S('M308 372 Q335 358 362 372', c) +
    S('M398 375 Q424 362 450 376', c),
  // 2 — head outline + two small round ears
  (c) => S(HEAD_D, c) + S(EAR_L_D, c) + S(EAR_R_D, c),
  // 3 — muzzle + nose + mouth
  (c) =>
    S(MUZZLE_D, c) +
    S(NOSE_D, c) +
    S('M382 492 C382 497 382 501 382 505', c) +
    S('M382 505 C369 517 351 516 343 504', c) +
    S('M382 505 C395 517 413 516 421 504', c),
  // 4 — long body outline (tucks behind the head at both ends)
  (c) => S(BODY_D, c),
  // 5 — belly patch
  (c) => S(BELLY_D, c),
  // 6 — two front paws held together on the belly (one merged outline)
  // + finger lines
  (c) =>
    S(PAWS_D, c) +
    S('M610 566 C608 574 608 582 610 589', c) +
    S('M628 566 C627 574 627 582 629 589', c) +
    S('M668 566 C666 574 666 582 668 589', c) +
    S('M686 566 C685 574 685 582 687 589', c),
  // 7 — two webbed hind feet sticking up from the body's edge + toe lines
  (c) =>
    S(FOOT_L_D, c) +
    S(FOOT_R_D, c) +
    S('M866 424 C864 434 864 442 866 450', c) +
    S('M888 420 C887 430 887 438 889 446', c) +
    S('M946 478 C944 488 944 496 946 504', c) +
    S('M968 476 C967 486 967 494 969 502', c),
  // 8 — long tapering tail
  (c) => S(TAIL_D, c),
  // 9 — whiskers + water waves
  (c) => WHISKERS(c) + WAVES(c),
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
const FUR = '#8A5A3B';
const FUR_DARK = '#6E4525';
const CREAM_FILL = '#FFF3D6';
const WATER = '#7FB3D5';
// Closed body fill: same outline, closed through the head area
// (the head fill is painted over the junction).
const BODY_FILL_D =
  'M492 470 C600 408 776 424 890 498 C950 538 974 592 952 638 C930 684 852 702 746 694 C648 686 552 648 492 596 C462 560 440 500 492 470 Z';
const INNER_EAR_L =
  'M280 296 C290 296 298 304 298 314 C298 324 290 332 280 332 C270 332 262 324 262 314 C262 304 270 296 280 296 Z';
const INNER_EAR_R =
  'M478 290 C487 290 494 297 494 306 C494 315 487 322 478 322 C469 322 462 315 462 306 C462 297 469 290 478 290 Z';

export function colorInner() {
  // Outline pass for colour: layers 1-8 + whiskers in navy;
  // the waves are drawn separately in soft blue at the end.
  const outline =
    LAYERS.slice(0, 8).map((l) => l(NAVY)).join('\n') + WHISKERS(NAVY);
  return [
    // tail (behind body)
    `<path d="${TAIL_D}" fill="${FUR}"/>`,
    // body fill
    `<path d="${BODY_FILL_D}" fill="${FUR}"/>`,
    // hind feet fills
    `<path d="${FOOT_L_D}" fill="${FUR}"/><path d="${FOOT_R_D}" fill="${FUR}"/>`,
    // head + ears
    `<path d="${HEAD_D}" fill="${FUR}"/>`,
    `<path d="${EAR_L_D}" fill="${FUR}"/><path d="${EAR_R_D}" fill="${FUR}"/>`,
    `<path d="${INNER_EAR_L}" fill="${FUR_DARK}"/><path d="${INNER_EAR_R}" fill="${FUR_DARK}"/>`,
    // cream muzzle + belly
    `<path d="${MUZZLE_D}" fill="${CREAM_FILL}"/>`,
    `<path d="${BELLY_D}" fill="${CREAM_FILL}"/>`,
    // paws on the belly (one merged shape)
    `<path d="${PAWS_D}" fill="${FUR}"/>`,
    // nose
    `<path d="${NOSE_D}" fill="#4A3428"/>`,
    // full navy outline of the master on top (waves excluded)
    outline,
    // water waves in soft blue
    WAVES(WATER),
  ].join('\n');
}

export function pageWrap(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
<rect width="1200" height="1200" fill="${CREAM}"/>
${inner}
</svg>`;
}
