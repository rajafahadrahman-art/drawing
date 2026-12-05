// Drawinging.com Illustration System v2 — JELLYFISH master artwork.
// ONE master illustration, divided into 9 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const F = (d, fill, c) =>
  `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round"/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
// Bell dome: tall puffy dome, rim arcs gently up in the middle (umbrella underside).
const DOME_D =
  'M345 558 C340 400 445 252 600 250 C755 252 860 400 855 558 C760 532 440 532 345 558 Z';
// Inner bell line: smooth arc following the inside of the dome (bell wall).
const INNER_BELL_D =
  'M388 536 C396 396 478 300 600 296 C722 300 804 396 812 536';
// Frill: scalloped wavy line hanging just below the rim, left rim to right rim.
const FRILL_D =
  'M345 558 Q388 604 430 566 Q472 608 515 568 Q557 610 600 570 Q643 610 685 568 Q728 606 770 566 Q812 602 855 558';
// Frill band as a closed shape (for the colour fill only).
const FRILL_FILL_D =
  'M345 558 C440 532 760 532 855 558 Q812 602 770 566 Q728 606 685 568 Q643 610 600 570 Q557 610 515 568 Q472 608 430 566 Q388 604 345 558 Z';
// Oral arms: three short, thick, wavy ribbons in the centre, under the bell.
const ARM_L_D =
  'M520 580 C500 624 534 664 512 710 C496 746 514 778 536 766 C558 754 546 714 558 674 C566 640 554 604 544 580 Z';
const ARM_M_D =
  'M586 584 C568 644 602 694 584 752 C570 796 592 830 612 814 C632 798 620 748 630 698 C638 652 622 612 608 584 Z';
const ARM_R_D =
  'M652 580 C634 624 664 660 646 704 C632 738 648 768 666 754 C684 740 674 700 682 662 C688 624 674 600 666 580 Z';
// Tentacles: single wavy ribbon lines, tops tucked into the rim/frill band.
const TENTACLES_L = [
  'M378 566 C356 648 400 716 380 796 C366 852 388 906 380 946',
  'M452 572 C436 650 472 724 454 800 C442 856 462 908 456 940',
  'M492 578 C478 650 500 720 486 790 C476 842 492 890 486 924',
];
const TENTACLES_R = [
  'M712 578 C702 650 728 718 714 788 C704 840 720 890 714 924',
  'M748 572 C736 650 766 720 750 798 C740 852 758 904 750 938',
  'M822 566 C806 644 842 714 824 792 C812 846 830 900 822 944',
];
// Bell spots: soft wobbly ovals scattered on the upper dome.
const SPOTS_D = [
  'M436 412 C436 397 450 388 466 390 C482 392 492 402 490 413 C488 425 476 432 462 430 C448 428 436 424 436 412 Z',
  'M584 362 C584 350 596 342 610 344 C624 346 632 354 630 364 C628 374 618 380 606 378 C594 376 584 372 584 362 Z',
  'M704 398 C704 382 718 372 734 374 C750 376 760 388 758 400 C756 412 744 420 728 418 C714 416 704 410 704 398 Z',
  'M731 452 C731 442 739 436 749 437 C759 438 765 444 764 453 C763 461 756 466 746 465 C737 464 731 460 731 452 Z',
];
// Cheeks: small ovals either side of the smile.
const CHEEK_L_D =
  'M436 508 C436 498 448 491 462 491 C476 491 488 498 488 508 C488 518 476 525 462 525 C448 525 436 518 436 508 Z';
const CHEEK_R_D =
  'M712 508 C712 498 724 491 738 491 C752 491 764 498 764 508 C764 518 752 525 738 525 C724 525 712 518 712 508 Z';
// Bubbles: round bubbles rising past the bell on both sides.
const BUBBLES_D = [
  'M231 428 C231 416 240 407 252 407 C264 407 273 416 273 428 C273 440 264 449 252 449 C240 449 231 440 231 428 Z',
  'M198 332 C198 324 204 318 212 318 C220 318 226 324 226 332 C226 340 220 346 212 346 C204 346 198 340 198 332 Z',
  'M935 392 C935 382 943 375 952 375 C962 375 969 382 969 392 C969 402 962 409 952 409 C943 409 935 402 935 392 Z',
  'M976 306 C976 299 981 294 988 294 C995 294 1000 299 1000 306 C1000 313 995 318 988 318 C981 318 976 313 976 306 Z',
];

// Eyes: filled ovals (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}

// ---- The 9 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eyes + smile
  (c) =>
    eye(520, 452, 22, 28, c) +
    eye(680, 452, 22, 28, c) +
    S('M562 492 Q600 518 638 492', c),
  // 2 — bell dome outline
  (c) => S(DOME_D, c),
  // 3 — inner bell line
  (c) => S(INNER_BELL_D, c),
  // 4 — wavy frill along the rim
  (c) => S(FRILL_D, c),
  // 5 — wavy oral arms (centre ribbons)
  (c) => S(ARM_L_D, c) + S(ARM_M_D, c) + S(ARM_R_D, c),
  // 6 — tentacles, left group
  (c) => TENTACLES_L.map((d) => S(d, c)).join(''),
  // 7 — tentacles, right group
  (c) => TENTACLES_R.map((d) => S(d, c)).join(''),
  // 8 — spots on the bell
  (c) => SPOTS_D.map((d) => S(d, c)).join(''),
  // 9 — cheeks + bubbles
  (c) =>
    S(CHEEK_L_D, c) +
    S(CHEEK_R_D, c) +
    BUBBLES_D.map((d) => S(d, c)).join(''),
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
export function colorInner() {
  // Navy outline of every layer EXCEPT the tentacles (drawn soft mint instead).
  const outlineNoTentacles = LAYERS
    .filter((_, i) => i !== 5 && i !== 6)
    .map((l) => l(NAVY))
    .join('\n');
  const INNER_FILL_D =
    'M388 536 C396 396 478 300 600 296 C722 300 804 396 812 536 C720 512 480 512 388 536 Z';
  return [
    // bubbles: pale sea-blue fill
    BUBBLES_D.map((d) => `<path d="${d}" fill="#CDE9F6"/>`).join(''),
    // tentacles in soft mint (under everything else)
    TENTACLES_L.concat(TENTACLES_R)
      .map((d) => `<path d="${d}" fill="none" stroke="#7FD1B9" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`)
      .join(''),
    // bell: soft pink, with a lighter inner glow
    `<path d="${DOME_D}" fill="#F8C3D8"/>`,
    `<path d="${INNER_FILL_D}" fill="#FCE4EF" opacity="0.45"/>`,
    // spots: lighter than the bell
    SPOTS_D.map((d) => `<path d="${d}" fill="#FDEBF3"/>`).join(''),
    // frill band: a shade deeper pink
    `<path d="${FRILL_FILL_D}" fill="#F194BC"/>`,
    // oral arms: coral-pink ribbons
    [ARM_L_D, ARM_M_D, ARM_R_D].map((d) => `<path d="${d}" fill="#FFA08C"/>`).join(''),
    // cheeks: soft pink fill
    `<path d="${CHEEK_L_D}" fill="#F48FB1"/><path d="${CHEEK_R_D}" fill="#F48FB1"/>`,
    // full navy outline on top (tentacles stay mint)
    outlineNoTentacles,
  ].join('\n');
}

export function pageWrap(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
<rect width="1200" height="1200" fill="${CREAM}"/>
${inner}
</svg>`;
}
