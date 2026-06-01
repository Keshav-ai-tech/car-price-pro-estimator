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
  { id: "byd", name: "BYD" },
  { id: "volvo", name: "Volvo" },
  { id: "lexus", name: "Lexus" },
  { id: "jaguar", name: "Jaguar" },
  { id: "landrover", name: "Land Rover" },
  { id: "porsche", name: "Porsche" },
  { id: "mini", name: "MINI" },
  { id: "maserati", name: "Maserati" },
  { id: "isuzu", name: "Isuzu" },
  { id: "force", name: "Force Motors" },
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
  { id: "grandvitara", makeId: "maruti", name: "Grand Vitara" },
  { id: "fronx", makeId: "maruti", name: "Fronx" },
  { id: "jimny", makeId: "maruti", name: "Jimny" },
  { id: "invicto", makeId: "maruti", name: "Invicto" },
  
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
  { id: "exter", makeId: "hyundai", name: "Exter" },
  { id: "ioniq5", makeId: "hyundai", name: "Ioniq 5" },
  { id: "ioniq6", makeId: "hyundai", name: "Ioniq 6" },
  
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
  { id: "curvvev", makeId: "tata", name: "Curvv EV" },
  { id: "punchev", makeId: "tata", name: "Punch EV" },
  
  // Mahindra
  { id: "scorpio", makeId: "mahindra", name: "Scorpio" },
  { id: "thar", makeId: "mahindra", name: "Thar" },
  { id: "xuv700", makeId: "mahindra", name: "XUV700" },
  { id: "xuv300", makeId: "mahindra", name: "XUV300" },
  { id: "bolero", makeId: "mahindra", name: "Bolero" },
  { id: "marazzo", makeId: "mahindra", name: "Marazzo" },
  { id: "scorpioN", makeId: "mahindra", name: "Scorpio-N" },
  { id: "xuv400ev", makeId: "mahindra", name: "XUV400 EV" },
  { id: "tharroxx", makeId: "mahindra", name: "Thar ROXX" },
  { id: "xev9e", makeId: "mahindra", name: "XEV 9e" },
  { id: "be6e", makeId: "mahindra", name: "BE 6e" },
  { id: "xuv3xo", makeId: "mahindra", name: "XUV 3XO" },
  
  // Kia
  { id: "seltos", makeId: "kia", name: "Seltos" },
  { id: "sonet", makeId: "kia", name: "Sonet" },
  { id: "carnival", makeId: "kia", name: "Carnival" },
  { id: "carens", makeId: "kia", name: "Carens" },
  { id: "ev6", makeId: "kia", name: "EV6" },
  { id: "syros", makeId: "kia", name: "Syros" },
  { id: "ev9", makeId: "kia", name: "EV9" },
  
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
  { id: "taisor", makeId: "toyota", name: "Taisor" },
  { id: "rumion", makeId: "toyota", name: "Rumion" },
  { id: "landcruiser", makeId: "toyota", name: "Land Cruiser" },
  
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
  { id: "eqs", makeId: "mercedes", name: "EQS" },
  { id: "eqa", makeId: "mercedes", name: "EQA" },
  { id: "eqb", makeId: "mercedes", name: "EQB" },
  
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
  { id: "ix1", makeId: "bmw", name: "iX1" },
  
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
  { id: "etrongt", makeId: "audi", name: "e-tron GT" },
  { id: "q8etron", makeId: "audi", name: "Q8 e-tron" },
  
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
  { id: "kylaq", makeId: "skoda", name: "Kylaq" },
  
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
  { id: "windsor", makeId: "mg", name: "Windsor EV" },
  { id: "hectorplus", makeId: "mg", name: "Hector Plus" },
  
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
  { id: "ec3", makeId: "citroen", name: "eC3" },
  
  // BYD (NEW)
  { id: "seal", makeId: "byd", name: "Seal" },
  { id: "atto3", makeId: "byd", name: "Atto 3" },
  { id: "e6", makeId: "byd", name: "e6" },
  { id: "sealion7", makeId: "byd", name: "Sealion 7" },
  
  // Volvo (NEW)
  { id: "xc40", makeId: "volvo", name: "XC40" },
  { id: "xc60", makeId: "volvo", name: "XC60" },
  { id: "xc90", makeId: "volvo", name: "XC90" },
  { id: "s90", makeId: "volvo", name: "S90" },
  { id: "c40recharge", makeId: "volvo", name: "C40 Recharge" },

  // ============ EXPANDED CATALOG ============
  // ============ ADDITIONAL MODELS (EXISTING BRANDS) ============
  { id: "celerio", makeId: "maruti", name: "Celerio" },
  { id: "eeco", makeId: "maruti", name: "Eeco" },
  { id: "santro", makeId: "hyundai", name: "Santro" },
  { id: "grandi10nios", makeId: "hyundai", name: "Grand i10 Nios" },
  { id: "xcent", makeId: "hyundai", name: "Xcent" },
  { id: "civic", makeId: "honda", name: "Civic" },
  { id: "cityhybrid", makeId: "honda", name: "City Hybrid eHEV" },
  { id: "corolla", makeId: "toyota", name: "Corolla Altis" },
  { id: "yaris", makeId: "toyota", name: "Yaris" },
  { id: "etios", makeId: "toyota", name: "Etios" },
  { id: "golfgti", makeId: "volkswagen", name: "Golf GTI" },
  { id: "captur", makeId: "renault", name: "Captur" },
  { id: "lodgy", makeId: "renault", name: "Lodgy" },
  { id: "terrano", makeId: "nissan", name: "Terrano" },
  { id: "sunny", makeId: "nissan", name: "Sunny" },
  { id: "freestyle", makeId: "ford", name: "Freestyle" },
  { id: "mustang", makeId: "ford", name: "Mustang" },

  // ============ LEXUS ============
  { id: "es", makeId: "lexus", name: "ES" },
  { id: "nx", makeId: "lexus", name: "NX" },
  { id: "rx", makeId: "lexus", name: "RX" },
  { id: "lx", makeId: "lexus", name: "LX" },
  { id: "ls", makeId: "lexus", name: "LS" },
  { id: "lm", makeId: "lexus", name: "LM" },

  // ============ JAGUAR ============
  { id: "f-pace", makeId: "jaguar", name: "F-Pace" },
  { id: "xf", makeId: "jaguar", name: "XF" },
  { id: "f-type", makeId: "jaguar", name: "F-Type" },

  // ============ LAND ROVER ============
  { id: "defender", makeId: "landrover", name: "Defender" },
  { id: "range-rover", makeId: "landrover", name: "Range Rover" },
  { id: "rr-sport", makeId: "landrover", name: "Range Rover Sport" },
  { id: "velar", makeId: "landrover", name: "Range Rover Velar" },
  { id: "evoque", makeId: "landrover", name: "Range Rover Evoque" },
  { id: "discovery", makeId: "landrover", name: "Discovery" },
  { id: "discovery-sport", makeId: "landrover", name: "Discovery Sport" },

  // ============ PORSCHE ============
  { id: "porsche-911", makeId: "porsche", name: "911" },
  { id: "cayenne", makeId: "porsche", name: "Cayenne" },
  { id: "macan", makeId: "porsche", name: "Macan" },
  { id: "panamera", makeId: "porsche", name: "Panamera" },
  { id: "taycan", makeId: "porsche", name: "Taycan" },
  { id: "porsche-718", makeId: "porsche", name: "718" },

  // ============ MINI ============
  { id: "cooper", makeId: "mini", name: "Cooper" },
  { id: "cooper-se", makeId: "mini", name: "Cooper SE" },
  { id: "countryman", makeId: "mini", name: "Countryman" },
  { id: "mini-3door", makeId: "mini", name: "3-Door Hatch" },
  { id: "mini-5door", makeId: "mini", name: "5-Door Hatch" },

  // ============ MASERATI ============
  { id: "ghibli", makeId: "maserati", name: "Ghibli" },
  { id: "levante", makeId: "maserati", name: "Levante" },
  { id: "quattroporte", makeId: "maserati", name: "Quattroporte" },
  { id: "grecale", makeId: "maserati", name: "Grecale" },

  // ============ ISUZU ============
  { id: "dmax", makeId: "isuzu", name: "D-Max" },
  { id: "mux", makeId: "isuzu", name: "MU-X" },
  { id: "hilander", makeId: "isuzu", name: "Hi-Lander" },
  { id: "scab", makeId: "isuzu", name: "S-Cab" },

  // ============ FORCE MOTORS ============
  { id: "gurkha", makeId: "force", name: "Gurkha" },
  { id: "gurkha-5door", makeId: "force", name: "Gurkha 5-Door" },
  { id: "trax", makeId: "force", name: "Trax Cruiser" },
  { id: "urbania", makeId: "force", name: "Urbania" },
  { id: "xc40recharge", makeId: "volvo", name: "XC40 Recharge" },
];

