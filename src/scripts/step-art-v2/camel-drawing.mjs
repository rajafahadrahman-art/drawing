// Drawinging.com Illustration System v2 — CAMEL (dromedary) master artwork.
// ONE master illustration, divided into 10 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Side view facing LEFT: head + long neck at the left, ONE hump mid-back,
// four slim legs, thin tail with a tuft at the rump.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
const HEAD_D =
  'M356 252 C318 250 282 272 252 306 C228 333 212 362 208 390 C205 414 214 434 236 446 C262 460 302 464 332 454 C362 444 384 420 392 386 C400 350 396 306 382 278 C374 262 366 253 356 252 Z';
const MUZZLE_D =
  'M252 372 C284 372 304 390 303 412 C302 436 280 452 250 452 C220 452 200 435 200 411 C200 388 220 372 252 372 Z';
const EAR_D =
  'M348 260 C344 236 358 218 380 218 C400 218 412 236 404 254 C397 268 374 272 362 266 Z';
const INNER_EAR_D = 'M364 250 C361 238 366 228 376 227 C386 226 392 236 389 247';
const NECK_BACK_D = 'M390 282 C426 350 488 410 562 439';
const THROAT_D = 'M340 452 C382 522 442 594 498 664';
// Back line: withers -> ONE rounded hump -> rump -> down the hindquarter.
const BACK_D =
  'M562 439 C612 429 662 425 700 420 C725 366 756 340 796 340 C836 340 864 374 890 420 C928 429 960 437 984 445 C1016 461 1032 502 1030 554 C1028 604 1004 640 978 664';
const BELLY_D = 'M498 664 C540 690 640 702 740 702 C830 702 920 692 978 664';
const LEG_NF_D =
  'M524 686 C520 756 520 834 523 902 C524 910 574 910 575 902 C578 832 578 758 574 690';
const LEG_FF_D =
  'M584 690 C581 756 581 828 584 896 C585 903 632 903 633 896 C636 826 636 756 632 694';
const LEG_NH_D =
  'M916 688 C912 758 912 834 915 902 C916 910 964 910 965 902 C968 830 966 752 958 684';
const LEG_FH_D =
  'M968 680 C965 750 965 826 968 896 C969 903 1014 903 1015 896 C1018 824 1017 748 1010 676';
// ONE tail line from the rump's rear edge, hanging outside (right of) both
// hind legs — the far hind leg's outline never exceeds x~1018, so the tail
// stays at x>=1030 and never crosses it. Tuft = 3 short strokes at the tip.
const TAIL_D = 'M1030 482 C1045 545 1047 600 1040 650';
const TUFT_1_D = 'M1040 650 C1035 662 1033 670 1035 680';
const TUFT_2_D = 'M1040 650 C1040 664 1040 672 1042 682';
const TUFT_3_D = 'M1040 650 C1046 661 1049 669 1047 679';
const NOSTRIL_D =
  'M228 394 C235 394 239 398 239 403 C239 408 235 412 228 412 C221 412 217 408 217 403 C217 398 221 394 228 394 Z';

// Eye: filled oval (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}

// ---- The 10 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eye + eyebrow + long eyelashes
  (c) =>
    eye(296, 332, 19, 25, c) +
    S('M268 296 Q296 282 324 296', c) +
    S('M279 311 L263 297', c) +
    S('M290 306 L280 289', c) +
    S('M301 305 L298 287', c),
  // 2 — head outline + muzzle
  (c) => S(HEAD_D, c) + S(MUZZLE_D, c),
  // 3 — ear
  (c) => S(EAR_D, c),
  // 4 — long neck: back-of-neck line + throat line
  (c) => S(NECK_BACK_D, c) + S(THROAT_D, c),
  // 5 — back line with ONE hump + rump + hindquarter
  (c) => S(BACK_D, c),
  // 6 — belly line
  (c) => S(BELLY_D, c),
  // 7 — front legs (near + far)
  (c) => S(LEG_NF_D, c) + S(LEG_FF_D, c),
  // 8 — hind legs (near + far)
  (c) => S(LEG_NH_D, c) + S(LEG_FH_D, c),
  // 9 — tail + tuft (one line, tuft strokes at its tip)
  (c) => S(TAIL_D, c) + S(TUFT_1_D, c) + S(TUFT_2_D, c) + S(TUFT_3_D, c),
  // 10 — details: nostril, smile, inner ear, toe lines on all four feet
  (c) =>
    S(NOSTRIL_D, c) +
    S('M224 428 C242 440 266 440 282 428', c) +
    S(INNER_EAR_D, c) +
    S('M526 874 C542 870 558 870 574 874', c) +
    S('M550 876 L550 898', c) +
    S('M587 866 C602 862 618 862 632 866', c) +
    S('M609 868 L609 890', c) +
    S('M915 874 C930 870 948 870 962 874', c) +
    S('M938 876 L938 898', c) +
    S('M968 866 C982 862 1000 862 1012 866', c) +
    S('M990 868 L990 890', c),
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
const COAT = '#E3B778';
const BODY_FILL_D =
  'M390 282 C426 350 488 410 562 439 C612 429 662 425 700 420 C725 366 756 340 796 340 C836 340 864 374 890 420 C928 429 960 437 984 445 C1016 461 1032 502 1030 554 C1028 604 1004 640 978 664 C920 692 830 702 740 702 C640 702 540 690 498 664 C442 594 382 522 340 452 C366 420 382 350 390 282 Z';
const INNER_EAR_FILL_D =
  'M364 250 C361 238 366 228 376 227 C386 226 392 236 389 247 C383 253 370 254 364 250 Z';
const LEG_FILL = (d) => `<path d="${d} Z" fill="${COAT}"/>`;

export function colorInner() {
  return [
    // far legs
    LEG_FILL(LEG_FF_D) + LEG_FILL(LEG_FH_D),
    // body + neck fill (its lower edge IS the belly line — nothing hangs below it)
    `<path d="${BODY_FILL_D}" fill="${COAT}"/>`,
    // head fill, then near legs
    `<path d="${HEAD_D}" fill="${COAT}"/>`,
    LEG_FILL(LEG_NF_D) + LEG_FILL(LEG_NH_D),
    // ear + inner ear, muzzle
    `<path d="${EAR_D}" fill="${COAT}"/>`,
    `<path d="${INNER_EAR_FILL_D}" fill="#F6A9BC"/>`,
    `<path d="${MUZZLE_D}" fill="#F7E3C0"/>`,
    // full navy outline of the master on top
    finalInner(),
    // tail tuft strokes recoloured brown on top of the navy outline
    S(TUFT_1_D, '#8A5A33') + S(TUFT_2_D, '#8A5A33') + S(TUFT_3_D, '#8A5A33'),
  ].join('\n');
}

export function pageWrap(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
<rect width="1200" height="1200" fill="${CREAM}"/>
${inner}
</svg>`;
}
