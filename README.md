<p align="center">
  <img src="./docs/hero-banner.svg" alt="CarPricePro – Know Your Car's True Value in Seconds" width="100%" />
</p>

<p align="center">
  <strong>Instant, honest used car valuations built specifically for the Indian market — no sign-up required.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Brands%20Covered-28-FF5722?style=for-the-badge" alt="28 Brands Covered" />
  <img src="https://img.shields.io/badge/Car%20Models-278-FFA726?style=for-the-badge" alt="278 Car Models" />
  <img src="https://img.shields.io/badge/Valuation%20Time-Under%202%20Mins-0F0F0D?style=for-the-badge" alt="Under 2 Minutes" />
  <img src="https://img.shields.io/badge/Reports-Free%20PDF%20%26%20Image-16A34A?style=for-the-badge" alt="Free PDF and Image Reports" />
</p>

---

## Why CarPricePro?

Buying or selling a used car in India often feels like guesswork. Listings inflate asking prices, while quick quotes vary wildly from dealer to dealer.

**CarPricePro** removes the guesswork by turning real-world market factors—age, mileage, ownership history, condition, fuel rules, and city demand—into a clear, transparent valuation report in under two minutes.

---

## How It Works

<p align="center">
  <img src="./docs/valuation-journey.svg" alt="CarPricePro 3-Step Valuation Journey" width="100%" />
</p>

1. **Tell us about your car** — Pick your brand, model, trim, variant, year, fuel type, transmission, and body type.
2. **Share usage & condition** — Enter kilometers driven, purchase price, number of owners, overall condition, and quick yes/no checks for service records, accidents, repainting, dents, or mechanical issues.
3. **Add your city & plate** — Select your state and city, enter your registration plate (supports Standard, BH Series, Temporary, Defense, Diplomatic, and Vintage formats), insurance type, and pending challan status.

---

## What You Get in Your Valuation Report

| Feature | What It Means for You |
| :--- | :--- |
| **Fair Market Price & Range** | A realistic rupee (`₹`) estimate plus a negotiation-ready minimum-to-maximum price band, valid for 5 days. |
| **Confidence Score (`60%–95%`)** | Shows how accurate the estimate is based on the completeness of your car's details and service history. |
| **Transparent Price Breakdown** | See *exactly* how age, mileage, owner count, condition, fuel demand, and city location raise or lower your price. |
| **Comparable Market Bands** | Side-by-side price comparisons for lower-km, higher-km, certified pre-owned, newer, and older equivalents. |
| **One-Click Downloads** | Save your report as a **PDF**, download a shareable **PNG Image**, or **Print** it directly for dealer negotiations. |
| **Optional Dealer Offers & Expert Help** | Request verified dealer callbacks via phone or email, or message an automotive valuation expert directly on WhatsApp. |

---

## What Shapes Your Car's Resale Value?

CarPricePro mirrors how real buyers and dealers evaluate cars across India:

- **Car Segment & Brand Demand** — High-demand hatchbacks, SUVs/MPVs, mid-size sedans, and luxury vehicles each follow their own depreciation curve.
- **Age & Kilometers Driven** — Annual wear is benchmarked against `12,000 km/year` to reward gently driven cars and fairly adjust high-mileage vehicles.
- **Condition & History** — Complete service records, zero accidents, clean paint/bodywork, and active comprehensive insurance protect your resale value.
- **Fuel Type & Local Rules** — Includes India-specific adjustments such as CNG/EV/Hybrid demand and the **Delhi-NCR 10-year diesel rule**.
- **City Market Tier** — Reflects pricing differences across Metro cities, Tier-2 hubs, and regional markets.

---

## Explore the Platform

- **Instant Valuation Tool** (`/`) — 3-step guided estimator with live auto-formatting for Indian currency (`Lakhs` / `Crores`) and vehicle number plates.
- **All Brands Directory** (`/brands`) — Browse all **28** supported Indian and international car manufacturers.
- **The Journal** (`/articles`) — Practical guides on selling smart, pre-purchase inspections, RC transfers, and car financing, with search and topic filters.
- **About & Contact** (`/about`, `/contact`) — Learn about CarPricePro and reach founder **Keshav Sharma** (*Keshav Motors*, Ludhiana, Punjab).

---

<details>
<summary><strong>For Developers & Technical Setup (Click to expand)</strong></summary>

### Tech Stack
- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui
- **Backend & Storage**: Supabase (PostgreSQL, Row Level Security, Edge Functions)
- **Editorial CMS**: Sanity CMS (`studio/`)

### Run Locally
```sh
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env

# 3. Start local development server
npm run dev
```

### Quality & Verification Commands
```sh
npm test          # Run unit, validation, and security tests
npm run lint      # Check ESLint rules
npx tsc --noEmit  # Run TypeScript type check
npm run build     # Create production bundle
```

</details>

---

<p align="center">
  Built with care for Indian car owners by <strong>Keshav Sharma</strong> · Powered by <strong>Keshav Motors</strong>
</p>
