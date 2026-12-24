// Bull master illustration — complete tutorial set (2026-12-20).
// Built applying competitor-research winning patterns: shape-first guide
// scaffold that fades out, 10 cumulative steps, one new element per step,
// coral = draw now / navy = already drawn, cream background, colour final,
// all-steps grid sheet. Real-look standard: studied real bull side profile
// (reference anatomy only) — deep barrel, legs ~1/3 of height, head ~18-20%
// of body length carried high, shoulder hump highest over the front legs,
// thick neck + hanging dewlap, horn a forward-curving crescent from the poll
// tapering to a point, ear small and horizontal below the horn base, almond
// eye with brow, blunt muzzle with comma nostril, massive hindquarter,
// forearm tapering to knee then slim cannon/fetlock/cloven hoof, hind
// thigh/stifle/hock/cannon, all hooves flat on one ground line, thin tail
// with tuft clear of the hind leg. Full side profile facing left, one eye,
// one ear, one horn. Beginner-simple clean lines, zero stray lines.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const GUIDE = '#B9C4D6'; // faded guide shapes after step 1

// ---- Outline segments (single source of truth; steps reveal these) ----
// Each segment: start point + list of commands. C = cubic [c1,c2,end], L = line [end].
const SEG = {
  head: {
    start: [376, 310],
    cmds: [
      ['C', [326, 330], [258, 374], [228, 422]],   // forehead (horn base sits on this arc)
      ['C', [204, 460], [186, 498], [180, 526]],   // face front
      ['C', [177, 552], [192, 570], [220, 578]],   // muzzle bottom / chin
      ['C', [256, 587], [296, 585], [322, 572]],   // jaw
    ],
  },
  topline: {
    start: [376, 310],
    cmds: [
      ['C', [388, 296], [432, 270], [482, 256]],   // neck crest rising
      ['C', [524, 244], [568, 252], [606, 280]],   // shoulder hump (highest)
      ['C', [660, 300], [730, 306], [805, 302]],   // dip + back
      ['C', [880, 298], [950, 308], [995, 345]],   // hips
      ['C', [1030, 375], [1046, 440], [1044, 510]],// rump
      ['C', [1042, 540], [1038, 562], [1032, 580]],
    ],
  },
  dewlap: {
    start: [322, 572],
    cmds: [
      ['C', [336, 630], [354, 692], [384, 732]],   // throat + dewlap front edge
      ['C', [402, 754], [422, 760], [438, 755]],   // brisket
    ],
  },
  frontLeg: {
    start: [438, 755],
    cmds: [
      ['C', [441, 798], [443, 832], [454, 860]],   // forearm front to knee
      ['C', [458, 892], [454, 934], [446, 972]],   // cannon front, fetlock, toe
      ['L', [512, 972]],                            // hoof bottom (ground line)
      ['C', [510, 938], [508, 902], [505, 868]],   // cannon back
      ['C', [501, 815], [505, 762], [518, 715]],   // forearm back to elbow
    ],
  },
  belly: {
    start: [518, 715],
    cmds: [
      ['C', [610, 740], [720, 738], [800, 705]],
      ['C', [826, 690], [846, 672], [856, 650]],   // flank
    ],
  },
  hindLeg: {
    start: [856, 650],
    cmds: [
      ['C', [846, 696], [844, 740], [858, 776]],   // thigh front / stifle
      ['C', [884, 816], [902, 850], [910, 886]],   // gaskin front to hock
      ['C', [914, 918], [914, 946], [910, 972]],   // cannon front, fetlock, toe
      ['L', [974, 972]],                            // hoof bottom
      ['C', [970, 935], [967, 895], [968, 852]],   // cannon back to hock point
      ['C', [1000, 760], [1024, 668], [1032, 580]], // buttock back edge
    ],
  },
};

