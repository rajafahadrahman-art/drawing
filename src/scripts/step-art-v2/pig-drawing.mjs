// Drawinging.com Illustration System v2 — PIG master artwork.
// ONE master illustration, divided into 9 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Side view facing left: plump round body, big oval snout, floppy ear,
// four short legs, curly spiral tail.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
const HEAD_D =
  'M415 390 C475 388 520 430 530 495 C540 560 520 625 475 655 C435 680 370 678 335 645 C300 612 290 545 300 480 C310 425 355 392 415 390 Z';
// Head OUTLINE: same loop, but the left arc is omitted between the two points
// where it meets the snout (top ~298,497 / bottom ~309,603), so no head line
// crosses the snout — the snout oval reads as one merged shape on the face.
const HEAD_OUTLINE_D =
  'M298 497 C297 490 298 484 300 480 C310 425 355 392 415 390 C475 388 520 430 530 495 C540 560 520 625 475 655 C435 680 370 678 335 645 C326 636 316 620 309 603';
const SNOUT_D =
  'M275 492 C320 492 345 518 345 552 C345 586 317 610 273 610 C229 610 203 586 203 552 C203 518 230 492 275 492 Z';
const EAR_D =
  'M478 452 C462 402 478 356 522 342 C558 331 590 348 596 376 C600 398 584 420 560 428 C540 436 500 444 478 452 Z';
const INNER_EAR_D = 'M508 408 C504 380 516 360 538 354';
const TAIL_D =
  'M955 500 C985 482 1007 496 1003 522 C999 544 975 548 967 530 C960 514 973 500 985 506';

// Legs (outline U-shapes + matching fills)
const LEG_NEAR_F_D =
  'M530 716 C528 770 528 825 531 872 C532 880 585 880 586 872 C588 822 588 768 585 720';
const LEG_FAR_F_D =
  'M613 722 C611 772 611 822 613 866 C614 873 659 873 660 866 C662 818 662 770 659 724';
const LEG_NEAR_H_D =
  'M863 714 C861 768 861 824 864 872 C865 880 918 880 919 872 C921 820 920 766 915 716';
const LEG_FAR_H_D =
  'M783 720 C781 768 781 818 783 864 C784 871 827 871 828 864 C830 814 830 766 827 722';
const LEG_FILL = (d) => `<path d="${d}" fill="#F9C5D5"/>`;
const LEG_NEAR_F_FILL = LEG_NEAR_F_D + ' Z';
const LEG_FAR_F_FILL = LEG_FAR_F_D + ' Z';
const LEG_NEAR_H_FILL = LEG_NEAR_H_D + ' Z';
const LEG_FAR_H_FILL = LEG_FAR_H_D + ' Z';
const HOOVES = [
  'M532 842 L584 842 L586 872 C585 880 533 880 531 872 Z',
  'M615 836 L658 836 L660 866 C659 873 616 873 614 866 Z',
  'M866 842 L917 842 L919 872 C918 880 867 880 865 872 Z',
  'M786 834 L826 834 L828 864 C827 871 787 871 785 864 Z',
];

// Eyes: filled ovals (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}

// ---- The 9 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eye + eyebrow
  (c) => eye(420, 495, 20, 26, c) + S('M390 456 Q417 441 445 455', c),
  // 2 — head outline + snout (head arc stops at the snout, merged silhouette)
  (c) => S(HEAD_OUTLINE_D, c) + S(SNOUT_D, c),
  // 3 — floppy ear
  (c) => S(EAR_D, c),
  // 4 — neck + chest + near front leg
  (c) =>
    S('M510 618 C524 652 540 690 588 720', c) +
    S(LEG_NEAR_F_D, c),
  // 5 — far front leg + belly line
  (c) =>
    S(LEG_FAR_F_D, c) +
    S('M588 720 C675 736 790 736 875 718', c),
  // 6 — back line + rump
  (c) =>
    S('M530 472 C650 396 829 384 903 414 C947 432 963 486 961 566 C959 632 945 676 913 700', c),
  // 7 — hind legs (near + far)
  (c) => S(LEG_NEAR_H_D, c) + S(LEG_FAR_H_D, c),
  // 8 — curly spiral tail
  (c) => S(TAIL_D, c),
  // 9 — details: nostrils, smile, inner ear, hoof lines
  (c) =>
    S('M241 534 C250 534 255 542 255 552 C255 562 250 570 241 570 C232 570 227 562 227 552 C227 542 232 534 241 534 Z', c) +
    S('M307 534 C316 534 321 542 321 552 C321 562 316 570 307 570 C298 570 293 562 293 552 C293 542 298 534 307 534 Z', c) +
    S('M313 622 C341 640 377 644 407 632', c) +
    S(INNER_EAR_D, c) +
    S('M532 842 C547 838 567 838 584 842', c) +
    S('M615 836 C628 833 643 833 658 836', c) +
    S('M866 842 C881 838 901 838 917 842', c) +
    S('M786 834 C799 831 814 831 826 834', c),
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
// Body fill: top/back/rump reuse the exact step-6 outline curves, and the
// bottom edge is the exact belly line (step 5) and chest curve (step 4)
// traversed in reverse — so the fill ends precisely AT the belly line and
// never hangs below the silhouette.
const BODY_FILL_D =
  'M530 472 C650 396 829 384 903 414 C947 432 963 486 961 566 C959 632 945 676 913 700 C900 712 888 716 875 718 C790 736 675 736 588 720 C540 690 524 652 510 618 C505 570 508 520 530 472 Z';
const INNER_EAR_FILL =
  'M508 408 C504 380 516 360 538 354 C556 350 570 360 571 375 C572 388 560 399 543 401 C528 403 514 405 508 408 Z';

export function colorInner() {
  return [
    // far legs (tucked behind the body fill)
    LEG_FILL(LEG_FAR_F_FILL) + LEG_FILL(LEG_FAR_H_FILL),
    // body fill (soft pink)
    `<path d="${BODY_FILL_D}" fill="#F9C5D5"/>`,
    // gentle shade hugging the INSIDE of the belly line: its bottom edge is
    // the exact step-5 belly curve, its top edge sits ~18px above it, so the
    // shade stays fully inside the silhouette.
    `<path d="M588 720 C675 736 790 736 875 718 C790 714 675 716 588 702 Z" fill="#F5A8C0" opacity="0.5"/>`,
    // head fill, then near legs
    `<path d="${HEAD_D}" fill="#F9C5D5"/>`,
    LEG_FILL(LEG_NEAR_F_FILL) + LEG_FILL(LEG_NEAR_H_FILL),
    // ear + inner ear + snout fills
    `<path d="${EAR_D}" fill="#F9C5D5"/>`,
    `<path d="${INNER_EAR_FILL}" fill="#F28BB4"/>`,
    `<path d="${SNOUT_D}" fill="#F28BB4"/>`,
    // hooves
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
