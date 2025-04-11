export interface CarMake {
  id: string;
  name: string;
}

export interface CarModel {
  id: string;
  makeId: string;
  name: string;
}

export interface CarTrim {
  id: string;
  modelId: string;
  name: string;
}

export interface CarVariant {
  id: string;
  trimId: string;
  name: string;
}

export interface FuelType {
  id: string;
  name: string;
}

export interface TransmissionType {
  id: string;
  name: string;
}

export interface BodyType {
  id: string;
  name: string;
}

export interface State {
  id: string;
  name: string;
  prefix: string;
}

export interface City {
  id: string;
  stateId: string;
  name: string;
}

// Car Makes
export const carMakes: CarMake[] = [
  { id: "maruti", name: "Maruti Suzuki" },
  { id: "hyundai", name: "Hyundai" },
  { id: "tata", name: "Tata" },
  { id: "mahindra", name: "Mahindra" },
  { id: "kia", name: "Kia" },
  { id: "honda", name: "Honda" },
  { id: "toyota", name: "Toyota" },
  { id: "mercedes", name: "Mercedes-Benz" },
  { id: "bmw", name: "BMW" },
  { id: "audi", name: "Audi" },
  { id: "volkswagen", name: "Volkswagen" },
  { id: "skoda", name: "Skoda" },
  { id: "renault", name: "Renault" },
  { id: "nissan", name: "Nissan" },
  { id: "mg", name: "MG" },
  { id: "jeep", name: "Jeep" },
  { id: "ford", name: "Ford" },
  { id: "citroen", name: "Citroen" },
];

