// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch6_viral_newtools/class8_ch6_square_of_sum_tiles.html ("Square Of Sum Tiles", M3.S10.T10.C46.2D1; the HTML's own id was class8_ch6_square_of_sum_tiles).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S10.T10.C46.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Square Of Sum Tiles board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Square Of Sum Tiles"></svg>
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
/* Square Of Sum Tiles · M3.S10.T10.C46.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 6 We Distribute, Yet Things Multiply.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,UklGRrALAABXRUJQVlA4IKQLAACwiQCdASrQAuABPnk8mkokpqKho9RoYNAPCWdu4W8A2l1rl/3mzje9/tv7gfCRMN6lWen3Vzv5z/93+pnvI/xvqFf67or/0z0I/sx6tP/M9cX+W6Z71rvQp/gHpXX17RGL8nSEPW4Ze6Tri1XDQAWbmeGXuk64tVw0AFm5nhl7pOuLVcNABZuZ4Ze6Tri1XDQAWbmeGXuk64tVw0AFm5nhl7pOuLVcNABZuZ4Ze6Tri1XDQAWbmeGXuk64tVw0AFm5nhl7pOuLVcNABZuZ4Ze6NA0EQwyoYcrFaBY6N3hmwMWMPft9om1Jl1OuRvUy1Q9Nv6HKYMMpjD8FAOpb+XSQ6Q2PQvBpSVBU5tdwBZuZkLf5rYI6aI/JIYixmwH2Nucf4xacboALNzPDL3SeB0XJ7znHDDef8rHgDraNbGRTlO9hY8MLrw5Kf9pynJzRgLTkWLHC6Py46yyz/Bl2JH4zOUH3pvOGgAs3M8MvWIAJNgmq777u5SbcTdEVi+tW+YEn0cOTTKalctUK8MzapEvdJ1xarhUhgtXOCYl7lLrnj5cEnUiNsihXPo5XFquGgAs21h2hPsy9FH1thD0al1rMZJydwCCivMq4w7JoGQW/SNABZuZ4Ze5NkKKlYdc78CGRWPZE0Tx6GtDo4fu+79mX16I5XFquGgAs21ehztrXcAV5yki4Ar7W0jJG0UAFm5nhl7oyI1tRaZoE6Wl34m2T6UNIxNjL3HDcZKXdi0PcfpBIaACzczwy90b5intVYqIySWcA1hpirWOxlZgYYnuk64tVw0AFfMBwSrNxV6Jom9dS43sSbo1CS1nfHoKH0H4vov/nDn4voSTZmcW4aACzczwy9xw00qUVMSj6FU9gBZtqttgc2wL4hLh8nXt2htxOh8agAs3M8MvdJmqyY5O1Cucmas+Wq4ZnGqKjK1QVObXcAWbavQ529J15qwHXH1dNCuH+X7Es8ALNzPDL3SdGM1+mWSmThLiIouXN+gCkVSBPdGQ4j6F2dfhTbiu4Je6Tri1XDPw8RUkK5lx+nbw5Z/QBrm/Ah0IaqGALNzPDL3Se/VXJeToEVW+TIRe3ms9I0tQLmevwQlDleohMJlY0m6NruALNzPDHtYlrhoPxPMHpoEfgrAUFMvYFwOccrqOCUXTMGbKf2HpK3J79f6NMCVuaXMsB6Ub0FX73AFm5nhl7k2bwSF4spxQyyzFT+qwao1A31FLVcw66/yf4kPH0tmmJNBydcWq4aACzJwAcQpdPf+SeKDibbI+daugA7tpWXbGbRPVX9b3M52UR+d1qKdpsfl4WKCxmmji9vXPQsZP2wJv2ckBjCuLVcNABZuZ4l8koPUpuJUFTm/2oaACzczwy90nXFquGgAs3M8MvdJ1xarhoALNzPDL3SdcWq4aACzczwy90nXFquGgAs3M8MvdJ1xarhoALNzPDL3SdcWq4aACzczwy90nXFquGgAs3M8MvccAA/v6Td4AAAAIbAAAAAGHjjxfUiAQWAejXZaQAAAAAZNwFZgAJSoXvCwtsP69Vko2HMe+1mXO1x63zKmneOlo6D9hNvtJQUqWq/ojcfcbSUmLNkTPftfHOGpGxnG5SpkAbHYZnxLSlXVF7i7jj5OIW+iv4Udbfu9BzswbI9oFbJ4t0MHCbkNii1OPOic6bYlM8qLG0z7+LbPAzlh17ffvbykc69/pGuaO98ugRrUhuD7212S3bWwupZBgb5MaA37vQbFg/E+NmZHw9lZPxGxPwCHGftowhFNWhWFa9lUFEAHYap4hHMrRv8vD0rxZfWisHHfHpOqr7bwyPd5LGLEeHR4h2P+LqEXSiqIlP95XVaQYmE6+xa8oOVGYTn3xOQFfam8RpThBY3tY6Do+rKQE29wNBv7o/WCZ/4lIPWeaOICak+zfddn3a2aSQ2dpmYfqJIjvT9gcLaQzxLYGik//z9VZsCO/7YQeLNsnpyTYQuMfqG2iMClVcNaxaaqVaT0KcrmmwoZof0jijPR/o2Z/8KzmYJJ3nbUoMTJOtO7o+V3uMJq9ObxznMe3rG6NtGSAhlc77S7G+anJLoT6xGfiTBLVorukfFyRbWpIfg1D/0DbVrQppWw0HPvFNf1/Lg8hRzeem0B9A2XSA+EiYKjX4250e6/rjyk7OdQ/AU3NUoXPq3zWWSJof57QBmhrOW8dtBbq2fi4jDNba/BQYusAVpT41BijJ935nZL+GuGJyJs6lgLGOzd90eCRDMF/qYBFeYIO4SdIYEuogs9sv0xmsiUF1bmAhhEVQDXXCBpFrdNV5oqOmTQn+FBh2OLDYNfgALc9WhYMFZKggzt+EDkklSgzLoobzfgWv7FIayE+oqTRbU0W3RShTvqcxNYhyihsObLx0uPgwHBeSjLh/nZhhWmkrNWggQeYd+ImRlGf/NZSttw8BbGGC1SeOdln/saWWtIRbGIg09cEiGnB1FDodgJ17nS9iCtACKQEmX9i92i+u++yXvWgKyLkXJvhinZZsG64WnLCMB/LmOL5BI1l7IzzF475oZOnFSdf1UtK3lfSPjWtFbM1kHm572GhFvSsHDyO0Wtwqn/09J1qBlQy9atzwmzOhCUhAeSCBMYn4v9N3YPAXArS9CLAHxBeKbRQ8AWSs03oXhcGjoo7armfzMZOXycM9QBVBIHRlWoYc/XArtnPqVBBQR8o/hY3gO2X9WkaruQQ1gdkT2lmCg6YQ809xBrxAP4f/m7ioOlOP5nRnE2jCqkybmYZyYErOwqLm0iOx6sTQSJmX9xlZ2DUKw6n/ip69bllc37J0AoxjECfj+RDUpPJptB+ec8wBRx4DyJkO8gUUMAPkbBDF6IsWNuc3Zisr6CkMmTbDEbBHE7LvFLqTXYbzRShU9+eNEEvHkjcWOSKGgBbF8ASz8EZBO9z4Ywi4dmPRrVMQQNtyjIivDW8ykZ8RIOsKjLFvsSU+iACbnkC+upTfMSXmqbYAaZV+LzTK454kHXspxTCEyt+IOw12R6cl8QdBsxEynzCrZrU967UC2DV/DGJzh4i+PaIC1+OT5krBDgVmf21mDn3dcY2Mbk5DEhLPVYS//U5cQBZlw7ABGRpia+XOUgLhsX0JyKOX8fczAsQITttMZ8P0jx6r6rg6D3t+WLKJEepvwGX6gZ6axBjGPOlXxDYKIGmvxhpxrqSXpmg/tsanogOxG5OL71JpmOr6sSU+5jjTkqRFM9poz2BcvYtJRp8laapwOT/1wScQUDqrkXX+chqfQY7VB7oz/zisve0BbJANNDpueHLha16MfUP+KG/muJwedz7XlzWH/5VihwlnVDImUmvMP+3dLFvbsWeMZm8UVBeBNvMZdJs3KSe29bUbxynho9i+Xj3DaVRZ2CDe+PSPGKcZ+Vbfm3gnPDwcIEksWsXQf3KGIM5QjxIN2m7SCcqM9iixl8Lgj9p355snU0I099pmHe2vPQLMIehNqOmr+mpK1zYsyPM60kBFJ4NzRy0wlHwVnSGDHaJ6Xn0h+x4UraD/MogJ8AGwUDu45vitD3DxViv5ZT5Jl6yeXTktcwf21lSDsVsNgP0lFu3w7HDlsEmdOGnEIS0Im9DcU9TRuRq1oT26t/yqGCfRT4nQRLTqwIPc9gDhvUl4Zxjbg5VrrBuV2v9hjBkly13qPYmV9sLTRcJso8oFPaaOwVPL6JowGhGWLXq8+nTlGSDGbwfUneeht8MTPAv3ZEoUNrliOSQy6cSJWH+YoUBgxIctRzbUtONRoJLphlt2hmuYSb7MqPpptloLPxo1DT222zHXMLQ2//TnI/v1ub4xTWOFp8mRj6rjtlHItOjPjZ9n1Vk8xXsmLzgL7/rNXxFwyEnox8g88xKpc6rds2s3793nlZHlA4E20vnpoicsfXh1b94UIG9JbjpwVlS+AcAAAAAACBtXfbVzaK6wCab29mANKwANmzuNPpZ8DJBXLcFY6CMZkVyTHQAAAAAAAAAA"};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M3.S10.T10.C46.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Square Of Sum Tiles
// KEY: square_of_sum_tiles
// PICS: hero_squaresum

/* NCERT Ganita Prakash Grade 8 ch 6 (identities): (a + b)^2 = a^2 + 2ab + b^2.
   Learning object: one square, cut on BOTH edges at the same mark, falls into four tiles. The child drags the cut, types what each tile covers,
   taps the two twin rectangles, switches on the a^2 + b^2 version and reads the striped band it leaves bare. */
