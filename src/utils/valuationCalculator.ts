// Car valuation calculator - India Used Car Segment-Based Residual Model
// Final Value = Base Value × Age Residual % × KM Adj × Owners × Condition × Fuel × Location

export type VehicleCondition = 'excellent' | 'good' | 'fair' | 'poor';

interface ValuationParams {
  make: string;
  model: string;
  trim?: string;
  variant?: string;
  year: number;
  kilometers: number;
  ownerNumber: number;
  fuelType: string;
  transmission: string;
  bodyType: string;
  condition: VehicleCondition;
  accidentHistory: boolean;
  serviceRecords: boolean;
  hasMechanicalIssues: boolean;
  hasPaintWork: boolean;
  hasDents: boolean;
  registrationState: string;
  registrationCity: string;
  challanPending: boolean;
  insuranceType?: string;
  hasInsurance?: boolean;
  purchasePrice?: number;
}

interface ValuationResult {
  estimatedValue: number;
  valueRange: {
    min: number;
    max: number;
  };
  originalValue?: number;
  depreciation?: number;
  depreciationPercentage?: number;
  confidenceScore?: number;
  marketDemand?: string;
  segmentUsed?: number;
  valuationBreakdown?: {
    baseValue: number;
    ageImpact: number;
    kilometersImpact: number;
    conditionImpact: number;
    historyImpact: number;
    marketDemandImpact: number;
    locationImpact: number;
  };
  multiplierBreakdown?: {
    segment: number;
    age: number;
    ageResidualPct: number;
    kmMultiplier: number;
    kmBandLabel: string;
    ownerMultiplier: number;
    conditionMultiplier: number;
    fuelMultiplier: number;
    locationMultiplier: number;
    finalValue: number;
  };
  comparables?: Array<{
    description: string;
    price: number;
    difference: string;
  }>;
  insuranceEstimate?: {
    min: number;
    max: number;
  };
}

const CURRENT_YEAR = new Date().getFullYear();

