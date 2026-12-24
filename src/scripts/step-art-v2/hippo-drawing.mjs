// Hippo master — original artwork following the general competitor layout
// (side barrel body, large head overlapping the front, oversized muzzle,
// stubby pillar legs, tiny ears, wide smile) with drawinging.com colours.
// One master, cumulative reveal: coral = draw now, navy = already drawn.
export const NAVY = '#27364B', CORAL = '#FF765E', CREAM = '#FFF9F0';
export const STEP_COUNT = 9;
export const LAYERS = Array.from({ length: STEP_COUNT });

// ---- master shapes (1200x1200) ----
// Body: big barrel oval, slightly flattened belly
const bodyD = 'M430,470 C470,360 620,300 790,305 C960,310 1075,400 1080,545 C1085,690 985,800 800,815 C640,828 500,790 452,690 C425,630 415,545 430,470 Z';
// Head: large rounded shape overlapping body front, no neck
const headD = 'M185,520 C180,400 265,305 385,300 C500,295 575,385 572,505 C570,620 495,715 380,718 C270,720 190,640 185,520 Z';
// Muzzle: enormous wide squarish oval, lower head
const muzzleD = 'M165,600 C165,520 240,465 375,465 C510,465 585,520 585,600 C585,685 500,745 375,745 C250,745 165,685 165,600 Z';
// Ears: tiny round, top corners of head
const earL = 'M215,345 C205,295 240,262 278,272 C312,281 325,322 305,352 C285,380 228,382 215,345 Z';
const earR = 'M455,345 C445,295 480,262 518,272 C552,281 565,322 545,352 C525,380 468,382 455,345 Z';
const earLi = 'M248,312 C245,295 256,285 270,287 C283,289 288,302 282,313 C275,323 253,323 248,312 Z';
const earRi = 'M494,310 C492,294 503,284 516,286 C529,288 534,300 528,311 C521,321 499,321 494,310 Z';
// Legs: short thick pillars, flat feet on ground line y=960
const leg = (x,w=118,top=620) => `M${x},${top} L${x},938 C${x},952 ${x+8},960 ${x+20},960 L${x+w-20},960 C${x+w-8},960 ${x+w},952 ${x+w},938 L${x+w},${top+60} Z`;
const legFL = leg(500), legFR = leg(655), legHL = leg(810,112), legHR = leg(932,100);
// Tail: short, hanging at rump with small tuft
const tailD = 'M1045,440 C1095,505 1112,595 1099,700 C1093,730 1069,732 1063,705 C1052,625 1048,525 1045,440 Z';
// Face
const eyeL = 'M292,425 a17,20 0 1,0 34,0 a17,20 0 1,0 -34,0 Z';
const eyeR = 'M425,425 a17,20 0 1,0 34,0 a17,20 0 1,0 -34,0 Z';
const browL = 'M282,392 C300,378 325,378 340,390';
const browR = 'M415,392 C433,378 458,378 473,390';
const nosL = 'M262,548 a26,15 -18 1,0 52,0 a26,15 -18 1,0 -52,0 Z';
const nosR = 'M438,548 a26,15 18 1,0 52,0 a26,15 18 1,0 -52,0 Z';
const smile = 'M225,640 C300,700 455,700 528,638';
const chin = 'M300,712 C350,728 405,728 452,710';
const cheekL = 'M205,600 C198,635 205,668 228,690';
const cheekR = 'M548,600 C555,635 548,668 525,690';
// Skin folds
const fold1 = 'M610,470 C595,560 595,650 612,730';
const fold2 = 'M960,455 C985,545 988,640 972,725';
const belly = 'M560,795 C700,828 880,828 1000,780';
// Toenails: small arcs on each foot
const toes = (x,w=118) => [x+30,x+w/2,x+w-30].map(c =>
  `M${c-10},960 C${c-10},942 ${c+10},942 ${c+10},960`).join(' ');
const allToes = [toes(500),toes(655),toes(810,112),toes(932,100)].join(' ');

// Guides (step 1, fade out)
const guides = [
  '<ellipse cx="755" cy="560" rx="330" ry="255"/>',
  '<circle cx="380" cy="510" r="212"/>',
  '<ellipse cx="375" cy="605" rx="212" ry="142"/>',
  '<path d="M559,800 L559,960 M714,800 L714,960 M866,800 L866,960 M982,800 L982,960"/>',
  '<path d="M110,960 L1110,960"/>',
];

// Layer order with fill keys for colour version
// each: [stepIntroduced, pathD, fillKey]
const layers = [
  [7, legFR, 'far'], [7, legHR, 'far'],
  [5, legFL, 'body'], [6, legHL, 'body'],
  [6, tailD, 'body'],
  [2, bodyD, 'body'],
  [3, earL, 'body'], [3, earR, 'body'],
  [3, headD, 'body'],
  [4, muzzleD, 'muzzle'],
];
const details = [
  [8, browL],[8, browR],[8, smile],[8, chin],
  [9, cheekL],[9, cheekR],[9, fold1],[9, fold2],[9, allToes],
  [3, earLi],[3, earRi],
];
const filledDetails = [ // eyes/nostrils filled navy
  [8, eyeL],[8, eyeR],[8, nosL],[8, nosR],
];

const FILLS = { body:'#8E8FA8', far:'#74758E', muzzle:'#C9A7B8' };

