// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch6_viral_newtools/class8_ch6_difference_of_squares_slide.html ("Difference Of Squares Slide", M3.S14.T14.C111.2D1; the HTML's own id was class8_ch6_difference_of_squares_slide).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S14.T14.C111.2D1';
const DONE_ID = TOOL_ID + '.DONE';

const CSS = `
#vroot{overflow:hidden;position:absolute;inset:0;background:#fff;font-family:"Noto Sans Devanagari","Noto Sans Gujarati","Segoe UI",system-ui,Arial,sans-serif}
  #wrap{position:absolute;left:50%;top:50%;width:min(var(--bw),calc(var(--bh)*1.777778));height:min(calc(var(--bw)*.5625),var(--bh));transform:translate(-50%,-50%);background:#fff}
  #eng{position:absolute;display:block;margin:0;visibility:hidden;border-radius:26px;overflow:hidden;background:#F4B040;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;touch-action:none;overscroll-behavior:none}
  #scene{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
  #ui{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;user-select:none;-webkit-user-select:none;touch-action:manipulation}
  #ui .btn,#ui [data-hit]{pointer-events:all}
  @media (min-width:1000px){}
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
  .np-halo{animation:npHalo 1.2s ease-in-out 3 both}
  @keyframes npHalo{0%,100%{opacity:.25}50%{opacity:.95}}
  @media (prefers-reduced-motion:reduce){.np-shake,.np-pop,.np-lay,.np-drop,.np-fold,.np-fade,.np-fadeout,.np-slide,.np-crease,.np-glow,.np-cardin{animation:none}.np-ring,.np-spark,.np-confetti,.np-draw{display:none}.np-halo{animation:none;opacity:.7}}
`;

type Lang = 'en' | 'hi' | 'gu';
const normLang = (l: any): Lang => (l === 'hi' || l === 'gu' ? l : 'en');

