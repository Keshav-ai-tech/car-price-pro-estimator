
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
  { id: "creta-sx-diesel", trimId: "creta-sx", name: "1.5L Diesel MT" },
  { id: "creta-sx-turbo", trimId: "creta-sx", name: "1.4L Turbo Petrol DCT" },
  { id: "creta-sx-o-diesel-at", trimId: "creta-sx-o", name: "1.5L Diesel AT" },
  { id: "creta-sx-o-petrol", trimId: "creta-sx-o", name: "1.5L Petrol MT" },
  
  // Nexon Variants
  { id: "nexon-xe-petrol", trimId: "nexon-xe", name: "1.2L Petrol MT" },
  { id: "nexon-xe-diesel", trimId: "nexon-xe", name: "1.5L Diesel MT" },
  { id: "nexon-xm-petrol", trimId: "nexon-xm", name: "1.2L Petrol MT" },
  { id: "nexon-xm-diesel", trimId: "nexon-xm", name: "1.5L Diesel MT" },
  { id: "nexon-xz-petrol", trimId: "nexon-xz", name: "1.2L Petrol MT" },
  { id: "nexon-xz-diesel", trimId: "nexon-xz", name: "1.5L Diesel MT" },
  { id: "nexon-xz-plus-petrol", trimId: "nexon-xz-plus", name: "1.2L Petrol MT" },
  { id: "nexon-xz-plus-diesel", trimId: "nexon-xz-plus", name: "1.5L Diesel MT" },
  { id: "nexon-xz-plus-dca", trimId: "nexon-xz-plus", name: "1.2L Petrol DCA" },
  { id: "nexon-xz-plus-diesel-amt", trimId: "nexon-xz-plus", name: "1.5L Diesel AMT" },

  // Scorpio Variants
  { id: "scorpio-s3-diesel", trimId: "scorpio-s3", name: "2.2L Diesel MT" },
  { id: "scorpio-s5-diesel", trimId: "scorpio-s5", name: "2.2L Diesel MT" },
  { id: "scorpio-s7-diesel", trimId: "scorpio-s7", name: "2.2L Diesel MT" },
  { id: "scorpio-s9-diesel", trimId: "scorpio-s9", name: "2.2L Diesel MT" },
  { id: "scorpio-s11-diesel", trimId: "scorpio-s11", name: "2.2L Diesel MT" },
  
  // Thar Variants
  { id: "thar-ax-petrol", trimId: "thar-ax", name: "2.0L Petrol MT" },
  { id: "thar-ax-diesel", trimId: "thar-ax", name: "2.2L Diesel MT" },
  { id: "thar-ax-o-petrol-mt", trimId: "thar-ax-o", name: "2.0L Petrol MT" },
  { id: "thar-ax-o-petrol-at", trimId: "thar-ax-o", name: "2.0L Petrol AT" },
  { id: "thar-ax-o-diesel-mt", trimId: "thar-ax-o", name: "2.2L Diesel MT" },
  { id: "thar-ax-o-diesel-at", trimId: "thar-ax-o", name: "2.2L Diesel AT" },
  { id: "thar-lx-petrol-mt", trimId: "thar-lx", name: "2.0L Petrol MT" },
  { id: "thar-lx-petrol-at", trimId: "thar-lx", name: "2.0L Petrol AT" },
  { id: "thar-lx-diesel-mt", trimId: "thar-lx", name: "2.2L Diesel MT" },
  { id: "thar-lx-diesel-at", trimId: "thar-lx", name: "2.2L Diesel AT" },
  
  // Seltos Variants
  { id: "seltos-hte-g", trimId: "seltos-hte", name: "1.5L Petrol MT" },
  { id: "seltos-hte-d", trimId: "seltos-hte", name: "1.5L Diesel MT" },
  { id: "seltos-htk-g", trimId: "seltos-htk", name: "1.5L Petrol MT" },
  { id: "seltos-htk-d", trimId: "seltos-htk", name: "1.5L Diesel MT" },
  { id: "seltos-htk-plus-g", trimId: "seltos-htk-plus", name: "1.5L Petrol MT" },
  { id: "seltos-htk-plus-g-ivt", trimId: "seltos-htk-plus", name: "1.5L Petrol IVT" },
  { id: "seltos-htk-plus-d", trimId: "seltos-htk-plus", name: "1.5L Diesel MT" },
  { id: "seltos-htk-plus-d-at", trimId: "seltos-htk-plus", name: "1.5L Diesel AT" },
  { id: "seltos-htx-g", trimId: "seltos-htx", name: "1.5L Petrol MT" },
  { id: "seltos-htx-g-ivt", trimId: "seltos-htx", name: "1.5L Petrol IVT" },
  { id: "seltos-htx-d", trimId: "seltos-htx", name: "1.5L Diesel MT" },
  
  // City Variants
  { id: "city-v-petrol", trimId: "city-v", name: "1.5L Petrol MT" },
  { id: "city-v-cvt", trimId: "city-v", name: "1.5L Petrol CVT" },
  { id: "city-vx-petrol", trimId: "city-vx", name: "1.5L Petrol MT" },
  { id: "city-vx-cvt", trimId: "city-vx", name: "1.5L Petrol CVT" },
  { id: "city-zx-petrol", trimId: "city-zx", name: "1.5L Petrol MT" },
  { id: "city-zx-cvt", trimId: "city-zx", name: "1.5L Petrol CVT" },
  
  // Innova Variants
  { id: "innova-g-petrol", trimId: "innova-g", name: "2.0L Petrol MT" },
  { id: "innova-g-petrol-at", trimId: "innova-g", name: "2.0L Petrol AT" },
  { id: "innova-gx-petrol", trimId: "innova-gx", name: "2.0L Petrol MT" },
  { id: "innova-gx-petrol-at", trimId: "innova-gx", name: "2.0L Petrol AT" },
  { id: "innova-gx-diesel", trimId: "innova-gx", name: "2.4L Diesel MT" },
  { id: "innova-gx-diesel-at", trimId: "innova-gx", name: "2.4L Diesel AT" },
  { id: "innova-vx-petrol-at", trimId: "innova-vx", name: "2.0L Petrol AT" },
  { id: "innova-vx-diesel-at", trimId: "innova-vx", name: "2.4L Diesel AT" },
  { id: "innova-zx-petrol-at", trimId: "innova-zx", name: "2.0L Petrol AT" },
  { id: "innova-zx-diesel-at", trimId: "innova-zx", name: "2.4L Diesel AT" },
  
  // C-Class Variants
  { id: "c-class-c200-9g", trimId: "c-class-c200", name: "2.0L Petrol 9G-TRONIC" },
  { id: "c-class-c220d-9g", trimId: "c-class-c220d", name: "2.0L Diesel 9G-TRONIC" },
  { id: "c-class-c300d-9g", trimId: "c-class-c300d", name: "2.0L Diesel 9G-TRONIC" },
  
  // E-Class Variants
  { id: "e-class-e200-9g", trimId: "e-class-e200", name: "2.0L Petrol 9G-TRONIC" },
  { id: "e-class-e200-exclusive-9g", trimId: "e-class-e200-exclusive", name: "2.0L Petrol 9G-TRONIC" },
  { id: "e-class-e220d-9g", trimId: "e-class-e220d", name: "2.0L Diesel 9G-TRONIC" },
  { id: "e-class-e350d-9g", trimId: "e-class-e350d", name: "3.0L Diesel 9G-TRONIC" },
  
  // S-Class Variants
  { id: "s-class-s350d-9g", trimId: "s-class-s350d", name: "3.0L Diesel 9G-TRONIC" },
  { id: "s-class-s400d-9g", trimId: "s-class-s400d", name: "3.0L Diesel 9G-TRONIC" },
  { id: "s-class-s450-9g", trimId: "s-class-s450", name: "3.0L Petrol 9G-TRONIC" },
  { id: "s-class-maybach-9g", trimId: "s-class-maybach", name: "4.0L Petrol 9G-TRONIC" },
  
  // 3 Series Variants
  { id: "3-series-320d-sportline", trimId: "3-series-320d", name: "2.0L Diesel 8-Speed AT" },
  { id: "3-series-330i-msport", trimId: "3-series-330i", name: "2.0L Petrol 8-Speed AT" },
  { id: "3-series-320ld-luxuryline", trimId: "3-series-320ld", name: "2.0L Diesel 8-Speed AT" },
  
  // 5 Series Variants
  { id: "5-series-520d-luxuryline", trimId: "5-series-520d", name: "2.0L Diesel 8-Speed AT" },
  { id: "5-series-530i-msport", trimId: "5-series-530i", name: "2.0L Petrol 8-Speed AT" },
  { id: "5-series-530d-msport", trimId: "5-series-530d", name: "3.0L Diesel 8-Speed AT" },
  
  // A4 Variants
  { id: "a4-premium-40tfsi", trimId: "a4-premium", name: "2.0L Petrol 7-Speed DCT" },
  { id: "a4-premium-plus-40tfsi", trimId: "a4-premium-plus", name: "2.0L Petrol 7-Speed DCT" },
  { id: "a4-technology-40tfsi", trimId: "a4-technology", name: "2.0L Petrol 7-Speed DCT" },
  
  // Q5 Variants
  { id: "q5-premium-plus-45tfsi", trimId: "q5-premium-plus", name: "2.0L Petrol 7-Speed DCT" },
  { id: "q5-technology-45tfsi", trimId: "q5-technology", name: "2.0L Petrol 7-Speed DCT" },
];

