/* Petron Collectibles — limited cars showcase and printable order system */

const CARS = [
  { id: '01', name: 'Aventador LP700-4 Roadster', brand: 'Lamborghini', family: 'Aventador', color: 'Orange', scale: '1:24', image: 'assets/cars/01-aventador-roadster-orange.jpg', desc: 'Open-top V12 flagship in vivid orange, presented in the black and red Patton display box.' },
  { id: '02', name: 'Audi R8 LMS', brand: 'Audi', family: 'R8 LMS', color: 'White', scale: '1:24', image: 'assets/cars/02-audi-r8-lms-white.jpg', desc: 'White racing Audi R8 LMS with bold red and black graphics, a low splitter and a rear wing.' },
  { id: '03', name: 'Audi R8 LMS', brand: 'Audi', family: 'R8 LMS', color: 'Black', scale: '1:24', image: 'assets/cars/03-audi-r8-lms-black.jpg', desc: 'Stealth black Audi R8 LMS race car with red accent details and a fixed rear wing.' },
  { id: '04', name: 'BMW M4', brand: 'BMW', family: 'M4', color: 'Yellow', scale: '1:24', image: 'assets/cars/04-bmw-m4-yellow.jpg', desc: 'Bright yellow BMW M4 racer from the Blaze R30 series, complete with a large rear wing.' },
  { id: '05', name: 'BMW M6 GT3', brand: 'BMW', family: 'M6 GT3', color: 'Blue', scale: '1:24', image: 'assets/cars/05-bmw-m6-gt3-blue.jpg', desc: 'Blue BMW M6 GT3 with a white number panel, racing stripes and an aggressive aero kit.' },
  { id: '06', name: 'BMW CSL Hommage R', brand: 'BMW', family: 'CSL Hommage', color: 'White', scale: '1:24', image: 'assets/cars/06-bmw-csl-hommage-white.jpg', desc: 'White BMW CSL Hommage R concept with gold-style wheels and classic motorsport stripes.' },
  { id: '07', name: 'Petron Heritage Coupe', brand: 'Petron', family: 'Heritage', color: 'Silver', scale: 'Promo', image: 'assets/cars/07-petron-heritage-coupe-silver.jpg', desc: 'Silver classic coupe from the Petron heritage series, shown against a service-station backdrop.' },
  { id: '08', name: 'Petron Classic Roadster', brand: 'Petron', family: 'Heritage', color: 'Silver', scale: 'Promo', image: 'assets/cars/08-petron-classic-roadster-silver.jpg', desc: 'Silver open-top Petron roadster with whitewall-style wheels and detailed vintage bodywork.' },
  { id: '09', name: 'Petron Vintage Cruiser', brand: 'Petron', family: 'Heritage', color: 'Silver / Black', scale: 'Promo', image: 'assets/cars/09-petron-vintage-cruiser-silver.jpg', desc: 'Petron vintage cruiser with a glossy silver body, dark cabin framing and period graphics.' },
  { id: '10', name: 'Huayra', brand: 'Pagani', family: 'Huayra', color: 'Orange', scale: '1:32', image: 'assets/cars/10-huayra-orange.jpg', desc: 'Orange Huayra supercar with a sleek low profile in the blue collector window box.' },
  { id: '11', name: 'Zonda R', brand: 'Pagani', family: 'Zonda', color: 'Purple', scale: '1:32', image: 'assets/cars/11-zonda-r-purple.jpg', desc: 'Purple Zonda R track-focused supercar with the scripted blue-series display strip.' },
  { id: '12', name: 'Aventador S', brand: 'Lamborghini', family: 'Aventador', color: 'Orange', scale: '1:32', image: 'assets/cars/12-aventador-s-orange.jpg', desc: 'Lamborghini Aventador S in fiery orange on the black display card with a gold badge.' },
  { id: '13', name: 'Huayra', brand: 'Pagani', family: 'Huayra', color: 'Yellow', scale: '1:32', image: 'assets/cars/13-huayra-yellow.jpg', desc: 'Sunflower yellow Huayra with a clean coupe silhouette and dark alloy wheels.' },
  { id: '14', name: 'Huayra', brand: 'Pagani', family: 'Huayra', color: 'Red', scale: '1:32', image: 'assets/cars/14-huayra-red.jpg', desc: 'Racing red Huayra coupe with a crisp profile and the signature Huayra script.' },
  { id: '15', name: 'Huayra', brand: 'Pagani', family: 'Huayra', color: 'White', scale: '1:32', image: 'assets/cars/15-huayra-white.jpg', desc: 'Clean white Huayra coupe with tinted glass and a refined, minimal presentation.' },
  { id: '16', name: 'Huayra (2)', brand: 'Pagani', family: 'Huayra', color: 'White', scale: '1:32', image: 'assets/cars/16-huayra-white-2.jpg', desc: 'Second white Huayra in the collection — ideal for a matched pair or gift.' },
  { id: '17', name: 'Huayra (2)', brand: 'Pagani', family: 'Huayra', color: 'Red', scale: '1:32', image: 'assets/cars/17-huayra-red-2.jpg', desc: 'Second red Huayra, same striking colour and styling with its own box.' },
  { id: '18', name: 'Petron Heritage Coupe (2)', brand: 'Petron', family: 'Heritage', color: 'Silver', scale: 'Promo', image: 'assets/cars/18-petron-heritage-coupe-silver-r.jpg', desc: 'Silver Petron heritage coupe from the right-hand display stack.' },
  { id: '19', name: 'Petron Classic Roadster (2)', brand: 'Petron', family: 'Heritage', color: 'Silver', scale: 'Promo', image: 'assets/cars/19-petron-classic-roadster-silver-r.jpg', desc: 'Silver Petron classic roadster with polished wheels and a compact vintage shape.' },
  { id: '20', name: 'Huayra', brand: 'Pagani', family: 'Huayra', color: 'White', scale: '1:32', image: 'assets/cars/20-huayra-white-r.jpg', desc: 'White Huayra coupe from the top of the right-hand column.' },
  { id: '21', name: 'Aventador S', brand: 'Lamborghini', family: 'Aventador', color: 'Black', scale: '1:32', image: 'assets/cars/21-aventador-s-black.jpg', desc: 'Black Lamborghini Aventador S with the gold shield and a dark presentation card.' },
  { id: '22', name: 'Huayra (2)', brand: 'Pagani', family: 'Huayra', color: 'White', scale: '1:32', image: 'assets/cars/22-huayra-white-2-r.jpg', desc: 'Additional white Huayra in the right-hand run of blue collector boxes.' },
  { id: '23', name: 'Huayra', brand: 'Pagani', family: 'Huayra', color: 'Yellow', scale: '1:32', image: 'assets/cars/23-huayra-yellow-r.jpg', desc: 'Yellow Huayra coupe mirrored in the right-hand stack with matching blue packaging.' },
  { id: '24', name: 'Zonda R', brand: 'Pagani', family: 'Zonda', color: 'Purple', scale: '1:32', image: 'assets/cars/24-zonda-r-purple-r.jpg', desc: 'Purple Zonda R from the right column, with the Zonda script on the blue strip.' },
  { id: '25', name: 'Huayra', brand: 'Pagani', family: 'Huayra', color: 'Red', scale: '1:32', image: 'assets/cars/25-huayra-red-r.jpg', desc: 'Red Huayra coupe in the right-hand stack with dark wheels and glossy finish.' },
  { id: '26', name: 'Huayra (2)', brand: 'Pagani', family: 'Huayra', color: 'Red', scale: '1:32', image: 'assets/cars/26-huayra-red-2-r.jpg', desc: 'Second red Huayra in the right column, ready to complete a matching set.' },
  { id: '27', name: 'Aventador S', brand: 'Lamborghini', family: 'Aventador', color: 'Dark Gray', scale: '1:32', image: 'assets/cars/27-aventador-s-gray.jpg', desc: 'Dark graphite Lamborghini Aventador S with gold shield branding on a black card.' },
  { id: '28', name: 'Zonda R (2)', brand: 'Pagani', family: 'Zonda', color: 'Purple', scale: '1:32', image: 'assets/cars/28-zonda-r-purple-2-r.jpg', desc: 'Second purple Zonda R in the right column, with a low, aggressive track profile.' },
  { id: '29', name: 'Ford GT', brand: 'Ford', family: 'GT', color: 'Red', scale: '1:32', image: 'assets/cars/29-ford-gt-red.jpg', desc: 'Red Ford roadster in a black box with the Ford oval and GT script along the base.' }
];

/* Clean 2D artwork + naming corrections from the higher-resolution reference photos.
   These overrides are applied before the gallery renders, so the box photo assets
   remain as a fallback but the cards show tight, car-only 2D images. */
