// Elephant Drawing — FINAL (9 steps, mapped exactly to the written tutorial).
// Cute baby elephant, side/front 3/4 view: big round body, round head, one big
// floppy ear, trunk RAISED and curling up, four short legs
// with toenails, thin tail with tuft, happy eye.
// All shapes are defined ONCE as constants and reused in layers AND colorArt
// so the drawing never morphs between steps. Canvas 900x900, art area
// roughly x 150..750, y 210..760.

// ---- Shared shape constants ----
const BODY = `<ellipse cx="395" cy="505" rx="170" ry="148"/>`;
const HEAD = `<circle cx="575" cy="410" r="118"/>`;

// Big floppy near ear, hanging down the side of the head.
const EAR = `M565 305 C505 300 465 355 470 430 C475 500 510 555 550 550 C585 545 600 480 595 410 C592 350 590 310 565 305 Z`;
const EAR_INNER = `M560 335 C520 332 495 370 498 425 C501 480 522 520 545 517 C568 513 575 465 572 415 C570 365 575 338 560 335 Z`;

// Raised trunk centreline (drawn as a thick stroke; curls up and in at the tip).
const TRUNK = `M645 455 C695 420 725 365 712 312 C702 272 668 252 638 268 C618 279 615 305 630 320`;

// Legs: open-top outlines so the sides emerge from under the body (no top line).
const LEG_FAR_BACK = `M275 590 V705 Q275 723 293 723 H310 Q328 723 328 705 V595`;
const LEG_FAR_FRONT = `M440 580 V705 Q440 723 458 723 H475 Q493 723 493 705 V585`;
const LEG_NEAR_BACK = `M340 620 V715 Q340 735 360 735 H380 Q400 735 400 715 V625`;
const LEG_NEAR_FRONT = `M500 545 V715 Q500 735 520 735 H537 Q557 735 557 715 V545`;

// Toenails on the two near feet.
const NAILS = `<ellipse cx="358" cy="727" rx="13" ry="10"/><ellipse cx="381" cy="727" rx="13" ry="10"/><ellipse cx="517" cy="727" rx="13" ry="10"/><ellipse cx="540" cy="727" rx="13" ry="10"/>`;

// Tail centreline + end tuft.
const TAIL = `M228 470 C185 490 165 540 178 590`;
const TAIL_TUFT = `M178 582 C158 598 156 624 174 636 C186 643 197 631 193 611 C202 594 192 578 178 582 Z`;

// Detail lines: trunk wrinkles, a body wrinkle, knee wrinkles, head hair tuft.
const TRUNK_WRINKLES = `M688 402 Q712 410 736 388 M690 304 Q713 320 735 302`;
const WRINKLES = `M292 424 Q328 448 364 432 M346 668 Q370 677 394 668 M506 668 Q530 677 554 668`;
const HAIR = `M545 296 Q550 268 572 282 M576 293 Q586 267 604 283`;

// ---- Progressive layers (mapped exactly to the written steps) ----
// Step 1: body oval only.
const L1 = (s) => `<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linecap="round">${BODY}</g>`;

// Step 2: head circle + small hair tuft on top of the head.
const L2 = (s) => `<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linecap="round">${HEAD}<path d="${HAIR}" stroke-width="4"/></g>`;

// Step 3: big ear (outer + inner).
const L3 = (s) => `<g fill="none" stroke="${s}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
<path d="${EAR}"/><path d="${EAR_INNER}" stroke-width="3.5"/></g>`;

// Step 4: trunk only (raised, curling). No wrinkle lines here — the written
// step 7 is where trunk wrinkles are added, so they live in L7.
const L4 = (s) => `<g fill="none" stroke="${s}" stroke-width="44" stroke-linecap="round"><path d="${TRUNK}"/></g>`;

