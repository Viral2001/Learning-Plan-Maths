// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch12_viral_newtools/class8_ch12_graph_interpreter.html ("Graph Interpreter", M2.S14.T14.C129.2D1; the HTML's own id was class8_ch12_graph_interpreter).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S14.T14.C129.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Graph Interpreter board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Graph Interpreter"></svg>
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

/* Graph Interpreter · M2.S14.T14.C129.2D1 · CBSE Class 8 NCERT Ganita Prakash Part II ch 5 "Tales by Dots and Lines" (plan chapter 12).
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
var TOOL_ID = "M2.S14.T14.C129.2D1", DONE_ID = TOOL_ID + ".DONE";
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


/* ---------------------------------------------------------------- Graph Interpreter - words (en / hi / gu) */
Object.assign(STR, {
  title: ["Graph Interpreter", "आलेख व्याख्याकार", "આલેખ અર્થઘટનકાર"],
  blurb: ["Read real graphs, tap the points and test each claim.", "असली आलेख पढ़ो, बिंदु टैप करो और हर दावे को परखो।", "સાચા આલેખ વાંચો, ટપકાં ટેપ કરો અને દરેક દાવો ચકાસો."],
  finishTitle: ["Read the graph, then test the claim", "आलेख पढ़ो, फिर दावे को परखो", "આલેખ વાંચો, પછી દાવો ચકાસો"],
  ph1: ["1 · Identify", "1 · पहचानो", "1 · ઓળખો"], ph2: ["2 · Interpret", "2 · व्याख्या करो", "2 · અર્થ સમજો"],
  /* graph titles, axis titles, series names */
  gTemp: ["Monthly maximum temperature (°C), 2023", "मासिक अधिकतम तापमान (°C), 2023", "માસિક મહત્તમ તાપમાન (°C), 2023"],
  gSpace: ["Objects launched into space each year", "हर साल अंतरिक्ष में छोड़ी गई वस्तुएँ", "દર વર્ષે અવકાશમાં છોડાયેલી વસ્તુઓ"],
  gRain: ["Rainy days in each month", "हर महीने वर्षा के दिन", "દર મહિને વરસાદના દિવસો"],
  gBirths: ["Births in India each month", "भारत में हर महीने जन्म", "ભારતમાં દર મહિને જન્મ"],
  xMonth23: ["Month (2023)", "महीना (2023)", "મહિનો (2023)"], xMonth: ["Month", "महीना", "મહિનો"], xYear: ["Year", "वर्ष", "વર્ષ"],
  yTemp: ["Temperature (°C)", "तापमान (°C)", "તાપમાન (°C)"], ySpace: ["Objects launched", "छोड़ी गई वस्तुएँ", "છોડાયેલી વસ્તુઓ"],
  yRain: ["Rainy days", "वर्षा के दिन", "વરસાદના દિવસો"], yBirths: ["Births (millions)", "जन्म (मिलियन)", "જન્મ (મિલિયન)"],
  n_kerala: ["Kerala", "केरल", "કેરળ"], n_punjab: ["Punjab", "पंजाब", "પંજાબ"],
  n_world: ["World", "विश्व", "વિશ્વ"], n_usa: ["USA", "अमेरिका", "અમેરિકા"], n_china: ["China", "चीन", "ચીન"], n_russia: ["Russia", "रूस", "રશિયા"], n_nepal: ["Nepal", "नेपाल", "નેપાળ"],
  n_mangaluru: ["Mangaluru", "मंगलुरु", "મેંગલુરુ"], n_portblair: ["Port Blair", "पोर्ट ब्लेयर", "પોર્ટ બ્લેર"], n_rameswaram: ["Rameswaram", "रामेश्वरम", "રામેશ્વરમ"],
  n_births: ["India", "भारत", "ભારત"],
  about: ["about", "लगभग", "લગભગ"],
  /* tips, pills after a tap, the read-out box */
  tapPt: ["Tap a point to read its value.", "मान पढ़ने के लिए बिंदु पर टैप करो।", "મૂલ્ય વાંચવા ટપકાં પર ટેપ કરો."],
  tapSeg: ["Tap a stretch of the line to read it.", "पढ़ने के लिए रेखा के एक हिस्से पर टैप करो।", "વાંચવા રેખાના એક ભાગ પર ટેપ કરો."],
  tapCol: ["Tap a year to read every line.", "हर रेखा पढ़ने के लिए वर्ष पर टैप करो।", "દરેક રેખા વાંચવા વર્ષ પર ટેપ કરો."],
  tapMon: ["Tap or slide along the line.", "रेखा पर टैप करो या खिसकाओ।", "રેખા પર ટેપ કરો અથવા સરકાવો."],
  pRead: ["{a}: about {v}", "{a}: लगभग {v}", "{a}: લગભગ {v}"], pReadX: ["{a}: {v}", "{a}: {v}", "{a}: {v}"],
  pCol: ["{y}: read every line in the box.", "{y}: डिब्बे में हर रेखा पढ़ो।", "{y}: ખાનામાં દરેક રેખા વાંચો."],
  pSeg: ["{a} to {b}: {d}", "{a} से {b}: {d}", "{a} થી {b}: {d}"],
  pMon: ["{m}: about {v} million", "{m}: लगभग {v} मिलियन", "{m}: લગભગ {v} મિલિયન"],
  dUp: ["up about {d}", "लगभग {d} ऊपर", "લગભગ {d} ઉપર"], dDown: ["down about {d}", "लगभग {d} नीचे", "લગભગ {d} નીચે"], dSame: ["no change", "कोई बदलाव नहीं", "કોઈ ફેરફાર નહીં"],
  nSel: ["{n} selected", "{n} चुने गए", "{n} પસંદ કર્યાં"],
  cThree: ["3 countries", "3 देश", "3 દેશ"], cWorld: ["World: {v}", "विश्व: {v}", "વિશ્વ: {v}"],
  sPick: ["Choose your answer, then press Check.", "अपना उत्तर चुनो, फिर जाँचें दबाओ।", "તમારો જવાબ પસંદ કરો, પછી તપાસો દબાવો."],
  sTapOne: ["Tap a point, then read the box.", "बिंदु टैप करो, फिर डिब्बा पढ़ो।", "ટપકું ટેપ કરો, પછી ખાનું વાંચો."],
  sTapTwo: ["Tap two points on the {s} line.", "{s} की रेखा पर दो बिंदु टैप करो।", "{s} ની રેખા પર બે ટપકાં ટેપ કરો."],
  sTapMany: ["Tap each point. Tap again to undo.", "हर बिंदु टैप करो। हटाने के लिए फिर टैप करो।", "દરેક ટપકું ટેપ કરો. હટાવવા ફરી ટેપ કરો."],
  sTapSeg: ["Tap a stretch, then read the box.", "हिस्सा टैप करो, फिर डिब्बा पढ़ो।", "ભાગ ટેપ કરો, પછી ખાનું વાંચો."],
  sTapCol: ["Tap a year, then read the box.", "वर्ष टैप करो, फिर डिब्बा पढ़ो।", "વર્ષ ટેપ કરો, પછી ખાનું વાંચો."],
  sTapMon: ["Tap or slide along the line.", "रेखा पर टैप करो या खिसकाओ।", "રેખા પર ટેપ કરો અથવા સરકાવો."],
  /* ---- round 1: what a point shows, then read one value (temperature) ---- */
  tA: ["What does each point on a line show?", "रेखा पर हर बिंदु क्या दिखाता है?", "રેખા પરનું દરેક ટપકું શું બતાવે છે?"],
  oMax: ["A month's maximum", "महीने का अधिकतम", "મહિનાનું મહત્તમ"], oMin: ["A month's minimum", "महीने का न्यूनतम", "મહિનાનું લઘુત્તમ"], oDay: ["One day's value", "एक दिन का मान", "એક દિવસનું મૂલ્ય"],
  rA: ["Yes! The title says maximum: the month's highest.", "सही! शीर्षक में अधिकतम है: महीने का सबसे ज़्यादा।", "સાચું! શીર્ષકમાં મહત્તમ છે: મહિનાનું સૌથી વધુ."],
  mA: ["Not yet. Which word comes before temperature?", "अभी नहीं। तापमान से पहले कौन-सा शब्द है?", "હજી નહીં. તાપમાન પહેલાં કયો શબ્દ છે?"],
  aA: ["Each point is a month's maximum, as the title says.", "हर बिंदु महीने का अधिकतम है, जैसा शीर्षक कहता है।", "દરેક ટપકું મહિનાનું મહત્તમ છે, શીર્ષક કહે છે તેમ."],
  hA1: ["Start with the title of the graph.", "आलेख के शीर्षक से शुरू करो।", "આલેખના શીર્ષકથી શરૂ કરો."],
  hA2: ["Find the word before temperature in the title.", "शीर्षक में तापमान से पहले का शब्द ढूँढो।", "શીર્ષકમાં તાપમાન પહેલાંનો શબ્દ શોધો."],
  hA3: ["Maximum means the highest value.", "अधिकतम का मतलब सबसे ज़्यादा मान।", "મહત્તમ એટલે સૌથી વધુ મૂલ્ય."],
  hA4: ["Choose: a month's maximum.", "चुनो: महीने का अधिकतम।", "પસંદ કરો: મહિનાનું મહત્તમ."],
  tR1: ["Tap the point for {s} in {m}.", "{m} में {s} का बिंदु टैप करो।", "{m}માં {s}નું ટપકું ટેપ કરો."],
  rR1: ["Yes! {s} in {m}: about {v} °C.", "सही! {m} में {s}: लगभग {v} °C।", "સાચું! {m}માં {s}: લગભગ {v} °C."],
  mR1: ["That is {tm}. Find {m} under the points.", "यह {tm} है। बिंदुओं के नीचे {m} ढूँढो।", "આ {tm} છે. ટપકાં નીચે {m} શોધો."],
  aR1: ["{s} in {m} is about {v} °C: the point above {m}.", "{m} में {s} लगभग {v} °C है: {m} के ऊपर का बिंदु।", "{m}માં {s} લગભગ {v} °C છે: {m} ઉપરનું ટપકું."],
  hR1_1: ["Each point sits above a month name.", "हर बिंदु एक महीने के नाम के ऊपर है।", "દરેક ટપકું એક મહિનાના નામ ઉપર છે."],
  hR1_2: ["Find {m} on the bottom axis.", "नीचे की अक्ष पर {m} ढूँढो।", "નીચેની અક્ષ પર {m} શોધો."],
  hR1_3: ["Go straight up from {m} to the {s} line.", "{m} से सीधे ऊपर {s} की रेखा तक जाओ।", "{m} થી સીધા ઉપર {s} ની રેખા સુધી જાઓ."],
  hR1_4: ["Tap it: {s} in {m} is about {v} °C.", "इसे टैप करो: {m} में {s} लगभग {v} °C है।", "તેને ટેપ કરો: {m}માં {s} લગભગ {v} °C છે."],
  wR1a: ["Title: monthly maximum temperature, in °C.", "शीर्षक: मासिक अधिकतम तापमान, °C में।", "શીર્ષક: માસિક મહત્તમ તાપમાન, °C માં."],
  wR1b: ["{s} in {m}: about {v} °C.", "{m} में {s}: लगभग {v} °C।", "{m}માં {s}: લગભગ {v} °C."],
  wR1c: ["Each point is one month's maximum.", "हर बिंदु एक महीने का अधिकतम है।", "દરેક ટપકું એક મહિનાનું મહત્તમ છે."],
  /* ---- round 2: the highest and lowest points, then which state varies more (temperature) ---- */
  tR2: ["Tap {s}'s hottest month, then its coolest month.", "{s} का सबसे गर्म महीना टैप करो, फिर सबसे ठंडा।", "{s}નો સૌથી ગરમ મહિનો ટેપ કરો, પછી સૌથી ઠંડો."],
  rR2: ["Yes! Hottest {mh} (about {h}), coolest {ml} (about {l}).", "सही! सबसे गर्म {mh} (लगभग {h}), सबसे ठंडा {ml} (लगभग {l})।", "સાચું! સૌથી ગરમ {mh} (લગભગ {h}), સૌથી ઠંડો {ml} (લગભગ {l})."],
  mR2a: ["Tap the highest point first: the hottest month.", "पहले सबसे ऊँचा बिंदु टैप करो: सबसे गर्म महीना।", "પહેલાં સૌથી ઊંચું ટપકું ટેપ કરો: સૌથી ગરમ મહિનો."],
  mR2b: ["Now tap the lowest point: the coolest month.", "अब सबसे नीचा बिंदु टैप करो: सबसे ठंडा महीना।", "હવે સૌથી નીચું ટપકું ટેપ કરો: સૌથી ઠંડો મહિનો."],
  aR2: ["Hottest: {mh}, about {h}. Coolest: {ml}, about {l}.", "सबसे गर्म: {mh}, लगभग {h}। सबसे ठंडा: {ml}, लगभग {l}।", "સૌથી ગરમ: {mh}, લગભગ {h}. સૌથી ઠંડો: {ml}, લગભગ {l}."],
  hFollow: ["Follow the {s} line from left to right.", "{s} की रेखा को बाएँ से दाएँ देखो।", "{s} ની રેખાને ડાબેથી જમણે જુઓ."],
  hR2_1: ["The highest point of a line is its hottest month.", "रेखा का सबसे ऊँचा बिंदु उसका सबसे गर्म महीना है।", "રેખાનું સૌથી ઊંચું ટપકું તેનો સૌથી ગરમ મહિનો છે."],
  hR2_3: ["Find the highest and the lowest marker. Read their months.", "सबसे ऊँचा और सबसे नीचा चिह्न ढूँढो। उनके महीने पढ़ो।", "સૌથી ઊંચું અને સૌથી નીચું ચિહ્ન શોધો. તેમના મહિના વાંચો."],
  hR2_4: ["Tap {mh} first, then {ml}.", "पहले {mh} टैप करो, फिर {ml}।", "પહેલાં {mh} ટેપ કરો, પછી {ml}."],
  tV: ["Which state's temperature changes more through the year?", "साल भर में किस राज्य का तापमान ज़्यादा बदलता है?", "આખા વર્ષમાં કયા રાજ્યનું તાપમાન વધુ બદલાય છે?"],
  oSame: ["Both the same", "दोनों समान", "બંને સરખા"],
  rV: ["Yes! {x} swings {a} °C, {y} only {b} °C.", "सही! {x} {a} °C बदलता है, {y} सिर्फ़ {b} °C।", "સાચું! {x} {a} °C બદલાય છે, {y} ફક્ત {b} °C."],
  mV: ["Not yet. Compare each line's top and bottom.", "अभी नहीं। हर रेखा का ऊपर और नीचे का अंतर देखो।", "હજી નહીં. દરેક રેખાનો ઉપર અને નીચેનો તફાવત જુઓ."],
  aV: ["{x} changes more: {a} °C against {b} °C.", "{x} ज़्यादा बदलता है: {a} °C बनाम {b} °C।", "{x} વધુ બદલાય છે: {a} °C સામે {b} °C."],
  hV1: ["Look at how far each line climbs and falls.", "देखो हर रेखा कितना चढ़ती और उतरती है।", "જુઓ દરેક રેખા કેટલી ચઢે અને ઉતરે છે."],
  hV2: ["Compare each line's highest and lowest points.", "हर रेखा के सबसे ऊँचे और सबसे नीचे बिंदुओं की तुलना करो।", "દરેક રેખાનાં સૌથી ઊંચાં અને સૌથી નીચાં ટપકાંની સરખામણી કરો."],
  hV3: ["Dashed rings mark them. Which pair is farther apart?", "बिंदुदार घेरे उन्हें दिखाते हैं। कौन-सी जोड़ी ज़्यादा दूर है?", "ટપકાંવાળા ઘેરા તેમને બતાવે છે. કયું જોડું વધુ દૂર છે?"],
  hV4: ["Range = highest − lowest. {x}: {a}, {y}: {b}.", "परास = सबसे ज़्यादा − सबसे कम। {x}: {a}, {y}: {b}।", "વિસ્તાર = સૌથી વધુ − સૌથી ઓછું. {x}: {a}, {y}: {b}."],
  wV1: ["{x}: {h} − {l} = {d} °C", "{x}: {h} − {l} = {d} °C", "{x}: {h} − {l} = {d} °C"],
  wV3: ["A bigger range means a bigger change.", "बड़ा परास यानी बड़ा बदलाव।", "મોટો વિસ્તાર એટલે મોટો ફેરફાર."],
  /* ---- round 3: the scale, then the steepest rise (space launches) ---- */
  tS: ["Each grid line is higher than the one below by how much?", "हर ग्रिड रेखा नीचे वाली से कितनी ऊँची है?", "દરેક ગ્રિડ રેખા નીચેની રેખા કરતાં કેટલી ઊંચી છે?"],
  rS: ["Yes! Each grid line steps up by {st}.", "सही! हर ग्रिड रेखा {st} ऊपर जाती है।", "સાચું! દરેક ગ્રિડ રેખા {st} ઉપર જાય છે."],
  mS: ["Not yet. Subtract two neighbouring axis numbers.", "अभी नहीं। अक्ष की दो पास की संख्याओं का अंतर निकालो।", "હજી નહીં. અક્ષની બે નજીકની સંખ્યાઓનો તફાવત શોધો."],
  aS: ["The axis goes 0, {st}, {t}: the step is {st}.", "अक्ष 0, {st}, {t} चलती है: कदम {st} है।", "અક્ષ 0, {st}, {t} ચાલે છે: પગલું {st} છે."],
  hS1: ["Read the numbers on the vertical axis.", "ऊर्ध्वाधर अक्ष की संख्याएँ पढ़ो।", "ઊભી અક્ષની સંખ્યાઓ વાંચો."],
  hS2: ["Look at the shaded band: it starts at 0.", "छायांकित पट्टी देखो: वह 0 से शुरू होती है।", "છાયાવાળી પટ્ટી જુઓ: તે 0 થી શરૂ થાય છે."],
  hS3: ["Subtract: the number at its top minus 0.", "घटाओ: उसके ऊपर की संख्या में से 0।", "બાદ કરો: તેની ઉપરની સંખ્યામાંથી 0."],
  hS4: ["The band's top reads {st}. So the step is {st}.", "पट्टी के ऊपर {st} है। इसलिए कदम {st} है।", "પટ્ટીની ઉપર {st} છે. તેથી પગલું {st} છે."],
  tRise: ["Tap the steepest rise of the {s} line, {a0} to {b0}.", "{a0} से {b0} में {s} की रेखा की सबसे तेज़ बढ़त टैप करो।", "{a0} થી {b0} માં {s} ની રેખાનો સૌથી ઝડપી વધારો ટેપ કરો."],
  rR3: ["Yes! {a} to {b}: up about {d}, the steepest.", "सही! {a} से {b}: लगभग {d} की बढ़त, सबसे तेज़।", "સાચું! {a} થી {b}: લગભગ {d} નો વધારો, સૌથી ઝડપી."],
  mR3: ["That rise is only about {td}. Find a steeper one.", "यह बढ़त सिर्फ़ लगभग {td} है। इससे तेज़ ढूँढो।", "આ વધારો ફક્ત લગભગ {td} છે. વધુ ઝડપી શોધો."],
  aR3: ["Steepest: {a} to {b}, up about {d}.", "सबसे तेज़: {a} से {b}, लगभग {d} की बढ़त।", "સૌથી ઝડપી: {a} થી {b}, લગભગ {d} નો વધારો."],
  hR3_1: ["A steeper line means a bigger rise.", "ज़्यादा तीखी रेखा यानी बड़ी बढ़त।", "વધુ ઢાળવાળી રેખા એટલે મોટો વધારો."],
  hR3_2: ["Compare the three stretches from {a0} to {b0}.", "{a0} से {b0} के तीनों हिस्सों की तुलना करो।", "{a0} થી {b0} ના ત્રણેય ભાગોની સરખામણી કરો."],
  hR3_3: ["Tap each stretch and read how much it rises.", "हर हिस्से को टैप करके देखो वह कितना बढ़ता है।", "દરેક ભાગને ટેપ કરીને જુઓ તે કેટલો વધે છે."],
  hR3_4: ["Tap {a} to {b}: it rises about {d}.", "{a} से {b} टैप करो: यह लगभग {d} बढ़ता है।", "{a} થી {b} ટેપ કરો: તે લગભગ {d} વધે છે."],
  wR3a: ["Changes in {y1}, {y2}, {y3}: {c1}, {c2}, {c3}.", "{y1}, {y2}, {y3} में बदलाव: {c1}, {c2}, {c3}।", "{y1}, {y2}, {y3} માં ફેરફાર: {c1}, {c2}, {c3}."],
  wR3b: ["The biggest is {a} to {b}: about {d}.", "सबसे बड़ा {a} से {b}: लगभग {d}।", "સૌથી મોટો {a} થી {b}: લગભગ {d}."],
  wR3c: ["A steeper line means a bigger change.", "तीखी रेखा यानी बड़ा बदलाव।", "ઢાળવાળી રેખા એટલે મોટો ફેરફાર."],
  /* ---- round 4: the falls, then “rose every year” (space launches) ---- */
  tD: ["Tap every year when the {s} line goes down.", "जिस हर साल {s} की रेखा नीचे जाए, उसे टैप करो।", "જે દરેક વર્ષે {s} ની રેખા નીચે જાય તે ટેપ કરો."],
  rD: ["Yes! The line falls in {ys}.", "सही! रेखा {ys} में नीचे जाती है।", "સાચું! રેખા {ys} માં નીચે જાય છે."],
  mDx: ["In {ty} the line does not fall. Check it.", "{ty} में रेखा नीचे नहीं जाती। जाँचो।", "{ty} માં રેખા નીચે જતી નથી. ચકાસો."],
  mDm: ["Some falls are still missing. Look downhill.", "कुछ गिरावट अभी बाकी हैं। ढलान देखो।", "કેટલાક ઘટાડા હજી બાકી છે. ઢાળ જુઓ."],
  aD: ["The line falls in {ys}.", "रेखा {ys} में नीचे जाती है।", "રેખા {ys} માં નીચે જાય છે."],
  hD1: ["A fall means a point lower than the one before it.", "गिरावट यानी पिछले बिंदु से नीचा बिंदु।", "ઘટાડો એટલે આગળના ટપકાં કરતાં નીચું ટપકું."],
  hD3: ["Ignore tiny wobbles. Look for clear downhill steps.", "छोटे उतार-चढ़ाव छोड़ दो। साफ़ ढलान देखो।", "નાના ફેરફાર છોડી દો. સ્પષ્ટ ઢાળ જુઓ."],
  hD4: ["It clearly falls in {ys}. Tap those points.", "यह साफ़ तौर पर {ys} में गिरती है। वे बिंदु टैप करो।", "તે સ્પષ્ટ રીતે {ys} માં ઘટે છે. તે ટપકાં ટેપ કરો."],
  tK: ["Claim: “Launches rose every year.” Does the graph agree?", "दावा: “प्रक्षेपण हर साल बढ़े।” क्या आलेख सहमत है?", "દાવો: “પ્રક્ષેપણ દર વર્ષે વધ્યાં.” શું આલેખ સંમત છે?"],
  oAlw: ["Yes: it always rises", "हाँ: हमेशा बढ़ता है", "હા: હંમેશા વધે છે"], oDip: ["No: it dips sometimes", "नहीं: कभी-कभी घटता है", "ના: ક્યારેક ઘટે છે"], oCant: ["Cannot tell", "कह नहीं सकते", "કહી શકાય નહીં"],
  rK: ["Yes: the falls in {ys} go against the claim.", "सही: {ys} की गिरावट दावे के उलट है।", "સાચું: {ys} નો ઘટાડો દાવાની વિરુદ્ધ છે."],
  mK: ["Not yet. Look at the years you marked as falls.", "अभी नहीं। जिन सालों को गिरावट चुना उन्हें देखो।", "હજી નહીં. ઘટાડા તરીકે ચિહ્નિત વર્ષો જુઓ."],
  aK: ["The line falls in {ys}, so the claim is false.", "रेखा {ys} में गिरती है, इसलिए दावा गलत है।", "રેખા {ys} માં ઘટે છે, તેથી દાવો ખોટો છે."],
  hK1: ["A claim holds only if the graph backs it every time.", "दावा तभी सही है जब आलेख हर बार उसका साथ दे।", "દાવો ત્યારે જ સાચો જ્યારે આલેખ દર વખતે તેને ટેકો આપે."],
  hK2: ["Look at the points you marked as falls.", "जिन बिंदुओं को गिरावट चुना उन्हें देखो।", "જે ટપકાંને ઘટાડા તરીકે ચિહ્નિત કર્યાં તે જુઓ."],
  hK3: ["Did the line rise in those years?", "क्या उन सालों में रेखा बढ़ी?", "શું તે વર્ષોમાં રેખા વધી?"],
  hK4: ["No: it fell in {ys}. So the claim is false.", "नहीं: यह {ys} में घटी। इसलिए दावा गलत है।", "ના: તે {ys} માં ઘટી. તેથી દાવો ખોટો છે."],
  wD1: ["Falls: {ys}.", "गिरावट: {ys}।", "ઘટાડા: {ys}."],
  wD2: ["So launches did not rise every year.", "इसलिए प्रक्षेपण हर साल नहीं बढ़े।", "તેથી પ્રક્ષેપણ દર વર્ષે વધ્યાં નથી."],
  wD3: ["One year that goes against a claim is enough.", "दावे के उलट एक साल भी काफ़ी है।", "દાવાની વિરુદ્ધ એક વર્ષ પણ પૂરતું છે."],
  /* ---- round 5: read every line in one year, a valid inference, what the graph cannot tell (space launches) ---- */
  tC: ["Tap {y} to read all four lines at once.", "चारों रेखाओं को एक साथ पढ़ने के लिए {y} टैप करो।", "ચારેય રેખા એકસાથે વાંચવા {y} ટેપ કરો."],
  rC: ["Yes! The box shows every line in {y}.", "सही! डिब्बा {y} में हर रेखा दिखाता है।", "સાચું! ખાનું {y} માં દરેક રેખા બતાવે છે."],
  mC: ["That is {tm}. Tap {y}, the last year.", "यह {tm} है। आख़िरी साल {y} टैप करो।", "આ {tm} છે. છેલ્લું વર્ષ {y} ટેપ કરો."],
  aC: ["The last year is {y}: tap it to read all four lines.", "आख़िरी साल {y} है: चारों रेखाएँ पढ़ने के लिए उसे टैप करो।", "છેલ્લું વર્ષ {y} છે: ચારેય રેખા વાંચવા તેને ટેપ કરો."],
  hC1: ["Tap a year to see all four values.", "चारों मान देखने के लिए वर्ष टैप करो।", "ચારેય મૂલ્ય જોવા વર્ષ ટેપ કરો."],
  hC2: ["We want the last year on the graph.", "हमें आलेख का आख़िरी साल चाहिए।", "આપણને આલેખનું છેલ્લું વર્ષ જોઈએ છે."],
  hC3: ["It is the right-most year on the axis.", "वह अक्ष पर सबसे दाईं ओर का साल है।", "તે અક્ષ પર સૌથી જમણી બાજુનું વર્ષ છે."],
  hC4: ["Tap {y}.", "{y} टैप करो।", "{y} ટેપ કરો."],
  tF: ["In {y}, the {s} had about what fraction of all launches?", "{y} में {s} के पास सभी प्रक्षेपणों का लगभग कितना भाग था?", "{y} માં {s} પાસે કુલ પ્રક્ષેપણનો લગભગ કેટલો ભાગ હતો?"],
  rF: ["Yes! {u} out of {w} is about {f}.", "सही! {w} में से {u} लगभग {f} है।", "સાચું! {w} માંથી {u} લગભગ {f} છે."],
  mF: ["Not yet. Divide the {s} value by the World value.", "अभी नहीं। {s} के मान को विश्व के मान से भाग दो।", "હજી નહીં. {s} ના મૂલ્યને વિશ્વના મૂલ્યથી ભાગો."],
  aF: ["{u} ÷ {w} is about {q}, closest to {f}.", "{u} ÷ {w} लगभग {q} है, जो {f} के सबसे पास है।", "{u} ÷ {w} લગભગ {q} છે, જે {f} ની સૌથી નજીક છે."],
  hF1: ["Compare the {s} value with the World value.", "{s} के मान की तुलना विश्व के मान से करो।", "{s} ના મૂલ્યની સરખામણી વિશ્વના મૂલ્ય સાથે કરો."],
  hF2: ["The fraction is {s} ÷ {wn}.", "भाग = {s} ÷ {wn}।", "ભાગ = {s} ÷ {wn}."],
  hF3: ["About {u} out of {w}. Is it more than half?", "लगभग {w} में से {u}। क्या यह आधे से ज़्यादा है?", "લગભગ {w} માંથી {u}. શું તે અડધા કરતાં વધુ છે?"],
  tN: ["Claim: “{n} launched nothing.” Why can the graph not say this?", "दावा: “{n} ने कुछ नहीं छोड़ा।” आलेख यह क्यों नहीं कह सकता?", "દાવો: “{n} એ કશું છોડ્યું નથી.” આલેખ આ કેમ કહી શકતો નથી?"],
  oOth: ["Others are not shown", "बाकी देश नहीं दिखाए", "બીજા દેશો બતાવ્યા નથી"], oZero: ["{n} is at zero", "{n} शून्य पर है", "{n} શૂન્ય પર છે"], oFew: ["Too few years", "साल बहुत कम हैं", "વર્ષો બહુ ઓછાં છે"],
  rN: ["Yes! The three add up to about {sm}, not {w}.", "सही! तीनों मिलकर लगभग {sm} हैं, {w} नहीं।", "સાચું! ત્રણેય મળીને લગભગ {sm} છે, {w} નહીં."],
  mN: ["Not yet. Add the three and compare with the World.", "अभी नहीं। तीनों जोड़ो और विश्व से तुलना करो।", "હજી નહીં. ત્રણેય ઉમેરો અને વિશ્વ સાથે સરખાવો."],
  aN: ["Three add up to {sm}; World is {w}. Others are hidden.", "तीनों का योग {sm}; विश्व {w}। बाकी छिपे हैं।", "ત્રણેયનો સરવાળો {sm}; વિશ્વ {w}. બાકીના છુપાયેલા છે."],
  hN1: ["A graph shows only what its maker chose to draw.", "आलेख वही दिखाता है जो बनाने वाले ने चुना।", "આલેખ એ જ બતાવે છે જે બનાવનારે પસંદ કર્યું."],
  hN2: ["Add the three countries' values and compare with the World.", "तीनों देशों के मान जोड़ो और विश्व से तुलना करो।", "ત્રણેય દેશોનાં મૂલ્ય ઉમેરો અને વિશ્વ સાથે સરખાવો."],
  hN3: ["The three do not make up the whole World count.", "तीनों मिलकर पूरी विश्व संख्या नहीं बनाते।", "ત્રણેય મળીને વિશ્વની આખી સંખ્યા બનતા નથી."],
  hN4: ["The rest belongs to countries that are not drawn.", "बाकी उन देशों का है जो दिखाए नहीं गए।", "બાકીનું એ દેશોનું છે જે બતાવ્યા નથી."],
  wC1: ["{y}: {u} + {c} + {r} = about {sm} for the three.", "{y}: {u} + {c} + {r} = तीनों के लिए लगभग {sm}।", "{y}: {u} + {c} + {r} = ત્રણેય માટે લગભગ {sm}."],
  wC2: ["The World count is about {w}: more than {sm}.", "विश्व की संख्या लगभग {w} है: {sm} से ज़्यादा।", "વિશ્વની સંખ્યા લગભગ {w} છે: {sm} કરતાં વધુ."],
  wC3: ["So other countries are not shown. We cannot say about {n}.", "इसलिए बाकी देश नहीं दिखाए गए। हम {n} के बारे में कुछ नहीं कह सकते।", "તેથી બાકીના દેશો બતાવ્યા નથી. આપણે {n} વિશે કશું કહી શકીએ નહીં."],
  /* ---- round 6: the rainiest month, then days against mm (rainy days) ---- */
  tM: ["Tap the month when {s} has the most rainy days.", "जिस महीने {s} में वर्षा के सबसे ज़्यादा दिन हों, उसे टैप करो।", "જે મહિને {s} માં વરસાદના સૌથી વધુ દિવસો હોય તે ટેપ કરો."],
  rM: ["Yes! {m}: {v} rainy days, the most.", "सही! {m}: वर्षा के {v} दिन, सबसे ज़्यादा।", "સાચું! {m}: વરસાદના {v} દિવસ, સૌથી વધુ."],
  mM: ["That is {tm}: {tv} days. Find a taller point.", "यह {tm} है: {tv} दिन। इससे ऊँचा बिंदु ढूँढो।", "આ {tm} છે: {tv} દિવસ. તેનાથી ઊંચું ટપકું શોધો."],
  aM: ["The most is {m}, with {v} rainy days.", "सबसे ज़्यादा {m} में हैं, {v} दिन।", "સૌથી વધુ {m} માં છે, {v} દિવસ."],
  hM1: ["Rainy days are counted on the vertical axis.", "वर्षा के दिन ऊर्ध्वाधर अक्ष पर गिने जाते हैं।", "વરસાદના દિવસો ઊભી અક્ષ પર ગણાય છે."],
  hM2: ["Follow the {s} line to its highest point.", "{s} की रेखा पर उसके सबसे ऊँचे बिंदु तक जाओ।", "{s} ની રેખા પર તેના સૌથી ઊંચા ટપકાં સુધી જાઓ."],
  hM3: ["It is highest in the rainy season: read that month.", "यह वर्षा ऋतु में सबसे ऊँची है: वह महीना पढ़ो।", "તે વરસાદી ઋતુમાં સૌથી ઊંચી છે: તે મહિનો વાંચો."],
  hM4: ["Tap {m}: {v} rainy days.", "{m} टैप करो: वर्षा के {v} दिन।", "{m} ટેપ કરો: વરસાદના {v} દિવસ."],
  tY: ["Can this graph tell how many mm of rain fell?", "क्या यह आलेख बता सकता है कि कितने mm वर्षा हुई?", "શું આ આલેખ કહી શકે કે કેટલા mm વરસાદ પડ્યો?"],
  oYes: ["Yes, read it off", "हाँ, पढ़ लो", "હા, વાંચી લો"], oDays: ["No: it counts days", "नहीं: यह दिन गिनता है", "ના: તે દિવસો ગણે છે"], oOnly: ["Only for {s}", "सिर्फ़ {s} के लिए", "ફક્ત {s} માટે"],
  rY: ["Yes! The axis counts rainy days, not mm of rain.", "सही! अक्ष वर्षा के दिन गिनती है, mm नहीं।", "સાચું! અક્ષ વરસાદના દિવસો ગણે છે, mm નહીં."],
  mY: ["Not yet. Read what the vertical axis counts.", "अभी नहीं। पढ़ो कि ऊर्ध्वाधर अक्ष क्या गिनती है।", "હજી નહીં. ઊભી અક્ષ શું ગણે છે તે વાંચો."],
  aY: ["It counts days: a light and a heavy rain count once.", "यह दिन गिनता है: हल्की और तेज़ वर्षा एक-एक बार गिनी जाती है।", "તે દિવસો ગણે છે: હળવો અને ભારે વરસાદ એક-એક વાર ગણાય છે."],
  hY1: ["Read what the vertical axis counts.", "ऊर्ध्वाधर अक्ष क्या गिनती है, पढ़ो।", "ઊભી અક્ષ શું ગણે છે તે વાંચો."],
  hY2: ["Look at its title: what is being counted?", "उसका शीर्षक देखो: क्या गिना जा रहा है?", "તેનું શીર્ષક જુઓ: શું ગણાય છે?"],
  hY3: ["A day of drizzle and a day of downpour both count as one.", "फुहार का दिन और मूसलाधार का दिन, दोनों एक गिने जाते हैं।", "ઝરમર અને મુશળધારનો દિવસ, બંને એક ગણાય છે."],
  hY4: ["It counts days, so it cannot tell the amount in mm.", "यह दिन गिनता है, इसलिए mm में मात्रा नहीं बता सकता।", "તે દિવસો ગણે છે, તેથી mm માં જથ્થો કહી શકતો નથી."],
  wM1: ["Highest: {s} in {m}, {v} rainy days.", "सबसे ज़्यादा: {m} में {s}, वर्षा के {v} दिन।", "સૌથી વધુ: {m}માં {s}, વરસાદના {v} દિવસ."],
  wM2: ["The axis counts rainy days, not mm of rain.", "अक्ष वर्षा के दिन गिनती है, mm वर्षा नहीं।", "અક્ષ વરસાદના દિવસો ગણે છે, mm વરસાદ નહીં."],
  wM3: ["More rainy days need not mean more rain.", "ज़्यादा वर्षा के दिन का मतलब ज़्यादा वर्षा नहीं होता।", "વધુ વરસાદના દિવસનો અર્થ વધુ વરસાદ એવો નથી."],
  /* ---- round 7: the peak of one year, then the yearly pattern (births) ---- */
  tB: ["Tap or slide to the month in {y} with the most births.", "{y} के सबसे ज़्यादा जन्म वाले महीने पर टैप करो या खिसकाओ।", "{y} ના સૌથી વધુ જન્મવાળા મહિના પર ટેપ કરો અથવા સરકાવો."],
  rB: ["Yes! {m}: about {v} million, a peak.", "सही! {m}: लगभग {v} मिलियन, शिखर।", "સાચું! {m}: લગભગ {v} મિલિયન, શિખર."],
  mB: ["{tm} is about {tv} million. Find the top of {y}.", "{tm} लगभग {tv} मिलियन है। {y} का सबसे ऊँचा बिंदु ढूँढो।", "{tm} લગભગ {tv} મિલિયન છે. {y} નું સૌથી ઊંચું બિંદુ શોધો."],
  mBy: ["{tm} is not in {y}. Look at Jan to Dec {y}.", "{tm} {y} में नहीं है। {y} में Jan से Dec देखो।", "{tm} {y} માં નથી. {y} માં Jan થી Dec જુઓ."],
  aB: ["The {y} peak is {m}, about {v} million.", "{y} का शिखर {m} है, लगभग {v} मिलियन।", "{y} નું શિખર {m} છે, લગભગ {v} મિલિયન."],
  hB1: ["Each point is one month. Find Jan {y} to Dec {y}.", "हर बिंदु एक महीना है। Jan {y} से Dec {y} ढूँढो।", "દરેક ટપકું એક મહિનો છે. Jan {y} થી Dec {y} શોધો."],
  hB2: ["The axis labels Apr {y}. Jan {y} is 3 points before.", "अक्ष पर Apr {y} लिखा है। Jan {y} उससे 3 बिंदु पहले है।", "અક્ષ પર Apr {y} લખેલું છે. Jan {y} તેની 3 ટપકાં પહેલાં છે."],
  hB3: ["Among those 12 points, find the highest one.", "इन 12 बिंदुओं में सबसे ऊँचा ढूँढो।", "આ 12 ટપકાંમાં સૌથી ઊંચું શોધો."],
  hB4: ["Tap {m}: about {v} million.", "{m} टैप करो: लगभग {v} मिलियन।", "{m} ટેપ કરો: લગભગ {v} મિલિયન."],
  tT: ["In which months of the year are births usually lowest?", "साल के किन महीनों में जन्म आमतौर पर सबसे कम होते हैं?", "વર્ષના કયા મહિનાઓમાં જન્મ સામાન્ય રીતે સૌથી ઓછા હોય છે?"],
  oWin: ["{a} to {b}", "{a} से {b}", "{a} થી {b}"],
  rT: ["Yes! Births dip around {a} to {b} every year.", "सही! हर साल {a} से {b} के आसपास जन्म घटते हैं।", "સાચું! દર વર્ષે {a} થી {b} ની આસપાસ જન્મ ઘટે છે."],
  mT: ["Not yet. Compare the same months in all three years.", "अभी नहीं। तीनों सालों के एक ही महीनों की तुलना करो।", "હજી નહીં. ત્રણેય વર્ષના એ જ મહિનાની સરખામણી કરો."],
  aT: ["Births dip around {a} to {b} in each year.", "हर साल {a} से {b} के आसपास जन्म घटते हैं।", "દર વર્ષે {a} થી {b} ની આસપાસ જન્મ ઘટે છે."],
  hT1: ["Look at the same months in all three years.", "तीनों सालों के एक ही महीनों को देखो।", "ત્રણેય વર્ષના એ જ મહિના જુઓ."],
  hT2: ["Find where each year's line dips low.", "देखो हर साल की रेखा कहाँ नीचे जाती है।", "જુઓ દરેક વર્ષની રેખા ક્યાં નીચે જાય છે."],
  hT3: ["Compare the three groups of months in the options.", "विकल्पों के तीनों महीने-समूहों की तुलना करो।", "વિકલ્પોના ત્રણેય મહિના-જૂથોની સરખામણી કરો."],
  hT4: ["The lowest points fall around {a} to {b}.", "सबसे नीचे के बिंदु {a} से {b} के आसपास हैं।", "સૌથી નીચાં ટપકાં {a} થી {b} ની આસપાસ છે."],
  wB1: ["{y} peak: {m}, about {v} million.", "{y} का शिखर: {m}, लगभग {v} मिलियन।", "{y} નું શિખર: {m}, લગભગ {v} મિલિયન."],
  wB2: ["Births rise towards {c} to {d} each year.", "हर साल {c} से {d} की ओर जन्म बढ़ते हैं।", "દર વર્ષે {c} થી {d} તરફ જન્મ વધે છે."],
  wB3: ["They dip around {a} to {b}: a yearly pattern.", "वे {a} से {b} के आसपास घटते हैं: सालाना पैटर्न।", "તે {a} થી {b} ની આસપાસ ઘટે છે: વાર્ષિક પેટર્ન."]
});

