<p align="center">
  <img src="./docs/hero-banner.svg" alt="CarPricePro – Used Car Valuation for India" width="100%" />
</p>

<p align="center">
  <strong>28 Brands · 278 Car Models · Instant Fair Price &amp; Free PDF Report</strong>
</p>

---

## What is CarPricePro?

Pricing a used car in India usually means guessing between inflated online listings and low dealer quotes.

**CarPricePro** gives buyers and sellers a clear, realistic resale value in under two minutes. Enter your car's details, mileage, condition, and city, and get a full breakdown of what the car is worth today. No account or registration is required.

---

## How It Works

<p align="center">
  <img src="./docs/valuation-journey.svg" alt="CarPricePro 3-Step Valuation Flow" width="100%" />
</p>

1. **Select your car** — Pick the brand, model, trim, variant, year, fuel type, transmission, and body style.
2. **Add usage and condition** — Share kilometers driven, original purchase price, number of owners, overall condition, and quick checks for service records, accidents, repainting, dents, or mechanical issues.
3. **Enter city and plate number** — Select your state and city, add your registration number (Standard, BH Series, Temporary, Defense, Diplomatic, or Vintage formats), insurance status, and any pending challans.

---

## What Your Report Includes

| Section | How It Helps |
| :--- | :--- |
| **Estimated Price & Range** | Shows your fair market value in rupees (`₹`) along with a realistic negotiation range valid for 5 days. |
| **Confidence Score** | Indicates how reliable the estimate is (`60%–95%`) based on the details and service history provided. |
| **Price Breakdown** | Explains how age, mileage, owner count, condition, fuel rules, and city demand adjust the value. |
| **Market Comparables** | Displays reference prices for similar cars with lower mileage, higher mileage, certified pre-owned, newer, and older models. |
| **PDF, Image & Print** | Download a clean PDF, save a PNG image, or print the report for buyer or dealer discussions. |
| **Dealer Offers & Expert Help** | Optional callback request (phone or email) or direct WhatsApp chat with a valuation specialist. |

---

## Factors Built for the Indian Market

- **Segment Depreciation** — Separate curves for high-demand hatchbacks, SUVs/MPVs, mid-size sedans, and luxury cars.
- **Mileage Benchmarking** — Compares driven distance against a `12,000 km/year` baseline to adjust for light or heavy use.
- **Condition & History** — Accounts for overall wear, service records, accident history, paintwork, dents, and active insurance.
- **Fuel & Regional Rules** — Reflects petrol, diesel, CNG, hybrid, and EV demand, including the **Delhi-NCR 10-year diesel rule**.
- **City Tier Pricing** — Adjusts valuation based on Metro, Tier-2, and regional demand.

---

## Pages Included

- **Home & Estimator** (`/`) — 3-step guided valuation form with Indian rupee formatting (`Lakhs` / `Crores`) and smart number-plate input.
- **All Brands** (`/brands`) — Directory of all 28 supported manufacturers.
- **Articles** (`/articles`) — Guides on selling, pre-purchase inspections, RC transfers, and financing, with search and category filters.
- **About & Contact** (`/about`, `/contact`) — Company story and direct contact form for **Keshav Sharma** (*Keshav Motors*, Ludhiana, Punjab).

---

<details>
<summary><strong>Technical Setup (For Developers)</strong></summary>

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Row Level Security, Edge Functions)
- **CMS**: Sanity CMS (`studio/`)

```sh
npm install
cp .env.example .env
npm run dev
```

```sh
npm test          # Run unit, validation, and security tests
npm run lint      # Run ESLint
npm run build     # Build production bundle
```

</details>

---

<p align="center">
  Created by <strong>Keshav Sharma</strong> · Powered by <strong>Keshav Motors</strong>
</p>
