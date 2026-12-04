// Shared kit for Drawinging step-by-step cards (approved pilot style, 2026).
// Convention: each tutorial module exports { slug, subject, captions, layers, colorArt, guides? }
// - layers[i] is a function (strokeColor) => svgInnerString. Layer i is the NEW art added at step i+1.
// - For step k (1-based, k < total): art = guides (unless k is the clean/final step) + layers[0..k-2] in GRAY + layers[k-1] in DARK.
// - Final step: if colorArt is provided, art = colorArt (full colour, no guides). Otherwise all layers in DARK, no guides.
// Canvas 900x900. Drawing area roughly x 150..750, y 210..760 (chrome occupies top ~190 and bottom pill ~770..865).

export const C = {
  dark: '#2b2620',
  gray: '#c8bfa9',
  // Clarity-pass grey: paler than `gray`, used ONLY for the previous layers of
  // modules that opt in with `clarity: true` (see buildCards). Unflagged modules
  // keep `gray` and full opacity, so existing tutorials' cards never change.
  clarityGray: '#d6cdb4',
  guide: '#ddd2bd',
  ink: '#22302a',
  green: '#0e6b45',
  cta: '#c94a0e',
  paper: '#fff9ee',
  border: '#e9dcc0',
  captionInk: '#333333',
};

export function card({ step, total, subject, caption, art }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" viewBox="0 0 900 900">
<rect x="6" y="6" width="888" height="888" rx="46" fill="${C.paper}" stroke="${C.border}" stroke-width="3"/>
<rect x="72" y="66" width="112" height="112" rx="30" fill="${C.cta}"/>
<text x="128" y="146" font-family="Arial, Helvetica, sans-serif" font-size="62" font-weight="bold" fill="#ffffff" text-anchor="middle">${step}</text>
<text x="216" y="108" font-family="Arial, Helvetica, sans-serif" font-size="33" font-weight="bold" letter-spacing="5" fill="${C.green}">${subject.toUpperCase()}</text>
<text x="214" y="168" font-family="Arial, Helvetica, sans-serif" font-size="55" font-weight="bold" fill="${C.ink}">Step ${step} of ${total}</text>
${art}
<rect x="72" y="782" width="756" height="76" rx="38" fill="#ffffff" stroke="${C.border}" stroke-width="2.5"/>
<text x="450" y="831" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="${C.captionInk}" text-anchor="middle">${caption}</text>
</svg>`;
}

export function guides(cx = 450, cy = 470, r1 = 120, r2 = 215) {
  return `<g stroke="${C.guide}" stroke-width="2.5" stroke-dasharray="9 11" fill="none"><circle cx="${cx}" cy="${cy}" r="${r1}"/><circle cx="${cx}" cy="${cy}" r="${r2}"/><path d="M ${cx - r2 - 30} ${cy} H ${cx + r2 + 30} M ${cx} ${cy - r2 - 30} V ${cy + r2 + 30}"/></g>`;
}

// Build all card SVGs for a tutorial module.
export function buildCards(mod) {
  const total = mod.captions.length;
  const cards = [];
  let cleaned = false; // once a Clean step happens, guides never come back and earlier layers stay dark
  for (let k = 1; k <= total; k++) {
    let art;
    const isClean = /clean/i.test(mod.captions[k - 1]);
    if (k === total && mod.colorArt) {
      art = mod.colorArt;
    } else if (k === total) {
      art = mod.layers.map((l) => l(C.dark)).join('');
    } else if (isClean || cleaned) {
      art = mod.layers.slice(0, k).map((l) => l(C.dark)).join('');
    } else {
      // Clarity pass (opt-in per module via `clarity: true`): previous layers
      // render in the paler clarityGray inside a 45%-opacity group so the new
      // step is the only dark thing on the card. Unflagged modules render
      // exactly as before.
      const prevRaw = mod.layers.slice(0, k - 1).map((l) => l(mod.clarity ? C.clarityGray : C.gray)).join('');
      const prev = mod.clarity && prevRaw ? `<g opacity="0.45">${prevRaw}</g>` : prevRaw;
      const cur = mod.layers[k - 1] ? mod.layers[k - 1](C.dark) : '';
      const g = mod.guides === null ? '' : (mod.guides || guides());
      art = g + prev + cur;
    }
    if (isClean) cleaned = true;
    cards.push(card({ step: k, total, subject: mod.subject, caption: mod.captions[k - 1], art }));
  }
  return cards;
}

// Featured / OG card (1200x800 / 1200x630) in the site's existing layout, but with the
// tutorial's OWN final artwork instead of the shared category template.
// art is the module's colorArt (authored in 900x900 step-card space, art centre ~450,485).
export function featuredCard({ subject, badge, label, art, og = false }) {
  const width = 1200, height = og ? 630 : 800;
  const paper = '#f7f3ec', paperDark = '#e8d7b8', emerald = '#1f4d3a', charcoal = '#1c1a17', guideLight = '#efe5d4';
  let grid = '';
  for (let x = 120; x < width; x += 180) grid += `<path d="M${x} 96v${height - 192}" stroke="${guideLight}" stroke-width="2" stroke-dasharray="10 16"/>`;
  for (let y = 120; y < height; y += 150) grid += `<path d="M96 ${y}h${width - 192}" stroke="${guideLight}" stroke-width="2" stroke-dasharray="10 16"/>`;
  const scale = og ? 0.56 : 0.72;
  const cx = 770, cy = og ? 300 : 395;
  const tx = Math.round(cx - 450 * scale), ty = Math.round(cy - 485 * scale);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
<rect width="${width}" height="${height}" fill="${paper}"/>
<rect x="34" y="34" width="${width - 68}" height="${height - 68}" rx="42" fill="none" stroke="${paperDark}" stroke-width="3"/>
${grid}
<path d="M86 ${height - 135}c170-80 340-78 512 6s335 82 516-20" fill="none" stroke="${paperDark}" stroke-width="10" stroke-linecap="round" opacity="0.55"/>
<g transform="translate(${tx} ${ty}) scale(${scale})">${art}</g>
<g font-family="Arial, Helvetica, sans-serif">
<text x="84" y="118" font-size="26" font-weight="700" fill="${emerald}" letter-spacing="5">DRAWINGING</text>
<text x="84" y="192" font-size="${og ? 64 : 70}" font-weight="800" fill="${charcoal}">${subject}</text>
<text x="88" y="${og ? 250 : 260}" font-size="30" fill="${emerald}">${badge}</text>
<rect x="84" y="${height - 150}" width="500" height="62" rx="31" fill="#FFFFFF" opacity="0.75" stroke="${paperDark}" stroke-width="2"/>
<text x="116" y="${height - 110}" font-size="24" fill="${charcoal}">${label}</text>
</g></svg>`;
}