// Step 5: all four legs.
const L5 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linecap="round">
<path d="${LEG_FAR_BACK}"/><path d="${LEG_FAR_FRONT}"/><path d="${LEG_NEAR_BACK}"/><path d="${LEG_NEAR_FRONT}"/></g>`;

// Step 6: tail (with tuft) + eye (with highlight and brow).
const L6 = (s) => `<g fill="none" stroke="${s}" stroke-width="4" stroke-linecap="round">
<path d="${TAIL}" stroke-width="13"/>
<path d="${TAIL_TUFT}" fill="${s}" stroke="none"/>
<ellipse cx="638" cy="388" rx="14" ry="18" fill="${s}" stroke="none"/>
<circle cx="643" cy="381" r="5" fill="#fff9ee" stroke="none"/>
<path d="M619 354 Q638 343 657 354" stroke-width="6"/></g>`;

// Step 7: toenails + wrinkles (trunk wrinkles, body wrinkle, knee wrinkles).
const L7 = (s) => `<g fill="none" stroke="${s}" stroke-width="4" stroke-linecap="round">
<g stroke-width="4.5">${NAILS}</g>
<path d="${TRUNK_WRINKLES}" stroke-width="4.5"/>
<path d="${WRINKLES}" stroke-width="4.5"/></g>`;

// Step 8: clean the guide lines (empty layer — kit renders all previous dark, no guides).
const L8 = (s) => ``;

// ---- Final colour artwork (step 9 / featured + OG source) ----
// Soft blue-grey skin, pink inner ear, white toenails, outlines #2b2620.
// Cheek dot appears only here, in the colour step.
const SKIN = '#aebfd3';
const SKIN_DARK = '#9db1c8';
const INK = '#2b2620';

const colorArt = `<g stroke-linejoin="round" stroke-linecap="round">
<path d="${TAIL}" fill="none" stroke="${INK}" stroke-width="21"/>
<path d="${TAIL}" fill="none" stroke="${SKIN_DARK}" stroke-width="13"/>
<path d="${TAIL_TUFT}" fill="${INK}"/>
<g fill="${SKIN_DARK}" stroke="${INK}" stroke-width="5"><path d="${LEG_FAR_BACK}"/><path d="${LEG_FAR_FRONT}"/></g>
<ellipse cx="395" cy="505" rx="170" ry="148" fill="${SKIN}" stroke="${INK}" stroke-width="5.5"/>
<g fill="${SKIN}" stroke="${INK}" stroke-width="5"><path d="${LEG_NEAR_BACK}"/><path d="${LEG_NEAR_FRONT}"/></g>
<circle cx="575" cy="410" r="118" fill="${SKIN}" stroke="${INK}" stroke-width="5.5"/>
<path d="${EAR}" fill="${SKIN}" stroke="${INK}" stroke-width="6"/>
<path d="${EAR_INNER}" fill="#f2aebe" stroke="none"/>
<path d="${TRUNK}" fill="none" stroke="${INK}" stroke-width="56"/>
<path d="${TRUNK}" fill="none" stroke="${SKIN}" stroke-width="44"/>
<g fill="none" stroke="${INK}" stroke-width="4.5" opacity="0.55"><path d="${TRUNK_WRINKLES}"/></g>
<circle cx="614" cy="468" r="12" fill="#f2aebe" opacity="0.85"/>
<ellipse cx="638" cy="388" rx="14" ry="18" fill="${INK}"/>
<circle cx="643" cy="381" r="5" fill="#ffffff"/>
<path d="M619 354 Q638 343 657 354" fill="none" stroke="${INK}" stroke-width="6"/>
<g fill="#ffffff" stroke="${INK}" stroke-width="4.5">${NAILS}</g>
<g fill="none" stroke="${INK}" stroke-width="4.5" opacity="0.55"><path d="${WRINKLES}"/></g>
<path d="${HAIR}" fill="none" stroke="${INK}" stroke-width="4"/>
</g>`;

export default {
  clarity: true,
  slug: 'elephant-drawing',
  subject: 'Elephant Drawing',
  guides: null,
  captions: [
    'Draw the body oval.',
    'Add the head.',
    'Draw the big ear.',
    'Sketch the trunk.',
    'Add the legs.',
    'Draw the tail and eye.',
    'Add toenails and wrinkles.',
    'Clean the guide lines.',
    'Colour the elephant and finish.',
  ],
  layers: [L1, L2, L3, L4, L5, L6, L7, L8],
  colorArt,
};
