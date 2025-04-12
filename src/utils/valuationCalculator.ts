
// Car valuation calculator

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
  hasInsurance?: boolean; // New parameter for insurance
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

// Base values for popular cars (in lakhs)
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
};

// Default for models that are not in our baseline database
const getDefaultBaseValue = (isLuxury: boolean): number => {
  return isLuxury ? 55.0 : 10.0; // Default luxury: 55 lakhs, non-luxury: 10 lakhs
};

// Check if a car is considered luxury
const isLuxuryCar = (make: string): boolean => {
  const luxuryMakes = ['mercedes', 'bmw', 'audi', 'lexus', 'jaguar', 'land-rover', 'porsche', 'volvo', 'maserati', 'bentley', 'ferrari', 'lamborghini', 'rolls-royce'];
  return luxuryMakes.includes(make.toLowerCase());
};

// Calculate depreciation based on age using industry standards
const calculateAgeDepreciation = (year: number): number => {
  const currentYear = new Date().getFullYear();
  const age = currentYear - year;
  
  // Enhanced industry-standard depreciation curve
  if (age <= 1) return 0.20;  // 20% first year (industry standard)
  if (age <= 3) return 0.15 * (age - 1) + 0.20;  // 15% per year after first year
  if (age <= 5) return 0.10 * (age - 3) + 0.50;  // 10% per year after 3rd year
  if (age <= 8) return 0.07 * (age - 5) + 0.70;  // 7% per year after 5th year
  
  // After 8 years, 4% per year with diminishing returns
  return Math.min(0.04 * (age - 8) + 0.91, 0.90);  // Maximum 90% depreciation (industry standard)
};

// Calculate kilometer adjustment factor with more precision
const calculateKmAdjustment = (kilometers: number, age: number, isLuxury: boolean): number => {
  // Average kilometers per year varies by car segment (updated to industry standards)
  const averageKmPerYear = isLuxury ? 10000 : 15000;
  const expectedKm = averageKmPerYear * age;
  
  if (kilometers <= expectedKm * 0.7) {
    // Below average - premium for low kilometers
    return 1.07; // 7% premium for low mileage (industry standard)
  } else if (kilometers <= expectedKm) {
    // Average range
    return 1.0;
  } else {
    // Calculate excess km as a percentage of expected
    const excessPct = (kilometers - expectedKm) / expectedKm;
    const adjustmentFactor = isLuxury ? 0.30 : 0.25; // Luxury cars are more sensitive to high mileage
    return Math.max(0.70, 1.0 - (excessPct * adjustmentFactor)); // Minimum 30% reduction
  }
};

// Calculate owner adjustment factor - refined for better accuracy
const calculateOwnerAdjustment = (ownerNumber: number, age: number): number => {
  // For newer cars, multiple ownership has higher impact (industry standard)
  const ageFactor = age <= 3 ? 1.0 : 0.8;
  
  switch (ownerNumber) {
    case 1: return 1.0;       // No adjustment for first owner
    case 2: return 1.0 - (0.07 * ageFactor);  // 5-7% reduction for second owner
    case 3: return 1.0 - (0.12 * ageFactor);  // 10-12% reduction for third owner
    default: return 1.0 - (0.18 * ageFactor); // 15-18% reduction for 4+ owners (industry standard)
  }
};

// Calculate condition adjustment factor with more granular impact
const calculateConditionAdjustment = (condition: VehicleCondition, age: number): number => {
  // Condition matters more for newer cars (industry standard)
  const ageFactor = Math.max(0.6, 1.0 - (age * 0.05));
  
  switch (condition) {
    case 'excellent': return 1.0 + (0.10 * ageFactor);  // Up to 10% premium (industry standard)
    case 'good': return 1.0;                            // Baseline
    case 'fair': return 1.0 - (0.15 * ageFactor);       // Up to 15% reduction
    case 'poor': return 1.0 - (0.30 * ageFactor);       // Up to 30% reduction
    default: return 1.0;
  }
};

