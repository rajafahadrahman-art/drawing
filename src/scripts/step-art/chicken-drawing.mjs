// Chicken Drawing — final step artwork (10 steps, from the tutorial's exact step list).
// Cute hen in side view facing LEFT. Shapes are defined ONCE as constants and
// reused in layers AND colorArt so the drawing never morphs between steps.

const BODY = `M258 458 C300 380 400 340 500 340 C610 340 686 396 686 480 C686 562 604 618 492 620 C390 622 296 578 268 512 C258 490 254 474 258 458 Z`;
const HEAD = `<circle cx="285" cy="350" r="72"/>`;
const BREAST_BLEND = `M258 410 C268 452 300 476 345 480`;
const COMB = `M232 302 A24 34 0 0 1 272 296 A28 42 0 0 1 314 294 A24 34 0 0 1 342 305`;
const BEAK = `M224 336 L193 352 L224 370 Z`;
const WATTLE = `M224 376 C210 392 208 406 216 416 C220 421 228 421 232 416 C240 406 238 392 224 376 Z`;
const WING = `M600 565 C520 460 430 428 372 442 C340 450 332 490 352 518 C420 580 540 592 600 565 Z`;
const WING_INNER = `M578 548 C505 478 432 460 388 468 C432 522 508 550 578 548`;
const TAIL_A = `M652 426 C626 398 622 356 636 322 C660 338 670 380 664 428 Z`;
const TAIL_B = `M678 424 C668 380 672 330 688 300 C708 328 712 378 698 426 Z`;
const TAIL_C = `M692 428 C694 388 708 352 730 332 C744 360 736 398 712 430 Z`;
const LEGS = `M400 598 V690 M540 598 V690`;
const FEET = `M400 690 L364 690 M400 690 L372 674 M400 690 L374 704 M400 690 L424 696 M540 690 L504 690 M540 690 L512 674 M540 690 L514 704 M540 690 L564 696`;
const EYE = `<circle cx="263" cy="338" r="11"/>`;
const EYE_HL = `<circle cx="267" cy="334" r="3.5"/>`;
const TAIL_LINES = `M640 366 q13 10 28 8 M682 352 q13 8 26 4`;
const NECK_LINE = `M300 430 C320 452 348 464 378 468`;

// --- Layers, mapped exactly to the tutorial steps ---
// Step 1: egg-shaped body
const L1 = (s) => `<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linejoin="round"><path d="${BODY}"/></g>`;
// Step 2: head circle + blend curve into the breast
const L2 = (s) => `<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linecap="round">${HEAD}<path d="${BREAST_BLEND}"/></g>`;
// Step 3: comb bumps
const L3 = (s) => `<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linecap="round"><path d="${COMB}"/></g>`;
// Step 4: beak and wattle
const L4 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linejoin="round"><path d="${BEAK}"/><path d="${WATTLE}"/></g>`;
// Step 5: side wing + inner feather edge
const L5 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linejoin="round"><path d="${WING}"/><path d="${WING_INNER}"/></g>`;
// Step 6: tail feathers
const L6 = (s) => `<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linejoin="round"><path d="${TAIL_A}"/><path d="${TAIL_B}"/><path d="${TAIL_C}"/></g>`;
// Step 7: legs and feet
const L7 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linecap="round"><path d="${LEGS}"/><path d="${FEET}"/></g>`;
// Step 8: eye + feather details (tail lines, neck/breast curve)
const L8 = (s) => `<g stroke-linecap="round"><g fill="${s}" stroke="none">${EYE}</g><g fill="#fff9ee" stroke="none">${EYE_HL}</g><g fill="none" stroke="${s}" stroke-width="4"><path d="${TAIL_LINES}"/><path d="${NECK_LINE}"/></g></g>`;
// Step 9: clean the guide lines (empty layer — kit renders all previous layers dark, no guides)
const L9 = (s) => ``;
// Step 10: colour — rendered from colorArt by the kit (layer kept empty)
const L10 = (s) => ``;

// --- Final colour artwork (step 10) ---
const colorArt = `<g stroke-linejoin="round" stroke-linecap="round">
<ellipse cx="470" cy="706" rx="240" ry="14" fill="#dff0d8" stroke="#2b2620" stroke-width="4"/>
<g fill="none" stroke="#3f9e4d" stroke-width="4"><path d="M352 708 q2 -18 8 -26 M368 708 q-2 -16 -8 -24 M384 708 q6 -14 14 -20 M520 708 q2 -18 8 -26 M600 708 q-2 -16 -8 -24 M616 708 q6 -14 14 -20"/></g>
<g fill="#fffdf6" stroke="#2b2620" stroke-width="5.5"><path d="${TAIL_A}"/><path d="${TAIL_B}"/><path d="${TAIL_C}"/></g>
<path d="${BODY}" fill="#fffdf6" stroke="#2b2620" stroke-width="5.5"/>
<g fill="none" stroke="#f59e2c" stroke-width="5"><path d="${LEGS}"/><path d="${FEET}"/></g>
<circle cx="285" cy="350" r="72" fill="#fffdf6" stroke="#2b2620" stroke-width="5.5"/>
<path d="${BREAST_BLEND}" fill="none" stroke="#2b2620" stroke-width="5.5"/>
<path d="${WING}" fill="#e9e2d2" stroke="#2b2620" stroke-width="5"/>
<path d="${WING_INNER}" fill="none" stroke="#2b2620" stroke-width="4"/>
<path d="${COMB}" fill="#e0342b" stroke="#2b2620" stroke-width="5.5"/>
<path d="${WATTLE}" fill="#e0342b" stroke="#2b2620" stroke-width="5"/>
<path d="${BEAK}" fill="#f59e2c" stroke="#2b2620" stroke-width="5"/>
<path d="M222 353 L198 352" fill="none" stroke="#2b2620" stroke-width="3"/>
<circle cx="263" cy="338" r="11" fill="#2b2620"/>
<circle cx="267" cy="334" r="3.5" fill="#ffffff"/>
<g fill="none" stroke="#2b2620" stroke-width="4"><path d="${TAIL_LINES}"/><path d="${NECK_LINE}"/></g>
</g>`;

export default {
  slug: 'chicken-drawing',
  subject: 'Chicken Drawing',
  captions: [
    'Draw the egg-shaped body.',
    'Add the head.',
    'Draw the comb bumps.',
    'Add the beak and wattle.',
    'Draw the side wing.',
    'Add the tail feathers.',
    'Draw the legs and feet.',
    'Add the eye and feather details.',
    'Clean the guide lines.',
    'Colour the chicken and finish.',
  ],
  layers: [L1, L2, L3, L4, L5, L6, L7, L8, L9, L10],
  colorArt,
};
