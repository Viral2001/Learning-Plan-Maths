// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch9_viral_newtools/class7_ch9_six_congruent_pieces.html ("Six Congruent Pieces", M5.S25.T25.C152.2D1; the HTML's own id was class7_ch9_six_congruent_pieces).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M5.S25.T25.C152.2D1';
const DONE_ID = TOOL_ID + '.DONE';

const CSS = `
#vroot{overflow:hidden;position:absolute;inset:0;background:#fff;font-family:"Noto Sans Devanagari","Noto Sans Gujarati","Segoe UI",system-ui,Arial,sans-serif}
  #wrap{position:absolute;left:50%;top:50%;width:min(var(--bw),calc(var(--bh)*1.777778));height:min(calc(var(--bw)*.5625),var(--bh));transform:translate(-50%,-50%);background:#fff}
  #eng{position:absolute;display:block;margin:0;visibility:hidden;border-radius:26px;overflow:hidden;background:#F4B040;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;touch-action:none;overscroll-behavior:none}
  #scene{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
  #ui{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;user-select:none;-webkit-user-select:none;touch-action:manipulation}
  #ui .btn,#ui [data-hit]{pointer-events:all}
  #ui text,#scene text{text-rendering:geometricPrecision}
  #scene [data-hit]{cursor:pointer;outline:none}
  .btn{cursor:pointer;outline:none}
  .btn .face{transition:filter .12s ease}
  .btn:hover .face{filter:brightness(1.07) saturate(1.04)}
  .btn:active .face{opacity:.8}
  .btn:focus-visible .face{stroke:#1B3A5A;stroke-width:6px}
  .off{opacity:.42;cursor:default}
  .np-shake{animation:npShake .5s ease-in-out 1 both}
  @keyframes npShake{0%,100%{transform:translateX(0)}15%{transform:translateX(-22px)}35%{transform:translateX(18px)}55%{transform:translateX(-12px)}75%{transform:translateX(7px)}}
  .np-pop{transform-box:fill-box;transform-origin:center;animation:npPop .5s cubic-bezier(.2,1.4,.4,1) 1 both}
  @keyframes npPop{0%{transform:scale(.2);opacity:0}60%{transform:scale(1.3);opacity:1}100%{transform:scale(1);opacity:1}}
  .np-lay{transform-box:fill-box;transform-origin:center;animation:npLay .35s ease-out 1 both}
  @keyframes npLay{0%{transform:scale(.95);opacity:0}100%{transform:scale(1);opacity:1}}
  .np-drop{animation:npDrop .45s cubic-bezier(.3,1.3,.5,1) 1 both}
  @keyframes npDrop{0%{transform:translate(0,-70px);opacity:0}100%{transform:translate(0,0);opacity:1}}
  .np-fold{transform-box:fill-box;transform-origin:center;animation:npFold .55s ease-in-out 1 both}
  @keyframes npFold{0%{transform:scaleY(1)}35%{transform:scaleY(.86)}100%{transform:scaleY(1)}}
  .np-fade{animation:npFade .4s ease-out 1 both}
  @keyframes npFade{0%{opacity:0}100%{opacity:1}}
  .np-fadeout{animation:npFadeOut .45s ease-in 1 both}
  @keyframes npFadeOut{0%{opacity:1}100%{opacity:0}}
  .np-slide{animation:npSlide .5s cubic-bezier(.3,1.1,.5,1) 1 both}
  @keyframes npSlide{from{transform:translate(var(--fx),var(--fy))}to{transform:translate(var(--tx),var(--ty))}}
  .np-draw{animation:npDraw .62s linear 1 both}
  @keyframes npDraw{0%{stroke-dashoffset:var(--L);opacity:1}52%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}
  .np-crease{animation:npCrease .5s ease-out 1 both}
  @keyframes npCrease{0%{opacity:0;stroke-dashoffset:var(--L)}100%{opacity:1;stroke-dashoffset:0}}
  .np-ring{transform-box:fill-box;transform-origin:center;animation:npRing .8s ease-out 1 both}
  @keyframes npRing{0%{transform:scale(.7);opacity:.9}100%{transform:scale(2.8);opacity:0}}
  .np-spark{transform-box:fill-box;transform-origin:center;animation:npSpark .8s ease-out 1 both}
  @keyframes npSpark{0%{transform:translate(0,0) scale(1);opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(.3);opacity:0}}
  .np-glow{animation:npGlow .9s ease-out 1 both}
  @keyframes npGlow{0%{stroke-width:10px}100%{stroke-width:3px}}
  .np-cardin{transform-box:fill-box;transform-origin:center;animation:npCardIn .55s cubic-bezier(.2,1.3,.4,1) 1 both}
  @keyframes npCardIn{0%{transform:scale(.6);opacity:0}100%{transform:scale(1);opacity:1}}
  .np-confetti{transform-box:fill-box;transform-origin:center;animation-name:npFall;animation-timing-function:linear;animation-iteration-count:1;animation-fill-mode:both}
  @keyframes npFall{0%{transform:translateY(0) rotate(0deg);opacity:0}8%{opacity:1}85%{opacity:1}100%{transform:translateY(1000px) rotate(540deg);opacity:0}}
  .np-bob{transform-box:fill-box;transform-origin:center bottom;animation:npBob 1.8s ease-in-out infinite}
  @keyframes npBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
  .np-halo{animation:npHalo 1.2s ease-in-out 3 both}
  @keyframes npHalo{0%,100%{opacity:.25}50%{opacity:.95}}
  @media (prefers-reduced-motion:reduce){.np-shake,.np-pop,.np-lay,.np-drop,.np-fold,.np-fade,.np-fadeout,.np-slide,.np-crease,.np-glow,.np-cardin{animation:none}.np-ring,.np-spark,.np-confetti,.np-draw{display:none}.np-halo{animation:none;opacity:.7}.np-bob{animation:none}}
`;

type Lang = 'en' | 'hi' | 'gu';
const normLang = (l: any): Lang => (l === 'hi' || l === 'gu' ? l : 'en');

// the HTML's markup minus #lang; no children are ever rendered into #scene / #ui by React (the engine draws them),
// and the memo keeps React from ever reconciling them
const Stage = React.memo(function Stage() {
  return (
    <div id="vroot">
      <div id="wrap">
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Six Congruent Pieces board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Six Congruent Pieces"></svg>
</div>
    </div>
  );
});

