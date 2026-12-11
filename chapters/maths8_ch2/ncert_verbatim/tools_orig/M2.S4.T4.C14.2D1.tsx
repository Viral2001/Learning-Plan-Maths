// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch2_viral_newtools/class8_ch2_exponent_tower.html ("Exponent Tower", M2.S4.T4.C14.2D1; the HTML's own id was class8_ch2_exponent_tower).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S4.T4.C14.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Exponent Tower board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Exponent Tower"></svg>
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
/* Exponent Tower · M2.S4.T4.C14.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 14 Area.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,UklGRvoLAABXRUJQVlA4IO4LAADwhgCdASrQAuABPnk8mkqkpqKiIhO4iNAPCWdu4XSg9LBc3/d/U+uj9w5nmr/Oyfb/ZX2o/dJ7gH6l9Ov+eegD9t/VQ/ED3a7y36AHS8ZDTF/NOifBfQPUTSRi5q1jFzVrGLmrWMXNWsYuatYxc1axi5oTzbfB/P+KeDc9eatYxc1axi5q1jFzVrGLmqfKoq9T02ccMhopqu4zFaFz8M5fXW1DPCIpOKSt768Dvm14HfNrwO+bXgd7MzwXcqFBiZOgnbHiuoNWx8Wp+DmWJ1k+TUjsUL54CEPUTSRi5q1jFzVrGLmrWMOvdYx768J+ve0re+vA75teB3za8Dvm14HaEXd7j1WhElS9sHJZbdEp0ZOPnRCKgC5prjK3vrwO+bXgd82vA76HXzVpDtxPxBOmZbBcUwTBLyjA4E3lTrwO+bXgd82vA75teGZrFYpvdZVVhj4CJrrHi+s2Haxi5q1jFzVrGLmrWMXNEmWQmpT+ImzqDufgOhIvRkO+lIoUXUzujGWRp+I0kYuatYxc1axi5q0mxvo5CKn1dCjab6l3KMwHm14HfNrwO+bXgd82vA75tXV6wjbeEDAa949wAIY6EcjEkYuatYxc1axi5q1jFzVq7JbLz7a/iF97keeNWiETAQ1HdVhEeJWZ/pW99eB3za8Dvm14HfNq6vWFc8KtGLvSvHiNJGLmrWMXNWsYuatYxc0Ps/qtbwdhPSv7ikgHBDMxDlL70GnNXixnJD1E0kYuatYxc1axi5q1dkIUWknikHb+6unIhy3JuQ1el5J1PEU8HqJpIxc1axi5q1jFzVrGHXuTqCG8SMeleajvm14HfNrwO+bXgd82vA7Qi2KtcSFmJhetJRUfaqhJ/MXc3+4tkIddUKPJrWMXNWsYuatYxc1axi5q1dp6nYI09Tz+YLE9CRptICqy5O9mf6VvfXgd82vA75teB3zaur1g1TPtHlJAVKgN9PxGkjFzVrGLmrWMXNWsYs6GfArb1JZxyvcuwsTz3A2R+PUuKM138eXv6fL+lb314HfNrwO+bXgd82vA0MmY2dsHO7oui6LoaVZSbZ+I0kYuatYxc1axi5q1jFybpJhrR9+5ePQYuatYxc1axi5q1jFzVrGLOh3MiaBuwQIsKratuiKWrcwBJQaa3IjaTA75teB3za8Dvm14HfNrwNDJIfYOpiVbU8HqJpIxc1axi5q1jFzVrGLQea6c2v64fEG9qPjAJVB75teB3za8Dvm14HfNrwO9lm7lGzKLtdnh2S7CxMIka4yzcXZMKfiNJGLmrWMXNWsYuatYxcm6G1pVQtAvU70L7K81axi5q1jFzVrGLmrWMWdDeVyXVS1TceC5TuU6we+VyQJcocZjD6SHqJpIxc1axi5q1jFzVrHMPnKD8HLcm5DkixCJ1Ad82vA75teB3za8Dvm14HfWt4HfNrwO+bXgd818AAD+/5MIAAAAAAFZZ+sF4hwxKyJnNqOhMHix0BdoEwqQq54wbUc5bHyYBqgAnZV8MyAYUe8hC/qvkkKK+JWSuK1NKATw3vhiWZZiGsx+tmb58g/x5e4e5YtrY3tGnEyxGSbEBZ1rfILRnJpWn5lNxMQreoHk3g0EZT7SrVeTimNIigceLkx5PZi0iahzvGR9SFBy1zf792zP0Rkyuci8dz2utjkADC+bbe3nczp99q/WC+unqD7fAGxCSGWD8Vjt66WuRGJY/97w/8+kvNj7wg0xcPVs7oI/co7kIod8AU9vEgOmHiBZMIw2yu7RGlqB6nipLExE0vJXGJ4OVFtxkRzkrklFvVtQkOPfGcFnmoQv25Z1tfnw2PSQcIABfh84EfCGJXyuZ7EJa9fmlD5PocvSiBJ2aZT2hUVH0bmhH4eVEACyL7GjIIpoTUuLz/3n5/IizAWFqBgZ38XmjoIJ03naVJhOstsEGDemfD4gN+DxoFBaP0c0VQKBO2DOM7W44u/YLkAEauLELqPI0S46fr6WdR8Q3x70Wzmvwce8jdcFmGb6jL/oS/Iv5MVD64MxR/OhTrLnGjsY5ZAAGh12Z0NZUYJ+iIZnVPWywWXZ0G4eqfL+Ey2Ei6S4BHwS+9313hA0ZUB4wrFeyeMQFjiD3C2YZrgDj11+Dgy+asQqa4W80a8AU8oQubfxfpIyi2REyvOpGT6lmWbPecGst8BHiulQ+W5YwIZMoPIySNvO9Qh0SLd7DkwbAoVAmtRxBS1gs3OykwIk6YjKbT13HelSPvpl2u6KFTnAO5hwaYm5BVEiPMwHjJ1TLC5QQfDuS3vCzFCOmbw561+Uo09culk8JXuXyL+RDNR6ldrM95Yn/XQHAnbpoD3AavPa+ut9NKB3GVDZhBSj0J+gdkG8lzMHxTYVixyUNoj6tqwTKKarGKxVGxQaw9z4qMGdD7hIL2fDIE2D0CvA7zgMQOYqxcYg2m0yxbibkqoHlBcGl5W2nI3Bk0J6Ko0FPN5+JA3+6/k9hUeYphvT7CjXrBQxVfhjQfUrrZtk9bL3ME5Q3gWc3Ze4Mge95Wbcd3PVytv/3oXKDz4uunI/MUBGovdXUZvaCN5DmHi4YsU9kkBJ1z0ve28Fb5q5u0fZhdnx0RQQA7XrSIslax3U1myl2vg01f2xrtwPZ4v7LBJiMEsHcE8QMFUsJt/3qzfJiwYmi3ApST2g2pTFGIgDY2vKP7bELEaGhq0Y1FNIXgKrAKafRx3KnkKxrECqhxIAUDYEv1kCHOuXOT4aSWb6GXbz08Ti9pHymt2TfNwj0syRZRvWq1qCfmBJxFEBcUjeZL1vtNTJSNDW6RT58qcB7bgmSLGTnTxQEZjiq5/sgOd1Lv8BWEAAwcFrG0I/DXkMrlt11C48WOMtUsQaKZRcIvJITFkMGHs/rQ4eVEAIbwsSNJtnSIvnbufoW4aNbtNCH3E2R5ZaiRZ06WO007T9yVLg6fWmqdwGvqh8rpwpqAdngq8i6NpDAVEwhQZSZIiHTu5vvPR7O6W31WlyI/T2U3IUiaBTcUsANxmTHc23iSi2ypYgqLZoar8FZRoSK1TvmzTgPawS5l3D+FI2ESLJTyTuLpBT5Qi2z5li3bSbUvJgIK3dIVbIU1LacwQ8TrnfxdwnMrnBHrWDutkXjue1EAHCE9iY9TUO2YewqWJ7JjytyIi/dAAAmZVvKtokpCfax4j8vBvJESRcMW8GQ3tvlHXBJnH/o8N1eJXGHIP9iPmGfpC8VY2t5bfwb5vupL6Qs4uDo1P+J6w7e0rZ4eJz8hEvas7A13q9wnvj/t4ZrSjKY9FDNozigfz27MZAbNyXtLRtECANcS/dJq97/Dvu3iWFnOtflKM2D+h2abyayybvLR7zgLPFgq+mR/0HSuhmgrv7XR4JIDDFx1Ht4B+hftCCEqLG1fTfRI6E6xDNKtosqUMpLk76/X7DHkUtpcmdfYCZ3DsT6g0niQwRndAwlO2WMUhaHNMMgSzd/ccnKf3sgkn1IOQbBoUoUZMmvcX8m5qfVoWDQ0GSsWuOlQ/tmyIOADq6IltIjDe3jU0MQ0/6d4bxGqDgQkJ7UajViqsvHQihOzLcTUQ1kmD01QEwKXsGLSOAPaOU3IrkqSHTEZu+WSts7rWqe1wpgAxU+xsGwMeCON3LnK1OC1xWMc7Xq61OumL00IYKen4Y64Bo8/TTeGnRsviN6N9YhPD35x0by0R3Ix4XwWFeJUNSRcW0gSKF5X0MixxQxIf2Y0HqOg+YLGqaNDJh0fypzHI0X/HTvwCmleO2gxIhbwxVMF/CM/HDVDzBaMv10mauwzeYm2qCQldo2p+o2edLGp4YshnN67sJOogV9ou+UA3I/he4WXktoau+mGK/tjhTYjcMwVUwoeCeRZgYHKYZ6de0T8wwv5O3D2KFsiiir0Yp3ZMTByhMYZI3q+7oV7PCby3PSIAOIB9Bo93xnTlBCnEPlyd1sNdeQplgZw6r4e+dMcSN+8MnDY+Sxgwr/yJU7NOyegPxTuRuiwSY0OHllkolW+8XOURsVWV3zFHz8K5VEPCMPwdluQC1SnjXx20tR6E4Bqkd7uyNCJBAe/yky0YhMwIgAAAACkiAAAA="};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M2.S4.T4.C14.2D1", DONE_ID = TOOL_ID + ".DONE";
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
function choose(v) { if (S.closed || !isPick(stepId())) return; S.chosen = v; sfx.tick(); R.lastAct = now(); invalidate(); }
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
  var g = grp(parent, { class: off && o.dim !== false ? "off" : "btn" });
  el("rect", { class: "face", x: x, y: y, width: w, height: h, rx: o.r != null ? o.r : Math.min(h / 2, 26), fill: st.fill, stroke: st.stroke, "stroke-width": o.kind === "ghost" || o.selected || o.kind === "good" || o.kind === "warm" ? 3 : 0 }, g);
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
  var hasBtn = !S.closed && !S.guide, cw = 1472 - 40 - (hasBtn ? 250 : 0);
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
var SAVE_KEY = "c8ch2:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Exponent Tower
// KEY: exponent_tower
// PICS: hero_tower

/* NCERT Ganita Prakash Grade 8 ch 2 "Power Play" (plan v34, slot C14): a power a^n is the base a used as a factor n times.
   Learning object: THREE LINKED PANELS - the power (base and exponent named), a strip of factor blocks, and the value.
   The child commits a guess, expands the power block by block, drags the exponent (one block more, value x base once more), changes the base
   (the block count holds), hunts base x exponent = power, finds the base that never grows, swaps base and exponent, and types the value of a
   tower too tall to draw. The value is always built by multiplying the drawn blocks (max 10^10 < 2^53, so plain integers are exact). */