Object.assign(STR, {
  title: ["Square Of Sum Tiles", "योग के वर्ग की टाइलें", "સરવાળાના વર્ગની ટાઇલ"],
  blurb: ["Cut a square. Count its four tiles. Find the missing area.", "वर्ग काटो। उसकी चार टाइलें गिनो। छूटा क्षेत्रफल ढूँढो।", "ચોરસ કાપો. તેની ચાર ટાઇલ ગણો. ખૂટતું ક્ષેત્રફળ શોધો."],
  finishTitle: ["You found 2ab inside (a+b)²", "तुमने (a+b)² में 2ab ढूँढ लिया", "તમે (a+b)² માં 2ab શોધી લીધું"],
  /* the task card of each step */
  tCut: ["Drag the cut so the square is {a} + {b}.", "कट को ऐसे खींचो कि वर्ग {a} + {b} बने।", "કાપને એવો ખેંચો કે ચોરસ {a} + {b} બને."],
  tMid: ["Drag the cut to the middle of the side.", "कट को भुजा के बीचों-बीच खींचो।", "કાપને બાજુની બરાબર વચ્ચે ખેંચો."],
  tEdge: ["Drag the cut to the end, so that b = 0.", "कट को सिरे तक खींचो, ताकि b = 0 हो।", "કાપને છેડા સુધી ખેંચો, જેથી b = 0 થાય."],
  tArea: ["Type the area of each tile. Then press Check.", "हर टाइल का क्षेत्रफल लिखो। फिर जाँचें दबाओ।", "દરેક ટાઇલનું ક્ષેત્રફળ લખો. પછી તપાસો દબાવો."],
  tTwins: ["Tap the two tiles that are always the same size.", "वे दो टाइलें दबाओ जो हमेशा बराबर होती हैं।", "જે બે ટાઇલ હંમેશા સરખી હોય તે ટેપ કરો."],
  tNum: ["Type the total area of the two rectangle tiles.", "दोनों आयत टाइलों का कुल क्षेत्रफल लिखो।", "બંને લંબચોરસ ટાઇલનું કુલ ક્ષેત્રફળ લખો."],
  tOverlay: ["Switch on the a² + b² version. See what it leaves bare.", "a² + b² वाला रूप चालू करो। देखो क्या खाली रहता है।", "a² + b² વાળું રૂપ ચાલુ કરો. જુઓ શું ખાલી રહે છે."],
  tOrder: ["Tap the squares: least bare area first, most last.", "वर्ग दबाओ: पहले सबसे कम खाली क्षेत्रफल, अंत में सबसे ज़्यादा।", "ચોરસ ટેપ કરો: પહેલાં સૌથી ઓછું ખાલી ક્ષેત્રફળ, છેલ્લે સૌથી વધુ."],
  q1: ["Which line gives the area of the whole square?", "कौन-सी पंक्ति पूरे वर्ग का क्षेत्रफल देती है?", "કઈ લીટી આખા ચોરસનું ક્ષેત્રફળ આપે છે?"],
  q3: ["How much area does a² + b² leave bare?", "a² + b² कितना क्षेत्रफल खाली छोड़ता है?", "a² + b² કેટલું ક્ષેત્રફળ ખાલી છોડે છે?"],
  q4: ["Now b is 0. What is the area of the whole square?", "अब b = 0 है। पूरे वर्ग का क्षेत्रफल क्या है?", "હવે b = 0 છે. આખા ચોરસનું ક્ષેત્રફળ શું છે?"],
  q5: ["What part of the square does a² + b² cover?", "a² + b² वर्ग का कितना भाग ढकता है?", "a² + b² ચોરસનો કેટલો ભાગ ઢાંકે છે?"],
  q6: ["When is (a+b)² the same as a² + b²?", "(a+b)² और a² + b² कब एक-से होते हैं?", "(a+b)² અને a² + b² ક્યારે સરખા થાય?"],
  oHalf: ["Half", "आधा भाग", "અડધો ભાગ"], oQuarter: ["A quarter", "चौथाई भाग", "ચોથો ભાગ"], o3q: ["Three quarters", "तीन-चौथाई भाग", "પોણો ભાગ"],
  o6a: ["Only if a or b is 0", "सिर्फ़ a या b = 0 पर", "ફક્ત a કે b = 0 પર"], o6b: ["Always", "हमेशा", "હંમેશા"], o6c: ["Never", "कभी नहीं", "ક્યારેય નહીં"],
  /* the message pill when a step opens */
  sayCut: ["Drag the purple dot along the top edge.", "ऊपर के किनारे पर बैंगनी बिंदु खींचो।", "ઉપરની ધાર પર જાંબલી બિંદુ ખેંચો."],
  sayArea: ["Tap a tile, then type its area.", "टाइल दबाओ, फिर उसका क्षेत्रफल लिखो।", "ટાઇલ ટેપ કરો, પછી તેનું ક્ષેત્રફળ લખો."],
  sayTwins: ["Tap two tiles of the same size.", "बराबर आकार की दो टाइलें दबाओ।", "સરખા માપની બે ટાઇલ ટેપ કરો."],
  sayNum: ["Type the total on the keypad.", "कीपैड से कुल क्षेत्रफल लिखो।", "કીપેડથી કુલ ક્ષેત્રફળ લખો."],
  sayOverlay: ["Press the switch. Read what is covered.", "स्विच दबाओ। देखो क्या ढका है।", "સ્વિચ દબાવો. જુઓ શું ઢંકાયું છે."],
  sayEdge: ["Drag the dot to one end of the side.", "बिंदु को भुजा के एक सिरे तक खींचो।", "બિંદુને બાજુના એક છેડા સુધી ખેંચો."],
  sayOrder: ["Tap the squares one by one, in order.", "वर्गों को क्रम से एक-एक दबाओ।", "ચોરસને ક્રમથી એક-એક ટેપ કરો."],
  sayPick: ["Look at the picture. Pick an answer.", "आकृति देखो। उत्तर चुनो।", "આકૃતિ જુઓ. જવાબ પસંદ કરો."],
  /* board words */
  pA: ["a = {v}", "a = {v}", "a = {v}"], pB: ["b = {v}", "b = {v}", "b = {v}"],
  pSide: ["Side = {v}", "भुजा = {v}", "બાજુ = {v}"],
  lSq: ["Square: {n} × {n} = {t}", "वर्ग: {n} × {n} = {t}", "ચોરસ: {n} × {n} = {t}"],
  lCov: ["Covered: {c} of {t}", "ढका: {t} में से {c}", "ઢંકાયેલ: {t} માંથી {c}"],
  lStripes: ["Stripes: left bare", "धारियाँ: खाली भाग", "પટ્ટા: ખાલી ભાગ"],
  ovOn: ["Show a² + b²", "a² + b² दिखाओ", "a² + b² બતાવો"], ovOff: ["Hide a² + b²", "a² + b² छिपाओ", "a² + b² છુપાવો"],
  lTl: ["Tiles: {l} = {t}", "टाइलें: {l} = {t}", "ટાઇલ: {l} = {t}"],
  lPicked: ["Picked: {n} of 2", "चुनी: 2 में से {n}", "પસંદ: 2 માંથી {n}"],
  lTapped: ["Tapped: {n} of 4", "दबाए: 4 में से {n}", "ટેપ: 4 માંથી {n}"],
  lWhole: ["Whole square", "पूरा वर्ग", "આખો ચોરસ"], lShort: ["Short version", "छोटा रूप", "ટૂંકું રૂપ"], lBare: ["Left bare", "खाली रहा", "ખાલી રહ્યું"],
  remind: ["ab + ab = 2ab", "ab + ab = 2ab", "ab + ab = 2ab"],
  clear: ["Clear", "साफ़ करो", "સાફ કરો"],
  /* right */
  rCut: ["Cut made: {a} + {b} = {n}.", "कट लग गया: {a} + {b} = {n}।", "કાપ થઈ ગયો: {a} + {b} = {n}."],
  rArea: ["All four tile areas are right!", "चारों टाइलों के क्षेत्रफल सही हैं!", "ચારેય ટાઇલનાં ક્ષેત્રફળ સાચાં છે!"],
  rTw: ["Yes! These two tiles are twins.", "सही! ये दोनों टाइलें जुड़वाँ हैं।", "સાચું! આ બંને ટાઇલ જોડિયાં છે."],
  rNum: ["Yes! Two rectangles: 2 × {ab} = {v}.", "सही! दो आयत: 2 × {ab} = {v}।", "સાચું! બે લંબચોરસ: 2 × {ab} = {v}."],
  rOv: ["The stripes are what a² + b² misses.", "धारियाँ वही हैं जो a² + b² छोड़ता है।", "પટ્ટા એ છે જે a² + b² છોડી દે છે."],
  rEdge: ["b is 0. Three tiles are empty now.", "b = 0 है। तीन टाइलें अब खाली हैं।", "b = 0 છે. ત્રણ ટાઇલ હવે ખાલી છે."],
  rOrd: ["Right order: least bare to most.", "सही क्रम: कम खाली से ज़्यादा खाली।", "સાચો ક્રમ: ઓછા ખાલીથી વધુ ખાલી."],
  r1: ["All four tiles count. Both rectangles!", "चारों टाइलें गिनी जाती हैं। दोनों आयत भी!", "ચારેય ટાઇલ ગણાય છે. બંને લંબચોરસ પણ!"],
  r3: ["Right! Bare: {d} = 2 × {a} × {b}.", "सही! खाली: {d} = 2 × {a} × {b}।", "સાચું! ખાલી: {d} = 2 × {a} × {b}."],
  r4: ["Right! Only the {a} × {a} tile counts.", "सही! सिर्फ़ {a} × {a} टाइल गिनी जाती है।", "સાચું! ફક્ત {a} × {a} ટાઇલ ગણાય છે."],
  r5: ["Right! It covers exactly half.", "सही! यह ठीक आधा ढकता है।", "સાચું! તે બરાબર અડધું ઢાંકે છે."],
  r6: ["Right! 2ab is 0 only if a or b is 0.", "सही! 2ab तभी 0 है जब a या b शून्य हो।", "સાચું! 2ab ફક્ત a કે b શૂન્ય હોય ત્યારે 0."],
  /* miss */
  mCut: ["That is {a} + {b}. Need {ta} + {tb}.", "यह {a} + {b} है। चाहिए {ta} + {tb}।", "આ {a} + {b} છે. જોઈએ {ta} + {tb}."],
  mArea: ["Check the lit tiles: length × width.", "चमकती टाइलें देखो: लंबाई × चौड़ाई।", "ચમકતી ટાઇલ જુઓ: લંબાઈ × પહોળાઈ."],
  mTw: ["Those two tiles are not the same size.", "ये दो टाइलें बराबर नहीं हैं।", "આ બે ટાઇલ સરખી નથી."],
  mNum: ["One rectangle is {ab}. How many are there?", "एक आयत {ab} का है। कितने आयत हैं?", "એક લંબચોરસ {ab} નો છે. કેટલા છે?"],
  mOv: ["Press the switch first.", "पहले स्विच दबाओ।", "પહેલાં સ્વિચ દબાવો."],
  mOrd: ["Compare the stripes again.", "धारियों की फिर तुलना करो।", "પટ્ટાની ફરી સરખામણી કરો."],
  m1: ["Count every tile in the picture.", "आकृति की हर टाइल गिनो।", "આકૃતિની દરેક ટાઇલ ગણો."],
  m3: ["Take the covered part from the whole.", "पूरे में से ढका भाग घटाओ।", "આખામાંથી ઢંકાયેલ ભાગ બાદ કરો."],
  m4: ["Count the tiles that still have area.", "क्षेत्रफल वाली टाइलें गिनो।", "ક્ષેત્રફળ વાળી ટાઇલ ગણો."],
  m5: ["Compare {c} with the whole {t}.", "{c} की तुलना पूरे {t} से करो।", "{c} ની સરખામણી આખા {t} સાથે કરો."],
  m6: ["Look at the stripes: they are 2ab.", "धारियाँ देखो: ये 2ab हैं।", "પટ્ટા જુઓ: તે 2ab છે."],
  /* answer shown after two misses */
  aCut: ["The cut goes at {a}: {a} + {b}.", "कट {a} पर है: {a} + {b}।", "કાપ {a} પર છે: {a} + {b}."],
  aArea: ["The areas are {l}.", "क्षेत्रफल {l} हैं।", "ક્ષેત્રફળ {l} છે."],
  aTw: ["The two rectangles are twins.", "दोनों आयत जुड़वाँ हैं।", "બંને લંબચોરસ જોડિયાં છે."],
  aNum: ["Two rectangles: 2 × {ab} = {v}.", "दो आयत: 2 × {ab} = {v}।", "બે લંબચોરસ: 2 × {ab} = {v}."],
  aOrd: ["Bare areas: {l}.", "खाली क्षेत्रफल: {l}।", "ખાલી ક્ષેત્રફળ: {l}."],
  a1: ["The whole area is {e}.", "पूरा क्षेत्रफल {e} है।", "આખું ક્ષેત્રફળ {e} છે."],
  a3: ["The bare part is {d}.", "खाली भाग {d} है।", "ખાલી ભાગ {d} છે."],
  a4: ["The area is {t}.", "क्षेत्रफल {t} है।", "ક્ષેત્રફળ {t} છે."],
  a5: ["{c} of {t} is exactly half.", "{t} में से {c} ठीक आधा है।", "{t} માંથી {c} બરાબર અડધું છે."],
  a6: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: three rungs each */
  hCut1: ["Grab the purple dot on the top edge.", "ऊपर के किनारे का बैंगनी बिंदु पकड़ो।", "ઉપરની ધારનો જાંબલી બિંદુ પકડો."],
  hCut2: ["The left edge is cut at the same place.", "बाएँ किनारे पर भी उसी जगह कट लगता है।", "ડાબી ધારે પણ એ જ જગ્યાએ કાપ લાગે છે."],
  hCut3: ["Slide it until the first part reads {a}.", "इसे तब तक खिसकाओ जब तक पहला भाग {a} हो।", "પહેલો ભાગ {a} થાય ત્યાં સુધી ખસેડો."],
  hMid3: ["Both parts must read the same number.", "दोनों भाग एक ही संख्या दिखाएँ।", "બંને ભાગ એક જ સંખ્યા બતાવે."],
  hAr1: ["Each tile is a rectangle. Find its sides.", "हर टाइल आयत है। उसकी भुजाएँ देखो।", "દરેક ટાઇલ લંબચોરસ છે. તેની બાજુઓ જુઓ."],
  hAr2: ["Area is length times width.", "क्षेत्रफल = लंबाई × चौड़ाई।", "ક્ષેત્રફળ = લંબાઈ × પહોળાઈ."],
  hAr3: ["Start with the {a} × {a} tile.", "{a} × {a} वाली टाइल से शुरू करो।", "{a} × {a} વાળી ટાઇલથી શરૂ કરો."],
  hTw1: ["Look at the sides of each tile.", "हर टाइल की भुजाएँ देखो।", "દરેક ટાઇલની બાજુઓ જુઓ."],
  hTw2: ["Look at the tiles on opposite corners.", "आमने-सामने के कोनों की टाइलें देखो।", "સામસામેના ખૂણાની ટાઇલ જુઓ."],
  hTw3: ["Find the tiles with sides {a} and {b}.", "{a} और {b} भुजा वाली टाइलें ढूँढो।", "{a} અને {b} બાજુવાળી ટાઇલ શોધો."],
  hNm1: ["Find one rectangle's area first.", "पहले एक आयत का क्षेत्रफल निकालो।", "પહેલાં એક લંબચોરસનું ક્ષેત્રફળ કાઢો."],
  hNm2: ["How many rectangle tiles are there?", "आयत वाली कितनी टाइलें हैं?", "લંબચોરસ ટાઇલ કેટલી છે?"],
  hNm3: ["Work out {a} × {b}, then take it twice.", "{a} × {b} निकालो, फिर उसे दो बार लो।", "{a} × {b} કાઢો, પછી બે વાર લો."],
  hOv1: ["Look for the switch on the right.", "दाईं ओर स्विच ढूँढो।", "જમણી બાજુ સ્વિચ શોધો."],
  hOv2: ["Stripes show what a² + b² misses.", "धारियाँ वह भाग हैं जो छूट जाता है।", "પટ્ટા એ ભાગ છે જે છૂટી જાય છે."],
  hOv3: ["Press the switch, then read the numbers.", "स्विच दबाओ, फिर संख्याएँ पढ़ो।", "સ્વિચ દબાવો, પછી સંખ્યાઓ વાંચો."],
  hEd1: ["Look at the b reading in the panel.", "पैनल में b का मान देखो।", "પેનલમાં b ની કિંમત જુઓ."],
  hEd2: ["Slide the dot all the way to one end.", "बिंदु को पूरा एक सिरे तक खिसकाओ।", "બિંદુને પૂરેપૂરું એક છેડા સુધી ખસેડો."],
  hEd3: ["Slide it right until b reads 0.", "इसे दाईं ओर खिसकाओ जब तक b = 0 न हो।", "b = 0 થાય ત્યાં સુધી જમણે ખસેડો."],
  hOr1: ["Compare the striped parts in each square.", "हर वर्ग के धारीदार भाग की तुलना करो।", "દરેક ચોરસના પટ્ટાવાળા ભાગની સરખામણી કરો."],
  hOr2: ["The squares are equal. Compare stripes.", "वर्ग बराबर हैं। धारियाँ मिलाओ।", "ચોરસ સરખા છે. પટ્ટા સરખાવો."],
  hOr3: ["Tap the one with least stripes first.", "सबसे कम धारियों वाला पहले दबाओ।", "સૌથી ઓછા પટ્ટાવાળો પહેલાં ટેપ કરો."],
  h11: ["Look at all four tiles in the picture.", "आकृति की चारों टाइलें देखो।", "આકૃતિની ચારેય ટાઇલ જુઓ."],
  h12: ["The total adds every tile's area.", "कुल क्षेत्रफल में हर टाइल जुड़ती है।", "કુલ ક્ષેત્રફળમાં દરેક ટાઇલ ઉમેરાય છે."],
  h13: ["Do not forget the second rectangle.", "दूसरा आयत मत भूलो।", "બીજો લંબચોરસ ભૂલશો નહીં."],
  h31: ["The stripes show what is left bare.", "धारियाँ खाली बचा भाग दिखाती हैं।", "પટ્ટા ખાલી રહેલો ભાગ બતાવે છે."],
  h32: ["Whole square minus the covered part.", "पूरा वर्ग घटा ढका भाग।", "આખો ચોરસ બાદ ઢંકાયેલ ભાગ."],
  h33: ["Work out {t} − {c}.", "{t} − {c} निकालो।", "{t} − {c} કાઢો."],
  h41: ["Two rectangle tiles have no area now.", "दोनों आयत टाइलों में अब क्षेत्रफल नहीं।", "બંને લંબચોરસ ટાઇલમાં હવે ક્ષેત્રફળ નથી."],
  h42: ["Find the area of each tile.", "हर टाइल का क्षेत्रफल निकालो।", "દરેક ટાઇલનું ક્ષેત્રફળ શોધો."],
  h43: ["Add the four areas together.", "चारों क्षेत्रफल जोड़ो।", "ચારેય ક્ષેત્રફળ ઉમેરો."],
  h51: ["Compare the covered part with the whole.", "ढके भाग की तुलना पूरे से करो।", "ઢંકાયેલ ભાગની આખા સાથે સરખામણી કરો."],
  h52: ["Covered {c} of {t} squares.", "{t} में से {c} वर्ग ढके हैं।", "{t} માંથી {c} ચોરસ ઢંકાયેલ છે."],
  h53: ["Double {c}. Is it the whole {t}?", "{c} को दुगुना करो। क्या यह पूरा {t} है?", "{c} ને બમણું કરો. શું તે આખું {t} છે?"],
  h61: ["The stripes are the two ab tiles: 2ab.", "धारियाँ दो ab टाइलें हैं: 2ab।", "પટ્ટા બે ab ટાઇલ છે: 2ab."],
  h62: ["When can 2ab be zero?", "2ab कब शून्य हो सकता है?", "2ab ક્યારે શૂન્ય હોઈ શકે?"],
  h63: ["Try a = 0 in your head. What is left?", "मन में a = 0 रखकर देखो। क्या बचता है?", "મનમાં a = 0 રાખી જુઓ. શું બચે છે?"],
  /* working card */
  wMid: ["The middle is doubled: two equal rectangles.", "बीच का पद दुगुना है: दो बराबर आयत।", "વચ્ચેનું પદ બમણું છે: બે સરખા લંબચોરસ."],
  wShort: ["a² + b² is short by 2ab.", "a² + b² में 2ab कम है।", "a² + b² માં 2ab ઓછું છે."],
  wZero: ["They agree only if a or b is 0.", "ये तभी बराबर हैं जब a या b शून्य हो।", "તે ત્યારે જ સરખા છે જ્યારે a કે b શૂન્ય હોય."]
});

