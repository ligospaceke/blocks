// Names, specs and photos live here. Prices are managed from admin.html (stored in data/prices.json).
// image: the photo shown on the product card. Mawe ya 7 has none yet, so it shows the brand tile.
// Until a price is set, the site tells customers to contact you for it.
export const categories = [
  { id: 'blocks', label: 'Blocks' },
  { id: 'bricks', label: 'Bricks' },
  { id: 'sand', label: 'Sand and ballast' },
];
export const products = [
  { id: 'mawe-9', category: 'blocks', name: 'Mawe ya 9', spec: '9 inch building stone', use: 'Walling', unit: 'piece', price: null, available: true, image: 'assets/images/mawe-9.jpg' },
  { id: 'mawe-7', category: 'blocks', name: 'Mawe ya 7', spec: '7 inch building stone', use: 'Walling', unit: 'piece', price: null, available: true, image: null },
  { id: 'mawe-5', category: 'blocks', name: 'Mawe ya 5', spec: '5 inch building stone', use: 'Walling', unit: 'piece', price: null, available: true, image: 'assets/images/mawe-5.jpg' },
  { id: 'brick-machine', category: 'bricks', name: 'Machine-cut bricks', spec: 'Cut and shaped by machine', use: 'Walling', unit: 'piece', price: null, available: true, image: 'assets/images/machine-1.jpg' },
  { id: 'brick-cast', category: 'bricks', name: 'Cast bricks', spec: 'Cast in moulds', use: 'Walling', unit: 'piece', price: null, available: true, image: 'assets/images/block-wall.jpg' },
  { id: 'brick-other', category: 'bricks', name: 'Other bricks', spec: 'Tell us the type and size you need', use: 'On request', unit: 'piece', price: null, available: true, image: 'assets/images/bricks-red.jpg' },
  { id: 'sand-river', category: 'sand', name: 'River sand', spec: 'Sold by the truck load', use: 'Building and concrete work', unit: 'load', price: null, available: true, image: 'assets/images/sand-heaps.jpg' },
  { id: 'ballast', category: 'sand', name: 'Ballast', spec: 'Sold by the truck load', use: 'Concrete and base work', unit: 'load', price: null, available: true, image: 'assets/images/ballast-1.jpg' },
];
export const byId = Object.fromEntries(products.map((p) => [p.id, p]));
export const formatPrice = (p) => (p == null ? 'Contact us for the price' : `KES ${p.toLocaleString('en-KE')}`);
export const priceLine = (p) => (p.price == null ? 'Contact us for the price' : `${formatPrice(p.price)} per ${p.unit}`);
// How much one tap of + adds: single loads for sand and stone by the truck, bigger steps for pieces.
export const stepFor = (p) => (p.unit === 'load' ? 1 : p.category === 'bricks' ? 100 : 50);