// Fuel Types
export const fuelTypes: FuelType[] = [
  { id: "petrol", name: "Petrol" },
  { id: "diesel", name: "Diesel" },
  { id: "cng", name: "CNG" },
  { id: "hybrid", name: "Hybrid" },
  { id: "electric", name: "Electric" },
];

// Transmission Types
export const transmissionTypes: TransmissionType[] = [
  { id: "manual", name: "Manual" },
  { id: "automatic", name: "Automatic" },
  { id: "amt", name: "AMT" },
  { id: "cvt", name: "CVT" },
  { id: "dct", name: "DCT" },
];

// Body Types
export const bodyTypes: BodyType[] = [
  { id: "hatchback", name: "Hatchback" },
  { id: "sedan", name: "Sedan" },
  { id: "suv", name: "SUV" },
  { id: "muv", name: "MUV/MPV" },
  { id: "crossover", name: "Crossover" },
  { id: "coupe", name: "Coupe" },
  { id: "convertible", name: "Convertible" },
  { id: "pickup", name: "Pickup Truck" },
];

// States with registration prefixes
export const states: State[] = [
  { id: "delhi", name: "Delhi", prefix: "DL" },
  { id: "punjab", name: "Punjab", prefix: "PB" },
  { id: "haryana", name: "Haryana", prefix: "HR" },
  { id: "up", name: "Uttar Pradesh", prefix: "UP" },
  { id: "rajasthan", name: "Rajasthan", prefix: "RJ" },
  { id: "maharashtra", name: "Maharashtra", prefix: "MH" },
  { id: "karnataka", name: "Karnataka", prefix: "KA" },
  { id: "telangana", name: "Telangana", prefix: "TS" },
  { id: "tamil-nadu", name: "Tamil Nadu", prefix: "TN" },
  { id: "kerala", name: "Kerala", prefix: "KL" },
  { id: "gujarat", name: "Gujarat", prefix: "GJ" },
  { id: "mp", name: "Madhya Pradesh", prefix: "MP" },
  { id: "wb", name: "West Bengal", prefix: "WB" },
  { id: "ap", name: "Andhra Pradesh", prefix: "AP" },
];