// Car Models (expanded for all makes)
export const carModels: CarModel[] = [
  // Maruti
  { id: "swift", makeId: "maruti", name: "Swift" },
  { id: "baleno", makeId: "maruti", name: "Baleno" },
  { id: "dzire", makeId: "maruti", name: "Dzire" },
  { id: "brezza", makeId: "maruti", name: "Brezza" },
  { id: "ertiga", makeId: "maruti", name: "Ertiga" },
  { id: "alto", makeId: "maruti", name: "Alto" },
  { id: "wagonr", makeId: "maruti", name: "WagonR" },
  { id: "ciaz", makeId: "maruti", name: "Ciaz" },
  { id: "xl6", makeId: "maruti", name: "XL6" },
  { id: "ignis", makeId: "maruti", name: "Ignis" },
  { id: "spresso", makeId: "maruti", name: "S-Presso" },
  
  // Hyundai
  { id: "i10", makeId: "hyundai", name: "i10" },
  { id: "i20", makeId: "hyundai", name: "i20" },
  { id: "venue", makeId: "hyundai", name: "Venue" },
  { id: "creta", makeId: "hyundai", name: "Creta" },
  { id: "verna", makeId: "hyundai", name: "Verna" },
  { id: "tucson", makeId: "hyundai", name: "Tucson" },
  { id: "alcazar", makeId: "hyundai", name: "Alcazar" },
  { id: "kona", makeId: "hyundai", name: "Kona" },
  { id: "aura", makeId: "hyundai", name: "Aura" },
  
  // Tata
  { id: "tiago", makeId: "tata", name: "Tiago" },
  { id: "nexon", makeId: "tata", name: "Nexon" },
  { id: "harrier", makeId: "tata", name: "Harrier" },
  { id: "safari", makeId: "tata", name: "Safari" },
  { id: "punch", makeId: "tata", name: "Punch" },
  { id: "altroz", makeId: "tata", name: "Altroz" },
  { id: "tigor", makeId: "tata", name: "Tigor" },
  { id: "nexonev", makeId: "tata", name: "Nexon EV" },
  { id: "tigorzev", makeId: "tata", name: "Tigor ZEV" },
  { id: "curvv", makeId: "tata", name: "Curvv" },
  
  // Mahindra
  { id: "scorpio", makeId: "mahindra", name: "Scorpio" },
  { id: "thar", makeId: "mahindra", name: "Thar" },
  { id: "xuv700", makeId: "mahindra", name: "XUV700" },
  { id: "xuv300", makeId: "mahindra", name: "XUV300" },
  { id: "bolero", makeId: "mahindra", name: "Bolero" },
  { id: "marazzo", makeId: "mahindra", name: "Marazzo" },
  { id: "scorpioN", makeId: "mahindra", name: "Scorpio-N" },
  { id: "xuv400ev", makeId: "mahindra", name: "XUV400 EV" },
  
  // Kia
  { id: "seltos", makeId: "kia", name: "Seltos" },
  { id: "sonet", makeId: "kia", name: "Sonet" },
  { id: "carnival", makeId: "kia", name: "Carnival" },
  { id: "carens", makeId: "kia", name: "Carens" },
  { id: "ev6", makeId: "kia", name: "EV6" },
  
  // Honda
  { id: "city", makeId: "honda", name: "City" },
  { id: "amaze", makeId: "honda", name: "Amaze" },
  { id: "elevate", makeId: "honda", name: "Elevate" },
  { id: "jazz", makeId: "honda", name: "Jazz" },
  { id: "wrv", makeId: "honda", name: "WR-V" },
  { id: "crv", makeId: "honda", name: "CR-V" },
  
  // Toyota
  { id: "innova", makeId: "toyota", name: "Innova" },
  { id: "fortuner", makeId: "toyota", name: "Fortuner" },
  { id: "glanza", makeId: "toyota", name: "Glanza" },
  { id: "urban_cruiser", makeId: "toyota", name: "Urban Cruiser" },
  { id: "camry", makeId: "toyota", name: "Camry" },
  { id: "vellfire", makeId: "toyota", name: "Vellfire" },
  { id: "hilux", makeId: "toyota", name: "Hilux" },
  { id: "hycross", makeId: "toyota", name: "Innova Hycross" },
  
  // Mercedes
  { id: "a-class", makeId: "mercedes", name: "A-Class" },
  { id: "c-class", makeId: "mercedes", name: "C-Class" },
  { id: "e-class", makeId: "mercedes", name: "E-Class" },
  { id: "s-class", makeId: "mercedes", name: "S-Class" },
  { id: "glc", makeId: "mercedes", name: "GLC" },
  { id: "gla", makeId: "mercedes", name: "GLA" },
  { id: "gle", makeId: "mercedes", name: "GLE" },
  { id: "gls", makeId: "mercedes", name: "GLS" },
  { id: "amg-gt", makeId: "mercedes", name: "AMG GT" },
  { id: "eqc", makeId: "mercedes", name: "EQC" },
  
  // BMW
  { id: "1-series", makeId: "bmw", name: "1 Series" },
  { id: "2-series", makeId: "bmw", name: "2 Series" },
  { id: "3-series", makeId: "bmw", name: "3 Series" },
  { id: "5-series", makeId: "bmw", name: "5 Series" },
  { id: "7-series", makeId: "bmw", name: "7 Series" },
  { id: "x1", makeId: "bmw", name: "X1" },
  { id: "x3", makeId: "bmw", name: "X3" },
  { id: "x5", makeId: "bmw", name: "X5" },
  { id: "x7", makeId: "bmw", name: "X7" },
  { id: "ix", makeId: "bmw", name: "iX" },
  { id: "i4", makeId: "bmw", name: "i4" },
  { id: "i7", makeId: "bmw", name: "i7" },
  
  // Audi
  { id: "a3", makeId: "audi", name: "A3" },
  { id: "a4", makeId: "audi", name: "A4" },
  { id: "a6", makeId: "audi", name: "A6" },
  { id: "a8", makeId: "audi", name: "A8" },
  { id: "q2", makeId: "audi", name: "Q2" },
  { id: "q3", makeId: "audi", name: "Q3" },
  { id: "q5", makeId: "audi", name: "Q5" },
  { id: "q7", makeId: "audi", name: "Q7" },
  { id: "q8", makeId: "audi", name: "Q8" },
  { id: "etron", makeId: "audi", name: "e-tron" },
  
  // Volkswagen
  { id: "polo", makeId: "volkswagen", name: "Polo" },
  { id: "virtus", makeId: "volkswagen", name: "Virtus" },
  { id: "taigun", makeId: "volkswagen", name: "Taigun" },
  { id: "tiguan", makeId: "volkswagen", name: "Tiguan" },
  { id: "vento", makeId: "volkswagen", name: "Vento" },
  { id: "passat", makeId: "volkswagen", name: "Passat" },
  
  // Skoda
  { id: "slavia", makeId: "skoda", name: "Slavia" },
  { id: "kushaq", makeId: "skoda", name: "Kushaq" },
  { id: "octavia", makeId: "skoda", name: "Octavia" },
  { id: "superb", makeId: "skoda", name: "Superb" },
  { id: "kodiaq", makeId: "skoda", name: "Kodiaq" },
  
  // Renault
  { id: "kwid", makeId: "renault", name: "Kwid" },
  { id: "triber", makeId: "renault", name: "Triber" },
  { id: "kiger", makeId: "renault", name: "Kiger" },
  { id: "duster", makeId: "renault", name: "Duster" },
  
  // Nissan
  { id: "magnite", makeId: "nissan", name: "Magnite" },
  { id: "kicks", makeId: "nissan", name: "Kicks" },
  { id: "xtrail", makeId: "nissan", name: "X-Trail" },
  
  // MG
  { id: "hector", makeId: "mg", name: "Hector" },
  { id: "astor", makeId: "mg", name: "Astor" },
  { id: "zs-ev", makeId: "mg", name: "ZS EV" },
  { id: "gloster", makeId: "mg", name: "Gloster" },
  { id: "comet", makeId: "mg", name: "Comet" },
  
  // Jeep
  { id: "compass", makeId: "jeep", name: "Compass" },
  { id: "meridian", makeId: "jeep", name: "Meridian" },
  { id: "wrangler", makeId: "jeep", name: "Wrangler" },
  { id: "grand-cherokee", makeId: "jeep", name: "Grand Cherokee" },
  
  // Ford
  { id: "ecosport", makeId: "ford", name: "EcoSport" },
  { id: "figo", makeId: "ford", name: "Figo" },
  { id: "aspire", makeId: "ford", name: "Aspire" },
  { id: "endeavour", makeId: "ford", name: "Endeavour" },
  
  // Citroen
  { id: "c3", makeId: "citroen", name: "C3" },
  { id: "c5-aircross", makeId: "citroen", name: "C5 Aircross" },
  { id: "c3-aircross", makeId: "citroen", name: "C3 Aircross" },
  { id: "basalt", makeId: "citroen", name: "Basalt" },
];