const C2 = 'assets/cars2d_clean/';
const CORRECTIONS = {
  '01': { name: 'Aventador LP700-4 Roadster', brand: 'Lamborghini', color: 'Orange', scale: '1:24', image: C2 + 'aventador-roadster-orange.jpg', desc: 'Open-top V12 flagship in vivid orange, from the Patton 1:24 display box.' },
  '02': { name: 'Audi R8 LMS', brand: 'Audi', color: 'White', scale: '1:24', image: C2 + 'audi-r8-lms-white.jpg', desc: 'White Audi R8 LMS race car with red and black graphics and a rear wing.' },
  '03': { name: 'Audi R8 LMS', brand: 'Audi', color: 'Black', scale: '1:24', image: C2 + 'audi-r8-lms-black.jpg', desc: 'Black Audi R8 LMS race car with red accents and a fixed rear wing.' },
  '04': { name: 'BMW M4', brand: 'BMW', color: 'Yellow', scale: '1:24', image: C2 + 'bmw-m4-yellow.jpg', desc: 'Yellow BMW M4 racer from the Blaze 100 series with a large rear wing.' },
  '05': { name: 'BMW M6 GT3', brand: 'BMW', color: 'Blue', scale: '1:24', image: C2 + 'bmw-m6-gt3-blue.jpg', desc: 'Blue BMW M6 GT3 with white number 5 graphics and a race aero kit.' },
  '06': { name: 'CSL Hommage R', brand: 'BMW', color: 'White', scale: '1:24', image: C2 + 'bmw-csl-hommage-r-white.jpg', desc: 'White BMW CSL Hommage R concept with gold wheels and number 25 marking.' },
  '07': { name: '918 Spyder', brand: 'Porsche', color: 'Silver', scale: '1:32', image: C2 + 'porsche-918-spyder-silver-key.jpg', desc: 'Silver Porsche 918 Spyder hybrid hypercar with its Porsche key fob.' },
  '08': { name: '918 Spyder (2)', brand: 'Porsche', color: 'Silver', scale: '1:32', image: C2 + 'porsche-918-spyder-silver.jpg', desc: 'Second silver Porsche 918 Spyder in the collection.' },
  '09': { name: 'Vintage Cruiser', brand: 'Petron', color: 'Silver', scale: 'Promo', image: C2 + 'petron-vintage-silver.jpg', desc: 'Silver vintage roadster from the Petron heritage series.' },
  '10': { name: 'Aventador S', brand: 'Lamborghini', color: 'Orange', scale: '1:32', image: C2 + 'aventador-s-orange.jpg', desc: 'Lamborghini Aventador S in fiery orange on the black display card.' },
  '11': { name: 'Aventador', brand: 'Lamborghini', color: 'Purple', scale: '1:32', image: C2 + 'aventador-purple.jpg', desc: 'Purple Lamborghini Aventador in the blue collector box.' },
  '12': { name: 'Aventador S', brand: 'Lamborghini', color: 'Black', scale: '1:32', image: C2 + 'zonda-revolucion-black.jpg', desc: 'Dark Lamborghini Aventador S with the gold shield and black presentation card.' },
  '13': { name: 'Huayra', brand: 'Pagani', color: 'White', scale: '1:32', image: C2 + 'huayra-bc-white.jpg', desc: 'White Pagani Huayra with sharp black details and a low silhouette.' },
  '14': { name: 'Huayra', brand: 'Pagani', color: 'Yellow', scale: '1:32', image: C2 + 'huayra-yellow.jpg', desc: 'Sunflower yellow Pagani Huayra in the blue collector window box.' },
  '15': { name: 'Huayra', brand: 'Pagani', color: 'Red', scale: '1:32', image: C2 + 'huayra-bc-white.jpg', desc: 'Red Pagani Huayra with a sleek coupe profile and dark alloy wheels.' },
  '16': { name: 'Huayra (2)', brand: 'Pagani', color: 'White', scale: '1:32', image: C2 + 'huayra-bc-white.jpg', desc: 'Second white Pagani Huayra, ideal for a matched pair.' },
  '17': { name: 'Huayra (2)', brand: 'Pagani', color: 'Red', scale: '1:32', image: C2 + 'huayra-bc-white.jpg', desc: 'Second red Pagani Huayra with its own box.' },
  '18': { name: '918 Spyder (3)', brand: 'Porsche', color: 'Silver', scale: '1:32', image: C2 + 'porsche-918-spyder-silver.jpg', desc: 'Third silver Porsche 918 Spyder reference in the display stack.' },
  '19': { name: 'Vintage Cruiser (2)', brand: 'Petron', color: 'Silver', scale: 'Promo', image: C2 + 'petron-vintage-silver.jpg', desc: 'Second Petron vintage roadster in the collection.' },
  '20': { name: 'Huayra BC', brand: 'Pagani', color: 'White', scale: '1:32', image: C2 + 'huayra-bc-white.jpg', desc: 'White Pagani Huayra BC with the scripted blue-series display strip.' },
  '21': { name: 'Aventador S', brand: 'Lamborghini', color: 'Dark Gray', scale: '1:32', image: C2 + 'zonda-revolucion-black.jpg', desc: 'Dark graphite Lamborghini Aventador S with gold shield branding.' },
  '22': { name: 'Huayra', brand: 'Pagani', color: 'Yellow', scale: '1:32', image: C2 + 'huayra-yellow.jpg', desc: 'Yellow Pagani Huayra mirrored in the right-hand stack.' },
  '23': { name: 'Zonda Revolucion', brand: 'Pagani', color: 'Purple', scale: '1:32', image: C2 + 'aventador-purple.jpg', desc: 'Purple Pagani Zonda Revolucion with the scripted blue-series box.' },
  '24': { name: 'Zonda Revolucion', brand: 'Pagani', color: 'Black', scale: '1:32', image: C2 + 'zonda-revolucion-black.jpg', desc: 'Black Pagani Zonda Revolucion with an aggressive rear wing.' },
  '25': { name: 'Huayra BC', brand: 'Pagani', color: 'Red', scale: '1:32', image: C2 + 'huayra-bc-white.jpg', desc: 'Red Pagani Huayra BC in the right-hand column.' },
  '26': { name: 'Huayra', brand: 'Pagani', color: 'Red', scale: '1:32', image: C2 + 'huayra-bc-white.jpg', desc: 'Second red Pagani Huayra in the right-hand stack.' },
  '27': { name: 'Aventador S', brand: 'Lamborghini', color: 'Gray', scale: '1:32', image: C2 + 'zonda-revolucion-black.jpg', desc: 'Graphite Lamborghini Aventador S on a black presentation card.' },
  '28': { name: 'Zonda Revolucion', brand: 'Pagani', color: 'Purple', scale: '1:32', image: C2 + 'aventador-purple.jpg', desc: 'Second purple Pagani Zonda Revolucion in the collection.' },
  '29': { name: 'Zonda Revolucion', brand: 'Pagani', color: 'Red', scale: '1:32', image: C2 + 'huayra-bc-white.jpg', desc: 'Red Pagani Zonda Revolucion in the blue collector box.' }
};
CARS.forEach(c => Object.assign(c, CORRECTIONS[c.id] || {}));
CARS.push(
  { id: '30', name: 'Carrera GT', brand: 'Porsche', family: 'Carrera GT', color: 'Red', scale: '1:24', image: C2 + 'porsche-carrera-gt-red.jpg', desc: 'Red Porsche Carrera GT roadster with its mid-engine silhouette and opening doors.' },
  { id: '31', name: 'Ford GT', brand: 'Ford', family: 'GT', color: 'Red', scale: '1:32', image: C2 + 'ford-gt-red.jpg', desc: 'Red Ford GT supercar in the black and silver Petron box.' }
);

/* Keep one entry per unique model + size. Numbered "(2)/(3)" repeats,
   colour variants and BC/standard naming variants of the same casting are
   collapsed into the best-matching photo for that model. */
function normalizedModelName(c) {
  return c.name.replace(/\s*\((?:2|3)\)\s*$/, '').replace(/\s+BC\b/i, '').trim().toLowerCase();
}
function dedupeKey(c) {
  const size = c.scale === '1:24' ? '1:24' : '1:32';
  return `${c.brand.toLowerCase()}|${normalizedModelName(c)}|${size}`;
}
function imageMatchScore(c) {
  const img = String(c.image || '').toLowerCase();
  const tokens = normalizedModelName(c).split(/[^a-z0-9]+/).filter(t => t.length > 2);
  let score = 0;
  tokens.forEach(token => { if (img.includes(token)) score += 10; });
  const colorToken = String(c.color || '').toLowerCase().replace(/\s+/g, '-');
  if (colorToken && img.includes(colorToken)) score += 5;
  return score;
}
const bestByModel = new Map();
CARS.forEach(c => {
  const key = dedupeKey(c);
  const current = bestByModel.get(key);
  if (!current || imageMatchScore(c) > imageMatchScore(current)) bestByModel.set(key, c);
});
CARS.length = 0;
CARS.push(...bestByModel.values());

/* Pricing by display scale. The two Petron promo castings have no stated scale,
   so they are charged at the 1:32 rate and labelled as such. The 918 Spyder keeps
   its own price override below. */
const PRICES = { '1:24': 600, '1:32': 300, Promo: 300 };
/* Cars that are no longer available. Add an id here to mark it out of stock. */
const OUT_OF_STOCK = new Set(['09']);
function isOutOfStock(car) { return OUT_OF_STOCK.has(car.id); }
const SELLER_FB = 'https://www.facebook.com/pangelinopaul';
const SELLER_FB_LABEL = 'facebook.com/pangelinopaul';
function priceOfSize(size) { return PRICES[size] ?? 300; }
function sizeOf(car) { return car.scale === '1:24' ? '1:24' : '1:32'; }
function isLimitedEdition(car) { return sizeOf(car) === '1:24' || /918\s*spyder/i.test(car.name); }
const PRICE_OVERRIDES = { '07': 500 }; // 918 Spyder — deliberately unchanged
function priceOf(car) { return PRICE_OVERRIDES[car.id] ?? priceOfSize(sizeOf(car)); }
function linePrice(line) { return Number.isFinite(Number(line.price)) ? Number(line.price) : priceOf(line.car); }
function money(value) { return '₱' + Number(value).toLocaleString('en-PH'); }

/* Each card is styled after the real packaging in the collection. */
function boxStyle(c) {
  if (c.brand === 'Lamborghini') return c.scale === '1:24' ? 'lambo24' : 'aventador';
  if (c.brand === 'Audi') return 'audi';
  if (c.brand === 'BMW') return c.family === 'M4' ? 'blaze-yellow' : c.family === 'M6 GT3' ? 'blaze-blue' : 'blaze-white';
  if (c.brand === 'Porsche') return 'porsche';
  if (c.brand === 'Petron') return 'petron-vintage';
  if (c.brand === 'Pagani') return /zonda/i.test(c.name) ? 'zonda' : 'huayra';
  if (c.brand === 'Ford') return 'ford';
  return 'default';
}
function boxScript(c) {
  if (c.brand === 'Pagani') return /zonda/i.test(c.name) ? 'Zonda Revolucion' : 'Huayra';
  if (c.brand === 'Lamborghini' && c.scale !== '1:24') return 'Aventador S';
  if (c.brand === 'Porsche') return /carrera/i.test(c.name) ? 'CARRERA GT' : 'PORSCHE 918 SPYDER';
  if (c.brand === 'BMW') return c.family === 'M4' ? 'BMW M4' : c.family === 'M6 GT3' ? 'BMW M6 GT3' : 'BMW CSL HOMMAGE R';
  if (c.brand === 'Audi') return 'AUDI R8 LMS';
  if (c.brand === 'Petron') return 'PETRON HERITAGE';
  if (c.brand === 'Ford') return 'FORD GT';
  return c.name;
}
function brandLogo(brand) {
  const logoFiles = {
    Lamborghini: 'lamborghini',
    BMW: 'bmw',
    Porsche: 'porsche',
    Pagani: 'pagani',
    Petron: 'petron',
    Ford: 'ford'
  };
  if (logoFiles[brand]) {
    return `<img src="assets/logos/${logoFiles[brand]}.png" alt="${escapeHtml(brand)} logo">`;
  }
  if (brand === 'Audi') {
    return `<svg viewBox="0 0 40 24" aria-hidden="true"><circle cx="7" cy="12" r="6"/><circle cx="16" cy="12" r="6"/><circle cx="25" cy="12" r="6"/><circle cx="34" cy="12" r="6"/></svg>`;
  }
  return `<span style="font-size:13px;font-weight:900">${escapeHtml(brand.slice(0, 2).toUpperCase())}</span>`;
}

/* Accurate 3D references researched from Sketchfab/Google.
   Exact models are used for the production cars; the Petron promo castings
   only have period-style references because no exact 3D scan is published. */
