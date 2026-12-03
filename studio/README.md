# CarPricePro Sanity Studio

Hosted CMS for editing articles on CarPricePro.

## One-time setup (on your machine)

```bash
cd studio
npm install
npx sanity login          # log in with the account that owns your Sanity project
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

- Configured via `sanity.config.ts` (`production` dataset) — already wired to the live site.
- Schema lives in `studio/schemas/`. Edit + redeploy with `npm run deploy`.
