const page = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <meta name="description" content="A one-page website served by Cloudflare Workers.">
  <title>Hello from the edge</title>
  <style>
    :root { color-scheme: light; font: 16px/1.5 system-ui, sans-serif; background: #f6f3e9; color: #202e28; }
    * { box-sizing: border-box; }
    body { margin: 0; }
    .shell { max-width: 72rem; margin-inline: auto; padding-inline: clamp(1.25rem, 5vw, 4rem); }
    header, footer { display: flex; align-items: center; justify-content: space-between; padding-block: 1.4rem; gap: 1rem; }
    header { border-bottom: 1px solid #c4ccc1; font-weight: 650; }
    header span { font: .75rem ui-monospace, monospace; color: #40584c; }
    main { padding-block: clamp(2rem, 7vw, 6rem); }
    .hero { position: relative; isolation: isolate; overflow: hidden; padding: clamp(1.5rem, 7vw, 6rem); background: #17392e; color: #faf7ea; border-radius: 1.25rem; }
    .hero::after { content: ""; position: absolute; z-index: -1; width: 38rem; aspect-ratio: 1; right: -18rem; bottom: -23rem; border-radius: 50%; background: repeating-radial-gradient(circle, transparent 0 22px, #b5e48a33 23px 24px, transparent 25px 35px); }
    h1 { max-width: 9ch; margin: 0; font: 400 clamp(3.4rem, 9vw, 8rem)/.93 Georgia, serif; letter-spacing: -.055em; }
    p { max-width: 35ch; margin: 1.6rem 0 0; color: #dee9dc; font-size: clamp(1rem, 2vw, 1.2rem); }
    footer { border-top: 1px solid #c4ccc1; color: #40584c; font-size: .85rem; }
  </style>
</head>
<body>
  <div class="shell">
    <header>Edge Site <span>Test deployment</span></header>
    <main>
      <section class="hero" aria-labelledby="hero-title">
        <h1 id="hero-title">Hello from the edge.</h1>
        <p>A simple one-page website served by a Cloudflare Worker.</p>
      </section>
    </main>
    <footer>Powered by Cloudflare Workers</footer>
  </div>
</body>
</html>`;

export default {
  fetch(request) {
    if (new URL(request.url).pathname !== "/") {
      return new Response("Page not found", { status: 404 });
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method not allowed", {
        status: 405,
        headers: { Allow: "GET, HEAD" },
      });
    }
    return new Response(request.method === "HEAD" ? null : page, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "X-Robots-Tag": "noindex",
      },
    });
  },
};