// Car Trims - Comprehensive for all models
export const carTrims: CarTrim[] = [
  // ============ MARUTI SUZUKI ============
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
  
  // Dzire Trims
  { id: "dzire-lxi", modelId: "dzire", name: "LXi" },
  { id: "dzire-vxi", modelId: "dzire", name: "VXi" },
  { id: "dzire-zxi", modelId: "dzire", name: "ZXi" },
  { id: "dzire-zxi-plus", modelId: "dzire", name: "ZXi Plus" },
  
  // Brezza Trims
  { id: "brezza-lxi", modelId: "brezza", name: "LXi" },
  { id: "brezza-vxi", modelId: "brezza", name: "VXi" },
  { id: "brezza-zxi", modelId: "brezza", name: "ZXi" },
  { id: "brezza-zxi-plus", modelId: "brezza", name: "ZXi Plus" },
  
  // Ertiga Trims
  { id: "ertiga-lxi", modelId: "ertiga", name: "LXi" },
  { id: "ertiga-vxi", modelId: "ertiga", name: "VXi" },
  { id: "ertiga-zxi", modelId: "ertiga", name: "ZXi" },
  { id: "ertiga-zxi-plus", modelId: "ertiga", name: "ZXi Plus" },
  
  // Alto Trims
  { id: "alto-std", modelId: "alto", name: "Std" },
  { id: "alto-lxi", modelId: "alto", name: "LXi" },
  { id: "alto-vxi", modelId: "alto", name: "VXi" },
  { id: "alto-vxi-plus", modelId: "alto", name: "VXi Plus" },
  
  // WagonR Trims
  { id: "wagonr-lxi", modelId: "wagonr", name: "LXi" },
  { id: "wagonr-vxi", modelId: "wagonr", name: "VXi" },
  { id: "wagonr-zxi", modelId: "wagonr", name: "ZXi" },
  { id: "wagonr-zxi-plus", modelId: "wagonr", name: "ZXi Plus" },
  
  // Ciaz Trims
  { id: "ciaz-sigma", modelId: "ciaz", name: "Sigma" },
  { id: "ciaz-delta", modelId: "ciaz", name: "Delta" },
  { id: "ciaz-zeta", modelId: "ciaz", name: "Zeta" },
  { id: "ciaz-alpha", modelId: "ciaz", name: "Alpha" },
  
  // XL6 Trims
  { id: "xl6-zeta", modelId: "xl6", name: "Zeta" },
  { id: "xl6-alpha", modelId: "xl6", name: "Alpha" },
  { id: "xl6-alpha-plus", modelId: "xl6", name: "Alpha Plus" },
  
  // Ignis Trims
  { id: "ignis-sigma", modelId: "ignis", name: "Sigma" },
  { id: "ignis-delta", modelId: "ignis", name: "Delta" },
  { id: "ignis-zeta", modelId: "ignis", name: "Zeta" },
  { id: "ignis-alpha", modelId: "ignis", name: "Alpha" },
  
  // S-Presso Trims
  { id: "spresso-std", modelId: "spresso", name: "Std" },
  { id: "spresso-lxi", modelId: "spresso", name: "LXi" },
  { id: "spresso-vxi", modelId: "spresso", name: "VXi" },
  { id: "spresso-vxi-plus", modelId: "spresso", name: "VXi Plus" },

  // ============ HYUNDAI ============
  // i10 Trims
  { id: "i10-era", modelId: "i10", name: "Era" },
  { id: "i10-magna", modelId: "i10", name: "Magna" },
  { id: "i10-sportz", modelId: "i10", name: "Sportz" },
  { id: "i10-asta", modelId: "i10", name: "Asta" },
  
  // i20 Trims
  { id: "i20-era", modelId: "i20", name: "Era" },
  { id: "i20-magna", modelId: "i20", name: "Magna" },
  { id: "i20-sportz", modelId: "i20", name: "Sportz" },
  { id: "i20-asta", modelId: "i20", name: "Asta" },
  { id: "i20-asta-o", modelId: "i20", name: "Asta(O)" },
  
  // Venue Trims
  { id: "venue-e", modelId: "venue", name: "E" },
  { id: "venue-s", modelId: "venue", name: "S" },
  { id: "venue-s-plus", modelId: "venue", name: "S+" },
  { id: "venue-sx", modelId: "venue", name: "SX" },
  { id: "venue-sx-o", modelId: "venue", name: "SX(O)" },
  
  // Creta Trims
  { id: "creta-e", modelId: "creta", name: "E" },
  { id: "creta-ex", modelId: "creta", name: "EX" },
  { id: "creta-s", modelId: "creta", name: "S" },
  { id: "creta-sx", modelId: "creta", name: "SX" },
  { id: "creta-sx-o", modelId: "creta", name: "SX(O)" },
  
  // Verna Trims
  { id: "verna-e", modelId: "verna", name: "E" },
  { id: "verna-s", modelId: "verna", name: "S" },
  { id: "verna-sx", modelId: "verna", name: "SX" },
  { id: "verna-sx-o", modelId: "verna", name: "SX(O)" },
  
  // Tucson Trims
  { id: "tucson-gl", modelId: "tucson", name: "GL" },
  { id: "tucson-gls", modelId: "tucson", name: "GLS" },
  { id: "tucson-signature", modelId: "tucson", name: "Signature" },
  
  // Alcazar Trims
  { id: "alcazar-prestige", modelId: "alcazar", name: "Prestige" },
  { id: "alcazar-platinum", modelId: "alcazar", name: "Platinum" },
  { id: "alcazar-signature", modelId: "alcazar", name: "Signature" },
  
  // Kona Trims
  { id: "kona-premium", modelId: "kona", name: "Premium" },
  { id: "kona-elite", modelId: "kona", name: "Elite" },
  
  // Aura Trims
  { id: "aura-e", modelId: "aura", name: "E" },
  { id: "aura-s", modelId: "aura", name: "S" },
  { id: "aura-sx", modelId: "aura", name: "SX" },
  { id: "aura-sx-plus", modelId: "aura", name: "SX+" },

  // ============ TATA ============
  // Tiago Trims
  { id: "tiago-xe", modelId: "tiago", name: "XE" },
  { id: "tiago-xm", modelId: "tiago", name: "XM" },
  { id: "tiago-xt", modelId: "tiago", name: "XT" },
  { id: "tiago-xz", modelId: "tiago", name: "XZ" },
  { id: "tiago-xz-plus", modelId: "tiago", name: "XZ+" },
  
  // Nexon Trims
  { id: "nexon-xe", modelId: "nexon", name: "XE" },
  { id: "nexon-xm", modelId: "nexon", name: "XM" },
  { id: "nexon-xms", modelId: "nexon", name: "XMS" },
  { id: "nexon-xz", modelId: "nexon", name: "XZ" },
  { id: "nexon-xz-plus", modelId: "nexon", name: "XZ+" },
  { id: "nexon-xz-plus-lux", modelId: "nexon", name: "XZ+ Lux" },
  
  // Harrier Trims
  { id: "harrier-xe", modelId: "harrier", name: "XE" },
  { id: "harrier-xm", modelId: "harrier", name: "XM" },
  { id: "harrier-xms", modelId: "harrier", name: "XMS" },
  { id: "harrier-xt", modelId: "harrier", name: "XT" },
  { id: "harrier-xt-plus", modelId: "harrier", name: "XT+" },
  { id: "harrier-xz", modelId: "harrier", name: "XZ" },
  { id: "harrier-xz-plus", modelId: "harrier", name: "XZ+" },
  { id: "harrier-xzas", modelId: "harrier", name: "XZAS" },
  
  // Safari Trims
  { id: "safari-xe", modelId: "safari", name: "XE" },
  { id: "safari-xm", modelId: "safari", name: "XM" },
  { id: "safari-xms", modelId: "safari", name: "XMS" },
  { id: "safari-xt", modelId: "safari", name: "XT" },
  { id: "safari-xt-plus", modelId: "safari", name: "XT+" },
  { id: "safari-xz", modelId: "safari", name: "XZ" },
  { id: "safari-xz-plus", modelId: "safari", name: "XZ+" },
  
  // Punch Trims
  { id: "punch-pure", modelId: "punch", name: "Pure" },
  { id: "punch-adventure", modelId: "punch", name: "Adventure" },
  { id: "punch-accomplished", modelId: "punch", name: "Accomplished" },
  { id: "punch-creative", modelId: "punch", name: "Creative" },
  
  // Altroz Trims
  { id: "altroz-xe", modelId: "altroz", name: "XE" },
  { id: "altroz-xm", modelId: "altroz", name: "XM" },
  { id: "altroz-xm-plus", modelId: "altroz", name: "XM+" },
  { id: "altroz-xt", modelId: "altroz", name: "XT" },
  { id: "altroz-xz", modelId: "altroz", name: "XZ" },
  { id: "altroz-xz-plus", modelId: "altroz", name: "XZ+" },
  
  // Tigor Trims
  { id: "tigor-xe", modelId: "tigor", name: "XE" },
  { id: "tigor-xm", modelId: "tigor", name: "XM" },
  { id: "tigor-xt", modelId: "tigor", name: "XT" },
  { id: "tigor-xz", modelId: "tigor", name: "XZ" },
  { id: "tigor-xz-plus", modelId: "tigor", name: "XZ+" },
  
  // Nexon EV Trims
  { id: "nexonev-prime", modelId: "nexonev", name: "Prime" },
  { id: "nexonev-max", modelId: "nexonev", name: "Max" },
  { id: "nexonev-empowered", modelId: "nexonev", name: "Empowered" },
  { id: "nexonev-empowered-plus", modelId: "nexonev", name: "Empowered+" },
  { id: "nexonev-fearless", modelId: "nexonev", name: "Fearless" },
  { id: "nexonev-fearless-plus", modelId: "nexonev", name: "Fearless+" },
  
  // Tigor ZEV Trims
  { id: "tigorzev-xe", modelId: "tigorzev", name: "XE" },
  { id: "tigorzev-xm", modelId: "tigorzev", name: "XM" },
  { id: "tigorzev-xz-plus", modelId: "tigorzev", name: "XZ+" },
  
  // Curvv Trims
  { id: "curvv-smart", modelId: "curvv", name: "Smart" },
  { id: "curvv-pure", modelId: "curvv", name: "Pure" },
  { id: "curvv-creative", modelId: "curvv", name: "Creative" },
  { id: "curvv-accomplished", modelId: "curvv", name: "Accomplished" },

  // ============ MAHINDRA ============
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
  { id: "thar-roxx", modelId: "thar", name: "ROXX" },
  
  // XUV700 Trims
  { id: "xuv700-mx", modelId: "xuv700", name: "MX" },
  { id: "xuv700-ax3", modelId: "xuv700", name: "AX3" },
  { id: "xuv700-ax5", modelId: "xuv700", name: "AX5" },
  { id: "xuv700-ax7", modelId: "xuv700", name: "AX7" },
  { id: "xuv700-ax7l", modelId: "xuv700", name: "AX7 L" },
  
  // XUV300 Trims
  { id: "xuv300-w4", modelId: "xuv300", name: "W4" },
  { id: "xuv300-w6", modelId: "xuv300", name: "W6" },
  { id: "xuv300-w8", modelId: "xuv300", name: "W8" },
  { id: "xuv300-w8-o", modelId: "xuv300", name: "W8(O)" },
  
  // Bolero Trims
  { id: "bolero-b4", modelId: "bolero", name: "B4" },
  { id: "bolero-b6", modelId: "bolero", name: "B6" },
  { id: "bolero-b6-o", modelId: "bolero", name: "B6(O)" },
  
  // Marazzo Trims
  { id: "marazzo-m2", modelId: "marazzo", name: "M2" },
  { id: "marazzo-m4", modelId: "marazzo", name: "M4" },
  { id: "marazzo-m6", modelId: "marazzo", name: "M6" },
  { id: "marazzo-m8", modelId: "marazzo", name: "M8" },
  
  // Scorpio-N Trims
  { id: "scorpion-z4", modelId: "scorpioN", name: "Z4" },
  { id: "scorpion-z6", modelId: "scorpioN", name: "Z6" },
  { id: "scorpion-z8", modelId: "scorpioN", name: "Z8" },
  { id: "scorpion-z8l", modelId: "scorpioN", name: "Z8 L" },
  
  // XUV400 EV Trims
  { id: "xuv400ev-ec", modelId: "xuv400ev", name: "EC" },
  { id: "xuv400ev-el", modelId: "xuv400ev", name: "EL" },
  { id: "xuv400ev-el-pro", modelId: "xuv400ev", name: "EL Pro" },

  // ============ KIA ============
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
  
  // Sonet Trims
  { id: "sonet-hte", modelId: "sonet", name: "HTE" },
  { id: "sonet-htk", modelId: "sonet", name: "HTK" },
  { id: "sonet-htk-plus", modelId: "sonet", name: "HTK+" },
  { id: "sonet-htx", modelId: "sonet", name: "HTX" },
  { id: "sonet-htx-plus", modelId: "sonet", name: "HTX+" },
  { id: "sonet-gtx", modelId: "sonet", name: "GTX" },
  { id: "sonet-gtx-plus", modelId: "sonet", name: "GTX+" },
  
  // Carnival Trims
  { id: "carnival-premium", modelId: "carnival", name: "Premium" },
  { id: "carnival-prestige", modelId: "carnival", name: "Prestige" },
  { id: "carnival-limousine", modelId: "carnival", name: "Limousine" },
  { id: "carnival-limousine-plus", modelId: "carnival", name: "Limousine Plus" },
  
  // Carens Trims
  { id: "carens-premium", modelId: "carens", name: "Premium" },
  { id: "carens-prestige", modelId: "carens", name: "Prestige" },
  { id: "carens-prestige-plus", modelId: "carens", name: "Prestige Plus" },
  { id: "carens-luxury", modelId: "carens", name: "Luxury" },
  { id: "carens-luxury-plus", modelId: "carens", name: "Luxury Plus" },
  
  // EV6 Trims
  { id: "ev6-gt-line", modelId: "ev6", name: "GT Line" },
  { id: "ev6-gt-line-awd", modelId: "ev6", name: "GT Line AWD" },
  { id: "ev6-gt", modelId: "ev6", name: "GT" },

  // ============ HONDA ============
  // City Trims
  { id: "city-v", modelId: "city", name: "V" },
  { id: "city-vx", modelId: "city", name: "VX" },
  { id: "city-zx", modelId: "city", name: "ZX" },
  
  // Amaze Trims
  { id: "amaze-e", modelId: "amaze", name: "E" },
  { id: "amaze-s", modelId: "amaze", name: "S" },
  { id: "amaze-vx", modelId: "amaze", name: "VX" },
  { id: "amaze-zx", modelId: "amaze", name: "ZX" },
  
  // Elevate Trims
  { id: "elevate-sv", modelId: "elevate", name: "SV" },
  { id: "elevate-v", modelId: "elevate", name: "V" },
  { id: "elevate-vx", modelId: "elevate", name: "VX" },
  { id: "elevate-zx", modelId: "elevate", name: "ZX" },
  
  // Jazz Trims
  { id: "jazz-v", modelId: "jazz", name: "V" },
  { id: "jazz-vx", modelId: "jazz", name: "VX" },
  { id: "jazz-zx", modelId: "jazz", name: "ZX" },
  
  // WR-V Trims
  { id: "wrv-sv", modelId: "wrv", name: "SV" },
  { id: "wrv-vx", modelId: "wrv", name: "VX" },
  { id: "wrv-zx", modelId: "wrv", name: "ZX" },
  
  // CR-V Trims
  { id: "crv-2wd", modelId: "crv", name: "2WD" },
  { id: "crv-awd", modelId: "crv", name: "AWD" },

  // ============ TOYOTA ============
  // Innova Trims
  { id: "innova-g", modelId: "innova", name: "G" },
  { id: "innova-gx", modelId: "innova", name: "GX" },
  { id: "innova-vx", modelId: "innova", name: "VX" },
  { id: "innova-zx", modelId: "innova", name: "ZX" },
  
  // Fortuner Trims
  { id: "fortuner-4x2-at", modelId: "fortuner", name: "4x2 AT" },
  { id: "fortuner-4x2-mt", modelId: "fortuner", name: "4x2 MT" },
  { id: "fortuner-4x4-at", modelId: "fortuner", name: "4x4 AT" },
  { id: "fortuner-legender", modelId: "fortuner", name: "Legender" },
  { id: "fortuner-gr-sport", modelId: "fortuner", name: "GR Sport" },
  
  // Glanza Trims
  { id: "glanza-e", modelId: "glanza", name: "E" },
  { id: "glanza-g", modelId: "glanza", name: "G" },
  { id: "glanza-v", modelId: "glanza", name: "V" },
  
  // Urban Cruiser Trims
  { id: "urban_cruiser-e", modelId: "urban_cruiser", name: "E" },
  { id: "urban_cruiser-s", modelId: "urban_cruiser", name: "S" },
  { id: "urban_cruiser-g", modelId: "urban_cruiser", name: "G" },
  { id: "urban_cruiser-v", modelId: "urban_cruiser", name: "V" },
  
  // Camry Trims
  { id: "camry-hybrid", modelId: "camry", name: "Hybrid" },
  
  // Vellfire Trims
  { id: "vellfire-executive-lounge", modelId: "vellfire", name: "Executive Lounge" },
  { id: "vellfire-hybrid", modelId: "vellfire", name: "Hybrid" },
  
  // Hilux Trims
  { id: "hilux-std", modelId: "hilux", name: "Standard" },
  { id: "hilux-high", modelId: "hilux", name: "High" },
  
  // Innova Hycross Trims
  { id: "hycross-gx", modelId: "hycross", name: "GX" },
  { id: "hycross-vx", modelId: "hycross", name: "VX" },
  { id: "hycross-zx", modelId: "hycross", name: "ZX" },
  { id: "hycross-zx-o", modelId: "hycross", name: "ZX(O)" },

  // ============ MERCEDES-BENZ ============
  // A-Class Trims
  { id: "a-class-a200", modelId: "a-class", name: "A 200" },
  { id: "a-class-a200d", modelId: "a-class", name: "A 200d" },
  { id: "a-class-amg-a35", modelId: "a-class", name: "AMG A 35" },
  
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
  
  // GLC Trims
  { id: "glc-200", modelId: "glc", name: "GLC 200" },
  { id: "glc-220d", modelId: "glc", name: "GLC 220d" },
  { id: "glc-300", modelId: "glc", name: "GLC 300" },
  { id: "glc-amg-43", modelId: "glc", name: "AMG GLC 43" },
  
  // GLA Trims
  { id: "gla-200", modelId: "gla", name: "GLA 200" },
  { id: "gla-220d", modelId: "gla", name: "GLA 220d" },
  { id: "gla-amg-35", modelId: "gla", name: "AMG GLA 35" },
  
  // GLE Trims
  { id: "gle-300d", modelId: "gle", name: "GLE 300d" },
  { id: "gle-400d", modelId: "gle", name: "GLE 400d" },
  { id: "gle-450", modelId: "gle", name: "GLE 450" },
  { id: "gle-amg-53", modelId: "gle", name: "AMG GLE 53" },
  { id: "gle-amg-63s", modelId: "gle", name: "AMG GLE 63 S" },
  
  // GLS Trims
  { id: "gls-400d", modelId: "gls", name: "GLS 400d" },
  { id: "gls-450", modelId: "gls", name: "GLS 450" },
  { id: "gls-maybach-600", modelId: "gls", name: "Mercedes-Maybach GLS 600" },
  
  // AMG GT Trims
  { id: "amg-gt-coupe", modelId: "amg-gt", name: "AMG GT Coupe" },
  { id: "amg-gt-roadster", modelId: "amg-gt", name: "AMG GT Roadster" },
  { id: "amg-gt-63s", modelId: "amg-gt", name: "AMG GT 63 S" },
  
  // EQC Trims
  { id: "eqc-400", modelId: "eqc", name: "EQC 400" },

  // ============ BMW ============
  // 1 Series Trims
  { id: "1-series-118i", modelId: "1-series", name: "118i M Sport" },
  
  // 2 Series Trims
  { id: "2-series-220d", modelId: "2-series", name: "220d M Sport" },
  { id: "2-series-gran-coupe", modelId: "2-series", name: "220i Gran Coupe" },
  
  // 3 Series Trims
  { id: "3-series-320d", modelId: "3-series", name: "320d Sport" },
  { id: "3-series-330i", modelId: "3-series", name: "330i M Sport" },
  { id: "3-series-320ld", modelId: "3-series", name: "320Ld Luxury Line" },
  { id: "3-series-m340i", modelId: "3-series", name: "M340i" },
  
  // 5 Series Trims
  { id: "5-series-520d", modelId: "5-series", name: "520d Luxury Line" },
  { id: "5-series-530i", modelId: "5-series", name: "530i M Sport" },
  { id: "5-series-530d", modelId: "5-series", name: "530d M Sport" },
  { id: "5-series-m550i", modelId: "5-series", name: "M550i" },
  
  // 7 Series Trims
  { id: "7-series-730ld", modelId: "7-series", name: "730Ld" },
  { id: "7-series-740i", modelId: "7-series", name: "740i" },
  { id: "7-series-745le", modelId: "7-series", name: "745Le" },
  { id: "7-series-m760li", modelId: "7-series", name: "M760Li" },
  
  // X1 Trims
  { id: "x1-sdrive18i", modelId: "x1", name: "sDrive18i" },
  { id: "x1-sdrive20d", modelId: "x1", name: "sDrive20d" },
  { id: "x1-xdrive20d", modelId: "x1", name: "xDrive20d" },
  
  // X3 Trims
  { id: "x3-xdrive20d", modelId: "x3", name: "xDrive20d" },
  { id: "x3-xdrive30i", modelId: "x3", name: "xDrive30i" },
  { id: "x3-m40i", modelId: "x3", name: "M40i" },
  
  // X5 Trims
  { id: "x5-xdrive30d", modelId: "x5", name: "xDrive30d" },
  { id: "x5-xdrive40i", modelId: "x5", name: "xDrive40i" },
  { id: "x5-m50i", modelId: "x5", name: "M50i" },
  { id: "x5-m", modelId: "x5", name: "X5 M" },
  
  // X7 Trims
  { id: "x7-xdrive30d", modelId: "x7", name: "xDrive30d" },
  { id: "x7-xdrive40i", modelId: "x7", name: "xDrive40i" },
  { id: "x7-m60i", modelId: "x7", name: "M60i" },
  
  // iX Trims
  { id: "ix-xdrive40", modelId: "ix", name: "xDrive40" },
  { id: "ix-xdrive50", modelId: "ix", name: "xDrive50" },
  { id: "ix-m60", modelId: "ix", name: "M60" },
  
  // i4 Trims
  { id: "i4-edrive40", modelId: "i4", name: "eDrive40" },
  { id: "i4-m50", modelId: "i4", name: "M50" },
  
  // i7 Trims
  { id: "i7-xdrive60", modelId: "i7", name: "xDrive60" },
  { id: "i7-m70", modelId: "i7", name: "M70 xDrive" },

  // ============ AUDI ============
  // A3 Trims
  { id: "a3-premium", modelId: "a3", name: "Premium" },
  { id: "a3-premium-plus", modelId: "a3", name: "Premium Plus" },
  { id: "a3-technology", modelId: "a3", name: "Technology" },
  
  // A4 Trims
  { id: "a4-premium", modelId: "a4", name: "Premium" },
  { id: "a4-premium-plus", modelId: "a4", name: "Premium Plus" },
  { id: "a4-technology", modelId: "a4", name: "Technology" },
  
  // A6 Trims
  { id: "a6-premium", modelId: "a6", name: "Premium" },
  { id: "a6-premium-plus", modelId: "a6", name: "Premium Plus" },
  { id: "a6-technology", modelId: "a6", name: "Technology" },
  
  // A8 Trims
  { id: "a8-l", modelId: "a8", name: "A8 L" },
  { id: "a8-l-plus", modelId: "a8", name: "A8 L Plus" },
  
  // Q2 Trims
  { id: "q2-premium", modelId: "q2", name: "Premium" },
  { id: "q2-technology", modelId: "q2", name: "Technology" },
  
  // Q3 Trims
  { id: "q3-premium", modelId: "q3", name: "Premium" },
  { id: "q3-premium-plus", modelId: "q3", name: "Premium Plus" },
  { id: "q3-technology", modelId: "q3", name: "Technology" },
  
  // Q5 Trims
  { id: "q5-premium-plus", modelId: "q5", name: "Premium Plus" },
  { id: "q5-technology", modelId: "q5", name: "Technology" },
  
  // Q7 Trims
  { id: "q7-premium", modelId: "q7", name: "Premium" },
  { id: "q7-premium-plus", modelId: "q7", name: "Premium Plus" },
  { id: "q7-technology", modelId: "q7", name: "Technology" },
  
  // Q8 Trims
  { id: "q8-celebration", modelId: "q8", name: "Celebration" },
  { id: "q8-technology", modelId: "q8", name: "Technology" },
  
  // e-tron Trims
  { id: "etron-50", modelId: "etron", name: "e-tron 50" },
  { id: "etron-55", modelId: "etron", name: "e-tron 55" },
  { id: "etron-gt", modelId: "etron", name: "e-tron GT" },
  { id: "etron-rs-gt", modelId: "etron", name: "RS e-tron GT" },

  // ============ VOLKSWAGEN ============
  // Polo Trims
  { id: "polo-trendline", modelId: "polo", name: "Trendline" },
  { id: "polo-comfortline", modelId: "polo", name: "Comfortline" },
  { id: "polo-highline", modelId: "polo", name: "Highline" },
  { id: "polo-gt", modelId: "polo", name: "GT" },
  
  // Virtus Trims
  { id: "virtus-comfortline", modelId: "virtus", name: "Comfortline" },
  { id: "virtus-highline", modelId: "virtus", name: "Highline" },
  { id: "virtus-topline", modelId: "virtus", name: "Topline" },
  { id: "virtus-gt", modelId: "virtus", name: "GT" },
  { id: "virtus-gt-plus", modelId: "virtus", name: "GT Plus" },
  
  // Taigun Trims
  { id: "taigun-comfortline", modelId: "taigun", name: "Comfortline" },
  { id: "taigun-highline", modelId: "taigun", name: "Highline" },
  { id: "taigun-topline", modelId: "taigun", name: "Topline" },
  { id: "taigun-gt", modelId: "taigun", name: "GT" },
  { id: "taigun-gt-plus", modelId: "taigun", name: "GT Plus" },
  
  // Tiguan Trims
  { id: "tiguan-elegance", modelId: "tiguan", name: "Elegance" },
  { id: "tiguan-r-line", modelId: "tiguan", name: "R-Line" },
  
  // Vento Trims
  { id: "vento-trendline", modelId: "vento", name: "Trendline" },
  { id: "vento-comfortline", modelId: "vento", name: "Comfortline" },
  { id: "vento-highline", modelId: "vento", name: "Highline" },
  { id: "vento-highline-plus", modelId: "vento", name: "Highline Plus" },
  
  // Passat Trims
  { id: "passat-comfortline", modelId: "passat", name: "Comfortline" },
  { id: "passat-highline", modelId: "passat", name: "Highline" },

  // ============ SKODA ============
  // Slavia Trims
  { id: "slavia-active", modelId: "slavia", name: "Active" },
  { id: "slavia-ambition", modelId: "slavia", name: "Ambition" },
  { id: "slavia-style", modelId: "slavia", name: "Style" },
  { id: "slavia-monte-carlo", modelId: "slavia", name: "Monte Carlo" },
  
  // Kushaq Trims
  { id: "kushaq-active", modelId: "kushaq", name: "Active" },
  { id: "kushaq-ambition", modelId: "kushaq", name: "Ambition" },
  { id: "kushaq-style", modelId: "kushaq", name: "Style" },
  { id: "kushaq-monte-carlo", modelId: "kushaq", name: "Monte Carlo" },
  
  // Octavia Trims
  { id: "octavia-ambition", modelId: "octavia", name: "Ambition" },
  { id: "octavia-style", modelId: "octavia", name: "Style" },
  { id: "octavia-l-k", modelId: "octavia", name: "L&K" },
  { id: "octavia-rs", modelId: "octavia", name: "RS" },
  
  // Superb Trims
  { id: "superb-sportline", modelId: "superb", name: "Sportline" },
  { id: "superb-l-k", modelId: "superb", name: "L&K" },
  
  // Kodiaq Trims
  { id: "kodiaq-style", modelId: "kodiaq", name: "Style" },
  { id: "kodiaq-l-k", modelId: "kodiaq", name: "L&K" },
  { id: "kodiaq-sportline", modelId: "kodiaq", name: "Sportline" },

  // ============ RENAULT ============
  // Kwid Trims
  { id: "kwid-rxe", modelId: "kwid", name: "RXE" },
  { id: "kwid-rxl", modelId: "kwid", name: "RXL" },
  { id: "kwid-rxt", modelId: "kwid", name: "RXT" },
  { id: "kwid-rxt-o", modelId: "kwid", name: "RXT(O)" },
  { id: "kwid-climber", modelId: "kwid", name: "Climber" },
  
  // Triber Trims
  { id: "triber-rxe", modelId: "triber", name: "RXE" },
  { id: "triber-rxl", modelId: "triber", name: "RXL" },
  { id: "triber-rxt", modelId: "triber", name: "RXT" },
  { id: "triber-rxz", modelId: "triber", name: "RXZ" },
  
  // Kiger Trims
  { id: "kiger-rxe", modelId: "kiger", name: "RXE" },
  { id: "kiger-rxl", modelId: "kiger", name: "RXL" },
  { id: "kiger-rxt", modelId: "kiger", name: "RXT" },
  { id: "kiger-rxz", modelId: "kiger", name: "RXZ" },
  
  // Duster Trims
  { id: "duster-rxe", modelId: "duster", name: "RXE" },
  { id: "duster-rxs", modelId: "duster", name: "RXS" },
  { id: "duster-rxz", modelId: "duster", name: "RXZ" },

  // ============ NISSAN ============
  // Magnite Trims
  { id: "magnite-xe", modelId: "magnite", name: "XE" },
  { id: "magnite-xl", modelId: "magnite", name: "XL" },
  { id: "magnite-xv", modelId: "magnite", name: "XV" },
  { id: "magnite-xv-premium", modelId: "magnite", name: "XV Premium" },
  
  // Kicks Trims
  { id: "kicks-xl", modelId: "kicks", name: "XL" },
  { id: "kicks-xv", modelId: "kicks", name: "XV" },
  { id: "kicks-xv-premium", modelId: "kicks", name: "XV Premium" },
  
  // X-Trail Trims
  { id: "xtrail-sv", modelId: "xtrail", name: "SV" },
  { id: "xtrail-sl", modelId: "xtrail", name: "SL" },

  // ============ MG ============
  // Hector Trims
  { id: "hector-style", modelId: "hector", name: "Style" },
  { id: "hector-shine", modelId: "hector", name: "Shine" },
  { id: "hector-smart", modelId: "hector", name: "Smart" },
  { id: "hector-sharp", modelId: "hector", name: "Sharp" },
  { id: "hector-select", modelId: "hector", name: "Select" },
  { id: "hector-blackstorm", modelId: "hector", name: "Blackstorm" },
  
  // Astor Trims
  { id: "astor-style", modelId: "astor", name: "Style" },
  { id: "astor-super", modelId: "astor", name: "Super" },
  { id: "astor-smart", modelId: "astor", name: "Smart" },
  { id: "astor-sharp", modelId: "astor", name: "Sharp" },
  { id: "astor-savvy", modelId: "astor", name: "Savvy" },
  
  // ZS EV Trims
  { id: "zs-ev-excite", modelId: "zs-ev", name: "Excite" },
  { id: "zs-ev-exclusive", modelId: "zs-ev", name: "Exclusive" },
  { id: "zs-ev-essence", modelId: "zs-ev", name: "Essence" },
  
  // Gloster Trims
  { id: "gloster-super", modelId: "gloster", name: "Super" },
  { id: "gloster-smart", modelId: "gloster", name: "Smart" },
  { id: "gloster-sharp", modelId: "gloster", name: "Sharp" },
  { id: "gloster-savvy", modelId: "gloster", name: "Savvy" },
  { id: "gloster-storm-track", modelId: "gloster", name: "Storm Track" },
  
  // Comet Trims
  { id: "comet-pace", modelId: "comet", name: "Pace" },
  { id: "comet-play", modelId: "comet", name: "Play" },
  { id: "comet-plush", modelId: "comet", name: "Plush" },

  // ============ JEEP ============
  // Compass Trims
  { id: "compass-sport", modelId: "compass", name: "Sport" },
  { id: "compass-longitude", modelId: "compass", name: "Longitude" },
  { id: "compass-limited", modelId: "compass", name: "Limited" },
  { id: "compass-limited-o", modelId: "compass", name: "Limited (O)" },
  { id: "compass-model-s", modelId: "compass", name: "Model S" },
  { id: "compass-trailhawk", modelId: "compass", name: "Trailhawk" },
  
  // Meridian Trims
  { id: "meridian-limited", modelId: "meridian", name: "Limited" },
  { id: "meridian-limited-o", modelId: "meridian", name: "Limited (O)" },
  { id: "meridian-overland", modelId: "meridian", name: "Overland" },
  
  // Wrangler Trims
  { id: "wrangler-sport", modelId: "wrangler", name: "Sport" },
  { id: "wrangler-rubicon", modelId: "wrangler", name: "Rubicon" },
  { id: "wrangler-sahara", modelId: "wrangler", name: "Sahara" },
  
  // Grand Cherokee Trims
  { id: "grand-cherokee-limited", modelId: "grand-cherokee", name: "Limited" },
  { id: "grand-cherokee-limited-o", modelId: "grand-cherokee", name: "Limited (O)" },
  { id: "grand-cherokee-overland", modelId: "grand-cherokee", name: "Overland" },
  { id: "grand-cherokee-summit", modelId: "grand-cherokee", name: "Summit Reserve" },

  // ============ FORD ============
  // EcoSport Trims
  { id: "ecosport-ambiente", modelId: "ecosport", name: "Ambiente" },
  { id: "ecosport-trend", modelId: "ecosport", name: "Trend" },
  { id: "ecosport-titanium", modelId: "ecosport", name: "Titanium" },
  { id: "ecosport-s", modelId: "ecosport", name: "S" },
  
  // Figo Trims
  { id: "figo-ambiente", modelId: "figo", name: "Ambiente" },
  { id: "figo-trend", modelId: "figo", name: "Trend" },
  { id: "figo-titanium", modelId: "figo", name: "Titanium" },
  { id: "figo-titanium-blu", modelId: "figo", name: "Titanium Blu" },
  
  // Aspire Trims
  { id: "aspire-ambiente", modelId: "aspire", name: "Ambiente" },
  { id: "aspire-trend", modelId: "aspire", name: "Trend" },
  { id: "aspire-titanium", modelId: "aspire", name: "Titanium" },
  { id: "aspire-titanium-plus", modelId: "aspire", name: "Titanium Plus" },
  
  // Endeavour Trims
  { id: "endeavour-trend", modelId: "endeavour", name: "Trend" },
  { id: "endeavour-titanium", modelId: "endeavour", name: "Titanium" },
  { id: "endeavour-titanium-plus", modelId: "endeavour", name: "Titanium Plus" },
  { id: "endeavour-sport", modelId: "endeavour", name: "Sport" },

  // ============ CITROEN ============
  // C3 Trims
  { id: "c3-live", modelId: "c3", name: "Live" },
  { id: "c3-feel", modelId: "c3", name: "Feel" },
  { id: "c3-shine", modelId: "c3", name: "Shine" },
  
  // C5 Aircross Trims
  { id: "c5-aircross-feel", modelId: "c5-aircross", name: "Feel" },
  { id: "c5-aircross-shine", modelId: "c5-aircross", name: "Shine" },
  
  // C3 Aircross Trims
  { id: "c3-aircross-you", modelId: "c3-aircross", name: "You" },
  { id: "c3-aircross-plus", modelId: "c3-aircross", name: "Plus" },
  { id: "c3-aircross-max", modelId: "c3-aircross", name: "Max" },
  
  // Basalt Trims
  { id: "basalt-you", modelId: "basalt", name: "You" },
  { id: "basalt-plus", modelId: "basalt", name: "Plus" },
  { id: "basalt-max", modelId: "basalt", name: "Max" },
  
  // eC3 Trims
  { id: "ec3-live", modelId: "ec3", name: "Live" },
  { id: "ec3-feel", modelId: "ec3", name: "Feel" },

  // ============ NEW 2024-2025 MODELS ============
  
  // ============ MARUTI SUZUKI 2024-2025 ============
  // Grand Vitara Trims
  { id: "grandvitara-sigma", modelId: "grandvitara", name: "Sigma" },
  { id: "grandvitara-delta", modelId: "grandvitara", name: "Delta" },
  { id: "grandvitara-zeta", modelId: "grandvitara", name: "Zeta" },
  { id: "grandvitara-alpha", modelId: "grandvitara", name: "Alpha" },
  { id: "grandvitara-alpha-plus", modelId: "grandvitara", name: "Alpha+" },
  
  // Fronx Trims
  { id: "fronx-sigma", modelId: "fronx", name: "Sigma" },
  { id: "fronx-delta", modelId: "fronx", name: "Delta" },
  { id: "fronx-delta-plus", modelId: "fronx", name: "Delta+" },
  { id: "fronx-zeta", modelId: "fronx", name: "Zeta" },
  { id: "fronx-zeta-plus", modelId: "fronx", name: "Zeta+" },
  { id: "fronx-alpha", modelId: "fronx", name: "Alpha" },
  { id: "fronx-alpha-plus", modelId: "fronx", name: "Alpha+" },
  
  // Jimny Trims
  { id: "jimny-zeta", modelId: "jimny", name: "Zeta" },
  { id: "jimny-alpha", modelId: "jimny", name: "Alpha" },
  
  // Invicto Trims
  { id: "invicto-gx", modelId: "invicto", name: "GX" },
  { id: "invicto-gx-plus", modelId: "invicto", name: "GX+" },
  { id: "invicto-vx", modelId: "invicto", name: "VX" },

  // ============ HYUNDAI 2024-2025 ============
  // Exter Trims
  { id: "exter-ex", modelId: "exter", name: "EX" },
  { id: "exter-s", modelId: "exter", name: "S" },
  { id: "exter-sx", modelId: "exter", name: "SX" },
  { id: "exter-sx-connect", modelId: "exter", name: "SX Connect" },
  { id: "exter-sx-o-connect", modelId: "exter", name: "SX(O) Connect" },
  
  // Ioniq 5 Trims
  { id: "ioniq5-standard", modelId: "ioniq5", name: "Standard Range" },
  { id: "ioniq5-long-range", modelId: "ioniq5", name: "Long Range" },
  { id: "ioniq5-long-range-awd", modelId: "ioniq5", name: "Long Range AWD" },
  
  // Ioniq 6 Trims
  { id: "ioniq6-standard", modelId: "ioniq6", name: "Standard Range" },
  { id: "ioniq6-long-range", modelId: "ioniq6", name: "Long Range" },

  // ============ TATA 2024-2025 ============
  // Curvv EV Trims
  { id: "curvvev-creative", modelId: "curvvev", name: "Creative" },
  { id: "curvvev-accomplished", modelId: "curvvev", name: "Accomplished" },
  { id: "curvvev-accomplished-plus", modelId: "curvvev", name: "Accomplished+" },
  { id: "curvvev-empowered", modelId: "curvvev", name: "Empowered" },
  { id: "curvvev-empowered-plus", modelId: "curvvev", name: "Empowered+" },
  
  // Punch EV Trims
  { id: "punchev-smart", modelId: "punchev", name: "Smart" },
  { id: "punchev-adventure", modelId: "punchev", name: "Adventure" },
  { id: "punchev-adventure-longer", modelId: "punchev", name: "Adventure Long Range" },
  { id: "punchev-empowered", modelId: "punchev", name: "Empowered" },
  { id: "punchev-empowered-longer", modelId: "punchev", name: "Empowered Long Range" },

  // ============ MAHINDRA 2024-2025 ============
  // Thar ROXX Trims
  { id: "tharroxx-mx1", modelId: "tharroxx", name: "MX1" },
  { id: "tharroxx-mx3", modelId: "tharroxx", name: "MX3" },
  { id: "tharroxx-mx5", modelId: "tharroxx", name: "MX5" },
  { id: "tharroxx-ax3l", modelId: "tharroxx", name: "AX3L" },
  { id: "tharroxx-ax5l", modelId: "tharroxx", name: "AX5L" },
  { id: "tharroxx-ax7l", modelId: "tharroxx", name: "AX7L" },
  
  // XEV 9e Trims
  { id: "xev9e-pack1", modelId: "xev9e", name: "Pack One" },
  { id: "xev9e-pack2", modelId: "xev9e", name: "Pack Two" },
  { id: "xev9e-pack3", modelId: "xev9e", name: "Pack Three" },
  
  // BE 6e Trims
  { id: "be6e-pack1", modelId: "be6e", name: "Pack One" },
  { id: "be6e-pack2", modelId: "be6e", name: "Pack Two" },
  { id: "be6e-pack3", modelId: "be6e", name: "Pack Three" },
  
  // XUV 3XO Trims
  { id: "xuv3xo-mx1", modelId: "xuv3xo", name: "MX1" },
  { id: "xuv3xo-mx2", modelId: "xuv3xo", name: "MX2" },
  { id: "xuv3xo-mx3", modelId: "xuv3xo", name: "MX3" },
  { id: "xuv3xo-ax5", modelId: "xuv3xo", name: "AX5" },
  { id: "xuv3xo-ax7", modelId: "xuv3xo", name: "AX7" },
  { id: "xuv3xo-ax7l", modelId: "xuv3xo", name: "AX7 L" },

  // ============ KIA 2024-2025 ============
  // Syros Trims
  { id: "syros-htk", modelId: "syros", name: "HTK" },
  { id: "syros-htk-plus", modelId: "syros", name: "HTK+" },
  { id: "syros-htx", modelId: "syros", name: "HTX" },
  { id: "syros-htx-plus", modelId: "syros", name: "HTX+" },
  { id: "syros-gtx", modelId: "syros", name: "GTX" },
  { id: "syros-gtx-plus", modelId: "syros", name: "GTX+" },
  
  // EV9 Trims
  { id: "ev9-gt-line", modelId: "ev9", name: "GT-Line" },
  { id: "ev9-gt-line-awd", modelId: "ev9", name: "GT-Line AWD" },

  // ============ TOYOTA 2024-2025 ============
  // Taisor Trims
  { id: "taisor-e", modelId: "taisor", name: "E" },
  { id: "taisor-s", modelId: "taisor", name: "S" },
  { id: "taisor-s-plus", modelId: "taisor", name: "S+" },
  { id: "taisor-g", modelId: "taisor", name: "G" },
  { id: "taisor-v", modelId: "taisor", name: "V" },
  
  // Rumion Trims
  { id: "rumion-e", modelId: "rumion", name: "E" },
  { id: "rumion-s", modelId: "rumion", name: "S" },
  { id: "rumion-g", modelId: "rumion", name: "G" },
  { id: "rumion-v", modelId: "rumion", name: "V" },
  
  // Land Cruiser Trims
  { id: "landcruiser-gx", modelId: "landcruiser", name: "GX" },
  { id: "landcruiser-vx", modelId: "landcruiser", name: "VX" },
  { id: "landcruiser-zx", modelId: "landcruiser", name: "ZX" },

  // ============ SKODA 2024-2025 ============
  // Kylaq Trims
  { id: "kylaq-classic", modelId: "kylaq", name: "Classic" },
  { id: "kylaq-signature", modelId: "kylaq", name: "Signature" },
  { id: "kylaq-signature-plus", modelId: "kylaq", name: "Signature+" },
  { id: "kylaq-prestige", modelId: "kylaq", name: "Prestige" },

  // ============ MG 2024-2025 ============
  // Windsor EV Trims
  { id: "windsor-excite", modelId: "windsor", name: "Excite" },
  { id: "windsor-exclusive", modelId: "windsor", name: "Exclusive" },
  { id: "windsor-essence", modelId: "windsor", name: "Essence" },
  
  // Hector Plus Trims
  { id: "hectorplus-style", modelId: "hectorplus", name: "Style" },
  { id: "hectorplus-shine", modelId: "hectorplus", name: "Shine" },
  { id: "hectorplus-smart", modelId: "hectorplus", name: "Smart" },
  { id: "hectorplus-sharp", modelId: "hectorplus", name: "Sharp" },

  // ============ MERCEDES 2024-2025 ============
  // EQS Trims
  { id: "eqs-450-plus", modelId: "eqs", name: "EQS 450+" },
  { id: "eqs-580-4matic", modelId: "eqs", name: "EQS 580 4MATIC" },
  { id: "eqs-amg-53", modelId: "eqs", name: "AMG EQS 53" },
  
  // EQA Trims
  { id: "eqa-250-plus", modelId: "eqa", name: "EQA 250+" },
  { id: "eqa-350-4matic", modelId: "eqa", name: "EQA 350 4MATIC" },
  
  // EQB Trims
  { id: "eqb-250-plus", modelId: "eqb", name: "EQB 250+" },
  { id: "eqb-350-4matic", modelId: "eqb", name: "EQB 350 4MATIC" },

  // ============ BMW 2024-2025 ============
  // iX1 Trims
  { id: "ix1-xdrive30", modelId: "ix1", name: "xDrive30" },
  { id: "ix1-edrive20", modelId: "ix1", name: "eDrive20" },

  // ============ AUDI 2024-2025 ============
  // e-tron GT Trims
  { id: "etrongt-quattro", modelId: "etrongt", name: "quattro" },
  { id: "etrongt-rs", modelId: "etrongt", name: "RS e-tron GT" },
  
  // Q8 e-tron Trims
  { id: "q8etron-55", modelId: "q8etron", name: "55 quattro" },
  { id: "q8etron-sq8", modelId: "q8etron", name: "SQ8 e-tron" },

  // ============ BYD (NEW BRAND) ============
  // Seal Trims
  { id: "seal-dynamic", modelId: "seal", name: "Dynamic" },
  { id: "seal-premium", modelId: "seal", name: "Premium" },
  { id: "seal-performance", modelId: "seal", name: "Performance" },
  
  // Atto 3 Trims
  { id: "atto3-dynamic", modelId: "atto3", name: "Dynamic" },
  { id: "atto3-premium", modelId: "atto3", name: "Premium" },
  { id: "atto3-superior", modelId: "atto3", name: "Superior" },
  
  // e6 Trims
  { id: "e6-standard", modelId: "e6", name: "Standard" },
  { id: "e6-extended", modelId: "e6", name: "Extended Range" },
  
  // Sealion 7 Trims
  { id: "sealion7-dynamic", modelId: "sealion7", name: "Dynamic" },
  { id: "sealion7-premium", modelId: "sealion7", name: "Premium" },

  // ============ VOLVO (NEW BRAND) ============
  // XC40 Trims
  { id: "xc40-momentum", modelId: "xc40", name: "Momentum" },
  { id: "xc40-r-design", modelId: "xc40", name: "R-Design" },
  { id: "xc40-inscription", modelId: "xc40", name: "Inscription" },
  
  // XC60 Trims
  { id: "xc60-momentum", modelId: "xc60", name: "Momentum" },
  { id: "xc60-r-design", modelId: "xc60", name: "R-Design" },
  { id: "xc60-inscription", modelId: "xc60", name: "Inscription" },
  
  // XC90 Trims
  { id: "xc90-momentum", modelId: "xc90", name: "Momentum" },
  { id: "xc90-r-design", modelId: "xc90", name: "R-Design" },
  { id: "xc90-inscription", modelId: "xc90", name: "Inscription" },
  { id: "xc90-ultimate", modelId: "xc90", name: "Ultimate" },
  
  // S90 Trims
  { id: "s90-momentum", modelId: "s90", name: "Momentum" },
  { id: "s90-inscription", modelId: "s90", name: "Inscription" },
  
  // C40 Recharge Trims
  { id: "c40recharge-core", modelId: "c40recharge", name: "Core" },
  { id: "c40recharge-plus", modelId: "c40recharge", name: "Plus" },
  { id: "c40recharge-ultimate", modelId: "c40recharge", name: "Ultimate" },
  
  // XC40 Recharge Trims
  { id: "xc40recharge-core", modelId: "xc40recharge", name: "Core" },
  { id: "xc40recharge-plus", modelId: "xc40recharge", name: "Plus" },

  // ============ EXPANDED CATALOG TRIMS ============
  // celerio Trims
  { id: "celerio-lxi", modelId: "celerio", name: "LXi" },
  { id: "celerio-vxi", modelId: "celerio", name: "VXi" },
  { id: "celerio-zxi", modelId: "celerio", name: "ZXi" },
  { id: "celerio-zxi-plus", modelId: "celerio", name: "ZXi+" },
  // eeco Trims
  { id: "eeco-5-str", modelId: "eeco", name: "5 STR" },
  { id: "eeco-5-str-ac", modelId: "eeco", name: "5 STR AC" },
  { id: "eeco-7-str", modelId: "eeco", name: "7 STR" },
  // santro Trims
  { id: "santro-d-lite", modelId: "santro", name: "D-Lite" },
  { id: "santro-era", modelId: "santro", name: "Era" },
  { id: "santro-magna", modelId: "santro", name: "Magna" },
  { id: "santro-sportz", modelId: "santro", name: "Sportz" },
  { id: "santro-asta", modelId: "santro", name: "Asta" },
  // grandi10nios Trims
  { id: "grandi10nios-era", modelId: "grandi10nios", name: "Era" },
  { id: "grandi10nios-magna", modelId: "grandi10nios", name: "Magna" },
  { id: "grandi10nios-sportz", modelId: "grandi10nios", name: "Sportz" },
  { id: "grandi10nios-asta", modelId: "grandi10nios", name: "Asta" },
  // xcent Trims
  { id: "xcent-e", modelId: "xcent", name: "E" },
  { id: "xcent-s", modelId: "xcent", name: "S" },
  { id: "xcent-sx", modelId: "xcent", name: "SX" },
  { id: "xcent-sxo", modelId: "xcent", name: "SX(O)" },
  // civic Trims
  { id: "civic-v", modelId: "civic", name: "V" },
  { id: "civic-vx", modelId: "civic", name: "VX" },
  { id: "civic-zx", modelId: "civic", name: "ZX" },
  // cityhybrid Trims
  { id: "cityhybrid-v", modelId: "cityhybrid", name: "V" },
  { id: "cityhybrid-zx", modelId: "cityhybrid", name: "ZX" },
  // corolla Trims
  { id: "corolla-j", modelId: "corolla", name: "J" },
  { id: "corolla-g", modelId: "corolla", name: "G" },
  { id: "corolla-gl", modelId: "corolla", name: "GL" },
  { id: "corolla-vl", modelId: "corolla", name: "VL" },
  // yaris Trims
  { id: "yaris-j", modelId: "yaris", name: "J" },
  { id: "yaris-g", modelId: "yaris", name: "G" },
  { id: "yaris-v", modelId: "yaris", name: "V" },
  { id: "yaris-vx", modelId: "yaris", name: "VX" },
  // etios Trims
  { id: "etios-j", modelId: "etios", name: "J" },
  { id: "etios-g", modelId: "etios", name: "G" },
  { id: "etios-v", modelId: "etios", name: "V" },
  { id: "etios-vx", modelId: "etios", name: "VX" },
  // golfgti Trims
  { id: "golfgti-gti", modelId: "golfgti", name: "GTI" },
  // captur Trims
  { id: "captur-rxe", modelId: "captur", name: "RXE" },
  { id: "captur-rxl", modelId: "captur", name: "RXL" },
  { id: "captur-rxt", modelId: "captur", name: "RXT" },
  { id: "captur-platine", modelId: "captur", name: "Platine" },
  // lodgy Trims
  { id: "lodgy-rxe", modelId: "lodgy", name: "RxE" },
  { id: "lodgy-rxl", modelId: "lodgy", name: "RxL" },
  { id: "lodgy-rxs", modelId: "lodgy", name: "RxS" },
  { id: "lodgy-rxz", modelId: "lodgy", name: "RxZ" },
  // terrano Trims
  { id: "terrano-xe", modelId: "terrano", name: "XE" },
  { id: "terrano-xl", modelId: "terrano", name: "XL" },
  { id: "terrano-xv", modelId: "terrano", name: "XV" },
  { id: "terrano-xv-premium", modelId: "terrano", name: "XV Premium" },
  // sunny Trims
  { id: "sunny-xe", modelId: "sunny", name: "XE" },
  { id: "sunny-xl", modelId: "sunny", name: "XL" },
  { id: "sunny-xv", modelId: "sunny", name: "XV" },
  // freestyle Trims
  { id: "freestyle-ambiente", modelId: "freestyle", name: "Ambiente" },
  { id: "freestyle-trend", modelId: "freestyle", name: "Trend" },
  { id: "freestyle-titanium", modelId: "freestyle", name: "Titanium" },
  { id: "freestyle-titanium-plus", modelId: "freestyle", name: "Titanium+" },
  // mustang Trims
  { id: "mustang-gt-fastback", modelId: "mustang", name: "GT Fastback" },
  // es Trims
  { id: "es-300h-luxury", modelId: "es", name: "300h Luxury" },
  { id: "es-300h-f-sport", modelId: "es", name: "300h F-Sport" },
  { id: "es-300h-exquisite", modelId: "es", name: "300h Exquisite" },
  // nx Trims
  { id: "nx-350h-luxury", modelId: "nx", name: "350h Luxury" },
  { id: "nx-350h-f-sport", modelId: "nx", name: "350h F-Sport" },
  { id: "nx-350h-overtrail", modelId: "nx", name: "350h Overtrail" },
  // rx Trims
  { id: "rx-350h-luxury", modelId: "rx", name: "350h Luxury" },
  { id: "rx-350h-f-sport", modelId: "rx", name: "350h F-Sport" },
  { id: "rx-500h-f-sport-plus", modelId: "rx", name: "500h F-Sport+" },
  // lx Trims
  { id: "lx-500d-luxury", modelId: "lx", name: "500d Luxury" },
  { id: "lx-500d-vip", modelId: "lx", name: "500d VIP" },
  { id: "lx-500d-f-sport", modelId: "lx", name: "500d F-Sport" },
  // ls Trims
  { id: "ls-500h-luxury", modelId: "ls", name: "500h Luxury" },
  { id: "ls-500h-ultra-luxury", modelId: "ls", name: "500h Ultra Luxury" },
  // lm Trims
  { id: "lm-350h-executive", modelId: "lm", name: "350h Executive" },
  { id: "lm-500h-ultra-luxury", modelId: "lm", name: "500h Ultra Luxury" },
  // f-pace Trims
  { id: "f-pace-s", modelId: "f-pace", name: "S" },
  { id: "f-pace-se", modelId: "f-pace", name: "SE" },
  { id: "f-pace-r-dynamic", modelId: "f-pace", name: "R-Dynamic" },
  { id: "f-pace-svr", modelId: "f-pace", name: "SVR" },
  // xf Trims
  { id: "xf-prestige", modelId: "xf", name: "Prestige" },
  { id: "xf-portfolio", modelId: "xf", name: "Portfolio" },
  { id: "xf-r-dynamic", modelId: "xf", name: "R-Dynamic" },
  // f-type Trims
  { id: "f-type-p450-coupe", modelId: "f-type", name: "P450 Coupe" },
  { id: "f-type-r-convertible", modelId: "f-type", name: "R Convertible" },
  // defender Trims
  { id: "defender-90", modelId: "defender", name: "90" },
  { id: "defender-110", modelId: "defender", name: "110" },
  { id: "defender-130", modelId: "defender", name: "130" },
  { id: "defender-x-dynamic", modelId: "defender", name: "X-Dynamic" },
  // range-rover Trims
  { id: "range-rover-se", modelId: "range-rover", name: "SE" },
  { id: "range-rover-hse", modelId: "range-rover", name: "HSE" },
  { id: "range-rover-autobiography", modelId: "range-rover", name: "Autobiography" },
  { id: "range-rover-sv", modelId: "range-rover", name: "SV" },
  // rr-sport Trims
  { id: "rr-sport-se", modelId: "rr-sport", name: "SE" },
  { id: "rr-sport-dynamic-se", modelId: "rr-sport", name: "Dynamic SE" },
  { id: "rr-sport-autobiography", modelId: "rr-sport", name: "Autobiography" },
  // velar Trims
  { id: "velar-s", modelId: "velar", name: "S" },
  { id: "velar-se", modelId: "velar", name: "SE" },
  { id: "velar-dynamic-hse", modelId: "velar", name: "Dynamic HSE" },
  // evoque Trims
  { id: "evoque-s", modelId: "evoque", name: "S" },
  { id: "evoque-se", modelId: "evoque", name: "SE" },
  { id: "evoque-dynamic-se", modelId: "evoque", name: "Dynamic SE" },
  { id: "evoque-autobiography", modelId: "evoque", name: "Autobiography" },
  // discovery Trims
  { id: "discovery-s", modelId: "discovery", name: "S" },
  { id: "discovery-se", modelId: "discovery", name: "SE" },
  { id: "discovery-hse", modelId: "discovery", name: "HSE" },
  { id: "discovery-metropolitan", modelId: "discovery", name: "Metropolitan" },
  // discovery-sport Trims
  { id: "discovery-sport-s", modelId: "discovery-sport", name: "S" },
  { id: "discovery-sport-se", modelId: "discovery-sport", name: "SE" },
  { id: "discovery-sport-dynamic-se", modelId: "discovery-sport", name: "Dynamic SE" },
  // porsche-911 Trims
  { id: "porsche-911-carrera", modelId: "porsche-911", name: "Carrera" },
  { id: "porsche-911-carrera-s", modelId: "porsche-911", name: "Carrera S" },
  { id: "porsche-911-turbo", modelId: "porsche-911", name: "Turbo" },
  { id: "porsche-911-turbo-s", modelId: "porsche-911", name: "Turbo S" },
  { id: "porsche-911-gt3", modelId: "porsche-911", name: "GT3" },
  // cayenne Trims
  { id: "cayenne-base", modelId: "cayenne", name: "Base" },
  { id: "cayenne-s", modelId: "cayenne", name: "S" },
  { id: "cayenne-gts", modelId: "cayenne", name: "GTS" },
  { id: "cayenne-turbo", modelId: "cayenne", name: "Turbo" },
  // macan Trims
  { id: "macan-base", modelId: "macan", name: "Base" },
  { id: "macan-t", modelId: "macan", name: "T" },
  { id: "macan-s", modelId: "macan", name: "S" },
  { id: "macan-gts", modelId: "macan", name: "GTS" },
  // panamera Trims
  { id: "panamera-base", modelId: "panamera", name: "Base" },
  { id: "panamera-4", modelId: "panamera", name: "4" },
  { id: "panamera-gts", modelId: "panamera", name: "GTS" },
  { id: "panamera-turbo", modelId: "panamera", name: "Turbo" },
  // taycan Trims
  { id: "taycan-base", modelId: "taycan", name: "Base" },
  { id: "taycan-4s", modelId: "taycan", name: "4S" },
  { id: "taycan-turbo", modelId: "taycan", name: "Turbo" },
  { id: "taycan-turbo-s", modelId: "taycan", name: "Turbo S" },
  // porsche-718 Trims
  { id: "porsche-718-cayman", modelId: "porsche-718", name: "Cayman" },
  { id: "porsche-718-boxster", modelId: "porsche-718", name: "Boxster" },
  { id: "porsche-718-gts", modelId: "porsche-718", name: "GTS" },
  // cooper Trims
  { id: "cooper-classic", modelId: "cooper", name: "Classic" },
  { id: "cooper-iconic", modelId: "cooper", name: "Iconic" },
  { id: "cooper-jcw", modelId: "cooper", name: "JCW" },
  // cooper-se Trims
  { id: "cooper-se-classic", modelId: "cooper-se", name: "Classic" },
  { id: "cooper-se-iconic", modelId: "cooper-se", name: "Iconic" },
  // countryman Trims
  { id: "countryman-cooper-s", modelId: "countryman", name: "Cooper S" },
  { id: "countryman-jcw", modelId: "countryman", name: "JCW" },
  { id: "countryman-se-electric", modelId: "countryman", name: "SE Electric" },
  // mini-3door Trims
  { id: "mini-3door-cooper", modelId: "mini-3door", name: "Cooper" },
  { id: "mini-3door-cooper-s", modelId: "mini-3door", name: "Cooper S" },
  // mini-5door Trims
  { id: "mini-5door-cooper", modelId: "mini-5door", name: "Cooper" },
  { id: "mini-5door-cooper-s", modelId: "mini-5door", name: "Cooper S" },
  // ghibli Trims
  { id: "ghibli-gt", modelId: "ghibli", name: "GT" },
  { id: "ghibli-modena", modelId: "ghibli", name: "Modena" },
  { id: "ghibli-trofeo", modelId: "ghibli", name: "Trofeo" },
  // levante Trims
  { id: "levante-gt", modelId: "levante", name: "GT" },
  { id: "levante-modena", modelId: "levante", name: "Modena" },
  { id: "levante-trofeo", modelId: "levante", name: "Trofeo" },
  // quattroporte Trims
  { id: "quattroporte-gt", modelId: "quattroporte", name: "GT" },
  { id: "quattroporte-modena", modelId: "quattroporte", name: "Modena" },
  { id: "quattroporte-trofeo", modelId: "quattroporte", name: "Trofeo" },
  // grecale Trims
  { id: "grecale-gt", modelId: "grecale", name: "GT" },
  { id: "grecale-modena", modelId: "grecale", name: "Modena" },
  { id: "grecale-trofeo", modelId: "grecale", name: "Trofeo" },
  // dmax Trims
  { id: "dmax-hi-lander", modelId: "dmax", name: "Hi-Lander" },
  { id: "dmax-v-cross", modelId: "dmax", name: "V-Cross" },
  { id: "dmax-v-cross-z", modelId: "dmax", name: "V-Cross Z" },
  // mux Trims
  { id: "mux-base", modelId: "mux", name: "Base" },
  { id: "mux-4x2", modelId: "mux", name: "4x2" },
  { id: "mux-4x4", modelId: "mux", name: "4x4" },
  // hilander Trims
  { id: "hilander-std", modelId: "hilander", name: "Std" },
  { id: "hilander-high", modelId: "hilander", name: "High" },
  // scab Trims
  { id: "scab-std", modelId: "scab", name: "Std" },
  { id: "scab-z", modelId: "scab", name: "Z" },
  // gurkha Trims
  { id: "gurkha-3-door", modelId: "gurkha", name: "3-Door" },
  { id: "gurkha-xpedition", modelId: "gurkha", name: "Xpedition" },
  // gurkha-5door Trims
  { id: "gurkha-5door-base", modelId: "gurkha-5door", name: "Base" },
  { id: "gurkha-5door-top", modelId: "gurkha-5door", name: "Top" },
  // trax Trims
  { id: "trax-cruiser", modelId: "trax", name: "Cruiser" },
  { id: "trax-toofan", modelId: "trax", name: "Toofan" },
  // urbania Trims
  { id: "urbania-vx", modelId: "urbania", name: "VX" },
  { id: "urbania-premium", modelId: "urbania", name: "Premium" },
  { id: "xc40recharge-ultimate", modelId: "xc40recharge", name: "Ultimate" },
];