// Car Trims
export const carTrims: CarTrim[] = [
  // Swift Trims
  { id: "swift-lxi", modelId: "swift", name: "LXi" },
  { id: "swift-vxi", modelId: "swift", name: "VXi" },
  { id: "swift-zxi", modelId: "swift", name: "ZXi" },
  { id: "swift-zxi-plus", modelId: "swift", name: "ZXi Plus" },
  
  // Baleno Trims
  { id: "baleno-sigma", modelId: "baleno", name: "Sigma" },
  { id: "baleno-delta", modelId: "baleno", name: "Delta" },
  { id: "baleno-zeta", modelId: "baleno", name: "Zeta" },
  { id: "baleno-alpha", modelId: "baleno", name: "Alpha" },
  
  // Creta Trims
  { id: "creta-e", modelId: "creta", name: "E" },
  { id: "creta-ex", modelId: "creta", name: "EX" },
  { id: "creta-s", modelId: "creta", name: "S" },
  { id: "creta-sx", modelId: "creta", name: "SX" },
  { id: "creta-sx-o", modelId: "creta", name: "SX(O)" },
  
  // Nexon Trims
  { id: "nexon-xe", modelId: "nexon", name: "XE" },
  { id: "nexon-xm", modelId: "nexon", name: "XM" },
  { id: "nexon-xms", modelId: "nexon", name: "XMS" },
  { id: "nexon-xz", modelId: "nexon", name: "XZ" },
  { id: "nexon-xz-plus", modelId: "nexon", name: "XZ+" },
  { id: "nexon-xz-plus-lux", modelId: "nexon", name: "XZ+ Lux" },
  
  // Scorpio Trims
  { id: "scorpio-s3", modelId: "scorpio", name: "S3" },
  { id: "scorpio-s5", modelId: "scorpio", name: "S5" },
  { id: "scorpio-s7", modelId: "scorpio", name: "S7" },
  { id: "scorpio-s9", modelId: "scorpio", name: "S9" },
  { id: "scorpio-s11", modelId: "scorpio", name: "S11" },
  
  // Thar Trims
  { id: "thar-ax", modelId: "thar", name: "AX" },
  { id: "thar-ax-o", modelId: "thar", name: "AX(O)" },
  { id: "thar-lx", modelId: "thar", name: "LX" },
  
  // Seltos Trims
  { id: "seltos-hte", modelId: "seltos", name: "HTE" },
  { id: "seltos-hte-plus", modelId: "seltos", name: "HTE+" },
  { id: "seltos-htm", modelId: "seltos", name: "HTM" },
  { id: "seltos-htk", modelId: "seltos", name: "HTK" },
  { id: "seltos-htk-plus", modelId: "seltos", name: "HTK+" },
  { id: "seltos-htx", modelId: "seltos", name: "HTX" },
  { id: "seltos-htx-plus", modelId: "seltos", name: "HTX+" },
  { id: "seltos-gtx", modelId: "seltos", name: "GTX" },
  { id: "seltos-gtx-plus", modelId: "seltos", name: "GTX+" },
  
  // City Trims
  { id: "city-v", modelId: "city", name: "V" },
  { id: "city-vx", modelId: "city", name: "VX" },
  { id: "city-zx", modelId: "city", name: "ZX" },
  
  // Innova Trims
  { id: "innova-g", modelId: "innova", name: "G" },
  { id: "innova-gx", modelId: "innova", name: "GX" },
  { id: "innova-vx", modelId: "innova", name: "VX" },
  { id: "innova-zx", modelId: "innova", name: "ZX" },
  
  // C-Class Trims
  { id: "c-class-c200", modelId: "c-class", name: "C 200 Progressive" },
  { id: "c-class-c220d", modelId: "c-class", name: "C 220d Progressive" },
  { id: "c-class-c300d", modelId: "c-class", name: "C 300d AMG Line" },
  
  // E-Class Trims
  { id: "e-class-e200", modelId: "e-class", name: "E 200 Expression" },
  { id: "e-class-e200-exclusive", modelId: "e-class", name: "E 200 Exclusive" },
  { id: "e-class-e220d", modelId: "e-class", name: "E 220d Expression" },
  { id: "e-class-e350d", modelId: "e-class", name: "E 350d AMG Line" },
  
  // S-Class Trims
  { id: "s-class-s350d", modelId: "s-class", name: "S 350d" },
  { id: "s-class-s400d", modelId: "s-class", name: "S 400d" },
  { id: "s-class-s450", modelId: "s-class", name: "S 450" },
  { id: "s-class-maybach", modelId: "s-class", name: "Mercedes-Maybach S 580" },
  
  // 3 Series Trims
  { id: "3-series-320d", modelId: "3-series", name: "320d Sport" },
  { id: "3-series-330i", modelId: "3-series", name: "330i M Sport" },
  { id: "3-series-320ld", modelId: "3-series", name: "320Ld Luxury Line" },
  
  // 5 Series Trims
  { id: "5-series-520d", modelId: "5-series", name: "520d Luxury Line" },
  { id: "5-series-530i", modelId: "5-series", name: "530i M Sport" },
  { id: "5-series-530d", modelId: "5-series", name: "530d M Sport" },
  
  // A4 Trims
  { id: "a4-premium", modelId: "a4", name: "Premium" },
  { id: "a4-premium-plus", modelId: "a4", name: "Premium Plus" },
  { id: "a4-technology", modelId: "a4", name: "Technology" },
  
  // Q5 Trims
  { id: "q5-premium-plus", modelId: "q5", name: "Premium Plus" },
  { id: "q5-technology", modelId: "q5", name: "Technology" },
  
  // Volkswagen Polo Trims (previously missing)
  { id: "polo-trendline", modelId: "polo", name: "Trendline" },
  { id: "polo-comfortline", modelId: "polo", name: "Comfortline" },
  { id: "polo-highline", modelId: "polo", name: "Highline" },
  { id: "polo-gt", modelId: "polo", name: "GT" },
  
  // Volkswagen Virtus Trims
  { id: "virtus-comfortline", modelId: "virtus", name: "Comfortline" },
  { id: "virtus-highline", modelId: "virtus", name: "Highline" },
  { id: "virtus-topline", modelId: "virtus", name: "Topline" },
  { id: "virtus-gt", modelId: "virtus", name: "GT" },
  
  // Volkswagen Taigun Trims
  { id: "taigun-comfortline", modelId: "taigun", name: "Comfortline" },
  { id: "taigun-highline", modelId: "taigun", name: "Highline" },
  { id: "taigun-topline", modelId: "taigun", name: "Topline" },
  { id: "taigun-gt", modelId: "taigun", name: "GT" },
  { id: "taigun-gt-plus", modelId: "taigun", name: "GT Plus" },
  
  // Volkswagen Tiguan Trims
  { id: "tiguan-elegance", modelId: "tiguan", name: "Elegance" },
  { id: "tiguan-r-line", modelId: "tiguan", name: "R-Line" },
  
  // Volkswagen Vento Trims
  { id: "vento-trendline", modelId: "vento", name: "Trendline" },
  { id: "vento-comfortline", modelId: "vento", name: "Comfortline" },
  { id: "vento-highline", modelId: "vento", name: "Highline" },
  { id: "vento-highline-plus", modelId: "vento", name: "Highline Plus" },
  
  // Volkswagen Passat Trims
  { id: "passat-comfortline", modelId: "passat", name: "Comfortline" },
  { id: "passat-highline", modelId: "passat", name: "Highline" },
  
  // Ford EcoSport Trims
  { id: "ecosport-ambiente", modelId: "ecosport", name: "Ambiente" },
  { id: "ecosport-trend", modelId: "ecosport", name: "Trend" },
  { id: "ecosport-titanium", modelId: "ecosport", name: "Titanium" },
  { id: "ecosport-s", modelId: "ecosport", name: "S" },
  
  // Ford Figo Trims
  { id: "figo-ambiente", modelId: "figo", name: "Ambiente" },
  { id: "figo-trend", modelId: "figo", name: "Trend" },
  { id: "figo-titanium", modelId: "figo", name: "Titanium" },
  { id: "figo-titanium-blu", modelId: "figo", name: "Titanium Blu" },
  
  // Ford Aspire Trims
  { id: "aspire-ambiente", modelId: "aspire", name: "Ambiente" },
  { id: "aspire-trend", modelId: "aspire", name: "Trend" },
  { id: "aspire-titanium", modelId: "aspire", name: "Titanium" },
  { id: "aspire-titanium-plus", modelId: "aspire", name: "Titanium Plus" },
  
  // Ford Endeavour Trims
  { id: "endeavour-trend", modelId: "endeavour", name: "Trend" },
  { id: "endeavour-titanium", modelId: "endeavour", name: "Titanium" },
  { id: "endeavour-titanium-plus", modelId: "endeavour", name: "Titanium Plus" },
  { id: "endeavour-sport", modelId: "endeavour", name: "Sport" },
  
  // Citroen C3 Trims
  { id: "c3-live", modelId: "c3", name: "Live" },
  { id: "c3-feel", modelId: "c3", name: "Feel" },
  { id: "c3-shine", modelId: "c3", name: "Shine" },
  
  // Citroen C5 Aircross Trims
  { id: "c5-aircross-feel", modelId: "c5-aircross", name: "Feel" },
  { id: "c5-aircross-shine", modelId: "c5-aircross", name: "Shine" },
  
  // Citroen C3 Aircross Trims
  { id: "c3-aircross-you", modelId: "c3-aircross", name: "You" },
  { id: "c3-aircross-plus", modelId: "c3-aircross", name: "Plus" },
  { id: "c3-aircross-max", modelId: "c3-aircross", name: "Max" },
  
  // Citroen Basalt Trims
  { id: "basalt-live", modelId: "basalt", name: "Live" },
  { id: "basalt-feel", modelId: "basalt", name: "Feel" },
  { id: "basalt-shine", modelId: "basalt", name: "Shine" },
  
  // MG Hector Trims
  { id: "hector-style", modelId: "hector", name: "Style" },
  { id: "hector-shine", modelId: "hector", name: "Shine" },
  { id: "hector-smart", modelId: "hector", name: "Smart" },
  { id: "hector-sharp", modelId: "hector", name: "Sharp" },
  { id: "hector-select", modelId: "hector", name: "Select" },
  
  // MG Astor Trims
  { id: "astor-style", modelId: "astor", name: "Style" },
  { id: "astor-super", modelId: "astor", name: "Super" },
  { id: "astor-smart", modelId: "astor", name: "Smart" },
  { id: "astor-sharp", modelId: "astor", name: "Sharp" },
  { id: "astor-savvy", modelId: "astor", name: "Savvy" },
  
  // MG ZS EV Trims
  { id: "zs-ev-excite", modelId: "zs-ev", name: "Excite" },
  { id: "zs-ev-exclusive", modelId: "zs-ev", name: "Exclusive" },
  
  // MG Gloster Trims
  { id: "gloster-super", modelId: "gloster", name: "Super" },
  { id: "gloster-smart", modelId: "gloster", name: "Smart" },
  { id: "gloster-sharp", modelId: "gloster", name: "Sharp" },
  { id: "gloster-savvy", modelId: "gloster", name: "Savvy" },
  
  // MG Comet Trims
  { id: "comet-pace", modelId: "comet", name: "Pace" },
  { id: "comet-play", modelId: "comet", name: "Play" },
  { id: "comet-plush", modelId: "comet", name: "Plush" },
];

