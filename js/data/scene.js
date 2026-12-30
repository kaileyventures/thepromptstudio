// data/scene.js - background, surface, lighting, colour, composition, shadow.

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

export const colours = ['True colour','Warm grade','Cool grade','High saturation','Muted pastel','Rich festive'];

export const compositions = ['Centre hero','Rule of thirds','Stacked group','Diagonal line','Grid catalogue','In-hand scale'];

export const shadows = ['Soft natural shadow','Long evening shadow','No shadow, clean cut-out','Window frame shadow'];
