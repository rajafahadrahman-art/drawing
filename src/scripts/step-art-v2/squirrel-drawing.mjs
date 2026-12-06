// Drawinging.com Illustration System v2 — SQUIRREL master artwork.
// ONE master illustration, divided into 9 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Subject: cute squirrel sitting upright, front view, holding a big acorn,
// big bushy tail sweeping up behind the body on the right, taller than the head.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
// Head: big round head, centre (520,380), spans x 375-665, y 235-525.
const HEAD_D =
  'M520 235 C600 235 665 300 665 382 C665 464 600 525 520 525 C440 525 375 464 375 382 C375 300 440 235 520 235 Z';
// Muzzle: oval low on the face.
const MUZZLE_D =
  'M520 402 C566 402 594 428 594 458 C594 488 562 508 520 508 C478 508 446 488 446 458 C446 428 474 402 520 402 Z';
// Nose: small rounded shape at the top centre of the muzzle.
const NOSE_D =
  'M520 410 C538 410 549 419 549 431 C549 443 538 450 520 450 C502 450 491 443 491 431 C491 419 502 410 520 410 Z';
// Ears: wide rounded leaves tilted outward on the head's top corners.
const EAR_L_D =
  'M440 268 C404 250 376 218 372 190 C370 172 384 162 402 166 C440 174 478 210 490 246 C482 264 462 272 440 268 Z';
const EAR_R_D =
  'M600 268 C636 250 664 218 668 190 C670 172 656 162 638 166 C600 174 562 210 550 246 C558 264 578 272 600 268 Z';
const INNER_EAR_L_D = 'M442 244 C420 228 404 206 400 184 C424 192 446 214 454 238';
const INNER_EAR_R_D = 'M598 244 C620 228 636 206 640 184 C616 192 594 214 586 238';
// Body: wide pear, open path with ends tucked behind the head's sides.
const BODY_D =
  'M425 455 C365 540 332 650 332 760 C332 860 360 925 415 948 C455 960 585 960 625 948 C680 925 708 860 708 760 C708 650 672 540 615 455';
// Belly patch: tall oval on the body's front, top below the acorn.
const BELLY_D =
  'M520 660 C578 660 622 700 622 770 C622 850 576 922 520 922 C464 922 418 850 418 770 C418 700 462 660 520 660 Z';
// Acorn: big, held at the chest — cap dome + body tapering to a point.
const ACORN_CAP_D =
  'M448 584 C448 556 482 540 520 540 C558 540 592 556 592 584 C574 594 466 594 448 584 Z';
const ACORN_BODY_D =
  'M455 590 C456 634 478 668 520 688 C562 668 584 634 585 590 C562 600 478 600 455 590 Z';
const ACORN_STEM_D = 'M520 540 C520 530 525 522 535 518';
// Hind feet: two wide ovals splayed at the base, grounding the body.
const FOOT_L_D =
  'M330 932 C330 910 362 896 410 896 C458 896 490 910 490 930 C490 950 456 962 406 962 C356 962 330 950 330 932 Z';
const FOOT_R_D =
  'M550 930 C550 910 582 896 630 896 C678 896 710 910 710 932 C710 950 684 962 634 962 C584 962 550 950 550 930 Z';