const MODELS = {
  aventador_roadster: {
    uid: 'dbd3e2ccdc2748af957c34310163d848',
    title: '2013 Lamborghini Aventador LP700-4 Roadster',
    author: '_shobh19',
    authorUrl: 'https://sketchfab.com/s0h1o9b',
    note: 'Exact model match: LP700-4 Roadster.'
  },
  aventador: {
    uid: '5a31e94aed434f71a756c2780d684367',
    title: 'Lamborghini Aventador LP700-4',
    author: 'Gonzalo Blanco Vázquez',
    authorUrl: 'https://sketchfab.com/gonzalit',
    note: 'Exact model match: Aventador LP700-4 coupé.'
  },
  aventador_s: {
    uid: 'c2ca558099b040ff970012300e100b75',
    title: '2017 Lamborghini Aventador S LP 740-4',
    author: 'Ddiaz Design',
    authorUrl: 'https://sketchfab.com/ddiaz-design',
    note: 'Exact model match: Aventador S.'
  },
  audi_r8_lms: {
    uid: '026a2639ecce4f0ea23f0264bd5cc243',
    title: '2019 Audi R8 LMS GT3',
    author: 'Ddiaz Design',
    authorUrl: 'https://sketchfab.com/ddiaz-design',
    note: 'Exact race-car match: R8 LMS GT3.'
  },
  bmw_m4: {
    uid: '61695f14da8d4821beda6f0e376c2f73',
    title: '2022 BMW M4 GT3',
    author: 'Ddiaz Design',
    authorUrl: 'https://sketchfab.com/ddiaz-design',
    note: 'Closest match to the Blaze R30 M4 race car in the box.'
  },
  bmw_m6: {
    uid: 'fb5d595766974a57868f84890f4425d2',
    title: 'BMW M6 GT3',
    author: 'Alex.Ka',
    authorUrl: 'https://sketchfab.com/Alex.Ka.',
    note: 'Exact model match: M6 GT3.'
  },
  bmw_csl: {
    uid: '5345d37be48c4202b25ba2e2b5a8540e',
    title: 'BMW CSL Hommage R',
    author: 'All-Wide',
    authorUrl: 'https://sketchfab.com/dsm350',
    note: 'Exact concept-car match: CSL Hommage R.'
  },
  huayra_bc: {
    uid: '013a102992cb4dda9035e018b7a6addb',
    title: '2016 Pagani Huayra BC',
    author: 'Ddiaz Design',
    authorUrl: 'https://sketchfab.com/ddiaz-design',
    note: 'Exact model match: Huayra BC.'
  },
  huayra: {
    uid: 'c2d61a9f53a54a229547bb76e4b71e25',
    title: 'Pagani Huayra [Free]',
    author: 'Black Snow',
    authorUrl: 'https://sketchfab.com/BlackSnow02',
    note: 'Exact model match: Pagani Huayra.'
  },
  zonda_r: {
    uid: '6cf8c75a54794fdf895c2d005cbde426',
    title: 'Pagani Zonda R',
    author: 'Govind B Raj',
    authorUrl: 'https://sketchfab.com/Govind_B_Raj',
    note: 'Exact model match: Pagani Zonda R.'
  },
  ford_gt: {
    uid: '7eb9c5aca1e84d428898bf88fa9ab8b7',
    title: '2017 Ford GT',
    author: 'Ddiaz Design',
    authorUrl: 'https://sketchfab.com/ddiaz-design',
    note: 'Exact model match: the modern Ford GT shown in the photo.'
  },
  petron_coupe: {
    uid: 'c0d8abc2848c4ee09b35cead87690e75',
    title: '1930s Vintage Car',
    author: 'Nirmal.Justin',
    authorUrl: 'https://sketchfab.com/Nirmal.Justin',
    note: 'Period-style reference. The exact Petron promo casting has no published 3D model.'
  },
  petron_roadster: {
    uid: '9989feefa82e4fdcb130c23c71f2cfc4',
    title: "1930's Vintage Cabriolet",
    author: 'hastpakes',
    authorUrl: 'https://sketchfab.com/hastpakes',
    note: 'Period-style reference. The exact Petron promo casting has no published 3D model.'
  },
  porsche_918: {
    uid: '9fb9a088d0704a06ba69a8a6de100f10',
    title: 'Porsche 918 Spyder 2015',
    author: 'vecarz',
    authorUrl: 'https://sketchfab.com/heynic',
    note: 'Exact model match: Porsche 918 Spyder.'
  },
  porsche_carrera: {
    uid: 'a43be10ac0174dc0a35984c2d41d4058',
    title: '2004 Porsche Carrera GT',
    author: 'Ddiaz Design',
    authorUrl: 'https://sketchfab.com/ddiaz-design',
    note: 'Exact model match: Porsche Carrera GT.'
  },
  zonda_revolucion: {
    uid: '1ca0266a0a8748a5a6e0cf5170988f15',
    title: '2013 Pagani Zonda Revolucion',
    author: 'Ddiaz Design',
    authorUrl: 'https://sketchfab.com/ddiaz-design',
    note: 'Exact model match: Zonda Revolucion.'
  }
};

const CAR_MODEL_KEYS = {
  '01': 'aventador_roadster',
  '02': 'audi_r8_lms', '03': 'audi_r8_lms',
  '04': 'bmw_m4',
  '05': 'bmw_m6',
  '06': 'bmw_csl',
  '07': 'petron_coupe', '08': 'petron_roadster', '09': 'petron_roadster',
  '10': 'huayra', '11': 'zonda_r', '12': 'aventador_s',
  '13': 'huayra', '14': 'huayra', '15': 'huayra', '16': 'huayra', '17': 'huayra',
  '18': 'petron_coupe', '19': 'petron_roadster',
  '20': 'huayra', '21': 'aventador_s', '22': 'huayra', '23': 'huayra',
  '24': 'zonda_r', '25': 'huayra', '26': 'huayra', '27': 'aventador_s',
  '28': 'zonda_r', '29': 'ford_gt'
};

Object.assign(CAR_MODEL_KEYS, {
  '07': 'porsche_918', '08': 'porsche_918', '09': 'petron_roadster',
  '10': 'aventador_s', '11': 'aventador_s', '12': 'aventador_s',
  '13': 'huayra', '14': 'huayra', '15': 'huayra', '16': 'huayra', '17': 'huayra',
  '18': 'porsche_918', '19': 'petron_roadster',
  '20': 'huayra', '21': 'aventador_s', '22': 'huayra', '23': 'zonda_revolucion',
  '24': 'zonda_revolucion', '25': 'huayra', '26': 'huayra', '27': 'aventador_s',
  '28': 'zonda_revolucion', '29': 'zonda_revolucion',
  '30': 'porsche_carrera', '31': 'ford_gt'
});

/* Match each 3D reference to the car actually shown in the gallery picture.
   The image filename is the source of truth because a few catalogue titles were
   corrected after the photos were captured. */
const PAINT_COLORS = [
  [/aventador-roadster-orange/i, '#ff6b12'],
  [/audi-r8-lms-white/i, '#f5f5f2'],
  [/audi-r8-lms-black/i, '#0d0e11'],
  [/bmw-m4-yellow/i, '#ffc400'],
  [/bmw-m6-gt3-blue/i, '#1e55b5'],
  [/bmw-csl-hommage-r-white/i, '#f2f2ed'],
  [/porsche-918-spyder-silver/i, '#c7cbd0'],
  [/petron-vintage|petron[-_]?vintage/i, '#b8bdc4'],
  [/aventador-s-orange/i, '#ff6a10'],
  [/aventador-purple/i, '#6d2f92'],
  [/zonda[-_]?revolucion-black/i, '#0a0b0d'],
  [/zonda[-_]?revolucion-purple/i, '#6d2f92'],
  [/zonda[-_]?revolucion-red/i, '#c41220'],
  [/zonda-r-purple/i, '#6d2f92'],
  [/huayra-bc-white/i, '#efefea'],
  [/huayra-yellow/i, '#f4c10a'],
  [/huayra-red/i, '#c41220'],
  [/porsche-carrera-gt-red/i, '#c41220'],
  [/aventador-s-black/i, '#0b0c0e'],
  [/aventador-s-gray/i, '#4b4f55'],
  [/ford-gt-red/i, '#9e0d1a']
];
const NAMED_PAINTS = {
  Orange: '#ff6b12', White: '#f4f4f0', Black: '#0b0c0e', Blue: '#1e55b5',
  Yellow: '#ffc400', Purple: '#6d2f92', Silver: '#c7cbd0', 'Silver / Black': '#c7cbd0',
  Gray: '#4b4f55', 'Dark Gray': '#42464b', Red: '#c41220'
};

function paintHexForCar(car) {
  const src = String(car.image || '');
  for (const [pattern, hex] of PAINT_COLORS) if (pattern.test(src)) return hex;
  return NAMED_PAINTS[car.color] || '#c7cbd0';
}
function modelKeyForCar(car) {
  if (!car) return 'aventador_s';
  const image = String(car.image || '');
  const label = `${car.brand || ''} ${car.name || ''}`;
  // The gallery image wins over the catalogue title — several titles were
  // corrected after the photos were captured.
  if (/918[-_]?spyder/i.test(image)) return 'porsche_918';
  if (/carrera[-_]?gt/i.test(image)) return 'porsche_carrera';
  if (/aventador[-_]?roadster/i.test(image)) return 'aventador_roadster';
  if (/aventador[-_]?s\b/i.test(image)) return 'aventador_s';
  if (/aventador/i.test(image)) return 'aventador';
  if (/zonda[-_]?revolucion/i.test(image)) return 'zonda_revolucion';
  if (/zonda[-_]?r\b/i.test(image)) return 'zonda_r';
  if (/huayra[-_]?bc/i.test(image)) return 'huayra_bc';
  if (/huayra/i.test(image)) return 'huayra';
  if (/audi[-_]?r8[-_]?lms/i.test(image)) return 'audi_r8_lms';
  if (/bmw[-_]?m4/i.test(image)) return 'bmw_m4';
  if (/bmw[-_]?m6[-_]?gt3/i.test(image)) return 'bmw_m6';
  if (/bmw[-_]?csl/i.test(image)) return 'bmw_csl';
  if (/ford[-_]?gt/i.test(image)) return 'ford_gt';
  if (/petron[-_]?vintage/i.test(image)) return 'petron_roadster';

  if (/918\s*spyder/i.test(label)) return 'porsche_918';
  if (/carrera\s*gt/i.test(label)) return 'porsche_carrera';
  if (/aventador.*roadster/i.test(label)) return 'aventador_roadster';
  if (/aventador\s*s\b/i.test(label)) return 'aventador_s';
  if (/aventador/i.test(label)) return 'aventador';
  if (/zonda\s*revolucion/i.test(label)) return 'zonda_revolucion';
  if (/zonda\s*r\b/i.test(label)) return 'zonda_r';
  if (/huayra\s*bc/i.test(label)) return 'huayra_bc';
  if (/huayra/i.test(label)) return 'huayra';
  if (/r8\s*lms/i.test(label)) return 'audi_r8_lms';
  if (/m4\b/i.test(label)) return 'bmw_m4';
  if (/m6\s*gt3/i.test(label)) return 'bmw_m6';
  if (/csl/i.test(label)) return 'bmw_csl';
  if (/ford\s*gt/i.test(label)) return 'ford_gt';
  if (/vintage/i.test(label)) return 'petron_roadster';
  return CAR_MODEL_KEYS[car.id] || 'aventador_s';
}
function hexToRgb01(hex) {
  const clean = hex.replace('#', '');
  return [0, 2, 4].map(i => parseInt(clean.slice(i, i + 2), 16) / 255);
}
function applyCarPaint(api, car) {
  const rgb = hexToRgb01(paintHexForCar(car));
  const colorChannels = ['AlbedoPBR', 'DiffusePBR', 'DiffuseColor'];
  api.getMaterialList((err, materials) => {
    if (err || !Array.isArray(materials)) return;
    const scored = materials.map(m => {
      const name = String(m.name || '').toLowerCase();
      let score = 0;
      if (/body|paint|shell|exterior|carbody|carpaint|chassis/i.test(name)) score += 100;
      if (/glass|wind|window|tyre|tire|rubber|wheel|rim|interior|seat|steer|chrome|metal|logo|decal|light|lamp|mirror|grill|carbon|brake|caliper|plate|text/i.test(name)) score -= 90;
      const hasColor = colorChannels.some(key => {
        const ch = m.channels && m.channels[key];
        return ch && ch.enable !== false && Array.isArray(ch.color) && ch.color.length >= 3;
      });
      return { m, score: hasColor ? score + 10 : -1000 };
    }).filter(item => item.score > -100).sort((a, b) => b.score - a.score);
    const namedBody = scored.filter(item => /body|paint|shell|exterior|carbody|carpaint/i.test(String(item.m.name || '').toLowerCase()));
    const targets = (namedBody.length ? namedBody : scored).slice(0, namedBody.length ? 3 : 2);
    targets.forEach(({ m }) => {
      colorChannels.forEach(key => {
        const channel = m.channels && m.channels[key];
        if (!channel) return;
        channel.enable = true;
        channel.color = rgb.slice();
      });
      api.setMaterial(m, () => {});
    });
  });
}

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

