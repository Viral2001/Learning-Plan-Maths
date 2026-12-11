// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch12_viral_newtools/class8_ch12_spreadsheet_simulator.html ("Spreadsheet Simulator", M1.S9.T9.C76.2D1; the HTML's own id was class8_ch12_spreadsheet_simulator).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S9.T9.C76.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Spreadsheet Simulator board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Spreadsheet Simulator"></svg>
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

/* Spreadsheet Simulator · M1.S9.T9.C76.2D1 · CBSE Class 8 NCERT Ganita Prakash Part II ch 5 "Tales by Dots and Lines" (plan chapter 12).
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures are Gemini images embedded as WebP (no remote fetch); the board's axes, marks, labels and controls are drawn from the data. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M1.S9.T9.C76.2D1", DONE_ID = TOOL_ID + ".DONE";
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


/* ---------------------------------------------------------------- Spreadsheet Simulator - words (en / hi / gu) */
Object.assign(STR, {
  title: ["Spreadsheet Simulator", "स्प्रेडशीट सिमुलेटर", "સ્પ્રેડશીટ સિમ્યુલેટર"],
  blurb: ["Rows, columns and cells. Build SUM and AVERAGE formulas!", "पंक्तियाँ, स्तंभ और कक्ष। SUM और AVERAGE सूत्र बनाओ!", "હરોળ, સ્તંભ અને કોષ. SUM અને AVERAGE સૂત્રો બનાવો!"],
  finishTitle: ["A spreadsheet adds and averages for you", "स्प्रेडशीट तुम्हारे लिए जोड़ती और औसत निकालती है", "સ્પ્રેડશીટ તમારા માટે સરવાળો અને સરેરાશ કાઢે છે"],
  /* names of the columns (A = Name, B..G = the six subjects) */
  nm: ["Name", "नाम", "નામ"],
  sj1: ["Odia", "ओड़िया", "ઓડિયા"], sj2: ["Telugu", "तेलुगु", "તેલુગુ"], sj3: ["English", "अंग्रेज़ी", "અંગ્રેજી"],
  sj4: ["Maths", "गणित", "ગણિત"], sj5: ["Social Science", "सामाजिक विज्ञान", "સામાજિક વિજ્ઞાન"], sj6: ["Science", "विज्ञान", "વિજ્ઞાન"],
  /* the side panel */
  tapCell: ["Tap a cell", "कक्ष पर टैप करो", "કોષ પર ટેપ કરો"],
  avgOf: ["{s} average: {v}", "{s} का औसत: {v}", "{s} ની સરેરાશ: {v}"],
  valIs: ["Value: {v}", "मान: {v}", "મૂલ્ય: {v}"], resIs: ["Result: {v}", "परिणाम: {v}", "પરિણામ: {v}"], resQ: ["Result: ?", "परिणाम: ?", "પરિણામ: ?"],
  /* tasks */
  tCell: ["Tap the cell that holds {who}'s {subj} marks.", "{who} के {subj} के अंक जिस कक्ष में हैं, उस पर टैप करो।", "{who} ના {subj} ના ગુણ જે કોષમાં છે તેના પર ટેપ કરો."],
  tVal: ["Cell {ref} is highlighted. How many marks does it hold?", "कक्ष {ref} रंगा है। इसमें कितने अंक हैं?", "કોષ {ref} રંગેલો છે. તેમાં કેટલા ગુણ છે?"],
  tRngP: ["{who}'s row is highlighted. Which range holds all six marks?", "{who} की पंक्ति रंगी है। छहों अंक किस परास में हैं?", "{who} ની હરોળ રંગેલી છે. બધા છ ગુણ કયા વિસ્તારમાં છે?"],
  tRng: ["Select all of {who}'s marks: tap the first cell, then the last cell.", "{who} के सभी अंक चुनो: पहला कक्ष, फिर आखिरी कक्ष टैप करो।", "{who} ના બધા ગુણ પસંદ કરો: પહેલો કોષ, પછી છેલ્લો કોષ ટેપ કરો."],
  tSumG: ["{who}'s marks are in {x}. Select them, then press SUM.", "{who} के अंक {x} में हैं। उन्हें चुनो, फिर SUM दबाओ।", "{who} ના ગુણ {x} માં છે. તેમને પસંદ કરો, પછી SUM દબાવો."],
  tSumP: ["Find {who}'s total marks: select the six marks, then press SUM.", "{who} के कुल अंक निकालो: छह अंक चुनो, फिर SUM दबाओ।", "{who} ના કુલ ગુણ શોધો: છ ગુણ પસંદ કરો, પછી SUM દબાવો."],
  tFix: ["{who}'s total shows {v}, but a subject is missing. Fix the range.", "{who} का कुल {v} दिखता है, पर एक विषय छूट गया है। परास ठीक करो।", "{who} નો કુલ {v} દેખાય છે, પણ એક વિષય રહી ગયો છે. વિસ્તાર સુધારો."],
  tAvgG: ["Find {who}'s average in Odia, Telugu and English: select {x}, then press AVERAGE.", "{who} का ओड़िया, तेलुगु और अंग्रेज़ी में औसत निकालो: {x} चुनो, फिर AVERAGE दबाओ।", "{who} ની ઓડિયા, તેલુગુ અને અંગ્રેજીમાં સરેરાશ શોધો: {x} પસંદ કરો, પછી AVERAGE દબાવો."],
  tCls: ["Find the class average in {subj}. Tap the column letter, then press AVERAGE.", "कक्षा का {subj} में औसत निकालो। स्तंभ का अक्षर टैप करो, फिर AVERAGE दबाओ।", "વર્ગની {subj} માં સરેરાશ શોધો. સ્તંભનો અક્ષર ટેપ કરો, પછી AVERAGE દબાવો."],
  tGT: ["Are the class average marks in Odia greater than those in Telugu?", "क्या ओड़िया में कक्षा का औसत तेलुगु से ज़्यादा है?", "શું ઓડિયામાં વર્ગની સરેરાશ તેલુગુ કરતાં વધારે છે?"],
  tFx: ["Which formula finds the class average in Science?", "विज्ञान में कक्षा का औसत निकालने का सूत्र कौन-सा है?", "વિજ્ઞાનમાં વર્ગની સરેરાશ શોધવાનું સૂત્ર કયું છે?"],
  tSci: ["Now build it: tap the Science column letter, then press AVERAGE.", "अब बनाओ: विज्ञान के स्तंभ का अक्षर टैप करो, फिर AVERAGE दबाओ।", "હવે બનાવો: વિજ્ઞાનના સ્તંભનો અક્ષર ટેપ કરો, પછી AVERAGE દબાવો."],
  /* pick options */
  oYes: ["Yes", "हाँ", "હા"], oNo: ["No", "नहीं", "ના"],
  /* pill lines after an action */
  sPick: ["Choose your answer, then press Check.", "अपना उत्तर चुनो, फिर जाँचें दबाओ।", "તમારો જવાબ પસંદ કરો, પછી તપાસો દબાવો."],
  sCell: ["Columns are letters, rows are numbers.", "स्तंभ अक्षर हैं, पंक्तियाँ संख्याएँ।", "સ્તંભ અક્ષર છે, હરોળ સંખ્યા છે."],
  sCellSel: ["Cell {ref} holds {v}.", "कक्ष {ref} में {v} है।", "કોષ {ref} માં {v} છે."],
  sRng: ["Tap the first cell, then the last cell.", "पहला कक्ष, फिर आखिरी कक्ष टैप करो।", "પહેલો કોષ, પછી છેલ્લો કોષ ટેપ કરો."],
  sLast: ["Now tap the last cell of the range.", "अब परास का आखिरी कक्ष टैप करो।", "હવે વિસ્તારનો છેલ્લો કોષ ટેપ કરો."],
  sRangeSet: ["{x} is selected. Press Check.", "{x} चुनी गई। जाँचें दबाओ।", "{x} પસંદ થયો. તપાસો દબાવો."],
  sRangeFn: ["{x} is selected. Now press a function.", "{x} चुनी गई। अब फ़ंक्शन दबाओ।", "{x} પસંદ થયો. હવે ફંક્શન દબાવો."],
  sNeedRange: ["Select the cells first.", "पहले कक्ष चुनो।", "પહેલાં કોષ પસંદ કરો."],
  sCalc: ["{f} gives {v}. Press Check.", "{f} का मान {v} है। जाँचें दबाओ।", "{f} નું મૂલ્ય {v} છે. તપાસો દબાવો."],
  sSumG: ["A formula starts with =. SUM adds the cells.", "सूत्र = से शुरू होता है। SUM कक्षों को जोड़ता है।", "સૂત્ર = થી શરૂ થાય છે. SUM કોષોને ઉમેરે છે."],
  sAvgG: ["AVERAGE adds the cells, then divides by how many.", "AVERAGE कक्षों को जोड़कर गिनती से भाग देता है।", "AVERAGE કોષોને ઉમેરી ગણતરીથી ભાગે છે."],
  sFix: ["The range is one cell short. Re-select it.", "परास में एक कक्ष कम है। उसे फिर से चुनो।", "વિસ્તારમાં એક કોષ ઓછો છે. તેને ફરી પસંદ કરો."],
  sCls: ["Tap the column letter to select all the marks.", "सभी अंक चुनने के लिए स्तंभ का अक्षर टैप करो।", "બધા ગુણ પસંદ કરવા સ્તંભનો અક્ષર ટેપ કરો."],
  sGT: ["Odia average {a}; Telugu average {b}.", "ओड़िया का औसत {a}; तेलुगु का औसत {b}।", "ઓડિયાની સરેરાશ {a}; તેલુગુની સરેરાશ {b}."],
  /* right / miss / answer */
  rCell: ["Yes! {ref} is column {L}, row {r}.", "सही! {ref} स्तंभ {L}, पंक्ति {r} है।", "સાચું! {ref} સ્તંભ {L}, હરોળ {r} છે."],
  mCellOff: ["That is {ref}. Find {who}'s row and the {subj} column.", "वह {ref} है। {who} की पंक्ति और {subj} का स्तंभ खोजो।", "એ {ref} છે. {who} ની હરોળ અને {subj} નો સ્તંભ શોધો."],
  aCell: ["It is {ref}: {who} is row {r}, {subj} is column {L}.", "यह {ref} है: {who} पंक्ति {r}, {subj} स्तंभ {L}।", "એ {ref} છે: {who} હરોળ {r}, {subj} સ્તંભ {L}."],
  rVal: ["Yes! Cell {ref} holds {v}.", "सही! कक्ष {ref} में {v} है।", "સાચું! કોષ {ref} માં {v} છે."],
  mVal: ["Not yet. Read the number written in cell {ref}.", "अभी नहीं। कक्ष {ref} में लिखी संख्या पढ़ो।", "હજી નહીં. કોષ {ref} માં લખેલી સંખ્યા વાંચો."],
  aVal: ["Cell {ref} holds {v}.", "कक्ष {ref} में {v} है।", "કોષ {ref} માં {v} છે."],
  rRngP: ["Yes! {x} runs from the first mark to the last.", "सही! {x} पहले अंक से आखिरी अंक तक है।", "સાચું! {x} પહેલા ગુણથી છેલ્લા ગુણ સુધી છે."],
  mRngP: ["Not yet. The marks start in column B and end in G.", "अभी नहीं। अंक स्तंभ B से शुरू होकर G पर खत्म होते हैं।", "હજી નહીં. ગુણ સ્તંભ B થી શરૂ થઈ G પર પૂરા થાય છે."],
  aRngP: ["{x} runs from {a} to {b}: six subjects.", "{x} {a} से {b} तक है: छह विषय।", "{x} {a} થી {b} સુધી છે: છ વિષય."],
  rRng: ["Yes! {x} is the range of {who}'s marks.", "सही! {x} {who} के अंकों की परास है।", "સાચું! {x} એ {who} ના ગુણનો વિસ્તાર છે."],
  aRng: ["The range is {x}: tap {a}, then tap {b}.", "परास {x} है: {a} टैप करो, फिर {b}।", "વિસ્તાર {x} છે: {a} ટેપ કરો, પછી {b}."],
  rF: ["Yes! {x}", "सही! {x}", "સાચું! {x}"],
  aF: ["Answer: {x}", "उत्तर: {x}", "જવાબ: {x}"],
  rFix: ["Yes! The total changed from {a} to {b}.", "सही! कुल {a} से बदलकर {b} हुआ।", "સાચું! કુલ {a} થી બદલાઈને {b} થયો."],
  mName: ["Column A holds names, not marks. Start in column B.", "स्तंभ A में नाम हैं, अंक नहीं। स्तंभ B से शुरू करो।", "સ્તંભ A માં નામ છે, ગુણ નહીં. સ્તંભ B થી શરૂ કરો."],
  mRow: ["That is row {r0}. {who} is in row {r}.", "वह पंक्ति {r0} है। {who} पंक्ति {r} में है।", "એ હરોળ {r0} છે. {who} હરોળ {r} માં છે."],
  mCol: ["Wrong column. {subj} is column {L}.", "गलत स्तंभ। {subj} स्तंभ {L} है।", "ખોટો સ્તંભ. {subj} સ્તંભ {L} છે."],
  mShort: ["Your range stops early. It must end at {e}.", "तुम्हारी परास जल्दी रुक गई। उसे {e} पर खत्म होना है।", "તમારો વિસ્તાર વહેલો અટક્યો. તે {e} પર પૂરો થવો જોઈએ."],
  mLate: ["Your range starts late. It must start at {b}.", "तुम्हारी परास देर से शुरू हुई। उसे {b} से शुरू होना है।", "તમારો વિસ્તાર મોડો શરૂ થયો. તે {b} થી શરૂ થવો જોઈએ."],
  mLong: ["Your range goes too far. It must end at {e}.", "तुम्हारी परास बहुत आगे चली गई। उसे {e} पर खत्म होना है।", "તમારો વિસ્તાર બહુ આગળ ગયો. તે {e} પર પૂરો થવો જોઈએ."],
  mGen: ["Check the first and last cell of your range.", "अपनी परास का पहला और आखिरी कक्ष जाँचो।", "તમારા વિસ્તારનો પહેલો અને છેલ્લો કોષ તપાસો."],
  mFnS: ["AVERAGE gives a mean. A total needs SUM.", "AVERAGE माध्य देता है। कुल के लिए SUM चाहिए।", "AVERAGE સરેરાશ આપે છે. કુલ માટે SUM જોઈએ."],
  mFnA: ["SUM gives a total. An average needs AVERAGE.", "SUM कुल देता है। औसत के लिए AVERAGE चाहिए।", "SUM કુલ આપે છે. સરેરાશ માટે AVERAGE જોઈએ."],
  rGTlt: ["Yes, {a} is less than {b}, so Odia is not greater.", "सही, {a}, {b} से कम है, इसलिए ओड़िया ज़्यादा नहीं।", "સાચું, {a}, {b} કરતાં ઓછું છે, તેથી ઓડિયા વધારે નથી."],
  rGTgt: ["Yes, {a} is more than {b}, so Odia is greater.", "सही, {a}, {b} से ज़्यादा है, इसलिए ओड़िया ज़्यादा है।", "સાચું, {a}, {b} કરતાં વધારે છે, તેથી ઓડિયા વધારે છે."],
  mGT: ["Not yet. Compare the two results: {a} and {b}.", "अभी नहीं। दोनों परिणामों की तुलना करो: {a} और {b}।", "હજી નહીં. બંને પરિણામની સરખામણી કરો: {a} અને {b}."],
  aGTlt: ["{a} is less than {b}: Odia is not greater.", "{a}, {b} से कम है: ओड़िया ज़्यादा नहीं।", "{a}, {b} કરતાં ઓછું છે: ઓડિયા વધારે નથી."],
  aGTgt: ["{a} is more than {b}: Odia is greater.", "{a}, {b} से ज़्यादा है: ओड़िया ज़्यादा है।", "{a}, {b} કરતાં વધારે છે: ઓડિયા વધારે છે."],
  rFx: ["Yes! {x} averages the whole Science column.", "सही! {x} पूरे विज्ञान स्तंभ का औसत निकालता है।", "સાચું! {x} આખા વિજ્ઞાન સ્તંભની સરેરાશ કાઢે છે."],
  mFx: ["Not yet. Science is column G, and we want an average.", "अभी नहीं। विज्ञान स्तंभ G है, और हमें औसत चाहिए।", "હજી નહીં. વિજ્ઞાન સ્તંભ G છે, અને આપણને સરેરાશ જોઈએ છે."],
  aFx: ["{x}: AVERAGE of column G, rows 2 to {z}.", "{x}: स्तंभ G की पंक्ति 2 से {z} का AVERAGE।", "{x}: સ્તંભ G ની હરોળ 2 થી {z} નું AVERAGE."],
  /* hint ladder (orienting, strategic, specific, bottom-out) */
  hCell1: ["Columns are letters A, B, C. Rows are numbers 1, 2, 3.", "स्तंभ अक्षर हैं: A, B, C। पंक्तियाँ संख्याएँ हैं: 1, 2, 3।", "સ્તંભ અક્ષર છે: A, B, C. હરોળ સંખ્યા છે: 1, 2, 3."],
  hCell2: ["Find {who}'s row on the left, and {subj} at the top.", "बाईं ओर {who} की पंक्ति और ऊपर {subj} खोजो।", "ડાબી બાજુ {who} ની હરોળ અને ઉપર {subj} શોધો."],
  hCell3: ["{who} is row {r}. {subj} is column {L}.", "{who} पंक्ति {r} है। {subj} स्तंभ {L} है।", "{who} હરોળ {r} છે. {subj} સ્તંભ {L} છે."],
  hCell4: ["Tap the cell {ref}.", "कक्ष {ref} पर टैप करो।", "કોષ {ref} પર ટેપ કરો."],
  hVal1: ["Look at the highlighted cell.", "रंगे हुए कक्ष को देखो।", "રંગેલા કોષને જુઓ."],
  hVal2: ["Cell {ref} is column {L}, row {r}.", "कक्ष {ref} स्तंभ {L}, पंक्ति {r} है।", "કોષ {ref} સ્તંભ {L}, હરોળ {r} છે."],
  hVal3: ["Read the number inside that cell.", "उस कक्ष के अंदर की संख्या पढ़ो।", "એ કોષની અંદરની સંખ્યા વાંચો."],
  hVal4: ["Cell {ref} holds {v}.", "कक्ष {ref} में {v} है।", "કોષ {ref} માં {v} છે."],
  hRngP1: ["Six subjects mean six cells in a row.", "छह विषय यानी एक पंक्ति में छह कक्ष।", "છ વિષય એટલે એક હરોળમાં છ કોષ."],
  hRngP2: ["A range names its first and last cell.", "परास अपने पहले और आखिरी कक्ष से बनती है।", "વિસ્તાર પોતાના પહેલા અને છેલ્લા કોષથી બને છે."],
  hRngP3: ["Column A holds names. The marks run from B to G.", "स्तंभ A में नाम हैं। अंक B से G तक हैं।", "સ્તંભ A માં નામ છે. ગુણ B થી G સુધી છે."],
  hRngP4: ["Choose {x}.", "{x} चुनो।", "{x} પસંદ કરો."],
  hRng1: ["A range is a block of cells joined together.", "परास जुड़े हुए कक्षों का एक खंड है।", "વિસ્તાર એ જોડાયેલા કોષોનો સમૂહ છે."],
  hRng2: ["Tap the first mark of {who}, then the last mark.", "{who} का पहला अंक टैप करो, फिर आखिरी अंक।", "{who} નો પહેલો ગુણ ટેપ કરો, પછી છેલ્લો ગુણ."],
  hRng3: ["{who} is row {r}. The marks run from B to G.", "{who} पंक्ति {r} है। अंक B से G तक हैं।", "{who} હરોળ {r} છે. ગુણ B થી G સુધી છે."],
  hRng4: ["Tap {a}, then tap {b}.", "{a} टैप करो, फिर {b}।", "{a} ટેપ કરો, પછી {b}."],
  hSum1: ["A formula starts with = and names a function.", "सूत्र = से शुरू होता है और उसमें फ़ंक्शन का नाम होता है।", "સૂત્ર = થી શરૂ થાય છે અને તેમાં ફંક્શનનું નામ હોય છે."],
  hSum2: ["For a total, select the six marks, then press SUM.", "कुल के लिए छह अंक चुनो, फिर SUM दबाओ।", "કુલ માટે છ ગુણ પસંદ કરો, પછી SUM દબાવો."],
  hSum3: ["The range is {x}: the first mark to the last.", "परास {x} है: पहले अंक से आखिरी अंक तक।", "વિસ્તાર {x} છે: પહેલા ગુણથી છેલ્લા ગુણ સુધી."],
  hSum4: ["Tap {a}, tap {b}, then press SUM: {f}.", "{a} टैप करो, {b} टैप करो, फिर SUM दबाओ: {f}।", "{a} ટેપ કરો, {b} ટેપ કરો, પછી SUM દબાવો: {f}."],
  hFix1: ["The result is too small. A cell is missing from the range.", "परिणाम बहुत छोटा है। परास में एक कक्ष छूट गया है।", "પરિણામ બહુ નાનું છે. વિસ્તારમાં એક કોષ રહી ગયો છે."],
  hFix2: ["Count the subjects: six, from column B to column G.", "विषय गिनो: छह, स्तंभ B से स्तंभ G तक।", "વિષય ગણો: છ, સ્તંભ B થી સ્તંભ G સુધી."],
  hFix3: ["The range ends too early. It must end at {e}.", "परास जल्दी खत्म हो रही है। उसे {e} पर खत्म होना है।", "વિસ્તાર વહેલો પૂરો થાય છે. તે {e} પર પૂરો થવો જોઈએ."],
  hFix4: ["Tap {a}, then {b}. SUM stays: {f}.", "{a} टैप करो, फिर {b}। SUM वही रहेगा: {f}।", "{a} ટેપ કરો, પછી {b}. SUM એ જ રહેશે: {f}."],
  hAvg1: ["AVERAGE adds the marks and divides by how many.", "AVERAGE अंक जोड़कर गिनती से भाग देता है।", "AVERAGE ગુણ ઉમેરી ગણતરીથી ભાગે છે."],
  hAvg2: ["Odia, Telugu and English are the first three marks.", "ओड़िया, तेलुगु और अंग्रेज़ी पहले तीन अंक हैं।", "ઓડિયા, તેલુગુ અને અંગ્રેજી પહેલા ત્રણ ગુણ છે."],
  hAvg3: ["Select {x}, the three cells in {who}'s row.", "{who} की पंक्ति के तीन कक्ष {x} चुनो।", "{who} ની હરોળના ત્રણ કોષ {x} પસંદ કરો."],
  hAvg4: ["Tap {a}, then {b}, then AVERAGE: {f}.", "{a}, फिर {b} टैप करो, फिर AVERAGE: {f}।", "{a}, પછી {b} ટેપ કરો, પછી AVERAGE: {f}."],
  hCls1: ["The class has {n} students: rows 2 to {z}.", "कक्षा में {n} विद्यार्थी हैं: पंक्ति 2 से {z}।", "વર્ગમાં {n} વિદ્યાર્થી છે: હરોળ 2 થી {z}."],
  hCls2: ["Find the {subj} column. Its letter is {L}.", "{subj} का स्तंभ खोजो। उसका अक्षर {L} है।", "{subj} નો સ્તંભ શોધો. તેનો અક્ષર {L} છે."],
  hCls3: ["Tap the letter {L} to select the column, then AVERAGE.", "स्तंभ चुनने के लिए अक्षर {L} टैप करो, फिर AVERAGE।", "સ્તંભ પસંદ કરવા અક્ષર {L} ટેપ કરો, પછી AVERAGE."],
  hCls4: ["The formula is {f}.", "सूत्र {f} है।", "સૂત્ર {f} છે."],
  hGT1: ["You found both class averages.", "तुमने दोनों कक्षा औसत निकाल लिए हैं।", "તમે બંને વર્ગ સરેરાશ શોધી લીધી છે."],
  hGT2: ["Read the two results: {a} and {b}.", "दोनों परिणाम पढ़ो: {a} और {b}।", "બંને પરિણામ વાંચો: {a} અને {b}."],
  hGT3: ["Which number is bigger, {a} or {b}?", "कौन-सी संख्या बड़ी है, {a} या {b}?", "કઈ સંખ્યા મોટી છે, {a} કે {b}?"],
  hFx1: ["An average needs AVERAGE. A total needs SUM.", "औसत के लिए AVERAGE चाहिए। कुल के लिए SUM।", "સરેરાશ માટે AVERAGE જોઈએ. કુલ માટે SUM."],
  hFx2: ["Science is column G. The coloured column shows it.", "विज्ञान स्तंभ G है। रंगा हुआ स्तंभ वही है।", "વિજ્ઞાન સ્તંભ G છે. રંગેલો સ્તંભ એ જ છે."],
  hFx3: ["The class goes from row 2 to row {z}.", "कक्षा पंक्ति 2 से पंक्ति {z} तक है।", "વર્ગ હરોળ 2 થી હરોળ {z} સુધી છે."],
  /* working (the answer card) */
  wF: ["Formula: {f}", "सूत्र: {f}", "સૂત્ર: {f}"],
  wX: ["{e}", "{e}", "{e}"],
  wCell1: ["Columns are letters. Rows are numbers.", "स्तंभ अक्षर हैं। पंक्तियाँ संख्याएँ हैं।", "સ્તંભ અક્ષર છે. હરોળ સંખ્યા છે."],
  wCell2: ["{who} is row {r}. {subj} is column {L}.", "{who} पंक्ति {r} है। {subj} स्तंभ {L} है।", "{who} હરોળ {r} છે. {subj} સ્તંભ {L} છે."],
  wCell3: ["Cell {ref} holds {v}.", "कक्ष {ref} में {v} है।", "કોષ {ref} માં {v} છે."],
  wRng1: ["A range names its first and last cell.", "परास अपने पहले और आखिरी कक्ष से बनती है।", "વિસ્તાર પોતાના પહેલા અને છેલ્લા કોષથી બને છે."],
  wRng2: ["{who}'s marks are in row {r}.", "{who} के अंक पंक्ति {r} में हैं।", "{who} ના ગુણ હરોળ {r} માં છે."],
  wRng3: ["The range {x} runs from {a} to {b}.", "परास {x} {a} से {b} तक है।", "વિસ્તાર {x} {a} થી {b} સુધી છે."],
  wGT3: ["{a} is less than {b}: Odia is not greater.", "{a}, {b} से कम है: ओड़िया ज़्यादा नहीं।", "{a}, {b} કરતાં ઓછું છે: ઓડિયા વધારે નથી."],
  wGT3b: ["{a} is more than {b}: Odia is greater.", "{a}, {b} से ज़्यादा है: ओड़िया ज़्यादा है।", "{a}, {b} કરતાં વધારે છે: ઓડિયા વધારે છે."]
});