Object.assign(STR, {
  title: ["Exponent Tower", "घातांक मीनार", "ઘાતાંક મિનારો"],
  blurb: ["Guess a power. Build its blocks. Count the factors.", "घात का अंदाज़ा लगाओ। ब्लॉक बनाओ। गुणक गिनो।", "ઘાતનો અંદાજ લગાવો. બ્લોક બનાવો. અવયવ ગણો."],
  finishTitle: ["Powers built from factors", "गुणकों से बने घात", "અવયવોથી બનેલા ઘાત"],
  pPower: ["Power", "घात", "ઘાત"], pFactors: ["Factors", "गुणक", "અવયવ"], pValue: ["Value", "मान", "કિંમત"],
  baseW: ["Base", "आधार", "આધાર"], expW: ["Exponent", "घातांक", "ઘાતાંક"],
  nBlocks: ["Blocks: {n}", "ब्लॉक: {n}", "બ્લોક: {n}"],
  guessChip: ["Guess: {n}", "अंदाज़ा: {n}", "અંદાજ: {n}"], youChip: ["You: {n}", "तुम्हारा: {n}", "તમારો: {n}"],
  wasChip: ["Before: {n}", "पहले: {n}", "પહેલાં: {n}"], claimChip: ["Claim: {n}", "दावा: {n}", "દાવો: {n}"],
  noBlocks: ["No blocks: the product of no factors is 1.", "कोई ब्लॉक नहीं: बिना गुणकों का गुणनफल 1 है।", "કોઈ બ્લોક નહીં: અવયવ વિનાનો ગુણાકાર 1 છે."],
  later: ["The chapter explains why later.", "अध्याय आगे इसका कारण बताएगा।", "પ્રકરણ આગળ તેનું કારણ સમજાવશે."],
  bExpand: ["Expand", "फैलाओ", "ફેલાવો"], bMul: ["Multiply", "गुणा करो", "ગુણો"], bSwap: ["Swap", "अदला-बदली", "અદલાબદલી"],
  /* the task card */
  tGuess: ["Is {p} equal to {a} or {c}? Pick one first.", "क्या {p} का मान {a} है या {c}? पहले चुनो।", "{p} ની કિંમત {a} છે કે {c}? પહેલાં પસંદ કરો."],
  tExpand: ["Expand {p}, then multiply one block at a time.", "{p} को फैलाओ, फिर एक-एक ब्लॉक से गुणा करो।", "{p} ને ફેલાવો, પછી એક-એક બ્લોકથી ગુણો."],
  tExp: ["Drag the exponent from {e0} up to {e1}.", "घातांक को {e0} से बढ़ाकर {e1} करो।", "ઘાતાંકને {e0} થી વધારીને {e1} કરો."],
  tBase: ["Change the base to {b}. Watch the blocks.", "आधार को {b} करो। ब्लॉक देखो।", "આધારને {b} કરો. બ્લોક જુઓ."],
  tOne: ["Set the exponent to 1. How tall is the tower?", "घातांक 1 करो। मीनार कितनी ऊँची है?", "ઘાતાંક 1 કરો. મિનારો કેટલો ઊંચો છે?"],
  tZero: ["Now set the exponent to 0.", "अब घातांक 0 करो।", "હવે ઘાતાંક 0 કરો."],
  tHunt: ["Find a base and exponent where base × exponent equals the power.", "ऐसा आधार और घातांक खोजो कि आधार × घातांक = घात का मान।", "એવો આધાર અને ઘાતાંક શોધો કે આધાર × ઘાતાંક = ઘાતની કિંમત."],
  tNever: ["Find the base that never grows, however tall the tower.", "वह आधार खोजो जो मीनार कितनी भी ऊँची हो, बढ़ता नहीं।", "એવો આધાર શોધો જે મિનારો ગમે તેટલો ઊંચો હોય તોય વધતો નથી."],
  tSwap: ["Swap the base and exponent of {p}.", "{p} का आधार और घातांक आपस में बदलो।", "{p} નો આધાર અને ઘાતાંક અદલાબદલી કરો."],
  tTall: ["The tower is too tall to draw. Type the value of {p}.", "मीनार इतनी ऊँची है कि बन नहीं सकती। {p} का मान लिखो।", "મિનારો દોરવા માટે બહુ ઊંચો છે. {p} ની કિંમત લખો."],
  pQ1: ["A student says {p} is {a}. Is that right?", "एक विद्यार्थी कहता है {p} = {a}। क्या यह सही है?", "એક વિદ્યાર્થી કહે છે {p} = {a}. શું તે સાચું છે?"],
  pQ2: ["The exponent went up by 1. What happened to the value?", "घातांक 1 बढ़ा। मान का क्या हुआ?", "ઘાતાંક 1 વધ્યો. કિંમતનું શું થયું?"],
  pQ3: ["What does {p} leave on the strip?", "{p} पट्टी पर क्या छोड़ता है?", "{p} પટ્ટી પર શું છોડે છે?"],
  pQ4: ["Which exponent works for every base?", "कौन-सा घातांक हर आधार के लिए चलता है?", "કયો ઘાતાંક દરેક આધાર માટે ચાલે?"],
  pQ5: ["Does swapping the base and exponent keep the value?", "क्या आधार और घातांक बदलने पर मान वही रहता है?", "શું આધાર અને ઘાતાંક બદલવાથી કિંમત એ જ રહે છે?"],
  pQ6: ["A classmate says {p} is {m}. Which is right?", "एक सहपाठी कहता है {p} = {m}। कौन-सा सही है?", "એક સહપાઠી કહે છે {p} = {m}. કયું સાચું છે?"],
  /* answer options (short: they sit in a 396-unit button) */
  oYes: ["Yes, it is {n}", "हाँ, यह {n} है", "હા, તે {n} છે"], oNo: ["No, it is {n}", "नहीं, यह {n} है", "ના, તે {n} છે"],
  oTimes: ["× {b} once more", "एक बार और × {b}", "ફરી એક વાર × {b}"], oPlus: ["+ {b} more", "{b} और जुड़ा", "{b} વધુ ઉમેરાયા"], oSame: ["No change", "कोई बदलाव नहीं", "કોઈ ફેરફાર નહીં"],
  oNoB1: ["No block, value 1", "कोई ब्लॉक नहीं, मान 1", "બ્લોક નહીં, કિંમત 1"], oOneB: ["One block, value {b}", "एक ब्लॉक, मान {b}", "એક બ્લોક, કિંમત {b}"], oNoB0: ["No block, value 0", "कोई ब्लॉक नहीं, मान 0", "બ્લોક નહીં, કિંમત 0"],
  oOnly1: ["Only exponent 1", "सिर्फ़ घातांक 1", "ફક્ત ઘાતાંક 1"], oEvery: ["Every exponent", "हर घातांक", "દરેક ઘાતાંક"], oOnly2: ["Only exponent 2", "सिर्फ़ घातांक 2", "ફક્ત ઘાતાંક 2"],
  oNoDiff: ["No: {a} and {c}", "नहीं: {a} और {c}", "ના: {a} અને {c}"], oSameV: ["Yes, the same", "हाँ, वही", "હા, એ જ"], oSomeB: ["Only for base 2", "सिर्फ़ आधार 2 के लिए", "ફક્ત આધાર 2 માટે"],
  oIs: ["It is {n}", "यह {n} है", "તે {n} છે"],
  /* the message pill (44 characters at most) */
  sGuess: ["Tap {a} or {c}. Nothing is drawn yet.", "{a} या {c} दबाओ। अभी कुछ नहीं बना।", "{a} કે {c} દબાવો. હજી કંઈ દોરાયું નથી."],
  sExpand: ["Press Expand, then press Multiply.", "फैलाओ दबाओ, फिर गुणा करो दबाओ।", "ફેલાવો દબાવો, પછી ગુણો દબાવો."],
  sPick: ["Look at the blocks. Pick an answer.", "ब्लॉक देखो। उत्तर चुनो।", "બ્લોક જુઓ. જવાબ પસંદ કરો."],
  sExp: ["Drag the round handle, or press + or −.", "गोल हैंडल खींचो, या + या − दबाओ।", "ગોળ હેન્ડલ ખેંચો, અથવા + કે − દબાવો."],
  sBase: ["Press + or − next to the base.", "आधार के पास + या − दबाओ।", "આધારની બાજુમાં + કે − દબાવો."],
  sHunt: ["Try different values. Compare the two lines.", "अलग मान आज़माओ। दोनों पंक्तियाँ देखो।", "જુદી કિંમતો અજમાવો. બંને લીટી જુઓ."],
  sNever: ["Set the base. Then raise the exponent.", "आधार चुनो। फिर घातांक बढ़ाओ।", "આધાર પસંદ કરો. પછી ઘાતાંક વધારો."],
  sSwap: ["Press Swap and read the new value.", "अदला-बदली दबाओ, नया मान पढ़ो।", "અદલાબદલી દબાવો, નવી કિંમત વાંચો."],
  sTall: ["Count the factors. Then multiply.", "गुणक गिनो। फिर गुणा करो।", "અવયવ ગણો. પછી ગુણો."],
  mGuess: ["Guess: {n}. Now let us build it.", "अंदाज़ा: {n}। अब इसे बनाते हैं।", "અંદાજ: {n}. હવે તેને બનાવીએ."],
  mMul1: ["First block: {a}.", "पहला ब्लॉक: {a}।", "પહેલો બ્લોક: {a}."],
  mMul: ["{a} × {b} = {c}", "{a} × {b} = {c}", "{a} × {b} = {c}"],
  mAllHit: ["Your guess {n} matches the blocks!", "तुम्हारा अंदाज़ा {n} ब्लॉक से मिलता है!", "તમારો અંદાજ {n} બ્લોક સાથે મળે છે!"],
  mAllMiss: ["{g} is {b} × {e}. The blocks give {v}.", "{g} है {b} × {e}। ब्लॉक से मिला {v}।", "{g} એટલે {b} × {e}. બ્લોકથી મળ્યું {v}."],
  mExp: ["{p} = {v}. Blocks: {e}.", "{p} = {v}। ब्लॉक: {e}।", "{p} = {v}. બ્લોક: {e}."],
  mZero: ["No blocks: the product of no factors is 1.", "कोई ब्लॉक नहीं: बिना गुणकों का गुणनफल 1।", "કોઈ બ્લોક નહીં: અવયવ વિનાનો ગુણાકાર 1."],
  mHunt: ["{b} × {e} = {c}, but {p} = {d}.", "{b} × {e} = {c}, पर {p} = {d}।", "{b} × {e} = {c}, પણ {p} = {d}."],
  rGuess: ["Guess saved. Now build {p}.", "अंदाज़ा सहेजा। अब {p} बनाओ।", "અંદાજ સાચવ્યો. હવે {p} બનાવો."],
  rExpand: ["{n} blocks, each a {b}. Value: {v}.", "{n} ब्लॉक, हर एक {b}। मान: {v}।", "{n} બ્લોક, દરેક {b}. કિંમત: {v}."],
  rPick1: ["Right! The exponent counts the factors.", "सही! घातांक गुणक गिनता है।", "સાચું! ઘાતાંક અવયવ ગણે છે."],
  rExp: ["One more block, one more × {b}.", "एक ब्लॉक और, एक × {b} और।", "એક બ્લોક વધુ, એક × {b} વધુ."],
  rPick2: ["Right! × {b} once more, not + {b}.", "सही! एक बार और × {b}, + {b} नहीं।", "સાચું! ફરી એક વાર × {b}, + {b} નહીં."],
  rBase: ["Still {e} blocks. The value is now {v}.", "अब भी {e} ब्लॉक। मान अब {v} है।", "હજી {e} બ્લોક. કિંમત હવે {v} છે."],
  rOne: ["{p} is one block, so the value is {b}.", "{p} एक ब्लॉक है, इसलिए मान {b} है।", "{p} એક બ્લોક છે, તેથી કિંમત {b} છે."],
  rZero: ["No blocks. The empty product is 1.", "कोई ब्लॉक नहीं। खाली गुणनफल 1 है।", "કોઈ બ્લોક નહીં. ખાલી ગુણાકાર 1 છે."],
  rPick3: ["Right! No factors multiply to 1.", "सही! बिना गुणकों का गुणनफल 1 है।", "સાચું! અવયવ વિના ગુણાકાર 1 છે."],
  rHunt: ["{b} × {e} = {c} = {p}. Equal!", "{b} × {e} = {c} = {p}। बराबर!", "{b} × {e} = {c} = {p}. સરખા!"],
  rPick4: ["Right! Only exponent 1 works for all.", "सही! सिर्फ़ घातांक 1 सब पर चलता है।", "સાચું! ફક્ત ઘાતાંક 1 બધા પર ચાલે."],
  rNever: ["Base 1: the value stays 1 at every height.", "आधार 1: हर ऊँचाई पर मान 1 रहता है।", "આધાર 1: દરેક ઊંચાઈએ કિંમત 1 રહે છે."],
  rSwap: ["{a} against {c}. The value changed.", "{a} के सामने {c}। मान बदल गया।", "{a} સામે {c}. કિંમત બદલાઈ."],
  rPick5: ["Right! Base and exponent do different jobs.", "सही! आधार और घातांक अलग काम करते हैं।", "સાચું! આધાર અને ઘાતાંક અલગ કામ કરે છે."],
  rTall: ["Yes! {p} is {v}: {e} factors of {b}.", "हाँ! {p} = {v}: {b} के {e} गुणक।", "હા! {p} = {v}: {b} ના {e} અવયવ."],
  rPick6: ["Right! {m} is {b} × {e}. {p} is {v}.", "सही! {m} है {b} × {e}। {p} = {v}।", "સાચું! {m} એટલે {b} × {e}. {p} = {v}."],
  xExp: ["Drag the exponent to {e1}.", "घातांक को {e1} तक खींचो।", "ઘાતાંકને {e1} સુધી ખેંચો."],
  xBase: ["Set the base to {b}.", "आधार को {b} करो।", "આધારને {b} કરો."],
  xOne: ["Exponent 1 means one block.", "घातांक 1 यानी एक ब्लॉक।", "ઘાતાંક 1 એટલે એક બ્લોક."],
  xZero: ["Exponent 0 means no blocks.", "घातांक 0 यानी कोई ब्लॉक नहीं।", "ઘાતાંક 0 એટલે કોઈ બ્લોક નહીં."],
  xHunt: ["Not equal: {b} × {e} = {c}, {p} = {d}.", "बराबर नहीं: {b} × {e} = {c}, {p} = {d}।", "સરખા નથી: {b} × {e} = {c}, {p} = {d}."],
  xNeverB: ["Not this base. Which base cannot grow?", "यह आधार नहीं। कौन-सा आधार बढ़ नहीं सकता?", "આ આધાર નહીં. કયો આધાર વધી ન શકે?"],
  xNeverE: ["Raise the exponent to 6 or more.", "घातांक 6 या उससे ज़्यादा करो।", "ઘાતાંક 6 કે તેથી વધુ કરો."],
  xSwap: ["Press Swap to turn the numbers around.", "संख्याएँ पलटने को अदला-बदली दबाओ।", "સંખ્યાઓ પલટાવવા અદલાબદલી દબાવો."],
  xTallMul: ["{v} is {b} × {e}. Use {e} factors of {b}.", "{v} है {b} × {e}। {b} के {e} गुणक लो।", "{v} એટલે {b} × {e}. {b} ના {e} અવયવ લો."],
  xTallAdd: ["That is {b} + {e}. Multiply, do not add.", "यह {b} + {e} है। जोड़ो नहीं, गुणा करो।", "આ {b} + {e} છે. ઉમેરો નહીં, ગુણો."],
  xTall: ["{v} is not {p}. Count {e} factors of {b}.", "{v}, {p} नहीं है। {b} के {e} गुणक गिनो।", "{v}, {p} નથી. {b} ના {e} અવયવ ગણો."],
  xPick1: ["Count the blocks. Do they make {a}?", "ब्लॉक गिनो। क्या उनसे {a} बनता है?", "બ્લોક ગણો. શું તેમાંથી {a} બને છે?"],
  xPick2: ["Does one more block add or multiply?", "क्या एक और ब्लॉक जोड़ता या गुणा करता है?", "શું એક વધુ બ્લોક ઉમેરે કે ગુણે છે?"],
  xPick3: ["What is left when no factor is used?", "कोई गुणक न लें तो क्या बचता है?", "કોઈ અવયવ ન લઈએ તો શું બચે?"],
  xPick4: ["Does 3 × 2 match 3²? Test more.", "क्या 3 × 2 और 3² बराबर हैं? और जाँचो।", "શું 3 × 2 અને 3² સરખા છે? વધુ તપાસો."],
  xPick5: ["Are the two values the same?", "क्या दोनों मान एक-से हैं?", "શું બંને કિંમત સરખી છે?"],
  xPick6: ["Count {e} factors of {b}, then multiply.", "{b} के {e} गुणक गिनो, फिर गुणा करो।", "{b} ના {e} અવયવ ગણો, પછી ગુણો."],
  aExpand: ["Here are all {n} blocks and the value.", "ये रहे सभी {n} ब्लॉक और मान।", "આ રહ્યા બધા {n} બ્લોક અને કિંમત."],
  aExp: ["Exponent {e1}: one more block, × {b}.", "घातांक {e1}: एक ब्लॉक और, × {b}।", "ઘાતાંક {e1}: એક બ્લોક વધુ, × {b}."],
  aBase: ["Base {b}: the same {e} blocks.", "आधार {b}: वही {e} ब्लॉक।", "આધાર {b}: એ જ {e} બ્લોક."],
  aOne: ["Here is {p}: one block, value {b}.", "यह रहा {p}: एक ब्लॉक, मान {b}।", "આ રહ્યું {p}: એક બ્લોક, કિંમત {b}."],
  aZero: ["Exponent 0: the strip is empty.", "घातांक 0: पट्टी खाली है।", "ઘાતાંક 0: પટ્ટી ખાલી છે."],
  aHunt: ["Look: exponent 1 works for any base.", "देखो: घातांक 1 हर आधार पर चलता है।", "જુઓ: ઘાતાંક 1 દરેક આધાર પર ચાલે."],
  aNever: ["Base 1: one times one stays one.", "आधार 1: एक गुणा एक, एक ही रहता है।", "આધાર 1: એક ગુણ્યા એક, એક જ રહે."],
  aSwap: ["Swapped: {a} became {c}.", "अदला-बदली: {a} से {c} हुआ।", "અદલાબદલી: {a} માંથી {c} થયું."],
  aTall: ["{p} is {v}.", "{p} = {v}।", "{p} = {v}."],
  aPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting, strategic, specific */
  hG1: ["Look at the base and the exponent.", "आधार और घातांक को देखो।", "આધાર અને ઘાતાંક જુઓ."],
  hG2: ["What does the small raised number count?", "ऊपर का छोटा अंक क्या गिनता है?", "ઉપરનો નાનો અંક શું ગણે છે?"],
  hG3: ["Any guess is fine. We will check it.", "कोई भी अंदाज़ा चलेगा। हम जाँचेंगे।", "કોઈ પણ અંદાજ ચાલે. આપણે તપાસીશું."],
  hX1: ["Expand puts one block for each factor.", "फैलाओ हर गुणक के लिए एक ब्लॉक रखता है।", "ફેલાવો દરેક અવયવ માટે એક બ્લોક મૂકે છે."],
  hX2: ["Each press of Multiply uses one block.", "हर बार गुणा करो एक ब्लॉक लेता है।", "દર વખતે ગુણો એક બ્લોક લે છે."],
  hX3: ["Press Expand, then Multiply {n} times.", "फैलाओ दबाओ, फिर {n} बार गुणा करो।", "ફેલાવો દબાવો, પછી {n} વાર ગુણો."],
  hP1a: ["Count the blocks on the strip.", "पट्टी पर ब्लॉक गिनो।", "પટ્ટી પરના બ્લોક ગણો."],
  hP1b: ["Each block is a {b}. Multiply them.", "हर ब्लॉक {b} है। उन्हें गुणा करो।", "દરેક બ્લોક {b} છે. તેમને ગુણો."],
  hP1c: ["{n} blocks of {b} make {v}.", "{b} के {n} ब्लॉक से {v} बनता है।", "{b} ના {n} બ્લોકથી {v} બને છે."],
  hE1: ["The round handle sets the exponent.", "गोल हैंडल घातांक तय करता है।", "ગોળ હેન્ડલ ઘાતાંક નક્કી કરે છે."],
  hE2: ["Move it one step to the right.", "इसे एक कदम दाईं ओर खिसकाओ।", "તેને એક પગલું જમણી તરફ ખસેડો."],
  hE3: ["Stop at {e1}. Watch the new block.", "{e1} पर रुको। नया ब्लॉक देखो।", "{e1} પર રોકાઓ. નવો બ્લોક જુઓ."],
  hP2a: ["Compare the value before and after.", "पहले और बाद का मान देखो।", "પહેલાંની અને પછીની કિંમત જુઓ."],
  hP2b: ["Read the chip above the value.", "मान के ऊपर का चिप पढ़ो।", "કિંમતની ઉપરનું ચિપ વાંચો."],
  hP2c: ["The new block multiplies by {b}.", "नया ब्लॉक {b} से गुणा करता है।", "નવો બ્લોક {b} વડે ગુણે છે."],
  hB1: ["The base is the big number.", "आधार बड़ी संख्या है।", "આધાર મોટી સંખ્યા છે."],
  hB2: ["Press + until the base shows {b}.", "आधार {b} होने तक + दबाओ।", "આધાર {b} થાય ત્યાં સુધી + દબાવો."],
  hB3: ["Count the blocks before and after.", "पहले और बाद में ब्लॉक गिनो।", "પહેલાં અને પછી બ્લોક ગણો."],
  h1a: ["Use the round handle on the exponent.", "घातांक का गोल हैंडल इस्तेमाल करो।", "ઘાતાંકનું ગોળ હેન્ડલ વાપરો."],
  h1b: ["Exponent 1 means one factor.", "घातांक 1 का मतलब एक गुणक।", "ઘાતાંક 1 એટલે એક અવયવ."],
  h1c: ["Slide the handle to 1.", "हैंडल को 1 पर लाओ।", "હેન્ડલને 1 પર લાવો."],
  h0a: ["Keep going down on the handle.", "हैंडल को और नीचे ले जाओ।", "હેન્ડલને વધુ નીચે લઈ જાઓ."],
  h0b: ["Zero means no factors at all.", "शून्य यानी कोई गुणक नहीं।", "શૂન્ય એટલે કોઈ અવયવ નહીં."],
  h0c: ["Slide the handle all the way to 0.", "हैंडल को पूरा 0 तक लाओ।", "હેન્ડલને પૂરેપૂરું 0 સુધી લાવો."],
  hP3a: ["Look at the empty strip.", "खाली पट्टी देखो।", "ખાલી પટ્ટી જુઓ."],
  hP3b: ["With no factors, nothing is multiplied.", "कोई गुणक न हो तो कुछ गुणा नहीं होता।", "કોઈ અવયવ ન હોય તો કંઈ ગુણાતું નથી."],
  hP3c: ["The empty product is 1, not 0.", "खाली गुणनफल 1 है, 0 नहीं।", "ખાલી ગુણાકાર 1 છે, 0 નહીં."],
  hH1: ["Compare the two lines in the value panel.", "मान पैनल की दोनों पंक्तियाँ देखो।", "કિંમત પેનલની બંને લીટી જુઓ."],
  hH2: ["Try exponent 1 with different bases.", "अलग आधार के साथ घातांक 1 आज़माओ।", "જુદા આધાર સાથે ઘાતાંક 1 અજમાવો."],
  hH3: ["Set the exponent to 1, with any base.", "घातांक 1 रखो, आधार कोई भी।", "ઘાતાંક 1 રાખો, આધાર કોઈ પણ."],
  hP4a: ["Test more bases on the board.", "बोर्ड पर और आधार आज़माओ।", "બોર્ડ પર વધુ આધાર અજમાવો."],
  hP4b: ["Try 3 and 4 at exponent 2, then at 1.", "घातांक 2 पर 3 और 4 आज़माओ, फिर 1 पर।", "ઘાતાંક 2 પર 3 અને 4 અજમાવો, પછી 1 પર."],
  hP4c: ["At exponent 2, only base 2 matches.", "घातांक 2 पर सिर्फ़ आधार 2 मिलता है।", "ઘાતાંક 2 પર ફક્ત આધાર 2 મળે છે."],
  hN1: ["Watch the value as the tower grows.", "मीनार बढ़ने पर मान देखो।", "મિનારો વધે ત્યારે કિંમત જુઓ."],
  hN2: ["Try the smallest base on the board.", "बोर्ड पर सबसे छोटा आधार आज़माओ।", "બોર્ડ પરનો સૌથી નાનો આધાર અજમાવો."],
  hN3: ["Set the base to 1. Raise the exponent.", "आधार 1 करो। घातांक बढ़ाओ।", "આધાર 1 કરો. ઘાતાંક વધારો."],
  hS1: ["Swap turns the two numbers around.", "अदला-बदली दोनों संख्याओं को पलट देती है।", "અદલાબદલી બંને સંખ્યાઓ પલટાવે છે."],
  hS2: ["Compare the value before and after.", "पहले और बाद का मान देखो।", "પહેલાંની અને પછીની કિંમત જુઓ."],
  hS3: ["Press Swap once.", "अदला-बदली एक बार दबाओ।", "અદલાબદલી એક વાર દબાવો."],
  hP5a: ["Compare the value before and after.", "पहले और बाद का मान देखो।", "પહેલાંની અને પછીની કિંમત જુઓ."],
  hP5b: ["Read both numbers on the board.", "बोर्ड पर दोनों संख्याएँ पढ़ो।", "બોર્ડ પર બંને સંખ્યાઓ વાંચો."],
  hP5c: ["{a} is not {c}.", "{a}, {c} नहीं है।", "{a}, {c} નથી."],
  hT1: ["The base is used as a factor {e} times.", "आधार {e} बार गुणक बनता है।", "આધાર {e} વાર અવયવ બને છે."],
  hT2: ["Multiply {b} by itself, one factor at a time.", "{b} को एक-एक गुणक से गुणा करते जाओ।", "{b} ને એક-એક અવયવથી ગુણતા જાઓ."],
  hT3: ["First three: {s}. Keep multiplying.", "पहले तीन: {s}। गुणा करते रहो।", "પહેલા ત્રણ: {s}. ગુણતા રહો."],
  hP6a: ["Look at the value you typed.", "तुम्हारा लिखा मान देखो।", "તમે લખેલી કિંમત જુઓ."],
  hP6b: ["{m} is {b} × {e}. Is that the power?", "{m} है {b} × {e}। क्या यही घात है?", "{m} એટલે {b} × {e}. શું એ જ ઘાત છે?"],
  hP6c: ["The blocks multiply {e} factors of {b}.", "ब्लॉक {b} के {e} गुणक गुणा करते हैं।", "બ્લોક {b} ના {e} અવયવ ગુણે છે."],
  /* the hint card (working) */
  wMeans: ["{p} means {e} factors of {b}, multiplied.", "{p} का अर्थ है {b} के {e} गुणक, गुणा किए हुए।", "{p} એટલે {b} ના {e} અવયવ, ગુણેલા."],
  wChain: ["Running product: {s}", "चलता गुणनफल: {s}", "ચાલતો ગુણાકાર: {s}"],
  wTen: ["{a} is {b} × {e}. That multiplies; it does not count factors.", "{a} है {b} × {e}। यह गुणा है, गुणकों की गिनती नहीं।", "{a} એટલે {b} × {e}. એ ગુણાકાર છે, અવયવની ગણતરી નથી."],
  wOne: ["One more block multiplies by {b} once more.", "एक और ब्लॉक {b} से एक बार और गुणा करता है।", "એક વધુ બ્લોક {b} વડે ફરી એક વાર ગુણે છે."],
  wBase: ["A new base changes each block, not how many there are.", "नया आधार हर ब्लॉक बदलता है, ब्लॉक की संख्या नहीं।", "નવો આધાર દરેક બ્લોક બદલે છે, બ્લોકની સંખ્યા નહીં."],
  wZero: ["No factors: the empty product is 1.", "कोई गुणक नहीं: खाली गुणनफल 1 है।", "કોઈ અવયવ નહીં: ખાલી ગુણાકાર 1 છે."],
  wHunt: ["Exponent 1 works for every base. 2² = 2 × 2 also works.", "घातांक 1 हर आधार पर चलता है। 2² = 2 × 2 भी चलता है।", "ઘાતાંક 1 દરેક આધાર પર ચાલે છે. 2² = 2 × 2 પણ ચાલે છે."],
  wNever: ["1 × 1 × ... × 1 is always 1.", "1 × 1 × ... × 1 हमेशा 1 होता है।", "1 × 1 × ... × 1 હંમેશા 1 હોય છે."],
  wSwap: ["{p1} = {a}, but {p2} = {c}.", "{p1} = {a}, पर {p2} = {c}।", "{p1} = {a}, પણ {p2} = {c}."],
  wTall: ["{m} is {b} × {e}. {p} is {e} factors of {b}.", "{m} है {b} × {e}। {p} है {b} के {e} गुणक।", "{m} એટલે {b} × {e}. {p} એટલે {b} ના {e} અવયવ."]
});