function boot(opts: { lang: Lang; muted: boolean }) {
  const __off: Array<() => void> = [];
  const __tm = new Set<number>(), __iv = new Set<number>(), __raf = new Set<number>();
  const __ctx: any[] = [];
  const __wl = (t: string, f: any, o?: any) => { window.addEventListener(t, f, o); __off.push(() => window.removeEventListener(t, f, o)); };
  const __dl = (t: string, f: any, o?: any) => { document.addEventListener(t, f, o); __off.push(() => document.removeEventListener(t, f, o)); };
  const __ac = (c: any) => { __ctx.push(c); return c; };
  const setTimeout = (f: any, ms?: number, ...a: any[]) => { const id = window.setTimeout(() => { __tm.delete(id); f(...a); }, ms); __tm.add(id); return id; };
  const setInterval = (f: any, ms?: number) => { const id = window.setInterval(f, ms); __iv.add(id); return id; };
  const requestAnimationFrame = (f: any) => { const id = window.requestAnimationFrame((t) => { __raf.delete(id); f(t); }); __raf.add(id); return id; };
  const location = { search: '?lang=' + opts.lang };   // the engine reads ?lang= once, at start

  // ---- the HTML's script, verbatim apart from window/document.addEventListener -> __wl/__dl and new AudioContext() -> __ac() ----
(function () {
"use strict";
/* Six Congruent Pieces · M5.S25.T25.C152.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 9 Geometric Twins.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,UklGRlYJAABXRUJQVlA4IEoJAAAQggCdASrQAuABPnk8mkqko6WhoTQJMLAPCWlu+DnpozPqmKWzQNpTnPZLcu4AvLM6PfmA83PzsN+E9ACyqDJ0IppVx1m1cdZtXHWbVx1m1cdZtXHWbVx1m1cdZtXHWbVx1m1cdZtXHWbVx1m1cdZtXHWbVx1m1cdZtXHWbVx1m1cdZtXHWcttMFBHs/2jq1XHWbVx1m1cdZtXHWmpKaVcdZtXHWbVx1m1cdZtXHWbVx1m1cdZtXHWbVx1m1cdZtXHWbVx1m1cdZtXHWbVx1m1cdZtXHWbVx1m1cdZtXHWbVx1m1cdZtXHWbVyfz94YYPCrEZgbCrEZgbCrEZgbCrEZgbCrEZgbCrEZUwuSdqyDtHVquO2VvsFPv1QJmi2rZOOn9YggO9qKlHjYBc3xiKpTg4aXuwzFSjyYZRWA5GmCLYlpKQ3zzCUdRNkeSUXt4/SUvHFCgjSrjrNvX4kp8gV8WtqFge6QfPovvVeo4P+gBhOwjr/USlhZ7UybR9XHWbVyF3N1PGlXAEWjsjU9Wi3fdE4Ts0D7o6tRlfqMlarjrNvX4iy+rxD+ATYHXacxRuwQfWjU8aVcE4fUZK1XHWbevxFy7Dl1WYdjPSHwlME8xAkRIU1Hl2K/UZK1XHWbevo2rg6ChYfR1p0JXPpvMJTnUS1b8hk0FhIs/7wO4EKBFHmvDcqU+VIeYBp/JIi7lrk50DBlF/lOYBNOmXtMJTnUSrmx/5LV+mU55QUEeUehe9r44psrHxaT5xIb3gMEYhKGcbGbw0SG+bgSjqpQ76O8HOZITwRZAV4d1FUh03mEo6qUO+IAJi3cmPAwUdWq462dgKQ7f7cR7OxPSNJpTFifNp+WxZTNpOP59OfqMTkPvGFZJTSrqWTo3I+cghA+66nr1SUtGKcQo097O+hSdqv6mT+HxNKRSq9mFRC3vS4S5XtAJ7s4yJMzUYEmx03cWSpgnly33j/Id59jfZ5XvV8/C2eJtLKHxatFdC7cjpU4DlGE8ixMFBHkfqZM7ajw3QyQijQ4CUQ59N5hIQ11LUg4ktVq8hcgPpLhM5x1OqlEOfS4pYctiISosz/CDuNqZmOonEMHTbdB9CeJ7Se/va5/kO8+0cTfoPe1c+hlgqIxehS4QgXp1PJF0rQd5cia/2B6Ws0OQzo/gCo3OB12jq1XHWbVx1m1cdZtXBxgd6sUsdYlXHWbVx1m1cdZtXHWbVx1m1cdZtXHWbVx1m1cdZtXHWbVx1m1cdZtXHWbVx1m1cdZtXHWbVx1m1cdZtXHWbVx1m1cdZtXIQ3z7R1arjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46zauOs2rjrNq46cAAD+/w7PQAAAAICAAAAADOTFCCwDLvITR5ArNAiXqujx4owXxcpAM7TMDXAAPNpqvYoU2NuUC3N/31y7F0RJ5l5YdXcAADC1wBOdkhzRdn6YZrZy6xhkRsU0EAAAtUwGD6dyESmDU0V8pBMVotChY5YGOv9NUEbfZD/EOHmzmucRhU/ofLxJ2uwV7yGbtClwJBnYEL4qygir/a6GD3aPcANp/71VYKCDvDid/so7r8SLK2jG23I0lk776C0vO9PW6OTtfFC1DR64mClA3xIftzX0FffhhNMNFpswctKJxjpvnq8tgoWu4oQTKAzBk0/wlVe3AsBZcj8PNytlMWWGGVFZyjb9xdXosTW07+mSmwwJQnPILjGg4E3Db5uzgChwFSG2SUKkzIBgwn5l64Bb7gIuavusXe8u+bXfIMLcWntdITGLECAAyKksMhMFDHwrUrKtbh7AAhTWIBPi98o7L2AKbJ5uGsZFWGeyzK0SqcgUbYeiRagKP2dn51eB1ebL/tz6owyUT35GwsK7krIdA6+rKJkTnOXT/ZsRgQsu4KkvJMKdpv7pxAgZ6/qWePi0sBs+f2Vi8wp4y9//logmFp0x6eLZqZpewGaKzSk9lDS/cqFgCYwLQmLjEQLxR+8ENs2JJcHGyjCfYa223Qp2JvIFp8mndLklcwntp4Ai7s8l4JUtyXw7jcUJIlHXXI9BG2JdUM/V4ij+ygimoR7DudCFdgIcuCcDRVHZxgExJh9cUymfBVoNsdw0qM2ptBObgAu73a5GZbHqwOAcuRIQ/XfS33ze1hrk1HpEPok4E3DRvR91D1yYBJA2eSH6XS2qs3wYMfc0u9azy9Y9ulg+vlmKaQkZvlRjHOK2OGWb4YqLDf7EjgFwU7+98DIvZ+QJF8an/lZN6FDNXrtn6NgaWALqnvhnwvyLytoGkyBIEpl5X3ERs4wt+wAFWBJ6g4CpCFy4ycizZCUqRFr+WX3WHGuUyEM4AYkWkCkbEYd/Fntez18re/R46y0m22rDxYPSB7PLJgQycyQn178yAKhtVo/IDrI+JNvo7iJ9Aw1+bezikFYwSP49cMA8VqOoz0PuPFbLXdcAz0EffKZDt6EHgjZ1B1wHoJBTL48WpLdhRTRKrFT9FqYusAwRuQf15VSAL4ou2g0Fxf4ek01Ez2Yddc/4KQrD8sZcFV5xR6ENxTelnMjzUHT3ohEIF10F3hnMv5rpqFO+/ImXPpnp+mwv33fXOh5o50b/KEtCD6mfLMcXEQNcAiYYgAiQSXQriMzMkEUVvXaqmN1KV6YgqvPMZIpWnMFmWNmZOBwgSXJEPWQlqyiqnZu1RMCMJZiH0mlSVgBe/VOMgaaoprugiWmihO1mcut9FUR5VyenhkTynnDVoAzE5Mxh23zHUtRo8rS8tKAaLXYUNVEJAUYcLboF94yfjEszaKpne0F2e4OcgSi+hU1Z7kCaHJfm3aqSUdUTVOKsIJI6Fx1qXFtM9BB/fcMXjNC2zqIXP8O5Ze99BcYyfbIMUoVrgMoSyJMsQBYrxPUkfjo+XXD+zRPoSqmYEw8KkyGPJiJ4GegrY8q/W8jVy00527S8bvmixlD3KQg9y2mqV5t/74DCVgS/3BqNfyQAD66D/3DE0lx4jPRkiPiAAATgM/GeKZkJWIZTCwZWRs0L4fKjathyAAcy5Uspy1Ux2AdpJAjrI9qCbQdZb8a6Uou8vAwIjcumSLiCFL8XrkIIu06++wyGC1sJX2eq1MwW6vZ5OcwEE+EAAVM2sgAAAA=="};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M5.S25.T25.C152.2D1", DONE_ID = TOOL_ID + ".DONE";
var qs = new URLSearchParams(location.search);
var lang = (qs.get("lang") === "hi" || qs.get("lang") === "gu") ? qs.get("lang") : "en";
var hosted = window.parent !== window;
var LI = { en: 0, hi: 1, gu: 2 };

/* ------------------------------------------------------------ words (en / hi / gu) ---- */
var STR = {
  start: ["Start", "शुरू करें", "શરૂ કરો"], next: ["Next", "आगे", "આગળ"], check: ["Check", "जाँचें", "તપાસો"], finish: ["Finish", "पूरा करें", "પૂરું કરો"],
  hint: ["hint", "संकेत", "સંકેત"], hintTitle: ["Working", "हल", "ઉકેલ"],
  pts: ["{n} pts", "{n} अंक", "{n} ગુણ"], score: ["Score {a} of {b}", "{b} में से {a} सही", "{b} માંથી {a} સાચા"],
  wellDone: ["Well done!", "शाबाश!", "શાબાશ!"], playAgain: ["play again", "फिर से खेलें", "ફરી રમો"],
  firstTime: ["{a} of {b} first time", "{b} में से {a} पहली बार में", "{b} માંથી {a} પહેલી વારમાં"],
  undo: ["Undo", "वापस", "પાછું"]
};
function tr(k, slots) {
  var e = STR[k]; if (!e) return k;
  var s = e[LI[lang]] || e[0];
  if (slots) for (var j in slots) s = s.split("{" + j + "}").join(String(slots[j]));
  return s;
}

/* ------------------------------------------------------------ tokens ---- */
var T = { hero: 112, display: 72, xl: 56, speech: 44, prompt: 40, label: 32, micro: 31 };
var BOLD = 700, REG = 400;
var FONT = '"Noto Sans Devanagari","Noto Sans Gujarati","Segoe UI",system-ui,Arial,sans-serif';
var C = { ink: "#1D2330", inkSoft: "#5B6475", hair: "#DAD5C8", accent: "#2F5D8A", accentLight: "#4E81B6", accentDark: "#1B3A5A", accentPale: "#E3ECF6",
  brand: "#B33F2B", good: "#2E8540", goodDark: "#1D5E2B", goodPale: "#E2F3E5", warm: "#C4841D", warmDark: "#8A5410", warmPale: "#FFF3DA",
  coral: "#D9604C", coralLight: "#E8806D", coralDark: "#A63E2E", star: "#F2B705", starEdge: "#C48A00", pill: "#4A5A70",
  frame: "#F4B040", cloth: "#FFF8E8", hem: "#E8743B", purple: "#5B55E7", edge: "#5A3A12" };
var L = { bubble: { x: 40, y: 830, w: 1106, h: 50 }, bar: { x: 1164, y: 830, w: 396, h: 50 }, next: { x: 1210, y: 830, w: 350, h: 50 }, ixs: [1380, 1460, 1540], iy: 40, ir: 32 };
var TOUCH = 104, STUCK_MS = 50000;

/* ------------------------------------------------------------ text fitting ---- */
var mctx = document.createElement("canvas").getContext("2d"), mcache = {};
function measure(s, size, w) {
  var k = (w || BOLD) + "|" + size + "|" + s; if (mcache[k] != null) return mcache[k];
  mctx.textRendering = "geometricPrecision"; mctx.font = (w || BOLD) + " " + size + "px " + FONT;
  var v = mctx.measureText(s).width; mcache[k] = v; return v;
}
function fitSize(s, w, sizes, wt) { for (var i = 0; i < sizes.length; i++) if (measure(s, T[sizes[i]], wt) <= w) return sizes[i]; return sizes[sizes.length - 1]; }
function wrapLines(s, w, size, wt) {
  var words = s.split(/\s+/).filter(Boolean), out = [], cur = "";
  words.forEach(function (wd) { var t = cur ? cur + " " + wd : wd; if (!cur || measure(t, size, wt) <= w) cur = t; else { out.push(cur); cur = wd; } });
  if (cur) out.push(cur); return out.length ? out : [""];
}
function layoutData(s, w, sizes) {   /* the card grows (up to 3 lines) before the type steps down */
  for (var i = 0; i < sizes.length; i++) { var ls = wrapLines(s, w, T[sizes[i]]); if (ls.length <= 3) return { size: sizes[i], lines: ls }; }
  var k = sizes[sizes.length - 1]; return { size: k, lines: wrapLines(s, w, T[k]) };
}
function cardH(n) { return n <= 1 ? 96 : n === 2 ? 150 : 204; }

/* ------------------------------------------------------------ svg helpers ---- */
var ui = document.getElementById("ui"), scene = document.getElementById("scene"), engEl = document.getElementById("eng");
function el(tag, a, parent) {
  var n = document.createElementNS(NS, tag);
  if (a) for (var k in a) if (a[k] != null && a[k] !== false) n.setAttribute(k, a[k]);
  if (parent) parent.appendChild(n); return n;
}
function grp(parent, a) { return el("g", a || {}, parent); }
function txt(parent, s, x, y, o) {
  o = o || {}; var size = T[o.size || "label"], wt = o.weight || BOLD;
  if (o.maxw) { size = T[fitSize(s, o.maxw, o.sizes || [o.size || "label", "micro"], wt)]; }
  var t = el("text", { x: x, y: y, "font-size": size, "font-weight": wt, "text-anchor": o.anchor || "start", fill: o.fill || C.ink, "font-family": FONT }, parent);
  t.textContent = s; return t;
}
function now() { return Date.now(); }
function animD(t0, delay, ms) { var e = now() - (t0 || 0); return t0 && e < delay + ms ? "animation-delay:" + Math.round(delay - e) + "ms" : null; }
function anim(t0, ms) { var e = now() - (t0 || 0); return t0 && e >= 0 && e < ms ? "animation-delay:-" + Math.round(e) + "ms" : null; }
function frac(parent, s, cx, cy, size, fill) {   /* "a/b" drawn stacked; anything else drawn as text */
  var m = /^(\d+)\/(\d+)$/.exec(s);
  if (!m) { txt(parent, s, cx, cy + size * 0.35, { anchor: "middle", fill: fill }).setAttribute("font-size", size); return; }
  var tw = Math.max(measure(m[1], size), measure(m[2], size)) + 14;
  txt(parent, m[1], cx, cy - size * 0.27, { anchor: "middle", fill: fill }).setAttribute("font-size", size);   /* air above the bar: at -0.12 / 0.88 the two glyph boxes overlapped (qa OVERLAP "4" x "10") */
  el("line", { x1: cx - tw / 2, x2: cx + tw / 2, y1: cy, y2: cy, stroke: fill, "stroke-width": Math.max(3, size * 0.07), "stroke-linecap": "round" }, parent);
  txt(parent, m[2], cx, cy + size * 1.0, { anchor: "middle", fill: fill }).setAttribute("font-size", size);
}
var FRACRE = /^(\d+ )?\d+\/\d+$/;
function fracLabel(parent, s, cx, cy, size, fill) {   /* "a/b" or the mixed number "w a/b" */
  var m = /^(\d+) (\d+\/\d+)$/.exec(s);
  if (!m) { frac(parent, s, cx, cy, size, fill); return; }
  var fs = size * 0.82, ww = measure(m[1], size), p = m[2].split("/"), fw = Math.max(measure(p[0], fs), measure(p[1], fs)) + 14, tot = ww + 12 + fw, x0 = cx - tot / 2;
  txt(parent, m[1], x0 + ww / 2, cy + size * 0.35, { anchor: "middle", fill: fill }).setAttribute("font-size", size);
  frac(parent, m[2], x0 + ww + 12 + fw / 2, cy, fs, fill);
}
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function lcm(a, b) { return a / gcd(a, b) * b; }

/* ------------------------------------------------------------ defs, overlay ---- */
var defs = el("defs", null, ui), main = el("g", null, ui);
var overlay = el("g", { "pointer-events": "none" }, ui);
(function () {
  function lg(id, a, b) { var g = el("linearGradient", { id: id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); el("stop", { offset: 0, "stop-color": a }, g); el("stop", { offset: 1, "stop-color": b }, g); }
  lg("gAccent", C.accentLight, C.accent); lg("gSurface", "#fff", "#F8FAFD"); lg("gPale", "#fff", C.accentPale); lg("gStar", "#FFE27A", C.star);
  function sh(id, dy, bl, op) { var f = el("filter", { id: id, x: "-20%", y: "-20%", width: "140%", height: "150%" }, defs); el("feDropShadow", { dx: 0, dy: dy, stdDeviation: bl / 2, "flood-color": "#1D2330", "flood-opacity": op }, f); }
  sh("fCard", 4, 7, 0.14); sh("fPanel", 6, 10, 0.12);
})();

/* ------------------------------------------------------------ the engine hooks a tool supplies ---- */
var ENG = null, SESSION = 0;
/* ENG = { rounds, steps(r), reset(r), task(r,id,w), say(r,id,w), ready(r,id,w), judge(r,id,w), reveal(r,id,w), pick(r,id),
           msg(r,id,kind,j), hints(r,id,w), working(r), truth(r), draw(g,bw,bh,sd), snap(r,w,id), taps(r,id,w), onHint(r,id,w,rung), onStep(r,id,w), pts(id), cmds } */
function roundOf() { return ENG.rounds[S.i]; }
function stepsOf() { return ENG.steps(roundOf()); }
function stepId() { return stepsOf()[S.si]; }
function isPick(id) { return id.indexOf("pick") === 0; }
function lastStep() { return S.si >= stepsOf().length - 1; }
function A(fn) { return function (e) { if (S.screen !== "walk" || S.closed || S.guide) return; R.lastAct = now(); fn(e); invalidate(); }; }   /* an action on the board */

/* ------------------------------------------------------------ state ---- */
var S = null, R = { timers: [], sound: true, starsIn: 0, starAt: [], doneAt: 0, finishedFired: false, lastAct: 0, fx: {}, guideSeen: {} };
function freshState(walk) {
  return { screen: walk ? "walk" : "intro", i: 0, si: 0, tries: {}, chosen: null, w: {}, hintRung: 0, hintCard: false, hintPaid: [],
    closed: false, missed: false, revealed: false, points: 0, score: 0, results: [], firstTry: [], visited: [], finished: false,
    pill: { text: "", kind: "info", at: 0 } };
}
function later(ms, fn) { var id = setTimeout(fn, ms); R.timers.push(id); }
function clearTimers() { R.timers.forEach(clearTimeout); R.timers = []; }
function say(text, kind) { S.pill = { text: text, kind: kind || "info", at: now() }; }
function stageSay() { return ENG.say(roundOf(), stepId(), S.w); }

/* ------------------------------------------------------------ sound ---- */
var actx = null;
function ac() {
  if (!R.sound) return null;
  if (!actx) { var AC = window.AudioContext || window.webkitAudioContext; if (AC) { try { actx = __ac(new AC()); } catch (e) { actx = null; } } }
  if (actx && actx.state === "suspended") { try { actx.resume(); } catch (e) {} }
  return actx;
}
function blip(f, at, dur, type, gain) {
  var a = ac(); if (!a) return; var o = a.createOscillator(), g = a.createGain();
  o.type = type || "triangle"; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, a.currentTime + at); g.gain.exponentialRampToValueAtTime(gain || 0.14, a.currentTime + at + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + at + dur); o.connect(g); g.connect(a.destination); o.start(a.currentTime + at); o.stop(a.currentTime + at + dur + 0.02);
}
var sfx = {
  ok: function () { [659.25, 880, 1174.66].forEach(function (f, i) { blip(f, i * 0.075, 0.2); }); blip(1567.98, 0.16, 0.18, "sine", 0.09); },
  miss: function () {
    var a = ac(); if (!a) return;
    [[392, 330], [294, 233]].forEach(function (pr, i) {
      var o = a.createOscillator(), g = a.createGain(), t0 = a.currentTime + i * 0.13; o.type = "sine";
      o.frequency.setValueAtTime(pr[0], t0); o.frequency.exponentialRampToValueAtTime(pr[1], t0 + 0.16);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.11, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.2);
      o.connect(g); g.connect(a.destination); o.start(t0); o.stop(t0 + 0.24);
    });
  },
  tick: function () { blip(880, 0, 0.08, "sine", 0.06); },
  pop: function () { blip(620, 0, 0.07, "triangle", 0.08); blip(930, 0.05, 0.08, "triangle", 0.06); },
  fold: function () { blip(240, 0, 0.09, "sawtooth", 0.05); blip(420, 0.05, 0.08, "triangle", 0.06); },
  win: function () { [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { blip(f, i * 0.13, 0.26); }); [1318.51, 1567.98].forEach(function (f, i) { blip(f, 0.52 + i * 0.13, 0.3, "sine", 0.1); }); }
};
__dl("visibilitychange", function () { if (document.hidden && actx && actx.state === "running") actx.suspend(); });

/* ------------------------------------------------------------ host events (only when framed) ---- */
function post(m) { try { if (hosted) window.parent.postMessage(m, "*"); } catch (e) {} }
function ev(name, detail) { post({ type: "event", name: name, detail: detail }); }

/* ------------------------------------------------------------ confetti ---- */
function confetti(n) {
  var cols = [C.accent, C.coral, C.good, C.star, C.accentLight, C.warm], g = el("g", { "pointer-events": "none" }, overlay);
  for (var i = 0; i < n; i++) {
    var w = 12 + Math.random() * 14, x = 40 + Math.random() * 1520, d = 2.2 + Math.random() * 1.8;
    el("rect", { x: x, y: -40 - Math.random() * 60, width: w, height: w * 0.55, rx: 3, fill: cols[i % cols.length], class: "np-confetti",
      style: "animation-duration:" + d.toFixed(2) + "s;animation-delay:" + (Math.random() * 0.7).toFixed(2) + "s" }, g);
  }
  setTimeout(function () { if (g.parentNode) g.parentNode.removeChild(g); }, 6500);
}

/* ------------------------------------------------------------ flow ---- */
function stageTask() { return ENG.task(roundOf(), stepId(), S.w); }
function enterRound(i) {
  clearTimers(); animUntil = 0;
  i = Math.max(0, Math.min(SESSION - 1, i | 0));
  S.i = i; S.si = 0; S.tries = {}; S.chosen = null; S.w = ENG.reset(ENG.rounds[i]); S.hintRung = 0; S.hintCard = false;
  S.closed = false; S.missed = false; S.revealed = false; S.visited[i] = true; S.screen = "walk"; R.fx = {};
  S.guide = null;   /* a tool with ENG.guide shows its "How to play" card the first time each kind of round opens */
  if (ENG.guide) { var gk = ENG.guideKey(ENG.rounds[i]); if (!R.guideSeen[gk]) { R.guideSeen[gk] = 1; S.guide = gk; } }
  say(stageSay()); R.lastAct = now(); invalidate();
}
function startTool() { if (S.screen !== "intro") return; enterRound(0); }
function restartSession() { clearTimers(); R.starsIn = 0; R.starAt = []; R.guideSeen = {}; S = freshState(true); enterRound(0); }
function goHome() { clearTimers(); R.starsIn = 0; R.starAt = []; R.guideSeen = {}; S = freshState(false); invalidate(); }
function ptsOf(id) { return (ENG.pts && ENG.pts(id)) || (isPick(id) ? [40, 20] : [60, 30]); }
function addPoints(id, tries) { var t = ptsOf(id); S.points += tries === 1 ? t[0] : t[1]; }
function advance() {   /* the next step of this round, or the round is done */
  S.si++; S.chosen = null; S.hintRung = 0; S.hintCard = false; R.fx = {};
  if (ENG.onStep) ENG.onStep(roundOf(), stepId(), S.w);
}
function stepDone(id, line) {
  addPoints(id, (S.tries[id] || 0) + 1); S.tries[id] = (S.tries[id] || 0) + 1; sfx.ok(); say(line, "good");
  if (lastStep()) closeRound(true); else advance();
}
function stepMiss(id, why, onReveal) {
  S.tries[id] = (S.tries[id] || 0) + 1; S.missed = true; ev("answer_incorrect", { index: S.i, stage: id });
  if (S.tries[id] < (ENG.maxTries ? ENG.maxTries(roundOf()) : 2)) { sfx.miss(); say(why, "miss"); return; }
  sfx.miss(); S.revealed = true; ev("solution_revealed", { index: S.i, stage: id }); onReveal();
  if (lastStep()) closeRound(false); else advance();
}
function softMiss(text) { sfx.miss(); S.missed = true; say(text, "miss"); invalidate(); }   /* a refused action: it does not use up a try */
function closeRound(solved) {
  S.closed = true; S.results[S.i] = solved && !S.revealed; S.firstTry[S.i] = !S.missed;
  S.score = S.results.filter(Boolean).length; S.hintCard = false;
  if (solved && !S.revealed) { confetti(26); ev("answer_correct", { index: S.i }); }
  ev("step_done", { index: S.i });
  if (S.results.filter(function (x) { return x != null; }).length >= SESSION) ev("bank_done", { answered: SESSION, correct: S.score, total: SESSION });
}
function ready() { var id = stepId(); return isPick(id) ? S.chosen != null : !!ENG.ready(roundOf(), id, S.w); }
function check() {
  if (S.screen !== "walk" || S.closed || S.guide || !ready()) return;
  var r = roundOf(), id = stepId();
  if (isPick(id)) {
    var p = ENG.pick(r, id), ok = S.chosen === p.opts.indexOf(p.ans);   /* the pick is kept as a POSITION, so a language switch cannot unmatch it */
    ev("answer_checked", { index: S.i, stage: id, correct: ok, answer: S.chosen });
    if (ok) { stepDone(id, ENG.msg(r, id, "right")); invalidate(); return; }
    stepMiss(id, ENG.msg(r, id, "miss"), function () { say(ENG.msg(r, id, "ans"), "info"); });
    S.chosen = S.closed ? S.chosen : null; invalidate(); return;
  }
  var j = ENG.judge(r, id, S.w);
  ev("answer_checked", { index: S.i, stage: id, correct: !j });
  if (!j) { stepDone(id, ENG.msg(r, id, "right")); invalidate(); return; }
  stepMiss(id, ENG.msg(r, id, "miss", j), function () { ENG.reveal(r, id, S.w); say(ENG.msg(r, id, "ans"), "info"); });
  invalidate();
}
function choose(v) { if (S.closed || !isPick(stepId())) return; S.chosen = v; sfx.tick(); R.lastAct = now(); if (ENG.onChoose) ENG.onChoose(v); invalidate(); }   /* ENG.onChoose: an opt-in hook (a pick that submits itself) */
function hintLines() { return ENG.hints(roundOf(), stepId(), S.w); }
function askHint(auto) {
  if (S.screen !== "walk" || S.closed || S.guide) return;
  var hs = hintLines(), i = S.i;
  if (!S.hintPaid[i]) { S.hintPaid[i] = true; S.points -= 50; }
  if (S.hintRung < hs.length) { say(hs[S.hintRung], "hint"); if (ENG.onHint) ENG.onHint(roundOf(), stepId(), S.w, S.hintRung); S.hintRung++; S.hintCard = false; }
  else if (!auto) S.hintCard = !S.hintCard;
  R.lastAct = now(); invalidate();
}
function stars() { var f = S.firstTry.filter(Boolean).length / SESSION; return f >= 0.9 ? 3 : f >= 0.6 ? 2 : 1; }
function finishTool() {
  if (S.screen === "intro") return;
  S.screen = "finish"; S.finished = true; R.doneAt = now(); R.starsIn = 0; R.starAt = []; S.hintCard = false;
  sfx.win(); confetti(70); var n = stars();
  for (var k = 0; k < n; k++) (function (kk) { later(500 + 280 * (kk + 1), function () { R.starsIn = Math.max(R.starsIn, kk + 1); R.starAt[kk] = now(); sfx.pop(); invalidate(); }); })(k);
  if (!R.finishedFired) {
    R.finishedFired = true;
    var ia = S.results.filter(function (x) { return x != null; }).length;
    ev("finished", { toolId: TOOL_ID, mediaId: TOOL_ID, doneId: DONE_ID, evaluated: ia > 0, score: S.score, maxScore: SESSION, total: SESSION,
      correctFirstTry: S.firstTry.filter(Boolean).length, itemsAnswered: ia, stars: n, breakdown: S.results.slice(), interactions: [], learned: [] });
  }
  invalidate();
}
function nextOrFinish() { if (!S.closed) return; if (S.i >= SESSION - 1) finishTool(); else enterRound(S.i + 1); }
setInterval(function () {   /* nothing happening for STUCK_MS with no hint showing: offer the next rung */
  if (S && S.screen === "walk" && !S.closed && !S.guide && S.pill.kind !== "hint" && now() - R.lastAct > STUCK_MS) askHint(true);
}, 5000);

/* ------------------------------------------------------------ controls ---- */
function mkTap(g, id, aria, fn, disabled) {
  g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", aria); g.setAttribute("data-hit", id);
  if (disabled) { g.setAttribute("aria-disabled", "true"); return; }
  g.__fn = fn;
  g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); R.lastAct = now(); fn(e); } });
}
/* The page is redrawn from scratch on every change. A redraw between a press and its release would drop the browser's own click and
   leave a button looking dead, so a tap is taken on RELEASE over the same button (found by its data-hit id, not by the node that was pressed). */
var PD = null, FIRED = 0;
function hitOf(e) { var n = e.target; while (n && n !== document) { if (n.getAttribute && n.getAttribute("data-hit")) return n; n = n.parentNode; } return null; }
function fire(h, e) { if (!h || !h.__fn || h.getAttribute("aria-disabled") === "true") return; R.lastAct = now(); h.__fn(e); }
[ui, scene].forEach(function (svg) {
  svg.addEventListener("pointerdown", function (e) { var h = hitOf(e); PD = h ? h.getAttribute("data-hit") : null; });
  svg.addEventListener("pointerup", function (e) { var h = hitOf(e); if (h && PD && h.getAttribute("data-hit") === PD) { FIRED = now(); fire(h, e); } PD = null; });
  svg.addEventListener("click", function (e) { if (now() - FIRED < 500) return; fire(hitOf(e), e); });   /* a keyboard or scripted click */
});
/* Board gestures: a drag or a tap that is not on a button. ENG.pointer(kind, x, y, name, moved) gets BOARD coordinates;
   name = the data-drag of the handle that was pressed ("" for the bare board). Capture stays on the scene, which is never rebuilt,
   so a redraw under the finger cannot drop the gesture. */
