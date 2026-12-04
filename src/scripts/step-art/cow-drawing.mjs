// Cow Drawing — Batch 2 (10 steps, mapped exactly to the written tutorial).
// Cute farm cow, SIDE view facing LEFT: huge wide body oval, big round head
// at the front-left, muzzle PROTRUDING forward from the front of the head,
// near horn + near ear full-size and far horn + far ear smaller (nothing
// symmetric, one eye), four straight legs with dark hoof blocks, thin tail
// growing out of the body's rear outline with a dark tuft, three big wavy
// body spots sitting fully on the body, nostrils and a hair tuft.
// All shapes are defined ONCE as constants and reused in layers AND colorArt
// so the drawing never morphs between steps. Canvas 900x900, art area
// roughly x 150..750, y 210..760.

// ---- Shared shape constants ----
const BODY = `<ellipse cx="450" cy="470" rx="235" ry="150"/>`;
const HEAD = `<circle cx="265" cy="430" r="105"/>`;

// Muzzle PROTRUDING FORWARD from the front of the head (side view): its
// centre sits ahead of the head's front edge, overlapping it — not centred.
const MUZZLE = `<ellipse cx="185" cy="480" rx="78" ry="48"/>`;

// Horns — NOT symmetric (side view): NEAR horn full-size on top of the head,
// a curved spike pointing up/out; FAR horn ~70% size tucked behind the
// head's top edge, further back.
const HORN_NEAR = `M232 338 C216 304 224 270 254 254 C248 286 258 314 280 332 C264 324 246 328 232 338 Z`;
const HORN_FAR = `M296 348 C288 322 294 298 316 288 C312 314 320 332 336 344 C322 338 308 340 296 348 Z`;

// Ears — proper LEAF/teardrop shapes (attached base, gentle bulge, soft
// pointed tip), NOT symmetric and NOT on top of the head: they sit on the
// head's upper SIDE, lower than the horns. NEAR ear full-size: base on the
// head's edge at (322,362), tip pointing back/down to (394,400), ~36 wide
// bulge. FAR ear: same leaf at ~70% size, base (298,344), tip (352,366),
// tucked behind the far horn and the head's top edge. Pink inner ear (a
// smaller leaf of the same shape) on the NEAR ear only.
const EAR_NEAR = `M322 362 Q358 330 394 400 Q352 408 322 362 Z`;
const EAR_FAR = `M298 344 Q326 322 352 366 Q320 372 298 344 Z`;
const EAR_NEAR_INNER = `M334 370 Q358 356 384 396 Q354 396 334 370 Z`;

// Four straight legs: open-top outlines so the sides emerge from under the
// body (no top line), each ending in a dark hoof block band at the bottom.
const LEG_FL = `M295 585 V715 H329 V585`;
const LEG_FR = `M340 585 V715 H374 V585`;
const LEG_BL = `M555 585 V715 H589 V585`;
const LEG_BR = `M600 585 V715 H634 V585`;
const HOOVES = [[295], [340], [555], [600]].map(([x]) => `<rect x="${x}" y="688" width="34" height="27"/>`).join('');

// Thin tail growing OUT of the body's rear outline (starts ON the outline,
// no gap) curving down outside the body + dark teardrop tuft at the end.
const TAIL = `M665 385 C690 455 688 555 700 640`;
const TAIL_TUFT = `M700 626 C685 647 685 669 700 684 C715 669 715 647 700 626 Z`;

// Three big wavy-edged body spots (blob paths, not circles).
const SPOT_BIG = `M470 362 C505 355 535 380 532 410 C548 435 530 468 498 470 C478 488 440 482 432 458 C408 448 412 408 438 396 C442 374 452 366 470 362 Z`;
// Medium spot centred ~(398,502) r~36: sits FULLY on the body, clear of the
// head join (its left edge stays after x~360; the head reaches x~343 there).
const SPOT_MED = `M398 466 C424 462 438 480 432 500 C444 518 428 538 406 534 C392 548 368 538 368 516 C352 506 360 480 378 476 C382 468 388 467 398 466 Z`;
const SPOT_SMALL = `M590 521 C610 518 620 534 614 548 C622 562 610 576 594 573 C580 582 562 570 566 554 C554 542 566 524 580 526 C583 522 586 521 590 521 Z`;

// ONE eye (side view), two nostril dots inside the protruding muzzle, and
// the little hair tuft re-centred between the horns at the top of the head.
const EYE = `<circle cx="245" cy="400" r="13"/>`;
const NOSTRILS = `<ellipse cx="158" cy="485" rx="10" ry="7"/><ellipse cx="212" cy="485" rx="10" ry="7"/>`;
const HAIR = `M262 330 Q258 310 272 302 M279 328 Q279 306 292 300 M296 330 Q300 310 312 306`;

// ---- Progressive layers (mapped exactly to the written steps) ----
// Step 1: body oval only.
const L1 = (s) => `<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linecap="round">${BODY}</g>`;

// Step 2: head circle only (it overlaps the body — no join curve).
const L2 = (s) => `<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linecap="round">${HEAD}</g>`;

// Step 3: wide muzzle across the lower front of the head.
const L3 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linecap="round">${MUZZLE}</g>`;

// Step 4: near + far horns and near + far ears (different sizes, side view).
const L4 = (s) => `<g fill="none" stroke="${s}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">
<path d="${HORN_NEAR}"/><path d="${HORN_FAR}"/><path d="${EAR_FAR}"/><path d="${EAR_NEAR}"/></g>`;

// Step 5: four straight legs, each ending in a dark hoof block.
const L5 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linecap="round">
<path d="${LEG_FL}"/><path d="${LEG_FR}"/><path d="${LEG_BL}"/><path d="${LEG_BR}"/></g><g fill="${s}" stroke="none">${HOOVES}</g>`;