/* ---------------------------------------------------------------- the sheet (textbook 5.1; copied from data/chart_data.json "spreadsheet": column A names, B..G the six subjects, row 1 the header, rows 2..7 the six students shown (the textbook sheet is longer)) */
var NM = [["Ratna", "रत्ना", "રત્ના"], ["Nagesh", "नागेश", "નાગેશ"], ["Ashwin", "अश्विन", "અશ્વિન"], ["Farooq", "फ़ारूक़", "ફારૂક"], ["Mrinal", "मृणाल", "મૃણાલ"], ["Gowri", "गौरी", "ગૌરી"]];
var M = [[25, 39, 29, 36, 34, 37], [41, 43, 48, 39, 40, 39], [29, 31, 33, 34, 30, 28], [47, 46, 38, 42, 49, 44], [33, 35, 28, 32, 30, 36], [27, 29, 34, 31, 32, 30]];
var LET = ["A", "B", "C", "D", "E", "F", "G"], NSTU = M.length, LASTROW = NSTU + 1;
function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
function fm(v) { return String(+(+v).toFixed(2)); }
function val(c, r) { return (c >= 1 && r >= 2 && r <= LASTROW) ? M[r - 2][c - 1] : null; }
function ref(c, r) { return LET[c] + r; }
function who(r) { return NM[r - 2][LI[lang]]; }
function subj(c) { return tr("sj" + c); }
function norm(w) { var a = w.a, b = w.b; return { c0: Math.min(a.c, b.c), c1: Math.max(a.c, b.c), r0: Math.min(a.r, b.r), r1: Math.max(a.r, b.r) }; }
function rng(s) { return s.c0 === s.c1 && s.r0 === s.r1 ? ref(s.c0, s.r0) : ref(s.c0, s.r0) + ":" + ref(s.c1, s.r1); }
function vals(s) { var o = [], r, c, v; for (r = s.r0; r <= s.r1; r++) for (c = s.c0; c <= s.c1; c++) { v = val(c, r); if (v != null) o.push(v); } return o; }
function calc(fn, s) { var v = vals(s); if (!v.length) return null; var t = sum(v); return fn === "SUM" ? t : t / v.length; }
function formula(fn, s) { return "=" + fn + "(" + rng(s) + ")"; }
function fexpr(fn, s) {   /* the working behind a result, short enough for the message pill */
  var v = vals(s), t = sum(v), a = t / v.length;
  if (fn === "SUM") return v.length <= 6 ? v.join(" + ") + " = " + t : String(t);
  var eq = Math.abs(a * 100 - Math.round(a * 100)) < 1e-9 ? " = " : " ≈ ";
  return (v.length <= 6 ? "(" + v.join(" + ") + ")" : String(t)) + " ÷ " + v.length + eq + fm(a);
}
function rot(a, k) { k = k % a.length; return a.slice(k).concat(a.slice(0, k)); }
var LAY = { n: 5, top: 2 };