var SUPD = "⁰¹²³⁴⁵⁶⁷⁸⁹";
function sup(n) { return String(n).split("").map(function (c) { return SUPD.charAt(+c); }).join(""); }
function pw(b, e) { return b + sup(e); }
function powOf(b, e) { var v = 1, i; for (i = 0; i < e; i++) v *= b; return v; }   /* the product of e copies of b: exact, the biggest is 10^10 */
function chainOf(b, e, k) { var a = [], i; for (i = 1; i <= Math.min(e, k || e); i++) a.push(powOf(b, i)); return a.join(", "); }

var RR = [
  { b: 2, e: 5, steps: ["guess", "expand", "pick1"], perm: [0, 2, 1] },
  { b: 2, e: 5, steps: ["exp", "pick2", "base"], tE: 6, tB: 3, perm: [1, 0, 2] },
  { b: 7, e: 3, steps: ["one", "zero", "pick3"], perm: [0, 1, 2] },
  { b: 3, e: 2, steps: ["hunt", "pick4"], emax: 6, perm: [1, 2, 0] },
  { b: 3, e: 4, steps: ["never", "swap", "pick5"], sb: 2, se: 10, perm: [1, 0, 2] },
  { b: 3, e: 8, steps: ["tall", "pick6"], fold: true, perm: [1, 0, 2] }
];
var CTRL = { guess: 1, expand: 1, exp: 1, base: 1, one: 1, zero: 1, hunt: 1, never: 1, swap: 1, tall: 1 };
var GEO = { ok: false, x1: 0, x2: 0, y: 0, emax: 10 };
function emaxOf(r) { return r.emax || 10; }
function stepIx(r, id) { return r.steps.indexOf(id); }
function passed(r, id) { var k = stepIx(r, id); return k >= 0 && (k < S.si || (S.closed && k <= S.si)); }
function stpOf(r, w) { return stepIx(r, "expand") >= 0 ? w.stp : w.e; }   /* how many blocks have been multiplied in */
function valOf(w) { return powOf(w.b, w.e); }
function guessVals(r) { return [r.b * r.e, powOf(r.b, r.e)]; }
function trueVal(r) { return stepIx(r, "tall") >= 0 ? powOf(r.b, r.e) : valOf(S.w); }
function ar(r, w) { w = w || S.w; return { p: pw(w.b, w.e), b: w.b, e: w.e, v: valOf(w), c: w.b * w.e, d: valOf(w), n: w.e }; }
function mk(list, ansI, perm) { return { opts: perm.map(function (i) { return list[i]; }), ans: list[ansI] }; }
function pickSpec(r, id) {
  var a = r.b * r.e, v = powOf(r.b, r.e), s = r.b + r.e, A1, C1;
  if (id === "pick1") return { q: tr("pQ1", { p: pw(r.b, r.e), a: a }), m: mk([tr("oYes", { n: a }), tr("oNo", { n: v }), tr("oNo", { n: s })], 1, r.perm) };
  if (id === "pick2") return { q: tr("pQ2"), m: mk([tr("oTimes", { b: r.b }), tr("oPlus", { b: r.b }), tr("oSame")], 0, r.perm) };
  if (id === "pick3") return { q: tr("pQ3", { p: pw(r.b, 0) }), m: mk([tr("oNoB1"), tr("oOneB", { b: r.b }), tr("oNoB0")], 0, r.perm) };
  if (id === "pick4") return { q: tr("pQ4"), m: mk([tr("oOnly1"), tr("oEvery"), tr("oOnly2")], 0, r.perm) };
  if (id === "pick5") { A1 = powOf(r.sb, r.se); C1 = powOf(r.se, r.sb); return { q: tr("pQ5"), m: mk([tr("oNoDiff", { a: A1, c: C1 }), tr("oSameV"), tr("oSomeB")], 0, r.perm) }; }
  return { q: tr("pQ6", { p: pw(r.b, r.e), m: a }), m: mk([tr("oIs", { n: a }), tr("oIs", { n: v }), tr("oIs", { n: s })], 1, r.perm) };
}
function liveSay() {
  var w = S.w, id = stepId(), a = ar(roundOf(), w);
  if (id === "hunt") say(tr("mHunt", { b: w.b, e: w.e, c: w.b * w.e, p: a.p, d: a.v }), "info");
  else if (w.e === 0) say(tr("mZero"), "info");
  else say(tr("mExp", { p: a.p, v: a.v, e: w.e }), "info");
}
function setE(ne) {
  var w = S.w, r = roundOf(); ne = clampN(ne, 0, emaxOf(r)); if (ne === w.e) return;
  w.delta = ne - w.e; if (ne > w.e) { w.addAt = now(); tween(560); }
  w.e = ne; w.touched = 1; sfx.tick(); ev("value_changed", { base: w.b, exponent: w.e }); liveSay();
}
function setB(nb) {
  var w = S.w; nb = clampN(nb, 1, 10); if (nb === w.b) return;
  w.b = nb; w.touched = 1; w.delta = 0; sfx.tick(); ev("value_changed", { base: w.b, exponent: w.e }); liveSay();
}
function setEX(x) { if (GEO.x2 > GEO.x1) setE(Math.round((x - GEO.x1) / (GEO.x2 - GEO.x1) * GEO.emax)); }
function doExpand() { var w = S.w, r = roundOf(); if (w.shown) return; w.shown = true; w.stp = 0; w.layAt = now(); tween(5 * 110 + 600); sfx.pop(); say(tr("sExpand"), "info"); }
function doMul() {
  var w = S.w, r = roundOf(); if (!w.shown || w.stp >= w.e) return;
  w.stp++; sfx.tick(); var pv = powOf(w.b, w.stp);
  if (w.stp < w.e) say(w.stp === 1 ? tr("mMul1", { a: pv }) : tr("mMul", { a: powOf(w.b, w.stp - 1), b: w.b, c: pv }), "info");
  else {
    var gv = guessVals(r);
    if (w.g >= 0 && gv[w.g] === pv) say(tr("mAllHit", { n: pv }), "good");
    else if (w.g === 0) say(tr("mAllMiss", { g: gv[0], b: w.b, e: w.e, v: pv }), "info");
    else say(tr("mMul", { a: powOf(w.b, w.stp - 1), b: w.b, c: pv }), "info");
  }
}
function doReset() { var w = S.w; w.shown = false; w.stp = 0; sfx.tick(); }
function doSwap() { var w = S.w, t = w.b; w.b = w.e; w.e = t; w.sw++; w.touched = 1; w.delta = 0; w.addAt = now(); tween(560); sfx.pop(); liveSay(); }
function typeDigit(d) { var w = S.w; sfx.tick(); w.miss = ""; w.val = w.val === "0" ? d : (w.val.length < 7 ? w.val + d : w.val); }
function backspace() { var w = S.w; sfx.tick(); w.val = w.val.slice(0, -1); }
function clearVal() { var w = S.w; sfx.tick(); w.val = ""; }

