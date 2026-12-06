// Drawinging.com Illustration System v2 — GIRAFFE master artwork.
// ONE master illustration, divided into 10 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Side view, facing left: long neck, ossicones, spots, slim legs, tufted tail.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const C = (cx, cy, r, c) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c}" stroke-width="${SW}"/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
const HEAD_D =
  'M378 160 C318 146 252 172 208 224 C182 255 156 278 152 296 C149 314 164 328 192 332 C226 337 262 344 286 366 C308 386 330 392 348 384 C376 370 390 322 390 262 C390 208 388 176 378 160 Z';
const MUZZLE_D =
  'M176 292 C200 280 236 282 248 300 C259 317 246 336 220 341 C195 346 170 336 165 316 C162 302 165 297 176 292 Z';
const EAR_NEAR_D =
  'M368 192 C398 172 436 176 444 200 C452 224 428 248 396 246 C374 244 362 218 368 192 Z';
const EAR_FAR_D =
  'M306 178 C290 154 262 144 244 154 C226 164 230 184 248 192 C268 201 298 196 306 178 Z';
const NECK_BACK_D = 'M386 268 C448 322 528 368 598 406';
const NECK_FRONT_D = 'M322 382 C396 428 488 496 552 572';
const BODY_D =
  'M598 406 C700 386 836 384 932 400 C988 409 1014 450 1015 508 C1016 566 1002 622 968 652 C880 674 756 678 664 666 C610 659 572 624 556 570';
const LEG_NF_D =
  'M614 662 C610 760 610 880 614 970 C615 981 658 981 659 970 C662 876 662 762 658 666';
const LEG_NH_D =
  'M924 658 C920 756 920 878 924 970 C925 981 968 981 969 970 C972 874 972 760 968 662';
const LEG_FF_D =
  'M682 668 C680 762 680 876 683 964 C684 973 720 973 721 964 C723 874 723 768 720 672';
const LEG_FH_D =
  'M860 666 C858 760 858 874 861 962 C862 971 898 971 899 962 C901 872 901 766 898 668';
const TAIL_A_D = 'M1012 462 C1036 540 1042 620 1032 692';
const TAIL_B_D = 'M994 484 C1012 552 1016 624 1008 686';
const TUFT_D =
  'M1020 682 C1039 698 1043 728 1031 752 C1021 770 1003 766 997 744 C991 718 1001 692 1020 682 Z';
const SPOTS_D = [
  // neck, upper
  'M402 322 C414 312 432 316 434 328 C436 340 428 350 416 350 C405 350 397 340 398 330 C399 325 399 324 402 322 Z',
  // neck, lower
  'M478 408 C500 396 526 404 530 424 C534 444 518 462 494 462 C472 462 458 446 462 426 C464 416 468 412 478 408 Z',
  // shoulder
  'M648 452 C676 436 712 446 720 474 C727 500 708 526 676 530 C646 533 624 514 626 484 C627 468 634 458 648 452 Z',
  // mid-body
  'M762 520 C796 502 838 514 848 546 C857 576 834 604 794 608 C758 611 732 588 736 554 C738 536 746 527 762 520 Z',
  // rump
  'M896 448 C924 436 954 446 960 472 C965 496 946 518 916 520 C888 521 868 500 872 472 C874 458 882 452 896 448 Z',
  // small belly
  'M690 596 C712 587 736 595 739 613 C742 631 726 645 704 644 C684 643 672 630 675 612 C677 603 681 599 690 596 Z',
];

// Eyes: filled ovals (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}

