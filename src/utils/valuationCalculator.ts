
// Car valuation calculator - Industry Standard Mathematical Model
// Formula: V_final = V_base × M_city × M_fuel × M_demand × M_km × M_owner × M_condition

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
  valuationBreakdown?: {
    baseValue: number;
    ageImpact: number;
    kilometersImpact: number;
    conditionImpact: number;
    historyImpact: number;
    marketDemandImpact: number;
    locationImpact: number;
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

// Base values for popular cars (in lakhs) - fallback when no purchase price provided
const baseValues: Record<string, number> = {
  // Maruti
  "maruti-swift": 8.5,
  "maruti-baleno": 9.5,
  "maruti-dzire": 9.0,
  "maruti-brezza": 11.5,
  "maruti-ertiga": 12.5,
  
  // Hyundai
  "hyundai-i10": 7.0,
  "hyundai-i20": 9.5,
  "hyundai-venue": 10.5,
  "hyundai-creta": 17.0,
  "hyundai-verna": 12.0,
  
  // Tata
  "tata-tiago": 7.0,
  "tata-nexon": 12.0,
  "tata-harrier": 18.0,
  "tata-safari": 20.0,
  "tata-punch": 9.0,
  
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
  
  // Honda
  "honda-city": 13.0,
  "honda-amaze": 8.5,
  "honda-civic": 18.0,
  "honda-cr-v": 25.0,
  "honda-wr-v": 11.0,
  
  // Toyota
  "toyota-innova": 20.0,
  "toyota-fortuner": 35.0,
  "toyota-glanza": 9.0,
  "toyota-urban-cruiser": 11.0,
  "toyota-camry": 38.0,
  
  // Mahindra
  "mahindra-xuv700": 17.0,
  "mahindra-thar": 15.0,
  "mahindra-scorpio": 14.0,
  "mahindra-xuv300": 10.0,
  "mahindra-bolero": 9.0,
  
  // Kia
  "kia-seltos": 13.0,
  "kia-sonet": 9.5,
  "kia-carnival": 30.0,
  "kia-carens": 13.0,
  
  // MG
  "mg-hector": 15.0,
  "mg-astor": 12.0,
  "mg-zs-ev": 20.0,
  "mg-gloster": 35.0,

  // Additional mainstream models
  "maruti-celerio": 6.0,
  "maruti-eeco": 6.0,
  "hyundai-santro": 5.5,
  "hyundai-grandi10nios": 7.0,
  "honda-civic": 18.0,
  "honda-cityhybrid": 20.0,
  "toyota-corolla": 20.0,
  "ford-mustang": 75.0,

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

  // Isuzu
  "isuzu-dmax": 25.0,
  "isuzu-mux": 35.0,

  // Force Motors
  "force-gurkha": 18.0,
  "force-urbania": 25.0,
};

// Default for models not in database
const getDefaultBaseValue = (isLuxury: boolean): number => {
  return isLuxury ? 55.0 : 11.5;
};

// Check if a car is considered luxury
const isLuxuryCar = (make: string): boolean => {
  const luxuryMakes = ['mercedes', 'bmw', 'audi', 'lexus', 'jaguar', 'land-rover', 'porsche', 'volvo', 'maserati', 'bentley', 'ferrari', 'lamborghini', 'rolls-royce'];
  return luxuryMakes.includes(make.toLowerCase());
};

// ============================================================================
// STEP 1 & 2: EXPONENTIAL DEPRECIATION MODEL
// Formula: V_base = P0 × (1 - d)^t
// ============================================================================

/**
 * Get depreciation rate based on body type and luxury status
 * Industry standard rates:
 * - Hatchback/Sedan: 14% per year
 * - SUV/Crossover: 13% per year
 * - Luxury vehicles: 18% per year
 */
const getDepreciationRate = (bodyType: string, isLuxury: boolean): number => {
  if (isLuxury) return 0.18;
  
  const bodyTypeLower = bodyType.toLowerCase();
  const suvTypes = ['suv', 'crossover', 'muv', 'mpv'];
  
  if (suvTypes.some(type => bodyTypeLower.includes(type))) {
    return 0.13;
  }
  
  // Hatchback, Sedan, and others
  return 0.14;
};

/**
 * Calculate base value after exponential depreciation
 * V_base = P0 × (1 - d)^t
 */
const calculateExponentialDepreciation = (
  originalPrice: number,
  age: number,
  bodyType: string,
  isLuxury: boolean
): { depreciatedValue: number; depreciationRate: number; depreciationAmount: number } => {
  const d = getDepreciationRate(bodyType, isLuxury);
  const depreciatedValue = originalPrice * Math.pow(1 - d, age);
  const depreciationAmount = originalPrice - depreciatedValue;
  
  return {
    depreciatedValue,
    depreciationRate: d,
    depreciationAmount
  };
};

// ============================================================================
// STEP 3: KILOMETER ADJUSTMENT (M_km)
// KM_expected = 12000 × t
// R = KM_actual / KM_expected
// ============================================================================

const calculateKmMultiplier = (kilometers: number, age: number): number => {
  // Use minimum age of 1 to avoid division by zero for new cars
  const effectiveAge = Math.max(age, 1);
  const expectedKm = 12000 * effectiveAge;
  const R = kilometers / expectedKm;
  
  if (R <= 0.70) return 1.05;        // Low mileage premium
  if (R <= 1.20) return 1.00;        // Normal range
  if (R <= 1.60) return 0.93;        // Above average penalty
  return 0.85;                        // High mileage penalty
};

// ============================================================================
// STEP 4: OWNER ADJUSTMENT (M_owner)
// Fixed multipliers based on ownership number
// ============================================================================

const calculateOwnerMultiplier = (ownerNumber: number): number => {
  switch (ownerNumber) {
    case 1: return 1.00;   // First owner - no adjustment
    case 2: return 0.92;   // Second owner - 8% reduction
    case 3: return 0.85;   // Third owner - 15% reduction
    default: return 0.75;  // 4+ owners - 25% reduction
  }
};

// ============================================================================
// STEP 5: CONDITION ADJUSTMENT (M_condition = M_accident × M_service × M_insurance)
// ============================================================================

/**
 * Calculate accident multiplier
 * - None: 1.00
 * - Minor (paint/dents only): 0.93
 * - Major (accident history): 0.80
 */
const calculateAccidentMultiplier = (
  accidentHistory: boolean,
  hasPaintWork: boolean,
  hasDents: boolean
): number => {
  if (accidentHistory) return 0.80;  // Major accident
  if (hasPaintWork || hasDents) return 0.93;  // Minor cosmetic issues
  return 1.00;  // No issues
};

/**
 * Calculate service multiplier
 * - Regular (has records): 1.03
 * - Partial (no records, no issues): 1.00
 * - Unknown (mechanical issues): 0.97
 */
const calculateServiceMultiplier = (
  serviceRecords: boolean,
  hasMechanicalIssues: boolean
): number => {
  if (hasMechanicalIssues) return 0.97;  // Mechanical issues present
  if (serviceRecords) return 1.03;        // Regular service with records
  return 1.00;                            // Partial - no records but no issues
};

/**
 * Calculate insurance multiplier
 * - Active comprehensive/zero-dep: 1.02
 * - Third-party only: 1.00
 * - Expired/None: 0.96
 */
const calculateInsuranceMultiplier = (insuranceType?: string): number => {
  if (!insuranceType || insuranceType === 'none' || insuranceType === '') {
    return 0.96;  // No insurance or expired
  }
  if (insuranceType === 'third-party') {
    return 1.00;  // Third-party only
  }
  return 1.02;    // Comprehensive or zero-dep
};

/**
 * Combined condition multiplier
 * M_condition = M_accident × M_service × M_insurance
 */
const calculateConditionMultiplier = (params: {
  accidentHistory: boolean;
  hasPaintWork: boolean;
  hasDents: boolean;
  serviceRecords: boolean;
  hasMechanicalIssues: boolean;
  insuranceType?: string;
}): number => {
  const M_accident = calculateAccidentMultiplier(
    params.accidentHistory,
    params.hasPaintWork,
    params.hasDents
  );
  const M_service = calculateServiceMultiplier(
    params.serviceRecords,
    params.hasMechanicalIssues
  );
  const M_insurance = calculateInsuranceMultiplier(params.insuranceType);
  
  return M_accident * M_service * M_insurance;
};

// ============================================================================
// STEP 6: MARKET MULTIPLIERS (M_city, M_fuel, M_demand)
// ============================================================================

/**
 * City tier multiplier
 * Metro: 1.05, Tier2: 1.00, Rural: 0.95
 */
const calculateCityMultiplier = (state: string, city: string): number => {
  const cityLower = city.toLowerCase();
  
  // Metro cities (Tier 1)
  const metroCities = ['mumbai', 'delhi', 'bangalore', 'chennai', 'kolkata', 'hyderabad', 'pune', 'ahmedabad'];
  
  // Tier 2 cities
  const tier2Cities = [
    'jaipur', 'lucknow', 'indore', 'chandigarh', 'coimbatore', 'kochi', 'guwahati', 
    'bhubaneswar', 'nagpur', 'vadodara', 'ludhiana', 'surat', 'kanpur', 'agra', 
    'patna', 'bhopal', 'visakhapatnam', 'vijayawada', 'ranchi', 'srinagar', 
    'raipur', 'jodhpur', 'amritsar', 'jalandhar'
  ];
  
  if (metroCities.some(metro => cityLower.includes(metro))) {
    return 1.05;  // Metro premium
  }
  
  if (tier2Cities.some(t2 => cityLower.includes(t2))) {
    return 1.00;  // Tier 2 - neutral
  }
  
  return 0.95;    // Rural/smaller cities
};

/**
 * Fuel type multiplier
 * Petrol: 1.00, Diesel: 0.97, CNG: 1.06, EV: 1.05, Hybrid: 1.05
 */
const calculateFuelMultiplier = (fuelType: string): number => {
  const fuelLower = fuelType.toLowerCase();
  
  if (fuelLower.includes('cng')) return 1.06;
  if (fuelLower.includes('electric') || fuelLower.includes('ev')) return 1.05;
  if (fuelLower.includes('hybrid')) return 1.05;
  if (fuelLower.includes('diesel')) return 0.97;
  
  return 1.00;  // Petrol (default)
};

/**
 * Market demand multiplier based on brand and model popularity
 * High: 1.07, Normal: 1.00, Low: 0.93
 */
const calculateDemandMultiplier = (make: string, model: string): number => {
  const makeLower = make.toLowerCase();
  const modelLower = model.toLowerCase();
  
  // High demand brands
  const highDemandMakes = ['maruti', 'hyundai', 'tata', 'mahindra', 'kia'];
  
  // High demand models
  const highDemandModels = [
    'swift', 'baleno', 'creta', 'venue', 'nexon', 'brezza', 'seltos', 
    'xuv700', 'thar', 'punch', 'sonet', 'city', 'fortuner'
  ];
  
  // Low demand models (older/discontinued)
  const lowDemandModels = ['figo', 'aspire', 'etios', 'bolt', 'zest'];
  
  if (lowDemandModels.some(m => modelLower.includes(m))) {
    return 0.93;  // Low demand
  }
  
  if (highDemandMakes.includes(makeLower) || highDemandModels.some(m => modelLower.includes(m))) {
    return 1.07;  // High demand
  }
  
  return 1.00;  // Normal demand
};

// ============================================================================
// CONFIDENCE SCORE (kept for display purposes)
// ============================================================================

const calculateConfidenceScore = (params: ValuationParams, baseValueExists: boolean, hasPurchasePrice: boolean): number => {
  let score = 70;
  
  if (hasPurchasePrice) score += 20;
  else if (baseValueExists) score += 15;
  if (params.serviceRecords) score += 5;
  if (params.condition === 'excellent' || params.condition === 'good') score += 6;
  if (params.ownerNumber === 1) score += 5;
  if (!params.accidentHistory) score += 5;
  if (!params.hasMechanicalIssues) score += 4;
  if (!params.hasDents && !params.hasPaintWork) score += 3;
  if (params.insuranceType && params.insuranceType !== 'none') score += 4;
  if (!params.challanPending) score += 2;
  
  if (params.kilometers > 100000) score -= 5;
  if (params.hasMechanicalIssues) score -= 6;
  if (params.accidentHistory) score -= 7;
  if (params.hasDents || params.hasPaintWork) score -= 4;
  if (params.challanPending) score -= 3;
  if (params.ownerNumber > 2) score -= 4;
  
  return Math.min(Math.max(score, 60), 95);
};

// ============================================================================
// COMPARABLES GENERATION
// ============================================================================

const generateComparables = (make: string, model: string, estimatedValue: number): Array<{description: string, price: number, difference: string}> => {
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

const calculateInsuranceEstimate = (value: number, fuelType: string, vehicleAge: number): {min: number, max: number} => {
  const fuelFactor = 
    fuelType.toLowerCase().includes('diesel') ? 1.1 :
    fuelType.toLowerCase().includes('cng') ? 1.15 :
    fuelType.toLowerCase().includes('electric') ? 0.95 : 1.0;
  
  const ageFactor = vehicleAge <= 2 ? 1.0 :
                    vehicleAge <= 5 ? 0.9 :
                    vehicleAge <= 8 ? 0.85 : 0.8;
  
  const basePctMin = 0.025 * ageFactor;
  const basePctMax = 0.04 * ageFactor;
  
  return {
    min: Math.round(value * basePctMin * fuelFactor),
    max: Math.round(value * basePctMax * fuelFactor)
  };
};

// ============================================================================
// MAIN VALUATION FUNCTION
// V_final = V_base × M_city × M_fuel × M_demand × M_km × M_owner × M_condition
// Price Range: Low = V_final × 0.93, High = V_final × 1.07
// ============================================================================

export const calculateValuation = (params: ValuationParams): ValuationResult => {
  const currentYear = new Date().getFullYear();
  const age = currentYear - params.year;
  const isLux = isLuxuryCar(params.make);
  
  // Determine original value (P0)
  let originalValue: number;
  let baseValueExists = false;
  
  if (params.purchasePrice && params.purchasePrice > 0) {
    originalValue = params.purchasePrice;
    baseValueExists = true;
  } else {
    const carKey = `${params.make.toLowerCase()}-${params.model.toLowerCase()}`;
    const baseValue = baseValues[carKey] || getDefaultBaseValue(isLux);
    baseValueExists = carKey in baseValues;
    originalValue = baseValue * 100000;
  }
  
  // STEP 1: Calculate V_base using exponential depreciation
  const depreciation = calculateExponentialDepreciation(originalValue, age, params.bodyType, isLux);
  let estimatedValue = depreciation.depreciatedValue;
  const ageImpact = -depreciation.depreciationAmount;
  
  // Store value before each adjustment for breakdown
  const valueAfterDepreciation = estimatedValue;
  
  // STEP 2: Apply Market Multipliers (M_city × M_fuel × M_demand)
  const M_city = calculateCityMultiplier(params.registrationState, params.registrationCity);
  const M_fuel = calculateFuelMultiplier(params.fuelType);
  const M_demand = calculateDemandMultiplier(params.make, params.model);
  
  const marketMultiplier = M_city * M_fuel * M_demand;
  const marketDemandImpact = (marketMultiplier - 1) * estimatedValue;
  estimatedValue *= marketMultiplier;
  
  const locationImpact = (M_city - 1) * valueAfterDepreciation;
  
  // STEP 3: Apply Kilometer Adjustment (M_km)
  const M_km = calculateKmMultiplier(params.kilometers, age);
  const kilometersImpact = (M_km - 1) * estimatedValue;
  estimatedValue *= M_km;
  
  // STEP 4: Apply Owner Adjustment (M_owner)
  const M_owner = calculateOwnerMultiplier(params.ownerNumber);
  estimatedValue *= M_owner;
  
  // STEP 5: Apply Condition Adjustment (M_condition = M_accident × M_service × M_insurance)
  const M_condition = calculateConditionMultiplier({
    accidentHistory: params.accidentHistory,
    hasPaintWork: params.hasPaintWork,
    hasDents: params.hasDents,
    serviceRecords: params.serviceRecords,
    hasMechanicalIssues: params.hasMechanicalIssues,
    insuranceType: params.insuranceType
  });
  
  const valueBeforeCondition = estimatedValue;
  estimatedValue *= M_condition;
  
  const conditionImpact = estimatedValue - valueBeforeCondition;
  const historyImpact = conditionImpact; // Combined for breakdown
  
  // Calculate confidence score
  const hasPurchasePrice = !!(params.purchasePrice && params.purchasePrice > 0);
  const confidenceScore = calculateConfidenceScore(params, baseValueExists, hasPurchasePrice);
  
  // Determine market demand category
  const marketDemand = M_demand > 1.03 ? "High" : 
                       M_demand >= 0.97 ? "Average" : "Below Average";
  
  // STEP 7: Calculate fixed price range (±7%)
  const min = Math.round(estimatedValue * 0.93);
  const max = Math.round(estimatedValue * 1.07);
  
  // Generate comparables
  const comparables = generateComparables(params.make, params.model, estimatedValue);
  
  // Calculate insurance estimate
  const insuranceEstimate = calculateInsuranceEstimate(estimatedValue, params.fuelType, age);
  
  // Calculate depreciation percentage
  const depreciationPercentage = ((originalValue - estimatedValue) / originalValue) * 100;
  
  return {
    estimatedValue: Math.round(estimatedValue),
    valueRange: { min, max },
    originalValue: originalValue,
    depreciation: depreciation.depreciationAmount,
    depreciationPercentage: Math.round(depreciationPercentage * 10) / 10,
    confidenceScore,
    marketDemand,
    valuationBreakdown: {
      baseValue: originalValue,
      ageImpact,
      kilometersImpact,
      conditionImpact,
      historyImpact,
      marketDemandImpact,
      locationImpact
    },
    comparables,
    insuranceEstimate
  };
};