/* ---------------------------------------------------------------- the seven rounds (every total and average is computed from the sheet) */
var RR = [
  { k: "cell", top: 3, r: 5, c: 4, steps: ["act", "pickV"] },                      /* Farooq's Maths marks: E5 */
  { k: "rng",  top: 2, r: 3, r2: 4, steps: ["pickR", "act"] },                     /* Nagesh's six marks: B3:G3 ; then Ashwin's */
  { k: "sumG", top: 2, r: 3, steps: ["act"] },                                     /* =SUM(B3:G3), guided */
  { k: "sumP", top: 4, r: 6, fr: 7, steps: ["act", "actF"] },                      /* Mrinal's total ; then fix Gowri's short range */
  { k: "avgG", top: 4, r: 7, steps: ["act"] },                                     /* =AVERAGE(B7:D7), guided */
  { k: "cls",  top: 2, cols: [1, 2], steps: ["actO", "actT", "pickGT"] },          /* class averages, Odia then Telugu, then compare */
  { k: "sci",  top: 2, c: 6, steps: ["pickFx", "act"] }                            /* which formula ; then =AVERAGE(G2:G7) */
];
function tgt(r, id) {   /* what the child has to build in this step (computed, never typed) */
  var rw;
  if (r.k === "cell") return { c0: r.c, c1: r.c, r0: r.r, r1: r.r, fn: null, single: true };
  if (r.k === "rng") return { c0: 1, c1: 6, r0: r.r2, r1: r.r2, fn: null };
  if (r.k === "sumG" || r.k === "sumP") { rw = id === "actF" ? r.fr : r.r; return { c0: 1, c1: 6, r0: rw, r1: rw, fn: "SUM" }; }
  if (r.k === "avgG") return { c0: 1, c1: 3, r0: r.r, r1: r.r, fn: "AVERAGE" };
  if (r.k === "cls") { var cc = r.cols[id === "actT" ? 1 : 0]; return { c0: cc, c1: cc, r0: 2, r1: LASTROW, fn: "AVERAGE" }; }
  return { c0: r.c, c1: r.c, r0: 2, r1: LASTROW, fn: "AVERAGE" };
}
function P(r, id) {   /* the slots every message of a step may use */
  var t = tgt(r, id), p = { r: t.r0, L: LET[t.c0], a: ref(t.c0, t.r0), b: ref(t.c1, t.r1), x: rng(t), e: ref(t.c1, t.r1), n: NSTU, z: LASTROW };
  p.ref = p.a; p.who = (t.r0 === t.r1) ? who(t.r0) : ""; p.subj = (r.k === "cls" || r.k === "cell" || r.k === "sci") ? subj(t.c0) : "";
  p.f = t.fn ? formula(t.fn, t) : p.x; p.v = r.k === "cell" ? String(val(t.c0, t.r0)) : t.fn ? fm(calc(t.fn, t)) : "";
  if (id === "actF") p.v = fm(calc("SUM", { c0: 1, c1: 5, r0: r.fr, r1: r.fr }));
  if (id === "pickR") { p.r = r.r; p.who = who(r.r); p.a = ref(1, r.r); p.b = ref(6, r.r); p.x = p.a + ":" + p.b; p.e = p.b; }
  if (id === "pickGT") { var o = calc("AVERAGE", { c0: 1, c1: 1, r0: 2, r1: LASTROW }), q = calc("AVERAGE", { c0: 2, c1: 2, r0: 2, r1: LASTROW }); p.a = fm(o); p.b = fm(q); p.gt = o > q; }
  return p;
}
function merge(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }
function hlOf(r, id) {   /* what a question step colours on the sheet */
  if (id === "pickV") return { c0: r.c, c1: r.c, r0: r.r, r1: r.r, kind: "cell" };
  if (id === "pickR") return { c0: 0, c1: 6, r0: r.r, r1: r.r, kind: "row" };
  if (id === "pickFx") return { c0: r.c, c1: r.c, r0: 2, r1: LASTROW, kind: "col" };
  if (id === "pickGT") return { c0: 1, c1: 2, r0: 2, r1: LASTROW, kind: "col" };
  return null;
}
function allowShort(r) { return !(r.k === "cell" || r.k === "rng" || r.k === "sumG"); }   /* the row-number / column-letter shortcuts come after the first-and-last-cell lesson */
function rangeDone(w) { return !!(w.a && !w.pend); }