function shape(d, stroke, fill) {
  return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function line(d, stroke, w=8) {
  return `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

export function stepInner(n) {
  let s = '';
  if (n <= 3) {
    const op = n === 1 ? 1 : n === 2 ? 0.45 : 0.22;
    const col = n === 1 ? CORAL : '#9FB2C8';
    s += `<g fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" opacity="${op}">${guides.join('')}</g>`;
  }
  for (const [step, d] of layers) {
    if (step > n) continue;
    s += shape(d, step === n ? CORAL : NAVY, CREAM);
  }
  for (const [step, d] of details) {
    if (step > n) continue;
    s += line(d, step === n ? CORAL : NAVY);
  }
  for (const [step, d] of filledDetails) {
    if (step > n) continue;
    s += `<path d="${d}" fill="${step === n ? CORAL : NAVY}" stroke="none"/>`;
  }
  // eye shine
  if (n >= 8) s += `<circle cx="315" cy="418" r="5.5" fill="${CREAM}"/><circle cx="448" cy="418" r="5.5" fill="${CREAM}"/>`;
  return s;
}

export function finalInner() {
  let s = '';
  for (const [, d] of layers) s += shape(d, NAVY, CREAM);
  for (const [, d] of details) s += line(d, NAVY);
  for (const [, d] of filledDetails) s += `<path d="${d}" fill="${NAVY}" stroke="none"/>`;
  s += `<circle cx="315" cy="418" r="5.5" fill="${CREAM}"/><circle cx="448" cy="418" r="5.5" fill="${CREAM}"/>`;
  return s;
}

export function colorInner() {
  let s = '';
  // legs, tail, ears first (occluded by body/head fills)
  s += shape(legFR, NAVY, FILLS.far) + shape(legHR, NAVY, FILLS.far);
  s += shape(legFL, NAVY, FILLS.body) + shape(legHL, NAVY, FILLS.body);
  s += shape(tailD, NAVY, FILLS.body);
  s += shape(bodyD, NAVY, FILLS.body);
  s += `<clipPath id="bodyClip"><path d="${bodyD}"/></clipPath><g clip-path="url(#bodyClip)"><path d="M455,455 C520,350 680,308 820,315 C950,322 1050,400 1072,510 C900,450 640,445 455,455 Z" fill="#7C7D96" opacity="0.55"/><ellipse cx="745" cy="762" rx="235" ry="46" fill="#A6A7BC" opacity="0.6"/></g>`;
  // Redraw the exact master body outline over the shading (same path, so a
  // single back/belly line aligned with the final outline, no offset double line).
  s += shape(bodyD, NAVY, 'none');
  s += shape(earL, NAVY, FILLS.body) + shape(earR, NAVY, FILLS.body);
  s += shape(headD, NAVY, FILLS.body);
  s += shape(muzzleD, NAVY, FILLS.muzzle);
  s += `<path d="${earLi}" fill="#D9A7BC" stroke="none"/><path d="${earRi}" fill="#D9A7BC" stroke="none"/>`;
  s += `<ellipse cx="238" cy="645" rx="34" ry="22" fill="#D9A7BC" opacity="0.75"/><ellipse cx="515" cy="645" rx="34" ry="22" fill="#D9A7BC" opacity="0.75"/>`;
  for (const [, d] of details) s += line(d, NAVY);
  for (const [, d] of filledDetails) s += `<path d="${d}" fill="${NAVY}" stroke="none"/>`;
  s += `<circle cx="315" cy="418" r="5.5" fill="#fff"/><circle cx="448" cy="418" r="5.5" fill="#fff"/>`;
  return s;
}

export function pageWrap(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200"><rect width="1200" height="1200" fill="${CREAM}"/>${inner}</svg>`;
}

function cell(inner, x, y, scale, label) {
  return `<g transform="translate(${x},${y}) scale(${scale})"><rect width="1200" height="1200" rx="60" fill="${CREAM}" stroke="#E7DCCB" stroke-width="6"/>${inner}</g>` +
    `<g transform="translate(${x + 600*scale},${y + 1245*scale})"><rect x="-95" y="-42" width="190" height="72" rx="36" fill="${CORAL}"/><text x="0" y="10" font-family="Arial, sans-serif" font-size="42" font-weight="bold" fill="#fff" text-anchor="middle">${label}</text></g>`;
}

export function gridInner() {
  const scale = 0.46, cw = 1200*scale, gap = 28, cols = 4;
  const items = [];
  for (let n = 1; n <= STEP_COUNT; n++) items.push([stepInner(n), String(n)]);
  items.push([finalInner(), 'Final'], [colorInner(), 'Colour']);
  const rows = Math.ceil(items.length / cols);
  const W = cols*cw + (cols+1)*gap, H = rows*(cw+78) + gap;
  let s = `<rect width="${W}" height="${H}" fill="#FFFFFF"/>`;
  items.forEach(([inner, label], i) => {
    const x = gap + (i % cols) * (cw + gap), y = gap + Math.floor(i / cols) * (cw + 78);
    s += cell(inner, x, y, scale, label);
  });
  return { svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(W)}" height="${Math.round(H)}" viewBox="0 0 ${W} ${H}">${s}</svg>` };
}

export function contactInner() {
  const scale = 0.42, cw = 1200*scale, gap = 20, cols = 4;
  const items = [];
  for (let n = 1; n <= STEP_COUNT; n++) items.push([stepInner(n), String(n)]);
  items.push([finalInner(), 'Final'], [colorInner(), 'Colour']);
  const rows = Math.ceil(items.length / cols);
  const W = cols*cw + (cols+1)*gap, H = rows*(cw+70) + gap;
  let s = `<rect width="${W}" height="${H}" fill="#FFFFFF"/>`;
  items.forEach(([inner, label], i) => {
    const x = gap + (i % cols) * (cw + gap), y = gap + Math.floor(i / cols) * (cw + 70);
    s += cell(inner, x, y, scale, label);
  });
  return { svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(W)}" height="${Math.round(H)}" viewBox="0 0 ${W} ${H}">${s}</svg>` };
}
