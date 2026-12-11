// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch13_viral_newtools/class8_ch13_shape_grid_solver.html ("Shape Grid Solver: Find Each Shape", M2.S6.T6.C33.2D1; the HTML's own id was class8_ch13_shape_grid_solver).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S6.T6.C33.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Shape Grid Solver: Find Each Shape board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Shape Grid Solver: Find Each Shape"></svg>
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

/* Shape Grid Solver: Find Each Shape · M2.S6.T6.C33.2D1 · CBSE Class 8 maths ch 13 "Algebra Play" (plan cbse_eng_maths8_ch13; the HTML's own id was class8_ch13_shape_grid_solver).
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures are Gemini images embedded as WebP (no remote fetch); the board's axes, marks, labels and controls are drawn from the data. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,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"};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M2.S6.T6.C33.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var T = { hero: 112, display: 72, xl: 56, speech: 44, prompt: 40, label: 32, micro: 31, tick: 28 };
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
function A(fn) { return function (e) { if (S.screen !== "walk" || S.closed) return; R.lastAct = now(); fn(e); invalidate(); }; }   /* an action on the board */

/* ------------------------------------------------------------ state ---- */
var S = null, R = { timers: [], sound: true, starsIn: 0, starAt: [], doneAt: 0, finishedFired: false, lastAct: 0, fx: {} };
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
  clearTimers();
  i = Math.max(0, Math.min(SESSION - 1, i | 0));
  S.i = i; S.si = 0; S.tries = {}; S.chosen = null; S.w = ENG.reset(ENG.rounds[i]); S.hintRung = 0; S.hintCard = false;
  S.closed = false; S.missed = false; S.revealed = false; S.visited[i] = true; S.screen = "walk"; R.fx = {};
  say(stageSay()); R.lastAct = now(); invalidate();
}
function startTool() { if (S.screen !== "intro") return; enterRound(0); }
function restartSession() { clearTimers(); R.starsIn = 0; R.starAt = []; S = freshState(true); enterRound(0); }
function goHome() { clearTimers(); R.starsIn = 0; R.starAt = []; S = freshState(false); invalidate(); }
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
  if (S.tries[id] < 2) { sfx.miss(); say(why, "miss"); return; }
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
  if (S.screen !== "walk" || S.closed || !ready()) return;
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
  if (S.screen !== "walk" || S.closed) return;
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
  if (S && S.screen === "walk" && !S.closed && S.pill.kind !== "hint" && now() - R.lastAct > STUCK_MS) askHint(true);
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
  txt(g, tr("pts", { n: Math.max(0, S.points) }), 1326, 52, { size: "label", anchor: "end", fill: C.ink, maxw: 220 });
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
  var x1 = 1560, pitch = Math.min(66, Math.floor((x1 - (L.bubble.x + L.bubble.w) - 24) / SESSION)), nav = grp(g, { "data-nav": "1" });   /* the dots share the strip right of the message pill: the pitch shrinks with the round count so the first dot never reaches the pill (7 rounds: 55) */
  for (var i = 0; i < SESSION; i++) {
    var cx = x1 - pitch * (SESSION - i) + pitch / 2, cy = L.bar.y + L.bar.h / 2, here = i === S.i, doneP = S.results[i] != null || (S.visited[i] && i < S.i);
    var dg = grp(nav, { class: "btn" });
    if (here) el("circle", { cx: cx, cy: cy, r: 12, fill: C.accent }, dg);
    else el("circle", { cx: cx, cy: cy, r: 9, fill: doneP ? "#8FB0D3" : "#fff", stroke: doneP ? "none" : "#B8C4D4", "stroke-width": doneP ? 0 : 2.5 }, dg);
    el("rect", { x: cx - pitch / 2, y: 822, width: pitch, height: 66, fill: "transparent" }, dg);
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
function tex(key) {   /* a Gemini texture as a fill for any shape: "url(#tx_key)"; a picture that is not there is plain cloth */
  if (!IMG[key]) return C.cloth;
  var id = "tx_" + key; if (!PATS[id]) {
    PATS[id] = 1; var p = el("pattern", { id: id, patternContentUnits: "objectBoundingBox", width: 1, height: 1 }, PATS.sd);
    el("image", { href: IMG[key], x: 0, y: 0, width: 1, height: 1, preserveAspectRatio: "none" }, p);
  }
  return "url(#" + id + ")";
}
function texAt(id, key, x, y, w, h) {   /* a texture pinned to a fixed box (for wedges cut from one picture) */
  if (!IMG[key]) return C.cloth;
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
var PICN = 0;
function picture(parent, key, x, y, w, h, o) {   /* a Gemini picture in a rounded frame; "slice" fills the box, "meet" shows all of it. Nothing is drawn when the picture is missing */
  if (!IMG[key]) return null; o = o || {};
  var root = parent.ownerSVGElement || parent, id = "pc" + (PICN++), d0 = root.querySelector("defs") || el("defs", null, root);
  var cp = el("clipPath", { id: id }, d0); el("rect", { x: x, y: y, width: w, height: h, rx: o.r != null ? o.r : 18 }, cp);
  var g = grp(parent, o.cls ? { class: o.cls } : {});
  if (o.frame !== false) el("rect", { x: x - 4, y: y - 4, width: w + 8, height: h + 8, rx: (o.r != null ? o.r : 18) + 4, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  el("image", { href: IMG[key], x: x, y: y, width: w, height: h, preserveAspectRatio: o.fit === "meet" ? "xMidYMid meet" : "xMidYMid slice", "clip-path": "url(#" + id + ")" }, g);
  return g;
}

/* ------------------------------------------------------------ helpers for the data tools ---- */
function scenePt(e) {   /* a pointer event -> board units */
  var p = scene.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; var m = scene.getScreenCTM();
  return m ? p.matrixTransform(m.inverse()) : { x: 0, y: 0 };
}
/* Drags: draw a node with data-drag="id". The engine gets ENG.onDrag(id, "start" | "move" | "end", pt, moved) with pt in board units.
   The board is redrawn on every change, so keep the dragged state in the engine's own `w`, never in a node. A press that does not move is still a tap. */
var DRG = null;
scene.addEventListener("pointerdown", function (e) {
  if (!S || S.screen !== "walk" || S.closed || !ENG || !ENG.onDrag) return;
  var n = e.target; while (n && n !== scene) { if (n.getAttribute && n.getAttribute("data-drag")) break; n = n.parentNode; }
  if (!n || n === scene) return;
  DRG = { id: n.getAttribute("data-drag"), pid: e.pointerId, moved: false, x0: e.clientX, y0: e.clientY, hit: hitOf(e) };
  try { scene.setPointerCapture(e.pointerId); } catch (x) {}
  R.lastAct = now(); ENG.onDrag(DRG.id, "start", scenePt(e), false); invalidate();
});
scene.addEventListener("pointermove", function (e) {
  if (!DRG || e.pointerId !== DRG.pid) return;
  if (Math.abs(e.clientX - DRG.x0) + Math.abs(e.clientY - DRG.y0) > 6) DRG.moved = true;
  if (!DRG.moved) return; R.lastAct = now(); ENG.onDrag(DRG.id, "move", scenePt(e), true); invalidate();
});
function endDrag(e) {   /* pointer capture sends the release to the board, so a press that never moved is turned back into its tap here */
  if (!DRG || e.pointerId !== DRG.pid) return; var d = DRG; DRG = null;
  if (S.screen !== "walk" || S.closed) return;
  ENG.onDrag(d.id, "end", scenePt(e), d.moved);
  if (!d.moved && d.hit) { FIRED = now(); fire(d.hit, e); }
  invalidate();
}
scene.addEventListener("pointerup", endDrag); scene.addEventListener("pointercancel", endDrag);

function stepper(g, idp, x, y, valueW, val, min, max, stp, onSet, o) {   /* [-] value [+] ; 104-unit buttons ; o.fmt formats the value ; returns the right edge */
  o = o || {}; var b = TOUCH, fmt = o.fmt || String, off = !!o.disabled;
  bbtn(g, idp + "-", "decrease", x, y, b, b, "−", function () { var v = Math.max(min, +(val - stp).toFixed(6)); if (v !== val) { onSet(v); sfx.tick(); } }, { kind: "ghost", size: "xl", disabled: off || val <= min });
  el("rect", { x: x + b + 10, y: y, width: valueW, height: b, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, fmt(val), x + b + 10 + valueW / 2, y + b / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink, maxw: valueW - 16, sizes: ["xl", "prompt", "label"] });
  bbtn(g, idp + "+", "increase", x + b + valueW + 20, y, b, b, "+", function () { var v = Math.min(max, +(val + stp).toFixed(6)); if (v !== val) { onSet(v); sfx.tick(); } }, { kind: "ghost", size: "xl", disabled: off || val >= max });
  return x + 2 * b + valueW + 20;
}
function marker(g, kind, cx, cy, r, fill, stroke, a) {   /* circle | square | triangle | diamond : the shape tells two series apart in black and white */
  a = a || {}; var at = { fill: fill, stroke: stroke || "#fff", "stroke-width": a["stroke-width"] || 3, "stroke-linejoin": "round", class: a.class, style: a.style };
  if (kind === "square") { at.x = cx - r * 0.9; at.y = cy - r * 0.9; at.width = r * 1.8; at.height = r * 1.8; return el("rect", at, g); }
  if (kind === "triangle") { at.d = "M" + cx + " " + (cy - r * 1.15) + " L" + (cx + r * 1.1) + " " + (cy + r * 0.85) + " L" + (cx - r * 1.1) + " " + (cy + r * 0.85) + " Z"; return el("path", at, g); }
  if (kind === "diamond") { at.d = "M" + cx + " " + (cy - r * 1.2) + " L" + (cx + r * 1.2) + " " + cy + " L" + cx + " " + (cy + r * 1.2) + " L" + (cx - r * 1.2) + " " + cy + " Z"; return el("path", at, g); }
  at.cx = cx; at.cy = cy; at.r = r; return el("circle", at, g);
}
function polyline(g, pts, col, wd, dash) {   /* pts = [[x, y], ...] ; fewer than two points draws nothing */
  if (!pts || pts.length < 2) return null;
  return el("path", { d: "M" + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L"), fill: "none", stroke: col, "stroke-width": wd || 6, "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": dash || null }, g);
}
/* plotFrame: axes, grid and tick labels inside the box (x, y, w, h).
   o = { cats:[labels] | xMin, xMax, xStep ; yMin, yMax, yStep ; yFmt, xFmt, xTitle, yTitle, left, bottom, top, right }
   returns { x0, x1, y0, y1, X(i or x-value), Y(value), valueAt(py), catAt(px) }. The grid is light, the axes are ink, tick labels are 28 units and never smaller. */
function plotFrame(g, x, y, w, h, o) {
  var lp = o.left != null ? o.left : 96, bp = o.bottom != null ? o.bottom : 70, tp = o.top != null ? o.top : 18, rp = o.right != null ? o.right : 28;
  var x0 = x + lp, x1 = x + w - rp, y0 = y + tp, y1 = y + h - bp, yf = o.yFmt || String;
  function Y(v) { return y1 - (v - o.yMin) / (o.yMax - o.yMin) * (y1 - y0); }
  function X(i2) { return o.cats ? x0 + (x1 - x0) * (i2 + 0.5) / o.cats.length : x0 + (i2 - o.xMin) / (o.xMax - o.xMin) * (x1 - x0); }
  for (var v = o.yMin; v <= o.yMax + 1e-9; v += o.yStep) {
    el("line", { x1: x0, x2: x1, y1: Y(v), y2: Y(v), stroke: v === o.yMin ? C.ink : "#C9D2DE", "stroke-width": v === o.yMin ? 4 : 2 }, g);
    txt(g, yf(+v.toFixed(6)), x0 - 12, Y(v) + T.tick * 0.35, { size: "tick", weight: REG, anchor: "end", fill: C.inkSoft });
  }
  el("line", { x1: x0, x2: x0, y1: y0, y2: y1, stroke: C.ink, "stroke-width": 4 }, g);
  if (o.cats) {
    var slot = (x1 - x0) / o.cats.length;
    o.cats.forEach(function (c, k) { el("line", { x1: X(k), x2: X(k), y1: y1, y2: y1 + 10, stroke: C.ink, "stroke-width": 3 }, g); txt(g, c, X(k), y1 + 10 + T.tick * 1.15, { size: "tick", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: slot - 4, sizes: ["tick"] }); });
  } else {
    var xf = o.xFmt || String; for (var xv = o.xMin; xv <= o.xMax + 1e-9; xv += o.xStep) { el("line", { x1: X(xv), x2: X(xv), y1: y1, y2: y1 + 10, stroke: C.ink, "stroke-width": 3 }, g); txt(g, xf(+xv.toFixed(6)), X(xv), y1 + 10 + T.tick * 1.15, { size: "tick", weight: REG, anchor: "middle", fill: C.inkSoft }); }
  }
  if (o.yTitle) { var yt = txt(g, o.yTitle, x + 28, (y0 + y1) / 2, { size: "tick", anchor: "middle", fill: C.inkSoft, maxw: (y1 - y0) - 10, sizes: ["tick"] }); yt.setAttribute("transform", "rotate(-90 " + (x + 28) + " " + ((y0 + y1) / 2) + ")"); }
  if (o.xTitle) txt(g, o.xTitle, (x0 + x1) / 2, y + h - 6, { size: "tick", anchor: "middle", fill: C.inkSoft, maxw: x1 - x0, sizes: ["tick"] });
  return { x0: x0, x1: x1, y0: y0, y1: y1, X: X, Y: Y,
    valueAt: function (py) { return o.yMin + (y1 - py) / (y1 - y0) * (o.yMax - o.yMin); },
    catAt: function (px) { return o.cats ? Math.max(0, Math.min(o.cats.length - 1, Math.floor((px - x0) / (x1 - x0) * o.cats.length))) : null; } };
}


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
  var hasBtn = !S.closed, cw = 1472 - 40 - (hasBtn ? 250 : 0);
  var lay = layoutData(task, cw, ["prompt", "label", "micro"]), th = cardH(lay.lines.length);
  card(g, 64, 108, 1472, th);
  var lh = T[lay.size] * 1.25, ty = 108 + th / 2 - (lay.lines.length - 1) * lh / 2 + T[lay.size] * 0.35;
  lay.lines.forEach(function (ln, i) { txt(g, ln, 92, ty + i * lh, { size: lay.size, fill: C.ink }); });
  if (hasBtn) button(g, "core:check", "Check", 1536 - 24 - 220, 108 + th / 2 - 32, 220, 64, tr(ENG.checkKey ? ENG.checkKey(id) : "check"), check, { kind: "primary", size: "prompt", disabled: !ready() });
  var wy = 108 + th + 12, hh = 816 - wy, pk = isPick(id), bw = pk ? 1050 : 1472, bh = hh - 28;
  placeEngine(64, wy, bw, bh); drawScene(bw, bh);
  if (pk) {
    var p = ENG.pick(r, id), lay2 = pickLayout(p.opts.length, 1134, wy + 6), grpS = grp(g, { "data-band": "surface" });
    var osz = ["prompt", "label", "micro"].filter(function (z) { return p.opts.every(function (o) { return FRACRE.test(o) || measure(o, T[z]) <= lay2[0].w - 24; }); })[0] || "micro";   /* one type size for the whole set: the biggest that fits every option */
    p.opts.forEach(function (o, i) {
      var b = lay2[i], isAns = S.closed && o === p.ans, picked = S.chosen === i;
      button(grpS, "opt:" + o, o, b.x, b.y, b.w, b.h, o, (function (v) { return function () { choose(v); }; })(i),
        { kind: isAns ? "good" : "ghost", selected: picked && !isAns, r: 26, frac: true, fsize: p.opts.length > 4 ? 44 : 52, disabled: S.closed, dim: false, size: osz, sizes: [osz] });
    });
  }
  if (S.hintCard) hintCard(g, 64, wy);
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
  el("rect", { x: hx - 6, y: hy - 6, width: hw + 12, height: hh + 12, rx: 34, fill: IMG.hero ? "#fff" : C.cloth, stroke: IMG.hero ? C.hair : C.frame, "stroke-width": 3, filter: "url(#fCard)" }, g);
  if (IMG.hero) el("image", { href: IMG.hero, x: hx, y: hy, width: hw, height: hh, preserveAspectRatio: "xMidYMid slice", "clip-path": "url(#heroClip)" }, g);
  if (ENG.hero) ENG.hero(g, hx, hy, hw, hh);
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
function render() {
  while (main.firstChild) main.removeChild(main.firstChild);
  if (S.screen === "intro" || S.screen === "finish") engEl.style.visibility = "hidden";
  if (S.screen === "intro") introView(main);
  else { header(main); if (S.screen === "finish") finishView(main); else stepView(main); footer(main); }
  document.documentElement.lang = lang === "hi" ? "hi" : lang === "gu" ? "gu" : "en";
  Array.prototype.forEach.call(document.querySelectorAll("#lang button"), function (b) { b.classList.toggle("on", b.getAttribute("data-l") === lang); });
  post({ type: "state", state: snapshot() }); saveProgress();
}
/* a page reload (an auto-reloading preview, F5) must not throw the child back to the start: progress is kept per tab and resumed on a reload only */
var SAVE_KEY = "c8ch12:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
    phaseDone: S.closed, done: S.finished,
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


/* Shape Grid Solver - engine for the Viral_V3 shell (ops/drivers/class8_ch12_viral_kit/shell, read-only).
   Class 8 ch 13 (plan cbse_eng_maths8_ch13_v26): NCERT Ganita Prakash Grade 8 Part 2 "Algebra Play".
   Six cards: one shape in a row, then two shapes in two rows (stars and diamonds, squares and circles), a card that REUSES the
   square and circle of the card before (fill the sum of a new row), and a last card that also checks the two shapes differ.
   Every row is an equation. Typing a value redraws every row at once (one value per shape, shared by the whole grid); two rows
   can be added or taken apart and a row can be divided, so a shape is freed. A row is green only when the typed values make its
   sum true; a shape is confirmed only when every row it appears in is true. The solution of each card is SOLVED IN CODE from the
   rows (two equations, two unknowns, checked to be the only whole-number answer): no result is typed here. */

/*STR*/
var ENG_STR = {
  title: ["Shape Grid Solver: Find Each Shape", "आकृति ग्रिड हल: हर आकृति खोजो", "આકાર ગ્રીડ ઉકેલ: દરેક આકાર શોધો"],
  blurb: ["Every shape is one number. Join the rows and find each shape.", "हर आकृति एक संख्या है। पंक्तियाँ जोड़ो और हर आकृति खोजो।", "દરેક આકાર એક સંખ્યા છે. હરોળ ભેગી કરો અને દરેક આકાર શોધો."],
  finishTitle: ["You can find every shape in a grid!", "तुम ग्रिड की हर आकृति खोज सकते हो!", "તમે ગ્રીડનો દરેક આકાર શોધી શકો છો!"],
  n_tri: ["triangle", "त्रिभुज", "ત્રિકોણ"], n_circ: ["circle", "वृत्त", "વર્તુળ"], n_star: ["star", "तारा", "તારો"],
  n_dia: ["diamond", "हीरा", "હીરો"], n_sq: ["square", "वर्ग", "ચોરસ"],
  tk1: ["{n1} triangles make {a}. {n2} circles and a triangle make {b}. Find both shapes.", "{n1} त्रिभुज का योग {a} है। {n2} वृत्त और एक त्रिभुज का योग {b} है। दोनों आकृतियों के मान ज्ञात करो।", "{n1} ત્રિકોણનો સરવાળો {a} છે. {n2} વર્તુળ અને એક ત્રિકોણનો સરવાળો {b} છે. બંને આકારનું મૂલ્ય શોધો."],
  tk2: ["{n1} stars and a diamond make {a}. {n2} diamonds make {b}. Find both shapes.", "{n1} तारे और एक हीरे का योग {a} है। {n2} हीरों का योग {b} है। दोनों आकृतियों के मान ज्ञात करो।", "{n1} તારા અને એક હીરાનો સરવાળો {a} છે. {n2} હીરાનો સરવાળો {b} છે. બંને આકારનું મૂલ્ય શોધો."],
  tk3: ["{n1} squares and a circle make {a}. {n2} circles and a square make {b}. Find both shapes.", "{n1} वर्ग और एक वृत्त का योग {a} है। {n2} वृत्त और एक वर्ग का योग {b} है। दोनों आकृतियों के मान ज्ञात करो।", "{n1} ચોરસ અને એક વર્તુળનો સરવાળો {a} છે. {n2} વર્તુળ અને એક ચોરસનો સરવાળો {b} છે. બંને આકારનું મૂલ્ય શોધો."],
  tk4: ["Use the square and the circle from the card before. Fill the sum of {n1} squares and a circle.", "पिछले कार्ड के वर्ग और वृत्त के मान लो। {n1} वर्ग और एक वृत्त का योग भरो।", "પાછલા કાર્ડના ચોરસ અને વર્તુળનું મૂલ્ય લો. {n1} ચોરસ અને એક વર્તુળનો સરવાળો ભરો."],
  tk5: ["{n1} stars and a circle make {a}. {n2} circles and a star make {b}. Find both shapes.", "{n1} तारे और एक वृत्त का योग {a} है। {n2} वृत्त और एक तारे का योग {b} है। दोनों आकृतियों के मान ज्ञात करो।", "{n1} તારા અને એક વર્તુળનો સરવાળો {a} છે. {n2} વર્તુળ અને એક તારાનો સરવાળો {b} છે. બંને આકારનું મૂલ્ય શોધો."],
  tk6: ["A square and a circle make {a}. A square and {n2} circles make {b}. Find both shapes, then compare them.", "एक वर्ग और एक वृत्त का योग {a} है। एक वर्ग और {n2} वृत्त का योग {b} है। दोनों के मान ज्ञात करो, फिर उनकी तुलना करो।", "એક ચોરસ અને એક વર્તુળનો સરવાળો {a} છે. એક ચોરસ અને {n2} વર્તુળનો સરવાળો {b} છે. બંનેનું મૂલ્ય શોધો, પછી સરખામણી કરો."],
  tk6p: ["Compare the square and the circle. Which is true?", "वर्ग और वृत्त की तुलना करो। कौन-सा कथन सही है?", "ચોરસ અને વર્તુળની સરખામણી કરો. કયું વિધાન સાચું છે?"],
  s_solve: ["Set each shape with + and −. Watch the rows.", "+ और − से हर आकृति का मान बनाओ। पंक्तियाँ देखो।", "+ અને − થી દરેક આકારનું મૂલ્ય બનાવો. હરોળ જુઓ."],
  s_fill: ["Set the sum with + and −. Green means true.", "+ और − से योग बनाओ। हरा मतलब सही।", "+ અને − થી સરવાળો બનાવો. લીલો એટલે સાચું."],
  s_cmp: ["Look at the two value boxes, then choose.", "दोनों मान-बॉक्स देखो, फिर चुनो।", "બંને મૂલ્ય-ખાનાં જુઓ, પછી પસંદ કરો."],
  bAdd: ["Add rows", "पंक्तियाँ जोड़ो", "હરોળ ઉમેરો"], bSub: ["Take away", "घटाओ", "બાદ કરો"],
  refCap: ["the card before", "पिछला कार्ड", "પાછલું કાર્ડ"],
  cardBefore: ["values from the card before", "पिछले कार्ड के मान", "પાછલા કાર્ડનાં મૂલ્ય"],
  now: ["now {m}", "अभी {m}", "હાલ {m}"],
  r_two: ["Tap two rows first.", "पहले दो पंक्तियाँ दबाओ।", "પહેલાં બે હરોળ દબાવો."],
  r_one: ["Tap one row first.", "पहले एक पंक्ति दबाओ।", "પહેલાં એક હરોળ દબાવો."],
  r_nodiv: ["Row {n} cannot be divided evenly.", "पंक्ति {n} बराबर नहीं बँटती।", "હરોળ {n} સરખી ભાગી શકાતી નથી."],
  r_neg: ["These rows cannot be taken away.", "इन पंक्तियों को घटा नहीं सकते।", "આ હરોળ બાદ કરી શકાય નહીં."],
  r_full: ["Four rows are enough. Press Undo first.", "चार पंक्तियाँ काफ़ी हैं। पहले वापस दबाओ।", "ચાર હરોળ પૂરતી છે. પહેલાં પાછું દબાવો."],
  r_dup: ["That row is already there.", "वह पंक्ति पहले से है।", "એ હરોળ પહેલેથી છે."],
  sel0: ["No row selected.", "कोई पंक्ति नहीं चुनी।", "કોઈ હરોળ પસંદ નથી."],
  sel1: ["Row {i} selected. Tap a second row, or divide.", "पंक्ति {i} चुनी। दूसरी पंक्ति दबाओ, या भाग दो।", "હરોળ {i} પસંદ કરી. બીજી હરોળ દબાવો, અથવા ભાગો."],
  sel2: ["Rows {i} and {j} selected. Add or take away.", "पंक्ति {i} और {j} चुनी। जोड़ो या घटाओ।", "હરોળ {i} અને {j} પસંદ કરી. ઉમેરો અથવા બાદ કરો."],
  m_add: ["Rows {i} and {j} added: row {n} is new.", "पंक्ति {i} और {j} जुड़ीं: पंक्ति {n} नई है।", "હરોળ {i} અને {j} ઉમેરાઈ: હરોળ {n} નવી છે."],
  m_sub: ["Row {j} taken from row {i}: row {n} is new.", "पंक्ति {i} में से {j} घटाई: पंक्ति {n} नई है।", "હરોળ {i} માંથી {j} બાદ કરી: હરોળ {n} નવી છે."],
  m_div: ["Row {i} divided by {d} is now row {n}.", "पंक्ति {i} को {d} से भाग देने पर पंक्ति {n} बनी।", "હરોળ {i} ને {d} થી ભાગતાં હરોળ {n} બની."],
  m_undo: ["Last step undone.", "पिछला चरण वापस किया।", "છેલ્લું પગલું પાછું લીધું."],
  v_set: ["{a} is {x} in every row. Press Check when sure.", "हर पंक्ति में {a} = {x}। पक्का हो तो जाँचें दबाओ।", "દરેક હરોળમાં {a} = {x}. ખાતરી હોય ત્યારે તપાસો દબાવો."],
  v_clear: ["The {a} has no value yet.", "{a} का अभी कोई मान नहीं है।", "{a}નું હજુ કોઈ મૂલ્ય નથી."],
  f_ok: ["Sum {t} set. Press Check when sure.", "योग {t} चुना। पक्का हो तो जाँचें दबाओ।", "સરવાળો {t} પસંદ કર્યો. ખાતરી હોય ત્યારે તપાસો દબાવો."],
  f_0: ["No sum set yet.", "योग अभी नहीं भरा।", "સરવાળો હજુ ભર્યો નથી."],
  m_find: ["Yes! The {a} is {x} and the {b} is {y}.", "हाँ! {a} का मान {x} और {b} का मान {y} है।", "હા! {a}નું મૂલ્ય {x} અને {b}નું મૂલ્ય {y} છે."],
  a_find: ["The {a} is {x} and the {b} is {y}.", "{a} का मान {x} और {b} का मान {y} है।", "{a}નું મૂલ્ય {x} અને {b}નું મૂલ્ય {y} છે."],
  x_row: ["Row {n} makes {m}, not {s}. Look at its shapes.", "पंक्ति {n} का योग {m} है, {s} नहीं। इसकी आकृतियाँ देखो।", "હરોળ {n} નો સરવાળો {m} છે, {s} નહીં. તેના આકાર જુઓ."],
  m_fill: ["Yes! {n} squares and a circle make {t}.", "हाँ! {n} वर्ग और एक वृत्त का योग {t} है।", "હા! {n} ચોરસ અને એક વર્તુળનો સરવાળો {t} છે."],
  a_fill: ["{n} squares and a circle make {t}.", "{n} वर्ग और एक वृत्त का योग {t} है।", "{n} ચોરસ અને એક વર્તુળનો સરવાળો {t} છે."],
  x_fill: ["Not {g}. Take {n} squares, add the circle.", "{g} नहीं। {n} वर्ग लो, वृत्त जोड़ो।", "{g} નહીં. {n} ચોરસ લો, વર્તુળ ઉમેરો."],
  o_same: ["They are the same", "दोनों बराबर हैं", "બંને સરખા છે"], o_more: ["The {a} is worth more", "{a} का मान अधिक है", "{a}નું મૂલ્ય વધુ છે"],
  m_cmp: ["Right! The {a} is {d} more than the {b}.", "सही! {a} का मान {b} से {d} अधिक।", "સાચું! {a}નું મૂલ્ય {b} કરતાં {d} વધુ."],
  a_cmp: ["The {a} is {d} more than the {b}.", "{a} का मान {b} से {d} अधिक।", "{a}નું મૂલ્ય {b} કરતાં {d} વધુ."],
  x_cmp: ["Look at the two value boxes again.", "दोनों मान-बॉक्स फिर से देखो।", "બંને મૂલ્ય-ખાનાં ફરી જુઓ."],
  h_1: ["Which row is easiest to solve first?", "कौन-सी पंक्ति सबसे पहले हल करना आसान है?", "કઈ હરોળ સૌથી પહેલાં ઉકેલવી સહેલી છે?"],
  h_2: ["Use a one-shape row, or add rows to match counts.", "एक आकृति वाली पंक्ति लो, या गिनती मिलाने को पंक्तियाँ जोड़ो।", "એક આકારવાળી હરોળ લો, અથવા ગણતરી મેળવવા હરોળ ઉમેરો."],
  h_3e: ["Row {n}: divide {s} by {c}. Then use the other row.", "पंक्ति {n}: {s} को {c} से भाग दो। फिर दूसरी पंक्ति लो।", "હરોળ {n}: {s} ને {c} થી ભાગો. પછી બીજી હરોળ લો."],
  h_3s: ["Add the rows, divide by the count, then free a shape.", "पंक्तियाँ जोड़ो, गिनती से भाग दो, फिर एक आकृति निकालो।", "હરોળ ઉમેરો, ગણતરીથી ભાગો, પછી એક આકાર શોધો."],
  h_3t: ["Take row 1 from row 2: one shape disappears.", "पंक्ति 2 में से 1 घटाओ: एक आकृति गायब।", "હરોળ 2 માંથી 1 બાદ કરો: એક આકાર ગાયબ."],
  h_4: ["{a} = {x}, {b} = {y}. Check every row.", "{a} = {x}, {b} = {y}। हर पंक्ति जाँचो।", "{a} = {x}, {b} = {y}. દરેક હરોળ ચકાસો."],
  hf1: ["Which shapes are in the row, and how many?", "पंक्ति में कौन-सी आकृतियाँ हैं, कितनी?", "હરોળમાં કયા આકાર છે, કેટલા?"],
  hf2: ["Use the square and circle from the card before.", "पिछले कार्ड के वर्ग और वृत्त के मान लो।", "પાછલા કાર્ડના ચોરસ અને વર્તુળનાં મૂલ્ય લો."],
  hf3: ["Take the square {n} times, then add the circle.", "वर्ग {n} बार लो, फिर वृत्त जोड़ो।", "ચોરસ {n} વાર લો, પછી વર્તુળ ઉમેરો."],
  hf4: ["{n} × {x} is {m}. Add {y}: {t}.", "{n} × {x} = {m}। {y} जोड़ो: {t}।", "{n} × {x} = {m}. {y} ઉમેરો: {t}."],
  hc1: ["Look at the two value boxes.", "दोनों मान-बॉक्स देखो।", "બંને મૂલ્ય-ખાનાં જુઓ."],
  hc2: ["Which number is bigger, or are they equal?", "कौन-सी संख्या बड़ी है, या दोनों बराबर हैं?", "કઈ સંખ્યા મોટી છે, કે બંને સરખી છે?"],
  hc3: ["Compare {x} and {y}.", "{x} और {y} की तुलना करो।", "{x} અને {y} ની સરખામણી કરો."],
  wk_row: ["Row {n}: {e}", "पंक्ति {n}: {e}", "હરોળ {n}: {e}"],
  wk_sol: ["So {a} = {x} and {b} = {y}.", "इसलिए {a} = {x} और {b} = {y}।", "એટલે {a} = {x} અને {b} = {y}."],
  wk_f1: ["From the card before: {a} = {x}, {b} = {y}.", "पिछले कार्ड से: {a} = {x}, {b} = {y}।", "પાછલા કાર્ડથી: {a} = {x}, {b} = {y}."],
  wk_f2: ["The row: {n} × {x} + {y} = {t}", "पंक्ति: {n} × {x} + {y} = {t}", "હરોળ: {n} × {x} + {y} = {t}"],
  wk_f3: ["So the sum is {t}.", "इसलिए योग {t} है।", "એટલે સરવાળો {t} છે."]
};
/*ENDSTR*/
Object.assign(STR, ENG_STR);

/* ------------------------------------------------------------ the shapes (drawn in code: they are the marks of the grid) ---- */
var SH = {
  tri: { kind: "triangle", col: C.accent }, circ: { kind: "circle", col: C.coral }, star: { kind: "star", col: C.star, edge: C.starEdge },
  dia: { kind: "diamond", col: C.purple }, sq: { kind: "square", col: C.good }
};
var BADPALE = "#FDECE9", MAXROWS = 4;
function shape(g, k, cx, cy, r) {
  var s = SH[k];
  if (s.kind === "star") return el("path", { d: starPath(cx, cy, r * 1.3), fill: s.col, stroke: s.edge, "stroke-width": 3, "stroke-linejoin": "round" }, g);
  return marker(g, s.kind, cx, cy, r, s.col, "#fff");
}
function nm(k) { return tr("n_" + k); }
function Nm(k) { var s = nm(k); return lang === "en" ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

/* ------------------------------------------------------------ the rounds ---- */
function mk(c, s) { return { c: c, s: s, k: "o" }; }
var RR = [
  { sh: ["tri", "circ"], kind: "solve", tk: "tk1", steps: ["act"], rows: [mk({ tri: 3 }, 21), mk({ tri: 1, circ: 2 }, 19)] },
  { sh: ["star", "dia"], kind: "solve", tk: "tk2", steps: ["act"], rows: [mk({ star: 2, dia: 1 }, 22), mk({ dia: 3 }, 18)] },
  { sh: ["sq", "circ"], kind: "solve", tk: "tk3", steps: ["act"], rows: [mk({ sq: 2, circ: 1 }, 23), mk({ sq: 1, circ: 2 }, 22)] },
  { sh: ["sq", "circ"], kind: "fill", from: 2, tk: "tk4", steps: ["act"], rows: [mk({ sq: 3, circ: 1 }, null)] },
  { sh: ["star", "circ"], kind: "solve", tk: "tk5", steps: ["act"], rows: [mk({ star: 2, circ: 1 }, 16), mk({ star: 1, circ: 2 }, 14)] },
  { sh: ["sq", "circ"], kind: "solve", tk: "tk6", steps: ["act", "pickD"], rows: [mk({ sq: 1, circ: 1 }, 12), mk({ sq: 1, circ: 2 }, 19)] }
];
RR[0].ts = { n1: RR[0].rows[0].c.tri, a: RR[0].rows[0].s, n2: RR[0].rows[1].c.circ, b: RR[0].rows[1].s };
RR[1].ts = { n1: RR[1].rows[0].c.star, a: RR[1].rows[0].s, n2: RR[1].rows[1].c.dia, b: RR[1].rows[1].s };
RR[2].ts = { n1: RR[2].rows[0].c.sq, a: RR[2].rows[0].s, n2: RR[2].rows[1].c.circ, b: RR[2].rows[1].s };
RR[3].ts = { n1: RR[3].rows[0].c.sq };
RR[4].ts = { n1: RR[4].rows[0].c.star, a: RR[4].rows[0].s, n2: RR[4].rows[1].c.circ, b: RR[4].rows[1].s };
RR[5].ts = { a: RR[5].rows[0].s, n2: RR[5].rows[1].c.circ, b: RR[5].rows[1].s };

function rtot(row, v) { var t = 0; for (var k in row.c) t += row.c[k] * (v[k] || 0); return t; }
function solveRound(r) {   /* two equations, two unknowns; the answer must be a whole number and the ONLY one in 1..99 */
  var a = r.sh[0], b = r.sh[1], R0 = r.rows[0], R1 = r.rows[1];
  var a11 = R0.c[a] || 0, a12 = R0.c[b] || 0, a21 = R1.c[a] || 0, a22 = R1.c[b] || 0, D = a11 * a22 - a12 * a21;
  var x = (R0.s * a22 - a12 * R1.s) / D, y = (a11 * R1.s - R0.s * a21) / D, cnt = 0, X, Y, v;
  for (X = 1; X <= 99; X++) for (Y = 1; Y <= 99; Y++) { v = {}; v[a] = X; v[b] = Y; if (r.rows.every(function (row) { return rtot(row, v) === row.s; })) cnt++; }
  if (!D || x % 1 || y % 1 || x < 1 || y < 1 || cnt !== 1) throw new Error("card has no unique whole-number solution: " + r.tk);
  r.sol = {}; r.sol[a] = x; r.sol[b] = y;
}
RR.forEach(function (r) {
  r.easy = -1;
  if (r.kind === "solve") { solveRound(r); r.rows.forEach(function (row, i) { if (r.easy < 0 && Object.keys(row.c).length === 1) r.easy = i; }); }
});
RR.forEach(function (r) {
  if (r.kind !== "fill") return;
  r.sol = {}; r.sh.forEach(function (k) { r.sol[k] = RR[r.from].sol[k]; });
  r.total = rtot(r.rows[0], r.sol);
});
if (RR[5].sol.sq === RR[5].sol.circ) throw new Error("card 6: the two shapes must differ");

/* ------------------------------------------------------------ rows ---- */
function allSet(row, v) { for (var k in row.c) if (!(v[k] > 0)) return false; return true; }
function marked() { return S.closed || isPick(stepId()); }   /* the solving step has been through Check (a pick step only ever follows it) */
function rstate(r, w, row) {   /* "n" = not decided yet, "ok" = the typed values make the sum true, "bad" = they do not. Nothing is marked until Check has closed the card: a green row would reveal the answer. */
  if (!marked()) return "n";
  if (r.kind === "fill") return w.sumv <= 0 ? "n" : w.sumv === r.total ? "ok" : "bad";
  if (!allSet(row, w.v)) return "n";
  return rtot(row, w.v) === row.s ? "ok" : "bad";
}
function shapeState(r, w, k) {   /* confirmed only when every row the shape appears in is true; marked when a row that uses it is red */
  if (!marked()) return "n";
  if (r.kind === "fill") return "ok";
  var rows = w.rows.filter(function (x) { return x.c[k]; });
  if (rows.some(function (x) { return rstate(r, w, x) === "bad"; })) return "bad";
  if (!(w.v[k] > 0)) return "n";
  return rows.every(function (x) { return rstate(r, w, x) === "ok"; }) ? "ok" : "n";
}
function terms(r, row) { return r.sh.filter(function (k) { return row.c[k]; }).map(function (k) { return { k: k, n: row.c[k] }; }); }
function eqStr(r, row, named) { return terms(r, row).map(function (t) { return t.n + " × " + (named ? nm(t.k) : t.k); }).join(" + ") + " = " + row.s; }
function rowGcd(row) { var d = row.s; for (var k in row.c) d = gcd(d, row.c[k]); return d; }
function refuse(text) { sfx.miss(); say(text, "miss"); }   /* a refused action: a pill, but no try is used and no first-time star is lost */
function note(text) { sfx.tick(); say(text, "info"); }

function pushRow(r, w, c, s, kind, at) {   /* a new row, or (at = index) the divided row replacing the combined row it came from; returns the row's index, or -1 when refused. Undo restores the step before. */
  if (at == null && w.rows.length >= MAXROWS) { refuse(tr("r_full")); return -1; }
  if (w.rows.some(function (x, q) { return q !== at && x.s === s && r.sh.every(function (k) { return (x.c[k] || 0) === (c[k] || 0); }); })) { refuse(tr("r_dup")); return -1; }
  w.hist.push(JSON.stringify(w.rows));
  if (at != null) w.rows[at] = { c: c, s: s, k: kind }; else w.rows.push({ c: c, s: s, k: kind });
  w.newIdx = at != null ? at : w.rows.length - 1; w.sel = []; w.newAt = now(); sfx.fold(); return w.newIdx;
}
function selToggle(w, i) {
  var p = w.sel.indexOf(i); if (p >= 0) w.sel.splice(p, 1); else { w.sel.push(i); if (w.sel.length > 2) w.sel.shift(); }
  var s = w.sel.slice().sort();
  note(s.length === 0 ? tr("sel0") : s.length === 1 ? tr("sel1", { i: s[0] + 1 }) : tr("sel2", { i: s[0] + 1, j: s[1] + 1 }));
}
function doAdd(r, w) {
  if (w.sel.length !== 2) { note(tr("r_two")); return; }
  var i = Math.min(w.sel[0], w.sel[1]), j = Math.max(w.sel[0], w.sel[1]), a = w.rows[i], b = w.rows[j], c = {};
  r.sh.forEach(function (k) { var n = (a.c[k] || 0) + (b.c[k] || 0); if (n) c[k] = n; });
  var n = pushRow(r, w, c, a.s + b.s, "a"); if (n >= 0) say(tr("m_add", { i: i + 1, j: j + 1, n: n + 1 }), "info");
}
function covers(r, big, small) { return big.s > small.s && r.sh.every(function (k) { return (big.c[k] || 0) >= (small.c[k] || 0); }); }
function doSub(r, w) {
  if (w.sel.length !== 2) { note(tr("r_two")); return; }
  var i = w.sel[0], j = w.sel[1], a = w.rows[i], b = w.rows[j];
  if (!covers(r, a, b)) { var t = i; i = j; j = t; a = w.rows[i]; b = w.rows[j]; }
  if (!covers(r, a, b)) { refuse(tr("r_neg")); return; }
  var c = {}; r.sh.forEach(function (k) { var n = (a.c[k] || 0) - (b.c[k] || 0); if (n) c[k] = n; });
  if (!Object.keys(c).length) { refuse(tr("r_neg")); return; }
  var n = pushRow(r, w, c, a.s - b.s, "s"); if (n >= 0) say(tr("m_sub", { i: i + 1, j: j + 1, n: n + 1 }), "info");
}
function doDiv(r, w) {
  if (w.sel.length !== 1) { note(tr("r_one")); return; }
  var i = w.sel[0], a = w.rows[i], d = rowGcd(a);
  if (d <= 1) { refuse(tr("r_nodiv", { n: i + 1 })); return; }
  var c = {}; for (var k in a.c) c[k] = a.c[k] / d;
  var n = pushRow(r, w, c, a.s / d, "d", a.k === "o" ? null : i); if (n >= 0) say(tr("m_div", { i: i + 1, d: d, n: n + 1 }), "info");
}
function doUndo(r, w) {
  if (!w.hist.length) return;
  w.rows = JSON.parse(w.hist.pop()); w.sel = []; w.newIdx = -1; note(tr("m_undo"));
}
function setVal(r, w, k, nv) {
  w.v[k] = nv;
  if (nv <= 0) say(tr("v_clear", { a: nm(k) }), "info");
  else say(tr("v_set", { a: Nm(k), x: nv }), "info");
}
function setSum(r, w, nv) {
  w.sumv = nv;
  say(nv <= 0 ? tr("f_0") : tr("f_ok", { t: nv }), "info");
}
function cmpInfo(r) {
  var a = r.sh[0], b = r.sh[1], s = r.sol, big = s[a] >= s[b] ? a : b, small = big === a ? b : a;
  return { a: nm(big), b: nm(small), d: Math.abs(s[a] - s[b]) };
}

/* ------------------------------------------------------------ drawing ---- */
function drawExpr(g, r, row, x, cy, rad) {   /* a row of shapes: each shape repeated (up to 4), or "count + shape" for a longer or combined row */
  var ts = terms(r, row), total = ts.reduce(function (a, t) { return a + t.n; }, 0), rep = row.k === "o" && total <= 4, cx = x, slot = rad * 2.6, plus = 44, first = true;
  function sign() { txt(g, "+", cx + plus / 2, cy + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: C.inkSoft }); cx += plus; }
  ts.forEach(function (t) {
    if (rep) for (var q = 0; q < t.n; q++) { if (!first) sign(); shape(g, t.k, cx + slot / 2, cy, rad); cx += slot; first = false; }
    else { if (!first) sign(); txt(g, String(t.n), cx + 16, cy + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: C.ink }); cx += 40; shape(g, t.k, cx + slot / 2, cy, rad); cx += slot; first = false; }
  });
  return cx;
}
function statusDot(g, cx, cy, st) {
  if (st === "n") return;
  el("circle", { cx: cx, cy: cy, r: 20, fill: st === "ok" ? C.good : C.coral }, g);
  if (st === "ok") tickMark(g, cx, cy + 1, 17, "#fff");
  else el("path", { d: "M" + (cx - 8) + " " + (cy - 8) + " L" + (cx + 8) + " " + (cy + 8) + " M" + (cx + 8) + " " + (cy - 8) + " L" + (cx - 8) + " " + (cy + 8), stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round" }, g);
}
function drawRow(g, r, w, i, x, y, wd, h, tappable, ref) {   /* returns the x where the sum starts; ref = a quiet copy of a row from the card before (no number, no tap) */
  var row = w.rows[i], st = rstate(r, w, row), fill = r.kind === "fill", sel = w.sel.indexOf(i) >= 0, mid = y + h / 2, rad = h >= 100 ? 26 : h >= 70 ? 22 : 18;
  var pa = i === w.newIdx ? anim(w.newAt, 500) : null;
  var rg = grp(g, { class: "btn" + (pa ? " np-pop" : ""), style: pa });
  el("rect", { class: "face", x: x, y: y, width: wd, height: h, rx: 22, fill: st === "ok" ? C.goodPale : st === "bad" ? BADPALE : "#fff", stroke: sel ? C.accentDark : st === "ok" ? C.good : st === "bad" ? C.coralDark : C.hair, "stroke-width": sel ? 8 : 4 }, rg);
  if (!ref) {
    el("circle", { cx: x + 38, cy: mid, r: 24, fill: sel ? C.accent : "#fff", stroke: sel ? C.accentDark : C.inkSoft, "stroke-width": 3 }, rg);
    txt(rg, String(i + 1), x + 38, mid + T.label * 0.35, { size: "label", anchor: "middle", fill: sel ? "#fff" : C.ink });
  }
  var ex = drawExpr(rg, r, row, x + (ref ? 40 : 84), mid, rad), sx = ex + 54;
  txt(rg, "=", ex + 22, mid + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: C.inkSoft });
  var sumEnd = sx;
  if (!fill) { txt(rg, String(row.s), sx, mid + T.prompt * 0.35, { size: "prompt", fill: C.ink }); sumEnd = sx + measure(String(row.s), T.prompt); }
  if (!ref) statusDot(rg, x + wd - 40, mid, st);
  if (st !== "n" && !fill && !ref) {
    var nw = tr("now", { m: rtot(row, w.v) }), nwid = measure(nw, T.tick, REG);
    if (x + wd - 76 - nwid > sumEnd + 20) txt(rg, nw, x + wd - 76, mid + 10, { size: "tick", weight: REG, anchor: "end", fill: st === "ok" ? C.goodDark : C.coralDark });
  }
  if (!ref) mkTap(rg, "row:" + i, "row " + (i + 1), A(function () { selToggle(w, i); }), !tappable);
  return sx;
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var v = {}; r.sh.forEach(function (k) { v[k] = r.kind === "fill" ? r.sol[k] : 0; });
    return { v: v, rows: r.rows.map(function (x) { return { c: Object.assign({}, x.c), s: x.s, k: x.k }; }), sel: [], sumv: 0, newAt: 0, newIdx: -1, hist: [] };
  },
  task: function (r, id, w) { return id === "pickD" ? tr("tk6p") : tr(r.tk, r.ts); },
  say: function (r, id, w) { return id === "pickD" ? tr("s_cmp") : r.kind === "fill" ? tr("s_fill") : tr("s_solve"); },
  ready: function (r, id, w) { return r.kind === "fill" ? w.sumv > 0 : r.sh.every(function (k) { return w.v[k] > 0; }); },
  judge: function (r, id, w) {
    if (r.kind === "fill") return w.sumv === r.total ? null : { g: w.sumv };
    for (var i = 0; i < r.rows.length; i++) { var row = w.rows[i]; if (rtot(row, w.v) !== row.s) return { n: i + 1, m: rtot(row, w.v), s: row.s }; }
    return r.sh.every(function (k) { return w.v[k] === r.sol[k]; }) ? null : { n: 1, m: rtot(w.rows[0], w.v), s: w.rows[0].s };
  },
  reveal: function (r, id, w) { if (r.kind === "fill") w.sumv = r.total; else r.sh.forEach(function (k) { w.v[k] = r.sol[k]; }); w.sel = []; },
  pick: function (r, id) {
    var a = r.sh[0], b = r.sh[1], s = r.sol, same = tr("o_same"), ma = tr("o_more", { a: nm(a) }), mb = tr("o_more", { a: nm(b) });
    return { opts: [ma, same, mb], ans: s[a] === s[b] ? same : s[a] > s[b] ? ma : mb };
  },
  msg: function (r, id, kind, j) {
    var a = r.sh[0], b = r.sh[1], s = r.sol;
    if (isPick(id)) return kind === "right" ? tr("m_cmp", cmpInfo(r)) : kind === "miss" ? tr("x_cmp") : tr("a_cmp", cmpInfo(r));
    if (r.kind === "fill") {
      var p = { n: r.rows[0].c.sq, t: r.total };
      return kind === "right" ? tr("m_fill", p) : kind === "miss" ? tr("x_fill", { g: j.g, n: p.n }) : tr("a_fill", p);
    }
    var q = { a: nm(a), x: s[a], b: nm(b), y: s[b] };
    return kind === "right" ? tr("m_find", q) : kind === "miss" ? tr("x_row", j) : tr("a_find", q);
  },
  hints: function (r, id, w) {
    var a = r.sh[0], b = r.sh[1], s = r.sol;
    if (isPick(id)) return [tr("hc1"), tr("hc2"), tr("hc3", { x: s[a], y: s[b] }), tr("a_cmp", cmpInfo(r))];
    if (r.kind === "fill") { var n = r.rows[0].c.sq; return [tr("hf1"), tr("hf2"), tr("hf3", { n: n }), tr("hf4", { n: n, x: s.sq, m: n * s.sq, y: s.circ, t: r.total })]; }
    var h3 = r.easy >= 0 ? tr("h_3e", { n: r.easy + 1, s: r.rows[r.easy].s, c: r.rows[r.easy].c[Object.keys(r.rows[r.easy].c)[0]] }) : r === RR[5] ? tr("h_3t") : tr("h_3s");
    return [tr("h_1"), tr("h_2"), h3, tr("h_4", { a: nm(a), x: s[a], b: nm(b), y: s[b] })];
  },
  working: function (r) {
    var a = r.sh[0], b = r.sh[1], s = r.sol;
    if (r.kind === "fill") { var n = r.rows[0].c.sq; return [tr("wk_f1", { a: nm(a), x: s[a], b: nm(b), y: s[b] }), tr("wk_f2", { n: n, x: s.sq, y: s.circ, t: r.total }), tr("wk_f3", { t: r.total })]; }
    return r.rows.map(function (row, i) { return tr("wk_row", { n: i + 1, e: eqStr(r, row, true) }); }).concat([tr("wk_sol", { a: nm(a), x: s[a], b: nm(b), y: s[b] })]);
  },
  truth: function (r) { return r.kind === "fill" ? String(r.total) : r.sh.map(function (k) { return k + "=" + r.sol[k]; }).join(", "); },
  snap: function (r, w, id) {   /* only what the child can see: typed values and the state of each row; never the solution */
    return { values: w.v, rows: w.rows.map(function (x) { return eqStr(r, x, false); }), rowStates: w.rows.map(function (x) { return rstate(r, w, x); }), selectedRows: w.sel.map(function (i) { return i + 1; }), sumTyped: r.kind === "fill" ? w.sumv : undefined };
  },
  taps: function (r, id, w) {
    var t = [], i;
    if (r.kind === "fill") { for (i = w.sumv; i < r.total; i++) t.push("sum+"); return t; }
    if (r === RR[0]) t.push("row:0", "div", "row:1", "row:2", "sub", "row:3", "div");   /* 3T = 21 gives T; take T away from row 2; halve what is left */
    if (r === RR[2] || r === RR[4]) t.push("row:0", "row:1", "add", "row:2", "div", "row:0", "row:2", "sub");   /* add, divide the sum in place, take it from row 1: one shape is left */
    if (r === RR[5]) t.push("row:0", "row:1", "sub");
    r.sh.forEach(function (k, si) { for (i = w.v[k]; i < r.sol[k]; i++) t.push("v" + si + "+"); });
    return t;
  },
  hero: function (g, x, y, w, h) {   /* a fallback preview when there is no picture: the five shapes of the grid (marks, not artwork) */
    if (IMG.hero) return;
    ["tri", "circ", "star", "dia", "sq"].forEach(function (k, i) { shape(g, k, x + w / 2 + (i - 2) * 96, y + h / 2, 32); });
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), fill = r.kind === "fill", lock = pk || fill, off = S.closed;
    var VW = 404, vx = bw - 44 - VW, px = 48, pw = vx - 28 - px, y0 = 44, ctrlY = bh - 40 - TOUCH;
    var availH = (lock ? bh - 40 : ctrlY - 14) - y0, rowH = fill ? 124 : Math.max(56, Math.min(88, Math.floor((availH - 3 * 8) / MAXROWS))), tappable = !lock && !off;
    var i, sx = 0;
    for (i = 0; i < w.rows.length; i++) { var yy = y0 + i * (rowH + 8); sx = drawRow(g, r, w, i, px, yy, pw, rowH, tappable); }
    if (fill) {
      var pr = RR[r.from], pw2 = { v: pr.sol, rows: pr.rows, sel: [], newAt: 0 }, ry = y0 + rowH + 14;
      txt(g, tr("refCap"), px + 8, ry + 28, { size: "tick", weight: REG, fill: C.inkSoft, maxw: pw - 16, sizes: ["tick"] });
      pr.rows.forEach(function (row, q) { drawRow(g, pr, pw2, q, px, ry + 42 + q * 80, pw, 72, false, true); });
    }
    if (fill) stepper(g, "sum", sx, y0 + (rowH - TOUCH) / 2, 96, w.sumv, 0, 80, 1, function (v) { setSum(r, w, v); }, { disabled: off, fmt: function (v) { return v > 0 ? String(v) : "?"; } });
    /* the value boxes: one number per shape, shared by every row */
    r.sh.forEach(function (k, si) {
      var by = y0 + si * 144, st = shapeState(r, w, k), val = w.v[k];
      el("rect", { x: vx, y: by, width: VW, height: 128, rx: 24, fill: st === "ok" ? C.goodPale : "#fff", stroke: st === "ok" ? C.good : st === "bad" ? C.coralDark : C.hair, "stroke-width": st === "n" ? 4 : 6 }, g);
      shape(g, k, vx + 46, by + 50, 24);
      statusDot(g, vx + 46, by + 104, st);
      if (lock) {
        el("rect", { x: vx + 100, y: by + 12, width: 280, height: TOUCH, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
        txt(g, val > 0 ? String(val) : "?", vx + 240, by + 12 + TOUCH / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink });
      } else stepper(g, "v" + si, vx + 90, by + 12, 72, val, 0, 40, 1, function (v) { setVal(r, w, k, v); }, { disabled: off, fmt: function (v) { return v > 0 ? String(v) : "?"; } });
    });
    if (fill) txt(g, tr("cardBefore"), vx + VW / 2, y0 + 2 * 144 + 24, { size: "tick", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: VW, sizes: ["tick"] });
    if (lock) return;
    /* the row tools, anchored to the bottom of the board */
    var gap = 12, bwid = pw - 3 * gap, wAdd = Math.floor(bwid * 0.31), wSub = Math.floor(bwid * 0.29), wDiv = Math.floor(bwid * 0.2), wUn = bwid - wAdd - wSub - wDiv, bx = px;
    var dv = w.sel.length === 1 ? rowGcd(w.rows[w.sel[0]]) : 0;
    bbtn(g, "add", "Add rows", bx, ctrlY, wAdd, TOUCH, tr("bAdd"), function () { doAdd(r, w); }, { kind: "primary", size: "prompt", disabled: off }); bx += wAdd + gap;
    bbtn(g, "sub", "Take away", bx, ctrlY, wSub, TOUCH, tr("bSub"), function () { doSub(r, w); }, { kind: "ghost", size: "prompt", disabled: off }); bx += wSub + gap;
    bbtn(g, "div", "Divide", bx, ctrlY, wDiv, TOUCH, dv > 1 ? "÷ " + dv : "÷", function () { doDiv(r, w); }, { kind: "ghost", size: "prompt", disabled: off }); bx += wDiv + gap;
    bbtn(g, "undo", "Undo", bx, ctrlY, wUn, TOUCH, tr("undo"), function () { doUndo(r, w); }, { kind: "ghost", size: "prompt", disabled: off || !w.hist.length });
  }
};


SESSION = ENG.rounds.length;
if (qs.get("test") === "1") window.__test = {   /* for the check scripts only: the taps that solve the current step, and the right option */
  taps: function () { return ENG.taps(roundOf(), stepId(), S.w); },
  answer: function () { return ENG.pick(roundOf(), stepId()).ans; }, step: function () { return stepId(); }, steps: function () { return stepsOf(); }, rounds: function () { return SESSION; }
};
S = freshState(false);
resumeProgress();
render();
/* the start page is shown; the Start button (or the host's start()) begins */
post({ type: "ready", toolId: TOOL_ID, toolKey: "shape_grid_solver" });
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
