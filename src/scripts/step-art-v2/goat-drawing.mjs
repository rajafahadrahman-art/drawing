// Drawinging.com Illustration System v2 — GOAT master artwork.
// ONE master illustration, divided into 10 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Subject: cute goat in side view facing LEFT — two curved horns sweeping
// back, long droopy ears, chin beard, sturdy body, cloven hooves, upright tail.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
const HEAD_D =
  'M340 260 C296 258 258 282 228 326 C204 362 186 402 176 440 C168 470 176 500 200 516 C226 532 258 528 282 544 C306 560 348 566 378 552 C408 538 424 500 424 452 C424 396 404 332 376 292 C364 274 354 262 340 260 Z';
const MOUTH_D = 'M194 510 C218 524 250 524 272 512';
// Near horn: roots on the poll, sweeps up and back (right), tip at the rear.
const HORN_NEAR_D =
  'M318 278 C330 224 382 186 446 184 C460 184 472 190 480 200 C442 208 406 236 392 280 C368 288 338 288 318 278 Z';
// Far horn: smaller, roots on the top-back of the head and sweeps back
// almost horizontally, clear below the near horn so the two never tangle.
const HORN_FAR_D =
  'M378 292 C425 262 478 258 512 262 C518 263 522 267 523 272 C490 276 452 292 424 306 C408 314 388 306 378 292 Z';
// Far ear: small leaf tucked right behind the far horn's base, pointing
// back — its top hides under the horn so it reads as peeking out, and it
// sits clear above the near ear so the two never tangle.
const EAR_FAR_D =
  'M402 294 C428 286 454 296 464 314 C450 330 422 334 406 322 C398 312 396 302 402 294 Z';
// Near ear: ONE wide leaf hanging from the head's back edge down alongside
// the neck. It is drawn as a single open curve that leaves the head edge
// at the top, bulges out into a broad blade, and lands back on the head
// edge at the bottom — the head edge itself is the ear's inner boundary,
// so no second parallel curve ever runs through the neck zone.
const EAR_NEAR_D =
  'M396 332 C428 344 446 370 449 404 C451 430 456 454 464 480 C470 508 458 532 438 542 C426 548 408 548 399 541';
// Inner ear: a slim closed leaf echoing the blade, fully inside it.
const INNER_EAR_D =
  'M424 376 C442 392 450 422 448 458 C446 484 440 498 434 506 C426 468 420 424 424 376 Z';
// Beard: W-shaped tuft hanging from the jaw line.
const BEARD_D =
  'M276 552 C280 578 288 600 300 616 C306 596 312 580 320 568 C326 588 334 602 346 612 C350 592 352 574 350 556';
const BACK_D =
  'M452 432 C500 436 540 431 600 430 C720 422 850 424 922 436 C956 442 972 478 973 528 C974 590 964 652 940 692';
const CHEST_D = 'M392 556 C406 614 452 668 524 694';
const LEG_NF_D =
  'M524 692 C520 760 520 836 523 896 C524 904 566 904 567 896 C569 830 569 762 566 700';
const LEG_FF_D =
  'M600 700 C598 762 598 832 600 890 C601 897 640 897 641 890 C643 828 642 764 639 706';
const BELLY_D = 'M570 708 C650 722 760 722 842 700';
const LEG_NH_D =
  'M842 696 C838 762 838 836 841 898 C842 906 886 906 887 898 C889 832 888 760 884 700';
const LEG_FH_D =
  'M900 692 C898 756 898 830 900 890 C901 897 940 897 941 890 C943 826 942 756 936 696';
// Short tail pointing UP from the rear top of the rump.
const TAIL_D = 'M950 512 C958 470 960 430 950 398 C968 428 976 472 972 514';
const PATCHES_D = [
  // big mid-body patch
  'M640 470 C690 452 748 466 758 502 C767 534 744 566 702 570 C664 573 636 550 638 514 C639 494 632 480 640 470 Z',
  // small hindquarter patch
  'M830 560 C858 550 884 560 888 582 C891 602 874 618 850 618 C828 618 816 602 820 582 C822 570 824 564 830 560 Z',
];

// Eyes: filled ovals (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}