var PG = null;
function boardXY(e) {
  var m = scene.getScreenCTM(); if (!m) return null;
  var p = scene.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; var q = p.matrixTransform(m.inverse()); return [q.x, q.y];
}
function dragOf(e) { var n = e.target; while (n && n !== scene) { if (n.getAttribute && n.getAttribute("data-drag")) return n.getAttribute("data-drag"); n = n.parentNode; } return ""; }
scene.addEventListener("pointerdown", function (e) {
  if (!S || S.screen !== "walk" || S.closed || S.guide || !ENG || !ENG.pointer || hitOf(e)) return;
  var xy = boardXY(e); if (!xy) return;
  PG = { id: e.pointerId, name: dragOf(e), x0: xy[0], y0: xy[1], moved: false };
  try { scene.setPointerCapture(e.pointerId); } catch (x) {}
  R.lastAct = now(); ENG.pointer("down", xy[0], xy[1], PG.name, false); invalidate();
});
scene.addEventListener("pointermove", function (e) {
  if (!PG || e.pointerId !== PG.id) return; var xy = boardXY(e); if (!xy) return;
  if (Math.hypot(xy[0] - PG.x0, xy[1] - PG.y0) > 8) PG.moved = true;
  if (S.screen !== "walk" || S.closed) return;
  R.lastAct = now(); ENG.pointer("move", xy[0], xy[1], PG.name, PG.moved); invalidate();
});
function endDrag(e) {
  if (!PG || e.pointerId !== PG.id) return; var xy = boardXY(e) || [PG.x0, PG.y0], g = PG; PG = null;
  try { scene.releasePointerCapture(e.pointerId); } catch (x) {}
  if (S && S.screen === "walk" && !S.closed && ENG.pointer) { ENG.pointer(e.type === "pointercancel" ? "cancel" : "up", xy[0], xy[1], g.name, g.moved); invalidate(); }
}
scene.addEventListener("pointerup", endDrag); scene.addEventListener("pointercancel", endDrag);
var KIND = {
  primary: { fill: "url(#gAccent)", ink: "#fff", stroke: "none" }, ghost: { fill: "#fff", ink: C.accent, stroke: C.hair },
  selected: { fill: "url(#gPale)", ink: C.accentDark, stroke: C.accent }, good: { fill: C.goodPale, ink: C.goodDark, stroke: C.good },
  warm: { fill: C.warmPale, ink: C.warmDark, stroke: C.warm }
};
function button(parent, id, aria, x, y, w, h, label, onTap, o) {
  o = o || {}; var st = KIND[o.selected ? "selected" : (o.kind || "primary")], off = !!o.disabled;
  var g = grp(parent, { class: off && o.dim !== false ? "off" : "btn" }), face = scene.contains(parent) ? st.fill.replace("url(#g", "url(#s") : st.fill;
  el("rect", { class: "face", x: x, y: y, width: w, height: h, rx: o.r != null ? o.r : Math.min(h / 2, 26), fill: face, stroke: st.stroke, "stroke-width": o.kind === "ghost" || o.selected || o.kind === "good" || o.kind === "warm" ? 3 : 0 }, g);
  if (label) {
    if (o.frac && FRACRE.test(label)) fracLabel(g, label, x + w / 2, y + h / 2 - 2, o.fsize || 44, st.ink);
    else txt(g, label, x + w / 2, y + h / 2 + T[o.size || "label"] * 0.35, { anchor: "middle", fill: st.ink, size: o.size || "label", maxw: w - 24, sizes: o.sizes || [o.size || "prompt", "label", "micro"] });
  }
  if (h < TOUCH || w < TOUCH) el("rect", { x: x - Math.max(0, TOUCH - w) / 2, y: y - Math.max(0, TOUCH - h) / 2, width: Math.max(w, TOUCH), height: Math.max(h, TOUCH), fill: "transparent" }, g);   /* a finger target of at least 104 units */
  mkTap(g, id, aria, onTap, off); return g;
}
function iconBtn(parent, id, aria, cx, drawFn, onTap, on) {
  var g = grp(parent, { class: "btn" });
  el("circle", { class: "face", cx: cx, cy: L.iy, r: L.ir, fill: on ? "url(#gAccent)" : "#fff", stroke: on ? "none" : C.hair, "stroke-width": 2 }, g);
  drawFn(g, cx, L.iy, on ? "#fff" : C.accent);
  el("circle", { cx: cx, cy: L.iy, r: TOUCH / 2, fill: "transparent" }, g);
  mkTap(g, id, aria, onTap, false); return g;
}
function card(parent, x, y, w, h, o) {
  o = o || {}; return el("rect", { x: x, y: y, width: w, height: h, rx: o.r || 26, fill: o.fill || "url(#gSurface)", stroke: o.stroke || C.hair, "stroke-width": 3, filter: o.flat ? null : "url(#fCard)" }, parent);
}
function starPath(cx, cy, r) {
  var d = ""; for (var i = 0; i < 10; i++) { var rr = i % 2 ? r * 0.46 : r, a = -Math.PI / 2 + i * Math.PI / 5; d += (i ? "L" : "M") + (cx + rr * Math.cos(a)).toFixed(1) + " " + (cy + rr * Math.sin(a)).toFixed(1) + " "; }
  return d + "Z";
}
function tickMark(parent, cx, cy, s, col) {
  el("path", { d: "M" + (cx - 0.5 * s) + " " + cy + " l" + 0.35 * s + " " + 0.35 * s + " l" + 0.65 * s + " " + -0.75 * s, fill: "none", stroke: col, "stroke-width": Math.max(4, s * 0.22), "stroke-linecap": "round", "stroke-linejoin": "round" }, parent);
}

