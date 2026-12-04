// Bear Drawing — 9 steps, from the tutorial's exact step list.
// Design: cute bear, front view — big round head with a light cross guide,
// round ears with inner half-circles, wide muzzle oval, rounded-triangle
// nose with a split smile, plump pear body with a big belly oval, short
// arms with paw-finger lines, and big forward feet with paw pads.
// Every shape is defined ONCE as a constant and reused in both the step
// layers and colorArt, so the drawing never morphs between steps.
// Canvas 900x900, drawing area x150-750, y210-760.
// Construction guide: the light head cross from step 1 lives in `guides`
// so it shows on steps 1-7 and disappears at the clean step (step 8).

const HEAD = `<circle cx="450" cy="360" r="130"/>`;
const EAR_L = `<circle cx="335" cy="255" r="48"/>`;
const EAR_R = `<circle cx="565" cy="255" r="48"/>`;
// Inner ears: half-discs facing in toward the head centre.
const EAR_IN_L = `M335 231 A24 24 0 0 1 335 279 Z`;
const EAR_IN_R = `M565 231 A24 24 0 0 0 565 279 Z`;
const MUZZLE = `<ellipse cx="450" cy="425" rx="85" ry="55"/>`;
const NOSE = `M418 378 Q450 366 482 378 Q478 402 450 414 Q422 402 418 378 Z`;
const MOUTH = `M450 414 V432 M450 432 Q432 448 414 436 M450 432 Q468 448 486 436`;
const EYE_L = `<circle cx="395" cy="318" r="17"/>`;
const EYE_R = `<circle cx="505" cy="318" r="17"/>`;
// Body: soft pear — narrow top (tucked up into the head), round bottom.
const BODY = `M450 480 C535 480 600 545 600 630 C600 700 538 750 450 750 C362 750 300 700 300 630 C300 545 365 480 450 480 Z`;
const BELLY = `<ellipse cx="450" cy="640" rx="100" ry="92"/>`;
// Arms: short rotated ovals hanging at the body sides.
const ARM_L = `<ellipse cx="288" cy="595" rx="30" ry="78" transform="rotate(12 288 595)"/>`;
const ARM_R = `<ellipse cx="612" cy="595" rx="30" ry="78" transform="rotate(-12 612 595)"/>`;
const FINGERS = `M274 646 Q272 660 278 670 M290 650 Q290 664 296 672 M306 646 Q308 660 302 670 M594 646 Q592 660 598 670 M610 650 Q610 664 604 672 M626 646 Q628 660 622 670`;
// Feet: big forward ovals at the body bottom, with paw pads.
const FOOT_L = `<ellipse cx="358" cy="730" rx="62" ry="30"/>`;
const FOOT_R = `<ellipse cx="542" cy="730" rx="62" ry="30"/>`;
const PAD_L = `<ellipse cx="358" cy="738" rx="26" ry="13"/>`;
const PAD_R = `<ellipse cx="542" cy="738" rx="26" ry="13"/>`;
const TOEPADS_L = `<ellipse cx="322" cy="712" rx="10" ry="7"/><ellipse cx="358" cy="706" rx="10" ry="7"/><ellipse cx="394" cy="712" rx="10" ry="7"/>`;
const TOEPADS_R = `<ellipse cx="506" cy="712" rx="10" ry="7"/><ellipse cx="542" cy="706" rx="10" ry="7"/><ellipse cx="578" cy="712" rx="10" ry="7"/>`;

// Head cross guide (step 1) — dashed, inside the head circle only.
const guides = `<g stroke="#ddd2bd" stroke-width="2.5" stroke-dasharray="9 11" fill="none"><path d="M450 232 V488 M322 360 H578"/></g>`;

// ---- Step layers, mapped exactly to the tutorial's steps 1-7 ----
// Step 1 — head circle only (the cross guide is in `guides`, above).
const L1 = (s) => `<g fill="none" stroke="${s}" stroke-width="5.5">${HEAD}</g>`;