// ============================================================================
// BASE / ORIGINAL EX-SHOWROOM PRICES (in lakhs) - proxy for both original
// price and current-new price (used for the max-valuation cap)
// ============================================================================
const baseValues: Record<string, number> = {
  // Maruti
  "maruti-swift": 8.5,
  "maruti-baleno": 9.5,
  "maruti-dzire": 9.0,
  "maruti-brezza": 11.5,
  "maruti-ertiga": 12.5,
  "maruti-alto": 5.0,
  "maruti-wagonr": 7.0,
  "maruti-celerio": 6.0,
  "maruti-ignis": 7.0,
  "maruti-spresso": 5.5,
  "maruti-fronx": 9.5,
  "maruti-ciaz": 11.5,
  "maruti-xl6": 13.5,
  "maruti-grandvitara": 15.0,
  "maruti-jimny": 14.0,
  "maruti-invicto": 26.0,
  "maruti-eeco": 6.0,

  // Hyundai
  "hyundai-i10": 7.0,
  "hyundai-i20": 9.5,
  "hyundai-venue": 10.5,
  "hyundai-creta": 17.0,
  "hyundai-verna": 12.0,
  "hyundai-santro": 5.5,
  "hyundai-grandi10nios": 7.0,
  "hyundai-exter": 8.5,
  "hyundai-alcazar": 18.0,
  "hyundai-tucson": 32.0,

  // Tata
  "tata-tiago": 7.0,
  "tata-tigor": 8.0,
  "tata-altroz": 8.5,
  "tata-nexon": 12.0,
  "tata-harrier": 18.0,
  "tata-safari": 20.0,
  "tata-punch": 9.0,

  // Mahindra
  "mahindra-xuv700": 17.0,
  "mahindra-thar": 15.0,
  "mahindra-scorpio": 14.0,
  "mahindra-xuv300": 10.0,
  "mahindra-bolero": 9.0,
  "mahindra-marazzo": 14.0,

  // Kia
  "kia-seltos": 13.0,
  "kia-sonet": 9.5,
  "kia-carnival": 30.0,
  "kia-carens": 13.0,

  // Honda
  "honda-city": 13.0,
  "honda-amaze": 8.5,
  "honda-civic": 18.0,
  "honda-cr-v": 25.0,
  "honda-wr-v": 11.0,
  "honda-cityhybrid": 20.0,

  // Toyota
  "toyota-innova": 20.0,
  "toyota-fortuner": 35.0,
  "toyota-glanza": 9.0,
  "toyota-urban-cruiser": 11.0,
  "toyota-camry": 38.0,
  "toyota-corolla": 20.0,

  // MG
  "mg-hector": 15.0,
  "mg-astor": 12.0,
  "mg-zs-ev": 20.0,
  "mg-gloster": 35.0,

  // Ford / VW / others
  "ford-ecosport": 10.0,
  "ford-figo": 7.0,
  "ford-aspire": 8.0,
  "ford-endeavour": 35.0,
  "ford-mustang": 75.0,
  "volkswagen-polo": 8.0,
  "volkswagen-vento": 11.0,
  "volkswagen-virtus": 14.0,
  "volkswagen-taigun": 15.0,
  "skoda-rapid": 11.0,
  "skoda-slavia": 14.0,
  "skoda-kushaq": 15.0,

  // Mercedes
  "mercedes-c-class": 65.0,
  "mercedes-e-class": 85.0,
  "mercedes-s-class": 180.0,
  "mercedes-glc": 75.0,
  "mercedes-gla": 55.0,

  // BMW
  "bmw-3-series": 60.0,
  "bmw-5-series": 75.0,
  "bmw-7-series": 150.0,
  "bmw-x3": 70.0,
  "bmw-x5": 100.0,

  // Audi
  "audi-a4": 55.0,
  "audi-a6": 75.0,
  "audi-q3": 52.0,
  "audi-q5": 75.0,
  "audi-q7": 98.0,

  // Lexus
  "lexus-es": 65.0,
  "lexus-nx": 70.0,
  "lexus-rx": 95.0,
  "lexus-lx": 290.0,
  "lexus-ls": 185.0,
  "lexus-lm": 200.0,

  // Jaguar
  "jaguar-f-pace": 75.0,
  "jaguar-xf": 75.0,
  "jaguar-f-type": 120.0,

  // Land Rover
  "landrover-defender": 110.0,
  "landrover-range-rover": 250.0,
  "landrover-rr-sport": 165.0,
  "landrover-velar": 95.0,
  "landrover-evoque": 75.0,
  "landrover-discovery": 110.0,
  "landrover-discovery-sport": 75.0,

  // Porsche
  "porsche-porsche-911": 200.0,
  "porsche-cayenne": 140.0,
  "porsche-macan": 95.0,
  "porsche-panamera": 170.0,
  "porsche-taycan": 170.0,
  "porsche-porsche-718": 130.0,

  // MINI
  "mini-cooper": 45.0,
  "mini-cooper-se": 55.0,
  "mini-countryman": 55.0,

  // Maserati
  "maserati-ghibli": 150.0,
  "maserati-levante": 175.0,
  "maserati-quattroporte": 220.0,
  "maserati-grecale": 145.0,

  // Isuzu / Force
  "isuzu-dmax": 25.0,
  "isuzu-mux": 35.0,
  "force-gurkha": 18.0,
  "force-urbania": 25.0,
};

// ============================================================================
// STEP 1: SEGMENT CLASSIFICATION
// 1 = High-demand mass market, 2 = Mid-demand, 3 = SUV/MUV, 4 = Luxury
// ============================================================================
const LUXURY_MAKES = [
  'mercedes', 'bmw', 'audi', 'jaguar', 'volvo', 'land-rover', 'landrover',
  'lexus', 'porsche', 'maserati', 'mini', 'bentley', 'ferrari',
  'lamborghini', 'rolls-royce',
];