/* ------------------------------------------------------------ header / pill / dots / footer ---- */
function header(root) {
  var g = grp(root, { "data-band": "header" });
  txt(g, tr("title"), 44, 52, { size: "label", fill: C.brand, maxw: 900 });
  txt(g, tr("pts", { n: Math.max(0, S.points) }), ENG && ENG.guide ? 1246 : 1326, 52, { size: "label", anchor: "end", fill: C.ink, maxw: 200 });
  if (ENG && ENG.guide && S.screen === "walk") iconBtn(g, "core:guide", "how to play", 1300, function (gg, cx, cy, col) { txt(gg, "i", cx, cy + 12, { size: "prompt", anchor: "middle", fill: col }); }, function () { if (!S.closed) { S.guide = ENG.guideKey(roundOf()); R.lastAct = now(); invalidate(); } }, !!S.guide);
  iconBtn(g, "core:hint", "hint", L.ixs[0], function (gg, cx, cy, col) { txt(gg, "?", cx, cy + 13, { size: "prompt", anchor: "middle", fill: col }); }, function () { askHint(false); }, S.hintCard);
  var nav = grp(g, { "data-nav": "1" });
  iconBtn(nav, "core:sound", "sound", L.ixs[1], function (gg, cx, cy, col) {
    el("path", { d: "M" + (cx - 6) + " " + (cy + 10) + " v-24 l17 -5 v24", fill: "none", stroke: col, "stroke-width": 4, "stroke-linejoin": "round", "stroke-linecap": "round" }, gg);
    el("ellipse", { cx: cx - 11, cy: cy + 11, rx: 7, ry: 5.5, fill: col }, gg); el("ellipse", { cx: cx + 6, cy: cy + 6, rx: 7, ry: 5.5, fill: col }, gg);
    if (!R.sound) el("path", { d: "M" + (cx - 20) + " " + (cy - 18) + " l38 36", stroke: col, "stroke-width": 4, "stroke-linecap": "round" }, gg);
  }, function () { R.sound = !R.sound; if (R.sound) sfx.tick(); invalidate(); }, R.sound);
  iconBtn(nav, "core:home", "home", L.ixs[2], function (gg, cx, cy, col) {
    el("path", { d: "M" + (cx - 15) + " " + (cy - 1) + " l15 -13 l15 13", fill: "none", stroke: col, "stroke-width": 4.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, gg);
    el("path", { d: "M" + (cx - 10) + " " + (cy - 1) + " v14 h20 v-14", fill: "none", stroke: col, "stroke-width": 4.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, gg);
  }, goHome, false);
}
function pill(g) {
  var B = L.bubble, p = S.pill, isHint = p.kind === "hint", isMiss = p.kind === "miss", isGood = p.kind === "good";
  var stroke = isMiss ? C.coralDark : isHint ? C.warmDark : isGood ? C.good : C.pill;
  var sk = isMiss ? anim(p.at, 500) : null, fl = anim(isMiss || isGood ? p.at : 0, 900);
  var bg = grp(g, sk ? { class: "np-shake", style: sk } : {});
  el("rect", { x: B.x, y: B.y, width: B.w, height: B.h, rx: 25, fill: "#fff", stroke: stroke, "stroke-width": 3, class: fl ? "np-glow" : null, style: fl }, bg);
  var x0 = B.x + 30, wA = B.w - 60, cy = B.y + B.h / 2;
  if (isMiss) {
    var mp = anim(p.at, 500), md = grp(bg, mp ? { class: "np-pop", style: mp } : {});
    el("circle", { cx: x0 + 17, cy: cy, r: 17, fill: C.coral }, md);
    el("path", { d: "M" + (x0 + 10) + " " + (cy - 7) + " L" + (x0 + 24) + " " + (cy + 7) + " M" + (x0 + 24) + " " + (cy - 7) + " L" + (x0 + 10) + " " + (cy + 7), stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round" }, md);
    x0 += 52; wA -= 52;
  } else if (isGood) {
    var gx = x0 + 17, gp = anim(p.at, 500), gd = grp(bg, gp ? { class: "np-pop", style: gp } : {});
    el("circle", { cx: gx, cy: cy, r: 17, fill: C.good }, gd); tickMark(gd, gx, cy + 1, 18, "#fff");
    var gr = anim(p.at, 800);
    if (gr) {
      el("circle", { cx: gx, cy: cy, r: 17, fill: "none", stroke: C.good, "stroke-width": 3, class: "np-ring", style: gr }, bg);
      var sc = [C.star, C.good, C.accentLight, C.coral];
      for (var q = 0; q < 8; q++) { var qa = q * Math.PI / 4; el("circle", { cx: gx, cy: cy, r: 4.5, fill: sc[q % 4], class: "np-spark", style: gr + ";--dx:" + Math.round(Math.cos(qa) * 46) + "px;--dy:" + Math.round(Math.sin(qa) * 26) + "px" }, bg); }
    }
    x0 += 52; wA -= 52;
  } else if (isHint) {
    var tw = measure(tr("hint"), T.micro) + 28;
    el("rect", { x: x0, y: cy - 17, width: tw, height: 34, rx: 17, fill: C.warm }, bg);
    txt(bg, tr("hint"), x0 + tw / 2, cy + 10, { size: "micro", anchor: "middle", fill: "#fff" });
    x0 += tw + 18; wA -= tw + 18;
  }
  if (p.text) txt(bg, p.text, x0, cy + 11, { size: "label", fill: C.ink, maxw: wA * (lang === "en" ? 1 : 0.98), sizes: ["label", "micro"] });
}
function dots(g) {
  var pitch = SESSION > 6 ? 54 : 66, x1 = 1560, nav = grp(g, { "data-nav": "1" });
  for (var i = 0; i < SESSION; i++) {
    var cx = x1 - pitch * (SESSION - i) + pitch / 2, cy = L.bar.y + L.bar.h / 2, here = i === S.i, doneP = S.results[i] != null || (S.visited[i] && i < S.i);
    var dg = grp(nav, { class: "btn" });
    if (here) el("circle", { cx: cx, cy: cy, r: 12, fill: C.accent }, dg);
    else el("circle", { cx: cx, cy: cy, r: 9, fill: doneP ? "#8FB0D3" : "#fff", stroke: doneP ? "none" : "#B8C4D4", "stroke-width": doneP ? 0 : 2.5 }, dg);
    el("rect", { x: cx - 33, y: 822, width: 66, height: 66, fill: "transparent" }, dg);
    mkTap(dg, "dot:" + i, "Step " + (i + 1) + " of " + SESSION, (function (k) { return function () { if (k !== S.i) enterRound(k); }; })(i), false);
  }
}
function footer(root) {
  var g = grp(root, { "data-band": "footer" });
  if (S.screen === "finish") return;
  pill(g);
  txt(g, tr("score", { a: S.score, b: SESSION }), 1560, 818, { size: "micro", weight: REG, anchor: "end", fill: C.inkSoft, maxw: 380 });
  if (S.closed) {
    var last = S.i >= SESSION - 1;
    el("rect", { x: L.next.x - 6, y: L.next.y - 6, width: L.next.w + 12, height: L.next.h + 12, rx: 31, fill: "none", stroke: C.accentLight, "stroke-width": 5, class: "np-halo" }, g);
    button(g, "core:next", last ? "Finish" : "next", L.next.x, L.next.y, L.next.w, L.next.h, tr(last ? "finish" : "next"), nextOrFinish, { kind: "primary", size: "prompt" });
  } else dots(g);
}

/* ------------------------------------------------------------ the board (marigold frame, cream cloth) ---- */
function placeEngine(x, y, w, h) {
  engEl.style.visibility = "visible";
  engEl.style.left = (x / W * 100) + "%"; engEl.style.top = (y / H * 100) + "%"; engEl.style.width = (w / W * 100) + "%"; engEl.style.height = (h / H * 100) + "%";
}
var PATS = {};
var FLAT = { pap_blue: "#4E7FC0", pap_n: "#FFFDF4", pap_or: "#F08A4B" };
function tex(key) {   /* a generated paper texture as a fill for any shape: "url(#tx_key)"; flat paper colour if the picture is not there */
  if (!IMG[key]) return FLAT[key] || "#fff";
  var id = "tx_" + key; if (!PATS[id]) {
    PATS[id] = 1; var p = el("pattern", { id: id, patternContentUnits: "objectBoundingBox", width: 1, height: 1 }, PATS.sd);
    el("image", { href: IMG[key], x: 0, y: 0, width: 1, height: 1, preserveAspectRatio: "none" }, p);
  }
  return "url(#" + id + ")";
}
function texAt(id, key, x, y, w, h) {   /* a texture pinned to a fixed box (for wedges cut from one picture) */
  if (PATS[id]) return "url(#" + id + ")"; PATS[id] = 1;
  var p = el("pattern", { id: id, patternUnits: "userSpaceOnUse", x: x, y: y, width: w, height: h }, PATS.sd);
  el("image", { href: IMG[key], x: 0, y: 0, width: w, height: h, preserveAspectRatio: "none" }, p); return "url(#" + id + ")";
}
function drawScene(bw, bh) {
  scene.setAttribute("viewBox", "0 0 " + bw + " " + bh);
  while (scene.firstChild) scene.removeChild(scene.firstChild);
  PATS = { sd: el("defs", null, scene) };
  /* the board's own copies of the button gradients: a screenshot tool that serialises #scene on its own cannot see #ui's defs, and a button face
     filled with url(#gAccent) came out white with white text (educator report, C109). button() picks the s* copy for anything inside #scene. */
  [["sAccent", C.accentLight, C.accent], ["sPale", "#fff", C.accentPale]].forEach(function (d) {
    var lgr = el("linearGradient", { id: d[0], x1: 0, y1: 0, x2: 0, y2: 1 }, PATS.sd); el("stop", { offset: 0, "stop-color": d[1] }, lgr); el("stop", { offset: 1, "stop-color": d[2] }, lgr);
  });
  el("rect", { x: 14, y: 14, width: bw - 28, height: bh - 28, rx: 22, fill: C.cloth }, scene);
  el("rect", { x: 26, y: 26, width: bw - 52, height: bh - 52, rx: 14, fill: "none", stroke: C.hem, "stroke-width": 3 }, scene);
  ENG.draw(scene, bw, bh, PATS.sd);
}
function bbtn(parent, id, aria, x, y, w, h, label, fn, o) { return button(parent, id, aria, x, y, w, h, label, A(fn), o); }

/* ------------------------------------------------------------ the question step ---- */
function pickLayout(n, x, y) {
  var o = [], i;
  if (n <= 3) { var hh = n === 2 ? 130 : 118; for (i = 0; i < n; i++) o.push({ x: x, y: y + i * (hh + 12), w: 396, h: hh }); }
  else if (n === 4) for (i = 0; i < 4; i++) o.push({ x: x + (i % 2) * 207, y: y + Math.floor(i / 2) * 142, w: 195, h: 130 });
  else for (i = 0; i < n; i++) o.push({ x: x + (i % 2) * 207, y: y + Math.floor(i / 2) * 124, w: 195, h: 114 });
  return o;
}
function stepView(root) {
  var r = roundOf(), id = stepId(), g = grp(root, { "data-band": "canvas" }), task = stageTask();
  var hasBtn = !S.closed && !S.guide && !(ENG.noCheck && ENG.noCheck(r, id)), cw = 1472 - 40 - (hasBtn ? 250 : 0);
  var lay = layoutData(task, cw, ["prompt", "label", "micro"]), th = cardH(lay.lines.length);
  card(g, 64, 108, 1472, th);
  var lh = T[lay.size] * 1.25, ty = 108 + th / 2 - (lay.lines.length - 1) * lh / 2 + T[lay.size] * 0.35;
  lay.lines.forEach(function (ln, i) { txt(g, ln, 92, ty + i * lh, { size: lay.size, fill: C.ink }); });
  if (hasBtn) button(g, "core:check", "Check", 1536 - 24 - 220, 108 + th / 2 - 32, 220, 64, tr("check"), check, { kind: "primary", size: "prompt", disabled: !ready() });
  var wy = 108 + th + 12, hh = 816 - wy, pk = isPick(id), bw = pk ? 1050 : 1472, bh = hh - 28;
  if (S.guide) { engEl.style.visibility = "hidden"; guideView(g, 64, wy, bw, bh); return; }
  placeEngine(64, wy, bw, bh); drawScene(bw, bh);
  if (pk) {
    var p = ENG.pick(r, id), lay2 = pickLayout(p.opts.length, 1134, wy + 6), grpS = grp(g, { "data-band": "surface" });
    p.opts.forEach(function (o, i) {
      var b = lay2[i], isAns = S.closed && o === p.ans, picked = S.chosen === i;
      button(grpS, "opt:" + o, o, b.x, b.y, b.w, b.h, o, (function (v) { return function () { choose(v); }; })(i),
        { kind: isAns ? "good" : "ghost", selected: picked && !isAns, r: 26, frac: true, fsize: p.opts.length > 4 ? 44 : 52, disabled: S.closed, dim: false, size: "prompt" });
    });
  }
  if (S.hintCard) hintCard(g, 64, wy);
}
function guideView(g, x, y, w, h) {   /* "How to play": numbered steps, each with a small picture, and one button to begin (the board stays hidden until it is pressed) */
  var steps = ENG.guide(roundOf()), n = steps.length, i;
  el("rect", { x: x, y: y, width: w, height: h, rx: 26, fill: C.frame }, g);
  el("rect", { x: x + 14, y: y + 14, width: w - 28, height: h - 28, rx: 22, fill: C.cloth }, g);
  el("rect", { x: x + 26, y: y + 26, width: w - 52, height: h - 52, rx: 14, fill: "none", stroke: C.hem, "stroke-width": 3 }, g);
  txt(g, tr("gTitle"), x + 60, y + 88, { size: "prompt", fill: C.brand, maxw: 600 });
  var cw = Math.floor((w - 120 - (n - 1) * 20) / n), cy0 = y + 112, ch = 322;
  steps.forEach(function (st, k) {
    var cx0 = x + 60 + k * (cw + 20), size = 31, lines, tw = cw - 36;
    el("rect", { x: cx0, y: cy0, width: cw, height: ch, rx: 24, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    el("circle", { cx: cx0 + 34, cy: cy0 + 34, r: 22, fill: C.accent }, g); txt(g, String(k + 1), cx0 + 34, cy0 + 45, { size: "micro", anchor: "middle", fill: "#fff" });
    ENG.guideArt(grp(g, {}), st.pic, cx0 + cw / 2, cy0 + 88);
    lines = wrapLines(st.t, tw, size); if (lines.length > 4) { size = 27; lines = wrapLines(st.t, tw, size); }
    lines.forEach(function (ln, j) { var t = txt(g, ln, cx0 + cw / 2, cy0 + 196 + j * 36, { size: "micro", anchor: "middle", fill: C.ink }); t.setAttribute("font-size", size); });
  });
  button(g, "core:go", "Let's go", x + w - 60 - 340, y + h - 26 - 12 - 84 + 4, 340, 84, tr("gGo"), function () { S.guide = null; sfx.tick(); R.lastAct = now(); say(stageSay()); invalidate(); }, { kind: "primary", size: "prompt" });
}
function hintCard(g, x0, wy) {
  var lines = ENG.working(roundOf()), w = 900, lays = lines.map(function (s) { return layoutData(s, w - 80, ["label", "micro"]); });
  var h = 100 + lays.reduce(function (a, l) { return a + l.lines.length * 44 + 10; }, 0), x = x0 + 70, y = wy + 20;
  var hg = grp(g, { "data-hint": "1" });
  el("rect", { x: x, y: y, width: w, height: h, rx: 26, fill: C.warmPale, stroke: C.warm, "stroke-width": 3, filter: "url(#fPanel)" }, hg);
  txt(hg, tr("hintTitle"), x + 36, y + 52, { size: "label", fill: C.warmDark });
  var yy = y + 100;
  lays.forEach(function (l) { l.lines.forEach(function (ln) { txt(hg, ln, x + 40, yy, { size: l.size, fill: C.ink }); yy += 44; }); yy += 10; });
}

/* ------------------------------------------------------------ intro and finish ---- */
function introView(root) {
  var g = grp(root, { "data-band": "intro" });
  txt(g, tr("title"), 800, 172, { size: "display", anchor: "middle", fill: C.brand, maxw: 1300, sizes: ["display", "xl"] });
  var hw = 540, hh = 360, hx = 800 - hw / 2, hy = 226, cp = document.getElementById("heroClip");
  if (!cp) { cp = el("clipPath", { id: "heroClip" }, defs); el("rect", { x: hx, y: hy, width: hw, height: hh, rx: 30 }, cp); }
  el("rect", { x: hx - 6, y: hy - 6, width: hw + 12, height: hh + 12, rx: 34, fill: "#fff", stroke: C.hair, "stroke-width": 3, filter: "url(#fCard)" }, g);
  if (IMG.hero) el("image", { href: IMG.hero, x: hx, y: hy, width: hw, height: hh, preserveAspectRatio: "xMidYMid slice", "clip-path": "url(#heroClip)" }, g);
  else { el("rect", { x: hx, y: hy, width: hw, height: hh, rx: 30, fill: C.cloth }, g); if (ENG.introArt) ENG.introArt(g, hx, hy, hw, hh); }
  txt(g, tr("blurb"), 800, 676, { size: "prompt", anchor: "middle", fill: C.ink, maxw: 1200, sizes: ["prompt", "label", "micro"] });
  button(g, "core:start", "Start", 640, 752, 320, 80, tr("start"), startTool, { kind: "primary", size: "prompt" });
}
function finishView(root) {
  var g = grp(root, { "data-band": "canvas" }), ci = anim(R.doneAt, 550), cg = grp(g, ci ? { class: "np-cardin", style: ci } : {});
  var cw = 1080, ch = 600, cx = 800 - cw / 2, cy = 140;
  card(cg, cx, cy, cw, ch, { r: 32 });
  el("circle", { cx: 800, cy: cy + 92, r: 56, fill: C.accent }, cg); el("path", { d: starPath(800, cy + 94, 34), fill: "#fff" }, cg);
  txt(cg, tr("wellDone"), 800, cy + 220, { size: "display", anchor: "middle", fill: C.brand, maxw: cw - 80 });
  txt(cg, tr("finishTitle"), 800, cy + 304, { size: "prompt", anchor: "middle", fill: C.ink, maxw: cw - 80, sizes: ["prompt", "label", "micro"] });
  var sy = cy + 372, ft = tr("firstTime", { a: S.firstTry.filter(Boolean).length, b: SESSION }), sx0 = 800 - (272 + 34 + measure(ft, T.label)) / 2 + 40;
  for (var k = 0; k < 3; k++) {
    var sx = sx0 + k * 96;
    el("path", { d: starPath(sx, sy, 40), fill: "#fff", stroke: C.hair, "stroke-width": 5, "stroke-linejoin": "round" }, cg);
    if (k < R.starsIn) { var sp = anim(R.starAt[k], 500); el("path", { class: sp ? "np-pop" : null, style: sp, d: starPath(sx, sy, 40), fill: "url(#gStar)", stroke: C.starEdge, "stroke-width": 4, "stroke-linejoin": "round" }, cg); }
  }
  txt(cg, ft, sx0 + 2 * 96 + 40 + 34, sy + 12, { size: "label", fill: C.ink, maxw: 700 });
  button(cg, "core:again", "Start again", 800 - 190, cy + 470, 380, 84, tr("playAgain"), restartSession, { kind: "primary", size: "label" });
}

/* ------------------------------------------------------------ render ---- */
var raf = 0;
function invalidate() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; render(); }); }
var animUntil = 0, animRaf = 0;   /* an animation drives a redraw every frame until it ends; the host is told once, at the end */
function tween(ms) { animUntil = Math.max(animUntil, now() + ms + 40); if (!animRaf) animRaf = requestAnimationFrame(animStep); }
function animStep() { animRaf = 0; invalidate(); if (now() < animUntil) animRaf = requestAnimationFrame(animStep); }
function animating() { return now() < animUntil; }
function render() {
  while (main.firstChild) main.removeChild(main.firstChild);
  if (S.screen === "intro" || S.screen === "finish") engEl.style.visibility = "hidden";
  if (S.screen === "intro") introView(main);
  else { header(main); if (S.screen === "finish") finishView(main); else stepView(main); footer(main); }
  document.documentElement.lang = lang === "hi" ? "hi" : lang === "gu" ? "gu" : "en";
  Array.prototype.forEach.call(document.querySelectorAll("#lang button"), function (b) { b.classList.toggle("on", b.getAttribute("data-l") === lang); });
  if (!animating()) { post({ type: "state", state: snapshot() }); saveProgress(); }
}
/* a page reload (an auto-reloading preview, F5) must not throw the child back to the start: progress is kept per tab and resumed on a reload only */
var SAVE_KEY = "c7ch9:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
function saveProgress() {
  try {
    if (S.screen !== "walk") { sessionStorage.removeItem(SAVE_KEY); return; }
    var o = { lang: lang, sound: R.sound }; SAVE_FIELDS.forEach(function (k) { o[k] = S[k]; });
    sessionStorage.setItem(SAVE_KEY, JSON.stringify(o));
  } catch (e) {}
}
function resumeProgress() {
  try {
    var nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
    if (!nav || nav.type !== "reload") { sessionStorage.removeItem(SAVE_KEY); return false; }
    var o = JSON.parse(sessionStorage.getItem(SAVE_KEY) || "null");
    if (!o || typeof o.i !== "number" || o.i < 0 || o.i >= SESSION || !ENG.rounds[o.i]) return false;
    SAVE_FIELDS.forEach(function (k) { if (o[k] !== undefined) S[k] = o[k]; });
    if (o.lang === "hi" || o.lang === "gu") lang = o.lang; R.sound = o.sound !== false;
    S.screen = "walk"; S.hintCard = false; S.visited[S.i] = true; say(stageSay()); return true;
  } catch (e) { return false; }
}
function snapshot() {
  var r = S.screen === "walk" ? roundOf() : null, id = r ? stepId() : "";
  var o = { mode: "practice", screen: S.screen, lang: lang, currentQuestion: S.i, stage: id, questionKind: r ? (isPick(id) ? "option-label" : "none") : "none",
    currentQuestionText: r ? stageTask() : "", revealed: S.revealed, checked: S.closed, score: S.score, points: Math.max(0, S.points), finished: S.finished,
    phaseDone: S.closed, done: S.finished, guideOpen: !!S.guide,
    walkthrough: { active: !S.finished && S.i < SESSION - 1, mode: "practice", index: S.i, total: SESSION, complete: S.i >= SESSION - 1 },
    truth: r && S.closed ? ENG.truth(r) : null, solutionLines: r && S.closed ? ENG.working(r) : [] };
  if (r && ENG.snap) { var x = ENG.snap(r, S.w, id); for (var k in x) o[k] = x[k]; }
  return o;
}

/* ------------------------------------------------------------ language, resize, host commands ---- */
function setLang(l) {
  if (l !== "hi" && l !== "gu") l = "en"; if (l === lang) return; lang = l;
  if (S.screen === "walk" && !S.closed && S.pill.kind === "info") say(stageSay());
  invalidate();
}
Array.prototype.forEach.call(document.querySelectorAll("#lang button"), function (b) { b.addEventListener("click", function () { setLang(b.getAttribute("data-l")); }); });
__wl("resize", invalidate);
var api = {
  getState: function () { var s = snapshot(); post({ type: "state", state: s }); return s; },
  gotoStep: function (i) { enterRound(i); }, next: function () { enterRound(S.i + 1); }, prev: function () { enterRound(S.i - 1); },
  reveal: function () {
    if (S.screen !== "walk" || S.closed) return; var id = stepId(); S.tries[id] = 1;
    if (isPick(id)) { S.chosen = "__reveal__"; check(); }
    else stepMiss(id, "", function () { ENG.reveal(roundOf(), id, S.w); say(ENG.msg(roundOf(), id, "ans"), "info"); });
    invalidate();
  },
  select: function (v) { var id = S.screen === "walk" ? stepId() : "", i = typeof v === "number" ? v : (id && isPick(id) ? ENG.pick(roundOf(), id).opts.indexOf(String(v)) : -1); if (i >= 0) choose(i); }, submit: check, start: startTool, hint: function () { askHint(false); },
  say: function (t) { say(String(t)); invalidate(); }, highlight: function () {}, finish: finishTool,
  reset: function () { R.finishedFired = false; goHome(); }, setLang: setLang, setParam: function (n, v) { if (n === "muted") R.sound = !v; }
};
__wl("message", function (e) {
  var d = e.data; if (!d || d.type !== "command") return; var result;
  try { var fn = api[d.method] || (ENG.cmds && ENG.cmds[d.method]); if (typeof fn === "function") result = fn.apply(null, d.args || []); } catch (x) {}
  post({ type: "response", id: d.id, result: result });
});
window.__tool = api;


/* ---------------------------------------------------------------- constructions kit (shared by all eight ch 1 tools)
   Maths and drawing helpers. Angles are DEGREES, y points DOWN, so a positive angle turns CLOCKWISE on screen (0 = to the right).
   The instruments (ruler, compass, protractor, set square) are drawn here, exactly, because a child reads a length off them; the pictures
   (hero, paper, ruler plastic, wall, roof) are generated images. A tool keeps its own helpers inside its own file. */
var D2R = Math.PI / 180;
function clampN(v, a, b) { return v < a ? a : v > b ? b : v; }
function ease(t) { t = clampN(t, 0, 1); return t * t * (3 - 2 * t); }
function nrm360(a) { a = a % 360; if (a < 0) a += 360; return a; }
function addP(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
function subP(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
function mulP(a, k) { return [a[0] * k, a[1] * k]; }
function dotP(a, b) { return a[0] * b[0] + a[1] * b[1]; }
function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
function unitP(a) { var l = Math.hypot(a[0], a[1]) || 1; return [a[0] / l, a[1] / l]; }
function midP(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }
function lerpP(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
function rotP(p, a) { var c = Math.cos(a * D2R), s = Math.sin(a * D2R); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }
function polar(c, r, ang) { return [c[0] + r * Math.cos(ang * D2R), c[1] + r * Math.sin(ang * D2R)]; }
function angOf(from, to) { return Math.atan2(to[1] - from[1], to[0] - from[0]) / D2R; }   /* the direction from -> to, in degrees clockwise from "right" */
function angDiff(a, b) { var d = nrm360(a - b); return d > 180 ? d - 360 : d; }               /* the signed shortest turn from b to a, -180..180 */
function footOf(p, a, b) { var u = unitP(subP(b, a)), t = dotP(subP(p, a), u); return addP(a, mulP(u, t)); }   /* the foot of the perpendicular from p to the line a-b */
function circleCircle(c0, r0, c1, r1) {   /* the two points where two circles cross ([] if they do not); first = the one on the LEFT of c0 -> c1 */
  var d = dist(c0, c1); if (d < 1e-9 || d > r0 + r1 || d < Math.abs(r0 - r1)) return [];
  var a = (r0 * r0 - r1 * r1 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, r0 * r0 - a * a)), u = unitP(subP(c1, c0)), m = addP(c0, mulP(u, a));
  return [[m[0] + h * u[1], m[1] - h * u[0]], [m[0] - h * u[1], m[1] + h * u[0]]];
}
function lineCircle(a, b, c, r) {   /* where the line through a, b crosses the circle (c, r) */
  var u = unitP(subP(b, a)), f = footOf(c, a, b), d = dist(c, f); if (d > r) return [];
  var h = Math.sqrt(r * r - d * d); return [addP(f, mulP(u, h)), addP(f, mulP(u, -h))];
}
function fmt(n, d) { var s = (+n).toFixed(d == null ? 1 : d); return s.replace(/\.0+$/, "").replace(/(\.\d*?)0+$/, "$1"); }   /* 4 -> "4", 4.25 -> "4.3" (1 dp), 4.0001 -> "4" */
function pathOf(pts, open) { return pts.map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" ") + (open ? "" : " Z"); }
function arcXY(c, r, a0, a1) {   /* an SVG arc path on the circle (c, r) from angle a0 to a1 (degrees, clockwise positive; a1 > a0 goes clockwise) */
  var p0 = polar(c, r, a0), p1 = polar(c, r, a1), sweep = a1 >= a0 ? 1 : 0, large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return "M" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + r.toFixed(1) + " " + r.toFixed(1) + " 0 " + large + " " + sweep + " " + p1[0].toFixed(1) + " " + p1[1].toFixed(1);
}
Object.assign(FLAT, { pap_sheet: "#FFFEFA", ruler_tex: "#BFE3F2", wall_tex: "#FBEFD6", roof_tex: "#E4572E" });
Object.assign(STR, { cm: ["cm", "सेमी", "સેમી"], reset: ["Reset", "रीसेट", "રીસેટ"], radiusW: ["Radius", "त्रिज्या", "ત્રિજ્યા"], centre: ["Centre", "केंद्र", "કેન્દ્ર"], yes: ["Yes", "हाँ", "હા"], no: ["No", "नहीं", "ના"] });
function cmS(n) { return fmt(n, 1) + " " + tr("cm"); }   /* "4 cm" in the language on screen */

/* ---- drawing: small parts ---- */
function paperSheet(g, x, y, w, h) {   /* the drawing sheet: white paper with a soft shadow */
  el("rect", { x: x + 5, y: y + 8, width: w, height: h, rx: 12, fill: "#1D2330", "fill-opacity": 0.13 }, g);
  el("rect", { x: x, y: y, width: w, height: h, rx: 12, fill: tex("pap_sheet"), stroke: "#CFC8B4", "stroke-width": 2.5 }, g);
}
function dotGrid(g, x, y, w, h, step, col) {   /* a dot grid (the dots are drawn, so they are exact) */
  var i, j, d = ""; for (i = 0; x + i * step <= x + w + 0.1; i++) for (j = 0; y + j * step <= y + h + 0.1; j++) d += "M" + (x + i * step).toFixed(1) + " " + (y + j * step).toFixed(1) + "h0.01";
  el("path", { d: d, stroke: col || "#9AA7B8", "stroke-width": 5, "stroke-linecap": "round", fill: "none", "pointer-events": "none" }, g);
}
function pointDot(g, p, label, o) {   /* a labelled point: a dot and a letter with a white halo (o.dx, o.dy place the letter) */
  o = o || {}; el("circle", { cx: p[0], cy: p[1], r: (o.r || 11) + 4, fill: "#fff", "fill-opacity": 0.92 }, g);
  el("circle", { cx: p[0], cy: p[1], r: o.r || 11, fill: o.fill || C.brand, stroke: "#fff", "stroke-width": 3 }, g);
  if (label) { var t = txt(g, label, p[0] + (o.dx == null ? 20 : o.dx), p[1] + (o.dy == null ? -16 : o.dy), { size: o.size || "label", anchor: o.anchor || "start", fill: o.ink || C.brand }); t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); }
}
function chip(g, x, y, text, o) {   /* a readout chip centred on (x, y), as wide as its text needs */
  o = o || {}; var size = o.size || "micro", w = Math.max(o.minw || 0, measure(text, T[size]) + 34), h = o.h || 48;
  el("rect", { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: h / 2, fill: o.fill || "#fff", stroke: o.stroke || C.hair, "stroke-width": 3 }, g);
  txt(g, text, x, y + T[size] * 0.35, { size: size, anchor: "middle", fill: o.ink || C.ink }); return w;
}
function pill2(g, x, y, w, h, text, o) {   /* a rounded readout chip with a fixed box */
  o = o || {}; el("rect", { x: x, y: y, width: w, height: h, rx: h / 2, fill: o.fill || "#fff", stroke: o.stroke || C.hair, "stroke-width": 3 }, g);
  txt(g, text, x + w / 2, y + h / 2 + T[o.size || "label"] * 0.35, { size: o.size || "label", anchor: "middle", fill: o.ink || C.ink, maxw: w - 28, sizes: [o.size || "label", "micro"] });
}
function wrapTxt(g, s, x, y, w, o) {   /* a readout that wraps instead of running off the panel; returns the y after the last line */
  o = o || {}; var size = o.size || "micro", ls = wrapLines(s, w, T[size], REG), lh = (o.lh || 38), i;
  for (i = 0; i < ls.length && i < (o.max || 4); i++) txt(g, ls[i], x, y + i * lh, { size: size, weight: REG, fill: o.fill || C.inkSoft });
  return y + Math.min(ls.length, o.max || 4) * lh;
}
function arcPath(cx, cy, r, a0, a1) {   /* an arc from angle a0 to a1 (degrees clockwise from up) */
  var p0 = [cx + r * Math.sin(a0 * D2R), cy - r * Math.cos(a0 * D2R)], p1 = [cx + r * Math.sin(a1 * D2R), cy - r * Math.cos(a1 * D2R)];
  var large = Math.abs(a1 - a0) > 180 ? 1 : 0, sweep = a1 >= a0 ? 1 : 0;
  return "M" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + r + " " + r + " 0 " + large + " " + sweep + " " + p1[0].toFixed(1) + " " + p1[1].toFixed(1);
}
function turnIcon(g, cx, cy, col, cw, s) {   /* a curved arrow: clockwise or anticlockwise */
  s = s || 1; var r = 15 * s, sgn = cw ? 1 : -1;
  el("path", { d: arcPath(cx, cy, r, -sgn * 120, sgn * 100), fill: "none", stroke: col, "stroke-width": 5 * s, "stroke-linecap": "round" }, g);
  var ex = cx + r * Math.sin(sgn * 100 * D2R), ey = cy - r * Math.cos(sgn * 100 * D2R), t = sgn * 100 * D2R;
  var tx = Math.cos(t) * sgn, ty = Math.sin(t) * sgn;   /* tangent of travel */
  var bx = ex - tx * 11 * s, by = ey - ty * 11 * s, nx = -ty, ny = tx;
  el("path", { d: "M" + (ex + tx * 8 * s) + " " + (ey + ty * 8 * s) + " L" + (bx + nx * 9 * s) + " " + (by + ny * 9 * s) + " L" + (bx - nx * 9 * s) + " " + (by - ny * 9 * s) + " Z", fill: col }, g);
}
function mkIconBtn(g, id, aria, x, y, w, h, icon, label, fn, o) {   /* a board button carrying a drawn icon (and a short label) */
  o = o || {}; var b = bbtn(g, id, aria, x, y, w, h, null, fn, o), ink = o.kind === "ghost" ? C.accent : "#fff";
  var lw = label ? measure(label, T[o.size || "prompt"]) : 0, gap = label ? 10 : 0, iw = 40, x0 = x + w / 2 - (iw + gap + lw) / 2;
  icon(b, x0 + iw / 2, y + h / 2, ink);
  if (label) txt(b, label, x0 + iw + gap, y + h / 2 + T[o.size || "prompt"] * 0.35, { size: o.size || "prompt", fill: ink });
  return b;
}
function stepper(g, id, x, y, w, h, readout, onMinus, onPlus, o) {   /* [ - ]  4 cm  [ + ] : two >=104 buttons round a readout; o.minusOff / o.plusOff / o.off */
  o = o || {}; var bw = Math.max(TOUCH, h), mid = w - 2 * bw;
  bbtn(g, id + "-", "less", x, y, bw, h, "−", onMinus, { kind: "ghost", size: "xl", disabled: o.off || o.minusOff });
  txt(g, readout, x + bw + mid / 2, y + h / 2 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: o.ink || C.ink, maxw: mid - 6, sizes: ["prompt", "label", "micro"] });
  bbtn(g, id + "+", "more", x + w - bw, y, bw, h, "+", onPlus, { kind: "ghost", size: "xl", disabled: o.off || o.plusOff });
}
function rightAngleMark(g, v, a, b, size, col) {   /* the small square at vertex v between the rays towards a and b */
  var u = mulP(unitP(subP(a, v)), size), w = mulP(unitP(subP(b, v)), size);
  el("path", { d: pathOf([addP(v, u), addP(addP(v, u), w), addP(v, w)], true), fill: "none", stroke: col || C.good, "stroke-width": 5, "stroke-linejoin": "miter" }, g);
}
function equalTicks(g, a, b, n, col, len) {   /* n short cross-marks on the middle of segment a-b: sides marked the same are equal */
  var m = midP(a, b), u = unitP(subP(b, a)), nv = [-u[1], u[0]], i, gap = 12; len = len || 16;
  for (i = 0; i < n; i++) { var c = addP(m, mulP(u, (i - (n - 1) / 2) * gap)); el("line", { x1: c[0] + nv[0] * len, y1: c[1] + nv[1] * len, x2: c[0] - nv[0] * len, y2: c[1] - nv[1] * len, stroke: col || C.accentDark, "stroke-width": 5, "stroke-linecap": "round" }, g); }
}
function gline(g, a, b, col, w, dash) { return el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: col || "#2B2F3A", "stroke-width": w || 6, "stroke-linecap": "round", "stroke-dasharray": dash || null }, g); }