var RR = [
  { steps: ["cut", "area", "pick"], a: 3, b: 4, a0: 1, pk: "tot", pos: 2 },
  { steps: ["cut", "twins", "num"], a: 5, b: 3, a0: 2 },
  { steps: ["cut", "overlay", "pick"], a: 8, b: 3, a0: 4, pk: "miss", pos: 1 },
  { steps: ["edge", "pick"], a: 6, b: 0, a0: 3, pk: "zero", pos: 0 },
  { steps: ["cut", "overlay", "pick"], a: 7, b: 7, a0: 3, mid: true, pk: "half", pos: 1 },
  { steps: ["order", "pick"], a: 5, b: 6, pk: "agree", pos: 2, sq: [[3, 8], [5, 6], [2, 9], [4, 7]] }
];
var PQ = { tot: "q1", miss: "q3", zero: "q4", half: "q5", agree: "q6" };
var COL = { sq: "#BFD6EE", sqEdge: C.accent, sqPale: "#E3ECF6", rc: "#FFC9A8", rcEdge: C.hem, rcPale: "#FFEBDD" };
/* until the child has found the twin rectangles, every tile has its OWN colour: a shared colour would give the twins away */
var OWN = [["#BFD6EE", C.accent, "#E3ECF6"], ["#CDEBC5", "#3E8E4A", "#EAF6E6"], ["#F8D0E0", "#C2477A", "#FCEAF1"], ["#E3D5F5", "#7A55C2", "#F2ECFA"]];
var GM = null;