// High-demand mass market models (key = `${make}-${model}`)
const SEGMENT_1_KEYS = new Set([
  'maruti-swift', 'maruti-dzire', 'maruti-baleno', 'maruti-wagonr', 'maruti-alto',
  'maruti-celerio', 'maruti-ignis', 'maruti-spresso', 'maruti-fronx',
  'hyundai-i10', 'hyundai-i20', 'hyundai-grandi10nios', 'hyundai-santro',
  'hyundai-creta', 'hyundai-venue', 'hyundai-exter',
  'tata-nexon', 'tata-punch', 'tata-tiago', 'tata-tigor', 'tata-altroz',
]);

// SUV / MUV models (key = `${make}-${model}`)
const SEGMENT_3_KEYS = new Set([
  'toyota-innova', 'toyota-fortuner', 'toyota-urban-cruiser', 'toyota-hyryder',
  'mahindra-scorpio', 'mahindra-thar', 'mahindra-xuv700', 'mahindra-xuv300',
  'mahindra-bolero', 'mahindra-marazzo', 'mahindra-xuv400',
  'kia-seltos', 'kia-carens', 'kia-carnival', 'kia-sonet',
  'tata-harrier', 'tata-safari',
  'mg-hector', 'mg-gloster', 'mg-astor',
  'hyundai-alcazar', 'hyundai-tucson',
  'maruti-ertiga', 'maruti-xl6', 'maruti-grandvitara', 'maruti-brezza',
  'maruti-jimny', 'maruti-invicto',
  'jeep-compass', 'jeep-meridian',
  'ford-ecosport', 'ford-endeavour',
  'isuzu-dmax', 'isuzu-mux', 'force-gurkha',
]);

const determineSegment = (make: string, model: string, bodyType: string): number => {
  const makeLower = (make || '').toLowerCase();
  const key = `${makeLower}-${(model || '').toLowerCase()}`;

  if (LUXURY_MAKES.includes(makeLower)) return 4;
  if (SEGMENT_3_KEYS.has(key)) return 3;
  if (SEGMENT_1_KEYS.has(key)) return 1;

  // Fallback by body type for unmapped SUV/MUVs
  const bt = (bodyType || '').toLowerCase();
  if (['suv', 'muv', 'mpv', 'crossover'].some(t => bt.includes(t))) return 3;

  // Fallback default: mid-demand
  return 2;
};

// ============================================================================
// STEP 3: AGE-BASED RESIDUAL VALUE TABLE (% of original ex-showroom price)
// rows = age 1..15, columns = segment 1..4
// ============================================================================
const RESIDUAL_TABLE: Record<number, [number, number, number, number]> = {
  1: [78, 75, 80, 72],
  2: [72, 68, 74, 65],
  3: [66, 62, 68, 58],
  4: [60, 56, 62, 52],
  5: [55, 50, 57, 46],
  6: [50, 45, 52, 41],
  7: [46, 40, 47, 36],
  8: [42, 36, 43, 32],
  9: [38, 32, 39, 28],
  10: [35, 29, 35, 25],
  11: [32, 26, 32, 22],
  12: [29, 23, 29, 19],
  13: [26, 20, 26, 16],
  14: [23, 18, 23, 14],
  15: [20, 16, 20, 12],
};

const getResidualPercentage = (age: number, segment: number): number => {
  if (age < 1) return 90; // <1 year old: near-new
  const clampedAge = Math.min(age, 15);
  const row = RESIDUAL_TABLE[clampedAge];
  return row[segment - 1];
};

// ============================================================================
// STEP 4: KILOMETERS ADJUSTMENT (segment-specific)
// ============================================================================
const getKmMultiplier = (kilometers: number, age: number, segment: number): number => {
  const effectiveAge = Math.max(age, 1);
  const expectedKm = 12000 * effectiveAge;
  const ratio = kilometers / expectedKm;

  // [<0.60, 0.60-0.80, 0.80-1.20, 1.20-1.50, >1.50]
  const table: Record<number, [number, number, number, number, number]> = {
    1: [1.10, 1.06, 1.00, 0.95, 0.90],
    2: [1.08, 1.04, 1.00, 0.94, 0.88],
    3: [1.09, 1.05, 1.00, 0.94, 0.89],
    4: [1.12, 1.08, 1.00, 0.93, 0.87],
  };
  const m = table[segment];

  if (ratio < 0.60) return m[0];
  if (ratio < 0.80) return m[1];
  if (ratio <= 1.20) return m[2];
  if (ratio <= 1.50) return m[3];
  return m[4];
};

