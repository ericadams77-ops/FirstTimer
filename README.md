# Eric's Cigar Ledger

A one-page Cloudflare Worker for tracking cigars across four named humidors. Add entries with a quantity, brand, and notes, then edit, move, or remove them as your collection changes. Inventory is stored in this browser's local storage and is specific to this site address.

[Test site](https://edge-site-test.edge-site-preview-7f3c2a.workers.dev/)

## Publishing from chat

1. Ask Codex for a site change and tell it when to publish.
2. Codex updates and verifies the app, then pushes to the connected GitHub repository.
3. After confirming the commit on GitHub, Codex uploads that commit's `worker.mjs` and `hero.mjs` modules to the Cloudflare Worker `edge-site-test`. The entry point is `worker.mjs` and the compatibility date is `2026-12-08`.
4. Codex checks the test URL and reports it with the GitHub commit link.

Publishing to production requires separate approval.
