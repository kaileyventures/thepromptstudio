// data/festivals.js - 23 festival presets, religion-scoped.
// 23 festival presets. Religion scoping is strict:
// Sikh presets never get diya, dhoop, ghanti or ghat imagery.
// Hindu ritual props stay inside Hindu presets only.
const sikh = (id,name)=>({ id, name, group:'Punjab', religion:'sikh',
  look:'golden-temple', background:'Golden Temple sarovar edge', surface:'Marble slab',
  props:['Marigold flowers','Silk cloth'], keepOut:['No diya or oil lamp','No temple ghat'],
  scene:'gurdwara sarovar and white marble, calm and respectful, no diyas, no lamps, no ghats' });
const hindu = (id,name,scene)=>({ id, name, group:'All India', religion:'hindu',
  look:'royal-festive', background:'Festive silk drape', surface:'Brass tray',
  props:['Brass diya','Dhoop sticks','Ghanti bell','Marigold flowers'], keepOut:[],
  scene: scene || 'festive Hindu celebration table with diya, dhoop and marigold' });
const punjab = (id,name,scene)=>({ id, name, group:'Punjab', religion:'punjabi',
  look:'bright-daylight', background:'Terrace morning sky', surface:'Cotton tablecloth',
  props:['Marigold flowers','String lights'], keepOut:[],
  scene });

export const festivals = [
  sikh('guru-nanak-jayanti','Guru Nanak Jayanti'),
  sikh('guru-gobind-singh-jayanti','Guru Gobind Singh Jayanti'),
  sikh('hola-mohalla','Hola Mohalla'),
  sikh('jor-mela','Jor Mela'),
  sikh('shaheedi-diwas','Shaheedi Diwas'),
  sikh('vaisakhi','Vaisakhi'),
  punjab('lohri','Lohri','winter bonfire evening, peanuts, rewri and popcorn, warm fire light, no diya ritual setup'),
  punjab('maghi','Maghi','winter morning, khichdi serving, soft cold light'),
  punjab('teej','Teej','monsoon green, swings, mehndi colours, festive sweets'),
  punjab('karwa-chauth','Karwa Chauth','evening festive table, thali and sieve, moonlight mood'),
  punjab('baisakhi-harvest','Harvest Season','golden wheat field edge, harvest celebration, bright sun'),
  hindu('diwali','Diwali','Diwali night, rows of lit diyas, string lights, sweets and dry fruits'),
  hindu('holi','Holi','Holi colour celebration, bold gulal colours in the air, joyful and bright, product kept clean and readable'),
  hindu('raksha-bandhan','Raksha Bandhan','rakhi thali, sweets, sibling celebration table'),
  hindu('janmashtami','Janmashtami','Krishna janmashtami decoration, peacock feather colours, makhan handi'),
  hindu('navratri','Navratri','Navratri garba colours, festive thali, marigold and lights'),
  hindu('dussehra','Dussehra','Dussehra festive table, marigold, sweets, victory celebration mood'),
  hindu('ganesh-chaturthi','Ganesh Chaturthi','Ganesh festival decoration, modak sweets, marigold'),
  hindu('onam','Onam','Onam sadhya banana leaf serving, pookalam flower rangoli'),
  hindu('pongal','Pongal','Pongal harvest pot, sugarcane, banana leaf serving'),
  {...hindu('eid','Eid','Eid celebration table, dates, sheer khurma, crescent decoration, respectful and warm'), religion:'muslim', props:['String lights','Silk cloth'] },
  {...hindu('christmas','Christmas','Christmas table, pine, red and gold decoration, cake serving'), religion:'christian', props:['String lights'] },
  {...hindu('new-year','New Year','New Year celebration table, confetti, party serving setup'), religion:'secular', props:['String lights'] },
];
// Eid and Christmas keep their own scene text above; ritual props are
// stripped for non-Hindu presets in festival.js before anything is dealt.
