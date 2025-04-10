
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

// Calculate depreciation based on age
const calculateAgeDepreciation = (year: number): number => {
  const currentYear = new Date().getFullYear();
  const age = currentYear - year;
  
  if (age <= 1) return 0.20;  // 20% first year
  if (age <= 3) return 0.15 * (age - 1) + 0.20;  // 15% per year after first year, plus first year
  if (age <= 5) return 0.10 * (age - 3) + 0.50;  // 10% per year after 3rd year, plus first 3 years
  
  // After 5 years, 5% per year
  return Math.min(0.05 * (age - 5) + 0.70, 0.85);  // Maximum 85% depreciation
};

// Calculate kilometer adjustment factor
const calculateKmAdjustment = (kilometers: number, age: number): number => {
  // Average kilometers per year is around 15,000
  const averageKmPerYear = 15000;
  const expectedKm = averageKmPerYear * age;
  
  if (kilometers <= expectedKm) {
    return 1.0;  // No adjustment if within expected range
  } else {
    // Calculate excess km as a percentage of expected
    const excessPct = (kilometers - expectedKm) / expectedKm;
    return Math.max(0.8, 1.0 - (excessPct * 0.2));  // Maximum 20% reduction for high km
  }
};

// Calculate owner adjustment factor
const calculateOwnerAdjustment = (ownerNumber: number): number => {
  switch (ownerNumber) {
    case 1: return 1.0;       // No adjustment for first owner
    case 2: return 0.95;      // 5% reduction for second owner
    case 3: return 0.9;       // 10% reduction for third owner
    default: return 0.85;     // 15% reduction for 4+ owners
  }
};

// Calculate condition adjustment factor
const calculateConditionAdjustment = (condition: VehicleCondition): number => {
  switch (condition) {
    case 'excellent': return 1.05;   // 5% premium
    case 'good': return 1.0;         // No adjustment
    case 'fair': return 0.9;         // 10% reduction
    case 'poor': return 0.75;        // 25% reduction
    default: return 1.0;
  }
};

// Calculate history adjustment factor
const calculateHistoryAdjustment = (params: {
  accidentHistory: boolean,
  serviceRecords: boolean,
  hasMechanicalIssues: boolean,
  hasPaintWork: boolean,
  hasDents: boolean,
  challanPending: boolean
}): number => {
  let factor = 1.0;
  
  if (params.accidentHistory) factor -= 0.15;  // 15% reduction for accident history
  if (params.serviceRecords) factor += 0.05;   // 5% premium for service records
  if (params.hasMechanicalIssues) factor -= 0.1; // 10% reduction for mechanical issues
  if (params.hasPaintWork) factor -= 0.05;     // 5% reduction for paint work
  if (params.hasDents) factor -= 0.05;         // 5% reduction for dents/scratches
  if (params.challanPending) factor -= 0.03;   // 3% reduction for pending challans

  return Math.max(factor, 0.6);  // Minimum factor is 0.6 (40% max reduction)
};

// Calculate registration location adjustment
const calculateLocationAdjustment = (state: string, city: string): number => {
  // Metro cities generally have better resale value
  const metroCities = ['mumbai', 'delhi', 'bangalore', 'chennai', 'kolkata', 'hyderabad', 'pune', 'ahmedabad'];
  const isMetro = metroCities.some(metro => city.toLowerCase().includes(metro));
  
  // Metropolitan regions have better resale value
  const metroRegions = ['delhi', 'maharashtra', 'karnataka', 'tamil-nadu', 'telangana', 'gujarat'];
  const isMetroRegion = metroRegions.includes(state);
  
  if (isMetro) return 1.05;        // 5% premium for metro cities
  if (isMetroRegion) return 1.02;  // 2% premium for metro regions
  return 0.98;                     // 2% reduction for other regions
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

  return stateMatchesRegistration ? 1.0 : 0.97;  // 3% penalty for out-of-state registration
};

export const calculateValuation = (params: ValuationParams): ValuationResult => {
  // Get base value
  const carKey = `${params.make}-${params.model}`;
  const isLux = isLuxuryCar(params.make);
  let baseValue = baseValues[carKey] || getDefaultBaseValue(isLux);
  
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
  
  // Apply kilometer adjustment
  estimatedValue *= calculateKmAdjustment(params.kilometers, age);
  
  // Apply owner adjustment
  estimatedValue *= calculateOwnerAdjustment(params.ownerNumber);
  
  // Apply condition adjustment
  estimatedValue *= calculateConditionAdjustment(params.condition);
  
  // Apply history adjustments
  estimatedValue *= calculateHistoryAdjustment({
    accidentHistory: params.accidentHistory,
    serviceRecords: params.serviceRecords,
    hasMechanicalIssues: params.hasMechanicalIssues,
    hasPaintWork: params.hasPaintWork,
    hasDents: params.hasDents,
    challanPending: params.challanPending
  });
  
  // Apply location adjustments
  estimatedValue *= calculateLocationAdjustment(params.registrationState, params.registrationCity);
  
  // Apply cross-state registration adjustment if present
  // Example: Parse from registration like "PB 91 AA 1234"
  const regPrefix = params.registrationState.substring(0, 2).toUpperCase();
  estimatedValue *= calculateCrossStateAdjustment(regPrefix, params.registrationState);
  
  // Create value range (±5% from estimated value)
  const min = Math.round(estimatedValue * 0.95);
  const max = Math.round(estimatedValue * 1.05);
  
  return {
    estimatedValue: Math.round(estimatedValue),
    valueRange: { min, max },
    originalValue: originalValue,
    depreciation: depreciationAmount,
    depreciationPercentage: depreciationRate * 100
  };
};