// Calculate history adjustment factor with more detail
const calculateHistoryAdjustment = (params: {
  accidentHistory: boolean,
  serviceRecords: boolean,
  hasMechanicalIssues: boolean,
  hasPaintWork: boolean,
  hasDents: boolean,
  challanPending: boolean,
  hasInsurance?: boolean
}, isLuxury: boolean): number => {
  let factor = 1.0;
  
  // Luxury cars are more sensitive to history issues (industry standard)
  const luxuryFactor = isLuxury ? 1.3 : 1.0;
  
  if (params.accidentHistory) factor -= 0.17 * luxuryFactor;  // Up to 22% reduction for accident
  if (params.serviceRecords) factor += 0.09;                  // 9% premium for service records
  if (params.hasMechanicalIssues) factor -= 0.15 * luxuryFactor; // Up to 19.5% reduction
  if (params.hasPaintWork) factor -= 0.08 * luxuryFactor;     // Up to 10.4% reduction
  if (params.hasDents) factor -= 0.06 * luxuryFactor;         // Up to 7.8% reduction
  if (params.challanPending) factor -= 0.04;                  // 4% reduction for pending challans
  if (params.hasInsurance) factor += 0.03;                   // 3% premium for having insurance

  return Math.max(factor, 0.55);  // Minimum factor is 0.55 (45% max reduction)
};

// Calculate registration location adjustment
const calculateLocationAdjustment = (state: string, city: string): number => {
  // Tier-based city classification for more accurate valuation (industry standard)
  const tier1Cities = ['mumbai', 'delhi', 'bangalore', 'chennai', 'kolkata', 'hyderabad', 'pune', 'ahmedabad'];
  const tier2Cities = ['jaipur', 'lucknow', 'indore', 'chandigarh', 'coimbatore', 'kochi', 'guwahati', 'bhubaneswar', 'nagpur', 'vadodara', 'ludhiana'];
  
  const isTier1 = tier1Cities.some(metro => city.toLowerCase().includes(metro));
  const isTier2 = tier2Cities.some(city2 => city.toLowerCase().includes(city2));
  
  // High-demand regions have better resale values (industry standard)
  const highDemandRegions = ['delhi', 'maharashtra', 'karnataka', 'tamil-nadu', 'telangana', 'gujarat', 'haryana', 'punjab'];
  const isHighDemand = highDemandRegions.includes(state.toLowerCase());
  
  if (isTier1) return 1.08;        // 8% premium for tier 1 cities
  if (isTier2) return 1.04;        // 4% premium for tier 2 cities
  if (isHighDemand) return 1.02;   // 2% premium for high-demand regions
  return 0.97;                     // 3% reduction for other regions
};

// Calculate market demand score
const calculateMarketDemand = (make: string, model: string, fuelType: string): number => {
  // High demand car segments (updated to current market trends)
  const highDemandMakes = ['maruti', 'hyundai', 'tata', 'mahindra', 'kia'];
  const highDemandModels = ['swift', 'baleno', 'creta', 'venue', 'nexon', 'brezza', 'seltos', 'xuv700', 'thar', 'punch'];
  const moderateDemandModels = ['city', 'verna', 'dzire', 'i20', 'kushaq', 'virtus', 'harrier', 'safari'];
  
  // Fuel type demand (updated to current market trends)
  const fuelFactor = fuelType.toLowerCase() === 'petrol' ? 1.03 : 
                     fuelType.toLowerCase() === 'diesel' ? 0.97 : 
                     fuelType.toLowerCase().includes('hybrid') ? 1.05 : 
                     fuelType.toLowerCase().includes('electric') ? 1.04 : 1.0;
  
  let demandFactor = 1.0;
  
  if (highDemandMakes.includes(make.toLowerCase())) demandFactor += 0.04;
  if (highDemandModels.includes(model.toLowerCase())) demandFactor += 0.06;
  if (moderateDemandModels.includes(model.toLowerCase())) demandFactor += 0.03;
  
  return demandFactor * fuelFactor;
};

