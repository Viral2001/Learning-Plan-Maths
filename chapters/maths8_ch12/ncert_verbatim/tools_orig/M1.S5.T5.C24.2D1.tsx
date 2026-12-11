// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch12_viral_newtools/class8_ch12_missing_value_lab.html ("Missing Value Lab: Mean and Median", M1.S4.T4.C18.2D1; the HTML's own id was class8_ch12_missing_value_lab).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S4.T4.C18.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Missing Value Lab: Mean and Median board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Missing Value Lab: Mean and Median"></svg>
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

/* Missing Value Lab: Mean and Median · M1.S4.T4.C18.2D1 · CBSE Class 8 NCERT Ganita Prakash Part II ch 5 "Tales by Dots and Lines" (plan chapter 12).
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
var TOOL_ID = "M1.S4.T4.C18.2D1", DONE_ID = TOOL_ID + ".DONE";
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


/* ---------------------------------------------------------------- Missing Value Lab: Mean and Median - words (en / hi / gu) */
Object.assign(STR, {
  title: ["Missing Value Lab: Mean and Median", "लुप्त मान प्रयोगशाला: माध्य और माध्यक", "ખૂટતું મૂલ્ય પ્રયોગશાળા: સરેરાશ અને મધ્યસ્થ"],
  blurb: ["Find a hidden value from the mean. Then watch how the median reacts!", "माध्य से छिपा मान खोजो। फिर देखो माध्यक कैसे बदलता है!", "સરેરાશ પરથી છુપાયેલું મૂલ્ય શોધો. પછી જુઓ મધ્યસ્થ કેવી રીતે બદલાય છે!"],
  finishTitle: ["The mean follows size, the median follows position", "माध्य आकार के साथ चलता है, माध्यक स्थान के साथ", "સરેરાશ કદ પ્રમાણે ચાલે છે, મધ્યસ્થ સ્થાન પ્રમાણે"],
  kg: ["kg", "किग्रा", "કિગ્રા"],
  add: ["Add", "जोड़ो", "ઉમેરો"], remove: ["Remove", "हटाओ", "કાઢો"],
  posWord: ["Position", "स्थान", "સ્થાન"],
  tooMany: ["That is enough values.", "मान काफ़ी हैं।", "મૂલ્યો પૂરતાં છે."],
  keepThree: ["Keep at least three values.", "कम से कम तीन मान रखो।", "ઓછામાં ઓછાં ત્રણ મૂલ્ય રાખો."],
  /* chips */
  chMean: ["Mean = {m}", "माध्य = {m}", "સરેરાશ = {m}"], chMeanTo: ["Mean {a} → {b}", "माध्य {a} → {b}", "સરેરાશ {a} → {b}"],
  chMed: ["Median = {m}", "माध्यक = {m}", "મધ્યસ્થ = {m}"], chMedTo: ["Median {a} → {b}", "माध्यक {a} → {b}", "મધ્યસ્થ {a} → {b}"],
  chMedQ: ["Median = ?", "माध्यक = ?", "મધ્યસ્થ = ?"], chGoal: ["Goal: median {m}", "लक्ष्य: माध्यक {m}", "લક્ષ્ય: મધ્યસ્થ {m}"],
  chN: ["{n} values", "{n} मान", "{n} મૂલ્ય"], chPl: ["{n} wrestlers", "{n} पहलवान", "{n} કુસ્તીબાજ"], chTr: ["{n} trees", "{n} पेड़", "{n} ઝાડ"],
  chTot: ["Total = {t}", "कुल = {t}", "કુલ = {t}"], chTotQ: ["Total = ?", "कुल = ?", "કુલ = ?"],
  /* the lines under the tiles */
  knW: ["The {k} known weights add up to {s} {u}.", "ज्ञात {k} वज़नों का योग {s} {u} है।", "જાણીતાં {k} વજનનો સરવાળો {s} {u} છે."],
  knV: ["The {k} known values add up to {s}.", "ज्ञात {k} मानों का योग {s} है।", "જાણીતાં {k} મૂલ્યોનો સરવાળો {s} છે."],
  coNote: ["One tree's count was written {o} too high.", "एक पेड़ की गिनती {o} ज़्यादा लिखी गई।", "એક ઝાડની ગણતરી {o} વધારે લખાઈ."],
  pNote: ["The dashed tile is p.", "टूटी रेखा वाला खाना p है।", "તૂટક રેખાવાળું ખાનું p છે."],
  liveTM: ["{s} + {v} = {t}, so mean = {t} ÷ {n} = {m}", "{s} + {v} = {t}, इसलिए माध्य = {t} ÷ {n} = {m}", "{s} + {v} = {t}, તેથી સરેરાશ = {t} ÷ {n} = {m}"],
  liveCo: ["Total {t}, so mean = {t} ÷ {n} = {m}", "कुल {t}, इसलिए माध्य = {t} ÷ {n} = {m}", "કુલ {t}, તેથી સરેરાશ = {t} ÷ {n} = {m}"],
  eqOdd: ["Middle value (position {i}) = {m}", "बीच का मान (स्थान {i}) = {m}", "વચ્ચેનું મૂલ્ય (સ્થાન {i}) = {m}"],
  eqEven: ["Middle two: ({a} + {b}) ÷ 2 = {m}", "बीच के दो: ({a} + {b}) ÷ 2 = {m}", "વચ્ચેનાં બે: ({a} + {b}) ÷ 2 = {m}"],
  lblW: ["Missing weight ({u})", "लुप्त वज़न ({u})", "ખૂટતું વજન ({u})"], lblY: ["Missing value y", "लुप्त मान y", "ખૂટતું મૂલ્ય y"],
  lblT: ["Correct total", "सही कुल", "સાચો કુલ"], lblP: ["Value of p (dashed tile)", "p का मान (टूटी रेखा वाला खाना)", "p નું મૂલ્ય (તૂટક રેખાવાળું ખાનું)"],
  stLow: ["▲ Mean too low", "▲ माध्य कम है", "▲ સરેરાશ ઓછી છે"], stHigh: ["▼ Mean too high", "▼ माध्य ज़्यादा है", "▼ સરેરાશ વધુ છે"], stOk: ["✓ Mean matches", "✓ माध्य मेल खाता है", "✓ સરેરાશ મળે છે"],
  /* tasks */
  tWrT: ["The mean weight of {n} wrestlers is {m} {u}. What is their total weight?", "{n} पहलवानों का माध्य वज़न {m} {u} है। उनका कुल वज़न कितना है?", "{n} કુસ્તીબાજોનું સરેરાશ વજન {m} {u} છે. તેમનું કુલ વજન કેટલું?"],
  tWr: ["One weight is smudged. Set it so that the mean is {m} {u}.", "एक वज़न धुँधला हो गया है। उसे ऐसा रखो कि माध्य {m} {u} हो।", "એક વજન ભૂંસાઈ ગયું છે. તેને એવું રાખો કે સરેરાશ {m} {u} થાય."],
  tCoT: ["The mean harvest of {n} trees is {m} coconuts a tree. How many coconuts in all?", "{n} पेड़ों की माध्य उपज {m} नारियल प्रति पेड़ है। कुल कितने नारियल हैं?", "{n} ઝાડની સરેરાશ ઉપજ ઝાડ દીઠ {m} નાળિયેર છે. કુલ કેટલાં નાળિયેર?"],
  tCo: ["One tree's count was {o} too high. Set the correct total.", "एक पेड़ की गिनती {o} ज़्यादा लिखी गई थी। सही कुल तय करो।", "એક ઝાડની ગણતરી {o} વધારે લખાઈ હતી. સાચો કુલ નક્કી કરો."],
  tF7: ["The mean of {l} is {m}. Set y to match.", "{l} का माध्य {m} है। y को ऐसा रखो कि माध्य मिले।", "{l} ની સરેરાશ {m} છે. y ને એવું રાખો કે સરેરાશ મળે."],
  tMaP: ["The median is {a}. You add the value {x}. What happens to the median?", "माध्यक {a} है। तुम मान {x} जोड़ते हो। माध्यक का क्या होगा?", "મધ્યસ્થ {a} છે. તમે મૂલ્ય {x} ઉમેરો છો. મધ્યસ્થનું શું થશે?"],
  tMa: ["Add one value so that the new median is {x}.", "एक मान ऐसे जोड़ो कि नया माध्यक {x} हो।", "એક મૂલ્ય એવું ઉમેરો કે નવું મધ્યસ્થ {x} થાય."],
  tMrP: ["The median is {a}. You remove {x}, a value below it. What happens to the median?", "माध्यक {a} है। तुम {x} हटाते हो, जो उससे छोटा मान है। माध्यक का क्या होगा?", "મધ્યસ્થ {a} છે. તમે {x} કાઢો છો, જે તેનાથી નાનું મૂલ્ય છે. મધ્યસ્થનું શું થશે?"],
  tMr: ["Remove one value so that the median goes down.", "एक मान ऐसे हटाओ कि माध्यक घट जाए।", "એક મૂલ્ય એવું કાઢો કે મધ્યસ્થ ઘટે."],
  tMpP: ["Add p to these {n} values. The median becomes {m}. Which could p be?", "इन {n} मानों में p जोड़ो। माध्यक {m} हो जाता है। p क्या हो सकता है?", "આ {n} મૂલ્યોમાં p ઉમેરો. મધ્યસ્થ {m} થાય છે. p શું હોઈ શકે?"],
  tMp: ["Set p so that the median of the {n1} values is {m}.", "p को ऐसा रखो कि {n1} मानों का माध्यक {m} हो।", "p ને એવું રાખો કે {n1} મૂલ્યોનું મધ્યસ્થ {m} થાય."],
  tMcP: ["You add {x}, the same as the median. What changes?", "तुम {x} जोड़ते हो, जो माध्यक के बराबर है। क्या बदलता है?", "તમે {x} ઉમેરો છો, જે મધ્યસ્થ જેટલું છે. શું બદલાય છે?"],
  tMc: ["Add one big value so that the mean reaches {g} or more.", "एक बड़ा मान ऐसे जोड़ो कि माध्य {g} या उससे ज़्यादा हो जाए।", "એક મોટું મૂલ્ય એવું ઉમેરો કે સરેરાશ {g} કે તેથી વધુ થાય."],
  /* pick options */
  oUp: ["It goes up", "बढ़ेगा", "વધશે"], oDown: ["It goes down", "घटेगा", "ઘટશે"], oSame: ["It stays the same", "वही रहेगा", "એટલું જ રહેશે"],
  oBoth: ["Both change", "दोनों बदलते हैं", "બંને બદલાય છે"], oMean: ["Mean only", "केवल माध्य", "ફક્ત સરેરાશ"], oMedn: ["Median only", "केवल माध्यक", "ફક્ત મધ્યસ્થ"],
  /* pill lines: the first line of a step */
  sPick: ["Choose your answer, then press Check.", "अपना उत्तर चुनो, फिर जाँचें दबाओ।", "તમારો જવાબ પસંદ કરો, પછી તપાસો દબાવો."],
  sMean: ["Press − or + and watch the mean.", "− या + दबाओ और माध्य देखो।", "− કે + દબાવો અને સરેરાશ જુઓ."],
  sCo: ["Press − or + to change the total.", "कुल बदलने के लिए − या + दबाओ।", "કુલ બદલવા − કે + દબાવો."],
  sAdd: ["Set a value, then press Add.", "एक मान चुनो, फिर जोड़ो दबाओ।", "એક મૂલ્ય પસંદ કરો, પછી ઉમેરો દબાવો."],
  sRem: ["Tap a value, then press Remove.", "एक मान पर टैप करो, फिर हटाओ दबाओ।", "એક મૂલ્ય પર ટેપ કરો, પછી કાઢો દબાવો."],
  sP: ["Press − or + to move p. Watch the median.", "p को खिसकाने के लिए − या + दबाओ। माध्यक देखो।", "p ને ખસેડવા − કે + દબાવો. મધ્યસ્થ જુઓ."],
  /* pill lines: after an action */
  nLow: ["Mean {m} is too low.", "माध्य {m} कम है।", "સરેરાશ {m} ઓછી છે."], nHigh: ["Mean {m} is too high.", "माध्य {m} ज़्यादा है।", "સરેરાશ {m} વધુ છે."],
  nOk: ["Mean {m}. That is the goal!", "माध्य {m}। यही लक्ष्य है!", "સરેરાશ {m}. આ જ લક્ષ્ય છે!"], nTot: ["Total {t}: mean {m}.", "कुल {t}: माध्य {m}।", "કુલ {t}: સરેરાશ {m}."],
  nAdd: ["Added {v}. Median {a} → {b}.", "{v} जोड़ा। माध्यक {a} → {b}।", "{v} ઉમેર્યું. મધ્યસ્થ {a} → {b}."],
  nAddM: ["Added {v}. Mean {c}, median {b}.", "{v} जोड़ा। माध्य {c}, माध्यक {b}।", "{v} ઉમેર્યું. સરેરાશ {c}, મધ્યસ્થ {b}."],
  nRem: ["Removed {v}. Median {a} → {b}.", "{v} हटाया। माध्यक {a} → {b}।", "{v} કાઢ્યું. મધ્યસ્થ {a} → {b}."],
  nP: ["p = {v}. The median is {b}.", "p = {v}। माध्यक {b} है।", "p = {v}. મધ્યસ્થ {b} છે."],
  /* right / miss / answer: the total step */
  rTot: ["Yes! Total = {m} × {n} = {t}.", "सही! कुल = {m} × {n} = {t}।", "સાચું! કુલ = {m} × {n} = {t}."],
  mTot: ["Not yet. Mean × number gives the total.", "अभी नहीं। माध्य × संख्या से कुल मिलता है।", "હજી નહીં. સરેરાશ × સંખ્યાથી કુલ મળે છે."],
  aTot: ["The total is {m} × {n} = {t}.", "कुल {m} × {n} = {t} है।", "કુલ {m} × {n} = {t} છે."],
  /* the missing value */
  rMiss: ["Yes! {s} + {v} = {t}, and {t} ÷ {n} = {m}.", "सही! {s} + {v} = {t}, और {t} ÷ {n} = {m}।", "સાચું! {s} + {v} = {t}, અને {t} ÷ {n} = {m}."],
  mLow: ["Mean {m} is too low. Try a bigger value.", "माध्य {m} कम है। बड़ा मान आज़माओ।", "સરેરાશ {m} ઓછી છે. મોટું મૂલ્ય અજમાવો."],
  mHigh: ["Mean {m} is too high. Try a smaller value.", "माध्य {m} ज़्यादा है। छोटा मान आज़माओ।", "સરેરાશ {m} વધુ છે. નાનું મૂલ્ય અજમાવો."],
  aMiss: ["The missing value is {a}: {t} − {s} = {a}.", "लुप्त मान {a} है: {t} − {s} = {a}।", "ખૂટતું મૂલ્ય {a} છે: {t} − {s} = {a}."],
  /* the wrong count */
  rCo: ["Yes! {t} − {o} = {c}, and {c} ÷ {n} = {q}.", "सही! {t} − {o} = {c}, और {c} ÷ {n} = {q}।", "સાચું! {t} − {o} = {c}, અને {c} ÷ {n} = {q}."],
  mCoSame: ["The total is still {t}. Take away the extra {o}.", "कुल अब भी {t} है। ज़्यादा लिखे {o} को हटाओ।", "કુલ હજી {t} છે. વધારે લખાયેલા {o} ને કાઢો."],
  mCoOther: ["Total {c} is not right. Take away exactly {o}.", "कुल {c} सही नहीं है। ठीक {o} घटाओ।", "કુલ {c} સાચો નથી. બરાબર {o} ઘટાડો."],
  aCo: ["The correct total is {t} − {o} = {c}, mean {q}.", "सही कुल {t} − {o} = {c} है, माध्य {q}।", "સાચો કુલ {t} − {o} = {c} છે, સરેરાશ {q}."],
  /* median: predict up / down / same */
  rPUp: ["Yes! The median goes up: {a} → {b}.", "सही! माध्यक बढ़ा: {a} → {b}।", "સાચું! મધ્યસ્થ વધ્યું: {a} → {b}."],
  rPDown: ["Yes! The median goes down: {a} → {b}.", "सही! माध्यक घटा: {a} → {b}।", "સાચું! મધ્યસ્થ ઘટ્યું: {a} → {b}."],
  rPSame: ["Yes! The median stays {a}.", "सही! माध्यक {a} ही रहता है।", "સાચું! મધ્યસ્થ {a} જ રહે છે."],
  aPUp: ["The median goes up: {a} → {b}.", "माध्यक बढ़ता है: {a} → {b}।", "મધ્યસ્થ વધે છે: {a} → {b}."],
  aPDown: ["The median goes down: {a} → {b}.", "माध्यक घटता है: {a} → {b}।", "મધ્યસ્થ ઘટે છે: {a} → {b}."],
  aPSame: ["The median stays {a}.", "माध्यक {a} ही रहता है।", "મધ્યસ્થ {a} જ રહે છે."],
  mPred: ["Not yet. Sort the values and find the middle.", "अभी नहीं। मानों को क्रम में रखो और बीच का खोजो।", "હજી નહીં. મૂલ્યોને ક્રમમાં ગોઠવો અને વચ્ચેનું શોધો."],
  /* median: add a value, remove a value */
  rMa: ["Yes! {e}", "सही! {e}", "સાચું! {e}"],
  mMaLow: ["Median {b} is still too low. Add a bigger value.", "माध्यक {b} अभी कम है। बड़ा मान जोड़ो।", "મધ્યસ્થ {b} હજી ઓછું છે. મોટું મૂલ્ય ઉમેરો."],
  mMaHigh: ["Median {b} is too high. Add a smaller value.", "माध्यक {b} ज़्यादा है। छोटा मान जोड़ो।", "મધ્યસ્થ {b} વધુ છે. નાનું મૂલ્ય ઉમેરો."],
  aMa: ["Add {x}. {e}", "{x} जोड़ो। {e}", "{x} ઉમેરો. {e}"],
  mMrUp: ["The median went up: {a} → {b}. Remove a bigger value.", "माध्यक बढ़ा: {a} → {b}। बड़ा मान हटाओ।", "મધ્યસ્થ વધ્યું: {a} → {b}. મોટું મૂલ્ય કાઢો."],
  mMrSame: ["The median is still {a}. Remove a bigger value.", "माध्यक अब भी {a} है। बड़ा मान हटाओ।", "મધ્યસ્થ હજી {a} છે. મોટું મૂલ્ય કાઢો."],
  aMr: ["Remove {x}, a value above {a}: median {b}.", "{a} से बड़ा मान {x} हटाओ: माध्यक {b}।", "{a} થી મોટું મૂલ્ય {x} કાઢો: મધ્યસ્થ {b}."],
  /* median: the unknown p */
  rMp: ["Yes! With p = {p}, {m} sits in the middle, position {i}.", "सही! p = {p} पर {m} बीच में, स्थान {i} पर आता है।", "સાચું! p = {p} પર {m} વચ્ચે, સ્થાન {i} પર આવે છે."],
  mMpP: ["Not yet. Is {m} in the middle position {i}?", "अभी नहीं। क्या {m} बीच के स्थान {i} पर है?", "હજી નહીં. શું {m} વચ્ચેના સ્થાન {i} પર છે?"],
  aMpP: ["p = {p} puts {m} in the middle, position {i}.", "p = {p} से {m} बीच में, स्थान {i} पर आता है।", "p = {p} થી {m} વચ્ચે, સ્થાન {i} પર આવે છે."],
  mMp: ["The median is {b}, not {m}. Try a bigger p.", "माध्यक {b} है, {m} नहीं। बड़ा p आज़माओ।", "મધ્યસ્થ {b} છે, {m} નહીં. મોટું p અજમાવો."],
  aMp: ["Any p from {lo} up works. Try p = {p}.", "{lo} या उससे बड़ा कोई भी p चलेगा। p = {p} आज़माओ।", "{lo} કે તેથી મોટું કોઈ પણ p ચાલશે. p = {p} અજમાવો."],
  /* mean against median */
  rMcP: ["Yes! Mean {a} → {b}; median {c} → {d}.", "सही! माध्य {a} → {b}; माध्यक {c} → {d}।", "સાચું! સરેરાશ {a} → {b}; મધ્યસ્થ {c} → {d}."],
  mMcP: ["Not yet. Work out both with the new value.", "अभी नहीं। नए मान के साथ दोनों निकालो।", "હજી નહીં. નવા મૂલ્ય સાથે બંને શોધો."],
  aMcP: ["Mean {a} → {b}; median {c} → {d}.", "माध्य {a} → {b}; माध्यक {c} → {d}।", "સરેરાશ {a} → {b}; મધ્યસ્થ {c} → {d}."],
  rMc: ["Yes! Mean {a} → {b}, but median {c} → {d}.", "सही! माध्य {a} → {b}, पर माध्यक {c} → {d}।", "સાચું! સરેરાશ {a} → {b}, પણ મધ્યસ્થ {c} → {d}."],
  mMc: ["The mean is only {b}. Add a bigger value.", "माध्य केवल {b} है। बड़ा मान जोड़ो।", "સરેરાશ ફક્ત {b} છે. મોટું મૂલ્ય ઉમેરો."],
  aMc: ["Add {x}: the mean becomes {b}, the median {d}.", "{x} जोड़ो: माध्य {b}, माध्यक {d} हो जाता है।", "{x} ઉમેરો: સરેરાશ {b}, મધ્યસ્થ {d} થાય છે."],
  /* hint ladder (orienting, strategic, specific, bottom-out) */
  hTot1: ["Mean = total ÷ number of values.", "माध्य = कुल ÷ मानों की संख्या।", "સરેરાશ = કુલ ÷ મૂલ્યોની સંખ્યા."],
  hTot2: ["So total = mean × number of values.", "इसलिए कुल = माध्य × मानों की संख्या।", "તેથી કુલ = સરેરાશ × મૂલ્યોની સંખ્યા."],
  hTot3: ["Multiply {m} by {n}.", "{m} को {n} से गुणा करो।", "{m} ને {n} વડે ગુણો."],
  hTot4: ["{m} × {n} = {t}.", "{m} × {n} = {t}।", "{m} × {n} = {t}."],
  hKn1: ["Change the value and watch the total and the mean.", "मान बदलो और कुल व माध्य देखो।", "મૂલ્ય બદલો અને કુલ તથા સરેરાશ જુઓ."],
  hKn2: ["The total must be {t} for the mean to be {m}.", "माध्य {m} होने के लिए कुल {t} होना चाहिए।", "સરેરાશ {m} થવા કુલ {t} હોવો જોઈએ."],
  hKn3: ["The known total is {s}. How much more makes {t}?", "ज्ञात मानों का योग {s} है। {t} बनाने को और कितना चाहिए?", "જાણીતાં મૂલ્યોનો સરવાળો {s} છે. {t} કરવા બીજું કેટલું જોઈએ?"],
  hKn4: ["{t} − {s} = {a}. Set the value to {a}.", "{t} − {s} = {a}। मान {a} रखो।", "{t} − {s} = {a}. મૂલ્ય {a} રાખો."],
  hCo1: ["Only one tree's count is wrong, and it is {o} too high.", "केवल एक पेड़ की गिनती गलत है, और वह {o} ज़्यादा है।", "ફક્ત એક ઝાડની ગણતરી ખોટી છે, અને તે {o} વધારે છે."],
  hCo2: ["So the correct total is smaller than {t}.", "इसलिए सही कुल {t} से छोटा है।", "તેથી સાચો કુલ {t} કરતાં નાનો છે."],
  hCo3: ["Take away the extra {o} from {t}.", "{t} में से ज़्यादा लिखा {o} घटाओ।", "{t} માંથી વધારે લખાયેલા {o} ઘટાડો."],
  hCo4: ["{t} − {o} = {c}. Set the total to {c}.", "{t} − {o} = {c}। कुल {c} रखो।", "{t} − {o} = {c}. કુલ {c} રાખો."],
  hPre1: ["The median is the middle value of the sorted list.", "माध्यक क्रम में लगे मानों का बीच का मान है।", "મધ્યસ્થ ક્રમમાં ગોઠવેલાં મૂલ્યોનું વચ્ચેનું મૂલ્ય છે."],
  hPre2: ["Where will the new value sit in the sorted row?", "क्रम में नया मान कहाँ बैठेगा?", "ક્રમમાં નવું મૂલ્ય ક્યાં બેસશે?"],
  hPre2r: ["Which place in the sorted row loses a value?", "क्रम में किस स्थान का मान हटता है?", "ક્રમમાં કયા સ્થાનનું મૂલ્ય નીકળે છે?"],
  hPre3Up: ["The middle position moves right, to bigger values.", "बीच का स्थान दाईं ओर, बड़े मानों की ओर खिसकता है।", "વચ્ચેનું સ્થાન જમણી તરફ, મોટાં મૂલ્યો તરફ ખસે છે."],
  hPre3Down: ["The middle position moves left, to smaller values.", "बीच का स्थान बाईं ओर, छोटे मानों की ओर खिसकता है।", "વચ્ચેનું સ્થાન ડાબી તરફ, નાનાં મૂલ્યો તરફ ખસે છે."],
  hPre3Same: ["The middle position stays on the same value.", "बीच का स्थान उसी मान पर रहता है।", "વચ્ચેનું સ્થાન એ જ મૂલ્ય પર રહે છે."],
  hMa1: ["Watch the two middle values. Their average is the median.", "बीच के दो मानों को देखो। उनका औसत माध्यक है।", "વચ્ચેનાં બે મૂલ્યો જુઓ. તેમની સરેરાશ મધ્યસ્થ છે."],
  hMa2: ["The lower middle value stays {lo}. The median must be {x}.", "निचला मध्य मान {lo} ही रहता है। माध्यक {x} होना चाहिए।", "નીચેનું વચ્ચેનું મૂલ્ય {lo} જ રહે છે. મધ્યસ્થ {x} હોવું જોઈએ."],
  hMa3: ["({lo} + ?) ÷ 2 = {x}. Which value is ?", "({lo} + ?) ÷ 2 = {x}। ? कौन-सा मान है?", "({lo} + ?) ÷ 2 = {x}. ? કયું મૂલ્ય છે?"],
  hMa4: ["{x} × 2 − {lo} = {v}. Set the value to {v}.", "{x} × 2 − {lo} = {v}। मान {v} रखो।", "{x} × 2 − {lo} = {v}. મૂલ્ય {v} રાખો."],
  hMr1: ["The median is the middle value. Which values are above it?", "माध्यक बीच का मान है। उससे बड़े मान कौन-से हैं?", "મધ્યસ્થ વચ્ચેનું મૂલ્ય છે. તેનાથી મોટાં મૂલ્યો કયાં?"],
  hMr2: ["Remove a value above the median: the middle moves left.", "माध्यक से बड़ा मान हटाओ: बीच बाईं ओर खिसकता है।", "મધ્યસ્થથી મોટું મૂલ્ય કાઢો: વચ્ચેનું ડાબી તરફ ખસે છે."],
  hMr3: ["The values above {a} are {l}. Tap one of them.", "{a} से बड़े मान {l} हैं। उनमें से एक पर टैप करो।", "{a} થી મોટાં મૂલ્યો {l} છે. તેમાંથી એક પર ટેપ કરો."],
  hMr4: ["Tap {x}, then press Remove: the median becomes {b}.", "{x} पर टैप करो, फिर हटाओ दबाओ: माध्यक {b} हो जाएगा।", "{x} પર ટેપ કરો, પછી કાઢો દબાવો: મધ્યસ્થ {b} થશે."],
  hMpP1: ["Sort the values: the median is the middle one.", "मानों को क्रम में रखो: माध्यक बीच वाला है।", "મૂલ્યોને ક્રમમાં ગોઠવો: મધ્યસ્થ વચ્ચેનું છે."],
  hMpP2: ["{n1} values: the median is in position {i}.", "{n1} मान: माध्यक स्थान {i} पर है।", "{n1} મૂલ્ય: મધ્યસ્થ સ્થાન {i} પર છે."],
  hMpP3: ["Now {m} is in position {j}. Keep it in position {i}.", "अभी {m} स्थान {j} पर है। उसे स्थान {i} पर रखो।", "હાલ {m} સ્થાન {j} પર છે. તેને સ્થાન {i} પર રાખો."],
  hMpP4: ["p must be {m} or more. {v} works.", "p {m} या उससे बड़ा होना चाहिए। {v} चलेगा।", "p {m} કે તેથી મોટું હોવું જોઈએ. {v} ચાલશે."],
  hMp1: ["Watch where the p tile sits in the sorted row.", "देखो p वाला खाना क्रम में कहाँ बैठता है।", "જુઓ p વાળું ખાનું ક્રમમાં ક્યાં બેસે છે."],
  hMp2: ["The median is in position {i}. It must be {m}.", "माध्यक स्थान {i} पर है। वह {m} होना चाहिए।", "મધ્યસ્થ સ્થાન {i} પર છે. તે {m} હોવું જોઈએ."],
  hMp3: ["So p must sit after {m}, not before it.", "इसलिए p को {m} के बाद बैठना होगा, पहले नहीं।", "તેથી p {m} ની પછી બેસવો જોઈએ, પહેલાં નહીં."],
  hMp4: ["Set p to {m} or more, such as {p}.", "p को {m} या उससे बड़ा रखो, जैसे {p}।", "p ને {m} કે તેથી મોટું રાખો, જેમ કે {p}."],
  hMcP1: ["Work out the mean and the median again with {x} added.", "{x} जोड़कर माध्य और माध्यक फिर से निकालो।", "{x} ઉમેરીને સરેરાશ અને મધ્યસ્થ ફરી શોધો."],
  hMcP2: ["Mean uses the total. Median uses the middle position.", "माध्य कुल से बनता है। माध्यक बीच के स्थान से।", "સરેરાશ કુલ પરથી બને છે. મધ્યસ્થ વચ્ચેના સ્થાન પરથી."],
  hMcP3: ["{x} is the middle value itself. Does the middle change?", "{x} स्वयं बीच का मान है। क्या बीच बदलता है?", "{x} પોતે વચ્ચેનું મૂલ્ય છે. શું વચ્ચેનું બદલાય છે?"],
  hMc1: ["A bigger new value makes a bigger total.", "बड़ा नया मान कुल को बड़ा करता है।", "મોટું નવું મૂલ્ય કુલ મોટો કરે છે."],
  hMc2: ["Mean = total ÷ {n1}. For mean {g} the total is {t}.", "माध्य = कुल ÷ {n1}। माध्य {g} के लिए कुल {t} चाहिए।", "સરેરાશ = કુલ ÷ {n1}. સરેરાશ {g} માટે કુલ {t} જોઈએ."],
  hMc3: ["The total is {s} now. The new value must be {u} or more.", "अभी कुल {s} है। नया मान {u} या ज़्यादा होना चाहिए।", "હાલ કુલ {s} છે. નવું મૂલ્ય {u} કે વધુ હોવું જોઈએ."],
  hMc4: ["Set {v}, then press Add: mean {b}, median {d}.", "{v} रखो, फिर जोड़ो दबाओ: माध्य {b}, माध्यक {d}।", "{v} રાખો, પછી ઉમેરો દબાવો: સરેરાશ {b}, મધ્યસ્થ {d}."],
  /* working (the answer card) */
  wTot: ["Mean × number = total: {m} × {n} = {t}.", "माध्य × संख्या = कुल: {m} × {n} = {t}।", "સરેરાશ × સંખ્યા = કુલ: {m} × {n} = {t}."],
  wKn: ["The known values add up to {s}.", "ज्ञात मानों का योग {s} है।", "જાણીતાં મૂલ્યોનો સરવાળો {s} છે."],
  wMiss: ["Missing value = {t} − {s} = {a}.", "लुप्त मान = {t} − {s} = {a}।", "ખૂટતું મૂલ્ય = {t} − {s} = {a}."],
  wCo2: ["One count was {o} too high: {t} − {o} = {c}.", "एक गिनती {o} ज़्यादा थी: {t} − {o} = {c}।", "એક ગણતરી {o} વધારે હતી: {t} − {o} = {c}."],
  wCo3: ["Correct mean = {c} ÷ {n} = {q}.", "सही माध्य = {c} ÷ {n} = {q}।", "સાચી સરેરાશ = {c} ÷ {n} = {q}."],
  wMa1: ["{l} has median {a}.", "{l} का माध्यक {a} है।", "{l} નું મધ્યસ્થ {a} છે."],
  wMa2: ["Add {x}: {l}.", "{x} जोड़ो: {l}।", "{x} ઉમેરો: {l}."],
  wMr2: ["Remove {x}: {l}.", "{x} हटाओ: {l}।", "{x} કાઢો: {l}."],
  wMp2: ["Sorted, {m} is in position {j} of {n}.", "क्रम में {m}, {n} में से स्थान {j} पर है।", "ક્રમમાં {m}, {n} માંથી સ્થાન {j} પર છે."],
  wMp3: ["Any p of {m} or more keeps it in the middle.", "{m} या उससे बड़ा कोई भी p इसे बीच में रखता है।", "{m} કે તેથી મોટું કોઈ પણ p તેને વચ્ચે રાખે છે."],
  wMc1: ["Before: mean {a}, median {c}.", "पहले: माध्य {a}, माध्यक {c}।", "પહેલાં: સરેરાશ {a}, મધ્યસ્થ {c}."],
  wMc2: ["Add {x}: mean {b}, median {d}.", "{x} जोड़ो: माध्य {b}, माध्यक {d}।", "{x} ઉમેરો: સરેરાશ {b}, મધ્યસ્થ {d}."],
  wMc3: ["The mean follows size, the median position.", "माध्य आकार के साथ, माध्यक स्थान के साथ चलता है।", "સરેરાશ કદ સાથે, મધ્યસ્થ સ્થાન સાથે ચાલે છે."]
});