// Car Variants (engine & feature combinations)
export const carVariants: CarVariant[] = [
  // Swift Variants
  { id: "swift-lxi-petrol", trimId: "swift-lxi", name: "1.2L Petrol MT" },
  { id: "swift-vxi-petrol", trimId: "swift-vxi", name: "1.2L Petrol MT" },
  { id: "swift-vxi-amt", trimId: "swift-vxi", name: "1.2L Petrol AMT" },
  { id: "swift-zxi-petrol", trimId: "swift-zxi", name: "1.2L Petrol MT" },
  { id: "swift-zxi-amt", trimId: "swift-zxi", name: "1.2L Petrol AMT" },
  { id: "swift-zxi-plus-petrol", trimId: "swift-zxi-plus", name: "1.2L Petrol MT" },
  { id: "swift-zxi-plus-amt", trimId: "swift-zxi-plus", name: "1.2L Petrol AMT" },
  
  // Baleno Variants
  { id: "baleno-sigma-petrol", trimId: "baleno-sigma", name: "1.2L Petrol MT" },
  { id: "baleno-delta-petrol", trimId: "baleno-delta", name: "1.2L Petrol MT" },
  { id: "baleno-delta-amt", trimId: "baleno-delta", name: "1.2L Petrol AMT" },
  { id: "baleno-zeta-petrol", trimId: "baleno-zeta", name: "1.2L Petrol MT" },
  { id: "baleno-zeta-amt", trimId: "baleno-zeta", name: "1.2L Petrol AMT" },
  { id: "baleno-alpha-petrol", trimId: "baleno-alpha", name: "1.2L Petrol MT" },
  { id: "baleno-alpha-amt", trimId: "baleno-alpha", name: "1.2L Petrol AMT" },
  
  // Creta Variants
  { id: "creta-e-petrol", trimId: "creta-e", name: "1.5L Petrol MT" },
  { id: "creta-ex-petrol", trimId: "creta-ex", name: "1.5L Petrol MT" },
  { id: "creta-s-petrol", trimId: "creta-s", name: "1.5L Petrol MT" },
  { id: "creta-s-diesel", trimId: "creta-s", name: "1.5L Diesel MT" },
  { id: "creta-sx-petrol", trimId: "creta-sx", name: "1.5L Petrol MT" },
  { id: "creta-sx-ivt", trimId: "creta-sx", name: "1.5L Petrol IVT" },
  { id: "creta-sx-diesel", trimId: "creta-sx", name: "1.5L Diesel MT" }
];

