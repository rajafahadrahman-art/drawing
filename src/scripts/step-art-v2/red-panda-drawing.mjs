// Drawinging.com Illustration System v2 — RED PANDA master artwork.
// ONE master illustration, divided into 9 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Subject: cute red panda in side view facing LEFT, standing on four
// short legs — white muzzle + brow patches, pointed ears, russet body,
// dark legs, long bushy ringed tail curving behind.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
const HEAD_D =
  'M322 282 C392 282 442 338 444 406 C446 472 402 524 338 536 C272 548 210 506 202 438 C195 372 252 282 322 282 Z';
// Head outline split at the two body junctions — J1 (438.7,371.8), where
// the back line branches off, and J2 (415.8,491.3), where the chest line
// lands. HEAD_MAIN_D is the outer arc (J2 around the front to J1);
// HEAD_JOIN_D is the head's right arc between the junctions. Steps 2-3
// (head only) draw MAIN + JOIN = the full head. From step 4 on, once the
// body exists, JOIN is erased so head + body read as ONE silhouette —
// the back/belly/chest strokes close the outline between J1 and J2.
// HEAD_D itself is kept only as the colour version's head fill.
const HEAD_MAIN_D =
  'M415.8 491.3 C397 514 370 530 338 536 C272 548 210 506 202 438 C195 372 252 282 322 282 C379.8 282 424 320.2 438.7 371.8';
const HEAD_JOIN_D =
  'M438.7 371.8 C441.9 382.7 443.7 394.2 444 406 C445 439 434.5 468.5 415.8 491.3';
// Muzzle CENTRED between the two eyes (centre x=320, eyes at 275/365) and
// fully inside the head outline with margin on every side.
const MUZZLE_D =
  'M320 450 C357 450 376 467 374 488 C372 511 352 525 320 525 C288 525 266 512 265 489 C264 464 283 450 320 450 Z';
const EAR_NEAR_D =
  'M246 300 C236 268 242 238 262 218 C268 212 277 214 283 224 C300 248 310 274 306 298 C290 287 262 289 246 300 Z';
const EAR_FAR_D =
  'M356 296 C350 266 358 240 376 222 C382 216 391 218 396 228 C408 250 416 272 412 296 C396 286 370 287 356 296 Z';
// Brow patches: soft fur markings. In the outline steps they are only a
// faint partial arc along the patch's lower edge (a full closed outline
// reads as a second pair of eyes); the colour version fills the closed
// blob with NO stroke so the white sits directly against the russet fur.
const BROW_PATCH_NEAR_D = 'M247 364 C256 374 282 374 289 363';
const BROW_PATCH_FAR_D = 'M339 356 C348 366 374 366 381 355';
const BROW_FILL_NEAR_D =
  'M244 360 C246 348 258 340 272 342 C286 344 294 352 290 362 C286 372 272 376 260 372 C250 369 243 366 244 360 Z';
const BROW_FILL_FAR_D =
  'M336 352 C338 340 350 332 364 334 C378 336 386 344 382 354 C378 364 364 368 352 364 C342 361 335 358 336 352 Z';
// Cheek lines repositioned for the centred muzzle: both stay fully
// inside the head, clear of the muzzle's right edge and of the outline.
const CHEEK_NEAR_D = 'M390 460 C396 480 395 493 388 500';
const CHEEK_FAR_D = 'M413 444 C417 459 415 472 408 482';
// Body: back/rump, belly and chest as three strokes of one torso outline.
const BACK_D =
  'M438 372 C540 330 720 322 828 352 C892 370 920 428 914 505 C910 565 884 612 836 630';
const BELLY_D = 'M836 630 C720 650 580 650 486 630';
// Chest starts ON the head outline's lower-right arc (416,491) so head
// and torso share one continuous silhouette — no notch under the chin.
const CHEST_D = 'M486 630 C448 596 424 548 416 491';
// Legs (open U strokes; colour fills reuse the same path + Z).
const LEG_NF_D =
  'M506 642 C504 692 504 744 506 792 C507 800 558 800 559 792 C561 744 561 694 558 646';
