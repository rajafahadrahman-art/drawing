// Drawinging.com Illustration System v2 mechanics, REAL-LOOK standard
// BULL master artwork — fix round: raised shoulder hump, deep neck/chest,
// shorter powerful torso, jointed muscular legs, curved underline.
// Full side profile facing left. Canvas 1200x1200, cream background.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';

const S = (d, c, w = 11) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const D = (d, c) => S(d, c, 7.5);

// ---- Master geometry (shared by steps, final and colour) ----
// Head: poll (315,292), nose (106,466), jaw/throat junction (318,598).
const HEAD =
  'M326 286 C276 262 228 274 202 312 C180 350 154 398 136 432 ' +
  'C120 458 124 488 146 504 C162 522 198 532 232 526 ' +
  'C268 538 302 566 330 606';
const CHEEK = 'M318 598 C300 520 296 438 308 362';
const MUZZLE_LINE = 'M196 428 C208 458 206 492 192 520';

const HORN =
  'M284 308 C300 264 318 224 336 196 C348 178 366 182 368 204 ' +
  'C370 250 356 292 330 318 C314 318 298 314 284 308';
const EAR = 'M338 358 C382 350 424 372 442 408 C416 428 374 424 352 402 C344 388 340 373 338 358';
const INNER_EAR = 'M364 374 C392 370 416 384 428 402';

// Crest -> raised hump (peak ~515,240, clearly highest) -> dip -> hips -> rump
const TOPLINE =
  'M315 300 C382 268 448 240 515 240 C572 240 612 272 662 286 ' +
  'C752 300 852 284 928 298 C982 310 1012 352 1018 424';

// Throat, heavy dewlap, deep chest to brisket
const CHEST = 'M330 606 C352 660 392 704 438 728';

// Far front leg (offset behind near leg, emerges below belly line)
const FAR_FRONT =
  'M590 754 C582 800 584 846 598 886 C605 912 604 940 600 966 ' +
  'C622 976 648 974 658 962 C652 926 654 890 668 850 ' +
  'C680 812 682 780 676 756';

// Near front leg: shoulder/forearm muscle, knee, cannon, fetlock, hoof
const NEAR_FRONT =
  'M430 700 C420 762 426 820 444 864 C454 890 456 918 452 944 ' +
  'L448 970 C474 984 516 984 536 968 L528 940 C524 910 532 884 550 850 ' +
  'C574 804 588 756 588 712';

// Belly underline: natural sag from chest, tucking up to flank
const BELLY =
  'M588 728 C664 764 756 762 830 724 C852 712 866 700 874 688';

// Far hind leg (visible below belly, offset forward of near hind)
const FAR_HIND =
  'M800 722 C810 768 824 810 834 854 C839 892 836 928 832 962 ' +
  'C855 974 886 972 896 960 C890 918 882 876 862 838 ' +
  'C846 800 840 764 840 728';

// Near hind: buttock rear edge, hock, cannon, hoof, gaskin front, stifle, flank
const NEAR_HIND =
  'M1018 424 C1030 514 1012 608 966 680 C940 722 926 764 930 808 ' +
  'C933 856 930 904 924 944 L920 970 C948 984 986 982 998 966 ' +
  'L990 936 C984 894 968 852 942 818 C912 778 882 734 862 692 ' +
  'C876 604 906 506 954 432';
const FLANK = 'M872 688 C862 604 878 516 916 448';

// Tail from rump, hanging clear of hind leg, tuft at end
const TAIL =
  'M1008 392 C1046 476 1058 584 1046 690 ' +
  'C1062 716 1064 748 1050 774 C1036 796 1012 798 1000 776 ' +
  'C990 752 994 722 1006 700 C998 596 992 486 992 404';

function eye(c) {
  return (
    S('M216 382 C230 362 264 360 280 376 C266 396 232 398 216 382 Z', c, 8) +
    `<circle cx="250" cy="378" r="13" fill="${c}"/>` +
    `<circle cx="246" cy="373" r="3.4" fill="${CREAM}"/>`
  );
}

