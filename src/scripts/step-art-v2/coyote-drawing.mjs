// Drawinging.com Illustration System v2 — COYOTE master artwork.
// ONE master illustration, divided into 9 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Subject: cute coyote in side view facing LEFT, FULL BODY — slim body,
// long pointed snout, tall pointed ears, four slim legs, big bushy tail
// hanging down with a darker tip; sandy grey-tan coat, cream chest/belly.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
// Head: forehead slopes down-left into a LONG pointed snout; rounded nose tip;
// jaw sweeps back to the throat at (330,548); back of head rises to a flat
// top ending at (422,342) so both ears can sit on it.
const HEAD_D =
  'M330 318 C270 330 210 380 172 432 C158 450 148 462 146 472 C144 484 152 494 166 496 C196 500 226 502 250 500 C286 514 316 530 330 548 C368 556 402 540 418 502 C434 458 432 392 422 342 C414 318 378 308 330 318 Z';
const NOSE_D =
  'M160 450 C176 442 192 448 196 462 C199 474 192 488 178 492 C164 495 152 486 151 472 C150 462 153 454 160 450 Z';
const MOUTH_D = 'M174 486 C202 495 232 495 254 487';
// Tall pointed ears: wide triangles whose sides CONVERGE to a soft point
// (vertical sides + a narrow round cap read as bunny-ear tubes — avoided).
// Bottom edges sit just inside the head's flat top line so the ears read as
// attached (established pattern — cf. cheetah ears).
const EAR_NEAR_D =
  'M306 332 C310 296 322 262 340 240 C344 235 350 235 353 241 C368 264 378 296 382 328 C356 320 330 321 306 332 Z';
const EAR_FAR_D =
  'M364 334 C368 300 378 270 392 252 C396 247 402 247 405 253 C418 274 426 302 424 344 C406 330 384 328 364 334 Z';
// Body lines: back branches off the head at (422,342); chest starts at the
// throat point (330,548); belly ends exactly where the back ends (948,588).
const BACK_D =
  'M422 342 C520 318 700 310 830 320 C920 328 978 354 996 402 C1010 440 1006 494 988 538 C978 562 964 578 948 588';
const CHEST_D = 'M330 548 C366 556 402 572 428 596';
const BELLY_D = 'M492 604 C590 586 780 584 866 594 C884 597 900 598 916 594 C928 592 940 590 948 588';
// Slim legs, all feet grounded at y=894.
const FRONT_NEAR_D =
  'M440 592 C437 680 436 790 438 884 C439 894 488 894 489 884 C491 788 490 688 486 596';
const FRONT_FAR_D =
  'M508 596 C505 684 504 790 506 884 C507 894 556 894 557 884 C559 788 558 688 554 598';
const HIND_NEAR_D =
  'M856 590 C842 646 842 718 854 788 C862 830 866 862 867 886 C868 894 920 894 921 886 C923 812 920 736 932 656 C940 620 928 598 900 592';
const HIND_NEAR_FILL_D = HIND_NEAR_D + ' C884 588 868 588 856 590 Z';
const HIND_FAR_D =
  'M936 592 C926 650 924 720 934 786 C942 828 945 860 946 886 C947 894 989 894 990 886 C992 812 986 724 970 654 C960 622 952 600 936 592 Z';
// Big bushy tail hanging down behind the rump, clear of the hind legs.
// Outer edge starts ON the back line; inner edge starts ON the rump edge,
// so no tail segment lies inside the body and nothing crosses the outline.
const TAIL_A_D = 'M988 372 C1040 396 1080 452 1094 532 C1106 606 1096 678 1060 720';
const TAIL_B_D = 'M1002 516 C1024 566 1032 624 1028 672 C1025 700 1016 716 1002 724';
const TAIL_LINK_D = 'M1002 724 C1014 730 1038 730 1060 720';
// Step-8 marking lines: chest patch edge (shares the throat point with the
// chest line and stays below the jaw arc — no crossings) + tail-tip boundary.
const CHEST_PATCH_LINE_D = 'M330 548 C370 566 404 580 432 594';
const TAIL_TIP_LINE_D = 'M1034 642 C1054 652 1080 652 1096 636';

