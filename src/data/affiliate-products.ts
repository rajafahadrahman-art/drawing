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
    benefit: 'No sharpening needed, twist up and colour. Great for kids.',
    price: '$14.30',
    rating: '4.7 (28,921 ratings)',
  },
  prismacolor: {
    id: 'prismacolor',
    name: 'Prismacolor Premier Colored Pencils, 24 Count',
    asin: 'B00006IEEU',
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
    benefit: '600 cute things to draw, a favourite beginner drawing book.',
  },
  artCase: {
    id: 'artCase',
    name: 'Crayola Inspiration Art Case, 140 Pieces',
    asin: 'B00CI6J5JQ',
    benefit: 'Crayons, markers, pencils and paper in one carry case.',
    price: '$26.99',
    rating: '4.8 stars',
  },
  tonedPad: {
    id: 'tonedPad',
    name: 'Strathmore 400 Series Toned Tan Sketch Pad 9" x 12"',
    asin: 'B008D2TU76',
    benefit: 'Warm tan paper that makes white highlights pop.',
    price: '$11.61',
  },
  fuxiSketchbook: {
    id: 'fuxiSketchbook',
    name: 'Fuxi 9" x 12" Sketch Book, 100 Sheets, Spiral Bound',
    asin: 'B08TLK1ZSV',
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

// Sidebar picks (sticky card on tutorial pages) — higher-value kits first
export const SIDEBAR_PRODUCTS = [PRODUCTS.prinaKit, PRODUCTS.castle72, PRODUCTS.sketchbook];

// Mid-scroll picks (after the steps, before the final drawing)
export const MID_PRODUCTS = [PRODUCTS.crayons, PRODUCTS.ohuhuMarkers, PRODUCTS.workbook];

// Match a materials-list item to a product, if one fits.
export function productForMaterial(item: string): AffiliateProduct | undefined {
  const text = item.toLowerCase();
  if (text.includes('colored pencil') || text.includes('colour')) return PRODUCTS.crayolaTwistables;
  if (text.includes('pencil')) return PRODUCTS.graphiteSet;
  if (text.includes('fineliner') || text.includes('marker') || /\bpen\b/.test(text)) return PRODUCTS.micronPens;
  if (text.includes('eraser')) return PRODUCTS.eraser;
  if (text.includes('sharpener')) return PRODUCTS.sharpener;
  if (text.includes('paper') || text.includes('sketchbook') || text.includes('pad')) return PRODUCTS.sketchbook;
  return undefined;
}
