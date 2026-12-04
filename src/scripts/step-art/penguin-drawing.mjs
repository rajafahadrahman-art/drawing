// Penguin Drawing — final step artwork (8 steps, from the tutorial's exact step list).
// Shapes are defined ONCE as constants and reused in layers AND colorArt so the
// drawing never morphs between steps.

const BODY = `<ellipse cx="450" cy="478" rx="152" ry="242"/>`;
const FACE = `<ellipse cx="450" cy="338" rx="97" ry="86"/>`;
const BELLY = `<ellipse cx="450" cy="562" rx="103" ry="148"/>`;
const FLIPPER_L = `M318 392 C262 428 232 508 240 592 C242 616 262 622 276 604 C306 562 322 486 326 420 Z`;
const FLIPPER_R = `M582 392 C638 428 668 508 660 592 C658 616 638 622 624 604 C594 562 578 486 574 420 Z`;
const BEAK = `M414 356 Q450 344 486 356 Q472 386 450 392 Q428 386 414 356 Z`;
const EYE_L = `<circle cx="406" cy="324" r="16"/>`;
const EYE_R = `<circle cx="494" cy="324" r="16"/>`;
const FOOT_L = `M292 730 C292 712 322 700 362 700 C402 700 432 712 432 730 C432 748 402 758 362 758 C322 758 292 748 292 730 Z`;
const FOOT_R = `M468 730 C468 712 498 700 538 700 C578 700 608 712 608 730 C608 748 578 758 538 758 C498 758 468 748 468 730 Z`;
const ICE = `<ellipse cx="450" cy="738" rx="228" ry="24"/>`;
const TUFT = `M450 242 C446 226 436 216 420 212 M450 240 C450 222 445 212 434 208 M450 242 C456 224 466 214 480 210`;

const guides = `<g stroke="#ddd2bd" stroke-width="2.5" stroke-dasharray="9 11" fill="none"><circle cx="450" cy="470" r="120"/><circle cx="450" cy="470" r="215"/><path d="M205 470 H695 M450 225 V715"/></g>`;

// --- Layers, mapped exactly to the tutorial steps ---
// Step 1: tall body oval
const L1 = (s) => `<g fill="none" stroke="${s}" stroke-width="5.5">${BODY}</g>`;
// Step 2: white belly oval
const L2 = (s) => `<g fill="none" stroke="${s}" stroke-width="5">${BELLY}</g>`;
// Step 3: flippers
const L3 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linejoin="round"><path d="${FLIPPER_L}"/><path d="${FLIPPER_R}"/></g>`;
// Step 4: feet (step 4 text mentions feet only — no ice; ice appears only in colour)
const L4 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linejoin="round"><path d="${FOOT_L}"/><path d="${FOOT_R}"/></g>`;
// Step 5: beak and eyes
const L5 = (s) => `<g fill="none" stroke="${s}" stroke-width="4.5" stroke-linejoin="round"><path d="${BEAK}"/>${EYE_L}${EYE_R}<circle cx="411" cy="318" r="5" fill="#fff9ee" stroke="none"/><circle cx="499" cy="318" r="5" fill="#fff9ee" stroke="none"/></g>`;
// Step 6: face markings — white face-patch oval + head feather tuft
const L6 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linecap="round">${FACE}<path d="${TUFT}"/></g>`;
// Step 7: clean the guide lines (empty layer — kit renders all previous layers dark, no guides)
const L7 = (s) => ``;

// --- Final colour artwork (step 8) ---
const colorArt = `<g stroke-linejoin="round" stroke-linecap="round">
<ellipse cx="450" cy="738" rx="228" ry="24" fill="#cfeaf7" stroke="#2b2620" stroke-width="5"/>
<g fill="none" stroke="#8fc6e2" stroke-width="3.5"><path d="M286 736 q28 -8 56 0 M556 744 q30 -8 58 1 M380 750 q24 -6 46 0"/></g>
<g fill="#2e3138" stroke="#2b2620" stroke-width="5"><path d="${FLIPPER_L}"/><path d="${FLIPPER_R}"/></g>
<ellipse cx="450" cy="478" rx="152" ry="242" fill="#2e3138" stroke="#2b2620" stroke-width="5.5"/>
<ellipse cx="450" cy="338" rx="97" ry="86" fill="#ffffff" stroke="#2b2620" stroke-width="5"/>
<ellipse cx="450" cy="562" rx="103" ry="148" fill="#ffffff" stroke="#2b2620" stroke-width="5"/>
<g fill="#f28c28" stroke="#2b2620" stroke-width="5"><path d="${FOOT_L}"/><path d="${FOOT_R}"/></g>
<path d="${TUFT}" fill="none" stroke="#2b2620" stroke-width="5"/>
<circle cx="406" cy="324" r="16" fill="#2b2620"/>
<circle cx="494" cy="324" r="16" fill="#2b2620"/>
<circle cx="411" cy="318" r="5" fill="#ffffff"/>
<circle cx="499" cy="318" r="5" fill="#ffffff"/>
<path d="${BEAK}" fill="#f28c28" stroke="#2b2620" stroke-width="4.5"/>
<path d="M428 362 Q450 370 472 362" fill="none" stroke="#2b2620" stroke-width="3"/>
</g>`;

export default {
  slug: 'penguin-drawing',
  subject: 'Penguin Drawing',
  captions: [
    'Draw the body oval.',
    'Add the white belly.',
    'Sketch the flippers.',
    'Draw the feet.',
    'Add the beak and eyes.',
    'Draw the face markings.',
    'Clean the guide lines.',
    'Colour the penguin and finish.',
  ],
  guides,
  layers: [L1, L2, L3, L4, L5, L6, L7],
  colorArt,
};