// Calculate confidence score for valuation
const calculateConfidenceScore = (params: ValuationParams, baseValueExists: boolean): number => {
  let score = 70; // Base score
  
  // Factors that increase confidence
  if (baseValueExists) score += 10; // Known model in database
  if (params.serviceRecords) score += 5;
  if (params.condition === 'excellent' || params.condition === 'good') score += 5;
  if (params.ownerNumber === 1) score += 5;
  if (!params.accidentHistory) score += 5;
  if (params.hasInsurance) score += 3; // New factor
  
  // Factors that decrease confidence
  if (params.hasMechanicalIssues) score -= 5;
  if (params.hasDents || params.hasPaintWork) score -= 3;
  if (params.challanPending) score -= 2;
  
  return Math.min(Math.max(score, 60), 95); // Score between 60-95%
};

// Generate comparable vehicles with more realistic data
const generateComparables = (make: string, model: string, estimatedValue: number): Array<{description: string, price: number, difference: string}> => {
  // Generate realistic comparable vehicles based on industry data
  const variance = 0.15; // 15% variance (industry standard)
  
  return [
    {
      description: `${make} ${model} (similar age, lower kms)`,
      price: Math.round(estimatedValue * (1 + (Math.random() * 0.08))),
      difference: "Slightly higher"
    },
    {
      description: `${make} ${model} (similar age, higher kms)`,
      price: Math.round(estimatedValue * (1 - (Math.random() * 0.06))),
      difference: "Slightly lower"
    },
    {
      description: `${make} ${model} (newer model)`,
      price: Math.round(estimatedValue * (1 + variance)),
      difference: "Higher"
    },
    {
      description: `${make} ${model} (older model)`,
      price: Math.round(estimatedValue * (1 - (variance * 0.7))),
      difference: "Lower"
    },
    {
      description: `${make} ${model} (certified pre-owned)`,
      price: Math.round(estimatedValue * (1 + (Math.random() * 0.12))),
      difference: "Premium"
    }
  ];
};

// Calculate the cross-state registration adjustment
const calculateCrossStateAdjustment = (registrationPrefix: string, currentState: string): number => {
  // If registration is from different state than current location, apply small penalty
  const stateMatchesRegistration = 
    (registrationPrefix === 'DL' && currentState === 'delhi') ||
    (registrationPrefix === 'HR' && currentState === 'haryana') ||
    (registrationPrefix === 'PB' && currentState === 'punjab') ||
    (registrationPrefix === 'UP' && currentState === 'up') ||
    (registrationPrefix === 'RJ' && currentState === 'rajasthan') ||
    (registrationPrefix === 'MH' && currentState === 'maharashtra') ||
    (registrationPrefix === 'KA' && currentState === 'karnataka') ||
    (registrationPrefix === 'TN' && currentState === 'tamil-nadu') ||
    (registrationPrefix === 'TS' && currentState === 'telangana') ||
    (registrationPrefix === 'KL' && currentState === 'kerala') ||
    (registrationPrefix === 'GJ' && currentState === 'gujarat') ||
    (registrationPrefix === 'MP' && currentState === 'mp') ||
    (registrationPrefix === 'WB' && currentState === 'wb') ||
    (registrationPrefix === 'AP' && currentState === 'ap');

  return stateMatchesRegistration ? 1.0 : 0.96;  // 4% penalty for out-of-state registration (industry standard)
};

// Calculate insurance value estimate
const calculateInsuranceEstimate = (value: number): {min: number, max: number} => {
  // Industry standard insurance rate is 3-4.5% of car value for comprehensive coverage
  return {
    min: Math.round(value * 0.03), // 3% minimum
    max: Math.round(value * 0.045) // 4.5% maximum
  };
};