function nOf(r) { return r.a + r.b; }
function aNow(r, w) { return (r.steps[0] === "cut" || r.steps[0] === "edge") ? w.a : r.a; }
function tileAreas(a, b) { return [a * a, a * b, a * b, b * b]; }
function missOf(p) { return 2 * p[0] * p[1]; }
function ordTruth(r) { var ix = r.sq.map(function (p, i) { return i; }); return ix.sort(function (x, y) { return missOf(r.sq[x]) - missOf(r.sq[y]); }); }
function twinsKnown() { return S.i > 1 || (S.i === 1 && (S.si >= 2 || S.closed)); }   /* round 2 asks for the twins at step 2 */
function remindOn() { return S.i > 2 || (S.i >= 1 && S.closed); }   /* "ab + ab = 2ab" is the answer of round 2 and helps round 3: it shows once each of those is answered */
function tc(t) { var o = twinsKnown() ? (t.k === "rc" ? [COL.rc, COL.rcEdge, COL.rcPale] : [COL.sq, COL.sqEdge, COL.sqPale]) : OWN[t.i]; return { fill: o[0], edge: o[1], pale: o[2] }; }
function nFields(id) { return id === "area" ? 4 : 1; }

/* ---- geometry: the big square fills the board's height; the controls sit in a rail of width `rail` beside it, the pair centred ---- */
function geom(bw, bh, r, w, rail) {
  var n = nOf(r), a = aNow(r, w), LB = 56, GP = 56, top = 86;
  var S0 = Math.floor(Math.max(260, Math.min(bh - top - 44, bw - 88 - LB - GP - rail)));
  var x0 = Math.max(44, (bw - (LB + S0 + GP + rail)) / 2);
  GM = { n: n, a: a, b: n - a, S: S0, u: S0 / n, sx: x0 + LB, sy: top, gap: 0, rx: x0 + LB + S0 + GP };
  return GM;
}
function tilesOf(G, gap) {   /* 0 = a×a (top left), 1 = a×b (top right), 2 = b×a (bottom left), 3 = b×b (bottom right); hh × ww = rows × columns */
  var h = gap / 2, A = G.a * G.u, B = G.b * G.u, a = G.a, b = G.b;
  return [
    { i: 0, k: "sq", x: G.sx - h, y: G.sy - h, w: A, h: A, hh: a, ww: a, ar: a * a },
    { i: 1, k: "rc", x: G.sx + A + h, y: G.sy - h, w: B, h: A, hh: a, ww: b, ar: a * b },
    { i: 2, k: "rc", x: G.sx - h, y: G.sy + A + h, w: A, h: B, hh: b, ww: a, ar: a * b },
    { i: 3, k: "sq", x: G.sx + A + h, y: G.sy + A + h, w: B, h: B, hh: b, ww: b, ar: b * b }
  ];
}
function tileAt(x, y) {
  var T4 = tilesOf(GM, GM.gap), i;
  for (i = 0; i < 4; i++) { var t = T4[i]; if (t.w > 1 && t.h > 1 && x >= t.x && x <= t.x + t.w && y >= t.y && y <= t.y + t.h) return i; }
  return -1;
}
function hatchRect(g, x, y, w, h, gap, col, sw) {   /* 45-degree stripes, clipped to the rectangle exactly */
  var d = "", c;
  for (c = x - h; c < x + w; c += gap) {
    var t0 = Math.max(0, (x - c) / h), t1 = Math.min(1, (x + w - c) / h);
    if (t1 > t0) d += "M" + (c + t0 * h).toFixed(1) + " " + (y + h - t0 * h).toFixed(1) + "L" + (c + t1 * h).toFixed(1) + " " + (y + h - t1 * h).toFixed(1);
  }
  if (d) el("path", { d: d, stroke: col, "stroke-width": sw || 4, fill: "none", opacity: 0.85, "pointer-events": "none" }, g);
}
function drawTiles(g, G, o) {   /* o: gap, ov (a²+b² only: the rectangles are left bare), grid, dims, vals[], letters[], typed[] (the child's numbers), lit[], sel, pick[] */
  o = o || {}; G.gap = o.gap || 0; g = grp(g, { "data-fig": "square" }); var T4 = tilesOf(G, G.gap), i, t;
  for (i = 0; i < 4; i++) {
    t = T4[i]; var cc = tc(t);
    if (t.w < 1 || t.h < 1) { if (t.w + t.h > 1) gline(g, [t.x, t.y], [t.x + t.w, t.y + t.h], cc.edge, 5, "10 10"); continue; }   /* a tile with no area: an empty outline */
    var bare = o.ov && t.k === "rc";
    el("rect", { x: t.x, y: t.y, width: t.w, height: t.h, fill: bare ? "#fff" : cc.fill, stroke: cc.edge, "stroke-width": 4, "stroke-dasharray": bare ? "12 8" : null }, g);
    if (bare) hatchRect(g, t.x, t.y, t.w, t.h, 16, cc.edge, 4);
  }
  if (o.grid && G.u >= 22 && !G.gap) {
    var gg = "", k;
    for (k = 1; k < G.n; k++) gg += "M" + (G.sx + k * G.u).toFixed(1) + " " + G.sy + "v" + G.S + "M" + G.sx + " " + (G.sy + k * G.u).toFixed(1) + "h" + G.S;
    el("path", { d: gg, stroke: "#1D2330", "stroke-opacity": 0.16, "stroke-width": 1.5, fill: "none", "pointer-events": "none" }, g);
  }
  for (i = 0; i < 4; i++) {
    t = T4[i]; if (t.w < 1 || t.h < 1) continue;
    var dm = t.hh + " × " + t.ww, cx = t.x + t.w / 2, cy = t.y + t.h / 2;
    if (o.typed) {   /* the tile is the answer box: what it multiplies, and under it the number the child typed */
      var v = o.typed[i], vt;
      if (t.h >= 150) {
        txt(g, dm, cx, cy - 28, { anchor: "middle", size: "label", fill: C.ink, maxw: t.w - 14, sizes: ["label", "micro"] });
        vt = txt(g, v === "" ? "?" : v, cx, cy + 52, { anchor: "middle", size: "xl", fill: v === "" ? C.inkSoft : C.accentDark });
      } else vt = txt(g, dm + " = " + (v === "" ? "?" : v), cx, cy + 11, { anchor: "middle", size: "label", fill: C.ink, maxw: t.w - 14, sizes: ["label", "micro"] });
      if (v !== "") vt.setAttribute("data-own", "");
    } else {
      var lab = o.vals ? o.vals[i] : o.letters ? o.letters[i] : o.dims ? dm : null;
      if (lab != null && lab !== "" && t.h >= 44 && measure(lab, T.micro) <= t.w - 14) txt(g, lab, cx, cy + 11, { anchor: "middle", size: "label", fill: C.ink, maxw: t.w - 14, sizes: ["label", "micro"] });
    }
    if (o.lit && o.lit.indexOf(i) >= 0) el("rect", { x: t.x - 4, y: t.y - 4, width: t.w + 8, height: t.h + 8, fill: "none", stroke: C.star, "stroke-width": 9, rx: 4, "pointer-events": "none" }, g);
    if (o.sel === i || (o.pick && o.pick.indexOf(i) >= 0)) {
      el("rect", { x: t.x, y: t.y, width: t.w, height: t.h, fill: C.purple, "fill-opacity": o.pick ? 0.2 : 0.1, stroke: C.purple, "stroke-width": 8, "pointer-events": "none" }, g);
    }
  }
  return T4;
}
function partLabels(g, G, gap, letters) {   /* the two parts of the side, over the top edge and beside the left edge */
  [[0, G.a], [G.a, G.n]].forEach(function (p, k) {
    if (p[1] === p[0]) return;   /* a part of 0 has no width to label */
    var mid = (p[0] + p[1]) / 2 * G.u + (k ? gap / 2 : -gap / 2), s = letters ? (k ? "b" : "a") : String(p[1] - p[0]);
    txt(g, s, G.sx + mid, G.sy - 30, { anchor: "middle", size: "micro", fill: C.accentDark });
    txt(g, s, G.sx - 18 - gap / 2, G.sy + mid + 11, { anchor: "end", size: "micro", fill: C.accentDark });
  });
}
function cutMarks(g, G) {   /* the cut runs down from the top edge and across from the left edge at the same mark */
  var x1 = G.sx + G.a * G.u, y1 = G.sy + G.a * G.u;
  gline(g, [x1, G.sy - 8], [x1, G.sy + G.S], C.purple, 5, "14 10");
  gline(g, [G.sx - 8, y1], [G.sx + G.S, y1], C.purple, 5, "14 10");
  el("circle", { cx: G.sx, cy: y1, r: 16, fill: C.purple, stroke: "#fff", "stroke-width": 4, "pointer-events": "none" }, g);
}
function grabHandle(g, G, live) {   /* the grab target on the top edge: drawn LAST */
  var x = G.sx + G.a * G.u, y = G.sy - 2, h = grp(g, live ? { "data-drag": "h" } : { "pointer-events": "none" });
  el("circle", { cx: x, cy: y, r: 46, fill: "transparent" }, h);
  el("circle", { cx: x, cy: y, r: 25, fill: C.purple, stroke: "#fff", "stroke-width": 4 }, h);
  el("path", { d: "M" + (x - 17) + " " + y + " l9 -9 v18 z M" + (x + 17) + " " + y + " l-9 -9 v18 z", fill: "#fff" }, h);
}
function tileChips(g, x, y, G, cw, withArea) {   /* one readout chip per tile, in a column: "3 × 4", and "= 12" only when the area is not what is being asked */
  var T4 = tilesOf(G, 0), i;
  for (i = 0; i < 4; i++) {
    var t = T4[i], cc = tc(t);
    pill2(g, x, y + i * 70, cw, 56, t.hh + " × " + t.ww + (withArea ? " = " + t.ar : ""), { size: "micro", fill: cc.pale, stroke: cc.edge });
  }
}
function reminder(g, bw) {   /* the corner reminder: the two ab tiles, once round 2 has found them */
  var x = bw - 44 - 360, y = 34;
  el("rect", { x: x, y: y, width: 360, height: 56, rx: 28, fill: COL.rcPale, stroke: COL.rcEdge, "stroke-width": 3 }, g);
  el("rect", { x: x + 20, y: y + 17, width: 30, height: 22, rx: 3, fill: COL.rc, stroke: COL.rcEdge, "stroke-width": 3 }, g);
  el("rect", { x: x + 58, y: y + 17, width: 30, height: 22, rx: 3, fill: COL.rc, stroke: COL.rcEdge, "stroke-width": 3 }, g);
  txt(g, tr("remind"), x + 106, y + 28 + T.micro * 0.35, { size: "micro", fill: C.ink, maxw: 236, sizes: ["micro"] });
}