// the HTML's markup minus #lang; no children are ever rendered into #scene / #ui by React (the engine draws them),
// and the memo keeps React from ever reconciling them
const Stage = React.memo(function Stage() {
  return (
    <div id="vroot">
      <div id="wrap">
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Difference Of Squares Slide board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Difference Of Squares Slide"></svg>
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
/* Difference Of Squares Slide · M3.S14.T14.C111.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 6 We Distribute, Yet Things Multiply.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,UklGRuIKAABXRUJQVlA4INYKAADQjACdASrQAuABPnk8m0mkpCMiJZI4mJAPCWVu7rmzGCkaRi72IYzlMebdu49sn5XcO14M+SReb5a/v33Y/Pb/f/7D+Ae/XzBP8V/Kumd5gP4r/UP2q94n/M/qr7gPQA/mv9O///Yof0v1B/43/rfWv/7ftLft1+4Hszf+3W5BnBSgp564zSgp564zSgp564zSgp564jHmqG0qeeuM0oAYfW8FKnna7qhtKnnrjNKCnnrjNKCmzUKh/xpBjSyE6VXiI2lTz1xmlBTz1xmlBTz1xmlBTz1xbFF47w4H/GlTz1xmlBTz1xmlBTz1xbFHW+WMtpMpv0XZzcpeKrCSfHNu74BE5ZEHybDSLboOzm5Jns5+cVCqi8N3MDmp7hbHpfGzyTQNuLVF42eQlwuxVmu7VA24inz6RWLP2eBIuHE+GKSang4EqZntUNnS5XDXUwzM5okWbePAIx8/e8eljSlLb+V4P+p7wVm9VnEdjEEap+Bk2RFQlfiwsgyoUT5CTLNjcN1/cQWJPnth+VEdZ/u13hY0eEsT18qMdQbcgKtmxjCoZuIwq3LT9RMvYbnpZC/pdIwg5aYeQq3YN0vkJMtBLrSlnm+J4iaC2y/+yjbkBYHDG6qIgHmJmL/TLw1n+kTnXKLKVVxEZ5VyDgPTXXUwzKIZ4fJoyUjhEQ/yqCmnjZzFR0KbbkBVq9gOzETXBE1wRBEETXNc1zUgc9197pOSxobSmXqXUyxTyzzJpGTQtLGysURgOBD1OwSxh5LGhlmVNCopjSKIafILzrj2cdRPPHi19FnXHLova5Xg4D8cvOhE6v/rXeFg3ZW9NndGfoqsJ6hukC2+QMi2WDUdhm7p2EvkGI0dipvieeuM0mCRcpHCIh+0aLZYNR2GbuoQgWamo0xTOjK4zSgp528RaghPqDy4JnjQr4sb0QnNIP8uQAPC7O7Sub9JoG3FqiyuGuphmSbGg60pAlqCE+oJ8p2+1AWoNUQ0N9VMmj/uBUU5DMsVFlcK88TSa3CvO6Ve8e7yTg3VQvbXd/O93YXyqKpvDxMmHpxI+tBYb1wbvgOr365ynKMZwGY4KYtadQLNSutHhLHwqVOCXJZEmsAGHUdfBr1EfFl2e0Aq6rSKOXRe13hY0eEsaG7tZdl8gvH3y/6uPxtPuua5rmua5rgia5rmueQ5gY/SbKjlpd1MmHkKCNClFUerBADGSYFFRRXhejCoqKSyfm1dr1oab5cBUVmqjFJw1CKPZcagJv6jd/7K4a6mGlw8ypcF7N1vGo/wos7URhT6W555JoG2WKiyuGueJpcpVrqYaTQE8efukiq04D0XfqNXjrKtdTDSa3CujCsFGvwJiBA4FQ/40qeeuM0orAqH/GlTz1xmlBTz1xmlBTz1xmlACyIGgVD/jSp569C1QiC/X1L8w/b7fcRKjdme5Upms2wEmVMXLpFUFYVj4eNl4d6aOB1SbFgm7Xa7Xa7XoQuJKaPlueUtU+FFlV4fGowzjxQhtUuW+bWs2yygAP79kc0QTyAAAH1FTGN4fQYFr8QQUhPnrpWbuVAAAAAAADKiKxjqn58Bwaju+xowY1scu1EMWzH/b/ziktkCWRiZTm3yqO5oMMT8FzNRUrGhTYNobav+YBfG2YSHTY59Fbi/HhiMVzBep42zeRJdAfyqbDr+WGfjy6Sv7khrf65Ab2lc1MCl9Siw+YqW327vyfCpePAMx/zQ4JSona2hYE8mN5Yvj0mrNGOdl38utAWQwxGT14raVk7X/hCV1FSkERB/9R9K+ni7FDmvAvwivhd0eXuoLKj1YDDD190WzKx7ozBXXLKeJgYgsGz2aPCol/e9+LAQX1nAQVBVLaEoEr9gHzfV//+A3xY1Wk0SygYM5B7Jny4VljhpF0CPHrjHcmvDAgZNjlMRnr0CH+TrA35qISMD+gcPI45MLBS7v/4a8FdC+Tz57XeC3+heEBvarDr6YFLIMQ9tFXnwGHH9SF8n15UnP162UlynpYe2b9ZTbZWH7UHMSxjVplXvlxhCy/vXsC0PNXbq8eQn8+4OVWMTwzLe0eKCKV0Xlugjdp+ZT+IOzxF27h4pb6Hg5rWnA34NzUuE5DopIIcOPT1iF8EjbuesR4YRq+HjRXHllYqT8k97B3kenGfqAquv3RcFpt2rZ4dNMRUwI96uVHFwROSa4B/MPzwUsWZRVWhcJwfgguopUNLC6KjjK00RhGl/CeXDyq2PeaQ6JKFd5OFa/ZvnUGB3T42MMZWjFLIWGosMxubMkFh4FAgXqssON1Kx2sYNSdRsSYiQyg6LIgYzERHzCclTiqyx4CnsYDwvoV0YsZTyxAXt23N+LqT+WU96LHTcnL1yZpS8L/8iaK5GBW/0/BUwrQ7Kv7AZYxFnwQlocrKtoeUR24BoRLlksJ62+TpIDLjUEaUVXfstSNi5vPpxg+j0dHGG7/4M+1Pr2Ffw43HAPTXYnL4SgzdI7M4Xk4cfaEKP8Tuw80iNjOesPZRBgj6K+IN7IgysRoj0QeK7Uzrv2sSwZfqOIT7Nua9gmOTY4P/fWsj+62YnglNnrddrtKoIfsi/87lRu0mHyY6Un9zQS9eSnRpoFXxtvXOCD8ioQTecu0SXJbgOVTbWKpSyEDmIyEccpnTlCuQAAeV/xPwxLNReQHw/Sp5RI41PF4XS7FKUYwDRIJ0TXr4JCGoZBGB7mguh4tI8wmoXYNAagNyVfPMQ0cFZAbTtSomUGIAUCHmDmoiLmzFhaY0AzD9PJ9JCWlmOGOZ9Fi9Y5fKlXH1V2nRe1JkvMAp4oSheHsq2QRPiDyQwNqpIv0e0Yn+nzo3BtPBxcyqmQzm1PpGAPYo4+qAsfcC0WrHF9aU3tHh/zHYnZizM0hoSvWg3kXG/q4JxEQvmZycZNFwHOrNUrtdy0YIt2c+LMO3gC0ZDyoAo6wWjEkRG5arA7zzzfr2zowkCY4hsJH3UHj5xh/1/tu+mi4BAB1SmNKRoM8QRz0p+awREf/DVqPJ8IG74J51Ms/wMYclAyZ7yNlVpnUJBQELQFGeLWJyp3NFoh5alMg7FNW8Qi/qz6konMtJicbjXmgL1j+GyukGKvyH0kTDK9KfcMlcsH44Z7LZEONSo5XatE62oNnqWTQ0+Sg9Dlj73TXrlhve6cTy2bLHg2IExbn91vT8IKJ5h6pjuR+DSS8CzDM+wstT7nARDfGLj4iaSOMQIc0yKmKs8hG2gvrLdvP9Va/lxv9vdQ2bmj2PnYcaIlGKEIxJScmPg0UtMFDD1jQS0F9bFDw99ZFigJWpo4GFgbUILjWgmtp/JU/PuKFlnnaAi0Hw2IQJYcYvQu7YvHCuCA2B3NLYuTeWzrJM7QSoseAimTEGRawdqLpGB/W6BNtIXASd7FaWXiqmF2qaqoFa0deYhglP3vYHIw68oc5NoCwz/DJoMR4zMkdUGJHTg2xgxK6MnqzhiWsv/rq/zBA5wOjKMlN+I7oMccw+sB//U10SL4HlBn+5HkT1H9keIVdzZxmhcKa4Z5hjuQsSfDG5JVCND3TvpCKJRnLll1FCVnzdRjP9f+gqnzMnVJXDlHf/HUKxGfABn2zXx8hptrzuxvH+R0/ejpyFJOQfoJwEYTGAF75mcvIMbKL9eVp40Is63Wd0QAFpaZVoiWDxAAEnANSp3P6IiAB6BAPFV6apNvEACXQAAJxLQCJasE7QFvixQAA=="};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M3.S14.T14.C111.2D1", DONE_ID = TOOL_ID + ".DONE";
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
  txt(parent, m[1], cx, cy - size * 0.12, { anchor: "middle", fill: fill }).setAttribute("font-size", size);
  el("line", { x1: cx - tw / 2, x2: cx + tw / 2, y1: cy, y2: cy, stroke: fill, "stroke-width": Math.max(3, size * 0.07), "stroke-linecap": "round" }, parent);
  txt(parent, m[2], cx, cy + size * 0.88, { anchor: "middle", fill: fill }).setAttribute("font-size", size);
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
function A(fn) { return function (e) { if (S.screen !== "walk" || S.closed || S.guide) return; R.lastAct = now(); clearPraise(); fn(e); invalidate(); }; }   /* an action on the board */
function clearPraise() { if (S && S.screen === "walk" && !S.closed && !S.guide && S.pill.kind === "good") say(stageSay()); }   /* the praise for the last step must not stay over the next one: the first action replaces it with this step's instruction */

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
function choose(v) { if (S.closed || !isPick(stepId())) return; clearPraise(); S.chosen = v; sfx.tick(); R.lastAct = now(); if (ENG.onChoose) ENG.onChoose(v); invalidate(); }   /* ENG.onChoose: an opt-in hook (a pick that submits itself) */
function hintLines() { return ENG.hints(roundOf(), stepId(), S.w); }
function askHint(auto) {
  if (S.screen !== "walk" || S.guide) return;
  if (S.closed) { if (!auto) { S.hintCard = !S.hintCard; R.lastAct = now(); invalidate(); } return; }   /* after the round: the ? opens the worked solution (the "why") - never before, it is the answer */
  var hs = hintLines(), i = S.i;
  if (!S.hintPaid[i]) { S.hintPaid[i] = true; S.points -= 50; }
  if (S.hintRung < hs.length) { say(hs[S.hintRung], "hint"); if (ENG.onHint) ENG.onHint(roundOf(), stepId(), S.w, S.hintRung); S.hintRung++; S.hintCard = false; }
  else if (!auto && hs.length) { say(hs[hs.length - 1], "hint"); }   /* the rungs are used up: the last one again, never the answer */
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
  R.lastAct = now(); clearPraise(); ENG.pointer("down", xy[0], xy[1], PG.name, false); invalidate();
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
    el("rect", { x: cx - 36, y: 819, width: 72, height: 72, fill: "transparent" }, dg);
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
var SAVE_KEY = "c8ch6:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
  o = o || {}; var leg = o.leg || 330, d = dist(P, Q), m = midP(P, Q), hgt = Math.max(60, Math.sqrt(Math.max(400, leg * leg - d * d / 4)) * (o.view || 0.5)), H = [m[0], m[1] - hgt];
  var cg = grp(g, { "pointer-events": "none" }), steel = "#8794A6", hi = "#E3EAF2", dark = "#4A5A70";
  function legLine(a, b, extra) { gline(cg, a, b, dark, 17); gline(cg, a, b, steel, 12); gline(cg, a, b, hi, 4); }
  /* shadow of the head on the sheet */
  gline(cg, [P[0] + 8, P[1] + 8], [Q[0] + 8, Q[1] + 8], "#1D2330", 7).setAttribute("opacity", 0.10);   /* the shadow of the span on the sheet */
  legLine(H, P); legLine(H, Q);
  var uQ = unitP(subP(Q, H));
  el("path", { d: pathOf([[P[0] - 8, P[1] - 36], P, [P[0] + 8, P[1] - 36]]), fill: "#C9D2DE", stroke: dark, "stroke-width": 2.5, "stroke-linejoin": "round" }, cg);   /* the needle */
  var tipLen = 46, a2 = addP(Q, mulP(uQ, -tipLen)), pencilCol = o.pencil || C.purple;
  gline(cg, a2, Q, "#F6E9D0", 15); gline(cg, addP(Q, mulP(uQ, -16)), Q, pencilCol, 13);   /* pencil: wood then lead */
  el("circle", { cx: Q[0], cy: Q[1], r: 6, fill: "#2B2F3A" }, cg);
  gline(cg, H, [H[0], H[1] - 34], dark, 12); gline(cg, H, [H[0], H[1] - 34], steel, 8);   /* the stem and its knob */
  el("circle", { cx: H[0], cy: H[1] - 46, r: 15, fill: steel, stroke: dark, "stroke-width": 3 }, cg);
  el("circle", { cx: H[0], cy: H[1], r: 15, fill: hi, stroke: dark, "stroke-width": 4 }, cg);
  return H;
}
function pencilHandle(g, Q, name, on) {   /* the grab target on the pencil end of the compass */
  var h = grp(g, { "data-drag": name }); el("circle", { cx: Q[0], cy: Q[1], r: 40, fill: "transparent" }, h);
  if (on) el("circle", { cx: Q[0], cy: Q[1], r: 24, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, h); return h;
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
// TITLE: Difference Of Squares Slide
// KEY: difference_of_squares_slide
// PICS: hero_diffsquares

/* NCERT Class 8 Ganita Prakash ch 6: the identity a² − b² = (a + b)(a − b).
   Learning object: an L-shaped piece of paper (a square of side a with a b by b corner cut away) is CUT along a dragged line into two strips, one strip is TURNED and SLID
   beside the other; the child then drags two measuring brackets to read the new sides a + b and a − b, and only then are the sides and the two equal areas shown. Rounds 3-6 use the same fact on a number line: the two factors are the ends of two equal hops
   from a, so 97 × 103 = 100² − 3². Everything drawn (grid cells, strips, hops, numbers) is computed from a and b. */
Object.assign(STR, {
  title: ["Difference Of Squares Slide", "वर्गों के अंतर की सरकन", "ચોરસના તફાવતની સરકણ"],
  blurb: ["Cut the L. Turn a strip. Slide it. Squares become a rectangle.", "L को काटो। पट्टी घुमाओ। सरकाओ। वर्ग आयत बन जाते हैं।", "L ને કાપો. પટ્ટી ફેરવો. સરકાવો. ચોરસ લંબચોરસ બને છે."],
  finishTitle: ["You showed a² − b² = (a + b)(a − b)", "तुमने दिखाया: a² − b² = (a + b)(a − b)", "તમે બતાવ્યું: a² − b² = (a + b)(a − b)"],
  tCut: ["Drag the line so the L falls into two strips.", "रेखा खींचो ताकि L दो पट्टियों में बँट जाए।", "રેખા ખેંચો, જેથી L બે પટ્ટીમાં વહેંચાય."],
  tSlide: ["Turn one strip. Slide it beside the other.", "एक पट्टी घुमाओ। उसे दूसरी के बगल में सरकाओ।", "એક પટ્ટી ફેરવો. તેને બીજીની બાજુમાં સરકાવો."],
  tSides: ["Drag the two ends: how long and how wide is it?", "दोनों सिरे खींचो: यह कितना लंबा और चौड़ा है?", "બંને છેડા ખેંચો: તે કેટલો લાંબો અને પહોળો છે?"],
  tSet: ["Set a = {a} and b = {b}.", "a = {a} और b = {b} चुनो।", "a = {a} અને b = {b} પસંદ કરો."],
  tPairF: ["Find a and b so (a − b) × (a + b) = {p} × {q}.", "a और b ढूँढो ताकि (a − b) × (a + b) = {p} × {q} हो।", "a અને b શોધો, જેથી (a − b) × (a + b) = {p} × {q} થાય."],
  tPairR: ["A rectangle is {q} by {p}. Find a and b.", "एक आयत {q} गुणा {p} का है। a और b ढूँढो।", "એક લંબચોરસ {q} બાય {p} નો છે. a અને b શોધો."],
  tKeyF: ["Use a² − b². Type the value of {p} × {q}.", "a² − b² से {p} × {q} का मान लिखो।", "a² − b² વડે {p} × {q} ની કિંમત લખો."],
  tKeyR: ["Type the area of the L: a² − b².", "L का क्षेत्रफल लिखो: a² − b²।", "L નું ક્ષેત્રફળ લખો: a² − b²."],
  pId: ["Which one is true for the L and the rectangle?", "L और आयत के लिए कौन-सा कथन सही है?", "L અને લંબચોરસ માટે કયું વિધાન સાચું છે?"],
  pExprF: ["Which difference of squares gives {p} × {q}?", "{p} × {q} कौन-सा वर्गों का अंतर है?", "{p} × {q} કયો ચોરસનો તફાવત છે?"],
  pHow: ["How do you get a from {p} and {q}?", "{p} और {q} से a कैसे मिलता है?", "{p} અને {q} પરથી a કેવી રીતે મળે?"],
  pExprR: ["Which difference of squares is the {q} by {p} rectangle?", "{q} गुणा {p} का आयत कौन-सा वर्गों का अंतर है?", "{q} બાય {p} નો લંબચોરસ કયો ચોરસનો તફાવત છે?"],
  oId1: ["a² − b² = (a − b)²", "a² − b² = (a − b)²", "a² − b² = (a − b)²"],
  oId2: ["a² − b² = (a + b)(a − b)", "a² − b² = (a + b)(a − b)", "a² − b² = (a + b)(a − b)"],
  oId3: ["a² + b² = (a + b)(a − b)", "a² + b² = (a + b)(a − b)", "a² + b² = (a + b)(a − b)"],
  oHalfSum: ["Half of ({q} + {p})", "({q} + {p}) का आधा", "({q} + {p}) નો અડધો"],
  oHalfDiff: ["Half of ({q} − {p})", "({q} − {p}) का आधा", "({q} − {p}) નો અડધો"],
  oSub: ["{q} − {p}", "{q} − {p}", "{q} − {p}"],
  lNeed: ["Need: {p} × {q}", "चाहिए: {p} × {q}", "જોઈએ: {p} × {q}"], lYou: ["Yours: {x} × {y}", "तुम्हारा: {x} × {y}", "તમારું: {x} × {y}"],
  lAreaL: ["Area of the L", "L का क्षेत्रफल", "L નું ક્ષેત્રફળ"], lAreaR: ["Rectangle area", "आयत का क्षेत्रफल", "લંબચોરસનું ક્ષેત્રફળ"],
  turn: ["Turn", "घुमाओ", "ફેરવો"], del: ["Delete", "मिटाओ", "ભૂંસો"], clr: ["Clear", "साफ़", "સાફ"],
  sayCut: ["Drag the line across the L.", "रेखा को L के आर-पार खींचो।", "રેખાને L પર આરપાર ખેંચો."],
  saySlide: ["Turn the piece, then drag it to the dashes.", "टुकड़ा घुमाओ, फिर बिंदीदार जगह पर खींचो।", "ટુકડો ફેરવો, પછી ટપકાં પર ખેંચો."],
  saySet: ["Drag the two dots to set a and b.", "a और b के लिए दोनों बिंदु खींचो।", "a અને b માટે બંને ટપકાં ખેંચો."],
  saySides: ["Drag each end to the rectangle's corner.", "हर सिरे को आयत के कोने तक खींचो।", "દરેક છેડો લંબચોરસના ખૂણા સુધી ખેંચો."],
  sayPair: ["Move the hops so they end on the flags.", "छलाँगें ऐसे करो कि झंडों पर रुकें।", "કૂદકા એવા કરો કે ઝંડા પર અટકે."],
  sayKey: ["Type the number, then press Check.", "संख्या लिखो, फिर जाँचें दबाओ।", "સંખ્યા લખો, પછી તપાસો દબાવો."],
  sayPick: ["Look at your board. Pick an answer.", "अपना बोर्ड देखो। उत्तर चुनो।", "તમારું બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  mNoFit: ["It does not fit. Turn it first.", "यह नहीं बैठता। पहले घुमाओ।", "તે બેસતું નથી. પહેલાં ફેરવો."],
  mTurned: ["Turned. Now drag it to the dashes.", "घुमा दिया। अब बिंदीदार जगह पर खींचो।", "ફેરવ્યું. હવે ટપકાં પર ખેંચો."],
  mFits: ["It fits! Now press Check.", "ठीक बैठा! अब जाँचें दबाओ।", "બરાબર બેઠું! હવે તપાસો દબાવો."],
  rCut: ["Two strips of the same width!", "दो पट्टियाँ, चौड़ाई बराबर!", "બે પટ્ટી, પહોળાઈ સરખી!"],
  rSlide: ["A rectangle! Same paper, new shape.", "एक आयत! वही कागज़, नया आकार।", "એક લંબચોરસ! એ જ કાગળ, નવો આકાર."],
  rSides: ["Yes! {s} × {d} = {L}, same as the L.", "हाँ! {s} × {d} = {L}, L जितना ही।", "હા! {s} × {d} = {L}, L જેટલું જ."],
  rPick: ["Yes! Same paper, arranged two ways.", "हाँ! वही कागज़, दो तरह से सजाया।", "હા! એ જ કાગળ, બે રીતે ગોઠવ્યો."],
  rPickE: ["Right! That is the pattern.", "सही! यही पैटर्न है।", "સાચું! આ જ ભાત છે."],
  rSet: ["Set! a = {a}, b = {b}.", "ठीक! a = {a}, b = {b}।", "બરાબર! a = {a}, b = {b}."],
  rPair: ["The hops land on {p} and {q}!", "छलाँगें {p} और {q} पर पहुँचीं!", "કૂદકા {p} અને {q} પર પહોંચ્યા!"],
  rKey: ["Right! The answer is {v}.", "सही! उत्तर {v} है।", "સાચું! જવાબ {v} છે."],
  missCut: ["Cut is {c} deep, the notch is {b}.", "कट {c} गहरा है, खाँचा {b}।", "કાપ {c} ઊંડો છે, ખાંચો {b}."],
  missPick: ["Look at the pieces again.", "टुकड़ों को फिर से देखो।", "ટુકડાઓને ફરી જુઓ."],
  missSet: ["Not yet. Check a and b again.", "अभी नहीं। a और b फिर देखो।", "હજી નહીં. a અને b ફરી જુઓ."],
  missPair: ["Hops end at {x} and {y}. Need {p}, {q}.", "छलाँगें {x}, {y} पर रुकीं। चाहिए {p}, {q}।", "કૂદકા {x}, {y} પર અટક્યા. જોઈએ {p}, {q}."],
  missKey: ["Not quite. Subtract the two squares.", "ठीक नहीं। दोनों वर्गों को घटाओ।", "બરાબર નથી. બંને ચોરસ બાદ કરો."],
  missLen: ["The long side is off. Count its squares.", "लंबी भुजा गलत है। उसके खाने गिनो।", "લાંબી બાજુ ખોટી છે. તેના ખાના ગણો."],
  missWid: ["The short side is off. Count its squares.", "छोटी भुजा गलत है। उसके खाने गिनो।", "ટૂંકી બાજુ ખોટી છે. તેના ખાના ગણો."],
  missBoth: ["Both sides are off. Count the squares.", "दोनों भुजाएँ गलत हैं। खाने गिनो।", "બંને બાજુ ખોટી છે. ખાના ગણો."],
  ansCut: ["Cut at {b}: two strips, the same width.", "{b} पर काटो: दो पट्टियाँ, बराबर चौड़ी।", "{b} પર કાપો: બે પટ્ટી, સરખી પહોળી."],
  ansSlide: ["Here: the two strips make a rectangle.", "यह रहा: दो पट्टियों से आयत बना।", "આ રહ્યો: બે પટ્ટીથી લંબચોરસ બન્યો."],
  ansSides: ["Here: {s} long and {d} wide.", "यह रहा: {s} लंबा और {d} चौड़ा।", "આ રહ્યો: {s} લાંબો અને {d} પહોળો."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansSet: ["Here: a = {a} and b = {b}.", "यह रहा: a = {a} और b = {b}।", "આ રહ્યું: a = {a} અને b = {b}."],
  ansKey: ["The answer is {v}.", "उत्तर {v} है।", "જવાબ {v} છે."],
  hCut1: ["The L has two arms. Where does one end?", "L की दो भुजाएँ हैं। एक कहाँ खत्म होती है?", "L ના બે હાથ છે. એક ક્યાં પૂરો થાય છે?"],
  hCut2: ["Line the cut up with the notch's bottom.", "कट को खाँचे के निचले किनारे की सीध में रखो।", "કાપને ખાંચાની નીચેની કિનારીની સીધમાં રાખો."],
  hCut3: ["Cut {b} down from the top.", "ऊपर से {b} नीचे काटो।", "ઉપરથી {b} નીચે કાપો."],
  hSl1: ["One strip must turn to fit the gap.", "एक पट्टी को घुमाना पड़ेगा।", "એક પટ્ટી ફેરવવી પડશે."],
  hSl2: ["Make it as tall as the long strip.", "इसे लंबी पट्टी जितना ऊँचा बनाओ।", "તેને લાંબી પટ્ટી જેટલો ઊંચો બનાવો."],
  hSl3: ["Drag it onto the dashes at the strip's end.", "इसे पट्टी के सिरे की बिंदीदार जगह पर खींचो।", "તેને પટ્ટીના છેડે ટપકાં પર ખેંચો."],
  hSd1: ["Count the squares along each side.", "हर भुजा के साथ खाने गिनो।", "દરેક બાજુ પર ખાના ગણો."],
  hSd2: ["The long side is a, then b more.", "लंबी भुजा a है, फिर b और।", "લાંબી બાજુ a છે, પછી b વધુ."],
  hSd3: ["Long side a + b, short side a − b.", "लंबी भुजा a + b, छोटी भुजा a − b।", "લાંબી બાજુ a + b, ટૂંકી બાજુ a − b."],
  hSe1: ["a is the side of the big square.", "a बड़े वर्ग की भुजा है।", "a મોટા ચોરસની બાજુ છે."],
  hSe2: ["b is the side of the corner square.", "b कोने वाले वर्ग की भुजा है।", "b ખૂણાના ચોરસની બાજુ છે."],
  hSe3: ["Set a = {a} first, then b = {b}.", "पहले a = {a}, फिर b = {b} चुनो।", "પહેલાં a = {a}, પછી b = {b} પસંદ કરો."],
  hPr1: ["a sits halfway between the two flags.", "a दोनों झंडों के ठीक बीच में है।", "a બંને ઝંડાની બરાબર વચ્ચે છે."],
  hPr2: ["b is the distance from a to a flag.", "b वह दूरी है जो a से झंडे तक है।", "b એ a થી ઝંડા સુધીનું અંતર છે."],
  hPr3: ["Add the two flags, then halve it for a.", "दोनों झंडे जोड़ो, फिर आधा करो: यह a है।", "બંને ઝંડા ઉમેરો, પછી અડધું કરો: એ a છે."],
  hPi1: ["Look at the L and the rectangle again.", "L और आयत को फिर से देखो।", "L અને લંબચોરસને ફરી જુઓ."],
  hPi2: ["They are the same paper, rearranged.", "ये वही कागज़ हैं, बस नई जगह पर।", "એ જ કાગળ છે, ફક્ત નવી ગોઠવણી."],
  hPi3: ["The rectangle's sides are a + b and a − b.", "आयत की भुजाएँ a + b और a − b हैं।", "લંબચોરસની બાજુઓ a + b અને a − b છે."],
  hPe1: ["Use the a and b you just found.", "अभी मिले a और b का उपयोग करो।", "હમણાં મળેલા a અને b વાપરો."],
  hPe2: ["The product is (a − b)(a + b).", "गुणनफल (a − b)(a + b) है।", "ગુણાકાર (a − b)(a + b) છે."],
  hPe3: ["That equals a² − b², not a² + b².", "यह a² − b² के बराबर है, a² + b² के नहीं।", "એ a² − b² બરાબર છે, a² + b² નહીં."],
  hPh1: ["Look at where a sits on the line.", "देखो a रेखा पर कहाँ है।", "જુઓ a રેખા પર ક્યાં છે."],
  hPh2: ["It is halfway between the two flags.", "यह दोनों झंडों के ठीक बीच में है।", "એ બંને ઝંડાની બરાબર વચ્ચે છે."],
  hPh3: ["Halfway means: add them, then halve.", "बीच का मतलब: जोड़ो, फिर आधा करो।", "વચ્ચે એટલે: ઉમેરો, પછી અડધું."],
  hKy1: ["Work out a² first, then b².", "पहले a², फिर b² निकालो।", "પહેલાં a², પછી b² શોધો."],
  hKy2: ["Take the small square from the big one.", "बड़े वर्ग में से छोटा वर्ग घटाओ।", "મોટા ચોરસમાંથી નાનો ચોરસ બાદ કરો."],
  hKy3: ["{A} − {B} = ?", "{A} − {B} = ?", "{A} − {B} = ?"],
  wB1: ["The L has area {A} − {B} = {L}.", "L का क्षेत्रफल {A} − {B} = {L} है।", "L નું ક્ષેત્રફળ {A} − {B} = {L} છે."],
  wB2: ["Cut it into two strips, both {d} wide.", "इसे दो पट्टियों में काटो, दोनों {d} चौड़ी।", "તેને બે પટ્ટીમાં કાપો, બંને {d} પહોળી."],
  wB3: ["Turn one and slide it: a rectangle {s} by {d}.", "एक को घुमाकर सरकाओ: {s} गुणा {d} का आयत।", "એકને ફેરવીને સરકાવો: {s} બાય {d} નો લંબચોરસ."],
  wB4: ["{s} × {d} = {L}. The area did not change.", "{s} × {d} = {L}। क्षेत्रफल नहीं बदला।", "{s} × {d} = {L}. ક્ષેત્રફળ બદલાયું નથી."],
  wP1: ["a is halfway: ({p} + {q}) ÷ 2 = {a}.", "a बीच में है: ({p} + {q}) ÷ 2 = {a}।", "a વચ્ચે છે: ({p} + {q}) ÷ 2 = {a}."],
  wP2: ["b is the hop: ({q} − {p}) ÷ 2 = {b}.", "b छलाँग है: ({q} − {p}) ÷ 2 = {b}।", "b કૂદકો છે: ({q} − {p}) ÷ 2 = {b}."],
  wP3: ["{p} × {q} = {a}² − {b}² = {A} − {B} = {L}.", "{p} × {q} = {a}² − {b}² = {A} − {B} = {L}।", "{p} × {q} = {a}² − {b}² = {A} − {B} = {L}."]
});

var RR = [
  { k: "build", steps: ["cut", "slide", "sides", "pick"], a: 10, b: 4, c0: 7, pk: "id", pa: 1 },
  { k: "build", steps: ["set", "cut", "slide", "sides"], a: 12, b: 5, a0: 9, b0: 3, c0: 9 },
  { k: "pair", steps: ["pair", "pick", "key"], f: [97, 103], a0: 95, b0: 2, lo: 90, hi: 110, pk: "exprF", pa: 1 },
  { k: "pair", steps: ["pair", "key"], f: [48, 52], a0: 47, b0: 1, lo: 44, hi: 56 },
  { k: "pair", steps: ["pair", "pick", "key"], f: [6, 16], a0: 9, b0: 2, lo: 2, hi: 20, rev: true, pk: "how", pa: 0 },
  { k: "pair", steps: ["pair", "pick", "key"], f: [4, 30], a0: 12, b0: 3, lo: 0, hi: 34, rev: true, pk: "exprR", pa: 2 }
];
var PQ = { id: "pId", exprF: "pExprF", how: "pHow", exprR: "pExprR" };
var KG = null;   /* the board geometry as last drawn: the pointer handlers read it */
var MINUS = "−", TIMES = "×", EM = " ";

function abOf(r) { return r.k === "build" ? [r.a, r.b] : [(r.f[0] + r.f[1]) / 2, (r.f[1] - r.f[0]) / 2]; }
function ansOf(r) { var ab = abOf(r); return ab[0] * ab[0] - ab[1] * ab[1]; }
function sq(n) { return n + "²"; }
function slotsOf(r) { var ab = abOf(r), s = { a: ab[0], b: ab[1], A: ab[0] * ab[0], B: ab[1] * ab[1], L: ansOf(r), s: ab[0] + ab[1], d: ab[0] - ab[1], w: ab[0] - ab[1] }; if (r.f) { s.p = r.f[0]; s.q = r.f[1]; } return s; }
function pDims(w) { return w.turned ? [w.b, w.a - w.b] : [w.a - w.b, w.b]; }   /* the loose piece: (a-b) wide, b tall; turned: b wide, (a-b) tall */

/* ---------------------------------------------------------------- small drawing parts ---- */
function areaCard(g, x, y, w, h, title, line) {
  el("rect", { x: x, y: y, width: w, height: h, rx: 20, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, title, x + 18, y + 38, { size: "micro", weight: REG, fill: C.inkSoft, maxw: w - 36 });
  txt(g, line, x + 18, y + h - 24, { size: "label", fill: C.ink, maxw: w - 36, sizes: ["label", "micro"] });
}
function gridRect(g, X, Y, wu, hu, k, col) {   /* the unit squares of a wu by hu rectangle whose top-left is (X, Y) */
  var d = "", i, j;
  for (i = 0; i <= wu; i++) d += "M" + (X + i * k).toFixed(1) + " " + Y.toFixed(1) + "V" + (Y + hu * k).toFixed(1);
  for (j = 0; j <= hu; j++) d += "M" + X.toFixed(1) + " " + (Y + j * k).toFixed(1) + "H" + (X + wu * k).toFixed(1);
  el("path", { d: d, fill: "none", stroke: col || "#fff", "stroke-width": 2.5, "pointer-events": "none" }, g);
}
function gridL(g, ox, oy, k, a, b) {   /* the unit squares of the L (a square of side a, b by b gone from the top-right corner) */
  var d = "", i, j;
  for (i = 0; i <= a; i++) d += "M" + (ox + i * k).toFixed(1) + " " + (oy + (i <= a - b ? 0 : b * k)).toFixed(1) + "V" + (oy + a * k).toFixed(1);
  for (j = 0; j <= a; j++) d += "M" + ox.toFixed(1) + " " + (oy + j * k).toFixed(1) + "H" + (ox + (j >= b ? a : a - b) * k).toFixed(1);
  el("path", { d: d, fill: "none", stroke: "#fff", "stroke-width": 2.5, "pointer-events": "none" }, g);
}
function polyU(g, ox, oy, k, pts, fill, stroke) {   /* a polygon given in unit coordinates */
  return el("path", { d: pathOf(pts.map(function (p) { return [ox + p[0] * k, oy + p[1] * k]; })), fill: fill, stroke: stroke, "stroke-width": 3.5, "stroke-linejoin": "round" }, g);
}
function notchDraw(g, G, a, b, label) {
  el("rect", { x: G.ox + (a - b) * G.k, y: G.oy, width: b * G.k, height: b * G.k, fill: "none", stroke: "#9AA7B8", "stroke-width": 3.5, "stroke-dasharray": "11 9", "pointer-events": "none" }, g);
  if (label && b * G.k >= 110) txt(g, b + " " + TIMES + " " + b, G.ox + (a - b / 2) * G.k, G.oy + b * G.k / 2 + 11, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft });
}
function bracketH(g, x0, x1, y, col) { gline(g, [x0, y], [x1, y], col, 5); gline(g, [x0, y - 12], [x0, y + 12], col, 5); gline(g, [x1, y - 12], [x1, y + 12], col, 5); }
function bracketV(g, x, y0, y1, col) { gline(g, [x, y0], [x, y1], col, 5); gline(g, [x - 12, y0], [x + 12, y0], col, 5); gline(g, [x - 12, y1], [x + 12, y1], col, 5); }
function handleDot(g, name, x, y, col) {   /* a drag handle: a filled dot, a 46-unit grab circle; drawn LAST */
  var hg = grp(g, { "data-drag": name }); el("circle", { cx: x, cy: y, r: 46, fill: "transparent" }, hg);
  el("circle", { cx: x, cy: y, r: 22, fill: col, stroke: "#fff", "stroke-width": 4 }, hg);
}
function abText(g, x, y, a, b) { txt(g, "a = " + a + EM + EM + "b = " + b, x, y, { size: "micro", weight: REG, fill: C.inkSoft }); }

/* ---------------------------------------------------------------- build rounds: set a and b, the cut, the slide, the measured sides ---- */
var BOT = C.accentPale, TOP = "#ECEBFD", RAIL = 170, COL = 350;
function buildGeo(bw, bh, r, w, id) {
  var sx = 44, sy = 40, a = w.a, b = w.b, d = a - b, G = { sx: sx, sy: sy, a: a, b: b, id: id }, sw, sh, k, ox, oy, top, am;
  if (id === "set") {   /* one scale for the whole step (the largest a the handle allows); the square grows up and right from its bottom-left corner */
    am = r.a + 2; sw = bw - 40 - sx; sh = bh - sy - 54;
    k = Math.floor(Math.min(sh / am, (sw - 520) / am)); ox = sx + Math.round((sw - am * k) / 2); G.by = sy + sh; oy = G.by - a * k; G.am = am;
  } else if (id === "cut") {   /* the L alone, as big as the board allows */
    sw = bw - 40 - sx; sh = bh - sy - 40;
    k = Math.floor(Math.min(sh / a, (sw - 520) / a)); ox = sx + Math.round((sw - a * k) / 2); oy = sy + Math.round((sh - a * k) / 2);
  } else if (id === "slide") {   /* the L's height, and the room for the gap beside the strip; a slim rail for Turn */
    sw = bw - 40 - RAIL - 30 - sx; sh = bh - sy - 40;
    k = Math.floor(Math.min(sh / a, (sw - 60) / (a + b))); ox = sx + Math.round((sw - (a + b) * k) / 2); oy = sy + Math.round((sh - a * k) / 2);
  } else if (id === "sides") {   /* the rectangle; the length bracket may run 2 past it, the width bracket 1 below; a right column for a, b and the areas */
    sw = bw - 40 - COL - sx; top = 150; sh = bh - 54 - top;
    k = Math.floor(Math.min(sh / (d + 1), (sw - 30 - 250) / (a + b + 2))); ox = sx + 30; oy = top - b * k;
  } else {   /* pick: the measured rectangle; the two areas on a row above it */
    sw = bw - 40 - sx; top = 246; sh = bh - 44 - top;
    k = Math.floor(Math.min(sh / d, (sw - 250) / (a + b))); ox = sx + Math.round((sw - 250 - (a + b) * k) / 2); oy = top - b * k;
  }
  G.sw = sw; G.sh = sh; G.k = k; G.ox = ox; G.oy = oy; G.y0 = oy + b * k;
  return G;
}
function turnPiece() {
  var w = S.w, d0 = pDims(w), cx = w.px + d0[0] / 2, cy = w.py + d0[1] / 2, d1;
  w.turned = !w.turned; w.placed = false; d1 = pDims(w); w.px = cx - d1[0] / 2; w.py = cy - d1[1] / 2; clampPiece(w);
  sfx.fold(); say(w.turned ? tr("mTurned") : tr("saySlide"));
}
function clampPiece(w) {
  var G = KG, d = pDims(w); if (!G || !G.k) return;
  w.px = clampN(w.px, (G.sx + 8 - G.ox) / G.k, (G.sx + G.sw - 8 - G.ox) / G.k - d[0]);
  w.py = clampN(w.py, (G.sy - 6 - G.oy) / G.k, (G.sy + G.sh + 10 - G.oy) / G.k - d[1]);
}
function trySnap() {
  var w = S.w, a = w.a, b = w.b, d = pDims(w), cx = w.px + d[0] / 2, cy = w.py + d[1] / 2;
  if (Math.abs(cx - (a + b / 2)) <= 1.7 && Math.abs(cy - (b + (a - b) / 2)) <= 1.7) {
    if (w.turned) { w.px = a; w.py = b; w.placed = true; sfx.ok(); say(tr("mFits"), "good"); }
    else softMiss(tr("mNoFit"));
  }
}
function rectDraw(g, G, w) {   /* the strip that stayed + the turned piece in the gap: one (a + b) by (a - b) rectangle */
  var a = w.a, b = w.b, d = a - b, k = G.k, y0 = G.y0;
  el("rect", { x: G.ox, y: y0, width: a * k, height: d * k, rx: 3, fill: BOT, stroke: C.accent, "stroke-width": 3.5 }, g); gridRect(g, G.ox, y0, a, d, k);
  el("rect", { x: G.ox + a * k, y: y0, width: b * k, height: d * k, rx: 3, fill: TOP, stroke: C.purple, "stroke-width": 3.5 }, g); gridRect(g, G.ox + a * k, y0, b, d, k);
}
function sidesDraw(g, G, w, done, live) {   /* the two measuring brackets: the child's own counts while open, "a + b = s" / "a - b = d" once answered */
  var a = w.a, b = w.b, d = a - b, k = G.k, y0 = G.y0, col = done ? C.good : C.accent, lc = done ? a + b : w.lc, wc = done ? d : w.wc;
  var lx = G.ox + lc * k, ty = y0 - 22, rx = G.ox + (a + b) * k + 24, wy = y0 + wc * k;
  if (done) el("rect", { x: G.ox, y: y0, width: (a + b) * k, height: d * k, rx: 3, fill: "none", stroke: C.good, "stroke-width": 6, "pointer-events": "none" }, g);
  bracketH(g, G.ox, lx, ty, col); bracketV(g, rx, y0, wy, col);
  var o = { size: "micro", fill: done ? C.goodPale : "#fff", stroke: col, ink: done ? C.goodDark : C.accentDark, minw: done ? 190 : 84 };
  var lt = done ? "a + b = " + (a + b) : String(lc), wt = done ? "a " + MINUS + " b = " + d : String(wc), cw = Math.max(o.minw, measure(wt, T.micro) + 34);
  var cg = done ? g : grp(g, { "data-own": "1" });
  chip(cg, (G.ox + lx) / 2, ty - 46, lt, o); chip(cg, rx + 34 + cw / 2, (y0 + wy) / 2, wt, o);
  G.len = [lx, ty]; G.wid = [rx, wy];
  if (live) { handleDot(g, "len", lx, ty, C.accent); handleDot(g, "wid", rx, wy, C.accent); }
}
function areasDraw(g, x1, y1, x2, y2, a, b) {
  areaCard(g, x1, y1, 330, 100, tr("lAreaL"), a * a + " " + MINUS + " " + b * b + " = " + (a * a - b * b));
  areaCard(g, x2, y2, 330, 100, tr("lAreaR"), (a + b) + " " + TIMES + " " + (a - b) + " = " + (a + b) * (a - b));
}
function drawBuild(g, bw, bh, r, w, id) {
  var G = buildGeo(bw, bh, r, w, id), a = w.a, b = w.b, d = a - b, k = G.k, ox = G.ox, oy = G.oy, off = S.closed;
  KG = G;
  var fg = grp(g, { "data-fig": "1" });
  if (id === "set") {
    el("rect", { x: ox, y: G.by - G.am * k, width: G.am * k, height: G.am * k, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "6 10", "pointer-events": "none" }, fg);   /* how far the square can grow */
    polyU(fg, ox, oy, k, [[0, 0], [d, 0], [d, b], [a, b], [a, a], [0, a]], BOT, C.accent); gridL(fg, ox, oy, k, a, b); notchDraw(fg, G, a, b, false);
    var og = grp(fg, { "data-own": "1" });
    txt(og, "a = " + a, ox - 24, oy + a * k / 2 + 11, { size: "label", anchor: "end", fill: C.accentDark });
    txt(og, "b = " + b, ox + a * k + 20, oy + b * k / 2 + 11, { size: "label", fill: C.purple });
    G.ha = [ox + a * k, G.by]; G.hb = [ox + d * k, oy + b * k];
    if (!off) { handleDot(g, "setb", G.hb[0], G.hb[1], C.purple); handleDot(g, "seta", G.ha[0], G.ha[1], C.accent); }
    return;
  }
  if (id === "cut") {
    abText(g, G.sx + 8, 58, a, b);
    var c = w.c, up = c <= b ? [[0, 0], [d, 0], [d, c], [0, c]] : [[0, 0], [d, 0], [d, b], [a, b], [a, c], [0, c]],
      lo = c >= b ? [[0, c], [a, c], [a, a], [0, a]] : [[0, c], [d, c], [d, b], [a, b], [a, a], [0, a]];
    polyU(fg, ox, oy, k, up, TOP, C.purple); polyU(fg, ox, oy, k, lo, BOT, C.accent); gridL(fg, ox, oy, k, a, b);
    notchDraw(fg, G, a, b, true);
    var ly = oy + w.c * k, hx = ox + a * k + 62;   /* the cutting line and its handle LAST */
    gline(fg, [ox - 18, ly], [hx - 26, ly], C.purple, 6, "15 10");
    if (!off) {
      var hg = grp(g, { "data-drag": "cut" }); el("circle", { cx: hx, cy: ly, r: 46, fill: "transparent" }, hg);
      el("circle", { cx: hx, cy: ly, r: 26, fill: C.purple, stroke: "#fff", "stroke-width": 4 }, hg);
      el("path", { d: "M" + hx + " " + (ly - 18) + " l-9 11 h18 Z M" + hx + " " + (ly + 18) + " l-9 -11 h18 Z", fill: "#fff" }, hg);
    }
    G.handle = [hx, ly];
    return;
  }
  if (id === "slide") {   /* the strip stays, the loose piece moves; nothing is measured or named here */
    abText(g, G.sx + 8, 58, a, b);
    var pd = pDims(w), y0 = G.y0, X = ox + w.px * k, Y = oy + w.py * k;
    el("path", { d: pathOf([[0, 0], [d, 0], [d, b], [a, b], [a, a], [0, a]].map(function (p) { return [ox + p[0] * k, oy + p[1] * k]; })), fill: "none", stroke: "#9AA7B8", "stroke-width": 3, "stroke-dasharray": "6 10", "pointer-events": "none" }, fg);   /* where the L was: the same paper */
    el("rect", { x: ox, y: y0, width: a * k, height: d * k, rx: 3, fill: BOT, stroke: C.accent, "stroke-width": 3.5 }, fg); gridRect(fg, ox, y0, a, d, k);
    if (!w.placed) { el("rect", { x: ox + a * k, y: y0, width: b * k, height: d * k, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "11 9", "pointer-events": "none" }, fg); notchDraw(fg, G, a, b, true); }
    el("rect", { x: X, y: Y, width: pd[0] * k, height: pd[1] * k, rx: 3, fill: TOP, stroke: C.purple, "stroke-width": 3.5 }, fg); gridRect(fg, X, Y, pd[0], pd[1], k);
    mkIconBtn(g, "turn", "Turn the piece", bw - 40 - RAIL, 54, RAIL, 104, function (gg, x0, y0b, col) { turnIcon(gg, x0, y0b, col, true, 0.95); }, tr("turn"), turnPiece, { kind: "primary", size: "label", disabled: off || w.placed });
    if (!off) {   /* the grab target on the loose piece goes LAST */
      var gw = Math.max(pd[0] * k, 96), gh = Math.max(pd[1] * k, 96), hg2 = grp(g, { "data-drag": "piece" });
      el("rect", { x: X + pd[0] * k / 2 - gw / 2, y: Y + pd[1] * k / 2 - gh / 2, width: gw, height: gh, fill: "transparent" }, hg2);
    }
    G.piece = [X + pd[0] * k / 2, Y + pd[1] * k / 2]; G.slot = [ox + (a + b / 2) * k, y0 + d * k / 2];
    return;
  }
  rectDraw(fg, G, w);
  if (id === "sides") {
    var cx = bw - 40 - 330;
    abText(g, cx, 58, a, b);
    sidesDraw(fg, G, w, off, !off);
    if (off) areasDraw(g, cx, 150, cx, 264, a, b);   /* the areas only once the sides are answered */
    return;
  }
  abText(g, G.sx + 8, 58, a, b);   /* pick: the sides were answered on the step before */
  sidesDraw(fg, G, w, true, false);
  areasDraw(g, bw - 40 - 676, 40, bw - 40 - 330, 40, a, b);
}

/* ---------------------------------------------------------------- pair rounds: hops on a number line, then the typed answer ---- */
function pairGeo(bw, bh, r) {
  var sx = 44, sw = bw - 40 - sx, x0 = sx + 56, x1 = sx + sw - 56;
  return { sx: sx, sw: sw, x0: x0, ku: (x1 - x0) / (r.hi - r.lo), yL: Math.round(bh * 0.52), lo: r.lo, hi: r.hi, bh: bh };
}
function pairX(G, v) { return G.x0 + (v - G.lo) * G.ku; }
function bMaxOf(r, a) { return Math.min(a - r.lo, r.hi - a); }
function setPA(v) { var w = S.w, r = roundOf(); w.a = clampN(v, r.lo + 1, r.hi - 1); w.b = clampN(w.b, 1, bMaxOf(r, w.a)); sfx.tick(); }
function setPB(v) { var w = S.w, r = roundOf(); w.b = clampN(v, 1, bMaxOf(r, w.a)); sfx.tick(); }
function drawLine(g, G, r, w, live) {
  var a = w.a, b = w.b, yL = G.yL, step = 1, v, fx;
  [1, 2, 5, 10].some(function (s) { step = s; return G.ku * s >= 80; });
  gline(g, [pairX(G, r.lo) - 22, yL], [pairX(G, r.hi) + 22, yL], C.ink, 5);
  for (v = r.lo; v <= r.hi; v++) {
    var big = v % step === 0, x = pairX(G, v); gline(g, [x, yL], [x, yL + (big ? 22 : 12)], C.ink, 3);
    if (big && r.f.every(function (f) { return Math.abs(v - f) >= step * 0.9; })) txt(g, String(v), x, yL + 62, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft });
  }
  r.f.forEach(function (f) {   /* the two flags: the numbers to land on */
    fx = pairX(G, f); gline(g, [fx, yL], [fx, yL + 104], C.purple, 5, "3 9");
    el("circle", { cx: fx, cy: yL + 116, r: 15, fill: C.purple, stroke: "#fff", "stroke-width": 3 }, g);
    txt(g, String(f), fx, yL + 170, { size: "label", anchor: "middle", fill: C.purple });
  });
  var xa = pairX(G, a), xl = pairX(G, a - b), xr = pairX(G, a + b), h = Math.min(0.5 * b * G.ku, 100);
  [[xl, "L"], [xr, "R"]].forEach(function (e) {
    el("path", { d: "M" + xa.toFixed(1) + " " + yL + " Q" + ((xa + e[0]) / 2).toFixed(1) + " " + (yL - 2 * h).toFixed(1) + " " + e[0].toFixed(1) + " " + yL, fill: "none", stroke: C.accent, "stroke-width": 6, "stroke-linecap": "round", "pointer-events": "none" }, g);
  });
  var og = grp(g, { "data-own": "1" });
  txt(og, MINUS + b, (xa + xl) / 2 - 6, yL - h - 14, { size: "micro", anchor: "end", fill: C.accentDark });
  txt(og, "+" + b, (xa + xr) / 2 + 6, yL - h - 14, { size: "micro", anchor: "start", fill: C.accentDark });
  pointDot(g, [xl, yL], "", { r: 14, fill: a - b === r.f[0] ? C.good : C.coral });
  pointDot(g, [xr, yL], "", { r: 20, fill: a + b === r.f[1] ? C.good : C.coral });   /* the right end is the b handle */
  pointDot(g, [xa, yL], "", { r: 22, fill: C.accentDark });   /* the a handle */
  txt(g, "a", xa, yL - 40, { size: "micro", anchor: "middle", fill: C.accentDark });
  if (live && !S.closed) {   /* handles LAST: b first, so a wins where they overlap */
    var hb = grp(g, { "data-drag": "bdot" }); el("circle", { cx: xr, cy: yL, r: 44, fill: "transparent" }, hb);
    var ha = grp(g, { "data-drag": "adot" }); el("circle", { cx: xa, cy: yL, r: 44, fill: "transparent" }, ha);
  }
  G.xa = xa; G.xr = xr;
}
function drawPair(g, bw, bh, r, w, id) {
  var G = pairGeo(bw, bh, r), a = w.a, b = w.b;
  KG = G; G.id = id;
  if (id === "key") { drawKey(g, bw, bh, r, w); KG = { id: "key" }; return; }
  txt(g, tr("lNeed", { p: r.f[0], q: r.f[1] }), G.sx + 8, 58, { size: "micro", weight: REG, fill: C.purple });
  txt(grp(g, { "data-own": "1" }), tr("lYou", { x: a - b, y: a + b }), G.sx + 8, 100, { size: "micro", weight: REG, fill: C.inkSoft });
  drawLine(grp(g, { "data-fig": "1" }), G, r, w, id === "pair");
}
function keyIn(d) { var w = S.w; if (w.typ.length >= 6) return; w.typ = w.typ === "0" ? String(d) : w.typ + d; sfx.tick(); }
function drawKey(g, bw, bh, r, w) {
  var ab = abOf(r), a = ab[0], b = ab[1], sx = 44, kx = bw - 40 - 572, ky = Math.round((bh - 328) / 2), off = S.closed, i, fg = grp(g, { "data-fig": "1" });
  var line0 = r.rev ? r.f[1] + " " + TIMES + " " + r.f[0] + " = (" + a + " + " + b + ") " + TIMES + " (" + a + " " + MINUS + " " + b + ")"
    : r.f[0] + " " + TIMES + " " + r.f[1] + " = (" + a + " " + MINUS + " " + b + ") " + TIMES + " (" + a + " + " + b + ")";
  txt(fg, line0, sx + 8, 74, { size: "label", fill: C.ink, maxw: kx - sx - 40 });
  var lab = r.rev ? "a² " + MINUS + " b² =" : r.f[0] + " " + TIMES + " " + r.f[1] + " =", lw = measure(lab, T.prompt) + 18, by = Math.round(bh / 2) + 28;
  txt(fg, lab, sx + 8, by + 68, { size: "prompt", fill: C.ink });
  el("rect", { x: sx + 8 + lw, y: by, width: 290, height: 96, rx: 22, fill: "#fff", stroke: S.closed ? C.good : C.accent, "stroke-width": 4 }, fg);
  txt(grp(fg, { "data-own": "1" }), w.typ || "?", sx + 8 + lw + 24, by + 68, { size: "xl", fill: w.typ ? C.ink : C.hair });
  for (i = 0; i < 10; i++) {
    var d = (i + 1) % 10, row = Math.floor(i / 5), col = i % 5;
    bbtn(fg, "key:" + d, "digit " + d, kx + col * 116, ky + row * 112, 108, 104, String(d), (function (dd) { return function () { keyIn(dd); }; })(d), { kind: "ghost", size: "xl", disabled: off });
  }
  bbtn(fg, "key:del", "delete", kx, ky + 224, 282, 104, tr("del"), function () { var t = S.w.typ; S.w.typ = t.slice(0, -1); sfx.tick(); }, { kind: "ghost", size: "label", disabled: off || !w.typ });
  bbtn(fg, "key:clr", "clear", kx + 290, ky + 224, 282, 104, tr("clr"), function () { S.w.typ = ""; sfx.tick(); }, { kind: "ghost", size: "label", disabled: off || !w.typ });
}

/* ---------------------------------------------------------------- the engine ---- */
function pickOf(r) {
  var ab = abOf(r), a = ab[0], b = ab[1], p = r.f ? r.f[0] : 0, q = r.f ? r.f[1] : 0, o;
  if (r.pk === "id") o = [tr("oId1"), tr("oId2"), tr("oId3")];
  else if (r.pk === "exprF") o = [sq(a) + " + " + sq(b), sq(a) + " " + MINUS + " " + sq(b), sq(q) + " " + MINUS + " " + sq(p)];
  else if (r.pk === "how") o = [tr("oHalfSum", { p: p, q: q }), tr("oHalfDiff", { p: p, q: q }), tr("oSub", { p: p, q: q })];
  else o = [sq(q) + " " + MINUS + " " + sq(p), sq(a) + " + " + sq(b), sq(a) + " " + MINUS + " " + sq(b)];
  return { opts: o, ans: o[r.pa] };
}
function cellsOfL(a, b) { var n = 0, i, j; for (i = 0; i < a; i++) for (j = 0; j < a; j++) if (!(i >= a - b && j < b)) n++; return n; }   /* the unit squares of the L, counted one by one */
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    if (r.k === "build") return { a: r.a0 || r.a, b: r.b0 || r.b, c: r.c0, drag: "", turned: false, placed: false, px: 0, py: 0, gx: 0, gy: 0, lc: 1, wc: 1 };
    return { a: r.a0, b: r.b0, typ: "" };
  },
  task: function (r, id) {
    if (id === "set") return tr("tSet", { a: r.a, b: r.b });
    if (id === "cut") return tr("tCut");
    if (id === "slide") return tr("tSlide");
    if (id === "sides") return tr("tSides");
    if (id === "pair") return tr(r.rev ? "tPairR" : "tPairF", { p: r.f[0], q: r.f[1] });
    if (id === "key") return r.rev ? tr("tKeyR") : tr("tKeyF", { p: r.f[0], q: r.f[1] });
    return tr(PQ[r.pk], { p: r.f ? r.f[0] : 0, q: r.f ? r.f[1] : 0 });
  },
  say: function (r, id) { return tr({ set: "saySet", cut: "sayCut", slide: "saySlide", sides: "saySides", pair: "sayPair", key: "sayKey" }[id] || "sayPick"); },
  ready: function (r, id, w) { return id === "slide" ? !!w.placed : id === "sides" ? w.lc > 1 || w.wc > 1 : id === "key" ? w.typ.length > 0 : true; },
  judge: function (r, id, w) {
    if (id === "set") return w.a === r.a && w.b === r.b ? null : { kind: "set" };
    if (id === "cut") return w.c === w.b ? null : { c: w.c };
    if (id === "slide") return w.placed && w.turned ? null : { kind: "slide" };
    if (id === "sides") { var l = w.lc === w.a + w.b, ww = w.wc === w.a - w.b; return l && ww ? null : { l: !l, w: !ww }; }
    if (id === "pair") return w.a - w.b === r.f[0] && w.a + w.b === r.f[1] ? null : { x: w.a - w.b, y: w.a + w.b };
    if (id === "key") return parseInt(w.typ, 10) === ansOf(r) ? null : { kind: "key" };
    return null;
  },
  reveal: function (r, id, w) {
    var ab = abOf(r);
    if (id === "set" || id === "pair") { w.a = ab[0]; w.b = ab[1]; }
    if (id === "cut") w.c = w.b;
    if (id === "slide") { w.turned = true; w.px = w.a; w.py = w.b; w.placed = true; }
    if (id === "sides") { w.lc = w.a + w.b; w.wc = w.a - w.b; }
    if (id === "key") w.typ = String(ansOf(r));
  },
  pick: function (r) { return pickOf(r); },
  truth: function (r) { return r.pk === "id" ? tr("oId2") : r.k === "pair" ? String(ansOf(r)) : r.a + "² " + MINUS + " " + r.b + "² = " + (r.a + r.b) + " " + TIMES + " " + (r.a - r.b); },
  msg: function (r, id, kind, j) {
    var s = slotsOf(r); s.v = ansOf(r);
    if (id === "set") return kind === "right" ? tr("rSet", s) : kind === "ans" ? tr("ansSet", s) : tr("missSet");
    if (id === "cut") return kind === "right" ? tr("rCut") : kind === "ans" ? tr("ansCut", s) : tr("missCut", { c: j ? j.c : 0, b: s.b });
    if (id === "slide") return kind === "ans" ? tr("ansSlide") : tr("rSlide");
    if (id === "sides") return kind === "right" ? tr("rSides", s) : kind === "ans" ? tr("ansSides", s) : tr(j && j.l && j.w ? "missBoth" : j && j.l ? "missLen" : "missWid");
    if (id === "pair") return kind === "right" ? tr("rPair", s) : kind === "ans" ? tr("ansSet", s) : tr("missPair", { x: j ? j.x : 0, y: j ? j.y : 0, p: s.p, q: s.q });
    if (id === "key") return kind === "right" ? tr("rKey", s) : kind === "ans" ? tr("ansKey", s) : tr("missKey");
    return kind === "right" ? tr(r.pk === "id" ? "rPick" : "rPickE") : kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id) {
    var s = slotsOf(r);
    if (id === "set") return [tr("hSe1"), tr("hSe2"), tr("hSe3", s)];
    if (id === "cut") return [tr("hCut1"), tr("hCut2"), tr("hCut3", s)];
    if (id === "slide") return [tr("hSl1"), tr("hSl2"), tr("hSl3")];
    if (id === "sides") return [tr("hSd1"), tr("hSd2"), tr("hSd3")];
    if (id === "pair") return [tr("hPr1"), tr("hPr2"), tr("hPr3")];
    if (id === "key") return [tr("hKy1"), tr("hKy2"), tr("hKy3", s)];
    return r.pk === "id" ? [tr("hPi1"), tr("hPi2"), tr("hPi3")] : r.pk === "how" ? [tr("hPh1"), tr("hPh2"), tr("hPh3")] : [tr("hPe1"), tr("hPe2"), tr("hPe3")];
  },
  working: function (r) {
    var s = slotsOf(r);
    return r.k === "build" ? [tr("wB1", s), tr("wB2", s), tr("wB3", s), tr("wB4", s)] : [tr("wP1", s), tr("wP2", s), tr("wP3", s)];
  },
  secrets: function (r, id) {   /* never on screen while the step is open (the child's own counts are data-own) */
    var s = slotsOf(r), o;
    if (isPick(id)) return [pickOf(r).ans];
    if (r.k === "build") {
      o = [String(s.L), "a + b", "a " + MINUS + " b", s.s + " " + TIMES + " " + s.d];
      if (id !== "set" && id !== "cut") o.push(String(s.s));   /* the bare width (6, 7) is left out: "Score 0 of 6" is the shell's own text */
      return o;
    }
    return id === "key" ? [String(s.L), String(s.A)] : [];   /* the child squares a and b (hint 3 shows them) */
  },
  selfcheck: function () {
    var bad = [];
    RR.forEach(function (r, i) {
      var ab = abOf(r), a = ab[0], b = ab[1], n = "round " + (i + 1) + ": ";
      if (!(a === Math.round(a) && b === Math.round(b) && a > b && b > 0)) bad.push(n + "a, b not whole with a > b > 0");
      if ((a + b) * (a - b) !== a * a - b * b) bad.push(n + "identity");
      if (r.k === "build") {
        if (cellsOfL(a, b) !== (a + b) * (a - b)) bad.push(n + "the L's squares do not make the rectangle");
        if (!(r.c0 >= 1 && r.c0 <= a - 1) || r.c0 === b) bad.push(n + "start cut");
        if (r.a0 != null && (r.a0 === a && r.b0 === b || r.b0 >= r.a0 || a > r.a + 2)) bad.push(n + "start a, b");
        if (r.steps.indexOf("sides") < 0) bad.push(n + "no measured sides");
      } else {
        if (r.f[0] * r.f[1] !== ansOf(r)) bad.push(n + "product");
        if ((r.f[0] + r.f[1]) % 2) bad.push(n + "flags of different parity");
        if (a - b <= r.lo || a + b >= r.hi) bad.push(n + "flags off the line");
        if (r.a0 - r.b0 < r.lo || r.a0 + r.b0 > r.hi) bad.push(n + "start hops off the line");
        if (r.a0 - r.b0 === r.f[0] && r.a0 + r.b0 === r.f[1]) bad.push(n + "start = answer");
      }
      if (r.pk) {
        var p = pickOf(r), want = r.pk === "id" ? tr("oId2") : r.pk === "how" ? tr("oHalfSum", { p: r.f[0], q: r.f[1] }) : sq(a) + " " + MINUS + " " + sq(b);
        if (p.ans !== want) bad.push(n + "pick answer");
        if (p.opts.filter(function (x, k) { return p.opts.indexOf(x) !== k; }).length) bad.push(n + "repeated option");
      }
    });
    return bad;
  },
  snap: function (r, w, id) { return r.k === "build" ? { a: w.a, b: w.b, cutAt: w.c, turned: w.turned, placed: w.placed, sides: [w.lc, w.wc] } : { a: w.a, b: w.b, factors: [w.a - w.b, w.a + w.b], typed: w.typ }; },
  solve: function (r, id, w) { if (id !== "pick") this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id === "set" || id === "pair") { w.a = r.a0; w.b = r.b0; }
    if (id === "cut") w.c = w.b === 1 ? 2 : 1;
    if (id === "slide") { w.placed = false; w.turned = false; w.px = 0; w.py = 0; }
    if (id === "sides") { w.lc = w.a; w.wc = w.a - w.b; }   /* the old side a: the moved piece left out */
    if (id === "key") w.typ = "1";
  },
  introArt: function (g, x, y, w, h) { var k = 30, ox = x + w / 2 - 4 * k, oy = y + h / 2 - 4 * k; polyU(g, ox, oy, k, [[0, 0], [5, 0], [5, 3], [8, 3], [8, 8], [0, 8]], C.accentPale, C.accent); gridL(g, ox, oy, k, 8, 3); },
  pointer: function (kind, x, y, name, moved) {
    var r = roundOf(), w = S.w, id = stepId(), G = KG; if (!G) return;
    var end = kind === "up" || kind === "cancel";
    if (r.k === "build" && id === "set") {
      if (kind === "down" && (name === "seta" || name === "setb")) w.drag = name;
      else if (kind === "move" && w.drag === "seta") { var na = clampN(Math.round((x - G.ox) / G.k), 3, r.a + 2); if (na !== w.a) { w.a = na; w.b = clampN(w.b, 1, na - 1); sfx.tick(); } }
      else if (kind === "move" && w.drag === "setb") { var nb = clampN(Math.round(((G.ox + w.a * G.k - x) + (y - (G.by - w.a * G.k))) / (2 * G.k)), 1, w.a - 1); if (nb !== w.b) { w.b = nb; sfx.tick(); } }
      else if (end) w.drag = "";
    } else if (r.k === "build" && id === "cut") {
      var cOf = function (yy) { return clampN(Math.round((yy - G.oy) / G.k), 1, w.a - 1); };
      if (kind === "down" && name === "cut") w.drag = "cut";
      else if (kind === "move" && w.drag) { var c = cOf(y); if (c !== w.c) { w.c = c; sfx.tick(); } }
      else if (end) { var was = w.drag; w.drag = ""; if (kind === "up" && !moved && name === "" && !was) { w.c = cOf(y); sfx.tick(); } }
    } else if (r.k === "build" && id === "slide") {
      if (kind === "down" && name === "piece") { w.drag = "piece"; w.placed = false; w.gx = (x - G.ox) / G.k - w.px; w.gy = (y - G.oy) / G.k - w.py; }
      else if (kind === "move" && w.drag) { w.px = (x - G.ox) / G.k - w.gx; w.py = (y - G.oy) / G.k - w.gy; clampPiece(w); }
      else if (end) {
        if (!w.drag) return; w.drag = "";
        if (kind === "up" && !moved) turnPiece(); else if (kind === "up") trySnap();
      }
    } else if (r.k === "build" && id === "sides") {
      if (kind === "down" && (name === "len" || name === "wid")) w.drag = name;
      else if (kind === "move" && w.drag === "len") { var nl = clampN(Math.round((x - G.ox) / G.k), 1, w.a + w.b + 2); if (nl !== w.lc) { w.lc = nl; sfx.tick(); } }
      else if (kind === "move" && w.drag === "wid") { var nw = clampN(Math.round((y - G.y0) / G.k), 1, w.a - w.b + 1); if (nw !== w.wc) { w.wc = nw; sfx.tick(); } }
      else if (end) w.drag = "";
    } else if (r.k === "pair" && id === "pair") {
      var val = G.lo + (x - G.x0) / G.ku;
      if (kind === "down" && (name === "adot" || name === "bdot")) w.drag = name;
      else if (kind === "move" && w.drag === "adot") { var pa = clampN(Math.round(val), r.lo + 1, r.hi - 1); if (pa !== w.a) setPA(pa); }
      else if (kind === "move" && w.drag === "bdot") { var pb = clampN(Math.round(val - w.a), 1, bMaxOf(r, w.a)); if (pb !== w.b) setPB(pb); }
      else if (end) {
        var wd = w.drag; w.drag = "";
        if (kind === "up" && !moved && name === "" && !wd && Math.abs(y - G.yL) < 110) setPA(Math.round(val));
      }
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId();
    if (r.k === "build") drawBuild(g, bw, bh, r, w, id); else drawPair(g, bw, bh, r, w, id);
  },
  geo: function () { var G = KG || {}, w = S.w; return { id: G.id, k: G.k, ox: G.ox, oy: G.oy, y0: G.y0, by: G.by, a: w.a, b: w.b, c: w.c, lc: w.lc, wc: w.wc, ha: G.ha, hb: G.hb, len: G.len, wid: G.wid, handle: G.handle, piece: G.piece, slot: G.slot, x0: G.x0, ku: G.ku, yL: G.yL, lo: G.lo, xa: G.xa, xr: G.xr, turned: w.turned, placed: w.placed, typ: w.typ }; },
  pillKeys: { sayCut: 0, saySlide: 0, saySet: 0, saySides: 0, sayPair: 0, sayKey: 0, sayPick: 0, mNoFit: 0, mTurned: 0, mFits: 0, rCut: 0, rSlide: 0, rSides: { s: 17, d: 7, L: 119 }, rPick: 0, rPickE: 0,
    rSet: { a: 12, b: 5 }, rPair: { p: 97, q: 103 }, rKey: { v: 9991 }, missCut: { c: 10, b: 13 }, missPick: 0, missSet: 0, missLen: 0, missWid: 0, missBoth: 0, missPair: { x: 93, y: 103, p: 97, q: 103 }, missKey: 0,
    ansCut: { b: 12 }, ansSlide: 0, ansSides: { s: 17, d: 7 }, ansPick: 0, ansSet: { a: 100, b: 13 }, ansKey: { v: 9991 },
    hCut1: 0, hCut2: 0, hCut3: { b: 12 }, hSl1: 0, hSl2: 0, hSl3: 0, hSd1: 0, hSd2: 0, hSd3: 0, hSe1: 0, hSe2: 0, hSe3: { a: 12, b: 5 }, hPr1: 0, hPr2: 0, hPr3: 0, hPi1: 0, hPi2: 0, hPi3: 0,
    hPe1: 0, hPe2: 0, hPe3: 0, hPh1: 0, hPh2: 0, hPh3: 0, hKy1: 0, hKy2: 0, hKy3: { A: 10000, B: 169 } }
};

SESSION = ENG.rounds.length;
if (qs.get("test") === "1") window.__test = {   /* for the check scripts only */
  steps: function () { return stepsOf(); }, step: function () { return stepId(); }, rounds: function () { return SESSION; },
  answer: function () { return ENG.pick(roundOf(), stepId()).ans; },
  solve: function () { if (ENG.solve) ENG.solve(roundOf(), stepId(), S.w); invalidate(); },   /* put the board in a right state for this step */
  wrong: function () { if (ENG.wrong) ENG.wrong(roundOf(), stepId(), S.w); invalidate(); },
  S: function () { return S; }, snap: snapshot, str: STR, pillMsgs: function () { return ENG.pillKeys || []; }, measure: measure, layoutData: layoutData, T: T, tr: tr, setLang: setLang,
  /* the doc probes (docprobe.mjs): strings that must not be visible before Check on THIS step. ENG.secrets(r,id,w) -> [str] is the tool's own; without it the round's truth() text and the part after its "=" are used. */
  secrets: function () {
    var o = []; try {
      if (ENG.secrets) o = (ENG.secrets(roundOf(), stepId(), S.w) || []).slice();
      else { var t = ENG.truth ? ENG.truth(roundOf()) : null; if (t && typeof t === "string") { o.push(t); var k = t.lastIndexOf("="); if (k >= 0 && k < t.length - 1) o.push(t.slice(k + 1).trim()); } }
    } catch (e) {} return o;
  },
  selfcheck: function () { return ENG.selfcheck ? ENG.selfcheck() : null; },   /* ENG.selfcheck() -> [problem strings]: every round's stored answer re-derived by an independent route (and x200 for any randomised round) */
  geo: function () { return ENG.geo ? ENG.geo() : null; },   /* the tool's board geometry, so a check script can aim real mouse events at it */
  toClient: function (x, y) { var m = scene.getScreenCTM(), p = scene.createSVGPoint(); p.x = x; p.y = y; var q = p.matrixTransform(m); return [q.x, q.y]; }
};
S = freshState(false);
resumeProgress();
render();
/* the start page is shown; the Start button (or the host's start()) begins */
post({ type: "ready", toolId: TOOL_ID, toolKey: "difference_of_squares_slide" });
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