const state = { filter: 'All', query: '', sort: 'collection', size: 'All' };
let cart = {};
let currentOrder = null;
let detailCurrentId = null;
let sharedSlipView = false;

/* Keep the phone's hardware Back button inside the order flow instead of
   closing the page. Each overlay is one step: image → slip → cart → page. */
function pushViewState() {
  try { history.pushState({ petronView: true }, ''); } catch (e) {}
}
function topView() {
  if (!$('#guideModal').hidden) return 'guide';
  if (!$('#imageModal').hidden) return 'image';
  if (!$('#successModal').hidden) return 'success';
  if (!$('#modelModal').hidden) return 'model';
  if (!$('#detailModal').hidden) return 'detail';
  if ($('#cartDrawer').classList.contains('open')) return 'cart';
  return null;
}
function goBackOne() {
  const view = topView();
  if (!view) return false;
  if (view === 'guide') {
    $('#guideModal').hidden = true;
    document.body.classList.remove('guide-open');
    markGuideSeen();
  } else if (view === 'image') {
    closeModal('imageModal');
  } else if (view === 'success') {
    $('#successModal').hidden = true;
    if (sharedSlipView) {
      sharedSlipView = false;
      try { history.replaceState({ petronView: true }, '', location.pathname + location.search); } catch (e) {}
    } else {
      openCart({ skipState: true });
    }
  } else if (view === 'model') {
    closeModal('modelModal');
    if (modelReturnToDetail && detailCurrentId) {
      $('#detailModal').hidden = false;
      $('#overlay').hidden = false;
    }
  } else if (view === 'detail') {
    closeModal('detailModal');
  } else if (view === 'cart') {
    closeCart();
  }
  return topView() !== null;
}
function navigateBack() {
  if (goBackOne()) pushViewState();
}
function initViewHistory() {
  try { history.replaceState({ petronView: true }, ''); } catch (e) {}
  window.addEventListener('popstate', () => {
    if (goBackOne()) pushViewState();
  });
  window.addEventListener('hashchange', () => {
    const order = decodeSharedSlip();
    if (order && !sharedSlipView) showOrderSlip(order, true);
  });
}

let cartChanged = false;
try {
  const saved = JSON.parse(localStorage.getItem('capri-diecast-cart') || '{}') || {};
  Object.entries(saved).forEach(([key, qty]) => {
    const id = key.includes('|') ? key.split('|')[0] : key;
    const car = CARS.find(c => c.id === id);
    if (car && Number(qty) > 0 && !isOutOfStock(car)) cart[id] = Number(qty);
    else cartChanged = true;
  });
} catch (e) {
  cart = {};
  cartChanged = true;
}

const brands = ['All', ...Array.from(new Set(CARS.map(c => c.brand)))];

function saveCart() {
  localStorage.setItem('capri-diecast-cart', JSON.stringify(cart));
}
if (cartChanged) saveCart();

function cartLines() {
  return CARS.filter(c => cart[c.id] > 0 && !isOutOfStock(c)).map(c => ({ car: c, size: sizeOf(c), qty: cart[c.id], price: priceOf(c) }));
}

function totalCars() {
  return cartLines().reduce((sum, line) => sum + line.qty, 0);
}

function totalPayment(lines = cartLines()) {
  return lines.reduce((sum, line) => sum + linePrice(line) * line.qty, 0);
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

function renderChips() {
  $('#filterChips').innerHTML = brands.map(brand =>
    `<button class="chip${state.filter === brand ? ' active' : ''}" type="button" data-brand="${escapeHtml(brand)}">${escapeHtml(brand)}</button>`
  ).join('');
}

function visibleCars() {
  const q = state.query.trim().toLowerCase();
  let list = CARS.filter(c => {
    const matchesBrand = state.filter === 'All' || c.brand === state.filter;
    const matchesSize = state.size === 'All' || sizeOf(c) === state.size;
    const haystack = `${c.name} ${c.brand} ${c.family} ${c.color} ${c.desc} ${sizeOf(c)} ${isOutOfStock(c) ? 'out of stock' : ''}`.toLowerCase();
    return matchesBrand && matchesSize && (!q || haystack.includes(q));
  });
  if (state.sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name) || a.color.localeCompare(b.color));
  if (state.sort === 'brand') list = [...list].sort((a, b) => a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name));
  return list;
}

function renderCars() {
  const list = visibleCars();
  $('#resultCount').textContent = `Showing ${list.length} of ${CARS.length} cars`;
  $('#emptyState').hidden = list.length > 0;
  $('#carGrid').innerHTML = list.map(c => {
    const inCart = cart[c.id] || 0;
    const oos = isOutOfStock(c);
    return `
    <article class="car-card box-${boxStyle(c)}${oos ? ' out-of-stock' : ''}">
      <button class="car-image" type="button" data-detail="${c.id}" aria-label="View details for ${escapeHtml(c.name)}">
        <span class="box-top">
          <span class="box-logo">${brandLogo(c.brand)}</span>
          <span class="box-brand">${escapeHtml(c.brand)}</span>
          <span class="box-scale">${escapeHtml(sizeOf(c))}</span>
        </span>
        <span class="box-window">
          <img src="${c.image}" alt="${escapeHtml(c.brand)} ${escapeHtml(c.name)} in ${escapeHtml(c.color)}">
          ${oos ? '<span class="stock-flag">Out of stock</span>' : ''}
        </span>
        <span class="box-bottom">
          <span class="box-script">${escapeHtml(boxScript(c))}</span>
          <span class="box-series">${escapeHtml(c.scale)} · diecast</span>
        </span>
        <span class="car-zoom" aria-hidden="true">+</span>
      </button>
      <div class="car-body">
        <h3 class="car-title">${escapeHtml(c.name)}</h3>
        <div class="car-meta">
          ${isLimitedEdition(c) ? '<span class="tag tag-limited">Limited edition</span>' : ''}
          <span class="tag">${escapeHtml(c.color)}</span>
          <span class="tag">${escapeHtml(sizeOf(c))}</span>
          <span class="tag tag-price">${money(priceOf(c))}</span>
          ${oos ? '<span class="tag tag-stock">Out of stock</span>' : ''}
        </div>
        <p class="car-desc">${escapeHtml(c.desc)}</p>
        <div class="card-foot">
          <button class="view-3d" type="button" data-3d="${c.id}" aria-label="View 3D model of ${escapeHtml(c.name)}">◐ 3D view</button>
          <button class="add-btn${inCart ? ' added' : ''}" type="button" data-add="${c.id}"${oos ? ' disabled' : ''}>${oos ? 'Out of stock' : (inCart ? `Added · ${inCart}` : `Add · ${money(priceOf(c))}`)}</button>
        </div>
      </div>
    </article>
    `;
  }).join('');
}

function renderCart() {
  const lines = cartLines();
  const count = totalCars();
  $('#cartCount').textContent = count;
  $('#cartTotal').textContent = count;
  $('#cartPayment').textContent = money(totalPayment(lines));
  if (!lines.length) {
    $('#cartItems').innerHTML = '<div class="cart-empty"><strong>Your cart is empty</strong><p>Browse the collection and add the cars you want.</p></div>';
    $('#cartPayment').textContent = money(0);
    $('#submitOrder').disabled = true;
    return;
  }
  $('#submitOrder').disabled = false;
  $('#cartItems').innerHTML = lines.map(({ car, qty }) => `
    <div class="cart-line">
      <img src="${car.image}" alt="${escapeHtml(car.name)}">
      <div>
        <h4>${escapeHtml(car.name)}</h4>
        <p>${isLimitedEdition(car) ? '<strong class="cart-limited">Limited edition</strong> · ' : ''}${escapeHtml(car.color)} · ${escapeHtml(sizeOf(car))} · ${money(priceOf(car))} each</p>
        <div class="qty-row">
          <button class="qty-btn" type="button" data-qty="${car.id}" data-delta="-1" aria-label="Decrease quantity">−</button>
          <span class="qty-num">${qty}</span>
          <button class="qty-btn" type="button" data-qty="${car.id}" data-delta="1" aria-label="Increase quantity">+</button>
          <button class="remove-btn" type="button" data-remove="${car.id}">Remove</button>
        </div>
        <div class="line-amount">${money(priceOf(car))} × ${qty} = <strong>${money(priceOf(car) * qty)}</strong></div>
      </div>
    </div>
  `).join('');
}

function addToCart(id) {
  const car = CARS.find(c => c.id === id);
  if (!car) return;
  if (isOutOfStock(car)) { showToast(`${car.name} is out of stock`); return; }
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  renderCars();
  renderCart();
  showToast('Added to your order');
}