/* ---------------------------------------------------------------- the data (copied from data/chart_data.json: temperature, space, rain, births) */
var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var YRS = [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
var M36 = ["Apr 2017", "May 2017", "Jun 2017", "Jul 2017", "Aug 2017", "Sep 2017", "Oct 2017", "Nov 2017", "Dec 2017", "Jan 2018", "Feb 2018", "Mar 2018",
  "Apr 2018", "May 2018", "Jun 2018", "Jul 2018", "Aug 2018", "Sep 2018", "Oct 2018", "Nov 2018", "Dec 2018", "Jan 2019", "Feb 2019", "Mar 2019",
  "Apr 2019", "May 2019", "Jun 2019", "Jul 2019", "Aug 2019", "Sep 2019", "Oct 2019", "Nov 2019", "Dec 2019", "Jan 2020", "Feb 2020", "Mar 2020"];
function yrLabels() { return YRS.map(String); }
var GR = {
  temp: { t: "gTemp", x: "xMonth23", y: "yTemp", yMin: 0, yMax: 40, yStep: 10, approx: true, n: 12, full: MON, left: 96, right: 20, pic: "temp",
    lab: function (i) { return MON[i]; },
    series: [
      { k: "kerala", shape: "circle", col: C.accent, v: [31, 31, 32, 33, 32, 30, 29, 29, 30, 30, 31, 31] },
      { k: "punjab", shape: "square", col: C.coral, v: [19, 26, 29, 34, 37, 38, 34, 35, 36, 33, 28, 23] }] },
  space: { t: "gSpace", x: "xYear", y: "ySpace", yMin: 0, yMax: 3000, yStep: 500, approx: true, n: 13, full: yrLabels(), left: 120, right: 20, pic: "space", years: YRS,
    lab: function (i, every) { return (YRS[i] - YRS[0]) % every === 0 ? String(YRS[i]) : ""; },
    series: [
      { k: "world", shape: "diamond", col: C.ink, v: [170, 250, 270, 260, 240, 490, 460, 610, 1270, 1820, 2490, 2910, 2860] },
      { k: "usa", shape: "circle", col: C.accent, v: [60, 110, 130, 130, 120, 330, 220, 390, 1020, 1250, 1950, 2240, 2270] },
      { k: "china", shape: "square", col: C.coral, v: [40, 60, 80, 70, 70, 80, 130, 110, 100, 150, 230, 240, 300] },
      { k: "russia", shape: "triangle", col: C.warm, v: [50, 45, 60, 50, 35, 60, 45, 70, 50, 55, 95, 100, 135] }] },
  rain: { t: "gRain", x: "xMonth", y: "yRain", yMin: 0, yMax: 30, yStep: 5, approx: false, n: 12, full: MON, left: 96, right: 20, pic: "rain",
    lab: function (i) { return MON[i]; },
    series: [
      { k: "mangaluru", shape: "circle", col: C.accent, v: [0.1, 0, 0.1, 1.8, 6.2, 24.1, 27.7, 24.5, 14, 8.8, 3.9, 0.9] },
      { k: "portblair", shape: "square", col: C.coral, v: [2.4, 1.3, 0.9, 3.3, 15.5, 18.7, 17.3, 18.8, 16.8, 14.1, 11.3, 5.4] },
      { k: "rameswaram", shape: "triangle", col: C.warm, v: [2.6, 1.3, 1.9, 3.4, 2.5, 0.4, 1, 1, 1.9, 8.1, 10.4, 7.8] }] },
  births: { t: "gBirths", x: "xMonth", y: "yBirths", yMin: 0.5, yMax: 2, yStep: 0.5, approx: true, n: 36, full: M36, left: 96, right: 56, pic: "births", dot: 6,
    yFmt: function (v) { return String(+v.toFixed(1)); },
    lab: function (i) { return [0, 12, 24, 35].indexOf(i) >= 0 ? M36[i] : ""; },
    series: [{ k: "births", shape: "circle", col: C.accent, v: [1.42, 1.57, 1.63, 1.76, 1.95, 1.98, 1.98, 1.85, 1.76, 1.67, 1.54, 1.68, 1.45, 1.58, 1.54, 1.69, 1.9, 1.96, 1.95, 1.91, 1.76, 1.75, 1.55, 1.79, 1.49, 1.63, 1.63, 1.79, 1.99, 1.96, 1.99, 1.93, 1.86, 1.77, 1.62, 1.6] }] }
};
var DIP = 25;     /* a fall of 25 or less cannot be told from reading error on this scale, so only clear falls count */
var BAND = 0.03;  /* two births points within 0.03 million read as equally high */
var WIN = [[1, 3], [4, 6], [7, 9]];   /* Feb-Apr, May-Jul, Aug-Oct */

/* ---------------------------------------------------------------- the seven rounds (every answer is recomputed from the data in wantOf) */
var RR = [
  { k: "read",   g: "temp",   s: "punjab",    mon: "Jun",   steps: ["pickA", "act"],          ph: [1, 1],    foc: ["all", "punjab"],        sel: "one" },
  { k: "range",  g: "temp",   s: "punjab",                   steps: ["act", "pickV"],          ph: [1, 2],    foc: ["punjab", "all"],        sel: "two" },
  { k: "rise",   g: "space",  s: "usa",       a: 2021, b: 2024, steps: ["pickS", "act"],      ph: [1, 2],    foc: ["all", "usa"],           sel: "seg" },
  { k: "dips",   g: "space",  s: "world",                    steps: ["act", "pickK"],          ph: [1, 2],    foc: ["world", "world"],       sel: "many" },
  { k: "limit",  g: "space",  s: "usa",                      steps: ["act", "pickF", "pickN"], ph: [1, 2, 2], foc: ["all", "all", "all"],    sel: "col" },
  { k: "days",   g: "rain",   s: "mangaluru",                steps: ["act", "pickD"],          ph: [1, 2],    foc: ["mangaluru", "mangaluru"], sel: "one" },
  { k: "births", g: "births", s: "births",    yr: 2018,      steps: ["act", "pickT"],          ph: [1, 2],    foc: ["all", "all"],           sel: "scrub" }
];
function gOf(r) { return GR[r.g]; }
function sOf(G, k) { for (var i = 0; i < G.series.length; i++) if (G.series[i].k === k) return G.series[i]; return null; }
function argmaxI(a, lo, hi) { var b = lo; for (var i = lo + 1; i <= hi; i++) if (a[i] > a[b]) b = i; return b; }
function argminI(a, lo, hi) { var b = lo; for (var i = lo + 1; i <= hi; i++) if (a[i] < a[b]) b = i; return b; }
function fv(G, v) { return String(+(+v).toFixed(2)); }
function sgn(d) { return d > 0 ? "+" + d : d < 0 ? "−" + Math.abs(d) : "0"; }
function winMean(a, b) { var s = 0, n = 0; M36.forEach(function (lab, i) { var m = MON.indexOf(lab.slice(0, 3)); if (m >= a && m <= b) { s += GR.births.series[0].v[i]; n++; } }); return s / n; }
function wantOf(r) {
  var G = gOf(r), Q = {}, v = sOf(G, r.s).v, n = G.n, i, ks = G.series.map(function (q) { return q.k; });
  if (r.k === "read") { Q.i = MON.indexOf(r.mon); Q.v = v[Q.i]; }
  else if (r.k === "range") {
    Q.rg = {}; G.series.forEach(function (q) { var hi = argmaxI(q.v, 0, n - 1), lo = argminI(q.v, 0, n - 1); Q.rg[q.k] = { hi: hi, lo: lo, h: q.v[hi], l: q.v[lo], d: q.v[hi] - q.v[lo] }; });
    Q.best = ks[0]; ks.forEach(function (k) { if (Q.rg[k].d > Q.rg[Q.best].d) Q.best = k; });
    Q.other = ks.filter(function (k) { return k !== Q.best; })[0]; Q.tie = Q.rg[Q.best].d === Q.rg[Q.other].d;
    Q.ans = Q.tie ? 2 : ks.indexOf(Q.best); Q.hi = Q.rg[r.s].hi; Q.lo = Q.rg[r.s].lo;
  } else if (r.k === "rise") {
    Q.ia = YRS.indexOf(r.a); Q.ib = YRS.indexOf(r.b); Q.diffs = []; for (i = Q.ia; i < Q.ib; i++) Q.diffs.push(v[i + 1] - v[i]);
    Q.best = Q.ia + argmaxI(Q.diffs, 0, Q.diffs.length - 1); Q.d = Q.diffs[Q.best - Q.ia]; Q.st = G.yStep;
  } else if (r.k === "dips") {
    Q.dips = []; for (i = 1; i < n; i++) if (v[i] < v[i - 1] - DIP) Q.dips.push(i);
    Q.ys = Q.dips.map(function (j) { return YRS[j]; }).join(", ");
  } else if (r.k === "limit") {
    var at = function (k) { return sOf(G, k).v[n - 1]; };
    Q.i = n - 1; Q.u = at("usa"); Q.c = at("china"); Q.r = at("russia"); Q.w = at("world"); Q.sum = Q.u + Q.c + Q.r; Q.sum10 = Math.round(Q.sum / 10) * 10;
    Q.q = Q.u / Q.w; var cand = [[1, 4], [1, 2], [3, 4]], bi = 0; cand.forEach(function (c, j) { if (Math.abs(Q.q - c[0] / c[1]) < Math.abs(Q.q - cand[bi][0] / cand[bi][1])) bi = j; });
    Q.ans = bi; Q.fr = cand[bi][0] + "/" + cand[bi][1];
  } else if (r.k === "days") { Q.i = argmaxI(v, 0, n - 1); Q.v = v[Q.i]; }
  else if (r.k === "births") {
    var idx = []; M36.forEach(function (lab, j) { if (lab.slice(-4) === String(r.yr)) idx.push(j); });
    var yv = idx.map(function (j) { return v[j]; }), mx = Math.max.apply(null, yv);
    Q.idx = idx; Q.acc = idx.filter(function (j) { return v[j] >= mx - BAND; }); Q.best = idx[argmaxI(yv, 0, yv.length - 1)];
    Q.means = WIN.map(function (wn) { return winMean(wn[0], wn[1]); }); Q.low = argminI(Q.means, 0, 2); Q.high = argmaxI(Q.means, 0, 2);
  }
  return Q;
}
RR.forEach(function (r) { r.W = wantOf(r); });
function sName(k) { return tr("n_" + k); }
function ab(G, v) { return (G.approx ? tr("about") + " " : "") + fv(G, v); }
function curG() { return gOf(roundOf()); }

/* where the last board was drawn (for the slide along the births line) */
var LAY = { x0: 0, x1: 1, n: 1 };
function TP(fn) { return function (e) { if (S.screen !== "walk") return; R.lastAct = now(); fn(e); invalidate(); }; }   /* a tap on the graph: still works after the round closes, so a child can keep reading */
function ptIdx(w, sk, i) { for (var j = 0; j < w.pts.length; j++) if (w.pts[j][0] === sk && w.pts[j][1] === i) return j; return -1; }
function note() {   /* the pill after a tap, unless a hint is showing */
  if (S.pill.kind === "hint") return;
  var r = roundOf(), w = S.w, G = gOf(r), p, s;
  if (r.sel === "col") { if (w.col >= 0) say(tr("pCol", { y: G.full[w.col] })); }
  else if (r.sel === "seg") { if (w.seg >= 0) { var d = r.W.diffs[w.seg - r.W.ia]; say(tr("pSeg", { a: YRS[w.seg], b: YRS[w.seg + 1], d: segText(d) })); } }
  else if (r.sel === "scrub") { if (w.mon >= 0) say(tr("pMon", { m: G.full[w.mon], v: fv(G, G.series[0].v[w.mon]) })); }
  else if (w.pts.length) { p = w.pts[w.pts.length - 1]; s = sOf(G, p[0]); say(tr(G.approx ? "pRead" : "pReadX", { a: sName(p[0]) + " · " + G.full[p[1]], v: fv(G, s.v[p[1]]) })); }
}
function segText(d) { return d > 0 ? tr("dUp", { d: d }) : d < 0 ? tr("dDown", { d: Math.abs(d) }) : tr("dSame"); }
function tapPt(sk, i) {
  var r = roundOf(), w = S.w, k = ptIdx(w, sk, i);
  if (S.closed || r.sel === "one") w.pts = [[sk, i]];
  else if (k >= 0) w.pts.splice(k, 1);
  else { if (r.sel === "two" && w.pts.length >= 2) w.pts.pop(); w.pts.push([sk, i]); }
  sfx.tick(); note();
}
function slots(r, w, j) {
  var G = gOf(r), Q = r.W, P = { s: sName(r.s) }, q;
  if (r.k === "read") { P.m = r.mon; P.v = fv(G, Q.v); }
  else if (r.k === "range") {
    var a = Q.rg[Q.best], b = Q.rg[Q.other];
    P.mh = MON[Q.hi]; P.ml = MON[Q.lo]; P.h = Q.rg[r.s].h; P.l = Q.rg[r.s].l; P.x = sName(Q.best); P.y = sName(Q.other); P.a = a.d; P.b = b.d;
  } else if (r.k === "rise") {
    P.a0 = r.a; P.b0 = r.b; P.a = YRS[Q.best]; P.b = YRS[Q.best + 1]; P.d = Q.d; P.st = fv(G, G.yStep); P.t = fv(G, 2 * G.yStep);
  } else if (r.k === "dips") { P.ys = Q.ys; }
  else if (r.k === "limit") {
    P.y = G.full[Q.i]; P.w = fv(G, Q.w); P.u = fv(G, Q.u); P.c = Q.c; P.r = Q.r; P.sm = fv(G, Q.sum10); P.f = Q.fr; P.q = fv(G, Q.q); P.wn = sName("world"); P.n = sName("nepal");
  } else if (r.k === "days") { P.m = MON[Q.i]; P.v = fv(G, Q.v); }
  else if (r.k === "births") {
    var lo = WIN[Q.low], hi = WIN[Q.high], v = G.series[0].v;
    P.y = r.yr; P.m = M36[Q.best]; P.v = fv(G, v[Q.best]); P.a = MON[lo[0]]; P.b = MON[lo[1]]; P.c = MON[hi[0]]; P.d = MON[hi[1]];
  }
  if (j) for (q in j) P[q] = j[q];
  return P;
}
function arrange(items, ansIdx, posn) {   /* the right option goes to position posn; the others keep their order */
  var ans = items[ansIdx], rest = items.filter(function (x, i) { return i !== ansIdx; }), out = [], k = 0;
  for (var i = 0; i < items.length; i++) out.push(i === posn ? ans : rest[k++]);
  return { opts: out, ans: ans };
}

/* the words every (round, step) uses: task, right, miss, answer and the four hints (orienting, strategic, specific, bottom-out) */
var CF = {
  read: {
    pickA: { t: "tA", r: "rA", m: "mA", a: "aA", h: ["hA1", "hA2", "hA3", "hA4"] },
    act: { t: "tR1", r: "rR1", m: "mR1", a: "aR1", h: ["hR1_1", "hR1_2", "hR1_3", "hR1_4"] }
  },
  range: {
    act: { t: "tR2", r: "rR2", m: function (j) { return j.first ? "mR2a" : "mR2b"; }, a: "aR2", h: ["hR2_1", "hFollow", "hR2_3", "hR2_4"] },
    pickV: { t: "tV", r: "rV", m: "mV", a: "aV", h: ["hV1", "hV2", "hV3", "hV4"] }
  },
  rise: {
    pickS: { t: "tS", r: "rS", m: "mS", a: "aS", h: ["hS1", "hS2", "hS3", "hS4"] },
    act: { t: "tRise", r: "rR3", m: "mR3", a: "aR3", h: ["hR3_1", "hR3_2", "hR3_3", "hR3_4"] }
  },
  dips: {
    act: { t: "tD", r: "rD", m: function (j) { return j.extra ? "mDx" : "mDm"; }, a: "aD", h: ["hD1", "hFollow", "hD3", "hD4"] },
    pickK: { t: "tK", r: "rK", m: "mK", a: "aK", h: ["hK1", "hK2", "hK3", "hK4"] }
  },
  limit: {
    act: { t: "tC", r: "rC", m: "mC", a: "aC", h: ["hC1", "hC2", "hC3", "hC4"] },
    pickF: { t: "tF", r: "rF", m: "mF", a: "aF", h: ["hF1", "hF2", "hF3", "aF"] },
    pickN: { t: "tN", r: "rN", m: "mN", a: "aN", h: ["hN1", "hN2", "hN3", "hN4"] }
  },
  days: {
    act: { t: "tM", r: "rM", m: "mM", a: "aM", h: ["hM1", "hM2", "hM3", "hM4"] },
    pickD: { t: "tY", r: "rY", m: "mY", a: "aY", h: ["hY1", "hY2", "hY3", "hY4"] }
  },
  births: {
    act: { t: "tB", r: "rB", m: function (j) { return j.out ? "mBy" : "mB"; }, a: "aB", h: ["hB1", "hB2", "hB3", "hB4"] },
    pickT: { t: "tT", r: "rT", m: "mT", a: "aT", h: ["hT1", "hT2", "hT3", "hT4"] }
  }
};
var SAYM = { one: "sTapOne", two: "sTapTwo", many: "sTapMany", seg: "sTapSeg", col: "sTapCol", scrub: "sTapMon" };
var TIPM = { one: "tapPt", two: "tapPt", many: "tapPt", seg: "tapSeg", col: "tapCol", scrub: "tapMon" };

/* what the read-out box says: [line 1, line 2, line 3] or null */
function readLines(r, w) {
  var G = gOf(r), Q = r.W, p, s;
  if (r.sel === "col") {
    if (w.col < 0) return null;
    var sc = sOf(G, "usa").v[w.col] + sOf(G, "china").v[w.col] + sOf(G, "russia").v[w.col], wd = sOf(G, "world").v[w.col];
    return [tr("cThree"), ab(G, Math.round(sc / 10) * 10), tr("cWorld", { v: ab(G, wd) })];
  }
  if (r.sel === "seg") { if (w.seg < 0) return null; return [YRS[w.seg] + " → " + YRS[w.seg + 1], segText(Q.diffs[w.seg - Q.ia]), tr(G.y)]; }
  if (r.sel === "scrub") { if (w.mon < 0) return null; return [G.full[w.mon], ab(G, G.series[0].v[w.mon]), tr(G.y)]; }
  if (!w.pts.length) return null;
  p = w.pts[w.pts.length - 1]; s = sOf(G, p[0]);
  if (r.sel === "two" && w.pts.length === 2) {
    var p0 = w.pts[0], p1 = w.pts[1];
    return [sName(p0[0]), G.full[p0[1]] + ": " + ab(G, sOf(G, p0[0]).v[p0[1]]), G.full[p1[1]] + ": " + ab(G, sOf(G, p1[0]).v[p1[1]])];
  }
  return [sName(p[0]) + " · " + G.full[p[1]], ab(G, s.v[p[1]]), r.sel === "many" ? tr("nSel", { n: w.pts.length }) : tr(G.y)];
}
function ring(g, x, y, rr) { el("circle", { cx: x, cy: y, r: rr, fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "10 7" }, g); }
function pbox(g, x, y, w, h) { el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g); }
function readCard(g, x, y, w, h, ln) {
  pbox(g, x, y, w, h);
  if (ln[0]) txt(g, ln[0], x + 18, y + 38, { size: "micro", weight: REG, fill: C.inkSoft, maxw: w - 36, sizes: ["micro", "tick"] });
  if (ln[1]) txt(g, ln[1], x + 18, y + 88, { size: "prompt", fill: C.ink, maxw: w - 36, sizes: ["prompt", "label", "micro", "tick"] });
  if (ln[2]) txt(g, ln[2], x + 18, y + 126, { size: "tick", weight: REG, fill: C.inkSoft, maxw: w - 36, sizes: ["tick"] });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { pts: [], col: -1, seg: -1, mon: -1 }; },
  task: function (r, id, w) { return tr(CF[r.k][id].t, slots(r, w)); },
  say: function (r, id, w) { return isPick(id) ? tr("sPick") : tr(SAYM[r.sel], slots(r, w)); },
  ready: function (r, id, w) {
    if (r.sel === "col") return w.col >= 0;
    if (r.sel === "seg") return w.seg >= 0;
    if (r.sel === "scrub") return w.mon >= 0;
    if (r.sel === "two") return w.pts.length === 2;
    return w.pts.length >= 1;
  },
  judge: function (r, id, w) {
    var G = gOf(r), Q = r.W, p, i;
    if (r.k === "read" || r.k === "days") {
      p = w.pts[0]; if (p && p[0] === r.s && p[1] === Q.i) return null;
      return { tm: p ? G.full[p[1]] : "", tv: p ? fv(G, sOf(G, p[0]).v[p[1]]) : "" };
    }
    if (r.k === "range") { if (w.pts.length === 2 && w.pts[0][1] === Q.hi && w.pts[1][1] === Q.lo) return null; return { first: !(w.pts[0] && w.pts[0][1] === Q.hi) }; }
    if (r.k === "rise") { if (w.seg === Q.best) return null; return { td: w.seg >= 0 ? Q.diffs[w.seg - Q.ia] : 0 }; }
    if (r.k === "dips") {
      var got = w.pts.map(function (q) { return q[1]; }), extra = got.filter(function (x) { return Q.dips.indexOf(x) < 0; }), miss = Q.dips.filter(function (x) { return got.indexOf(x) < 0; });
      if (!extra.length && !miss.length) return null;
      return { extra: extra.length > 0, ty: extra.length ? YRS[extra[0]] : "" };
    }
    if (r.k === "limit") { if (w.col === Q.i) return null; return { tm: w.col >= 0 ? G.full[w.col] : "" }; }
    if (Q.acc.indexOf(w.mon) >= 0) return null;
    return { tm: G.full[w.mon], tv: fv(G, G.series[0].v[w.mon]), out: M36[w.mon].slice(-4) !== String(r.yr) };
  },
  reveal: function (r, id, w) {
    var Q = r.W;
    if (r.k === "read" || r.k === "days") w.pts = [[r.s, Q.i]];
    else if (r.k === "range") w.pts = [[r.s, Q.hi], [r.s, Q.lo]];
    else if (r.k === "rise") w.seg = Q.best;
    else if (r.k === "dips") w.pts = Q.dips.map(function (i) { return [r.s, i]; });
    else if (r.k === "limit") w.col = Q.i;
    else w.mon = Q.best;
  },
  pick: function (r, id) {
    var G = gOf(r), Q = r.W, ri = RR.indexOf(r), po = (ri * 2 + 1) % 3, ks = G.series.map(function (q) { return q.k; });
    if (id === "pickA") return arrange([tr("oMax"), tr("oMin"), tr("oDay")], 0, po);
    if (id === "pickV") { var o = ks.map(sName); o.push(tr("oSame")); return { opts: o, ans: o[Q.ans] }; }
    if (id === "pickS") { var sv = [G.yStep / 2, G.yStep, G.yStep * 2].map(function (x) { return fv(G, x); }); return { opts: sv, ans: fv(G, G.yStep) }; }
    if (id === "pickK") return arrange([tr("oAlw"), tr("oDip"), tr("oCant")], 1, po);
    if (id === "pickF") { var fo = ["1 / 4", "1 / 2", "3 / 4"]; return { opts: fo, ans: fo[Q.ans] }; }   /* spaced on purpose: the shell stacks a bare a/b into a numerator over a denominator, whose text boxes collide */
    if (id === "pickN") return arrange([tr("oOth"), tr("oZero", { n: sName("nepal") }), tr("oFew")], 0, po);
    if (id === "pickD") return arrange([tr("oYes"), tr("oDays"), tr("oOnly", { s: sName(r.s) })], 1, po);
    var ws = WIN.map(function (x) { return tr("oWin", { a: MON[x[0]], b: MON[x[1]] }); });
    return { opts: ws, ans: ws[Q.low] };
  },
  truth: function (r) {
    var Q = r.W;
    if (r.k === "read") return fv(null, Q.v);
    if (r.k === "range") return Q.tie ? "same" : Q.best;
    if (r.k === "rise") return YRS[Q.best] + "-" + YRS[Q.best + 1];
    if (r.k === "dips") return Q.ys;
    if (r.k === "limit") return "other countries are not shown";
    if (r.k === "days") return "rainy days, not mm";
    return MON[WIN[Q.low][0]] + "-" + MON[WIN[Q.low][1]];
  },
  msg: function (r, id, kind, j) {
    var c = CF[r.k][id], key = kind === "right" ? c.r : kind === "ans" ? c.a : (typeof c.m === "function" ? c.m(j || {}) : c.m);
    return tr(key, slots(r, S.w, j));
  },
  hints: function (r, id, w) { var P = slots(r, w); return CF[r.k][id].h.map(function (k) { return tr(k, P); }); },
  working: function (r) {
    var G = gOf(r), Q = r.W, P = slots(r, null), k = r.k, ps;
    if (k === "read") return [tr("wR1a"), tr("wR1b", P), tr("wR1c")];
    if (k === "range") {
      var ks = G.series.map(function (q) { return q.k; });
      return [tr("wV1", { x: sName(Q.best), h: Q.rg[Q.best].h, l: Q.rg[Q.best].l, d: Q.rg[Q.best].d }), tr("wV1", { x: sName(Q.other), h: Q.rg[Q.other].h, l: Q.rg[Q.other].l, d: Q.rg[Q.other].d }), tr("wV3")];
    }
    if (k === "rise") { P.y1 = YRS[Q.ia + 1]; P.y2 = YRS[Q.ia + 2]; P.y3 = YRS[Q.ia + 3]; P.c1 = sgn(Q.diffs[0]); P.c2 = sgn(Q.diffs[1]); P.c3 = sgn(Q.diffs[2]); return [tr("wR3a", P), tr("wR3b", P), tr("wR3c")]; }
    if (k === "dips") return [tr("wD1", P), tr("wD2"), tr("wD3")];
    if (k === "limit") return [tr("wC1", P), tr("wC2", P), tr("wC3", P)];
    if (k === "days") return [tr("wM1", P), tr("wM2"), tr("wM3")];
    return [tr("wB1", P), tr("wB2", P), tr("wB3", P)];
  },
  checkKey: function () { return "check"; },
  snap: function (r, w) {
    var G = gOf(r), Q = r.W;
    return {
      graph: r.g, round: r.k,
      selected: w.pts.map(function (p) { return { series: p[0], x: G.full[p[1]], value: sOf(G, p[0]).v[p[1]] }; }),
      column: w.col >= 0 ? G.full[w.col] : null, segment: w.seg >= 0 ? [YRS[w.seg], YRS[w.seg + 1]] : null, month: w.mon >= 0 ? G.full[w.mon] : null
    };
  },
  taps: function (r, id, w) {
    if (isPick(id)) return [];
    var Q = r.W;
    if (r.k === "read" || r.k === "days") return ["pt:" + r.s + ":" + Q.i];
    if (r.k === "range") return ["pt:" + r.s + ":" + Q.hi, "pt:" + r.s + ":" + Q.lo];
    if (r.k === "rise") return ["seg:" + Q.best];
    if (r.k === "dips") return Q.dips.map(function (i) { return "pt:" + r.s + ":" + i; });
    if (r.k === "limit") return ["col:" + Q.i];
    return ["m:" + Q.best];
  },
  onDrag: function (id, phase, pt) {   /* slide a finger along the births line */
    if (id !== "scrub") return;
    var w = S.w, i = Math.max(0, Math.min(LAY.n - 1, Math.floor((pt.x - LAY.x0) / (LAY.x1 - LAY.x0) * LAY.n)));
    if ((phase === "start" || phase === "move") && w.mon !== i) { w.mon = i; sfx.tick(); note(); }
  },
  hero: function (g, x, y, w, h) {   /* the intro example: a small two-line graph from the temperature data, drawn only while there is no Gemini picture */
    if (IMG.hero) return;
    var G = GR.temp, x0 = x + 44, x1 = x + w - 30, y0 = y + 34, y1 = y + h - 44;
    function X(i) { return x0 + (x1 - x0) * (i + 0.5) / G.n; }
    function Y(v) { return y1 - (v - G.yMin) / (G.yMax - G.yMin) * (y1 - y0); }
    for (var t = 0; t <= 4; t++) el("line", { x1: x0, x2: x1, y1: y1 - t * (y1 - y0) / 4, y2: y1 - t * (y1 - y0) / 4, stroke: t ? "#C9D2DE" : C.ink, "stroke-width": t ? 2 : 4 }, g);
    el("line", { x1: x0, x2: x0, y1: y0, y2: y1, stroke: C.ink, "stroke-width": 4 }, g);
    G.series.forEach(function (s) {
      polyline(g, s.v.map(function (v, i) { return [X(i), Y(v)]; }), s.col, 6);
      s.v.forEach(function (v, i) { marker(g, s.shape, X(i), Y(v), 9, s.col); });
    });
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), act = !isPick(id), G = gOf(r), Q = r.W, closed = S.closed, i;
    var foc = closed ? "all" : r.foc[S.si], ph = r.ph[S.si];
    var PW = act ? 290 : 250, px = bw - 40 - PW, pbw = px - 56, pbh = bh - 130;
    /* the title strip: the graph's title (its first thing to read) and which of the two steps this is */
    var tmax = bw - 80 - 260 - 24, ttl = tr(G.t), tsz = ["label", "micro", "tick"];
    txt(g, ttl, 40, 76, { size: "label", fill: C.ink, maxw: tmax, sizes: tsz });
    if (id === "pickA") { var tw = Math.min(tmax, measure(ttl, T[fitSize(ttl, tmax, tsz)])); el("line", { x1: 40, x2: 40 + tw, y1: 87, y2: 87, stroke: C.purple, "stroke-width": 5, "stroke-linecap": "round" }, g); }
    var cx = bw - 40 - 260;
    el("rect", { x: cx, y: 40, width: 260, height: 48, rx: 24, fill: ph === 1 ? C.accentPale : C.warmPale, stroke: ph === 1 ? C.accent : C.warm, "stroke-width": 3 }, g);
    txt(g, tr(ph === 1 ? "ph1" : "ph2"), cx + 130, 75, { size: "label", anchor: "middle", fill: ph === 1 ? C.accentDark : C.warmDark, maxw: 232, sizes: tsz });
    /* the graph: axes, grid and tick labels are the shell's; every point below is placed from the data */
    var slot = (pbw - G.left - G.right) / G.n, every = G.years && slot < 68 ? 2 : 1, cats = [];
    for (i = 0; i < G.n; i++) cats.push(G.lab(i, every));
    var pf = plotFrame(g, 40, 96, pbw, pbh, { cats: cats, yMin: G.yMin, yMax: G.yMax, yStep: G.yStep, yFmt: G.yFmt, xTitle: tr(G.x), yTitle: tr(G.y), left: G.left, right: G.right, top: 22, bottom: 84 });
    LAY = { x0: pf.x0, x1: pf.x1, n: G.n };
    var sw = (pf.x1 - pf.x0) / G.n, mr = G.dot || 13;
    /* underlays: the part of the graph the question is about */
    if (id === "pickS") {
      var yb = pf.Y(G.yMin), yt = pf.Y(G.yMin + G.yStep);
      el("rect", { x: pf.x0, y: yt, width: pf.x1 - pf.x0, height: yb - yt, fill: C.purple, "fill-opacity": 0.13, stroke: C.purple, "stroke-width": 3, "stroke-dasharray": "10 7" }, g);
      txt(g, "?", pf.x1 - 22, (yb + yt) / 2 + 11, { size: "label", anchor: "end", fill: C.purple });
    }
    if (r.sel === "seg") {
      el("rect", { x: pf.X(Q.ia), y: pf.y0, width: pf.X(Q.ib) - pf.X(Q.ia), height: pf.y1 - pf.y0, fill: C.purple, "fill-opacity": 0.07 }, g);
      if (w.seg >= 0) el("rect", { x: pf.X(w.seg), y: pf.y0, width: pf.X(w.seg + 1) - pf.X(w.seg), height: pf.y1 - pf.y0, fill: C.purple, "fill-opacity": 0.2, stroke: C.purple, "stroke-width": 3, "stroke-dasharray": "10 7" }, g);
    }
    if (r.sel === "col" && w.col >= 0) el("rect", { x: pf.X(w.col) - sw / 2, y: pf.y0, width: sw, height: pf.y1 - pf.y0, fill: C.purple, "fill-opacity": 0.13 }, g);
    if (r.sel === "scrub" && w.mon >= 0) el("line", { x1: pf.X(w.mon), x2: pf.X(w.mon), y1: pf.y0, y2: pf.y1, stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "10 7" }, g);
    /* the lines and their markers: the series the question is about is drawn last and strong, the others pale */
    var ord = G.series.slice(); if (foc !== "all") ord.sort(function (a, b) { return (a.k === foc ? 1 : 0) - (b.k === foc ? 1 : 0); });
    ord.forEach(function (s) {
      var on = foc === "all" || foc === s.k, gs = grp(g, on ? { "pointer-events": "none" } : { opacity: 0.28, "pointer-events": "none" });
      var pts = s.v.map(function (v, n) { return [pf.X(n), pf.Y(v)]; });
      polyline(gs, pts, s.col, G.dot ? 6 : on ? 7 : 4);
      pts.forEach(function (p) { marker(gs, G.dot ? "circle" : s.shape, p[0], p[1], on ? mr : mr * 0.72, s.col); });
    });
    /* rings: what the child selected, and the points a question points at */
    var rg = w.pts.slice(), keys;
    if (r.k === "range" && id === "pickV") G.series.forEach(function (s) { rg.push([s.k, Q.rg[s.k].hi], [s.k, Q.rg[s.k].lo]); });
    if (r.sel === "col" && w.col >= 0) { keys = id === "pickF" ? [r.s, "world"] : id === "pickN" ? ["usa", "china", "russia"] : G.series.map(function (s) { return s.k; }); keys.forEach(function (k) { rg.push([k, w.col]); }); }
    if (r.sel === "scrub" && w.mon >= 0) rg.push([r.s, w.mon]);
    rg.forEach(function (p) { ring(g, pf.X(p[1]), pf.Y(sOf(G, p[0]).v[p[1]]), mr + 9); });
    /* the taps: only the series the question is about can be tapped; once the round is over every point can be read */
    if (act || closed) {
      if (r.sel === "col") for (i = 0; i < G.n; i++) {
        var cg = grp(g); el("rect", { x: pf.X(i) - sw / 2, y: pf.y0 - 6, width: sw, height: pf.y1 - pf.y0 + 6, fill: "transparent" }, cg);
        mkTap(cg, "col:" + i, G.full[i], (function (n) { return TP(function () { S.w.col = n; sfx.tick(); note(); }); })(i), false);
      } else if (r.sel === "seg") for (i = Q.ia; i < Q.ib; i++) {
        var sg = grp(g); el("rect", { x: pf.X(i), y: pf.y0 - 6, width: pf.X(i + 1) - pf.X(i), height: pf.y1 - pf.y0 + 6, fill: "transparent" }, sg);
        mkTap(sg, "seg:" + i, YRS[i] + " - " + YRS[i + 1], (function (n) { return TP(function () { S.w.seg = n; sfx.tick(); note(); }); })(i), false);
      } else if (r.sel === "scrub") for (i = 0; i < G.n; i++) {
        var mg = grp(g, { "data-drag": "scrub" }); el("rect", { x: pf.X(i) - sw / 2, y: pf.y0 - 6, width: sw, height: pf.y1 - pf.y0 + 6, fill: "transparent" }, mg);
        mkTap(mg, "m:" + i, G.full[i], (function (n) { return TP(function () { S.w.mon = n; sfx.tick(); note(); }); })(i), false);
      } else ord.forEach(function (s) {
        if (!closed && foc !== "all" && foc !== s.k) return;
        s.v.forEach(function (v, n) {
          var pg = grp(g); el("circle", { cx: pf.X(n), cy: pf.Y(v), r: 30, fill: "transparent" }, pg);
          mkTap(pg, "pt:" + s.k + ":" + n, sName(s.k) + " " + G.full[n], TP(function () { tapPt(s.k, n); }), false);
        });
      });
    }
    /* the right-hand panel: the legend (marker shape + name; the values of a chosen year in a column pick) and the read-out box */
    var py = 100, rh = 38, lh = G.series.length * rh + 14, colv = r.sel === "col" && w.col >= 0;
    pbox(g, px, py, PW, lh);
    G.series.forEach(function (s, k) {
      var cy = py + 7 + rh * k + rh / 2, vt = colv ? String(s.v[w.col]) : "", vw = colv ? 84 : 0;
      if (foc !== "all" && foc === s.k) el("rect", { x: px + 6, y: cy - rh / 2 + 2, width: PW - 12, height: rh - 4, rx: 14, fill: C.accentPale }, g);
      marker(g, G.dot ? "circle" : s.shape, px + 30, cy, 11, s.col);
      txt(g, sName(s.k), px + 56, cy + T.label * 0.35, { size: "label", fill: C.ink, maxw: PW - 56 - 14 - vw, sizes: ["label", "micro", "tick"] });
      if (colv) txt(g, vt, px + PW - 16, cy + T.label * 0.35, { size: "label", anchor: "end", fill: C.ink, maxw: vw, sizes: ["label", "micro", "tick"] });
    });
    var by = py + lh, ln = readLines(r, w);
    if (ln) { readCard(g, px, by + 10, PW, 142, ln); by += 152; }
    else if (act && !closed) {
      var tl = wrapLines(tr(TIPM[r.sel]), PW - 36, T.micro);
      pbox(g, px, by + 10, PW, 30 + tl.length * 40); tl.forEach(function (t, k) { txt(g, t, px + 18, by + 10 + 42 + k * 40, { size: "micro", weight: REG, fill: C.inkSoft }); }); by += 20 + 30 + tl.length * 40;
    }
    var free = bh - 40 - by - 10;
    if (free >= 130) { var ps = Math.min(PW - 40, free - 16, 170); picture(g, G.pic, px + (PW - ps) / 2, by + 10 + (free - ps) / 2, ps, ps, { fit: "meet" }); }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "graph_interpreter" });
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
