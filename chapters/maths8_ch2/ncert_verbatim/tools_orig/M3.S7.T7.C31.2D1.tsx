// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch2_viral_newtools/class8_ch2_product_law_deriver.html ("Product Law Deriver", M3.S7.T7.C31.2D1; the HTML's own id was class8_ch2_product_law_deriver).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S7.T7.C31.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Product Law Deriver board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Product Law Deriver"></svg>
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
/* Product Law Deriver · M3.S7.T7.C31.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 14 Area.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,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"};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M3.S7.T7.C31.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Product Law Deriver
// KEY: product_law_deriver
// PICS: hero_product

/* NCERT Ganita Prakash Grade 8 ch 2 "Power Play" (plan v34, slot C31): a^m x a^n = a^(m+n).
   Learning object: TWO STRIPS OF IDENTICAL BLOCKS lying end to end on a plain ground. The child drags strip A onto strip B; the gap closes and the row
   counts itself off 1..m+n, so the exponents ADD because the blocks are COUNTED. Two sliders set the strip lengths (0..6; an empty strip is a dashed
   tray and adds nothing). Strips of different bases spring apart. A rule box runs the child's own rule on pairs it was not built on. A Letters switch
   turns the blocks into p. Everything on the board is computed from m, n and the base (exact integers; BigInt for the value of a power). */