/* ---- the pieces of the machine ---- */
function setA(r, w, v) {
  v = clampN(v, 0, nOf(r)); if (v !== w.a) { w.a = v; sfx.tick(); } w.moved = true;
}
function keyIn(c) {
  var w = S.w, id = stepId(), i = w.sel, f = w.f[i];
  if (i >= nFields(id)) return;
  if (c === "del") f = f.slice(0, -1); else if (c === "C") f = ""; else { if (f.length >= 3) return; f = f === "0" ? c : f + c; }
  w.f[i] = f; w.lit = []; sfx.tick();
}
function keypad(g, x, y, off) {
  var rows = [["1", "2", "3", "del"], ["4", "5", "6", "C"], ["7", "8", "9", "0"]], i, j;
  for (i = 0; i < 3; i++) for (j = 0; j < 4; j++) {
    var k = rows[i][j];
    bbtn(g, "k:" + k, k === "del" ? "delete" : k === "C" ? "clear" : k, x + j * 110, y + i * 110, 104, 104, k === "del" ? "←" : k,
      (function (c) { return function () { keyIn(c); }; })(k), { kind: k === "del" || k === "C" ? "warm" : "ghost", size: "xl", sizes: ["xl", "prompt"], disabled: off, dim: false });
  }
}
function answerBox(g, x, y, fw, fh, label, w) {   /* the typed answer of the "num" step (one box, so nothing to select): what it adds, the number typed */
  var done = S.closed, val = w.f[0];
  el("rect", { x: x, y: y, width: fw, height: fh, rx: 22, fill: done ? C.goodPale : "#fff", stroke: done ? C.good : C.purple, "stroke-width": 4 }, g);
  txt(g, label, x + 24, y + fh / 2 + T.micro * 0.35, { size: "micro", fill: C.inkSoft, maxw: fw - 24 - 90, sizes: ["micro"] });
  var vt = txt(g, val === "" ? "?" : val, x + fw - 22, y + fh / 2 + T.prompt * 0.35, { size: "prompt", anchor: "end", fill: val === "" ? C.inkSoft : done ? C.goodDark : C.ink });
  if (val !== "") vt.setAttribute("data-own", "");
}
function pickTile(w, x, y) {
  var i = tileAt(x, y), id = stepId();
  if (i < 0) return;
  if (id === "area") { w.sel = i; sfx.tick(); return; }
  if (id === "twins") {
    var k = w.tw.indexOf(i); if (k >= 0) w.tw.splice(k, 1); else { if (w.tw.length >= 2) w.tw.shift(); w.tw.push(i); }
    sfx.pop();
  }
}

