// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch12_viral_newtools/class7_ch12_remainder_cycle_tracker.html ("Remainder Cycle Tracker", M2.S27.T27.C110.2D1; the HTML's own id was class7_ch12_remainder_cycle_tracker).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S27.T27.C110.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Remainder Cycle Tracker board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Remainder Cycle Tracker"></svg>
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
/* Remainder Cycle Tracker · M2.S27.T27.C110.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 12 Another Peek Beyond the Point.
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
var TOOL_ID = "M2.S27.T27.C110.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch12:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Remainder Cycle Tracker
// KEY: remainder_cycle_tracker
// PICS: hero_cycle

/* NCERT Ganita Prakash Grade 7 ch 12, "Does This Ever End?": in a long division by a whole number every remainder is below the divisor,
   so a remainder either reaches 0 (the division ends) or comes back (the digits repeat for ever).
   Learning object: a long division run one step per tap + a ring of slots 0..d-1 that light up as remainders appear.
   Every number is exact integer arithmetic (the amount to share is 10 x the last remainder); nothing here is a float. */
Object.assign(STR, {
  title: ["Remainder Cycle Tracker", "शेषफल चक्र ट्रैकर", "શેષ ચક્ર ટ્રેકર"],
  blurb: ["Run the division. Watch the remainders. Does it ever end?", "भाग चलाओ। शेषफल देखो। क्या यह कभी खत्म होता है?", "ભાગાકાર ચલાવો. શેષ જુઓ. શું તે ક્યારેય પૂરો થાય છે?"],
  finishTitle: ["Divisions that end or repeat", "भाग जो खत्म होते हैं या दोहराते हैं", "ભાગાકાર જે પૂરા થાય કે દોહરાય"],
  tP: ["Will {N} ÷ {d} end, or go on for ever?", "क्या {N} ÷ {d} खत्म होगा, या हमेशा चलेगा?", "શું {N} ÷ {d} પૂરું થશે, કે હંમેશા ચાલશે?"],
  tRun: ["Run {N} ÷ {d} until a remainder repeats or is 0.", "{N} ÷ {d} को तब तक चलाओ जब तक शेषफल दोहराए या 0 हो।", "{N} ÷ {d} ત્યાં સુધી ચલાવો જ્યાં સુધી શેષ ફરી આવે કે 0 થાય."],
  tBlock: ["Pick the repeating block of digits.", "आवर्ती अंकों का समूह चुनो।", "આવર્તી અંકોનો સમૂહ પસંદ કરો."],
  tQuot: ["What is the quotient of {N} ÷ {d}?", "{N} ÷ {d} का भागफल क्या है?", "{N} ÷ {d} નો ભાગફળ શું છે?"],
  oEnds: ["It ends", "यह खत्म होता है", "તે પૂરું થાય છે"], oGoes: ["It goes on for ever", "यह हमेशा चलता है", "તે હંમેશા ચાલે છે"],
  sayP: ["Think first. Then pick an answer.", "पहले सोचो। फिर उत्तर चुनो।", "પહેલાં વિચારો. પછી જવાબ પસંદ કરો."],
  sayRun: ["Run a step. Each remainder lights a slot.", "चरण चलाओ। हर शेषफल एक खाना चमकाता है।", "પગલું ચલાવો. દરેક શેષ એક ખાનું ચમકાવે."],
  sayB: ["Look at the steps. Pick an answer.", "चरणों को देखो। उत्तर चुनो।", "પગલાં જુઓ. જવાબ પસંદ કરો."],
  mStep: ["{a} ÷ {d} = {q}, remainder {r}", "{a} ÷ {d} = {q}, शेषफल {r}", "{a} ÷ {d} = {q}, શેષ {r}"],
  mLow: ["Too small: remainder {r} is not below {d}.", "अंक छोटा: शेषफल {r}, {d} से कम नहीं।", "અંક નાનો: શેષ {r}, {d} થી ઓછો નથી."],
  mHigh: ["Too big: {p} is more than {a}.", "अंक बड़ा: {p}, {a} से ज़्यादा है।", "અંક મોટો: {p}, {a} કરતાં વધુ છે."],
  mBack: ["Remainder {r} is back! Same steps again.", "शेषफल {r} फिर आया! वही चरण दोहराएँगे।", "શેષ {r} ફરી આવ્યો! એ જ પગલાં ફરી થશે."],
  mEnd: ["Remainder 0. The division ends.", "शेषफल 0। भाग यहीं खत्म।", "શેષ 0. ભાગાકાર અહીં પૂરો."],
  mWait: ["Wait for the run to finish.", "चलना पूरा होने दो।", "ચાલવાનું પૂરું થવા દો."],
  rP: ["Good call. Now run it to test.", "अच्छा अनुमान। अब चलाकर जाँचो।", "સરસ અંદાજ. હવે ચલાવીને ચકાસો."],
  missP: ["Remainders stay below {d}. Think again.", "शेषफल {d} से कम रहते हैं। फिर सोचो।", "શેષ {d} થી ઓછા રહે છે. ફરી વિચારો."],
  ansPE: ["It ends. Run it and see why.", "यह खत्म होता है। चलाकर देखो।", "તે પૂરું થાય છે. ચલાવીને જુઓ."],
  ansPG: ["It goes on for ever. Run to test it.", "यह हमेशा चलता है। चलाकर जाँचो।", "તે હંમેશા ચાલે છે. ચલાવીને ચકાસો."],
  rRunRep: ["Step {b} repeats step {a}: remainder {r}.", "चरण {b} = चरण {a}: शेषफल {r}।", "પગલું {b} = પગલું {a}: શેષ {r}."],
  rRunEnd: ["Remainder 0 at step {b}. It ends!", "चरण {b} पर शेषफल 0। खत्म!", "પગલું {b} પર શેષ 0. પૂરું!"],
  missRun: ["Run on until a remainder repeats or is 0.", "तब तक चलाओ जब तक शेषफल दोहराए या 0 हो।", "શેષ ફરી આવે કે 0 થાય ત્યાં સુધી ચલાવો."],
  rBlock: ["Right! That block repeats for ever.", "सही! यह समूह हमेशा दोहराता है।", "સાચું! આ સમૂહ હંમેશા દોહરાય છે."],
  rQuot: ["Right! The quotient is {q}.", "सही! भागफल {q} है।", "સાચું! ભાગફળ {q} છે."],
  missBlock: ["Use the digits between equal remainders.", "बराबर शेषफलों के बीच के अंक लो।", "સરખા શેષ વચ્ચેના અંકો લો."],
  missQuot: ["Join the quotient digits in order.", "भागफल के अंक क्रम से जोड़ो।", "ભાગફળના અંકો ક્રમથી જોડો."],
  ansBlock: ["The repeating block is {b}.", "आवर्ती समूह {b} है।", "આવર્તી સમૂહ {b} છે."],
  ansQuot: ["The quotient is {q}. It ends.", "भागफल {q} है। यह खत्म होता है।", "ભાગફળ {q} છે. તે પૂરો થાય છે."],
  h1: ["Dividing by {d}: which remainders can occur?", "{d} से भाग: कौन-से शेषफल आ सकते हैं?", "{d} થી ભાગ: કયા શેષ આવી શકે?"],
  h2: ["If a remainder returns, the steps repeat.", "शेषफल लौटे तो वही चरण दोहराएँगे।", "શેષ પાછો આવે તો એ જ પગલાં દોહરાશે."],
  h3: ["List remainders till one repeats or is 0.", "शेषफल लिखो, जब तक दोहराए या 0 हो।", "શેષ લખો, ફરી આવે કે 0 થાય ત્યાં સુધી."],
  h4: ["The ring shows the repeat. Read the digits.", "चक्र दोहराव दिखाता है। अंक पढ़ो।", "ચક્ર દોહરાવ બતાવે છે. અંકો વાંચો."],
  h5: ["Remainder 0 ends it. Else one must return.", "शेषफल 0 से खत्म। नहीं तो कोई लौटेगा।", "શેષ 0 આવે તો પૂરું. નહીં તો કોઈ પાછો આવે."],
  hB1: ["Find the two equal remainders in the list.", "सूची में दो बराबर शेषफल ढूँढो।", "યાદીમાં બે સરખા શેષ શોધો."],
  hB2: ["The digits between them are the block.", "इनके बीच के अंक ही समूह हैं।", "તેમની વચ્ચેના અંકો એ જ સમૂહ છે."],
  hQ1: ["Write each step's digit in order.", "हर चरण का अंक क्रम से लिखो।", "દરેક પગલાનો અંક ક્રમથી લખો."],
  hQ2: ["The first digit comes before the point.", "पहला अंक दशमलव बिंदु से पहले आता है।", "પહેલો અંક દશાંશ ચિહ્ન પહેલાં આવે છે."],
  w1: ["Every remainder is below {d}.", "हर शेषफल {d} से कम है।", "દરેક શેષ {d} થી ઓછો છે."],
  w2rep: ["So within {d} steps one remainder must return.", "इसलिए {d} चरणों में कोई शेषफल लौटना ही है।", "તેથી {d} પગલાંમાં કોઈ શેષ પાછો આવવો જ પડે."],
  w3rep: ["Remainder {r} came back at step {b}, first at step {a}.", "शेषफल {r} चरण {b} पर लौटा, पहले चरण {a} पर था।", "શેષ {r} પગલું {b} પર પાછો આવ્યો, પહેલાં પગલું {a} પર હતો."],
  w4rep: ["So the digits {b} repeat for ever.", "इसलिए अंक {b} हमेशा दोहराते हैं।", "તેથી અંકો {b} હંમેશા દોહરાય છે."],
  w2end: ["Here the remainder reached 0 at step {b}.", "यहाँ चरण {b} पर शेषफल 0 हो गया।", "અહીં પગલું {b} પર શેષ 0 થયો."],
  w3end: ["So {N} ÷ {d} = {q}, and it ends.", "इसलिए {N} ÷ {d} = {q}, और यह खत्म होता है।", "તેથી {N} ÷ {d} = {q}, અને તે પૂરો થાય છે."],
  runStep: ["Run step", "चरण चलाओ", "પગલું ચલાવો"], runOn: ["Run on", "आगे चलाओ", "આગળ ચલાવો"],
  guess: ["Guess the digit", "अंक का अनुमान", "અંકનો અંદાજ"],
  nextAmt: ["Next: {a} {u} ÷ {d}", "आगे: {a} {u} ÷ {d}", "આગળ: {a} {u} ÷ {d}"],
  uOne: ["ones", "इकाई", "એકમ"], uTen: ["tenths", "दसवाँ भाग", "દશાંશ"], uHun: ["hundredths", "सौवाँ भाग", "સોમો ભાગ"], uTho: ["thousandths", "हज़ारवाँ भाग", "હજારમો ભાગ"],
  uPlace: ["decimal place {k}", "दशमलव स्थान {k}", "દશાંશ સ્થાન {k}"],
  row: ["{a} ÷ {d} = {q}, remainder {r}", "{a} ÷ {d} = {q}, शेषफल {r}", "{a} ÷ {d} = {q}, શેષ {r}"],
  ringA: ["Remainders", "शेषफल", "શેષ"], ringB: ["0 to {m}", "0 से {m}", "0 થી {m}"],
  stRep: ["Repeats!", "आवर्ती!", "આવર્તી!"], stEnd: ["Ends!", "खत्म!", "પૂરું!"],
  backAt: ["Back at step {a}", "चरण {a} पर वापस", "પગલું {a} પર પાછો"],
  stRepL: ["It goes on for ever", "यह हमेशा चलता है", "તે હંમેશા ચાલે છે"], stEndL: ["It ends", "यह खत्म होता है", "તે પૂરું થાય છે"],
  flagMiss: ["Missed quotient digit", "छूटा भागफल अंक", "ચૂકેલો ભાગફળ અંક"]
});