// ---- The 10 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eye + eyebrow + eyelashes
  (c) =>
    eye(268, 246, 20, 26, c) +
    S('M242 214 Q268 201 294 215', c) +
    S('M250 230 L234 222', c) +
    S('M249 244 L233 241', c),
  // 2 — head outline + muzzle
  (c) => S(HEAD_D, c) + S(MUZZLE_D, c),
  // 3 — ossicones (stalks + round knobs) + ears
  (c) =>
    S('M324 168 C319 146 321 128 330 114', c) +
    C(332, 100, 14, c) +
    S('M364 170 C362 146 366 124 376 110', c) +
    C(378, 98, 12, c) +
    S(EAR_FAR_D, c) +
    S(EAR_NEAR_D, c),
  // 4 — neck: back line + front line
  (c) => S(NECK_BACK_D, c) + S(NECK_FRONT_D, c),
  // 5 — body: back line + rump + belly line + chest
  (c) => S(BODY_D, c),
  // 6 — near legs (front + hind)
  (c) => S(LEG_NF_D, c) + S(LEG_NH_D, c),
  // 7 — far legs (front + hind)
  (c) => S(LEG_FF_D, c) + S(LEG_FH_D, c),
  // 8 — tail + tuft
  (c) => S(TAIL_A_D, c) + S(TAIL_B_D, c) + S(TUFT_D, c),
  // 9 — details: nostrils, mouth, inner ears, mane ticks + forelock, hoof lines
  (c) =>
    S('M196 302 C202 300 207 303 207 309 C207 315 202 318 196 318 C190 318 186 315 186 309 C186 303 190 302 196 302 Z', c) +
    S('M232 304 C238 302 243 305 243 311 C243 317 238 320 232 320 C226 320 222 317 222 311 C222 305 226 304 232 304 Z', c) +
    S('M188 332 Q218 345 248 336', c) +
    S('M382 202 C400 188 424 188 428 200 C432 212 418 226 400 224', c) +
    S('M401 281 L412 265', c) +
    S('M436 308 L447 292', c) +
    S('M489 343 L500 327', c) +
    S('M544 376 L555 360', c) +
    S('M348 154 C342 140 348 126 360 122', c) +
    S('M615 942 C629 939 644 939 658 942', c) +
    S('M684 934 C696 931 708 931 720 934', c) +
    S('M925 942 C939 939 954 939 968 942', c) +
    S('M862 932 C874 929 886 929 898 932', c),
  // 10 — spots (neck + body)
  (c) => SPOTS_D.map((d) => S(d, c)).join(''),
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
const COAT = '#FFCF5C';
const SPOT_FILL = '#AD713F';
const DARK = '#7C4A21';
const BODY_FILL_D =
  'M598 406 C700 386 836 384 932 400 C988 409 1014 450 1015 508 C1016 566 1002 622 968 652 C880 674 756 678 664 666 C610 659 572 624 556 570 C548 516 566 448 598 406 Z';
const NECK_FILL_D =
  'M322 382 C396 428 488 496 552 572 C562 590 580 620 596 644 L660 656 C640 540 632 462 598 406 C528 368 448 322 386 268 C360 300 338 338 322 382 Z';
const MANE_FILL_D =
  'M386 268 C448 322 528 368 598 406 L610 394 C542 350 462 306 404 252 C396 256 389 261 386 268 Z';
const INNER_EAR_FILL_NEAR =
  'M382 202 C400 188 424 188 428 200 C432 212 418 226 400 224 C390 218 384 210 382 202 Z';
const HOOVES = [
  'M615 942 C629 939 644 939 658 942 C658 952 659 962 659 970 C658 981 616 981 614 970 C614 960 614 951 615 942 Z',
  'M684 934 C696 931 708 931 720 934 C721 944 721 954 721 964 C720 973 685 973 683 964 C683 954 683 944 684 934 Z',
  'M925 942 C939 939 954 939 968 942 C968 952 969 962 969 970 C968 981 926 981 924 970 C924 960 924 951 925 942 Z',
  'M862 932 C874 929 886 929 898 932 C899 942 899 952 899 962 C898 971 863 971 861 962 C861 952 861 942 862 932 Z',
];
const LEG_FILL = (d) => `<path d="${d}" fill="${COAT}"/>`;

export function colorInner() {
  return [
    // tail (behind body) + dark tuft
    S(TAIL_A_D, NAVY) + S(TAIL_B_D, NAVY) + `<path d="${TUFT_D}" fill="${DARK}"/>`,
    // far legs
    LEG_FILL(LEG_FF_D + ' Z') + LEG_FILL(LEG_FH_D + ' Z'),
    // body + neck + head coat fills
    `<path d="${BODY_FILL_D}" fill="${COAT}"/>`,
    `<path d="${NECK_FILL_D}" fill="${COAT}"/>`,
    // gentle shade hugging the inside of the belly line
    `<path d="M672 660 C760 672 880 670 960 648 C954 664 924 678 868 682 C786 686 706 678 672 660 Z" fill="#F1D9A8" opacity="0.7"/>`,
    `<path d="${HEAD_D}" fill="${COAT}"/>`,
    // near legs
    LEG_FILL(LEG_NF_D + ' Z') + LEG_FILL(LEG_NH_D + ' Z'),
    // mane band along the back of the neck
    `<path d="${MANE_FILL_D}" fill="${DARK}"/>`,
    // ears + inner ears
    `<path d="${EAR_FAR_D}" fill="${COAT}"/><path d="${EAR_NEAR_D}" fill="${COAT}"/>`,
    `<path d="${INNER_EAR_FILL_NEAR}" fill="#F6A9BC"/>`,
    // ossicone knobs (brown) — stalks stay navy outline
    `<circle cx="332" cy="100" r="13" fill="${DARK}"/><circle cx="378" cy="98" r="11" fill="${DARK}"/>`,
    // muzzle (lighter) + spots + hooves
    `<path d="${MUZZLE_D}" fill="#FFE3A3"/>`,
    SPOTS_D.map((d) => `<path d="${d}" fill="${SPOT_FILL}"/>`).join(''),
    HOOVES.map((d) => `<path d="${d}" fill="${DARK}"/>`).join(''),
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