// Car Variants - Comprehensive engine & transmission combinations
export const carVariants: CarVariant[] = [
  // ============ MARUTI SUZUKI VARIANTS ============
  // Swift Variants
  { id: "swift-lxi-petrol", trimId: "swift-lxi", name: "1.2L Petrol MT" },
  { id: "swift-vxi-petrol", trimId: "swift-vxi", name: "1.2L Petrol MT" },
  { id: "swift-vxi-amt", trimId: "swift-vxi", name: "1.2L Petrol AMT" },
  { id: "swift-vxi-cng", trimId: "swift-vxi", name: "1.2L CNG MT" },
  { id: "swift-zxi-petrol", trimId: "swift-zxi", name: "1.2L Petrol MT" },
  { id: "swift-zxi-amt", trimId: "swift-zxi", name: "1.2L Petrol AMT" },
  { id: "swift-zxi-plus-petrol", trimId: "swift-zxi-plus", name: "1.2L Petrol MT" },
  { id: "swift-zxi-plus-amt", trimId: "swift-zxi-plus", name: "1.2L Petrol AMT" },
  
  // Baleno Variants
  { id: "baleno-sigma-petrol", trimId: "baleno-sigma", name: "1.2L Petrol MT" },
  { id: "baleno-delta-petrol", trimId: "baleno-delta", name: "1.2L Petrol MT" },
  { id: "baleno-delta-amt", trimId: "baleno-delta", name: "1.2L Petrol AMT" },
  { id: "baleno-delta-cng", trimId: "baleno-delta", name: "1.2L CNG MT" },
  { id: "baleno-zeta-petrol", trimId: "baleno-zeta", name: "1.2L Petrol MT" },
  { id: "baleno-zeta-amt", trimId: "baleno-zeta", name: "1.2L Petrol AMT" },
  { id: "baleno-alpha-petrol", trimId: "baleno-alpha", name: "1.2L Petrol MT" },
  { id: "baleno-alpha-amt", trimId: "baleno-alpha", name: "1.2L Petrol AMT" },
  
  // Dzire Variants
  { id: "dzire-lxi-petrol", trimId: "dzire-lxi", name: "1.2L Petrol MT" },
  { id: "dzire-vxi-petrol", trimId: "dzire-vxi", name: "1.2L Petrol MT" },
  { id: "dzire-vxi-amt", trimId: "dzire-vxi", name: "1.2L Petrol AMT" },
  { id: "dzire-vxi-cng", trimId: "dzire-vxi", name: "1.2L CNG MT" },
  { id: "dzire-zxi-petrol", trimId: "dzire-zxi", name: "1.2L Petrol MT" },
  { id: "dzire-zxi-amt", trimId: "dzire-zxi", name: "1.2L Petrol AMT" },
  { id: "dzire-zxi-plus-petrol", trimId: "dzire-zxi-plus", name: "1.2L Petrol MT" },
  { id: "dzire-zxi-plus-amt", trimId: "dzire-zxi-plus", name: "1.2L Petrol AMT" },
  
  // Brezza Variants
  { id: "brezza-lxi-petrol", trimId: "brezza-lxi", name: "1.5L Petrol MT" },
  { id: "brezza-vxi-petrol", trimId: "brezza-vxi", name: "1.5L Petrol MT" },
  { id: "brezza-vxi-at", trimId: "brezza-vxi", name: "1.5L Petrol AT" },
  { id: "brezza-vxi-cng", trimId: "brezza-vxi", name: "1.5L CNG MT" },
  { id: "brezza-zxi-petrol", trimId: "brezza-zxi", name: "1.5L Petrol MT" },
  { id: "brezza-zxi-at", trimId: "brezza-zxi", name: "1.5L Petrol AT" },
  { id: "brezza-zxi-plus-petrol", trimId: "brezza-zxi-plus", name: "1.5L Petrol MT" },
  { id: "brezza-zxi-plus-at", trimId: "brezza-zxi-plus", name: "1.5L Petrol AT" },
  
  // Ertiga Variants
  { id: "ertiga-lxi-petrol", trimId: "ertiga-lxi", name: "1.5L Petrol MT" },
  { id: "ertiga-vxi-petrol", trimId: "ertiga-vxi", name: "1.5L Petrol MT" },
  { id: "ertiga-vxi-at", trimId: "ertiga-vxi", name: "1.5L Petrol AT" },
  { id: "ertiga-vxi-cng", trimId: "ertiga-vxi", name: "1.5L CNG MT" },
  { id: "ertiga-zxi-petrol", trimId: "ertiga-zxi", name: "1.5L Petrol MT" },
  { id: "ertiga-zxi-at", trimId: "ertiga-zxi", name: "1.5L Petrol AT" },
  { id: "ertiga-zxi-plus-petrol", trimId: "ertiga-zxi-plus", name: "1.5L Petrol MT" },
  { id: "ertiga-zxi-plus-at", trimId: "ertiga-zxi-plus", name: "1.5L Petrol AT" },
  
  // Alto Variants
  { id: "alto-std-petrol", trimId: "alto-std", name: "0.8L Petrol MT" },
  { id: "alto-lxi-petrol", trimId: "alto-lxi", name: "0.8L Petrol MT" },
  { id: "alto-vxi-petrol", trimId: "alto-vxi", name: "1.0L Petrol MT" },
  { id: "alto-vxi-amt", trimId: "alto-vxi", name: "1.0L Petrol AMT" },
  { id: "alto-vxi-cng", trimId: "alto-vxi", name: "1.0L CNG MT" },
  { id: "alto-vxi-plus-petrol", trimId: "alto-vxi-plus", name: "1.0L Petrol MT" },
  { id: "alto-vxi-plus-amt", trimId: "alto-vxi-plus", name: "1.0L Petrol AMT" },
  
  // WagonR Variants
  { id: "wagonr-lxi-petrol", trimId: "wagonr-lxi", name: "1.0L Petrol MT" },
  { id: "wagonr-vxi-petrol", trimId: "wagonr-vxi", name: "1.0L Petrol MT" },
  { id: "wagonr-vxi-amt", trimId: "wagonr-vxi", name: "1.0L Petrol AMT" },
  { id: "wagonr-vxi-cng", trimId: "wagonr-vxi", name: "1.0L CNG MT" },
  { id: "wagonr-zxi-petrol", trimId: "wagonr-zxi", name: "1.2L Petrol MT" },
  { id: "wagonr-zxi-amt", trimId: "wagonr-zxi", name: "1.2L Petrol AMT" },
  { id: "wagonr-zxi-plus-petrol", trimId: "wagonr-zxi-plus", name: "1.2L Petrol MT" },
  { id: "wagonr-zxi-plus-amt", trimId: "wagonr-zxi-plus", name: "1.2L Petrol AMT" },
  
  // Ciaz Variants
  { id: "ciaz-sigma-petrol", trimId: "ciaz-sigma", name: "1.5L Petrol MT" },
  { id: "ciaz-delta-petrol", trimId: "ciaz-delta", name: "1.5L Petrol MT" },
  { id: "ciaz-delta-at", trimId: "ciaz-delta", name: "1.5L Petrol AT" },
  { id: "ciaz-zeta-petrol", trimId: "ciaz-zeta", name: "1.5L Petrol MT" },
  { id: "ciaz-zeta-at", trimId: "ciaz-zeta", name: "1.5L Petrol AT" },
  { id: "ciaz-alpha-petrol", trimId: "ciaz-alpha", name: "1.5L Petrol MT" },
  { id: "ciaz-alpha-at", trimId: "ciaz-alpha", name: "1.5L Petrol AT" },
  
  // XL6 Variants
  { id: "xl6-zeta-petrol", trimId: "xl6-zeta", name: "1.5L Petrol MT" },
  { id: "xl6-zeta-at", trimId: "xl6-zeta", name: "1.5L Petrol AT" },
  { id: "xl6-alpha-petrol", trimId: "xl6-alpha", name: "1.5L Petrol MT" },
  { id: "xl6-alpha-at", trimId: "xl6-alpha", name: "1.5L Petrol AT" },
  { id: "xl6-alpha-plus-petrol", trimId: "xl6-alpha-plus", name: "1.5L Petrol MT" },
  { id: "xl6-alpha-plus-at", trimId: "xl6-alpha-plus", name: "1.5L Petrol AT" },
  
  // Ignis Variants
  { id: "ignis-sigma-petrol", trimId: "ignis-sigma", name: "1.2L Petrol MT" },
  { id: "ignis-delta-petrol", trimId: "ignis-delta", name: "1.2L Petrol MT" },
  { id: "ignis-delta-amt", trimId: "ignis-delta", name: "1.2L Petrol AMT" },
  { id: "ignis-zeta-petrol", trimId: "ignis-zeta", name: "1.2L Petrol MT" },
  { id: "ignis-zeta-amt", trimId: "ignis-zeta", name: "1.2L Petrol AMT" },
  { id: "ignis-alpha-petrol", trimId: "ignis-alpha", name: "1.2L Petrol MT" },
  { id: "ignis-alpha-amt", trimId: "ignis-alpha", name: "1.2L Petrol AMT" },
  
  // S-Presso Variants
  { id: "spresso-std-petrol", trimId: "spresso-std", name: "1.0L Petrol MT" },
  { id: "spresso-lxi-petrol", trimId: "spresso-lxi", name: "1.0L Petrol MT" },
  { id: "spresso-vxi-petrol", trimId: "spresso-vxi", name: "1.0L Petrol MT" },
  { id: "spresso-vxi-amt", trimId: "spresso-vxi", name: "1.0L Petrol AMT" },
  { id: "spresso-vxi-cng", trimId: "spresso-vxi", name: "1.0L CNG MT" },
  { id: "spresso-vxi-plus-petrol", trimId: "spresso-vxi-plus", name: "1.0L Petrol MT" },
  { id: "spresso-vxi-plus-amt", trimId: "spresso-vxi-plus", name: "1.0L Petrol AMT" },

  // ============ HYUNDAI VARIANTS ============
  // i10 Variants
  { id: "i10-era-petrol", trimId: "i10-era", name: "1.2L Petrol MT" },
  { id: "i10-magna-petrol", trimId: "i10-magna", name: "1.2L Petrol MT" },
  { id: "i10-magna-amt", trimId: "i10-magna", name: "1.2L Petrol AMT" },
  { id: "i10-magna-cng", trimId: "i10-magna", name: "1.2L CNG MT" },
  { id: "i10-sportz-petrol", trimId: "i10-sportz", name: "1.2L Petrol MT" },
  { id: "i10-sportz-amt", trimId: "i10-sportz", name: "1.2L Petrol AMT" },
  { id: "i10-asta-petrol", trimId: "i10-asta", name: "1.2L Petrol MT" },
  { id: "i10-asta-amt", trimId: "i10-asta", name: "1.2L Petrol AMT" },
  
  // i20 Variants
  { id: "i20-era-petrol", trimId: "i20-era", name: "1.2L Petrol MT" },
  { id: "i20-magna-petrol", trimId: "i20-magna", name: "1.2L Petrol MT" },
  { id: "i20-magna-cvt", trimId: "i20-magna", name: "1.2L Petrol CVT" },
  { id: "i20-sportz-petrol", trimId: "i20-sportz", name: "1.2L Petrol MT" },
  { id: "i20-sportz-turbo", trimId: "i20-sportz", name: "1.0L Turbo Petrol iMT" },
  { id: "i20-asta-petrol", trimId: "i20-asta", name: "1.2L Petrol MT" },
  { id: "i20-asta-turbo-dct", trimId: "i20-asta", name: "1.0L Turbo Petrol DCT" },
  { id: "i20-asta-o-turbo-dct", trimId: "i20-asta-o", name: "1.0L Turbo Petrol DCT" },
  
  // Venue Variants
  { id: "venue-e-petrol", trimId: "venue-e", name: "1.2L Petrol MT" },
  { id: "venue-s-petrol", trimId: "venue-s", name: "1.2L Petrol MT" },
  { id: "venue-s-plus-petrol", trimId: "venue-s-plus", name: "1.2L Petrol MT" },
  { id: "venue-s-plus-turbo", trimId: "venue-s-plus", name: "1.0L Turbo Petrol iMT" },
  { id: "venue-sx-petrol", trimId: "venue-sx", name: "1.2L Petrol MT" },
  { id: "venue-sx-turbo-imt", trimId: "venue-sx", name: "1.0L Turbo Petrol iMT" },
  { id: "venue-sx-turbo-dct", trimId: "venue-sx", name: "1.0L Turbo Petrol DCT" },
  { id: "venue-sx-o-turbo-dct", trimId: "venue-sx-o", name: "1.0L Turbo Petrol DCT" },
  
  // Creta Variants
  { id: "creta-e-petrol", trimId: "creta-e", name: "1.5L Petrol MT" },
  { id: "creta-ex-petrol", trimId: "creta-ex", name: "1.5L Petrol MT" },
  { id: "creta-s-petrol", trimId: "creta-s", name: "1.5L Petrol MT" },
  { id: "creta-s-diesel", trimId: "creta-s", name: "1.5L Diesel MT" },
  { id: "creta-sx-petrol", trimId: "creta-sx", name: "1.5L Petrol MT" },
  { id: "creta-sx-ivt", trimId: "creta-sx", name: "1.5L Petrol IVT" },
  { id: "creta-sx-diesel", trimId: "creta-sx", name: "1.5L Diesel MT" },
  { id: "creta-sx-diesel-at", trimId: "creta-sx", name: "1.5L Diesel AT" },
  { id: "creta-sx-turbo-dct", trimId: "creta-sx", name: "1.4L Turbo Petrol DCT" },
  { id: "creta-sx-o-petrol-ivt", trimId: "creta-sx-o", name: "1.5L Petrol IVT" },
  { id: "creta-sx-o-diesel-at", trimId: "creta-sx-o", name: "1.5L Diesel AT" },
  { id: "creta-sx-o-turbo-dct", trimId: "creta-sx-o", name: "1.4L Turbo Petrol DCT" },
  
  // Verna Variants
  { id: "verna-e-petrol", trimId: "verna-e", name: "1.5L Petrol MT" },
  { id: "verna-s-petrol", trimId: "verna-s", name: "1.5L Petrol MT" },
  { id: "verna-sx-petrol", trimId: "verna-sx", name: "1.5L Petrol MT" },
  { id: "verna-sx-ivt", trimId: "verna-sx", name: "1.5L Petrol IVT" },
  { id: "verna-sx-turbo-dct", trimId: "verna-sx", name: "1.5L Turbo Petrol DCT" },
  { id: "verna-sx-o-turbo-dct", trimId: "verna-sx-o", name: "1.5L Turbo Petrol DCT" },
  
  // Tucson Variants
  { id: "tucson-gl-petrol", trimId: "tucson-gl", name: "2.0L Petrol AT" },
  { id: "tucson-gls-diesel", trimId: "tucson-gls", name: "2.0L Diesel AT" },
  { id: "tucson-signature-diesel-awd", trimId: "tucson-signature", name: "2.0L Diesel AT AWD" },
  
  // Alcazar Variants
  { id: "alcazar-prestige-petrol", trimId: "alcazar-prestige", name: "1.5L Turbo Petrol DCT" },
  { id: "alcazar-prestige-diesel", trimId: "alcazar-prestige", name: "1.5L Diesel AT" },
  { id: "alcazar-platinum-petrol", trimId: "alcazar-platinum", name: "1.5L Turbo Petrol DCT" },
  { id: "alcazar-platinum-diesel", trimId: "alcazar-platinum", name: "1.5L Diesel AT" },
  { id: "alcazar-signature-petrol", trimId: "alcazar-signature", name: "1.5L Turbo Petrol DCT" },
  { id: "alcazar-signature-diesel", trimId: "alcazar-signature", name: "1.5L Diesel AT" },
  
  // Kona Variants
  { id: "kona-premium-ev", trimId: "kona-premium", name: "39.2 kWh Electric" },
  { id: "kona-elite-ev", trimId: "kona-elite", name: "39.2 kWh Electric" },
  
  // Aura Variants
  { id: "aura-e-petrol", trimId: "aura-e", name: "1.2L Petrol MT" },
  { id: "aura-s-petrol", trimId: "aura-s", name: "1.2L Petrol MT" },
  { id: "aura-s-cng", trimId: "aura-s", name: "1.2L CNG MT" },
  { id: "aura-sx-petrol", trimId: "aura-sx", name: "1.2L Petrol MT" },
  { id: "aura-sx-amt", trimId: "aura-sx", name: "1.2L Petrol AMT" },
  { id: "aura-sx-plus-petrol", trimId: "aura-sx-plus", name: "1.2L Petrol MT" },
  { id: "aura-sx-plus-amt", trimId: "aura-sx-plus", name: "1.2L Petrol AMT" },

  // ============ TATA VARIANTS ============
  // Tiago Variants
  { id: "tiago-xe-petrol", trimId: "tiago-xe", name: "1.2L Petrol MT" },
  { id: "tiago-xm-petrol", trimId: "tiago-xm", name: "1.2L Petrol MT" },
  { id: "tiago-xm-cng", trimId: "tiago-xm", name: "1.2L CNG MT" },
  { id: "tiago-xt-petrol", trimId: "tiago-xt", name: "1.2L Petrol MT" },
  { id: "tiago-xt-amt", trimId: "tiago-xt", name: "1.2L Petrol AMT" },
  { id: "tiago-xz-petrol", trimId: "tiago-xz", name: "1.2L Petrol MT" },
  { id: "tiago-xz-amt", trimId: "tiago-xz", name: "1.2L Petrol AMT" },
  { id: "tiago-xz-plus-petrol", trimId: "tiago-xz-plus", name: "1.2L Petrol MT" },
  { id: "tiago-xz-plus-amt", trimId: "tiago-xz-plus", name: "1.2L Petrol AMT" },
  
  // Nexon Variants
  { id: "nexon-xe-petrol", trimId: "nexon-xe", name: "1.2L Turbo Petrol MT" },
  { id: "nexon-xm-petrol", trimId: "nexon-xm", name: "1.2L Turbo Petrol MT" },
  { id: "nexon-xm-diesel", trimId: "nexon-xm", name: "1.5L Diesel MT" },
  { id: "nexon-xms-petrol", trimId: "nexon-xms", name: "1.2L Turbo Petrol MT" },
  { id: "nexon-xz-petrol", trimId: "nexon-xz", name: "1.2L Turbo Petrol MT" },
  { id: "nexon-xz-amt", trimId: "nexon-xz", name: "1.2L Turbo Petrol AMT" },
  { id: "nexon-xz-diesel", trimId: "nexon-xz", name: "1.5L Diesel MT" },
  { id: "nexon-xz-diesel-amt", trimId: "nexon-xz", name: "1.5L Diesel AMT" },
  { id: "nexon-xz-plus-petrol", trimId: "nexon-xz-plus", name: "1.2L Turbo Petrol MT" },
  { id: "nexon-xz-plus-amt", trimId: "nexon-xz-plus", name: "1.2L Turbo Petrol AMT" },
  { id: "nexon-xz-plus-diesel", trimId: "nexon-xz-plus", name: "1.5L Diesel MT" },
  { id: "nexon-xz-plus-diesel-amt", trimId: "nexon-xz-plus", name: "1.5L Diesel AMT" },
  { id: "nexon-xz-plus-lux-petrol", trimId: "nexon-xz-plus-lux", name: "1.2L Turbo Petrol AMT" },
  { id: "nexon-xz-plus-lux-diesel", trimId: "nexon-xz-plus-lux", name: "1.5L Diesel AMT" },
  
  // Harrier Variants
  { id: "harrier-xe-diesel", trimId: "harrier-xe", name: "2.0L Diesel MT" },
  { id: "harrier-xm-diesel", trimId: "harrier-xm", name: "2.0L Diesel MT" },
  { id: "harrier-xms-diesel", trimId: "harrier-xms", name: "2.0L Diesel MT" },
  { id: "harrier-xt-diesel", trimId: "harrier-xt", name: "2.0L Diesel MT" },
  { id: "harrier-xt-diesel-at", trimId: "harrier-xt", name: "2.0L Diesel AT" },
  { id: "harrier-xt-plus-diesel", trimId: "harrier-xt-plus", name: "2.0L Diesel MT" },
  { id: "harrier-xz-diesel", trimId: "harrier-xz", name: "2.0L Diesel MT" },
  { id: "harrier-xz-diesel-at", trimId: "harrier-xz", name: "2.0L Diesel AT" },
  { id: "harrier-xz-plus-diesel", trimId: "harrier-xz-plus", name: "2.0L Diesel MT" },
  { id: "harrier-xz-plus-diesel-at", trimId: "harrier-xz-plus", name: "2.0L Diesel AT" },
  { id: "harrier-xzas-diesel-at", trimId: "harrier-xzas", name: "2.0L Diesel AT" },
  
  // Safari Variants
  { id: "safari-xe-diesel", trimId: "safari-xe", name: "2.0L Diesel MT" },
  { id: "safari-xm-diesel", trimId: "safari-xm", name: "2.0L Diesel MT" },
  { id: "safari-xms-diesel", trimId: "safari-xms", name: "2.0L Diesel MT" },
  { id: "safari-xt-diesel", trimId: "safari-xt", name: "2.0L Diesel MT" },
  { id: "safari-xt-diesel-at", trimId: "safari-xt", name: "2.0L Diesel AT" },
  { id: "safari-xt-plus-diesel", trimId: "safari-xt-plus", name: "2.0L Diesel MT" },
  { id: "safari-xz-diesel", trimId: "safari-xz", name: "2.0L Diesel MT" },
  { id: "safari-xz-diesel-at", trimId: "safari-xz", name: "2.0L Diesel AT" },
  { id: "safari-xz-plus-diesel", trimId: "safari-xz-plus", name: "2.0L Diesel MT" },
  { id: "safari-xz-plus-diesel-at", trimId: "safari-xz-plus", name: "2.0L Diesel AT" },
  
  // Punch Variants
  { id: "punch-pure-petrol", trimId: "punch-pure", name: "1.2L Petrol MT" },
  { id: "punch-adventure-petrol", trimId: "punch-adventure", name: "1.2L Petrol MT" },
  { id: "punch-adventure-amt", trimId: "punch-adventure", name: "1.2L Petrol AMT" },
  { id: "punch-accomplished-petrol", trimId: "punch-accomplished", name: "1.2L Petrol MT" },
  { id: "punch-accomplished-amt", trimId: "punch-accomplished", name: "1.2L Petrol AMT" },
  { id: "punch-creative-petrol", trimId: "punch-creative", name: "1.2L Petrol MT" },
  { id: "punch-creative-amt", trimId: "punch-creative", name: "1.2L Petrol AMT" },
  
  // Altroz Variants
  { id: "altroz-xe-petrol", trimId: "altroz-xe", name: "1.2L Petrol MT" },
  { id: "altroz-xm-petrol", trimId: "altroz-xm", name: "1.2L Petrol MT" },
  { id: "altroz-xm-plus-petrol", trimId: "altroz-xm-plus", name: "1.2L Petrol MT" },
  { id: "altroz-xt-petrol", trimId: "altroz-xt", name: "1.2L Petrol MT" },
  { id: "altroz-xt-diesel", trimId: "altroz-xt", name: "1.5L Diesel MT" },
  { id: "altroz-xz-petrol", trimId: "altroz-xz", name: "1.2L Petrol MT" },
  { id: "altroz-xz-turbo-dct", trimId: "altroz-xz", name: "1.2L Turbo Petrol DCT" },
  { id: "altroz-xz-diesel", trimId: "altroz-xz", name: "1.5L Diesel MT" },
  { id: "altroz-xz-plus-petrol", trimId: "altroz-xz-plus", name: "1.2L Petrol MT" },
  { id: "altroz-xz-plus-turbo-dct", trimId: "altroz-xz-plus", name: "1.2L Turbo Petrol DCT" },
  { id: "altroz-xz-plus-diesel", trimId: "altroz-xz-plus", name: "1.5L Diesel MT" },
  
  // Tigor Variants
  { id: "tigor-xe-petrol", trimId: "tigor-xe", name: "1.2L Petrol MT" },
  { id: "tigor-xm-petrol", trimId: "tigor-xm", name: "1.2L Petrol MT" },
  { id: "tigor-xm-cng", trimId: "tigor-xm", name: "1.2L CNG MT" },
  { id: "tigor-xt-petrol", trimId: "tigor-xt", name: "1.2L Petrol MT" },
  { id: "tigor-xt-amt", trimId: "tigor-xt", name: "1.2L Petrol AMT" },
  { id: "tigor-xz-petrol", trimId: "tigor-xz", name: "1.2L Petrol MT" },
  { id: "tigor-xz-amt", trimId: "tigor-xz", name: "1.2L Petrol AMT" },
  { id: "tigor-xz-plus-petrol", trimId: "tigor-xz-plus", name: "1.2L Petrol MT" },
  { id: "tigor-xz-plus-amt", trimId: "tigor-xz-plus", name: "1.2L Petrol AMT" },
  
  // Nexon EV Variants
  { id: "nexonev-prime-lr", trimId: "nexonev-prime", name: "Long Range 40.5 kWh" },
  { id: "nexonev-max-lr", trimId: "nexonev-max", name: "Long Range 40.5 kWh" },
  { id: "nexonev-empowered-mr", trimId: "nexonev-empowered", name: "Medium Range 30 kWh" },
  { id: "nexonev-empowered-lr", trimId: "nexonev-empowered", name: "Long Range 40.5 kWh" },
  { id: "nexonev-empowered-plus-lr", trimId: "nexonev-empowered-plus", name: "Long Range 40.5 kWh" },
  { id: "nexonev-fearless-lr", trimId: "nexonev-fearless", name: "Long Range 40.5 kWh" },
  { id: "nexonev-fearless-plus-lr", trimId: "nexonev-fearless-plus", name: "Long Range Plus 45 kWh" },
  
  // Tigor ZEV Variants
  { id: "tigorzev-xe-ev", trimId: "tigorzev-xe", name: "26 kWh Electric" },
  { id: "tigorzev-xm-ev", trimId: "tigorzev-xm", name: "26 kWh Electric" },
  { id: "tigorzev-xz-plus-ev", trimId: "tigorzev-xz-plus", name: "26 kWh Electric" },
  
  // Curvv Variants
  { id: "curvv-smart-petrol", trimId: "curvv-smart", name: "1.2L Turbo Petrol MT" },
  { id: "curvv-pure-petrol", trimId: "curvv-pure", name: "1.2L Turbo Petrol MT" },
  { id: "curvv-pure-diesel", trimId: "curvv-pure", name: "1.5L Diesel MT" },
  { id: "curvv-creative-petrol", trimId: "curvv-creative", name: "1.2L Turbo Petrol DCT" },
  { id: "curvv-creative-diesel", trimId: "curvv-creative", name: "1.5L Diesel AT" },
  { id: "curvv-accomplished-petrol", trimId: "curvv-accomplished", name: "1.2L Turbo Petrol DCT" },
  { id: "curvv-accomplished-diesel", trimId: "curvv-accomplished", name: "1.5L Diesel AT" },

  // ============ MAHINDRA VARIANTS ============
  // Scorpio Variants
  { id: "scorpio-s3-diesel", trimId: "scorpio-s3", name: "2.2L Diesel MT" },
  { id: "scorpio-s5-diesel", trimId: "scorpio-s5", name: "2.2L Diesel MT" },
  { id: "scorpio-s7-diesel", trimId: "scorpio-s7", name: "2.2L Diesel MT" },
  { id: "scorpio-s9-diesel", trimId: "scorpio-s9", name: "2.2L Diesel MT" },
  { id: "scorpio-s11-diesel", trimId: "scorpio-s11", name: "2.2L Diesel MT" },
  { id: "scorpio-s11-diesel-at", trimId: "scorpio-s11", name: "2.2L Diesel AT" },
  
  // Thar Variants
  { id: "thar-ax-petrol", trimId: "thar-ax", name: "2.0L Petrol MT" },
  { id: "thar-ax-diesel", trimId: "thar-ax", name: "2.2L Diesel MT" },
  { id: "thar-ax-o-petrol", trimId: "thar-ax-o", name: "2.0L Petrol MT" },
  { id: "thar-ax-o-diesel", trimId: "thar-ax-o", name: "2.2L Diesel MT" },
  { id: "thar-lx-petrol", trimId: "thar-lx", name: "2.0L Petrol MT" },
  { id: "thar-lx-petrol-at", trimId: "thar-lx", name: "2.0L Petrol AT" },
  { id: "thar-lx-diesel", trimId: "thar-lx", name: "2.2L Diesel MT" },
  { id: "thar-lx-diesel-at", trimId: "thar-lx", name: "2.2L Diesel AT" },
  { id: "thar-roxx-diesel", trimId: "thar-roxx", name: "2.2L Diesel MT" },
  { id: "thar-roxx-diesel-at", trimId: "thar-roxx", name: "2.2L Diesel AT" },
  
  // XUV700 Variants
  { id: "xuv700-mx-petrol", trimId: "xuv700-mx", name: "2.0L Petrol MT" },
  { id: "xuv700-ax3-petrol", trimId: "xuv700-ax3", name: "2.0L Petrol MT" },
  { id: "xuv700-ax3-diesel", trimId: "xuv700-ax3", name: "2.2L Diesel MT" },
  { id: "xuv700-ax5-petrol", trimId: "xuv700-ax5", name: "2.0L Petrol MT" },
  { id: "xuv700-ax5-petrol-at", trimId: "xuv700-ax5", name: "2.0L Petrol AT" },
  { id: "xuv700-ax5-diesel", trimId: "xuv700-ax5", name: "2.2L Diesel MT" },
  { id: "xuv700-ax5-diesel-at", trimId: "xuv700-ax5", name: "2.2L Diesel AT" },
  { id: "xuv700-ax7-petrol", trimId: "xuv700-ax7", name: "2.0L Petrol MT" },
  { id: "xuv700-ax7-petrol-at", trimId: "xuv700-ax7", name: "2.0L Petrol AT" },
  { id: "xuv700-ax7-diesel", trimId: "xuv700-ax7", name: "2.2L Diesel MT" },
  { id: "xuv700-ax7-diesel-at", trimId: "xuv700-ax7", name: "2.2L Diesel AT" },
  { id: "xuv700-ax7-diesel-awd", trimId: "xuv700-ax7", name: "2.2L Diesel AT AWD" },
  { id: "xuv700-ax7l-diesel-at", trimId: "xuv700-ax7l", name: "2.2L Diesel AT" },
  { id: "xuv700-ax7l-diesel-awd", trimId: "xuv700-ax7l", name: "2.2L Diesel AT AWD" },
  
  // XUV300 Variants
  { id: "xuv300-w4-petrol", trimId: "xuv300-w4", name: "1.2L Turbo Petrol MT" },
  { id: "xuv300-w6-petrol", trimId: "xuv300-w6", name: "1.2L Turbo Petrol MT" },
  { id: "xuv300-w6-diesel", trimId: "xuv300-w6", name: "1.5L Diesel MT" },
  { id: "xuv300-w8-petrol", trimId: "xuv300-w8", name: "1.2L Turbo Petrol MT" },
  { id: "xuv300-w8-petrol-amt", trimId: "xuv300-w8", name: "1.2L Turbo Petrol AMT" },
  { id: "xuv300-w8-diesel", trimId: "xuv300-w8", name: "1.5L Diesel MT" },
  { id: "xuv300-w8-diesel-amt", trimId: "xuv300-w8", name: "1.5L Diesel AMT" },
  { id: "xuv300-w8-o-petrol", trimId: "xuv300-w8-o", name: "1.2L Turbo Petrol MT" },
  { id: "xuv300-w8-o-diesel", trimId: "xuv300-w8-o", name: "1.5L Diesel MT" },
  
  // Bolero Variants
  { id: "bolero-b4-diesel", trimId: "bolero-b4", name: "1.5L Diesel MT" },
  { id: "bolero-b6-diesel", trimId: "bolero-b6", name: "1.5L Diesel MT" },
  { id: "bolero-b6-o-diesel", trimId: "bolero-b6-o", name: "1.5L Diesel MT" },
  
  // Marazzo Variants
  { id: "marazzo-m2-diesel", trimId: "marazzo-m2", name: "1.5L Diesel MT" },
  { id: "marazzo-m4-diesel", trimId: "marazzo-m4", name: "1.5L Diesel MT" },
  { id: "marazzo-m6-diesel", trimId: "marazzo-m6", name: "1.5L Diesel MT" },
  { id: "marazzo-m8-diesel", trimId: "marazzo-m8", name: "1.5L Diesel MT" },
  
  // Scorpio-N Variants
  { id: "scorpion-z4-petrol", trimId: "scorpion-z4", name: "2.0L Turbo Petrol MT" },
  { id: "scorpion-z4-diesel", trimId: "scorpion-z4", name: "2.2L Diesel MT" },
  { id: "scorpion-z6-petrol", trimId: "scorpion-z6", name: "2.0L Turbo Petrol MT" },
  { id: "scorpion-z6-diesel", trimId: "scorpion-z6", name: "2.2L Diesel MT" },
  { id: "scorpion-z8-petrol", trimId: "scorpion-z8", name: "2.0L Turbo Petrol MT" },
  { id: "scorpion-z8-petrol-at", trimId: "scorpion-z8", name: "2.0L Turbo Petrol AT" },
  { id: "scorpion-z8-diesel", trimId: "scorpion-z8", name: "2.2L Diesel MT" },
  { id: "scorpion-z8-diesel-at", trimId: "scorpion-z8", name: "2.2L Diesel AT" },
  { id: "scorpion-z8l-diesel", trimId: "scorpion-z8l", name: "2.2L Diesel MT" },
  { id: "scorpion-z8l-diesel-at", trimId: "scorpion-z8l", name: "2.2L Diesel AT" },
  { id: "scorpion-z8l-diesel-awd", trimId: "scorpion-z8l", name: "2.2L Diesel AT 4WD" },
  
  // XUV400 EV Variants
  { id: "xuv400ev-ec-ev", trimId: "xuv400ev-ec", name: "34.5 kWh Electric" },
  { id: "xuv400ev-el-ev", trimId: "xuv400ev-el", name: "39.4 kWh Electric" },
  { id: "xuv400ev-el-pro-ev", trimId: "xuv400ev-el-pro", name: "39.4 kWh Electric" },

  // ============ KIA VARIANTS ============
  // Seltos Variants
  { id: "seltos-hte-petrol", trimId: "seltos-hte", name: "1.5L Petrol MT" },
  { id: "seltos-hte-plus-petrol", trimId: "seltos-hte-plus", name: "1.5L Petrol MT" },
  { id: "seltos-htm-diesel", trimId: "seltos-htm", name: "1.5L Diesel MT" },
  { id: "seltos-htk-petrol", trimId: "seltos-htk", name: "1.5L Petrol MT" },
  { id: "seltos-htk-diesel", trimId: "seltos-htk", name: "1.5L Diesel MT" },
  { id: "seltos-htk-plus-petrol", trimId: "seltos-htk-plus", name: "1.5L Petrol MT" },
  { id: "seltos-htk-plus-ivt", trimId: "seltos-htk-plus", name: "1.5L Petrol IVT" },
  { id: "seltos-htk-plus-diesel", trimId: "seltos-htk-plus", name: "1.5L Diesel MT" },
  { id: "seltos-htx-petrol", trimId: "seltos-htx", name: "1.5L Petrol MT" },
  { id: "seltos-htx-ivt", trimId: "seltos-htx", name: "1.5L Petrol IVT" },
  { id: "seltos-htx-diesel", trimId: "seltos-htx", name: "1.5L Diesel MT" },
  { id: "seltos-htx-diesel-at", trimId: "seltos-htx", name: "1.5L Diesel AT" },
  { id: "seltos-htx-turbo-dct", trimId: "seltos-htx", name: "1.4L Turbo Petrol DCT" },
  { id: "seltos-htx-plus-ivt", trimId: "seltos-htx-plus", name: "1.5L Petrol IVT" },
  { id: "seltos-htx-plus-diesel-at", trimId: "seltos-htx-plus", name: "1.5L Diesel AT" },
  { id: "seltos-htx-plus-turbo-dct", trimId: "seltos-htx-plus", name: "1.4L Turbo Petrol DCT" },
  { id: "seltos-gtx-turbo-dct", trimId: "seltos-gtx", name: "1.4L Turbo Petrol DCT" },
  { id: "seltos-gtx-plus-ivt", trimId: "seltos-gtx-plus", name: "1.5L Petrol IVT" },
  { id: "seltos-gtx-plus-diesel-at", trimId: "seltos-gtx-plus", name: "1.5L Diesel AT" },
  { id: "seltos-gtx-plus-turbo-dct", trimId: "seltos-gtx-plus", name: "1.4L Turbo Petrol DCT" },
  
  // Sonet Variants
  { id: "sonet-hte-petrol", trimId: "sonet-hte", name: "1.2L Petrol MT" },
  { id: "sonet-htk-petrol", trimId: "sonet-htk", name: "1.2L Petrol MT" },
  { id: "sonet-htk-plus-petrol", trimId: "sonet-htk-plus", name: "1.2L Petrol MT" },
  { id: "sonet-htk-plus-diesel", trimId: "sonet-htk-plus", name: "1.5L Diesel MT" },
  { id: "sonet-htk-plus-turbo-imt", trimId: "sonet-htk-plus", name: "1.0L Turbo Petrol iMT" },
  { id: "sonet-htx-petrol", trimId: "sonet-htx", name: "1.2L Petrol MT" },
  { id: "sonet-htx-diesel", trimId: "sonet-htx", name: "1.5L Diesel MT" },
  { id: "sonet-htx-turbo-imt", trimId: "sonet-htx", name: "1.0L Turbo Petrol iMT" },
  { id: "sonet-htx-plus-diesel-at", trimId: "sonet-htx-plus", name: "1.5L Diesel AT" },
  { id: "sonet-htx-plus-turbo-dct", trimId: "sonet-htx-plus", name: "1.0L Turbo Petrol DCT" },
  { id: "sonet-gtx-turbo-dct", trimId: "sonet-gtx", name: "1.0L Turbo Petrol DCT" },
  { id: "sonet-gtx-diesel-at", trimId: "sonet-gtx", name: "1.5L Diesel AT" },
  { id: "sonet-gtx-plus-turbo-dct", trimId: "sonet-gtx-plus", name: "1.0L Turbo Petrol DCT" },
  { id: "sonet-gtx-plus-diesel-at", trimId: "sonet-gtx-plus", name: "1.5L Diesel AT" },
  
  // Carnival Variants
  { id: "carnival-premium-diesel", trimId: "carnival-premium", name: "2.2L Diesel AT" },
  { id: "carnival-prestige-diesel", trimId: "carnival-prestige", name: "2.2L Diesel AT" },
  { id: "carnival-limousine-diesel", trimId: "carnival-limousine", name: "2.2L Diesel AT" },
  { id: "carnival-limousine-plus-diesel", trimId: "carnival-limousine-plus", name: "2.2L Diesel AT" },
  
  // Carens Variants
  { id: "carens-premium-petrol", trimId: "carens-premium", name: "1.5L Petrol MT" },
  { id: "carens-prestige-petrol", trimId: "carens-prestige", name: "1.5L Petrol MT" },
  { id: "carens-prestige-diesel", trimId: "carens-prestige", name: "1.5L Diesel MT" },
  { id: "carens-prestige-turbo", trimId: "carens-prestige", name: "1.4L Turbo Petrol DCT" },
  { id: "carens-prestige-plus-diesel", trimId: "carens-prestige-plus", name: "1.5L Diesel MT" },
  { id: "carens-prestige-plus-turbo", trimId: "carens-prestige-plus", name: "1.4L Turbo Petrol DCT" },
  { id: "carens-luxury-diesel-at", trimId: "carens-luxury", name: "1.5L Diesel AT" },
  { id: "carens-luxury-turbo", trimId: "carens-luxury", name: "1.4L Turbo Petrol DCT" },
  { id: "carens-luxury-plus-diesel-at", trimId: "carens-luxury-plus", name: "1.5L Diesel AT" },
  { id: "carens-luxury-plus-turbo", trimId: "carens-luxury-plus", name: "1.4L Turbo Petrol DCT" },
  
  // EV6 Variants
  { id: "ev6-gt-line-rwd", trimId: "ev6-gt-line", name: "77.4 kWh RWD" },
  { id: "ev6-gt-line-awd-ev", trimId: "ev6-gt-line-awd", name: "77.4 kWh AWD" },
  { id: "ev6-gt-ev", trimId: "ev6-gt", name: "77.4 kWh AWD GT" },

  // ============ HONDA VARIANTS ============
  // City Variants
  { id: "city-v-petrol", trimId: "city-v", name: "1.5L Petrol MT" },
  { id: "city-v-cvt", trimId: "city-v", name: "1.5L Petrol CVT" },
  { id: "city-vx-petrol", trimId: "city-vx", name: "1.5L Petrol MT" },
  { id: "city-vx-cvt", trimId: "city-vx", name: "1.5L Petrol CVT" },
  { id: "city-zx-petrol", trimId: "city-zx", name: "1.5L Petrol MT" },
  { id: "city-zx-cvt", trimId: "city-zx", name: "1.5L Petrol CVT" },
  { id: "city-zx-hybrid", trimId: "city-zx", name: "1.5L e:HEV Hybrid" },
  
  // Amaze Variants
  { id: "amaze-e-petrol", trimId: "amaze-e", name: "1.2L Petrol MT" },
  { id: "amaze-s-petrol", trimId: "amaze-s", name: "1.2L Petrol MT" },
  { id: "amaze-s-cvt", trimId: "amaze-s", name: "1.2L Petrol CVT" },
  { id: "amaze-vx-petrol", trimId: "amaze-vx", name: "1.2L Petrol MT" },
  { id: "amaze-vx-cvt", trimId: "amaze-vx", name: "1.2L Petrol CVT" },
  { id: "amaze-zx-petrol", trimId: "amaze-zx", name: "1.2L Petrol MT" },
  { id: "amaze-zx-cvt", trimId: "amaze-zx", name: "1.2L Petrol CVT" },
  
  // Elevate Variants
  { id: "elevate-sv-petrol", trimId: "elevate-sv", name: "1.5L Petrol MT" },
  { id: "elevate-v-petrol", trimId: "elevate-v", name: "1.5L Petrol MT" },
  { id: "elevate-v-cvt", trimId: "elevate-v", name: "1.5L Petrol CVT" },
  { id: "elevate-vx-petrol", trimId: "elevate-vx", name: "1.5L Petrol MT" },
  { id: "elevate-vx-cvt", trimId: "elevate-vx", name: "1.5L Petrol CVT" },
  { id: "elevate-zx-petrol", trimId: "elevate-zx", name: "1.5L Petrol MT" },
  { id: "elevate-zx-cvt", trimId: "elevate-zx", name: "1.5L Petrol CVT" },
  
  // Jazz Variants
  { id: "jazz-v-petrol", trimId: "jazz-v", name: "1.2L Petrol MT" },
  { id: "jazz-v-cvt", trimId: "jazz-v", name: "1.2L Petrol CVT" },
  { id: "jazz-vx-petrol", trimId: "jazz-vx", name: "1.2L Petrol MT" },
  { id: "jazz-vx-cvt", trimId: "jazz-vx", name: "1.2L Petrol CVT" },
  { id: "jazz-zx-petrol", trimId: "jazz-zx", name: "1.2L Petrol MT" },
  { id: "jazz-zx-cvt", trimId: "jazz-zx", name: "1.2L Petrol CVT" },
  
  // WR-V Variants
  { id: "wrv-sv-petrol", trimId: "wrv-sv", name: "1.2L Petrol MT" },
  { id: "wrv-vx-petrol", trimId: "wrv-vx", name: "1.2L Petrol MT" },
  { id: "wrv-zx-petrol", trimId: "wrv-zx", name: "1.2L Petrol MT" },
  
  // CR-V Variants
  { id: "crv-2wd-petrol", trimId: "crv-2wd", name: "2.0L Petrol CVT" },
  { id: "crv-awd-petrol", trimId: "crv-awd", name: "2.0L Petrol CVT AWD" },

  // ============ TOYOTA VARIANTS ============
  // Innova Variants
  { id: "innova-g-petrol", trimId: "innova-g", name: "2.7L Petrol MT" },
  { id: "innova-g-diesel", trimId: "innova-g", name: "2.4L Diesel MT" },
  { id: "innova-gx-petrol", trimId: "innova-gx", name: "2.7L Petrol MT" },
  { id: "innova-gx-diesel", trimId: "innova-gx", name: "2.4L Diesel MT" },
  { id: "innova-vx-diesel", trimId: "innova-vx", name: "2.4L Diesel MT" },
  { id: "innova-vx-diesel-at", trimId: "innova-vx", name: "2.4L Diesel AT" },
  { id: "innova-zx-diesel", trimId: "innova-zx", name: "2.4L Diesel MT" },
  { id: "innova-zx-diesel-at", trimId: "innova-zx", name: "2.4L Diesel AT" },
  
  // Fortuner Variants
  { id: "fortuner-4x2-at-petrol", trimId: "fortuner-4x2-at", name: "2.7L Petrol AT" },
  { id: "fortuner-4x2-at-diesel", trimId: "fortuner-4x2-at", name: "2.8L Diesel AT" },
  { id: "fortuner-4x2-mt-diesel", trimId: "fortuner-4x2-mt", name: "2.8L Diesel MT" },
  { id: "fortuner-4x4-at-diesel", trimId: "fortuner-4x4-at", name: "2.8L Diesel AT 4WD" },
  { id: "fortuner-legender-diesel", trimId: "fortuner-legender", name: "2.8L Diesel AT 4WD" },
  { id: "fortuner-gr-sport-diesel", trimId: "fortuner-gr-sport", name: "2.8L Diesel AT 4WD" },
  
  // Glanza Variants
  { id: "glanza-e-petrol", trimId: "glanza-e", name: "1.2L Petrol MT" },
  { id: "glanza-g-petrol", trimId: "glanza-g", name: "1.2L Petrol MT" },
  { id: "glanza-g-amt", trimId: "glanza-g", name: "1.2L Petrol AMT" },
  { id: "glanza-g-cng", trimId: "glanza-g", name: "1.2L CNG MT" },
  { id: "glanza-v-petrol", trimId: "glanza-v", name: "1.2L Petrol MT" },
  { id: "glanza-v-amt", trimId: "glanza-v", name: "1.2L Petrol AMT" },
  
  // Urban Cruiser Variants
  { id: "urban_cruiser-e-petrol", trimId: "urban_cruiser-e", name: "1.5L Petrol MT" },
  { id: "urban_cruiser-s-petrol", trimId: "urban_cruiser-s", name: "1.5L Petrol MT" },
  { id: "urban_cruiser-g-petrol", trimId: "urban_cruiser-g", name: "1.5L Petrol MT" },
  { id: "urban_cruiser-g-at", trimId: "urban_cruiser-g", name: "1.5L Petrol AT" },
  { id: "urban_cruiser-v-petrol", trimId: "urban_cruiser-v", name: "1.5L Petrol MT" },
  { id: "urban_cruiser-v-at", trimId: "urban_cruiser-v", name: "1.5L Petrol AT" },
  
  // Camry Variants
  { id: "camry-hybrid-ev", trimId: "camry-hybrid", name: "2.5L Hybrid CVT" },
  
  // Vellfire Variants
  { id: "vellfire-executive-lounge-petrol", trimId: "vellfire-executive-lounge", name: "2.5L Petrol AT" },
  { id: "vellfire-hybrid-ev", trimId: "vellfire-hybrid", name: "2.5L Hybrid CVT" },
  
  // Hilux Variants
  { id: "hilux-std-diesel", trimId: "hilux-std", name: "2.8L Diesel MT" },
  { id: "hilux-high-diesel", trimId: "hilux-high", name: "2.8L Diesel MT" },
  { id: "hilux-high-diesel-at", trimId: "hilux-high", name: "2.8L Diesel AT 4WD" },
  
  // Innova Hycross Variants
  { id: "hycross-gx-petrol", trimId: "hycross-gx", name: "2.0L Petrol CVT" },
  { id: "hycross-gx-hybrid", trimId: "hycross-gx", name: "2.0L Hybrid CVT" },
  { id: "hycross-vx-petrol", trimId: "hycross-vx", name: "2.0L Petrol CVT" },
  { id: "hycross-vx-hybrid", trimId: "hycross-vx", name: "2.0L Hybrid CVT" },
  { id: "hycross-zx-petrol", trimId: "hycross-zx", name: "2.0L Petrol CVT" },
  { id: "hycross-zx-hybrid", trimId: "hycross-zx", name: "2.0L Hybrid CVT" },
  { id: "hycross-zx-o-hybrid", trimId: "hycross-zx-o", name: "2.0L Hybrid CVT" },

  // ============ MERCEDES-BENZ VARIANTS ============
  // A-Class Variants
  { id: "a-class-a200-petrol", trimId: "a-class-a200", name: "1.3L Turbo Petrol DCT" },
  { id: "a-class-a200d-diesel", trimId: "a-class-a200d", name: "2.0L Diesel DCT" },
  { id: "a-class-amg-a35-petrol", trimId: "a-class-amg-a35", name: "2.0L Turbo Petrol DCT AWD" },
  
  // C-Class Variants
  { id: "c-class-c200-petrol", trimId: "c-class-c200", name: "1.5L Turbo Petrol AT" },
  { id: "c-class-c220d-diesel", trimId: "c-class-c220d", name: "2.0L Diesel AT" },
  { id: "c-class-c300d-diesel", trimId: "c-class-c300d", name: "2.0L Diesel AT" },
  
  // E-Class Variants
  { id: "e-class-e200-petrol", trimId: "e-class-e200", name: "2.0L Turbo Petrol AT" },
  { id: "e-class-e200-exclusive-petrol", trimId: "e-class-e200-exclusive", name: "2.0L Turbo Petrol AT" },
  { id: "e-class-e220d-diesel", trimId: "e-class-e220d", name: "2.0L Diesel AT" },
  { id: "e-class-e350d-diesel", trimId: "e-class-e350d", name: "3.0L V6 Diesel AT" },
  
  // S-Class Variants
  { id: "s-class-s350d-diesel", trimId: "s-class-s350d", name: "2.9L Diesel AT" },
  { id: "s-class-s400d-diesel", trimId: "s-class-s400d", name: "3.0L Diesel AT" },
  { id: "s-class-s450-petrol", trimId: "s-class-s450", name: "3.0L Turbo Petrol AT" },
  { id: "s-class-maybach-petrol", trimId: "s-class-maybach", name: "4.0L V8 Turbo Petrol AT" },
  
  // GLC Variants
  { id: "glc-200-petrol", trimId: "glc-200", name: "2.0L Turbo Petrol AT" },
  { id: "glc-220d-diesel", trimId: "glc-220d", name: "2.0L Diesel AT" },
  { id: "glc-300-petrol", trimId: "glc-300", name: "2.0L Turbo Petrol AT" },
  { id: "glc-amg-43-petrol", trimId: "glc-amg-43", name: "3.0L V6 Turbo Petrol AT AWD" },
  
  // GLA Variants
  { id: "gla-200-petrol", trimId: "gla-200", name: "1.3L Turbo Petrol DCT" },
  { id: "gla-220d-diesel", trimId: "gla-220d", name: "2.0L Diesel DCT" },
  { id: "gla-amg-35-petrol", trimId: "gla-amg-35", name: "2.0L Turbo Petrol DCT AWD" },
  
  // GLE Variants
  { id: "gle-300d-diesel", trimId: "gle-300d", name: "2.0L Diesel AT" },
  { id: "gle-400d-diesel", trimId: "gle-400d", name: "3.0L V6 Diesel AT AWD" },
  { id: "gle-450-petrol", trimId: "gle-450", name: "3.0L Turbo Petrol AT AWD" },
  { id: "gle-amg-53-petrol", trimId: "gle-amg-53", name: "3.0L Turbo Petrol AT AWD" },
  { id: "gle-amg-63s-petrol", trimId: "gle-amg-63s", name: "4.0L V8 Turbo Petrol AT AWD" },
  
  // GLS Variants
  { id: "gls-400d-diesel", trimId: "gls-400d", name: "3.0L V6 Diesel AT AWD" },
  { id: "gls-450-petrol", trimId: "gls-450", name: "3.0L Turbo Petrol AT AWD" },
  { id: "gls-maybach-600-petrol", trimId: "gls-maybach-600", name: "4.0L V8 Turbo Petrol AT AWD" },
  
  // AMG GT Variants
  { id: "amg-gt-coupe-petrol", trimId: "amg-gt-coupe", name: "4.0L V8 Turbo Petrol AT" },
  { id: "amg-gt-roadster-petrol", trimId: "amg-gt-roadster", name: "4.0L V8 Turbo Petrol AT" },
  { id: "amg-gt-63s-petrol", trimId: "amg-gt-63s", name: "4.0L V8 Turbo Petrol AT AWD" },
  
  // EQC Variants
  { id: "eqc-400-ev", trimId: "eqc-400", name: "80 kWh Electric AWD" },

  // ============ BMW VARIANTS ============
  // 1 Series Variants
  { id: "1-series-118i-petrol", trimId: "1-series-118i", name: "1.5L Turbo Petrol AT" },
  
  // 2 Series Variants
  { id: "2-series-220d-diesel", trimId: "2-series-220d", name: "2.0L Diesel AT" },
  { id: "2-series-gran-coupe-petrol", trimId: "2-series-gran-coupe", name: "2.0L Turbo Petrol AT" },
  
  // 3 Series Variants
  { id: "3-series-320d-diesel", trimId: "3-series-320d", name: "2.0L Diesel AT" },
  { id: "3-series-330i-petrol", trimId: "3-series-330i", name: "2.0L Turbo Petrol AT" },
  { id: "3-series-320ld-diesel", trimId: "3-series-320ld", name: "2.0L Diesel AT" },
  { id: "3-series-m340i-petrol", trimId: "3-series-m340i", name: "3.0L Turbo Petrol AT AWD" },
  
  // 5 Series Variants
  { id: "5-series-520d-diesel", trimId: "5-series-520d", name: "2.0L Diesel AT" },
  { id: "5-series-530i-petrol", trimId: "5-series-530i", name: "2.0L Turbo Petrol AT" },
  { id: "5-series-530d-diesel", trimId: "5-series-530d", name: "3.0L Diesel AT" },
  { id: "5-series-m550i-petrol", trimId: "5-series-m550i", name: "4.4L V8 Turbo Petrol AT AWD" },
  
  // 7 Series Variants
  { id: "7-series-730ld-diesel", trimId: "7-series-730ld", name: "3.0L Diesel AT" },
  { id: "7-series-740i-petrol", trimId: "7-series-740i", name: "3.0L Turbo Petrol AT" },
  { id: "7-series-745le-hybrid", trimId: "7-series-745le", name: "3.0L Plug-in Hybrid AT" },
  { id: "7-series-m760li-petrol", trimId: "7-series-m760li", name: "6.6L V12 Turbo Petrol AT AWD" },
  
  // X1 Variants
  { id: "x1-sdrive18i-petrol", trimId: "x1-sdrive18i", name: "1.5L Turbo Petrol AT" },
  { id: "x1-sdrive20d-diesel", trimId: "x1-sdrive20d", name: "2.0L Diesel AT" },
  { id: "x1-xdrive20d-diesel", trimId: "x1-xdrive20d", name: "2.0L Diesel AT AWD" },
  
  // X3 Variants
  { id: "x3-xdrive20d-diesel", trimId: "x3-xdrive20d", name: "2.0L Diesel AT AWD" },
  { id: "x3-xdrive30i-petrol", trimId: "x3-xdrive30i", name: "2.0L Turbo Petrol AT AWD" },
  { id: "x3-m40i-petrol", trimId: "x3-m40i", name: "3.0L Turbo Petrol AT AWD" },
  
  // X5 Variants
  { id: "x5-xdrive30d-diesel", trimId: "x5-xdrive30d", name: "3.0L Diesel AT AWD" },
  { id: "x5-xdrive40i-petrol", trimId: "x5-xdrive40i", name: "3.0L Turbo Petrol AT AWD" },
  { id: "x5-m50i-petrol", trimId: "x5-m50i", name: "4.4L V8 Turbo Petrol AT AWD" },
  { id: "x5-m-petrol", trimId: "x5-m", name: "4.4L V8 Turbo Petrol AT AWD" },
  
  // X7 Variants
  { id: "x7-xdrive30d-diesel", trimId: "x7-xdrive30d", name: "3.0L Diesel AT AWD" },
  { id: "x7-xdrive40i-petrol", trimId: "x7-xdrive40i", name: "3.0L Turbo Petrol AT AWD" },
  { id: "x7-m60i-petrol", trimId: "x7-m60i", name: "4.4L V8 Turbo Petrol AT AWD" },
  
  // iX Variants
  { id: "ix-xdrive40-ev", trimId: "ix-xdrive40", name: "76.6 kWh Electric AWD" },
  { id: "ix-xdrive50-ev", trimId: "ix-xdrive50", name: "111.5 kWh Electric AWD" },
  { id: "ix-m60-ev", trimId: "ix-m60", name: "111.5 kWh Electric AWD" },
  
  // i4 Variants
  { id: "i4-edrive40-ev", trimId: "i4-edrive40", name: "83.9 kWh Electric RWD" },
  { id: "i4-m50-ev", trimId: "i4-m50", name: "83.9 kWh Electric AWD" },
  
  // i7 Variants
  { id: "i7-xdrive60-ev", trimId: "i7-xdrive60", name: "101.7 kWh Electric AWD" },
  { id: "i7-m70-ev", trimId: "i7-m70", name: "101.7 kWh Electric AWD" },

  // ============ AUDI VARIANTS ============
  // A3 Variants
  { id: "a3-premium-petrol", trimId: "a3-premium", name: "1.4L TFSI DCT" },
  { id: "a3-premium-plus-petrol", trimId: "a3-premium-plus", name: "1.4L TFSI DCT" },
  { id: "a3-technology-petrol", trimId: "a3-technology", name: "1.4L TFSI DCT" },
  
  // A4 Variants
  { id: "a4-premium-petrol", trimId: "a4-premium", name: "2.0L TFSI DCT" },
  { id: "a4-premium-plus-petrol", trimId: "a4-premium-plus", name: "2.0L TFSI DCT" },
  { id: "a4-technology-petrol", trimId: "a4-technology", name: "2.0L TFSI DCT" },
  
  // A6 Variants
  { id: "a6-premium-petrol", trimId: "a6-premium", name: "2.0L TFSI DCT" },
  { id: "a6-premium-plus-petrol", trimId: "a6-premium-plus", name: "2.0L TFSI DCT" },
  { id: "a6-technology-petrol", trimId: "a6-technology", name: "3.0L TFSI DCT Quattro" },
  
  // A8 Variants
  { id: "a8-l-petrol", trimId: "a8-l", name: "3.0L TFSI Tiptronic Quattro" },
  { id: "a8-l-plus-petrol", trimId: "a8-l-plus", name: "4.0L TFSI Tiptronic Quattro" },
  
  // Q2 Variants
  { id: "q2-premium-petrol", trimId: "q2-premium", name: "2.0L TFSI DCT" },
  { id: "q2-technology-petrol", trimId: "q2-technology", name: "2.0L TFSI DCT" },
  
  // Q3 Variants
  { id: "q3-premium-petrol", trimId: "q3-premium", name: "2.0L TFSI DCT" },
  { id: "q3-premium-plus-petrol", trimId: "q3-premium-plus", name: "2.0L TFSI DCT" },
  { id: "q3-technology-petrol", trimId: "q3-technology", name: "2.0L TFSI DCT Quattro" },
  
  // Q5 Variants
  { id: "q5-premium-plus-petrol", trimId: "q5-premium-plus", name: "2.0L TFSI DCT Quattro" },
  { id: "q5-technology-petrol", trimId: "q5-technology", name: "2.0L TFSI DCT Quattro" },
  
  // Q7 Variants
  { id: "q7-premium-petrol", trimId: "q7-premium", name: "2.0L TFSI Tiptronic Quattro" },
  { id: "q7-premium-plus-petrol", trimId: "q7-premium-plus", name: "3.0L TFSI Tiptronic Quattro" },
  { id: "q7-technology-petrol", trimId: "q7-technology", name: "3.0L TFSI Tiptronic Quattro" },
  
  // Q8 Variants
  { id: "q8-celebration-petrol", trimId: "q8-celebration", name: "3.0L TFSI Tiptronic Quattro" },
  { id: "q8-technology-petrol", trimId: "q8-technology", name: "3.0L TFSI Tiptronic Quattro" },
  
  // e-tron Variants
  { id: "etron-50-ev", trimId: "etron-50", name: "71 kWh Electric Quattro" },
  { id: "etron-55-ev", trimId: "etron-55", name: "95 kWh Electric Quattro" },
  { id: "etron-gt-ev", trimId: "etron-gt", name: "93.4 kWh Electric Quattro" },
  { id: "etron-rs-gt-ev", trimId: "etron-rs-gt", name: "93.4 kWh Electric Quattro" },

  // ============ VOLKSWAGEN VARIANTS ============
  // Polo Variants
  { id: "polo-trendline-petrol", trimId: "polo-trendline", name: "1.0L TSI MT" },
  { id: "polo-comfortline-petrol", trimId: "polo-comfortline", name: "1.0L TSI MT" },
  { id: "polo-highline-petrol", trimId: "polo-highline", name: "1.0L TSI MT" },
  { id: "polo-highline-at", trimId: "polo-highline", name: "1.0L TSI AT" },
  { id: "polo-gt-petrol", trimId: "polo-gt", name: "1.0L TSI AT" },
  
  // Virtus Variants
  { id: "virtus-comfortline-petrol", trimId: "virtus-comfortline", name: "1.0L TSI MT" },
  { id: "virtus-comfortline-at", trimId: "virtus-comfortline", name: "1.0L TSI AT" },
  { id: "virtus-highline-petrol", trimId: "virtus-highline", name: "1.0L TSI MT" },
  { id: "virtus-highline-at", trimId: "virtus-highline", name: "1.0L TSI AT" },
  { id: "virtus-topline-at", trimId: "virtus-topline", name: "1.0L TSI AT" },
  { id: "virtus-gt-dsg", trimId: "virtus-gt", name: "1.5L TSI DSG" },
  { id: "virtus-gt-plus-dsg", trimId: "virtus-gt-plus", name: "1.5L TSI DSG" },
  
  // Taigun Variants
  { id: "taigun-comfortline-petrol", trimId: "taigun-comfortline", name: "1.0L TSI MT" },
  { id: "taigun-comfortline-at", trimId: "taigun-comfortline", name: "1.0L TSI AT" },
  { id: "taigun-highline-petrol", trimId: "taigun-highline", name: "1.0L TSI MT" },
  { id: "taigun-highline-at", trimId: "taigun-highline", name: "1.0L TSI AT" },
  { id: "taigun-topline-at", trimId: "taigun-topline", name: "1.0L TSI AT" },
  { id: "taigun-gt-dsg", trimId: "taigun-gt", name: "1.5L TSI DSG" },
  { id: "taigun-gt-plus-dsg", trimId: "taigun-gt-plus", name: "1.5L TSI DSG" },
  
  // Tiguan Variants
  { id: "tiguan-elegance-petrol", trimId: "tiguan-elegance", name: "2.0L TSI DSG AWD" },
  { id: "tiguan-r-line-petrol", trimId: "tiguan-r-line", name: "2.0L TSI DSG AWD" },
  
  // Vento Variants
  { id: "vento-trendline-petrol", trimId: "vento-trendline", name: "1.0L TSI MT" },
  { id: "vento-comfortline-petrol", trimId: "vento-comfortline", name: "1.0L TSI MT" },
  { id: "vento-comfortline-at", trimId: "vento-comfortline", name: "1.0L TSI AT" },
  { id: "vento-highline-petrol", trimId: "vento-highline", name: "1.0L TSI MT" },
  { id: "vento-highline-at", trimId: "vento-highline", name: "1.0L TSI AT" },
  { id: "vento-highline-plus-at", trimId: "vento-highline-plus", name: "1.0L TSI AT" },
  
  // Passat Variants
  { id: "passat-comfortline-diesel", trimId: "passat-comfortline", name: "2.0L TDI DSG" },
  { id: "passat-highline-diesel", trimId: "passat-highline", name: "2.0L TDI DSG" },

  // ============ SKODA VARIANTS ============
  // Slavia Variants
  { id: "slavia-active-petrol", trimId: "slavia-active", name: "1.0L TSI MT" },
  { id: "slavia-ambition-petrol", trimId: "slavia-ambition", name: "1.0L TSI MT" },
  { id: "slavia-ambition-at", trimId: "slavia-ambition", name: "1.0L TSI AT" },
  { id: "slavia-style-petrol", trimId: "slavia-style", name: "1.0L TSI MT" },
  { id: "slavia-style-at", trimId: "slavia-style", name: "1.0L TSI AT" },
  { id: "slavia-style-dsg", trimId: "slavia-style", name: "1.5L TSI DSG" },
  { id: "slavia-monte-carlo-dsg", trimId: "slavia-monte-carlo", name: "1.5L TSI DSG" },
  
  // Kushaq Variants
  { id: "kushaq-active-petrol", trimId: "kushaq-active", name: "1.0L TSI MT" },
  { id: "kushaq-ambition-petrol", trimId: "kushaq-ambition", name: "1.0L TSI MT" },
  { id: "kushaq-ambition-at", trimId: "kushaq-ambition", name: "1.0L TSI AT" },
  { id: "kushaq-style-petrol", trimId: "kushaq-style", name: "1.0L TSI MT" },
  { id: "kushaq-style-at", trimId: "kushaq-style", name: "1.0L TSI AT" },
  { id: "kushaq-style-dsg", trimId: "kushaq-style", name: "1.5L TSI DSG" },
  { id: "kushaq-monte-carlo-dsg", trimId: "kushaq-monte-carlo", name: "1.5L TSI DSG" },
  
  // Octavia Variants
  { id: "octavia-ambition-petrol", trimId: "octavia-ambition", name: "2.0L TSI DSG" },
  { id: "octavia-style-petrol", trimId: "octavia-style", name: "2.0L TSI DSG" },
  { id: "octavia-l-k-petrol", trimId: "octavia-l-k", name: "2.0L TSI DSG" },
  { id: "octavia-rs-petrol", trimId: "octavia-rs", name: "2.0L TSI DSG" },
  
  // Superb Variants
  { id: "superb-sportline-petrol", trimId: "superb-sportline", name: "2.0L TSI DSG" },
  { id: "superb-l-k-petrol", trimId: "superb-l-k", name: "2.0L TSI DSG" },
  
  // Kodiaq Variants
  { id: "kodiaq-style-petrol", trimId: "kodiaq-style", name: "2.0L TSI DSG AWD" },
  { id: "kodiaq-l-k-petrol", trimId: "kodiaq-l-k", name: "2.0L TSI DSG AWD" },
  { id: "kodiaq-sportline-petrol", trimId: "kodiaq-sportline", name: "2.0L TSI DSG AWD" },

  // ============ RENAULT VARIANTS ============
  // Kwid Variants
  { id: "kwid-rxe-petrol", trimId: "kwid-rxe", name: "0.8L Petrol MT" },
  { id: "kwid-rxl-petrol", trimId: "kwid-rxl", name: "0.8L Petrol MT" },
  { id: "kwid-rxt-petrol", trimId: "kwid-rxt", name: "1.0L Petrol MT" },
  { id: "kwid-rxt-amt", trimId: "kwid-rxt", name: "1.0L Petrol AMT" },
  { id: "kwid-rxt-o-petrol", trimId: "kwid-rxt-o", name: "1.0L Petrol MT" },
  { id: "kwid-rxt-o-amt", trimId: "kwid-rxt-o", name: "1.0L Petrol AMT" },
  { id: "kwid-climber-petrol", trimId: "kwid-climber", name: "1.0L Petrol MT" },
  { id: "kwid-climber-amt", trimId: "kwid-climber", name: "1.0L Petrol AMT" },
  
  // Triber Variants
  { id: "triber-rxe-petrol", trimId: "triber-rxe", name: "1.0L Petrol MT" },
  { id: "triber-rxl-petrol", trimId: "triber-rxl", name: "1.0L Petrol MT" },
  { id: "triber-rxt-petrol", trimId: "triber-rxt", name: "1.0L Petrol MT" },
  { id: "triber-rxt-amt", trimId: "triber-rxt", name: "1.0L Petrol AMT" },
  { id: "triber-rxz-petrol", trimId: "triber-rxz", name: "1.0L Petrol MT" },
  { id: "triber-rxz-amt", trimId: "triber-rxz", name: "1.0L Petrol AMT" },
  
  // Kiger Variants
  { id: "kiger-rxe-petrol", trimId: "kiger-rxe", name: "1.0L Petrol MT" },
  { id: "kiger-rxl-petrol", trimId: "kiger-rxl", name: "1.0L Petrol MT" },
  { id: "kiger-rxl-amt", trimId: "kiger-rxl", name: "1.0L Petrol AMT" },
  { id: "kiger-rxt-petrol", trimId: "kiger-rxt", name: "1.0L Petrol MT" },
  { id: "kiger-rxt-turbo", trimId: "kiger-rxt", name: "1.0L Turbo Petrol MT" },
  { id: "kiger-rxt-turbo-cvt", trimId: "kiger-rxt", name: "1.0L Turbo Petrol CVT" },
  { id: "kiger-rxz-petrol", trimId: "kiger-rxz", name: "1.0L Petrol MT" },
  { id: "kiger-rxz-turbo", trimId: "kiger-rxz", name: "1.0L Turbo Petrol MT" },
  { id: "kiger-rxz-turbo-cvt", trimId: "kiger-rxz", name: "1.0L Turbo Petrol CVT" },
  
  // Duster Variants
  { id: "duster-rxe-petrol", trimId: "duster-rxe", name: "1.5L Petrol MT" },
  { id: "duster-rxs-petrol", trimId: "duster-rxs", name: "1.5L Petrol MT" },
  { id: "duster-rxs-cvt", trimId: "duster-rxs", name: "1.3L Turbo Petrol CVT" },
  { id: "duster-rxz-petrol", trimId: "duster-rxz", name: "1.5L Petrol MT" },
  { id: "duster-rxz-turbo-cvt", trimId: "duster-rxz", name: "1.3L Turbo Petrol CVT" },

  // ============ NISSAN VARIANTS ============
  // Magnite Variants
  { id: "magnite-xe-petrol", trimId: "magnite-xe", name: "1.0L Petrol MT" },
  { id: "magnite-xl-petrol", trimId: "magnite-xl", name: "1.0L Petrol MT" },
  { id: "magnite-xv-petrol", trimId: "magnite-xv", name: "1.0L Petrol MT" },
  { id: "magnite-xv-turbo", trimId: "magnite-xv", name: "1.0L Turbo Petrol MT" },
  { id: "magnite-xv-turbo-cvt", trimId: "magnite-xv", name: "1.0L Turbo Petrol CVT" },
  { id: "magnite-xv-premium-petrol", trimId: "magnite-xv-premium", name: "1.0L Petrol MT" },
  { id: "magnite-xv-premium-turbo", trimId: "magnite-xv-premium", name: "1.0L Turbo Petrol MT" },
  { id: "magnite-xv-premium-turbo-cvt", trimId: "magnite-xv-premium", name: "1.0L Turbo Petrol CVT" },
  
  // Kicks Variants
  { id: "kicks-xl-petrol", trimId: "kicks-xl", name: "1.5L Petrol MT" },
  { id: "kicks-xv-petrol", trimId: "kicks-xv", name: "1.5L Petrol MT" },
  { id: "kicks-xv-cvt", trimId: "kicks-xv", name: "1.5L Petrol CVT" },
  { id: "kicks-xv-premium-petrol", trimId: "kicks-xv-premium", name: "1.5L Petrol MT" },
  { id: "kicks-xv-premium-cvt", trimId: "kicks-xv-premium", name: "1.5L Petrol CVT" },
  
  // X-Trail Variants
  { id: "xtrail-sv-hybrid", trimId: "xtrail-sv", name: "1.5L e-POWER Hybrid" },
  { id: "xtrail-sl-hybrid", trimId: "xtrail-sl", name: "1.5L e-POWER Hybrid" },

  // ============ MG VARIANTS ============
  // Hector Variants
  { id: "hector-style-petrol", trimId: "hector-style", name: "1.5L Turbo Petrol MT" },
  { id: "hector-style-diesel", trimId: "hector-style", name: "2.0L Diesel MT" },
  { id: "hector-shine-petrol", trimId: "hector-shine", name: "1.5L Turbo Petrol MT" },
  { id: "hector-shine-diesel", trimId: "hector-shine", name: "2.0L Diesel MT" },
  { id: "hector-smart-petrol", trimId: "hector-smart", name: "1.5L Turbo Petrol MT" },
  { id: "hector-smart-petrol-cvt", trimId: "hector-smart", name: "1.5L Turbo Petrol CVT" },
  { id: "hector-smart-diesel", trimId: "hector-smart", name: "2.0L Diesel MT" },
  { id: "hector-sharp-petrol", trimId: "hector-sharp", name: "1.5L Turbo Petrol MT" },
  { id: "hector-sharp-petrol-cvt", trimId: "hector-sharp", name: "1.5L Turbo Petrol CVT" },
  { id: "hector-sharp-diesel", trimId: "hector-sharp", name: "2.0L Diesel MT" },
  { id: "hector-select-petrol-cvt", trimId: "hector-select", name: "1.5L Turbo Petrol CVT" },
  { id: "hector-blackstorm-petrol-cvt", trimId: "hector-blackstorm", name: "1.5L Turbo Petrol CVT" },
  { id: "hector-blackstorm-diesel", trimId: "hector-blackstorm", name: "2.0L Diesel MT" },
  
  // Astor Variants
  { id: "astor-style-petrol", trimId: "astor-style", name: "1.5L Petrol MT" },
  { id: "astor-super-petrol", trimId: "astor-super", name: "1.5L Petrol MT" },
  { id: "astor-super-cvt", trimId: "astor-super", name: "1.5L Petrol CVT" },
  { id: "astor-smart-petrol", trimId: "astor-smart", name: "1.5L Petrol MT" },
  { id: "astor-smart-cvt", trimId: "astor-smart", name: "1.5L Petrol CVT" },
  { id: "astor-smart-turbo-at", trimId: "astor-smart", name: "1.3L Turbo Petrol AT" },
  { id: "astor-sharp-turbo-at", trimId: "astor-sharp", name: "1.3L Turbo Petrol AT" },
  { id: "astor-savvy-turbo-at", trimId: "astor-savvy", name: "1.3L Turbo Petrol AT" },
  
  // ZS EV Variants
  { id: "zs-ev-excite-ev", trimId: "zs-ev-excite", name: "50.3 kWh Electric" },
  { id: "zs-ev-exclusive-ev", trimId: "zs-ev-exclusive", name: "50.3 kWh Electric" },
  { id: "zs-ev-essence-ev", trimId: "zs-ev-essence", name: "50.3 kWh Electric" },
  
  // Gloster Variants
  { id: "gloster-super-diesel", trimId: "gloster-super", name: "2.0L Twin Turbo Diesel AT" },
  { id: "gloster-smart-diesel", trimId: "gloster-smart", name: "2.0L Twin Turbo Diesel AT" },
  { id: "gloster-sharp-diesel", trimId: "gloster-sharp", name: "2.0L Twin Turbo Diesel AT" },
  { id: "gloster-savvy-diesel", trimId: "gloster-savvy", name: "2.0L Twin Turbo Diesel AT 4WD" },
  { id: "gloster-storm-track-diesel", trimId: "gloster-storm-track", name: "2.0L Twin Turbo Diesel AT 4WD" },
  
  // Comet Variants
  { id: "comet-pace-ev", trimId: "comet-pace", name: "17.3 kWh Electric" },
  { id: "comet-play-ev", trimId: "comet-play", name: "17.3 kWh Electric" },
  { id: "comet-plush-ev", trimId: "comet-plush", name: "17.3 kWh Electric" },

  // ============ JEEP VARIANTS ============
  // Compass Variants
  { id: "compass-sport-petrol", trimId: "compass-sport", name: "1.4L Turbo Petrol MT" },
  { id: "compass-sport-diesel", trimId: "compass-sport", name: "2.0L Diesel MT" },
  { id: "compass-longitude-petrol", trimId: "compass-longitude", name: "1.4L Turbo Petrol DCT" },
  { id: "compass-longitude-diesel", trimId: "compass-longitude", name: "2.0L Diesel MT" },
  { id: "compass-limited-petrol", trimId: "compass-limited", name: "1.4L Turbo Petrol DCT" },
  { id: "compass-limited-diesel", trimId: "compass-limited", name: "2.0L Diesel MT" },
  { id: "compass-limited-diesel-at", trimId: "compass-limited", name: "2.0L Diesel AT" },
  { id: "compass-limited-o-diesel-at", trimId: "compass-limited-o", name: "2.0L Diesel AT" },
  { id: "compass-model-s-diesel-at", trimId: "compass-model-s", name: "2.0L Diesel AT" },
  { id: "compass-model-s-diesel-awd", trimId: "compass-model-s", name: "2.0L Diesel AT 4WD" },
  { id: "compass-trailhawk-diesel-awd", trimId: "compass-trailhawk", name: "2.0L Diesel AT 4WD" },
  
  // Meridian Variants
  { id: "meridian-limited-diesel", trimId: "meridian-limited", name: "2.0L Diesel AT" },
  { id: "meridian-limited-o-diesel", trimId: "meridian-limited-o", name: "2.0L Diesel AT" },
  { id: "meridian-overland-diesel-awd", trimId: "meridian-overland", name: "2.0L Diesel AT 4WD" },
  
  // Wrangler Variants
  { id: "wrangler-sport-petrol", trimId: "wrangler-sport", name: "2.0L Turbo Petrol AT 4WD" },
  { id: "wrangler-rubicon-petrol", trimId: "wrangler-rubicon", name: "2.0L Turbo Petrol AT 4WD" },
  { id: "wrangler-sahara-petrol", trimId: "wrangler-sahara", name: "2.0L Turbo Petrol AT 4WD" },
  
  // Grand Cherokee Variants
  { id: "grand-cherokee-limited-petrol", trimId: "grand-cherokee-limited", name: "2.0L Turbo Petrol AT 4WD" },
  { id: "grand-cherokee-limited-o-petrol", trimId: "grand-cherokee-limited-o", name: "2.0L Turbo Petrol AT 4WD" },
  { id: "grand-cherokee-overland-petrol", trimId: "grand-cherokee-overland", name: "2.0L Turbo Petrol AT 4WD" },
  { id: "grand-cherokee-summit-petrol", trimId: "grand-cherokee-summit", name: "5.7L V8 Petrol AT 4WD" },

  // ============ FORD VARIANTS ============
  // EcoSport Variants
  { id: "ecosport-ambiente-petrol", trimId: "ecosport-ambiente", name: "1.5L Petrol MT" },
  { id: "ecosport-trend-petrol", trimId: "ecosport-trend", name: "1.5L Petrol MT" },
  { id: "ecosport-trend-diesel", trimId: "ecosport-trend", name: "1.5L Diesel MT" },
  { id: "ecosport-titanium-petrol", trimId: "ecosport-titanium", name: "1.5L Petrol MT" },
  { id: "ecosport-titanium-petrol-at", trimId: "ecosport-titanium", name: "1.5L Petrol AT" },
  { id: "ecosport-titanium-diesel", trimId: "ecosport-titanium", name: "1.5L Diesel MT" },
  { id: "ecosport-s-diesel", trimId: "ecosport-s", name: "1.5L Diesel MT" },
  
  // Figo Variants
  { id: "figo-ambiente-petrol", trimId: "figo-ambiente", name: "1.2L Petrol MT" },
  { id: "figo-ambiente-diesel", trimId: "figo-ambiente", name: "1.5L Diesel MT" },
  { id: "figo-trend-petrol", trimId: "figo-trend", name: "1.2L Petrol MT" },
  { id: "figo-trend-diesel", trimId: "figo-trend", name: "1.5L Diesel MT" },
  { id: "figo-titanium-petrol", trimId: "figo-titanium", name: "1.2L Petrol MT" },
  { id: "figo-titanium-petrol-at", trimId: "figo-titanium", name: "1.2L Petrol AT" },
  { id: "figo-titanium-diesel", trimId: "figo-titanium", name: "1.5L Diesel MT" },
  { id: "figo-titanium-blu-petrol", trimId: "figo-titanium-blu", name: "1.2L Petrol MT" },
  { id: "figo-titanium-blu-diesel", trimId: "figo-titanium-blu", name: "1.5L Diesel MT" },
  
  // Aspire Variants
  { id: "aspire-ambiente-petrol", trimId: "aspire-ambiente", name: "1.2L Petrol MT" },
  { id: "aspire-ambiente-diesel", trimId: "aspire-ambiente", name: "1.5L Diesel MT" },
  { id: "aspire-trend-petrol", trimId: "aspire-trend", name: "1.2L Petrol MT" },
  { id: "aspire-trend-diesel", trimId: "aspire-trend", name: "1.5L Diesel MT" },
  { id: "aspire-titanium-petrol", trimId: "aspire-titanium", name: "1.2L Petrol MT" },
  { id: "aspire-titanium-petrol-at", trimId: "aspire-titanium", name: "1.2L Petrol AT" },
  { id: "aspire-titanium-diesel", trimId: "aspire-titanium", name: "1.5L Diesel MT" },
  { id: "aspire-titanium-plus-petrol", trimId: "aspire-titanium-plus", name: "1.2L Petrol MT" },
  { id: "aspire-titanium-plus-diesel", trimId: "aspire-titanium-plus", name: "1.5L Diesel MT" },
  
  // Endeavour Variants
  { id: "endeavour-trend-diesel", trimId: "endeavour-trend", name: "2.0L Diesel MT" },
  { id: "endeavour-titanium-diesel", trimId: "endeavour-titanium", name: "2.0L Diesel AT" },
  { id: "endeavour-titanium-plus-diesel", trimId: "endeavour-titanium-plus", name: "2.0L Diesel AT 4WD" },
  { id: "endeavour-sport-diesel", trimId: "endeavour-sport", name: "2.0L Diesel AT 4WD" },

  // ============ CITROEN VARIANTS ============
  // C3 Variants
  { id: "c3-live-petrol", trimId: "c3-live", name: "1.2L Petrol MT" },
  { id: "c3-feel-petrol", trimId: "c3-feel", name: "1.2L Petrol MT" },
  { id: "c3-feel-turbo", trimId: "c3-feel", name: "1.2L Turbo Petrol MT" },
  { id: "c3-shine-petrol", trimId: "c3-shine", name: "1.2L Petrol MT" },
  { id: "c3-shine-turbo", trimId: "c3-shine", name: "1.2L Turbo Petrol MT" },
  { id: "c3-shine-turbo-at", trimId: "c3-shine", name: "1.2L Turbo Petrol AT" },
  
  // C5 Aircross Variants
  { id: "c5-aircross-feel-diesel", trimId: "c5-aircross-feel", name: "2.0L Diesel AT" },
  { id: "c5-aircross-shine-diesel", trimId: "c5-aircross-shine", name: "2.0L Diesel AT" },
  
  // C3 Aircross Variants
  { id: "c3-aircross-you-petrol", trimId: "c3-aircross-you", name: "1.2L Petrol MT" },
  { id: "c3-aircross-plus-petrol", trimId: "c3-aircross-plus", name: "1.2L Petrol MT" },
  { id: "c3-aircross-plus-turbo", trimId: "c3-aircross-plus", name: "1.2L Turbo Petrol MT" },
  { id: "c3-aircross-max-turbo", trimId: "c3-aircross-max", name: "1.2L Turbo Petrol MT" },
  { id: "c3-aircross-max-turbo-at", trimId: "c3-aircross-max", name: "1.2L Turbo Petrol AT" },
  
  // Basalt Variants
  { id: "basalt-you-petrol", trimId: "basalt-you", name: "1.2L Petrol MT" },
  { id: "basalt-plus-petrol", trimId: "basalt-plus", name: "1.2L Petrol MT" },
  { id: "basalt-plus-turbo", trimId: "basalt-plus", name: "1.2L Turbo Petrol MT" },
  { id: "basalt-max-turbo", trimId: "basalt-max", name: "1.2L Turbo Petrol MT" },
  { id: "basalt-max-turbo-at", trimId: "basalt-max", name: "1.2L Turbo Petrol AT" },

  // ============ NEW 2024-2025 MODEL VARIANTS ============
  
  // ============ MARUTI SUZUKI 2024-2025 VARIANTS ============
  // Grand Vitara Variants
  { id: "grandvitara-sigma-petrol", trimId: "grandvitara-sigma", name: "1.5L Petrol MT" },
  { id: "grandvitara-delta-petrol", trimId: "grandvitara-delta", name: "1.5L Petrol MT" },
  { id: "grandvitara-delta-at", trimId: "grandvitara-delta", name: "1.5L Mild Hybrid AT" },
  { id: "grandvitara-delta-cng", trimId: "grandvitara-delta", name: "1.5L CNG MT" },
  { id: "grandvitara-zeta-petrol", trimId: "grandvitara-zeta", name: "1.5L Petrol MT" },
  { id: "grandvitara-zeta-at", trimId: "grandvitara-zeta", name: "1.5L Mild Hybrid AT" },
  { id: "grandvitara-zeta-hybrid", trimId: "grandvitara-zeta", name: "1.5L Strong Hybrid eCVT" },
  { id: "grandvitara-alpha-at", trimId: "grandvitara-alpha", name: "1.5L Mild Hybrid AT" },
  { id: "grandvitara-alpha-hybrid", trimId: "grandvitara-alpha", name: "1.5L Strong Hybrid eCVT" },
  { id: "grandvitara-alpha-hybrid-awd", trimId: "grandvitara-alpha", name: "1.5L Strong Hybrid eCVT AWD" },
  { id: "grandvitara-alpha-plus-hybrid", trimId: "grandvitara-alpha-plus", name: "1.5L Strong Hybrid eCVT" },
  { id: "grandvitara-alpha-plus-hybrid-awd", trimId: "grandvitara-alpha-plus", name: "1.5L Strong Hybrid eCVT AWD" },
  
  // Fronx Variants
  { id: "fronx-sigma-petrol", trimId: "fronx-sigma", name: "1.2L Petrol MT" },
  { id: "fronx-delta-petrol", trimId: "fronx-delta", name: "1.2L Petrol MT" },
  { id: "fronx-delta-amt", trimId: "fronx-delta", name: "1.2L Petrol AMT" },
  { id: "fronx-delta-cng", trimId: "fronx-delta", name: "1.2L CNG MT" },
  { id: "fronx-delta-plus-petrol", trimId: "fronx-delta-plus", name: "1.2L Petrol MT" },
  { id: "fronx-delta-plus-amt", trimId: "fronx-delta-plus", name: "1.2L Petrol AMT" },
  { id: "fronx-zeta-petrol", trimId: "fronx-zeta", name: "1.2L Petrol MT" },
  { id: "fronx-zeta-turbo", trimId: "fronx-zeta", name: "1.0L Turbo Petrol MT" },
  { id: "fronx-zeta-plus-amt", trimId: "fronx-zeta-plus", name: "1.2L Petrol AMT" },
  { id: "fronx-zeta-plus-turbo", trimId: "fronx-zeta-plus", name: "1.0L Turbo Petrol MT" },
  { id: "fronx-alpha-turbo", trimId: "fronx-alpha", name: "1.0L Turbo Petrol MT" },
  { id: "fronx-alpha-turbo-at", trimId: "fronx-alpha", name: "1.0L Turbo Petrol AT" },
  { id: "fronx-alpha-plus-turbo-at", trimId: "fronx-alpha-plus", name: "1.0L Turbo Petrol AT" },
  
  // Jimny Variants
  { id: "jimny-zeta-petrol", trimId: "jimny-zeta", name: "1.5L Petrol MT 4WD" },
  { id: "jimny-zeta-at", trimId: "jimny-zeta", name: "1.5L Petrol AT 4WD" },
  { id: "jimny-alpha-petrol", trimId: "jimny-alpha", name: "1.5L Petrol MT 4WD" },
  { id: "jimny-alpha-at", trimId: "jimny-alpha", name: "1.5L Petrol AT 4WD" },
  
  // Invicto Variants
  { id: "invicto-gx-hybrid", trimId: "invicto-gx", name: "2.0L Strong Hybrid eCVT" },
  { id: "invicto-gx-plus-hybrid", trimId: "invicto-gx-plus", name: "2.0L Strong Hybrid eCVT" },
  { id: "invicto-vx-hybrid", trimId: "invicto-vx", name: "2.0L Strong Hybrid eCVT" },

  // ============ HYUNDAI 2024-2025 VARIANTS ============
  // Exter Variants
  { id: "exter-ex-petrol", trimId: "exter-ex", name: "1.2L Petrol MT" },
  { id: "exter-s-petrol", trimId: "exter-s", name: "1.2L Petrol MT" },
  { id: "exter-s-cng", trimId: "exter-s", name: "1.2L CNG MT" },
  { id: "exter-sx-petrol", trimId: "exter-sx", name: "1.2L Petrol MT" },
  { id: "exter-sx-amt", trimId: "exter-sx", name: "1.2L Petrol AMT" },
  { id: "exter-sx-connect-petrol", trimId: "exter-sx-connect", name: "1.2L Petrol MT" },
  { id: "exter-sx-connect-amt", trimId: "exter-sx-connect", name: "1.2L Petrol AMT" },
  { id: "exter-sx-o-connect-petrol", trimId: "exter-sx-o-connect", name: "1.2L Petrol MT" },
  { id: "exter-sx-o-connect-amt", trimId: "exter-sx-o-connect", name: "1.2L Petrol AMT" },
  
  // Ioniq 5 Variants
  { id: "ioniq5-standard-ev", trimId: "ioniq5-standard", name: "58 kWh Electric RWD" },
  { id: "ioniq5-long-range-ev", trimId: "ioniq5-long-range", name: "72.6 kWh Electric RWD" },
  { id: "ioniq5-long-range-awd-ev", trimId: "ioniq5-long-range-awd", name: "72.6 kWh Electric AWD" },
  
  // Ioniq 6 Variants
  { id: "ioniq6-standard-ev", trimId: "ioniq6-standard", name: "53 kWh Electric RWD" },
  { id: "ioniq6-long-range-ev", trimId: "ioniq6-long-range", name: "77.4 kWh Electric RWD" },

  // ============ TATA 2024-2025 VARIANTS ============
  // Curvv Variants (ICE)
  { id: "curvv-smart-petrol-mt", trimId: "curvv-smart", name: "1.2L Turbo Petrol MT" },
  { id: "curvv-pure-petrol-mt", trimId: "curvv-pure", name: "1.2L Turbo Petrol MT" },
  { id: "curvv-pure-diesel-mt", trimId: "curvv-pure", name: "1.5L Diesel MT" },
  { id: "curvv-creative-petrol-dct", trimId: "curvv-creative", name: "1.2L Turbo Petrol DCT" },
  { id: "curvv-creative-diesel-at", trimId: "curvv-creative", name: "1.5L Diesel AT" },
  { id: "curvv-accomplished-petrol-dct", trimId: "curvv-accomplished", name: "1.2L Turbo Petrol DCT" },
  { id: "curvv-accomplished-diesel-at", trimId: "curvv-accomplished", name: "1.5L Diesel AT" },
  
  // Curvv EV Variants
  { id: "curvvev-creative-45", trimId: "curvvev-creative", name: "45 kWh Electric" },
  { id: "curvvev-accomplished-45", trimId: "curvvev-accomplished", name: "45 kWh Electric" },
  { id: "curvvev-accomplished-55", trimId: "curvvev-accomplished", name: "55 kWh Electric" },
  { id: "curvvev-accomplished-plus-55", trimId: "curvvev-accomplished-plus", name: "55 kWh Electric" },
  { id: "curvvev-empowered-55", trimId: "curvvev-empowered", name: "55 kWh Electric" },
  { id: "curvvev-empowered-plus-55", trimId: "curvvev-empowered-plus", name: "55 kWh Electric" },
  
  // Punch EV Variants
  { id: "punchev-smart-25", trimId: "punchev-smart", name: "25 kWh Electric" },
  { id: "punchev-adventure-25", trimId: "punchev-adventure", name: "25 kWh Electric" },
  { id: "punchev-adventure-longer-35", trimId: "punchev-adventure-longer", name: "35 kWh Electric" },
  { id: "punchev-empowered-25", trimId: "punchev-empowered", name: "25 kWh Electric" },
  { id: "punchev-empowered-longer-35", trimId: "punchev-empowered-longer", name: "35 kWh Electric" },

  // ============ MAHINDRA 2024-2025 VARIANTS ============
  // Thar ROXX Variants
  { id: "tharroxx-mx1-diesel-mt", trimId: "tharroxx-mx1", name: "2.2L Diesel MT RWD" },
  { id: "tharroxx-mx3-diesel-mt", trimId: "tharroxx-mx3", name: "2.2L Diesel MT RWD" },
  { id: "tharroxx-mx5-diesel-mt", trimId: "tharroxx-mx5", name: "2.2L Diesel MT RWD" },
  { id: "tharroxx-mx5-diesel-at", trimId: "tharroxx-mx5", name: "2.2L Diesel AT RWD" },
  { id: "tharroxx-ax3l-diesel-mt", trimId: "tharroxx-ax3l", name: "2.2L Diesel MT RWD" },
  { id: "tharroxx-ax3l-petrol-mt", trimId: "tharroxx-ax3l", name: "2.0L Turbo Petrol MT RWD" },
  { id: "tharroxx-ax5l-diesel-at", trimId: "tharroxx-ax5l", name: "2.2L Diesel AT RWD" },
  { id: "tharroxx-ax5l-petrol-at", trimId: "tharroxx-ax5l", name: "2.0L Turbo Petrol AT RWD" },
  { id: "tharroxx-ax5l-diesel-4wd", trimId: "tharroxx-ax5l", name: "2.2L Diesel AT 4WD" },
  { id: "tharroxx-ax7l-diesel-at", trimId: "tharroxx-ax7l", name: "2.2L Diesel AT RWD" },
  { id: "tharroxx-ax7l-petrol-at", trimId: "tharroxx-ax7l", name: "2.0L Turbo Petrol AT RWD" },
  { id: "tharroxx-ax7l-diesel-4wd", trimId: "tharroxx-ax7l", name: "2.2L Diesel AT 4WD" },
  
  // XEV 9e Variants
  { id: "xev9e-pack1-59", trimId: "xev9e-pack1", name: "59 kWh Electric RWD" },
  { id: "xev9e-pack2-59", trimId: "xev9e-pack2", name: "59 kWh Electric RWD" },
  { id: "xev9e-pack2-79", trimId: "xev9e-pack2", name: "79 kWh Electric RWD" },
  { id: "xev9e-pack3-79", trimId: "xev9e-pack3", name: "79 kWh Electric RWD" },
  
  // BE 6e Variants
  { id: "be6e-pack1-59", trimId: "be6e-pack1", name: "59 kWh Electric RWD" },
  { id: "be6e-pack2-59", trimId: "be6e-pack2", name: "59 kWh Electric RWD" },
  { id: "be6e-pack2-79", trimId: "be6e-pack2", name: "79 kWh Electric RWD" },
  { id: "be6e-pack3-79", trimId: "be6e-pack3", name: "79 kWh Electric RWD" },
  
  // XUV 3XO Variants
  { id: "xuv3xo-mx1-petrol", trimId: "xuv3xo-mx1", name: "1.2L Petrol MT" },
  { id: "xuv3xo-mx2-petrol", trimId: "xuv3xo-mx2", name: "1.2L Petrol MT" },
  { id: "xuv3xo-mx2-diesel", trimId: "xuv3xo-mx2", name: "1.5L Diesel MT" },
  { id: "xuv3xo-mx3-petrol", trimId: "xuv3xo-mx3", name: "1.2L Petrol MT" },
  { id: "xuv3xo-mx3-turbo", trimId: "xuv3xo-mx3", name: "1.2L Turbo Petrol MT" },
  { id: "xuv3xo-mx3-diesel", trimId: "xuv3xo-mx3", name: "1.5L Diesel MT" },
  { id: "xuv3xo-ax5-turbo", trimId: "xuv3xo-ax5", name: "1.2L Turbo Petrol MT" },
  { id: "xuv3xo-ax5-turbo-at", trimId: "xuv3xo-ax5", name: "1.2L Turbo Petrol AT" },
  { id: "xuv3xo-ax5-diesel", trimId: "xuv3xo-ax5", name: "1.5L Diesel MT" },
  { id: "xuv3xo-ax5-diesel-at", trimId: "xuv3xo-ax5", name: "1.5L Diesel AT" },
  { id: "xuv3xo-ax7-turbo-at", trimId: "xuv3xo-ax7", name: "1.2L Turbo Petrol AT" },
  { id: "xuv3xo-ax7-diesel-at", trimId: "xuv3xo-ax7", name: "1.5L Diesel AT" },
  { id: "xuv3xo-ax7l-turbo-at", trimId: "xuv3xo-ax7l", name: "1.2L Turbo Petrol AT" },
  { id: "xuv3xo-ax7l-diesel-at", trimId: "xuv3xo-ax7l", name: "1.5L Diesel AT" },

  // ============ KIA 2024-2025 VARIANTS ============
  // Syros Variants
  { id: "syros-htk-turbo", trimId: "syros-htk", name: "1.0L Turbo Petrol MT" },
  { id: "syros-htk-plus-turbo", trimId: "syros-htk-plus", name: "1.0L Turbo Petrol MT" },
  { id: "syros-htk-plus-diesel", trimId: "syros-htk-plus", name: "1.5L Diesel MT" },
  { id: "syros-htx-turbo", trimId: "syros-htx", name: "1.0L Turbo Petrol MT" },
  { id: "syros-htx-turbo-dct", trimId: "syros-htx", name: "1.0L Turbo Petrol DCT" },
  { id: "syros-htx-diesel", trimId: "syros-htx", name: "1.5L Diesel MT" },
  { id: "syros-htx-diesel-at", trimId: "syros-htx", name: "1.5L Diesel AT" },
  { id: "syros-htx-plus-turbo-dct", trimId: "syros-htx-plus", name: "1.0L Turbo Petrol DCT" },
  { id: "syros-htx-plus-diesel-at", trimId: "syros-htx-plus", name: "1.5L Diesel AT" },
  { id: "syros-gtx-turbo-dct", trimId: "syros-gtx", name: "1.0L Turbo Petrol DCT" },
  { id: "syros-gtx-diesel-at", trimId: "syros-gtx", name: "1.5L Diesel AT" },
  { id: "syros-gtx-plus-turbo-dct", trimId: "syros-gtx-plus", name: "1.0L Turbo Petrol DCT" },
  { id: "syros-gtx-plus-diesel-at", trimId: "syros-gtx-plus", name: "1.5L Diesel AT" },
  
  // EV9 Variants
  { id: "ev9-gt-line-ev", trimId: "ev9-gt-line", name: "99.8 kWh Electric RWD" },
  { id: "ev9-gt-line-awd-ev", trimId: "ev9-gt-line-awd", name: "99.8 kWh Electric AWD" },

  // ============ TOYOTA 2024-2025 VARIANTS ============
  // Taisor Variants
  { id: "taisor-e-petrol", trimId: "taisor-e", name: "1.2L Petrol MT" },
  { id: "taisor-s-petrol", trimId: "taisor-s", name: "1.2L Petrol MT" },
  { id: "taisor-s-amt", trimId: "taisor-s", name: "1.2L Petrol AMT" },
  { id: "taisor-s-plus-petrol", trimId: "taisor-s-plus", name: "1.2L Petrol MT" },
  { id: "taisor-s-plus-amt", trimId: "taisor-s-plus", name: "1.2L Petrol AMT" },
  { id: "taisor-g-turbo", trimId: "taisor-g", name: "1.0L Turbo Petrol MT" },
  { id: "taisor-v-turbo", trimId: "taisor-v", name: "1.0L Turbo Petrol MT" },
  { id: "taisor-v-turbo-at", trimId: "taisor-v", name: "1.0L Turbo Petrol AT" },
  
  // Rumion Variants
  { id: "rumion-e-petrol", trimId: "rumion-e", name: "1.5L Petrol MT" },
  { id: "rumion-s-petrol", trimId: "rumion-s", name: "1.5L Petrol MT" },
  { id: "rumion-s-cng", trimId: "rumion-s", name: "1.5L CNG MT" },
  { id: "rumion-g-petrol", trimId: "rumion-g", name: "1.5L Petrol MT" },
  { id: "rumion-g-at", trimId: "rumion-g", name: "1.5L Petrol AT" },
  { id: "rumion-v-at", trimId: "rumion-v", name: "1.5L Petrol AT" },
  
  // Land Cruiser Variants
  { id: "landcruiser-gx-diesel", trimId: "landcruiser-gx", name: "3.3L V6 Twin Turbo Diesel AT" },
  { id: "landcruiser-vx-diesel", trimId: "landcruiser-vx", name: "3.3L V6 Twin Turbo Diesel AT" },
  { id: "landcruiser-zx-diesel", trimId: "landcruiser-zx", name: "3.3L V6 Twin Turbo Diesel AT" },

  // ============ SKODA 2024-2025 VARIANTS ============
  // Kylaq Variants
  { id: "kylaq-classic-tsi", trimId: "kylaq-classic", name: "1.0L TSI MT" },
  { id: "kylaq-signature-tsi", trimId: "kylaq-signature", name: "1.0L TSI MT" },
  { id: "kylaq-signature-tsi-at", trimId: "kylaq-signature", name: "1.0L TSI AT" },
  { id: "kylaq-signature-plus-tsi", trimId: "kylaq-signature-plus", name: "1.0L TSI MT" },
  { id: "kylaq-signature-plus-tsi-at", trimId: "kylaq-signature-plus", name: "1.0L TSI AT" },
  { id: "kylaq-prestige-tsi-at", trimId: "kylaq-prestige", name: "1.0L TSI AT" },

  // ============ MG 2024-2025 VARIANTS ============
  // Windsor EV Variants
  { id: "windsor-excite-ev", trimId: "windsor-excite", name: "38 kWh Electric" },
  { id: "windsor-exclusive-ev", trimId: "windsor-exclusive", name: "38 kWh Electric" },
  { id: "windsor-essence-ev", trimId: "windsor-essence", name: "38 kWh Electric" },
  
  // Hector Plus Variants
  { id: "hectorplus-style-petrol", trimId: "hectorplus-style", name: "1.5L Turbo Petrol MT" },
  { id: "hectorplus-style-diesel", trimId: "hectorplus-style", name: "2.0L Diesel MT" },
  { id: "hectorplus-shine-petrol", trimId: "hectorplus-shine", name: "1.5L Turbo Petrol MT" },
  { id: "hectorplus-shine-diesel", trimId: "hectorplus-shine", name: "2.0L Diesel MT" },
  { id: "hectorplus-smart-petrol-cvt", trimId: "hectorplus-smart", name: "1.5L Turbo Petrol CVT" },
  { id: "hectorplus-smart-diesel", trimId: "hectorplus-smart", name: "2.0L Diesel MT" },
  { id: "hectorplus-sharp-petrol-cvt", trimId: "hectorplus-sharp", name: "1.5L Turbo Petrol CVT" },
  { id: "hectorplus-sharp-diesel", trimId: "hectorplus-sharp", name: "2.0L Diesel MT" },

  // ============ MERCEDES 2024-2025 VARIANTS ============
  // EQS Variants
  { id: "eqs-450-plus-ev", trimId: "eqs-450-plus", name: "107.8 kWh Electric RWD" },
  { id: "eqs-580-4matic-ev", trimId: "eqs-580-4matic", name: "107.8 kWh Electric AWD" },
  { id: "eqs-amg-53-ev", trimId: "eqs-amg-53", name: "107.8 kWh Electric AWD" },
  
  // EQA Variants
  { id: "eqa-250-plus-ev", trimId: "eqa-250-plus", name: "66.5 kWh Electric RWD" },
  { id: "eqa-350-4matic-ev", trimId: "eqa-350-4matic", name: "66.5 kWh Electric AWD" },
  
  // EQB Variants
  { id: "eqb-250-plus-ev", trimId: "eqb-250-plus", name: "66.5 kWh Electric RWD" },
  { id: "eqb-350-4matic-ev", trimId: "eqb-350-4matic", name: "66.5 kWh Electric AWD" },

  // ============ BMW 2024-2025 VARIANTS ============
  // iX1 Variants
  { id: "ix1-xdrive30-ev", trimId: "ix1-xdrive30", name: "64.7 kWh Electric AWD" },
  { id: "ix1-edrive20-ev", trimId: "ix1-edrive20", name: "64.7 kWh Electric RWD" },

  // ============ AUDI 2024-2025 VARIANTS ============
  // e-tron GT Variants
  { id: "etrongt-quattro-ev", trimId: "etrongt-quattro", name: "93.4 kWh Electric AWD" },
  { id: "etrongt-rs-ev", trimId: "etrongt-rs", name: "93.4 kWh Electric AWD" },
  
  // Q8 e-tron Variants
  { id: "q8etron-55-ev", trimId: "q8etron-55", name: "114 kWh Electric AWD" },
  { id: "q8etron-sq8-ev", trimId: "q8etron-sq8", name: "114 kWh Electric AWD" },

  // ============ BYD VARIANTS ============
  // Seal Variants
  { id: "seal-dynamic-ev", trimId: "seal-dynamic", name: "61.4 kWh Electric RWD" },
  { id: "seal-premium-ev", trimId: "seal-premium", name: "82.5 kWh Electric RWD" },
  { id: "seal-performance-ev", trimId: "seal-performance", name: "82.5 kWh Electric AWD" },
  
  // Atto 3 Variants
  { id: "atto3-dynamic-ev", trimId: "atto3-dynamic", name: "49.9 kWh Electric" },
  { id: "atto3-premium-ev", trimId: "atto3-premium", name: "60.5 kWh Electric" },
  { id: "atto3-superior-ev", trimId: "atto3-superior", name: "60.5 kWh Electric" },
  
  // e6 Variants
  { id: "e6-standard-ev", trimId: "e6-standard", name: "71.7 kWh Electric" },
  { id: "e6-extended-ev", trimId: "e6-extended", name: "71.7 kWh Electric Extended" },
  
  // Sealion 7 Variants
  { id: "sealion7-dynamic-ev", trimId: "sealion7-dynamic", name: "82.5 kWh Electric AWD" },
  { id: "sealion7-premium-ev", trimId: "sealion7-premium", name: "91.3 kWh Electric AWD" },

  // ============ VOLVO VARIANTS ============
  // XC40 Variants
  { id: "xc40-momentum-b4", trimId: "xc40-momentum", name: "B4 Mild Hybrid Petrol AT" },
  { id: "xc40-r-design-b4", trimId: "xc40-r-design", name: "B4 Mild Hybrid Petrol AT" },
  { id: "xc40-inscription-b5", trimId: "xc40-inscription", name: "B5 Mild Hybrid Petrol AT AWD" },
  
  // XC60 Variants
  { id: "xc60-momentum-b5", trimId: "xc60-momentum", name: "B5 Mild Hybrid Petrol AT" },
  { id: "xc60-r-design-b5", trimId: "xc60-r-design", name: "B5 Mild Hybrid Petrol AT" },
  { id: "xc60-inscription-b6", trimId: "xc60-inscription", name: "B6 Mild Hybrid Petrol AT AWD" },
  
  // XC90 Variants
  { id: "xc90-momentum-b5", trimId: "xc90-momentum", name: "B5 Mild Hybrid Petrol AT" },
  { id: "xc90-r-design-b6", trimId: "xc90-r-design", name: "B6 Mild Hybrid Petrol AT AWD" },
  { id: "xc90-inscription-b6", trimId: "xc90-inscription", name: "B6 Mild Hybrid Petrol AT AWD" },
  { id: "xc90-ultimate-b6", trimId: "xc90-ultimate", name: "B6 Mild Hybrid Petrol AT AWD" },
  
  // S90 Variants
  { id: "s90-momentum-b5", trimId: "s90-momentum", name: "B5 Mild Hybrid Petrol AT" },
  { id: "s90-inscription-b6", trimId: "s90-inscription", name: "B6 Mild Hybrid Petrol AT AWD" },
  
  // C40 Recharge Variants
  { id: "c40recharge-core-ev", trimId: "c40recharge-core", name: "69 kWh Electric RWD" },
  { id: "c40recharge-plus-ev", trimId: "c40recharge-plus", name: "78 kWh Electric RWD" },
  { id: "c40recharge-ultimate-ev", trimId: "c40recharge-ultimate", name: "78 kWh Electric AWD" },
  
  // XC40 Recharge Variants
  { id: "xc40recharge-core-ev", trimId: "xc40recharge-core", name: "69 kWh Electric RWD" },
  { id: "xc40recharge-plus-ev", trimId: "xc40recharge-plus", name: "78 kWh Electric RWD" },

  // ============ EXPANDED CATALOG VARIANTS ============
  // eC3 Variants
  { id: "ec3-live-ev", trimId: "ec3-live", name: "29.2 kWh Electric AT" },
  { id: "ec3-feel-ev", trimId: "ec3-feel", name: "29.2 kWh Electric AT" },
  { id: "celerio-lxi-base", trimId: "celerio-lxi", name: "1.0L Petrol MT" },
  { id: "celerio-vxi-base", trimId: "celerio-vxi", name: "1.0L Petrol MT" },
  { id: "celerio-zxi-base", trimId: "celerio-zxi", name: "1.0L Petrol MT" },
  { id: "celerio-zxi-plus-base", trimId: "celerio-zxi-plus", name: "1.0L Petrol MT" },
  { id: "eeco-5-str-base", trimId: "eeco-5-str", name: "1.2L Petrol MT" },
  { id: "eeco-5-str-ac-base", trimId: "eeco-5-str-ac", name: "1.2L Petrol MT" },
  { id: "eeco-7-str-base", trimId: "eeco-7-str", name: "1.2L Petrol MT" },
  { id: "santro-d-lite-base", trimId: "santro-d-lite", name: "1.1L Petrol MT" },
  { id: "santro-era-base", trimId: "santro-era", name: "1.1L Petrol MT" },
  { id: "santro-magna-base", trimId: "santro-magna", name: "1.1L Petrol MT" },
  { id: "santro-sportz-base", trimId: "santro-sportz", name: "1.1L Petrol MT" },
  { id: "santro-asta-base", trimId: "santro-asta", name: "1.1L Petrol MT" },
  { id: "grandi10nios-era-base", trimId: "grandi10nios-era", name: "1.2L Petrol MT" },
  { id: "grandi10nios-magna-base", trimId: "grandi10nios-magna", name: "1.2L Petrol MT" },
  { id: "grandi10nios-sportz-base", trimId: "grandi10nios-sportz", name: "1.2L Petrol MT" },
  { id: "grandi10nios-asta-base", trimId: "grandi10nios-asta", name: "1.2L Petrol MT" },
  { id: "xcent-e-base", trimId: "xcent-e", name: "1.2L Petrol MT" },
  { id: "xcent-s-base", trimId: "xcent-s", name: "1.2L Petrol MT" },
  { id: "xcent-sx-base", trimId: "xcent-sx", name: "1.2L Petrol MT" },
  { id: "xcent-sxo-base", trimId: "xcent-sxo", name: "1.2L Petrol MT" },
  { id: "civic-v-base", trimId: "civic-v", name: "1.6L Petrol MT" },
  { id: "civic-vx-base", trimId: "civic-vx", name: "1.6L Petrol MT" },
  { id: "civic-zx-base", trimId: "civic-zx", name: "1.6L Petrol MT" },
  { id: "cityhybrid-v-base", trimId: "cityhybrid-v", name: "1.5L Strong Hybrid AT" },
  { id: "cityhybrid-zx-base", trimId: "cityhybrid-zx", name: "1.5L Strong Hybrid AT" },
  { id: "corolla-j-base", trimId: "corolla-j", name: "1.8L Petrol MT" },
  { id: "corolla-g-base", trimId: "corolla-g", name: "1.8L Petrol MT" },
  { id: "corolla-gl-base", trimId: "corolla-gl", name: "1.8L Petrol MT" },
  { id: "corolla-vl-base", trimId: "corolla-vl", name: "1.8L Petrol MT" },
  { id: "yaris-j-base", trimId: "yaris-j", name: "1.5L Petrol MT" },
  { id: "yaris-g-base", trimId: "yaris-g", name: "1.5L Petrol MT" },
  { id: "yaris-v-base", trimId: "yaris-v", name: "1.5L Petrol MT" },
  { id: "yaris-vx-base", trimId: "yaris-vx", name: "1.5L Petrol MT" },
  { id: "etios-j-base", trimId: "etios-j", name: "1.5L Petrol MT" },
  { id: "etios-g-base", trimId: "etios-g", name: "1.5L Petrol MT" },
  { id: "etios-v-base", trimId: "etios-v", name: "1.5L Petrol MT" },
  { id: "etios-vx-base", trimId: "etios-vx", name: "1.5L Petrol MT" },
  { id: "golfgti-gti-base", trimId: "golfgti-gti", name: "2.0L Turbo Petrol AT" },
  { id: "captur-rxe-base", trimId: "captur-rxe", name: "1.5L Petrol MT" },
  { id: "captur-rxl-base", trimId: "captur-rxl", name: "1.5L Petrol MT" },
  { id: "captur-rxt-base", trimId: "captur-rxt", name: "1.5L Petrol MT" },
  { id: "captur-platine-base", trimId: "captur-platine", name: "1.5L Petrol MT" },
  { id: "lodgy-rxe-base", trimId: "lodgy-rxe", name: "1.5L Diesel AT" },
  { id: "lodgy-rxl-base", trimId: "lodgy-rxl", name: "1.5L Diesel AT" },
  { id: "lodgy-rxs-base", trimId: "lodgy-rxs", name: "1.5L Diesel AT" },
  { id: "lodgy-rxz-base", trimId: "lodgy-rxz", name: "1.5L Diesel AT" },
  { id: "terrano-xe-base", trimId: "terrano-xe", name: "1.5L Diesel AT" },
  { id: "terrano-xl-base", trimId: "terrano-xl", name: "1.5L Diesel AT" },
  { id: "terrano-xv-base", trimId: "terrano-xv", name: "1.5L Diesel AT" },
  { id: "terrano-xv-premium-base", trimId: "terrano-xv-premium", name: "1.5L Diesel AT" },
  { id: "sunny-xe-base", trimId: "sunny-xe", name: "1.5L Petrol MT" },
  { id: "sunny-xl-base", trimId: "sunny-xl", name: "1.5L Petrol MT" },
  { id: "sunny-xv-base", trimId: "sunny-xv", name: "1.5L Petrol MT" },
  { id: "freestyle-ambiente-base", trimId: "freestyle-ambiente", name: "1.2L Petrol MT" },
  { id: "freestyle-trend-base", trimId: "freestyle-trend", name: "1.2L Petrol MT" },
  { id: "freestyle-titanium-base", trimId: "freestyle-titanium", name: "1.2L Petrol MT" },
  { id: "freestyle-titanium-plus-base", trimId: "freestyle-titanium-plus", name: "1.2L Petrol MT" },
  { id: "mustang-gt-fastback-base", trimId: "mustang-gt-fastback", name: "5.0L V8 Petrol AT" },
  { id: "es-300h-luxury-base", trimId: "es-300h-luxury", name: "2.5L Self-Charging Hybrid AT" },
  { id: "es-300h-f-sport-base", trimId: "es-300h-f-sport", name: "2.5L Self-Charging Hybrid AT" },
  { id: "es-300h-exquisite-base", trimId: "es-300h-exquisite", name: "2.5L Self-Charging Hybrid AT" },
  { id: "nx-350h-luxury-base", trimId: "nx-350h-luxury", name: "2.5L Self-Charging Hybrid AT" },
  { id: "nx-350h-f-sport-base", trimId: "nx-350h-f-sport", name: "2.5L Self-Charging Hybrid AT" },
  { id: "nx-350h-overtrail-base", trimId: "nx-350h-overtrail", name: "2.5L Self-Charging Hybrid AT" },
  { id: "rx-350h-luxury-base", trimId: "rx-350h-luxury", name: "2.5L Self-Charging Hybrid AT" },
  { id: "rx-350h-f-sport-base", trimId: "rx-350h-f-sport", name: "2.5L Self-Charging Hybrid AT" },
  { id: "rx-500h-f-sport-plus-base", trimId: "rx-500h-f-sport-plus", name: "2.5L Self-Charging Hybrid AT" },
  { id: "lx-500d-luxury-base", trimId: "lx-500d-luxury", name: "3.3L Twin-Turbo Diesel AT" },
  { id: "lx-500d-vip-base", trimId: "lx-500d-vip", name: "3.3L Twin-Turbo Diesel AT" },
  { id: "lx-500d-f-sport-base", trimId: "lx-500d-f-sport", name: "3.3L Twin-Turbo Diesel AT" },
  { id: "ls-500h-luxury-base", trimId: "ls-500h-luxury", name: "3.5L Twin-Turbo Hybrid AT" },
  { id: "ls-500h-ultra-luxury-base", trimId: "ls-500h-ultra-luxury", name: "3.5L Twin-Turbo Hybrid AT" },
  { id: "lm-350h-executive-base", trimId: "lm-350h-executive", name: "2.5L Hybrid AT" },
  { id: "lm-500h-ultra-luxury-base", trimId: "lm-500h-ultra-luxury", name: "2.5L Hybrid AT" },
  { id: "f-pace-s-base", trimId: "f-pace-s", name: "2.0L Petrol MT" },
  { id: "f-pace-se-base", trimId: "f-pace-se", name: "2.0L Petrol MT" },
  { id: "f-pace-r-dynamic-base", trimId: "f-pace-r-dynamic", name: "2.0L Petrol MT" },
  { id: "f-pace-svr-base", trimId: "f-pace-svr", name: "2.0L Petrol MT" },
  { id: "xf-prestige-base", trimId: "xf-prestige", name: "2.0L Petrol MT" },
  { id: "xf-portfolio-base", trimId: "xf-portfolio", name: "2.0L Petrol MT" },
  { id: "xf-r-dynamic-base", trimId: "xf-r-dynamic", name: "2.0L Petrol MT" },
  { id: "f-type-p450-coupe-base", trimId: "f-type-p450-coupe", name: "5.0L V8 Petrol AT" },
  { id: "f-type-r-convertible-base", trimId: "f-type-r-convertible", name: "5.0L V8 Petrol AT" },
  { id: "defender-90-base", trimId: "defender-90", name: "2.0L Petrol MT" },
  { id: "defender-110-base", trimId: "defender-110", name: "2.0L Petrol MT" },
  { id: "defender-130-base", trimId: "defender-130", name: "2.0L Petrol MT" },
  { id: "defender-x-dynamic-base", trimId: "defender-x-dynamic", name: "2.0L Petrol MT" },
  { id: "range-rover-se-base", trimId: "range-rover-se", name: "3.0L Petrol AT" },
  { id: "range-rover-hse-base", trimId: "range-rover-hse", name: "3.0L Petrol AT" },
  { id: "range-rover-autobiography-base", trimId: "range-rover-autobiography", name: "3.0L Petrol AT" },
  { id: "range-rover-sv-base", trimId: "range-rover-sv", name: "3.0L Petrol AT" },
  { id: "rr-sport-se-base", trimId: "rr-sport-se", name: "3.0L Petrol AT" },
  { id: "rr-sport-dynamic-se-base", trimId: "rr-sport-dynamic-se", name: "3.0L Petrol AT" },
  { id: "rr-sport-autobiography-base", trimId: "rr-sport-autobiography", name: "3.0L Petrol AT" },
  { id: "velar-s-base", trimId: "velar-s", name: "2.0L Petrol MT" },
  { id: "velar-se-base", trimId: "velar-se", name: "2.0L Petrol MT" },
  { id: "velar-dynamic-hse-base", trimId: "velar-dynamic-hse", name: "2.0L Petrol MT" },
  { id: "evoque-s-base", trimId: "evoque-s", name: "2.0L Petrol MT" },
  { id: "evoque-se-base", trimId: "evoque-se", name: "2.0L Petrol MT" },
  { id: "evoque-dynamic-se-base", trimId: "evoque-dynamic-se", name: "2.0L Petrol MT" },
  { id: "evoque-autobiography-base", trimId: "evoque-autobiography", name: "2.0L Petrol MT" },
  { id: "discovery-s-base", trimId: "discovery-s", name: "3.0L Diesel AT" },
  { id: "discovery-se-base", trimId: "discovery-se", name: "3.0L Diesel AT" },
  { id: "discovery-hse-base", trimId: "discovery-hse", name: "3.0L Diesel AT" },
  { id: "discovery-metropolitan-base", trimId: "discovery-metropolitan", name: "3.0L Diesel AT" },
  { id: "discovery-sport-s-base", trimId: "discovery-sport-s", name: "2.0L Petrol MT" },
  { id: "discovery-sport-se-base", trimId: "discovery-sport-se", name: "2.0L Petrol MT" },
  { id: "discovery-sport-dynamic-se-base", trimId: "discovery-sport-dynamic-se", name: "2.0L Petrol MT" },
  { id: "porsche-911-carrera-base", trimId: "porsche-911-carrera", name: "3.0L Twin-Turbo Petrol AT" },
  { id: "porsche-911-carrera-s-base", trimId: "porsche-911-carrera-s", name: "3.0L Twin-Turbo Petrol AT" },
  { id: "porsche-911-turbo-base", trimId: "porsche-911-turbo", name: "3.0L Twin-Turbo Petrol AT" },
  { id: "porsche-911-turbo-s-base", trimId: "porsche-911-turbo-s", name: "3.0L Twin-Turbo Petrol AT" },
  { id: "porsche-911-gt3-base", trimId: "porsche-911-gt3", name: "3.0L Twin-Turbo Petrol AT" },
  { id: "cayenne-base-base", trimId: "cayenne-base", name: "3.0L V6 Petrol AT" },
  { id: "cayenne-s-base", trimId: "cayenne-s", name: "3.0L V6 Petrol AT" },
  { id: "cayenne-gts-base", trimId: "cayenne-gts", name: "3.0L V6 Petrol AT" },
  { id: "cayenne-turbo-base", trimId: "cayenne-turbo", name: "3.0L V6 Petrol AT" },
  { id: "macan-base-base", trimId: "macan-base", name: "2.0L Turbo Petrol AT" },
  { id: "macan-t-base", trimId: "macan-t", name: "2.0L Turbo Petrol AT" },
  { id: "macan-s-base", trimId: "macan-s", name: "2.0L Turbo Petrol AT" },
  { id: "macan-gts-base", trimId: "macan-gts", name: "2.0L Turbo Petrol AT" },
  { id: "panamera-base-base", trimId: "panamera-base", name: "2.9L V6 Petrol AT" },
  { id: "panamera-4-base", trimId: "panamera-4", name: "2.9L V6 Petrol AT" },
  { id: "panamera-gts-base", trimId: "panamera-gts", name: "2.9L V6 Petrol AT" },
  { id: "panamera-turbo-base", trimId: "panamera-turbo", name: "2.9L V6 Petrol AT" },
  { id: "taycan-base-base", trimId: "taycan-base", name: "Electric AT" },
  { id: "taycan-4s-base", trimId: "taycan-4s", name: "Electric AT" },
  { id: "taycan-turbo-base", trimId: "taycan-turbo", name: "Electric AT" },
  { id: "taycan-turbo-s-base", trimId: "taycan-turbo-s", name: "Electric AT" },
  { id: "porsche-718-cayman-base", trimId: "porsche-718-cayman", name: "2.0L Turbo Petrol AT" },
  { id: "porsche-718-boxster-base", trimId: "porsche-718-boxster", name: "2.0L Turbo Petrol AT" },
  { id: "porsche-718-gts-base", trimId: "porsche-718-gts", name: "2.0L Turbo Petrol AT" },
  { id: "cooper-classic-base", trimId: "cooper-classic", name: "1.5L Turbo Petrol AT" },
  { id: "cooper-iconic-base", trimId: "cooper-iconic", name: "1.5L Turbo Petrol AT" },
  { id: "cooper-jcw-base", trimId: "cooper-jcw", name: "1.5L Turbo Petrol AT" },
  { id: "cooper-se-classic-base", trimId: "cooper-se-classic", name: "Electric AT" },
  { id: "cooper-se-iconic-base", trimId: "cooper-se-iconic", name: "Electric AT" },
  { id: "countryman-cooper-s-base", trimId: "countryman-cooper-s", name: "2.0L Turbo Petrol AT" },
  { id: "countryman-jcw-base", trimId: "countryman-jcw", name: "2.0L Turbo Petrol AT" },
  { id: "countryman-se-electric-base", trimId: "countryman-se-electric", name: "2.0L Turbo Petrol AT" },
  { id: "mini-3door-cooper-base", trimId: "mini-3door-cooper", name: "1.5L Turbo Petrol AT" },
  { id: "mini-3door-cooper-s-base", trimId: "mini-3door-cooper-s", name: "1.5L Turbo Petrol AT" },
  { id: "mini-5door-cooper-base", trimId: "mini-5door-cooper", name: "1.5L Turbo Petrol AT" },
  { id: "mini-5door-cooper-s-base", trimId: "mini-5door-cooper-s", name: "1.5L Turbo Petrol AT" },
  { id: "ghibli-gt-base", trimId: "ghibli-gt", name: "3.0L V6 Petrol AT" },
  { id: "ghibli-modena-base", trimId: "ghibli-modena", name: "3.0L V6 Petrol AT" },
  { id: "ghibli-trofeo-base", trimId: "ghibli-trofeo", name: "3.0L V6 Petrol AT" },
  { id: "levante-gt-base", trimId: "levante-gt", name: "3.0L V6 Petrol AT" },
  { id: "levante-modena-base", trimId: "levante-modena", name: "3.0L V6 Petrol AT" },
  { id: "levante-trofeo-base", trimId: "levante-trofeo", name: "3.0L V6 Petrol AT" },
  { id: "quattroporte-gt-base", trimId: "quattroporte-gt", name: "3.0L V6 Petrol AT" },
  { id: "quattroporte-modena-base", trimId: "quattroporte-modena", name: "3.0L V6 Petrol AT" },
  { id: "quattroporte-trofeo-base", trimId: "quattroporte-trofeo", name: "3.0L V6 Petrol AT" },
  { id: "grecale-gt-base", trimId: "grecale-gt", name: "2.0L Petrol MT" },
  { id: "grecale-modena-base", trimId: "grecale-modena", name: "2.0L Petrol MT" },
  { id: "grecale-trofeo-base", trimId: "grecale-trofeo", name: "2.0L Petrol MT" },
  { id: "dmax-hi-lander-base", trimId: "dmax-hi-lander", name: "1.9L Diesel AT" },
  { id: "dmax-v-cross-base", trimId: "dmax-v-cross", name: "1.9L Diesel AT" },
  { id: "dmax-v-cross-z-base", trimId: "dmax-v-cross-z", name: "1.9L Diesel AT" },
  { id: "mux-base-base", trimId: "mux-base", name: "3.0L Diesel AT" },
  { id: "mux-4x2-base", trimId: "mux-4x2", name: "3.0L Diesel AT" },
  { id: "mux-4x4-base", trimId: "mux-4x4", name: "3.0L Diesel AT" },
  { id: "hilander-std-base", trimId: "hilander-std", name: "1.9L Diesel AT" },
  { id: "hilander-high-base", trimId: "hilander-high", name: "1.9L Diesel AT" },
  { id: "scab-std-base", trimId: "scab-std", name: "1.9L Diesel AT" },
  { id: "scab-z-base", trimId: "scab-z", name: "1.9L Diesel AT" },
  { id: "gurkha-3-door-base", trimId: "gurkha-3-door", name: "2.6L Diesel AT" },
  { id: "gurkha-xpedition-base", trimId: "gurkha-xpedition", name: "2.6L Diesel AT" },
  { id: "gurkha-5door-base-base", trimId: "gurkha-5door-base", name: "2.6L Diesel AT" },
  { id: "gurkha-5door-top-base", trimId: "gurkha-5door-top", name: "2.6L Diesel AT" },
  { id: "trax-cruiser-base", trimId: "trax-cruiser", name: "2.6L Diesel AT" },
  { id: "trax-toofan-base", trimId: "trax-toofan", name: "2.6L Diesel AT" },
  { id: "urbania-vx-base", trimId: "urbania-vx", name: "2.6L Diesel AT" },
  { id: "urbania-premium-base", trimId: "urbania-premium", name: "2.6L Diesel AT" },
  { id: "xc40recharge-ultimate-ev", trimId: "xc40recharge-ultimate", name: "78 kWh Electric AWD" },

  // ============ ADDITIONAL REAL-WORLD FUEL VARIANTS ============
  // Hyundai Venue (1.5L Diesel)
  { id: "venue-s-plus-diesel", trimId: "venue-s-plus", name: "1.5L Diesel MT" },
  { id: "venue-sx-diesel", trimId: "venue-sx", name: "1.5L Diesel MT" },
  { id: "venue-sx-o-diesel-mt", trimId: "venue-sx-o", name: "1.5L Diesel MT" },
  { id: "venue-sx-o-diesel-at", trimId: "venue-sx-o", name: "1.5L Diesel AT" },

  // Tata Punch (iCNG)
  { id: "punch-adventure-cng", trimId: "punch-adventure", name: "1.2L CNG MT" },
  { id: "punch-accomplished-cng", trimId: "punch-accomplished", name: "1.2L CNG MT" },
  { id: "punch-creative-cng", trimId: "punch-creative", name: "1.2L CNG MT" },

  // Tata Nexon (iCNG)
  { id: "nexon-xm-cng", trimId: "nexon-xm", name: "1.2L Turbo CNG MT" },
  { id: "nexon-xz-cng", trimId: "nexon-xz", name: "1.2L Turbo CNG MT" },
  { id: "nexon-xz-plus-cng", trimId: "nexon-xz-plus", name: "1.2L Turbo CNG MT" },

  // Tata Altroz (iCNG + Racer turbo)
  { id: "altroz-xm-cng", trimId: "altroz-xm", name: "1.2L CNG MT" },
  { id: "altroz-xz-cng", trimId: "altroz-xz", name: "1.2L CNG MT" },
  { id: "altroz-xz-plus-cng", trimId: "altroz-xz-plus", name: "1.2L CNG MT" },

  // Tata Tigor (iCNG already covered) / Tiago turbo skipped

  // Hyundai Creta (1.5L Turbo Petrol DCT)
  { id: "creta-sx-turbo-dct", trimId: "creta-sx", name: "1.5L Turbo Petrol DCT" },
  { id: "creta-sx-o-turbo-dct", trimId: "creta-sx-o", name: "1.5L Turbo Petrol DCT" },

  // Hyundai Verna (1.5L Turbo Petrol DCT)
  { id: "verna-sx-turbo-dct", trimId: "verna-sx", name: "1.5L Turbo Petrol DCT" },
  { id: "verna-sx-o-turbo-dct", trimId: "verna-sx-o", name: "1.5L Turbo Petrol DCT" },

  // Kia Sonet (iMT turbo + diesel AT already; add turbo DCT)
  { id: "sonet-gtx-plus-turbo-dct", trimId: "sonet-gtx-plus", name: "1.0L Turbo Petrol DCT" },

  // Kia Seltos (1.5L Turbo Petrol DCT)
  { id: "seltos-gtx-plus-turbo-dct", trimId: "seltos-gtx-plus", name: "1.5L Turbo Petrol DCT" },

  // Toyota Hyryder / Glanza CNG already covered

  // Maruti Brezza (CNG already) / Ertiga CNG already

  // Honda Amaze (CVT)
  { id: "amaze-vx-cvt", trimId: "amaze-vx", name: "1.2L Petrol CVT" },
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

// Derive fuel + transmission ids from a variant's display name.
// Variant names encode engine + gearbox e.g. "1.2L CNG MT", "2.0L TDI DSG", "60 kWh Electric AWD".
export function inferFuelAndTransmission(variantName: string): { fuelType: string; transmission: string } {
  const n = (variantName || "").toLowerCase();

  // --- Fuel type ---
  let fuelType = "petrol";
  if (/plug[-\s]?in|phev/.test(n)) {
    fuelType = "plug-in-hybrid";
  } else if (/hybrid|e:?hev|e-power|self[-\s]?charging|mild|strong/.test(n)) {
    fuelType = "hybrid";
  } else if (/\bcng\b/.test(n)) {
    fuelType = "cng";
  } else if (/electric|kwh|\bev\b|\bzev\b/.test(n)) {
    fuelType = "electric";
  } else if (/diesel|\btdi\b|crdi|dci|\bcdi\b/.test(n)) {
    fuelType = "diesel";
  }

  // --- Transmission ---
  let transmission = "manual";
  if (/\bamt\b/.test(n)) {
    transmission = "amt";
  } else if (/\bdct\b|\bdsg\b|dual[-\s]?clutch|pdk/.test(n)) {
    transmission = "dct";
  } else if (/\bcvt\b|\bivt\b|e-?cvt/.test(n)) {
    transmission = "cvt";
  } else if (/torque[-\s]?converter|\btc\b/.test(n)) {
    transmission = "torque-converter";
  } else if (/\bat\b|automatic|tiptronic|steptronic|s[-\s]?tronic/.test(n)) {
    transmission = "automatic";
  } else if (/\bmt\b|manual/.test(n)) {
    transmission = "manual";
  }

  return { fuelType, transmission };
}

// Distinct fuel types actually offered for a model (based on its variants).
export function getFuelTypesByModel(modelId: string): string[] {
  const trimIds = new Set(carTrims.filter(t => t.modelId === modelId).map(t => t.id));
  const fuels = new Set<string>();
  carVariants
    .filter(v => trimIds.has(v.trimId))
    .forEach(v => fuels.add(inferFuelAndTransmission(v.name).fuelType));
  return [...fuels];
}