/* ---------------------------------------------------------------- data (data/chart_data.json; textbook 5.1 "Tinkering with Median", "Finding the Unknown", Figure it Out 5.1) */
var WR = { known: [42, 40, 39, 33, 48, 38, 42, 35, 32], n: 10, mean: 39.2 };         /* unknown.wrestlers: the tenth weight is smudged */
var CO = { n: 15, mean: 25.6, over: 3 };                                              /* unknown.coconuts: one tree's count is 3 too high */
var F7 = { known: [8, 13, 10, 4, 5, 20, 10], mean: 10.375, at: 6 };                   /* unknown.figureItOut7: 8, 13, 10, 4, 5, 20, y, 10 */
var DEMO = [4, 7, 8, 12, 14], DEMO_ADD = 11;                                          /* median.demo, median.add */
var F9 = [12, 47, 8, 73, 18, 35, 39, 8, 29, 25], F9_MED = 29;                          /* median.figureItOut9 and its wanted median */
var RR = [
  { k: "wr", kind: "mean", known: WR.known, at: WR.known.length, n: WR.n, mean: WR.mean, unit: true, cnt: "chPl", lo: 20, hi: 70, v0: 40, pos: 1, steps: ["pickT", "act"] },
  { k: "co", kind: "mean", co: true, n: CO.n, mean: CO.mean, over: CO.over, flag: 7, cnt: "chTr", lo: 370, hi: 395, v0: Math.round(CO.mean * CO.n), pos: 0, steps: ["pickT", "act"] },
  { k: "f7", kind: "mean", known: F7.known, at: F7.at, n: F7.known.length + 1, mean: F7.mean, cnt: "chN", lo: 0, hi: 30, v0: 10, steps: ["act"] },
  { k: "ma", kind: "med", data: DEMO, addVal: DEMO_ADD, lo: 0, hi: 30, v0: 8, step: 1, order: ["down", "up", "same"], steps: ["pickP", "act"] },
  { k: "mr", kind: "med", data: DEMO, rem: true, order: ["same", "down", "up"], steps: ["pickP", "act"] },
  { k: "mp", kind: "med", data: F9, unk: true, goal: F9_MED, lo: 0, hi: 100, v0: 15, step: 5, opts: [25, 10, 40], steps: ["pickP", "act"] },
  { k: "mc", kind: "med", data: DEMO, mc: true, goalMean: 15, lo: 0, hi: 100, v0: 10, step: 10, order: ["mean", "both", "med"], steps: ["pickP", "act"] }
];