// Define fuel types
export const fuelTypes: FuelType[] = [
  { id: "petrol", name: "Petrol" },
  { id: "diesel", name: "Diesel" },
  { id: "cng", name: "CNG" },
  { id: "electric", name: "Electric" },
  { id: "hybrid", name: "Hybrid" },
  { id: "plug-in-hybrid", name: "Plug-in Hybrid" }
];

// Define transmission types
export const transmissionTypes: TransmissionType[] = [
  { id: "manual", name: "Manual" },
  { id: "automatic", name: "Automatic" },
  { id: "amt", name: "AMT (Automated Manual)" },
  { id: "cvt", name: "CVT" },
  { id: "dct", name: "DCT (Dual Clutch)" },
  { id: "torque-converter", name: "Torque Converter" }
];

// Define body types
export const bodyTypes: BodyType[] = [
  { id: "hatchback", name: "Hatchback" },
  { id: "sedan", name: "Sedan" },
  { id: "suv", name: "SUV" },
  { id: "muv", name: "MUV" },
  { id: "crossover", name: "Crossover" },
  { id: "coupe", name: "Coupe" },
  { id: "convertible", name: "Convertible" },
  { id: "pickup", name: "Pickup Truck" }
];

// Define states
export const states: State[] = [
  { id: "an", name: "Andaman and Nicobar Islands", prefix: "AN" },
  { id: "ap", name: "Andhra Pradesh", prefix: "AP" },
  { id: "ar", name: "Arunachal Pradesh", prefix: "AR" },
  { id: "as", name: "Assam", prefix: "AS" },
  { id: "br", name: "Bihar", prefix: "BR" },
  { id: "ch", name: "Chandigarh", prefix: "CH" },
  { id: "ct", name: "Chhattisgarh", prefix: "CG" },
  { id: "dd", name: "Daman and Diu", prefix: "DD" },
  { id: "dl", name: "Delhi", prefix: "DL" },
  { id: "dn", name: "Dadra and Nagar Haveli", prefix: "DN" },
  { id: "ga", name: "Goa", prefix: "GA" },
  { id: "gj", name: "Gujarat", prefix: "GJ" },
  { id: "hp", name: "Himachal Pradesh", prefix: "HP" },
  { id: "hr", name: "Haryana", prefix: "HR" },
  { id: "jh", name: "Jharkhand", prefix: "JH" },
  { id: "jk", name: "Jammu and Kashmir", prefix: "JK" },
  { id: "ka", name: "Karnataka", prefix: "KA" },
  { id: "kl", name: "Kerala", prefix: "KL" },
  { id: "la", name: "Ladakh", prefix: "LA" },
  { id: "ld", name: "Lakshadweep", prefix: "LD" },
  { id: "mh", name: "Maharashtra", prefix: "MH" },
  { id: "ml", name: "Meghalaya", prefix: "ML" },
  { id: "mn", name: "Manipur", prefix: "MN" },
  { id: "mp", name: "Madhya Pradesh", prefix: "MP" },
  { id: "mz", name: "Mizoram", prefix: "MZ" },
  { id: "nl", name: "Nagaland", prefix: "NL" },
  { id: "or", name: "Odisha", prefix: "OD" },
  { id: "pb", name: "Punjab", prefix: "PB" },
  { id: "py", name: "Puducherry", prefix: "PY" },
  { id: "rj", name: "Rajasthan", prefix: "RJ" },
  { id: "sk", name: "Sikkim", prefix: "SK" },
  { id: "tg", name: "Telangana", prefix: "TS" },
  { id: "tn", name: "Tamil Nadu", prefix: "TN" },
  { id: "tr", name: "Tripura", prefix: "TR" },
  { id: "up", name: "Uttar Pradesh", prefix: "UP" },
  { id: "uk", name: "Uttarakhand", prefix: "UK" },
  { id: "wb", name: "West Bengal", prefix: "WB" }
];

