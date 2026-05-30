# Expand Car Database (Brands, Models, Trims, Variants)

The catalog currently has 20 brands, 162 models, 589 trims, and 890 variants — all wired through `src/utils/carData.ts`. This plan grows it on all three levels and keeps every dependent file in sync.

## What will change

### 1. New brands (`src/utils/carData.ts` → `carMakes`)
Add mainstream + luxury brands sold in India that are currently missing:
- **Lexus**, **Jaguar**, **Land Rover**, **Porsche**, **Mini**, **Maserati**, **Isuzu**, **Force Motors**

For each new brand, add a realistic lineup of models, trims, and variants (e.g. Lexus ES/NX/LX; Jaguar F-Pace/XF; Land Rover Defender/Range Rover Evoque/Velar; Porsche 911/Cayenne/Macan; Mini Cooper/Countryman; Isuzu D-Max/MU-X; Force Gurkha).

### 2. More models for existing brands (`carModels`)
Fill notable gaps with popular current + recent models, for example:
- Honda: Civic, City Hybrid
- Toyota: Corolla Altis, Yaris, Etios (legacy)
- Volkswagen: Tiguan R-Line, Golf GTI
- Renault: Captur, Lodgy (legacy)
- Nissan: Terrano, Sunny (legacy)
- Ford: Freestyle, Mustang
- Hyundai: Santro, Grand i10 Nios, Xcent (legacy)
- Maruti: Celerio, Eeco, Vitara Brezza (legacy naming)

### 3. Deeper trims & variants (`carTrims`, `carVariants`)
- Add missing variants for the 2 trims currently lacking them (`eC3` Live/Feel).
- Add additional fuel/transmission combinations (Petrol MT/AMT/CNG, Diesel MT/AT, Turbo, Hybrid, EV battery options) to existing high-volume models where realistic.
- Add a few higher/lower trim rungs where lineups are incomplete.

### 4. Brand logos (`src/pages/AllBrands.tsx` + `src/assets/logos/`)
- Generate transparent PNG logos for each new brand.
- Import them and add entries to `logoMap` so the `/brands` page and any logo lookups render correctly (falls back gracefully if missing).

### 5. Valuation accuracy (`src/utils/valuationCalculator.ts`)
- Add `baseValues` entries for the most important new models so estimates are sensible (luxury brands already fall back to the luxury default, but key models get explicit values).
- Confirm new luxury brands (Lexus, Jaguar, Land Rover, Porsche, Maserati) are covered by the existing `luxuryMakes` list; add any missing (e.g. Mini, Isuzu treated as non-luxury).

## Technical details
- All data follows the existing `id`/`makeId`/`modelId`/`trimId` slug conventions; ids stay unique and lowercase-hyphenated.
- Helper functions `getTrimsByModel` / `getVariantsByTrim` (bottom of `carData.ts`) need no changes — they read the arrays generically.
- Logos generated as transparent PNGs sized consistently with existing brand logos, imported as ES6 modules (no `lovable-assets` externalization).
- No database or schema changes — this is all static frontend catalog data.
- Build will be verified after edits.

## Out of scope
- No changes to the valuation algorithm logic itself, the 3-step form structure, or lead-gen flow.