/* ---------------------------------------------------------------- arithmetic: every number below is recomputed from the data */
function rnd(v) { return Math.round(v * 1e6) / 1e6; }
function sum(a) { return a.reduce(function (s, x) { return s + x; }, 0); }
function asc(a, b) { return a - b; }
function medianOf(a) { var s = a.slice().sort(asc), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }
function meanOf(a) { return sum(a) / a.length; }
function fm(v, d) { return String(+(+v).toFixed(d == null ? 3 : d)); }
function eq(a, b) { return Math.abs(a - b) < 1e-9; }
function firstGrid(r, test) { for (var v = r.lo; v <= r.hi + 1e-9; v += r.step || 1) if (test(v)) return v; return null; }
function withV(d, v) { return d.concat([v]).sort(asc); }
function listStr(a) { return a.join(", "); }
function X(r) {   /* everything the round knows without looking at the child's work */
  var o = {}, d;
  if (r.kind === "mean") {
    o.tt = rnd(r.mean * r.n); o.sK = r.known ? sum(r.known) : 0;
    o.ans = r.co ? o.tt - r.over : rnd(o.tt - o.sK); o.cm = r.co ? rnd(o.ans / r.n) : r.mean;
    return o;
  }
  d = r.data.slice().sort(asc); o.d = d; o.m0 = medianOf(d); o.mean0 = meanOf(d);
  if (r.k === "ma") { o.target = medianOf(withV(d, r.addVal)); o.ansV = firstGrid(r, function (v) { return eq(medianOf(withV(d, v)), o.target); }); o.pickAfter = o.target; o.pickX = r.addVal; }
  if (r.k === "mr") { o.pickX = d[0]; o.pickAfter = medianOf(d.slice(1)); o.big = d[d.length - 1]; o.afterBig = medianOf(d.slice(0, -1)); o.above = d.filter(function (v) { return v > o.m0 + 1e-9; }); }
  if (r.k === "mp") {
    o.n1 = d.length + 1; o.pos = (o.n1 + 1) / 2; o.ansV = firstGrid(r, function (v) { return eq(medianOf(withV(d, v)), r.goal); });
    o.lo = firstGrid({ lo: r.lo, hi: r.hi, step: 1 }, function (v) { return eq(medianOf(withV(d, v)), r.goal); });
    o.pickAns = r.opts.filter(function (v) { return eq(medianOf(withV(d, v)), r.goal); })[0]; o.j = d.indexOf(r.goal) + 1;
  }
  if (r.k === "mc") {
    o.pickX = o.m0; var a1 = withV(d, o.pickX); o.pickMean = meanOf(a1); o.pickMed = medianOf(a1);
    o.n1 = d.length + 1; o.need = Math.ceil(r.goalMean * o.n1 - sum(d) - 1e-9); o.ansV = firstGrid(r, function (v) { return meanOf(withV(d, v)) >= r.goalMean - 1e-9; });
    var a2 = withV(d, o.ansV); o.ansMean = meanOf(a2); o.ansMed = medianOf(a2);
  }
  return o;
}
function dirOf(a, b) { return eq(a, b) ? "same" : b > a ? "up" : "down"; }
var DIRKEY = { up: "Up", down: "Down", same: "Same" };
function eqTxt(vals) {
  var n = vals.length;
  if (n % 2) return tr("eqOdd", { i: (n + 1) / 2, m: fm(vals[(n - 1) / 2]) });
  return tr("eqEven", { a: fm(vals[n / 2 - 1]), b: fm(vals[n / 2]), m: fm((vals[n / 2 - 1] + vals[n / 2]) / 2) });
}
function totalNow(r, w) { return r.co ? w.v : X(r).sK + w.v; }
function sortedNow(r, w) { return r.unk ? withV(w.d, w.v) : w.d; }
function pushHist(w) { w.hist.push({ d: w.d.slice() }); if (w.hist.length > 20) w.hist.shift(); }