const getKmBandLabel = (kilometers: number, age: number): string => {
  const effectiveAge = Math.max(age, 1);
  const expectedKm = 12000 * effectiveAge;
  const ratio = kilometers / expectedKm;
  if (ratio < 0.60) return "Very low usage (bonus)";
  if (ratio < 0.80) return "Below average usage (bonus)";
  if (ratio <= 1.20) return "Average usage (neutral)";
  if (ratio <= 1.50) return "Above average usage (penalty)";
  return "High usage (penalty)";
};

// ============================================================================
// STEP 5: OWNERS MULTIPLIER
// ============================================================================
const getOwnerMultiplier = (ownerNumber: number): number => {
  switch (ownerNumber) {
    case 1: return 1.00;
    case 2: return 0.95;
    case 3: return 0.90;
    default: return 0.85;
  }
};

// ============================================================================
// STEP 6: CONDITION MULTIPLIER (product of all relevant factors)
// ============================================================================
const getConditionMultiplier = (params: {
  serviceRecords: boolean;
  accidentHistory: boolean;
  hasPaintWork: boolean;
  hasDents: boolean;
  hasMechanicalIssues: boolean;
  insuranceType?: string;
}): number => {
  let m = 1.0;

  // Service records
  m *= params.serviceRecords ? 1.03 : 0.97;

  // Accident history (form provides a single boolean -> treat as structural/major)
  if (params.accidentHistory) m *= 0.85;

  // Paint / dents
  if (params.hasPaintWork && params.hasDents) m *= 0.93; // major
  else if (params.hasPaintWork || params.hasDents) m *= 0.97; // minor

  // Mechanical issues
  if (params.hasMechanicalIssues) m *= 0.95;

  // Insurance
  const ins = (params.insuranceType || '').toLowerCase();
  if (!ins || ins === 'none' || ins === 'expired') m *= 0.96;
  else if (ins.includes('third')) m *= 1.00;
  else m *= 1.02; // comprehensive / zero-dep

  return m;
};

// ============================================================================
// STEP 7: FUEL MULTIPLIER (with NCR diesel rule)
// ============================================================================
const NCR_CITIES = [
  'delhi', 'new-delhi', 'gurugram', 'gurgaon', 'noida', 'greater-noida',
  'ghaziabad', 'faridabad', 'sonipat', 'sonepat', 'bahadurgarh',
  'meerut', 'rohtak', 'panipat',
];

const isNCR = (city: string): boolean => {
  const c = (city || '').toLowerCase();
  return NCR_CITIES.some(n => c.includes(n));
};

const getFuelMultiplier = (fuelType: string, city: string, age: number): number => {
  const f = (fuelType || '').toLowerCase();

  if (f.includes('cng')) return 1.06;
  if (f.includes('electric') || f.includes('ev')) return 1.05;
  if (f.includes('hybrid')) return 1.05;
  if (f.includes('diesel')) {
    if (isNCR(city) && age > 10) return 0.85; // cannot be re-registered in NCR
    return 0.99;
  }
  return 1.00; // petrol
};

// ============================================================================
// STEP 8: LOCATION MULTIPLIER
// ============================================================================
const METRO_CITIES = [
  'mumbai', 'delhi', 'new-delhi', 'bangalore', 'bengaluru', 'chennai',
  'kolkata', 'hyderabad', 'pune', 'ahmedabad',
];
const TIER2_CITIES = [
  'jaipur', 'lucknow', 'indore', 'chandigarh', 'coimbatore', 'kochi',
  'guwahati', 'bhubaneswar', 'nagpur', 'vadodara', 'ludhiana', 'surat',
  'kanpur', 'agra', 'patna', 'bhopal', 'visakhapatnam', 'vijayawada',
  'ranchi', 'raipur', 'jodhpur', 'amritsar', 'jalandhar', 'gurugram',
  'gurgaon', 'noida', 'ghaziabad', 'faridabad',
];