// Step 2 — round ears with inner half-circles.
const L2 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linejoin="round">${EAR_L}${EAR_R}</g>
<g fill="none" stroke="${s}" stroke-width="3.5" stroke-linejoin="round"><path d="${EAR_IN_L}"/><path d="${EAR_IN_R}"/></g>`;

// Step 3 — muzzle oval.
const L3 = (s) => `<g fill="none" stroke="${s}" stroke-width="4.5">${MUZZLE}</g>`;

// Step 4 — nose, mouth and eyes.
const L4 = (s) => `<g fill="none" stroke="${s}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"><path d="${NOSE}"/><path d="${MOUTH}" stroke-width="4"/>${EYE_L}${EYE_R}</g>
<g fill="${s}" stroke="none"><circle cx="395" cy="318" r="10"/><circle cx="505" cy="318" r="10"/></g>
<g fill="#fff9ee" stroke="none"><circle cx="391" cy="314" r="3.5"/><circle cx="501" cy="314" r="3.5"/></g>`;

// Step 5 — body and belly.
const L5 = (s) => `<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linejoin="round"><path d="${BODY}"/></g>
<g fill="none" stroke="${s}" stroke-width="4.5">${BELLY}</g>`;

// Step 6 — arms and paw-finger lines.
const L6 = (s) => `<g fill="none" stroke="${s}" stroke-width="5">${ARM_L}${ARM_R}</g>
<g fill="none" stroke="${s}" stroke-width="3.5" stroke-linecap="round"><path d="${FINGERS}"/></g>`;

// Step 7 — legs (feet) and paw pads.
const L7 = (s) => `<g fill="none" stroke="${s}" stroke-width="5">${FOOT_L}${FOOT_R}</g>
<g fill="none" stroke="${s}" stroke-width="3.5">${PAD_L}${PAD_R}${TOEPADS_L}${TOEPADS_R}</g>`;

// Step 8 is the clean step (kit renders all layers dark, no guides) — nothing new.
const L8 = (s) => ``;

// ---- Final artwork (step 9: colour) — SAME shapes, full colour, no guides ----
const FUR = '#8a5a33', TAN = '#f2d3a7', DARKBROWN = '#4a2c17', INK = '#2b2620';
const colorArt = `<g stroke-linejoin="round" stroke-linecap="round">
<g fill="${FUR}" stroke="${INK}" stroke-width="5">${EAR_L}${EAR_R}</g>
<g fill="${FUR}" stroke="${INK}" stroke-width="5">${ARM_L}${ARM_R}</g>
<g fill="none" stroke="${INK}" stroke-width="3.5"><path d="${FINGERS}"/></g>
<path d="${BODY}" fill="${FUR}" stroke="${INK}" stroke-width="5.5"/>
${BELLY.replace('<ellipse', `<ellipse fill="${TAN}" stroke="${INK}" stroke-width="4.5"`)}
<g fill="${FUR}" stroke="${INK}" stroke-width="5">${FOOT_L}${FOOT_R}</g>
<g fill="${DARKBROWN}" stroke="${INK}" stroke-width="3">${PAD_L}${PAD_R}${TOEPADS_L}${TOEPADS_R}</g>
${HEAD.replace('<circle', `<circle fill="${FUR}" stroke="${INK}" stroke-width="5.5"`)}
<g fill="${TAN}" stroke="${INK}" stroke-width="3.5"><path d="${EAR_IN_L}"/><path d="${EAR_IN_R}"/></g>
${MUZZLE.replace('<ellipse', `<ellipse fill="${TAN}" stroke="${INK}" stroke-width="4.5"`)}
<path d="${NOSE}" fill="${DARKBROWN}" stroke="${INK}" stroke-width="4"/>
<path d="${MOUTH}" fill="none" stroke="${INK}" stroke-width="4"/>
<g fill="${INK}"><circle cx="395" cy="318" r="13"/><circle cx="505" cy="318" r="13"/></g>
<circle cx="391" cy="313" r="4" fill="#ffffff"/><circle cx="501" cy="313" r="4" fill="#ffffff"/>
</g>`;

export default {
  slug: 'bear-drawing',
  subject: 'Bear Drawing',
  captions: [
    'Draw the head circle.',
    'Add the round ears.',
    'Draw the muzzle oval.',
    'Add the nose, mouth and eyes.',
    'Draw the body and belly.',
    'Add the arms and paws.',
    'Add the legs and paw pads.',
    'Clean the guide lines.',
    'Colour the bear and finish.',
  ],
  guides,
  layers: [L1, L2, L3, L4, L5, L6, L7, L8],
  colorArt,
};