/* ---- the step views ---- */
function drawCut(g, bw, bh, r, w, id) {
  var edge = id === "edge", G = geom(bw, bh, r, w, edge ? 724 : 400), gx = G.rx, ok = S.closed;
  drawTiles(g, G, { dims: true });
  partLabels(g, G, 0); cutMarks(g, G);
  pill2(g, gx, 100, 400, 56, tr("pA", { v: G.a }), { size: "label", fill: COL.sqPale, stroke: COL.sqEdge });
  pill2(g, gx, 170, 400, 56, tr("pB", { v: G.b }), { size: "label", fill: COL.sqPale, stroke: COL.sqEdge });
  pill2(g, gx, 240, 400, 56, tr("pSide", { v: G.n }), { size: "label", fill: "#fff", stroke: C.hair });
  bbtn(g, "rs", "Reset", gx, 322, 300, 104, tr("reset"), function () { w.a = r.a0; w.moved = false; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: ok || !w.moved });
  if (edge) tileChips(g, gx + 424, 100, G, 300, false);   /* the round's question is the area: the chips name the sides only */
  grabHandle(g, G, !ok);
}
function drawTyped(g, bw, bh, r, w, id) {
  var area = id === "area", G = geom(bw, bh, r, w, 434), kx = G.rx;
  drawTiles(g, G, { gap: area ? 16 : 0, dims: !area, typed: area ? w.f : null, lit: w.lit, sel: area && !S.closed ? w.sel : -1 });
  partLabels(g, G, area ? 16 : 0);
  if (area) { keypad(g, kx, 100, S.closed); return; }
  var ky = Math.min(196, bh - 40 - 324);
  answerBox(g, kx, ky - 96, 434, 84, G.a + " × " + G.b + " + " + G.b + " × " + G.a, w);
  keypad(g, kx, ky, S.closed);
}
function drawTwins(g, bw, bh, r, w) {
  var G = geom(bw, bh, r, w, 400), gx = G.rx, ok = S.closed;
  drawTiles(g, G, { dims: true, pick: w.tw });
  partLabels(g, G, 0);
  pill2(g, gx, 100, 400, 56, tr("lPicked", { n: w.tw.length }), { size: "label", fill: "#fff", stroke: C.hair });
  bbtn(g, "rs", "Clear", gx, 190, 300, 104, tr("clear"), function () { w.tw = []; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: ok || !w.tw.length });
}
function drawOv(g, bw, bh, r, w, asPick) {
  var pw = asPick ? 400 : 480, G = geom(bw, bh, r, w, pw), gx = G.rx, on = asPick || w.ov, tot = G.n * G.n, cov = G.a * G.a + G.b * G.b;
  drawTiles(g, G, { ov: on, grid: true, vals: on ? [G.a * G.a, null, null, G.b * G.b] : null, dims: !on });
  partLabels(g, G, 0);
  var y = 100;
  pill2(g, gx, y, pw, 56, tr("lSq", { n: G.n, t: tot }), { size: "micro", fill: "#fff", stroke: C.hair }); y += 70;
  if (!asPick) {
    bbtn(g, "sw", "Switch", gx, y, pw, 104, on ? tr("ovOff") : tr("ovOn"), function () { w.ov = !w.ov; sfx.fold(); }, { kind: on ? "ghost" : "primary", selected: on, size: "prompt", sizes: ["prompt", "label", "micro"], disabled: S.closed, dim: false });
    y += 122;
  }
  if (on) {
    pill2(g, gx, y, pw, 56, tr("lCov", { c: cov, t: tot }), { size: "micro", fill: COL.sqPale, stroke: COL.sqEdge }); y += 98;
    el("rect", { x: gx, y: y - 28, width: 56, height: 40, rx: 6, fill: "#fff", stroke: COL.rcEdge, "stroke-width": 3 }, g); hatchRect(g, gx, y - 28, 56, 40, 12, COL.rcEdge, 3);
    txt(g, tr("lStripes"), gx + 76, y + 6, { size: "micro", weight: REG, fill: C.inkSoft, maxw: pw - 76, sizes: ["micro"] });
  }
}
function drawLetters(g, bw, bh, r, w) {
  var G = geom(bw, bh, r, w, 400), gx = G.rx, pw = 400;
  drawTiles(g, G, { ov: true, letters: ["a²", "ab", "ab", "b²"] });
  partLabels(g, G, 0, true);
  txt(g, tr("lWhole"), gx, 128, { size: "micro", weight: REG, fill: C.inkSoft, maxw: pw, sizes: ["micro"] });
  txt(g, "(a + b)²", gx, 176, { size: "label", fill: C.ink, maxw: pw, sizes: ["label", "micro"] });
  txt(g, "= a² + ab + ab + b²", gx, 222, { size: "label", fill: C.ink, maxw: pw, sizes: ["label", "micro"] });
  txt(g, tr("lShort"), gx, 296, { size: "micro", weight: REG, fill: C.inkSoft, maxw: pw, sizes: ["micro"] });
  txt(g, "a² + b²", gx, 344, { size: "label", fill: C.ink, maxw: pw, sizes: ["label", "micro"] });
  txt(g, tr("lBare"), gx, 418, { size: "micro", weight: REG, fill: C.inkSoft, maxw: pw, sizes: ["micro"] });
  txt(g, "ab + ab = 2ab", gx, 466, { size: "label", fill: C.coralDark, maxw: pw, sizes: ["label", "micro"] });
}
function drawPickBoard(g, bw, bh, r, w) {
  if (r.pk === "miss" || r.pk === "half") { drawOv(g, bw, bh, r, w, true); return; }
  if (r.pk === "agree") { drawLetters(g, bw, bh, r, w); return; }
  var tot = r.pk === "tot", G = geom(bw, bh, r, w, tot ? 420 : 300), gx = G.rx, am = tot && w.asmAt ? anim(w.asmAt, 500) : null;
  drawTiles(grp(g, am ? { class: "np-lay", style: am } : {}), G, { dims: tot });   /* the four tiles close up into the square */
  partLabels(g, G, 0);
  tileChips(g, gx, 100, G, tot ? 420 : 300, tot || S.closed);   /* round 1: the areas the child typed; b = 0: the area is the question */
  if (tot && S.closed) {   /* the totals only once the line has been picked */
    var n = G.n, ar = tileAreas(G.a, G.b);
    txt(g, tr("lSq", { n: n, t: n * n }), gx, 432, { size: "label", fill: C.goodDark, maxw: 420, sizes: ["label", "micro"] });
    txt(g, tr("lTl", { l: ar.join(" + "), t: ar.reduce(function (s, v) { return s + v; }, 0) }), gx, 482, { size: "label", fill: C.goodDark, maxw: 420, sizes: ["label", "micro"] });
  }
}
function drawOrder(g, bw, bh, r, w) {
  var cw = Math.floor((bw - 88 - 48) / 4), y0 = 44, ch = bh - 28 - y0 - 116, u = Math.min(cw - 48, ch - 94) / 11, i, fg = grp(g, { "data-fig": "squares" });
  r.sq.forEach(function (p, i) {
    var x = 44 + i * (cw + 16), pos = w.ord.indexOf(i), a = p[0], b = p[1], px = x + (cw - 11 * u) / 2, py = y0 + 22;
    var c = bbtn(fg, "card:" + i, "square " + p[0] + " + " + p[1], x, y0, cw, ch, null, function () {
      var k = w.ord.indexOf(i); if (k >= 0) w.ord.splice(k, 1); else w.ord.push(i); sfx.pop();
    }, { kind: pos >= 0 ? "selected" : "ghost", r: 24, dim: false });
    el("rect", { x: px, y: py, width: a * u, height: a * u, fill: COL.sq, stroke: COL.sqEdge, "stroke-width": 3 }, c);
    el("rect", { x: px + a * u, y: py + a * u, width: b * u, height: b * u, fill: COL.sq, stroke: COL.sqEdge, "stroke-width": 3 }, c);
    [[px + a * u, py, b * u, a * u], [px, py + a * u, a * u, b * u]].forEach(function (q) {
      el("rect", { x: q[0], y: q[1], width: q[2], height: q[3], fill: "#fff", stroke: COL.rcEdge, "stroke-width": 3, "stroke-dasharray": "10 6" }, c); hatchRect(c, q[0], q[1], q[2], q[3], 12, COL.rcEdge, 3);
    });
    txt(c, a + " + " + b, x + cw / 2, py + 11 * u + 44, { anchor: "middle", size: "label", fill: C.ink });
    var by = py + 11 * u + 33; if (pos >= 0) { el("circle", { cx: x + 44, cy: by, r: 24, fill: C.accent, stroke: "#fff", "stroke-width": 3 }, c); txt(c, String(pos + 1), x + 44, by + T.label * 0.35, { anchor: "middle", size: "label", fill: "#fff" }); }
  });
  bbtn(g, "rs", "Clear", 44, y0 + ch + 12, 260, 104, tr("clear"), function () { w.ord = []; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: S.closed || !w.ord.length });
  txt(g, tr("lTapped", { n: w.ord.length }), 330, y0 + ch + 12 + 52 + T.micro * 0.35, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 500, sizes: ["micro"] });
}