const LEG_NH_D =
  'M776 640 C774 690 774 742 776 792 C777 800 828 800 829 792 C831 742 831 692 828 644';
const LEG_FF_D =
  'M574 644 C572 690 572 738 574 786 C575 793 622 793 623 786 C625 736 625 690 622 648';
const LEG_FH_D =
  'M706 642 C704 688 704 736 706 784 C707 791 754 791 755 784 C757 734 757 688 754 646';
// Tail: two edge curves meeting at the tip; closed version for colour fill.
const TAIL_OUTER_D =
  'M910 458 C995 458 1062 528 1076 622 C1086 696 1060 754 1000 774';
const TAIL_INNER_D =
  'M1000 774 C952 786 924 752 934 696 C944 632 928 570 906 540';
const TAIL_D =
  'M910 458 C995 458 1062 528 1076 622 C1086 696 1060 754 1000 774 C952 786 924 752 934 696 C944 632 928 570 906 540 C902 512 904 484 910 458 Z';
// Tail ring bands: closed curved quads spanning the tail's width.
const BANDS_D = [
  'M962 462 C955 495 940 526 924 556 C926 568 929 580 934 592 C958 560 975 520 990 478 C981 471 971 466 962 462 Z',
  'M1022 532 C998 562 966 590 936 618 C937 630 939 641 942 652 C972 620 1018 588 1052 556 C1043 547 1033 539 1022 532 Z',
  'M1070 628 C1028 646 978 664 934 682 C934 692 935 702 936 712 C980 696 1030 682 1078 664 C1076 652 1073 640 1070 628 Z',
  'M1056 716 C1020 726 978 731 942 734 C945 742 948 749 952 756 C978 758 1002 757 1024 754 C1036 742 1048 729 1056 716 Z',
];
const NOSE_D =
  'M311 468 C321 461 335 466 335 476 C335 486 326 491 315 489 C306 487 304 474 311 468 Z';
const INNER_EAR_NEAR_D = 'M272 266 C266 248 268 232 277 222';
const INNER_EAR_FAR_D = 'M386 260 C383 244 386 231 394 223';

// Eyes: filled ovals (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}
const dot = (cx, cy, c) => `<circle cx="${cx}" cy="${cy}" r="3.4" fill="${c}"/>`;

// Head layer: unmerged (MAIN + JOIN) while the head stands alone;
// merged (MAIN only) once the body exists, from step 4 on.
const headLayer = (c, merged = false) =>
  (merged ? S(HEAD_MAIN_D, c) : S(HEAD_MAIN_D, c) + S(HEAD_JOIN_D, c)) + S(MUZZLE_D, c);

// ---- The 9 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eyes
  (c) =>
    eye(275, 420, 24, 30, c) +
    eye(365, 413, 22, 28, c),
  // 2 — head outline + muzzle
  (c) => headLayer(c),
  // 3 — ears + face markings (brow patches + cheek lines)
  (c) =>
    S(EAR_NEAR_D, c) +
    S(EAR_FAR_D, c) +
    S(BROW_PATCH_NEAR_D, c) +
    S(BROW_PATCH_FAR_D, c) +
    S(CHEEK_NEAR_D, c) +
    S(CHEEK_FAR_D, c),
  // 4 — neck, back, rump, belly + chest (torso outline)
  (c) => S(BACK_D, c) + S(BELLY_D, c) + S(CHEST_D, c),
  // 5 — near front leg + near hind leg
  (c) => S(LEG_NF_D, c) + S(LEG_NH_D, c),
  // 6 — far front leg + far hind leg
  (c) => S(LEG_FF_D, c) + S(LEG_FH_D, c),
  // 7 — long bushy tail (two edge curves)
  (c) => S(TAIL_OUTER_D, c) + S(TAIL_INNER_D, c),
  // 8 — four rings on the tail
  (c) => BANDS_D.map((d) => S(d, c)).join(''),
  // 9 — details: nose, mouth, whisker dots, inner ears, paw lines
  (c) =>
    S(NOSE_D, c) +
    S('M323 492 C323 502 317 508 307 510 M323 502 C328 508 338 509 345 505', c) +
    dot(350, 478, c) +
    dot(359, 487, c) +
    dot(346, 489, c) +
    S(INNER_EAR_NEAR_D, c) +
    S(INNER_EAR_FAR_D, c) +
    S('M512 766 C524 763 546 763 554 766', c) +
    S('M782 766 C794 763 816 763 824 766', c) +
    S('M580 760 C592 757 610 757 618 760', c) +
    S('M712 758 C724 755 742 755 748 758', c),
];