export const LAYERS = [
  // 1 — eye + brow ridge
  (c) => eye(c) + D('M210 354 C236 340 270 340 290 354', c),
  // 2 — head outline + cheek + muzzle boundary
  (c) => S(HEAD, c) + D(CHEEK, c) + D(MUZZLE_LINE, c),
  // 3 — horn + ear + inner ear line
  (c) => S(HORN, c) + S(EAR, c) + D(INNER_EAR, c),
  // 4 — crest, shoulder hump, back, hips, rump
  (c) => S(TOPLINE, c),
  // 5 — throat, dewlap, chest + far front leg
  (c) => S(CHEST, c) + S(FAR_FRONT, c),
  // 6 — near front leg + belly underside to flank
  (c) => S(NEAR_FRONT, c) + S(BELLY, c),
  // 7 — hind legs with flank and buttock
  (c) => S(FAR_HIND, c) + S(NEAR_HIND, c),
  // 8 — tail + tuft
  (c) => S(TAIL, c),
  // 9 — muscle and surface detail
  (c) =>
    D('M606 360 C570 452 556 556 566 656', c) + // shoulder blade curve
    D('M438 430 C416 500 414 560 428 622', c) + // neck muscle
    D('M356 618 C392 676 440 716 498 736', c) + // dewlap fold
    D('M330 606 C312 546 306 490 314 440', c) + // jaw muscle
    D('M982 520 C990 596 978 668 946 730', c), // thigh muscle
  // 10 — nostril, mouth, chin groove, hoof + joint lines
  (c) =>
    D('M124 456 C137 448 152 454 154 466 C156 479 144 487 133 485 C122 483 118 462 124 456 Z', c) +
    D('M120 494 C146 508 176 512 200 504', c) +
    D('M144 500 C168 510 194 510 214 502', c) +
    D('M450 942 C478 934 516 934 534 942', c) + // near front hoof top
    D('M492 946 L490 976', c) +
    D('M600 940 C620 933 646 933 658 940', c) + // far front hoof top
    D('M629 943 L627 968', c) +
    D('M922 942 C946 934 978 934 994 942', c) + // near hind hoof top
    D('M958 946 L956 974', c) +
    D('M834 936 C854 929 884 929 896 936', c) + // far hind hoof top
    D('M865 939 L863 964', c) +
    D('M442 866 C472 856 524 856 554 866', c) + // knee line
    D('M922 808 C946 800 972 802 990 812', c), // hock line
];

export function stepInner(k) {
  const parts = [];
  for (let i = 0; i < k - 1; i++) parts.push(LAYERS[i](NAVY));
  parts.push(LAYERS[k - 1](CORAL));
  return parts.join('\n');
}

export function finalInner() {
  return LAYERS.map((l) => l(NAVY)).join('\n');
}

// ---- Fully coloured version of the same master ----
const COAT = '#7A4A28';
const COAT_DARK = '#5C3618';
const COAT_LIGHT = '#B98A5A';
const MUZZLE_FILL = '#C08B74';
const HORN_FILL = '#E9D9B8';
const HOOF_FILL = '#3A2E26';
const TUFT_FILL = '#3A2614';

// Main silhouette: head -> topline -> buttock/hind leg -> belly ->
// near front leg -> chest -> throat -> chin -> nose -> forehead.
const SILHOUETTE =
  'M326 286 C382 268 448 240 515 240 C572 240 612 272 662 286 ' +
  'C752 300 852 284 928 298 C982 310 1012 352 1018 424 ' +
  'C1030 514 1012 608 966 680 C940 722 926 764 930 808 ' +
  'C933 856 930 904 924 944 L920 970 C948 984 986 982 998 966 ' +
  'L990 936 C984 894 968 852 942 818 C912 778 882 734 862 692 ' +
  'C830 724 756 762 664 764 C636 764 610 748 588 728 ' +
  'C588 756 574 804 550 850 C532 884 524 910 528 940 L536 968 ' +
  'C516 984 474 984 448 970 L452 944 C456 918 454 890 444 864 ' +
  'C426 820 420 762 430 700 C438 732 462 744 512 744 ' +
  'C462 744 382 702 326 604 C296 566 262 540 224 528 ' +
  'C198 532 162 522 146 504 C124 488 120 458 136 432 ' +
  'C154 398 180 350 202 312 C228 274 276 262 326 286 Z';
