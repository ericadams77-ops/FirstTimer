import { heroImage } from "./hero.mjs";
import { inventory } from "./inventory.mjs";

const snowflakes = Array.from({ length: 72 }, (_, i) => {
  const x = (i * 37 + 4) % 100;
  const restingY = (i * 23 + 8) % 100;
  const duration = 6 + (i * 3 % 9) + i % 5 / 4;
  const delay = -(restingY / 100 * duration).toFixed(2);
  const size = 2 + i % 6;
  const drift = (i % 2 === 0 ? 1 : -1) * (10 + i % 17);
  return `<span style="--x:${x}%;--resting-y:${restingY}%;--fall:${duration}s;--delay:${delay}s;--size:${size}px;--drift:${drift}px"></span>`;
}).join("");

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#181311">
<title>Eric's Cigar and Bourbon Ledger</title>
<style>
:root{
  color-scheme:dark;
  font:16px/1.5 system-ui,sans-serif;
  --base:#181311;--surface:#251c18;--raised:#34251e;--field:#1b1512;
  --ink:#ead9c6;--muted:#bda897;--line:#4b382e;--control-line:#8b6c58;
  --accent:#d79c6d;--accent-hover:#e9b184;--accent-ink:#25160f;--danger:#f0a699;
  background:var(--base);color:var(--ink)
}
*{box-sizing:border-box}body{margin:0}button,input,select,textarea{font:inherit}button{cursor:pointer}button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.shell{width:min(1120px,calc(100% - 48px));margin:auto}
header{border-bottom:1px solid var(--line)}header .shell{min-height:72px;display:flex;align-items:center}
.brand{display:flex;align-items:center;gap:11px;font:600 23px Georgia,serif}.brand-mark{flex:none;display:grid;place-items:center;width:35px;height:35px;border-radius:9px;background:#45271e;color:#f3cf98;font:italic 23px Georgia,serif}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:9px 15px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);font-weight:650;font-size:.88rem}.btn:hover{background:var(--raised)}.primary{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}.primary:hover{background:var(--accent-hover)}.danger{color:var(--danger)}
.hero{position:relative;overflow:hidden;isolation:isolate;min-height:310px;display:flex;align-items:center;margin-top:27px;border-radius:16px;background:#25160f;color:#f2dfc7;padding:clamp(25px,6vw,68px)}
.hero::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#140b08e8 0%,#140b0899 30%,transparent 52%),url(/humidor.webp?v=moonflower-blue) center 35%/cover}
.hero{padding-top:clamp(63px,7vw,88px)}
.christmas-lights{position:absolute;inset:8px 12px auto;z-index:1;display:flex;justify-content:space-around;height:54px;pointer-events:none}
.christmas-lights::before{content:"";position:absolute;inset:2px 0 auto;border-top:3px solid #617b5a}
.christmas-lights span{
  position:relative;margin-top:10px;width:clamp(19px,3vw,30px);height:clamp(31px,4.1vw,48px);
  border-radius:44% 44% 57% 57%;color:#ff5770;
  background:radial-gradient(ellipse at 40% 34%,#fff9 0,transparent 55%),currentColor;
  box-shadow:0 0 10px currentColor,0 0 22px currentColor;
  transform:rotate(-12deg);animation:christmas-twinkle 3.6s ease-in-out infinite
}
.christmas-lights span::before{content:"";position:absolute;left:18%;right:18%;top:-8px;height:10px;border-radius:3px 3px 0 0;background:#4c6645}
.christmas-lights span:nth-child(4n+2){color:#ffd66c;transform:rotate(11deg);animation-delay:-1.8s}
.christmas-lights span:nth-child(4n+3){color:#6de78d;animation-delay:-.9s}
.christmas-lights span:nth-child(4n+4){color:#73baff;transform:rotate(11deg);animation-delay:-2.7s}
@keyframes christmas-twinkle{0%,100%{opacity:1}50%{opacity:.52}}
@media(max-width:820px){.christmas-lights span:nth-child(n+13){display:none}}
@media(max-width:540px){.christmas-lights span:nth-child(n+9){display:none}}
@media(prefers-reduced-motion:reduce){.christmas-lights span{animation:none}}
.winter-snowfall,.winter-ground{position:absolute;pointer-events:none}
.winter-snowfall{inset:0;overflow:hidden}
.winter-snowfall span{
  position:absolute;left:var(--x);top:var(--resting-y);width:var(--size);height:var(--size);
  border-radius:50%;background:#f5f9ff;opacity:.72;
  animation:banner-snowfall var(--fall) var(--delay) linear infinite
}
@keyframes banner-snowfall{
  from{top:-3%;transform:translateX(-7px)}
  to{top:103%;transform:translateX(var(--drift))}
}
@media(max-width:540px){.winter-snowfall span:nth-child(n+49){display:none}}
@media(prefers-reduced-motion:reduce){.winter-snowfall span{animation:none}}
.winter-ground{inset:auto 0 0;height:clamp(50px,6vw,76px)}
.winter-ground::before,.winter-ground::after{content:"";position:absolute;inset:auto 0 0}
.winter-ground::before{
  height:clamp(24px,3vw,34px);
  background:
    radial-gradient(ellipse 34% 106% at 10% 107%,#e2edf4 97%,transparent 100%),
    radial-gradient(ellipse 38% 83% at 52% 106%,#b8ccd9 97%,transparent 100%),
    radial-gradient(ellipse 37% 102% at 95% 105%,#e6eff5 97%,transparent 100%)
}
.winter-ground::after{
  height:clamp(12px,1.6vw,18px);
  background:
    radial-gradient(ellipse 46% 110% at 87% 108%,#f1f6f9 97%,transparent 100%),
    radial-gradient(ellipse 51% 100% at 24% 108%,#f5f8fa 97%,transparent 100%)
}
.winter-tree{
  position:absolute;bottom:10px;left:5%;width:clamp(22px,3.5vw,41px);height:76%;
  filter:drop-shadow(1px 2px 2px #0b1911)
}
.winter-tree:nth-child(2){left:14%;width:clamp(26px,4.5vw,53px);height:100%}
.winter-tree:nth-child(3){left:24%;height:84%}
.winter-tree::before{
  content:"";position:absolute;inset:0;
  clip-path:polygon(50% 0,74% 35%,65% 35%,88% 61%,77% 61%,100% 92%,57% 92%,57% 100%,43% 100%,43% 92%,0 92%,23% 61%,12% 61%,35% 35%,26% 35%);
  background:
    radial-gradient(circle at 50% 12%,#ffe1a0 0 1.4px,#f2bd6c50 1.8px 3px,transparent 4px),
    radial-gradient(circle at 40% 31%,#ff8074 0 1.3px,#fa766850 1.7px 3px,transparent 4px),
    radial-gradient(circle at 60% 44%,#83cfff 0 1.4px,#83cfff50 1.8px 3px,transparent 4px),
    radial-gradient(circle at 29% 58%,#ffdb83 0 1.4px,#ffdb8350 1.8px 3px,transparent 4px),
    radial-gradient(circle at 72% 70%,#ff867a 0 1.4px,#ff867a50 1.8px 3px,transparent 4px),
    radial-gradient(circle at 44% 77%,#ffe1a0 0 1.4px,#ffe1a050 1.8px 3px,transparent 4px),
    linear-gradient(157deg,#dae8e5 0 12%,#3b6d51 13% 37%,#bdcfc9 38% 42%,#2d5a44 43% 62%,#b3c9c3 63% 67%,#204031 68% 92%,#70543f 93%)
}
.hero-copy{position:relative;max-width:410px}.eyebrow{font-size:.72rem;letter-spacing:.16em;font-weight:750;text-transform:uppercase;color:#edbc82;margin:0 0 10px}
h1,h2,h3,p{margin:0}h1,h2,h3{font-family:Georgia,serif}h1{font-size:clamp(2.45rem,5.25vw,4.25rem);font-weight:400;line-height:1;text-wrap:balance;letter-spacing:-.055em}h2{font-size:2rem;font-weight:500;letter-spacing:-.035em}h3{font-size:1.3rem;line-height:1.15}.hero-copy p:last-child{margin-top:16px;color:#f1ded0}
.dashboard{margin:27px 0 32px;padding:18px 0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));background:var(--surface);border:1px solid var(--line);border-radius:12px}.stat{display:grid;gap:4px;padding:0 clamp(11px,3vw,26px)}.stat+.stat{border-left:1px solid var(--line)}.stat span{color:var(--muted);font-size:.76rem;font-weight:650}.stat strong{font:500 clamp(1.55rem,4vw,2rem)/1 Georgia,serif}
.section-heading{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px}.humidors-heading{flex-wrap:wrap}
.humidors{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.humidor{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:11px;text-align:left;border:1px solid var(--line);border-radius:11px;background:var(--surface);color:var(--ink);padding:15px 12px}.humidor:hover{background:var(--raised)}#show-all-cigars[aria-pressed=true],.humidor[aria-pressed=true]{border-color:var(--accent);background:var(--raised);box-shadow:inset 0 0 0 1px var(--accent)}.humidor strong,.humidor small{display:block;overflow-wrap:anywhere}.humidor small{color:var(--muted);font-size:.8rem}
.box-icon{position:relative;width:30px;height:20px;border-radius:4px;border:2px solid #bd865e;background:#4e3022}.box-icon::before{content:"";position:absolute;left:0;right:0;top:5px;border-top:2px solid #bd865e}.box-icon::after{content:"";position:absolute;width:7px;height:5px;top:4px;left:9px;border-radius:2px;background:#bd865e}
.cabinet-icon{width:22px;height:29px;margin-inline:4px}
.cabinet-icon::before{left:3px;right:6px;top:6px;border:0;height:2px;background:#bd865e;box-shadow:0 6px #bd865e,0 12px #bd865e}
.cabinet-icon::after{width:2px;height:6px;left:auto;right:2px;top:9px}
.inventory{margin:23px 0 32px;background:var(--surface);border:1px solid var(--line);border-radius:12px}.inventory .section-heading{margin:0;padding:17px 20px;border-bottom:1px solid var(--line)}.inventory-title{font-size:1.625rem;font-weight:700;line-height:1.15;letter-spacing:normal;overflow-wrap:anywhere}.inventory-tools{display:flex;gap:7px;flex-shrink:0}
.empty{text-align:center;padding:27px 15px 33px}.empty p{color:var(--muted);margin:5px 0 12px;font-size:.9rem}
.mascot{
  position:absolute;right:41px;bottom:29px;width:38px;height:76px;padding:0;
  border:2px solid #3d2117;border-radius:15px 15px 8px 8px;
  background:
    repeating-linear-gradient(154deg,transparent 0 14px,#49241735 15px 16px,#ffd69822 17px,transparent 18px),
    linear-gradient(90deg,#7c442d 0%,#bd8054 23%,#cf9464 45%,#a36745 76%,#77402b 100%);
  box-shadow:inset 0 2px 0 #edbb8270,0 3px 7px #10070488
}
.mascot::before{content:"";position:absolute;inset:-7px}
.mascot-leg{position:absolute;background:#573426;border-radius:5px;box-shadow:0 0 0 1px #e3a66e}
.mascot-hat{position:absolute;top:-14px;left:3px;width:29px;height:17px;transform:rotate(-7deg)}
.mascot-hat::before,.mascot-hat::after{content:"";position:absolute;border:1px solid #531014}
.mascot-hat::before{top:0;left:4px;width:20px;height:15px;border-radius:10px 10px 3px 3px;background:url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAiCAYAAAAZHFoXAAAACXBIWXMAAAKcAAACnAHJLsDNAAAAGXRFWHRTb2Z0d2FyZQB3d3cuaW5rc2NhcGUub3Jnm+48GgAABABJREFUWIXNmF9olWUcxz+bZ3NbydRsK9lFloSBM4jZoLREKML0IhB20a0XRRcRVBQR5E0kROWFBGF/b7qoKA3SIEXUtD9WMssyrTQ2LJeb5r81t326+L2D0zrnvO85O6f2hYdzOM/5Pc/39z7P83u/z7dOpYqYD9wOdANdQDswB5gLjAB/Jq0f+A74Fvg6aeOVTFhXhQRagR7gfmAZUF/BGKeA7cAW4EPgcuZItdI2R12vnrG66FefVtuz8KiEeL36oDpUZeKTcU59Up1ZzQQWqntrTHwyjqkrinEq5wysAd4CZpextweA34ELwBhQBzQAVwLXAU0ZxxkFHgdenNyRNYHHgA0JgbSJDhAV5XrgmuT3c0kbIQ59KyDwC1GR5gKdGXi8BqxLYgMZts2zGZZ5RN2jnki+b1cfVrvV2QXGzKmL1B71FbVPPWpsz7GUuV7KHyuN/DMZyB9Xj6gX1Y1qR8qYxQrDanWXetjY96XwaJYEHshA/kv1rLpDnV8B8UJtjfqT+nmJeYeNFSyawGp1NIV8r/HUN6gzqkR+os1Td6oHS8y/S60rFNylnk8hf0odVF+oMvH81mLpVVC9e3IVugHYm1c9iuHTpKrcS4UaJiPagCUl+o/nJ9AB7AYWpAzaB8wDbgZ+nCrDqSKXfC4gxFQaeYBjwMdMA/IQynEpsB+4MWNME/B2zRiViXrgCUK3Z0UO6K0NnfJRD3xC7P2sGnyY0DbTAjngZaARuII48Q0pMePAVcDF2lLLhonb00ZgEyHERlNiFhFKclogl/f9deLpXgbuKBHTBtwG7Kkhr8woJKcfAtYCK0rEDQC3EO+E/xW5Ar9tItyFHHFJL4SrgfeAuwiXoRZoB9YTd4VC+BV4qpgOqVNfVfelaJED6rU10EE96h8l5h1UT6rLSw3SoH6g7k9JYiCZsK4KxLvVbSnzjaqfqVtNuQ9gOAJbTVeFJv+5L0m8HNL16krjFpeGcXW3Yb20abZLfRPwDlF9bs2wdweAj4AdwCHgCHApr7+ZkC2dwJ3AKuLMpWGMUMpLkrhDkP1S3wS8D7RQusQWwzCRRAsws4L488D3ROKrgH0THeXYKs3Am0R16ErI/BfoBWYRK7CGUAoXCIejsRwf8xLhge4EfiNZwhriNPGy7AS+IgzjH4DlhGH8HLC5UnN3GbAZOEsYXVmleBb0AT8TqzxEvFi35PUvJfyke4DxqbjTzcngjxBPaxC4iTjs5eIkcJQwvBYDJ4DngTf4ZwH4F6phrzcR1vpaYCVhlfcnE88g3uiNxOEdAf4iBOMYcY46iCo0RFjr7wLbSBeVVUsgH61ElVqctIXE/XkW4YfmgDNJOw0cBg4C3wBfEAmWhb8BfmbPatVIeDgAAAAASUVORK5CYII=") center 65%/10px auto no-repeat,linear-gradient(145deg,#ee3c44,#b00919)}
.mascot-hat::after{bottom:0;left:1px;width:12px;height:4px;border-radius:60% 15% 40% 40%;background:#e01829;transform:rotate(-8deg)}
.santa-hat{top:-23px;left:2px;width:40px;height:26px}
.santa-hat::before{
  top:0;left:1px;width:36px;height:24px;border:0;border-radius:0;
  background:linear-gradient(135deg,#f9515a 12%,#c51127 58%,#840c1d);
  clip-path:polygon(0 100%,13% 55%,26% 23%,42% 7%,58% 4%,75% 15%,91% 40%,99% 67%,82% 76%,68% 50%,71% 100%)
}
.santa-hat::after{
  bottom:0;left:0;width:29px;height:7px;border:1px solid #b5aba5;
  border-radius:5px;background:#fff7e9;transform:none
}
.santa-hat-pom{
  position:absolute;right:0;top:13px;width:9px;height:9px;
  border:1px solid #b5aba5;border-radius:50%;background:#fff7e9
}
.mascot-arm{
  position:absolute;top:26px;width:22px;height:17px;
  border-left:4px solid #d99a69;border-bottom:4px solid #d99a69;
  border-bottom-left-radius:13px;filter:drop-shadow(0 1px 0 #48271b)
}
.mascot-arm-left{left:-19px;transform:rotate(-12deg);transform-origin:right bottom}
.mascot-arm-right{right:-19px;transform:scaleX(-1) rotate(-7deg);transform-origin:center}
.mascot-arm::after{
  content:"";position:absolute;left:-6px;top:1px;width:8px;height:5px;
  border:1px solid #60472f;border-radius:2px;background:#eac69b
}
.mascot-glove{
  position:absolute;top:-11px;left:-10px;width:15px;height:13px;
  border:1px solid #573c29;border-radius:6px 7px 5px 6px;
  background:linear-gradient(155deg,#fffbeb 24%,#f1dcbb 73%,#d2ad83);
  transform:rotate(-13deg)
}
.mascot-glove::before{
  content:"";position:absolute;right:-4px;bottom:0;width:6px;height:7px;
  border:1px solid #573c29;border-left:0;border-radius:0 5px 5px 0;
  background:#f6e4c9;transform:rotate(-23deg)
}
.mascot-glove::after{
  content:"";position:absolute;top:2px;left:4px;width:1px;height:4px;
  border-radius:1px;background:#b59777;box-shadow:3px 0 #b59777
}
.mascot-leg{top:69px;width:4px;height:13px;transform-origin:center bottom}
.mascot-leg-left{left:7px}
.mascot-leg-right{right:7px}
.mascot-shoe{
  position:absolute;bottom:-3px;left:-3px;width:15px;height:7px;
  border:1px solid #39241b;border-radius:3px 8px 4px 3px;transform-origin:right bottom;
  background:#302421;box-shadow:inset 0 -2px #e7c08e
}
.mascot-foot{
  position:absolute;z-index:1;bottom:-2px;inset-inline:-1px;height:11px;
  border:1px solid #412218;border-radius:50%;
  background:radial-gradient(ellipse at center,#533024 0 13%,transparent 17%),
    repeating-radial-gradient(ellipse at center,#9c613c 0 1px,#65402b 2px 3px);
  box-shadow:inset 0 1px 0 #dea372
}
.band{
  position:absolute;inset-inline:-1px;bottom:13px;height:17px;
  border-block:2px solid #e7be73;
  background:linear-gradient(90deg,#152f47,#347298 42%,#20455f);
  box-shadow:0 1px 2px #46291caa
}
.band::after{
  content:"";position:absolute;left:50%;top:50%;width:10px;height:10px;
  border:1px solid #ffe2a4;background:#184361;transform:translate(-50%,-50%) rotate(45deg);
  border-radius:2px;box-shadow:inset 0 0 0 2px #275875
}
.eye{
  position:absolute;top:15px;left:6px;width:9px;height:12px;border:1px solid #542d21;
  background:#fff5df;border-radius:50%;animation:blink 5s infinite
}
.eye::before{
  content:"";position:absolute;top:3px;left:3px;width:4px;height:6px;
  border-radius:50%;background:radial-gradient(circle at 65% 30%,#fff 0 .6px,transparent .9px),#302321
}
.eye+.eye{left:19px;animation-delay:.12s}
.smile{
  position:absolute;top:30px;left:10px;width:15px;height:9px;
  border:1.5px solid #562e22;border-radius:3px 3px 9px 9px;
  background:linear-gradient(#fff2d9 0 38%,#652d26 40%)
}
@keyframes blink{0%,89%,95%,100%{transform:scaleY(1)}92%{transform:scaleY(.13)}}
@media(prefers-reduced-motion:reduce){.eye{animation:none}}
.list{list-style:none;padding:0;margin:0}.list li{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:15px;padding:13px 20px}.list li+li{border-top:1px solid var(--line)}.row-actions{display:flex;gap:6px}.list strong,.list small,.notes{display:block;overflow-wrap:anywhere}.list small,.notes{color:var(--muted)}.notes{font-size:.83rem;white-space:pre-wrap}.quantity{font-variant-numeric:tabular-nums;font-weight:700;white-space:nowrap}.quantity small{display:inline;font-weight:400}
.cigar-sort{display:flex;justify-content:flex-end;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid var(--line);color:var(--muted);font-size:.85rem}
.cigar-sort select{border:1px solid var(--control-line);border-radius:7px;background:var(--field);color:var(--ink);padding:4px 8px}
.cigar-breakdown{grid-column:1/-1;color:var(--muted);font-size:.85rem}
.cigar-breakdown summary{width:fit-content;cursor:pointer;color:var(--accent)}
.cigar-location{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;padding-top:8px}
.cigar-location span{overflow-wrap:anywhere}
footer{border-top:1px solid var(--line);padding:15px 0 25px;color:var(--muted);font-size:.83rem}
dialog{width:min(450px,calc(100% - 30px));max-height:90dvh;overflow:auto;border:1px solid var(--line);border-radius:14px;background:var(--surface);color:var(--ink);padding:23px}dialog::backdrop{background:#100b09c9}.form-fields{display:grid;gap:11px;margin:14px 0}.form-fields label{display:grid;gap:4px;font-size:.86rem;font-weight:650}.form-fields input,.form-fields select,.form-fields textarea{width:100%;min-width:0;border:1px solid var(--control-line);border-radius:7px;background:var(--field);color:var(--ink);padding:7px 9px}.form-fields textarea{resize:vertical}.actions{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}.actions .danger{margin-right:auto}.error{color:var(--danger);font-size:.85rem;margin-bottom:8px}.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}[hidden]{display:none!important}
@media(max-width:690px){.shell{width:calc(100% - 28px)}.hero{margin-top:15px;min-height:0;padding-bottom:clamp(205px,37vw,255px)}.hero::before{background:linear-gradient(180deg,#25160f,transparent 42%) bottom/100% clamp(205px,37vw,255px) no-repeat,url(/humidor.webp?v=moonflower-blue) 94% bottom/auto clamp(205px,37vw,255px) no-repeat}.humidors{grid-template-columns:repeat(2,minmax(0,1fr))}.inventory .section-heading,.list li{padding-inline:12px}.list li{gap:9px}.quantity small{display:none}}
@media(max-width:380px){.row-actions{flex-direction:column}.brand{font-size:18px}.inventory-tools{flex-wrap:wrap;justify-content:flex-end}}
</style>
</head>
<body>
<header><div class="shell"><div class="brand"><span class="brand-mark" aria-hidden="true">L</span>Eric's Cigar and Bourbon Ledger</div></div></header>
<main class="shell">
<section class="hero" aria-labelledby="page-title"><div class="christmas-lights" aria-hidden="true">${"<span></span>".repeat(16)}</div>
<div class="winter-snowfall" aria-hidden="true">${snowflakes}</div>
<div class="winter-ground" aria-hidden="true"><span class="winter-tree"></span><span class="winter-tree"></span><span class="winter-tree"></span></div>
<div class="hero-copy"><p class="eyebrow">Cigar &amp; bourbon inventory</p><h1 id="page-title">Eric's Cigar and Bourbon Ledger</h1><p>Track the cigars in your humidors and the bourbon on your shelf.</p></div><button class="mascot" id="cigar-mascot" type="button" aria-label="Make the cigar mascot dance"><i class="mascot-hat santa-hat" aria-hidden="true"><span class="santa-hat-pom"></span></i><i class="mascot-foot"></i><i class="band"></i><i class="eye"></i><i class="eye"></i><i class="smile"></i>
<span class="mascot-arm mascot-arm-left"><span class="mascot-glove"></span></span>
<span class="mascot-arm mascot-arm-right"><span class="mascot-glove"></span></span>
<span class="mascot-leg mascot-leg-left"><span class="mascot-shoe"></span></span>
<span class="mascot-leg mascot-leg-right"><span class="mascot-shoe"></span></span>
</button></section>
<div class="dashboard" aria-label="Collection totals">
<div class="stat"><span>Cigars on hand</span><strong id="cigar-total">0</strong></div>
<div class="stat"><span>Inventory entries</span><strong id="entry-total">0</strong></div>
<div class="stat"><span>Humidors</span><strong id="humidor-total">4</strong></div>
<div class="stat"><span>Bourbon bottles</span><strong id="bourbon-total">0</strong></div>
</div>
<section aria-labelledby="humidors-heading"><div class="section-heading humidors-heading"><h2 id="humidors-heading">My humidors</h2><div class="inventory-tools"><button class="btn" type="button" id="show-all-cigars" aria-controls="inventory-list" aria-pressed="false">All cigars</button><button class="btn primary" type="button" id="add-humidor">+ Add humidor</button></div></div><div class="humidors" id="humidors"></div></section>
<section class="inventory" aria-labelledby="inventory-title">
<div class="section-heading"><h3 class="inventory-title" id="inventory-title"></h3><div class="inventory-tools"><button class="btn" type="button" id="rename">Rename</button><button class="btn primary" type="button" id="add-inventory">+ Add cigar</button></div></div>
<div class="cigar-sort"><label for="cigar-sort">Sort by</label><select id="cigar-sort"><option value="name">Cigar name</option><option value="brand">Brand</option></select></div>
<ul class="list" id="inventory-list"></ul>
<div class="empty" id="empty"><h3 id="cigar-empty-title">This humidor is empty</h3><p>Add a cigar to start tracking your collection.</p></div>
</section>
<section class="inventory" aria-labelledby="bourbon-title">
<div class="section-heading"><h2 class="inventory-title" id="bourbon-title">Bourbon</h2><button class="btn primary" type="button" id="add-bourbon">+ Add bourbon</button></div>
<ul class="list" id="bourbon-list"></ul>
<div class="empty" id="bourbon-empty"><h3>Your bourbon shelf is empty</h3><p>Add a bottle to start tracking your collection.</p></div>
</section>
<p class="sr-only" role="status" id="status"></p>
<footer><p id="sync-status" role="status">Loading your synced inventory…</p><button class="btn" id="import-inventory" type="button" hidden>Import browser inventory</button></footer>
</main>
<dialog id="cigar-dialog" aria-labelledby="cigar-dialog-title"><form id="cigar-form">
<h3 id="cigar-dialog-title">Add cigar</h3>
<div class="form-fields">
<label>Cigar name <input name="name" required maxlength="100" autofocus></label>
<label>Brand <input name="brand" maxlength="100"></label>
<label><span id="vitola-label">Vitola</span>
<select name="vitola" aria-labelledby="vitola-label">
<option value="">Select a vitola</option>
<option>Toro</option>
<option>Gordo</option>
<option>Robusto</option>
<option>Churchill</option>
<option>Lancero</option>
</select></label>
<label>Quantity <input name="quantity" type="number" min="1" max="9007199254740991" value="1" required></label>
<label><span id="humidor-label">Humidor</span><select name="humidor" aria-labelledby="humidor-label"></select></label>
<label>Notes <textarea name="notes" rows="2"></textarea></label>
</div>
<p class="error" role="alert" hidden></p>
<div class="actions"><button class="btn danger" id="delete-cigar" type="button" hidden>Remove</button><button class="btn" data-close type="button">Cancel</button><button class="btn primary" type="submit">Save cigar</button></div>
</form></dialog>
<dialog id="move-dialog" aria-labelledby="move-dialog-title"><form id="move-form">
<h3 id="move-dialog-title">Move cigars</h3>
<p id="move-summary"></p>
<div class="form-fields"><label><span id="destination-label">Destination humidor</span><select name="destination" aria-labelledby="destination-label" required autofocus></select></label></div>
<p class="error" role="alert" hidden></p>
<div class="actions"><button class="btn" data-close type="button">Cancel</button><button class="btn primary" type="submit">Move cigars</button></div>
</form></dialog>
<dialog id="bourbon-dialog" aria-labelledby="bourbon-dialog-title"><form id="bourbon-form">
<h3 id="bourbon-dialog-title">Add bourbon</h3>
<div class="form-fields">
<label>Bourbon name <input name="name" required maxlength="100" autofocus></label>
<label>Distillery <input name="distillery" maxlength="100"></label>
<label>Proof <input name="proof" type="number" min="0.01" max="200" step="0.01"></label>
<label>Bottles <input name="quantity" type="number" min="1" max="99999" value="1" required></label>
<label>Notes <textarea name="notes" rows="2" maxlength="500"></textarea></label>
</div>
<p class="error" role="alert" hidden></p>
<div class="actions"><button class="btn danger" id="delete-bourbon" type="button" hidden>Remove</button><button class="btn" data-close type="button">Cancel</button><button class="btn primary" type="submit">Save bourbon</button></div>
</form></dialog>
<dialog id="humidor-dialog" aria-labelledby="humidor-dialog-title"><form id="humidor-form">
<h3 id="humidor-dialog-title">Rename humidor</h3>
<div class="form-fields"><label>Humidor name <input name="name" required maxlength="60" autofocus></label></div>
<p class="error" role="alert" hidden></p>
<div class="actions"><button class="btn" data-close type="button">Cancel</button><button class="btn primary" type="submit" id="save-humidor">Save name</button></div>
</form></dialog>
<script>
const key = "cigar-ledger-v1";
const get = (id) => document.getElementById(id);
const cigarOrder = new Intl.Collator("en", { sensitivity: "base" });
const initial = { names: Array.from({ length: 4 }, (_, i) => "Humidor " + (i + 1)), cigars: [], bourbons: [] };
let state = initial;
let browserInventory;
let ready = false;
let saving = false;
let selected = 0;
let showAllCigars = false;
let humidorTarget = null;
let humidorRequestId;
let editing = null;
let moving = null;
let draftId;
let editingBourbon = null;
let bourbonDraftId;
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved?.names?.length === 4 && Array.isArray(saved.cigars) && !localStorage.getItem(key + "-imported")
    && (saved.cigars.length || saved.names.some((name, i) => name !== initial.names[i]))) browserInventory = saved;
} catch {
  browserInventory = undefined;
}
const tabs = get("humidors");
const list = get("inventory-list");
const cigarDialog = get("cigar-dialog");
const cigarForm = get("cigar-form");
const moveDialog = get("move-dialog");
const moveForm = get("move-form");
const bourbonDialog = get("bourbon-dialog");
const bourbonForm = get("bourbon-form");
const humidorDialog = get("humidor-dialog");
const humidorForm = get("humidor-form");
let returnFocus;

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value != null) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function render() {
  const counts = state.names.map(() => 0);
  for (const cigar of state.cigars) counts[cigar.humidor] += cigar.quantity;
  get("cigar-total").textContent = counts.reduce((sum, count) => sum + count, 0).toLocaleString();
  get("entry-total").textContent = state.cigars.length.toLocaleString();
  get("humidor-total").textContent = state.names.length.toLocaleString();
  state.names.forEach((name, index) => {
    const tab = tabs.children[index] ?? appendHumidorTab(index);
    tab.setAttribute("aria-pressed", String(!showAllCigars && index === selected));
    tab.querySelector("strong").textContent = name;
    tab.querySelector("small").textContent = counts[index] + (counts[index] === 1 ? " cigar" : " cigars");
  });
  get("show-all-cigars").setAttribute("aria-pressed", String(showAllCigars));
  get("rename").hidden = showAllCigars;
  get("inventory-title").textContent = showAllCigars ? "All cigars" : state.names[selected];
  get("cigar-empty-title").textContent = showAllCigars ? "No cigars in your humidors" : "This humidor is empty";
  const sortByBrand = get("cigar-sort").value === "brand";
  const cigars = state.cigars
    .filter((cigar) => showAllCigars || cigar.humidor === selected)
    .sort((a, b) => {
      if (sortByBrand) {
        const firstBrand = a.brand?.trim() ?? "";
        const secondBrand = b.brand?.trim() ?? "";
        const brandOrder = Number(!firstBrand) - Number(!secondBrand) || cigarOrder.compare(firstBrand, secondBrand);
        if (brandOrder) return brandOrder;
      }
      return cigarOrder.compare(a.name, b.name);
    });
  get("empty").hidden = cigars.length > 0;
  const rows = showAllCigars ? groupedCigarRows(cigars) : cigars.map(cigarRow);
  list.replaceChildren(...rows);
  const bourbons = state.bourbons;
  get("bourbon-total").textContent = bourbons.reduce((sum, item) => sum + item.quantity, 0).toLocaleString();
  get("bourbon-empty").hidden = bourbons.length > 0;
  get("bourbon-list").replaceChildren(...bourbons.map((bourbon) =>
    inventoryRow(bourbon, [
      bourbon.distillery,
      bourbon.proof === null ? "" : bourbon.proof.toLocaleString() + " proof",
    ], bourbon.quantity === 1 ? " bottle" : " bottles", inventoryActions(bourbon, openBourbon))
  ));
}

function cigarRow(cigar) {
  const location = showAllCigars ? state.names[cigar.humidor] : "";
  return inventoryRow(cigar, [cigar.brand, cigar.vitola, location], " on hand",
    inventoryActions(cigar, openCigar, openMove, location));
}

function groupedCigarRows(cigars) {
  const groups = new Map();
  for (const cigar of cigars) {
    const key = JSON.stringify([cigar.name, cigar.brand ?? "", cigar.vitola ?? ""]
      .map((value) => value.trim().toLowerCase()));
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(cigar);
  }
  return Array.from(groups.values(), (group) => {
    const [first] = group;
    if (group.length === 1) return cigarRow(first);

    const quantity = group.reduce((sum, cigar) => sum + BigInt(cigar.quantity), 0n);
    const breakdown = element("details", null, "cigar-breakdown");
    breakdown.append(element("summary", "Humidor breakdown"));
    for (const cigar of group) {
      const name = state.names[cigar.humidor];
      const location = element("div", null, "cigar-location");
      const content = element("div");
      content.append(element("span", name + " · " + cigar.quantity.toLocaleString()));
      if (cigar.notes) content.append(element("span", cigar.notes, "notes"));
      location.append(content, inventoryActions(cigar, openCigar, openMove, name));
      breakdown.append(location);
    }
    return inventoryRow({ ...first, quantity, notes: "" }, [first.brand, first.vitola], " total", breakdown);
  });
}

function inventoryRow(item, details, quantityLabel, controls) {
  const row = element("li");
  const detail = element("div");
  detail.append(element("strong", item.name));
  const description = details.filter(Boolean).join(" · ");
  if (description) detail.append(element("small", description));
  if (item.notes) detail.append(element("span", item.notes, "notes"));
  const quantity = element("span", item.quantity.toLocaleString(), "quantity");
  quantity.append(element("small", quantityLabel));
  row.append(detail, quantity, controls);
  return row;
}

function inventoryActions(item, openItem, moveItem, location = "") {
  const label = item.name + (location ? " in " + location : "");
  const edit = element("button", "Edit", "btn");
  edit.type = "button";
  edit.setAttribute("aria-label", "Edit " + label);
  edit.addEventListener("click", () => openItem(item));
  const actions = element("div", null, "row-actions");
  actions.append(edit);
  if (moveItem) {
    const move = element("button", "Move", "btn");
    move.type = "button";
    move.setAttribute("aria-label", "Move " + label);
    move.addEventListener("click", () => moveItem(item));
    actions.append(move);
  }
  return actions;
}

function openDialog(dialog, trigger = document.activeElement) {
  returnFocus = trigger;
  dialog.querySelector(".error").hidden = true;
  dialog.showModal();
}

async function requestInventory(change) {
  const options = change && {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(change),
  };
  const response = await fetch("/api/inventory", options);
  const result = await response.json().catch(() => null);
  if (!response.ok || !result) throw new Error(result?.error || "Reload and sign in to sync your inventory.");
  return result;
}

function setSyncStatus(message) {
  get("sync-status").textContent = message;
}

async function save(change, dialog, message, humidor = selected) {
  if (saving) return;
  saving = true;
  const buttons = dialog.querySelectorAll("button");
  buttons.forEach((button) => { button.disabled = true; });
  const error = dialog.querySelector(".error");
  error.hidden = true;
  try {
    state = await requestInventory(change);
    selected = humidor;
    render();
    dialog.close();
    get("status").textContent = message;
  } catch (failure) {
    error.textContent = failure.message;
    error.hidden = false;
  } finally {
    buttons.forEach((button) => { button.disabled = false; });
    saving = false;
  }
}

function openCigar(cigar = null) {
  if (!ready || saving) return;
  editing = cigar;
  draftId = cigar?.id ?? crypto.randomUUID();
  cigarForm.reset();
  const fields = cigarForm.elements;
  fields.name.setCustomValidity("");
  fields.humidor.replaceChildren(...state.names.map((name, index) => new Option(name, index)));
  fields.humidor.value = cigar?.humidor ?? selected;
  fields.name.value = cigar?.name ?? "";
  fields.brand.value = cigar?.brand ?? "";
  const vitola = cigar?.vitola ?? "";
  fields.vitola.querySelector("[data-saved-vitola]")?.remove();
  if (vitola && !Array.from(fields.vitola.options).some((option) => option.value === vitola)) {
    const savedOption = new Option(vitola, vitola);
    savedOption.dataset.savedVitola = "";
    fields.vitola.add(savedOption);
  }
  fields.vitola.value = vitola;
  fields.quantity.value = cigar?.quantity ?? 1;
  fields.notes.value = cigar?.notes ?? "";
  get("cigar-dialog-title").textContent = cigar ? "Edit cigar" : "Add cigar";
  get("delete-cigar").hidden = !cigar;
  openDialog(cigarDialog);
}

function appendHumidorTab(index) {
  const tab = element("button", null, "humidor");
  tab.type = "button";
  tab.setAttribute("aria-controls", "inventory-list");
  const icon = element("span", null, index < 2 ? "box-icon cabinet-icon" : "box-icon");
  icon.setAttribute("aria-hidden", "true");
  const label = element("span");
  label.append(element("strong"), element("small"));
  tab.append(icon, label);
  tab.addEventListener("click", () => {
    selected = index;
    showAllCigars = false;
    render();
  });
  tab.title = "Right-click to rename this humidor";
  tab.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    openHumidor(index, tab);
  });
  tabs.append(tab);
  return tab;
}
get("cigar-sort").addEventListener("change", render);
get("show-all-cigars").addEventListener("click", () => {
  showAllCigars = !showAllCigars;
  render();
});
get("add-inventory").addEventListener("click", () => openCigar());
for (const dialog of [cigarDialog, humidorDialog, bourbonDialog, moveDialog]) {
  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("cancel", (event) => { if (saving) event.preventDefault(); });
  dialog.addEventListener("close", () => {
    (returnFocus?.isConnected ? returnFocus : get(dialog === bourbonDialog ? "add-bourbon" : "add-inventory")).focus();
  });
}
for (const form of [cigarForm, humidorForm, bourbonForm]) {
  form.elements.name.addEventListener("input", () => form.elements.name.setCustomValidity(""));
}

cigarForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = cigarForm.elements;
  const name = fields.name.value.trim();
  if (!name) {
    fields.name.setCustomValidity("Enter a cigar name.");
    fields.name.reportValidity();
    return;
  }
  const cigar = {
    id: draftId,
    name,
    brand: fields.brand.value.trim(),
    vitola: fields.vitola.value.trim(),
    quantity: Number(fields.quantity.value),
    humidor: Number(fields.humidor.value),
    notes: fields.notes.value.trim(),
  };
  save({ action: editing ? "edit" : "add", cigar }, cigarDialog, editing ? "Cigar updated." : "Cigar added.", cigar.humidor);
});
get("delete-cigar").addEventListener("click", () => {
  if (!editing || !confirm("Remove this cigar entry from your inventory?")) return;
  save({ action: "remove", id: editing.id }, cigarDialog, "Cigar removed.");
});
function openMove(cigar) {
  if (!ready || saving) return;
  moving = cigar;
  const quantity = cigar.quantity.toLocaleString();
  get("move-summary").textContent = cigar.name + " · " + quantity + (cigar.quantity === 1 ? " cigar from " : " cigars from ") + state.names[cigar.humidor];
  const options = state.names.flatMap((name, index) =>
    index === cigar.humidor ? [] : [new Option(name, index)]
  );
  moveForm.elements.destination.replaceChildren(new Option("Choose a humidor", "", true, true), ...options);
  openDialog(moveDialog);
}

moveForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const destination = Number(moveForm.elements.destination.value);
  save({ action: "move", id: moving.id, destination }, moveDialog, "Cigars moved.", destination);
});

function openBourbon(bourbon = null) {
  if (!ready || saving) return;
  editingBourbon = bourbon;
  bourbonDraftId = bourbon?.id ?? crypto.randomUUID();
  bourbonForm.reset();
  const fields = bourbonForm.elements;
  fields.name.setCustomValidity("");
  fields.name.value = bourbon?.name ?? "";
  fields.distillery.value = bourbon?.distillery ?? "";
  fields.proof.value = bourbon?.proof ?? "";
  fields.quantity.value = bourbon?.quantity ?? 1;
  fields.notes.value = bourbon?.notes ?? "";
  get("bourbon-dialog-title").textContent = bourbon ? "Edit bourbon" : "Add bourbon";
  get("delete-bourbon").hidden = !bourbon;
  openDialog(bourbonDialog);
}

get("add-bourbon").addEventListener("click", () => openBourbon());
bourbonForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = bourbonForm.elements;
  const name = fields.name.value.trim();
  if (!name) {
    fields.name.setCustomValidity("Enter a bourbon name.");
    fields.name.reportValidity();
    return;
  }
  const bourbon = {
    id: bourbonDraftId,
    name,
    distillery: fields.distillery.value.trim(),
    proof: fields.proof.value === "" ? null : fields.proof.valueAsNumber,
    quantity: fields.quantity.valueAsNumber,
    notes: fields.notes.value.trim(),
  };
  save({ action: editingBourbon ? "edit-bourbon" : "add-bourbon", bourbon },
    bourbonDialog, editingBourbon ? "Bourbon updated." : "Bourbon added.");
});
get("delete-bourbon").addEventListener("click", () => {
  if (!editingBourbon || !confirm("Remove this bourbon entry from your inventory?")) return;
  save({ action: "remove-bourbon", id: editingBourbon.id }, bourbonDialog, "Bourbon removed.");
});

function openHumidor(index, trigger) {
  if (!ready || saving) return;
  humidorTarget = index;
  const adding = index === null;
  if (adding) humidorRequestId = crypto.randomUUID();
  get("humidor-dialog-title").textContent = adding ? "Add humidor" : "Rename humidor";
  get("save-humidor").textContent = adding ? "Add humidor" : "Save name";
  const field = humidorForm.elements.name;
  field.setCustomValidity("");
  field.value = adding ? "Humidor " + (state.names.length + 1) : state.names[index];
  openDialog(humidorDialog, trigger);
  field.select();
}

get("add-humidor").addEventListener("click", (event) => openHumidor(null, event.currentTarget));
get("rename").addEventListener("click", (event) => openHumidor(selected, event.currentTarget));
humidorForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const field = humidorForm.elements.name;
  const name = field.value.trim();
  if (!name) {
    field.setCustomValidity("Enter a humidor name.");
    field.reportValidity();
    return;
  }
  if (humidorTarget === null) {
    save({ action: "add-humidor", name, requestId: humidorRequestId }, humidorDialog, "Humidor added.");
    return;
  }
  save({ action: "rename", id: humidorTarget, name }, humidorDialog, "Humidor renamed.");
});
const mascot = get("cigar-mascot");
const mascotHat = mascot.querySelector(".mascot-hat");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let danceAnimations = [];
const moonwalkDuration = 2400;
// Each glide moves the body 22px left while the supporting toe moves 22px right relative to it.
// During the short pauses, both shoes stay in place as the heels swap roles.
const moonwalkOffsets = [0, .10, .27, .30, .47, .50, .67, .70, .87, .91, .95, .951, 1];

mascot.addEventListener("click", () => {
  danceAnimations.forEach((animation) => animation.cancel());
  if (reducedMotion.matches) {
    danceAnimations = [mascot.animate({ filter: ["brightness(1)", "brightness(1.3)", "brightness(1)"] }, 200)];
    return;
  }

  const glide = mascot.animate({
    offset: moonwalkOffsets,
    translate: [0, 0, -22, -22, -44, -44, -66, -66, -88, -88, -88, 0, 0].map((x) => x + "px 0"),
    opacity: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1],
  }, moonwalkDuration);

  const feet = [
    { side: "left", x: [0, -11, 11, 11, -11, -11, 11, 11, -11, -11, -11, 0, 0], heel: [0, 42, 42, 0, 0, 42, 42, 0, 0, 0, 0, 0, 0] },
    { side: "right", x: [0, 11, -11, -11, 11, 11, -11, -11, 11, 11, 11, 0, 0], heel: [0, 0, 0, 42, 42, 0, 0, 42, 42, 0, 0, 0, 0] },
  ];
  const footwork = feet.flatMap(({ side, x, heel }) => {
    const leg = mascot.querySelector(".mascot-leg-" + side);
    return [
      leg.animate({ offset: moonwalkOffsets, translate: x.map((position) => position + "px 0") }, moonwalkDuration),
      leg.querySelector(".mascot-shoe").animate({ offset: moonwalkOffsets, rotate: heel.map((degrees) => degrees + "deg") }, moonwalkDuration),
    ];
  });

  const arms = [
    { side: "left", swing: [0, -18, 16, 13, -20, -16, 18, 14, -16, 0, 0, 0, 0] },
    { side: "right", swing: [0, 14, -20, -16, 17, 13, -18, -13, 19, 0, 0, 0, 0] },
  ].map(({ side, swing }) => mascot.querySelector(".mascot-arm-" + side).animate({
    offset: moonwalkOffsets,
    rotate: swing.map((angle) => angle + "deg"),
  }, moonwalkDuration));
  const hat = mascotHat.animate({
    offset: moonwalkOffsets,
    translate: [0, -3, 0, -2, 0, -2, 0, -2, 0, 0, 0, 0, 0].map((y) => "0 " + y + "px"),
    rotate: [0, 8, -6, 5, -7, 5, -7, 6, -5, 0, 0, 0, 0].map((angle) => angle + "deg"),
  }, moonwalkDuration);
  danceAnimations = [glide, ...footwork, ...arms, hat];
});

const importButton = get("import-inventory");
importButton.addEventListener("click", async () => {
  if (saving || !confirm("Import cigars and humidor names saved in this browser?")) return;
  saving = true;
  importButton.disabled = true;
  try {
    state = await requestInventory({ action: "import", ...browserInventory });
    importButton.hidden = true;
    try {
      localStorage.setItem(key + "-imported", "1");
    } catch {
      // Import is already saved in D1.
    }
    render();
    setSyncStatus("Browser inventory imported. Your inventory syncs across devices.");
  } catch (failure) {
    setSyncStatus(failure.message);
  } finally {
    saving = false;
    importButton.disabled = false;
  }
});

async function loadInventory() {
  try {
    state = await requestInventory();
    render();
    ready = true;
    importButton.hidden = !browserInventory;
    setSyncStatus("Your inventory syncs across devices.");
  } catch (failure) {
    setSyncStatus(failure.message);
  }
}
render();
loadInventory();
</script>
</body>
</html>`;

export default {
  fetch(request, env, ctx) {
    const path = new URL(request.url).pathname;
    if (path === "/api/inventory") return inventory(request, env, ctx);
    if (path !== "/" && path !== "/humidor.webp") {
      return new Response("Page not found", { status: 404 });
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method not allowed", {
        status: 405,
        headers: { Allow: "GET, HEAD" },
      });
    }
    const image = path === "/humidor.webp";
    const body = image ? Uint8Array.from(atob(heroImage), (char) => char.charCodeAt(0)) : page;
    return new Response(request.method === "HEAD" ? null : body, {
      headers: {
        "Content-Type": image ? "image/webp" : "text/html; charset=utf-8",
        "Cache-Control": image ? "public, max-age=3600" : "no-cache",
        "X-Robots-Tag": "noindex",
      },
    });
  },
};