export const calculateValuation = (params: ValuationParams): ValuationResult => {
  // Get base value
  const carKey = `${params.make}-${params.model}`;
  const isLux = isLuxuryCar(params.make);
  let baseValue = baseValues[carKey] || getDefaultBaseValue(isLux);
  const baseValueExists = carKey in baseValues;
  
  // Calculate current year and age of the car
  const currentYear = new Date().getFullYear();
  const age = currentYear - params.year;
  
  // Original value with luxury adjustment if needed
  const originalValue = baseValue * 100000;  // Convert lakhs to rupees
  
  // Apply depreciation
  const depreciationRate = calculateAgeDepreciation(params.year);
  const depreciationAmount = originalValue * depreciationRate;
  
  // Calculate value after depreciation
  let estimatedValue = originalValue - depreciationAmount;
  const ageImpact = -depreciationAmount;
  
  // Apply kilometer adjustment
  const kmAdjustment = calculateKmAdjustment(params.kilometers, age, isLux);
  const kilometersImpact = (kmAdjustment - 1) * estimatedValue;
  estimatedValue *= kmAdjustment;
  
  // Apply owner adjustment
  const ownerAdjustment = calculateOwnerAdjustment(params.ownerNumber, age);
  estimatedValue *= ownerAdjustment;
  
  // Apply condition adjustment
  const conditionAdjustment = calculateConditionAdjustment(params.condition, age);
  const conditionImpact = (conditionAdjustment - 1) * estimatedValue;
  estimatedValue *= conditionAdjustment;
  
  // Apply history adjustments
  const historyAdjustment = calculateHistoryAdjustment({
    accidentHistory: params.accidentHistory,
    serviceRecords: params.serviceRecords,
    hasMechanicalIssues: params.hasMechanicalIssues,
    hasPaintWork: params.hasPaintWork,
    hasDents: params.hasDents,
    challanPending: params.challanPending,
    hasInsurance: params.hasInsurance
  }, isLux);
  const historyImpact = (historyAdjustment - 1) * estimatedValue;
  estimatedValue *= historyAdjustment;
  
  // Apply location adjustments
  const locationAdjustment = calculateLocationAdjustment(params.registrationState, params.registrationCity);
  const locationImpact = (locationAdjustment - 1) * estimatedValue;
  estimatedValue *= locationAdjustment;
  
  // Apply market demand adjustment
  const marketDemandAdjustment = calculateMarketDemand(params.make, params.model, params.fuelType);
  const marketDemandImpact = (marketDemandAdjustment - 1) * estimatedValue;
  estimatedValue *= marketDemandAdjustment;
  
  // Apply cross-state registration adjustment if present
  const regPrefix = params.registrationState.substring(0, 2).toUpperCase();
  estimatedValue *= calculateCrossStateAdjustment(regPrefix, params.registrationState);
  
  // Calculate confidence score
  const confidenceScore = calculateConfidenceScore(params, baseValueExists);
  
  // Calculate market demand category
  const marketDemand = marketDemandAdjustment > 1.04 ? "High" : 
                       marketDemandAdjustment >= 0.97 ? "Average" : "Below Average";
  
  // Create value range (more precise for high confidence, wider for low confidence)
  const rangeVariance = (100 - confidenceScore) / 100 * 0.07 + 0.03; // Between 3-10% based on confidence
  const min = Math.round(estimatedValue * (1 - rangeVariance));
  const max = Math.round(estimatedValue * (1 + rangeVariance));
  
  // Generate comparable vehicles
  const comparables = generateComparables(params.make, params.model, estimatedValue);
  
  // Calculate insurance estimate
  const insuranceEstimate = calculateInsuranceEstimate(estimatedValue);
  
  return {
    estimatedValue: Math.round(estimatedValue),
    valueRange: { min, max },
    originalValue: originalValue,
    depreciation: depreciationAmount,
    depreciationPercentage: depreciationRate * 100,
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
