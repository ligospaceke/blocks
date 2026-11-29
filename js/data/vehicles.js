// capacity = how many stones (blocks) or bricks one trip carries. Sand, ballast and foundation stone are counted in loads (one load per trip). SAMPLE numbers: replace with real figures.
export const vehicles = [
  { id: 'faw', name: 'FAW tipper', role: 'Bulk sand and large block orders', blurb: 'Our heavy hauler for full loads to building sites.', capacity: { blocks: 800, bricks: 2000 }, image: 'assets/images/faw-tipper.jpg', alt: 'Tipper truck raising its body to tip blocks' },
  { id: 'fuso', name: 'Mitsubishi Fuso canter', role: 'Smaller orders and tighter access', blurb: 'A lighter truck for narrow roads and smaller jobs.', capacity: { blocks: 300, bricks: 800 }, image: 'assets/images/fuso-canter.jpg', alt: 'Canter truck loaded with stacked blocks' },
];
// fee = KES per trip, set from the admin panel. null means confirmed on WhatsApp.
export const zones = [
  { id: 'kimana', name: 'Kimana', fee: null },
  { id: 'rombo', name: 'Rombo', fee: null },
  { id: 'loitokitok', name: 'Loitokitok', fee: null },
  { id: 'entonet', name: 'Entonet', fee: null },
  { id: 'other', name: 'Another nearby area', fee: null },
];
