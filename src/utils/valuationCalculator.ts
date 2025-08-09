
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
};

// Default for models that are not in our baseline database
const getDefaultBaseValue = (isLuxury: boolean): number => {
  return isLuxury ? 55.0 : 11.5; // Updated default values: luxury: 55 lakhs, non-luxury: 11.5 lakhs
};

// Check if a car is considered luxury
const isLuxuryCar = (make: string): boolean => {
  const luxuryMakes = ['mercedes', 'bmw', 'audi', 'lexus', 'jaguar', 'land-rover', 'porsche', 'volvo', 'maserati', 'bentley', 'ferrari', 'lamborghini', 'rolls-royce'];
  return luxuryMakes.includes(make.toLowerCase());
};

// Calculate depreciation based on age using industry standards with more precision
// Implementing a hybrid approach combining straight-line and accelerated depreciation
const calculateAgeDepreciation = (year: number): number => {
  const currentYear = new Date().getFullYear();
  const age = currentYear - year;
  
  // Enhanced industry-standard depreciation curve based on real market data
  // Using accelerated depreciation in early years, then stabilizing
  if (age <= 1) return 0.22;  // 22% first year (industry standard)
  if (age <= 2) return 0.35;  // 35% by end of 2nd year (faster early depreciation)
  if (age <= 3) return 0.45;  // 45% by end of 3rd year
  if (age <= 4) return 0.53;  // 53% by end of 4th year
  if (age <= 5) return 0.60;  // 60% by end of 5th year
  
  // After 5 years, more gradual decrease (straight-line approach)
  return Math.min(0.60 + (0.04 * (age - 5)), 0.85);  // Maximum 85% depreciation
};

// Calculate kilometer adjustment factor with more precision based on expected mileage
const calculateKmAdjustment = (kilometers: number, age: number, isLuxury: boolean): number => {
  // Average kilometers per year varies by car segment
  const averageKmPerYear = isLuxury ? 10000 : 15000;
  const expectedKm = averageKmPerYear * age;
  
  // Per-kilometer penalty rates (more severe for luxury vehicles)
  const perKmPenaltyRate = isLuxury ? 0.25 / 10000 : 0.18 / 10000;
  
  if (kilometers <= expectedKm * 0.6) {
    // Well below average - premium for low kilometers
    return 1.10; // 10% premium for very low mileage
  } 
  else if (kilometers <= expectedKm * 0.8) {
    // Below average - moderate premium
    return 1.05; // 5% premium for low mileage
  }
  else if (kilometers <= expectedKm * 1.2) {
    // Around average range
    return 1.0;
  } 
  else {
    // Above average - penalty proportional to excess kilometers
    const excessKm = Math.max(0, kilometers - expectedKm);
    return Math.max(0.70, 1.0 - (excessKm * perKmPenaltyRate));
  }
};

// Calculate owner adjustment factor with better industry alignment
const calculateOwnerAdjustment = (ownerNumber: number, age: number): number => {
  // For newer cars, multiple ownership has higher impact
  const ageFactor = age <= 3 ? 1.0 : age <= 6 ? 0.85 : 0.7;
  
  switch (ownerNumber) {
    case 1: return 1.0;       // No adjustment for first owner
    case 2: return 1.0 - (0.08 * ageFactor);  // 5.6-8% reduction for second owner
    case 3: return 1.0 - (0.15 * ageFactor);  // 10.5-15% reduction for third owner
    default: return 1.0 - (0.22 * ageFactor); // 15.4-22% reduction for 4+ owners
  }
};

// Calculate condition adjustment factor with more precision
const calculateConditionAdjustment = (condition: VehicleCondition, age: number): number => {
  // Condition impact varies by vehicle age (newer cars more sensitive to condition)
  const ageFactor = Math.max(0.65, 1.0 - (age * 0.05));
  
  switch (condition) {
    case 'excellent': return 1.0 + (0.15 * ageFactor);  // Up to 15% premium (increased from 12%)
    case 'good': return 1.0 + (0.03 * ageFactor);       // Up to 3% premium
    case 'fair': return 1.0 - (0.18 * ageFactor);       // Up to 18% reduction (increased from 15%)
    case 'poor': return 1.0 - (0.35 * ageFactor);       // Up to 35% reduction (increased from 30%)
    default: return 1.0;
  }
};

