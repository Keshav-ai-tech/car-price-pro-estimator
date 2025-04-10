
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

// Car Models (sample for a few makes)
export const carModels: CarModel[] = [
  // Maruti
  { id: "swift", makeId: "maruti", name: "Swift" },
  { id: "baleno", makeId: "maruti", name: "Baleno" },
  { id: "dzire", makeId: "maruti", name: "Dzire" },
  { id: "brezza", makeId: "maruti", name: "Brezza" },
  { id: "ertiga", makeId: "maruti", name: "Ertiga" },
  
  // Hyundai
  { id: "i10", makeId: "hyundai", name: "i10" },
  { id: "i20", makeId: "hyundai", name: "i20" },
  { id: "venue", makeId: "hyundai", name: "Venue" },
  { id: "creta", makeId: "hyundai", name: "Creta" },
  { id: "verna", makeId: "hyundai", name: "Verna" },
  
  // Tata
  { id: "tiago", makeId: "tata", name: "Tiago" },
  { id: "nexon", makeId: "tata", name: "Nexon" },
  { id: "harrier", makeId: "tata", name: "Harrier" },
  { id: "safari", makeId: "tata", name: "Safari" },
  { id: "punch", makeId: "tata", name: "Punch" },

  // Mercedes
  { id: "c-class", makeId: "mercedes", name: "C-Class" },
  { id: "e-class", makeId: "mercedes", name: "E-Class" },
  { id: "s-class", makeId: "mercedes", name: "S-Class" },
  { id: "glc", makeId: "mercedes", name: "GLC" },
  { id: "gla", makeId: "mercedes", name: "GLA" },

  // BMW
  { id: "3-series", makeId: "bmw", name: "3 Series" },
  { id: "5-series", makeId: "bmw", name: "5 Series" },
  { id: "7-series", makeId: "bmw", name: "7 Series" },
  { id: "x3", makeId: "bmw", name: "X3" },
  { id: "x5", makeId: "bmw", name: "X5" },

  // Audi
  { id: "a4", makeId: "audi", name: "A4" },
  { id: "a6", makeId: "audi", name: "A6" },
  { id: "q3", makeId: "audi", name: "Q3" },
  { id: "q5", makeId: "audi", name: "Q5" },
  { id: "q7", makeId: "audi", name: "Q7" },
];

// Car Trims
export const carTrims: CarTrim[] = [
  // Swift Trims
  { id: "swift-lxi", modelId: "swift", name: "LXi" },
  { id: "swift-vxi", modelId: "swift", name: "VXi" },
  { id: "swift-zxi", modelId: "swift", name: "ZXi" },
  { id: "swift-zxi-plus", modelId: "swift", name: "ZXi Plus" },
  
  // Creta Trims
  { id: "creta-e", modelId: "creta", name: "E" },
  { id: "creta-ex", modelId: "creta", name: "EX" },
  { id: "creta-s", modelId: "creta", name: "S" },
  { id: "creta-sx", modelId: "creta", name: "SX" },
  { id: "creta-sx-o", modelId: "creta", name: "SX(O)" },
  
  // C-Class Trims
  { id: "c-class-c200", modelId: "c-class", name: "C 200 Progressive" },
  { id: "c-class-c220d", modelId: "c-class", name: "C 220d Progressive" },
  { id: "c-class-c300d", modelId: "c-class", name: "C 300d AMG Line" },
  
  // 3 Series Trims
  { id: "3-series-320d", modelId: "3-series", name: "320d Sport" },
  { id: "3-series-330i", modelId: "3-series", name: "330i M Sport" },
  { id: "3-series-320ld", modelId: "3-series", name: "320Ld Luxury Line" },
  
  // A4 Trims
  { id: "a4-premium", modelId: "a4", name: "Premium" },
  { id: "a4-premium-plus", modelId: "a4", name: "Premium Plus" },
  { id: "a4-technology", modelId: "a4", name: "Technology" },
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
  
  // Creta Variants
  { id: "creta-e-petrol", trimId: "creta-e", name: "1.5L Petrol MT" },
  { id: "creta-ex-petrol", trimId: "creta-ex", name: "1.5L Petrol MT" },
  { id: "creta-s-petrol", trimId: "creta-s", name: "1.5L Petrol MT" },
  { id: "creta-s-diesel", trimId: "creta-s", name: "1.5L Diesel MT" },
  { id: "creta-sx-petrol", trimId: "creta-sx", name: "1.5L Petrol MT" },
  { id: "creta-sx-ivt", trimId: "creta-sx", name: "1.5L Petrol IVT" },
  { id: "creta-sx-diesel", trimId: "creta-sx", name: "1.5L Diesel MT" },
  { id: "creta-sx-turbo", trimId: "creta-sx", name: "1.4L Turbo Petrol DCT" },
  
  // C-Class Variants
  { id: "c-class-c200-9g", trimId: "c-class-c200", name: "2.0L Petrol 9G-TRONIC" },
  { id: "c-class-c220d-9g", trimId: "c-class-c220d", name: "2.0L Diesel 9G-TRONIC" },
  { id: "c-class-c300d-9g", trimId: "c-class-c300d", name: "2.0L Diesel 9G-TRONIC" },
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
  
  // Punjab
  { id: "amritsar", stateId: "punjab", name: "Amritsar" },
  { id: "ludhiana", stateId: "punjab", name: "Ludhiana" },
  { id: "jalandhar", stateId: "punjab", name: "Jalandhar" },
  { id: "patiala", stateId: "punjab", name: "Patiala" },
  { id: "bathinda", stateId: "punjab", name: "Bathinda" },
  
  // Haryana
  { id: "gurgaon", stateId: "haryana", name: "Gurgaon" },
  { id: "faridabad", stateId: "haryana", name: "Faridabad" },
  { id: "hisar", stateId: "haryana", name: "Hisar" },
  { id: "panipat", stateId: "haryana", name: "Panipat" },
  { id: "ambala", stateId: "haryana", name: "Ambala" },
  
  // Maharashtra
  { id: "mumbai", stateId: "maharashtra", name: "Mumbai" },
  { id: "pune", stateId: "maharashtra", name: "Pune" },
  { id: "nagpur", stateId: "maharashtra", name: "Nagpur" },
  { id: "nashik", stateId: "maharashtra", name: "Nashik" },
  { id: "aurangabad", stateId: "maharashtra", name: "Aurangabad" },
];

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
