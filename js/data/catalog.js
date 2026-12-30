// Catalog data. Plain lists on purpose: easy to extend, no build step.
export const designs = [
  { id:'clean-studio', name:'Clean Studio', note:'Plain backdrop, product first' },
  { id:'kitchen-counter', name:'Kitchen Counter', note:'Home kitchen, daily use' },
  { id:'dhaba-table', name:'Dhaba Table', note:'Steel thali, chai, street food' },
  { id:'godown-stack', name:'Godown Stack', note:'Cartons and bulk quantity' },
  { id:'cafe-shelf', name:'Cafe Shelf', note:'Cafe counter, morning light' },
  { id:'festive-table', name:'Festive Table', note:'Celebration serving setup' },
  { id:'eco-leaf', name:'Eco Leaf', note:'Paper, leaf, natural light' },
  { id:'water-hero', name:'Water Hero', note:'Chilled bottle, condensation' },
];
export const looks = [
  { id:'bright-daylight', name:'Bright Daylight', mood:'clean white daylight, true colours' },
  { id:'warm-home', name:'Warm Home', mood:'warm evening home light' },
  { id:'golden-temple', name:'Golden Temple Glow', mood:'sarovar reflection, white marble, calm gold light' },
  { id:'royal-festive', name:'Royal Festive', mood:'deep festive tones, brass and silk' },
  { id:'pastel-pop', name:'Pastel Pop', mood:'soft pastel backdrop, playful contrast' },
  { id:'rustic-wood', name:'Rustic Wood', mood:'old wood, earthy tones' },
  { id:'monsoon-fresh', name:'Monsoon Fresh', mood:'cool green-grey monsoon light' },
  { id:'night-market', name:'Night Market', mood:'string lights, night bazaar glow' },
];
export const backgrounds = [
  'Plain studio backdrop','Home kitchen counter','Dhaba steel table','Warehouse carton wall',
  'Cafe wooden shelf','Marble serving table','Leaf and paper flat-lay','Fridge door with chilled bottles',
  'Golden Temple sarovar edge','White marble courtyard','Festive silk drape','Pastel colour wall',
  'Rustic wooden planks','Window with monsoon rain','Night market string lights','Halwai shop counter',
  'Wedding catering table','Birthday party table','Office pantry shelf','Terrace morning sky',
].map((name,i)=>({ id:'bg-'+i, name }));
export const surfaces = [
  'White matte surface','Steel thali','Wooden board','Marble slab','Carton top','Banana leaf',
  'Brass tray','Silk cloth','Paper sheet','Glass counter','Stone slab','Cotton tablecloth',
].map((name,i)=>({ id:'sf-'+i, name }));
export const lighting = ['Soft window light','Bright daylight','Golden hour','Overhead softbox','Evening warm lamp','String lights','Shade, no harsh shadow'];
export const angles = ['Eye level','45 degree','Top-down flat lay','Low angle hero','Close-up detail','Wide scene'];
export const lenses = ['24mm wide','35mm natural','50mm standard','85mm product portrait','100mm macro'];
export const apertures = ['f/2.8','f/4','f/5.6','f/8','f/11'];
export const isos = ['ISO 100','ISO 200','ISO 400','ISO 800'];
export const colours = ['True colour','Warm grade','Cool grade','High saturation','Muted pastel','Rich festive'];
export const compositions = ['Centre hero','Rule of thirds','Stacked group','Diagonal line','Grid catalogue','In-hand scale'];
export const shadows = ['Soft natural shadow','Long evening shadow','No shadow, clean cut-out','Window frame shadow'];
export const sizes = ['4:5 post 1408x1760','1:1 square 1080x1080','9:16 reel 1080x1920','16:9 wide'];
export const shotTypes = ['Single product','Pack of products','Serving scene','Bulk quantity','Lifestyle use'];
export const packOptions = ['Single piece','Pack of 10','Pack of 25','Pack of 50','Pack of 100','Full carton'];
export const servingOptions = ['Empty, clean','Vegetarian Indian food served','Chai served','Water served','Sweets served'];
export const ideas = ['New launch','Bulk order push','Festival serving','Daily use','Cafe supply','Catering supply','Eco choice','Price value'];
export const propsList = ['Marigold flowers','Steel glass of chai','Banana leaf','Brass diya','Dhoop sticks','Ghanti bell','Silk cloth','String lights','Fresh coriander','Lemon wedges','Carton box','Price tag blank'];
export const keepOutList = ['No people','No hands','No text in image','No logo change','No meat or egg','No alcohol','No extra products'];