/* ---------------------------------------------------------------- the actions */
function note() {   /* the pill after an action, unless a hint is showing */
  if (S.pill.kind === "hint") return;
  var r = roundOf(), w = S.w, id = stepId(), t = tgt(r, id);
  if (!w.a) { say(stageSay()); return; }
  if (r.k === "cell") { var s0 = norm(w), v0 = val(s0.c0, s0.r0); say(tr("sCellSel", { ref: rng(s0), v: v0 == null ? who(s0.r0) : v0 })); return; }
  if (w.pend) { say(tr("sLast")); return; }
  var s = norm(w);
  if (w.fn) say(tr("sCalc", { f: formula(w.fn, s), v: calc(w.fn, s) == null ? "?" : fm(calc(w.fn, s)) }));
  else say(tr(t.fn ? "sRangeFn" : "sRangeSet", { x: rng(s) }));
}
function selectCell(c, rr) {
  var r = roundOf(), w = S.w;
  if (r.k === "cell" || !w.pend) { w.a = { c: c, r: rr }; w.b = { c: c, r: rr }; w.pend = r.k !== "cell"; } else { w.b = { c: c, r: rr }; w.pend = false; }
  w.touched = true; sfx.tick(); note();
}
function selectLine(c0, r0, c1, r1) { var w = S.w; w.a = { c: c0, r: r0 }; w.b = { c: c1, r: r1 }; w.pend = false; w.touched = true; sfx.tick(); note(); }
function pressFn(f) {
  var w = S.w; w.fn = w.fn === f ? null : f; w.touched = true; sfx.tick();
  if (!w.a) say(tr("sNeedRange")); else note();
}
function pageBy(d) { var w = S.w; w.top = Math.max(2, Math.min(LASTROW - LAY.n + 1, w.top + d * LAY.n)); sfx.tick(); }
function seqTaps(cells, w) {   /* the data-hit ids that tap these cells in order, paging first when a row is off the page (the QA robot) */
  var t = [], top = w.top, n = LAY.n;
  cells.forEach(function (cl) {
    var g = 0; while (g++ < 30 && (cl.r < top || cl.r > top + n - 1)) { var d = cl.r > top + n - 1 ? 1 : -1; t.push(d > 0 ? "pg+" : "pg-"); top = Math.max(2, Math.min(LASTROW - n + 1, top + d * n)); }
    t.push("c:" + ref(cl.c, cl.r));
  });
  return t;
}