/* ---------------------------------------------------------------- what a press does */
function meanNote(r, w) {
  if (S.pill.kind === "hint") return;
  var x = X(r), tot = totalNow(r, w), mean = tot / r.n;
  if (r.co) { say(tr("nTot", { t: fm(tot), m: fm(mean) })); return; }
  say(eq(tot, x.tt) ? tr("nOk", { m: fm(mean) }) : tr(tot < x.tt ? "nLow" : "nHigh", { m: fm(mean) }));
}
function medNote(r, w, kind, v, a) {
  if (S.pill.kind === "hint") return;
  var b = fm(medianOf(sortedNow(r, w)));
  if (kind === "p") say(tr("nP", { v: fm(w.v), b: b }));
  else if (kind === "add") say(tr(r.mc ? "nAddM" : "nAdd", { v: fm(v), a: fm(a), b: b, c: fm(meanOf(w.d), 2) }));
  else say(tr("nRem", { v: fm(v), a: fm(a), b: b }));
}
function addValue() {
  var r = roundOf(), w = S.w, a = medianOf(w.d);
  if (w.d.length >= r.data.length + 3) { softMiss(tr("tooMany")); return; }
  pushHist(w); w.d = withV(w.d, w.v); w.newIdx = w.d.indexOf(w.v); w.sel = -1; R.fx.addAt = now(); sfx.pop(); medNote(r, w, "add", w.v, a);
}
function removeSel() {
  var r = roundOf(), w = S.w; if (w.sel < 0) return;
  if (w.d.length <= 3) { softMiss(tr("keepThree")); return; }
  var a = medianOf(w.d), v = w.d[w.sel]; pushHist(w); w.d.splice(w.sel, 1); w.sel = -1; w.newIdx = -1; sfx.fold(); medNote(r, w, "rem", v, a);
}
function undo() {
  var r = roundOf(), w = S.w, h = w.hist.pop(); if (!h) return;
  w.d = h.d; w.sel = -1; w.newIdx = -1; sfx.tick(); if (S.pill.kind !== "hint") say(tr("chMed", { m: fm(medianOf(w.d)) }));
}

