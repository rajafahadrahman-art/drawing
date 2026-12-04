// Cow Drawing — Batch 2 (10 steps, mapped exactly to the written tutorial).
// Cute farm cow, SIDE view facing LEFT: huge wide body oval, big round head
// at the front-left, wide muzzle, small horns with drooping ears below them,
// four straight legs with dark hoof blocks, thin tail with a dark tuft,
// three big wavy body spots, one happy eye, nostrils and a hair tuft.
// All shapes are defined ONCE as constants and reused in layers AND colorArt
// so the drawing never morphs between steps. Canvas 900x900, art area
// roughly x 150..750, y 210..760.

// ---- Shared shape constants ----
const BODY = `<ellipse cx="450" cy="470" rx="235" ry="150"/>`;
const HEAD = `<circle cx="265" cy="430" r="105"/>`;
// Smooth join curve blending the top of the head into the body's top line.
const JOIN = `M318 344 C372 328 428 324 486 326`;

const MUZZLE = `<ellipse cx="228" cy="480" rx="76" ry="48"/>`;

// Small curved horns on top of the head, pointing up and out.
const HORN_L = `M196 338 C186 306 196 282 224 270 C216 300 224 320 242 334 C226 326 210 330 196 338 Z`;
const HORN_R = `M296 332 C292 298 302 276 328 266 C324 298 334 318 352 330 C334 322 314 324 296 332 Z`;

// Oval ears just below the horns, sticking out sideways, slightly drooping.
const EAR_L = `<ellipse cx="165" cy="378" rx="34" ry="20" transform="rotate(-24 165 378)"/>`;
const EAR_R = `<ellipse cx="362" cy="372" rx="34" ry="20" transform="rotate(20 362 372)"/>`;
const EAR_L_INNER = `<ellipse cx="163" cy="379" rx="20" ry="11" transform="rotate(-24 163 379)"/>`;
const EAR_R_INNER = `<ellipse cx="364" cy="373" rx="20" ry="11" transform="rotate(20 364 373)"/>`;

// Four straight legs: open-top outlines so the sides emerge from under the
// body (no top line), each ending in a dark hoof block band at the bottom.
const LEG_FL = `M295 585 V715 H329 V585`;
const LEG_FR = `M340 585 V715 H374 V585`;
const LEG_BL = `M555 585 V715 H589 V585`;
const LEG_BR = `M600 585 V715 H634 V585`;
const HOOVES = [[295], [340], [555], [600]].map(([x]) => `<rect x="${x}" y="688" width="34" height="27"/>`).join('');

// Thin tail hanging from the back-right top of the body + dark teardrop tuft.
const TAIL = `M678 395 C705 460 690 560 700 640`;
const TAIL_TUFT = `M700 626 C685 647 685 669 700 684 C715 669 715 647 700 626 Z`;

// Three big wavy-edged body spots (blob paths, not circles).
const SPOT_BIG = `M470 362 C505 355 535 380 532 410 C548 435 530 468 498 470 C478 488 440 482 432 458 C408 448 412 408 438 396 C442 374 452 366 470 362 Z`;
const SPOT_MED = `M365 456 C392 452 408 474 402 496 C414 516 398 536 376 532 C360 546 334 534 334 512 C316 500 326 474 346 470 C350 460 356 458 365 456 Z`;
const SPOT_SMALL = `M590 521 C610 518 620 534 614 548 C622 562 610 576 594 573 C580 582 562 570 566 554 C554 542 566 524 580 526 C583 522 586 521 590 521 Z`;

// Eye, nostrils and the little hair tuft between the horns.
const EYE = `<circle cx="245" cy="395" r="13"/>`;
const NOSTRILS = `<ellipse cx="195" cy="485" rx="10" ry="7"/><ellipse cx="255" cy="485" rx="10" ry="7"/>`;
const HAIR = `M248 322 Q244 302 258 294 M265 320 Q265 298 278 292 M282 322 Q286 302 298 298`;