Object.assign(STR, {
  title: ["Product Law Deriver", "गुणन नियम की खोज", "ગુણાકાર નિયમની શોધ"],
  blurb: ["Join strips of blocks. Count the row. Find the rule.", "ब्लॉक की पट्टियाँ जोड़ो। कतार गिनो। नियम खोजो।", "બ્લોકની પટ્ટીઓ જોડો. હરોળ ગણો. નિયમ શોધો."],
  finishTitle: ["Powers joined by counting", "गिनती से जुड़ी घात", "ગણતરીથી જોડાયેલી ઘાત"],
  /* the task card */
  tGuess: ["Join A ({m} blocks) and B ({n} blocks). Guess the row length.", "A ({m} ब्लॉक) और B ({n} ब्लॉक) जोड़ो। कतार की लंबाई का अंदाज़ा लगाओ।", "A ({m} બ્લોક) અને B ({n} બ્લોક) જોડો. હરોળની લંબાઈનો અંદાજ લગાવો."],
  tJoin: ["Drag strip A onto strip B. Count the row.", "पट्टी A को पट्टी B पर खींचो। कतार गिनो।", "પટ્ટી A ને પટ્ટી B પર ખેંચો. હરોળ ગણો."],
  tJoin0: ["Slide A down to 0 blocks. Then drag it onto B.", "A को 0 ब्लॉक तक सरकाओ। फिर उसे B पर खींचो।", "A ને 0 બ્લોક સુધી સરકાવો. પછી તેને B પર ખેંચો."],
  tJoinX: ["Try to join strip A onto strip B.", "पट्टी A को पट्टी B से जोड़ने की कोशिश करो।", "પટ્ટી A ને પટ્ટી B સાથે જોડવાનો પ્રયત્ન કરો."],
  tRegroup: ["Make a row of {t} blocks in two different ways.", "{t} ब्लॉक की कतार दो अलग तरीकों से बनाओ।", "{t} બ્લોકની હરોળ બે અલગ રીતે બનાવો."],
  tTypeVal: ["What number does the power stand for? Type it.", "यह घात किस संख्या के बराबर है? लिखो।", "આ ઘાત કઈ સંખ્યા બરાબર છે? લખો."],
  tLetters: ["Press Letters. The blocks become p.", "अक्षर दबाओ। ब्लॉक p बन जाएँगे।", "અક્ષર દબાવો. બ્લોક p બની જશે."],
  tType: ["{m} p's join {n} p's. How many p's in the row?", "{m} p और {n} p जुड़ते हैं। कतार में कितने p हैं?", "{m} p અને {n} p જોડાય છે. હરોળમાં કેટલા p છે?"],
  tRule: ["Type a rule for the joined count. Use m and n.", "जुड़ी कतार की गिनती का नियम लिखो। m और n लो।", "જોડાયેલી હરોળની ગણતરીનો નિયમ લખો. m અને n લો."],
  pHow: ["How was {t} found from {m} and {n}?", "{m} और {n} से {t} कैसे मिला?", "{m} અને {n} માંથી {t} કેવી રીતે મળ્યા?"],
  pEmpty: ["A has no blocks. B has {n}. How long is the row?", "A में कोई ब्लॉक नहीं। B में {n} हैं। कतार कितनी लंबी है?", "A માં બ્લોક નથી. B માં {n} છે. હરોળ કેટલી લાંબી છે?"],
  pBase: ["A student writes the row as the power shown. Right?", "एक विद्यार्थी कतार को दिखाई घात में लिखता है। सही?", "એક વિદ્યાર્થી હરોળને બતાવેલી ઘાતમાં લખે છે. સાચું?"],
  pAgree: ["For which counts is m × n the same as m + n?", "किन गिनतियों पर m × n और m + n बराबर होते हैं?", "કઈ ગણતરી પર m × n અને m + n સરખા થાય છે?"],
  pLong: ["Can a joined row be shorter than the longer strip?", "क्या जुड़ी कतार लंबी पट्टी से छोटी हो सकती है?", "શું જોડાયેલી હરોળ લાંબી પટ્ટી કરતાં ટૂંકી હોઈ શકે?"],
  /* answer options (short: they sit in a 396-unit button) */
  oAdd: ["Add: {m} + {n}", "जोड़ो: {m} + {n}", "સરવાળો: {m} + {n}"], oMul: ["Multiply: {m} × {n}", "गुणा: {m} × {n}", "ગુણાકાર: {m} × {n}"], oSub: ["Subtract: {n} − {m}", "घटाओ: {n} − {m}", "બાદબાકી: {n} − {m}"],
  oLonger: ["Never shorter", "कभी छोटी नहीं", "ક્યારેય ટૂંકી નહીં"], oSome: ["Sometimes shorter", "कभी-कभी छोटी", "ક્યારેક ટૂંકી"], oSmallB: ["Shorter if B is small", "B छोटी हो तो छोटी", "B નાની હોય તો ટૂંકી"],
  oSame: ["Still {n} blocks", "अब भी {n} ब्लॉक", "હજી {n} બ્લોક"], oMore: ["More than {n} blocks", "{n} से ज़्यादा ब्लॉक", "{n} થી વધુ બ્લોક"], oNoJoin: ["It cannot join", "यह जुड़ नहीं सकती", "તે જોડાઈ શકતી નથી"],
  oNoBase: ["No: bases differ", "नहीं: आधार अलग", "ના: આધાર અલગ"], oYesAdd: ["Yes: {m} + {n} = {t}", "हाँ: {m} + {n} = {t}", "હા: {m} + {n} = {t}"], oYesBases: ["Yes: {a} + {b} = {s}", "हाँ: {a} + {b} = {s}", "હા: {a} + {b} = {s}"],
  oOnly22: ["Only 2 and 2", "सिर्फ़ 2 और 2", "ફક્ત 2 અને 2"], oEvery: ["Every pair", "हर जोड़ी", "દરેક જોડી"], oNoPair: ["No pair", "कोई जोड़ी नहीं", "એકેય જોડી નહીં"],
  /* the message pill (44 characters at most) */
  sGuess: ["Type your guess. Then press Check.", "अंदाज़ा लिखो। फिर जाँचें दबाओ।", "અંદાજ લખો. પછી તપાસો દબાવો."],
  sJoin: ["Drag strip A onto strip B.", "पट्टी A को पट्टी B पर खींचो।", "પટ્ટી A ને પટ્ટી B પર ખેંચો."],
  sJoin0: ["Slide A to 0, then drag it onto B.", "A को 0 पर लाओ, फिर B पर खींचो।", "A ને 0 પર લાવો, પછી B પર ખેંચો."],
  sJoinX: ["Drag A towards B and watch.", "A को B की ओर खींचकर देखो।", "A ને B તરફ ખેંચીને જુઓ."],
  sRegroup: ["Use the sliders. Then join A and B.", "स्लाइडर चलाओ। फिर A और B जोड़ो।", "સ્લાઇડર ચલાવો. પછી A અને B જોડો."],
  sTypeVal: ["Multiply the chain. Type the number.", "शृंखला का गुणा करो। संख्या लिखो।", "શૃંખલાનો ગુણાકાર કરો. સંખ્યા લખો."],
  sLetters: ["Press the Letters switch.", "अक्षर स्विच दबाओ।", "અક્ષર સ્વિચ દબાવો."],
  sType: ["Type how many p's will be in the row.", "कतार में कितने p होंगे, लिखो।", "હરોળમાં કેટલા p હશે, લખો."],
  sRule: ["Type a rule. Then press Check.", "नियम लिखो। फिर जाँचें दबाओ।", "નિયમ લખો. પછી તપાસો દબાવો."],
  sPick: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  mJoined: ["Joined! Watch the row count itself.", "जुड़ गई! कतार को खुद गिनते देखो।", "જોડાઈ ગઈ! હરોળને જાતે ગણાતી જુઓ."],
  mFar: ["Drag A closer to B.", "A को B के और पास खींचो।", "A ને B ની વધુ નજીક ખેંચો."],
  mNeed0: ["Slide A down to 0 first.", "पहले A को 0 तक सरकाओ।", "પહેલાં A ને 0 સુધી સરકાવો."],
  mBadSum: ["That row has {t}. Make {r}.", "इस कतार में {t} हैं। {r} बनाओ।", "આ હરોળમાં {t} છે. {r} બનાવો."],
  mSameSplit: ["Try a different split of {t}.", "{t} को दूसरे तरीके से बाँटो।", "{t} ને બીજી રીતે વહેંચો."],
  mTry2: ["Good! One more way to make {t}.", "बढ़िया! {t} बनाने का एक और तरीका।", "સરસ! {t} બનાવવાની એક વધુ રીત."],
  mSprang: ["The blocks differ, so they spring apart.", "ब्लॉक अलग हैं, इसलिए पट्टियाँ हट गईं।", "બ્લોક અલગ છે, તેથી પટ્ટીઓ હટી ગઈ."],
  rGuess: ["Guess saved. Now join the strips.", "अंदाज़ा सहेजा। अब पट्टियाँ जोड़ो।", "અંદાજ સાચવ્યો. હવે પટ્ટીઓ જોડો."],
  rJoinHit: ["{t} blocks! Your guess was right.", "{t} ब्लॉक! तुम्हारा अंदाज़ा सही था।", "{t} બ્લોક! તમારો અંદાજ સાચો હતો."],
  rJoinMiss: ["{t} blocks. You guessed {g}.", "{t} ब्लॉक। तुमने {g} सोचा था।", "{t} બ્લોક. તમે {g} ધાર્યા હતા."],
  rJoinN: ["The row has {t} blocks.", "कतार में {t} ब्लॉक हैं।", "હરોળમાં {t} બ્લોક છે."],
  rRegroup: ["Two ways, one row: {t} blocks!", "दो तरीके, एक कतार: {t} ब्लॉक!", "બે રીતે, એક હરોળ: {t} બ્લોક!"],
  rEmpty: ["A adds nothing. The row stays {t}.", "A कुछ नहीं जोड़ती। कतार {t} रही।", "A કંઈ ઉમેરતી નથી. હરોળ {t} રહી."],
  rRefuse: ["Right: only equal bases can join.", "सही: सिर्फ़ एक-से आधार जुड़ते हैं।", "સાચું: ફક્ત સરખા આધાર જોડાય છે."],
  rTypeVal: ["Yes! {b} to the power {e} = {v}.", "हाँ! {b} की घात {e} = {v}।", "હા! {b} ની ઘાત {e} = {v}."],
  rType: ["Yes! {t} p's in the row.", "हाँ! कतार में {t} p हैं।", "હા! હરોળમાં {t} p છે."],
  rLetters: ["Now the blocks are letters.", "अब ब्लॉक अक्षर हैं।", "હવે બ્લોક અક્ષર છે."],
  rRule: ["Your rule fits all three pairs!", "तुम्हारा नियम तीनों जोड़ियों पर सही है!", "તમારો નિયમ ત્રણેય જોડી પર સાચો છે!"],
  rPickHow: ["Right! Joining adds the counts.", "सही! जोड़ने पर गिनतियाँ जुड़ती हैं।", "સાચું! જોડવાથી ગણતરી ઉમેરાય છે."],
  rPickEmpty: ["Right! Nothing was added.", "सही! कुछ नहीं जुड़ा।", "સાચું! કંઈ ઉમેરાયું નહીં."],
  rPickBase: ["Right! Bases must match to join.", "सही! जुड़ने के लिए आधार एक-से हों।", "સાચું! જોડવા માટે આધાર સરખા જોઈએ."],
  rPickAgree: ["Right! Only 2 and 2 agree.", "सही! सिर्फ़ 2 और 2 मेल खाते हैं।", "સાચું! ફક્ત 2 અને 2 મળે છે."],
  rPickLong: ["Right! Joining only adds blocks.", "सही! जोड़ने से ब्लॉक बढ़ते ही हैं।", "સાચું! જોડવાથી બ્લોક વધે જ છે."],
  xVal: ["Multiply one block at a time.", "एक-एक ब्लॉक करके गुणा करो।", "એક-એક બ્લોક કરીને ગુણો."],
  xType: ["You said {y}. The row has {t}.", "तुमने {y} कहा। कतार में {t} हैं।", "તમે {y} કહ્યું. હરોળમાં {t} છે."],
  xRule: ["Breaks at {m}, {n}: rule {a}, row {t}.", "{m}, {n} पर टूटा: नियम {a}, कतार {t}।", "{m}, {n} પર તૂટ્યો: નિયમ {a}, હરોળ {t}."],
  xPickHow: ["Count the blocks in the row again.", "कतार के ब्लॉक फिर गिनो।", "હરોળના બ્લોક ફરી ગણો."],
  xPickEmpty: ["Look at what the empty strip adds.", "देखो खाली पट्टी क्या जोड़ती है।", "જુઓ ખાલી પટ્ટી શું ઉમેરે છે."],
  xPickBase: ["Compare the number on each block.", "हर ब्लॉक की संख्या की तुलना करो।", "દરેક બ્લોકની સંખ્યા સરખાવો."],
  xPickBaseV: ["{x} × {y} = {p}, not a power of {a}.", "{x} × {y} = {p}, {a} की घात नहीं।", "{x} × {y} = {p}, {a} ની ઘાત નથી."],
  xPickAgree: ["Try 3 and 4: 12 against 7.", "3 और 4 लो: 12 बनाम 7।", "3 અને 4 લો: 12 સામે 7."],
  xPickLong: ["Each join adds at least one block.", "हर जोड़ में कम से कम एक ब्लॉक जुड़ता है।", "દરેક જોડમાં ઓછામાં ઓછો એક બ્લોક ઉમેરાય છે."],
  aJoin: ["Here is the joined row.", "यह रही जुड़ी कतार।", "આ રહી જોડાયેલી હરોળ."],
  aVal: ["The number is {v}.", "संख्या {v} है।", "સંખ્યા {v} છે."],
  aType: ["The row has {t} p's.", "कतार में {t} p हैं।", "હરોળમાં {t} p છે."],
  aRule: ["Add the counts: m + n.", "गिनतियाँ जोड़ो: m + n।", "ગણતરી ઉમેરો: m + n."],
  aPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting, strategic, specific */
  hGu1: ["Look at how many blocks each strip has.", "देखो हर पट्टी में कितने ब्लॉक हैं।", "જુઓ દરેક પટ્ટીમાં કેટલા બ્લોક છે."],
  hGu2: ["Joining puts every block in one row.", "जोड़ने पर सब ब्लॉक एक कतार में आते हैं।", "જોડવાથી બધા બ્લોક એક હરોળમાં આવે છે."],
  hGu3: ["Count A's {m} blocks and B's {n} blocks.", "A के {m} और B के {n} ब्लॉक गिनो।", "A ના {m} અને B ના {n} બ્લોક ગણો."],
  hJo1: ["Grab the round handle under strip A.", "पट्टी A के नीचे का गोल हैंडल पकड़ो।", "પટ્ટી A નીચેનું ગોળ હેન્ડલ પકડો."],
  hJo2: ["Drag A to the left side of strip B.", "A को B के बाईं ओर तक खींचो।", "A ને B ની ડાબી બાજુ સુધી ખેંચો."],
  hJo3: ["Let go when A touches B.", "A के B को छूते ही छोड़ दो।", "A, B ને અડે ત્યારે છોડી દો."],
  hJ01: ["Slide the A handle all the way to 0.", "A का हैंडल पूरा 0 तक सरकाओ।", "A નું હેન્ડલ પૂરું 0 સુધી સરકાવો."],
  hJ02: ["A strip with no blocks is a dashed tray.", "बिना ब्लॉक की पट्टी एक बिंदीदार ट्रे है।", "બ્લોક વગરની પટ્ટી એક ટપકાંવાળી ટ્રે છે."],
  hJ03: ["Now drag the tray onto strip B.", "अब ट्रे को पट्टी B पर खींचो।", "હવે ટ્રેને પટ્ટી B પર ખેંચો."],
  hJX1: ["Look at the number on each block.", "हर ब्लॉक की संख्या देखो।", "દરેક બ્લોકની સંખ્યા જુઓ."],
  hJX2: ["Drag A close to B and let go.", "A को B के पास लाकर छोड़ो।", "A ને B ની નજીક લાવી છોડો."],
  hJX3: ["A shows {a}s and B shows {b}s.", "A पर {a} और B पर {b} हैं।", "A પર {a} અને B પર {b} છે."],
  hRg1: ["The row needs {t} blocks in all.", "कतार में कुल {t} ब्लॉक चाहिए।", "હરોળમાં કુલ {t} બ્લોક જોઈએ."],
  hRg2: ["Slide A and B so they add to {t}.", "A और B को {t} के जोड़ पर सरकाओ।", "A અને B ને {t} ના સરવાળે સરકાવો."],
  hRg3: ["Try A = {x} and B = {y}, then join.", "A = {x} और B = {y} लो, फिर जोड़ो।", "A = {x} અને B = {y} લો, પછી જોડો."],
  hTv1: ["Read the chain under the row.", "कतार के नीचे की शृंखला पढ़ो।", "હરોળ નીચેની શૃંખલા વાંચો."],
  hTv2: ["Multiply from the left, one at a time.", "बाईं ओर से एक-एक करके गुणा करो।", "ડાબેથી એક-એક કરીને ગુણો."],
  hTv3: ["{b} × {b} = {bb}, then × {b} again.", "{b} × {b} = {bb}, फिर × {b} करो।", "{b} × {b} = {bb}, પછી × {b} કરો."],
  hLt1: ["Find the Letters switch below.", "नीचे अक्षर स्विच ढूँढो।", "નીચે અક્ષર સ્વિચ શોધો."],
  hLt2: ["It turns the numbers into a letter.", "यह संख्याओं को अक्षर बना देता है।", "તે સંખ્યાઓને અક્ષર બનાવે છે."],
  hLt3: ["Press Letters once.", "अक्षर एक बार दबाओ।", "અક્ષર એક વાર દબાવો."],
  hTy1: ["Each strip is a run of p blocks.", "हर पट्टी p ब्लॉक की एक कतार है।", "દરેક પટ્ટી p બ્લોકની હરોળ છે."],
  hTy2: ["Joining puts all the p's in one row.", "जोड़ने पर सब p एक कतार में आते हैं।", "જોડવાથી બધા p એક હરોળમાં આવે છે."],
  hTy3: ["Add {m} and {n}.", "{m} और {n} जोड़ो।", "{m} અને {n} ઉમેરો."],
  hRu1: ["m is A's blocks. n is B's blocks.", "m है A के ब्लॉक। n है B के ब्लॉक।", "m એટલે A ના બ્લોક. n એટલે B ના બ્લોક."],
  hRu2: ["Think how the counts combine on joining.", "सोचो जोड़ने पर गिनतियाँ कैसे मिलती हैं।", "વિચારો જોડતાં ગણતરી કેવી રીતે મળે છે."],
  hRu3: ["The row holds A's blocks and B's blocks.", "कतार में A और B दोनों के ब्लॉक होते हैं।", "હરોળમાં A અને B બંનેના બ્લોક હોય છે."],
  hPh1: ["Look at the counted row.", "गिनी हुई कतार देखो।", "ગણેલી હરોળ જુઓ."],
  hPh2: ["The row holds A's blocks, then B's.", "कतार में पहले A के, फिर B के ब्लॉक हैं।", "હરોળમાં પહેલાં A ના, પછી B ના બ્લોક છે."],
  hPh3: ["{m} and {n} together make {t}.", "{m} और {n} मिलकर {t} बनते हैं।", "{m} અને {n} મળીને {t} થાય છે."],
  hPe1: ["Look at the dashed tray.", "बिंदीदार ट्रे को देखो।", "ટપકાંવાળી ટ્રે જુઓ."],
  hPe2: ["How many blocks does it carry?", "इसमें कितने ब्लॉक हैं?", "તેમાં કેટલા બ્લોક છે?"],
  hPe3: ["0 blocks added to {n} still make {n}.", "{n} में 0 ब्लॉक जोड़ने पर भी {n} रहते हैं।", "{n} માં 0 બ્લોક ઉમેરવાથી પણ {n} રહે છે."],
  hPb1: ["Look at the number on each block.", "हर ब्लॉक की संख्या देखो।", "દરેક બ્લોકની સંખ્યા જુઓ."],
  hPb2: ["One power needs the same number each time.", "एक घात में हर बार एक-सी संख्या चाहिए।", "એક ઘાતમાં દર વખતે સરખી સંખ્યા જોઈએ."],
  hPb3: ["A has {a}s and B has {b}s: not the same.", "A पर {a} और B पर {b}: एक-से नहीं।", "A પર {a} અને B પર {b}: સરખા નથી."],
  hPa1: ["Try some pairs of counts.", "कुछ गिनतियों की जोड़ियाँ आज़माओ।", "કેટલીક ગણતરીની જોડીઓ અજમાવો."],
  hPa2: ["Compare m × n with m + n each time.", "हर बार m × n और m + n की तुलना करो।", "દર વખતે m × n અને m + n સરખાવો."],
  hPa3: ["Test 2 and 2, then 2 and 3.", "2 और 2 आज़माओ, फिर 2 और 3।", "2 અને 2 અજમાવો, પછી 2 અને 3."],
  hPl1: ["Think about what joining does.", "सोचो जोड़ने से क्या होता है।", "વિચારો જોડવાથી શું થાય છે."],
  hPl2: ["Does joining remove any block?", "क्या जोड़ने से कोई ब्लॉक हटता है?", "શું જોડવાથી કોઈ બ્લોક હટે છે?"],
  hPl3: ["Each strip has at least one block.", "हर पट्टी में कम से कम एक ब्लॉक है।", "દરેક પટ્ટીમાં ઓછામાં ઓછો એક બ્લોક છે."],
  /* the working card */
  wCount: ["{m} blocks + {n} blocks = {t} blocks.", "{m} ब्लॉक + {n} ब्लॉक = {t} ब्लॉक।", "{m} બ્લોક + {n} બ્લોક = {t} બ્લોક."],
  wChain: ["{c} = {v}", "{c} = {v}", "{c} = {v}"],
  wPow: ["{b} to the power {m} × {b} to the power {n} = {b} to the power {t}.", "{b} की घात {m} × {b} की घात {n} = {b} की घात {t}।", "{b} ની ઘાત {m} × {b} ની ઘાત {n} = {b} ની ઘાત {t}."],
  wEmpty: ["The empty strip adds 0 blocks, so the row stays {n}.", "खाली पट्टी 0 ब्लॉक जोड़ती है, इसलिए कतार {n} रहती है।", "ખાલી પટ્ટી 0 બ્લોક ઉમેરે છે, તેથી હરોળ {n} રહે છે."],
  wBase: ["{x} × {y} = {p}, and {p} is not a power of {a}.", "{x} × {y} = {p}, और {p} संख्या {a} की घात नहीं है।", "{x} × {y} = {p}, અને {p} એ {a} ની ઘાત નથી."],
  wRule: ["Row length = m + n. For {m} and {n}: {t}.", "कतार की लंबाई = m + n। {m} और {n} पर: {t}।", "હરોળની લંબાઈ = m + n. {m} અને {n} પર: {t}."],
  wMul: ["Multiplying would need {k} blocks, but the row has {t}.", "गुणा करने पर {k} ब्लॉक चाहिए, पर कतार में {t} हैं।", "ગુણાકારથી {k} બ્લોક જોઈએ, પણ હરોળમાં {t} છે."],
  wLong: ["Joining never removes a block, so the row only grows.", "जोड़ने से कोई ब्लॉक नहीं हटता, इसलिए कतार बढ़ती ही है।", "જોડવાથી કોઈ બ્લોક હટતો નથી, તેથી હરોળ વધે જ છે."],
  wAgree: ["m × n = m + n only for 2 and 2 (in 1 to 5).", "1 से 5 में m × n = m + n सिर्फ़ 2 और 2 पर होता है।", "1 થી 5 માં m × n = m + n ફક્ત 2 અને 2 પર થાય છે."],
  /* labels on the board */
  lbl: ["{x}: {n}", "{x}: {n}", "{x}: {n}"],
  lettersW: ["Letters", "अक्षर", "અક્ષર"], apart: ["Pull apart", "अलग करो", "અલગ કરો"],
  ansBlocks: ["Blocks in the row", "कतार में ब्लॉक", "હરોળમાં બ્લોક"], ansNum: ["The number", "संख्या", "સંખ્યા"], ansP: ["p's in the row", "कतार में p", "હરોળમાં p"],
  ruleLab: ["Row length =", "कतार की लंबाई =", "હરોળની લંબાઈ ="], pairLab: ["m = {m}, n = {n}", "m = {m}, n = {n}", "m = {m}, n = {n}"],
  colRow: ["row {v}", "कतार {v}", "હરોળ {v}"], colRule: ["rule {v}", "नियम {v}", "નિયમ {v}"],
  youW: ["You: {v}", "तुम: {v}", "તમે: {v}"], rowW: ["Row: {v}", "कतार: {v}", "હરોળ: {v}"],
  notPow: ["{x} × {y} = {p}: not a power of {a}", "{x} × {y} = {p}: {a} की घात नहीं", "{x} × {y} = {p}: {a} ની ઘાત નથી"],
  reasonSame: ["One power needs the same number on every block.", "एक घात के लिए हर ब्लॉक पर एक-सी संख्या चाहिए।", "એક ઘાત માટે દરેક બ્લોક પર સરખી સંખ્યા જોઈએ."],
  mulNeed: ["{k} blocks needed, only {t} here", "{k} ब्लॉक चाहिए, यहाँ सिर्फ़ {t}", "{k} બ્લોક જોઈએ, અહીં ફક્ત {t}"],
  baseNote: ["After the dot: the value of blocks of 2", "बिंदु के बाद: 2 के ब्लॉक का मान", "ટપકા પછી: 2 ના બ્લોકનું મૂલ્ય"],
  claimW: ["Student writes:", "विद्यार्थी लिखता है:", "વિદ્યાર્થી લખે છે:"]
});

