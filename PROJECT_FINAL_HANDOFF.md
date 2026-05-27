# QTech Provider OS — Final Handoff

## Product summary
QTech Provider OS is an internal provider discovery and recommendation tool for QTech AM/Sales teams.

The purpose is to help AM/Sales quickly understand which providers fit an operator based on market, currency, need, promo support, provider profile and internal validation status.

## Main workflow

1. Find Providers
2. Filter by market, currency and need
3. Open provider profile
4. Save providers to shortlist
5. Prepare an internal recommendation
6. Review Internal Data only when needed

## Current version
Internal AM/Sales demo-ready version.

## Important rules

- Do not invent provider data.
- Use `To validate`, `Needs Review`, `Unknown`, `N/A`, `[]`, or `false` when data is missing.
- Keep UI light and commercial.
- Avoid technical/NASA-style dashboards in the main user flow.
- Keep Internal Data secondary.
- Do not add logos or top game images until real assets are collected.

## Future phase 1 — Asset work
Prepare and validate real assets:

- provider logos,
- top game images,
- optional provider banners.

Recommended folder structure:

```text
public/provider-assets/logos/
public/provider-assets/games/
```

Do not use fake images.

## Future phase 2 — Data cleanup/refactor
After the demo is stable, consolidate the data files. Do not do this before the local demo is closed.

Suggested future cleanup:

- combine enrichment files,
- combine draft backlog files,
- combine live/promoted provider files,
- keep official/live/draft logic clean.

## Future phase 3 — Backend/admin
Possible next stage:

- database,
- admin panel,
- CSV upload,
- user login,
- role-based access.

Not required for the current internal demo.