// Tail: one open sweep — outer curve up from the body's base, around a high
// tip (above the head), inner edge returning to the head's right edge.
// The body/head silhouette forms the rest of its boundary: no seam lines.
const TAIL_D =
  'M700 900 C800 872 902 770 918 610 C934 462 900 292 828 226 C794 196 748 200 726 232 C708 258 714 306 652 345';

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
    eye(472, 370, 22, 30, c) +
    eye(568, 370, 22, 30, c) +
    S('M444 322 Q472 306 500 322', c) +
    S('M540 322 Q568 306 596 322', c),
  // 2 — head outline + muzzle + nose + mouth
  (c) =>
    S(HEAD_D, c) +
    S(MUZZLE_D, c) +
    S(NOSE_D, c) +
    S('M520 450 C520 456 520 460 520 464', c) +
    S('M520 464 C510 476 494 476 487 467', c) +
    S('M520 464 C530 476 546 476 553 467', c),
  // 3 — ears + inner ears
  (c) =>
    S(EAR_L_D, c) + S(EAR_R_D, c) +
    S(INNER_EAR_L_D, c) + S(INNER_EAR_R_D, c),
  // 4 — body outline + belly patch
  (c) => S(BODY_D, c) + S(BELLY_D, c),
  // 5 — arms + paws + acorn (body, cap, stem)
  (c) =>
    S('M452 632 C432 644 414 658 402 676', c) +
    S('M458 590 C446 602 446 624 458 636', c) +
    S('M588 632 C608 644 626 658 638 676', c) +
    S('M582 590 C594 602 594 624 582 636', c) +
    S(ACORN_BODY_D, c) +
    S(ACORN_CAP_D, c) +
    S(ACORN_STEM_D, c),
  // 6 — hind feet
  (c) => S(FOOT_L_D, c) + S(FOOT_R_D, c),
  // 7 — big bushy tail
  (c) => S(TAIL_D, c),
  // 8 — tail fur curves + ear tufts
  (c) =>
    S('M806 830 C868 748 890 640 880 512', c) +
    S('M786 672 C826 596 838 486 820 392', c) +
    S('M380 174 C374 160 374 146 380 134', c) +
    S('M398 168 C396 152 400 138 408 128', c) +
    S('M660 174 C666 160 666 146 660 134', c) +
    S('M642 168 C644 152 640 138 632 128', c),
  // 9 — details: front tooth, acorn cap lines, cheek curves, toe lines
  (c) =>
    S('M509 474 L509 490 C509 496 514 498 520 498 C526 498 531 496 531 490 L531 474', c) +
    S('M520 476 L520 496', c) +
    S('M472 560 C490 552 550 552 568 560', c) +
    S('M476 574 C492 567 548 567 564 574', c) +
    S('M410 430 C402 441 402 455 410 463', c) +
    S('M630 430 C638 441 638 455 630 463', c) +
    S('M386 926 C382 937 382 947 386 955', c) +
    S('M426 924 C422 936 422 949 426 958', c) +
    S('M614 924 C618 936 618 949 614 958', c) +
    S('M654 926 C658 937 658 947 654 955', c),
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
const FUR = '#DE9A55';        // warm orange-brown
const TAIL_FILL = '#D18A3E';  // slightly deeper, reads behind the body
const CREAM_FILL = '#FFF3DC'; // belly + muzzle
const PINK = '#F6A9BC';       // inner ears
const ACORN_FILL = '#9C6B30'; // acorn brown
const CAP_FILL = '#D9A45B';   // tan cap

// Closed fill versions (open outline paths closed behind later fills).
const BODY_FILL_D = BODY_D + ' C570 430 470 430 425 455 Z';
const TAIL_FILL_D =
  TAIL_D + ' C668 460 690 620 700 760 C704 820 703 866 700 900 Z';
const INNER_EAR_FILL_L =
  'M442 244 C420 228 404 206 400 184 C424 192 446 214 454 238 C455 243 449 246 442 244 Z';
const INNER_EAR_FILL_R =
  'M598 244 C620 228 636 206 640 184 C616 192 594 214 586 238 C585 243 591 246 598 244 Z';

export function colorInner() {
  return [
    // tail first (behind everything)
    `<path d="${TAIL_FILL_D}" fill="${TAIL_FILL}"/>`,
    // feet, then body, then head (head covers the body's top seam)
    `<path d="${FOOT_L_D}" fill="${FUR}"/><path d="${FOOT_R_D}" fill="${FUR}"/>`,
    `<path d="${BODY_FILL_D}" fill="${FUR}"/>`,
    `<path d="${HEAD_D}" fill="${FUR}"/>`,
    // ears + pink inners
    `<path d="${EAR_L_D}" fill="${FUR}"/><path d="${EAR_R_D}" fill="${FUR}"/>`,
    `<path d="${INNER_EAR_FILL_L}" fill="${PINK}"/><path d="${INNER_EAR_FILL_R}" fill="${PINK}"/>`,
    // cream belly + muzzle
    `<path d="${BELLY_D}" fill="${CREAM_FILL}"/>`,
    `<path d="${MUZZLE_D}" fill="${CREAM_FILL}"/>`,
    // acorn held at the chest
    `<path d="${ACORN_BODY_D}" fill="${ACORN_FILL}"/>`,
    `<path d="${ACORN_CAP_D}" fill="${CAP_FILL}"/>`,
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