function changeQty(id, delta) {
  const next = (cart[id] || 0) + delta;
  if (next <= 0) delete cart[id];
  else cart[id] = next;
  saveCart();
  renderCars();
  renderCart();
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.toggle('toast-top', !!$('.modal:not([hidden])'));
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function openCart(options) {
  const skipState = !!(options && options.skipState);
  $('#cartDrawer').classList.add('open');
  $('#cartDrawer').setAttribute('aria-hidden', 'false');
  $('#overlay').hidden = false;
  if (!skipState) pushViewState();
}

function closeCart() {
  $('#cartDrawer').classList.remove('open');
  $('#cartDrawer').setAttribute('aria-hidden', 'true');
  $('#overlay').hidden = true;
}

function openDetail(id) {
  const car = CARS.find(c => c.id === id);
  if (!car) return;
  detailCurrentId = id;
  $('#detailImageWrap').className = `detail-image box-${boxStyle(car)}`;
  $('#detailImage').src = car.image;
  $('#detailImage').alt = `${car.brand} ${car.name}`;
  $('#detailBrand').textContent = car.brand;
  $('#detailTitle').textContent = car.name;
  const inCart = cart[id] || 0;
  const oos = isOutOfStock(car);
  $('#detailMeta').textContent = `${isLimitedEdition(car) ? 'Limited edition · ' : ''}${car.color} · ${sizeOf(car)} · ${oos ? 'Out of stock' : 'Boxed'}`;
  $('#detailPrice').textContent = `${money(priceOf(car))} each`;
  $('#detailDesc').textContent = car.desc;
  $('#detailAdd').disabled = oos;
  $('#detailAdd').textContent = oos ? 'Out of stock' : (inCart ? `Add another · ${inCart} in cart` : 'Add to order');
  $('#detailModal').hidden = false;
  $('#overlay').hidden = false;
  pushViewState();
}

let activeModelClient = null;
let activeModelApi = null;
let modelLoadTimer = null;
let modelReturnToDetail = false;

function loadModelFallback(uid) {
  const frame = $('#modelFrame');
  frame.onload = () => { clearTimeout(modelLoadTimer); $('#modelLoading').hidden = true; };
  frame.src = `https://sketchfab.com/models/${uid}/embed?autospin=1&autostart=1&ui_controls=0&ui_infos=0&ui_inspector=0&ui_watermark=0&ui_watermark_link=0&ui_stop=0&ui_hint=0&ui_ar=0&transparent=1&t=${Date.now()}`;
}

function openModel(id) {
  const car = CARS.find(c => c.id === id);
  const key = modelKeyForCar(car || {});
  const model = MODELS[key] || MODELS.aventador_s;
  if (!car) return;
  modelReturnToDetail = !$('#detailModal').hidden;

  $('#modelTitle').textContent = `${car.name} · ${sizeOf(car)}`;
  $('#modelFrame').title = `Rotatable 3D model: ${model.title}`;
  $('#modelOpen').href = `https://sketchfab.com/3d-models/${model.uid}`;
  $('#modelCredit').innerHTML = `3D reference: <strong>${escapeHtml(model.title)}</strong> by <a href="${escapeHtml(model.authorUrl)}" target="_blank" rel="noopener">${escapeHtml(model.author)}</a> on Sketchfab.`;
  $('#modelNote').textContent = `${model.note} Body paint is matched to the gallery photo (${car.color.toLowerCase()}).`;
  $('#modelLoading').hidden = false;
  clearTimeout(modelLoadTimer);
  modelLoadTimer = setTimeout(() => { $('#modelLoading').hidden = true; }, 6000);
  activeModelClient = null;
  activeModelApi = null;

  if (typeof window.Sketchfab === 'function') {
    try {
      $('#modelFrame').src = 'about:blank';
      const client = new window.Sketchfab($('#modelFrame'));
      activeModelClient = client;
      client.init(model.uid, {
        autospin: 0.7,
        autostart: 1,
        camera: 0,
        transparent: 1,
        dnt: 1,
        scrollwheel: 0,
        ui_controls: 0,
        ui_infos: 0,
        ui_inspector: 0,
        ui_watermark: 0,
        ui_watermark_link: 0,
        ui_stop: 0,
        ui_hint: 0,
        ui_ar: 0,
        ui_help: 0,
        ui_settings: 0,
        ui_fullscreen: 0,
        ui_theme: 'dark',
        ui_color: 'e3001f',
        success(api) {
          activeModelApi = api;
          api.start();
          const paint = () => { if (activeModelApi === api) applyCarPaint(api, car); };
          api.addEventListener('viewerready', () => {
            if (activeModelApi !== api) return;
            clearTimeout(modelLoadTimer);
            $('#modelLoading').hidden = true;
            paint();
          });
          setTimeout(paint, 7000); // retry if the viewer event is delayed on mobile
        },
        error() { loadModelFallback(model.uid); }
      });
    } catch (err) {
      console.error(err);
      loadModelFallback(model.uid);
    }
  } else {
    loadModelFallback(model.uid);
  }

  $('#detailModal').hidden = true;
  $('#modelModal').hidden = false;
  $('#overlay').hidden = false;
  pushViewState();
}

function closeModal(id) {
  $('#' + id).hidden = true;
  if (id === 'modelModal') {
    clearTimeout(modelLoadTimer);
    $('#modelFrame').src = '';
    activeModelApi = null;
    activeModelClient = null;
  }
  if (id === 'imageModal') $('#receiptImage').src = '';
  if (!$('#cartDrawer').classList.contains('open')) $('#overlay').hidden = true;
}

function syncMethod() {
  const deliver = $('input[name="method"]:checked').value === 'Deliver';
  const label = $('#addressField');
  const input = $('#deliveryAddress');
  label.firstChild.textContent = deliver ? 'Delivery address' : 'Pickup note (optional)';
  input.required = deliver;
  input.placeholder = deliver
    ? 'Street, barangay, city…'
    : 'Optional meeting note, e.g. near the Capri gate';
}

/* Remember the delivery details on this device so returning customers
   don't have to retype them after closing the site. */
const DETAILS_KEY = 'petron-delivery-details';
function readSavedDetails() {
  try {
    const data = JSON.parse(localStorage.getItem(DETAILS_KEY) || 'null');
    if (!data || typeof data !== 'object') return null;
    return {
      name: String(data.name || ''),
      contact: String(data.contact || ''),
      method: data.method === 'Pickup' ? 'Pickup' : 'Deliver',
      address: String(data.address || ''),
      notes: String(data.notes || '')
    };
  } catch (e) {
    return null;
  }
}
function saveDeliveryDetails() {
  try {
    const checked = document.querySelector('input[name="method"]:checked');
    const data = {
      name: $('#customerName').value.trim(),
      contact: $('#customerContact').value.trim(),
      method: checked && checked.value === 'Pickup' ? 'Pickup' : 'Deliver',
      address: $('#deliveryAddress').value.trim(),
      notes: $('#orderNotes').value.trim()
    };
    if (!data.name && !data.contact && !data.address && !data.notes) {
      localStorage.removeItem(DETAILS_KEY);
      return;
    }
    localStorage.setItem(DETAILS_KEY, JSON.stringify(data));
  } catch (e) {}
}
function restoreDeliveryDetails() {
  const data = readSavedDetails();
  if (!data) return;
  $('#customerName').value = data.name;
  $('#customerContact').value = data.contact;
  $('#deliveryAddress').value = data.address;
  $('#orderNotes').value = data.notes;
  const radio = document.querySelector(`input[name="method"][value="${data.method}"]`);
  if (radio) radio.checked = true;
  syncMethod();
}

function buildPrintArea(order) {
  const rows = order.lines.map(line => {
    const { car, size, qty } = line;
    const unit = linePrice(line);
    return `
    <tr class="slip-item">
      <td><img src="${escapeHtml(car.image)}" alt="${escapeHtml(car.name)}"></td>
      <td>
        <h3>${escapeHtml(car.name)}</h3>
        <p>${isLimitedEdition(car) ? '<strong class="slip-limited">Limited edition</strong> · ' : ''}${escapeHtml(car.brand)} · ${escapeHtml(car.color)} · ${escapeHtml(size)} · ${money(unit)} each</p>
        <p>${escapeHtml(car.desc)}</p>
      </td>
      <td class="qty">${qty}</td>
      <td class="amount">${money(unit * qty)}</td>
    </tr>
  `;
  }).join('');

  const receiptHtml = `
    <div class="slip-head">
      <h1>Petron Collectibles — Order Slip</h1>
      <p>Limited cars only · ${escapeHtml(order.orderNo)} · Printed ${escapeHtml(order.date)}</p>
    </div>
    <div class="slip-meta">
      <div><span>Customer</span><strong>${escapeHtml(order.name)}</strong></div>
      <div><span>Contact</span><strong>${escapeHtml(order.contact || 'Not provided')}</strong></div>
      <div><span>Fulfilment</span><strong>${escapeHtml(order.method)}</strong></div>
      <div style="flex-basis:100%"><span>${order.method === 'Deliver' ? 'Delivery address' : 'Pickup note'}</span><strong>${escapeHtml(order.address || (order.method === 'Pickup' ? 'Capri, Novaliches, Quezon City' : '—'))}</strong></div>
      ${order.notes ? `<div style="flex-basis:100%"><span>Notes</span><strong>${escapeHtml(order.notes)}</strong></div>` : ''}
    </div>
    <table class="slip-table">
      <thead><tr><th style="width:110px">Photo</th><th>Car &amp; description</th><th style="width:46px">Qty</th><th style="width:90px">Amount</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <div class="slip-foot">
      <div><strong>Total cars: ${order.lines.reduce((s, l) => s + l.qty, 0)}</strong><span class="slip-rate">Prices per car · 1:24 limited edition ₱600 · 1:32 ₱300 · 918 Spyder limited edition ₱500</span></div>
      <div class="slip-grand"><span>Total payment</span><strong>${money(order.total)}</strong></div>
    </div>
    <div class="slip-social">
      <img src="assets/facebook-qr.png" alt="QR code linking to the seller's Facebook profile">
      <div>
        <span>Send photos of the cars you want</span>
        <strong>Message the seller on Facebook</strong>
        <a href="${SELLER_FB}">${SELLER_FB_LABEL}</a>
        <p>Scan the QR code or open the link above, then send this slip or a photo of the cars you want to order.</p>
      </div>
    </div>
  `;
  $('#print-area').innerHTML = receiptHtml;
  $('#receiptPreview').innerHTML = receiptHtml;
}

function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function base64ToUtf8(value) {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((value.length + 3) % 4);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}
function safeSlipImage(src) {
  const value = String(src || '');
  return /^assets\/[A-Za-z0-9_\-./]+\.(?:jpe?g|png|webp)$/i.test(value) && !value.includes('..')
    ? value
    : 'assets/logos/petron-icon.png';
}
function orderPayload(order) {
  return {
    v: 1,
    orderNo: order.orderNo,
    date: order.date,
    name: order.name,
    contact: order.contact || '',
    method: order.method,
    address: order.address || '',
    notes: order.notes || '',
    total: order.total,
    lines: order.lines.map(line => ({
      qty: line.qty,
      size: line.size,
      price: linePrice(line),
      car: {
        id: line.car.id,
        name: line.car.name,
        brand: line.car.brand,
        color: line.car.color,
        desc: line.car.desc,
        image: line.car.image,
        scale: line.car.scale || line.size
      }
    }))
  };
}
function slipFieldEncode(value) {
  return encodeURIComponent(String(value == null ? '' : value)).replace(/%20/g, '+');
}
function slipFieldDecode(value) {
  return decodeURIComponent(String(value || '').replace(/\+/g, ' '));
}
/* Compact v2 slip payload: 2|orderNo|ts36|name|contact|method|address|notes|id:qty,...
   Car details are looked up from the catalogue on the receiving end, so the link
   only carries ids, quantities and any price/size that differs from the defaults. */
function compactSlipPayload(order) {
  const ts = Number.isFinite(Number(order.ts)) && Number(order.ts) > 0
    ? Number(order.ts)
    : (Date.parse(order.date) || Date.now());
  const items = order.lines.map(line => {
    const car = line.car || {};
    const size = line.size === '1:24' ? '1:24' : '1:32';
    const price = linePrice(line);
    let out = `${car.id || ''}:${Math.max(1, Math.min(99, Number(line.qty) || 1))}`;
    const customPrice = price !== priceOf(car);
    const customSize = size !== sizeOf(car);
    if (customPrice || customSize) out += `:${price}`;
    if (customSize) out += `:${size === '1:24' ? '4' : '2'}`;
    return out;
  }).join(',');
  return [
    '2',
    order.orderNo || 'ORD-SHARED',
    ts.toString(36),
    slipFieldEncode(order.name),
    slipFieldEncode(order.contact),
    order.method === 'Pickup' ? 'P' : 'D',
    slipFieldEncode(order.address),
    slipFieldEncode(order.notes),
    items
  ].join('|');
}
function decodeCompactSlip(text) {
  const parts = text.split('|');
  if (parts.length < 9 || parts[0] !== '2') return null;
  const ts = parseInt(parts[2], 36);
  const items = parts.slice(8).join('|').split(',').slice(0, 100);
  const lines = items.map(item => {
    const f = item.split(':');
    const car = CARS.find(c => c.id === f[0]);
    if (!car) return null;
    const qty = Math.max(1, Math.min(99, parseInt(f[1], 10) || 1));
    const priceNum = parseInt(f[2], 10);
    const size = f[3] === '4' ? '1:24' : f[3] === '2' ? '1:32' : sizeOf(car);
    return {
      car,
      size,
      qty,
      price: Number.isFinite(priceNum) ? priceNum : undefined
    };
  }).filter(Boolean);
  if (!lines.length) return null;
  return {
    orderNo: String(parts[1] || 'ORD-SHARED').slice(0, 40),
    date: Number.isFinite(ts) ? new Date(ts).toLocaleString('en-PH', { dateStyle: 'medium', timeStyle: 'short' }) : '',
    name: slipFieldDecode(parts[3]).slice(0, 120) || 'Customer',
    contact: slipFieldDecode(parts[4]).slice(0, 120),
    method: parts[5] === 'P' ? 'Pickup' : 'Deliver',
    address: slipFieldDecode(parts[6]).slice(0, 300),
    notes: slipFieldDecode(parts[7]).slice(0, 300),
    lines,
    total: lines.reduce((s, l) => s + linePrice(l) * l.qty, 0)
  };
}
function slipShareUrl(order) {
  const encoded = utf8ToBase64(compactSlipPayload(order));
  return `${location.origin}${location.pathname}#slip=${encoded}`;
}
function currentSlipUrl(order) {
  if (sharedSlipView && /(?:^#|&)slip=[A-Za-z0-9_-]+/.test(location.hash)) return location.href;
  return slipShareUrl(order);
}
function decodeSharedSlip() {
  const match = location.hash.match(/(?:^#|&)slip=([A-Za-z0-9_-]+)/);
  if (!match) return null;
  try {
    const text = base64ToUtf8(match[1]);
    if (text.startsWith('2|')) return decodeCompactSlip(text);
    const data = JSON.parse(text);
    if (!data || data.v !== 1 || !Array.isArray(data.lines) || !data.lines.length) return null;
    const lines = data.lines.slice(0, 100).map(item => {
      const car = item.car || {};
      if (!car.name || !car.image) return null;
      return {
        car: {
          id: String(car.id || ''),
          name: String(car.name).slice(0, 120),
          brand: String(car.brand || '').slice(0, 60),
          color: String(car.color || '').slice(0, 60),
          desc: String(car.desc || '').slice(0, 300),
          image: safeSlipImage(car.image),
          scale: car.scale === '1:24' ? '1:24' : '1:32'
        },
        size: item.size === '1:24' ? '1:24' : '1:32',
        qty: Math.max(1, Math.min(99, Number(item.qty) || 1)),
        price: Number.isFinite(Number(item.price)) ? Number(item.price) : undefined
      };
    }).filter(Boolean);
    if (!lines.length) return null;
    return {
      orderNo: String(data.orderNo || 'ORD-SHARED').slice(0, 40),
      date: String(data.date || '').slice(0, 80),
      name: String(data.name || 'Customer').slice(0, 120),
      contact: String(data.contact || '').slice(0, 120),
      method: data.method === 'Pickup' ? 'Pickup' : 'Deliver',
      address: String(data.address || '').slice(0, 300),
      notes: String(data.notes || '').slice(0, 300),
      lines,
      total: Number.isFinite(Number(data.total)) ? Number(data.total) : lines.reduce((s, l) => s + linePrice(l) * l.qty, 0)
    };
  } catch (err) {
    return null;
  }
}
function showOrderSlip(order, shared) {
  sharedSlipView = !!shared;
  currentOrder = order;
  buildPrintArea(order);
  $('#successTitle').textContent = shared ? 'Shared order slip' : 'Order slip ready';
  $('#successText').textContent = shared
    ? `Order ${order.orderNo} for ${order.name}. Total payment: ${money(order.total)}.`
    : `${order.lines.reduce((s, l) => s + l.qty, 0)} car(s) prepared for ${order.name}. Total payment: ${money(order.total)}. Send this slip or photos of the cars you want to ${SELLER_FB_LABEL}.`;
  $('#newOrderBtn').hidden = !!shared;
  $('#backHomeBtn').hidden = !shared;
  const linkBox = $('#slipLinkBox');
  const linkInput = $('#slipLinkInput');
  if (linkInput) linkInput.value = shared ? currentSlipUrl(order) : slipShareUrl(order);
  if (linkBox) linkBox.hidden = !shared;
  const linkLabel = $('#slipLinkLabel');
  if (linkLabel) linkLabel.textContent = shared ? 'Share this order slip link' : 'Shareable order slip link';
  const shareTip = $('#shareTip');
  if (shareTip) shareTip.hidden = !!shared;
  const shareBtn = $('#shareLinkBtn');
  if (shareBtn) shareBtn.textContent = shared ? 'Share this link' : 'Share order slip link';
  const back = $('#successModal [data-back="success"]');
  if (back) back.textContent = shared ? '← Home' : '← Back';
  $('#successModal').hidden = false;
  pushViewState();
}
function goHome() {
  try { history.replaceState({ petronView: true }, '', location.pathname + location.search); } catch (e) {}
  location.reload();
}

const RECEIPT_IMG = window.RECEIPT_IMAGES || {};
function receiptSrc(src) { return RECEIPT_IMG[src] || src; }
let receiptDataUrl = '';
let receiptFilename = 'receipt.png';
let receiptBlob = null;
let receiptObjectUrl = '';

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function renderReceiptCanvas(order) {
  const W = 900;
  const rowH = 116;
  const meta = [
    ['Customer', order.name],
    ['Contact', order.contact || 'Not provided'],
    ['Fulfilment', order.method],
    [order.method === 'Deliver' ? 'Delivery address' : 'Pickup note',
      order.address || (order.method === 'Pickup' ? 'Capri, Novaliches, Quezon City' : '—')]
  ];
  if (order.notes) meta.push(['Notes', order.notes]);
  const H = 150 + meta.length * 24 + 46 + order.lines.length * rowH + 120 + 150;
  const scale = 2;
  const canvas = document.createElement('canvas');
  canvas.width = W * scale;
  canvas.height = H * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, W, H);
  const font = (size, weight = '') => `${weight} ${size}px "Segoe UI", Arial, sans-serif`;

  ctx.fillStyle = '#e3001f';
  ctx.font = font(13, '800');
  ctx.fillText('PETRON COLLECTIBLES · LIMITED CARS ONLY', 40, 42);
  ctx.fillStyle = '#111';
  ctx.font = font(28, '800');
  ctx.fillText('ORDER SLIP', 40, 78);
  ctx.fillStyle = '#555';
  ctx.font = font(13);
  ctx.textAlign = 'right';
  ctx.fillText(`${order.orderNo} · ${order.date}`, W - 40, 66);
  ctx.textAlign = 'left';
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(40, 96); ctx.lineTo(W - 40, 96); ctx.stroke();

  let y = 128;
  meta.forEach(([label, value]) => {
    ctx.font = font(11, '700'); ctx.fillStyle = '#777';
    ctx.fillText(label.toUpperCase(), 40, y);
    ctx.font = font(14, '600'); ctx.fillStyle = '#111';
    ctx.fillText(String(value), 180, y);
    y += 24;
  });
  y += 14;

  ctx.fillStyle = '#f4f5f7'; ctx.fillRect(40, y, W - 80, 30);
  ctx.font = font(11, '800'); ctx.fillStyle = '#444';
  ctx.fillText('CAR', 160, y + 19);
  ctx.fillText('SIZE', 500, y + 19);
  ctx.fillText('QTY', 620, y + 19);
  ctx.textAlign = 'right'; ctx.fillText('AMOUNT', W - 40, y + 19); ctx.textAlign = 'left';
  y += 30;

  const images = await Promise.all(order.lines.map(l => loadImage(receiptSrc(l.car.image)).catch(() => null)));
  order.lines.forEach((line, i) => {
    const img = images[i];
    if (img) {
      const s = Math.min(100 / img.width, 72 / img.height);
      const w = img.width * s, h = img.height * s;
      ctx.drawImage(img, 48 + (100 - w) / 2, y + 8 + (72 - h) / 2, w, h);
    }
    ctx.strokeStyle = '#ddd'; ctx.lineWidth = 1; ctx.strokeRect(48, y + 8, 100, 72);
    ctx.fillStyle = '#111'; ctx.font = font(15, '800'); ctx.fillText(line.car.name, 160, y + 26);
    ctx.fillStyle = '#555'; ctx.font = font(12); ctx.fillText(`${line.car.brand} · ${line.car.color}`, 160, y + 45);
    ctx.fillStyle = isLimitedEdition(line.car) ? '#e3001f' : '#777'; ctx.font = font(11, isLimitedEdition(line.car) ? '800' : ''); ctx.fillText(`${money(linePrice(line))} each${isLimitedEdition(line.car) ? ' · LIMITED EDITION' : ''}`, 160, y + 62);
    ctx.fillStyle = '#111'; ctx.font = font(13, '700');
    ctx.fillText(line.size, 500, y + 34);
    ctx.fillText(String(line.qty), 620, y + 34);
    ctx.textAlign = 'right'; ctx.font = font(15, '800');
    ctx.fillText(money(linePrice(line) * line.qty), W - 40, y + 34);
    ctx.textAlign = 'left';
    ctx.strokeStyle = '#eee';
    ctx.beginPath(); ctx.moveTo(40, y + rowH - 4); ctx.lineTo(W - 40, y + rowH - 4); ctx.stroke();
    y += rowH;
  });

  y += 10;
  ctx.fillStyle = '#111'; ctx.font = font(15, '800');
  ctx.fillText(`Total cars: ${order.lines.reduce((s, l) => s + l.qty, 0)}`, 40, y);
  ctx.textAlign = 'right'; ctx.fillStyle = '#666'; ctx.font = font(13, '700');
  ctx.fillText('TOTAL PAYMENT', W - 200, y);
  ctx.fillStyle = '#e3001f'; ctx.font = font(26, '800');
  ctx.fillText(money(order.total), W - 40, y + 26);
  ctx.textAlign = 'left';
  y += 70;
  ctx.strokeStyle = '#111'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(40, y); ctx.lineTo(W - 40, y); ctx.stroke();
  y += 18;

  const qr = await loadImage(receiptSrc('assets/facebook-qr.png')).catch(() => null);
  if (qr) ctx.drawImage(qr, 40, y, 90, 90);
  else { ctx.strokeStyle = '#ddd'; ctx.lineWidth = 1; ctx.strokeRect(40, y, 90, 90); }
  ctx.fillStyle = '#777'; ctx.font = font(10, '700');
  ctx.fillText('SEND PHOTOS OF THE CARS YOU WANT', 150, y + 16);
  ctx.fillStyle = '#111'; ctx.font = font(16, '800');
  ctx.fillText('Message the seller on Facebook', 150, y + 40);
  ctx.font = font(13, '700');
  ctx.fillText(SELLER_FB_LABEL, 150, y + 62);
  ctx.fillStyle = '#555'; ctx.font = font(11);
  ctx.fillText('Scan the QR code or open the link, then send this receipt and your photos.', 150, y + 82);
  return canvas;
}

function isIOSDevice() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}
function isAndroidDevice() {
  return /Android/i.test(navigator.userAgent);
}
/* Facebook / Messenger / Instagram and similar in-app browsers silently ignore
   <a download> clicks, so the save button must use the share sheet or long-press. */
function isInAppBrowser() {
  return /FBAN|FBAV|FB_IAB|FBNavigator|Messenger|Instagram|Line|MicroMessenger|Weibo|Twitter|LinkedInApp|Pinterest|Snapchat/i.test(navigator.userAgent);
}
function isTouchDevice() {
  return window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 720 ||
    isIOSDevice() || isAndroidDevice();
}
function dataUrlToBlob(dataUrl) {
  const parts = dataUrl.split(',');
  const mime = (parts[0].match(/data:([^;]+)/) || [])[1] || 'image/png';
  const bin = atob(parts[1]);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}
function makeShareFile(blob, name) {
  try { return new File([blob], name, { type: 'image/png' }); }
  catch (err) { return null; }
}
function canShareFile(file) {
  if (!file) return false;
  try {
    return !!(navigator.canShare && navigator.share && navigator.canShare({ files: [file] }));
  } catch (err) { return false; }
}
function triggerDownload(url, filename) {
  const link = document.createElement('a');
  link.download = filename;
  link.href = url;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  link.remove();
}
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  triggerDownload(url, filename);
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
function openImageInNewTab(src) {
  const w = window.open('', '_blank');
  if (!w) return false;
  const homeUrl = location.origin + location.pathname;
  try {
    w.document.write(`<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"><title>Petron Collectibles receipt</title><style>html,body{margin:0;background:#fff;min-height:100%}.bar{position:sticky;top:0;z-index:2;display:flex;align-items:center;padding:10px 12px;background:#fff;border-bottom:1px solid #e5e7eb}.back{border:1px solid #d9dde5;border-radius:10px;background:#fff;padding:9px 13px;font:800 13px Arial,sans-serif;color:#111;cursor:pointer}img{display:block;width:100%;height:auto;max-width:900px;margin:0 auto;background:#fff}</style></head><body><div class="bar"><button class="back" type="button" onclick="backHome()">← Back to home</button></div><img src="${src}" alt="Petron Collectibles order receipt"><script>function backHome(){try{window.close()}catch(e){}setTimeout(function(){location.href=${JSON.stringify(homeUrl)}},300)}</script></body></html>`);
    w.document.close();
    return true;
  } catch (err) {
    try { w.location.href = src; return true; } catch (e) { return false; }
  }
}

function prepareReceiptAssets(dataUrl, filename) {
  receiptDataUrl = dataUrl;
  receiptFilename = filename;
  if (receiptObjectUrl) URL.revokeObjectURL(receiptObjectUrl);
  receiptBlob = dataUrlToBlob(dataUrl);
  receiptObjectUrl = URL.createObjectURL(receiptBlob);
}

function openReceiptImage(dataUrl, filename) {
  if (dataUrl !== receiptDataUrl || filename !== receiptFilename) prepareReceiptAssets(dataUrl, filename);
  $('#receiptImage').src = receiptObjectUrl;
  const file = makeShareFile(receiptBlob, filename);
  const canShare = canShareFile(file);
  $('#shareReceiptBtn').hidden = !canShare;
  if (isInAppBrowser()) {
    $('#imageHint').textContent = canShare
      ? 'Tap “Save to Photos / Gallery”, then choose “Save image” in the share sheet.'
      : 'Tap “Save to Photos / Gallery” to open the image, then press and hold it and choose “Save image”.';
  } else if (isIOSDevice() && canShare) {
    $('#imageHint').textContent = 'Tap “Save to Photos / Gallery”, then choose “Save Image”. You can also press and hold the image.';
  } else {
    $('#imageHint').textContent = 'Tap “Save to Photos / Gallery”. If nothing downloads, press and hold the image and choose “Save Image”.';
  }
  $('#imageModal').hidden = false;
  pushViewState();
}

async function downloadReceipt() {
  if (!currentOrder) return;
  const btn = $('#downloadBtn');
  const label = btn.textContent;
  btn.disabled = true;
  btn.textContent = 'Preparing image…';
  try {
    const order = currentOrder;
    const canvas = await renderReceiptCanvas(order);
    const dataUrl = canvas.toDataURL('image/png');
    const filename = `Petron-Collectibles-${order.orderNo}-receipt.png`;
    prepareReceiptAssets(dataUrl, filename);
    if (isTouchDevice()) {
      openReceiptImage(dataUrl, filename);
      return;
    }
    downloadBlob(receiptBlob, filename);
    showToast('Receipt image downloaded');
  } catch (err) {
    console.error(err);
    showToast('Could not create the receipt image. Please try Print / save as PDF.');
  } finally {
    btn.disabled = false;
    btn.textContent = label;
  }
}

$('#saveReceiptBtn').addEventListener('click', async () => {
  if (!receiptBlob) return;
  const btn = $('#saveReceiptBtn');
  const label = btn.textContent;
  const file = makeShareFile(receiptBlob, receiptFilename);
  const src = receiptObjectUrl || receiptDataUrl;
  const longPress = () => {
    showToast('Press and hold the image, then tap “Save image”');
    if (!openImageInNewTab(src)) setTimeout(() => { window.location.href = src; }, 350);
  };

  // Messenger / Facebook / Instagram in-app browsers ignore <a download>.
  // Give them a real file via the share sheet, or fall back to long-press.
  if (isInAppBrowser()) {
    if (!canShareFile(file)) { longPress(); return; }
    btn.disabled = true;
    btn.textContent = 'Opening share sheet…';
    try {
      await navigator.share({ files: [file], title: 'Petron Collectibles receipt', text: 'Save this order receipt' });
      showToast('Choose “Save image” in the share sheet');
    } catch (err) {
      if (err && err.name !== 'AbortError') longPress();
    } finally {
      btn.disabled = false;
      btn.textContent = label;
    }
    return;
  }

  if (isIOSDevice() && canShareFile(file)) {
    btn.disabled = true;
    btn.textContent = 'Opening share sheet…';
    try {
      await navigator.share({ files: [file], title: 'Petron Collectibles receipt' });
      showToast('Choose “Save Image” in the share sheet to keep it in Photos');
    } catch (err) {
      if (err && err.name !== 'AbortError') longPress();
    } finally {
      btn.disabled = false;
      btn.textContent = label;
    }
    return;
  }

  try {
    triggerDownload(src, receiptFilename);
    showToast('Receipt image downloaded');
  } catch (err) {
    console.error(err);
    longPress();
  }
});

$('#openReceiptBtn').addEventListener('click', () => {
  if (!receiptBlob) return;
  const src = receiptObjectUrl || receiptDataUrl;
  if (!openImageInNewTab(src)) showToast('Allow pop-ups, or press and hold the image above to save it.');
});

$('#shareReceiptBtn').addEventListener('click', async () => {
  if (!receiptBlob) return;
  const file = makeShareFile(receiptBlob, receiptFilename);
  if (!canShareFile(file)) { showToast('Sharing is unavailable — tap Save to Photos / Gallery instead.'); return; }
  try {
    await navigator.share({ files: [file], title: 'Petron Collectibles receipt', text: 'Petron Collectibles order receipt' });
    closeModal('imageModal');
  } catch (err) {
    if (err && err.name !== 'AbortError') showToast('Sharing is unavailable — tap Save to Photos / Gallery instead.');
  }
});

/* Events */
$('#filterChips').addEventListener('click', e => {
  const btn = e.target.closest('[data-brand]');
  if (!btn) return;
  state.filter = btn.dataset.brand;
  renderChips();
  renderCars();
});

$('#searchInput').addEventListener('input', e => {
  state.query = e.target.value;
  renderCars();
});

$('#sortSelect').addEventListener('change', e => {
  state.sort = e.target.value;
  renderCars();
});

$('#resetFilters').addEventListener('click', () => {
  state.filter = 'All';
  state.query = '';
  state.size = 'All';
  $('#searchInput').value = '';
  $('#sizeSelect').value = 'All';
  renderChips();
  renderCars();
});

$('#sizeSelect').addEventListener('change', e => {
  state.size = e.target.value;
  renderCars();
});

$('#carGrid').addEventListener('click', e => {
  const view3d = e.target.closest('[data-3d]');
  if (view3d) { openModel(view3d.getAttribute('data-3d')); return; }
  const add = e.target.closest('[data-add]');
  if (add) { addToCart(add.dataset.add); return; }
  const detail = e.target.closest('[data-detail]');
  if (detail) openDetail(detail.dataset.detail);
});

$('#detailAdd').addEventListener('click', () => {
  if (detailCurrentId) addToCart(detailCurrentId);
});

$('#detail3d').addEventListener('click', () => {
  if (detailCurrentId) openModel(detailCurrentId);
});

$('#cartToggle').addEventListener('click', openCart);
$('#visitOrderBtn').addEventListener('click', () => {
  $('#collection').scrollIntoView({ behavior: 'smooth' });
  openCart();
});
$('#guideReplayBtn').addEventListener('click', () => openGuide(0));
$('#closeCart').addEventListener('click', closeCart);
$('#overlay').addEventListener('click', () => {
  closeCart();
  closeModal('modelModal');
  $$('.modal').forEach(m => { m.hidden = true; });
});

$$('[data-close]').forEach(btn => btn.addEventListener('click', () => {
  if (['detailModal', 'modelModal', 'imageModal'].includes(btn.dataset.close)) navigateBack();
  else closeModal(btn.dataset.close);
}));
$$('[data-back]').forEach(btn => btn.addEventListener('click', navigateBack));

$('#cartItems').addEventListener('click', e => {
  const qty = e.target.closest('[data-qty]');
  if (qty) { changeQty(qty.dataset.qty, Number(qty.dataset.delta)); return; }
  const remove = e.target.closest('[data-remove]');
  if (remove) { delete cart[remove.dataset.remove]; saveCart(); renderCars(); renderCart(); }
});

$$('input[name="method"]').forEach(radio => radio.addEventListener('change', syncMethod));
$('#orderForm').addEventListener('input', saveDeliveryDetails);
$('#orderForm').addEventListener('change', saveDeliveryDetails);

$('#orderForm').addEventListener('submit', e => {
  e.preventDefault();
  const lines = cartLines();
  if (!lines.length) { showToast('Add at least one car first.'); return; }

  const name = $('#customerName').value.trim();
  if (!name) { $('#customerName').focus(); showToast('Please enter your name.'); return; }

  const method = $('input[name="method"]:checked').value;
  const address = $('#deliveryAddress').value.trim();
  if (method === 'Deliver' && !address) {
    $('#deliveryAddress').focus();
    showToast('Please enter the delivery address.');
    return;
  }

  const date = new Date();
  const orderNo = `ORD-${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;
  currentOrder = {
    orderNo,
    ts: date.getTime(),
    date: date.toLocaleString('en-PH', { dateStyle: 'medium', timeStyle: 'short' }),
    name,
    contact: $('#customerContact').value.trim(),
    method,
    address,
    notes: $('#orderNotes').value.trim(),
    lines,
    total: totalPayment(lines)
  };
  saveDeliveryDetails();

  $('#toast').classList.remove('show');
  closeCart();
  $('#slipLinkBox').hidden = true;
  showOrderSlip(currentOrder, false);
});

$('#printBtn').addEventListener('click', () => window.print());
$('#downloadBtn').addEventListener('click', downloadReceipt);
$('#closeSuccess').addEventListener('click', navigateBack);

$('#fbContactBtn').addEventListener('click', () => {
  if (!currentOrder) return;
  const summary = [
    `Petron Collectibles order ${currentOrder.orderNo} (limited cars only)`,
    ...currentOrder.lines.map(l => `${l.car.brand} ${l.car.name} (${l.size})${isLimitedEdition(l.car) ? ' — Limited edition' : ''} × ${l.qty} = ${money(linePrice(l) * l.qty)}`),
    `Total payment: ${money(currentOrder.total)}`,
    `Name: ${currentOrder.name}`
  ].join('\n');
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(summary).catch(() => {});
  showToast('Order copied — paste it in your Facebook message');
});

$('#shareLinkBtn').addEventListener('click', async () => {
  if (!currentOrder) return;
  const url = currentSlipUrl(currentOrder);
  const input = $('#slipLinkInput');
  input.value = url;
  $('#slipLinkBox').hidden = false;
  const title = `Petron Collectibles order slip ${currentOrder.orderNo}`;
  if (navigator.share) {
    try {
      await navigator.share({ title, text: 'View this Petron Collectibles order slip:', url });
      showToast('Order slip link ready to share');
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
      showToast('Order slip link copied');
      return;
    }
  } catch (err) {}
  input.focus();
  input.select();
  showToast('Copy the link from the box below');
});
$('#copySlipLinkBtn').addEventListener('click', async () => {
  const input = $('#slipLinkInput');
  if (!input.value) return;
  input.focus();
  input.select();
  try {
    await navigator.clipboard.writeText(input.value);
    showToast('Order slip link copied');
  } catch (err) {
    showToast('Press and hold the link to copy it');
  }
});
$('#backHomeBtn').addEventListener('click', goHome);

$('#newOrderBtn').addEventListener('click', () => {
  cart = {};
  saveCart();
  currentOrder = null;
  sharedSlipView = false;
  $('#slipLinkBox').hidden = true;
  $('#orderForm').reset();
  restoreDeliveryDetails();
  syncMethod();
  renderCars();
  renderCart();
  closeModal('successModal');
  closeCart();
  showToast('Ready for a new order');
});

/* Full-screen ordering guide: one slide at a time, shown automatically to new
   visitors until they finish or skip it (remembered on this device). */
const GUIDE_SEEN = 'petron-guide-seen-v1';
const guideSlides = $$('#guideModal .guide-slide');
let guideIndex = 0;

function guideSeen() {
  try { if (localStorage.getItem(GUIDE_SEEN) === '1') return true; } catch (e) {}
  return visitCookieGet('petron_guide_seen') === '1';
}
function markGuideSeen() {
  try { localStorage.setItem(GUIDE_SEEN, '1'); } catch (e) {}
  visitCookieSet('petron_guide_seen', '1', 365);
}
function renderGuide() {
  guideSlides.forEach((slide, i) => slide.classList.toggle('is-active', i === guideIndex));
  const dots = $('#guideProgress');
  if (dots) {
    dots.innerHTML = guideSlides.map((_, i) =>
      `<button class="guide-dot${i === guideIndex ? ' is-active' : ''}" type="button" data-guide-dot="${i}" aria-label="Go to slide ${i + 1}"></button>`
    ).join('');
  }
  const count = $('#guideCount');
  if (count) count.textContent = `${guideIndex + 1} of ${guideSlides.length}`;
  const prev = $('#guidePrev');
  if (prev) prev.disabled = guideIndex === 0;
  const next = $('#guideNext');
  if (next) next.textContent = guideIndex === guideSlides.length - 1 ? 'Start browsing →' : 'Next →';
  const stage = $('#guideStage');
  if (stage) stage.scrollTop = 0;
}
function openGuide(startIndex) {
  if (!guideSlides.length) return;
  guideIndex = Math.max(0, Math.min(guideSlides.length - 1, Number(startIndex) || 0));
  const modal = $('#guideModal');
  const wasHidden = modal.hidden;
  modal.hidden = false;
  document.body.classList.add('guide-open');
  renderGuide();
  if (wasHidden) pushViewState();
}
function closeGuide(goToCollection) {
  const modal = $('#guideModal');
  if (modal.hidden) return;
  markGuideSeen();
  navigateBack();
  if (goToCollection) {
    const target = $('#collection');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  }
}
function guideStep(delta) {
  if (delta > 0 && guideIndex >= guideSlides.length - 1) { closeGuide(true); return; }
  guideIndex = Math.max(0, Math.min(guideSlides.length - 1, guideIndex + delta));
  renderGuide();
}
$('#guideNext').addEventListener('click', () => guideStep(1));
$('#guidePrev').addEventListener('click', () => guideStep(-1));
$('#guideSkip').addEventListener('click', () => closeGuide(false));
$('#guideProgress').addEventListener('click', e => {
  const dot = e.target.closest('[data-guide-dot]');
  if (!dot) return;
  guideIndex = Math.max(0, Math.min(guideSlides.length - 1, Number(dot.dataset.guideDot) || 0));
  renderGuide();
});
$$('a[href="#how"]').forEach(link => link.addEventListener('click', e => {
  e.preventDefault();
  openGuide(0);
}));
document.addEventListener('keydown', e => {
  if ($('#guideModal').hidden) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); guideStep(1); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); guideStep(-1); }
  else if (e.key === 'Escape') { e.preventDefault(); closeGuide(false); }
});
(() => {
  const stage = $('#guideStage');
  if (!stage) return;
  let startX = 0, startY = 0;
  stage.addEventListener('touchstart', e => {
    const t = e.changedTouches[0];
    startX = t.clientX; startY = t.clientY;
  }, { passive: true });
  stage.addEventListener('touchend', e => {
    const t = e.changedTouches[0];
    const dx = t.clientX - startX;
    const dy = t.clientY - startY;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    guideStep(dx < 0 ? 1 : -1);
  }, { passive: true });
})();

/* Live visitor counter (Abacus public counter).
   One count per device/browser: persistent flags in localStorage AND a long-lived
   cookie stop reloads, new tabs and reopening the site from bumping the total
   again (the cookie also covers browsers where localStorage is blocked or wiped).
   The last known total is cached so the number shows instantly while the request runs. */
const VISIT_API = 'https://abacus.jasoncameron.dev';
const VISIT_NS = 'petron-collectibles-capri';
const VISIT_KEY = 'visits';
const VISIT_SEEN = 'petron-visit-counted';          // legacy per-session flag
const VISIT_DEVICE = 'petron-visit-device-v2';      // persistent "already counted on this device"
const VISIT_COOKIE = 'petron_visited';              // cookie mirror of VISIT_DEVICE
const VISIT_CACHE = 'petron-visit-total-v2';        // last server total
const VISIT_LOCAL = 'petron-visit-fallback';
const VISIT_LOCAL_SEEN = 'petron-visit-offline-v2';

function visitGet(store, key) {
  try { return store.getItem(key); } catch (e) { return null; }
}
function visitSet(store, key, value) {
  try { store.setItem(key, value); } catch (e) {}
}
function visitRemove(store, key) {
  try { store.removeItem(key); } catch (e) {}
}
function visitCookieGet(name) {
  try {
    const match = String(document.cookie || '').match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    return match ? decodeURIComponent(match[1]) : null;
  } catch (e) { return null; }
}
function visitCookieSet(name, value, days) {
  try {
    const maxAge = Math.max(0, Math.floor(days * 86400));
    document.cookie = `${name}=${encodeURIComponent(value)}; max-age=${maxAge}; path=/; SameSite=Lax`;
  } catch (e) {}
}

async function initVisitorCounter() {
  const el = $('#visitorCount');
  if (!el) return;

  const cachedRaw = Number(visitGet(localStorage, VISIT_CACHE));
  const hasCache = Number.isFinite(cachedRaw) && cachedRaw > 0;
  if (hasCache) {
    el.textContent = cachedRaw.toLocaleString('en-US');
    el.classList.add('ready');
  }

  const counted = visitGet(localStorage, VISIT_DEVICE) === '1'
    || visitCookieGet(VISIT_COOKIE) === '1'
    || hasCache
    || visitGet(sessionStorage, VISIT_SEEN) === '1';

  let total = null;
  let pendingHit = false;
  if (!counted) {
    // Claim the count before the request so two tabs opening together
    // can't both increment the public counter.
    visitSet(localStorage, VISIT_DEVICE, '1');
    visitCookieSet(VISIT_COOKIE, '1', 730);
    pendingHit = true;
  }
  try {
    const res = await fetch(`${VISIT_API}/${pendingHit ? 'hit' : 'get'}/${VISIT_NS}/${VISIT_KEY}`, { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (typeof data.value === 'number' && isFinite(data.value)) total = data.value;
    }
  } catch (e) {}

  if (total !== null) {
    visitSet(sessionStorage, VISIT_SEEN, '1');
    visitSet(localStorage, VISIT_DEVICE, '1');
    visitCookieSet(VISIT_COOKIE, '1', 730);
    visitSet(localStorage, VISIT_CACHE, String(total));
  } else {
    // The server couldn't be reached. If we claimed a count that never landed,
    // release it so the next online visit still counts exactly once.
    if (pendingHit) {
      visitRemove(localStorage, VISIT_DEVICE);
      visitCookieSet(VISIT_COOKIE, '', 0);
    }
    if (hasCache) {
      total = cachedRaw;
      el.title = 'Last known total (offline)';
    } else {
      let local = Number(visitGet(localStorage, VISIT_LOCAL) || 0);
      const localSeen = visitGet(localStorage, VISIT_LOCAL_SEEN) === '1';
      if (!counted && !localSeen) {
        local += 1;
        visitSet(localStorage, VISIT_LOCAL, String(local));
        visitSet(localStorage, VISIT_LOCAL_SEEN, '1');
      }
      total = local;
      el.title = 'Offline estimate for this browser';
    }
  }
  el.textContent = total.toLocaleString('en-US');
  el.classList.add('ready');
}

/* Init */
initViewHistory();
$('#heroCarCount').textContent = CARS.length;
$('#statCarCount').textContent = CARS.length;
renderChips();
renderCars();
renderCart();
syncMethod();
restoreDeliveryDetails();
const sharedOrder = decodeSharedSlip();
if (sharedOrder) showOrderSlip(sharedOrder, true);
else if (!guideSeen()) setTimeout(() => {
  if ($('#guideModal').hidden && !sharedSlipView && !$('#cartDrawer').classList.contains('open')) openGuide(0);
}, 500);
initVisitorCounter();
