// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch8_viral_newtools/class6_ch8_equal_distance_explorer.html ("Equal Distance Explorer", M4.S35.T35.C185.2D1; the HTML's own id was class6_ch8_equal_distance_explorer).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S35.T35.C185.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Equal Distance Explorer board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Equal Distance Explorer"></svg>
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
/* Equal Distance Explorer · M4.S35.T35.C185.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 8 Playing with Constructions.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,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","wall_tex":"data:image/webp;base64,UklGRhIBAABXRUJQVlA4IAYBAAAwFQCdASoAAQABPmEwlkikIyIhICgAgAwJaW7dYE6r4ALS2Kv+i33axKOIFkvK8ogVsBodJ2yXa8SIf94k5D32x0FK+tpcjm2ThfIe/IoKDPZmRBNMqQXZlAqZGVcMEvPNEnpoIDlX7qj2OrpsQhjQ3KSpWuObMAr4H9OlKDf2nsVc04ibAlYtWBlTwI35rJtl0au2acuip+423af9GCL+DFWTbXhTvdarse2UwaYk3m+AAP74Mz/+Hdzdetb52PbokqVV8E4UAqE2CK4VkZuQl6doA+AdiRCRKMni5FXSXkcQtw9BZwIT6kMHbX2OxBFbKEih49Q4dlb107asTTLYeXhHqKAA","roof_tex":"data:image/webp;base64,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","pap_sheet":"data:image/webp;base64,UklGRtIAAABXRUJQVlA4IMYAAACwEwCdASoAAQABPmEwlkikIyIhICgAgAwJaW7haaEb8/oAT2Ae+ly09LfvUPFrJ6K7kFQLJdrxcnIe+2TkPhEHJdrxcnH8gQUIuTkPfWbBdpQ+oQWS5ZEM4QXaVArSEQCIUWPoPfbHEMiIoM8nIb0ToKSelLstEyw9dtL1ku14k+cSce/NubL63KcD2IgsESt9J20p6BVdy2UZCt6Qq3WXIIC8muvAAP7+KPXQQRMQdLOZAJ48AAOUCjfvH/Gl6BLQ9GsYAAA="};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M4.S35.T35.C185.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "ch8:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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


/* ---------------------------------------------------------------- constructions kit (shared by all eight ch 8 tools)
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
// TITLE: Equal Distance Explorer
// KEY: equal_distance_explorer
// PICS: hero_house,wall_tex,roof_tex,pap_sheet

/* NCERT Ganita Prakash Grade 6 ch 8, section 8.6 (pp. 211-216): a point at an equal distance from two given points.
   Learning object: SPATIAL REASONING + COMPASS CONSTRUCTION. Two arcs of the SAME radius, one round each end of BC, cross at the roof peak A:
   A is on both arcs, so it is that far from B and from C. The house is exact geometry (walls and roof are polygons filled with the generated textures). */