// Calculate history adjustment factor with more detail and precision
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
  
  // Luxury cars are more sensitive to history issues
  const luxuryFactor = isLuxury ? 1.5 : 1.0; // Increased from 1.4
  
  if (params.accidentHistory) factor -= 0.20 * luxuryFactor;  // Increased penalty for accidents
  if (params.serviceRecords) factor += 0.12;                  // Increased premium for service records
  if (params.hasMechanicalIssues) factor -= 0.18 * luxuryFactor; // Increased penalty for mechanical issues
  if (params.hasPaintWork) factor -= 0.10 * luxuryFactor;     // Increased penalty for paint work
  if (params.hasDents) factor -= 0.08 * luxuryFactor;         // Increased penalty for dents
  if (params.challanPending) factor -= 0.045;                 // 4.5% reduction for pending challans
  if (params.hasInsurance) factor += 0.035;                   // 3.5% premium for having insurance

  return Math.max(factor, 0.50);  // Maximum 50% reduction (increased from 45%)
};

// Calculate registration location adjustment with more detailed categories
const calculateLocationAdjustment = (state: string, city: string): number => {
  const stateLower = state.toLowerCase();
  const cityLower = city.toLowerCase();
  
  // Tier-based city classification based on car market strength
  const tier1Cities = ['mumbai', 'delhi', 'bangalore', 'chennai', 'kolkata', 'hyderabad', 'pune', 'ahmedabad'];
  const tier2Cities = ['jaipur', 'lucknow', 'indore', 'chandigarh', 'coimbatore', 'kochi', 'guwahati', 'bhubaneswar', 'nagpur', 'vadodara', 'ludhiana', 'surat'];
  const tier3Cities = ['kanpur', 'agra', 'patna', 'bhopal', 'visakhapatnam', 'vijayawada', 'ranchi', 'srinagar', 'raipur', 'jodhpur', 'amritsar', 'jalandhar'];
  
  const isTier1 = tier1Cities.some(city => cityLower.includes(city));
  const isTier2 = tier2Cities.some(city => cityLower.includes(city));
  const isTier3 = tier3Cities.some(city => cityLower.includes(city));
  
  // High-demand regions with strong resale markets
  const highDemandRegions = ['delhi', 'maharashtra', 'karnataka', 'tamil-nadu', 'telangana', 'gujarat', 'haryana', 'punjab'];
  const moderateDemandRegions = ['kerala', 'west-bengal', 'uttar-pradesh', 'rajasthan', 'odisha', 'andhra-pradesh'];
  
  const isHighDemand = highDemandRegions.some(region => stateLower.includes(region));
  const isModerateRegion = moderateDemandRegions.some(region => stateLower.includes(region));
  
  // Combined adjustment factors
  if (isTier1) return 1.09;                // 9% premium for tier 1 cities
  if (isTier2 && isHighDemand) return 1.06; // 6% premium for tier 2 cities in high-demand regions
  if (isTier2) return 1.04;                // 4% premium for tier 2 cities in other regions
  if (isTier3 && isHighDemand) return 1.02; // 2% premium for tier 3 cities in high-demand regions 
  if (isHighDemand) return 1.03;           // 3% premium for other cities in high-demand regions
  if (isModerateRegion) return 1.0;        // No adjustment for moderate regions
  
  return 0.97;                             // 3% reduction for low-demand regions
};