function segPath(seg) {
  let d = `M ${seg.start[0]} ${seg.start[1]}`;
  for (const c of seg.cmds) {
    if (c[0] === 'C') d += ` C ${c[1][0]} ${c[1][1]}, ${c[2][0]} ${c[2][1]}, ${c[3][0]} ${c[3][1]}`;
    else d += ` L ${c[1][0]} ${c[1][1]}`;
  }
  return d;
}
function segPathReversed(seg) {
  // Walk commands backwards, swapping control points, for the closed body fill.
  const pts = [seg.start, ...seg.cmds.map(c => c[c.length - 1])];
  let d = `M ${pts[pts.length - 1][0]} ${pts[pts.length - 1][1]}`;
  for (let i = seg.cmds.length - 1; i >= 0; i--) {
    const c = seg.cmds[i];
    const target = pts[i];
    if (c[0] === 'C') d += ` C ${c[2][0]} ${c[2][1]}, ${c[1][0]} ${c[1][1]}, ${target[0]} ${target[1]}`;
    else d += ` L ${target[0]} ${target[1]}`;
  }
  return d;
}
const segStrokeOnly = (seg) => segPath(seg).replace(/^M [\d.]+ [\d.]+ /, '').trim();

// Closed body silhouette = head + dewlap + front leg + belly + hind leg + topline reversed.
const BODY = [
  segPath(SEG.head),
  segStrokeOnly(SEG.dewlap),
  segStrokeOnly(SEG.frontLeg),
  segStrokeOnly(SEG.belly),
  segStrokeOnly(SEG.hindLeg),
  (() => { const r = segPathReversed(SEG.topline); return r.replace(/^M [\d.]+ [\d.]+ /, '').trim(); })(),
  'Z',
].join(' ');

// ---- Separate shapes ----
const HORN_FILL = 'M 330 333 C 294 296, 266 256, 252 212 C 294 250, 338 284, 376 310 C 360 326, 344 334, 330 333 Z';
const HORN_EDGE = 'M 330 333 C 294 296, 266 256, 252 212 C 294 250, 338 284, 376 310';
const HORN_BASE = 'M 376 310 C 360 322, 344 330, 330 333';
const hornShape = (fill, c) => `<path d="${HORN_FILL}" fill="${fill}"/>` + stroke(HORN_EDGE, c) +
  `<path d="${HORN_BASE}" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="butt" stroke-linejoin="round"/>`;
// Head outline with the poll segment under the horn base omitted (step 3 onward),
// so no navy sliver tips remain where the horn meets the head.
const HEAD_TRIMMED = 'M 330 333 C 300 348, 258 374, 228 422 C 204 460, 186 498, 180 526 C 177 552, 192 570, 220 578 C 256 587, 296 585, 322 572';
const EAR = 'M 368 402 C 400 398, 430 412, 450 438 C 428 452, 398 448, 380 432 C 370 422, 364 412, 368 402 Z';
const EAR_INNER = 'M 386 416 C 404 414, 418 422, 428 432';
const TAIL = 'M 1040 380 C 1060 484, 1066 602, 1062 716 C 1074 760, 1074 806, 1060 832 C 1046 848, 1032 834, 1030 804 C 1028 770, 1036 740, 1046 716 C 1044 602, 1042 484, 1036 398 Z';
const TAIL_TUFT_LINE = 'M 1046 716 C 1052 726, 1058 725, 1062 716';
const FAR_FRONT = 'M 562 712 C 566 800, 568 882, 566 940 C 565 955, 564 965, 563 972 L 620 972 C 618 900, 616 808, 618 714 C 600 726, 578 724, 562 712 Z';
const FAR_HIND = 'M 772 648 C 778 740, 792 820, 802 882 C 806 916, 805 946, 802 972 L 860 972 C 858 904, 854 780, 848 650 C 824 662, 796 658, 772 648 Z';

