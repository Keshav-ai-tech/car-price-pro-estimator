
# Plan: Implement Industry-Standard Car Valuation Algorithm

## Overview
Refactor the car valuation calculator to use the industry-standard mathematical model you provided, featuring exponential depreciation, standardized multipliers, and cleaner formula structure.

## Current vs. Proposed Approach Comparison

| Aspect | Current Implementation | Proposed Industry Standard |
|--------|----------------------|---------------------------|
| **Depreciation** | Step-wise (22%, 35%, 45%, 60%...) | Exponential: V = P0 x (1-d)^t |
| **Depreciation Rates** | Single rate, age-based lookup | Segment-based: Hatch 14%, SUV 13%, Luxury 18% |
| **Expected KM/Year** | 15k normal, 10k luxury | 12,000 km standard for all |
| **KM Multipliers** | Gradient calculation | Fixed bands: 1.05, 1.00, 0.93, 0.85 |
| **Owner Adjustment** | Age-weighted complex formula | Fixed: 1.00, 0.92, 0.85, 0.75 |
| **Condition** | Single combined factor | Split: Accident x Service x Insurance |
| **Price Range** | Confidence-based (3-10%) | Fixed: Low 0.93, High 1.07 (±7%) |

## Implementation Steps

### Step 1: Update Depreciation Model
Replace the step-wise depreciation with exponential depreciation formula:

```text
V_base = P0 x (1 - d)^t

Where:
- P0 = Purchase price (ex-showroom)
- d = Yearly depreciation rate by segment
- t = Car age in years
```

**Segment-based depreciation rates:**
- Hatchback/Sedan: d = 0.14 (14% per year)
- SUV/Crossover: d = 0.13 (13% per year)
- Luxury vehicles: d = 0.18 (18% per year)

### Step 2: Add Body Type Detection for Depreciation
Create a function to determine body type category and apply the correct depreciation rate based on the `bodyType` parameter already collected in the form.

### Step 3: Simplify Kilometer Adjustment
Replace the complex gradient calculation with the clean ratio-based multipliers:

```text
KM_expected = 12000 x t
R = KM_actual / KM_expected

Multipliers:
- R <= 0.70  =>  M_km = 1.05  (5% premium)
- 0.70 < R <= 1.20  =>  M_km = 1.00  (normal)
- 1.20 < R <= 1.60  =>  M_km = 0.93  (7% penalty)
- R > 1.60  =>  M_km = 0.85  (15% penalty)
```

### Step 4: Simplify Owner Adjustment
Replace the age-weighted formula with fixed multipliers:

```text
M_owner:
- 1st owner: 1.00
- 2nd owner: 0.92 (8% reduction)
- 3rd owner: 0.85 (15% reduction)
- 4+ owners: 0.75 (25% reduction)
```

### Step 5: Restructure Condition Multiplier
Split into three separate components:

```text
M_condition = M_accident x M_service x M_insurance

M_accident:
- None: 1.00
- Minor (paint/dents): 0.93
- Major (accident history): 0.80

M_service:
- Regular (has records): 1.03
- Partial (no records, no issues): 1.00
- Unknown (mechanical issues): 0.97

M_insurance:
- Active comprehensive/zero-dep: 1.02
- Third-party only: 1.00
- Expired/None: 0.96
```

### Step 6: Retain Market Multipliers
Keep the existing market multipliers but align with proposed structure:

```text
V_market = V_base x M_city x M_fuel x M_demand

M_city: Metro 1.05, Tier2 1.00, Rural 0.95
M_fuel: Petrol 1.00, Diesel 0.97, CNG 1.06, EV 1.05, Hybrid 1.05
M_demand: High 1.07, Normal 1.00, Low 0.93
```

### Step 7: Standardize Price Range
Replace confidence-based range with fixed industry standard:

```text
Low = V_final x 0.93  (7% below)
High = V_final x 1.07  (7% above)
```

### Step 8: Final Formula Implementation
The complete calculation flow:

```text
+------------------+
|   Purchase Price |  (P0)
+--------+---------+
         |
         v
+------------------+
| Exponential      |  V_base = P0 x (1-d)^t
| Depreciation     |  (d based on body type)
+--------+---------+
         |
         v
+------------------+
| Market           |  x M_city x M_fuel x M_demand
| Multipliers      |
+--------+---------+
         |
         v
+------------------+
| Usage            |  x M_km (based on ratio R)
| Adjustment       |
+--------+---------+
         |
         v
+------------------+
| Owner            |  x M_owner (1.00/0.92/0.85/0.75)
| Adjustment       |
+--------+---------+
         |
         v
+------------------+
| Condition        |  x M_accident x M_service x M_insurance
| Adjustment       |
+--------+---------+
         |
         v
+------------------+
|   V_final        |
+--------+---------+
         |
    +----+----+
    |         |
    v         v
  Low       High
(x0.93)    (x1.07)
```

## Technical Details

### Files to Modify
1. **src/utils/valuationCalculator.ts** - Complete refactor of calculation logic

### Key Function Changes

**New: `getDepreciationRate(bodyType, isLuxury)`**
- Returns appropriate depreciation rate based on vehicle segment

**Refactor: `calculateAgeDepreciation()`**
- Change from step-wise to exponential model
- Accept bodyType and isLuxury parameters

**Refactor: `calculateKmAdjustment()`**
- Simplify to 4 fixed multiplier bands
- Use 12,000 km/year as standard

**Refactor: `calculateOwnerAdjustment()`**
- Remove age-weighting
- Use fixed multipliers

**Refactor: `calculateConditionAdjustment()`**
- Split into M_accident, M_service, M_insurance
- Combine into single M_condition

**Refactor: `calculateLocationAdjustment()`**
- Simplify to 3 tiers: Metro 1.05, Tier2 1.00, Rural 0.95

**Update: `calculateValuation()`**
- Apply all multipliers in correct order
- Use fixed 7% range for output

### Values Preserved
- Purchase price as base value (when provided)
- Base values lookup for models (when no purchase price)
- Comparables generation
- Insurance estimate calculation
- Confidence score (kept for internal use/display)
- Valuation breakdown for transparency

### Backward Compatibility
- All existing form inputs continue to work
- ValuationResult interface remains compatible
- Database saving continues as-is