// Calculate market demand score with current market trends
const calculateMarketDemand = (make: string, model: string, fuelType: string): number => {
  const makeLower = make.toLowerCase();
  const modelLower = model.toLowerCase();
  const fuelLower = fuelType.toLowerCase();
  
  // Updated high demand segments based on current market
  const highDemandMakes = ['maruti', 'hyundai', 'tata', 'mahindra', 'kia'];
  const highDemandModels = ['swift', 'baleno', 'creta', 'venue', 'nexon', 'brezza', 'seltos', 'xuv700', 'thar', 'punch', 'sonet'];
  const moderateDemandModels = ['city', 'verna', 'dzire', 'i20', 'kushaq', 'virtus', 'harrier', 'safari', 'magnite', 'kiger'];
  
  // Fuel type demand adjustments based on current market
  let fuelFactor = 1.0;
  if (fuelLower === 'petrol') fuelFactor = 1.04;
  else if (fuelLower === 'diesel') fuelFactor = 0.96;
  else if (fuelLower.includes('hybrid')) fuelFactor = 1.08;  // Increased from 1.06
  else if (fuelLower.includes('electric')) fuelFactor = 1.07;  // Increased from 1.05
  else if (fuelLower.includes('cng')) fuelFactor = 1.10; // Increased from 1.08
  
  let demandFactor = 1.0;
  
  // Brand demand adjustment
  if (highDemandMakes.includes(makeLower)) demandFactor += 0.06;  // Increased from 0.05
  
  // Model demand adjustment
  if (highDemandModels.includes(modelLower)) demandFactor += 0.08;  // Increased from 0.07
  else if (moderateDemandModels.includes(modelLower)) demandFactor += 0.04;
  
  // SUV/Crossover segment preference in current market
  const suvModels = ['creta', 'venue', 'nexon', 'brezza', 'seltos', 'xuv700', 'thar', 'safari', 'harrier', 'scorpio', 'hector', 'fortuner'];
  if (suvModels.some(suv => modelLower.includes(suv))) demandFactor += 0.03;  // Increased from 0.02
  
  return demandFactor * fuelFactor;
};

// Calculate confidence score for valuation with more factors
const calculateConfidenceScore = (params: ValuationParams, baseValueExists: boolean, hasPurchasePrice: boolean): number => {
  let score = 70; // Base score
  
  // Factors that increase confidence
  if (hasPurchasePrice) score += 20; // Having actual purchase price is the most reliable factor
  else if (baseValueExists) score += 15; // Known model in database
  if (params.serviceRecords) score += 5;
  if (params.condition === 'excellent' || params.condition === 'good') score += 6;
  if (params.ownerNumber === 1) score += 5;
  if (!params.accidentHistory) score += 5;
  if (!params.hasMechanicalIssues) score += 4;
  if (!params.hasDents && !params.hasPaintWork) score += 3;
  if (params.hasInsurance) score += 4; // Insurance factor
  if (!params.challanPending) score += 2;
  
  // Factors that decrease confidence
  if (params.kilometers > 100000) score -= 5; // High mileage reduces confidence
  if (params.hasMechanicalIssues) score -= 6;
  if (params.accidentHistory) score -= 7;
  if (params.hasDents || params.hasPaintWork) score -= 4;
  if (params.challanPending) score -= 3;
  if (params.ownerNumber > 2) score -= 4;
  
  return Math.min(Math.max(score, 60), 95); // Score between 60-95%
};

// Generate comparable vehicles with realistic market data
const generateComparables = (make: string, model: string, estimatedValue: number): Array<{description: string, price: number, difference: string}> => {
  // Create more realistic comparable vehicles with tighter price ranges
  const makeLower = make.toLowerCase();
  const modelLower = model.toLowerCase();
  
  // Check if it's a premium brand for different comparable logic
  const premiumMakes = ['mercedes', 'bmw', 'audi', 'lexus', 'jaguar', 'land-rover', 'porsche', 'volvo'];
  const isPremium = premiumMakes.includes(makeLower);
  
  // Determine if it's an SUV for segment-based comparables
  const suvModels = ['creta', 'venue', 'nexon', 'brezza', 'seltos', 'xuv700', 'thar', 'safari', 'harrier', 'scorpio', 'hector', 'fortuner'];
  const isSUV = suvModels.some(suv => modelLower.includes(suv));
  
  const comparables = [
    {
      description: `${make} ${model} (similar age, lower kms)`,
      price: Math.round(estimatedValue * (1 + (Math.random() * 0.06 + 0.03))),
      difference: "Higher"
    },
    {
      description: `${make} ${model} (similar age, higher kms)`,
      price: Math.round(estimatedValue * (1 - (Math.random() * 0.05 + 0.02))),
      difference: "Lower"
    }
  ];
  
  // Add certified pre-owned comparable
  comparables.push({
    description: `${make} ${model} (certified pre-owned)`,
    price: Math.round(estimatedValue * (1 + (Math.random() * 0.06 + 0.06))),
    difference: "Premium"
  });
  
  // Add model year variations
  comparables.push({
    description: `${make} ${model} (newer model)`,
    price: Math.round(estimatedValue * (1 + (Math.random() * 0.08 + 0.12))),
    difference: "Higher"
  });
  
  comparables.push({
    description: `${make} ${model} (older model)`,
    price: Math.round(estimatedValue * (1 - (Math.random() * 0.07 + 0.09))),
    difference: "Lower"
  });
  
  return comparables;
};

