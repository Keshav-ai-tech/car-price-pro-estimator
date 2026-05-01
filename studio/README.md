# CarPricePro Sanity Studio

Hosted CMS for editing articles on CarPricePro.

## One-time setup (on your machine)

```bash
cd studio
npm install
npx sanity login          # log in with the same account that owns project qbly955y
```

## Run locally

```bash
npm run dev
# opens http://localhost:3333
```

## Deploy a hosted Studio (free, on sanity.studio)

```bash
npm run deploy
# pick a hostname, e.g. carpricepro
# → your Studio is live at https://carpricepro.sanity.studio
```

That hosted URL is your CMS — log in from any browser, create/edit articles, hit Publish, and they appear on the site within seconds (CDN cache).

## Notes

- Project ID `qbly955y`, dataset `production` — already wired to the live site.
- Schema lives in `studio/schemas/`. Edit + redeploy with `npm run deploy`.
- Do NOT also deploy the schema via the Lovable agent's `deploy_schema` tool once this local Studio exists — keep schema changes here and deploy with the CLI to avoid drift.