// Near front leg fill (same outline, closed across the top inside body)
const NEAR_FRONT_FILL = NEAR_FRONT + ' C536 700 482 694 430 700 Z';
const FAR_FRONT_FILL = FAR_FRONT + ' C620 732 588 734 560 742 Z';
const FAR_HIND_FILL = FAR_HIND + ' C826 706 812 704 798 704 Z';
const TAIL_FILL = TAIL + ' Z';
const HORN_FILL_D = HORN + ' Z';
const EAR_FILL_D = EAR + ' Z';
const EAR_INNER_FILL_D =
  'M364 374 C392 370 416 384 428 402 C408 416 382 414 368 400 C360 392 358 382 364 374 Z';
const MUZZLE_FILL_D =
  'M196 428 C208 458 206 492 192 520 C168 526 144 518 132 500 ' +
  'C120 482 124 460 140 448 C158 434 178 428 196 428 Z';
const TUFT_FILL_D =
  'M1046 690 C1062 716 1064 748 1050 774 C1036 796 1012 798 1000 776 ' +
  'C990 752 994 722 1006 700 C1020 692 1034 688 1046 690 Z';
const HOOVES = [
  'M450 942 C478 934 516 934 534 942 L536 968 C516 984 474 984 448 970 Z',
  'M600 940 C620 933 646 933 658 940 L658 962 C648 974 622 976 600 966 Z',
  'M922 942 C946 934 978 934 994 942 L996 966 C984 980 948 982 920 970 Z',
  'M834 936 C854 929 884 929 896 936 L896 960 C886 972 855 974 832 962 Z',
];

export function colorInner() {
  return [
    `<defs><clipPath id="bodyClip"><path d="${SILHOUETTE}"/></clipPath></defs>`,
    // far legs + tail behind the body, darker
    `<path d="${FAR_FRONT_FILL}" fill="${COAT_DARK}"/>`,
    `<path d="${FAR_HIND_FILL}" fill="${COAT_DARK}"/>`,
    `<path d="${TAIL_FILL}" fill="${COAT}"/>`,
    `<path d="${TUFT_FILL_D}" fill="${TUFT_FILL}"/>`,
    // main body + near front leg
    `<path d="${SILHOUETTE}" fill="${COAT}"/>`,
    `<path d="${NEAR_FRONT_FILL}" fill="${COAT}"/>`,
    // shading inside outlines: hump/neck, belly light, hindquarter
    `<path d="M340 300 C410 262 470 242 515 240 C572 240 612 272 662 286 C620 348 520 380 440 362 C392 351 358 330 340 300 Z" fill="${COAT_DARK}" opacity="0.18" clip-path="url(#bodyClip)"/>`,
    `<path d="M512 744 C596 772 696 776 776 748 C700 716 596 712 512 744 Z" fill="${COAT_LIGHT}" opacity="0.35" clip-path="url(#bodyClip)"/>`,
    `<path d="M928 298 C982 310 1012 352 1018 424 C1028 512 1010 606 966 678 C946 560 942 420 928 298 Z" fill="${COAT_DARK}" opacity="0.35" clip-path="url(#bodyClip)"/>`,
    `<path d="${EAR_FILL_D}" fill="${COAT}"/>`,
    `<path d="${EAR_INNER_FILL_D}" fill="${MUZZLE_FILL}"/>`,
    `<path d="${HORN_FILL_D}" fill="${HORN_FILL}"/>`,
    `<path d="${MUZZLE_FILL_D}" fill="${MUZZLE_FILL}" clip-path="url(#bodyClip)"/>`,
    HOOVES.map((d) => `<path d="${d}" fill="${HOOF_FILL}"/>`).join(''),
    finalInner(),
  ].join('\n');
}

export function pageWrap(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
<rect width="1200" height="1200" fill="${CREAM}"/>
${inner}
</svg>`;
}