/* ---- the ruler: a translucent blue plastic ruler. o.x, o.y = its 0 mark, on the drawing edge; o.ang = direction of the edge (0 = to the right);
        o.cm = length in cm; o.k = units per cm. The body hangs on the +y side of the edge (turn the ruler with ang). ---- */
function rulerDraw(g, o) {
  var k = o.k, cm = o.cm, wid = o.w || 74, rg = grp(g, { transform: "translate(" + o.x.toFixed(1) + "," + o.y.toFixed(1) + ") rotate(" + (o.ang || 0).toFixed(2) + ")", opacity: o.op == null ? null : o.op, "pointer-events": o.hit ? null : "none" });
  var x0 = -22, x1 = cm * k + 22, i;
  el("rect", { x: x0 + 3, y: 5, width: x1 - x0, height: wid, rx: 8, fill: "#1D2330", "fill-opacity": 0.12 }, rg);
  el("rect", { x: x0, y: 0, width: x1 - x0, height: wid, rx: 8, fill: tex("ruler_tex"), "fill-opacity": 0.82, stroke: "#4E81B6", "stroke-width": 2.5 }, rg);
  el("line", { x1: x0, y1: 0, x2: x1, y2: 0, stroke: "#1B3A5A", "stroke-width": 3 }, rg);   /* the drawing edge */
  var skip = k < 46 ? 2 : 1;
  for (i = 0; i <= cm * 10; i++) {
    var xx = i * k / 10, big = i % 10 === 0, half = i % 5 === 0; if (!big && !half && k < 36) continue;
    el("line", { x1: xx, y1: 0, x2: xx, y2: big ? 28 : half ? 20 : 12, stroke: "#1B3A5A", "stroke-width": big ? 3 : 2 }, rg);
    if (big && (i / 10) % skip === 0) txt(rg, String(i / 10), xx, 62, { size: "micro", anchor: "middle", fill: "#1B3A5A", weight: REG }).setAttribute("font-size", o.numSize || 28);
  }
  return rg;
}

/* ---- the compass: the needle leg stands on P, the pencil leg on Q; the hinge sits above the middle of PQ at a height that keeps both legs the same
        length (o.leg). Seen from the side-front, so Q can be anywhere round P and the head never jumps. ---- */