/* A = blocks in strip A, B = blocks in strip B, b = base of A (b2 = base of B when different), t = target row length (regroup), ans = the right option key */
var RR = [
  { steps: ["guess", "join", "pickHow"], b: 2, A: 2, B: 3, ord: ["oMul", "oAdd", "oSub"], ans: "oAdd", mulHint: 1 },
  { steps: ["regroup", "typeVal", "pickLong"], b: 3, A: 3, B: 2, t: 7, sl: "AB", ord: ["oSome", "oSmallB", "oLonger"], ans: "oLonger" },
  { steps: ["join", "pickEmpty"], b: 3, A: 2, B: 3, sl: "A", needM: 0, ord: ["oMore", "oSame", "oNoJoin"], ans: "oSame" },
  { steps: ["join", "pickBase"], b: 2, b2: 5, A: 3, B: 2, ord: ["oNoBase", "oYesAdd", "oYesBases"], ans: "oNoBase", claim: 1 },
  { steps: ["rule", "pickAgree"], rule: 1, pairs: [[2, 3], [3, 1], [4, 2]], ord: ["oEvery", "oNoPair", "oOnly22"], ans: "oOnly22" },
  { steps: ["letters", "type", "join"], b: 3, A: 4, B: 6, lett: 1 }
];
var CA = C.accent, CB = C.coral, PA = C.accentPale, PB = "#FBE4DF";
var G = { bw: 1472, bh: 520, p: 96, s: 78, top: 124, ctrlY: 386, ax: 44, bx: 700, A0: 44, B0: 700, contact: 600, knob: [0, 0], sl: [], canDrag: false, compact: false };
var DIG = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "back"], RK = ["m", "n", "+", "−", "×", "1", "2", "3", "back", "clr"];

