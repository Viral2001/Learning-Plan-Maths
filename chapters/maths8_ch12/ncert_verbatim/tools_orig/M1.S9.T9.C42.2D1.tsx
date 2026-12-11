// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch12_viral_newtools/class8_ch12_frequency_table_lab.html ("Frequency Table Lab", M1.S6.T6.C30.2D1; the HTML's own id was class8_ch12_frequency_table_lab).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S6.T6.C30.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Frequency Table Lab board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Frequency Table Lab"></svg>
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

/* Frequency Table Lab · M1.S6.T6.C30.2D1 · CBSE Class 8 NCERT Ganita Prakash Part II ch 5 "Tales by Dots and Lines" (plan chapter 12).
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
var TOOL_ID = "M1.S6.T6.C30.2D1", DONE_ID = TOOL_ID + ".DONE";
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


/* ---------------------------------------------------------------- Frequency Table Lab - words (en / hi / gu) */
Object.assign(STR, {
  title: ["Frequency Table Lab", "बारंबारता सारणी प्रयोगशाला", "આવૃત્તિ કોષ્ટક પ્રયોગશાળા"],
  blurb: ["Change the frequencies and watch the total, mean and median change.", "बारंबारता बदलो और कुल, माध्य व माध्यक को बदलते देखो।", "આવૃત્તિ બદલો અને કુલ, સરેરાશ અને મધ્યસ્થને બદલાતાં જુઓ."],
  finishTitle: ["Every frequency counts", "हर बारंबारता गिनी जाती है", "દરેક આવૃત્તિ ગણાય છે"],
  /* the table */
  rowNum: ["Number", "संख्या", "સંખ્યા"], rowFreq: ["Frequency", "बारंबारता", "આવૃત્તિ"],
  rowProd: ["Number × Frequency", "संख्या × बारंबारता", "સંખ્યા × આવૃત્તિ"], rowCum: ["Cumulative", "संचयी", "સંચયી"],
  rowThrow: ["Throws", "प्रयास", "પ્રયાસ"], rowThrowProd: ["Throws × Frequency", "प्रयास × बारंबारता", "પ્રયાસ × આવૃત્તિ"],
  colTotal: ["Total", "कुल", "કુલ"],
  /* the chips above the table */
  cN: ["Students: {n}", "विद्यार्थी: {n}", "વિદ્યાર્થી: {n}"], cNQ: ["Students: ?", "विद्यार्थी: ?", "વિદ્યાર્થી: ?"],
  cSo: ["So far: {n}", "अब तक: {n}", "અત્યાર સુધી: {n}"], cGoal: ["Goal: {n}", "लक्ष्य: {n}", "લક્ષ્ય: {n}"],
  cTot: ["Total: {t}", "कुल: {t}", "કુલ: {t}"], cTotQ: ["Total: ?", "कुल: ?", "કુલ: ?"],
  cCols: ["Columns: {n}", "स्तंभ: {n}", "સ્તંભ: {n}"],
  cMean: ["Mean ≈ {m}", "माध्य ≈ {m}", "સરેરાશ ≈ {m}"], cMeanEq: ["Mean = {m}", "माध्य = {m}", "સરેરાશ = {m}"], cMeanQ: ["Mean = ?", "माध्य = ?", "સરેરાશ = ?"],
  cMed: ["Median = {m}", "माध्यक = {m}", "મધ્યસ્થ = {m}"], cMid: ["Middle: {a} and {b}", "बीच के: {a} और {b}", "વચ્ચેના: {a} અને {b}"],
  /* controls */
  all1: ["All 1", "सब 1", "બધા 1"], capSel: ["Frequency of {x}", "{x} की बारंबारता", "{x} ની આવૃત્તિ"],
  capNone: ["Tap a column first", "पहले एक स्तंभ चुनो", "પહેલાં એક સ્તંભ પસંદ કરો"],
  /* tasks */
  tAdd: ["Tap each frequency to add it to the total.", "कुल में जोड़ने के लिए हर बारंबारता पर टैप करो।", "કુલમાં ઉમેરવા દરેક આવૃત્તિ પર ટેપ કરો."],
  tTot: ["How many students are in the class?", "कक्षा में कितने विद्यार्थी हैं?", "વર્ગમાં કેટલા વિદ્યાર્થીઓ છે?"],
  tMn: ["Look at the column of number {x}. How many students have {x} people in the family?", "संख्या {x} का स्तंभ देखो। कितने विद्यार्थियों के परिवार में {x} लोग हैं?", "સંખ્યા {x} નો સ્તંભ જુઓ. કેટલા વિદ્યાર્થીઓના કુટુંબમાં {x} લોકો છે?"],
  tTc: ["Change the frequencies so that the class has {g} students.", "बारंबारताएँ ऐसे बदलो कि कक्षा में {g} विद्यार्थी हों।", "આવૃત્તિઓ એવી બદલો કે વર્ગમાં {g} વિદ્યાર્થીઓ થાય."],
  tPr: ["Tap each column to multiply Number × Frequency.", "संख्या × बारंबारता निकालने के लिए हर स्तंभ पर टैप करो।", "સંખ્યા × આવૃત્તિ મેળવવા દરેક સ્તંભ પર ટેપ કરો."],
  tMe: ["The total is {t} and there are {n} students. What is the mean?", "कुल {t} है और {n} विद्यार्थी हैं। माध्य क्या है?", "કુલ {t} છે અને {n} વિદ્યાર્થીઓ છે. સરેરાશ કેટલી છે?"],
  tTr: ["Adding the {c} numbers and dividing by {c} gives {pm}. Is that the mean?", "{c} संख्याएँ जोड़कर {c} से भाग देने पर {pm} मिलता है। क्या यही माध्य है?", "{c} સંખ્યાઓ ઉમેરી {c} વડે ભાગતાં {pm} મળે છે. શું એ જ સરેરાશ છે?"],
  tA1: ["Make every frequency 1 and watch the mean.", "हर बारंबारता 1 करो और माध्य देखो।", "દરેક આવૃત્તિ 1 કરો અને સરેરાશ જુઓ."],
  tUpP: ["More students have {x} people in the family. What happens to the mean?", "और विद्यार्थियों के परिवार में {x} लोग हैं। माध्य का क्या होगा?", "વધુ વિદ્યાર્થીઓના કુટુંબમાં {x} લોકો છે. સરેરાશનું શું થશે?"],
  tUp: ["Change a frequency so that the mean is more than {g}.", "बारंबारता ऐसे बदलो कि माध्य {g} से ज़्यादा हो।", "આવૃત્તિ એવી બદલો કે સરેરાશ {g} કરતાં વધુ થાય."],
  tCm: ["Add the frequencies from the left. Tap the columns in order.", "बाईं ओर से बारंबारताएँ जोड़ो। स्तंभों पर क्रम से टैप करो।", "ડાબેથી આવૃત્તિઓ ઉમેરો. સ્તંભો પર ક્રમમાં ટેપ કરો."],
  tLoc: ["The median uses the {a} and {b} students. Tap their column.", "माध्यक {a} और {b} विद्यार्थी से मिलता है। उनका स्तंभ चुनो।", "મધ્યસ્થ {a} અને {b} વિદ્યાર્થીથી મળે છે. તેમનો સ્તંભ પસંદ કરો."],
  tLocD: ["Darts: the median is at the {a} and {b} students. Tap their column.", "डार्ट: माध्यक {a} और {b} विद्यार्थी पर है। उनका स्तंभ चुनो।", "ડાર્ટ: મધ્યસ્થ {a} અને {b} વિદ્યાર્થી પર છે. તેમનો સ્તંભ પસંદ કરો."],
  tMeD: ["All the throws add up to {t} for {n} students. What is the mean?", "{n} विद्यार्थियों के सभी प्रयास मिलाकर {t} हैं। माध्य क्या है?", "{n} વિદ્યાર્થીઓના બધા પ્રયાસ મળીને {t} છે. સરેરાશ કેટલી છે?"],
  /* pick options */
  oStud: ["{n} students", "{n} विद्यार्थी", "{n} વિદ્યાર્થીઓ"],
  oYesM: ["Yes, it is {pm}", "हाँ, यही {pm} है", "હા, તે {pm} છે"], oSm: ["No, it is smaller", "नहीं, यह कम है", "ના, તે ઓછી છે"], oLg: ["No, it is larger", "नहीं, यह ज़्यादा है", "ના, તે વધારે છે"],
  oUp: ["It goes up", "बढ़ेगा", "વધશે"], oDown: ["It goes down", "घटेगा", "ઘટશે"], oSame: ["It stays the same", "वही रहेगा", "એટલી જ રહેશે"],
  /* pill lines */
  sAdd: ["Tap a frequency to add it.", "जोड़ने के लिए बारंबारता पर टैप करो।", "ઉમેરવા આવૃત્તિ પર ટેપ કરો."],
  sPick: ["Choose your answer, then press Check.", "उत्तर चुनो, फिर जाँचें दबाओ।", "જવાબ પસંદ કરો, પછી તપાસો દબાવો."],
  sChg: ["Tap a column, then press + or −.", "स्तंभ पर टैप करो, फिर + या − दबाओ।", "સ્તંભ પર ટેપ કરો, પછી + કે − દબાવો."],
  sProd: ["Tap a column to multiply.", "गुणा करने के लिए स्तंभ पर टैप करो।", "ગુણાકાર માટે સ્તંભ પર ટેપ કરો."],
  sAll1: ["Press All 1, or use − on each column.", "सब 1 दबाओ, या हर स्तंभ पर − दबाओ।", "બધા 1 દબાવો, અથવા દરેક સ્તંભ પર − દબાવો."],
  sCm: ["Start with the first column on the left.", "बाईं ओर के पहले स्तंभ से शुरू करो।", "ડાબી બાજુના પહેલા સ્તંભથી શરૂ કરો."],
  sLoc: ["Find where the cumulative total reaches {an}.", "देखो संचयी कुल {an} तक कहाँ पहुँचता है।", "જુઓ સંચયી કુલ {an} સુધી ક્યાં પહોંચે છે."],
  sDart: ["Throws needed to hit the bull's eye, {n} students.", "{n} विद्यार्थियों को बुल्स आई लगाने में लगे प्रयास।", "{n} વિદ્યાર્થીઓને બુલ્સ આઇ લગાવવા જોઈતા પ્રયાસ."],
  sCmOrder: ["Start from the left: first column first.", "बाईं ओर से शुरू करो: पहला स्तंभ पहले।", "ડાબેથી શરૂ કરો: પહેલો સ્તંભ પહેલાં."],
  /* live notes after an action */
  nAdd: ["Added {k} of {c} frequencies.", "{c} में से {k} बारंबारताएँ जुड़ीं।", "{c} માંથી {k} આવૃત્તિઓ ઉમેરાઈ."],
  nTc: ["The total is {n}. The goal is {g}.", "कुल {n} है। लक्ष्य {g} है।", "કુલ {n} છે. લક્ષ્ય {g} છે."],
  nPr: ["Multiplied {k} of {c} columns.", "{c} में से {k} स्तंभों का गुणा हुआ।", "{c} માંથી {k} સ્તંભોનો ગુણાકાર થયો."],
  nMean: ["The mean is now {m}.", "अब माध्य {m} है।", "હવે સરેરાશ {m} છે."],
  nMM: ["Mean {m}, median {md}.", "माध्य {m}, माध्यक {md}।", "સરેરાશ {m}, મધ્યસ્થ {md}."],
  nCm: ["Added {k} of {c} columns.", "{c} में से {k} स्तंभ जुड़े।", "{c} માંથી {k} સ્તંભ ઉમેર્યા."],
  nLoc: ["Up to {v}: {c1} students.", "{v} तक: {c1} विद्यार्थी।", "{v} સુધી: {c1} વિદ્યાર્થીઓ."],
  /* the line under the table */
  wlMean: ["Mean = {t} ÷ {n} = ?", "माध्य = {t} ÷ {n} = ?", "સરેરાશ = {t} ÷ {n} = ?"], wlMeanF: ["Mean = {t} ÷ {n} {e} {m}", "माध्य = {t} ÷ {n} {e} {m}", "સરેરાશ = {t} ÷ {n} {e} {m}"],
  wlLoc: ["Before: {c0}. Up to here: {c1}. Looking for {an}.", "पहले: {c0}। यहाँ तक: {c1}। खोज: {an}।", "પહેલાં: {c0}. અહીં સુધી: {c1}. શોધ: {an}."],
  wlLoc0: ["Tap the column you think holds them.", "जिस स्तंभ में लगे, उस पर टैप करो।", "જે સ્તંભમાં લાગે તેના પર ટેપ કરો."],
  /* right / miss / answer */
  rAdd: ["Yes! All {c} frequencies are added.", "सही! सभी {c} बारंबारताएँ जुड़ गईं।", "સાચું! બધી {c} આવૃત્તિઓ ઉમેરાઈ ગઈ."],
  mAdd: ["{k} frequencies are still not added.", "{k} बारंबारताएँ अभी जुड़ी नहीं हैं।", "{k} આવૃત્તિઓ હજી ઉમેરાઈ નથી."],
  aAdd: ["Now all {c} frequencies are added.", "अब सभी {c} बारंबारताएँ जुड़ गईं।", "હવે બધી {c} આવૃત્તિઓ ઉમેરાઈ ગઈ."],
  rTot: ["Yes! The frequencies add up to {n}.", "सही! बारंबारताओं का योग {n} है।", "સાચું! આવૃત્તિઓનો સરવાળો {n} છે."],
  mTot: ["Not yet. Each frequency counts students: add them.", "अभी नहीं। हर बारंबारता विद्यार्थी गिनती है: उन्हें जोड़ो।", "હજી નહીં. દરેક આવૃત્તિ વિદ્યાર્થી ગણે છે: તેમને ઉમેરો."],
  aTot: ["The frequencies add up to {n} students.", "बारंबारताओं का योग {n} विद्यार्थी है।", "આવૃત્તિઓનો સરવાળો {n} વિદ્યાર્થીઓ છે."],
  rMn: ["Yes! {fq} students have {x} people in the family.", "सही! {fq} विद्यार्थियों के परिवार में {x} लोग हैं।", "સાચું! {fq} વિદ્યાર્થીઓના કુટુંબમાં {x} લોકો છે."],
  mMn: ["Not yet. Read the frequency under {x}.", "अभी नहीं। {x} के नीचे की बारंबारता पढ़ो।", "હજી નહીં. {x} નીચેની આવૃત્તિ વાંચો."],
  aMn: ["The frequency under {x} is {fq}: {fq} students.", "{x} के नीचे बारंबारता {fq} है: {fq} विद्यार्थी।", "{x} નીચે આવૃત્તિ {fq} છે: {fq} વિદ્યાર્થીઓ."],
  rTc: ["Yes! The class now has {n} students.", "सही! अब कक्षा में {n} विद्यार्थी हैं।", "સાચું! હવે વર્ગમાં {n} વિદ્યાર્થીઓ છે."],
  mTcL: ["The total is {n}. You need {d} more.", "कुल {n} है। {d} और चाहिए।", "કુલ {n} છે. {d} વધુ જોઈએ."],
  mTcM: ["The total is {n}. That is {d} too many.", "कुल {n} है। यह {d} ज़्यादा है।", "કુલ {n} છે. તે {d} વધારે છે."],
  aTc: ["Frequency of {x}: {fq0} → {fq}. The total is {n}.", "{x} की बारंबारता: {fq0} → {fq}। कुल {n} है।", "{x} ની આવૃત્તિ: {fq0} → {fq}. કુલ {n} છે."],
  rPr: ["Yes! The products add up to {t}.", "सही! गुणनफलों का योग {t} है।", "સાચું! ગુણાકારનો સરવાળો {t} છે."],
  mPr: ["{k} columns are still not multiplied.", "{k} स्तंभों का गुणा अभी बाकी है।", "{k} સ્તંભોનો ગુણાકાર હજી બાકી છે."],
  aPr: ["All products: {ps} = {t}.", "सभी गुणनफल: {ps} = {t}।", "બધા ગુણાકાર: {ps} = {t}."],
  rMe: ["Yes! {t} ÷ {n} {e} {m}.", "सही! {t} ÷ {n} {e} {m}।", "સાચું! {t} ÷ {n} {e} {m}."],
  mMe: ["Not yet. Divide the total by the number of students.", "अभी नहीं। कुल को विद्यार्थियों की संख्या से भाग दो।", "હજી નહીં. કુલને વિદ્યાર્થીઓની સંખ્યાથી ભાગો."],
  aMe: ["{t} ÷ {n} {e} {m}: the mean is {m}.", "{t} ÷ {n} {e} {m}: माध्य {m} है।", "{t} ÷ {n} {e} {m}: સરેરાશ {m} છે."],
  rTr: ["Yes! It ignores how often each number occurs.", "सही! यह नहीं देखता कि हर संख्या कितनी बार आती है।", "સાચું! તે જોતું નથી કે દરેક સંખ્યા કેટલી વાર આવે છે."],
  mTr: ["Not yet. Do all numbers occur equally often?", "अभी नहीं। क्या सभी संख्याएँ बराबर बार आती हैं?", "હજી નહીં. શું બધી સંખ્યાઓ સરખી વાર આવે છે?"],
  aTr: ["It is smaller: small numbers occur more often.", "यह कम है: छोटी संख्याएँ ज़्यादा बार आती हैं।", "તે ઓછી છે: નાની સંખ્યાઓ વધુ વાર આવે છે."],
  rA1: ["Yes! Each number once: {t} ÷ {n} {e} {m}.", "सही! हर संख्या एक बार: {t} ÷ {n} {e} {m}।", "સાચું! દરેક સંખ્યા એક વાર: {t} ÷ {n} {e} {m}."],
  mA1: ["{k} frequencies are not 1 yet. Press All 1.", "{k} बारंबारताएँ अभी 1 नहीं हैं। सब 1 दबाओ।", "{k} આવૃત્તિઓ હજી 1 નથી. બધા 1 દબાવો."],
  aA1: ["Every frequency is 1: {t} ÷ {n} {e} {m}.", "हर बारंबारता 1 है: {t} ÷ {n} {e} {m}।", "દરેક આવૃત્તિ 1 છે: {t} ÷ {n} {e} {m}."],
  rUpP: ["Yes! A big value that occurs more pulls the mean up.", "सही! बड़ा मान ज़्यादा बार आए तो माध्य बढ़ता है।", "સાચું! મોટું મૂલ્ય વધુ વાર આવે તો સરેરાશ વધે છે."],
  mUpP: ["Not yet. Is {x} bigger than the mean {m}?", "अभी नहीं। क्या {x}, माध्य {m} से बड़ा है?", "હજી નહીં. શું {x}, સરેરાશ {m} કરતાં મોટું છે?"],
  aUpP: ["{x} is above the mean {m}: more of them raise it.", "{x}, माध्य {m} से बड़ा है: ज़्यादा होने से माध्य बढ़ता है।", "{x}, સરેરાશ {m} કરતાં મોટું છે: વધુ હોવાથી સરેરાશ વધે છે."],
  rUp: ["Yes! The mean is {m}, but the median is still {md}.", "सही! माध्य {m} है, पर माध्यक अब भी {md} है।", "સાચું! સરેરાશ {m} છે, પણ મધ્યસ્થ હજી {md} છે."],
  rUp2: ["Yes! The mean is {m} and the median is {md}.", "सही! माध्य {m} है और माध्यक {md} है।", "સાચું! સરેરાશ {m} છે અને મધ્યસ્થ {md} છે."],
  mUp: ["The mean is {m}. It must be more than {g}.", "माध्य {m} है। यह {g} से ज़्यादा होना चाहिए।", "સરેરાશ {m} છે. તે {g} કરતાં વધુ હોવી જોઈએ."],
  aUp: ["Frequency of {x} goes up to {fq}: the mean is {m}.", "{x} की बारंबारता {fq} हो गई: माध्य {m} है।", "{x} ની આવૃત્તિ {fq} થઈ: સરેરાશ {m} છે."],
  rCm: ["Yes! The cumulative totals end at {n}.", "सही! संचयी कुल {n} पर पूरे होते हैं।", "સાચું! સંચયી કુલ {n} પર પૂરા થાય છે."],
  mCm: ["{k} columns are not added yet.", "{k} स्तंभ अभी नहीं जुड़े।", "{k} સ્તંભ હજી ઉમેરાયા નથી."],
  aCm: ["Cumulative: {cs}.", "संचयी: {cs}।", "સંચયી: {cs}."],
  rLoc: ["Yes! The {a} and {b} are both at {v}: the median is {v}.", "सही! {a} और {b} दोनों {v} पर हैं: माध्यक {v} है।", "સાચું! {a} અને {b} બંને {v} પર છે: મધ્યસ્થ {v} છે."],
  mLocLow: ["Only {c1} students up to {v}: not at {an} yet.", "{v} तक केवल {c1} विद्यार्थी: {an} तक नहीं पहुँचे।", "{v} સુધી ફક્ત {c1} વિદ્યાર્થીઓ: {an} સુધી પહોંચ્યા નથી."],
  mLocHigh: ["{c0} students are already before {v}: go left.", "{v} से पहले ही {c0} विद्यार्थी हैं: बाईं ओर देखो।", "{v} પહેલાં જ {c0} વિદ્યાર્થીઓ છે: ડાબે જુઓ."],
  aLoc: ["The total passes {an} at {v} ({c1}): the median is {v}.", "कुल {v} पर {an} पार करता है ({c1}): माध्यक {v} है।", "કુલ {v} પર {an} પાર કરે છે ({c1}): મધ્યસ્થ {v} છે."],
  /* hint ladder (orienting, strategic, specific, bottom-out) */
  hAdd1: ["Each frequency counts the students with that number.", "हर बारंबारता उस संख्या वाले विद्यार्थियों को गिनती है।", "દરેક આવૃત્તિ તે સંખ્યાવાળા વિદ્યાર્થીઓને ગણે છે."],
  hAdd2: ["To find the total, add all the frequencies.", "कुल निकालने के लिए सारी बारंबारताएँ जोड़ो।", "કુલ શોધવા બધી આવૃત્તિઓ ઉમેરો."],
  hAdd3: ["Tap all {c} frequencies. {k} are left.", "सभी {c} बारंबारताओं पर टैप करो। {k} बाकी हैं।", "બધી {c} આવૃત્તિઓ પર ટેપ કરો. {k} બાકી છે."],
  hAdd4: ["{s} = {n}. Tap every frequency.", "{s} = {n}। हर बारंबारता पर टैप करो।", "{s} = {n}. દરેક આવૃત્તિ પર ટેપ કરો."],
  hTot1: ["The total is the number of students in the class.", "कुल कक्षा के विद्यार्थियों की संख्या है।", "કુલ એટલે વર્ગના વિદ્યાર્થીઓની સંખ્યા."],
  hTot2: ["Frequencies count students, so add the frequencies.", "बारंबारताएँ विद्यार्थी गिनती हैं, इसलिए उन्हें जोड़ो।", "આવૃત્તિઓ વિદ્યાર્થી ગણે છે, તેથી તેમને ઉમેરો."],
  hTot3: ["Do not add the numbers in the top row.", "ऊपर की पंक्ति की संख्याएँ मत जोड़ो।", "ઉપરની હરોળની સંખ્યાઓ ન ઉમેરો."],
  hEq: ["{s} = {n}.", "{s} = {n}।", "{s} = {n}."],
  hMn1: ["Frequency tells how many times a number occurs.", "बारंबारता बताती है कि संख्या कितनी बार आती है।", "આવૃત્તિ કહે છે કે સંખ્યા કેટલી વાર આવે છે."],
  hMn2: ["Find {x} in the top row.", "ऊपर की पंक्ति में {x} खोजो।", "ઉપરની હરોળમાં {x} શોધો."],
  hMn3: ["Read the frequency just below {x}.", "{x} के ठीक नीचे की बारंबारता पढ़ो।", "{x} ની બરાબર નીચેની આવૃત્તિ વાંચો."],
  hMn4: ["It is {fq}: {fq} students have {x} people in the family.", "यह {fq} है: {fq} विद्यार्थियों के परिवार में {x} लोग हैं।", "તે {fq} છે: {fq} વિદ્યાર્થીઓના કુટુંબમાં {x} લોકો છે."],
  hTc1: ["The total is the sum of all the frequencies.", "कुल सभी बारंबारताओं का योग है।", "કુલ એ બધી આવૃત્તિઓનો સરવાળો છે."],
  hTc2: ["Now the total is {n}. The goal is {g}.", "अभी कुल {n} है। लक्ष्य {g} है।", "હાલ કુલ {n} છે. લક્ષ્ય {g} છે."],
  hTc3: ["Change one frequency by {d}: tap its column, then + or −.", "एक बारंबारता {d} से बदलो: उसके स्तंभ पर टैप करो, फिर + या −।", "એક આવૃત્તિ {d} થી બદલો: તેના સ્તંભ પર ટેપ કરો, પછી + કે −."],
  hTc4: ["Tap the column of {x} and make {fq} into {g2}.", "{x} के स्तंभ पर टैप करो और {fq} को {g2} बनाओ।", "{x} ના સ્તંભ પર ટેપ કરો અને {fq} ને {g2} બનાવો."],
  hPr1: ["Each number occurs as many times as its frequency.", "हर संख्या उतनी बार आती है जितनी उसकी बारंबारता है।", "દરેક સંખ્યા તેની આવૃત્તિ જેટલી વાર આવે છે."],
  hPr2: ["Multiply Number × Frequency in every column.", "हर स्तंभ में संख्या × बारंबारता निकालो।", "દરેક સ્તંભમાં સંખ્યા × આવૃત્તિ કરો."],
  hPr3: ["Tap a column to see its product. Do all {c}.", "गुणनफल देखने के लिए स्तंभ पर टैप करो। सभी {c} करो।", "ગુણાકાર જોવા સ્તંભ પર ટેપ કરો. બધા {c} કરો."],
  hPr4: ["{e1}, {e2} ... tap every column.", "{e1}, {e2} ... हर स्तंभ पर टैप करो।", "{e1}, {e2} ... દરેક સ્તંભ પર ટેપ કરો."],
  hMe1: ["Mean = total of all the values ÷ number of values.", "माध्य = सभी मानों का योग ÷ मानों की संख्या।", "સરેરાશ = બધાં મૂલ્યોનો સરવાળો ÷ મૂલ્યોની સંખ્યા."],
  hMe2: ["The total is {t}. There are {n} students.", "कुल {t} है। विद्यार्थी {n} हैं।", "કુલ {t} છે. વિદ્યાર્થીઓ {n} છે."],
  hMe3: ["Divide {t} by {n}. It is between {lo} and {hi}.", "{t} को {n} से भाग दो। यह {lo} और {hi} के बीच है।", "{t} ને {n} વડે ભાગો. તે {lo} અને {hi} વચ્ચે છે."],
  hMe4: ["{t} ÷ {n} {e} {m}.", "{t} ÷ {n} {e} {m}।", "{t} ÷ {n} {e} {m}."],
  hTr1: ["Look at the frequencies: do all numbers occur equally?", "बारंबारताएँ देखो: क्या सभी संख्याएँ बराबर बार आती हैं?", "આવૃત્તિઓ જુઓ: શું બધી સંખ્યાઓ સરખી વાર આવે છે?"],
  hTr2: ["Number {ma} occurs {fa} times, but {mb} only {fb}.", "संख्या {ma} {fa} बार आती है, पर {mb} केवल {fb} बार।", "સંખ્યા {ma} {fa} વાર આવે છે, પણ {mb} ફક્ત {fb} વાર."],
  hTr3: ["The true mean is pulled towards numbers that occur often.", "असली माध्य अक्सर आने वाली संख्याओं की ओर खिंचता है।", "સાચી સરેરાશ વારંવાર આવતી સંખ્યાઓ તરફ ખેંચાય છે."],
  hTr4: ["So the mean is smaller than {pm}.", "इसलिए माध्य {pm} से कम है।", "તેથી સરેરાશ {pm} કરતાં ઓછી છે."],
  hA11: ["The shortcut counts every number only once.", "यह तरीका हर संख्या को केवल एक बार गिनता है।", "આ રીત દરેક સંખ્યાને ફક્ત એક વાર ગણે છે."],
  hA12: ["Make every frequency 1 and look at the mean.", "हर बारंबारता 1 करो और माध्य देखो।", "દરેક આવૃત્તિ 1 કરો અને સરેરાશ જુઓ."],
  hA13: ["Press All 1, or tap a column and press −.", "सब 1 दबाओ, या स्तंभ पर टैप करके − दबाओ।", "બધા 1 દબાવો, અથવા સ્તંભ પર ટેપ કરી − દબાવો."],
  hA14: ["Press All 1: the mean becomes {pm}.", "सब 1 दबाओ: माध्य {pm} हो जाएगा।", "બધા 1 દબાવો: સરેરાશ {pm} થશે."],
  hUpP1: ["Compare {x} with the mean {m}.", "{x} की तुलना माध्य {m} से करो।", "{x} ની સરખામણી સરેરાશ {m} સાથે કરો."],
  hUpP2: ["Each extra {x} is more than the mean.", "हर अतिरिक्त {x} माध्य से बड़ा है।", "દરેક વધારાનું {x} સરેરાશથી મોટું છે."],
  hUpP3: ["The mean moves towards values that occur more.", "माध्य उन मानों की ओर खिंचता है जो ज़्यादा बार आते हैं।", "સરેરાશ વધુ વાર આવતાં મૂલ્યો તરફ ખેંચાય છે."],
  hUpP4: ["The mean goes up.", "माध्य बढ़ता है।", "સરેરાશ વધે છે."],
  hUp1: ["A big number with a bigger frequency pulls the mean up.", "बड़ी संख्या की बारंबारता बढ़ाने से माध्य ऊपर खिंचता है।", "મોટી સંખ્યાની આવૃત્તિ વધારવાથી સરેરાશ ઉપર ખેંચાય છે."],
  hUp2: ["Tap the column of {x}, then press +.", "{x} के स्तंभ पर टैप करो, फिर + दबाओ।", "{x} ના સ્તંભ પર ટેપ કરો, પછી + દબાવો."],
  hUp3: ["The mean is {m} now. Go on until it is over {g}.", "माध्य अभी {m} है। {g} से ऊपर होने तक बढ़ाओ।", "સરેરાશ હાલ {m} છે. {g} થી ઉપર થાય ત્યાં સુધી વધારો."],
  hUp4: ["Press + {k} more times on {x}: the mean goes over {g}.", "{x} पर + {k} बार और दबाओ: माध्य {g} से ऊपर हो जाएगा।", "{x} પર + {k} વાર વધુ દબાવો: સરેરાશ {g} થી ઉપર થશે."],
  hCm1: ["Cumulative means adding up as you go.", "संचयी का मतलब है आगे बढ़ते हुए जोड़ते जाना।", "સંચયી એટલે આગળ વધતાં ઉમેરતા જવું."],
  hCm2: ["Start with the smallest number, on the left.", "सबसे छोटी संख्या से, बाईं ओर से, शुरू करो।", "સૌથી નાની સંખ્યાથી, ડાબેથી, શરૂ કરો."],
  hCm3: ["Tap the columns from left to right, one by one.", "स्तंभों पर बाएँ से दाएँ, एक-एक करके टैप करो।", "સ્તંભો પર ડાબેથી જમણે, એક પછી એક ટેપ કરો."],
  hCm4: ["{q0} + {q1} = {q2}, then keep adding up to {n}.", "{q0} + {q1} = {q2}, फिर {n} तक जोड़ते जाओ।", "{q0} + {q1} = {q2}, પછી {n} સુધી ઉમેરતા જાઓ."],
  hLc1: ["The median is the middle value when the data is in order.", "माध्यक क्रम में रखे आँकड़ों का बीच वाला मान है।", "મધ્યસ્થ એ ક્રમમાં ગોઠવેલી માહિતીનું વચ્ચેનું મૂલ્ય છે."],
  hLc2: ["With {n} students, the middle ones are the {a} and {b}.", "{n} विद्यार्थियों में बीच वाले {a} और {b} हैं।", "{n} વિદ્યાર્થીઓમાં વચ્ચેના {a} અને {b} છે."],
  hLc3: ["Find where the cumulative total first reaches {an}.", "देखो संचयी कुल पहली बार {an} तक कहाँ पहुँचता है।", "જુઓ સંચયી કુલ પહેલી વાર {an} સુધી ક્યાં પહોંચે છે."],
  hLc4: ["{c0} is below {an}, {c1} is not: tap the column of {v}.", "{c0}, {an} से कम है, {c1} नहीं: {v} का स्तंभ चुनो।", "{c0}, {an} થી ઓછું છે, {c1} નથી: {v} નો સ્તંભ પસંદ કરો."],
  /* working (the answer card) */
  wTot3: ["So the class has {n} students.", "इसलिए कक्षा में {n} विद्यार्थी हैं।", "તેથી વર્ગમાં {n} વિદ્યાર્થીઓ છે."],
  wMn1: ["Frequency {fq} under {x}: {fq} students have {x} people.", "{x} के नीचे बारंबारता {fq}: {fq} विद्यार्थियों के परिवार में {x} लोग।", "{x} નીચે આવૃત્તિ {fq}: {fq} વિદ્યાર્થીઓના કુટુંબમાં {x} લોકો."],
  wMn3: ["{n} + {d} = {g} students in the class.", "कक्षा में {n} + {d} = {g} विद्यार्थी।", "વર્ગમાં {n} + {d} = {g} વિદ્યાર્થીઓ."],
  wPr1: ["Number × Frequency: {ps} = {t}.", "संख्या × बारंबारता: {ps} = {t}।", "સંખ્યા × આવૃત્તિ: {ps} = {t}."],
  wPr2: ["Students: {s} = {n}.", "विद्यार्थी: {s} = {n}।", "વિદ્યાર્થીઓ: {s} = {n}."],
  wPr3: ["Mean = {t} ÷ {n} {e} {m}.", "माध्य = {t} ÷ {n} {e} {m}।", "સરેરાશ = {t} ÷ {n} {e} {m}."],
  wTr1: ["The shortcut {pm} counts every number once.", "{pm} वाला तरीका हर संख्या को एक बार गिनता है।", "{pm} વાળી રીત દરેક સંખ્યાને એક વાર ગણે છે."],
  wTr3: ["The true mean is {t} ÷ {n} {e} {m}: smaller.", "असली माध्य {t} ÷ {n} {e} {m} है: कम।", "સાચી સરેરાશ {t} ÷ {n} {e} {m} છે: ઓછી."],
  wUp1: ["Start: mean {t} ÷ {n} {e} {m}.", "शुरुआत: माध्य {t} ÷ {n} {e} {m}।", "શરૂઆત: સરેરાશ {t} ÷ {n} {e} {m}."],
  wUp2: ["More students with {x}, above the mean, raise it.", "माध्य से ऊपर {x} वाले और विद्यार्थी माध्य बढ़ाते हैं।", "સરેરાશથી ઉપરના {x} વાળા વધુ વિદ્યાર્થીઓ સરેરાશ વધારે છે."],
  wUp3: ["The median stays {md}: it depends on position.", "माध्यक {md} ही रहता है: यह स्थिति पर निर्भर है।", "મધ્યસ્થ {md} જ રહે છે: તે સ્થાન પર આધાર રાખે છે."],
  wCm3: ["Both are in the column of {v}: median = {v}.", "दोनों {v} के स्तंभ में हैं: माध्यक = {v}।", "બંને {v} ના સ્તંભમાં છે: મધ્યસ્થ = {v}."]
});

