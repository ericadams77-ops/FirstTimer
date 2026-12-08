# Edge Site

A one-page Cloudflare Worker. The entire site and request handler are in `worker.mjs`.

[Test site](https://edge-site-test.edge-site-preview-7f3c2a.workers.dev/)

## Publishing from chat

1. Ask Codex for a site change and tell it when to publish.
2. Codex updates the code, checks the Worker, and pushes a commit to the connected GitHub repository.
3. After confirming the commit on GitHub, Codex deploys that commit's `worker.mjs` to the Cloudflare Worker named `edge-site-test`. The module entry point is `worker.mjs` and the compatibility date is `2026-12-08`.
4. Codex checks the test URL and reports it with the GitHub commit link.

Publishing to production requires separate approval.