function cellTap(c, rr) { return A(function () { selectCell(c, rr); }); }
function rowTap(rr) { return A(function () { selectLine(1, rr, 6, rr); }); }
function colTap(c) { return A(function () { selectLine(c, 2, c, LASTROW); }); }
function headCell(g, k, x, y, wd, ht) {   /* a header cell: one line at the biggest size that fits; "Social Science" gets an authored two-line break */
  el("rect", { x: x, y: y, width: wd, height: ht, fill: C.accentPale, stroke: C.hair, "stroke-width": 2 }, g);
  var s0 = k === 0 ? tr("nm") : subj(k), mw = wd - 14, szs = ["label", "micro", "tick"], sz = null, q;
  for (q = 0; q < szs.length; q++) if (measure(s0, T[szs[q]]) <= mw) { sz = szs[q]; break; }
  if (sz) { txt(g, s0, x + wd / 2, y + ht / 2 + T[sz] * 0.35, { size: sz, anchor: "middle", fill: C.accentDark }); return; }
  var ws = s0.split(" "), h1 = Math.ceil(ws.length / 2), ls = [ws.slice(0, h1).join(" "), ws.slice(h1).join(" ")];
  ls.forEach(function (ln, q2) { if (ln) txt(g, ln, x + wd / 2, y + ht / 2 + (q2 ? 17 : -15) + T.tick * 0.35, { size: "tick", anchor: "middle", fill: C.accentDark, maxw: mw, sizes: ["tick"] }); });
}
var TK = { "cell:act": "tCell", "cell:pickV": "tVal", "rng:pickR": "tRngP", "rng:act": "tRng", "sumG:act": "tSumG", "sumP:act": "tSumP", "sumP:actF": "tFix", "avgG:act": "tAvgG",
  "cls:actO": "tCls", "cls:actT": "tCls", "cls:pickGT": "tGT", "sci:pickFx": "tFx", "sci:act": "tSci" };