/* ---- drawing helpers ---- */
function richLine(g, parts, cx, y, size, fill, maxw) {   /* parts = [text, isSup, padBefore]; the exponent is a smaller raised text */
  var sz = size;
  function ssz(p, s) { return p[1] ? Math.max(28, Math.round(s * 0.62)) : s; }
  function wid(s) { var t = 0; parts.forEach(function (p) { t += measure(p[0], ssz(p, s)) + (p[2] || 0) + (p[1] ? 4 : 0); }); return t; }
  while (maxw && wid(sz) > maxw && sz > 31) sz -= 2;
  var x = cx - wid(sz) / 2;
  parts.forEach(function (p) {
    x += p[2] || 0; var s2 = ssz(p, sz), t = txt(g, p[0], x, y - (p[1] ? sz * 0.4 : 0), { fill: fill }); t.setAttribute("font-size", s2); x += measure(p[0], s2) + (p[1] ? 4 : 0);
  });
}
function powDraw(g, b, e, cx, yb, bs) {   /* the power in large type: base accent, exponent purple, raised and smaller */
  var es = Math.max(28, Math.round(bs * 0.52)), sb = String(b), se = String(e), wb = measure(sb, bs), we = measure(se, es), x0 = cx - (wb + 6 + we) / 2;
  var t1 = txt(g, sb, x0, yb, { fill: C.accent }); t1.setAttribute("font-size", bs);
  var t2 = txt(g, se, x0 + wb + 6, yb - bs * 0.55, { fill: C.purple }); t2.setAttribute("font-size", es);
  return { bx: x0 + wb / 2, ex: x0 + wb + 6 + we / 2, etop: yb - bs * 0.55 - es * 0.72 };
}
function dashBox(g, x, y, wd, ht) { el("rect", { x: x, y: y, width: wd, height: ht, rx: 20, fill: "none", stroke: C.hair, "stroke-width": 4, "stroke-dasharray": "12 10" }, g); }