function compassDraw(g, P, Q, o) {
  o = o || {}; var leg = o.leg || 330, d = dist(P, Q), m = midP(P, Q), hgt = o.hgt != null ? o.hgt : Math.max(60, Math.sqrt(Math.max(400, leg * leg - d * d / 4)) * (o.view || 0.5));
  /* o.up = the unit direction the hinge stands off the chord (default straight up the screen). Straight up is wrong for a VERTICAL chord: the hinge lands on the
     chord's own line and both legs overlap into one stick, so a tool that measures a steep chord passes the side (the perpendicular to PQ) and, optionally, o.hgt. */
  var up = o.up || [0, -1], H = [m[0] + up[0] * hgt, m[1] + up[1] * hgt];
  var cg = grp(g, { "pointer-events": "none" }), steel = "#8794A6", hi = "#E3EAF2", dark = "#4A5A70";
  function legLine(a, b, extra) { gline(cg, a, b, dark, 17); gline(cg, a, b, steel, 12); gline(cg, a, b, hi, 4); }
  /* shadow of the head on the sheet */
  gline(cg, [P[0] + 8, P[1] + 8], [Q[0] + 8, Q[1] + 8], "#1D2330", 7).setAttribute("opacity", 0.10);   /* the shadow of the span on the sheet */
  legLine(H, P); legLine(H, Q);
  var uQ = unitP(subP(Q, H));
  if (o.up) { var uN = unitP(subP(P, H)), nN = [-uN[1], uN[0]], bN = subP(P, mulP(uN, 40)); el("path", { d: pathOf([addP(bN, mulP(nN, 9)), P, subP(bN, mulP(nN, 9))]), fill: "#C9D2DE", stroke: dark, "stroke-width": 2.5, "stroke-linejoin": "round" }, cg); }   /* the needle, along its own leg */
  else el("path", { d: pathOf([[P[0] - 8, P[1] - 36], P, [P[0] + 8, P[1] - 36]]), fill: "#C9D2DE", stroke: dark, "stroke-width": 2.5, "stroke-linejoin": "round" }, cg);   /* the needle */
  var tipLen = 46, a2 = addP(Q, mulP(uQ, -tipLen)), pencilCol = o.pencil || C.purple;
  gline(cg, a2, Q, "#F6E9D0", 15); gline(cg, addP(Q, mulP(uQ, -16)), Q, pencilCol, 13);   /* pencil: wood then lead */
  el("circle", { cx: Q[0], cy: Q[1], r: 6, fill: "#2B2F3A" }, cg);
  gline(cg, H, [H[0] + up[0] * 34, H[1] + up[1] * 34], dark, 12); gline(cg, H, [H[0] + up[0] * 34, H[1] + up[1] * 34], steel, 8);   /* the stem and its knob */
  el("circle", { cx: H[0] + up[0] * 46, cy: H[1] + up[1] * 46, r: 15, fill: steel, stroke: dark, "stroke-width": 3 }, cg);
  el("circle", { cx: H[0], cy: H[1], r: 15, fill: hi, stroke: dark, "stroke-width": 4 }, cg);
  return H;
}
function pencilHandle(g, Q, name, on) {   /* the grab target on the pencil end of the compass */
  var h = grp(g, { "data-drag": name }); el("circle", { cx: Q[0], cy: Q[1], r: 40, fill: "transparent" }, h);
  if (on) el("circle", { cx: Q[0], cy: Q[1], r: 24, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, h); return h;
}

/* ---- where a compass reads best. A compass measuring a chord PQ lies on the sheet with its hinge standing off the chord; straight up the screen is wrong for a steep chord (see compassDraw),
        so hingeFor() picks the side of PQ AWAY from the vertex V (it never lands on the figure), lowers the hinge to the room that side has, and only when there is none uses the other side.
        lim = the sheet {L, R, T, B}. Returns the options for compassDraw. chipSpotFor() finds a place for the opening's readout chip beside the knob, never on it. ---- */
function roomAlong(P, ang, lim) {   /* the distance from P to the edge of the sheet along ang (degrees) */
  var c = Math.cos(ang * D2R), s = Math.sin(ang * D2R), t = 1e9;
  if (c > 1e-6) t = Math.min(t, (lim.R - P[0]) / c); else if (c < -1e-6) t = Math.min(t, (lim.L - P[0]) / c);
  if (s > 1e-6) t = Math.min(t, (lim.B - P[1]) / s); else if (s < -1e-6) t = Math.min(t, (lim.T - P[1]) / s);
  return Math.max(t, 0);
}
function hingeFor(P, Q, V, lim) {
  var d = dist(P, Q), u = unitP(subP(Q, P)), n = [-u[1], u[0]], m = midP(P, Q), leg = Math.max(d * 1.25, 190), hgt0 = Math.sqrt(Math.max(400, leg * leg - d * d / 4)) * 0.85;
  if (dotP(n, subP(m, V)) < 0) n = mulP(n, -1);
  function room(v) { return roomAlong(m, angOf([0, 0], v), lim) - 72; }   /* the knob and its stem need ~72 beyond the hinge */
  var rA = room(n), rB = room(mulP(n, -1));
  if (rA < Math.max(0.45 * d, 70) && rB > rA) { n = mulP(n, -1); rA = rB; }
  return { up: n, hgt: Math.max(Math.min(hgt0, rA), 40), leg: leg };
}
function chipSpotFor(H, up, cw, lim) {
  var tries = [0, 60, -60, 110, -110, 180], i, v, c;
  for (i = 0; i < tries.length; i++) {
    v = rotP(up, tries[i]); c = addP(H, mulP(v, 61 + 18 + Math.abs(v[0]) * cw + Math.abs(v[1]) * 24));
    if (c[0] - cw >= lim.L && c[0] + cw <= lim.R && c[1] - 24 >= lim.T && c[1] + 24 <= lim.B) return c;
  }
  return [clampN(H[0], lim.L + cw, lim.R - cw), clampN(H[1] + 90, lim.T + 26, lim.B - 26)];
}

/* ---- the protractor: a half disc centred on c, base along ang (0 = to the right), scale 0..180 clockwise-of-base. o.r = radius ---- */
function protractorDraw(g, c, o) {
  o = o || {}; var r = o.r || 220, ang = o.ang || 0, pg = grp(g, { transform: "translate(" + c[0].toFixed(1) + "," + c[1].toFixed(1) + ") rotate(" + ang + ")", "pointer-events": "none", opacity: o.op == null ? 0.92 : o.op }), i;
  el("path", { d: "M" + (-r) + " 0 A" + r + " " + r + " 0 0 1 " + r + " 0 L" + r + " 22 L" + (-r) + " 22 Z", fill: tex("ruler_tex"), "fill-opacity": 0.8, stroke: "#4E81B6", "stroke-width": 3 }, pg);
  for (i = 0; i <= 18; i++) { var a = 180 + i * 10, big = i % 3 === 0, p0 = polar([0, 0], r - (big ? 30 : 18), a), p1 = polar([0, 0], r, a); el("line", { x1: p0[0], y1: p0[1], x2: p1[0], y2: p1[1], stroke: "#1B3A5A", "stroke-width": big ? 3 : 2 }, pg); if (big) { var pt = polar([0, 0], r - 52, a); txt(pg, String(i * 10), pt[0], pt[1] + 10, { size: "micro", anchor: "middle", fill: "#1B3A5A", weight: REG }).setAttribute("font-size", 26); } }
  el("circle", { cx: 0, cy: 0, r: 8, fill: "#1B3A5A" }, pg); return pg;
}

/* ---- the set square: a right-angled triangle with its right angle at c; one leg along ang, the other at ang - 90 ---- */
function setSquareDraw(g, c, o) {
  o = o || {}; var s = o.size || 260, ang = o.ang || 0, sg = grp(g, { transform: "translate(" + c[0].toFixed(1) + "," + c[1].toFixed(1) + ") rotate(" + ang + ")", "pointer-events": "none", opacity: o.op == null ? 0.9 : o.op });
  el("path", { d: pathOf([[0, 0], [s, 0], [0, -s]]), fill: tex("ruler_tex"), "fill-opacity": 0.78, stroke: "#4E81B6", "stroke-width": 3, "stroke-linejoin": "round" }, sg);
  el("path", { d: pathOf([[34, -34], [s - 70, -34], [34, -(s - 70)]]), fill: "#fff", "fill-opacity": 0.35, stroke: "#4E81B6", "stroke-width": 2, "stroke-linejoin": "round" }, sg);
  el("path", { d: "M26 0 v-26 h-26", fill: "none", stroke: "#1B3A5A", "stroke-width": 3 }, sg); return sg;
}
function ghostLine(g, a, b) { return gline(g, a, b, "#3B2A1E", 4, "3 11"); }
// TITLE: Six Congruent Pieces
// KEY: six_congruent_pieces
// PICS: hero_pieces

/* NCERT Ganita Prakash Class 7 ch 9, the closing puzzle: cut a 5 x 5 grid with the middle square left out into six congruent pieces.
   Learning object: a congruent partition is something you BUILD TO - size first (24 / 6 = 4 squares), shape second.
   The child draws lines grid point to grid point; the tool finds the regions itself (flood fill over the squares, walls = drawn lines), colours them,
   lists them as thumbnails, joins twins with a green line, and lets a thumbnail be turned or flipped over the others (the tracing-paper test).
   All geometry is on whole squares, so "congruent" is exact: two regions are twins iff one of the 8 turns/flips of its square set equals the other's. */
Object.assign(STR, {
  title: ["Six Congruent Pieces", "छह सर्वांगसम टुकड़े", "છ એકરૂપ ટુકડા"],
  blurb: ["Draw lines on the grid. Make twin pieces.", "ग्रिड पर रेखाएँ खींचो। जुड़वाँ टुकड़े बनाओ।", "ગ્રિડ પર રેખાઓ દોરો. જોડિયા ટુકડા બનાવો."],
  finishTitle: ["Twin pieces, cut from a grid", "ग्रिड से कटे जुड़वाँ टुकड़े", "ગ્રિડમાંથી કપાયેલા જોડિયા ટુકડા"],
  sqW: ["Squares: {n}", "वर्ग: {n}", "ચોરસ: {n}"], pcsW: ["Pieces: {n}", "टुकड़े: {n}", "ટુકડા: {n}"],
  flip: ["Flip", "पलटो", "પલટો"],
  tPickSize: ["24 squares, 6 equal pieces. Squares in each piece?", "24 वर्ग, 6 बराबर टुकड़े। हर टुकड़े में कितने वर्ग?", "24 ચોરસ, 6 સરખા ટુકડા. દરેક ટુકડામાં કેટલા ચોરસ?"],
  tCut: ["Draw lines to cut off one piece of 4 squares.", "रेखाएँ खींचकर 4 वर्ग का एक टुकड़ा काटो।", "રેખાઓ દોરીને 4 ચોરસનો એક ટુકડો કાપો."],
  tTwin: ["Cut a twin of the piece shown. Turn or flip it if needed.", "दिखाए टुकड़े का जुड़वाँ काटो। चाहो तो घुमाओ या पलटो।", "બતાવેલા ટુકડાનો જોડિયો કાપો. જરૂર પડે તો ફેરવો કે પલટો."],
  tPickTurn: ["Turn or flip a piece. Is it still a twin?", "टुकड़ा घुमाओ या पलटो। क्या वह अब भी जुड़वाँ है?", "ટુકડાને ફેરવો કે પલટો. શું તે હજી જોડિયો છે?"],
  tPickFour: ["24 squares, 4 twin pieces. Squares in each piece?", "24 वर्ग, 4 जुड़वाँ टुकड़े। हर टुकड़े में कितने वर्ग?", "24 ચોરસ, 4 જોડિયા ટુકડા. દરેક ટુકડામાં કેટલા ચોરસ?"],
  tFour: ["Cut the grid into 4 twin pieces. Then press Check.", "ग्रिड को 4 जुड़वाँ टुकड़ों में काटो। फिर जाँचें दबाओ।", "ગ્રિડને 4 જોડિયા ટુકડામાં કાપો. પછી તપાસો દબાવો."],
  tSix: ["Cut the grid into 6 twin pieces. Then press Check.", "ग्रिड को 6 जुड़वाँ टुकड़ों में काटो। फिर जाँचें दबाओ।", "ગ્રિડને 6 જોડિયા ટુકડામાં કાપો. પછી તપાસો દબાવો."],
  tPickShape: ["What shape is every piece?", "हर टुकड़ा किस आकृति का है?", "દરેક ટુકડો કઈ આકૃતિનો છે?"],
  tTry5: ["Try to cut the grid into 5 twin pieces.", "ग्रिड को 5 जुड़वाँ टुकड़ों में काटने की कोशिश करो।", "ગ્રિડને 5 જોડિયા ટુકડામાં કાપવાનો પ્રયત્ન કરો."],
  tPickWhy: ["Why can't 5 twin pieces be made?", "5 जुड़वाँ टुकड़े क्यों नहीं बन सकते?", "5 જોડિયા ટુકડા કેમ ન બને?"],
  sayPickSize: ["Work out the size before you cut.", "काटने से पहले वर्गों की गिनती सोचो।", "કાપતા પહેલાં ચોરસની ગણતરી વિચારો."],
  sayCut: ["Drag along grid lines. Close a piece.", "ग्रिड की रेखा पर खींचो। टुकड़ा बंद करो।", "ગ્રિડની રેખા પર ખેંચો. ટુકડો બંધ કરો."],
  sayTwin: ["Tap a piece. Tap it again to turn it.", "टुकड़ा दबाओ। दोबारा दबाकर घुमाओ।", "ટુકડો ટેપ કરો. ફરી ટેપ કરી ફેરવો."],
  mSel: ["Tap again to turn. Press Flip to flip it.", "दोबारा दबाओ: घूमेगा। पलटो दबाओ: पलटेगा।", "ફરી ટેપ કરો: ફેરવાશે. પલટો દબાવો: પલટાશે."],
  sayN: ["Cut {b} pieces. Tap a piece to compare.", "{b} टुकड़े काटो। तुलना को टुकड़ा दबाओ।", "{b} ટુકડા કાપો. સરખામણી માટે ટુકડો ટેપ કરો."],
  sayPick: ["Look at your cuts. Pick an answer.", "अपने कटे टुकड़े देखो। उत्तर चुनो।", "તમારા કાપ જુઓ. જવાબ પસંદ કરો."],
  mEnd: ["Now tap where the line ends.", "अब रेखा का दूसरा सिरा दबाओ।", "હવે રેખાનો બીજો છેડો ટેપ કરો."],
  mWall: ["Draw inside the grid.", "ग्रिड के अंदर रेखा खींचो।", "ગ્રિડની અંદર રેખા દોરો."],
  mHave: ["That line is already there.", "वह रेखा पहले से है।", "તે રેખા પહેલેથી છે."],
  mLine: ["Line drawn. No new piece yet.", "रेखा बनी। अभी नया टुकड़ा नहीं।", "રેખા બની. હજી નવો ટુકડો નથી."],
  mSizes: ["Pieces of {l} squares.", "{l} वर्ग के टुकड़े।", "{l} ચોરસના ટુકડા."],
  rPickSize: ["Right! 24 ÷ 6 = 4 squares each.", "सही! 24 ÷ 6 = 4 वर्ग हर एक में।", "સાચું! 24 ÷ 6 = 4 ચોરસ દરેકમાં."],
  rCut: ["A piece of 4 squares. Well cut!", "4 वर्ग का टुकड़ा। बहुत बढ़िया!", "4 ચોરસનો ટુકડો. બહુ સરસ!"],
  rTwin: ["Twins! They fit, turned or flipped.", "जुड़वाँ! घुमाने या पलटने पर मेल खाते हैं।", "જોડિયા! ફેરવતાં કે પલટતાં મેળ ખાય છે."],
  rPickTurn: ["Yes. A turned piece is still a twin.", "हाँ। घुमाया या पलटा टुकड़ा भी जुड़वाँ है।", "હા. ફેરવેલો કે પલટેલો ટુકડો પણ જોડિયો છે."],
  rPickFour: ["Right! 24 ÷ 4 = 6 squares each.", "सही! 24 ÷ 4 = 6 वर्ग हर एक में।", "સાચું! 24 ÷ 4 = 6 ચોરસ દરેકમાં."],
  rFour: ["Four twins! Every piece fits another.", "चार जुड़वाँ! हर टुकड़ा मेल खाता है।", "ચાર જોડિયા! દરેક ટુકડો મેળ ખાય છે."],
  rSix: ["Six pieces. Every one a twin.", "छह टुकड़े। हर एक जुड़वाँ।", "છ ટુકડા. દરેક જોડિયો."],
  rPickShape: ["Yes. Every piece is an L shape.", "हाँ। हर टुकड़ा L आकार का है।", "હા. દરેક ટુકડો L આકારનો છે."],
  rTry5: ["Sizes {l}. All the same?", "वर्ग {l}। क्या सब बराबर हैं?", "ચોરસ {l}. શું બધા સરખા છે?"],
  rPickWhy: ["Size first, shape second.", "पहले वर्गों की संख्या, फिर आकृति।", "પહેલાં ચોરસની સંખ્યા, પછી આકૃતિ."],
  missPick: ["Look at your cuts again.", "अपने कटे टुकड़े फिर देखो।", "તમારા કાપ ફરી જુઓ."],
  missCut: ["Pieces of {l}. Cut one of exactly 4.", "{l} वर्ग के टुकड़े। ठीक 4 का काटो।", "{l} ચોરસના ટુકડા. બરાબર 4 નો કાપો."],
  missShape: ["Same squares, but not the same shape.", "वर्ग बराबर हैं, पर आकृति अलग है।", "ચોરસ સરખા છે, પણ આકૃતિ અલગ છે."],
  missTwinSize: ["No new piece has 4 squares yet.", "अभी किसी नए टुकड़े में 4 वर्ग नहीं।", "હજી કોઈ નવા ટુકડામાં 4 ચોરસ નથી."],
  missSize: ["Sizes {l}. Need {m} each.", "वर्ग {l}। हर एक में {m} चाहिए।", "ચોરસ {l}. દરેકમાં {m} જોઈએ."],
  missNone: ["No two pieces match yet. Compare.", "अभी कोई दो टुकड़े मेल नहीं खाते।", "હજી કોઈ બે ટુકડા મેળ ખાતા નથી."],
  missMatch: ["{n} of {k} match. Compare the rest.", "{k} में से {n} मेल खाते हैं। बाकी देखो।", "{k} માંથી {n} મેળ ખાય છે. બાકીના જુઓ."],
  ansCut: ["Here is one piece of 4 squares.", "यह रहा 4 वर्ग का एक टुकड़ा।", "આ રહ્યો 4 ચોરસનો એક ટુકડો."],
  ansTwin: ["Here is a twin of the piece shown.", "यह रहा दिखाए टुकड़े का जुड़वाँ।", "આ રહ્યો બતાવેલા ટુકડાનો જોડિયો."],
  ansFour: ["One way: four pieces, turned each time.", "एक तरीका: चार टुकड़े, हर बार घुमाए हुए।", "એક રીત: ચાર ટુકડા, દર વખતે ફેરવેલા."],
  ansSix: ["One way: six L shapes, turned or flipped.", "एक तरीका: छह L आकार, घुमाए या पलटे।", "એક રીત: છ L આકાર, ફેરવેલા કે પલટેલા."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  o3: ["3", "3", "3"], o4: ["4", "4", "4"], o6: ["6", "6", "6"], o8: ["8", "8", "8"],
  oStill: ["Yes, still a twin", "हाँ, अब भी जुड़वाँ", "હા, હજી જોડિયો"], oNew: ["No, it changes", "नहीं, बदल जाता है", "ના, બદલાઈ જાય છે"], oFlipOnly: ["Only if turned", "सिर्फ़ घुमाने पर", "ફક્ત ફેરવતાં"],
  oL: ["An L shape", "L आकार", "L આકાર"], oSq: ["A square", "एक वर्ग", "એક ચોરસ"], oBar: ["A straight bar", "सीधी पट्टी", "સીધી પટ્ટી"],
  oWhy1: ["5 doesn't divide 24", "5 से 24 नहीं बँटता", "5 થી 24 ન ભાગે"], oWhy2: ["Odd shapes needed", "टेढ़े आकार चाहिए", "વાંકા આકાર જોઈએ"], oWhy3: ["Possible, but hard", "संभव है, पर कठिन", "શક્ય છે, પણ અઘરું"],
  hSz1: ["Size first. Share 24 squares among {k} pieces.", "पहले गिनती: 24 वर्ग {k} टुकड़ों में बाँटो।", "પહેલાં ગણતરી: 24 ચોરસ {k} ટુકડામાં વહેંચો."],
  hSz2: ["Twins are the same size: equal shares.", "जुड़वाँ बराबर होते हैं: बराबर हिस्से।", "જોડિયા સરખા હોય: સરખા ભાગ."],
  hSz3: ["Think: {k} × ? = 24.", "सोचो: {k} × ? = 24।", "વિચારો: {k} × ? = 24."],
  hCt1: ["Press a grid dot and drag to another dot.", "ग्रिड के बिंदु से दूसरे बिंदु तक खींचो।", "ગ્રિડના બિંદુથી બીજા બિંદુ સુધી ખેંચો."],
  hCt2: ["Lines that close up make a piece.", "बंद होने वाली रेखाएँ टुकड़ा बनाती हैं।", "બંધ થતી રેખાઓ ટુકડો બનાવે છે."],
  hCt3: ["Count the squares in your loop. Aim for 4.", "घेरे के वर्ग गिनो। 4 चाहिए।", "ઘેરાના ચોરસ ગણો. 4 જોઈએ."],
  hTw1: ["A twin has the same shape and squares.", "जुड़वाँ की आकृति और वर्ग एक-से होते हैं।", "જોડિયાની આકૃતિ અને ચોરસ સરખા હોય."],
  hTw2: ["Tap a piece, tap again to turn, or Flip.", "टुकड़ा दबाओ, दोबारा दबाकर घुमाओ, या पलटो।", "ટુકડો ટેપ કરો, ફરી ટેપ કરી ફેરવો, કે પલટો."],
  hTw3: ["Does it fit exactly over your piece?", "क्या वह तुम्हारे टुकड़े पर ठीक बैठता है?", "શું તે તમારા ટુકડા પર બરાબર બેસે છે?"],
  hPk1: ["Turn the piece. Count its squares again.", "टुकड़ा घुमाओ। वर्ग फिर गिनो।", "ટુકડો ફેરવો. ચોરસ ફરી ગણો."],
  hPk2: ["Does turning add or remove squares?", "क्या घुमाने से वर्ग घटते-बढ़ते हैं?", "શું ફેરવતાં ચોરસ ઘટે-વધે છે?"],
  hF1: ["Each piece needs {m} squares. Tap one.", "हर टुकड़े में {m} वर्ग चाहिए। एक दबाओ।", "દરેક ટુકડામાં {m} ચોરસ જોઈએ. એક ટેપ કરો."],
  hF2: ["A green tick means that piece fits.", "हरा निशान यानी वह टुकड़ा ठीक बैठा।", "લીલી નિશાની એટલે તે ટુકડો બરાબર બેસે."],
  hF3: ["Try one piece, turned each time.", "एक टुकड़ा हर बार घुमाकर आज़माओ।", "એક ટુકડો દર વખતે ફેરવીને અજમાવો."],
  hS3: ["Try 3 squares in a row, 1 beside an end.", "3 वर्ग एक पंक्ति में, 1 सिरे के पास।", "3 ચોરસ એક હરોળમાં, 1 છેડા પાસે."],
  hSh1: ["Tap a piece and look at its outline.", "एक टुकड़ा दबाओ, उसकी रूपरेखा देखो।", "એક ટુકડો ટેપ કરો, તેની રૂપરેખા જુઓ."],
  hSh2: ["Count squares in a row, then the rest.", "एक पंक्ति के वर्ग गिनो, फिर बाकी।", "એક હરોળના ચોરસ ગણો, પછી બાકીના."],
  hT51: ["How many squares must each piece have?", "हर टुकड़े में कितने वर्ग होने चाहिए?", "દરેક ટુકડામાં કેટલા ચોરસ હોવા જોઈએ?"],
  hT52: ["Make 5 pieces. Compare their sizes.", "5 टुकड़े बनाओ। उनके वर्ग गिनो।", "5 ટુકડા બનાવો. તેમના ચોરસ ગણો."],
  hT53: ["Can 24 squares share out equally in 5?", "क्या 24 वर्ग 5 में बराबर बँट सकते हैं?", "શું 24 ચોરસ 5 માં સરખા વહેંચાય?"],
  hWy1: ["Think about size before shape.", "आकृति से पहले गिनती सोचो।", "આકૃતિ પહેલાં ગણતરી વિચારો."],
  hWy2: ["Share 24 squares among 5 equal pieces.", "24 वर्ग 5 बराबर टुकड़ों में बाँटो।", "24 ચોરસ 5 સરખા ટુકડામાં વહેંચો."],
  wShare: ["24 squares shared by {k} pieces: {m} each.", "24 वर्ग {k} टुकड़ों में: हर एक में {m}।", "24 ચોરસ {k} ટુકડામાં: દરેકમાં {m}."],
  wTwin: ["Twins fit exactly. Turning or flipping is allowed.", "जुड़वाँ ठीक बैठते हैं। घुमाना या पलटना ठीक है।", "જોડિયા બરાબર બેસે. ફેરવવું કે પલટવું ચાલે."],
  wFive: ["24 does not divide by 5, so equal pieces are impossible.", "24 को 5 से बराबर नहीं बाँट सकते, इसलिए बराबर टुकड़े नहीं बनते।", "24 ને 5 થી સરખું વહેંચી શકાય નહીં, એટલે સરખા ટુકડા ન બને."]
});

/*GEOM-BEGIN  (pure: no page code in here, so a check script can run it alone) */
var SP_BLK = 12, SP_PAL = ["#CFE3F7", "#D3EED8", "#F8D3DC", "#DDD6F6", "#CDEEEA", "#FBDCBC", "#E4F0C2", "#F6D2EE"];
function spEh(r, c) { return r * 5 + c; }          /* the horizontal edge on lattice row r (0..5), from lattice column c to c + 1 */
function spEv(r, c) { return 30 + r * 6 + c; }     /* the vertical edge on lattice column c (0..5), from lattice row r to r + 1 */
var SP_WALL = (function () {
  var b = [], i, r, c; for (i = 0; i < 60; i++) b.push(false);
  for (c = 0; c < 5; c++) { b[spEh(0, c)] = true; b[spEh(5, c)] = true; }
  for (r = 0; r < 5; r++) { b[spEv(r, 0)] = true; b[spEv(r, 5)] = true; }
  b[spEh(2, 2)] = b[spEh(3, 2)] = b[spEv(2, 2)] = b[spEv(2, 3)] = true;   /* the blocked middle square */
  return b;
})();
function spSides(id) { var r = Math.floor(id / 5), c = id % 5; return [[spEh(r, c), r > 0 ? id - 5 : -1], [spEh(r + 1, c), r < 4 ? id + 5 : -1], [spEv(r, c), c > 0 ? id - 1 : -1], [spEv(r, c + 1), c < 4 ? id + 1 : -1]]; }
function spPts(ids) { return ids.map(function (i) { return [Math.floor(i / 5), i % 5]; }); }
function spNormKey(pts) {   /* the square set, slid to the top-left corner, as a string */
  var mr = 99, mc = 99; pts.forEach(function (p) { if (p[0] < mr) mr = p[0]; if (p[1] < mc) mc = p[1]; });
  return pts.map(function (p) { return (p[0] - mr) * 10 + (p[1] - mc); }).sort(function (a, b) { return a - b; }).join(",");
}
function spTf(pts, k, f) {   /* flip left-right if f, then turn a quarter turn clockwise k times (row, col) -> (col, -row) */
  var cur = pts.map(function (p) { return [p[0], f ? -p[1] : p[1]]; }), i;
  for (i = 0; i < k; i++) cur = cur.map(function (p) { return [p[1], -p[0]]; });
  return cur;
}
function spCanon(ids) { var pts = spPts(ids), best = null, f, k, s; for (f = 0; f < 2; f++) for (k = 0; k < 4; k++) { s = spNormKey(spTf(pts, k, f)); if (best === null || s < best) best = s; } return best; }
function spBlocked(E, L) { var b = SP_WALL.slice(); E.forEach(function (e) { b[e] = true; }); (L || []).forEach(function (e) { b[e] = true; }); return b; }
function spRegionsOf(b) {   /* the regions: squares joined across every edge that is not a wall or a drawn line; sorted by lowest square */
  var seen = [], out = [], id, k;
  for (id = 0; id < 25; id++) {
    if (id === SP_BLK || seen[id]) continue;
    var q = [id], cells = []; seen[id] = true;
    while (q.length) {
      var u = q.pop(), sd = spSides(u); cells.push(u);
      for (k = 0; k < 4; k++) { var v = sd[k][1]; if (v >= 0 && v !== SP_BLK && !seen[v] && !b[sd[k][0]]) { seen[v] = true; q.push(v); } }
    }
    cells.sort(function (a, c) { return a - c; });
    out.push({ cells: cells, size: cells.length, key: cells[0], canon: spCanon(cells) });
  }
  return out;
}
function spAround(ids) { var inS = {}, out = []; ids.forEach(function (x) { inS[x] = 1; }); ids.forEach(function (id) { spSides(id).forEach(function (s) { if (!inS[s[1]]) out.push(s[0]); }); }); return out; }
function spCuts(pieces) { var seen = {}, out = []; pieces.forEach(function (p) { spAround(p).forEach(function (e) { if (!SP_WALL[e] && !seen[e]) { seen[e] = 1; out.push(e); } }); }); return out; }
function spSeg(a, b) {   /* the unit edges of a straight run between two lattice points (row, col) on one row or one column */
  var out = [], i;
  if (a[0] === b[0]) for (i = Math.min(a[1], b[1]); i < Math.max(a[1], b[1]); i++) out.push(spEh(a[0], i));
  else if (a[1] === b[1]) for (i = Math.min(a[0], b[0]); i < Math.max(a[0], b[0]); i++) out.push(spEv(i, a[1]));
  return out;
}
function spBest(regs) { var n = {}, m = 0; regs.forEach(function (x) { n[x.canon] = (n[x.canon] || 0) + 1; if (n[x.canon] > m) m = n[x.canon]; }); return m; }
function spTwinsAll(regs) { return regs.length > 0 && regs.every(function (x) { return x.canon === regs[0].canon; }); }
/*GEOM-END*/

var SP_SOL6 = [[0, 1, 2, 5], [3, 6, 7, 8], [4, 9, 13, 14], [10, 11, 15, 20], [16, 17, 18, 21], [19, 22, 23, 24]];   /* six L pieces: one of the 40 answers (checked by a script) */
var SP_BAD6 = [[0, 5, 10, 15], [1, 6, 7, 11], [2, 3, 4, 9], [8, 13, 14, 18], [16, 17, 20, 21], [19, 22, 23, 24]];   /* six pieces of 4 that are NOT all twins (I, T, L, T, S, L) */
var SP_SOL4 = [[0, 1, 5, 6, 10, 11], [2, 3, 4, 7, 8, 9], [13, 14, 18, 19, 23, 24], [15, 16, 17, 20, 21, 22]];        /* four 2 x 3 bricks in a pinwheel */
var SP_BAD4 = [[0, 1, 2, 5, 10, 11], [3, 4, 9, 14, 19, 24], [6, 7, 8, 13, 18, 23], [15, 16, 17, 20, 21, 22]];        /* four pieces of 6 that are NOT all twins */
var SP_FIVE = [[0, 1, 5, 6, 11], [10, 15, 16, 20], [2, 7, 8, 13], [3, 4, 9, 14], [17, 18, 19, 21, 22, 23, 24]];       /* five pieces (they cannot be equal) */
var SP_GIVEN = [0, 5, 10, 11], SP_TWIN = [4, 9, 14, 13], SP_OBAD = [3, 4, 8, 9], SP_CUT = [0, 5, 10, 11], SP_CUTBAD = [0, 1, 5];
var LAND_MS = 3400, SPG = { x: 0, y: 0, cs: 80 }, SPC = [];

var RR = [
  { steps: ["pickSize", "cut"], pick: { pickSize: ["o4", ["o3", "o4", "o6"]] } },
  { steps: ["twin", "pickTurn"], given: SP_GIVEN, pick: { pickTurn: ["oStill", ["oNew", "oStill", "oFlipOnly"]] } },
  { steps: ["pickFour", "four"], k: 4, tries: 3, pick: { pickFour: ["o6", ["o6", "o8", "o4"]] } },
  { steps: ["six", "pickShape"], k: 6, tries: 3, pick: { pickShape: ["oL", ["oSq", "oL", "oBar"]] } },
  { steps: ["try5", "pickWhy"], k: 5, pick: { pickWhy: ["oWhy1", ["oWhy1", "oWhy2", "oWhy3"]] } }
];
var SP_TASK = { pickSize: "tPickSize", cut: "tCut", twin: "tTwin", pickTurn: "tPickTurn", pickFour: "tPickFour", four: "tFour", six: "tSix", pickShape: "tPickShape", try5: "tTry5", pickWhy: "tPickWhy" };
var SP_SAY = { pickSize: "sayPickSize", cut: "sayCut", twin: "sayTwin" };

function spRegs(w) { return spRegionsOf(spBlocked(w.E, w.L)); }
function spSizes(rg) { var a = rg.map(function (x) { return x.size; }).sort(function (x, y) { return x - y; }); return (a.length > 7 ? a.slice(0, 7).join(", ") + "…" : a.join(", ")); }
function spSync(w, regs) {   /* each region keeps its colour while it exists; a new one takes the first colour not in use */
  if (regs.length < 2) { w.col = {}; return; }
  var used = {}, nw = {};
  regs.forEach(function (x) { if (w.col[x.key] != null) { nw[x.key] = w.col[x.key]; used[w.col[x.key]] = 1; } });
  regs.forEach(function (x) { if (nw[x.key] == null) { var i = 0; while (used[i] && i < SP_PAL.length) i++; nw[x.key] = i % SP_PAL.length; used[nw[x.key]] = 1; } });
  w.col = nw;
}
function spClear(w) { w.sel = null; w.rot = 0; w.flip = 0; w.pend = null; w.drag = null; }
function spSet(w, pieces) {   /* put the board in the state where exactly these pieces are cut out (used by solve / wrong / reveal) */
  w.E = spCuts(pieces).filter(function (e) { return w.L.indexOf(e) < 0; }); w.S = w.E.length ? [w.E.slice()] : []; spClear(w); spSync(w, spRegs(w));
}
function spGivenReg(r, rg) { var g = null; rg.forEach(function (x) { if (x.cells.indexOf(r.given[0]) >= 0) g = x; }); return g; }

/* ---- the child's gestures ---- */
function spNear(x, y, rad) {   /* the lattice point (row, col) within rad squares of the pointer, or null. A drag may start a long way off (0.55); a bare tap must be close (0.36), so a tap in the middle of a square still picks that piece */
  var j = Math.round((x - SPG.x) / SPG.cs), i = Math.round((y - SPG.y) / SPG.cs);
  if (i < 0 || j < 0 || i > 5 || j > 5) return null;
  return Math.hypot(x - (SPG.x + j * SPG.cs), y - (SPG.y + i * SPG.cs)) <= rad * SPG.cs ? [i, j] : null;
}
function spSnapTo(a, x, y) {   /* the lattice point on a's row or column that is nearest the pointer along the dominant axis */
  var dx = x - (SPG.x + a[1] * SPG.cs), dy = y - (SPG.y + a[0] * SPG.cs);
  if (Math.abs(dx) >= Math.abs(dy)) return [a[0], clampN(Math.round((x - SPG.x) / SPG.cs), 0, 5)];
  return [clampN(Math.round((y - SPG.y) / SPG.cs), 0, 5), a[1]];
}
function spStroke(w, a, b) {
  var ids = spSeg(a, b); if (!ids.length) return;
  var blk = spBlocked(w.E, w.L), fresh = ids.filter(function (e) { return !blk[e]; });
  if (!fresh.length) { if (ids.every(function (e) { return SP_WALL[e]; })) softMiss(tr("mWall")); else say(tr("mHave"), "info"); return; }
  var before = spRegs(w).length;
  w.E = w.E.concat(fresh); w.S.push(fresh); spClear(w); sfx.pop();
  var rg = spRegs(w); spSync(w, rg);
  say(rg.length !== before ? tr("mSizes", { l: spSizes(rg) }) : tr("mLine"), "info");
}
function spSelectAt(w, x, y) {
  var cc = Math.floor((x - SPG.x) / SPG.cs), rr = Math.floor((y - SPG.y) / SPG.cs);
  if (cc < 0 || rr < 0 || cc > 4 || rr > 4 || rr * 5 + cc === SP_BLK) return;
  var hit = spRegs(w).filter(function (g) { return g.cells.indexOf(rr * 5 + cc) >= 0; })[0];
  if (hit) spPick(w, hit.key);
}
function spTap(w, x, y) {
  var p = spNear(x, y, 0.36);
  if (p) {
    if (!w.pend) { w.pend = p; sfx.tick(); say(tr("mEnd"), "info"); return; }
    if (w.pend[0] === p[0] && w.pend[1] === p[1]) { w.pend = null; say(stageSay()); return; }
    if (w.pend[0] === p[0] || w.pend[1] === p[1]) { var a = w.pend; w.pend = null; spStroke(w, a, p); return; }
    w.pend = p; sfx.tick(); say(tr("mEnd"), "info"); return;
  }
  spSelectAt(w, x, y);
}
function spFresh() { if (S.pill.kind === "good" && !S.closed) say(stageSay()); }   /* the praise for the step before gives way to this step's instruction as soon as the child acts */
var SP_KNOWS = false;   /* the child has turned or flipped a piece once: the "tap again to turn" guide is not shown again */
function spTurnStep(id) { return id === "twin" || id === "pickTurn" || id === "four" || id === "six"; }   /* the steps where a piece is laid over the others */
function spPick(w, key) {   /* tap a piece (on the grid or its card) to select it; on a comparing step, tap the selected piece again to turn it a quarter */
  spFresh(); w.pend = null;
  if (w.sel === key && spTurnStep(stepId())) { w.rot = (w.rot + 1) % 4; SP_KNOWS = true; sfx.fold(); return; }
  w.sel = w.sel === key ? null : key; w.rot = 0; w.flip = 0; sfx.tick();
  if (w.sel != null && spTurnStep(stepId()) && !SP_KNOWS) say(tr("mSel"), "info");
}
function spUndo() { var w = S.w; if (!w.S.length) return; var last = w.S.pop(); w.E = w.E.filter(function (e) { return last.indexOf(e) < 0; }); spClear(w); spSync(w, spRegs(w)); sfx.tick(); say(stageSay()); }
function spReset() { var w = S.w; w.E = []; w.S = []; w.col = {}; spClear(w); sfx.tick(); say(stageSay()); }
function spFlip() { var w = S.w; if (w.sel == null) return; spFresh(); SP_KNOWS = true; w.flip = w.flip ? 0 : 1; w.rot = (4 - w.rot) % 4; sfx.fold(); }   /* a true mirror of what is on screen: R^-k F^(1-f) */

/* ---- drawing ---- */
function spEdgeEnds(e) {   /* the board coordinates of an edge's two ends */
  var a, b;
  if (e < 30) { a = [e % 5, Math.floor(e / 5)]; b = [a[0] + 1, a[1]]; } else { var q = e - 30; a = [q % 6, Math.floor(q / 6)]; b = [a[0], a[1] + 1]; }
  return [[SPG.x + a[0] * SPG.cs, SPG.y + a[1] * SPG.cs], [SPG.x + b[0] * SPG.cs, SPG.y + b[1] * SPG.cs]];
}
function spMini(g, pts, cx, cy, cell, fill, o) {   /* a piece (square set) centred on (cx, cy); o.ghost = dashed outline only */
  o = o || {}; var mr = 99, mc = 99, xr = -99, xc = -99; pts.forEach(function (p) { mr = Math.min(mr, p[0]); mc = Math.min(mc, p[1]); xr = Math.max(xr, p[0]); xc = Math.max(xc, p[1]); });
  var nr = xr - mr + 1, nc = xc - mc + 1;
  pts.forEach(function (p) {
    var x = cx + (p[1] - mc - nc / 2) * cell, y = cy + (p[0] - mr - nr / 2) * cell;
    if (o.ghost) el("rect", { x: x + 2, y: y + 2, width: cell - 4, height: cell - 4, fill: "none", stroke: C.purple, "stroke-width": 3.5, "stroke-dasharray": "7 6", rx: 3 }, g);
    else el("rect", { x: x, y: y, width: cell, height: cell, fill: fill, stroke: C.ink, "stroke-width": 2.2, "stroke-linejoin": "round" }, g);
  });
  return [nr, nc];
}
function spDims(pts) { var mr = 99, mc = 99, xr = -99, xc = -99; pts.forEach(function (p) { mr = Math.min(mr, p[0]); mc = Math.min(mc, p[1]); xr = Math.max(xr, p[0]); xc = Math.max(xc, p[1]); }); return [xr - mr + 1, xc - mc + 1]; }
function spFlipIcon(g, cx, cy, col) {
  el("path", { d: "M" + (cx - 6) + " " + (cy - 16) + " L" + (cx - 20) + " " + (cy + 14) + " L" + (cx - 6) + " " + (cy + 14) + " Z", fill: col }, g);
  el("path", { d: "M" + (cx + 6) + " " + (cy - 16) + " L" + (cx + 20) + " " + (cy + 14) + " L" + (cx + 6) + " " + (cy + 14) + " Z", fill: "none", stroke: col, "stroke-width": 4, "stroke-linejoin": "round" }, g);
  el("line", { x1: cx, y1: cy - 22, x2: cx, y2: cy + 22, stroke: col, "stroke-width": 3, "stroke-dasharray": "5 5" }, g);
}
function spCrossIcon(g, cx, cy, col) { el("path", { d: "M" + (cx - 14) + " " + (cy - 14) + " l28 28 M" + (cx + 14) + " " + (cy - 14) + " l-28 28", stroke: col, "stroke-width": 6, "stroke-linecap": "round" }, g); }
function spMatch(a, b) {   /* the (turns, flip) that carry square set a onto square set b, or null */
  var pa = spPts(a.cells), kb = spNormKey(spPts(b.cells)), f, k;
  for (f = 0; f < 2; f++) for (k = 0; k < 4; k++) if (spNormKey(spTf(pa, k, f)) === kb) return { k: k, f: f };
  return null;
}
function spActionStep(id) { return !isPick(id); }
function spRailRows(id) {   /* the buttons a step needs (a gesture cannot undo a cut or mirror a piece); a step with none has no rail */
  return id === "cut" || id === "try5" ? ["undo", "rs"] : id === "twin" || id === "four" || id === "six" ? ["undo", "flip", "rs"] : id === "pickTurn" ? ["flip"] : [];
}

ENG = {
  rounds: RR,
  maxTries: function (r) { return r.tries || 2; },
  steps: function (r) { return r.steps; },
  reset: function (r) { return { E: [], S: [], L: r.given ? spCuts([r.given]) : [], drag: null, pend: null, col: {}, sel: null, rot: 0, flip: 0, land: 0 }; },
  task: function (r, id) { return tr(SP_TASK[id]); },
  say: function (r, id) { return SP_SAY[id] ? tr(SP_SAY[id]) : (r.k && !isPick(id) ? tr("sayN", { b: r.k }) : tr("sayPick")); },
  ready: function (r, id, w) {
    var n = spRegs(w).length;
    if (id === "cut") return n >= 2;
    if (id === "twin") return n >= 3;
    if (id === "four" || id === "six" || id === "try5") return n === r.k;
    return true;
  },
  judge: function (r, id, w) {
    var rg = spRegs(w), sz = spSizes(rg);
    if (id === "cut") return rg.some(function (x) { return x.size === 4; }) ? null : { kind: "size", l: sz };
    if (id === "twin") {
      var G = spGivenReg(r, rg);
      if (rg.some(function (x) { return x.key !== G.key && x.canon === G.canon; })) return null;
      return rg.some(function (x) { return x.key !== G.key && x.size === G.size; }) ? { kind: "shape" } : { kind: "size" };
    }
    if (id === "four" || id === "six") {
      var per = 24 / r.k;
      if (rg.some(function (x) { return x.size !== per; })) return { kind: "size", l: sz, m: per };
      return spTwinsAll(rg) ? null : { kind: "match", n: spBest(rg), k: r.k };
    }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "cut") spSet(w, [SP_CUT]);
    if (id === "twin") spSet(w, [SP_TWIN]);
    if (id === "four") spSet(w, SP_SOL4);
    if (id === "six") spSet(w, SP_SOL6);
  },
  pick: function (r, id) { var p = r.pick[id]; return { opts: p[1].map(function (k) { return tr(k); }), ans: tr(p[0]) }; },
  truth: function (r) { var k = Object.keys(r.pick)[0]; return tr(r.pick[k][0]); },
  msg: function (r, id, kind, j) {
    var w = S.w;
    if (isPick(id)) {
      if (kind === "miss") return tr("missPick");
      if (kind === "ans") return tr("ansPick");
      return tr({ pickSize: "rPickSize", pickTurn: "rPickTurn", pickFour: "rPickFour", pickShape: "rPickShape", pickWhy: "rPickWhy" }[id]);
    }
    if (kind === "right") {
      if (id === "six" || id === "four") { w.land = now(); tween(LAND_MS); }
      if (id === "try5") return tr("rTry5", { l: spSizes(spRegs(w)) });
      return tr({ cut: "rCut", twin: "rTwin", four: "rFour", six: "rSix" }[id]);
    }
    if (kind === "ans") return tr({ cut: "ansCut", twin: "ansTwin", four: "ansFour", six: "ansSix", try5: "ansPick" }[id]);
    if (id === "cut") return tr("missCut", { l: j ? j.l : "" });
    if (id === "twin") return j && j.kind === "shape" ? tr("missShape") : tr("missTwinSize");
    if (j && j.kind === "match") return j.n < 2 ? tr("missNone") : tr("missMatch", { n: j.n, k: j.k });
    return tr("missSize", { l: j ? j.l : "", m: j ? j.m : "" });
  },
  hints: function (r, id) {
    var k = r.k || 6;
    switch (id) {
      case "pickSize": return [tr("hSz1", { k: 6 }), tr("hSz2"), tr("hSz3", { k: 6 })];
      case "cut": return [tr("hCt1"), tr("hCt2"), tr("hCt3")];
      case "twin": return [tr("hTw1"), tr("hTw2"), tr("hTw3")];
      case "pickTurn": return [tr("hPk1"), tr("hPk2")];
      case "pickFour": return [tr("hSz1", { k: 4 }), tr("hSz2"), tr("hSz3", { k: 4 })];
      case "four": return [tr("hF1", { m: 6 }), tr("hF2"), tr("hF3")];
      case "six": return [tr("hF1", { m: 4 }), tr("hF2"), tr("hS3")];
      case "pickShape": return [tr("hSh1"), tr("hSh2")];
      case "try5": return [tr("hT51"), tr("hT52"), tr("hT53")];
      default: return [tr("hWy1"), tr("hWy2")];
    }
  },
  working: function (r) {
    var s = r.steps[0];
    if (s === "twin") return [tr("wTwin")];
    if (s === "try5") return [tr("wFive")];
    var k = r.k || 6; return [tr("wShare", { k: k, m: 24 / k }), tr("wTwin")];
  },
  snap: function (r, w, id) { var rg = spRegs(w); return { pieces: rg.length, pieceSizes: rg.map(function (x) { return x.size; }), allTwins: S.closed ? spTwinsAll(rg) : null, linesDrawn: w.E.length, selected: w.sel }; },
  solve: function (r, id, w) {
    if (id === "cut") spSet(w, [SP_CUT]);
    if (id === "twin") spSet(w, [SP_TWIN]);
    if (id === "four") spSet(w, SP_SOL4);
    if (id === "six") spSet(w, SP_SOL6);
    if (id === "try5") spSet(w, SP_FIVE);
  },
  wrong: function (r, id, w) {
    if (id === "cut") spSet(w, [SP_CUTBAD]);
    if (id === "twin") spSet(w, [SP_OBAD]);
    if (id === "four") spSet(w, SP_BAD4);
    if (id === "six") spSet(w, SP_BAD6);
    if (id === "try5") spSet(w, SP_SOL4);
  },
  onChoose: function () { spFresh(); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId();
    if (!spActionStep(id)) { if (kind === "up" && !moved) spSelectAt(w, x, y); return; }   /* a question step: the grid is read-only, but a piece can still be tapped to see its outline */
    if (kind === "down") { spFresh(); var p = spNear(x, y, 0.55); w.drag = p ? { a: p, b: p } : null; }
    else if (kind === "move") { if (w.drag && moved) w.drag.b = spSnapTo(w.drag.a, x, y); }
    else if (kind === "up") {
      var dr = w.drag; w.drag = null;
      if (dr && moved) { w.pend = null; spStroke(w, dr.a, spSnapTo(dr.a, x, y)); }
      else if (!moved) spTap(w, x, y);
    } else w.drag = null;
  },
  geo: function () { return { x: SPG.x, y: SPG.y, cs: SPG.cs, cards: SPC, E: S.w.E, L: S.w.L, sel: S.w.sel, rail: spRailRows(stepId()), regions: spRegs(S.w).map(function (g) { return { key: g.key, size: g.size, cells: g.cells }; }) }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), id = stepId(), w = S.w, pick = isPick(id), regs = spRegs(w), m = 40, i, e, k;
    spSync(w, regs);
    var Gs = Math.min(pick && spRailRows(id).length ? 400 : 999, bh - 2 * m), cs = Gs / 5, gx = m + 10, gy = (bh - Gs) / 2;
    SPG = { x: gx, y: gy, cs: cs };
    var pal = regs.length > 1, regOf = {}, sel = null;
    regs.forEach(function (x) { x.cells.forEach(function (c) { regOf[c] = x; }); if (w.sel === x.key) sel = x; });
    if (!sel) w.sel = null;
    /* the grid: squares (coloured by region once there is more than one), the green blocked square */
    for (i = 0; i < 25; i++) {
      var rr = Math.floor(i / 5), cc = i % 5, x0 = gx + cc * cs, y0 = gy + rr * cs;
      el("rect", { x: x0, y: y0, width: cs, height: cs, fill: i === SP_BLK ? C.good : (pal ? SP_PAL[w.col[regOf[i].key]] : "#fff"), stroke: "#D5CFBD", "stroke-width": 2.5 }, g);
    }
    for (e = 0; e < 60; e++) if (SP_WALL[e]) { var q = spEdgeEnds(e); gline(g, q[0], q[1], C.ink, 8); }
    w.E.concat(w.L).forEach(function (ed) { var q2 = spEdgeEnds(ed); gline(g, q2[0], q2[1], C.accentDark, 9); });
    if (sel) spAround(sel.cells).forEach(function (ed) { var q3 = spEdgeEnds(ed); gline(g, q3[0], q3[1], C.purple, 7, "15 10"); });
    for (i = 0; i < 6; i++) for (k = 0; k < 6; k++) el("circle", { cx: gx + k * cs, cy: gy + i * cs, r: 9, fill: "#6B7587", stroke: "#fff", "stroke-width": 2 }, g);
    if (w.drag && w.drag.a && (w.drag.a[0] !== w.drag.b[0] || w.drag.a[1] !== w.drag.b[1])) {
      var pa = [gx + w.drag.a[1] * cs, gy + w.drag.a[0] * cs], pb = [gx + w.drag.b[1] * cs, gy + w.drag.b[0] * cs];
      gline(g, pa, pb, C.purple, 9, "2 16"); el("circle", { cx: pb[0], cy: pb[1], r: 15, fill: C.purple, stroke: "#fff", "stroke-width": 3 }, g);
    }
    var pe = w.drag && w.drag.a ? w.drag.a : w.pend;
    if (pe) el("circle", { cx: gx + pe[1] * cs, cy: gy + pe[0] * cs, r: 22, fill: "none", stroke: C.purple, "stroke-width": 6 }, g);
    /* the pieces: counters and thumbnails (3 across, 1 or 2 rows) beside the grid; a slim rail of buttons only on the steps that need them */
    var rows = spRailRows(id), railW = pick ? 150 : 170, rail = rows.length > 0, verdict = S.closed || (pick && S.si > 0);   /* twins are marked only once Check has passed */
    var px = gx + Gs + (pick ? 30 : 36), pw = (rail ? bw - m - railW - 24 : bw - m) - px, gap = 12;
    var c1 = tr("sqW", { n: 24 }), c2 = tr("pcsW", { n: regs.length }), w1 = measure(c1, T.micro) + 34, w2 = measure(c2, T.micro) + 34;
    var lit = verdict && r.k && regs.length === r.k;
    chip(g, px + w1 / 2, m + 26, c1, {});
    chip(g, px + w1 + 14 + w2 / 2, m + 26, c2, lit ? { fill: C.goodPale, stroke: C.good, ink: C.goodDark } : {});
    var order = regs.slice().sort(function (a, b) { return a.size - b.size || (a.canon < b.canon ? -1 : a.canon > b.canon ? 1 : 0) || a.key - b.key; });
    var shown = order.length > 6 ? order.slice(0, 5) : order, extra = order.length - shown.length;
    var cy0 = 112, availH = bh - m - cy0, rowGap = 36, cw = Math.floor((pw - 2 * gap) / 3), nrow = shown.length + (extra > 0 ? 1 : 0) > 3 ? 2 : 1;
    var ch = Math.floor(nrow === 1 ? Math.min(230, availH - 30) : (availH - rowGap - 30) / 2);
    var cell = 34; shown.forEach(function (x) { var d = spDims(spPts(x.cells)); cell = Math.min(cell, (cw - 22) / d[1], (ch - 56) / d[0]); });
    cell = Math.floor(cell);
    var cardX = function (n) { return px + (n % 3) * (cw + gap); }, cardY = function (n) { return cy0 + Math.floor(n / 3) * (ch + rowGap); };
    var selPts = sel ? spTf(spPts(sel.cells), w.rot, w.flip) : null, selKey = selPts ? spNormKey(selPts) : null, turnOK = spTurnStep(id);
    var t = w.land ? (now() - w.land) / LAND_MS : 2, lp = 0;
    if (t >= 0 && t < 1) { var u1 = ease((t - 0.06) / 0.5), u2 = ease((t - 0.72) / 0.28); lp = u1 - u2; }
    SPC = []; var ctr = [];
    shown.forEach(function (x, n) {
      var cx0 = cardX(n), cyT = cardY(n), mine = sel && sel.key === x.key, lands = false;
      var pts = mine ? selPts : spPts(x.cells);
      if (sel && !mine && spNormKey(spPts(x.cells)) === selKey) lands = true;
      el("rect", { x: cx0, y: cyT, width: cw, height: ch, rx: 18, fill: "#fff", stroke: lands ? C.good : (mine ? C.purple : C.hair), "stroke-width": lands || mine ? 6 : 3 }, g);
      var mx = cx0 + cw / 2, my = cyT + (ch - 40) / 2 + 4; ctr.push([mx, my]);
      var animOn = lp > 0 && n > 0 && spTwinsAll(shown);
      if (!animOn) spMini(g, pts, mx, my, cell, pal ? SP_PAL[w.col[x.key]] : "#fff");
      if (sel && !mine) spMini(g, selPts, mx, my, cell, null, { ghost: true });
      txt(g, String(x.size), mx, cyT + ch - 12, { size: "micro", anchor: "middle", fill: C.inkSoft, weight: REG });
      if (lands) { el("circle", { cx: cx0 + cw - 20, cy: cyT + 20, r: 17, fill: C.good }, g); tickMark(g, cx0 + cw - 20, cyT + 21, 17, "#fff"); }
      if (mine && turnOK) { el("circle", { cx: cx0 + 24, cy: cyT + 24, r: 19, fill: C.purple }, g); turnIcon(g, cx0 + 24, cyT + 24, "#fff", true, 0.8); }   /* "tap again to turn" */
      SPC.push({ x: cx0, y: cyT, w: cw, h: ch, key: x.key });
      var hit = grp(g, { class: "btn" }); el("rect", { x: cx0, y: cyT, width: cw, height: ch, fill: "transparent" }, hit);
      mkTap(hit, "card:" + x.key, "piece", (function (key) { return A(function () { spPick(S.w, key); }); })(x.key), S.closed);
    });
    if (extra > 0) {
      var ex = cardX(shown.length), ey = cardY(shown.length); el("rect", { x: ex, y: ey, width: cw, height: ch, rx: 18, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "8 8" }, g);
      txt(g, "+" + extra, ex + cw / 2, ey + ch / 2 + 11, { size: "label", anchor: "middle", fill: C.inkSoft });
    }
    if (lp > 0 && spTwinsAll(shown)) {   /* the tracing: each piece lifts, turns or flips, and lands on the first */
      shown.forEach(function (x, n) {
        if (n === 0) return;
        var mt = spMatch(x, shown[0]); if (!mt) return;
        var X = ctr[n][0] + (ctr[0][0] - ctr[n][0]) * lp, Y = ctr[n][1] + (ctr[0][1] - ctr[n][1]) * lp, ang = (mt.k === 3 ? -1 : mt.k) * 90 * lp, sx = mt.f ? Math.cos(Math.PI * lp) : 1;
        var ag = grp(g, { transform: "translate(" + X.toFixed(1) + " " + Y.toFixed(1) + ") rotate(" + ang.toFixed(1) + ") scale(" + (Math.abs(sx) < 0.02 ? 0.02 : sx).toFixed(3) + " " + (1 + 0.12 * Math.sin(Math.PI * lp)).toFixed(3) + ")", opacity: 0.88, "pointer-events": "none" });
        spMini(ag, spPts(x.cells), 0, 0, cell, SP_PAL[w.col[x.key]]);
      });
    }
    for (i = 0; verdict && i < shown.length - 1; i++) {   /* the green link under two cards of one row that are twins (shown once Check has passed) */
      if (shown[i].canon === shown[i + 1].canon && i % 3 < 2) {
        var ly = cardY(i) + ch + 16, lx1 = cardX(i) + cw / 2, lx2 = cardX(i + 1) + cw / 2;
        gline(g, [lx1, ly], [lx2, ly], C.good, 8); el("circle", { cx: lx1, cy: ly, r: 10, fill: C.good }, g); el("circle", { cx: lx2, cy: ly, r: 10, fill: C.good }, g);
      }
    }
    if (rail) {
      var rx = bw - m - railW, off = S.closed, rg = rows.length > 1 ? clampN((bh - 2 * m - rows.length * TOUCH) / (rows.length - 1), 10, 22) : 0;
      rows.forEach(function (rw, n) {
        var ry = (pick ? cy0 : m) + n * (TOUCH + rg);
        if (rw === "undo") mkIconBtn(g, "undo", "Undo", rx, ry, railW, TOUCH, function (gg, x1, y1, col) { turnIcon(gg, x1, y1, col, false, 0.95); }, tr("undo"), function () { spUndo(); }, { kind: "ghost", size: "label", disabled: off || !w.S.length });
        else if (rw === "flip") mkIconBtn(g, "flip", "Flip", rx, ry, railW, TOUCH, spFlipIcon, tr("flip"), function () { spFlip(); }, { kind: "ghost", size: "label", disabled: off || !sel });
        else mkIconBtn(g, "reset", "Reset", rx, ry, railW, TOUCH, spCrossIcon, tr("reset"), function () { spReset(); }, { kind: "ghost", size: "label", disabled: off || (!w.S.length && !sel) });
      });
    }
  },
  pillKeys: { sayPickSize: 0, sayCut: 0, sayTwin: 0, mSel: 0, sayN: { b: 6 }, sayPick: 0, mEnd: 0, mWall: 0, mHave: 0, mLine: 0, mSizes: { l: "4, 4, 4, 4, 4, 4, 4…" }, rPickSize: 0, rCut: 0, rTwin: 0, rPickTurn: 0, rPickFour: 0, rFour: 0, rSix: 0, rPickShape: 0, rTry5: { l: "4, 4, 4, 5, 7" }, rPickWhy: 0,
    missPick: 0, missCut: { l: "1, 3, 20" }, missShape: 0, missTwinSize: 0, missSize: { l: "4, 4, 4, 4, 4, 8", m: 4 }, missMatch: { n: 3, k: 6 }, missNone: 0, ansCut: 0, ansTwin: 0, ansFour: 0, ansSix: 0, ansPick: 0,
    hSz1: { k: 6 }, hSz2: 0, hSz3: { k: 6 }, hCt1: 0, hCt2: 0, hCt3: 0, hTw1: 0, hTw2: 0, hTw3: 0, hPk1: 0, hPk2: 0, hF1: { m: 6 }, hF2: 0, hF3: 0, hS3: 0, hSh1: 0, hSh2: 0, hT51: 0, hT52: 0, hT53: 0, hWy1: 0, hWy2: 0 }
};