// ---- Interior / detail lines (step 10 unless noted) ----
const EYE = 'M 248 432 C 262 417, 294 417, 308 432 C 294 447, 262 447, 248 432 Z';
const BROW = 'M 254 407 C 272 398, 294 399, 312 410';
const NOSTRIL = 'M 219 504 C 201 507, 190 522, 194 539 C 209 535, 219 522, 219 504 Z';
const MOUTH = 'M 188 554 C 208 562, 230 563, 250 557';
const MUZZLE_LINE = 'M 252 482 C 262 512, 262 538, 250 557';
const DEWLAP_FOLD = 'M 356 608 C 368 658, 384 700, 404 730';
const NECK_FOLD = 'M 436 500 C 430 556, 432 602, 442 640';
const SHOULDER_LINE = 'M 586 420 C 562 506, 556 590, 566 658';
const THIGH_LINE = 'M 938 496 C 918 570, 910 644, 916 704';
const HOOF_TOPS = [
  'M 456 940 C 472 933, 488 933, 503 940',
  'M 572 940 C 586 934, 598 934, 611 940',
  'M 811 940 C 824 934, 838 934, 851 940',
  'M 919 940 C 934 933, 949 933, 963 940',
];
const HOOF_SPLITS = [
  'M 479 941 L 478 968', 'M 591 941 L 590 968',
  'M 831 941 L 830 968', 'M 943 941 L 942 968',
];

// ---- Guide shapes (step 1, fade out by step 4) ----
const GUIDES = [
  `<ellipse cx="705" cy="498" rx="335" ry="208" transform="rotate(-2 705 498)"/>`,
  `<ellipse cx="268" cy="458" rx="92" ry="128" transform="rotate(16 268 458)"/>`,
  `<path d="M 480 706 L 480 972"/>`,
  `<path d="M 590 706 L 590 972"/>`,
  `<path d="M 830 706 L 830 972"/>`,
  `<path d="M 942 706 L 942 972"/>`,
  `<path d="M 130 972 L 1090 972"/>`,
];

// ---- Drawing helpers ----
const stroke = (d, color, w = 9) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const filled = (d, fill, color, w = 9) =>
  `<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const guidesGroup = (color, w, opacity) =>
  `<g fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" opacity="${opacity}">${GUIDES.join('')}</g>`;

// Step definitions: which elements appear, newest = coral.
// Elements are functions of colour so the same master is recoloured per step.
const EL = {
  head: c => stroke(segPath(SEG.head), c),
  topline: c => stroke(segPath(SEG.topline), c),
  dewlap: c => stroke(segPath(SEG.dewlap), c),
  frontLeg: c => stroke(segPath(SEG.frontLeg), c),
  belly: c => stroke(segPath(SEG.belly), c),
  hindLeg: c => stroke(segPath(SEG.hindLeg), c),
  horn: c => hornShape(CREAM, c),
  ear: c => filled(EAR, CREAM, c),
  farFront: c => filled(FAR_FRONT, CREAM, c),
  farHind: c => filled(FAR_HIND, CREAM, c),
  tail: c => filled(TAIL, CREAM, c),
  eye: c => stroke(EYE, c, 8) + `<circle cx="278" cy="432" r="9.5" fill="${c}"/>` + stroke(BROW, c, 8),
  details: c => [
    filled(NOSTRIL, c, c, 5),
    stroke(MOUTH, c, 8), stroke(MUZZLE_LINE, c, 8), stroke(EAR_INNER, c, 7),
    stroke(DEWLAP_FOLD, c, 8), stroke(NECK_FOLD, c, 8),
    stroke(SHOULDER_LINE, c, 8), stroke(THIGH_LINE, c, 8),
    stroke(TAIL_TUFT_LINE, c, 8),
    ...HOOF_TOPS.map(d => stroke(d, c, 7)),
    ...HOOF_SPLITS.map(d => stroke(d, c, 7)),
  ].join('\n'),
};

// Draw order layers: far legs + tail behind body fill; body fill (cream, no
// stroke) occludes their tops and the guides inside the silhouette.
const BEHIND = ['farFront', 'farHind', 'tail'];
const FRONT = ['head', 'topline', 'dewlap', 'frontLeg', 'belly', 'hindLeg', 'horn', 'ear', 'eye', 'details'];