// Calculate the cross-state registration adjustment
const calculateCrossStateAdjustment = (registrationPrefix: string, currentState: string): number => {
  const regPrefix = registrationPrefix.toUpperCase();
  const stateLower = currentState.toLowerCase();
  
  // If registration is from different state than current location, apply penalty
  const stateMatchesRegistration = 
    (regPrefix === 'DL' && stateLower.includes('delhi')) ||
    (regPrefix === 'HR' && stateLower.includes('haryana')) ||
    (regPrefix === 'PB' && stateLower.includes('punjab')) ||
    (regPrefix === 'UP' && stateLower.includes('uttar')) ||
    (regPrefix === 'RJ' && stateLower.includes('rajasthan')) ||
    (regPrefix === 'MH' && stateLower.includes('maharashtra')) ||
    (regPrefix === 'KA' && stateLower.includes('karnataka')) ||
    (regPrefix === 'TN' && stateLower.includes('tamil')) ||
    (regPrefix === 'TS' && stateLower.includes('telangana')) ||
    (regPrefix === 'KL' && stateLower.includes('kerala')) ||
    (regPrefix === 'GJ' && stateLower.includes('gujarat')) ||
    (regPrefix === 'MP' && stateLower.includes('madhya')) ||
    (regPrefix === 'WB' && stateLower.includes('bengal')) ||
    (regPrefix === 'AP' && stateLower.includes('andhra'));

  return stateMatchesRegistration ? 1.0 : 0.955;  // 4.5% penalty for out-of-state registration
};

// Calculate purchase price deduction based on provided ranges
const calculatePurchasePriceDeduction = (purchasePrice: number): number => {
  const priceInLakhs = purchasePrice / 100000; // Convert to lakhs
  
  if (priceInLakhs <= 6) return 50000;
  if (priceInLakhs <= 12) return 100000;
  if (priceInLakhs <= 20) return 210000;
  if (priceInLakhs <= 30) return 399000;
  if (priceInLakhs <= 40) return 699000;
  if (priceInLakhs <= 60) return 899000;
  if (priceInLakhs <= 80) return 999000;
  if (priceInLakhs <= 100) return 1199000;
  if (priceInLakhs <= 500) return 1499000;
  if (priceInLakhs <= 1000) return 2499000;
  
  // Above ₹10 crore - proportional logic
  const excessLakhs = priceInLakhs - 1000;
  return 2499000 + (excessLakhs * 2000); // Proportional increase
};

// Calculate insurance value estimate with more precision
const calculateInsuranceEstimate = (value: number, fuelType: string, vehicleAge: number): {min: number, max: number} => {
  const fuelFactor = 
    fuelType.toLowerCase().includes('diesel') ? 1.1 :
    fuelType.toLowerCase().includes('cng') ? 1.15 :
    fuelType.toLowerCase().includes('electric') ? 0.95 : 1.0;
  
  // Age-based insurance rates (older cars have lower coverage costs)
  const ageFactor = vehicleAge <= 2 ? 1.0 :
                    vehicleAge <= 5 ? 0.9 :
                    vehicleAge <= 8 ? 0.85 : 0.8;
  
  // Industry standard insurance rate varies by vehicle age and type
  const basePctMin = 0.025 * ageFactor;
  const basePctMax = 0.04 * ageFactor;
  
  return {
    min: Math.round(value * basePctMin * fuelFactor),
    max: Math.round(value * basePctMax * fuelFactor)
  };
};