// ---- The 10 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eye + eyebrow
  (c) => eye(272, 398, 22, 28, c) + S('M244 354 Q272 340 300 354', c),
  // 2 — head outline + nose + mouth
  (c) =>
    S(HEAD_D, c) +
    `<ellipse cx="198" cy="481" rx="7" ry="9" fill="${c}"/>` +
    S(MOUTH_D, c),
  // 3 — two curved horns + two long ears + chin beard
  (c) => S(HORN_FAR_D, c) + S(HORN_NEAR_D, c) + S(EAR_FAR_D, c) + S(EAR_NEAR_D, c) + S(BEARD_D, c),
  // 4 — neck + chest + back line + rump
  (c) => S(BACK_D, c) + S(CHEST_D, c),
  // 5 — near front leg
  (c) => S(LEG_NF_D, c),
  // 6 — far front leg + belly line
  (c) => S(LEG_FF_D, c) + S(BELLY_D, c),
  // 7 — near hind leg
  (c) => S(LEG_NH_D, c),
  // 8 — far hind leg + upright tail
  (c) => S(LEG_FH_D, c) + S(TAIL_D, c),
  // 9 — details: inner ear line, horn ridges, hoof lines + cloven hoof splits
  (c) =>
    S(INNER_EAR_D, c) +
    S('M358 208 C366 232 370 254 368 276', c) +
    S('M413 190 C418 200 421 210 422 219', c) +
    S('M524 872 C538 868 552 868 566 872', c) +
    S('M545 871 C545 882 545 893 545 902', c) +
    S('M601 864 C614 860 628 860 640 864', c) +
    S('M620 863 C620 874 620 885 620 895', c) +
    S('M842 874 C856 870 872 870 886 874', c) +
    S('M864 873 C864 884 864 895 864 904', c) +
    S('M901 864 C914 860 928 860 940 864', c) +
    S('M920 863 C920 874 920 885 920 895', c),
  // 10 — two coat patches
  (c) => PATCHES_D.map((d) => S(d, c)).join(''),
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
const BODY_FILL_D =
  'M452 432 C500 436 540 431 600 430 C720 422 850 424 922 436 C956 442 972 478 973 528 C974 590 964 652 940 692 C900 706 760 722 570 708 C545 705 532 700 524 694 C452 668 406 614 392 556 C398 492 420 452 452 432 Z';
const LEG_FILL = (d) => `<path d="${d}" fill="#FFFFFF"/>`;
const HOOVES = [
  'M524 872 L566 872 L567 896 C566 904 524 904 523 896 Z',
  'M601 864 L640 864 L641 890 C640 897 601 897 600 890 Z',
  'M842 874 L886 874 L887 898 C886 906 842 906 841 898 Z',
  'M901 864 L940 864 L941 890 C940 897 901 897 900 890 Z',
];
// Closed fill region for the near ear: the ear curve plus a return line
// that hugs just inside the head edge (both fills are white, so the seam
// is invisible under the navy outline drawn on top).
const EAR_NEAR_FILL_D =
  'M396 332 C428 344 446 370 449 404 C451 430 456 454 464 480 C470 508 458 532 438 542 C426 548 408 548 399 541 C404 512 412 486 416 455 C417 415 408 362 396 332 Z';
const INNER_EAR_FILL = INNER_EAR_D;
const BEARD_FILL_D =
  'M276 552 C280 578 288 600 300 616 C306 596 312 580 320 568 C326 588 334 602 346 612 C350 592 352 574 350 556 C326 566 300 562 276 552 Z';
const TAIL_FILL_D =
  'M950 512 C958 470 960 430 950 398 C968 428 976 472 972 514 C964 518 956 517 950 512 Z';

export function colorInner() {
  const legNearF = 'M524 692 C520 760 520 836 523 896 C524 904 566 904 567 896 C569 830 569 762 566 700 C552 694 538 692 524 692 Z';
  const legFarF = 'M600 700 C598 762 598 832 600 890 C601 897 640 897 641 890 C643 828 642 764 639 706 C626 702 612 700 600 700 Z';
  const legNearH = 'M842 696 C838 762 838 836 841 898 C842 906 886 906 887 898 C889 832 888 760 884 700 C870 697 855 696 842 696 Z';
  const legFarH = 'M900 692 C898 756 898 830 900 890 C901 897 940 897 941 890 C943 826 942 756 936 696 C924 693 911 692 900 692 Z';
  return [
    // tail (behind body)
    `<path d="${TAIL_FILL_D}" fill="#FFFFFF"/>` + S(TAIL_D, NAVY),
    // far legs (behind body fill's lower edge)
    LEG_FILL(legFarF) + LEG_FILL(legFarH),
    // body + head white fills
    `<path d="${BODY_FILL_D}" fill="#FFFFFF"/>`,
    // gentle shade hugging the inside of the belly line
    `<path d="M586 700 C664 714 764 713 858 695 C850 704 824 711 784 712 C710 714 630 710 586 700 Z" fill="#F1E3CB" opacity="0.8"/>`,
    `<path d="${HEAD_D}" fill="#FFFFFF"/>`,
    LEG_FILL(legNearF) + LEG_FILL(legNearH),
    // ears, horns, beard fills
    `<path d="${EAR_FAR_D}" fill="#FFFFFF"/><path d="${EAR_NEAR_FILL_D}" fill="#FFFFFF"/>`,
    `<path d="${INNER_EAR_FILL}" fill="#F6A9BC"/>`,
    `<path d="${HORN_FAR_D}" fill="#E8BC7A"/><path d="${HORN_NEAR_D}" fill="#E8BC7A"/>`,
    `<path d="${BEARD_FILL_D}" fill="#EFE9DC"/>`,
    // coat patches + hooves
    PATCHES_D.map((d) => `<path d="${d}" fill="#C7B299"/>`).join(''),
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