// ---- Progressive layers (mapped exactly to the written steps) ----
// Step 1: body oval only.
const L1 = (s) => `<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linecap="round">${BODY}</g>`;

// Step 2: head circle + the smooth join curve at the top.
const L2 = (s) => `<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linecap="round">${HEAD}<path d="${JOIN}"/></g>`;

// Step 3: wide muzzle across the lower front of the head.
const L3 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linecap="round">${MUZZLE}</g>`;

// Step 4: two horns + two drooping ears below them.
const L4 = (s) => `<g fill="none" stroke="${s}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">
<path d="${HORN_L}"/><path d="${HORN_R}"/>${EAR_L}${EAR_R}</g>`;

// Step 5: four straight legs, each ending in a dark hoof block.
const L5 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linecap="round">
<path d="${LEG_FL}"/><path d="${LEG_FR}"/><path d="${LEG_BL}"/><path d="${LEG_BR}"/></g><g fill="${s}" stroke="none">${HOOVES}</g>`;

// Step 6: thin tail hanging down the back + dark tuft at the end.
const L6 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linecap="round">
<path d="${TAIL}"/><path d="${TAIL_TUFT}" fill="${s}" stroke="none"/></g>`;

// Step 7: three big wavy body spots.
const L7 = (s) => `<g fill="none" stroke="${s}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">
<path d="${SPOT_BIG}"/><path d="${SPOT_MED}"/><path d="${SPOT_SMALL}"/></g>`;

// Step 8: eye (with highlight) + two nostrils + hair tuft between the horns.
const L8 = (s) => `<g fill="none" stroke="${s}" stroke-width="4" stroke-linecap="round">
<circle cx="245" cy="395" r="13" fill="${s}" stroke="none"/>
<circle cx="249" cy="390" r="4" fill="#fff9ee" stroke="none"/>
<g stroke-width="3.5">${NOSTRILS}</g>
<path d="${HAIR}"/></g>`;

// Step 9: clean the guide lines (empty layer — kit renders all previous dark, no guides).
const L9 = (s) => ``;

// Step 10: colour (kit renders colorArt for the final step).
const L10 = (s) => ``;

// ---- Final colour artwork (step 10 / featured + OG source) ----
// White body, black spots, soft-pink muzzle and inner ears, pale-cream horns,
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
<ellipse cx="450" cy="470" rx="235" ry="150" fill="${WHITE}" stroke="${INK}" stroke-width="5.5"/>
<g fill="${INK}"><path d="${SPOT_BIG}"/><path d="${SPOT_MED}"/><path d="${SPOT_SMALL}"/></g>
<g fill="${WHITE}" stroke="${INK}" stroke-width="4.5">${EAR_L}${EAR_R}</g>
<g fill="${PINK}">${EAR_L_INNER}${EAR_R_INNER}</g>
<g fill="${CREAM}" stroke="${INK}" stroke-width="4.5"><path d="${HORN_L}"/><path d="${HORN_R}"/></g>
<circle cx="265" cy="430" r="105" fill="${WHITE}" stroke="${INK}" stroke-width="5.5"/>
<path d="${JOIN}" fill="none" stroke="${INK}" stroke-width="5.5"/>
<ellipse cx="228" cy="480" rx="76" ry="48" fill="${PINK}" stroke="${INK}" stroke-width="5"/>
<g fill="${PINK_DARK}">${NOSTRILS}</g>
<circle cx="245" cy="395" r="13" fill="${INK}"/>
<circle cx="249" cy="390" r="4" fill="#ffffff"/>
<path d="${HAIR}" fill="none" stroke="${INK}" stroke-width="4"/>
<path d="M224 538 Q250 552 276 538" fill="none" stroke="#d64545" stroke-width="6"/>
<circle cx="250" cy="562" r="13" fill="${GOLD}" stroke="${INK}" stroke-width="3.5"/>
<path d="M240 568 Q250 573 260 568" fill="none" stroke="${INK}" stroke-width="3"/>
<circle cx="250" cy="574" r="2.6" fill="${INK}"/>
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