/* ---- picks, hints, working ---- */
function pickOf(r) {
  var a = r.a, b = r.b, tl = tileAreas(a, b), ok, bad;
  if (r.pk === "tot") { ok = tl.join(" + "); bad = [[tl[0], tl[3]].join(" + "), [tl[0], tl[1], tl[3]].join(" + ")]; }
  else if (r.pk === "miss") { ok = String(2 * a * b); bad = [String(a * b), String(a * a + b * b)]; }
  else if (r.pk === "zero") { ok = String(a * a); bad = [String(2 * a), String(a)]; }
  else if (r.pk === "half") { ok = tr("oHalf"); bad = [tr("oQuarter"), tr("o3q")]; }
  else { ok = tr("o6a"); bad = [tr("o6b"), tr("o6c")]; }
  bad.splice(r.pos, 0, ok); return { opts: bad, ans: ok };
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    return { a: r.a0 != null ? r.a0 : r.a, moved: false, drag: false, f: ["", "", "", ""], sel: 0, lit: [], tw: [], ov: false, asmAt: 0, ord: [] };
  },
  task: function (r, id) {
    if (id === "cut") return r.mid ? tr("tMid") : tr("tCut", { a: r.a, b: r.b });
    if (id === "edge") return tr("tEdge");
    if (id === "area") return tr("tArea");
    if (id === "twins") return tr("tTwins");
    if (id === "num") return tr("tNum");
    if (id === "overlay") return tr("tOverlay");
    if (id === "order") return tr("tOrder");
    return tr(PQ[r.pk]);
  },
  say: function (r, id) { return tr(id === "pick" ? "sayPick" : "say" + id.charAt(0).toUpperCase() + id.slice(1)); },
  ready: function (r, id, w) {
    if (id === "cut" || id === "edge") return w.moved;
    if (id === "area") return w.f.every(function (f) { return f !== ""; });
    if (id === "num") return w.f[0] !== "";
    if (id === "twins") return w.tw.length === 2;
    if (id === "overlay") return w.ov;
    if (id === "order") return w.ord.length === 4;
    return true;
  },
  judge: function (r, id, w) {
    var ar = tileAreas(r.a, r.b);
    if (id === "cut" || id === "edge") return w.a === r.a ? null : { a: w.a };
    if (id === "area") {
      w.lit = [0, 1, 2, 3].filter(function (i) { return parseInt(w.f[i], 10) !== ar[i]; });
      if (w.lit.length) return { kind: "area" };
      w.asmAt = now(); return null;
    }
    if (id === "num") return parseInt(w.f[0], 10) === 2 * r.a * r.b ? null : { kind: "num" };
    if (id === "twins") { if (w.tw.slice().sort().join() === "1,2") return null; return { kind: "tw" }; }
    if (id === "order") return w.ord.join() === ordTruth(r).join() ? null : { kind: "ord" };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "cut" || id === "edge") w.a = r.a;
    if (id === "area") { w.f = tileAreas(r.a, r.b).map(String); w.lit = []; w.asmAt = now(); }
    if (id === "num") w.f[0] = String(2 * r.a * r.b);
    if (id === "twins") w.tw = [1, 2];
    if (id === "overlay") w.ov = true;
    if (id === "order") w.ord = ordTruth(r);
  },
  pick: function (r) { return pickOf(r); },
  truth: function (r) {
    var a = r.a, b = r.b;
    if (r.pk === "tot") return tileAreas(a, b).join(" + ") + " = " + (a + b) * (a + b);
    if (r.pk === "agree") return tr("o6a");
    if (r.pk === "half") return tr("oHalf");
    if (r.pk === "miss") return String(2 * a * b);
    if (r.pk === "zero") return String(a * a);
    return String(2 * a * b);
  },
  msg: function (r, id, kind, j) {
    var a = r.a, b = r.b, n = nOf(r), t = n * n, d = 2 * a * b, cv = a * a + b * b;
    if (id === "cut" || id === "edge") {
      if (kind === "right") return id === "edge" ? tr("rEdge") : tr("rCut", { a: a, b: b, n: n });
      if (kind === "ans") return tr("aCut", { a: a, b: b });
      return tr("mCut", { a: j.a, b: n - j.a, ta: a, tb: b });
    }
    if (id === "area") return kind === "right" ? tr("rArea", { t: t }) : kind === "ans" ? tr("aArea", { l: tileAreas(a, b).join(", "), t: t }) : tr("mArea");
    if (id === "twins") return kind === "right" ? tr("rTw") : kind === "ans" ? tr("aTw") : tr("mTw");
    if (id === "num") return kind === "right" ? tr("rNum", { ab: a * b, v: d }) : kind === "ans" ? tr("aNum", { ab: a * b, v: d }) : tr("mNum", { ab: a * b });
    if (id === "overlay") return kind === "miss" ? tr("mOv") : tr("rOv");
    if (id === "order") return kind === "right" ? tr("rOrd") : kind === "ans" ? tr("aOrd", { l: ordTruth(r).map(function (i) { return missOf(r.sq[i]); }).join(", ") }) : tr("mOrd");
    if (r.pk === "tot") return kind === "right" ? tr("r1") : kind === "ans" ? tr("a1", { e: tileAreas(a, b).join(" + ") + " = " + t }) : tr("m1");
    if (r.pk === "miss") return kind === "right" ? tr("r3", { d: d, a: a, b: b }) : kind === "ans" ? tr("a3", { d: d }) : tr("m3");
    if (r.pk === "zero") return kind === "right" ? tr("r4", { a: a }) : kind === "ans" ? tr("a4", { t: t }) : tr("m4");
    if (r.pk === "half") return kind === "right" ? tr("r5") : kind === "ans" ? tr("a5", { c: cv, t: t }) : tr("m5", { c: cv, t: t });
    return kind === "right" ? tr("r6") : kind === "ans" ? tr("a6") : tr("m6");
  },
  hints: function (r, id) {
    var a = r.a, b = r.b, n = nOf(r), t = n * n, cv = a * a + b * b;
    if (id === "cut") return [tr("hCut1"), tr("hCut2"), r.mid ? tr("hMid3") : tr("hCut3", { a: a })];
    if (id === "edge") return [tr("hEd1"), tr("hEd2"), tr("hEd3")];
    if (id === "area") return [tr("hAr1"), tr("hAr2"), tr("hAr3", { a: a })];
    if (id === "twins") return [tr("hTw1"), tr("hTw2"), tr("hTw3", { a: a, b: b })];
    if (id === "num") return [tr("hNm1"), tr("hNm2"), tr("hNm3", { a: a, b: b })];
    if (id === "overlay") return [tr("hOv1"), tr("hOv2"), tr("hOv3")];
    if (id === "order") return [tr("hOr1"), tr("hOr2"), tr("hOr3")];
    if (r.pk === "tot") return [tr("h11"), tr("h12"), tr("h13")];
    if (r.pk === "miss") return [tr("h31"), tr("h32"), tr("h33", { t: t, c: cv })];
    if (r.pk === "zero") return [tr("h41"), tr("h42"), tr("h43")];
    if (r.pk === "half") return [tr("h51"), tr("h52", { c: cv, t: t }), tr("h53", { c: cv, t: t })];
    return [tr("h61"), tr("h62"), tr("h63")];
  },
  onHint: function (r, id, w, rung) { if (id === "area") w.lit = rung === 0 ? [0, 1, 2, 3].filter(function (i) { return w.f[i] === ""; }) : []; },
  working: function (r) {
    if (r.sq) return ["(a + b)² = a² + 2ab + b²", tr("wShort"), tr("wZero")];
    var a = r.a, b = r.b, n = nOf(r), t = n * n, ls = ["(" + a + " + " + b + ")² = " + t,
      a + "² + 2 × " + a + " × " + b + " + " + b + "² = " + a * a + " + " + 2 * a * b + " + " + b * b + " = " + t];
    if (r.pk === "miss" || r.pk === "half") ls.push(t + " − " + (a * a + b * b) + " = " + 2 * a * b + " = 2ab"); else if (r.pk === "tot" || !r.pk) ls.push(tr("wMid"));
    return ls;
  },
  snap: function (r, w, id) {
    return { cutAt: aNow(r, w), partA: aNow(r, w), partB: nOf(r) - aNow(r, w), side: nOf(r), typed: w.f.slice(0, nFields(id)), litTiles: w.lit, twinsPicked: w.tw, overlayOn: !!w.ov, order: w.ord, pinned: remindOn() };
  },
  solve: function (r, id, w) {
    if (id === "cut" || id === "edge") { w.a = r.a; w.moved = true; }
    if (id === "area") w.f = tileAreas(r.a, r.b).map(String);
    if (id === "num") w.f[0] = String(2 * r.a * r.b);
    if (id === "twins") w.tw = [1, 2];
    if (id === "overlay") w.ov = true;
    if (id === "order") w.ord = ordTruth(r);
  },
  wrong: function (r, id, w) {
    if (id === "cut" || id === "edge") { w.a = r.a === nOf(r) ? r.a - 1 : r.a + 1; w.moved = true; }
    if (id === "area") { w.f = tileAreas(r.a, r.b).map(String); w.f[3] = String(r.b * r.b + 1); }
    if (id === "num") w.f[0] = String(r.a * r.b);
    if (id === "twins") w.tw = [0, 1];
    if (id === "order") w.ord = ordTruth(r).slice().reverse();
  },
  introArt: function (g, x, y, w, h) { var s = Math.min(w, h) - 80; el("rect", { x: x + (w - s) / 2, y: y + 40, width: s, height: s, fill: COL.sq, stroke: COL.sqEdge, "stroke-width": 5 }, g); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), r = roundOf();
    if (id === "cut" || id === "edge") {
      if (kind === "down" && name === "h") w.drag = true;
      else if (kind === "move" && w.drag) setA(r, w, Math.round((x - GM.sx) / GM.u));
      else if (kind === "up" || kind === "cancel") {
        if (kind === "up" && !moved && name === "" && x >= GM.sx - 30 && x <= GM.sx + GM.S + 30 && y >= GM.sy - 60 && y <= GM.sy + GM.S) setA(r, w, Math.round((x - GM.sx) / GM.u));
        w.drag = false;
      }
    } else if (kind === "up" && !moved && name === "" && (id === "twins" || id === "area")) pickTile(w, x, y);
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId();
    if (remindOn() && id !== "order") reminder(g, bw);   /* the four cards of the order step use the whole board */
    if (id === "order") drawOrder(g, bw, bh, r, w);
    else if (id === "pick") drawPickBoard(g, bw, bh, r, w);
    else if (id === "area" || id === "num") drawTyped(g, bw, bh, r, w, id);
    else if (id === "twins") drawTwins(g, bw, bh, r, w);
    else if (id === "overlay") drawOv(g, bw, bh, r, w, false);
    else drawCut(g, bw, bh, r, w, id);
  },
  geo: function () {
    var w = S.w, G = GM, T4 = G ? tilesOf(G, G.gap) : [];
    return { sx: G && G.sx, sy: G && G.sy, u: G && G.u, n: G && G.n, a: w.a, handle: G ? [G.sx + G.a * G.u, G.sy - 2] : null,
      tiles: T4.map(function (t) { return [t.x + t.w / 2, t.y + t.h / 2]; }), pinned: remindOn() };
  },
  secrets: function (r, id) {   /* what must not be on screen before this step is answered */
    var a = r.a, b = r.b, t = nOf(r) * nOf(r), d = 2 * a * b, ar = tileAreas(a, b), o = remindOn() ? [] : [tr("remind")];
    if (id === "area") return [String(t), String(ar[0]), String(ar[1]), String(ar[3])];
    if (id === "twins") return o;
    if (id === "num" || (r.pk === "miss" && (id === "overlay" || id === "pick"))) return o.concat([String(d)]);
    if (id === "pick" && r.pk === "tot") return [String(t)];
    if (id === "pick" && r.pk === "zero") return [String(a * a)];
    return [];
  },
  selfcheck: function () {   /* every stored answer, re-derived another way (the rounds are fixed, not generated) */
    var bad = [];
    RR.forEach(function (r, k) {
      var a = r.a, b = r.b, n = a + b, ar = tileAreas(a, b), sum = ar[0] + ar[1] + ar[2] + ar[3], p;
      if (sum !== n * n) bad.push("r" + (k + 1) + " tiles " + sum + " != " + n * n);
      if (r.a0 != null && (r.a0 === a || r.a0 < 0 || r.a0 > n)) bad.push("r" + (k + 1) + " cut starts on the answer");
      if (r.pk) { p = pickOf(r); if (p.opts.filter(function (o) { return o === p.ans; }).length !== 1 || p.opts.length !== 3 || new Set(p.opts).size !== 3) bad.push("r" + (k + 1) + " options"); }
      if (r.pk === "miss" && pickOf(r).ans !== String(n * n - a * a - b * b)) bad.push("r" + (k + 1) + " bare area");
      if (r.pk === "half" && 2 * (a * a + b * b) !== n * n) bad.push("r" + (k + 1) + " not half");
      if (r.pk === "zero" && (b !== 0 || pickOf(r).ans !== String(n * n))) bad.push("r" + (k + 1) + " b = 0 area");
      if (r.pk === "tot" && pickOf(r).ans.split(" + ").reduce(function (s, v) { return s + +v; }, 0) !== n * n) bad.push("r1 line");
      if (r.sq) {
        var ms = r.sq.map(function (q) { return (q[0] + q[1]) * (q[0] + q[1]) - q[0] * q[0] - q[1] * q[1]; }), o = ordTruth(r);
        if (new Set(ms).size !== 4) bad.push("r6 equal bare areas");
        for (var i = 1; i < 4; i++) if (ms[o[i]] <= ms[o[i - 1]]) bad.push("r6 order");
        if (new Set(r.sq.map(function (q) { return q[0] + q[1]; })).size !== 1) bad.push("r6 squares differ in size");
      }
    });
    return bad;
  },
  pillKeys: {
    sayCut: 0, sayArea: 0, sayTwins: 0, sayNum: 0, sayOverlay: 0, sayEdge: 0, sayOrder: 0, sayPick: 0,
    rCut: { a: 14, b: 14, n: 28 }, rArea: 0, rTw: 0, rNum: { ab: 15, v: 30 }, rOv: 0, rEdge: 0, rOrd: 0,
    r1: 0, r3: { d: 176, a: 11, b: 8 }, r4: { a: 12 }, r5: 0, r6: 0,
    mCut: { a: 14, b: 14, ta: 14, tb: 14 }, mArea: 0, mTw: 0, mNum: { ab: 120 }, mOv: 0, mOrd: 0, m1: 0, m3: 0, m4: 0, m5: { c: 196, t: 400 }, m6: 0,
    aCut: { a: 14, b: 14 }, aArea: { l: "9, 12, 12, 16" }, aTw: 0, aNum: { ab: 15, v: 30 }, aOrd: { l: "36, 48, 56, 60" }, a1: { e: "9 + 12 + 12 + 16 = 49" },
    a3: { d: 176 }, a4: { t: 400 }, a5: { c: 196, t: 400 }, a6: 0,
    hCut1: 0, hCut2: 0, hCut3: { a: 14 }, hMid3: 0, hAr1: 0, hAr2: 0, hAr3: { a: 14 }, hTw1: 0, hTw2: 0, hTw3: { a: 14, b: 14 }, hNm1: 0, hNm2: 0, hNm3: { a: 14, b: 14 },
    hOv1: 0, hOv2: 0, hOv3: 0, hEd1: 0, hEd2: 0, hEd3: 0, hOr1: 0, hOr2: 0, hOr3: 0, h11: 0, h12: 0, h13: 0, h31: 0, h32: 0, h33: { t: 400, c: 196 },
    h41: 0, h42: 0, h43: 0, h51: 0, h52: { c: 196, t: 400 }, h53: { c: 196, t: 400 }, h61: 0, h62: 0, h63: 0
  }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "square_of_sum_tiles" });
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
