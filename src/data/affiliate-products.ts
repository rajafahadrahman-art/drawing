// Amazon Associates affiliate products for drawinging.com.
// Every link carries Fateh's Associates tag only. Prices are approximate
// (verified Dec 2026) and change on Amazon; cards say so.
export const AFFILIATE_TAG = 'raja0e7a-20';

export interface AffiliateProduct {
  id: string;
  name: string;
  asin: string;
  benefit: string;
  price?: string;
  rating?: string;
  image?: string;
}

export const affiliateUrl = (asin: string) =>
  `https://www.amazon.com/dp/${asin}/?tag=${AFFILIATE_TAG}`;

export const PRODUCTS: Record<string, AffiliateProduct> = {
  sketchbook: {
    id: 'sketchbook',
    name: 'Soucolor Sketch Book 9" x 12", 100 Sheets',
    asin: 'B0B19J9FZM',
    image: '/images/affiliate/sketchbook.webp',
    benefit: 'Top-spiral pad that lays flat, perfect for following every step.',
    price: '$11.99',
    rating: '4.8 (10,988 ratings)',
  },
  graphiteSet: {
    id: 'graphiteSet',
    name: 'Faber-Castell Graphite Sketch Pencil Set, 6 Pencils',
    asin: 'B00OQJYNW2',
    benefit: '2H to 6B grades for light guides, outlines and shading.',
  },
  crayolaTwistables: {
    id: 'crayolaTwistables',
    name: 'Crayola Twistables Colored Pencils, 50 Count',
    asin: 'B07D4RN9NH',
    image: '/images/affiliate/twistables.webp',
    benefit: 'No sharpening needed, twist up and colour. Great for kids.',
    price: '$14.30',
    rating: '4.7 (28,921 ratings)',
  },
  prismacolor: {
    id: 'prismacolor',
    name: 'Prismacolor Premier Colored Pencils, 24 Count',
    asin: 'B00006IEEU',
    image: '/images/affiliate/prismacolor-24.webp',
    benefit: 'Soft, creamy cores that blend beautifully for shading.',
    price: '$24.99',
  },
  ohuhuMarkers: {
    id: 'ohuhuMarkers',
    name: 'Ohuhu Alcohol Markers, 40 Colors, Dual Tip',
    asin: 'B01H1NV1RE',
    image: '/images/affiliate/markers.webp',
    benefit: 'Chisel and fine tips for bold, smooth colour fills.',
    price: '$25.49',
    rating: '4.7 (15,224 ratings)',
  },
  micronPens: {
    id: 'micronPens',
    name: 'Sakura Pigma Micron Fineliner Pens, 8 Pack',
    asin: 'B004QHI43S',
    benefit: 'Archival black ink for clean final outlines that never smudge.',
    price: '$15.85',
  },
  eraser: {
    id: 'eraser',
    name: 'Pentel Hi-Polymer Block Eraser, Pack of 4',
    asin: 'B01G5R9RIC',
    benefit: 'Lifts pencil cleanly without tearing the page.',
    price: '$4.04',
    rating: '4.7 stars',
  },
  sharpener: {
    id: 'sharpener',
    name: 'X-ACTO KS Manual Pencil Sharpener',
    asin: 'B00006IEDY',
    benefit: 'The classic classroom sharpener, a perfect point every time.',
    price: '$17.27',
    rating: '4.5 (29,558 ratings)',
  },
  drawBook: {
    id: 'drawBook',
    name: 'How to Draw Everything: 600 Simple Step-by-Step Drawings for Kids',
    asin: 'B0BFV6D5FB',
    image: '/images/affiliate/how-to-draw-600.webp',
    benefit: '600 cute things to draw, a favourite beginner drawing book.',
  },
  artCase: {
    id: 'artCase',
    name: 'Crayola Inspiration Art Case, 140 Pieces',
    asin: 'B00CI6J5JQ',
    image: '/images/affiliate/crayola-art-case.webp',
    benefit: 'Crayons, markers, pencils and paper in one carry case.',
    price: '$26.99',
    rating: '4.8 stars',
  },
  tonedPad: {
    id: 'tonedPad',
    name: 'Strathmore 400 Series Toned Tan Sketch Pad 9" x 12"',
    asin: 'B008D2TU76',
    image: '/images/affiliate/toned-tan-pad.webp',
    benefit: 'Warm tan paper that makes white highlights pop.',
    price: '$11.61',
  },
  fuxiSketchbook: {
    id: 'fuxiSketchbook',
    name: 'Fuxi 9" x 12" Sketch Book, 100 Sheets, Spiral Bound',
    asin: 'B08TLK1ZSV',
    image: '/images/affiliate/fuxi-sketchbook.webp',
    benefit: 'Thick 100gsm pages that handle pencils, pens and markers.',
    price: '$13.99',
    rating: '4.8 (17,570 ratings)',
  },
};