Object.assign(STR, {
  title: ["Equal Distance Explorer", "समान दूरी की खोज", "સરખા અંતરની શોધ"],
  blurb: ["Find the roof point that is as far from B as from C.", "छत का वह बिंदु ढूँढो जो B और C से बराबर दूर हो।", "છતનું એ બિંદુ શોધો જે B અને C થી સરખું દૂર હોય."],
  finishTitle: ["Roofs built with two arcs", "दो चापों से बनी छतें", "બે ચાપથી બનેલી છતો"],
  /* tasks and questions */
  tArc1: ["How do we find a point {r} cm from B? Draw an arc from B.", "B से {r} सेमी दूर बिंदु कैसे मिले? B से चाप खींचो।", "B થી {r} સેમી દૂર બિંદુ કેવી રીતે મળે? B થી ચાપ દોરો."],
  tArc2: ["How can that point also be {r} cm from C? Draw an arc from C.", "वही बिंदु C से भी {r} सेमी दूर कैसे हो? C से चाप खींचो।", "એ જ બિંદુ C થી પણ {r} સેમી દૂર કેવી રીતે હોય? C થી ચાપ દોરો."],
  tMark: ["What do the arcs show where they cross? Tap that point.", "चाप जहाँ मिलते हैं, वह क्या बताता है? उस बिंदु को दबाओ।", "ચાપ જ્યાં મળે છે તે શું બતાવે છે? એ બિંદુ ટેપ કરો."],
  tJoin: ["Join A to B and A to C to finish the roof.", "छत पूरी करने के लिए A को B और C से जोड़ो।", "છત પૂરી કરવા A ને B અને C સાથે જોડો."],
  tMeasure: ["Use the ruler. Measure AB and AC.", "पटरी से AB और AC नापो।", "પટ્ટીથી AB અને AC માપો."],
  tArc1c: ["Complete the House! Draw a {r} cm arc from B.", "घर पूरा करो! B से {r} सेमी का चाप खींचो।", "ઘર પૂરું કરો! B થી {r} સેમીનો ચાપ દોરો."],
  tArc2c: ["Now the same radius, {r} cm, from C.", "अब वही त्रिज्या, {r} सेमी, C से।", "હવે એ જ ત્રિજ્યા, {r} સેમી, C થી."],
  tMarkC: ["Tap the crossing as A. Then join it to B and C.", "मिलन बिंदु A को दबाओ। फिर उसे B और C से जोड़ो।", "છેદબિંદુ A ટેપ કરો. પછી તેને B અને C સાથે જોડો."],
  tArc1r: ["Four equal sides! Draw a {r} cm arc from P.", "चारों भुजाएँ बराबर! P से {r} सेमी का चाप खींचो।", "ચારે બાજુ સરખી! P થી {r} સેમીનો ચાપ દોરો."],
  tArc2r: ["Same radius, {r} cm, from Q. Draw the arc.", "वही त्रिज्या, {r} सेमी, Q से। चाप खींचो।", "એ જ ત્રિજ્યા, {r} સેમી, Q થી. ચાપ દોરો."],
  tMarkR: ["Tap both places where the arcs cross.", "जहाँ चाप मिलते हैं, दोनों जगह दबाओ।", "ચાપ જ્યાં મળે છે, બંને જગ્યાએ ટેપ કરો."],
  pMean: ["What does the crossing of the two arcs show?", "दोनों चापों का मिलन बिंदु क्या दिखाता है?", "બંને ચાપનું છેદબિંદુ શું બતાવે છે?"],
  pAB: ["How far is point A from B?", "बिंदु A, B से कितनी दूर है?", "બિંદુ A, B થી કેટલું દૂર છે?"],
  pAC: ["How far is point A from C?", "बिंदु A, C से कितनी दूर है?", "બિંદુ A, C થી કેટલું દૂર છે?"],
  oBoth: ["{r} cm from B and C", "B और C से {r} सेमी", "B અને C થી {r} સેમી"],
  oMid: ["Middle of BC", "BC का मध्य बिंदु", "BC નું મધ્યબિંદુ"],
  oOne: ["{r} cm from B only", "सिर्फ़ B से {r} सेमी", "ફક્ત B થી {r} સેમી"],
  /* board and panel words */
  bDraw: ["Draw arc", "चाप खींचो", "ચાપ દોરો"],
  bJoinB: ["Join A to B", "A को B से जोड़ो", "A ને B સાથે જોડો"],
  bJoinC: ["Join A to C", "A को C से जोड़ो", "A ને C સાથે જોડો"],
  bMeasB: ["Measure AB", "AB नापो", "AB માપો"],
  bMeasC: ["Measure AC", "AC नापो", "AC માપો"],
  needle: ["Needle: {c}", "सुई: {c}", "સોય: {c}"],
  tolNote: ["Tap within 1 cm of the crossing.", "मिलन बिंदु के 1 सेमी के भीतर दबाओ।", "છેદબિંદુની 1 સેમીની અંદર ટેપ કરો."],
  eachSide: ["All sides {r} cm", "सब भुजाएँ {r} सेमी", "બધી બાજુ {r} સેમી"],
  lineEq: ["{l} = {d} cm", "{l} = {d} सेमी", "{l} = {d} સેમી"],
  /* what the pill says */
  sayArc1: ["Tap {c}, set the radius, draw the arc.", "{c} दबाओ, त्रिज्या चुनो, चाप खींचो।", "{c} ટેપ કરો, ત્રિજ્યા પસંદ કરો, ચાપ દોરો."],
  sayArc2: ["Tap {c}, keep {r} cm, draw the arc.", "{c} दबाओ, {r} सेमी रखो, चाप खींचो।", "{c} ટેપ કરો, {r} સેમી રાખો, ચાપ દોરો."],
  sayMark: ["Tap where the two arcs cross.", "जहाँ दोनों चाप मिलते हैं, वहाँ दबाओ।", "જ્યાં બંને ચાપ મળે ત્યાં ટેપ કરો."],
  sayMarkR: ["Tap both places where the arcs cross.", "जहाँ चाप मिलते हैं, दोनों जगह दबाओ।", "ચાપ જ્યાં મળે બંને જગ્યાએ ટેપ કરો."],
  sayJoin: ["Press both Join buttons.", "दोनों जोड़ो बटन दबाओ।", "બંને જોડો બટન દબાવો."],
  sayMeas: ["Press Measure AB, then Measure AC.", "AB नापो, फिर AC नापो दबाओ।", "AB માપો, પછી AC માપો દબાવો."],
  sayPick: ["Look at your drawing. Pick an answer.", "अपनी आकृति देखो। उत्तर चुनो।", "તમારી આકૃતિ જુઓ. જવાબ પસંદ કરો."],
  mNeedle: ["Tap {c} first to place the needle.", "पहले {c} दबाकर सुई टिकाओ।", "પહેલાં {c} ટેપ કરી સોય ટેકવો."],
  mTapPt: ["Tap the point {c} on the sheet.", "कागज़ पर बिंदु {c} दबाओ।", "કાગળ પર બિંદુ {c} ટેપ કરો."],
  mSel: ["Needle on {c}. Now set the radius.", "सुई {c} पर है। अब त्रिज्या चुनो।", "સોય {c} પર છે. હવે ત્રિજ્યા પસંદ કરો."],
  mWait: ["Wait for the pencil to finish.", "पेंसिल को पूरा घूमने दो।", "પેન્સિલને પૂરું ફરવા દો."],
  mAway: ["That is {d} cm from the crossing.", "यह मिलन बिंदु से {d} सेमी दूर है।", "આ છેદબિંદુથી {d} સેમી દૂર છે."],
  mCross: ["The arcs cross at {a}!", "चाप {a} पर मिलते हैं!", "ચાપ {a} પર મળે છે!"],
  mLine: ["Line {l} drawn.", "रेखा {l} खिंच गई।", "રેખા {l} દોરાઈ."],
  mMeas: ["{l} is {d} cm long.", "{l} की लंबाई {d} सेमी है।", "{l} ની લંબાઈ {d} સેમી છે."],
  rArc1: ["Every point of this arc is {r} cm from {c}.", "इस चाप का हर बिंदु {c} से {r} सेमी दूर है।", "આ ચાપનું દરેક બિંદુ {c} થી {r} સેમી દૂર છે."],
  rArc2: ["Two arcs drawn. Where do they cross?", "दो चाप बने। ये कहाँ मिलते हैं?", "બે ચાપ બન્યા. તે ક્યાં મળે છે?"],
  rMark: ["{a} is {r} cm from B and from C!", "{a}, B और C से {r} सेमी दूर है!", "{a}, B અને C થી {r} સેમી દૂર છે!"],
  rMarkR: ["All four sides are {r} cm. A rhombus!", "चारों भुजाएँ {r} सेमी। समचतुर्भुज!", "ચારે બાજુ {r} સેમી. સમચતુર્ભુજ!"],
  rJoin: ["The roof is done! AB, AC: {r} cm.", "छत पूरी! AB, AC: {r} सेमी।", "છત પૂરી! AB, AC: {r} સેમી."],
  rMeas: ["AB and AC are both {r} cm. Equal!", "AB और AC दोनों {r} सेमी। बराबर!", "AB અને AC બંને {r} સેમી. સરખા!"],
  rPick: ["Right! A is {r} cm from B and C.", "सही! A, B और C से {r} सेमी दूर है।", "સાચું! A, B અને C થી {r} સેમી દૂર છે."],
  rPickAB: ["Yes! A is {r} cm from B.", "हाँ! A, B से {r} सेमी दूर है।", "હા! A, B થી {r} સેમી દૂર છે."],
  rPickAC: ["Yes! A is {r} cm from C.", "हाँ! A, C से {r} सेमी दूर है।", "હા! A, C થી {r} સેમી દૂર છે."],
  missCentre: ["The needle must be on {c}.", "सुई {c} पर होनी चाहिए।", "સોય {c} પર હોવી જોઈએ."],
  missRad: ["The radius is {a} cm. Use {r} cm.", "त्रिज्या {a} सेमी है। {r} सेमी लो।", "ત્રિજ્યા {a} સેમી છે. {r} સેમી લો."],
  missPick: ["Look at the arcs and the ruler again.", "चाप और पटरी को फिर देखो।", "ચાપ અને પટ્ટીને ફરી જુઓ."],
  ansArc: ["Here is the {r} cm arc from {c}.", "यह रहा {c} से {r} सेमी का चाप।", "આ રહ્યો {c} થી {r} સેમીનો ચાપ."],
  ansMark: ["The crossing is marked for you.", "मिलन बिंदु तुम्हारे लिए दिखाया है।", "છેદબિંદુ તમારા માટે બતાવ્યું છે."],
  ansJoin: ["A is now joined to B and C.", "A अब B और C से जुड़ गया।", "A હવે B અને C સાથે જોડાઈ ગયો."],
  ansMeas: ["AB and AC are both {r} cm.", "AB और AC दोनों {r} सेमी हैं।", "AB અને AC બંને {r} સેમી છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting, strategic, specific */
  hA11: ["The new point must be {r} cm from {c}.", "नया बिंदु {c} से {r} सेमी दूर होना चाहिए।", "નવું બિંદુ {c} થી {r} સેમી દૂર હોવું જોઈએ."],
  hA12: ["Tap {c} to put the compass needle there.", "{c} दबाकर परकार की सुई वहाँ टिकाओ।", "{c} ટેપ કરી પરિકરની સોય ત્યાં ટેકવો."],
  hA13: ["Press + or − until {r} cm shows. Draw arc.", "{r} सेमी आने तक + या − दबाओ। चाप खींचो।", "{r} સેમી સુધી + કે − દબાવો. ચાપ દોરો."],
  hA21: ["It must be {r} cm from {c} as well.", "वह {c} से भी {r} सेमी दूर होना चाहिए।", "તે {c} થી પણ {r} સેમી દૂર હોવું જોઈએ."],
  hA22: ["Keep the radius. Move the needle to {c}.", "त्रिज्या वही रखो। सुई {c} पर ले जाओ।", "ત્રિજ્યા એ જ રાખો. સોય {c} પર લઈ જાઓ."],
  hA23: ["Draw an arc that crosses the first one.", "ऐसा चाप खींचो जो पहले को काटे।", "એવો ચાપ દોરો જે પહેલાને છેદે."],
  hM1: ["Look where the two arcs meet.", "देखो दोनों चाप कहाँ मिलते हैं।", "જુઓ બંને ચાપ ક્યાં મળે છે."],
  hM2: ["Tap the crossing. Stay within 1 cm.", "मिलन बिंदु दबाओ। 1 सेमी के भीतर रहो।", "છેદબિંદુ ટેપ કરો. 1 સેમીની અંદર રહો."],
  hM3: ["That point is on both arcs at once.", "वह बिंदु दोनों चापों पर एक साथ है।", "એ બિંદુ બંને ચાપ પર એકસાથે છે."],
  hMR2: ["There are two crossings. Tap both.", "मिलन बिंदु दो हैं। दोनों दबाओ।", "છેદબિંદુ બે છે. બંને ટેપ કરો."],
  hMC3: ["Mark A, then press the two Join buttons.", "A चुनो, फिर दोनों जोड़ो बटन दबाओ।", "A ચિહ્નિત કરો, પછી બંને જોડો બટન દબાવો."],
  hJ1: ["A is the roof peak. Join it to B and C.", "A छत की चोटी है। उसे B और C से जोड़ो।", "A છતનું શિખર છે. તેને B અને C સાથે જોડો."],
  hJ2: ["Press Join A to B, then Join A to C.", "A को B से जोड़ो दबाओ, फिर A को C से।", "A ને B સાથે જોડો દબાવો, પછી A ને C સાથે."],
  hJ3: ["Two straight lines make the roof.", "दो सीधी रेखाएँ छत बनाती हैं।", "બે સીધી રેખા છત બનાવે છે."],
  hS1: ["A ruler shows the distance between points.", "पटरी बिंदुओं के बीच की दूरी बताती है।", "પટ્ટી બિંદુઓ વચ્ચેનું અંતર બતાવે છે."],
  hS2: ["Press the two Measure buttons.", "दोनों नापो बटन दबाओ।", "બંને માપો બટન દબાવો."],
  hS3: ["Compare the two readings.", "दोनों माप की तुलना करो।", "બંને માપની સરખામણી કરો."],
  hP1: ["Think about the two arcs you drew.", "तुमने जो दो चाप खींचे, उनके बारे में सोचो।", "તમે દોરેલા બે ચાપ વિશે વિચારો."],
  hP2: ["A lies on both arcs.", "A दोनों चापों पर है।", "A બંને ચાપ પર છે."],
  hP3: ["Each arc has radius {r} cm.", "हर चाप की त्रिज्या {r} सेमी है।", "દરેક ચાપની ત્રિજ્યા {r} સેમી છે."],
  hPD1: ["Look at the reading you measured.", "तुम्हारी नापी हुई दूरी देखो।", "તમે માપેલું અંતર જુઓ."],
  hPD2: ["A is on the arc drawn from {c}.", "A, {c} से खींचे चाप पर है।", "A, {c} થી દોરેલા ચાપ પર છે."],
  hPD3: ["That arc has radius {r} cm.", "उस चाप की त्रिज्या {r} सेमी है।", "તે ચાપની ત્રિજ્યા {r} સેમી છે."],
  w1: ["Every point on an arc is the same distance from its centre.", "चाप का हर बिंदु अपने केंद्र से एक-सी दूरी पर होता है।", "ચાપનું દરેક બિંદુ તેના કેન્દ્રથી સરખા અંતરે હોય છે."],
  w2: ["A lies on both arcs, so it is {r} cm from B and from C.", "A दोनों चापों पर है, इसलिए B और C दोनों से {r} सेमी दूर है।", "A બંને ચાપ પર છે, તેથી B અને C બંનેથી {r} સેમી દૂર છે."],
  wR2: ["Both crossings are {r} cm from P and from Q, so all four sides are {r} cm.", "दोनों मिलन बिंदु P और Q से {r} सेमी दूर हैं, इसलिए चारों भुजाएँ {r} सेमी हैं।", "બંને છેદબિંદુ P અને Q થી {r} સેમી દૂર છે, તેથી ચારે બાજુ {r} સેમી છે."]
});

/* d = length of BC (or PQ), R = the radius of both arcs, k = house or rhombus, rad0 = where the radius stepper starts. cn = the two centres, xn = the crossings, ln = the two roof lines. */
var HOUSE = { k: "house", cn: ["B", "C"], xn: ["A"], ln: ["AB", "AC"] };
function rd(o) { var x = {}, k; for (k in HOUSE) x[k] = HOUSE[k]; for (k in o) x[k] = o[k]; return x; }
var RR = [
  rd({ d: 6, R: 5, steps: ["arc1", "arc2", "mark"], rad0: 3 }),
  rd({ d: 6, R: 5, steps: ["join", "pick"], pre: "mk", pk: ["pMean", "oBoth", ["oBoth", "oMid", "oOne"]] }),
  rd({ d: 8, R: 5, steps: ["measure", "pickAB", "pickAC"], pre: "join" }),
  rd({ d: 8, R: 6, steps: ["arc1", "arc2", "mark"], rad0: 4, joinToo: true, chal: true }),
  { k: "rhomb", cn: ["P", "Q"], xn: ["R", "S"], ln: ["PR", "QR"], d: 6, R: 4, steps: ["arc1", "arc2", "mark"], rad0: 3, chal: true }
];
var DUR = 1500, JT = 700, TOL = 1, SPAN = 26, SPAN2 = 20, WALLH = 2, GG = null;
function isArcId(id) { return id === "arc1" || id === "arc2"; }
function arcIdx(id) { return id === "arc1" ? 0 : 1; }
function wld(r) {   /* the world, in cm with y DOWN: the two centres on y=0; X[0] is the crossing above them, X[1] the one below */
  var cen = [[0, 0], [r.d, 0]], X = circleCircle(cen[0], r.R, cen[1], r.R);
  return { cen: cen, X: X, h: -X[0][1] };
}
function arcRange(r, i) {   /* the stretch of circle a child's arc inks: round the crossing (house) or past both crossings (rhombus) */
  var wd = wld(r), c = wd.cen[i], t0 = angOf(c, wd.X[0]), t1 = angOf(c, wd.X[1]);
  if (r.k === "house") return [t0 - SPAN, t0 + SPAN];
  return i === 0 ? [t0 - SPAN2, t1 + SPAN2] : [t1 - SPAN2, nrm360(t0) + SPAN2];
}
function mkArc(r, ci, rad, t0) { var rg = arcRange(r, ci); return { ci: ci, r: rad, a0: rg[0], a1: rg[1], t0: t0 }; }
function arcP(a) { return a.t0 === 0 ? 1 : clampN((now() - a.t0) / DUR, 0, 1); }
function joinP(t) { return !t ? 0 : t === 1 ? 1 : clampN((now() - t) / JT, 0, 1); }
function allMk(r, w) { return r.k === "house" ? !!w.mk[0] : !!(w.mk[0] && w.mk[1]); }
function bboxOf(r) {
  var wd = wld(r), b = [0, 0, r.d, r.k === "house" ? WALLH : 0], i, a, rg, p;
  for (i = 0; i < 2; i++) { rg = arcRange(r, i); for (a = rg[0]; a <= rg[1] + 0.1; a += 4) { p = polar(wd.cen[i], r.R, a); b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; } }
  wd.X.forEach(function (q) { b[1] = Math.min(b[1], q[1]); b[3] = Math.max(b[3], q[1]); });
  return b;
}
function layoutOf(r, bw, bh, panel) {
  var sx = 44, sy = 68, px = bw - 40 - 330, sw = (panel ? px - 30 : bw - 40) - sx, sh = bh - sy - 28, bb = bboxOf(r), wc = bb[2] - bb[0], hc = bb[3] - bb[1];
  var k = Math.min(52, (sw - 150) / wc, (sh - 116) / hc);
  return { sx: sx, sy: sy, sw: sw, sh: sh, px: px, k: k, ox: sx + sw / 2 - (bb[0] + bb[2]) / 2 * k, oy: sy + 76 + (sh - 116 - hc * k) / 2 - bb[1] * k };
}
function toScr(p) { return [GG.ox + p[0] * GG.k, GG.oy + p[1] * GG.k]; }
function selectAt(p) {   /* a tap on the sheet in the arc step: the nearest centre gets the compass needle */
  var r = roundOf(), wd = wld(r), best = 0, bd = 1e9, i;
  for (i = 0; i < 2; i++) { var d = dist(p, wd.cen[i]); if (d < bd) { bd = d; best = i; } }
  if (bd * GG.k > 70) { softMiss(tr("mTapPt", { c: r.cn[arcIdx(stepId())] })); return; }
  S.w.sel = best; sfx.tick(); say(tr("mSel", { c: r.cn[best] }), "info");
}
function drawArc() {
  var w = S.w, r = roundOf(), i = arcIdx(stepId()), a = w.arcs[i];
  if (a && arcP(a) < 1) { softMiss(tr("mWait")); return; }
  if (w.sel == null) { softMiss(tr("mNeedle", { c: r.cn[i] })); return; }
  w.arcs[i] = mkArc(r, w.sel, w.rad, now()); tween(DUR + 720); sfx.fold(); say(tr("sayArc" + (i + 1), { c: r.cn[i], r: r.R }), "info");
}
function setRad(d) { var w = S.w; w.rad = clampN(w.rad + d, 2, 8); sfx.tick(); }
function markAt(p) {
  var w = S.w, r = roundOf(), wd = wld(r), n = r.k === "house" ? 1 : 2, best = 0, bd = 1e9, i;
  for (i = 0; i < n; i++) { var d = dist(p, wd.X[i]); if (d < bd) { bd = d; best = i; } }
  if (bd > TOL) { softMiss(tr("mAway", { d: fmt(bd, 1) })); return; }
  if (w.mk[best]) return;
  w.mk[best] = 1; w.mkAt[best] = now(); sfx.pop(); say(tr("mCross", { a: r.xn[best] }), "good");
}
function doJoin(i) { var w = S.w; if (w.j[i]) return; w.j[i] = now(); tween(JT + 80); sfx.fold(); say(tr("mLine", { l: roundOf().ln[i] }), "info"); }
function doMeasure(i) { var w = S.w, r = roundOf(), wd = wld(r); w.meas[i] = 1; w.ms = i; sfx.pop(); say(tr("mMeas", { l: r.ln[i], d: fmt(dist(wd.cen[i], wd.X[0]), 1) }), "good"); }
function undoStep() {
  var w = S.w, id = stepId();
  if (isArcId(id)) { w.arcs[arcIdx(id)] = null; w.sel = null; }
  else if (id === "mark") { w.mk = [0, 0]; w.mkAt = [0, 0]; w.j = [0, 0]; }
  else if (id === "join") w.j = [0, 0];
  else if (id === "measure") { w.meas = [0, 0]; w.ms = -1; }
  sfx.tick();
}
function canUndo(w, id) {
  if (isArcId(id)) return !!w.arcs[arcIdx(id)] || w.sel != null;
  if (id === "mark") return !!(w.mk[0] || w.mk[1] || w.j[0] || w.j[1]);
  if (id === "join") return !!(w.j[0] || w.j[1]);
  return !!(w.meas[0] || w.meas[1]);
}
function arcIcon(gg, cx, cy, col) { el("path", { d: arcPath(cx, cy + 16, 24, -55, 55), fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round" }, gg); el("circle", { cx: cx, cy: cy + 16, r: 5, fill: col }, gg); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var w = { sel: null, rad: r.rad0 || 3, arcs: [null, null], mk: [0, 0], mkAt: [0, 0], j: [0, 0], meas: [0, 0], ms: -1 };
    if (r.pre) { w.arcs = [mkArc(r, 0, r.R, 0), mkArc(r, 1, r.R, 0)]; w.mk[0] = 1; if (r.pre === "join") w.j = [1, 1]; }
    return w;
  },
  onStep: function (r, id, w) { w.sel = null; },
  task: function (r, id) {
    var q = { r: r.R }, c = r.k !== "house" ? "r" : r.chal ? "c" : "";
    if (id === "arc1") return tr("tArc1" + c, q);
    if (id === "arc2") return tr("tArc2" + c, q);
    if (id === "mark") return tr(r.k !== "house" ? "tMarkR" : r.joinToo ? "tMarkC" : "tMark");
    if (id === "join") return tr("tJoin");
    if (id === "measure") return tr("tMeasure");
    return tr(id === "pickAB" ? "pAB" : id === "pickAC" ? "pAC" : r.pk[0]);
  },
  say: function (r, id) {
    var q = { c: r.cn[isArcId(id) ? arcIdx(id) : 0], r: r.R };
    if (id === "arc1") return tr("sayArc1", q);
    if (id === "arc2") return tr("sayArc2", { c: r.cn[1], r: r.R });
    if (id === "mark") return tr(r.k === "house" ? "sayMark" : "sayMarkR");
    return tr(id === "join" ? "sayJoin" : id === "measure" ? "sayMeas" : "sayPick");
  },
  ready: function (r, id, w) {
    if (isArcId(id)) { var a = w.arcs[arcIdx(id)]; return !!a && arcP(a) >= 1; }
    if (id === "mark") return allMk(r, w) && (!r.joinToo || (joinP(w.j[0]) >= 1 && joinP(w.j[1]) >= 1));
    if (id === "join") return joinP(w.j[0]) >= 1 && joinP(w.j[1]) >= 1;
    if (id === "measure") return !!(w.meas[0] && w.meas[1]);
    return true;
  },
  judge: function (r, id, w) {
    if (!isArcId(id)) return null;
    var i = arcIdx(id), a = w.arcs[i];
    if (!a) return { kind: "centre" };
    if (a.ci !== i) return { kind: "centre" };
    if (a.r !== r.R) return { kind: "radius", a: a.r };
    return null;
  },
  reveal: function (r, id, w) { this.solve(r, id, w); },
  pick: function (r, id) {
    var wd = wld(r), q = { r: r.R };
    if (id === "pickAB" || id === "pickAC") return { opts: (id === "pickAB" ? [wd.h, r.R, r.d] : [r.d, wd.h, r.R]).map(cmS), ans: cmS(r.R) };
    return { opts: r.pk[2].map(function (k) { return tr(k, q); }), ans: tr(r.pk[1], q) };
  },
  truth: function (r) { return r.pk ? tr(r.pk[1], { r: r.R }) : cmS(r.R); },
  msg: function (r, id, kind, j) {
    var q = { r: r.R };
    if (isArcId(id)) {
      var i = arcIdx(id);
      if (kind === "right") return i === 0 ? tr("rArc1", { r: r.R, c: r.cn[0] }) : tr("rArc2");
      if (kind === "ans") return tr("ansArc", { r: r.R, c: r.cn[i] });
      return j && j.kind === "radius" ? tr("missRad", { a: j.a, r: r.R }) : tr("missCentre", { c: r.cn[i] });
    }
    if (id === "mark") return kind === "ans" ? tr("ansMark") : r.k === "house" ? tr("rMark", { a: r.xn[0], r: r.R }) : tr("rMarkR", q);
    if (id === "join") return kind === "ans" ? tr("ansJoin") : tr("rJoin", q);
    if (id === "measure") return kind === "ans" ? tr("ansMeas", q) : tr("rMeas", q);
    return kind === "right" ? tr(id === "pickAB" ? "rPickAB" : id === "pickAC" ? "rPickAC" : "rPick", q) : kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id) {
    var q1 = { r: r.R, c: r.cn[0] }, q2 = { r: r.R, c: r.cn[1] };
    if (id === "arc1") return [tr("hA11", q1), tr("hA12", q1), tr("hA13", q1)];
    if (id === "arc2") return [tr("hA21", q2), tr("hA22", q2), tr("hA23", q2)];
    if (id === "mark") return [tr("hM1"), tr(r.k === "house" ? "hM2" : "hMR2"), tr(r.joinToo ? "hMC3" : "hM3")];
    if (id === "join") return [tr("hJ1"), tr("hJ2"), tr("hJ3")];
    if (id === "measure") return [tr("hS1"), tr("hS2"), tr("hS3")];
    if (id === "pickAB") return [tr("hPD1"), tr("hPD2", q1), tr("hPD3", q1)];
    if (id === "pickAC") return [tr("hPD1"), tr("hPD2", q2), tr("hPD3", q2)];
    return [tr("hP1"), tr("hP2"), tr("hP3", q1)];
  },
  working: function (r) { return [tr("w1"), tr(r.k === "house" ? "w2" : "wR2", { r: r.R })]; },
  snap: function (r, w, id) {
    var o = { radiusCm: w.rad, needleOn: w.sel == null ? null : r.cn[w.sel], arcsDrawn: w.arcs.filter(function (a) { return a && arcP(a) >= 1; }).length, crossingsMarked: w.mk[0] + (r.k === "house" ? 0 : w.mk[1]), linesJoined: (joinP(w.j[0]) >= 1 ? 1 : 0) + (joinP(w.j[1]) >= 1 ? 1 : 0), linesMeasured: w.meas[0] + w.meas[1] };
    w.arcs.forEach(function (a, i) { o["arc" + (i + 1)] = a ? { centre: r.cn[a.ci], radiusCm: a.r } : null; });
    return o;
  },
  solve: function (r, id, w) {
    if (isArcId(id)) { var i = arcIdx(id); w.sel = i; w.rad = r.R; w.arcs[i] = mkArc(r, i, r.R, 0); }
    if (id === "mark") { w.mk = [1, 1]; if (r.joinToo) w.j = [1, 1]; }
    if (id === "join") w.j = [1, 1];
    if (id === "measure") { w.meas = [1, 1]; w.ms = 1; }
  },
  wrong: function (r, id, w) {
    if (id === "arc1") { w.sel = 0; w.arcs[0] = mkArc(r, 0, r.R - 1, 0); }
    if (id === "arc2") { w.sel = 0; w.arcs[1] = mkArc(r, 0, r.R, 0); }
  },
  pointer: function (kind, x, y, name, moved) {
    var id = stepId(); if (kind !== "up" || moved || !GG) return;
    var p = [(x - GG.ox) / GG.k, (y - GG.oy) / GG.k];
    if (isArcId(id)) selectAt(p); else if (id === "mark") markAt(p);
  },
  geo: function () {
    var r = roundOf(), wd = wld(r), w = S.w;
    return { k: GG.k, cen: wd.cen.map(toScr), X: wd.X.map(toScr), R: r.R, d: r.d, rad: w.rad, sel: w.sel };
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), wd = wld(r), house = r.k === "house", arcStep = isArcId(id), i;
    var lo = layoutOf(r, bw, bh, !pk); GG = lo; var k = lo.k, px = lo.px;
    var Bs = toScr(wd.cen[0]), Cs = toScr(wd.cen[1]), Xs = wd.X.map(toScr), ink = "#2B2F3A";
    var jd = [joinP(w.j[0]), joinP(w.j[1])], roofDone = house && jd[0] >= 1 && jd[1] >= 1, allm = allMk(r, w);
    paperSheet(g, lo.sx, lo.sy, lo.sw, lo.sh);
    if (house) {   /* the walls and base are already built */
      el("rect", { x: Bs[0], y: Bs[1], width: Cs[0] - Bs[0], height: WALLH * k, fill: tex("wall_tex"), stroke: ink, "stroke-width": 6, "stroke-linejoin": "round" }, g);
      if (roofDone) el("path", { d: pathOf([Bs, Xs[0], Cs]), fill: tex("roof_tex"), stroke: ink, "stroke-width": 7, "stroke-linejoin": "round" }, g);
      else if (!w.mk[0]) txt(g, "?", (Bs[0] + Cs[0]) / 2, Bs[1] - 14, { size: "xl", anchor: "middle", fill: C.inkSoft });
    } else if (allm) {
      el("path", { d: pathOf([Bs, Xs[0], Cs, Xs[1]]), fill: S.closed ? C.goodPale : "none", stroke: S.closed ? C.goodDark : ink, "stroke-width": 7, "stroke-linejoin": "round" }, g);
    }
    /* the arcs, inked as far as the pencil has got */
    w.arcs.forEach(function (a) {
      if (!a) return; var cs = toScr(wd.cen[a.ci]), ang = a.a0 + (a.a1 - a.a0) * arcP(a);
      if (Math.abs(ang - a.a0) > 0.4) el("path", { d: arcXY(cs, a.r * k, a.a0, ang), fill: "none", stroke: a.ci ? C.coral : C.accent, "stroke-width": 7, "stroke-linecap": "round" }, g);
    });
    /* A joined to B and C (house), or the equal sides (rhombus) */
    if (house && w.mk[0]) {
      [0, 1].forEach(function (ci) {
        var c0 = toScr(wd.cen[ci]), p = jd[ci];
        if (p < 1) gline(g, c0, Xs[0], C.purple, 4, "2 10");
        if (p > 0) gline(g, c0, lerpP(c0, Xs[0], p), ink, 8);
      });
      if (S.closed && id === "mark") [0, 1].forEach(function (ci) { chip(g, (toScr(wd.cen[ci])[0] + Xs[0][0]) / 2, (toScr(wd.cen[ci])[1] + Xs[0][1]) / 2, cmS(r.R), { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark }); });
    }
    if (!house && S.closed && allm) {
      equalTicks(g, Bs, Xs[0], 1, C.goodDark, 14); equalTicks(g, Xs[0], Cs, 1, C.goodDark, 14); equalTicks(g, Cs, Xs[1], 1, C.goodDark, 14); equalTicks(g, Xs[1], Bs, 1, C.goodDark, 14);
      chip(g, (Bs[0] + Cs[0]) / 2, Bs[1], tr("eachSide", { r: r.R }), { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
    }
    /* the ruler on AB or AC, and the readings */
    if (id === "measure") {
      var cent = [(Bs[0] + Cs[0] + Xs[0][0]) / 3, (Bs[1] + Cs[1] + Xs[0][1]) / 3];
      if (id === "measure" && w.ms >= 0) {
        var from = w.ms === 0 ? Bs : Xs[0], to = w.ms === 0 ? Xs[0] : Cs;
        rulerDraw(g, { x: from[0], y: from[1], ang: angOf(from, to), cm: Math.ceil(r.R) + 1, k: k, w: 70, op: 0.88 });
      }
      [0, 1].forEach(function (ci) {
        if (!w.meas[ci] || (id === "measure" && w.ms !== ci)) return;
        var c0 = toScr(wd.cen[ci]), m = midP(c0, Xs[0]), n = unitP(subP(m, cent)), q = addP(m, mulP(n, id === "measure" ? 70 : 60));
        chip(g, q[0], q[1], tr("lineEq", { l: r.ln[ci], d: fmt(dist(wd.cen[ci], wd.X[0]), 1) }), { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
      });
    }
    /* the compass, in the arc steps: needle on the centre, pencil on the arc */
    if (arcStep && w.sel != null) {
      var ai = arcIdx(id), a = w.arcs[ai], cs2 = toScr(wd.cen[w.sel]), rad = w.rad, ang0 = arcRange(r, w.sel)[0], show = true;
      if (a && a.ci === w.sel) { rad = a.r; ang0 = a.a0 + (a.a1 - a.a0) * arcP(a); show = !(arcP(a) >= 1 && (a.t0 === 0 || now() - a.t0 > DUR + 650)); }
      if (show) compassDraw(g, cs2, polar(cs2, rad * k, ang0), { leg: Math.max(rad * k * 1.1, 230), view: 0.5, pencil: w.sel ? C.coral : C.accent });
      el("circle", { cx: cs2[0], cy: cs2[1], r: 30, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, g);
    }
    /* the points: the two centres, then the crossing once the child has found it */
    pointDot(g, Bs, r.cn[0], { r: 13, dx: -26, dy: -18, anchor: "end" });
    pointDot(g, Cs, r.cn[1], { r: 13, dx: 26, dy: -18 });
    Xs.forEach(function (Xp, ix) {
      if (!w.mk[ix] || (house && ix > 0)) return;
      var rg = anim(w.mkAt[ix], 800);
      if (rg) el("circle", { cx: Xp[0], cy: Xp[1], r: 16, fill: "none", stroke: C.good, "stroke-width": 4, class: "np-ring", style: rg }, g);
      el("circle", { cx: Xp[0], cy: Xp[1], r: 28, fill: C.goodPale, "fill-opacity": 0.7, stroke: C.good, "stroke-width": 4 }, g);
      pointDot(g, Xp, r.xn[ix], { r: 13, fill: C.good, ink: C.goodDark, dx: 26, dy: ix ? 44 : -18 });
    });
    /* the status line and the control panel */
    if (!pk) {
      if (arcStep) chip(g, lo.sx + 110, 40, tr("needle", { c: w.sel == null ? "–" : r.cn[w.sel] }), { size: "micro", minw: 200 });
      if (id === "mark") txt(g, tr("tolNote"), lo.sx + lo.sw - 12, 50, { size: "micro", anchor: "end", weight: REG, fill: C.inkSoft, maxw: lo.sw - 40 });
      var off = S.closed, a2 = arcStep ? w.arcs[arcIdx(id)] : null, drawing = !!a2 && arcP(a2) < 1;
      if (arcStep) {
        txt(g, tr("radiusW"), px, 54, { size: "micro", weight: REG, fill: C.inkSoft });
        stepper(g, "rad", px, 70, 330, 104, cmS(w.rad), function () { setRad(-1); }, function () { setRad(1); }, { off: off || drawing, minusOff: w.rad <= 2, plusOff: w.rad >= 8 });
        mkIconBtn(g, "draw", "Draw arc", px, 196, 330, 104, arcIcon, tr("bDraw"), drawArc, { kind: "primary", size: "prompt", disabled: off || drawing });
      } else if (id === "join" || (id === "mark" && r.joinToo)) {
        var nm = id === "mark" && !w.mk[0];
        bbtn(g, "joinB", "Join A to B", px, 70, 330, 104, tr("bJoinB"), function () { doJoin(0); }, { kind: "primary", size: "prompt", disabled: off || nm || !!w.j[0] });
        bbtn(g, "joinC", "Join A to C", px, 196, 330, 104, tr("bJoinC"), function () { doJoin(1); }, { kind: "primary", size: "prompt", disabled: off || nm || !!w.j[1] });
      } else if (id === "measure") {
        bbtn(g, "measB", "Measure AB", px, 70, 330, 104, tr("bMeasB"), function () { doMeasure(0); }, { kind: "primary", size: "prompt", disabled: off });
        bbtn(g, "measC", "Measure AC", px, 196, 330, 104, tr("bMeasC"), function () { doMeasure(1); }, { kind: "primary", size: "prompt", disabled: off });
      }
      bbtn(g, "undo", "Undo", px, 312, 330, 104, tr(id === "measure" ? "reset" : "undo"), function () { undoStep(); }, { kind: "ghost", size: "prompt", disabled: off || drawing || !canUndo(w, id) });
    }
  },
  pillKeys: { sayArc1: { c: "B" }, sayArc2: { c: "C", r: 5 }, sayMark: 0, sayMarkR: 0, sayJoin: 0, sayMeas: 0, sayPick: 0, mNeedle: { c: "B" }, mTapPt: { c: "B" }, mSel: { c: "B" }, mWait: 0, mAway: { d: 2.6 }, mCross: { a: "A" }, mLine: { l: "AB" }, mMeas: { l: "AB", d: 5 },
    rArc1: { r: 5, c: "B" }, rArc2: 0, rMark: { a: "A", r: 5 }, rMarkR: { r: 4 }, rJoin: { r: 5 }, rMeas: { r: 5 }, rPick: { r: 5 }, rPickAB: { r: 5 }, rPickAC: { r: 5 }, missCentre: { c: "B" }, missRad: { a: 4, r: 5 }, missPick: 0,
    ansArc: { r: 5, c: "B" }, ansMark: 0, ansJoin: 0, ansMeas: { r: 5 }, ansPick: 0, hA11: { r: 5, c: "B" }, hA12: { c: "B" }, hA13: { r: 5 }, hA21: { r: 5, c: "C" }, hA22: { c: "C" }, hA23: 0, hM1: 0, hM2: 0, hM3: 0, hMR2: 0, hMC3: 0,
    hJ1: 0, hJ2: 0, hJ3: 0, hS1: 0, hS2: 0, hS3: 0, hP1: 0, hP2: 0, hP3: { r: 5 }, hPD1: 0, hPD2: { c: "B" }, hPD3: { r: 5 } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "equal_distance_explorer" });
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