export const calculateValuation = (params: ValuationParams): ValuationResult => {
  // Calculate current year and age of the car
  const currentYear = new Date().getFullYear();
  const age = currentYear - params.year;
  
  // Use purchasePrice if provided, otherwise fall back to base values
  let originalValue: number;
  let baseValueExists = false;
  
  if (params.purchasePrice && params.purchasePrice > 0) {
    // Use the actual purchase price as the starting point
    originalValue = params.purchasePrice;
    baseValueExists = true; // Set to true since we have real data
  } else {
    // Fall back to estimated base values
    const carKey = `${params.make.toLowerCase()}-${params.model.toLowerCase()}`;
    const isLux = isLuxuryCar(params.make);
    const baseValue = baseValues[carKey] || getDefaultBaseValue(isLux);
    baseValueExists = carKey in baseValues;
    originalValue = baseValue * 100000;  // Convert lakhs to rupees
  }
  
  const isLux = isLuxuryCar(params.make);
  
  // Apply depreciation - using enhanced model
  const depreciationRate = calculateAgeDepreciation(params.year);
  const depreciationAmount = originalValue * depreciationRate;
  
  // Calculate value after depreciation (base for further adjustments)
  let estimatedValue = originalValue - depreciationAmount;
  const ageImpact = -depreciationAmount;
  
  // Apply kilometer adjustment with more precision (based on excess km penalty)
  const kmAdjustment = calculateKmAdjustment(params.kilometers, age, isLux);
  const kilometersImpact = (kmAdjustment - 1) * estimatedValue;
  estimatedValue *= kmAdjustment;
  
  // Apply owner adjustment
  const ownerAdjustment = calculateOwnerAdjustment(params.ownerNumber, age);
  estimatedValue *= ownerAdjustment;
  
  // Apply condition adjustment - stronger impact as per formula
  const conditionAdjustment = calculateConditionAdjustment(params.condition, age);
  const conditionImpact = (conditionAdjustment - 1) * estimatedValue;
  estimatedValue *= conditionAdjustment;
  
  // Apply history adjustments - stronger impact for issues
  const historyAdjustment = calculateHistoryAdjustment({
    accidentHistory: params.accidentHistory,
    serviceRecords: params.serviceRecords,
    hasMechanicalIssues: params.hasMechanicalIssues,
    hasPaintWork: params.hasPaintWork,
    hasDents: params.hasDents,
    challanPending: params.challanPending,
    hasInsurance: params.insuranceType !== 'none' && params.insuranceType !== ''
  }, isLux);
  const historyImpact = (historyAdjustment - 1) * estimatedValue;
  estimatedValue *= historyAdjustment;
  
  // Apply location adjustments
  const locationAdjustment = calculateLocationAdjustment(params.registrationState, params.registrationCity);
  const locationImpact = (locationAdjustment - 1) * estimatedValue;
  estimatedValue *= locationAdjustment;
  
  // Apply market demand adjustment (brand popularity, model demand)
  const marketDemandAdjustment = calculateMarketDemand(params.make, params.model, params.fuelType);
  const marketDemandImpact = (marketDemandAdjustment - 1) * estimatedValue;
  estimatedValue *= marketDemandAdjustment;
  
  // Apply cross-state registration adjustment if present
  const regPrefix = params.registrationState.substring(0, 2).toUpperCase();
  estimatedValue *= calculateCrossStateAdjustment(regPrefix, params.registrationState);
  
  // Apply purchase price deduction if purchase price is provided
  if (params.purchasePrice && params.purchasePrice > 0) {
    const deduction = calculatePurchasePriceDeduction(params.purchasePrice);
    estimatedValue = Math.max(estimatedValue - deduction, estimatedValue * 0.3); // Ensure minimum 30% of calculated value
  }
  
  // Calculate confidence score
  const hasPurchasePrice = !!(params.purchasePrice && params.purchasePrice > 0);
  const confidenceScore = calculateConfidenceScore(params, baseValueExists, hasPurchasePrice);
  
  // Calculate market demand category
  const marketDemand = marketDemandAdjustment > 1.05 ? "High" : 
                       marketDemandAdjustment >= 0.98 ? "Average" : "Below Average";
  
  // Create value range (more precise for high confidence, wider for low confidence)
  const rangeVariance = (100 - confidenceScore) / 100 * 0.07 + 0.03; // Between 3-10% based on confidence
  const min = Math.round(estimatedValue * (1 - rangeVariance));
  const max = Math.round(estimatedValue * (1 + rangeVariance));
  
  // Generate comparable vehicles
  const comparables = generateComparables(params.make, params.model, estimatedValue);
  
  // Calculate insurance estimate
  const insuranceEstimate = calculateInsuranceEstimate(estimatedValue, params.fuelType, age);
  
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