function blocksArea(g, x, y, wd, ht, r, w, id, compact) {
  var n = w.e, b = w.b, stp = stpOf(r, w), fold = !!r.fold && n >= 5, gp = compact ? 26 : 36, minW = compact ? 54 : 72, maxW = compact ? 84 : 108;
  var i, cells, showP, rows, cap, bwk, bhk, rh, y0, lay = w.layAt && id === "expand" ? true : false;
  if (!w.shown) { dashBox(g, x + 10, y + ht / 2 - 52, wd - 20, 104); txt(g, "?", x + wd / 2, y + ht / 2 + 18, { size: "xl", anchor: "middle", fill: C.hair }); return; }
  if (n === 0) {
    dashBox(g, x + 10, y, wd - 20, Math.min(110, ht * 0.4));
    wrapTxt(g, tr("noBlocks"), x + 26, y + 46, wd - 52, { size: "micro", max: 3, fill: C.ink });
    wrapTxt(g, tr("later"), x + 26, y + Math.min(110, ht * 0.4) + 50, wd - 52, { size: "micro", max: 2, fill: C.inkSoft });
    return;
  }
  cells = []; if (fold) cells = [0, 1, 2, -1, n - 1]; else for (i = 0; i < n; i++) cells.push(i);
  /* the fewest rows whose blocks stay readable (>= minW wide); the blocks then take the width the row leaves */
  showP = !compact && !fold && stp > 0;
  var wide = measure(String(powOf(b, Math.max(1, Math.min(stp, n)))), T.micro), showP0 = showP;
  for (rows = 1; rows <= 4; rows++) {
    cap = Math.ceil(cells.length / rows); bwk = Math.min(maxW, Math.floor((wd - (cap - 1) * gp) / cap));
    bhk = Math.min(96, Math.round(bwk * 0.88)); showP = showP0 && wide <= bwk + gp - 14; rh = bhk + (showP ? 40 : 0) + 12;
    if (bwk >= minW && rows * rh - 12 <= ht) break;
    if (bwk >= minW && showP && rows * (bhk + 12) - 12 <= ht) { showP = false; rh = bhk + 12; break; }
  }
  if (rows > 4) { rows = 4; cap = Math.ceil(cells.length / rows); bwk = Math.max(48, Math.min(maxW, Math.floor((wd - (cap - 1) * gp) / cap))); bhk = Math.round(bwk * 0.88); showP = false; rh = bhk + 12; }
  y0 = y + Math.max(0, (ht - (rows * rh - 12)) / 2);
  cells.forEach(function (idx, ci) {
    var row = Math.floor(ci / cap), col = ci % cap, inRow = Math.min(cap, cells.length - row * cap), rw0 = inRow * bwk + (inRow - 1) * gp;
    var bx = x + (wd - rw0) / 2 + col * (bwk + gp), by = y0 + row * rh;
    if (col > 0) txt(g, "×", bx - gp / 2, by + bhk / 2 + 11, { size: "micro", anchor: "middle", fill: C.inkSoft });
    if (idx < 0) { [0, 1, 2].forEach(function (k) { el("circle", { cx: bx + bwk / 2, cy: by + bhk / 2 + (k - 1) * 20, r: 6, fill: C.inkSoft }, g); }); return; }
    var used = idx < stp, cur = id === "expand" && idx === stp - 1 && stp < n, an = null, big = bwk >= 70;
    if (lay) an = animD(w.layAt, idx * 110, 460); else if (idx === n - 1 && w.addAt) an = animD(w.addAt, 0, 460);
    var bg = grp(g, an ? { class: "np-drop", style: an } : {});
    el("rect", { x: bx, y: by, width: bwk, height: bhk, rx: 14, fill: cur ? C.coral : used ? "url(#gAccent)" : C.accentPale, stroke: used ? "none" : C.accentLight, "stroke-width": 3 }, bg);
    txt(bg, String(b), bx + bwk / 2, by + bhk / 2 + (big ? 14 : 11), { size: big ? "prompt" : "label", anchor: "middle", fill: used ? "#fff" : C.accentDark, maxw: bwk - 10, sizes: [big ? "prompt" : "label", "label", "micro"] });
    if (showP && used) { var pv = String(powOf(b, idx + 1)); if (measure(pv, T.micro) <= bwk + gp - 6) txt(g, pv, bx + bwk / 2, by + bhk + 34, { size: "micro", anchor: "middle", fill: cur ? C.coralDark : C.ink }); }
  });
  if (fold) { var cy2 = y0 + rows * rh + 4; pill2(g, x + wd / 2 - 110, Math.min(cy2, y + ht - 52), 220, 52, tr("nBlocks", { n: n }), { size: "micro", fill: C.accentPale, stroke: C.accentLight, ink: C.accentDark }); }
}