// 10 steps, one new element group per step.
export const STEPS = [
  [],                                            // 1 guide shapes only
  ['head'],                                      // 2 head outline
  ['horn', 'ear'],                               // 3 horn + ear
  ['topline'],                                   // 4 neck crest, hump, back, rump
  ['dewlap', 'belly'],                           // 5 throat/dewlap/chest + belly
  ['frontLeg'],                                  // 6 near front leg
  ['hindLeg'],                                   // 7 near hind leg
  ['farFront', 'farHind'],                       // 8 far legs
  ['tail', 'eye'],                               // 9 tail + tuft, eye + brow
  ['details'],                                   // 10 face + form details, hoof lines
];
export const STEP_COUNT = STEPS.length;
// Site generator expects LAYERS; alias only, artwork unchanged.
export const LAYERS = STEPS;

export function stepInner(n) {
  // n = 1..10. Previous elements navy, newest coral, guides fade out.
  const done = new Set(STEPS.slice(0, n - 1).flat());
  const fresh = new Set(STEPS[n - 1]);
  const parts = [];
  for (const name of BEHIND) {
    if (done.has(name)) parts.push(EL[name](NAVY));
    else if (fresh.has(name)) parts.push(EL[name](CORAL));
  }
  // Body fill occludes far-leg/tail tops once the outline exists (step >= 4
  // topline drawn; before that the fill edge is invisible cream-on-cream and
  // only hides guide lines inside the body, which is intended).
  parts.push(`<path d="${BODY}" fill="${CREAM}"/>`);
  if (n === 1) parts.push(guidesGroup(CORAL, 8, 1));
  else if (n === 2) parts.push(guidesGroup(GUIDE, 6, 0.85));
  else if (n === 3) parts.push(guidesGroup(GUIDE, 6, 0.45));
  // step >= 4: guides erased
  for (const name of FRONT) {
    if (name === 'head' && n >= 3) { parts.push(stroke(HEAD_TRIMMED, NAVY)); continue; }
    if (done.has(name)) parts.push(EL[name](NAVY));
    else if (fresh.has(name)) parts.push(EL[name](CORAL));
  }
  return parts.join('\n');
}

export function finalInner() {
  const parts = [];
  for (const name of BEHIND) parts.push(EL[name](NAVY));
  parts.push(`<path d="${BODY}" fill="${CREAM}"/>`);
  for (const name of FRONT) parts.push(name === 'head' ? stroke(HEAD_TRIMMED, NAVY) : EL[name](NAVY));
  return parts.join('\n');
}

export function colorInner() {
  const COAT = '#8A5A33', DARK = '#6E4525', FAR = '#75502E', HOOF = '#3A2A1C';
  const hoofPatch = (x1, x2) =>
    `<path d="M ${x1} 972 L ${x2} 972 C ${x2 - 1} 958, ${x2 - 2} 948, ${x2 - 3} 940 C ${(x1 + x2) / 2} 932, ${x1 + 20} 932, ${x1 + 2} 940 C ${x1 + 1} 952, ${x1} 962, ${x1} 972 Z" fill="${HOOF}"/>`;
  return [
    filled(FAR_FRONT, FAR, NAVY), filled(FAR_HIND, FAR, NAVY),
    filled(TAIL, COAT, NAVY),
    `<path d="M 1046 716 C 1052 726, 1058 725, 1062 716 C 1074 760, 1074 806, 1060 832 C 1046 848, 1032 834, 1030 804 C 1028 770, 1036 740, 1046 716 Z" fill="${HOOF}"/>`,
    `<path d="${BODY}" fill="${COAT}"/>`,
    `<clipPath id="bodyClip"><path d="${BODY}"/></clipPath>`,
    `<g clip-path="url(#bodyClip)">
       <ellipse cx="500" cy="320" rx="270" ry="140" fill="${DARK}" opacity="0.22"/>
       <ellipse cx="970" cy="520" rx="150" ry="300" fill="${DARK}" opacity="0.28"/>
       <ellipse cx="680" cy="712" rx="340" ry="85" fill="#A06B3E" opacity="0.4"/>
       <path d="M 150 462 C 210 462, 242 470, 252 482 C 262 512, 262 538, 250 557 C 230 563, 208 562, 188 554 L 150 560 Z" fill="#C49A7A"/>
     </g>`,
    stroke(HEAD_TRIMMED, NAVY), stroke(segPath(SEG.topline), NAVY),
    stroke(segPath(SEG.dewlap), NAVY), stroke(segPath(SEG.frontLeg), NAVY),
    stroke(segPath(SEG.belly), NAVY), stroke(segPath(SEG.hindLeg), NAVY),
    hornShape('#D8C9A8', NAVY), filled(EAR, COAT, NAVY),
    hoofPatch(446, 512), hoofPatch(563, 620), hoofPatch(802, 860), hoofPatch(912, 974),
    EL.eye(NAVY), EL.details(NAVY),
  ].join('\n');
}