// Inner SVG for step k (1..9): layers before k in navy, layer k in coral.
// From step 4 on (body present) the head renders merged — its interior
// right arc (HEAD_JOIN_D) is erased.
export function stepInner(k) {
  const parts = [];
  for (let i = 0; i < k - 1; i++)
    parts.push(i === 1 && k >= 4 ? headLayer(NAVY, true) : LAYERS[i](NAVY));
  parts.push(LAYERS[k - 1](CORAL));
  return parts.join('\n');
}

// Inner SVG for the final outline: every layer navy, head merged.
export function finalInner() {
  return LAYERS.map((l, i) => (i === 1 ? headLayer(NAVY, true) : l(NAVY))).join('\n');
}

// ---- Fully coloured version of the same master ----
const RUSSET = '#D97B36';
const DARK_LEG = '#5A4034';
const WHITE_MARK = '#FFF8EC';
const RING_CREAM = '#F6E3C2';
// Left edge follows the new chest up to the head outline at (416,491),
// then tucks up behind the head fill (head fill is painted after this),
// so head + body read as one filled silhouette.
const BODY_FILL_D =
  'M438 372 C540 330 720 322 828 352 C892 370 920 428 914 505 C910 565 884 612 836 630 C720 650 580 650 486 630 C448 596 424 548 416 491 C428 458 434 416 438 372 Z';

export function colorInner() {
  return [
    // tail (behind body): russet fill + cream ring bands
    `<path d="${TAIL_D}" fill="${RUSSET}"/>`,
    BANDS_D.map((d) => `<path d="${d}" fill="${RING_CREAM}"/>`).join(''),
    // far legs (dark brown)
    `<path d="${LEG_FF_D} Z" fill="${DARK_LEG}"/>`,
    `<path d="${LEG_FH_D} Z" fill="${DARK_LEG}"/>`,
    // body + head russet fills
    `<path d="${BODY_FILL_D}" fill="${RUSSET}"/>`,
    // gentle shade hugging the inside of the belly line
    `<path d="M500 622 C600 640 740 640 824 622 C812 638 760 650 690 651 C610 652 540 642 500 622 Z" fill="#B85C24" opacity="0.45"/>`,
    `<path d="${HEAD_D}" fill="${RUSSET}"/>`,
    // near legs (dark brown)
    `<path d="${LEG_NF_D} Z" fill="${DARK_LEG}"/>`,
    `<path d="${LEG_NH_D} Z" fill="${DARK_LEG}"/>`,
    // ears russet with white inner ears
    `<path d="${EAR_NEAR_D}" fill="${RUSSET}"/><path d="${EAR_FAR_D}" fill="${RUSSET}"/>`,
    `<path d="M272 266 C266 248 268 232 277 222 C283 236 283 250 279 262 C277 268 273 269 272 266 Z" fill="${WHITE_MARK}"/>`,
    `<path d="M386 260 C383 244 386 231 394 223 C399 236 398 248 394 258 C392 263 387 264 386 260 Z" fill="${WHITE_MARK}"/>`,
    // white face markings: muzzle + brow patches (fill only, no stroke —
    // the patches must read as fur, never as a second pair of eyes)
    `<path d="${MUZZLE_D}" fill="${WHITE_MARK}"/>`,
    `<path d="${BROW_FILL_NEAR_D}" fill="${WHITE_MARK}"/>`,
    `<path d="${BROW_FILL_FAR_D}" fill="${WHITE_MARK}"/>`,
    // nose
    `<path d="${NOSE_D}" fill="#4A3F35"/>`,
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