const getLocationMultiplier = (city: string): number => {
  const c = (city || '').toLowerCase();
  if (METRO_CITIES.some(m => c.includes(m))) return 1.03;
  if (TIER2_CITIES.some(t => c.includes(t))) return 1.00;
  return 0.98;
};

// ============================================================================
// CONFIDENCE SCORE
// ============================================================================
const calculateConfidenceScore = (params: ValuationParams, hasPurchasePrice: boolean): number => {
  let score = 80;

  if (hasPurchasePrice) score += 5;
  if (params.serviceRecords) score += 4;
  const ins = (params.insuranceType || '').toLowerCase();
  if (ins && ins !== 'none' && ins !== 'expired' && !ins.includes('third')) score += 3;
  if (!params.accidentHistory) score += 3;

  if (!params.kilometers || params.kilometers <= 0) score -= 5;
  if (!params.ownerNumber || params.ownerNumber < 1) score -= 5;
  if (params.hasMechanicalIssues) score -= 10;

  return Math.min(Math.max(score, 60), 95);
};

// ============================================================================
// COMPARABLES
// ============================================================================
const generateComparables = (make: string, model: string, estimatedValue: number) => {
  return [
    {
      description: `${make} ${model} (similar age, lower kms)`,
      price: Math.round(estimatedValue * (1 + (Math.random() * 0.06 + 0.03))),
      difference: "Higher"
    },
    {
      description: `${make} ${model} (similar age, higher kms)`,
      price: Math.round(estimatedValue * (1 - (Math.random() * 0.05 + 0.02))),
      difference: "Lower"
    },
    {
      description: `${make} ${model} (certified pre-owned)`,
      price: Math.round(estimatedValue * (1 + (Math.random() * 0.06 + 0.06))),
      difference: "Premium"
    },
    {
      description: `${make} ${model} (newer model)`,
      price: Math.round(estimatedValue * (1 + (Math.random() * 0.08 + 0.12))),
      difference: "Higher"
    },
    {
      description: `${make} ${model} (older model)`,
      price: Math.round(estimatedValue * (1 - (Math.random() * 0.07 + 0.09))),
      difference: "Lower"
    }
  ];
};

// ============================================================================
// INSURANCE ESTIMATE
// ============================================================================
const calculateInsuranceEstimate = (value: number, fuelType: string, vehicleAge: number) => {
  const f = fuelType.toLowerCase();
  const fuelFactor = f.includes('diesel') ? 1.1 :
                     f.includes('cng') ? 1.15 :
                     f.includes('electric') ? 0.95 : 1.0;

  const ageFactor = vehicleAge <= 2 ? 1.0 :
                    vehicleAge <= 5 ? 0.9 :
                    vehicleAge <= 8 ? 0.85 : 0.8;

  return {
    min: Math.round(value * 0.025 * ageFactor * fuelFactor),
    max: Math.round(value * 0.04 * ageFactor * fuelFactor)
  };
};

// Round to nearest 1000
const roundToThousand = (value: number): number => Math.round(value / 1000) * 1000;

