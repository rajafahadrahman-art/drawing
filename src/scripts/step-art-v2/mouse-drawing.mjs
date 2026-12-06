// Drawinging.com Illustration System v2 — MOUSE master artwork.
// ONE master illustration, divided into 9 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Subject: a real mouse (the animal) — big round ears, soft pointed snout,
// round body, tiny arms, oval feet, long thin tail ending in a spiral curl.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
const HEAD_D =
  'M600 224 C712 224 790 318 789 430 C788 540 706 632 600 632 C494 632 412 540 411 430 C410 318 488 224 600 224 Z';
const EAR_L_D =
  'M420 100 C480 100 528 148 530 205 C532 262 482 310 420 310 C358 310 308 262 310 205 C312 148 360 100 420 100 Z';
const EAR_R_D =
  'M780 100 C840 100 888 148 890 205 C892 262 842 310 780 310 C718 310 668 262 670 205 C672 148 720 100 780 100 Z';
const INNER_EAR_L_D = 'M368 240 C356 185 382 148 420 146 C458 148 484 185 472 240';
const INNER_EAR_R_D = 'M728 240 C716 185 742 148 780 146 C818 148 844 185 832 240';
const INNER_EAR_FILL_L =
  'M368 240 C356 185 382 148 420 146 C458 148 484 185 472 240 C458 262 382 262 368 240 Z';
const INNER_EAR_FILL_R =
  'M728 240 C716 185 742 148 780 146 C818 148 844 185 832 240 C818 262 742 262 728 240 Z';
const MUZZLE_D =
  'M600 470 C654 470 696 504 696 546 C696 590 654 618 600 618 C546 618 504 590 504 546 C504 504 546 470 600 470 Z';
const NOSE_D =
  'M600 486 C616 486 626 494 626 503 C626 514 615 520 600 520 C585 520 574 514 574 503 C574 494 584 486 600 486 Z';
const BODY_D =
  'M479 585 C415 665 395 790 440 885 C480 962 720 962 760 885 C805 790 785 665 721 585';
const BELLY_D =
  'M600 680 C658 680 700 735 700 800 C700 868 655 922 600 922 C545 922 500 868 500 800 C500 735 542 680 600 680 Z';
const ARM_L_D =
  'M482 660 C450 696 438 752 447 806 C451 832 474 839 486 821 C497 801 492 734 490 690 C489 674 488 664 482 660 Z';
const ARM_R_D =
  'M718 660 C750 696 762 752 753 806 C749 832 726 839 714 821 C703 801 708 734 710 690 C711 674 712 664 718 660 Z';
const FOOT_L_D =
  'M500 919 C545 919 580 934 580 952 C580 970 545 985 500 985 C455 985 420 970 420 952 C420 934 455 919 500 919 Z';
const FOOT_R_D =
  'M700 919 C745 919 780 934 780 952 C780 970 745 985 700 985 C655 985 620 970 620 952 C620 934 655 919 700 919 Z';
const TAIL_D =
  'M772 852 C845 858 915 880 945 925 C968 962 955 1000 918 1002 C882 1004 866 972 888 950 C906 932 936 940 940 964';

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
    eye(520, 415, 26, 34, c) +
    eye(680, 415, 26, 34, c) +
    S('M490 368 Q520 352 550 368', c) +
    S('M650 368 Q680 352 710 368', c),
  // 2 — head outline
  (c) => S(HEAD_D, c),
  // 3 — big round ears
  (c) => S(EAR_L_D, c) + S(EAR_R_D, c),
  // 4 — muzzle + nose + mouth
  (c) =>
    S(MUZZLE_D, c) +
    S(NOSE_D, c) +
    S('M600 520 L600 538', c) +
    S('M600 538 Q578 556 556 544', c) +
    S('M600 538 Q622 556 644 544', c),
  // 5 — body + belly
  (c) => S(BODY_D, c) + S(BELLY_D, c),
  // 6 — arms
  (c) => S(ARM_L_D, c) + S(ARM_R_D, c),
  // 7 — feet
  (c) => S(FOOT_L_D, c) + S(FOOT_R_D, c),
  // 8 — long tail with spiral curl
  (c) => S(TAIL_D, c),
  // 9 — details: inner ears, whiskers, toe lines
  (c) =>
    S(INNER_EAR_L_D, c) +
    S(INNER_EAR_R_D, c) +
    S('M518 520 C470 505 430 500 395 505', c) +
    S('M514 546 C464 546 424 551 391 563', c) +
    S('M520 570 C476 580 441 594 414 610', c) +
    S('M682 520 C730 505 770 500 805 505', c) +
    S('M686 546 C736 546 776 551 809 563', c) +
    S('M680 570 C724 580 759 594 786 610', c) +
    S('M462 936 C459 947 459 958 462 969', c) +
    S('M500 932 C497 945 497 960 500 973', c) +
    S('M538 936 C535 947 535 958 538 969', c) +
    S('M662 936 C659 947 659 958 662 969', c) +
    S('M700 932 C697 945 697 960 700 973', c) +
    S('M738 936 C735 947 735 958 738 969', c),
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
const FUR = '#D9D2C7';
const PATCH = '#FFF6E6';
const PINK = '#F6A9BC';
const NOSE_FILL = '#F2789F';
const TAIL_PINK = '#F0A3B8';
const BODY_FILL_D =
  'M479 585 C415 665 395 790 440 885 C480 962 720 962 760 885 C805 790 785 665 721 585 C655 556 545 556 479 585 Z';

export function colorInner() {
  return [
    // feet + arms (fur) behind the body fill edges
    `<path d="${FOOT_L_D}" fill="${FUR}"/><path d="${FOOT_R_D}" fill="${FUR}"/>`,
    `<path d="${ARM_L_D}" fill="${FUR}"/><path d="${ARM_R_D}" fill="${FUR}"/>`,
    // body + head fur fills
    `<path d="${BODY_FILL_D}" fill="${FUR}"/>`,
    `<path d="${HEAD_D}" fill="${FUR}"/>`,
    // ears: fur outside, pink inside
    `<path d="${EAR_L_D}" fill="${FUR}"/><path d="${EAR_R_D}" fill="${FUR}"/>`,
    `<path d="${INNER_EAR_FILL_L}" fill="${PINK}"/><path d="${INNER_EAR_FILL_R}" fill="${PINK}"/>`,
    // cream belly + muzzle patches
    `<path d="${BELLY_D}" fill="${PATCH}"/>`,
    `<path d="${MUZZLE_D}" fill="${PATCH}"/>`,
    // pink nose
    `<path d="${NOSE_D}" fill="${NOSE_FILL}"/>`,
    // full navy outline of the master on top
    finalInner(),
    // pink tail over the navy tail stroke (slightly wider so it covers cleanly)
    `<path d="${TAIL_D}" fill="none" stroke="${TAIL_PINK}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`,
  ].join('\n');
}

export function pageWrap(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
<rect width="1200" height="1200" fill="${CREAM}"/>
${inner}
</svg>`;
}