// Cities for some states
export const cities: City[] = [
  // Delhi
  { id: "new-delhi", stateId: "delhi", name: "New Delhi" },
  { id: "north-delhi", stateId: "delhi", name: "North Delhi" },
  { id: "south-delhi", stateId: "delhi", name: "South Delhi" },
  { id: "east-delhi", stateId: "delhi", name: "East Delhi" },
  { id: "west-delhi", stateId: "delhi", name: "West Delhi" },
  
  // Punjab
  { id: "amritsar", stateId: "punjab", name: "Amritsar" },
  { id: "ludhiana", stateId: "punjab", name: "Ludhiana" },
  { id: "jalandhar", stateId: "punjab", name: "Jalandhar" },
  { id: "patiala", stateId: "punjab", name: "Patiala" },
  { id: "bathinda", stateId: "punjab", name: "Bathinda" },
  { id: "mohali", stateId: "punjab", name: "Mohali" },
  { id: "pathankot", stateId: "punjab", name: "Pathankot" },
  { id: "hoshiarpur", stateId: "punjab", name: "Hoshiarpur" },
  { id: "moga", stateId: "punjab", name: "Moga" },
  
  // Haryana
  { id: "gurgaon", stateId: "haryana", name: "Gurgaon" },
  { id: "faridabad", stateId: "haryana", name: "Faridabad" },
  { id: "hisar", stateId: "haryana", name: "Hisar" },
  { id: "panipat", stateId: "haryana", name: "Panipat" },
  { id: "ambala", stateId: "haryana", name: "Ambala" },
  { id: "rohtak", stateId: "haryana", name: "Rohtak" },
  { id: "karnal", stateId: "haryana", name: "Karnal" },
  { id: "sonipat", stateId: "haryana", name: "Sonipat" },
  
  // Maharashtra
  { id: "mumbai", stateId: "maharashtra", name: "Mumbai" },
  { id: "pune", stateId: "maharashtra", name: "Pune" },
  { id: "nagpur", stateId: "maharashtra", name: "Nagpur" },
  { id: "nashik", stateId: "maharashtra", name: "Nashik" },
  { id: "aurangabad", stateId: "maharashtra", name: "Aurangabad" },
  { id: "thane", stateId: "maharashtra", name: "Thane" },
  { id: "navi-mumbai", stateId: "maharashtra", name: "Navi Mumbai" },
  { id: "solapur", stateId: "maharashtra", name: "Solapur" },
  { id: "kolhapur", stateId: "maharashtra", name: "Kolhapur" },
  
  // Karnataka
  { id: "bengaluru", stateId: "karnataka", name: "Bengaluru" },
  { id: "mysuru", stateId: "karnataka", name: "Mysuru" },
  { id: "hubli", stateId: "karnataka", name: "Hubli" },
  { id: "mangaluru", stateId: "karnataka", name: "Mangaluru" },
  { id: "belagavi", stateId: "karnataka", name: "Belagavi" },
  
  // Telangana
  { id: "hyderabad", stateId: "telangana", name: "Hyderabad" },
  { id: "warangal", stateId: "telangana", name: "Warangal" },
  { id: "nizamabad", stateId: "telangana", name: "Nizamabad" },
  
  // Tamil Nadu
  { id: "chennai", stateId: "tamil-nadu", name: "Chennai" },
  { id: "coimbatore", stateId: "tamil-nadu", name: "Coimbatore" },
  { id: "madurai", stateId: "tamil-nadu", name: "Madurai" },
  { id: "salem", stateId: "tamil-nadu", name: "Salem" },
  { id: "trichy", stateId: "tamil-nadu", name: "Trichy" },
  
  // Add more cities for other states as needed
];

// Utility functions
export const getModelsByMake = (makeId: string): CarModel[] => {
  return carModels.filter(model => model.makeId === makeId);
};

export const getTrimsByModel = (modelId: string): CarTrim[] => {
  return carTrims.filter(trim => trim.modelId === modelId);
};

export const getVariantsByTrim = (trimId: string): CarVariant[] => {
  return carVariants.filter(variant => variant.trimId === trimId);
};

export const getCitiesByState = (stateId: string): City[] => {
  return cities.filter(city => city.stateId === stateId);
};

// Car images for display
export const carImages = {
  luxury: [
    "/placeholder.svg", // these are placeholder paths, replace with actual image URLs in a real application
    "/placeholder.svg",
    "/placeholder.svg",
  ],
  sedan: [
    "/placeholder.svg",
    "/placeholder.svg",
    "/placeholder.svg",
  ],
  suv: [
    "/placeholder.svg",
    "/placeholder.svg",
    "/placeholder.svg",
  ],
  hatchback: [
    "/placeholder.svg",
    "/placeholder.svg",
    "/placeholder.svg",
  ]
};