PRODUCTS.prinaKit = {
  id: 'prinaKit',
  name: 'Prina 76-Piece Drawing Set Sketching Kit with Sketchbook',
  asin: 'B092Z1PYCD',
    image: '/images/affiliate/drawing-kit.webp',
  benefit: 'Coloured, graphite, charcoal and watercolour pencils plus a 3-colour sketchbook and tutorial. Everything in one kit.',
  price: '$36.99',
  rating: '4.8 (6,906 ratings)',
};
PRODUCTS.castle72 = {
  id: 'castle72',
  name: 'Castle Art Supplies Colored Pencils, 72 Premium Soft Core in Tin',
  asin: 'B06ZZNF7GS',
    image: '/images/affiliate/colored-pencils-tin.webp',
  benefit: '72 rich colours in a presentation tin, soft cores that layer and blend.',
  price: '$33.24',
  rating: '4.7 (23,948 ratings)',
};
PRODUCTS.crayons = {
  id: 'crayons',
  name: 'Crayola Washable Crayons for Kids, 64 Count, 2 Boxes',
  asin: 'B07KY2HBCM',
    image: '/images/affiliate/crayons.webp',
  benefit: 'Ultra-clean washable crayons, 128 in total. Colour without the mess.',
  price: '$19.99',
  rating: '4.8 stars',
};
PRODUCTS.workbook = {
  id: 'workbook',
  name: 'How to Draw Everything: 300 Drawings of Cute Stuff, Animals and Food',
  asin: 'B0CNQ5X4Y1',
    image: '/images/affiliate/drawing-workbook.webp',
  benefit: 'Step-by-step drawing workbook with practice space on every page.',
  rating: '#1 in Children\'s Drawing Books',
};


PRODUCTS.caliartKit = {
  id: 'caliartKit',
  name: 'Caliart 176-Piece Art Supplies Sketching Kit with Sketch Book',
  asin: 'B0B7N2Q1NQ',
  image: '/images/affiliate/caliart-kit.webp',
  benefit: 'Graphite, coloured, charcoal, watercolour and metallic pencils plus a 100-sheet 3-colour sketch book.',
  price: '$37.99',
  rating: '4.8 (4,468 ratings)',
};
PRODUCTS.dluckySet = {
  id: 'dluckySet',
  name: 'DLUCKY 208-Piece Art Set with Double-Sided Trifold Easel',
  asin: 'B09NR6PR37',
  image: '/images/affiliate/dlucky-art-set.webp',
  benefit: 'Crayons, coloured pencils, oil pastels and watercolour pens in a case that folds into an easel.',
  price: '$29.99',
  rating: '4.6 (1,764 ratings)',
};
PRODUCTS.castle100 = {
  id: 'castle100',
  name: 'Castle Art Supplies 100-Piece Drawing and Sketching Set',
  asin: 'B096W4YVLV',
  image: '/images/affiliate/castle-100-set.webp',
  benefit: 'Graphite, charcoal, pastel, metallic and water-soluble pencils with fineliners in a travel case.',
  price: '$79.99',
  rating: '4.7 (1,136 ratings)',
};
PRODUCTS.lightPad = {
  id: 'lightPad',
  name: 'LitEnergy A4 LED Light Pad for Tracing and Drawing',
  asin: 'B07H7FLJX1',
  image: '/images/affiliate/light-pad.webp',
  benefit: 'Ultra-thin USB light board that makes tracing and copying drawings easy.',
  price: '$19.98',
  rating: '4.5 (25,797 ratings)',
};
PRODUCTS.watercolor = {
  id: 'watercolor',
  name: 'ARTISTRO 50-Color Watercolor Paint Set with Palette and Brush Pens',
  asin: 'B0GZY7XXZ9',
  image: '/images/affiliate/watercolor-set.webp',
  benefit: '50 vivid colours in a portable metal tin with brushes and mixing palette.',
  price: '$16.97',
  rating: '4.7 (12,065 ratings)',
};
PRODUCTS.crayola100 = {
  id: 'crayola100',
  name: 'Crayola Colored Pencils, 100 Count',
  asin: 'B07MM2T4S8',
  image: '/images/affiliate/crayola-100-pencils.webp',
  benefit: '100 pre-sharpened colours, a big rainbow set for colouring every drawing.',
  rating: '4.7 stars',
};

// "Shop This" slider near the top of the tutorial (after materials)
export const SHOP_THIS_TOP = [
  PRODUCTS.caliartKit,
  PRODUCTS.dluckySet,
  PRODUCTS.castle100,
  PRODUCTS.artCase,
  PRODUCTS.prismacolor,
  PRODUCTS.drawBook,
];