function bigPow(b, e) { var r = BigInt(1), i; for (i = 0; i < e; i++) r = r * BigInt(b); return r.toString(); }
function stepIx(r, id) { return r.steps.indexOf(id); }
function passed(r, id) { var k = stepIx(r, id); return k >= 0 && (k < S.si || (S.closed && k <= S.si)); }
function symOf(r, w, second) { return w.letters ? "p" : String(second && r.b2 ? r.b2 : r.b); }
function tOf(w) { return w.m + w.n; }
function optText(r, k) {
  var m = r.A, n = r.B, t = m + n;
  return tr(k, { m: m, n: n, t: t, a: r.b, b: r.b2, s: r.b2 ? r.b + r.b2 : 0 });
}
function powTxt(g, base, ex, x, y, size, fill, anchor) {   /* base with a smaller RAISED exponent: returns the total width */
  var es = Math.max(31, Math.round(size * 0.62)), bwd = measure(base, size), ew = measure(ex, es), tot = bwd + 3 + ew;
  var x0 = anchor === "middle" ? x - tot / 2 : anchor === "end" ? x - tot : x;
  txt(g, base, x0, y, { fill: fill }).setAttribute("font-size", size);
  txt(g, ex, x0 + bwd + 3, y - size * 0.46, { fill: fill }).setAttribute("font-size", es);
  return tot;
}
function numTxt(g, s, x, y, size, fill, anchor) { txt(g, s, x, y, { fill: fill, anchor: anchor || "start" }).setAttribute("font-size", size); }

/* ---- the exact rule evaluator (no eval): + - x, juxtaposition multiplies, digits make numbers, letters are m and n ---- */
function evalRule(s, m, n) {
  var i = 0;
  function pk() { return s.charAt(i); }
  function isF(c) { return c === "m" || c === "n" || (c >= "0" && c <= "9"); }
  function fac() {
    var c = pk(), v;
    if (c === "m") { i++; return m; } if (c === "n") { i++; return n; }
    if (c >= "0" && c <= "9") { v = 0; while (pk() >= "0" && pk() <= "9") { v = v * 10 + (+pk()); i++; } return v; }
    return NaN;
  }
  function term() { var v = fac(), f; while (isF(pk()) || pk() === "×") { if (pk() === "×") i++; f = fac(); v = v * f; } return v; }
  function expr() { var v = term(), op, t2; while (pk() === "+" || pk() === "−") { op = pk(); i++; t2 = term(); v = op === "+" ? v + t2 : v - t2; } return v; }
  if (!s) return null;
  var res = expr(); return (i !== s.length || res !== res) ? null : res;
}
function runRule(r, s) {
  var rows = [], bad = null;
  r.pairs.forEach(function (pr) {
    var v = evalRule(s, pr[0], pr[1]), t = pr[0] + pr[1], ok = v === t; rows.push({ m: pr[0], n: pr[1], v: v, t: t, ok: ok });
    if (!ok && !bad) bad = { m: pr[0], n: pr[1], a: v, t: t };
  });
  return { rows: rows, bad: bad };
}
function ruleShow(s) { return s.replace(/([+−×])/g, " $1 ").replace(/^ +| +$/g, ""); }

/* ---- where the two strips are: apart, dragged, sliding together, springing back ---- */
function targets(w) {
  var p = G.p, m = w.m, n = w.n, t = m + n, wA = Math.max(m, 1) * p, wB = Math.max(n, 1) * p, B0 = G.bw - 44 - wB, left = (G.bw - t * p) / 2;
  return { A0: 44, B0: B0, A1: left, B1: left + m * p, contact: B0 - wA, wA: wA, wB: wB };
}
function curPos(w) {
  var q = targets(w), fused = w.joined || w.rep, tg = fused ? [q.A1, q.B1] : [q.A0, q.B0], t;
  if (w.refuseAt) {
    t = now() - w.refuseAt;
    if (t < 220) return [w.dropX + (q.contact - w.dropX) * ease(t / 220), q.B0];
    if (t < 520) return [q.contact + (q.A0 - q.contact) * ease((t - 220) / 300), q.B0];
  }
  if (w.drag) return [w.dx, q.B0];
  if (w.anim) { t = (now() - w.anim.t0) / w.anim.ms; if (t < 1) { var e = ease(t); return [w.anim.fa + (tg[0] - w.anim.fa) * e, w.anim.fb + (tg[1] - w.anim.fb) * e]; } }
  return tg;
}
function fusedP(w) {
  var f = (w.joined || w.rep) ? 1 : 0, t;
  if (w.anim) { t = (now() - w.anim.t0) / w.anim.ms; if (t < 1) return f ? ease(t) : 1 - ease(t); }
  return f;
}
function startAnim(w, ms) { var c = curPos(w); w.anim = { t0: now(), fa: c[0], fb: c[1], ms: ms }; }
function setLen(w, which, v) {
  v = clampN(v, 0, 6); if (w[which] === v) return;
  w[which] = v; w.joined = false; w.rep = false; w.anim = null; w.refused = false; w.refuseAt = 0; sfx.tick();
}
function slVal(i, x) { var sl = G.sl[i]; return sl ? clampN(Math.round((x - sl.x0) / sl.step), 0, 6) : 0; }
function canDrag(r, id, w) { return (id === "join" || id === "regroup") && !w.joined && !S.closed && !(w.refuseAt && now() - w.refuseAt < 520); }
function doJoin(r, w, id) {
  var t = tOf(w), k;
  startAnim(w, 450); w.joined = true; w.rep = false; w.joinAt = now(); w.drag = false; sfx.fold(); tween(450 + 120 * t + 300);
  if (id === "regroup") {
    if (t !== r.t) { say(tr("mBadSum", { t: t, r: r.t }), "info"); return; }
    if (w.splits.indexOf(w.m) >= 0) { say(tr("mSameSplit", { t: r.t }), "info"); return; }
    w.splits.push(w.m); say(w.splits.length >= 2 ? tr("rRegroup", { t: r.t }) : tr("mTry2", { t: r.t }), "good"); return;
  }
  say(tr("mJoined"), "info");
}
function refuse(w) {
  w.refuseAt = now(); w.dropX = w.dx; w.drag = false; w.refused = true; w.anim = null; sfx.miss(); tween(700); say(tr("mSprang"), "info");
}
function startReplay(w) { startAnim(w, 250); w.rep = true; w.joinAt = 0; tween(300); }   /* a short slide, the count already on the board: a long replay would redraw the page for seconds */