// ============================================================================
// MAIN VALUATION FUNCTION
// ============================================================================
export const calculateValuation = (params: ValuationParams): ValuationResult => {
  const age = Math.max(CURRENT_YEAR - params.year, 0);

  // STEP 1: Segment
  const segment = determineSegment(params.make, params.model, params.bodyType);

  // STEP 2: Original ex-showroom price (P0)
  const carKey = `${params.make.toLowerCase()}-${params.model.toLowerCase()}`;
  const tableValue = baseValues[carKey]; // in lakhs
  const fallbackLakhs = segment === 4 ? 55.0 : 11.5;
  const tablePrice = (tableValue ?? fallbackLakhs) * 100000;

  let originalValue: number;
  let hasPurchasePrice = false;
  if (params.purchasePrice && params.purchasePrice > 0) {
    // Use purchase price if plausible (within ±20% of table price when known)
    if (tableValue !== undefined) {
      const lower = tablePrice * 0.8;
      const upper = tablePrice * 1.2;
      originalValue = (params.purchasePrice >= lower && params.purchasePrice <= upper)
        ? params.purchasePrice
        : params.purchasePrice; // still honor user input, but cross-check happens via caps
    } else {
      originalValue = params.purchasePrice;
    }
    hasPurchasePrice = true;
  } else {
    originalValue = tablePrice;
  }

  // STEP 3: Age-based residual value
  const residualPct = getResidualPercentage(age, segment);
  let value = originalValue * (residualPct / 100);
  const valueAfterAge = value;
  const ageImpact = valueAfterAge - originalValue;

  // STEP 4: Kilometers adjustment
  const kmMult = getKmMultiplier(params.kilometers, age, segment);
  const beforeKm = value;
  value *= kmMult;
  const kilometersImpact = value - beforeKm;

  // STEP 5: Owners multiplier
  const ownerMult = getOwnerMultiplier(params.ownerNumber);
  const beforeOwner = value;
  value *= ownerMult;
  const ownerImpact = value - beforeOwner;

  // STEP 6: Condition multiplier
  const condMult = getConditionMultiplier({
    serviceRecords: params.serviceRecords,
    accidentHistory: params.accidentHistory,
    hasPaintWork: params.hasPaintWork,
    hasDents: params.hasDents,
    hasMechanicalIssues: params.hasMechanicalIssues,
    insuranceType: params.insuranceType,
  });
  const beforeCond = value;
  value *= condMult;
  const conditionImpact = value - beforeCond;

  // STEP 7: Fuel multiplier
  const fuelMult = getFuelMultiplier(params.fuelType, params.registrationCity, age);
  const beforeFuel = value;
  value *= fuelMult;
  const fuelImpact = value - beforeFuel;

  // STEP 8: Location multiplier
  const locMult = getLocationMultiplier(params.registrationCity);
  const beforeLoc = value;
  value *= locMult;
  const locationImpact = value - beforeLoc;

  // STEP 9: Caps
  const ABSOLUTE_MIN = 50000;
  const depreciationFloor = originalValue * 0.20;
  const maxCap = tablePrice * 0.80; // 80% of current-new price proxy

  value = Math.max(value, depreciationFloor);
  value = Math.max(value, ABSOLUTE_MIN);
  value = Math.min(value, maxCap);

  // Round to nearest thousand
  const estimatedValue = roundToThousand(value);

  // STEP 10: Range, confidence
  const min = roundToThousand(estimatedValue * 0.93);
  const max = roundToThousand(estimatedValue * 1.07);
  const confidenceScore = calculateConfidenceScore(params, hasPurchasePrice);

  // Market demand label by segment
  const marketDemand =
    segment === 1 ? "High" :
    segment === 3 ? "High" :
    segment === 4 ? "Premium" : "Average";

  const depreciationAmount = originalValue - estimatedValue;
  const depreciationPercentage = originalValue > 0
    ? Math.round(((originalValue - estimatedValue) / originalValue) * 1000) / 10
    : 0;

  const comparables = generateComparables(params.make, params.model, estimatedValue);
  const insuranceEstimate = calculateInsuranceEstimate(estimatedValue, params.fuelType, age);

  return {
    estimatedValue,
    valueRange: { min, max },
    originalValue,
    depreciation: depreciationAmount,
    depreciationPercentage,
    confidenceScore,
    marketDemand,
    segmentUsed: segment,
    valuationBreakdown: {
      baseValue: originalValue,
      ageImpact,
      kilometersImpact,
      conditionImpact,
      historyImpact: conditionImpact + ownerImpact,
      marketDemandImpact: fuelImpact,
      locationImpact,
    },
    multiplierBreakdown: {
      segment,
      age,
      ageResidualPct: residualPct,
      kmMultiplier: kmMult,
      kmBandLabel: getKmBandLabel(params.kilometers, age),
      ownerMultiplier: ownerMult,
      conditionMultiplier: condMult,
      fuelMultiplier: fuelMult,
      locationMultiplier: locMult,
      finalValue: estimatedValue,
    },
    comparables,
    insuranceEstimate,
  };
};