var SK = { "cell:act": "sCell", "rng:act": "sRng", "sumG:act": "sSumG", "sumP:act": "sRng", "sumP:actF": "sFix", "avgG:act": "sAvgG", "cls:actO": "sCls", "cls:actT": "sCls", "sci:act": "sCls" };
var HK = { "cell:act": ["hCell1", "hCell2", "hCell3", "hCell4"], "cell:pickV": ["hVal1", "hVal2", "hVal3", "hVal4"], "rng:pickR": ["hRngP1", "hRngP2", "hRngP3", "hRngP4"],
  "rng:act": ["hRng1", "hRng2", "hRng3", "hRng4"], "sumG:act": ["hSum1", "hSum2", "hSum3", "hSum4"], "sumP:act": ["hSum1", "hSum2", "hSum3", "hSum4"], "sumP:actF": ["hFix1", "hFix2", "hFix3", "hFix4"],
  "avgG:act": ["hAvg1", "hAvg2", "hAvg3", "hAvg4"], "cls:actO": ["hCls1", "hCls2", "hCls3", "hCls4"], "cls:actT": ["hCls1", "hCls2", "hCls3", "hCls4"],
  "sci:pickFx": ["hFx1", "hFx2", "hFx3", "hRngP4"], "sci:act": ["hCls1", "hCls2", "hCls3", "hCls4"] };
