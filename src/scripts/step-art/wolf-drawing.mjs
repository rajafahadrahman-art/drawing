// Wolf Drawing — FINAL (2026-12-04). Layers mapped EXACTLY to the tutorial's written steps
// in ~/workspace/drawinging-expansion/content/wolf-drawing.md:
//   1 head shape · 2 muzzle · 3 ears · 4 nose and mouth · 5 eyes · 6 fur ruff
//   7 fur texture lines · 8 clean the guide lines · 9 colour the wolf and finish.
// Every shape is defined ONCE as a constant and reused in layers AND colorArt so the drawing never morphs.
// Placement: the locked draft art ran y 158..750 — the ear tips poked into the card header zone.
// All art (layers, guides, colorArt) is wrapped in ONE uniform placement transform
// (translate(36 62) scale(0.92)): shapes are unchanged, only placed so ear tips sit at y≈207
// (below the header) and the chest base at y≈752 (above the caption pill).
// Chest/shoulders decision: step 6's text describes ONLY the zigzag ruff collar framing the face —
// no chest/shoulder base — so the CHEST outline is introduced in step 7 (the neck/texture step),
// together with the chest chevrons that live on it.

// ---- Shared shape constants (draft coordinates, canvas 900x900) ----

// Angular head: flat-ish brow, wide cheeks tapering to the muzzle.
const HEAD = `M362 248 L538 248 L578 348 L550 460 L500 530 L450 578 L400 530 L350 460 L322 348 Z`;
// Pointed ears, tall and sharp (not floppy/rounded).
const EAR_L = `M372 260 L382 168 Q384 158 392 164 L444 240 L438 264 Q405 250 372 260 Z`;
const EAR_R = `M528 260 L518 168 Q516 158 508 164 L456 240 L462 264 Q495 250 528 260 Z`;
// Inner ears.
const EAR_IN_L = `M390 232 L392 192 L416 224 Q402 230 390 232 Z`;
const EAR_IN_R = `M510 232 L508 192 L484 224 Q498 230 510 232 Z`;
// Long muzzle: narrows down the centre of the face, well past the cheek line.
// CLARITY PASS: widened ~20% around centre x=450 so 'add the muzzle' reads instantly.
const MUZZLE = `M385 424 Q450 414 515 424 L503 518 Q450 548 397 518 Z`;
// Dark nose at the tip of the muzzle. CLARITY PASS: enlarged ~25% around (450,527).
const NOSE = `M414 513 Q450 498 486 513 Q484 546 450 556 Q416 546 414 513 Z`;
// Thick jagged fur ruff: spiky zigzag collar behind/around the head and neck.
function spiky(cx, cy, rxO, ryO, rxI, ryI, n, phase = -Math.PI / 2) {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const a = phase + (i / (n * 2)) * Math.PI * 2;
    const outer = i % 2 === 0;
    const rx = outer ? rxO : rxI, ry = outer ? ryO : ryI;
    pts.push(`${(cx + rx * Math.cos(a)).toFixed(1)} ${(cy + ry * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join(' L')} Z`;
}
const RUFF = spiky(450, 462, 222, 208, 168, 156, 14);
// Chest and shoulders at the base.
const CHEST = `M450 548 C536 548 596 596 628 664 L656 750 L244 750 L272 664 C304 596 364 548 450 548 Z`;
// Eyes (almond, angled — fierce wolf gaze). CLARITY PASS: enlarged ~25% around each eye centre.
const EYE_L = `M353 367 Q391 337 428 364 Q391 387 353 367 Z`;
const EYE_R = `M473 364 Q509 337 548 367 Q509 387 473 364 Z`;

// Uniform placement transform (see header note) — applied to every layer, the guides and colorArt.
const T = (inner) => `<g transform="translate(36 62) scale(0.92)">${inner}</g>`;

const guides = null; // CLARITY PASS: dashed construction guides removed entirely — they dominated the early steps.

// ---- Layers, mapped exactly to the written steps ----

// Step 1 — head shape only.
const L1 = (s) => T(`<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linejoin="round"><path d="${HEAD}"/></g>`);

// Step 2 — muzzle, including the nose-bridge line down to it.
const L2 = (s) => T(`<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linejoin="round"><path d="${MUZZLE}"/><path d="M450 384 V418" stroke-width="4"/></g>`);

// Step 3 — ears: outer ears plus the smaller inner triangle in each.
const L3 = (s) => T(`<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linejoin="round"><path d="${EAR_L}"/><path d="${EAR_R}"/></g><g fill="none" stroke="${s}" stroke-width="3.5" stroke-linejoin="round"><path d="${EAR_IN_L}"/><path d="${EAR_IN_R}"/></g>`);

// Step 4 — nose and mouth (line down from the nose, then the gentle W mouth curve).
const L4 = (s) => T(`<g fill="none" stroke="${s}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="${NOSE}" stroke-width="6"/><path d="M450 556 V570 M450 570 Q439 579 428 574 M450 570 Q461 579 472 574" stroke-width="5"/></g>`);

// Step 5 — eyes: almond outlines, dark pupils, and the firm brow line above each.
const L5 = (s) => T(`<g fill="none" stroke="${s}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">
<path d="${EYE_L}"/><path d="${EYE_R}"/>
<ellipse cx="390" cy="363" rx="9" ry="14" fill="${s}" stroke="none"/>
<ellipse cx="510" cy="363" rx="9" ry="14" fill="${s}" stroke="none"/>
<path d="M356 340 Q390 326 424 336 M476 336 Q510 326 544 340" stroke-width="5"/></g>`);

// Step 6 — the fur ruff: the bold spiky zigzag collar framing the face.
const L6 = (s) => T(`<g fill="none" stroke="${s}" stroke-width="5" stroke-linejoin="round"><path d="${RUFF}"/></g>`);

// Step 7 — fur texture lines, plus the chest/shoulders base they live on (see header note):
// chest outline, forehead tuft, cheek fur strokes, muzzle fur strokes, chest chevrons.
const L7 = (s) => T(`<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linejoin="round"><path d="${CHEST}"/></g>
<g fill="none" stroke="${s}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<path d="M408 250 L434 284 L450 254 L466 284 L492 250" stroke-width="4.5"/>
<path d="M352 420 l-22 14 l20 12 M548 420 l22 14 l-20 12" stroke-width="5"/>
<path d="M420 452 v26 M450 458 v30 M480 452 v26" stroke-width="5"/>
<path d="M398 640 l52 44 l52 -44 M414 700 l36 30 l36 -30" stroke-width="5"/></g>`);

// Step 8 — clean the guide lines: no new art (kit drops the guides and turns all layers dark).
const L8 = (s) => ``;

// ---- Final artwork (step 9): SAME shapes, full colour, no guides ----
// (Cheek fur strokes from step 7 are carried into the colour art in ink so nothing vanishes at step 9;
// the draft colour candidate omitted them.)
const colorArt = T(`<g stroke-linejoin="round" stroke-linecap="round">
<path d="${CHEST}" fill="#dfe3e6" stroke="#2b2620" stroke-width="5.5"/>
<g fill="none" stroke="#9aa1a8" stroke-width="5"><path d="M398 640 l52 44 l52 -44 M414 700 l36 30 l36 -30"/></g>
<path d="${RUFF}" fill="#6f767e" stroke="#2b2620" stroke-width="5"/>
<path d="${EAR_L}" fill="#8a9199" stroke="#2b2620" stroke-width="5.5"/>
<path d="${EAR_R}" fill="#8a9199" stroke="#2b2620" stroke-width="5.5"/>
<path d="${EAR_IN_L}" fill="#c9b8b4" stroke="#2b2620" stroke-width="3.5"/>
<path d="${EAR_IN_R}" fill="#c9b8b4" stroke="#2b2620" stroke-width="3.5"/>
<path d="${HEAD}" fill="#8a9199" stroke="#2b2620" stroke-width="5.5"/>
<path d="M408 250 L434 284 L450 254 L466 284 L492 250" fill="none" stroke="#2b2620" stroke-width="4.5"/>
<g fill="none" stroke="#2b2620" stroke-width="5"><path d="M352 420 l-22 14 l20 12 M548 420 l22 14 l-20 12"/></g>
<path d="${MUZZLE}" fill="#e8e6e0" stroke="#2b2620" stroke-width="5.5"/>
<path d="M450 384 V418" fill="none" stroke="#2b2620" stroke-width="4"/>
<g fill="none" stroke="#b9bcb8" stroke-width="3.5"><path d="M420 452 v26 M450 458 v30 M480 452 v26"/></g>
<path d="${EYE_L}" fill="#e8a317" stroke="#2b2620" stroke-width="4.5"/>
<path d="${EYE_R}" fill="#e8a317" stroke="#2b2620" stroke-width="4.5"/>
<ellipse cx="390" cy="363" rx="9" ry="14" fill="#2b2620"/>
<ellipse cx="510" cy="363" rx="9" ry="14" fill="#2b2620"/>
<circle cx="392.5" cy="358" r="3.2" fill="#ffffff"/>
<circle cx="512.5" cy="358" r="3.2" fill="#ffffff"/>
<path d="M356 340 Q390 326 424 336 M476 336 Q510 326 544 340" fill="none" stroke="#2b2620" stroke-width="5"/>
<path d="${NOSE}" fill="#2b2620" stroke="#2b2620" stroke-width="4"/>
<path d="M450 556 V570 M450 570 Q439 579 428 574 M450 570 Q461 579 472 574" fill="none" stroke="#2b2620" stroke-width="5"/>
</g>`);

export default {
  clarity: true,
  slug: 'wolf-drawing',
  subject: 'Wolf Drawing',
  captions: [
    'Draw the head shape.',
    'Add the muzzle.',
    'Sketch the ears.',
    'Draw the nose and mouth.',
    'Add the eyes.',
    'Draw the fur ruff.',
    'Add fur texture lines.',
    'Clean the guide lines.',
    'Colour the wolf and finish.',
  ],
  guides,
  layers: [L1, L2, L3, L4, L5, L6, L7, L8],
  colorArt,
};