export function pageWrap(inner, w = 1200, h = 1200) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${CREAM}"/>${inner}</svg>`;
}

// All-steps grid sheet (competitor-style collage / printable step sheet):
// 10 steps + final + colour, numbered outside the drawings.
export function gridInner() {
  const cells = [];
  for (let n = 1; n <= STEP_COUNT; n++) cells.push({ label: String(n), inner: stepInner(n) });
  cells.push({ label: 'Final', inner: finalInner() });
  cells.push({ label: 'Colour', inner: colorInner() });
  const COLS = 4, CELL = 600, LABEL_H = 64;
  const W = COLS * CELL, H = Math.ceil(cells.length / COLS) * (CELL + LABEL_H);
  const parts = [`<rect width="${W}" height="${H}" fill="${CREAM}"/>`];
  cells.forEach((cell, i) => {
    const x = (i % COLS) * CELL, y = Math.floor(i / COLS) * (CELL + LABEL_H);
    parts.push(`<g transform="translate(${x} ${y})">
      <rect x="10" y="10" width="${CELL - 20}" height="${CELL - 20}" rx="28" fill="${CREAM}" stroke="#E8DFD2" stroke-width="3"/>
      <g transform="translate(30 30) scale(${(CELL - 60) / 1200})">${cell.inner}</g>
      <rect x="${CELL / 2 - (cell.label.length > 2 ? 62 : 26)}" y="${CELL + LABEL_H / 2 - 32}" width="${cell.label.length > 2 ? 124 : 52}" height="52" rx="26" fill="${CORAL}"/>
      <text x="${CELL / 2}" y="${CELL + LABEL_H / 2 + 4}" font-family="Arial, sans-serif" font-size="${cell.label.length > 2 ? 26 : 32}" font-weight="bold" fill="#FFFFFF" text-anchor="middle">${cell.label}</text>
    </g>`);
  });
  return { svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${parts.join('\n')}</svg>`, W, H };
}

// Internal review contact sheet: same cells, smaller, no labels.
export function contactInner() {
  const cells = [];
  for (let n = 1; n <= STEP_COUNT; n++) cells.push(stepInner(n));
  cells.push(finalInner(), colorInner());
  const COLS = 4, CELL = 450;
  const W = COLS * CELL, H = Math.ceil(cells.length / COLS) * CELL;
  const parts = [`<rect width="${W}" height="${H}" fill="${CREAM}"/>`];
  cells.forEach((inner, i) => {
    const x = (i % COLS) * CELL, y = Math.floor(i / COLS) * CELL;
    parts.push(`<g transform="translate(${x} ${y}) scale(${CELL / 1200})"><rect width="1200" height="1200" fill="${CREAM}"/>${inner}</g>`);
  });
  return { svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${parts.join('\n')}</svg>`, W, H };
}