SESSION = ENG.rounds.length;
if (qs.get("test") === "1") window.__test = {   /* for the check scripts only */
  steps: function () { return stepsOf(); }, step: function () { return stepId(); }, rounds: function () { return SESSION; },
  answer: function () { return ENG.pick(roundOf(), stepId()).ans; },
  solve: function () { if (ENG.solve) ENG.solve(roundOf(), stepId(), S.w); invalidate(); },   /* put the board in a right state for this step */
  wrong: function () { if (ENG.wrong) ENG.wrong(roundOf(), stepId(), S.w); invalidate(); },
  S: function () { return S; }, snap: snapshot, str: STR, pillMsgs: function () { return ENG.pillKeys || []; }, measure: measure, layoutData: layoutData, T: T, tr: tr, setLang: setLang,
  geo: function () { return ENG.geo ? ENG.geo() : null; },   /* the tool's board geometry, so a check script can aim real mouse events at it */
  toClient: function (x, y) { var m = scene.getScreenCTM(), p = scene.createSVGPoint(); p.x = x; p.y = y; var q = p.matrixTransform(m); return [q.x, q.y]; }
};
S = freshState(false);
resumeProgress();
render();
/* the start page is shown; the Start button (or the host's start()) begins */
post({ type: "ready", toolId: TOOL_ID, toolKey: "six_congruent_pieces" });
})();
  // ---- end of the HTML's script ----

  const api = (window as any).__tool;
  if (opts.muted && api && api.setParam) api.setParam('muted', true);
  return {
    api,
    dispose() {
      __off.forEach((f) => { try { f(); } catch (e) {} });
      __tm.forEach((i) => window.clearTimeout(i));
      __iv.forEach((i) => window.clearInterval(i));
      __raf.forEach((i) => window.cancelAnimationFrame(i));
      __ctx.forEach((c) => { try { c.close(); } catch (e) {} });
      try { if ((window as any).__tool === api) delete (window as any).__tool; } catch (e) {}
      const eb = document.getElementById('errbox'); if (eb && eb.parentNode) eb.parentNode.removeChild(eb);
    },
  };
}