function numKey(key) {
  var w = S.w, id = stepId(); sfx.tick();
  if (key === "back") w.num = w.num.slice(0, -1); else if (w.num.length < (id === "typeVal" ? 5 : 3)) w.num = w.num === "0" ? key : w.num + key;
}
function ruleKey(key) {
  var w = S.w; sfx.tick(); w.tests = null;
  if (key === "back") w.rule = w.rule.slice(0, -1); else if (key === "clr") w.rule = ""; else if (w.rule.length < 11) w.rule += key;
}
function keyRow(g, bw, py, keys, onKey) {
  var x0 = 44, tot = bw - 88, kg = 10, n = keys.length, kw = (tot - (n - 1) * kg) / n;
  keys.forEach(function (key, i) {
    var x = x0 + i * (kw + kg);
    if (key === "back") mkIconBtn(g, "k:back", "delete", x, py, kw, TOUCH, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
      el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
    }, null, function () { onKey("back"); }, { kind: "ghost" });
    else bbtn(g, "k:" + key, key === "clr" ? "clear" : key, x, py, kw, TOUCH, key === "clr" ? "C" : key, function () { onKey(key); }, { kind: "ghost", size: "xl" });
  });
}
function entryBox(g, x, y, w, h, text, on) {   /* a white box that shows what the child typed, with a caret */
  el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: "url(#gPale)", stroke: C.accent, "stroke-width": 3 }, g);
  var tw = measure(text, T.prompt), fit = text && tw > w - 60;
  numTxt(g, text, x + 24, y + h / 2 + T.prompt * 0.35, fit ? T.label : T.prompt, C.ink);
  if (on) el("rect", { x: x + 28 + (fit ? measure(text, T.label) : tw), y: y + h / 2 - 22, width: 4, height: 44, rx: 2, fill: C.accent }, g);
}
function bracket(g, x0, x1, y, col, label) {
  el("path", { d: "M" + x0 + " " + (y + 14) + " V" + y + " H" + x1 + " V" + (y + 14), fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
  chip(g, (x0 + x1) / 2, y - 34, label, { size: "micro", stroke: col, ink: col });
}
function blocks(g, x, y, cnt, s, p, col, sym, gs, op) {
  for (var i = 0; i < cnt; i++) {
    el("rect", { x: x + i * p + (p - s) / 2, y: y, width: s, height: s, rx: 14, fill: col, opacity: op }, g);
    txt(g, sym, x + i * p + p / 2, y + s / 2 + gs * 0.35, { anchor: "middle", fill: "#fff" }).setAttribute("font-size", gs);
  }
}
function tray(g, x, y, s, p, col, op) { el("rect", { x: x + (p - s) / 2, y: y, width: s, height: s, rx: 14, fill: "none", stroke: col, "stroke-width": 5, "stroke-dasharray": "10 10", opacity: op }, g); }
function chainDraw(g, cx, y, r, w, size) {   /* b x b x b ... in the two strip colours */
  var m = w.m, t = tOf(w), symA = symOf(r, w, false), symB = symOf(r, w, true), sep = " × ", tot = 0, i, x;
  if (t === 0) { numTxt(g, "1", cx, y, size, C.ink, "middle"); return; }
  var wa = measure(symA, size), wb = measure(symB, size), ws = measure(sep, size);
  tot = m * wa + (t - m) * wb + (t - 1) * ws; while (tot > G.bw - 100 && size > 31) { size -= 3; wa = measure(symA, size); wb = measure(symB, size); ws = measure(sep, size); tot = m * wa + (t - m) * wb + (t - 1) * ws; }
  x = cx - tot / 2;
  for (i = 0; i < t; i++) {
    var sy = i < m ? symA : symB, ww = i < m ? wa : wb; numTxt(g, sy, x, y, size, i < m ? CA : CB); x += ww;
    if (i < t - 1) { numTxt(g, "×", x + ws / 2, y, size, C.inkSoft, "middle"); x += ws; }
  }
}

function stripBoard(g, bw, bh, r, w, id, pk) {
  var m = w.m, n = w.n, t = tOf(w), ctrlY = bh - 28 - TOUCH, top = 124 + clampN((bh - 520) / 3, 0, 40), p = Math.min(96, Math.floor((bw - 88) / 13.6));
  var keyStep = id === "guess" || id === "typeVal" || id === "type", fusedNow = w.joined || w.rep, compact = keyStep && fusedNow;
  var s = compact ? 56 : keyStep ? Math.min(p - 10, 86) : clampN(ctrlY - 22 - 162 - top, 56, p - 10), gs = clampN(Math.round(s * 0.56), 31, 46);
  G.bw = bw; G.bh = bh; G.p = p; G.s = s; G.top = top; G.ctrlY = ctrlY;
  var pos = curPos(w), ax = pos[0], bx = pos[1], fp = fusedP(w), q = targets(w), symA = symOf(r, w, false), symB = symOf(r, w, true);
  var cnt = 0, counted = false, i;
  if (fusedNow) cnt = fp < 1 ? 0 : w.joinAt ? clampN(Math.floor((now() - w.joinAt - 450) / 120), 0, t) : t;
  counted = fusedNow && fp >= 1 && cnt >= t;
  G.ax = ax; G.bx = bx; G.A0 = q.A0; G.B0 = q.B0; G.contact = q.contact; G.wA = q.wA;
  var canD = canDrag(r, id, w) && !pk; G.canDrag = canD;
  /* the ground */
  el("rect", { x: 44, y: top + s + 8, width: bw - 88, height: 8, rx: 4, fill: C.hair }, g);
  /* brackets and counts */
  var showA = !(m === 0 && fusedNow && fp > 0.5), showB = !(n === 0 && fusedNow && fp > 0.5), yB = top - 16;
  if (showA) bracket(g, ax + 6, ax + Math.max(m, 1) * p - 6, yB, CA, fusedNow && fp > 0.5 ? String(m) : tr("lbl", { x: "A", n: m }));
  if (showB) bracket(g, bx + 6, bx + Math.max(n, 1) * p - 6, yB, CB, fusedNow && fp > 0.5 ? String(n) : tr("lbl", { x: "B", n: n }));
  /* B first (A is drawn last: it carries the drag handle) */
  if (n === 0) tray(g, bx, top, s, p, CB, 1 - fp); else blocks(g, bx, top, n, s, p, CB, symB, gs);
  /* guide arrow across the gap */
  if (canD && !w.drag) {
    var gx0 = ax + q.wA + 14, gx1 = bx - 18, gy = top + s / 2;
    if (gx1 - gx0 > 40) { gline(g, [gx0, gy], [gx1, gy], C.accentLight, 5, "2 12"); el("path", { d: "M" + (gx1 - 14) + " " + (gy - 12) + " L" + gx1 + " " + gy + " L" + (gx1 - 14) + " " + (gy + 12), fill: "none", stroke: C.accentLight, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); }
  }
  /* the count under the row, then the chain and the single power */
  var nY = top + s + 44;
  if (id !== "typeVal" && (counted || (fusedNow && cnt > 0))) {
    var left = q.A1;
    for (i = 1; i <= cnt; i++) numTxt(g, String(i), left + (i - 1) * p + p / 2, nY, T.micro, i <= m ? CA : CB, "middle");
  }
  var showRes = counted && id !== "type" && !(compact && id !== "typeVal");
  var cY = nY + 54, pY = cY + 74;
  if (id === "typeVal" && compact) { cY = top + s + 56; pY = cY + 78; }
  if (showRes) {
    var b = String(r.b), v = bigPow(r.b, t), showV = !w.letters && r.b && (stepIx(r, "typeVal") < 0 || passed(r, "typeVal")), eq = showV ? "= " + v : "";
    chainDraw(g, bw / 2, cY, r, w, 40);
    var pw = measure(symA, 56) + 3 + measure(String(t), 35), ew = showV ? measure(eq, 56) + 16 : 0, x0 = (bw - pw - ew) / 2;
    if (id === "typeVal" && !S.closed) { x0 = 44; }
    powTxt(g, symA, String(t), x0, pY, 56, C.ink, "start");
    if (showV) numTxt(g, eq, x0 + pw + 16, pY, 56, C.ink);
    if (id === "typeVal" && !S.closed) {
      var ex = x0 + pw + 40; numTxt(g, "=", ex, pY, 56, C.ink); entryBox(g, ex + 56, pY - 58, Math.min(420, bw - ex - 56 - 44), 84, w.num, true);
    }
  }
  if (id === "regroup" && w.splits.length) {   /* the regroupings found so far */
    var cx2 = bw - 44; w.splits.slice().reverse().forEach(function (mm) { var lab = mm + " + " + (r.t - mm), cw = chip(g, cx2 - (measure(lab, T.micro) + 34) / 2, pY - 12, lab, { fill: C.goodPale, stroke: C.good, ink: C.goodDark }); cx2 -= cw + 12; });
  }
  /* round-specific overlays */
  if (r.b2 && w.refused) {   /* different bases: the gap shows why */
    var nx = (ax + q.wA + bx) / 2, ny = top + s / 2; el("path", { d: "M" + (nx - 22) + " " + (ny - 10) + " H" + (nx + 22) + " M" + (nx - 22) + " " + (ny + 10) + " H" + (nx + 22) + " M" + (nx + 14) + " " + (ny - 26) + " L" + (nx - 14) + " " + (ny + 26), stroke: C.coral, "stroke-width": 7, "stroke-linecap": "round" }, g);
    var dy = r.claim && pk ? 22 : 0, rl = wrapLines(tr("reasonSame"), bw - 120, T.micro, REG); rl.slice(0, 2).forEach(function (ln, k) { txt(g, ln, bw / 2, cY + dy + k * 38, { size: "micro", anchor: "middle", weight: REG, fill: C.ink }); });
    var A8 = bigPow(r.b, w.m), B25 = bigPow(r.b2, w.n), P = String(BigInt(A8) * BigInt(B25)), np = tr("notPow", { x: A8, y: B25, p: P, a: r.b });
    txt(g, np, bw / 2, pY + 10 + dy, { size: "label", anchor: "middle", fill: C.coralDark, maxw: bw - 100, sizes: ["label", "micro"] });
  }
  if (r.claim && pk) {   /* the student's claim */
    var cw2 = measure(tr("claimW"), T.micro) + 18 + measure(String(r.b), 56) + 3 + measure(String(r.A + r.B), 35), cx0 = (bw - cw2) / 2;
    txt(g, tr("claimW"), cx0, nY + 6, { size: "micro", fill: C.inkSoft, weight: REG });
    powTxt(g, String(r.b), String(r.A + r.B), cx0 + measure(tr("claimW"), T.micro) + 18, nY + 12, 56, C.coral, "start");
  }
  if (r.mulHint && pk && S.chosen != null && r.ord[S.chosen] === "oMul") {   /* what multiplying would claim: the last slot has no block */
    var kk = r.A * r.B, sp = Math.min(70, (bw - 88) / kk), sx0 = 44, sy = pY + 24, j;
    for (j = 0; j < kk; j++) el("rect", { x: sx0 + j * sp + 4, y: sy, width: sp - 8, height: sp - 8, rx: 10, fill: j < t ? (j < m ? PA : PB) : "none", stroke: j < t ? (j < m ? CA : CB) : C.coral, "stroke-width": 4, "stroke-dasharray": j < t ? null : "8 8" }, g);
    txt(g, tr("mulNeed", { k: kk, t: t }), sx0 + kk * sp + 16, sy + sp / 2 + 6, { size: "micro", fill: C.coralDark, maxw: bw - 44 - (sx0 + kk * sp + 16), sizes: ["micro"] });
  }
  if (w.rep && id === "type") {   /* a wrong exponent replays the join: the child's number beside the true one */
    var yy = nY + 38;
    if (w.yours) chip(g, bw / 2 - 150, yy, tr("youW", { v: w.yours }), { size: "micro", fill: C.warmPale, stroke: C.warm, ink: C.warmDark });
    chip(g, bw / 2 + 150, yy, tr("rowW", { v: t }), { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
  }
  /* controls */
  var handles = [];
  if (keyStep && !S.closed) {
    var lab = id === "guess" ? tr("ansBlocks") : id === "type" ? tr("ansP") : "";
    if (id !== "typeVal") {
      var boxY = ctrlY - 10 - 76, lw = measure(lab, T.label), tw2 = lw + 24 + 300, bx0 = (bw - tw2) / 2;
      numTxt(g, lab, bx0, boxY + 52, T.label, C.ink); entryBox(g, bx0 + lw + 24, boxY, 300, 76, w.num, true);
    }
    keyRow(g, bw, ctrlY, DIG, numKey);
  } else if (!pk && !S.closed) {
    if (id === "letters") bbtn(g, "letters", "letters", 44, ctrlY, 330, TOUCH, tr("lettersW"), function () { w.letters = !w.letters; sfx.tick(); if (w.letters) say(tr("rLetters"), "info"); }, { kind: "ghost", size: "prompt", selected: !!w.letters });
    if (id === "join" || id === "regroup") {
      bbtn(g, "apart", "pull apart", bw - 44 - 330, ctrlY, 330, TOUCH, tr("apart"), function () { startAnim(w, 350); w.joined = false; w.rep = false; w.refused = false; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: !w.joined });
      if (r.sl) {
        var cols = r.sl.length, regW = bw - 44 - 354 - 44, cw3 = regW / cols - (cols - 1) * 6, k;
        G.sl = [];
        for (k = 0; k < cols; k++) {
          var sx = 44 + k * (cw3 + 24), ty = ctrlY + TOUCH / 2, x0s = sx + 108, step = (cw3 - 108 - 44) / 6, who = r.sl.charAt(k), val = k ? w.n : w.m, col = k ? CB : CA;
          G.sl[k] = { x0: x0s, step: step, y: ty };
          el("circle", { cx: sx + 32, cy: ty, r: 28, fill: col }, g); txt(g, who, sx + 32, ty + 12, { size: "prompt", anchor: "middle", fill: "#fff" });
          el("line", { x1: x0s, y1: ty, x2: x0s + 6 * step, y2: ty, stroke: C.hair, "stroke-width": 10, "stroke-linecap": "round" }, g);
          for (i = 0; i <= 6; i++) el("circle", { cx: x0s + i * step, cy: ty, r: 5, fill: "#B8C4D4" }, g);
          handles.push({ name: k ? "sb" : "sa", x: x0s + val * step, y: ty, v: val, col: col });
        }
      }
    }
  }
  /* strip A last: it holds the drag handle */
  var ga = grp(g, canD ? { "data-drag": "A" } : {});
  if (m === 0) tray(ga, ax, top, s, p, CA, 1 - fp); else blocks(ga, ax, top, m, s, p, CA, symA, gs);
  if (canD) {
    var kx = ax + q.wA / 2, ky = top + s + 70; G.knob = [kx, ky];
    el("circle", { cx: kx, cy: ky, r: 44, fill: "transparent" }, ga);
    el("circle", { cx: kx, cy: ky, r: 30, fill: "url(#gAccent)", stroke: "#fff", "stroke-width": 4 }, ga);
    el("path", { d: "M" + (kx - 14) + " " + ky + " H" + (kx + 14) + " M" + (kx + 4) + " " + (ky - 11) + " L" + (kx + 15) + " " + ky + " L" + (kx + 4) + " " + (ky + 11), fill: "none", stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, ga);
  } else G.knob = [ax + q.wA / 2, top + s + 70];
  handles.forEach(function (h) {
    var hg = grp(g, { "data-drag": h.name }); el("circle", { cx: h.x, cy: h.y, r: 48, fill: "transparent" }, hg);
    el("circle", { cx: h.x, cy: h.y, r: 34, fill: h.col, stroke: "#fff", "stroke-width": 5 }, hg); txt(hg, String(h.v), h.x, h.y + 12, { size: "prompt", anchor: "middle", fill: "#fff" });
  });
}

function ruleBoard(g, bw, bh, r, w, id, pk) {
  var ctrlY = bh - 28 - TOUCH, lw = measure(tr("ruleLab"), T.label), bx0 = 44 + lw + 20, i;
  G.bw = bw; G.bh = bh; G.ctrlY = ctrlY; G.canDrag = false;
  numTxt(g, tr("ruleLab"), 44 + 8, 86, T.label, C.ink);
  entryBox(g, bx0, 44, bw - 44 - bx0, 76, ruleShow(w.rule), !pk && !S.closed);
  var rows = w.tests || (passed(r, "rule") ? runRule(r, w.rule).rows : null);
  r.pairs.forEach(function (pr, k) {
    var y = 146 + k * 66, rw = rows ? rows[k] : null, ok = rw && rw.ok, col = !rw ? C.hair : ok ? C.good : C.coral;
    el("rect", { x: 44, y: y, width: bw - 88, height: 56, rx: 28, fill: !rw ? "#fff" : ok ? C.goodPale : "#FBE4DF", stroke: col, "stroke-width": 3 }, g);
    numTxt(g, tr("pairLab", { m: pr[0], n: pr[1] }), 72, y + 40, T.micro, C.ink);
    numTxt(g, tr("colRow", { v: rw ? rw.t + " · " + bigPow(2, rw.t) : "?" }), 72 + (bw - 88) * 0.34, y + 40, T.micro, C.ink);
    numTxt(g, tr("colRule", { v: rw ? (rw.v === null || rw.v < 0 || rw.v > 16 ? rw.v : rw.v + " · " + bigPow(2, rw.v)) : "?" }), 72 + (bw - 88) * 0.63, y + 40, T.micro, C.ink);
    if (rw) {
      var ix = bw - 44 - 40;
      if (ok) tickMark(g, ix, y + 28, 22, C.good);
      else el("path", { d: "M" + (ix - 12) + " " + (y + 16) + " l24 24 M" + (ix + 12) + " " + (y + 16) + " l-24 24", stroke: C.coral, "stroke-width": 6, "stroke-linecap": "round" }, g);
    }
  });
  if (rows) txt(g, tr("baseNote"), bw / 2, 146 + 3 * 66 + 22, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: bw - 100, sizes: ["micro"] });
  if (id === "rule" && !S.closed) keyRow(g, bw, ctrlY, RK, ruleKey);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { m: r.A || 0, n: r.B || 0, joined: false, joinAt: 0, anim: null, drag: false, dx: 44, off: 0, refused: false, refuseAt: 0, dropX: 0, rep: false, num: "", g: "", yours: "", letters: false, splits: [], rule: "", tests: null }; },
  onStep: function (r, id, w) {
    w.num = ""; if (id === "rule") w.tests = null;
    if (id === "join" && w.rep) { w.rep = false; w.joined = false; w.anim = null; }
  },
  pts: function (id) { return id === "guess" ? [10, 10] : id === "letters" ? [20, 20] : id === "join" ? [40, 20] : isPick(id) ? [40, 20] : [60, 30]; },
  task: function (r, id) {
    var t = r.A + r.B;
    if (id === "guess") return tr("tGuess", { m: r.A, n: r.B });
    if (id === "join") return tr(r.needM === 0 ? "tJoin0" : r.b2 ? "tJoinX" : "tJoin");
    if (id === "regroup") return tr("tRegroup", { t: r.t });
    if (id === "typeVal") return tr("tTypeVal");
    if (id === "letters") return tr("tLetters");
    if (id === "type") return tr("tType", { m: r.A, n: r.B });
    if (id === "rule") return tr("tRule");
    return tr({ pickHow: "pHow", pickEmpty: "pEmpty", pickBase: "pBase", pickAgree: "pAgree", pickLong: "pLong" }[id], { m: r.A, n: r.B, t: t });
  },
  say: function (r, id) {
    return tr(id === "guess" ? "sGuess" : id === "join" ? (r.needM === 0 ? "sJoin0" : r.b2 ? "sJoinX" : "sJoin") : id === "regroup" ? "sRegroup" : id === "typeVal" ? "sTypeVal" : id === "letters" ? "sLetters" : id === "type" ? "sType" : id === "rule" ? "sRule" : "sPick");
  },
  ready: function (r, id, w) {
    if (id === "guess" || id === "typeVal" || id === "type") return w.num !== "";
    if (id === "join") return r.b2 ? !!w.refused : (w.joined && (r.needM == null || w.m === r.needM));
    if (id === "regroup") return w.splits.length >= 2;
    if (id === "letters") return !!w.letters;
    if (id === "rule") return evalRule(w.rule, 1, 1) !== null;
    return true;
  },
  judge: function (r, id, w) {
    var t = r.A + r.B;
    if (id === "guess") { w.g = w.num; return null; }
    if (id === "typeVal") { if (w.num === bigPow(r.b, r.t)) return null; w.num = ""; return { v: 1 }; }
    if (id === "type") { if (w.num === String(t)) return null; w.yours = w.num; w.num = ""; startReplay(w); return { y: w.yours }; }
    if (id === "rule") { var res = runRule(r, w.rule); w.tests = res.rows; return res.bad; }
    return null;
  },
  reveal: function (r, id, w) {
    var t = r.A + r.B;
    if (id === "guess") w.g = w.num = String(t);
    if (id === "join") { if (r.needM != null) w.m = r.needM; if (r.b2) { w.refused = true; w.refuseAt = 0; } else { w.joined = true; w.rep = false; w.anim = null; w.joinAt = 0; } }
    if (id === "regroup") { w.m = 2; w.n = 5; w.joined = true; w.rep = false; w.anim = null; w.joinAt = 0; w.splits = [4, 2]; }
    if (id === "typeVal") w.num = bigPow(r.b, r.t);
    if (id === "letters") w.letters = true;
    if (id === "type") { w.num = String(t); w.rep = true; w.anim = null; w.joinAt = 0; w.yours = w.yours || ""; }
    if (id === "rule") { w.rule = "m+n"; w.tests = runRule(r, w.rule).rows; }
  },
  pick: function (r) { return { opts: r.ord.map(function (k) { return optText(r, k); }), ans: optText(r, r.ans) }; },
  truth: function (r) { return r.rule ? "m + n" : r.t ? bigPow(r.b, r.t) : String(r.A + r.B); },
  msg: function (r, id, kind, j) {
    var w = S.w, t = r.A + r.B, g;
    if (id === "guess") return tr("rGuess");
    if (id === "join") {
      if (kind === "ans") return tr("aJoin");
      if (r.b2) return tr("rRefuse");
      if (r.needM === 0) return tr("rEmpty", { t: t - r.A });
      if (stepIx(r, "guess") >= 0) { g = w.g; return String(g) === String(t) ? tr("rJoinHit", { t: t }) : tr("rJoinMiss", { t: t, g: g }); }
      return tr("rJoinN", { t: tOf(w) });
    }
    if (id === "regroup") return tr("rRegroup", { t: r.t });
    if (id === "letters") return tr("rLetters");
    if (id === "typeVal") return kind === "right" ? tr("rTypeVal", { b: r.b, e: r.t, v: bigPow(r.b, r.t) }) : kind === "ans" ? tr("aVal", { v: bigPow(r.b, r.t) }) : tr("xVal");
    if (id === "type") return kind === "right" ? tr("rType", { t: t }) : kind === "ans" ? tr("aType", { t: t }) : tr("xType", { y: j ? j.y : w.yours, t: t });
    if (id === "rule") return kind === "right" ? tr("rRule") : kind === "ans" ? tr("aRule") : tr("xRule", { m: j.m, n: j.n, a: j.a === null ? "?" : j.a, t: j.t });
    if (kind === "ans") return tr("aPick");
    if (kind === "miss") {
      if (id === "pickBase" && S.chosen != null && r.ord[S.chosen] !== "oNoBase") return tr("xPickBaseV", { x: bigPow(r.b, r.A), y: bigPow(r.b2, r.B), p: String(BigInt(bigPow(r.b, r.A)) * BigInt(bigPow(r.b2, r.B))), a: r.b });
      return tr({ pickHow: "xPickHow", pickEmpty: "xPickEmpty", pickBase: "xPickBase", pickAgree: "xPickAgree", pickLong: "xPickLong" }[id]);
    }
    return tr({ pickHow: "rPickHow", pickEmpty: "rPickEmpty", pickBase: "rPickBase", pickAgree: "rPickAgree", pickLong: "rPickLong" }[id]);
  },
  hints: function (r, id) {
    var t = r.A + r.B, a = r.b, b = r.b2;
    if (id === "guess") return [tr("hGu1"), tr("hGu2"), tr("hGu3", { m: r.A, n: r.B })];
    if (id === "join") return r.needM === 0 ? [tr("hJ01"), tr("hJ02"), tr("hJ03")] : r.b2 ? [tr("hJX1"), tr("hJX2"), tr("hJX3", { a: a, b: b })] : [tr("hJo1"), tr("hJo2"), tr("hJo3")];
    if (id === "regroup") { var x = S.w.splits.indexOf(4) < 0 ? 4 : 2; return [tr("hRg1", { t: r.t }), tr("hRg2", { t: r.t }), tr("hRg3", { x: x, y: r.t - x })]; }
    if (id === "typeVal") return [tr("hTv1"), tr("hTv2"), tr("hTv3", { b: a, bb: a * a })];
    if (id === "letters") return [tr("hLt1"), tr("hLt2"), tr("hLt3")];
    if (id === "type") return [tr("hTy1"), tr("hTy2"), tr("hTy3", { m: r.A, n: r.B })];
    if (id === "rule") return [tr("hRu1"), tr("hRu2"), tr("hRu3")];
    if (id === "pickHow") return [tr("hPh1"), tr("hPh2"), tr("hPh3", { m: r.A, n: r.B, t: t })];
    if (id === "pickEmpty") return [tr("hPe1"), tr("hPe2"), tr("hPe3", { n: r.B })];
    if (id === "pickBase") return [tr("hPb1"), tr("hPb2"), tr("hPb3", { a: a, b: b })];
    if (id === "pickAgree") return [tr("hPa1"), tr("hPa2"), tr("hPa3")];
    return [tr("hPl1"), tr("hPl2"), tr("hPl3")];
  },
  working: function (r) {
    var t = r.A + r.B, rows = [], i, sym, v, c;
    if (r.rule) { r.pairs.forEach(function (pr) { rows.push(tr("wRule", { m: pr[0], n: pr[1], t: pr[0] + pr[1] })); }); rows.push(tr("wAgree")); return rows; }
    if (r.b2) { var A8 = bigPow(r.b, r.A), B25 = bigPow(r.b2, r.B); rows.push(tr("wBase", { x: A8, y: B25, p: String(BigInt(A8) * BigInt(B25)), a: r.b })); return rows; }
    if (r.lett) { rows.push(tr("wCount", { m: r.A, n: r.B, t: t })); rows.push(tr("wPow", { b: "p", m: r.A, n: r.B, t: t })); return rows; }
    if (r.t) { t = r.t; rows.push(tr("wCount", { m: 4, n: 3, t: t })); rows.push(tr("wCount", { m: 2, n: 5, t: t })); }
    else rows.push(tr("wCount", { m: r.A, n: r.B, t: t }));
    if (r.needM === 0) rows.push(tr("wEmpty", { n: r.B }));
    sym = []; for (i = 0; i < t; i++) sym.push(r.b); v = bigPow(r.b, t);
    rows.push(tr("wChain", { c: sym.join(" × "), v: v }));
    rows.push(tr("wPow", { b: r.b, m: r.t ? 4 : r.A, n: r.t ? 3 : r.B, t: t }));
    if (r.mulHint) rows.push(tr("wMul", { k: r.A * r.B, t: t }));
    if (r.ord && r.ans === "oLonger") rows.push(tr("wLong"));
    return rows;
  },
  snap: function (r, w, id) { return { stripA: w.m, stripB: w.n, joined: !!w.joined, lettersOn: !!w.letters, typedNumber: w.num, rule: w.rule, splitsFound: w.splits.length, rowLength: w.joined ? tOf(w) : null }; },
  solve: function (r, id, w) { if (id === "guess") { w.g = w.num = String(r.A + r.B); } else this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id === "guess") w.num = "9";
    if (id === "typeVal") w.num = "1";
    if (id === "type") w.num = "99";
    if (id === "rule") w.rule = "m×n";
  },
  introArt: function (g, x, y, w, h) { blocks(g, x + 60, y + 90, 2, 90, 100, CA, "2", 44); blocks(g, x + 60 + 2 * 100 + 70, y + 90, 3, 90, 100, CB, "2", 44); powTxt(g, "2", "5", x + w / 2, y + 290, 80, C.ink, "middle"); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, r = roundOf(), id = stepId();
    if (name === "sa" || name === "sb") { if (kind !== "up" && kind !== "cancel" && (id === "join" || id === "regroup")) setLen(w, name === "sa" ? "m" : "n", slVal(name === "sa" ? 0 : 1, x)); return; }
    if (name !== "A") return;
    if (kind === "down") { if (!canDrag(r, id, w)) return; w.drag = true; w.off = x - G.ax; w.dx = G.ax; w.anim = null; return; }
    if (!w.drag) return;
    if (kind === "move") { w.dx = clampN(x - w.off, G.A0, G.contact); return; }
    /* up / cancel: join if A reached B, otherwise slide back */
    var near = kind === "up" && (G.contact - w.dx) <= Math.max(60, G.p * 1.1);
    if (!near) { startAnim(w, 300); w.drag = false; if (kind === "up" && moved) say(tr("mFar"), "info"); return; }
    if (r.needM != null && w.m !== r.needM) { startAnim(w, 300); w.drag = false; softMiss(tr("mNeed0")); return; }
    w.dx = G.contact;
    if (r.b2) { refuse(w); return; }
    doJoin(r, w, id);
  },
  geo: function () { var w = S.w; return { knob: G.knob, ax: G.ax, contact: G.contact, p: G.p, top: G.top, s: G.s, ctrlY: G.ctrlY, sl: G.sl, m: w.m, n: w.n, joined: w.joined, refused: w.refused, canDrag: G.canDrag }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id);
    if (r.rule) ruleBoard(g, bw, bh, r, w, id, pk); else stripBoard(g, bw, bh, r, w, id, pk);
  },
  pillKeys: { sGuess: 0, sJoin: 0, sJoin0: 0, sJoinX: 0, sRegroup: 0, sTypeVal: 0, sLetters: 0, sType: 0, sRule: 0, sPick: 0, mJoined: 0, mFar: 0, mNeed0: 0, mBadSum: { t: 12, r: 7 }, mSameSplit: { t: 7 }, mTry2: { t: 7 }, mSprang: 0,
    rGuess: 0, rJoinHit: { t: 10 }, rJoinMiss: { t: 10, g: 24 }, rJoinN: { t: 12 }, rRegroup: { t: 7 }, rEmpty: { t: 3 }, rRefuse: 0, rTypeVal: { b: 3, e: 7, v: 2187 }, rType: { t: 10 }, rLetters: 0, rRule: 0,
    rPickHow: 0, rPickEmpty: 0, rPickBase: 0, rPickAgree: 0, rPickLong: 0, xVal: 0, xType: { y: 999, t: 10 }, xRule: { m: 4, n: 2, a: 8, t: 6 }, xPickHow: 0, xPickEmpty: 0, xPickBase: 0,
    xPickBaseV: { x: 8, y: 25, p: 200, a: 2 }, xPickAgree: 0, xPickLong: 0, aJoin: 0, aVal: { v: 2187 }, aType: { t: 10 }, aRule: 0, aPick: 0,
    hGu1: 0, hGu2: 0, hGu3: { m: 2, n: 3 }, hJo1: 0, hJo2: 0, hJo3: 0, hJ01: 0, hJ02: 0, hJ03: 0, hJX1: 0, hJX2: 0, hJX3: { a: 2, b: 5 }, hRg1: { t: 7 }, hRg2: { t: 7 }, hRg3: { x: 4, y: 3 },
    hTv1: 0, hTv2: 0, hTv3: { b: 3, bb: 9 }, hLt1: 0, hLt2: 0, hLt3: 0, hTy1: 0, hTy2: 0, hTy3: { m: 4, n: 6 }, hRu1: 0, hRu2: 0, hRu3: 0, hPh1: 0, hPh2: 0, hPh3: { m: 2, n: 3, t: 5 },
    hPe1: 0, hPe2: 0, hPe3: { n: 3 }, hPb1: 0, hPb2: 0, hPb3: { a: 2, b: 5 }, hPa1: 0, hPa2: 0, hPa3: 0, hPl1: 0, hPl2: 0, hPl3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "product_law_deriver" });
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