const dot = (cx, cy, r, c) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/>`;

// Eye: filled oval (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}

// ---- The 9 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eye + eyebrow
  (c) => eye(295, 408, 19, 25, c) + S('M272 366 Q295 354 318 366', c),
  // 2 — head outline with long snout + nose + mouth
  (c) => S(HEAD_D, c) + S(NOSE_D, c) + S(MOUTH_D, c),
  // 3 — tall pointed ears
  (c) => S(EAR_NEAR_D, c) + S(EAR_FAR_D, c),
  // 4 — back + chest + belly line
  (c) => S(BACK_D, c) + S(CHEST_D, c) + S(BELLY_D, c),
  // 5 — front legs (near + far)
  (c) => S(FRONT_NEAR_D, c) + S(FRONT_FAR_D, c),
  // 6 — hind legs (near + far)
  (c) => S(HIND_NEAR_D, c) + S(HIND_FAR_D, c),
  // 7 — big bushy tail
  (c) => S(TAIL_A_D, c) + S(TAIL_B_D, c) + S(TAIL_LINK_D, c),
  // 8 — chest patch line + tail tip line
  (c) => S(CHEST_PATCH_LINE_D, c) + S(TAIL_TIP_LINE_D, c),
  // 9 — details: inner ears, paw lines, whisker dots
  (c) =>
    S('M343 262 C340 282 340 300 343 314', c) +
    S('M397 274 C394 292 394 308 397 320', c) +
    S('M465 854 C464 866 464 876 466 886', c) +
    S('M532 854 C531 866 531 876 533 886', c) +
    S('M892 854 C891 866 891 876 893 886', c) +
    S('M967 854 C966 866 966 876 968 886', c) +
    dot(215, 468, 3.5, c) + dot(230, 474, 3.5, c) + dot(211, 478, 3.5, c),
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
const COAT = '#C2A37E';       // sandy grey-tan
const BELLY_CREAM = '#FFF3D6'; // chest + belly
const DARK = '#6B4E35';        // tail tip + ear tips
const TAIL_FILL_D =
  'M988 372 C1040 396 1080 452 1094 532 C1106 606 1096 678 1060 720 C1038 730 1014 730 1002 724 C1016 716 1025 700 1028 672 C1032 624 1024 566 1002 516 C1008 470 1002 416 988 372 Z';
// Tail tip: every edge is an exact outline segment — the top edge IS
// TAIL_TIP_LINE_D, the right edge is the exact TAIL_A_D sub-curve from the
// tip line's end down to (1060,720), the bottom is TAIL_LINK_D reversed and
// the left edge is TAIL_B_D retraced in reverse. The dark fill therefore
// ends exactly at the navy outline and can never bulge past it.
const TAIL_TIP_D =
  'M1034 642 C1054 652 1080 652 1096 636 C1090 669.2 1078.4 698.5 1060 720 C1038 730 1014 730 1002 724 C1016 716 1025 700 1028 672 C1028.8 662.4 1029.1 652.3 1028.9 642 Z';
// Body fill: edges ARE the outline segments (BACK_D, BELLY_D reversed,
// CHEST_D reversed, then the head's back edge retraced exactly), so the fill
// ends precisely at the outline everywhere.
const BODY_FILL_D =
  'M422 342 C520 318 700 310 830 320 C920 328 978 354 996 402 C1010 440 1006 494 988 538 C978 562 964 578 948 588 C940 590 928 592 916 594 C900 598 884 597 866 594 C780 584 590 586 492 604 C470 604 450 602 428 596 C402 572 366 556 330 548 C368 556 402 540 418 502 C434 458 432 392 422 342 Z';
// Belly patch: its lower edge IS the belly outline segment (the exact BELLY_D
// curve), so the cream fill ends AT the belly line, never below it.
const BELLY_PATCH_D =
  'M492 604 C590 586 780 584 866 594 C790 558 600 556 492 604 Z';
// Chest patch: the crescent between CHEST_D and the step-8 patch line,
// sharing the throat point at one end and meeting near the chest end at the
// other — a cream bib that stays inside the body fill.
const CHEST_PATCH_FILL_D =
  'M330 548 C366 556 402 572 428 596 C430 595 431 594 432 594 C404 580 370 566 330 548 Z';
// Ear-tip fills: top portions of the ear shapes, inside the ear outlines.
const EAR_TIP_NEAR_D =
  'M340 240 C344 235 350 235 353 241 C360 250 365 260 367 272 C356 264 330 264 321 272 C324 260 331 249 340 240 Z';
const EAR_TIP_FAR_D =
  'M392 252 C396 247 402 247 405 253 C411 261 415 270 417 282 C406 274 386 274 376 282 C378 271 384 260 392 252 Z';

export function colorInner() {
  return [
    // tail (behind body): coat fill + dark tip
    `<path d="${TAIL_FILL_D}" fill="${COAT}"/>`,
    `<path d="${TAIL_TIP_D}" fill="${DARK}"/>`,
    // legs (body fill covers their tops)
    `<path d="${FRONT_FAR_D} Z" fill="${COAT}"/>`,
    `<path d="${FRONT_NEAR_D} Z" fill="${COAT}"/>`,
    `<path d="${HIND_FAR_D}" fill="${COAT}"/>`,
    `<path d="${HIND_NEAR_FILL_D}" fill="${COAT}"/>`,
    // body + cream belly + cream chest bib
    `<path d="${BODY_FILL_D}" fill="${COAT}"/>`,
    `<path d="${BELLY_PATCH_D}" fill="${BELLY_CREAM}"/>`,
    `<path d="${CHEST_PATCH_FILL_D}" fill="${BELLY_CREAM}"/>`,
    // head + ears + ear tips
    `<path d="${HEAD_D}" fill="${COAT}"/>`,
    `<path d="${EAR_NEAR_D}" fill="${COAT}"/><path d="${EAR_FAR_D}" fill="${COAT}"/>`,
    `<path d="${EAR_TIP_NEAR_D}" fill="${DARK}"/><path d="${EAR_TIP_FAR_D}" fill="${DARK}"/>`,
    // nose
    `<path d="${NOSE_D}" fill="${NAVY}"/>`,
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