// "Shop This" slider midway through the steps
export const SHOP_THIS_MIDSTEP = [
  PRODUCTS.lightPad,
  PRODUCTS.watercolor,
  PRODUCTS.crayola100,
  PRODUCTS.fuxiSketchbook,
  PRODUCTS.tonedPad,
  PRODUCTS.crayolaTwistables,
];

// Sidebar picks (sticky card on tutorial pages) — higher-value kits first
export const SIDEBAR_PRODUCTS = [PRODUCTS.prinaKit, PRODUCTS.castle72, PRODUCTS.sketchbook];

// Mid-scroll picks (after the steps, before the final drawing)
export const MID_PRODUCTS = [PRODUCTS.crayons, PRODUCTS.ohuhuMarkers, PRODUCTS.workbook];

// Homepage sections: 4 sections, every product different, no repeats.
// 1 below Popular guides, 2 middle of the homepage, 3 sidebar rail beside
// Latest tutorials, 4 above the footer. Together they use the full
// 18-product imaged pool exactly once.
export const HOME_SHOP_POPULAR = [
  PRODUCTS.caliartKit,
  PRODUCTS.castle72,
  PRODUCTS.artCase,
  PRODUCTS.prismacolor,
  PRODUCTS.drawBook,
];
export const HOME_SHOP_MIDDLE = [
  PRODUCTS.dluckySet,
  PRODUCTS.ohuhuMarkers,
  PRODUCTS.crayons,
  PRODUCTS.workbook,
  PRODUCTS.lightPad,
];
export const HOME_SHOP_SIDEBAR = [PRODUCTS.prinaKit, PRODUCTS.castle100];
export const HOME_SHOP_FOOTER = [
  PRODUCTS.sketchbook,
  PRODUCTS.fuxiSketchbook,
  PRODUCTS.tonedPad,
  PRODUCTS.crayolaTwistables,
  PRODUCTS.crayola100,
  PRODUCTS.watercolor,
];

// Tutorial rotation: rotate the 18-product imaged pool by a slug hash so
// different tutorials show different products, then slice it into disjoint
// sections (top slider 6, mid-steps slider 6, sidebar 3, after-steps 3).
// No product repeats across sections on the same page.
const ROTATION_POOL = [
  PRODUCTS.caliartKit,
  PRODUCTS.crayons,
  PRODUCTS.prinaKit,
  PRODUCTS.lightPad,
  PRODUCTS.artCase,
  PRODUCTS.sketchbook,
  PRODUCTS.castle100,
  PRODUCTS.crayolaTwistables,
  PRODUCTS.dluckySet,
  PRODUCTS.workbook,
  PRODUCTS.castle72,
  PRODUCTS.fuxiSketchbook,
  PRODUCTS.ohuhuMarkers,
  PRODUCTS.tonedPad,
  PRODUCTS.prismacolor,
  PRODUCTS.watercolor,
  PRODUCTS.drawBook,
  PRODUCTS.crayola100,
];

export interface TutorialProductSections {
  top: AffiliateProduct[];
  midStep: AffiliateProduct[];
  sidebar: AffiliateProduct[];
  afterSteps: AffiliateProduct[];
  shownIds: Set<string>;
}

export function productsForTutorial(slug: string): TutorialProductSections {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  const offset = hash % ROTATION_POOL.length;
  const rotated = [...ROTATION_POOL.slice(offset), ...ROTATION_POOL.slice(0, offset)];
  const sections = {
    top: rotated.slice(0, 6),
    midStep: rotated.slice(6, 12),
    sidebar: rotated.slice(12, 15),
    afterSteps: rotated.slice(15, 18),
  };
  return { ...sections, shownIds: new Set(rotated.map((p) => p.id)) };
}

// Match a materials-list item to a product, if one fits. Products already
// shown in a card section on the same page are skipped so nothing repeats.
export function productForMaterial(
  item: string,
  shownIds?: Set<string>,
): AffiliateProduct | undefined {
  const text = item.toLowerCase();
  let product: AffiliateProduct | undefined;
  if (text.includes('colored pencil') || text.includes('colour')) product = PRODUCTS.crayolaTwistables;
  else if (text.includes('pencil')) product = PRODUCTS.graphiteSet;
  else if (text.includes('fineliner') || text.includes('marker') || /\bpen\b/.test(text)) product = PRODUCTS.micronPens;
  else if (text.includes('eraser')) product = PRODUCTS.eraser;
  else if (text.includes('sharpener')) product = PRODUCTS.sharpener;
  else if (text.includes('paper') || text.includes('sketchbook') || text.includes('pad')) product = PRODUCTS.sketchbook;
  if (product && shownIds?.has(product.id)) return undefined;
  return product;
}