/* the six cards of the plan: [dividend, divisor, the three options for the block / quotient question - the first is right] */
var RR = [
  { i: 0, N: 10, d: 3, steps: ["pickP", "run", "pickB"], opt: ["3", "1", "33"] },
  { i: 1, N: 10, d: 9, steps: ["pickP", "run", "pickB"], opt: ["1", "9", "11"] },
  { i: 2, N: 100, d: 11, steps: ["pickP", "run", "pickB"], opt: ["09", "90", "9"] },
  { i: 3, N: 1, d: 7, steps: ["pickP", "run", "pickB"], opt: ["142857", "14285", "428571"] },
  { i: 4, N: 1, d: 17, steps: ["pickP", "run", "pickB"], opt: ["0588235294117647", "05882352", "058823529411764"] },
  { i: 5, N: 13, d: 4, steps: ["pickP", "run", "pickB"], opt: ["3.25", "3.5", "3.025"] }
];
/* the whole division in exact integers: each step shares a = 10 x (last remainder); it stops at remainder 0 (ends) or at a remainder seen before (repeats) */
function simDiv(N, d) {
  var rows = [], a = N, k = 0, seen = {}, fin = "", first = 0, q, r;
  while (!fin) {
    k++; q = Math.floor(a / d); r = a % d; rows.push({ k: k, a: a, q: q, r: r });
    if (r === 0) fin = "end"; else if (seen[r]) { fin = "rep"; first = seen[r]; } else { seen[r] = k; a = 10 * r; }
  }
  return { rows: rows, fin: fin, first: first };
}
RR.forEach(function (r) {
  r.sim = simDiv(r.N, r.d);
  var s = r.sim, digs = s.rows.map(function (x) { return x.q; });
  r.block = s.fin === "rep" ? digs.slice(s.first).join("") : "";
  r.quot = String(digs[0]) + (digs.length > 1 ? "." + digs.slice(1).join("") : "");
  r.right = s.fin === "rep" ? r.block : r.quot;
});
function ordered(r, list, ansI) {   /* the answer sits at a different position each round */
  var rest = list.filter(function (x) { return x !== r.right; }), p = ansI % list.length, out = [], i, j = 0;
  for (i = 0; i < list.length; i++) out.push(i === p ? r.right : rest[j++]);
  return out;
}
var AUTO_MS = 340;
function unitOf(k) { return k === 1 ? tr("uOne") : k === 2 ? tr("uTen") : k === 3 ? tr("uHun") : k === 4 ? tr("uTho") : tr("uPlace", { k: k - 1 }); }
function nextAmt(r, w) { var n = w.rows.length; return n ? 10 * w.rows[n - 1].r : r.N; }
function quotStr(w) { var n = w.rows.length; if (!n) return ""; return String(w.rows[0].q) + (n > 1 ? "." + w.rows.slice(1).map(function (x) { return x.q; }).join("") : ""); }
function stepOnce(r, w, auto) {   /* one step of the long division; a typed digit is tested first (too small leaves a remainder that is not below the divisor) */
  if (w.fin) return;
  var n = w.rows.length, a = nextAmt(r, w), q = Math.floor(a / r.d), rem = a % r.d, i, first = 0;
  if (!auto && w.dig != null) {
    if (w.dig < q) { w.flag = now(); softMiss(tr("mLow", { r: a - w.dig * r.d, d: r.d })); return; }
    if (w.dig > q) { softMiss(tr("mHigh", { p: w.dig * r.d, a: a })); return; }
  }
  w.dig = null; w.flag = 0; w.rows.push({ k: n + 1, a: a, q: q, r: rem });
  if (rem === 0) w.fin = "end";
  else { for (i = 0; i < n; i++) if (w.rows[i].r === rem) first = i + 1; if (first) { w.fin = "rep"; w.first = first; } }
  if (w.fin) { w.auto = 0; w.finAt = now(); sfx.ok(); say(w.fin === "end" ? tr("mEnd") : tr("mBack", { r: rem }), "good"); }
  else { sfx.pop(); say(tr("mStep", { a: a, d: r.d, q: q, r: rem }), "info"); }
}
function tickAuto(r, w) {
  while (w.auto && !w.fin && now() >= w.auto) { stepOnce(r, w, true); if (w.fin) w.auto = 0; else w.auto += AUTO_MS; }
  if (w.auto) tween(AUTO_MS + 60);
}
function runAll(r, w) { w.auto = 0; while (!w.fin) stepOnce(r, w, true); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { rows: [], fin: "", first: 0, dig: null, auto: 0, finAt: 0, flag: 0 }; },
  task: function (r, id) {
    if (id === "pickP") return tr("tP", { N: r.N, d: r.d });
    if (id === "run") return tr("tRun", { N: r.N, d: r.d });
    return r.sim.fin === "rep" ? tr("tBlock") : tr("tQuot", { N: r.N, d: r.d });
  },
  say: function (r, id) { return id === "pickP" ? tr("sayP") : id === "run" ? tr("sayRun") : tr("sayB"); },
  ready: function (r, id, w) { return id !== "run" || !!w.fin; },
  judge: function () { return null; },
  reveal: function (r, id, w) { if (id === "run") runAll(r, w); },
  pick: function (r, id) {
    if (id === "pickP") {
      var ends = r.sim.fin === "end", two = r.i % 2 ? [tr("oGoes"), tr("oEnds")] : [tr("oEnds"), tr("oGoes")];
      return { opts: two, ans: ends ? tr("oEnds") : tr("oGoes") };
    }
    return { opts: ordered(r, [r.right].concat(r.opt.filter(function (x) { return x !== r.right; })), r.i), ans: r.right };
  },
  truth: function (r) { return r.right; },
  msg: function (r, id, kind, j) {
    var s = r.sim, rep = s.fin === "rep", n = s.rows.length;
    if (id === "pickP") return kind === "right" ? tr("rP") : kind === "ans" ? tr(rep ? "ansPG" : "ansPE") : tr("missP", { d: r.d });
    if (id === "run") {
      if (kind === "miss") return tr("missRun");
      return rep ? tr("rRunRep", { a: s.first, b: n, r: s.rows[n - 1].r }) : tr("rRunEnd", { b: n });
    }
    if (kind === "right") return rep ? tr("rBlock") : tr("rQuot", { q: r.quot });
    if (kind === "ans") return rep ? tr("ansBlock", { b: r.block }) : tr("ansQuot", { q: r.quot });
    return rep ? tr("missBlock") : tr("missQuot");
  },
  hints: function (r, id) {
    if (id === "pickP") return [tr("h1", { d: r.d }), tr("h2"), tr("h5")];
    if (id === "run") return [tr("h1", { d: r.d }), tr("h2"), tr("h3"), tr("h4")];
    return r.sim.fin === "rep" ? [tr("hB1"), tr("hB2"), tr("h4")] : [tr("hQ1"), tr("hQ2")];
  },
  working: function (r) {
    var s = r.sim, n = s.rows.length, lines = [tr("w1", { d: r.d })];
    if (s.fin === "rep") lines.push(tr("w2rep", { d: r.d }), tr("w3rep", { r: s.rows[n - 1].r, a: s.first, b: n }), tr("w4rep", { b: r.block }));
    else lines.push(tr("w2end", { b: n }), tr("w3end", { N: r.N, d: r.d, q: r.quot }));
    return lines;
  },
  snap: function (r, w, id) {
    return { dividend: r.N, divisor: r.d, remainders: w.rows.map(function (x) { return x.r; }), digits: quotStr(w), stepsRun: w.rows.length,
      repeatAt: w.fin === "rep" ? w.rows.length : null, repeatsStep: w.fin === "rep" ? w.first : null, ends: w.fin ? w.fin === "end" : null, cardIndex: r.i };
  },
  solve: function (r, id, w) { if (id === "run") runAll(r, w); },
  wrong: function () { },
  introArt: function (g, x, y, w, h) {
    var c = [x + w / 2, y + h / 2], i; for (i = 0; i < 6; i++) { var p = polar(c, 90, -90 + i * 60); el("circle", { cx: p[0], cy: p[1], r: 26, fill: i === 0 ? C.accent : "#fff", stroke: C.accent, "stroke-width": 4 }, g); }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), run = id === "run", d = r.d, s = r.sim, rows = w.rows, n = rows.length, i;
    tickAuto(r, w);
    var sx = 48, W = 520, top = 44, pw = 300, px = bw - 48 - pw, pb = bh - 22;   /* left panel, controls column, panel bottom */
    var busy = S.closed || !!w.auto || !!w.fin;
    /* ---- the long division, on paper ---- */
    el("rect", { x: sx - 8, y: top - 6, width: W + 16, height: pb - top + 6, rx: 18, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    txt(g, r.N + " ÷ " + d + " =", sx + 14, top + 50, { size: "xl", fill: C.ink });
    var qs = quotStr(w), qx = sx + 14, qy = top + 106, qsz = n && measure(qs + "…", T.prompt) > W - 40 ? "label" : "prompt";
    if (n) {
      txt(g, qs, qx, qy, { size: qsz, fill: C.accentDark });
      if (w.fin === "rep") {
        var pre = String(rows[0].q) + "." + rows.slice(1, w.first).map(function (x) { return x.q; }).join(""), blk = rows.slice(w.first).map(function (x) { return x.q; }).join(""), u0 = measure(pre, T[qsz]), u1 = measure(pre + blk, T[qsz]);
        el("line", { x1: qx + u0, x2: qx + u1, y1: qy + 12, y2: qy + 12, stroke: C.coral, "stroke-width": 7, "stroke-linecap": "round" }, g);
        txt(g, "…", qx + measure(qs, T[qsz]) + 2, qy, { size: qsz, fill: C.coral });
      }
    } else txt(g, "?", qx, qy, { size: "prompt", fill: C.inkSoft });
    /* the steps so far: the last four, and (once a remainder has come back) the step where it first appeared, kept in view */
    var vis = [], pinned = w.fin === "rep" && w.first <= n - 4 ? w.first : 0, y = top + 150;
    if (pinned) vis.push(pinned); for (i = Math.max(1, pinned ? n - 2 : n - 3); i <= n; i++) vis.push(i);
    vis.forEach(function (k, idx) {
      var x = rows[k - 1], hot = w.fin === "rep" && (k === w.first || k === n), gap = pinned && idx === 1;
      if (gap) { for (var t = 0; t < 3; t++) el("circle", { cx: sx + 38, cy: y + 4 + t * 8, r: 3, fill: C.inkSoft }, g); y += 28; }
      if (hot) el("rect", { x: sx + 8, y: y - 2, width: W - 16, height: 46, rx: 23, fill: "#FDEBE7", stroke: C.coral, "stroke-width": 3 }, g);
      el("circle", { cx: sx + 38, cy: y + 21, r: 21, fill: hot ? C.coral : C.accentPale, stroke: hot ? "none" : C.accent, "stroke-width": 2.5 }, g);
      txt(g, String(k), sx + 38, y + 21 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: hot ? "#fff" : C.accentDark });
      txt(g, tr("row", { a: x.a, d: d, q: x.q, r: x.r }), sx + 74, y + 21 + T.micro * 0.35, { size: "micro", weight: REG, fill: C.ink, maxw: W - 96 });
      y += 52;
    });
    if (w.flag) txt(g, tr("flagMiss"), sx + 14, pb - 22, { size: "label", fill: C.coralDark, maxw: W - 40 });
    else if (!w.fin) txt(g, tr("nextAmt", { a: nextAmt(r, w), u: unitOf(n + 1), d: d }), sx + 14, pb - 22, { size: "micro", weight: REG, fill: C.inkSoft, maxw: W - 40 });
    else txt(g, tr(w.fin === "rep" ? "stRepL" : "stEndL"), sx + 14, pb - 22, { size: "label", fill: w.fin === "rep" ? C.coralDark : C.goodDark, maxw: W - 40 });
    /* ---- the ring of remainders ---- */
    var rx0 = sx + W + 18, rx1 = run ? px - 14 : bw - 44, ax = (rx0 + rx1) / 2, ay = top + (pb - top) / 2, half = Math.min((rx1 - rx0) / 2, (pb - top) / 2);
    var R0 = half - 46, rs = d <= 8 ? 44 : clampN(0.4 * 2 * R0 * Math.sin(Math.PI / d), 25, 40), R = half - rs - 6;
    function slot(k) { return polar([ax, ay], R, -90 + k * 360 / d); }
    var lit = {}; rows.forEach(function (x) { if (lit[x.r] == null) lit[x.r] = x.k; });
    if (d <= 11) for (i = 0; i + 1 < n; i++) gline(g, slot(rows[i].r), slot(rows[i + 1].r), C.purple, 4).setAttribute("opacity", 0.55);
    else if (n > 1) gline(g, slot(rows[n - 2].r), slot(rows[n - 1].r), C.purple, 4).setAttribute("opacity", 0.55);
    if (w.fin === "rep") gline(g, slot(rows[n - 2].r), slot(rows[n - 1].r), C.coral, 6, "2 12");   /* under the slots, so it never strikes a label */
    for (var k = 0; k < d; k++) {
      var p = slot(k), isLit = lit[k] != null, cur = n && rows[n - 1].r === k, closing = w.fin === "rep" && cur, ending = w.fin === "end" && k === 0;
      var fill = closing ? "#FDEBE7" : ending ? C.goodPale : cur ? C.accent : isLit ? C.accentPale : "#fff", stk = closing ? C.coral : ending ? C.good : isLit ? C.accent : C.hair;
      var fl = closing ? anim(w.finAt, 800) : null;
      if (fl) el("circle", { cx: p[0], cy: p[1], r: rs, fill: "none", stroke: C.coral, "stroke-width": 5, class: "np-ring", style: fl }, g);
      el("circle", { cx: p[0], cy: p[1], r: rs, fill: fill, stroke: stk, "stroke-width": closing || ending ? 7 : 3 }, g);
      txt(g, String(k), p[0], p[1] + T.micro * 0.35, { size: "micro", anchor: "middle", fill: closing ? C.coralDark : ending ? C.goodDark : cur ? "#fff" : isLit ? C.accentDark : C.inkSoft });
    }
    var cw = Math.min(250, 2 * (R - rs) - 8);
    el("rect", { x: ax - cw / 2, y: ay - 56, width: cw, height: 112, rx: 20, fill: "#fff", "fill-opacity": 0.94 }, g);
    if (!w.fin) { txt(g, tr("ringA"), ax, ay - 8, { size: "micro", anchor: "middle", fill: C.inkSoft, maxw: cw - 14 }); txt(g, tr("ringB", { m: d - 1 }), ax, ay + 32, { size: "label", anchor: "middle", fill: C.ink, maxw: cw - 14 }); }
    else {
      txt(g, tr(w.fin === "rep" ? "stRep" : "stEnd"), ax, ay - 8, { size: "prompt", anchor: "middle", fill: w.fin === "rep" ? C.coralDark : C.goodDark, maxw: cw - 14 });
      if (w.fin === "rep") txt(g, tr("backAt", { a: w.first }), ax, ay + 40, { size: "micro", anchor: "middle", fill: C.inkSoft, maxw: cw - 14 });
    }
    /* ---- controls (run step only) ---- */
    if (run) {
      txt(g, tr("guess"), px, top + 22, { size: "micro", weight: REG, fill: C.inkSoft, maxw: pw });
      stepper(g, "dig", px, top + 36, pw, 104, w.dig == null ? "–" : String(w.dig), function () { w.dig = w.dig > 0 ? w.dig - 1 : null; sfx.tick(); }, function () { w.dig = w.dig == null ? 1 : Math.min(9, w.dig + 1); sfx.tick(); },
        { off: busy, minusOff: w.dig == null, plusOff: w.dig === 9 });
      bbtn(g, "run", "Run step", px, top + 152, pw, 104, tr("runStep"), function () { stepOnce(roundOf(), S.w, false); }, { kind: "primary", size: "prompt", disabled: busy });
      bbtn(g, "runon", "Run on", px, top + 268, pw, 104, tr("runOn"), function () { if (S.w.auto) { softMiss(tr("mWait")); return; } S.w.dig = null; S.w.auto = now() + 30; tween(AUTO_MS + 60); sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: busy });
    }
  },
  geo: function () { var w = S.w, r = roundOf(); return { d: r.d, steps: w.rows.length, fin: w.fin, dig: w.dig }; },
  pillKeys: { sayP: 0, sayRun: 0, sayB: 0, mStep: { a: 160, d: 17, q: 9, r: 16 }, mLow: { r: 160, d: 17 }, mHigh: { p: 153, a: 100 }, mBack: { r: 16 }, mEnd: 0, mWait: 0, rP: 0, missP: { d: 17 }, ansPE: 0, ansPG: 0,
    rRunRep: { a: 1, b: 17, r: 16 }, rRunEnd: { b: 3 }, missRun: 0, rBlock: 0, rQuot: { q: "3.25" }, missBlock: 0, missQuot: 0, ansBlock: { b: "0588235294117647" }, ansQuot: { q: "3.25" },
    h1: { d: 17 }, h2: 0, h3: 0, h4: 0, h5: 0, hB1: 0, hB2: 0, hQ1: 0, hQ2: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "remainder_cycle_tracker" });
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