function lastId(r) { return r.steps[r.steps.length - 1]; }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { top: r.top, a: null, b: null, pend: false, fn: null, touched: false }; },
  onStep: function (r, id, w) {   /* a new step starts from a clean selection, on the page that shows its rows */
    w.top = r.top; w.a = null; w.b = null; w.pend = false; w.fn = null; w.touched = false;
    if (id === "actF") { w.a = { c: 1, r: r.fr }; w.b = { c: 5, r: r.fr }; w.fn = "SUM"; }
  },
  task: function (r, id) { return tr(TK[r.k + ":" + id], P(r, id)); },
  say: function (r, id) { if (id === "pickGT") return tr("sGT", P(r, id)); return tr(SK[r.k + ":" + id] || "sPick", P(r, id)); },
  ready: function (r, id, w) { var t = tgt(r, id); return !!(w.touched && w.a && !w.pend && (t.fn ? w.fn : true)); },
  judge: function (r, id, w) {
    var t = tgt(r, id), s = norm(w), p = P(r, id), same = s.c0 === t.c0 && s.c1 === t.c1 && s.r0 === t.r0 && s.r1 === t.r1;
    if (t.single) return same ? null : { m: "mCellOff", ref: rng(s) };
    if (same) return (t.fn && w.fn !== t.fn) ? { m: t.fn === "SUM" ? "mFnS" : "mFnA" } : null;
    var j = { r: t.r0, e: p.b, b: p.a };
    if (s.c0 === 0 && t.c0 >= 1) j.m = "mName";
    else if (t.r0 === t.r1 && (s.r0 !== t.r0 || s.r1 !== t.r1)) { j.m = "mRow"; j.r0 = s.r0; }
    else if (t.r0 !== t.r1 && (s.c0 !== t.c0 || s.c1 !== t.c1)) j.m = "mCol";
    else if (s.c0 > t.c0 || s.r0 > t.r0) j.m = "mLate";
    else if (s.c1 < t.c1 || s.r1 < t.r1) j.m = "mShort";
    else if (s.c1 > t.c1 || s.r1 > t.r1) j.m = "mLong";
    else j.m = "mGen";
    return j;
  },
  reveal: function (r, id, w) { var t = tgt(r, id); w.a = { c: t.c0, r: t.r0 }; w.b = { c: t.c1, r: t.r1 }; w.fn = t.fn; w.pend = false; w.touched = true; },
  pick: function (r, id) {
    var o, t, row;
    if (id === "pickV") { o = [val(r.c, r.r), val(r.c - 1, r.r), val(r.c + 1, r.r), val(r.c, r.r - 1)].map(String); return { opts: rot(o, 1), ans: o[0] }; }
    if (id === "pickR") { row = r.r; o = [rng({ c0: 1, c1: 6, r0: row, r1: row }), rng({ c0: 1, c1: 5, r0: row, r1: row }), rng({ c0: 0, c1: 6, r0: row, r1: row })]; return { opts: rot(o, 2), ans: o[0] }; }
    if (id === "pickGT") return { opts: [tr("oYes"), tr("oNo")], ans: tr(P(r, id).gt ? "oYes" : "oNo") };
    t = tgt(r, id); o = [formula("AVERAGE", t), formula("SUM", t), formula("AVERAGE", { c0: t.c0 - 1, c1: t.c0 - 1, r0: t.r0, r1: t.r1 })];
    return { opts: rot(o, 1), ans: o[0] };
  },
  truth: function (r) {
    var t, p;
    if (r.k === "cell") return ref(r.c, r.r) + " = " + val(r.c, r.r);
    if (r.k === "rng") return rng(tgt(r, "act"));
    if (r.k === "cls") { p = P(r, "pickGT"); return p.a + (p.gt ? " > " : " < ") + p.b; }
    t = tgt(r, lastId(r)); return formula(t.fn, t) + " = " + fm(calc(t.fn, t));
  },
  msg: function (r, id, kind, j) {
    var p = P(r, id), t = tgt(r, id), pre = kind === "right" ? "r" : kind === "miss" ? "m" : "a";
    if (id === "pickGT") return tr(kind === "miss" ? "mGT" : pre + "GT" + (p.gt ? "gt" : "lt"), p);
    if (isPick(id)) { if (id === "pickFx") p.x = formula("AVERAGE", t); return tr(pre + { pickV: "Val", pickR: "RngP", pickFx: "Fx" }[id], p); }
    if (kind === "miss") return tr(j.m, merge(p, j));
    if (r.k === "cell") return tr(kind === "right" ? "rCell" : "aCell", p);
    if (r.k === "rng") return tr(kind === "right" ? "rRng" : "aRng", p);
    var res = fm(calc(t.fn, t));
    if (kind === "right") return id === "actF" ? tr("rFix", { a: p.v, b: res }) : tr("rF", { x: formula(t.fn, t) + " = " + fexpr(t.fn, t) });
    return tr("aF", { x: formula(t.fn, t) + " = " + res });
  },
  hints: function (r, id) {
    var p = P(r, id);
    if (id === "pickGT") return [tr("hGT1", p), tr("hGT2", p), tr("hGT3", p), tr(p.gt ? "aGTgt" : "aGTlt", p)];
    if (id === "pickFx") p.x = p.f;
    return HK[r.k + ":" + id].map(function (k) { return tr(k, p); });
  },
  working: function (r) {
    var p, t, ta, tb;
    if (r.k === "cell") { p = P(r, "act"); return [tr("wCell1"), tr("wCell2", p), tr("wCell3", p)]; }
    if (r.k === "rng") { p = P(r, "act"); return [tr("wRng1"), tr("wRng2", merge(p, { r: r.r2 })), tr("wRng3", p)]; }
    if (r.k === "cls") {
      ta = tgt(r, "actO"); tb = tgt(r, "actT"); p = P(r, "pickGT");
      return [tr("wX", { e: formula("AVERAGE", ta) + " = " + fexpr("AVERAGE", ta) }), tr("wX", { e: formula("AVERAGE", tb) + " = " + fexpr("AVERAGE", tb) }), tr(p.gt ? "wGT3b" : "wGT3", p)];
    }
    t = tgt(r, lastId(r));
    return [tr("wF", { f: formula(t.fn, t) }), tr("wX", { e: fexpr(t.fn, t) }), tr(t.fn === "SUM" ? "sSumG" : "sAvgG")];
  },
  checkKey: function () { return "check"; },
  snap: function (r, w, id) {
    var o = { round: r.k, step: id, top: w.top, function: w.fn, pendingEnd: !!w.pend }, s;
    if (w.a) { s = norm(w); o.selection = rng(s); o.selectionValues = vals(s); if (w.fn && !w.pend) { o.formula = formula(w.fn, s); o.result = calc(w.fn, s); } }
    return o;
  },
  taps: function (r, id, w) {
    if (isPick(id)) return [];
    var t = tgt(r, id), cells = [{ c: t.c0, r: t.r0 }, { c: t.c1, r: t.r1 }], out;
    if (r.k === "cls" || r.k === "sci") return ["col:" + LET[t.c0], "fn:AVERAGE"];
    if (r.k === "cell") cells = [cells[0]];
    out = seqTaps(cells, w);
    if (t.fn && id !== "actF") out.push("fn:" + t.fn);
    return out;
  },
  hero: function (g, x, y, w, h) {   /* the intro example (not one of the rounds): a small sheet drawn from the data, only while there is no Gemini picture */
    if (IMG.hero) return;
    var bx = x + 24, bwd = w - 48, lw = 48, cw = (bwd - lw) / 3, sel = { c0: 1, c1: 3, r0: 3, r1: 3 }, k, i;
    el("rect", { x: bx, y: y + 16, width: bwd, height: 56, rx: 16, fill: "#fff", stroke: C.purple, "stroke-width": 3 }, g);
    txt(g, formula("SUM", sel), bx + 18, y + 16 + 28 + T.label * 0.35, { size: "label", fill: C.ink, maxw: bwd * 0.62, sizes: ["label", "micro", "tick"] });
    txt(g, "= " + calc("SUM", sel), bx + bwd - 18, y + 16 + 28 + T.label * 0.35, { size: "label", anchor: "end", fill: C.accentDark });
    for (k = 0; k < 3; k++) {
      el("rect", { x: bx + lw + k * cw + 2, y: y + 88, width: cw - 4, height: 36, rx: 8, fill: "#D9D6F8", stroke: C.purple, "stroke-width": 3 }, g);
      txt(g, LET[k + 1], bx + lw + k * cw + cw / 2, y + 88 + 18 + T.tick * 0.35, { size: "tick", anchor: "middle", fill: C.accentDark });
    }
    [2, 3, 4].forEach(function (rr, q) {
      var yy = y + 128 + q * 64, hot = rr === 3;
      el("rect", { x: bx, y: yy, width: lw, height: 64, fill: hot ? "#D9D6F8" : "#EAF0F8", stroke: hot ? C.purple : C.hair, "stroke-width": hot ? 3 : 2 }, g);
      txt(g, String(rr), bx + lw / 2, yy + 32 + T.tick * 0.35, { size: "tick", anchor: "middle", fill: C.inkSoft });
      for (i = 0; i < 3; i++) {
        el("rect", { x: bx + lw + i * cw, y: yy, width: cw, height: 64, fill: hot ? "#ECEBFD" : "#fff", stroke: C.hair, "stroke-width": 2 }, g);
        txt(g, String(val(i + 1, rr)), bx + lw + i * cw + cw / 2, yy + 32 + T.label * 0.35, { size: "label", anchor: "middle", fill: C.ink });
      }
    });
    el("rect", { x: bx + lw, y: y + 128 + 64, width: cw * 3, height: 64, rx: 6, fill: "none", stroke: C.purple, "stroke-width": 6 }, g);
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), act = !isPick(id), closed = S.closed, t = tgt(r, id), H = act ? null : hlOf(r, id), i, k;
    var PW = 360, gw = bw - 80 - (act ? PW + 16 : 0), gut = 56, aW = Math.max(150, Math.round(0.175 * (gw - gut))), cW = (gw - gut - aW) / 6;
    var hy = 76, hh = 72, ry = 148, strip = id === "pickGT", avail = bh - 40 - ry - (strip ? 72 : 0), n = Math.min(NSTU, Math.max(strip ? 3 : 4, Math.min(strip ? 6 : 7, Math.floor(avail / 56)))), rh = avail / n;
    w.top = Math.max(2, Math.min(LASTROW - n + 1, w.top)); LAY = { n: n, top: w.top };
    var s = w.a ? norm(w) : null, sc = act && allowShort(r) && !closed;
    function cx(c) { return 40 + gut + (c === 0 ? 0 : aW + (c - 1) * cW); }
    function cwd(c) { return c === 0 ? aW : cW; }
    function inR(q, c, rr) { return !!q && c >= q.c0 && c <= q.c1 && rr >= q.r0 && rr <= q.r1; }
    function colHot(c) { return !!((s && c >= s.c0 && c <= s.c1) || (H && H.kind !== "row" && c >= H.c0 && c <= H.c1)); }
    function rowHot(rr) { return !!((s && rr >= s.r0 && rr <= s.r1) || (H && H.kind !== "col" && rr >= H.r0 && rr <= H.r1)); }
    /* row 1: the header */
    el("rect", { x: 40, y: hy, width: gut, height: hh, fill: "#EAF0F8", stroke: C.hair, "stroke-width": 2 }, g);
    txt(g, "1", 40 + gut / 2, hy + hh / 2 + T.tick * 0.35, { size: "tick", anchor: "middle", fill: C.inkSoft });
    for (k = 0; k < 7; k++) headCell(g, k, cx(k), hy, cwd(k), hh);
    /* the students: a window of rows (paged with the arrows, never scrolled) */
    for (i = 0; i < n; i++) {
      var rr = w.top + i, y = ry + i * rh, hr = rowHot(rr), gr = grp(g);
      el("rect", { x: 40, y: y, width: gut, height: rh, fill: hr ? "#D9D6F8" : "#EAF0F8", stroke: hr ? C.purple : C.hair, "stroke-width": hr ? 3 : 2 }, gr);
      txt(gr, String(rr), 40 + gut / 2, y + rh / 2 + T.tick * 0.35, { size: "tick", anchor: "middle", fill: hr ? C.accentDark : C.inkSoft });
      if (sc) mkTap(gr, "row:" + rr, "row " + rr, rowTap(rr), false);
      for (k = 0; k < 7; k++) {
        var gc = grp(g), inh = inR(H, k, rr);
        el("rect", { x: cx(k), y: y, width: cwd(k), height: rh, fill: inR(s, k, rr) ? "#ECEBFD" : inh ? C.warmPale : "#fff", stroke: inh ? C.warm : C.hair, "stroke-width": inh ? 3 : 2 }, gc);
        if (k === 0) txt(gc, who(rr), cx(0) + 14, y + rh / 2 + T.label * 0.35, { size: "label", weight: REG, fill: C.ink, maxw: aW - 24, sizes: ["label", "micro", "tick"] });
        else txt(gc, String(val(k, rr)), cx(k) + cwd(k) / 2, y + rh / 2 + T.label * 0.35, { size: "label", anchor: "middle", fill: C.ink });
        if (act) mkTap(gc, "c:" + ref(k, rr), "cell " + ref(k, rr), cellTap(k, rr), closed);
      }
    }
    /* the selected range */
    if (s) {
      var v0 = Math.max(s.r0, w.top), v1 = Math.min(s.r1, w.top + n - 1);
      if (v0 <= v1) el("rect", { x: cx(s.c0), y: ry + (v0 - w.top) * rh, width: cx(s.c1) + cwd(s.c1) - cx(s.c0), height: (v1 - v0 + 1) * rh, rx: 6, fill: "none", stroke: C.purple, "stroke-width": 6, "stroke-dasharray": w.pend ? "14 9" : null, "pointer-events": "none" }, g);
    }
    /* the column letters (drawn last so a tap on a letter wins over the header cell under it) */
    el("rect", { x: 40, y: 40, width: gut, height: 36, rx: 8, fill: "#EAF0F8", stroke: C.hair, "stroke-width": 2 }, g);
    for (k = 0; k < 7; k++) {
      var gl = grp(g), hc = colHot(k);
      el("rect", { x: cx(k) + 2, y: 40, width: cwd(k) - 4, height: 36, rx: 8, fill: hc ? "#D9D6F8" : "#EAF0F8", stroke: hc ? C.purple : C.hair, "stroke-width": hc ? 3 : 2 }, gl);
      txt(gl, LET[k], cx(k) + cwd(k) / 2, 40 + 18 + T.tick * 0.35, { size: "tick", anchor: "middle", fill: hc ? C.accentDark : C.ink });
      if (sc && k >= 1) { el("rect", { x: cx(k), y: 40, width: cwd(k), height: 56, fill: "transparent" }, gl); mkTap(gl, "col:" + LET[k], "column " + LET[k], colTap(k), false); }
    }
    if (strip) {   /* the two class averages the child just built, side by side under the sheet (read from the data, never typed) */
      var pg = P(r, id), sy = ry + avail + 8, sw = (gw - gut - 16) / 2;
      [[1, pg.a], [2, pg.b]].forEach(function (e, q) {
        var sx = 40 + gut + q * (sw + 16);
        el("rect", { x: sx, y: sy, width: sw, height: 56, rx: 28, fill: C.accentPale, stroke: C.accent, "stroke-width": 3 }, g);
        txt(g, tr("avgOf", { s: subj(e[0]), v: e[1] }), sx + sw / 2, sy + 28 + T.label * 0.35, { size: "label", anchor: "middle", fill: C.accentDark, maxw: sw - 28, sizes: ["label", "micro", "tick"] });
      });
    }
    if (!act) return;
    /* the side panel: formula bar, result, the two functions, the page arrows */
    var px = bw - 40 - PW, q = (w.a && !w.pend) ? norm(w) : null, rv = (q && w.fn) ? calc(w.fn, q) : null, ft, rt;
    el("rect", { x: px, y: 40, width: PW, height: 64, rx: 18, fill: "#fff", stroke: w.fn ? C.purple : C.hair, "stroke-width": 3 }, g);
    txt(g, "fx", px + 18, 40 + 32 + T.label * 0.35, { size: "label", fill: C.purple });
    ft = w.a ? (w.fn && q ? formula(w.fn, q) : rng(norm(w))) : "";
    if (ft) txt(g, ft, px + 68, 40 + 32 + T.label * 0.35, { size: "label", fill: C.ink, maxw: PW - 68 - 14, sizes: ["label", "micro", "tick"] });
    else txt(g, tr("tapCell"), px + 68, 40 + 32 + T.label * 0.35, { size: "label", weight: REG, fill: C.inkSoft, maxw: PW - 68 - 14, sizes: ["label", "micro", "tick"] });
    if (rv != null) rt = tr("resIs", { v: fm(rv) });
    else if (r.k === "cell" && w.a) rt = tr("valIs", { v: val(w.a.c, w.a.r) == null ? who(w.a.r) : val(w.a.c, w.a.r) });
    else rt = tr("resQ");
    el("rect", { x: px, y: 112, width: PW, height: 56, rx: 28, fill: rv != null ? C.accentPale : "#fff", stroke: rv != null ? C.accent : C.hair, "stroke-width": 3 }, g);
    txt(g, rt, px + PW / 2, 112 + 28 + T.label * 0.35, { size: "label", anchor: "middle", fill: rv != null ? C.accentDark : C.inkSoft, maxw: PW - 28, sizes: ["label", "micro", "tick"] });
    ["SUM", "AVERAGE"].forEach(function (f, j) {
      bbtn(g, "fn:" + f, f, px + j * 186, 176, 174, 104, f, function () { pressFn(f); }, { kind: "ghost", selected: w.fn === f, size: "label", sizes: ["label", "micro", "tick"], disabled: closed || !t.fn });
    });
    var py = bh - 144;
    bbtn(g, "pg-", "rows up", px, py, 104, 104, "▲", function () { pageBy(-1); }, { kind: "ghost", size: "label", disabled: closed || w.top <= 2 });
    bbtn(g, "pg+", "rows down", px + PW - 104, py, 104, 104, "▼", function () { pageBy(1); }, { kind: "ghost", size: "label", disabled: closed || w.top >= LASTROW - n + 1 });
    txt(g, w.top + "–" + (w.top + n - 1), px + PW / 2, py + 52 + T.label * 0.35, { size: "label", anchor: "middle", fill: C.inkSoft, maxw: 140, sizes: ["label", "micro", "tick"] });
    var gap = py - 280 - 24; if (gap >= 110) picture(g, "teacher", px + PW / 2 - 52, 292 + (gap - 104) / 2, 104, 104, { r: 52 });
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "spreadsheet_simulator" });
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