function drawControls(g, bw, ctrlY, id, r, w) {
  var emax = emaxOf(r), x, k;
  function expGroup(x0, x1) {
    bbtn(g, "e-", "less", x0, ctrlY, TOUCH, TOUCH, "−", function () { setE(w.e - 1); }, { kind: "ghost", size: "xl", disabled: w.e <= 0 });
    bbtn(g, "e+", "more", x1 - TOUCH, ctrlY, TOUCH, TOUCH, "+", function () { setE(w.e + 1); }, { kind: "ghost", size: "xl", disabled: w.e >= emax });
    GEO = { ok: true, x1: x0 + TOUCH + 56, x2: x1 - TOUCH - 56, y: ctrlY + TOUCH / 2, emax: emax };
  }
  function baseStep(x0, wd) { stepper(g, "b", x0, ctrlY, wd, TOUCH, tr("baseW") + " " + w.b, function () { setB(w.b - 1); }, function () { setB(w.b + 1); }, { minusOff: w.b <= 1, plusOff: w.b >= 10 }); }
  if (id === "guess") {
    var gv = guessVals(r); for (k = 0; k < 2; k++) bbtn(g, "g" + k, "guess " + gv[k], (bw - 840) / 2 + k * 440, ctrlY, 400, TOUCH, String(gv[k]), (function (q) { return function () { w.g = q; sfx.tick(); ev("prediction_made", { value: gv[q] }); say(tr("mGuess", { n: gv[q] }), "info"); }; })(k), { kind: "ghost", selected: w.g === k, dim: false, size: "xl" });
  } else if (id === "expand") {
    x = (bw - 1240) / 2;
    bbtn(g, "expand", "Expand", x, ctrlY, 440, TOUCH, tr("bExpand"), doExpand, { kind: "primary", size: "prompt", disabled: w.shown });
    bbtn(g, "mul", "Multiply", x + 470, ctrlY, 440, TOUCH, tr("bMul"), doMul, { kind: "primary", size: "prompt", disabled: !w.shown || w.stp >= w.e });
    bbtn(g, "reset", "Reset", x + 940, ctrlY, 300, TOUCH, tr("reset"), doReset, { kind: "ghost", size: "prompt", disabled: !w.shown });
  } else if (id === "exp" || id === "one" || id === "zero") expGroup(44, bw - 44);
  else if (id === "base") baseStep((bw - 460) / 2, 460);
  else if (id === "hunt" || id === "never") { baseStep(44, 400); expGroup(44 + 400 + 36, bw - 44); }
  else if (id === "swap") bbtn(g, "swap", "Swap", (bw - 560) / 2, ctrlY, 560, TOUCH, tr("bSwap"), doSwap, { kind: "primary", size: "prompt" });
  else if (id === "tall") {
    var tot = bw - 88, kg = 8, kw = (tot - 11 * kg) / 12, keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "back", "clear"];
    keys.forEach(function (key, n) {
      var kx = 44 + n * (kw + kg);
      if (key === "back") mkIconBtn(g, "k:back", "delete", kx, ctrlY, kw, TOUCH, function (gg, cx, cy, col) {
        el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
        el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
      }, null, backspace, { kind: "ghost" });
      else if (key === "clear") bbtn(g, "k:clear", "clear", kx, ctrlY, kw, TOUCH, "C", clearVal, { kind: "ghost", size: "xl" });
      else bbtn(g, "k:" + key, key, kx, ctrlY, kw, TOUCH, key, function () { typeDigit(key); }, { kind: "ghost", size: "xl" });
    });
  }
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var g0 = r.steps[0] === "guess";
    return { b: r.b, e: r.e, shown: !g0, stp: g0 ? 0 : r.e, g: -1, layAt: 0, addAt: 0, delta: 0, touched: 0, drag: false, sw: 0, val: "", miss: "" };
  },
  onStep: function (r, id, w) {
    w.miss = "";   /* the pinned "You: N" belongs to the typed step only */
    if (id === "swap") { w.b = r.sb; w.e = r.se; w.sw = 0; }
    if (id === "base" || id === "zero" || id === "swap") { w.touched = 0; w.delta = 0; }
  },
  pts: function (id) { return id === "guess" ? [20, 20] : null; },
  task: function (r, id, w) {
    var a = ar(r, w), gv = guessVals(r);
    if (id === "guess") return tr("tGuess", { p: pw(r.b, r.e), a: gv[0], c: gv[1] });
    if (id === "expand") return tr("tExpand", { p: pw(r.b, r.e) });
    if (id === "exp") return tr("tExp", { e0: r.e, e1: r.tE });
    if (id === "base") return tr("tBase", { b: r.tB });
    if (id === "one") return tr("tOne");
    if (id === "zero") return tr("tZero");
    if (id === "hunt") return tr("tHunt");
    if (id === "never") return tr("tNever");
    if (id === "swap") return tr("tSwap", { p: pw(r.sb, r.se) });
    if (id === "tall") return tr("tTall", { p: pw(r.b, r.e) });
    return pickSpec(r, id).q;
  },
  say: function (r, id) {
    return tr(id === "guess" ? "sGuess" : id === "expand" ? "sExpand" : id === "exp" || id === "one" || id === "zero" ? "sExp" : id === "base" ? "sBase" : id === "hunt" ? "sHunt" : id === "never" ? "sNever" : id === "swap" ? "sSwap" : id === "tall" ? "sTall" : "sPick",
      id === "guess" ? { a: guessVals(r)[0], c: guessVals(r)[1] } : null);
  },
  ready: function (r, id, w) {
    if (id === "guess") return w.g >= 0;
    if (id === "expand") return w.shown && w.stp >= w.e;
    if (id === "swap") return w.sw > 0;
    if (id === "tall") return w.val !== "";
    return w.touched > 0;
  },
  judge: function (r, id, w) {
    if (id === "exp") return w.e === r.tE ? null : { k: 1 };
    if (id === "base") return w.b === r.tB ? null : { k: 1 };
    if (id === "one") return w.e === 1 ? null : { k: 1 };
    if (id === "zero") return w.e === 0 ? null : { k: 1 };
    if (id === "hunt") return w.b * w.e === valOf(w) ? null : { k: 1 };
    if (id === "never") return w.b !== 1 ? { k: "b" } : w.e < 6 ? { k: "e" } : null;
    if (id === "swap") return w.b === r.se && w.e === r.sb ? null : { k: 1 };
    if (id === "tall") { var v = powOf(r.b, r.e); if (+w.val === v) return null; var tv0 = w.val; w.miss = tv0; w.val = ""; return { v: tv0 }; }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "guess" && w.g < 0) w.g = 1;
    if (id === "expand") { w.shown = true; w.stp = w.e; }
    if (id === "exp") w.e = r.tE;
    if (id === "base") w.b = r.tB;
    if (id === "one") w.e = 1;
    if (id === "zero") w.e = 0;
    if (id === "hunt") { w.b = 5; w.e = 1; }
    if (id === "never") { w.b = 1; w.e = 7; }
    if (id === "swap") { w.b = r.se; w.e = r.sb; w.sw = Math.max(1, w.sw); }
    if (id === "tall") w.val = String(powOf(r.b, r.e));
    if (id !== "tall" && id !== "guess" && id !== "expand") w.touched = 1;
    w.drag = false;
  },
  pick: function (r, id) { var m = pickSpec(r, id).m; return { opts: m.opts, ans: m.ans }; },
  truth: function (r) {
    if (stepIx(r, "swap") >= 0) return pw(r.sb, r.se) + " = " + powOf(r.sb, r.se) + " ; " + pw(r.se, r.sb) + " = " + powOf(r.se, r.sb);
    if (stepIx(r, "hunt") >= 0) return "exponent 1";
    if (stepIx(r, "tall") >= 0) return pw(r.b, r.e) + " = " + powOf(r.b, r.e);
    return pw(r.b, r.e) + " = " + powOf(r.b, r.e);
  },
  msg: function (r, id, kind, j) {
    var w = S.w, a = ar(r, w), b0 = r.b, e0 = r.e, v0 = powOf(r.b, r.e);
    if (id === "guess") return tr("rGuess", { p: pw(r.b, r.e) });
    if (id === "expand") return kind === "ans" ? tr("aExpand", { n: r.e }) : tr("rExpand", { n: r.e, b: r.b, v: v0 });
    if (id === "exp") return kind === "right" ? tr("rExp", { b: w.b }) : kind === "ans" ? tr("aExp", { e1: r.tE, b: w.b }) : tr("xExp", { e1: r.tE });
    if (id === "base") return kind === "right" ? tr("rBase", { e: w.e, v: a.v }) : kind === "ans" ? tr("aBase", { b: r.tB, e: w.e }) : tr("xBase", { b: r.tB });
    if (id === "one") return kind === "right" ? tr("rOne", { p: pw(w.b, 1), b: w.b }) : kind === "ans" ? tr("aOne", { p: pw(w.b, 1), b: w.b }) : tr("xOne");
    if (id === "zero") return kind === "right" ? tr("rZero") : kind === "ans" ? tr("aZero") : tr("xZero");
    if (id === "hunt") return kind === "right" ? tr("rHunt", { b: w.b, e: w.e, c: w.b * w.e, p: a.p }) : kind === "ans" ? tr("aHunt") : tr("xHunt", { b: w.b, e: w.e, c: w.b * w.e, p: a.p, d: a.v });
    if (id === "never") return kind === "right" ? tr("rNever") : kind === "ans" ? tr("aNever") : tr(j && j.k === "e" ? "xNeverE" : "xNeverB");
    if (id === "swap") { var A1 = powOf(r.sb, r.se), C1 = powOf(r.se, r.sb); return kind === "right" ? tr("rSwap", { a: A1, c: C1 }) : kind === "ans" ? tr("aSwap", { a: A1, c: C1 }) : tr("xSwap"); }
    if (id === "tall") {
      if (kind === "right") return tr("rTall", { p: pw(b0, e0), v: v0, e: e0, b: b0 });
      if (kind === "ans") return tr("aTall", { p: pw(b0, e0), v: v0 });
      var tv = j ? +j.v : 0; return tr(tv === b0 * e0 ? "xTallMul" : tv === b0 + e0 ? "xTallAdd" : "xTall", { v: j ? j.v : "", p: pw(b0, e0), b: b0, e: e0 });
    }
    if (kind === "ans") return tr("aPick");
    if (kind === "miss") return tr(id === "pick1" ? "xPick1" : id === "pick2" ? "xPick2" : id === "pick3" ? "xPick3" : id === "pick4" ? "xPick4" : id === "pick5" ? "xPick5" : "xPick6", { a: b0 * e0, b: b0, e: e0 });
    return tr(id === "pick1" ? "rPick1" : id === "pick2" ? "rPick2" : id === "pick3" ? "rPick3" : id === "pick4" ? "rPick4" : id === "pick5" ? "rPick5" : "rPick6", { b: id === "pick2" ? w.b : b0, m: b0 * e0, e: e0, p: pw(b0, e0), v: v0 });
  },
  hints: function (r, id, w) {
    var a = ar(r, w), v0 = powOf(r.b, r.e);
    if (id === "guess") return [tr("hG1"), tr("hG2"), tr("hG3")];
    if (id === "expand") return [tr("hX1"), tr("hX2"), tr("hX3", { n: r.e })];
    if (id === "pick1") return [tr("hP1a"), tr("hP1b", { b: r.b }), tr("hP1c", { n: r.e, b: r.b, v: v0 })];
    if (id === "exp") return [tr("hE1"), tr("hE2"), tr("hE3", { e1: r.tE })];
    if (id === "pick2") return [tr("hP2a"), tr("hP2b"), tr("hP2c", { b: w.b })];
    if (id === "base") return [tr("hB1"), tr("hB2", { b: r.tB }), tr("hB3")];
    if (id === "one") return [tr("h1a"), tr("h1b"), tr("h1c")];
    if (id === "zero") return [tr("h0a"), tr("h0b"), tr("h0c")];
    if (id === "pick3") return [tr("hP3a"), tr("hP3b"), tr("hP3c")];
    if (id === "hunt") return [tr("hH1"), tr("hH2"), tr("hH3")];
    if (id === "pick4") return [tr("hP4a"), tr("hP4b"), tr("hP4c")];
    if (id === "never") return [tr("hN1"), tr("hN2"), tr("hN3")];
    if (id === "swap") return [tr("hS1"), tr("hS2"), tr("hS3")];
    if (id === "pick5") return [tr("hP5a"), tr("hP5b"), tr("hP5c", { a: powOf(r.sb, r.se), c: powOf(r.se, r.sb) })];
    if (id === "tall") return [tr("hT1", { e: r.e }), tr("hT2", { b: r.b }), tr("hT3", { s: chainOf(r.b, r.e, 3) })];
    return [tr("hP6a"), tr("hP6b", { m: r.b * r.e, b: r.b, e: r.e }), tr("hP6c", { b: r.b, e: r.e })];
  },
  working: function (r) {
    var rows = [], k = r.steps[0];
    if (k === "guess") { rows.push(tr("wMeans", { p: pw(r.b, r.e), e: r.e, b: r.b })); rows.push(tr("wChain", { s: chainOf(r.b, r.e) })); rows.push(tr("wTen", { a: r.b * r.e, b: r.b, e: r.e })); }
    else if (k === "exp") { rows.push(tr("wMeans", { p: pw(r.b, r.tE), e: r.tE, b: r.b })); rows.push(tr("wOne", { b: r.b })); rows.push(tr("wBase")); }
    else if (k === "one") { rows.push(tr("wMeans", { p: pw(r.b, 1), e: 1, b: r.b })); rows.push(tr("wZero")); }
    else if (k === "hunt") rows.push(tr("wHunt"));
    else if (k === "never") { rows.push(tr("wNever")); rows.push(tr("wSwap", { p1: pw(r.sb, r.se), a: powOf(r.sb, r.se), p2: pw(r.se, r.sb), c: powOf(r.se, r.sb) })); }
    else { rows.push(tr("wMeans", { p: pw(r.b, r.e), e: r.e, b: r.b })); rows.push(tr("wChain", { s: chainOf(r.b, r.e) })); rows.push(tr("wTall", { m: r.b * r.e, b: r.b, e: r.e, p: pw(r.b, r.e) })); }
    return rows;
  },
  snap: function (r, w, id) {
    var o = { base: w.b, exponent: w.e, blocks: w.shown ? w.e : 0, guess: w.g < 0 ? "" : String(guessVals(r)[w.g]), typed: w.val, multiplied: stpOf(r, w) };
    if (id !== "guess" && id !== "tall" && (w.shown && stpOf(r, w) > 0)) o.value = String(powOf(w.b, stpOf(r, w)));
    if (w.shown && w.e === 0 && id !== "guess") o.value = "1";
    if (id === "tall" && S.closed) o.value = String(powOf(w.b, w.e));
    return o;
  },
  solve: function (r, id, w) {
    if (id === "guess") { w.g = 1; return; }
    this.reveal(r, id, w);
    if (id === "hunt" || id === "exp" || id === "base" || id === "one" || id === "zero" || id === "never" || id === "swap") w.touched = 1;
  },
  wrong: function (r, id, w) {
    if (id === "exp") { w.e = r.e; w.touched = 1; }
    if (id === "base") { w.b = r.b; w.touched = 1; }
    if (id === "one") { w.e = 2; w.touched = 1; }
    if (id === "zero") { w.e = 1; w.touched = 1; }
    if (id === "hunt") { w.b = 3; w.e = 2; w.touched = 1; }
    if (id === "never") { w.b = 2; w.e = 3; w.touched = 1; }
    if (id === "swap") { w.b = r.sb; w.e = r.se; w.sw = 1; w.touched = 1; }
    if (id === "tall") w.val = String(r.b * r.e);
  },
  introArt: function (g, x, y, w, h) {
    var i, bx = x + 40; for (i = 0; i < 5; i++) { el("rect", { x: bx + i * 90, y: y + h / 2 - 34, width: 70, height: 68, rx: 12, fill: "url(#gAccent)" }, g); txt(g, "2", bx + i * 90 + 35, y + h / 2 + 12, { size: "prompt", anchor: "middle", fill: "#fff" }); }
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId();
    if (!GEO.ok || (id !== "exp" && id !== "one" && id !== "zero" && id !== "hunt" && id !== "never")) return;
    if (kind === "down") { if (name === "e" || (Math.abs(y - GEO.y) < 56 && x > GEO.x1 - 60 && x < GEO.x2 + 60)) { w.drag = true; setEX(x); } }
    else if (kind === "move") { if (w.drag) setEX(x); }
    else w.drag = false;
  },
  geo: function () {
    var w = S.w, hx = GEO.x1 + (GEO.emax ? w.e / GEO.emax : 0) * (GEO.x2 - GEO.x1);
    return { ok: GEO.ok, x1: GEO.x1, x2: GEO.x2, y: GEO.y, emax: GEO.emax, handle: [hx, GEO.y], e: w.e, b: w.b, val: w.val, stp: w.stp };
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), i, a = ar(r, w);
    var top = 40, ctrlY = bh - 40 - TOUCH, bot = pk ? bh - 40 : ctrlY - 14, ph = bot - top, PG = 18;
    var lw = pk ? 240 : 310, rw = pk ? 270 : 340, lx = 44, cx0 = lx + lw + PG, cw = bw - 88 - lw - rw - 2 * PG, rx0 = cx0 + cw + PG;
    GEO.ok = false;
    /* ---- the power panel ---- */
    card(g, lx, top, lw, ph, { flat: true, r: 24, fill: "#fff" });
    txt(g, tr("pPower"), lx + lw / 2, top + 38, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft });
    var bs = Math.min(96, Math.floor((ph - 208) / 0.924)); bs = Math.max(56, bs);
    while (bs > 56 && measure(String(w.b), bs) + 6 + measure(String(w.e), Math.max(28, Math.round(bs * 0.52))) > lw - 36) bs -= 4;
    var es = Math.max(28, Math.round(bs * 0.52)), yb = top + 116 + Math.round(bs * 0.55 + es * 0.72) + 4;
    var pd = powDraw(g, w.b, w.e, lx + lw / 2, yb, bs);
    var elw = measure(tr("expW"), T.micro), elx = clampN(pd.ex, lx + 12 + elw / 2, lx + lw - 12 - elw / 2), ely = top + 84;
    txt(g, tr("expW"), elx, ely, { size: "micro", anchor: "middle", fill: C.purple });
    gline(g, [pd.ex, ely + 10], [pd.ex, pd.etop - 6], C.purple, 3);
    var blw = measure(tr("baseW"), T.micro), blx = clampN(pd.bx, lx + 12 + blw / 2, lx + lw - 12 - blw / 2);
    gline(g, [pd.bx, yb + 30], [pd.bx, yb + 48], C.accent, 3);
    txt(g, tr("baseW"), blx, yb + 78, { size: "micro", anchor: "middle", fill: C.accent });
    /* ---- the factor strip ---- */
    card(g, cx0, top, cw, ph, { flat: true, r: 24, fill: "#fff" });
    txt(g, tr("pFactors") + (w.shown ? "  ·  " + tr("nBlocks", { n: w.e }) : ""), cx0 + cw / 2, top + 38, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: cw - 24 });
    blocksArea(g, cx0 + 12, top + 56, cw - 24, ph - 56 - 12, r, w, id, pk);
    /* ---- the value panel ---- */
    card(g, rx0, top, rw, ph, { flat: true, r: 24, fill: "#fff" });
    txt(g, tr("pValue"), rx0 + rw / 2, top + 38, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft });
    var vcx = rx0 + rw / 2, cy = top + ph * 0.52 + 14, stp = stpOf(r, w), hunt = id === "hunt" || id === "pick4";
    if (hunt) {
      var eq = w.b * w.e === a.v;
      richLine(g, [[String(w.b)], ["×", 0, 12], [String(w.e), 0, 12], ["=", 0, 12], [String(w.b * w.e), 0, 12]], vcx, top + ph * 0.36 + 12, 40, eq ? C.goodDark : C.ink, rw - 32);
      richLine(g, [[String(w.b)], [String(w.e), 1], ["=", 0, 12], [String(a.v), 0, 12]], vcx, top + ph * 0.66 + 12, 40, eq ? C.goodDark : C.ink, rw - 32);
      if (eq) tickMark(g, vcx, top + ph * 0.86, 30, C.good);
    } else {
      var shownV = null, typing = id === "tall" && !passed(r, "tall");
      if (id === "guess" || !w.shown) shownV = null; else if (id === "tall" || stepIx(r, "tall") >= 0) shownV = passed(r, "tall") || S.revealed ? String(a.v) : null; else if (stp > 0) shownV = String(powOf(w.b, stp));
      if (w.e === 0 && w.shown) shownV = "1";
      var bx0 = rx0 + 22, bwid = rw - 44;
      dashBox(g, bx0, cy - 66, bwid, 104);
      if (typing) {
        var tv = w.val, ts = tv ? fitSize(tv, bwid - 40, ["xl", "prompt", "label", "micro"]) : "xl";
        if (tv) { txt(g, tv, vcx, cy + T[ts] * 0.35 - 14, { size: ts, anchor: "middle", fill: C.ink }); if (!S.closed) el("rect", { x: vcx + measure(tv, T[ts]) / 2 + 6, y: cy - 62, width: 4, height: 48, rx: 2, fill: C.purple }, g); }
        else { txt(g, "?", vcx, cy + 6, { size: "xl", anchor: "middle", fill: C.hair }); if (!S.closed) el("rect", { x: vcx + 34, y: cy - 62, width: 4, height: 48, rx: 2, fill: C.purple }, g); }
      } else if (shownV != null) {
        var vs = fitSize(shownV, bwid - 24, ["xl", "prompt", "label", "micro"]);
        txt(g, shownV, vcx, cy + T[vs] * 0.35 - 14, { size: vs, anchor: "middle", fill: id === "expand" && stp < w.e ? C.coralDark : C.goodDark });
      } else txt(g, "?", vcx, cy + 6, { size: "xl", anchor: "middle", fill: C.hair });
      /* chips: the exponent step ("x 2", never "+ 2"), the pinned wrong value, the claim, the swap's "before" */
      var chipY = top + 62, cs = { size: "micro", h: 52 };
      if (w.miss) pill2(g, rx0 + 16, chipY, rw - 32, 52, tr("youChip", { n: w.miss }), { size: "micro", fill: "#FDEBE7", stroke: C.coral, ink: C.coralDark });
      else if (id === "pick6") pill2(g, rx0 + 16, chipY, rw - 32, 52, tr("claimChip", { n: r.b * r.e }), { size: "micro", fill: C.warmPale, stroke: C.warm, ink: C.warmDark });
      else if (w.delta && (id === "exp" || id === "pick2" || id === "one" || id === "zero" || id === "pick3")) chip(g, vcx, chipY + 26, (w.delta > 0 ? "× " : "÷ ") + powOf(w.b, Math.abs(w.delta)), { size: "label", fill: C.warmPale, stroke: C.warm, ink: C.warmDark, minw: 120 });
      if (stepIx(r, "swap") >= 0 && w.sw > 0 && (id === "swap" || id === "pick5")) pill2(g, rx0 + 16, bot - 70, rw - 32, 54, tr("wasChip", { n: powOf(r.sb, r.se) }), { size: "micro", fill: C.warmPale, stroke: C.warm, ink: C.warmDark });
      else if (stepIx(r, "guess") >= 0 && w.g >= 0 && passed(r, "guess")) { var gvv = guessVals(r)[w.g], okG = shownV != null && stp >= w.e && String(gvv) === shownV; pill2(g, rx0 + 16, bot - 70, rw - 32, 54, tr("guessChip", { n: gvv }), { size: "micro", fill: okG ? C.goodPale : C.warmPale, stroke: okG ? C.good : C.warm, ink: okG ? C.goodDark : C.warmDark }); }
    }
    /* ---- the controls ---- */
    if (!pk && !S.closed) drawControls(g, bw, ctrlY, id, r, w);
    /* the exponent handle goes LAST so nothing drawn later can sit on top of it */
    if (GEO.ok && !S.closed) {
      var hx = GEO.x1 + (w.e / GEO.emax) * (GEO.x2 - GEO.x1), hy = GEO.y;
      el("line", { x1: GEO.x1, y1: hy, x2: GEO.x2, y2: hy, stroke: C.hair, "stroke-width": 10, "stroke-linecap": "round" }, g);
      el("line", { x1: GEO.x1, y1: hy, x2: hx, y2: hy, stroke: C.purple, "stroke-width": 10, "stroke-linecap": "round", "stroke-opacity": 0.45 }, g);
      for (i = 0; i <= GEO.emax; i++) el("circle", { cx: GEO.x1 + i / GEO.emax * (GEO.x2 - GEO.x1), cy: hy, r: 5, fill: "#B8C4D4" }, g);
      var hd = grp(g, { "data-drag": "e" });
      el("circle", { cx: hx, cy: hy, r: 52, fill: "transparent" }, hd);
      el("circle", { cx: hx, cy: hy, r: 36, fill: C.purple, stroke: "#fff", "stroke-width": 5 }, hd);
      txt(hd, String(w.e), hx, hy + 13, { size: "prompt", anchor: "middle", fill: "#fff" });
    }
  },
  pillKeys: {
    sGuess: { a: 10, c: 32 }, sExpand: 0, sPick: 0, sExp: 0, sBase: 0, sHunt: 0, sNever: 0, sSwap: 0, sTall: 0, mGuess: { n: 32 }, mMul1: { a: 2 }, mMul: { a: 16, b: 2, c: 32 },
    mAllHit: { n: 32 }, mAllMiss: { g: 10, b: 2, e: 5, v: 32 }, mExp: { p: "10¹⁰", v: 10000000000, e: 10 }, mZero: 0, mHunt: { b: 10, e: 6, c: 60, p: "10⁶", d: 1000000 },
    rGuess: { p: "10⁶" }, rExpand: { n: 5, b: 2, v: 32 }, rPick1: 0, rExp: { b: 10 }, rPick2: { b: 10 }, rBase: { e: 6, v: 1000000 }, rOne: { p: "10¹", b: 10 }, rZero: 0, rPick3: 0,
    rHunt: { b: 10, e: 1, c: 10, p: "10¹" }, rPick4: 0, rNever: 0, rSwap: { a: 1024, c: 100 }, rPick5: 0, rTall: { p: "10¹⁰", v: 10000000000, e: 10, b: 10 }, rPick6: { m: 50, b: 10, e: 5, p: "10⁵", v: 100000 },
    xExp: { e1: 6 }, xBase: { b: 10 }, xOne: 0, xZero: 0, xHunt: { b: 10, e: 6, c: 60, p: "10⁶", d: 1000000 }, xNeverB: 0, xNeverE: 0, xSwap: 0,
    xTallMul: { v: 15, b: 10, e: 10 }, xTallAdd: { b: 10, e: 10 }, xTall: { v: 1234567, p: "3⁸", b: 3, e: 8 }, xPick1: { a: 10 }, xPick2: 0, xPick3: 0, xPick4: 0, xPick5: 0, xPick6: { e: 10, b: 10 },
    aExpand: { n: 10 }, aExp: { e1: 10, b: 10 }, aBase: { b: 10, e: 10 }, aOne: { p: "10¹", b: 10 }, aZero: 0, aHunt: 0, aNever: 0, aSwap: { a: 1024, c: 100 }, aTall: { p: "10¹⁰", v: 10000000000 }, aPick: 0,
    hG1: 0, hG2: 0, hG3: 0, hX1: 0, hX2: 0, hX3: { n: 10 }, hP1a: 0, hP1b: { b: 10 }, hP1c: { n: 10, b: 10, v: 10000000000 }, hE1: 0, hE2: 0, hE3: { e1: 10 }, hP2a: 0, hP2b: 0, hP2c: { b: 10 },
    hB1: 0, hB2: { b: 10 }, hB3: 0, h1a: 0, h1b: 0, h1c: 0, h0a: 0, h0b: 0, h0c: 0, hP3a: 0, hP3b: 0, hP3c: 0, hH1: 0, hH2: 0, hH3: 0, hP4a: 0, hP4b: 0, hP4c: 0, hN1: 0, hN2: 0, hN3: 0,
    hS1: 0, hS2: 0, hS3: 0, hP5a: 0, hP5b: 0, hP5c: { a: 1024, c: 100 }, hT1: { e: 5 }, hT2: { b: 3 }, hT3: { s: "3, 9, 27" }, hP6a: 0, hP6b: { m: 100, b: 10, e: 10 }, hP6c: { e: 10, b: 10 }
  }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "exponent_tower" });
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
