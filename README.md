# Eric's Cigar and Bourbon Ledger

A one-page Cloudflare Worker for tracking cigars across four named humidors and tracking bourbon on a separate shelf. Add entries with a quantity, brand, and notes, then edit, move, or remove them as your collection changes. Inventory syncs across devices after signing in through Cloudflare Access. Use **Import browser inventory** on the same site and browser as your old inventory to copy it into D1.

[Test site](https://edge-site-test.edge-site-preview-7f3c2a.workers.dev/)

## Publishing from chat

1. Ask Codex for a site change and tell it when to publish.
2. Codex updates and verifies the app, then pushes to the connected GitHub repository.
3. After confirming the commit on GitHub, Codex uploads that commit's `worker.mjs`, `hero.mjs`, and `inventory.mjs` modules to the Cloudflare Worker `edge-site-test`. The entry point is `worker.mjs` and the compatibility date is `2026-12-08`.
4. Codex checks the test URL and reports it with the GitHub commit link.

Publishing to production requires separate approval.

## Database and sign-in

Apply the SQL files under `migrations/` in order to each environment’s D1 database. Bind it as `INVENTORY_DB` and set `LEDGER_OWNER` to the email allowed by the Worker’s Cloudflare Access policy. Use separate D1 databases for test and production.

## Christmas theme

Set `christmasTheme` to `false` in `worker.mjs` to restore the standard dark theme. Publish the change through the same test and production workflow.