// Step 6: thin tail hanging down the back + dark tuft at the end.
const L6 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linecap="round">
<path d="${TAIL}"/><path d="${TAIL_TUFT}" fill="${s}" stroke="none"/></g>`;

// Step 7: three big wavy body spots.
const L7 = (s) => `<g fill="none" stroke="${s}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">
<path d="${SPOT_BIG}"/><path d="${SPOT_MED}"/><path d="${SPOT_SMALL}"/></g>`;

// Step 8: ONE eye (with highlight) + two nostrils + hair tuft between the horns.
const L8 = (s) => `<g fill="none" stroke="${s}" stroke-width="4" stroke-linecap="round">
<circle cx="245" cy="400" r="13" fill="${s}" stroke="none"/>
<circle cx="249" cy="395" r="4" fill="#fff9ee" stroke="none"/>
<g stroke-width="3.5">${NOSTRILS}</g>
<path d="${HAIR}"/></g>`;

// Step 9: clean the guide lines (empty layer — kit renders all previous dark, no guides).
const L9 = (s) => ``;

// Step 10: colour (kit renders colorArt for the final step).
const L10 = (s) => ``;

// ---- Final colour artwork (step 10 / featured + OG source) ----
// White body, black spots, soft-pink muzzle and inner ear, pale-cream horns,
// dark-grey hoof blocks, black tail tuft. Gold bell under the chin and green
// grass tufts at the feet appear ONLY here, in the colour step.
const INK = '#2b2620';
const WHITE = '#ffffff';
const PINK = '#f6c3d0';
const PINK_DARK = '#c27a8a';
const CREAM = '#f3e5c3';
const HOOF = '#4a4640';
const GOLD = '#f2b234';
const GRASS = '#3d9950';

const colorArt = `<g stroke-linejoin="round" stroke-linecap="round">
<path d="${TAIL}" fill="none" stroke="${INK}" stroke-width="9"/>
<path d="${TAIL}" fill="none" stroke="${WHITE}" stroke-width="4.5"/>
<path d="${TAIL_TUFT}" fill="${INK}"/>
<g fill="${WHITE}" stroke="${INK}" stroke-width="5"><path d="${LEG_FL}"/><path d="${LEG_FR}"/><path d="${LEG_BL}"/><path d="${LEG_BR}"/></g>
<g fill="${HOOF}" stroke="${INK}" stroke-width="3">${HOOVES}</g>
<path d="${EAR_FAR}" fill="${WHITE}" stroke="${INK}" stroke-width="4.5"/>
<ellipse cx="450" cy="470" rx="235" ry="150" fill="${WHITE}" stroke="${INK}" stroke-width="5.5"/>
<g fill="${INK}"><path d="${SPOT_BIG}"/><path d="${SPOT_MED}"/><path d="${SPOT_SMALL}"/></g>
<g fill="${CREAM}" stroke="${INK}" stroke-width="4.5"><path d="${HORN_NEAR}"/><path d="${HORN_FAR}"/></g>
<circle cx="265" cy="430" r="105" fill="${WHITE}" stroke="${INK}" stroke-width="5.5"/>
<g fill="${WHITE}" stroke="${INK}" stroke-width="4.5"><path d="${EAR_NEAR}"/></g>
<g fill="${PINK}"><path d="${EAR_NEAR_INNER}"/></g>
<ellipse cx="185" cy="480" rx="78" ry="48" fill="${PINK}" stroke="${INK}" stroke-width="5"/>
<g fill="${PINK_DARK}">${NOSTRILS}</g>
<circle cx="245" cy="400" r="13" fill="${INK}"/>
<circle cx="249" cy="395" r="4" fill="#ffffff"/>
<path d="${HAIR}" fill="none" stroke="${INK}" stroke-width="4"/>
<path d="M214 530 Q240 544 266 530" fill="none" stroke="#d64545" stroke-width="6"/>
<circle cx="240" cy="555" r="13" fill="${GOLD}" stroke="${INK}" stroke-width="3.5"/>
<path d="M230 561 Q240 566 250 561" fill="none" stroke="${INK}" stroke-width="3"/>
<circle cx="240" cy="567" r="2.6" fill="${INK}"/>
<g fill="none" stroke="${GRASS}" stroke-width="4">
<path d="M288 732 Q284 708 274 700 M300 732 Q300 706 310 697 M312 732 Q318 710 330 703"/>
<path d="M548 732 Q544 708 534 700 M560 732 Q560 706 570 697 M640 732 Q644 708 654 700 M652 732 Q652 706 662 697"/>
<path d="M408 732 Q404 710 396 703 M420 732 Q420 708 430 700"/></g>
</g>`;

export default {
  slug: 'cow-drawing',
  subject: 'Cow Drawing',
  captions: [
    'Draw the body oval.',
    'Add the head.',
    'Draw the muzzle.',
    'Add the ears and horns.',
    'Draw the legs and hooves.',
    'Add the tail with its tuft.',
    'Draw the body spots.',
    'Add the eye and nostrils.',
    'Clean the guide lines.',
    'Colour the cow and finish.',
  ],
  layers: [L1, L2, L3, L4, L5, L6, L7, L8, L9, L10],
  colorArt,
};