// Define cities
export const cities: City[] = [
  // Andaman and Nicobar Islands
  { id: "port-blair", stateId: "an", name: "Port Blair" },
  { id: "havelock", stateId: "an", name: "Havelock Island" },
  { id: "neil-island", stateId: "an", name: "Neil Island" },
  { id: "diglipur", stateId: "an", name: "Diglipur" },

  // Andhra Pradesh
  { id: "visakhapatnam", stateId: "ap", name: "Visakhapatnam" },
  { id: "vijayawada", stateId: "ap", name: "Vijayawada" },
  { id: "tirupati", stateId: "ap", name: "Tirupati" },
  { id: "guntur", stateId: "ap", name: "Guntur" },
  { id: "nellore", stateId: "ap", name: "Nellore" },
  { id: "kurnool", stateId: "ap", name: "Kurnool" },
  { id: "kakinada", stateId: "ap", name: "Kakinada" },
  { id: "rajahmundry", stateId: "ap", name: "Rajahmundry" },
  { id: "anantapur", stateId: "ap", name: "Anantapur" },
  { id: "kadapa", stateId: "ap", name: "Kadapa" },

  // Arunachal Pradesh
  { id: "itanagar", stateId: "ar", name: "Itanagar" },
  { id: "naharlagun", stateId: "ar", name: "Naharlagun" },
  { id: "pasighat", stateId: "ar", name: "Pasighat" },
  { id: "tawang", stateId: "ar", name: "Tawang" },

  // Assam
  { id: "guwahati", stateId: "as", name: "Guwahati" },
  { id: "silchar", stateId: "as", name: "Silchar" },
  { id: "dibrugarh", stateId: "as", name: "Dibrugarh" },
  { id: "jorhat", stateId: "as", name: "Jorhat" },
  { id: "nagaon", stateId: "as", name: "Nagaon" },
  { id: "tinsukia", stateId: "as", name: "Tinsukia" },
  { id: "tezpur", stateId: "as", name: "Tezpur" },

  // Bihar
  { id: "patna", stateId: "br", name: "Patna" },
  { id: "gaya", stateId: "br", name: "Gaya" },
  { id: "muzaffarpur", stateId: "br", name: "Muzaffarpur" },
  { id: "bhagalpur", stateId: "br", name: "Bhagalpur" },
  { id: "darbhanga", stateId: "br", name: "Darbhanga" },
  { id: "arrah", stateId: "br", name: "Arrah" },
  { id: "purnea", stateId: "br", name: "Purnea" },
  { id: "begusarai", stateId: "br", name: "Begusarai" },
  { id: "katihar", stateId: "br", name: "Katihar" },
  { id: "munger", stateId: "br", name: "Munger" },

  // Chandigarh
  { id: "chandigarh", stateId: "ch", name: "Chandigarh" },

  // Chhattisgarh
  { id: "raipur", stateId: "ct", name: "Raipur" },
  { id: "bhilai", stateId: "ct", name: "Bhilai" },
  { id: "bilaspur", stateId: "ct", name: "Bilaspur" },
  { id: "korba", stateId: "ct", name: "Korba" },
  { id: "durg", stateId: "ct", name: "Durg" },
  { id: "jagdalpur", stateId: "ct", name: "Jagdalpur" },
  { id: "rajnandgaon", stateId: "ct", name: "Rajnandgaon" },

  // Daman and Diu
  { id: "daman", stateId: "dd", name: "Daman" },
  { id: "diu", stateId: "dd", name: "Diu" },

  // Delhi
  { id: "delhi-central", stateId: "dl", name: "Central Delhi" },
  { id: "delhi-east", stateId: "dl", name: "East Delhi" },
  { id: "delhi-west", stateId: "dl", name: "West Delhi" },
  { id: "delhi-north", stateId: "dl", name: "North Delhi" },
  { id: "delhi-south", stateId: "dl", name: "South Delhi" },
  { id: "delhi-new", stateId: "dl", name: "New Delhi" },
  { id: "delhi-shahdara", stateId: "dl", name: "Shahdara" },
  { id: "delhi-dwarka", stateId: "dl", name: "Dwarka" },
  { id: "delhi-rohini", stateId: "dl", name: "Rohini" },
  { id: "delhi-pitampura", stateId: "dl", name: "Pitampura" },

  // Dadra and Nagar Haveli
  { id: "silvassa", stateId: "dn", name: "Silvassa" },

  // Goa
  { id: "panaji", stateId: "ga", name: "Panaji" },
  { id: "margao", stateId: "ga", name: "Margao" },
  { id: "vasco", stateId: "ga", name: "Vasco da Gama" },
  { id: "mapusa", stateId: "ga", name: "Mapusa" },
  { id: "ponda", stateId: "ga", name: "Ponda" },

  // Gujarat
  { id: "ahmedabad", stateId: "gj", name: "Ahmedabad" },
  { id: "surat", stateId: "gj", name: "Surat" },
  { id: "vadodara", stateId: "gj", name: "Vadodara" },
  { id: "rajkot", stateId: "gj", name: "Rajkot" },
  { id: "bhavnagar", stateId: "gj", name: "Bhavnagar" },
  { id: "jamnagar", stateId: "gj", name: "Jamnagar" },
  { id: "gandhinagar", stateId: "gj", name: "Gandhinagar" },
  { id: "junagadh", stateId: "gj", name: "Junagadh" },
  { id: "anand", stateId: "gj", name: "Anand" },
  { id: "navsari", stateId: "gj", name: "Navsari" },
  { id: "vapi", stateId: "gj", name: "Vapi" },

  // Himachal Pradesh
  { id: "shimla", stateId: "hp", name: "Shimla" },
  { id: "dharamshala", stateId: "hp", name: "Dharamshala" },
  { id: "mandi", stateId: "hp", name: "Mandi" },
  { id: "solan", stateId: "hp", name: "Solan" },
  { id: "kullu", stateId: "hp", name: "Kullu" },
  { id: "manali", stateId: "hp", name: "Manali" },
  { id: "hamirpur", stateId: "hp", name: "Hamirpur" },

  // Haryana
  { id: "gurgaon", stateId: "hr", name: "Gurugram" },
  { id: "faridabad", stateId: "hr", name: "Faridabad" },
  { id: "hisar", stateId: "hr", name: "Hisar" },
  { id: "panipat", stateId: "hr", name: "Panipat" },
  { id: "ambala", stateId: "hr", name: "Ambala" },
  { id: "rohtak", stateId: "hr", name: "Rohtak" },
  { id: "karnal", stateId: "hr", name: "Karnal" },
  { id: "sonipat", stateId: "hr", name: "Sonipat" },
  { id: "yamunanagar", stateId: "hr", name: "Yamunanagar" },
  { id: "panchkula", stateId: "hr", name: "Panchkula" },

  // Jharkhand
  { id: "ranchi", stateId: "jh", name: "Ranchi" },
  { id: "jamshedpur", stateId: "jh", name: "Jamshedpur" },
  { id: "dhanbad", stateId: "jh", name: "Dhanbad" },
  { id: "bokaro", stateId: "jh", name: "Bokaro Steel City" },
  { id: "hazaribagh", stateId: "jh", name: "Hazaribagh" },
  { id: "deoghar", stateId: "jh", name: "Deoghar" },

  // Jammu and Kashmir
  { id: "srinagar", stateId: "jk", name: "Srinagar" },
  { id: "jammu", stateId: "jk", name: "Jammu" },
  { id: "anantnag", stateId: "jk", name: "Anantnag" },
  { id: "baramulla", stateId: "jk", name: "Baramulla" },
  { id: "kathua", stateId: "jk", name: "Kathua" },

  // Karnataka
  { id: "bangalore", stateId: "ka", name: "Bengaluru" },
  { id: "mysore", stateId: "ka", name: "Mysuru" },
  { id: "hubli", stateId: "ka", name: "Hubli-Dharwad" },
  { id: "mangalore", stateId: "ka", name: "Mangaluru" },
  { id: "belgaum", stateId: "ka", name: "Belagavi" },
  { id: "gulbarga", stateId: "ka", name: "Kalaburagi" },
  { id: "davanagere", stateId: "ka", name: "Davanagere" },
  { id: "bellary", stateId: "ka", name: "Ballari" },
  { id: "shimoga", stateId: "ka", name: "Shivamogga" },
  { id: "tumkur", stateId: "ka", name: "Tumakuru" },
  { id: "udupi", stateId: "ka", name: "Udupi" },

  // Kerala
  { id: "thiruvananthapuram", stateId: "kl", name: "Thiruvananthapuram" },
  { id: "kochi", stateId: "kl", name: "Kochi" },
  { id: "kozhikode", stateId: "kl", name: "Kozhikode" },
  { id: "thrissur", stateId: "kl", name: "Thrissur" },
  { id: "kollam", stateId: "kl", name: "Kollam" },
  { id: "palakkad", stateId: "kl", name: "Palakkad" },
  { id: "alappuzha", stateId: "kl", name: "Alappuzha" },
  { id: "kannur", stateId: "kl", name: "Kannur" },

  // Ladakh
  { id: "leh", stateId: "la", name: "Leh" },
  { id: "kargil", stateId: "la", name: "Kargil" },

  // Lakshadweep
  { id: "kavaratti", stateId: "ld", name: "Kavaratti" },

  // Maharashtra
  { id: "mumbai", stateId: "mh", name: "Mumbai" },
  { id: "pune", stateId: "mh", name: "Pune" },
  { id: "nagpur", stateId: "mh", name: "Nagpur" },
  { id: "thane", stateId: "mh", name: "Thane" },
  { id: "nashik", stateId: "mh", name: "Nashik" },
  { id: "aurangabad", stateId: "mh", name: "Aurangabad" },
  { id: "solapur", stateId: "mh", name: "Solapur" },
  { id: "amravati", stateId: "mh", name: "Amravati" },
  { id: "kolhapur", stateId: "mh", name: "Kolhapur" },
  { id: "akola", stateId: "mh", name: "Akola" },
  { id: "navi-mumbai", stateId: "mh", name: "Navi Mumbai" },
  { id: "nanded", stateId: "mh", name: "Nanded" },

  // Meghalaya
  { id: "shillong", stateId: "ml", name: "Shillong" },
  { id: "tura", stateId: "ml", name: "Tura" },
  { id: "jowai", stateId: "ml", name: "Jowai" },

  // Manipur
  { id: "imphal", stateId: "mn", name: "Imphal" },
  { id: "thoubal", stateId: "mn", name: "Thoubal" },

  // Madhya Pradesh
  { id: "bhopal", stateId: "mp", name: "Bhopal" },
  { id: "indore", stateId: "mp", name: "Indore" },
  { id: "jabalpur", stateId: "mp", name: "Jabalpur" },
  { id: "gwalior", stateId: "mp", name: "Gwalior" },
  { id: "ujjain", stateId: "mp", name: "Ujjain" },
  { id: "sagar", stateId: "mp", name: "Sagar" },
  { id: "dewas", stateId: "mp", name: "Dewas" },
  { id: "satna", stateId: "mp", name: "Satna" },
  { id: "ratlam", stateId: "mp", name: "Ratlam" },
  { id: "rewa", stateId: "mp", name: "Rewa" },

  // Mizoram
  { id: "aizawl", stateId: "mz", name: "Aizawl" },
  { id: "lunglei", stateId: "mz", name: "Lunglei" },

  // Nagaland
  { id: "kohima", stateId: "nl", name: "Kohima" },
  { id: "dimapur", stateId: "nl", name: "Dimapur" },
  { id: "mokokchung", stateId: "nl", name: "Mokokchung" },

  // Odisha
  { id: "bhubaneswar", stateId: "or", name: "Bhubaneswar" },
  { id: "cuttack", stateId: "or", name: "Cuttack" },
  { id: "rourkela", stateId: "or", name: "Rourkela" },
  { id: "berhampur", stateId: "or", name: "Berhampur" },
  { id: "sambalpur", stateId: "or", name: "Sambalpur" },
  { id: "puri", stateId: "or", name: "Puri" },
  { id: "balasore", stateId: "or", name: "Balasore" },

  // Punjab
  { id: "ludhiana", stateId: "pb", name: "Ludhiana" },
  { id: "amritsar", stateId: "pb", name: "Amritsar" },
  { id: "jalandhar", stateId: "pb", name: "Jalandhar" },
  { id: "patiala", stateId: "pb", name: "Patiala" },
  { id: "bathinda", stateId: "pb", name: "Bathinda" },
  { id: "mohali", stateId: "pb", name: "Mohali" },
  { id: "pathankot", stateId: "pb", name: "Pathankot" },
  { id: "hoshiarpur", stateId: "pb", name: "Hoshiarpur" },

  // Puducherry
  { id: "puducherry", stateId: "py", name: "Puducherry" },
  { id: "karaikal", stateId: "py", name: "Karaikal" },
  { id: "mahe", stateId: "py", name: "Mahe" },
  { id: "yanam", stateId: "py", name: "Yanam" },

  // Rajasthan
  { id: "jaipur", stateId: "rj", name: "Jaipur" },
  { id: "jodhpur", stateId: "rj", name: "Jodhpur" },
  { id: "kota", stateId: "rj", name: "Kota" },
  { id: "bikaner", stateId: "rj", name: "Bikaner" },
  { id: "ajmer", stateId: "rj", name: "Ajmer" },
  { id: "udaipur", stateId: "rj", name: "Udaipur" },
  { id: "sikar", stateId: "rj", name: "Sikar" },
  { id: "bhilwara", stateId: "rj", name: "Bhilwara" },
  { id: "alwar", stateId: "rj", name: "Alwar" },
  { id: "bharatpur", stateId: "rj", name: "Bharatpur" },

  // Sikkim
  { id: "gangtok", stateId: "sk", name: "Gangtok" },
  { id: "namchi", stateId: "sk", name: "Namchi" },

  // Telangana
  { id: "hyderabad", stateId: "tg", name: "Hyderabad" },
  { id: "warangal", stateId: "tg", name: "Warangal" },
  { id: "nizamabad", stateId: "tg", name: "Nizamabad" },
  { id: "karimnagar", stateId: "tg", name: "Karimnagar" },
  { id: "khammam", stateId: "tg", name: "Khammam" },
  { id: "secunderabad", stateId: "tg", name: "Secunderabad" },
  { id: "mahbubnagar", stateId: "tg", name: "Mahbubnagar" },
  { id: "nalgonda", stateId: "tg", name: "Nalgonda" },

  // Tamil Nadu
  { id: "chennai", stateId: "tn", name: "Chennai" },
  { id: "coimbatore", stateId: "tn", name: "Coimbatore" },
  { id: "madurai", stateId: "tn", name: "Madurai" },
  { id: "trichy", stateId: "tn", name: "Tiruchirappalli" },
  { id: "salem", stateId: "tn", name: "Salem" },
  { id: "tirunelveli", stateId: "tn", name: "Tirunelveli" },
  { id: "tiruppur", stateId: "tn", name: "Tiruppur" },
  { id: "vellore", stateId: "tn", name: "Vellore" },
  { id: "erode", stateId: "tn", name: "Erode" },
  { id: "thoothukkudi", stateId: "tn", name: "Thoothukkudi" },
  { id: "kanchipuram", stateId: "tn", name: "Kanchipuram" },
  { id: "thanjavur", stateId: "tn", name: "Thanjavur" },

  // Tripura
  { id: "agartala", stateId: "tr", name: "Agartala" },
  { id: "udaipur-tripura", stateId: "tr", name: "Udaipur" },

  // Uttar Pradesh
  { id: "lucknow", stateId: "up", name: "Lucknow" },
  { id: "kanpur", stateId: "up", name: "Kanpur" },
  { id: "ghaziabad", stateId: "up", name: "Ghaziabad" },
  { id: "agra", stateId: "up", name: "Agra" },
  { id: "varanasi", stateId: "up", name: "Varanasi" },
  { id: "meerut", stateId: "up", name: "Meerut" },
  { id: "allahabad", stateId: "up", name: "Prayagraj" },
  { id: "bareilly", stateId: "up", name: "Bareilly" },
  { id: "aligarh", stateId: "up", name: "Aligarh" },
  { id: "moradabad", stateId: "up", name: "Moradabad" },
  { id: "saharanpur", stateId: "up", name: "Saharanpur" },
  { id: "gorakhpur", stateId: "up", name: "Gorakhpur" },
  { id: "noida", stateId: "up", name: "Noida" },
  { id: "jhansi", stateId: "up", name: "Jhansi" },
  { id: "mathura", stateId: "up", name: "Mathura" },

  // Uttarakhand
  { id: "dehradun", stateId: "uk", name: "Dehradun" },
  { id: "haridwar", stateId: "uk", name: "Haridwar" },
  { id: "roorkee", stateId: "uk", name: "Roorkee" },
  { id: "haldwani", stateId: "uk", name: "Haldwani" },
  { id: "rudrapur", stateId: "uk", name: "Rudrapur" },
  { id: "kashipur", stateId: "uk", name: "Kashipur" },
  { id: "rishikesh", stateId: "uk", name: "Rishikesh" },
  { id: "nainital", stateId: "uk", name: "Nainital" },
  { id: "mussoorie", stateId: "uk", name: "Mussoorie" },

  // West Bengal
  { id: "kolkata", stateId: "wb", name: "Kolkata" },
  { id: "howrah", stateId: "wb", name: "Howrah" },
  { id: "durgapur", stateId: "wb", name: "Durgapur" },
  { id: "asansol", stateId: "wb", name: "Asansol" },
  { id: "siliguri", stateId: "wb", name: "Siliguri" },
  { id: "bardhaman", stateId: "wb", name: "Bardhaman" },
  { id: "malda", stateId: "wb", name: "Malda" },
  { id: "kharagpur", stateId: "wb", name: "Kharagpur" },
  { id: "darjeeling", stateId: "wb", name: "Darjeeling" },
  { id: "jalpaiguri", stateId: "wb", name: "Jalpaiguri" }
];

// Utility functions
export function getModelsByMake(makeId: string): CarModel[] {
  return carModels.filter(model => model.makeId === makeId);
}

export function getTrimsByModel(modelId: string): CarTrim[] {
  return carTrims.filter(trim => trim.modelId === modelId);
}

export function getVariantsByTrim(trimId: string): CarVariant[] {
  return carVariants.filter(variant => variant.trimId === trimId);
}

export function getCitiesByState(stateId: string): City[] {
  return cities.filter(city => city.stateId === stateId);
}