/* ---------------------------------------------------------------- the data (data/chart_data.json -> frequency, frequency.dart; textbook 5.1 "Mean and Median with Frequencies" and Figure it Out 11) */
var FAM = { nums: [3, 4, 5, 6, 7, 8, 9, 10], f: [3, 11, 9, 7, 3, 1, 1, 1] };
var DART = { nums: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], f: [1, 0, 0, 1, 4, 9, 12, 15, 10, 10] };
/* the seven rounds: every total, mean, median, product and distractor below is recomputed from these tables in code */
var RR = [
  { k: "total",   d: FAM,  steps: ["act", "pickT"] },
  { k: "meaning", d: FAM,  steps: ["pickM", "act"], col: 1, add: 4 },
  { k: "prod",    d: FAM,  steps: ["act", "pickMean"] },
  { k: "trap",    d: FAM,  steps: ["pickTrap", "act"] },
  { k: "up",      d: FAM,  steps: ["pickUp", "act"], goal: 5.5 },
  { k: "cum",     d: FAM,  steps: ["act", "loc"] },
  { k: "dart",    d: DART, steps: ["loc", "pickMean"], dart: true }
];
function LT(k, s) { if (!STR[k]) throw new Error("missing string key " + k); return tr(k, s); }   /* a mistyped key is loud, never a raw key on the screen */
function sum(a) { return a.reduce(function (s, x) { return s + x; }, 0); }
function prodsOf(nums, f) { return nums.map(function (n, i) { return n * f[i]; }); }
function cumOf(f) { var c = 0; return f.map(function (x) { c += x; return c; }); }
function meanOf(nums, f) { var n = sum(f); return n ? sum(prodsOf(nums, f)) / n : 0; }
function colAt(f, p) { var c = cumOf(f); for (var i = 0; i < c.length; i++) if (c[i] >= p) return i; return c.length - 1; }
function medOf(nums, f) {   /* the middle position(s) of the sorted data, found through the cumulative frequencies */
  var n = sum(f); if (!n) return { v: 0, a: 0, b: 0, ca: 0, cb: 0, n: 0 };
  var a = n % 2 ? (n + 1) / 2 : n / 2, b = n % 2 ? a : a + 1, ca = colAt(f, a), cb = colAt(f, b);
  return { v: (nums[ca] + nums[cb]) / 2, a: a, b: b, ca: ca, cb: cb, n: n };
}
function fm(v) { return String(+(+v).toFixed(2)); }
function ex(v) { return Math.abs(v - Math.round(v * 100) / 100) < 1e-9; }          /* exact at two decimals: "=" , otherwise "≈" */
function ord(n) {
  if (lang === "hi") return n + "वें"; if (lang === "gu") return n + "મા";
  var r = n % 100, s = (r >= 11 && r <= 13) ? "th" : ({ 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th"); return n + s;
}
function arrEq(a, b) { return a.length === b.length && a.every(function (x, i) { return x === b[i]; }); }
function cnt(a, v) { return a.filter(function (x) { return x === v; }).length; }
function presses(r, w) {   /* how many + presses on the biggest number lift the mean over the goal */
  var f = w.f.slice(), c = r.d.nums.length - 1;
  for (var k = 0; k <= 40; k++) { if (meanOf(r.d.nums, f) > r.goal + 1e-9) return k; f[c]++; }
  return 40;
}
function P(r, w) {   /* every slot a string might use, from the CURRENT frequencies */
  var f = w.f, d = r.d, nums = d.nums, c = nums.length, N = sum(f), pr = prodsOf(nums, f), T = sum(pr), mn = meanOf(nums, f), md = medOf(nums, f), cu = cumOf(f);
  var fc = r.col != null ? r.col : c - 1, am = 0, i, plain = sum(nums) / c, lo = Math.floor(mn);
  for (i = 1; i < c; i++) if (d.f[i] > d.f[am]) am = i;
  var p = {
    n: N, t: T, m: fm(mn), e: ex(mn) ? "=" : "≈", md: fm(md.v), s: f.join(" + "), ps: pr.join(" + "), cs: cu.join(", "), c: c, pm: fm(plain), lo: lo, hi: lo + 1,
    x: nums[fc], fq: f[fc], fq0: d.f[fc], a: ord(md.a), b: ord(md.b), an: md.a, v: nums[md.ca], c1: cu[md.ca], c0: md.ca > 0 ? cu[md.ca - 1] : 0,
    q0: cu[0], q1: f[1], q2: cu[1], ma: nums[am], fa: d.f[am], mb: nums[c - 1], fb: d.f[c - 1],
    e1: nums[0] + " × " + f[0] + " = " + pr[0], e2: nums[1] + " × " + f[1] + " = " + pr[1]
  };
  if (r.goal != null) p.g = fm(r.goal);
  if (r.add != null) { p.g = sum(d.f) + r.add; p.d = Math.abs(p.g - N); p.g2 = f[fc] + (p.g - N); }
  return p;
}
function K(r, id) { return r.k + "/" + id; }
function pushHist(w) { w.hist.push({ f: w.f.slice(), sel: w.sel }); if (w.hist.length > 30) w.hist.shift(); }
function note() {   /* the pill after an action, unless a hint is showing */
  if (S.pill.kind === "hint") return;
  var r = roundOf(), w = S.w, id = stepId(), p = P(r, w), c = r.d.nums.length, k = K(r, id);
  if (k === "total/act") say(LT("nAdd", { k: cnt(w.got, true), c: c }));
  else if (k === "meaning/act") say(LT("nTc", p));
  else if (k === "prod/act") say(LT("nPr", { k: cnt(w.got, true), c: c }));
  else if (k === "trap/act") say(LT("nMean", p));
  else if (k === "up/act") say(LT("nMM", p));
  else if (k === "cum/act") say(LT("nCm", { k: w.order, c: c }));
  else if (id === "loc" && w.sel >= 0) say(LT("nLoc", { v: r.d.nums[w.sel], c1: cumOf(r.d.f)[w.sel] }));
}
function colTap(i) {
  var r = roundOf(), w = S.w, id = stepId(), k = K(r, id);
  if (k === "total/act" || k === "prod/act") { if (w.got[i]) { sfx.tick(); return; } w.got[i] = true; w.pop = i; R.fx.popAt = now(); sfx.pop(); note(); return; }
  if (k === "cum/act") {
    if (w.got[i]) { sfx.tick(); return; }
    if (i > w.order) { softMiss(LT("sCmOrder")); return; }
    w.got[i] = true; w.order = i + 1; w.pop = i; R.fx.popAt = now(); sfx.pop(); note(); return;
  }
  w.sel = (w.sel === i ? -1 : i); sfx.tick(); note();
}
function undo() {
  var w = S.w, h = w.hist.pop(); if (!h) return; w.f = h.f; w.sel = h.sel; w.changed = !arrEq(w.f, roundOf().d.f); sfx.tick(); note();
}
function rowsOf(r, id) {
  var rows = ["num", "freq"], k = K(r, id);
  if (r.k === "prod" || k === "trap/act" || k === "up/act" || k === "dart/pickMean") rows.push("prod");
  if (r.k === "cum" || k === "dart/loc") rows.push("cum");
  return rows;
}
function ctrlOf(r, id) { return id === "act" && (r.k === "meaning" || r.k === "trap" || r.k === "up"); }
function rowLabel(r, key) { return LT({ num: r.dart ? "rowThrow" : "rowNum", freq: "rowFreq", prod: r.dart ? "rowThrowProd" : "rowProd", cum: "rowCum" }[key]); }
function meanChip(m) { return LT(ex(m) ? "cMeanEq" : "cMean", { m: fm(m) }); }
function chipList(r, id, w) {
  var p = P(r, w), closed = S.closed, k = K(r, id), out = [], mn = meanOf(r.d.nums, w.f);
  function C1(t, st) { out.push({ t: t, st: st || "n" }); }
  if (k === "total/act") C1(LT("cNQ", p));
  else if (k === "total/pickT") C1(LT(closed ? "cN" : "cNQ", p));
  else if (k === "meaning/act") { C1(LT("cN", p), sum(w.f) === p.g ? "good" : "n"); C1(LT("cGoal", { n: p.g }), "goal"); }
  else if (k === "prod/act") { C1(w.got.every(Boolean) ? LT("cTot", p) : LT("cTotQ")); C1(LT("cN", p)); }
  else if (k === "prod/pickMean" || k === "dart/pickMean") { C1(LT("cTot", p)); C1(LT("cN", p)); C1(closed ? meanChip(mn) : LT("cMeanQ"), "mean"); }
  else if (k === "trap/pickTrap") { C1(LT("cCols", { n: p.c })); C1(LT("cN", p)); }
  else if (k === "trap/act") { C1(LT("cN", p)); C1(meanChip(mn), "mean"); }
  else if (k === "up/pickUp") C1(meanChip(mn), "mean");
  else if (k === "up/act") { C1(LT("cN", p)); C1(meanChip(mn), mn > r.goal + 1e-9 ? "good" : "mean"); C1(LT("cMed", { m: p.md })); }
  else if (k === "cum/act") { C1(LT("cN", p)); C1(LT("cSo", { n: w.order > 0 ? cumOf(w.f)[w.order - 1] : 0 })); }
  else if (id === "loc") { C1(LT("cN", p)); C1(LT("cMid", p), "goal"); }
  return out;
}
function lineOf(r, id, w) {   /* the working line under the table */
  var p = P(r, w), k = K(r, id), parts = [], i, cu = cumOf(w.f), pr = prodsOf(r.d.nums, w.f);
  if (k === "total/act") { w.f.forEach(function (x, j) { if (w.got[j]) parts.push(x); }); return parts.length ? parts.join(" + ") + " = ?" : ""; }   /* the total is the NEXT step's question: never drawn here */
  if (k === "total/pickT") return p.s + " = " + (S.closed ? p.n : "?");
  if (k === "prod/act") { pr.forEach(function (x, j) { if (w.got[j]) parts.push(x); }); return parts.length ? parts.join(" + ") + " = " + sum(parts) : ""; }
  if (k === "prod/pickMean" || k === "dart/pickMean") return LT(S.closed ? "wlMeanF" : "wlMean", p);
  if (k === "trap/pickTrap") return "(" + r.d.nums.join(" + ") + ") ÷ " + p.c + " = " + p.pm;
  if (k === "cum/act") { if (w.order <= 0) return ""; i = w.order - 1; return i ? cu[i - 1] + " + " + w.f[i] + " = " + cu[i] : String(cu[0]); }
  if (id === "loc") { if (w.sel < 0) return LT("wlLoc0"); return LT("wlLoc", { c0: w.sel > 0 ? cu[w.sel - 1] : 0, c1: cu[w.sel], an: p.an }); }
  return "";
}
function chipDraw(g, x, y, w, label, st) {
  var S1 = { n: ["#fff", C.hair, C.ink], mean: [C.accentPale, C.accent, C.accentDark], goal: [C.warmPale, C.warm, C.warmDark], good: [C.goodPale, C.good, C.goodDark] }[st];
  el("rect", { x: x, y: y, width: w, height: 64, rx: 32, fill: S1[0], stroke: S1[1], "stroke-width": 3 }, g);
  txt(g, label, x + w / 2, y + 32 + T.label * 0.35, { size: "label", anchor: "middle", fill: S1[2], maxw: w - 28, sizes: ["label", "micro"] });
}
function hlCol(r, id, w) {   /* the column a specific hint points at */
  var k = K(r, id), i;
  if (id === "loc") return medOf(r.d.nums, r.d.f).ca;
  if (k === "up/act") return r.d.nums.length - 1;
  if (k === "meaning/act") return r.col;
  if (k === "cum/act") return Math.min(w.order, r.d.nums.length - 1);
  if (k === "total/act" || k === "prod/act") { for (i = 0; i < w.got.length; i++) if (!w.got[i]) return i; }
  return -1;
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { var n = r.d.nums.length, got = []; for (var i = 0; i < n; i++) got.push(false); return { f: r.d.f.slice(), sel: -1, got: got, order: 0, hist: [], changed: false, hl: -1, pop: -1, dots: false }; },
  onStep: function (r, id, w) { w.sel = -1; w.hl = -1; w.pop = -1; w.dots = false; },
  onHint: function (r, id, w, rung) {
    if (id === "pickM") { if (rung >= 2) w.dots = true; return; }
    if (rung >= (id === "loc" ? 3 : 2)) w.hl = hlCol(r, id, w);
  },
  task: function (r, id, w) {
    var p = P(r, w), k = K(r, id);
    if (k === "total/act") return LT("tAdd");
    if (k === "total/pickT") return LT("tTot");
    if (k === "meaning/pickM") return LT("tMn", p);
    if (k === "meaning/act") return LT("tTc", p);
    if (k === "prod/act") return LT("tPr");
    if (k === "prod/pickMean") return LT("tMe", p);
    if (k === "trap/pickTrap") return LT("tTr", p);
    if (k === "trap/act") return LT("tA1");
    if (k === "up/pickUp") return LT("tUpP", { x: r.d.nums[r.d.nums.length - 1] });
    if (k === "up/act") return LT("tUp", p);
    if (k === "cum/act") return LT("tCm");
    if (k === "cum/loc") return LT("tLoc", p);
    if (k === "dart/loc") return LT("tLocD", p);
    return LT("tMeD", p);
  },
  say: function (r, id, w) {
    var p = P(r, w), k = K(r, id);
    if (isPick(id)) return LT("sPick");
    if (k === "total/act") return LT("sAdd");
    if (k === "meaning/act" || k === "up/act") return LT("sChg");
    if (k === "prod/act") return LT("sProd");
    if (k === "trap/act") return LT("sAll1");
    if (k === "cum/act") return LT("sCm");
    if (k === "dart/loc") return LT("sDart", p);
    return LT("sLoc", p);
  },
  ready: function (r, id, w) {
    if (id === "loc") return w.sel >= 0;
    if (r.k === "total" || r.k === "prod") return w.got.some(Boolean);
    if (r.k === "cum") return w.order > 0;
    return w.changed;
  },
  judge: function (r, id, w) {
    var k = K(r, id), n = r.d.nums.length, md, cu, sel;
    if (id === "loc") {
      md = medOf(r.d.nums, r.d.f); cu = cumOf(r.d.f); sel = w.sel;
      return sel === md.ca ? null : { c1: cu[sel], c0: sel > 0 ? cu[sel - 1] : 0, v: r.d.nums[sel], low: cu[sel] < md.a };
    }
    if (k === "total/act" || k === "prod/act") { var left = cnt(w.got, false); return left ? { k: left } : null; }
    if (k === "cum/act") return w.order >= n ? null : { k: n - w.order };
    if (k === "meaning/act") { var tot = sum(w.f), tg = sum(r.d.f) + r.add; return tot === tg ? null : { n: tot, d: Math.abs(tg - tot), more: tot > tg }; }
    if (k === "trap/act") { var not1 = w.f.length - cnt(w.f, 1); return not1 ? { k: not1 } : null; }
    return meanOf(r.d.nums, w.f) > r.goal + 1e-9 ? null : { m: fm(meanOf(r.d.nums, w.f)) };
  },
  reveal: function (r, id, w) {
    var k = K(r, id), n = r.d.nums.length, i;
    if (id === "loc") { w.sel = medOf(r.d.nums, r.d.f).ca; return; }
    if (k === "total/act" || k === "prod/act") { for (i = 0; i < n; i++) w.got[i] = true; return; }
    if (k === "cum/act") { for (i = 0; i < n; i++) w.got[i] = true; w.order = n; return; }
    if (k === "meaning/act") { w.f = r.d.f.slice(); w.f[r.col] += r.add; w.sel = r.col; return; }
    if (k === "trap/act") { w.f = w.f.map(function () { return 1; }); return; }
    w.f = r.d.f.slice(); w.f[n - 1] += presses(r, { f: w.f }); w.sel = n - 1;
  },
  pick: function (r, id) {
    var d = r.d, nums = d.nums, f = d.f, N = sum(f), T = sum(prodsOf(nums, f)), m = T / N, c = nums.length, plain = sum(nums) / c, x, fq, p;
    if (id === "pickT") return { opts: [String(c), String(N), String(sum(nums))], ans: String(N) };
    if (id === "pickM") { x = nums[r.col]; fq = f[r.col]; return { opts: [LT("oStud", { n: fq }), LT("oStud", { n: x + fq }), LT("oStud", { n: x })], ans: LT("oStud", { n: fq }) }; }
    if (id === "pickMean") return r.dart ? { opts: [fm(plain), fm(T / c), fm(m)], ans: fm(m) } : { opts: [fm(m), fm(plain), fm(T / c)], ans: fm(m) };
    if (id === "pickTrap") { p = { pm: fm(plain) }; return { opts: [LT("oYesM", p), LT("oSm"), LT("oLg")], ans: LT("oSm") }; }
    return { opts: [LT("oUp"), LT("oDown"), LT("oSame")], ans: LT("oUp") };
  },
  truth: function (r) {
    var d = r.d, N = sum(d.f), m = meanOf(d.nums, d.f);
    if (r.k === "total") return String(N);
    if (r.k === "meaning") return String(N + r.add);
    if (r.k === "cum") return fm(medOf(d.nums, d.f).v);
    return fm(m);
  },
  msg: function (r, id, kind, j) {
    var w = S.w, p = P(r, w), k = K(r, id), q = kind === "right" ? "r" : kind === "miss" ? "m" : "a", base;
    if (j) { for (var key in j) if (j[key] != null) p[key] = j[key]; }
    if (k === "total/act") base = "Add"; else if (k === "total/pickT") base = "Tot"; else if (k === "meaning/pickM") base = "Mn";
    else if (k === "meaning/act") base = (kind === "miss") ? (j.more ? "TcM" : "TcL") : "Tc";
    else if (k === "prod/act") base = "Pr"; else if (id === "pickMean") base = "Me"; else if (k === "trap/pickTrap") base = "Tr"; else if (k === "trap/act") base = "A1";
    else if (k === "up/pickUp") { base = "UpP"; p.x = r.d.nums[r.d.nums.length - 1]; }
    else if (k === "up/act") { base = "Up"; if (kind === "right" && p.md !== fm(medOf(r.d.nums, r.d.f).v)) q = "r", base = "Up2"; }
    else if (k === "cum/act") base = "Cm";
    else base = (kind === "miss") ? (j.low ? "LocLow" : "LocHigh") : "Loc";
    return LT(q + base, p);
  },
  hints: function (r, id, w) {
    var p = P(r, w), k = K(r, id), ks;
    if (k === "total/act") { p.k = cnt(w.got, false); ks = ["hAdd1", "hAdd2", "hAdd3", "hAdd4"]; }
    else if (k === "total/pickT") ks = ["hTot1", "hTot2", "hTot3", "hEq"];
    else if (k === "meaning/pickM") ks = ["hMn1", "hMn2", "hMn3", "hMn4"];
    else if (k === "meaning/act") ks = ["hTc1", "hTc2", "hTc3", "hTc4"];
    else if (k === "prod/act") ks = ["hPr1", "hPr2", "hPr3", "hPr4"];
    else if (id === "pickMean") ks = ["hMe1", "hMe2", "hMe3", "hMe4"];
    else if (k === "trap/pickTrap") ks = ["hTr1", "hTr2", "hTr3", "hTr4"];
    else if (k === "trap/act") ks = ["hA11", "hA12", "hA13", "hA14"];
    else if (k === "up/pickUp") { p.x = r.d.nums[r.d.nums.length - 1]; ks = ["hUpP1", "hUpP2", "hUpP3", "hUpP4"]; }
    else if (k === "up/act") { p.k = presses(r, w); ks = ["hUp1", "hUp2", "hUp3", "hUp4"]; }
    else if (k === "cum/act") ks = ["hCm1", "hCm2", "hCm3", "hCm4"];
    else ks = ["hLc1", "hLc2", "hLc3", "hLc4"];
    return ks.map(function (kk) { return LT(kk, p); });
  },
  working: function (r) {
    var p = P(r, { f: r.d.f.slice() }), k = r.k;
    if (k === "total") return [LT("hEq", p), LT("hAdd1"), LT("wTot3", p)];
    if (k === "meaning") return [LT("wMn1", p), LT("hTc1"), LT("wMn3", p)];
    if (k === "prod") return [LT("wPr1", p), LT("wPr2", p), LT("wPr3", p)];
    if (k === "trap") return [LT("wTr1", p), LT("hTr2", p), LT("wTr3", p)];
    if (k === "up") return [LT("wUp1", p), LT("wUp2", { x: r.d.nums[r.d.nums.length - 1] }), LT("wUp3", p)];
    if (k === "cum") return [LT("aCm", p), LT("hLc2", p), LT("wCm3", p)];
    return [LT("aCm", p), LT("wCm3", p), LT("wPr3", p)];
  },
  snap: function (r, w) {
    var nums = r.d.nums, pr = prodsOf(nums, w.f), md = medOf(nums, w.f);
    return { numbers: nums.slice(), frequencies: w.f.slice(), totalObservations: sum(w.f), products: pr, sumOfProducts: sum(pr), mean: +meanOf(nums, w.f).toFixed(4), median: md.v,
      cumulative: cumOf(w.f), selectedNumber: w.sel >= 0 ? nums[w.sel] : null, round: r.k };
  },
  taps: function (r, id, w) {
    var n = r.d.nums.length, t = [], i, k = K(r, id);
    if (isPick(id)) return [];
    if (id === "loc") return ["col:" + medOf(r.d.nums, r.d.f).ca];
    if (k === "total/act" || k === "prod/act" || k === "cum/act") { for (i = 0; i < n; i++) t.push("col:" + i); return t; }
    if (k === "meaning/act") { t.push("col:" + r.col); for (i = 0; i < r.add; i++) t.push("fq+"); return t; }
    if (k === "trap/act") return ["all1"];
    t.push("col:" + (n - 1)); for (i = 0; i < presses(r, w); i++) t.push("fq+"); return t;
  },
  hero: function (g, x, y, w, h) {   /* the intro example, drawn only while there is no Gemini picture */
    if (IMG.hero) return;
    var n = 5, cw = 84, rh = 70, tx = x + (w - cw * n) / 2, ty = y + (h - 2 * rh) / 2, i;
    el("rect", { x: tx, y: ty, width: cw * n, height: rh * 2, rx: 16, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    el("rect", { x: tx + 1.5, y: ty + 1.5, width: cw * n - 3, height: rh - 1.5, rx: 14, fill: C.accentPale }, g);
    el("rect", { x: tx + 1.5, y: ty + rh / 2, width: cw * n - 3, height: rh / 2, fill: C.accentPale }, g);
    el("line", { x1: tx, x2: tx + cw * n, y1: ty + rh, y2: ty + rh, stroke: C.hair, "stroke-width": 2 }, g);
    for (i = 0; i < n; i++) {
      txt(g, String(FAM.nums[i]), tx + cw * (i + 0.5), ty + rh / 2 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: C.accentDark });
      txt(g, String(FAM.f[i]), tx + cw * (i + 0.5), ty + rh * 1.5 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: C.ink });
      if (i) el("line", { x1: tx + cw * i, x2: tx + cw * i, y1: ty, y2: ty + 2 * rh, stroke: C.hair, "stroke-width": 2 }, g);
    }
  },
  draw: function (g, bw, bh, sd) {
    var r = roundOf(), w = S.w, id = stepId(), closed = S.closed, act = !isPick(id), nums = r.d.nums, n = nums.length, i, k = K(r, id);
    var rows = rowsOf(r, id), ctrl = act && ctrlOf(r, id), chips = chipList(r, id, w), wl = lineOf(r, id, w);
    var top = chips.length ? 118 : 54, lim = ctrl ? bh - 142 - 16 : bh - 44, wlH = (!ctrl && wl) ? 78 : 0;
    var rh = Math.max(48, Math.min(112, Math.floor((lim - wlH - top) / rows.length))), th = rh * rows.length;
    top += Math.min(30, Math.max(0, Math.floor((lim - wlH - top - th) / 3)));
    var X0 = 40, tw = bw - 80, labW = act ? 330 : 240, totW = act ? 112 : 96, colW = (tw - labW - totW) / n, xT = X0 + labW + colW * n;
    function colX(j) { return X0 + labW + colW * j; }
    /* the chips: one centred, two at the edges, three spread out */
    chips.forEach(function (c, j) {
      var m = chips.length, cw = Math.min(400, (bw - 80 - 28 * (m - 1)) / m), x = m === 1 ? bw / 2 - cw / 2 : 40 + j * ((bw - 80 - cw) / (m - 1));
      chipDraw(g, x, 40, cw, c.t, c.st);
    });
    /* the table */
    var cp = el("clipPath", { id: "tblClip" }, sd); el("rect", { x: X0, y: top, width: tw, height: th, rx: 18 }, cp);
    el("rect", { x: X0, y: top, width: tw, height: th, rx: 18, fill: "#fff" }, g);
    var tg = grp(g, { "clip-path": "url(#tblClip)" });
    el("rect", { x: X0, y: top, width: tw, height: rh, fill: C.accentPale }, tg);
    el("rect", { x: xT, y: top + rh, width: totW, height: th - rh, fill: C.warmPale }, tg);
    var tintRow = { "total/act": "freq", "prod/act": "prod", "cum/act": "cum" }[k];
    if (tintRow) for (i = 0; i < n; i++) if (w.got[i]) el("rect", { x: colX(i), y: top + rh * rows.indexOf(tintRow), width: colW, height: rh, fill: C.goodPale }, tg);
    for (i = 1; i < rows.length; i++) el("line", { x1: X0, x2: X0 + tw, y1: top + rh * i, y2: top + rh * i, stroke: C.hair, "stroke-width": 2 }, g);
    for (i = 0; i <= n; i++) el("line", { x1: colX(i), x2: colX(i), y1: top, y2: top + th, stroke: i === 0 ? "#C9C2B0" : C.hair, "stroke-width": i === 0 ? 3 : 2 }, g);
    el("line", { x1: xT, x2: xT, y1: top, y2: top + th, stroke: "#C9C2B0", "stroke-width": 3 }, g);
    el("rect", { x: X0, y: top, width: tw, height: th, rx: 18, fill: "none", stroke: C.hair, "stroke-width": 3 }, g);
    /* the words and numbers */
    var allGot = w.got.every(Boolean), pr = prodsOf(nums, w.f), cu = cumOf(w.f), bigs = rh >= 100 ? ["xl", "prompt", "label", "micro", "tick"] : rh >= 66 ? ["prompt", "label", "micro", "tick"] : ["label", "micro", "tick"];
    var cellStr = {}, totStr = {}, allS = [], j;   /* the strings first, so every number in the table is drawn at ONE size: the biggest that fits the narrowest cell */
    rows.forEach(function (key) {
      cellStr[key] = []; for (j = 0; j < n; j++) {
        var hide = (key === "prod" && r.k === "prod" && id === "act" && !w.got[j]) || (key === "cum" && r.k === "cum" && id === "act" && !w.got[j]);
        cellStr[key].push({ s: hide ? "?" : String(key === "num" ? nums[j] : key === "freq" ? w.f[j] : key === "prod" ? pr[j] : cu[j]), hide: hide }); allS.push(cellStr[key][j].s);
      }
      totStr[key] = key === "num" ? LT("colTotal") : key === "freq" ? ((k === "total/act" || (k === "total/pickT" && !closed)) ? "?" : String(sum(w.f))) : key === "prod" ? ((r.k === "prod" && id === "act" && !allGot) ? "?" : String(sum(pr))) : null;
    });
    var numSz = bigs[bigs.length - 1], q;
    for (q = 0; q < bigs.length; q++) if (allS.every(function (s) { return measure(s, T[bigs[q]], BOLD) <= colW - 12; })) { numSz = bigs[q]; break; }
    var labs = rows.map(function (key) { return rowLabel(r, key); }), lmax = labW - 28, lbigs = rh >= 76 ? ["label", "micro", "tick"] : ["micro", "tick"], lsz = "tick";
    var single = labs.filter(function (s) { return s.indexOf(" × ") < 0; });
    for (q = 0; q < lbigs.length; q++) if (single.every(function (s) { return measure(s, T[lbigs[q]], BOLD) <= lmax; })) { lsz = lbigs[q]; break; }
    rows.forEach(function (key, ri) {
      var cy = top + rh * ri + rh / 2, lab = labs[ri], lf = ri === 0 ? C.accentDark : C.ink, parts = lab.split(" × "), ls = null;
      for (q = lbigs.indexOf(lsz); q < lbigs.length; q++) if (measure(lab, T[lbigs[q]], BOLD) <= lmax) { ls = lbigs[q]; break; }
      if (ls || parts.length < 2 || rh < 72) txt(g, lab, X0 + 18, cy + T[ls || "tick"] * 0.35, { size: ls || "tick", fill: lf, maxw: lmax, sizes: [ls || "tick", "tick"] });
      else {   /* a name too wide for its box even at the smallest size is broken by hand: "Number ×" over "Frequency" */
        var pitch = T.tick * 1.4;
        txt(g, parts[0] + " ×", X0 + 18, cy - pitch / 2 + T.tick * 0.35, { size: "tick", fill: lf, maxw: lmax, sizes: ["tick"] });
        txt(g, parts[1], X0 + 18, cy + pitch / 2 + T.tick * 0.35, { size: "tick", fill: lf, maxw: lmax, sizes: ["tick"] });
      }
      for (j = 0; j < n; j++) {
        var c = cellStr[key][j], pop = key === tintRow && j === w.pop && R.fx.popAt && now() - R.fx.popAt < 500, host = pop ? grp(g, { class: "np-pop", style: anim(R.fx.popAt, 500) }) : g;
        txt(host, c.s, colX(j) + colW / 2, cy + T[numSz] * 0.35, { size: numSz, anchor: "middle", fill: c.hide ? C.inkSoft : key === "num" ? C.accentDark : C.ink });
      }
      if (totStr[key] != null) txt(g, totStr[key], xT + totW / 2, cy + T[numSz] * 0.35, { size: numSz, anchor: "middle", fill: key === "num" ? C.accentDark : C.warmDark, maxw: totW - 14, sizes: [numSz, "label", "micro", "tick"] });
    });
    /* outlines: the selected column, a hinted column, the answer once the round is over */
    function colBox(j, stroke, dash, fill) { el("rect", { x: colX(j) + 3, y: top + 3, width: colW - 6, height: th - 6, rx: 12, fill: fill || "none", stroke: stroke, "stroke-width": 5, "stroke-dasharray": dash || null }, g); }
    var md = medOf(nums, r.d.f);
    if (id === "pickM") colBox(r.col, closed ? C.good : C.purple, null, closed ? "rgba(46,133,64,.10)" : "rgba(91,85,231,.09)");
    else if (id === "loc") { if (closed) colBox(md.ca, C.good, null, "rgba(46,133,64,.10)"); else if (w.sel >= 0) colBox(w.sel, C.purple, null, "rgba(91,85,231,.09)"); }
    else if (ctrl && w.sel >= 0) colBox(w.sel, C.purple, null, "rgba(91,85,231,.09)");
    if (w.hl >= 0 && !closed) colBox(w.hl, C.warm, "12 9");
    /* the line under the table, the dots of a frequency, the family picture */
    if (wl && !ctrl) txt(g, wl, bw / 2, top + th + 56, { size: "prompt", anchor: "middle", fill: C.ink, maxw: tw - 24, sizes: ["prompt", "label", "micro"] });
    if (id === "pickM") {
      var free = bh - 44 - (top + th + 18);
      if (closed || w.dots) { var dy = top + th + 18 + Math.min(free, 120) / 2; for (i = 0; i < r.d.f[r.col]; i++) el("circle", { cx: X0 + 44 + i * 50, cy: dy, r: 19, fill: C.accent, stroke: "#fff", "stroke-width": 3, class: closed ? null : "np-fade" }, g); }
      if (free >= 110) { var ph = Math.min(free, 220), pw = ph * 1.5; picture(g, "family", bw - 40 - pw, bh - 44 - ph, pw, ph, { fit: "meet" }); }
    }
    /* the column taps: the whole column is the target, so a narrow cell is still a big one */
    if (act && !closed) for (i = 0; i < n; i++) {
      var pg = grp(g); el("rect", { x: colX(i), y: top, width: colW, height: th, fill: "transparent" }, pg);
      mkTap(pg, "col:" + i, "column " + nums[i], (function (j) { return A(function () { colTap(j); }); })(i), false);
    }
    /* the controls of the three "change a frequency" rounds */
    if (ctrl) {
      var cy2 = bh - 142, fv = w.sel >= 0 ? w.f[w.sel] : 0, off = closed || w.sel < 0;
      var bx = stepper(g, "fq", 60, cy2, 130, fv, 0, 20, 1, function (v) { pushHist(w); w.f[w.sel] = v; w.changed = true; note(); }, { disabled: off, fmt: function (v) { return w.sel < 0 ? "–" : String(v); } }) + 24;
      bbtn(g, "undo", "undo", bx, cy2, 210, 104, LT("undo"), undo, { kind: "ghost", size: "label", disabled: closed || !w.hist.length }); bx += 226;
      if (r.k === "trap") { bbtn(g, "all1", "all one", bx, cy2, 210, 104, LT("all1"), function () { pushHist(w); w.f = w.f.map(function () { return 1; }); w.changed = true; sfx.fold(); note(); }, { kind: "warm", size: "label", disabled: closed || cnt(w.f, 1) === n }); bx += 226; }
      if (bw - 60 - bx > 260) txt(g, w.sel >= 0 ? LT("capSel", { x: nums[w.sel] }) : LT("capNone"), bw - 60, cy2 + 64, { size: "label", weight: REG, anchor: "end", fill: C.inkSoft, maxw: bw - 60 - bx - 20, sizes: ["label", "micro"] });
    }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "frequency_table_lab" });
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