/* ---------------------------------------------------------------- drawing helpers */
function chip(g, x, y, w, label, fill, stroke, ink) {
  el("rect", { x: x, y: y, width: w, height: 64, rx: 32, fill: fill, stroke: stroke, "stroke-width": 3 }, g);
  txt(g, label, x + w / 2, y + 32 + T.label * 0.35, { size: "label", anchor: "middle", fill: ink, maxw: w - 28, sizes: ["label", "micro"] });
}
function chipRow(g, bw, list) {   /* chips follow their words and shrink together when the board is narrow */
  var gap = 14, ws = list.map(function (c) { return Math.max(200, measure(c.t, T.label) + 48); });
  var tot = ws.reduce(function (a, b) { return a + b; }, 0) + gap * (list.length - 1), k = Math.min(1, (bw - 80) / tot), x = 40;
  list.forEach(function (c, i) { var ww = ws[i] * k; chip(g, x, 40, ww, c.t, c.f || "#fff", c.s || C.hair, c.i || C.ink); x += ww + gap; });
}
function tile(g, x, y, w, h, text, kind) {
  var st = { n: ["#fff", C.hair, C.ink, 0], mid: [C.purple, C.purple, "#fff", 0], q: [C.accentPale, C.purple, C.accentDark, 1], flag: ["#FDE9E5", C.coral, C.coralDark, 0] }[kind || "n"];
  el("rect", { x: x, y: y, width: w, height: h, rx: 18, fill: st[0], stroke: st[1], "stroke-width": kind === "mid" ? 0 : 4, "stroke-dasharray": st[3] ? "12 8" : null }, g);
  var fs = fitSize(text, w - 14, ["xl", "prompt", "label"]);
  txt(g, text, x + w / 2, y + h / 2 + T[fs] * 0.35, { size: fs, anchor: "middle", fill: st[2] });
}
function story(g, bw, bh, key) {   /* a Gemini picture in the calm bottom-right corner of a question board; nothing is drawn while the picture is absent */
  if (S.screen !== "walk" || !isPick(stepId()) || !IMG[key]) return;
  picture(g, key, bw - 40 - 200, bh - 40 - 133, 200, 133, {});
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    if (r.kind === "mean") return { v: r.v0, touched: false };
    return { d: r.data.slice().sort(asc), v: r.v0 != null ? r.v0 : 0, sel: -1, hist: [], touched: false, newIdx: -1 };
  },
  task: function (r, id, w) {
    var x = X(r), u = r.unit ? tr("kg") : "";
    if (r.k === "wr") return id === "pickT" ? tr("tWrT", { n: r.n, m: fm(r.mean), u: u }) : tr("tWr", { m: fm(r.mean), u: u });
    if (r.k === "co") return id === "pickT" ? tr("tCoT", { n: r.n, m: fm(r.mean) }) : tr("tCo", { o: r.over });
    if (r.k === "f7") { var l = r.known.map(String); l.splice(r.at, 0, "y"); return tr("tF7", { l: listStr(l), m: fm(r.mean) }); }
    if (r.k === "ma") return id === "pickP" ? tr("tMaP", { a: fm(x.m0), x: r.addVal }) : tr("tMa", { x: fm(x.target) });
    if (r.k === "mr") return id === "pickP" ? tr("tMrP", { a: fm(x.m0), x: x.pickX }) : tr("tMr");
    if (r.k === "mp") return id === "pickP" ? tr("tMpP", { n: x.d.length, m: fm(r.goal) }) : tr("tMp", { n1: x.n1, m: fm(r.goal) });
    return id === "pickP" ? tr("tMcP", { x: fm(x.pickX) }) : tr("tMc", { g: fm(r.goalMean) });
  },
  say: function (r, id, w) {
    if (isPick(id)) return tr("sPick");
    return tr({ wr: "sMean", f7: "sMean", co: "sCo", ma: "sAdd", mc: "sAdd", mr: "sRem", mp: "sP" }[r.k]);
  },
  ready: function (r, id, w) {
    if (r.kind === "mean" || r.k === "mp") return w.touched;
    return w.d.length !== r.data.length;
  },
  judge: function (r, id, w) {
    var x = X(r), tot, med, mean;
    if (r.kind === "mean") {
      if (r.co) return eq(w.v, x.ans) ? null : { c: fm(w.v), same: eq(w.v, r.v0) };
      tot = totalNow(r, w); return eq(tot, x.tt) ? null : { dir: tot < x.tt ? "low" : "high" };
    }
    med = medianOf(sortedNow(r, w)); mean = meanOf(w.d);
    if (r.k === "ma") return eq(med, x.target) ? null : { b: fm(med), low: med < x.target };
    if (r.k === "mr") return med < x.m0 - 1e-9 ? null : { a: fm(x.m0), b: fm(med), up: med > x.m0 + 1e-9 };
    if (r.k === "mp") return eq(med, r.goal) ? null : { b: fm(med) };
    return mean >= r.goalMean - 1e-9 ? null : { b: fm(mean, 2) };
  },
  reveal: function (r, id, w) {
    var x = X(r);
    if (r.kind === "mean") { w.v = x.ans; return; }
    if (r.k === "ma" || r.k === "mc") { w.d = withV(x.d, x.ansV); w.newIdx = w.d.indexOf(x.ansV); R.fx.addAt = now(); }
    else if (r.k === "mr") { w.d = x.d.slice(0, -1); w.sel = -1; }
    else if (r.k === "mp") { w.v = x.ansV; }
  },
  pick: function (r, id) {
    var x = X(r), o, ans;
    if (id === "pickT") {
      var wrongA = fm(rnd(r.mean + r.n)), wrongB = fm(rnd(r.mean * (r.n - 1))), right = fm(x.tt);
      return { opts: r.pos === 0 ? [right, wrongA, wrongB] : r.pos === 1 ? [wrongA, right, wrongB] : [wrongA, wrongB, right], ans: right };
    }
    if (r.k === "mp") return { opts: r.opts.map(String), ans: String(x.pickAns) };
    if (r.k === "mc") {
      var key = !eq(x.pickMean, x.mean0) && !eq(x.pickMed, x.m0) ? "both" : !eq(x.pickMean, x.mean0) ? "mean" : "med", nm = { both: "oBoth", mean: "oMean", med: "oMedn" };
      return { opts: r.order.map(function (k) { return tr(nm[k]); }), ans: tr(nm[key]) };
    }
    var dk = dirOf(x.m0, x.pickAfter), nk = { up: "oUp", down: "oDown", same: "oSame" };
    return { opts: r.order.map(function (k) { return tr(nk[k]); }), ans: tr(nk[dk]) };
  },
  truth: function (r) {
    var x = X(r);
    if (r.kind === "mean") return fm(r.co ? x.cm : x.ans);
    return fm({ ma: x.target, mr: x.afterBig, mp: r.goal, mc: x.ansMean }[r.k], 2);
  },
  msg: function (r, id, kind, j) {
    var x = X(r), w = S.w, key;
    if (r.kind === "mean") {
      var tot = totalNow(r, w), p = { m: fm(r.mean), n: r.n, t: fm(x.tt), s: fm(x.sK), v: fm(w.v), a: fm(x.ans), c: fm(x.ans), o: r.over, q: fm(x.cm) };
      if (id === "pickT") return tr(kind === "right" ? "rTot" : kind === "miss" ? "mTot" : "aTot", p);
      if (r.co) return kind === "right" ? tr("rCo", p) : kind === "ans" ? tr("aCo", p) : tr(j.same ? "mCoSame" : "mCoOther", { t: fm(x.tt), c: j.c, o: r.over });
      p.m = fm(tot / r.n); if (kind === "right") return tr("rMiss", p); if (kind === "ans") { p.m = fm(r.mean); return tr("aMiss", p); }
      return tr(j.dir === "low" ? "mLow" : "mHigh", p);
    }
    if (id === "pickP") {
      if (r.k === "mp") { var pp = { p: x.pickAns, m: fm(r.goal), i: x.pos }; return tr(kind === "right" ? "rMp" : kind === "miss" ? "mMpP" : "aMpP", pp); }
      if (r.k === "mc") { var q = { a: fm(x.mean0, 2), b: fm(x.pickMean, 2), c: fm(x.m0), d: fm(x.pickMed) }; return tr(kind === "right" ? "rMcP" : kind === "miss" ? "mMcP" : "aMcP", q); }
      var dk = DIRKEY[dirOf(x.m0, x.pickAfter)], pa = { a: fm(x.m0), b: fm(x.pickAfter) };
      return tr(kind === "right" ? "rP" + dk : kind === "miss" ? "mPred" : "aP" + dk, pa);
    }
    var sv = sortedNow(r, w), med = medianOf(sv);
    if (r.k === "ma") return kind === "right" ? tr("rMa", { e: eqTxt(sv) }) : kind === "ans" ? tr("aMa", { x: fm(x.ansV), e: eqTxt(sv) }) : tr(j.low ? "mMaLow" : "mMaHigh", j);
    if (r.k === "mr") return kind === "right" ? tr("rPDown", { a: fm(x.m0), b: fm(med) }) : kind === "ans" ? tr("aMr", { x: fm(x.big), a: fm(x.m0), b: fm(x.afterBig) }) : tr(j.up ? "mMrUp" : "mMrSame", j);
    if (r.k === "mp") return kind === "right" ? tr("rMp", { p: fm(w.v), m: fm(r.goal), i: x.pos }) : kind === "ans" ? tr("aMp", { lo: x.lo, p: fm(x.ansV) }) : tr("mMp", { b: j.b, m: fm(r.goal) });
    var mm = { a: fm(x.mean0, 2), b: fm(meanOf(w.d), 2), c: fm(x.m0), d: fm(med), x: fm(x.ansV) };
    return kind === "right" ? tr("rMc", mm) : kind === "ans" ? tr("aMc", mm) : tr("mMc", { b: j.b });
  },
  hints: function (r, id, w) {
    var x = X(r), p, dk;
    if (r.kind === "mean") {
      p = { m: fm(r.mean), n: r.n, t: fm(x.tt), s: fm(x.sK), a: fm(x.ans), c: fm(x.ans), o: r.over };
      if (id === "pickT") return ["hTot1", "hTot2", "hTot3", "hTot4"].map(function (k) { return tr(k, p); });
      return (r.co ? ["hCo1", "hCo2", "hCo3", "hCo4"] : ["hKn1", "hKn2", "hKn3", "hKn4"]).map(function (k) { return tr(k, p); });
    }
    if (id === "pickP") {
      if (r.k === "mp") { p = { n1: x.n1, i: x.pos, m: fm(r.goal), j: x.j, v: x.pickAns }; return ["hMpP1", "hMpP2", "hMpP3", "hMpP4"].map(function (k) { return tr(k, p); }); }
      if (r.k === "mc") { p = { x: fm(x.pickX), a: fm(x.mean0, 2), b: fm(x.pickMean, 2), c: fm(x.m0), d: fm(x.pickMed) }; return [tr("hMcP1", p), tr("hMcP2"), tr("hMcP3", p), tr("aMcP", p)]; }
      dk = DIRKEY[dirOf(x.m0, x.pickAfter)]; p = { a: fm(x.m0), b: fm(x.pickAfter) };
      return [tr("hPre1"), tr(r.k === "mr" ? "hPre2r" : "hPre2"), tr("hPre3" + dk), tr("aP" + dk, p)];
    }
    if (r.k === "ma") { p = { lo: fm(x.m0), x: fm(x.target), v: fm(x.ansV) }; return ["hMa1", "hMa2", "hMa3", "hMa4"].map(function (k) { return tr(k, p); }); }
    if (r.k === "mr") { p = { a: fm(x.m0), l: listStr(x.above), x: fm(x.big), b: fm(x.afterBig) }; return ["hMr1", "hMr2", "hMr3", "hMr4"].map(function (k) { return tr(k, p); }); }
    if (r.k === "mp") { p = { i: x.pos, m: fm(r.goal), p: fm(x.ansV) }; return ["hMp1", "hMp2", "hMp3", "hMp4"].map(function (k) { return tr(k, p); }); }
    p = { n1: x.n1, g: fm(r.goalMean), t: fm(r.goalMean * x.n1), s: sum(x.d), u: x.need, v: fm(x.ansV), b: fm(x.ansMean, 2), d: fm(x.ansMed) };
    return ["hMc1", "hMc2", "hMc3", "hMc4"].map(function (k) { return tr(k, p); });
  },
  working: function (r) {
    var x = X(r), l;
    if (r.kind === "mean") {
      var p = { m: fm(r.mean), n: r.n, t: fm(x.tt), s: fm(x.sK), a: fm(x.ans), c: fm(x.ans), o: r.over, q: fm(x.cm) };
      return r.co ? [tr("wTot", p), tr("wCo2", p), tr("wCo3", p)] : [tr("wTot", p), tr("wKn", p), tr("wMiss", p)];
    }
    if (r.k === "ma") { l = withV(x.d, r.addVal); return [tr("wMa1", { l: listStr(x.d), a: fm(x.m0) }), tr("wMa2", { x: r.addVal, l: listStr(l) }), eqTxt(l)]; }
    if (r.k === "mr") { l = x.d.slice(0, -1); return [tr("wMa1", { l: listStr(x.d), a: fm(x.m0) }), tr("wMr2", { x: x.big, l: listStr(l) }), eqTxt(l)]; }
    if (r.k === "mp") return [tr("hMpP2", { n1: x.n1, i: x.pos }), tr("wMp2", { m: fm(r.goal), j: x.j, n: x.d.length }), tr("wMp3", { m: fm(r.goal) })];
    var q = { a: fm(x.mean0, 2), b: fm(x.ansMean, 2), c: fm(x.m0), d: fm(x.ansMed), x: fm(x.ansV) };
    return [tr("wMc1", q), tr("wMc2", q), tr("wMc3")];
  },
  checkKey: function () { return "check"; },
  snap: function (r, w) {
    if (r.kind === "mean") { var tot = totalNow(r, w); return { round: r.k, known: r.known || null, count: r.n, givenMean: r.mean, candidate: w.v, total: tot, meanNow: +(tot / r.n).toFixed(4) }; }
    var sv = sortedNow(r, w);
    return { round: r.k, data: sv, p: r.unk ? w.v : null, median: medianOf(sv), mean: +meanOf(sv).toFixed(4), selected: w.sel >= 0 ? w.d[w.sel] : null };
  },
  taps: function (r, id, w) {
    if (isPick(id)) return [];
    var x = X(r), t = [], k, goal, steps, st = r.step || 1;
    if (r.kind === "mean") { steps = Math.round(x.ans - w.v); for (k = 0; k < Math.abs(steps); k++) t.push(steps > 0 ? "v+" : "v-"); return t; }
    if (r.k === "mr") return ["tile:" + (w.d.length - 1), "remove"];
    steps = Math.round((x.ansV - w.v) / st); for (k = 0; k < Math.abs(steps); k++) t.push(steps > 0 ? "v+" : "v-");
    if (r.k !== "mp") t.push("add");
    return t;
  },
  hero: function (g, x, y, w, h) {   /* the intro example, drawn only while there is no Gemini picture: the smudged weight of the textbook */
    if (IMG.hero) return;
    var vals = [42, 40, null, 33], tw = 100, gap = 14, x0 = x + (w - (vals.length * tw + (vals.length - 1) * gap)) / 2;
    vals.forEach(function (v, i) { tile(g, x0 + i * (tw + gap), y + 84, tw, 96, v == null ? "?" : String(v), v == null ? "q" : "n"); });
    chip(g, x + w / 2 - 170, y + 224, 340, tr("chMean", { m: fm(WR.mean) }), "#fff", C.hair, C.ink);
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), act = !isPick(id), closed = S.closed, x = X(r), cy = bh - 142, i;
    var ty = 124 + Math.round((bh - 464) * 0.25), th = 80, gap = 10;
    if (r.kind === "mean") {
      var tot = totalNow(r, w), mean = tot / r.n, u = r.unit ? tr("kg") : "";
      var chips = [{ t: tr("chMean", { m: fm(r.mean) }) }, { t: tr(r.cnt, { n: r.n }) }];
      if (r.steps[0] === "pickT") chips.push({ t: S.si === 0 ? tr("chTotQ") : tr("chTot", { t: fm(x.tt) }), f: C.accentPale, s: C.accent, i: C.accentDark });
      chipRow(g, bw, chips);
      var it = [], kn = 0;
      for (i = 0; i < r.n; i++) {
        if (r.co) it.push(i === r.flag ? { t: "+" + r.over, k: "flag" } : { t: "?", k: "n" });
        else if (i === r.at) it.push({ t: act ? fm(w.v) : "?", k: "q" });
        else it.push({ t: String(r.known[kn++]), k: "n" });
      }
      var tw = Math.min(120, (bw - 80 - gap * (it.length - 1)) / it.length), x0 = (bw - (it.length * tw + gap * (it.length - 1))) / 2;
      it.forEach(function (e, k) { tile(g, x0 + k * (tw + gap), ty, tw, th, e.t, e.k); });
      var yC = ty + th + 46, yD = yC + 52, xt = Math.max(60, x0);   /* the two lines start where the tile row starts */
      txt(g, r.co ? tr("coNote", { o: r.over }) : tr(r.unit ? "knW" : "knV", { k: r.known.length, s: fm(x.sK), u: u }), xt, yC, { size: "label", weight: REG, fill: C.inkSoft, maxw: bw - xt - 60, sizes: ["label", "micro"] });
      if (act) txt(g, r.co ? tr("liveCo", { t: fm(tot), n: r.n, m: fm(mean) }) : tr("liveTM", { s: fm(x.sK), v: fm(w.v), t: fm(tot), n: r.n, m: fm(mean) }), xt, yD, { size: "label", fill: C.ink, maxw: bw - xt - 60, sizes: ["label", "micro"] });
      if (act) {
        var end = stepper(g, "v", 60, cy, 170, w.v, r.lo, r.hi, 1, function (v) { w.v = v; w.touched = true; meanNote(r, w); }, { disabled: closed });
        var sw = r.co ? 0 : 360, lx = end + 26;
        txt(g, tr(r.co ? "lblT" : r.unit ? "lblW" : "lblY", { u: u }), lx, cy + 63, { size: "label", weight: REG, fill: C.inkSoft, maxw: bw - 60 - sw - 24 - lx, sizes: ["label", "micro"] });
        if (!r.co) {
          var st = eq(tot, x.tt) ? ["stOk", C.goodPale, C.good, C.goodDark] : tot < x.tt ? ["stLow", C.accentPale, C.accent, C.accentDark] : ["stHigh", "#FDE9E5", C.coral, C.coralDark];
          chip(g, bw - 60 - sw, cy + 20, sw, tr(st[0]), st[1], st[2], st[3]);
        }
      } else if (r.k === "wr") story(g, bw, bh, "hero"); else if (r.k === "co") story(g, bw, bh, "farm");
      return;
    }
    /* ---- the median board: the sorted row of values, the middle one(s) in purple ---- */
    var items = w.d.map(function (v) { return { v: v }; });
    if (r.unk && act) { items.push({ v: w.v, p: 1 }); items.sort(function (a, b) { return a.v - b.v || (a.p ? 1 : 0) - (b.p ? 1 : 0); }); }
    if (r.unk && !act) items.push({ q: 1 });
    var vals = items.filter(function (e) { return !e.q; }).map(function (e) { return e.v; }), n = vals.length, complete = !(r.unk && !act);
    var med = medianOf(vals), meanV = meanOf(vals), mid = complete ? (n % 2 ? [(n - 1) / 2] : [n / 2 - 1, n / 2]) : [];
    var ch = [{ t: tr("chN", { n: r.unk ? x.n1 : n }) }];
    if (r.unk) { ch.push({ t: complete ? tr("chMed", { m: fm(med) }) : tr("chMedQ"), f: complete && eq(med, r.goal) ? C.goodPale : "#fff", s: complete && eq(med, r.goal) ? C.good : C.hair }); ch.push({ t: tr("chGoal", { m: fm(r.goal) }), f: C.accentPale, s: C.accent, i: C.accentDark }); }
    else {
      var okMed = r.k === "ma" ? eq(med, x.target) : r.k === "mr" ? med < x.m0 - 1e-9 : false;
      ch.push({ t: eq(med, x.m0) ? tr("chMed", { m: fm(med) }) : tr("chMedTo", { a: fm(x.m0), b: fm(med) }), f: okMed ? C.goodPale : "#fff", s: okMed ? C.good : C.hair });
      if (r.mc) { var okMean = meanV >= r.goalMean - 1e-9; ch.push({ t: eq(meanV, x.mean0) ? tr("chMean", { m: fm(meanV, 2) }) : tr("chMeanTo", { a: fm(x.mean0, 2), b: fm(meanV, 2) }), f: okMean ? C.goodPale : "#fff", s: okMean ? C.good : C.hair }); }
    }
    chipRow(g, bw, ch);
    var m = items.length, tw2 = Math.min(120, (bw - 80 - gap * (m - 1)) / m), x1 = (bw - (m * tw2 + gap * (m - 1))) / 2, posY = ty + th + 38;
    var canSel = act && r.rem && !closed;
    items.forEach(function (e, k) {
      var tx = x1 + k * (tw2 + gap), kind = e.q ? "q" : mid.indexOf(k) >= 0 ? "mid" : "n", fresh = act && k === w.newIdx && R.fx.addAt && now() - R.fx.addAt < 480, a = fresh ? anim(R.fx.addAt, 450) : null;
      var tg = grp(g, a ? { class: "np-drop", style: a } : {});
      tile(tg, tx, ty, tw2, th, e.q ? "p" : fm(e.v), kind);
      if (e.p) el("rect", { x: tx - 7, y: ty - 7, width: tw2 + 14, height: th + 14, rx: 24, fill: "none", stroke: C.accentDark, "stroke-width": 4, "stroke-dasharray": "12 8" }, tg);
      if (canSel && w.sel === k) el("rect", { x: tx - 7, y: ty - 7, width: tw2 + 14, height: th + 14, rx: 24, fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "10 7" }, tg);
      if (!e.q) txt(g, String(k + 1), tx + tw2 / 2, posY, { size: "tick", weight: REG, anchor: "middle", fill: C.inkSoft });
      if (canSel) { var hg = grp(g); el("rect", { x: tx - gap / 2, y: ty - 14, width: tw2 + gap, height: th + 28, fill: "transparent" }, hg); mkTap(hg, "tile:" + k, "value " + fm(e.v), A((function (kk) { return function () { w.sel = (w.sel === kk ? -1 : kk); sfx.tick(); if (S.pill.kind !== "hint" && w.sel >= 0) say(tr("sRem")); }; })(k)), false); }
    });
    if (x1 - 60 >= measure(tr("posWord"), T.tick, REG) + 14) txt(g, tr("posWord"), 60, posY, { size: "tick", weight: REG, fill: C.inkSoft });   /* the caption only when it fits left of the first tile */
    var eqY = Math.round((posY + cy) / 2 + 14);
    if (complete) {
      var cxm = x1 + (mid.reduce(function (a, k) { return a + k; }, 0) / mid.length) * (tw2 + gap) + tw2 / 2;
      txt(g, eqTxt(vals), cxm, eqY, { size: "label", fill: C.ink, anchor: "middle", maxw: 2 * Math.min(cxm - 50, bw - 50 - cxm, 600), sizes: ["label", "micro"] });
    } else txt(g, tr("pNote"), bw / 2, eqY, { size: "label", weight: REG, fill: C.inkSoft, anchor: "middle", maxw: bw - 120, sizes: ["label", "micro"] });
    if (!act) { if (r.k === "ma") story(g, bw, bh, "queue"); return; }
    /* the controls */
    if (r.rem) {
      bbtn(g, "remove", "remove", 60, cy, 210, 104, tr("remove"), removeSel, { kind: "warm", size: "label", disabled: closed || w.sel < 0 });
      bbtn(g, "undo", "undo", 286, cy, 210, 104, tr("undo"), undo, { kind: "ghost", size: "label", disabled: closed || !w.hist.length });
    } else {
      var e2 = stepper(g, "v", 60, cy, 170, w.v, r.lo, r.hi, r.step, function (v) { w.v = v; w.touched = true; if (r.unk) medNote(r, w, "p"); }, { disabled: closed });
      if (r.unk) txt(g, tr("lblP"), e2 + 26, cy + 63, { size: "label", weight: REG, fill: C.inkSoft, maxw: bw - 60 - e2 - 26, sizes: ["label", "micro"] });
      else {
        bbtn(g, "add", "add", e2 + 26, cy, 210, 104, tr("add"), addValue, { kind: "primary", size: "label", disabled: closed });
        bbtn(g, "undo", "undo", e2 + 26 + 226, cy, 210, 104, tr("undo"), undo, { kind: "ghost", size: "label", disabled: closed || !w.hist.length });
      }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "missing_value_lab" });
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