function Tool(props: any) {
  const outer = useRef<HTMLDivElement | null>(null);
  const apiRef = useRef<any>(null);

  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    const dims = () => ({ w: Math.max(200, el.clientWidth), h: Math.max(160, el.clientHeight) });
    let last = '';
    const fit = () => {
      const d = dims();
      el.style.setProperty('--bw', d.w + 'px');
      el.style.setProperty('--bh', d.h + 'px');
      last = d.w + 'x' + d.h;
    };
    fit();   // the stage has its size BEFORE the engine measures it
    const h = boot({ lang: normLang(props.lang), muted: !!props.muted });
    apiRef.current = h.api;
    let raf = 0;
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const d = dims();
        if (d.w + 'x' + d.h === last) return;
        fit();
        window.dispatchEvent(new Event('resize'));   // the engine re-lays itself out on resize
      });
    });
    if (ro) ro.observe(el);
    return () => {
      if (ro) ro.disconnect();
      cancelAnimationFrame(raf);
      h.dispose();
      apiRef.current = null;
      ['ui', 'scene'].forEach((id) => { const n = el.querySelector('#' + id); while (n && n.firstChild) n.removeChild(n.firstChild); });
    };
  }, []);

  useEffect(() => { const a = apiRef.current; if (a && a.setLang) a.setLang(normLang(props.lang)); }, [props.lang]);
  useEffect(() => { const a = apiRef.current; if (a && a.setParam) a.setParam('muted', !!props.muted); }, [props.muted]);

  return (
    <div
      ref={outer}
      data-tool-id={TOOL_ID}
      style={{
        // the mandatory root-sizing recipe (all four lines)
        width: '100%', height: 'auto', minHeight: '100%', maxHeight: 'calc(100dvh - 32px)', alignSelf: 'stretch',
        position: 'relative', lineHeight: 'normal',
        ['--bw' as any]: '900px', ['--bh' as any]: '506px',
      }}
    >
      <style>{CSS}</style>
      <Stage />
    </div>
  );
}

export default Tool;
