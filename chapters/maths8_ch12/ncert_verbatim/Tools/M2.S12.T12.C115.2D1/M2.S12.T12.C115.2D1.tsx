// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch12_viral_newtools/class8_ch12_line_graph_builder.html ("Line Graph Builder", M2.S12.T12.C115.2D1; the HTML's own id was class8_ch12_line_graph_builder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S12.T12.C115.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Line Graph Builder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Line Graph Builder"></svg>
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

/* Line Graph Builder · M2.S12.T12.C115.2D1 · CBSE Class 8 NCERT Ganita Prakash Part II ch 5 "Tales by Dots and Lines" (plan chapter 12).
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
var TOOL_ID = "M2.S12.T12.C115.2D1", DONE_ID = TOOL_ID + ".DONE";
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


/* ---------------------------------------------------------------- Line Graph Builder - words (en / hi / gu) */
Object.assign(STR, {
  title: ["Line Graph Builder", "रेखा आलेख बनाओ", "રેખાલેખ બનાવો"],
  blurb: ["Pick a scale, plot dots, join them, read the line.", "पैमाना चुनो, बिंदु लगाओ, जोड़ो और रेखा पढ़ो।", "માપક્રમ પસંદ કરો, ટપકાં મૂકો, જોડો અને રેખા વાંચો."],
  finishTitle: ["You can build and read a line graph", "तुम रेखा आलेख बना और पढ़ सकते हो", "તમે રેખાલેખ બનાવી અને વાંચી શકો છો"],
  /* series, axis titles, days */
  sKerala: ["Kerala", "केरल", "કેરળ"], sPunjab: ["Punjab", "पंजाब", "પંજાબ"], sVisit: ["Visited", "आए", "આવ્યા"], sBuy: ["Bought", "खरीदा", "ખરીદ્યું"],
  sAssam: ["Assam", "असम", "આસામ"], sMizo: ["Mizoram", "मिज़ोरम", "મિઝોરમ"],
  yTemp: ["Temp. (°C)", "तापमान (°C)", "તાપમાન (°C)"], uTemp: ["°C", "°C", "°C"],
  yCust: ["Customers", "ग्राहक", "ગ્રાહકો"], uCust: ["No.", "संख्या", "સંખ્યા"],
  yPrice: ["Price (₹)", "कीमत (₹)", "કિંમત (₹)"], uPrice: ["₹", "₹", "₹"],
  xMonth: ["Month", "महीना", "મહિનો"], xDay: ["Day", "दिन", "દિવસ"], xYear: ["Year", "वर्ष", "વર્ષ"],
  dMon: ["Mon", "सोम", "સોમ"], dTue: ["Tue", "मंगल", "મંગળ"], dWed: ["Wed", "बुध", "બુધ"], dThu: ["Thu", "गुरु", "ગુરુ"],
  dFri: ["Fri", "शुक्र", "શુક્ર"], dSat: ["Sat", "शनि", "શનિ"], dSun: ["Sun", "रवि", "રવિ"],
  tbl: ["Table", "सारणी", "કોષ્ટક"], tblHide: ["Hide", "छिपाएँ", "છુપાવો"],
  lChange: ["Change", "बदलाव", "ફેરફાર"],
  scOpt: ["{a} to {b}, step {s}", "{a} से {b}, {s} के अंतर पर", "{a} થી {b}, {s} ના અંતરે"],
  oSame: ["About the same", "लगभग बराबर", "લગભગ સરખું"],
  oMredc: ["Red circles", "लाल गोले", "લાલ ગોળ"], oMreds: ["Red squares", "लाल वर्ग", "લાલ ચોરસ"], oMblue: ["Blue circles, like Kerala", "नीले गोले, केरल जैसे", "વાદળી ગોળ, કેરળ જેવા"],
  upWord: ["up", "ऊपर", "ઉપર"], downWord: ["down", "नीचे", "નીચે"], flatWord: ["flat", "सीधी", "સીધી"],
  /* preview chips on the scale step */
  pvNone: ["Pick a scale to see how the data fills the graph.", "पैमाना चुनो और देखो आँकड़े आलेख को कैसे भरते हैं।", "માપક્રમ પસંદ કરો અને જુઓ માહિતી આલેખને કેવી ભરે છે."],
  pvTight: ["{n} values fall off the graph.", "{n} मान आलेख से बाहर गिरते हैं।", "{n} મૂલ્યો આલેખની બહાર જાય છે."],
  pvWide: ["The data fills only {p}% of the height.", "आँकड़े सिर्फ़ {p}% ऊँचाई घेरते हैं।", "માહિતી ફક્ત {p}% ઊંચાઈ રોકે છે."],
  pvRight: ["All {n} values fit and the changes show.", "सभी {n} मान समाते हैं और बदलाव दिखते हैं।", "બધાં {n} મૂલ્યો સમાય છે અને ફેરફારો દેખાય છે."],
  /* tasks */
  tScale: ["Pick the scale for the up-down axis that shows all the values clearly.", "ऊपर-नीचे वाले अक्ष के लिए ऐसा पैमाना चुनो जो सभी मान साफ़ दिखाए।", "ઉપર-નીચેના અક્ષ માટે એવો માપક્રમ પસંદ કરો જે બધાં મૂલ્યો સ્પષ્ટ બતાવે."],
  tScale2: ["Punjab joins Kerala. Pick a scale that fits both states.", "अब पंजाब भी केरल के साथ है। ऐसा पैमाना चुनो जिसमें दोनों राज्य समा जाएँ।", "હવે પંજાબ પણ કેરળ સાથે છે. એવો માપક્રમ પસંદ કરો જેમાં બંને રાજ્યો સમાય."],
  tMark: ["Pick marks for Punjab that still look different from Kerala's in a black-and-white print.", "पंजाब के लिए ऐसे चिह्न चुनो जो श्वेत-श्याम छपाई में भी केरल से अलग दिखें।", "પંજાબ માટે એવાં ચિહ્નો પસંદ કરો જે કાળા-સફેદ છાપમાં પણ કેરળથી અલગ દેખાય."],
  tPlot: ["Plot the “{s}” row from the table: tap each column at the right height.", "सारणी की “{s}” पंक्ति लगाओ: हर स्तंभ में सही ऊँचाई पर टैप करो।", "કોષ્ટકની “{s}” હરોળ મૂકો: દરેક સ્તંભમાં સાચી ઊંચાઈએ ટેપ કરો."],
  tJoin: ["Join the dots in order: tap one dot, then the next one.", "बिंदुओं को क्रम से जोड़ो: एक बिंदु पर टैप करो, फिर अगले पर।", "ટપકાંને ક્રમમાં જોડો: એક ટપકા પર ટેપ કરો, પછી આગળના પર."],
  tFixP: ["A friend plotted this graph. Which dot does not match the table?", "एक दोस्त ने यह आलेख बनाया। कौन-सा बिंदु सारणी से मेल नहीं खाता?", "એક મિત્રે આ આલેખ બનાવ્યો. કયું ટપકું કોષ્ટક સાથે મેળ ખાતું નથી?"],
  tFix: ["One dot is in the wrong place. Select it and move it to match the table.", "एक बिंदु ग़लत जगह है। उसे चुनो और सारणी के अनुसार खिसकाओ।", "એક ટપકું ખોટી જગ્યાએ છે. તેને પસંદ કરો અને કોષ્ટક પ્રમાણે ખસેડો."],
  tUpd: ["What if {b} were warmer? Move the {b} dot so the line from {a} to {b} goes up.", "अगर {b} में ज़्यादा गरमी होती? {b} का बिंदु ऐसे खिसकाओ कि {a} से {b} की रेखा ऊपर जाए।", "જો {b} માં વધુ ગરમી હોત? {b} નું ટપકું એવું ખસેડો કે {a} થી {b} ની રેખા ઉપર જાય."],
  tQhi: ["Use your graph. When is “{s}” highest?", "अपने आलेख से देखो। “{s}” सबसे ज़्यादा कब है?", "તમારા આલેખ પરથી જુઓ. “{s}” સૌથી વધુ ક્યારે છે?"],
  tQlo: ["Use your graph. When is “{s}” lowest?", "अपने आलेख से देखो। “{s}” सबसे कम कब है?", "તમારા આલેખ પરથી જુઓ. “{s}” સૌથી ઓછું ક્યારે છે?"],
  tQgap: ["Use your graph. When is the gap between the two lines the biggest?", "अपने आलेख से देखो। दोनों रेखाओं के बीच का अंतर सबसे ज़्यादा कब है?", "તમારા આલેખ પરથી જુઓ. બંને રેખાઓ વચ્ચેનું અંતર સૌથી વધુ ક્યારે છે?"],
  tQvar: ["Use your graph. Which state's temperature changes more through the year?", "अपने आलेख से देखो। साल भर में किस राज्य का तापमान ज़्यादा बदलता है?", "તમારા આલેખ પરથી જુઓ. વર્ષ દરમિયાન કયા રાજ્યનું તાપમાન વધુ બદલાય છે?"],
  tQdiff: ["Use your graph. By how many rupees did the “{s}” price rise from {a} to {b}?", "अपने आलेख से देखो। “{s}” की कीमत {a} से {b} तक कितने रुपये बढ़ी?", "તમારા આલેખ પરથી જુઓ. “{s}” ની કિંમત {a} થી {b} સુધી કેટલા રૂપિયા વધી?"],
  /* first pill line of each step */
  sScale: ["Tap a scale to see how the graph would look.", "पैमाने पर टैप करो और देखो आलेख कैसा दिखेगा।", "માપક્રમ પર ટેપ કરો અને જુઓ આલેખ કેવો દેખાશે."],
  sPlot: ["Tap a column at the height of its table value.", "स्तंभ में उसके सारणी मान की ऊँचाई पर टैप करो।", "સ્તંભમાં તેના કોષ્ટકના મૂલ્યની ઊંચાઈએ ટેપ કરો."],
  sPlotG: ["Start with {a}: its value is {v}. Tap that height.", "{a} से शुरू करो: उसका मान {v} है। उस ऊँचाई पर टैप करो।", "{a} થી શરૂ કરો: તેનું મૂલ્ય {v} છે. તે ઊંચાઈએ ટેપ કરો."],
  sJoin: ["Tap a dot, then the next dot, to join them.", "एक बिंदु पर टैप करो, फिर अगले पर, उन्हें जोड़ने के लिए।", "એક ટપકા પર ટેપ કરો, પછી આગળના પર, તેમને જોડવા."],
  sFix: ["Tap a dot to select it, then move it.", "बिंदु पर टैप करके चुनो, फिर उसे खिसकाओ।", "ટપકા પર ટેપ કરીને પસંદ કરો, પછી ખસેડો."],
  sUpd: ["Tap the {b} dot, then use the arrows.", "{b} के बिंदु पर टैप करो, फिर तीर दबाओ।", "{b} ના ટપકા પર ટેપ કરો, પછી તીર દબાવો."],
  sAns: ["Choose your answer, then press Check.", "अपना उत्तर चुनो, फिर जाँचें दबाओ।", "તમારો જવાબ પસંદ કરો, પછી તપાસો દબાવો."],
  /* plotting feedback */
  pOk: ["{a} = {v}: right. {k} of {n} plotted.", "{a} = {v}: सही। {n} में से {k} लगे।", "{a} = {v}: સાચું. {n} માંથી {k} મુકાયા."],
  pLow: ["{a}: your dot is too low. Check its table value.", "{a}: तुम्हारा बिंदु बहुत नीचे है। सारणी का मान देखो।", "{a}: તમારું ટપકું બહુ નીચે છે. કોષ્ટકનું મૂલ્ય જુઓ."],
  pHigh: ["{a}: your dot is too high. Check its table value.", "{a}: तुम्हारा बिंदु बहुत ऊपर है। सारणी का मान देखो।", "{a}: તમારું ટપકું બહુ ઉપર છે. કોષ્ટકનું મૂલ્ય જુઓ."],
  pFixOk: ["{a} = {v}: it matches the table.", "{a} = {v}: सारणी से मेल खाता है।", "{a} = {v}: કોષ્ટક સાથે મેળ ખાય છે."],
  pUpd: ["{b} = {v}: the line from {a} goes {d}.", "{b} = {v}: {a} से रेखा {d} जाती है।", "{b} = {v}: {a} થી રેખા {d} જાય છે."],
  rPlot: ["Every dot matches the table.", "हर बिंदु सारणी से मेल खाता है।", "દરેક ટપકું કોષ્ટક સાથે મેળ ખાય છે."],
  aPlot: ["The dots now sit at the table values.", "बिंदु अब सारणी के मानों पर हैं।", "ટપકાં હવે કોષ્ટકના મૂલ્યો પર છે."],
  rFix: ["All the dots match the table now.", "अब सारे बिंदु सारणी से मेल खाते हैं।", "હવે બધાં ટપકાં કોષ્ટક સાથે મેળ ખાય છે."],
  aFix: ["{a} should be {v}: the table says so.", "{a} का मान {v} होना चाहिए: सारणी यही कहती है।", "{a} નું મૂલ્ય {v} હોવું જોઈએ: કોષ્ટક એમ જ કહે છે."],
  /* joining feedback */
  jFrom: ["Now tap the dot next to {a}.", "अब {a} के बगल वाले बिंदु पर टैप करो।", "હવે {a} ની બાજુના ટપકા પર ટેપ કરો."],
  jOk: ["Joined {a} to {b}. {k} of {n} lines drawn.", "{a} से {b} जुड़ा। {n} में से {k} रेखाएँ बनीं।", "{a} થી {b} જોડાયું. {n} માંથી {k} રેખાઓ દોરાઈ."],
  jAgain: ["{a} and {b} are already joined.", "{a} और {b} पहले से जुड़े हैं।", "{a} અને {b} પહેલેથી જોડાયેલા છે."],
  jBad: ["{a} to {b} skips a dot. Press Undo.", "{a} से {b} बीच का बिंदु छोड़ता है। वापस दबाओ।", "{a} થી {b} વચ્ચેનું ટપકું છોડે છે. પાછું દબાવો."],
  rJoin: ["All the dots are joined in order.", "सभी बिंदु क्रम से जुड़ गए।", "બધાં ટપકાં ક્રમમાં જોડાઈ ગયાં."],
  mJoin: ["A wrong line is still on the graph. Press Undo.", "ग़लत रेखा अब भी आलेख पर है। वापस दबाओ।", "ખોટી રેખા હજી આલેખ પર છે. પાછું દબાવો."],
  aJoin: ["The dots are now joined in order.", "बिंदु अब क्रम से जुड़े हैं।", "ટપકાં હવે ક્રમમાં જોડાયેલાં છે."],
  /* update step */
  rUpd: ["Yes: {b} is now {v}, more than {a} at {u}.", "सही: {b} अब {v} है, जो {a} के {u} से ज़्यादा है।", "સાચું: {b} હવે {v} છે, જે {a} ના {u} કરતાં વધુ છે."],
  mUpd: ["{b} is {v}. It must be above {a}'s {u}.", "{b} {v} है। यह {a} के {u} से ज़्यादा होना चाहिए।", "{b} {v} છે. તે {a} ના {u} કરતાં વધુ હોવું જોઈએ."],
  aUpd: ["Move {b} above {u}, for example to {v}.", "{b} को {u} से ऊपर ले जाओ, जैसे {v} पर।", "{b} ને {u} થી ઉપર લઈ જાઓ, જેમ કે {v} પર."],
  /* scale answers */
  rScale: ["Yes: {a} to {b} fits every value and shows the changes.", "सही: {a} से {b} सभी मान समेटता है और बदलाव दिखाता है।", "સાચું: {a} થી {b} બધાં મૂલ્યો સમાવે છે અને ફેરફાર બતાવે છે."],
  mScaleT: ["Some values fall off the graph. Try a bigger range.", "कुछ मान बाहर गिरते हैं। बड़ा परास आज़माओ।", "કેટલાં મૂલ્યો બહાર જાય છે. મોટો વિસ્તાર અજમાવો."],
  mScaleW: ["The line would look flat. Try a smaller range.", "रेखा सीधी-सी दिखेगी। छोटा परास आज़माओ।", "રેખા સીધી જેવી દેખાશે. નાનો વિસ્તાર અજમાવો."],
  aScale: ["The right scale is {a} to {b}, step {s}.", "सही पैमाना {a} से {b} है, {s} के अंतर पर।", "સાચો માપક્રમ {a} થી {b} છે, {s} ના અંતરે."],
  /* marks */
  rMark: ["Yes: red squares differ in colour and in shape.", "सही: लाल वर्ग रंग और आकार दोनों में अलग हैं।", "સાચું: લાલ ચોરસ રંગ અને આકાર બંનેમાં અલગ છે."],
  mMark: ["Not yet. Could you tell them apart in black and white?", "अभी नहीं। क्या श्वेत-श्याम में फ़र्क़ दिखेगा?", "હજી નહીં. શું કાળા-સફેદમાં ફરક દેખાશે?"],
  aMark: ["Use red squares: a new colour and a new shape.", "लाल वर्ग लो: नया रंग और नया आकार।", "લાલ ચોરસ લો: નવો રંગ અને નવો આકાર."],
  /* friend's graph */
  rFixP: ["Yes: the {a} dot does not match its table value.", "सही: {a} का बिंदु अपने सारणी मान से मेल नहीं खाता।", "સાચું: {a} નું ટપકું તેના કોષ્ટકના મૂલ્ય સાથે મેળ ખાતું નથી."],
  mFixP: ["Not that one. Compare each dot with its table value.", "वह नहीं। हर बिंदु की तुलना उसके सारणी मान से करो।", "તે નહીં. દરેક ટપકાંની તેના કોષ્ટકના મૂલ્ય સાથે સરખામણી કરો."],
  aFixP: ["{a} is the odd one: the dot is at {w}, the table says {v}.", "{a} अलग है: बिंदु {w} पर है, सारणी में {v} है।", "{a} અલગ છે: ટપકું {w} પર છે, કોષ્ટકમાં {v} છે."],
  /* questions about the finished graph */
  rHi: ["Yes: the highest is {a}, at {v}.", "सही: सबसे ज़्यादा {a} में है, यानी {v}।", "સાચું: સૌથી વધુ {a} માં છે, એટલે {v}."],
  mHi: ["Not yet. Find the highest dot on your graph.", "अभी नहीं। अपने आलेख का सबसे ऊँचा बिंदु ढूँढ़ो।", "હજી નહીં. તમારા આલેખનું સૌથી ઊંચું ટપકું શોધો."],
  aHi: ["{a} has the highest dot: {v}.", "{a} का बिंदु सबसे ऊँचा है: {v}।", "{a} નું ટપકું સૌથી ઊંચું છે: {v}."],
  rLo: ["Yes: the lowest is {a}, at {v}.", "सही: सबसे कम {a} में है, यानी {v}।", "સાચું: સૌથી ઓછું {a} માં છે, એટલે {v}."],
  mLo: ["Not yet. Find the lowest dot on your graph.", "अभी नहीं। अपने आलेख का सबसे नीचा बिंदु ढूँढ़ो।", "હજી નહીં. તમારા આલેખનું સૌથી નીચું ટપકું શોધો."],
  aLo: ["{a} has the lowest dot: {v}.", "{a} का बिंदु सबसे नीचा है: {v}।", "{a} નું ટપકું સૌથી નીચું છે: {v}."],
  rGap: ["Yes: on {a} the two lines are {v} apart.", "सही: {a} को दोनों रेखाओं में {v} का अंतर है।", "સાચું: {a} એ બંને રેખાઓ વચ્ચે {v} નું અંતર છે."],
  mGap: ["Not yet. Look for the widest gap between the lines.", "अभी नहीं। रेखाओं के बीच सबसे चौड़ा अंतर ढूँढ़ो।", "હજી નહીં. રેખાઓ વચ્ચેનું સૌથી પહોળું અંતર શોધો."],
  aGap: ["{a} has the widest gap: {v}.", "{a} पर सबसे चौड़ा अंतर है: {v}।", "{a} એ સૌથી પહોળું અંતર છે: {v}."],
  rVar: ["Yes: {a} has a range of {x}, {b} only {y}.", "सही: {a} का परास {x} है, {b} का सिर्फ़ {y}।", "સાચું: {a} નો વિસ્તાર {x} છે, {b} નો ફક્ત {y}."],
  mVar: ["Not yet. Which line goes up and down more?", "अभी नहीं। कौन-सी रेखा ज़्यादा ऊपर-नीचे जाती है?", "હજી નહીં. કઈ રેખા વધુ ઉપર-નીચે જાય છે?"],
  aVar: ["{a} varies more: range {x}, against {y}.", "{a} ज़्यादा बदलता है: परास {x}, जबकि {y}।", "{a} વધુ બદલાય છે: વિસ્તાર {x}, જ્યારે {y}."],
  rDiff: ["Yes: the price rose by {x} − {y} = {v}.", "सही: कीमत {x} − {y} = {v} बढ़ी।", "સાચું: કિંમત {x} − {y} = {v} વધી."],
  mDiff: ["Not yet. Subtract the first price from the last.", "अभी नहीं। आख़िरी कीमत में से पहली घटाओ।", "હજી નહીં. છેલ્લી કિંમતમાંથી પહેલી બાદ કરો."],
  aDiff: ["{x} − {y} = {v}: the rise from {a} to {b}.", "{x} − {y} = {v}: {a} से {b} तक की बढ़त।", "{x} − {y} = {v}: {a} થી {b} સુધીનો વધારો."],
  /* hint ladder: scale */
  hS1: ["Look at the lowest and highest values in the table.", "सारणी में सबसे कम और सबसे ज़्यादा मान देखो।", "કોષ્ટકમાં સૌથી ઓછું અને સૌથી વધુ મૂલ્ય જુઓ."],
  hS2: ["The scale starts below the lowest and ends above the highest.", "पैमाना सबसे कम से नीचे शुरू और सबसे ज़्यादा से ऊपर खत्म हो।", "માપક્રમ સૌથી ઓછાથી નીચે શરૂ થાય અને સૌથી વધુથી ઉપર પૂરો થાય."],
  hS3: ["Lowest {lo}, highest {hi}. Too big a range makes the line flat.", "सबसे कम {lo}, सबसे ज़्यादा {hi}। बहुत बड़ा परास रेखा को सीधी कर देता है।", "સૌથી ઓછું {lo}, સૌથી વધુ {hi}. બહુ મોટો વિસ્તાર રેખાને સીધી કરી દે છે."],
  hS4: ["Choose {a} to {b}, step {s}.", "{a} से {b}, {s} के अंतर पर चुनो।", "{a} થી {b}, {s} ના અંતરે પસંદ કરો."],
  /* marks */
  hM1: ["Two lines on one graph need two different looks.", "एक आलेख की दो रेखाओं को दो अलग रूप चाहिए।", "એક આલેખની બે રેખાઓને બે અલગ રૂપ જોઈએ."],
  hM2: ["Imagine the graph printed in black and white.", "सोचो आलेख श्वेत-श्याम छपा है।", "કલ્પના કરો કે આલેખ કાળા-સફેદ છપાયો છે."],
  hM3: ["Colours turn grey. What still looks different?", "रंग धूसर हो जाते हैं। फिर भी क्या अलग दिखेगा?", "રંગો રાખોડી થઈ જાય છે. તોય શું અલગ દેખાશે?"],
  hM4: ["The shape. Choose red squares.", "आकार। लाल वर्ग चुनो।", "આકાર. લાલ ચોરસ પસંદ કરો."],
  /* plotting */
  hP1: ["Each dot goes above its label, at its table value.", "हर बिंदु अपने नाम के ऊपर, सारणी के मान की ऊँचाई पर जाता है।", "દરેક ટપકું તેના નામની ઉપર, કોષ્ટકના મૂલ્યની ઊંચાઈએ જાય છે."],
  hP2: ["Find the gridline for the value, then tap that column there.", "मान वाली रेखा ढूँढ़ो, फिर उसी स्तंभ में वहाँ टैप करो।", "મૂલ્યવાળી રેખા શોધો, પછી તે સ્તંભમાં ત્યાં ટેપ કરો."],
  hP3: ["Use the ▲ ▼ buttons to fix a dot that is slightly off.", "थोड़ा ग़लत बिंदु को ▲ ▼ बटनों से ठीक करो।", "થોડા ખોટા ટપકાને ▲ ▼ બટનથી સુધારો."],
  hP4: ["{a} = {v}: tap the {a} column at {v}.", "{a} = {v}: {a} के स्तंभ में {v} पर टैप करो।", "{a} = {v}: {a} ના સ્તંભમાં {v} પર ટેપ કરો."],
  hP4d: ["All dots are plotted: press Check.", "सब बिंदु लग गए: जाँचें दबाओ।", "બધાં ટપકાં મુકાઈ ગયાં: તપાસો દબાવો."],
  /* joining */
  hJ1: ["A line graph joins the dots in order, left to right.", "रेखा आलेख में बिंदु बाएँ से दाएँ क्रम से जुड़ते हैं।", "રેખાલેખમાં ટપકાં ડાબેથી જમણે ક્રમમાં જોડાય છે."],
  hJ2: ["Only neighbours are joined: first to second, second to third.", "सिर्फ़ पड़ोसी जुड़ते हैं: पहला-दूसरा, दूसरा-तीसरा।", "ફક્ત પાસેનાં જોડાય છે: પહેલું-બીજું, બીજું-ત્રીજું."],
  hJ3: ["A wrong line? Press Undo and try again.", "ग़लत रेखा बनी? वापस दबाओ और फिर कोशिश करो।", "ખોટી રેખા બની? પાછું દબાવો અને ફરી પ્રયત્ન કરો."],
  hJ4: ["Tap {a}, then {b}.", "{a} पर टैप करो, फिर {b} पर।", "{a} પર ટેપ કરો, પછી {b} પર."],
  hJ4d: ["All lines are drawn: press Check.", "सब रेखाएँ बन गईं: जाँचें दबाओ।", "બધી રેખાઓ દોરાઈ ગઈ: તપાસો દબાવો."],
  /* friend's graph and fixing */
  hF1: ["Compare every dot with its table value.", "हर बिंदु की तुलना उसके सारणी मान से करो।", "દરેક ટપકાંની તેના કોષ્ટકના મૂલ્ય સાથે સરખામણી કરો."],
  hF2: ["One dot is not at the height its table value says.", "एक बिंदु सारणी के मान जितनी ऊँचाई पर नहीं है।", "એક ટપકું કોષ્ટકના મૂલ્ય જેટલી ઊંચાઈએ નથી."],
  hF3: ["The odd dot is in the {a} column.", "ग़लत बिंदु {a} के स्तंभ में है।", "ખોટું ટપકું {a} ના સ્તંભમાં છે."],
  hF4: ["Move {a} to {v}: tap its dot, then press ▲ or ▼.", "{a} को {v} पर ले जाओ: उसके बिंदु पर टैप करो, फिर ▲ या ▼ दबाओ।", "{a} ને {v} પર લઈ જાઓ: તેના ટપકા પર ટેપ કરો, પછી ▲ કે ▼ દબાવો."],
  hFP2: ["Go along the columns from left to right.", "स्तंभों में बाएँ से दाएँ चलो।", "સ્તંભોમાં ડાબેથી જમણે ચાલો."],
  hFP3: ["One dot jumps the wrong way compared with its table value.", "एक बिंदु सारणी के मान से ग़लत दिशा में उछलता है।", "એક ટપકું કોષ્ટકના મૂલ્ય કરતાં ખોટી દિશામાં કૂદે છે."],
  /* update step */
  hU1: ["A line goes up when the next dot is higher.", "अगला बिंदु ऊँचा हो तो रेखा ऊपर जाती है।", "આગળનું ટપકું ઊંચું હોય તો રેખા ઉપર જાય છે."],
  hU2: ["{a} is {u}. {b} must be more than {u}.", "{a} {u} है। {b} का मान {u} से ज़्यादा हो।", "{a} {u} છે. {b} નું મૂલ્ય {u} કરતાં વધુ હોવું જોઈએ."],
  hU3: ["Tap the {b} dot, then press ▲.", "{b} के बिंदु पर टैप करो, फिर ▲ दबाओ।", "{b} ના ટપકા પર ટેપ કરો, પછી ▲ દબાવો."],
  hU4: ["Press ▲ until {b} is {v}.", "{b} {v} होने तक ▲ दबाओ।", "{b} {v} થાય ત્યાં સુધી ▲ દબાવો."],
  /* questions */
  hQhi1: ["Look for the highest dot of the line.", "रेखा का सबसे ऊँचा बिंदु ढूँढ़ो।", "રેખાનું સૌથી ઊંચું ટપકું શોધો."],
  hQhi3: ["Check with the table: which value is the biggest?", "सारणी से जाँचो: कौन-सा मान सबसे बड़ा है?", "કોષ્ટકથી ચકાસો: કયું મૂલ્ય સૌથી મોટું છે?"],
  hQhi4: ["The biggest value is {v}, in {a}.", "सबसे बड़ा मान {v} है, {a} में।", "સૌથી મોટું મૂલ્ય {v} છે, {a} માં."],
  hQlo1: ["Look for the lowest dot of the line.", "रेखा का सबसे नीचा बिंदु ढूँढ़ो।", "રેખાનું સૌથી નીચું ટપકું શોધો."],
  hQlo3: ["Check with the table: which value is the smallest?", "सारणी से जाँचो: कौन-सा मान सबसे छोटा है?", "કોષ્ટકથી ચકાસો: કયું મૂલ્ય સૌથી નાનું છે?"],
  hQlo4: ["The smallest value is {v}, in {a}.", "सबसे छोटा मान {v} है, {a} में।", "સૌથી નાનું મૂલ્ય {v} છે, {a} માં."],
  hQread: ["Read its label on the bottom axis.", "नीचे के अक्ष पर उसका नाम पढ़ो।", "નીચેના અક્ષ પર તેનું નામ વાંચો."],
  hQgap1: ["The gap is how far apart the two dots are in one column.", "अंतर यानी एक स्तंभ में दोनों बिंदुओं की दूरी।", "અંતર એટલે એક સ્તંભમાં બંને ટપકાં વચ્ચેનું અંતર."],
  hQgap2: ["Look at each column: how far is the top dot from the lower one?", "हर स्तंभ देखो: ऊपर वाला बिंदु नीचे वाले से कितना दूर है?", "દરેક સ્તંભ જુઓ: ઉપરનું ટપકું નીચેના ટપકાથી કેટલું દૂર છે?"],
  hQgap3: ["Subtract the two table values in each column.", "हर स्तंभ में सारणी के दोनों मान घटाओ।", "દરેક સ્તંભમાં કોષ્ટકના બંને મૂલ્યો બાદ કરો."],
  hQgap4: ["{a} has the biggest difference: {v}.", "{a} में सबसे बड़ा अंतर है: {v}।", "{a} માં સૌથી મોટો તફાવત છે: {v}."],
  hQvar1: ["A line that goes up and down a lot varies more.", "जो रेखा ज़्यादा ऊपर-नीचे जाती है वह ज़्यादा बदलती है।", "જે રેખા વધુ ઉપર-નીચે જાય તે વધુ બદલાય છે."],
  hQvar2: ["Compare each line's highest and lowest dots.", "हर रेखा के सबसे ऊँचे और सबसे नीचे बिंदुओं की तुलना करो।", "દરેક રેખાના સૌથી ઊંચા અને સૌથી નીચા ટપકાંની સરખામણી કરો."],
  hQvar3: ["Range = highest − lowest, for each state.", "परास = सबसे ज़्यादा − सबसे कम, हर राज्य के लिए।", "વિસ્તાર = સૌથી વધુ − સૌથી ઓછું, દરેક રાજ્ય માટે."],
  hQvar4: ["{a}: {x}. {b}: {y}. The bigger range varies more.", "{a}: {x}। {b}: {y}। बड़ा परास ज़्यादा बदलाव है।", "{a}: {x}. {b}: {y}. મોટો વિસ્તાર એટલે વધુ ફેરફાર."],
  hQdiff1: ["A rise is the last price minus the first price.", "बढ़त यानी आख़िरी कीमत में से पहली कीमत घटाओ।", "વધારો એટલે છેલ્લી કિંમતમાંથી પહેલી કિંમત બાદ કરો."],
  hQdiff2: ["Find the dot for {a} and the dot for {b}.", "{a} और {b} के बिंदु ढूँढ़ो।", "{a} અને {b} ના ટપકાં શોધો."],
  hQdiff3: ["Read the two values from the table.", "सारणी से दोनों मान पढ़ो।", "કોષ્ટકમાંથી બંને મૂલ્યો વાંચો."],
  hQdiff4: ["{x} − {y} = {v}.", "{x} − {y} = {v}।", "{x} − {y} = {v}."],
  /* working (the answer card) */
  wScale: ["Scale {a} to {b}, step {s}: every value fits.", "पैमाना {a} से {b}, {s} के अंतर पर: हर मान समाता है।", "માપક્રમ {a} થી {b}, {s} ના અંતરે: દરેક મૂલ્ય સમાય છે."],
  wDots: ["Each dot of “{s}” sits at its table value.", "“{s}” का हर बिंदु अपने सारणी मान पर है।", "“{s}” નું દરેક ટપકું તેના કોષ્ટકના મૂલ્ય પર છે."],
  wMarks: ["Different colours and shapes tell the lines apart.", "अलग रंग और आकार रेखाओं को अलग पहचानने देते हैं।", "અલગ રંગ અને આકાર રેખાઓને અલગ ઓળખવા દે છે."],
  wVar: ["Range of {a}: {x}. Range of {b}: {y}.", "{a} का परास: {x}। {b} का परास: {y}।", "{a} નો વિસ્તાર: {x}. {b} નો વિસ્તાર: {y}."],
  wFix1: ["The {a} dot was at {w}, but the table says {v}.", "{a} का बिंदु {w} पर था, पर सारणी में {v} है।", "{a} નું ટપકું {w} પર હતું, પણ કોષ્ટકમાં {v} છે."],
  wFix2: ["So the dot moves to {v}.", "इसलिए बिंदु {v} पर जाता है।", "તેથી ટપકું {v} પર જાય છે."],
  wFix3: ["Check every dot against the table.", "हर बिंदु को सारणी से जाँचो।", "દરેક ટપકાંને કોષ્ટક સાથે ચકાસો."],
  wUpd1: ["Before: {a} = {u} and {b} = {w}. The line fell.", "पहले: {a} = {u} और {b} = {w}। रेखा नीचे गई।", "પહેલાં: {a} = {u} અને {b} = {w}. રેખા નીચે ગઈ."],
  wUpd2: ["Now {b} = {v}, so the line rises.", "अब {b} = {v}, इसलिए रेखा ऊपर चढ़ती है।", "હવે {b} = {v}, તેથી રેખા ઉપર ચઢે છે."]
});

/* ---------------------------------------------------------------- data (copied from data/chart_data.json)
   temperature: read from the textbook figure, whole degrees (say "about"); shop: exact; salt: exact, rounded to whole rupees HERE in code */
var DATA = {
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  kerala: [31, 31, 32, 33, 32, 30, 29, 29, 30, 30, 31, 31],
  punjab: [19, 26, 29, 34, 37, 38, 34, 35, 36, 33, 28, 23],
  visiting: [16, 19, 10, 14, 20, 22, 35],
  purchasing: [10, 8, 7, 11, 12, 16, 26],
  assam: [6, 12, 12, 12, 12, 15, 14, 12.02, 13.72, 12.35].map(function (v) { return Math.round(v); }),
  mizoram: [20, 20, 22, 22, 20, 22, 25, 27.65, 29.03, 29.8].map(function (v) { return Math.round(v); })
};
/* Kerala = blue circles, Punjab = red squares (the textbook); the same two looks serve the first / second series of every other pair */
var SERD = {
  kerala: { name: "sKerala", shape: "circle", col: C.accent, vals: DATA.kerala },
  punjab: { name: "sPunjab", shape: "square", col: C.coral, vals: DATA.punjab },
  visiting: { name: "sVisit", shape: "circle", col: C.accent, vals: DATA.visiting },
  purchasing: { name: "sBuy", shape: "square", col: C.coral, vals: DATA.purchasing },
  assam: { name: "sAssam", shape: "circle", col: C.accent, vals: DATA.assam },
  mizoram: { name: "sMizo", shape: "square", col: C.coral, vals: DATA.mizoram }
};

/* ---------------------------------------------------------------- the six rounds
   ser: the series on the graph; given = how many of its leading points are already plotted (and joined); act = the series the child builds / edits;
   ord = the display order of the three scales [right, too tight, too wide]; rot = rotation of the answer options */
var RR = [
  { k: "kerala", cat: "months", from: 0, to: 6, ser: [{ k: "kerala", given: 0 }], act: 0, pic: "kerala", guided: true, yT: "yTemp", yU: "uTemp", xT: "xMonth",
    ord: [1, 0, 2], rot: 1, steps: ["pickS", "plot", "join", "pickQ"], qs: { pickQ: { kind: "hi", s: 0 } } },
  { k: "fix", tbl: true, cat: "months", from: 0, to: 6, ser: [{ k: "punjab", given: 6, edit: true }], act: 0, bad: { i: 4, d: -8 }, yT: "yTemp", yU: "uTemp", xT: "xMonth",
    rot: 1, steps: ["pickF", "fix"] },
  { k: "both", cat: "months", from: 0, to: 12, ser: [{ k: "kerala", given: 12 }, { k: "punjab", given: 6 }], act: 1, tightFrom: "kerala", pic: "punjab", yT: "yTemp", yU: "uTemp", xT: "xMonth",
    ord: [2, 1, 0], rot: 2, steps: ["pickS", "pickM", "plot", "join", "pickQ"], qs: { pickQ: { kind: "var" } } },
  { k: "shop", cat: "days", from: 0, to: 7, ser: [{ k: "visiting", given: 0 }], act: 0, pic: "shop", yT: "yCust", yU: "uCust", xT: "xDay",
    ord: [0, 2, 1], rot: 0, steps: ["pickS", "plot", "join", "pickQ"], qs: { pickQ: { kind: "lo", s: 0 } } },
  { k: "shop2", tbl: true, cat: "days", from: 0, to: 7, ser: [{ k: "visiting", given: 7 }, { k: "purchasing", given: 0 }], act: 1, yT: "yCust", yU: "uCust", xT: "xDay",
    rot: 3, steps: ["plot", "join", "pickQ"], qs: { pickQ: { kind: "gap" } } },
  { k: "salt", cat: "years", from: 4, to: 10, ser: [{ k: "assam", given: 6 }, { k: "mizoram", given: 0 }], act: 1, pic: "salt", yT: "yPrice", yU: "uPrice", xT: "xYear",
    ord: [1, 2, 0], rot: 1, steps: ["pickS", "plot", "join", "pickQ"], qs: { pickQ: { kind: "diff", s: 1 } } }
];

/* ---------------------------------------------------------------- scales, worked out from the data */
var STEPS_N = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000];
function vmin(a) { return Math.min.apply(null, a); }
function vmax(a) { return Math.max.apply(null, a); }
function niceScale(vals) {   /* the smallest step whose axis covers the data with a gap at both ends in at most 5 intervals */
  var lo = vmin(vals), hi = vmax(vals), i, st, a, b;
  for (i = 0; i < STEPS_N.length; i++) {
    st = STEPS_N[i]; a = Math.floor(lo / st) * st; b = Math.ceil(hi / st) * st;
    if (a === lo) a -= st; if (b === hi) b += st;
    if (lo >= 0 && a < 0) a = 0;
    if ((b - a) / st <= 5) return { lo: a, hi: b, step: st };
  }
  return { lo: 0, hi: Math.ceil(hi), step: Math.ceil(hi / 5) };
}
function wideScale(hi) {   /* from zero, far above the data, so the line goes nearly flat */
  var tops = [100, 200, 500, 1000, 2000, 5000, 10000], i, j;
  for (i = 0; i < tops.length; i++) if (tops[i] >= hi * 4) {
    for (j = 0; j < STEPS_N.length; j++) if (tops[i] / STEPS_N[j] <= 5) return { lo: 0, hi: tops[i], step: STEPS_N[j] };
  }
  return { lo: 0, hi: 10000, step: 2000 };
}
function rotate(a, k) { k = k % a.length; return a.slice(k).concat(a.slice(0, k)); }
function sortIdx(vals, dir) { var ix = vals.map(function (_, i) { return i; }); ix.sort(function (p, q) { return dir * (vals[p] - vals[q]) || p - q; }); return ix; }   /* dir -1: biggest first */
function four(order) { var n = order.length, out = [], c = [order[0], order[1], order[n - 1], order[2], order[3]]; c.forEach(function (x) { if (out.indexOf(x) < 0 && out.length < 4) out.push(x); }); return out; }
RR.forEach(function (r) {
  var all = [], tf, tl;
  r.n = r.to - r.from;
  r.S = r.ser.map(function (s) { var d = SERD[s.k]; return { k: s.k, name: d.name, shape: d.shape, col: d.col, vals: d.vals.slice(r.from, r.to), given: s.given, edit: !!s.edit }; });
  r.S.forEach(function (s) { all = all.concat(s.vals); });
  r.all = all; r.sc = niceScale(all); r.sc.kind = "right";
  tf = r.tightFrom ? SERD[r.tightFrom].vals.slice(r.from, r.to) : null;
  r.tt = tf ? niceScale(tf) : (tl = vmin(all), niceScale([tl, tl + 0.3 * (vmax(all) - tl)])); r.tt.kind = "tight";
  r.ww = wideScale(vmax(all)); r.ww.kind = "wide";
  r.optsS = (r.ord || [0, 1, 2]).map(function (i) { return [r.sc, r.tt, r.ww][i]; });
  if (r.bad) { var tv = r.S[r.act].vals[r.bad.i]; r.badV = Math.max(r.sc.lo, Math.min(r.sc.hi, tv + r.bad.d)); }
});
function offCount(r, sc) { return r.all.filter(function (v) { return v < sc.lo || v > sc.hi; }).length; }

function catL(r, i) { var c = DATA[r.cat][r.from + i]; return r.cat === "days" ? tr("d" + c) : String(c); }
function actS(r) { return r.S[r.act]; }
function canEdit(r, id, i) { var s = actS(r); return ((id === "plot" && i >= s.given) || ((id === "fix" || id === "upd") && s.edit)) && S.w.pts[r.act][i] != null; }
function nextTodo(r, w) { var s = actS(r), i; for (i = (s.edit ? 0 : s.given); i < r.n; i++) if (w.pts[r.act][i] !== s.vals[i]) return i; return -1; }
function segDone(w, a) { return w.segs[a].filter(Boolean).length; }
function plottedN(r, w) { var s = actS(r), c = 0, i; for (i = s.given; i < r.n; i++) if (w.pts[r.act][i] != null) c++; return c; }

/* ---------------------------------------------------------------- the questions and their options (all computed from the data) */
var QK = { hi: "Hi", lo: "Lo", gap: "Gap", "var": "Var", diff: "Diff" };
function PK(r, id) {
  var w = S.w, q = (r.qs || {})[id] || {}, o = { opts: [], idx: [], ans: "", p: {}, kind: q.kind || id, styles: [] }, n = r.n, i, vals, order, sel, v0, v1;
  if (id === "pickS") {
    var right = r.sc;
    o.opts = r.optsS.map(function (s) { return tr("scOpt", { a: s.lo, b: s.hi, s: s.step }); });
    o.ans = tr("scOpt", { a: right.lo, b: right.hi, s: right.step });
    o.p = { a: right.lo, b: right.hi, s: right.step, lo: vmin(r.all), hi: vmax(r.all), n: r.all.length };
  } else if (id === "pickM") {
    o.opts = [tr("oMredc"), tr("oMreds"), tr("oMblue")]; o.ans = tr("oMreds"); o.styles = [["circle", C.coral], ["square", C.coral], ["circle", C.accent]];
    o.p = { a: tr("sKerala"), b: tr("sPunjab") };
  } else if (id === "pickF") {
    var e = r.bad.i; sel = [e, e - 1, e + 1, (e + 3) % n].filter(function (x, k, arr) { return x >= 0 && x < n && arr.indexOf(x) === k; });
    sel = rotate(sel, r.rot); o.idx = sel; o.opts = sel.map(function (x) { return catL(r, x); }); o.ans = catL(r, e);
    o.p = { a: catL(r, e), w: r.badV, v: actS(r).vals[e] };
  } else if (o.kind === "hi" || o.kind === "lo") {
    vals = q.live ? w.pts[q.s] : r.S[q.s].vals; order = sortIdx(vals, o.kind === "hi" ? -1 : 1);
    sel = rotate(four(order), r.rot); o.idx = sel; o.opts = sel.map(function (x) { return catL(r, x); }); o.ans = catL(r, order[0]);
    o.p = { a: catL(r, order[0]), v: vals[order[0]], s: tr(r.S[q.s].name) };
  } else if (o.kind === "gap") {
    vals = r.S[0].vals.map(function (v, k) { return Math.abs(v - r.S[1].vals[k]); }); order = sortIdx(vals, -1);
    sel = rotate(four(order), r.rot); o.idx = sel; o.opts = sel.map(function (x) { return catL(r, x); }); o.ans = catL(r, order[0]);
    o.p = { a: catL(r, order[0]), v: vals[order[0]] };
  } else if (o.kind === "var") {
    var rg = r.S.map(function (s) { return vmax(s.vals) - vmin(s.vals); }), win = rg[0] >= rg[1] ? 0 : 1;
    o.opts = rotate([tr(r.S[0].name), tr(r.S[1].name), tr("oSame")], r.rot); o.ans = tr(r.S[win].name);
    o.p = { a: tr(r.S[win].name), x: rg[win], b: tr(r.S[1 - win].name), y: rg[1 - win] };
  } else if (o.kind === "diff") {
    vals = r.S[q.s].vals; v0 = vals[0]; v1 = vals[n - 1]; var d = v1 - v0;
    var cand = [d, d - 2, d + 2, v1].filter(function (x, k, arr) { return arr.indexOf(x) === k; });
    o.opts = rotate(cand, r.rot).map(String); o.ans = String(d);
    o.p = { a: catL(r, 0), b: catL(r, n - 1), x: v1, y: v0, v: d, s: tr(r.S[q.s].name) };
  }
  return o;
}

/* ---------------------------------------------------------------- state changes */
var LAY = null;   /* the last geometry drawn, for drags */
function pushHist(w) { var a = roundOf().act; w.hist.push({ pts: w.pts[a].slice(), segs: w.segs[a].slice(), sel: w.sel, last: w.last }); if (w.hist.length > 40) w.hist.shift(); }
function clampV(r, v) { return Math.max(r.sc.lo, Math.min(r.sc.hi, v)); }
function note(i, quiet) {   /* the pill after an edit of dot i: where it is against the table (quiet: a nudge or a drag, so no buzzer) */
  var r = roundOf(), w = S.w, id = stepId(), a = r.act, tv = actS(r).vals[i], v = w.pts[a][i], p = { a: catL(r, i), v: v, k: plottedN(r, w), n: r.n - actS(r).given };
  if (id === "upd") {
    var u = w.pts[a][r.upd.a], dir = v > u ? "upWord" : v < u ? "downWord" : "flatWord";
    sfx.tick(); say(tr("pUpd", { a: catL(r, r.upd.a), b: catL(r, r.upd.b), v: v, d: tr(dir) })); return;
  }
  if (v === tv) { sfx.pop(); say(tr(id === "fix" ? "pFixOk" : "pOk", p)); }
  else { if (quiet) sfx.tick(); else sfx.miss(); say(tr(v < tv ? "pLow" : "pHigh", p), "miss"); }
}
function setPt(i, v) {
  var r = roundOf(), w = S.w, a = r.act, id = stepId(), s = actS(r);
  if (!((id === "plot" && i >= s.given) || ((id === "fix" || id === "upd") && s.edit))) return;
  v = clampV(r, v);
  if (w.pts[a][i] === v) { w.sel = i; return; }
  pushHist(w); w.pts[a][i] = v; w.sel = i; w.changed = true; w.newIdx = i; R.fx.ptAt = now(); note(i, id === "fix");
}
function nudge(d) {
  var r = roundOf(), w = S.w, a = r.act, i = w.sel;
  if (i < 0 || !canEdit(r, stepId(), i)) return;
  var cur = w.pts[a][i], v = clampV(r, cur + d); if (v === cur) return;
  pushHist(w); w.pts[a][i] = v; w.changed = true; w.newIdx = -1; note(i, true);
}
function undo() {
  var r = roundOf(), w = S.w, a = r.act, id = stepId();
  if (id === "join" && w.tang.length) { w.tang.pop(); w.last = -1; sfx.fold(); say(tr("sJoin")); return; }
  var h = w.hist.pop(); if (!h) return;
  w.pts[a] = h.pts; w.segs[a] = h.segs; w.sel = h.sel; w.last = h.last; w.changed = w.hist.length > 0; w.newIdx = -1; sfx.tick();
}
function joinTap(i) {
  var r = roundOf(), w = S.w, a = r.act, n = r.n, la = w.last, k;
  if (la < 0) { w.last = i; sfx.tick(); say(tr("jFrom", { a: catL(r, i) })); return; }
  if (la === i) { w.last = -1; return; }
  if (Math.abs(la - i) === 1) {
    k = Math.min(la, i);
    if (w.segs[a][k]) { w.last = i; say(tr("jAgain", { a: catL(r, la), b: catL(r, i) })); return; }
    pushHist(w); w.segs[a][k] = true; w.last = i; w.changed = true; R.fx.segAt = now(); R.fx.segK = k; sfx.fold();
    say(tr("jOk", { a: catL(r, la), b: catL(r, i), k: segDone(w, a), n: n - 1 }), "info");
  } else {
    w.tang.push([la, i]); w.last = i; R.fx.tangAt = now(); sfx.miss();
    say(tr("jBad", { a: catL(r, la), b: catL(r, i) }), "miss");
  }
}

/* ---------------------------------------------------------------- drawing */
function geo(bw, bh, r, id) {
  var rows = r.S.length + (r.change ? 1 : 0), strip = id === "pickS", ctrl = isPick(id) ? 0 : 130;
  var x0 = 40 + 190, x1 = bw - 40 - ctrl - 24, y0 = 40 + (strip ? 66 : 0) + 14, y1 = bh - 94 - 44 * rows, G = { x: 40, x0: x0, x1: x1, y0: y0, y1: y1, rows: rows, bw: bw, bh: bh, slot: (x1 - x0) / r.n, n: r.n };
  G.X = function (k) { return x0 + (x1 - x0) * (k + 0.5) / r.n; };
  G.sc = r.sc;
  G.Y = function (v) { return y1 - (v - G.sc.lo) / (G.sc.hi - G.sc.lo) * (y1 - y0); };
  G.valueAt = function (py) { return G.sc.lo + (y1 - py) / (y1 - y0) * (G.sc.hi - G.sc.lo); };
  return G;
}
function pvChip(g, x, y, w, text, fill, stroke, ink) {
  el("rect", { x: x, y: y, width: w, height: 58, rx: 29, fill: fill, stroke: stroke, "stroke-width": 3 }, g);
  txt(g, text, x + w / 2, y + 29 + T.label * 0.35, { size: "label", anchor: "middle", fill: ink, maxw: w - 36, sizes: ["label", "micro"] });
}
function drawFrame(g, G, r, sc, hiCol, selCol) {   /* grid, axes, tick labels, axis titles. sc null = the bottom axis only (before a scale is chosen) */
  var k, v, yy, n = r.n, col;
  G.sc = sc || r.sc;
  if (hiCol >= 0) el("rect", { x: G.X(hiCol) - G.slot / 2 + 2, y: G.y0 - 8, width: G.slot - 4, height: G.y1 - G.y0 + 8, rx: 10, fill: C.warmPale }, g);
  if (selCol >= 0 && selCol !== hiCol) el("rect", { x: G.X(selCol) - G.slot / 2 + 2, y: G.y0 - 8, width: G.slot - 4, height: G.y1 - G.y0 + 8, rx: 10, fill: C.accentPale, opacity: 0.8 }, g);
  if (sc) {
    for (k = 0; k < n; k++) el("line", { x1: G.X(k), x2: G.X(k), y1: G.y0, y2: G.y1, stroke: "#EDE6D3", "stroke-width": 2 }, g);
    for (v = sc.lo; v <= sc.hi + 1e-9; v += sc.step) {
      yy = G.Y(v);
      el("line", { x1: G.x0, x2: G.x1, y1: yy, y2: yy, stroke: v === sc.lo ? C.ink : "#CFC8B4", "stroke-width": v === sc.lo ? 4 : 2 }, g);
      txt(g, String(+v.toFixed(4)), G.x0 - 12, yy + T.tick * 0.35, { size: "tick", weight: REG, anchor: "end", fill: C.inkSoft });
    }
    el("line", { x1: G.x0, x2: G.x0, y1: G.y0, y2: G.y1, stroke: C.ink, "stroke-width": 4 }, g);
    var yt = tr(r.yT), mid = (G.y0 + G.y1) / 2;
    if (measure(yt, T.tick) > G.y1 - G.y0 - 12) yt = tr(r.yU);
    var yn = txt(g, yt, G.x + 28, mid, { size: "tick", anchor: "middle", fill: C.inkSoft });
    yn.setAttribute("transform", "rotate(-90 " + (G.x + 28) + " " + mid + ")");
  } else el("line", { x1: G.x0, x2: G.x1, y1: G.y1, y2: G.y1, stroke: C.ink, "stroke-width": 4 }, g);
  for (k = 0; k < n; k++) {
    col = k === hiCol || k === selCol;
    el("line", { x1: G.X(k), x2: G.X(k), y1: G.y1, y2: G.y1 + 10, stroke: C.ink, "stroke-width": 3 }, g);
    txt(g, catL(r, k), G.X(k), G.y1 + 46, { size: "tick", weight: col ? BOLD : REG, anchor: "middle", fill: col ? C.ink : C.inkSoft, maxw: G.slot - 4, sizes: ["tick"] });
  }
  txt(g, tr(r.xT), G.x0 - 12, G.y1 + 46, { size: "tick", anchor: "end", fill: C.inkSoft });
}
function seriesStyle(r, si, ov) { var s = r.S[si]; return (si === r.act && ov) ? { shape: ov[0], col: ov[1] } : { shape: s.shape, col: s.col }; }
function drawRows(g, G, r, w, id, ov) {   /* the table, one row per series, each value under its own column */
  var si, k, cy, next = -1, s, st, cw = Math.min(G.slot - 8, 84), v, state, plotMode = id === "plot";
  if (plotMode) next = (function () { var a = actS(r), i; for (i = a.given; i < r.n; i++) if (w.pts[r.act][i] == null) return i; return -1; })();
  for (si = 0; si < r.S.length; si++) {
    s = r.S[si]; st = seriesStyle(r, si, ov); cy = G.y1 + 60 + 44 * si + 19;
    marker(g, st.shape, G.x + 30, cy, 11, st.col);
    txt(g, tr(s.name), G.x0 - 12, cy + 10, { size: "tick", weight: REG, anchor: "end", fill: C.ink, maxw: 150, sizes: ["tick"] });
    for (k = 0; k < r.n; k++) {
      v = (id === "upd" && si === r.act) ? w.pts[si][k] : s.vals[k]; state = "plain";
      if (plotMode && si === r.act && k >= s.given) { var pv = w.pts[si][k]; state = pv == null ? (k === next ? "next" : "plain") : pv === s.vals[k] ? "good" : "bad"; }
      if (id === "upd" && si === r.act && v !== s.vals[k]) state = "edit";
      if (si === r.act && w.sel === k && (id === "plot" || id === "fix" || id === "upd")) state = state === "plain" ? "sel" : state;
      var fill = state === "good" ? C.goodPale : state === "bad" ? "#FDE9E5" : state === "edit" ? C.warmPale : "#fff";
      var stroke = state === "good" ? C.good : state === "bad" ? C.coralDark : state === "next" || state === "sel" ? C.purple : state === "edit" ? C.warm : C.hair;
      el("rect", { x: G.X(k) - cw / 2, y: cy - 19, width: cw, height: 38, rx: 10, fill: fill, stroke: stroke, "stroke-width": 3, "stroke-dasharray": state === "bad" || state === "next" ? "7 5" : null }, g);
      txt(g, String(v), G.X(k), cy + 11, { size: "label", anchor: "middle", fill: state === "bad" ? C.coralDark : state === "good" ? C.goodDark : C.ink, maxw: cw - 8, sizes: ["label", "tick"] });
    }
  }
  if (r.change) {
    cy = G.y1 + 60 + 44 * r.S.length + 19; txt(g, tr("lChange"), G.x0 - 12, cy + 10, { size: "tick", weight: REG, anchor: "end", fill: C.ink, maxw: 150, sizes: ["tick"] });
    var arr = w.pts[r.act], dv, lab, cx2;
    for (k = 0; k < r.n - 1; k++) {
      dv = arr[k + 1] - arr[k]; lab = (dv > 0 ? "+" : dv < 0 ? "−" : "") + Math.abs(dv); cx2 = (G.X(k) + G.X(k + 1)) / 2;
      el("rect", { x: cx2 - cw / 2, y: cy - 19, width: cw, height: 38, rx: 19, fill: dv > 0 ? C.goodPale : dv < 0 ? "#FDE9E5" : "#fff", stroke: dv > 0 ? C.good : dv < 0 ? C.coral : C.hair, "stroke-width": 3 }, g);
      txt(g, lab, cx2, cy + 11, { size: "label", anchor: "middle", fill: dv > 0 ? C.goodDark : dv < 0 ? C.coralDark : C.inkSoft, maxw: cw - 8, sizes: ["label", "tick"] });
    }
  }
}
function drawSeries(g, G, r, w, id, ov, pvOff) {
  var order = [], si, k, i, s, st, arr, sg, join = id === "join", live = id === "plot" || id === "fix" || id === "upd", n = r.n, closed = S.closed;
  for (si = 0; si < r.S.length; si++) if (si !== r.act) order.push(si);
  order.push(r.act);
  order.forEach(function (si) {
    s = r.S[si]; st = seriesStyle(r, si, ov); arr = w.pts[si]; sg = w.segs[si]; var act = si === r.act;
    if (act && id === "upd" && w.orig) {   /* the old line stays as a faint ghost, so the change can be seen */
      for (k = 0; k < n - 1; k++) if (w.orig[k] !== arr[k] || w.orig[k + 1] !== arr[k + 1]) el("path", { d: "M" + G.X(k) + " " + G.Y(w.orig[k]) + " L" + G.X(k + 1) + " " + G.Y(w.orig[k + 1]), fill: "none", stroke: C.inkSoft, "stroke-width": 4, "stroke-dasharray": "8 8", opacity: 0.55 }, g);
      for (k = 0; k < n; k++) if (w.orig[k] !== arr[k]) marker(g, st.shape, G.X(k), G.Y(w.orig[k]), 15, "#fff", C.inkSoft, { "stroke-width": 3 });
    }
    for (k = 0; k < n - 1; k++) if (sg[k] && arr[k] != null && arr[k + 1] != null) {
      var fresh = act && R.fx.segAt && R.fx.segK === k && now() - R.fx.segAt < 500, sp = fresh ? anim(R.fx.segAt, 500) : null;
      var ln = el("path", { d: "M" + G.X(k) + " " + G.Y(arr[k]) + " L" + G.X(k + 1) + " " + G.Y(arr[k + 1]), fill: "none", stroke: st.col, "stroke-width": 7, "stroke-linecap": "round", class: sp ? "np-fade" : null, style: sp }, g);
      ln.setAttribute("pointer-events", "none");
    }
    if (act && join) w.tang.forEach(function (t) {
      var x1 = G.X(t[0]), y1 = G.Y(arr[t[0]]), x2 = G.X(t[1]), y2 = G.Y(arr[t[1]]), mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      var tp = el("path", { d: "M" + x1 + " " + y1 + " L" + x2 + " " + y2, fill: "none", stroke: C.coralDark, "stroke-width": 6, "stroke-dasharray": "12 9", "stroke-linecap": "round" }, g); tp.setAttribute("pointer-events", "none");
      var xm = el("path", { d: "M" + (mx - 11) + " " + (my - 11) + " l22 22 M" + (mx + 11) + " " + (my - 11) + " l-22 22", stroke: C.coralDark, "stroke-width": 6, "stroke-linecap": "round", fill: "none" }, g); xm.setAttribute("pointer-events", "none");
    });
    for (i = 0; i < n; i++) {
      if (arr[i] == null) continue;
      var cx = G.X(i), cy = G.Y(arr[i]), editable = act && live && ((id === "plot" && i >= s.given) || s.edit), fx = act && w.newIdx === i && R.fx.ptAt && now() - R.fx.ptAt < 480, pa = fx ? anim(R.fx.ptAt, 480) : null;
      var dg = grp(g, editable ? { "data-drag": "pt:" + i } : (act && join) ? {} : { "pointer-events": "none" });
      var inner = grp(dg, pa ? { class: "np-pop", style: pa } : {});
      marker(inner, st.shape, cx, cy, 17, st.col);
      if (act && id === "plot" && i >= s.given && arr[i] !== s.vals[i]) el("circle", { cx: cx, cy: cy, r: 29, fill: "none", stroke: C.coralDark, "stroke-width": 4, "stroke-dasharray": "8 6" }, inner);
      if (act && ((live && w.sel === i) || (join && w.last === i))) el("circle", { cx: cx, cy: cy, r: 29, fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "10 7" }, inner);
      if (act && (editable || join)) {
        el("circle", { cx: cx, cy: cy, r: 30, fill: "transparent" }, dg);
        if (join) mkTap(dg, "jp:" + i, "dot " + catL(r, i), A((function (kk) { return function () { joinTap(kk); }; })(i)), false);
        else mkTap(dg, "sel:" + i, "dot " + catL(r, i), A((function (kk) { return function () { var ww = S.w; ww.sel = ww.sel === kk ? -1 : kk; sfx.tick(); if (ww.sel >= 0) note(kk, true); }; })(i)), false);
      }
    }
  });
  /* the readout bubble of the selected dot */
  if (live && w.sel >= 0 && w.pts[r.act][w.sel] != null) {
    var bi = w.sel, bv = w.pts[r.act][bi], bt = catL(r, bi) + ": " + bv, bwid = Math.max(110, measure(bt, T.label) + 36), bx = Math.max(G.x0 + 4, Math.min(G.x1 - bwid - 4, G.X(bi) - bwid / 2)), cy0 = G.Y(bv);
    var by = cy0 - 36 - 46 >= G.y0 - 10 ? cy0 - 36 - 46 : cy0 + 36;
    var bg = grp(g, { "pointer-events": "none" });
    el("rect", { x: bx, y: by, width: bwid, height: 46, rx: 23, fill: "#fff", stroke: C.purple, "stroke-width": 3 }, bg);
    txt(bg, bt, bx + bwid / 2, by + 23 + T.label * 0.35, { size: "label", anchor: "middle", fill: C.ink });
  }
}
function drawControls(g, G, r, w, id) {
  var bx = G.bw - 40 - 104, y = 40, off = S.closed, a = r.act, sel = w.sel, cur = sel >= 0 ? w.pts[a][sel] : null;
  if (id === "plot" || id === "fix" || id === "upd") {
    bbtn(g, "nu", "up", bx, y, 104, 104, "▲", function () { nudge(1); }, { kind: "ghost", size: "xl", disabled: off || cur == null || cur >= r.sc.hi });
    bbtn(g, "nd", "down", bx, y + 112, 104, 104, "▼", function () { nudge(-1); }, { kind: "ghost", size: "xl", disabled: off || cur == null || cur <= r.sc.lo });
    bbtn(g, "undo", "undo", bx, y + 224, 104, 104, tr("undo"), undo, { kind: "ghost", size: "label", disabled: off || !w.hist.length });
  } else if (id === "join") bbtn(g, "undo", "undo", bx, y, 104, 104, tr("undo"), undo, { kind: "ghost", size: "label", disabled: off || !(w.hist.length || w.tang.length) });
}
function drawCells(g, G, r) {   /* one tap cell per (column, whole value): tap a column at a height */
  var s = actS(r), id = stepId(), k, v, h = (G.y1 - G.y0) / (r.sc.hi - r.sc.lo), top, bot;
  for (k = (id === "plot" ? s.given : 0); k < r.n; k++) for (v = r.sc.lo; v <= r.sc.hi; v++) {
    top = Math.max(G.y0, G.Y(v) - h / 2); bot = Math.min(G.y1, G.Y(v) + h / 2);
    var cg = grp(g); el("rect", { x: G.X(k) - G.slot / 2, y: top, width: G.slot, height: bot - top, fill: "transparent" }, cg);
    mkTap(cg, "pt:" + k + ":" + v, "set " + catL(r, k) + " " + v, A((function (kk, vv) { return function () { setPt(kk, vv); }; })(k, v)), false);
  }
}
function drawScalePick(g, G, r, w) {
  var ch = S.chosen, sc = ch != null && r.optsS[ch] ? r.optsS[ch] : null, bw = G.bw, i, si, k;
  if (!sc) pvChip(g, 40, 40, bw - 80, tr("pvNone"), "#fff", C.hair, C.ink);
  else if (sc.kind === "tight") pvChip(g, 40, 40, bw - 80, tr("pvTight", { n: offCount(r, sc) }), "#FDE9E5", C.coral, C.coralDark);
  else if (sc.kind === "wide") pvChip(g, 40, 40, bw - 80, tr("pvWide", { p: Math.round((vmax(r.all) - vmin(r.all)) / (sc.hi - sc.lo) * 100) }), C.warmPale, C.warm, C.warmDark);
  else pvChip(g, 40, 40, bw - 80, tr("pvRight", { n: r.all.length }), C.goodPale, C.good, C.goodDark);
  drawFrame(g, G, r, sc, -1, -1);
  if (!sc) {
    var ph = Math.min(G.y1 - G.y0 - 16, 230), pw = Math.min(G.x1 - G.x0 - 40, ph * 1.5);
    picture(g, r.pic, (G.x0 + G.x1) / 2 - pw / 2, (G.y0 + G.y1) / 2 - ph / 2, pw, ph, { fit: "meet" });
  } else {
    for (si = 0; si < r.S.length; si++) {
      var s = r.S[si], pts = [];
      s.vals.forEach(function (v, kk) { pts.push([G.X(kk), Math.max(G.y0, Math.min(G.y1, G.Y(v)))]); });
      if (sc.kind !== "tight") { var pl = polyline(g, pts, s.col, 6); if (pl) pl.setAttribute("opacity", 0.55); }
      s.vals.forEach(function (v, kk) {
        var off = v < sc.lo || v > sc.hi, px = G.X(kk), py = Math.max(G.y0, Math.min(G.y1, G.Y(v)));
        if (off) {
          marker(g, s.shape, px, py, 15, "#fff", s.col, { "stroke-width": 4 });
          var up = v > sc.hi, ay = up ? G.y0 - 2 : G.y1 + 2;
          el("path", { d: "M" + px + " " + (up ? ay - 14 : ay + 14) + " L" + (px + 11) + " " + ay + " L" + (px - 11) + " " + ay + " Z", fill: C.coralDark }, g);
        } else marker(g, s.shape, px, py, 15, s.col);
      });
    }
  }
  drawRows(g, G, r, w, "pickS", null);
}

function drawTable(g, G, r, w) {   /* the data table on request: a chip opens it over the graph, Hide minimises it back to the chip */
  var x = G.x0 + 10, y = G.y0 + 6;
  if (!w.tbl) { bbtn(g, "tbl", "table", x, y, 170, 56, tr("tbl"), function () { w.tbl = true; sfx.tick(); }, { kind: "warm", size: "label", sizes: ["label", "micro"] }); return; }
  var nc = r.n, lw = 170, cw = Math.min(110, (G.x1 - G.x0 - 20 - lw - 16) / nc), tw = lw + cw * nc + 16, th = 16 + 56 + 8 + 48 * (1 + r.S.length) + 16, k, si, cy;
  el("rect", { x: x, y: y, width: tw, height: th, rx: 22, fill: "#fff", stroke: C.accent, "stroke-width": 3, filter: "url(#fCard)" }, g);
  txt(g, tr("tbl"), x + 20, y + 16 + 38, { size: "label", fill: C.accentDark });
  bbtn(g, "tblx", "hide table", x + tw - 16 - 150, y + 16, 150, 56, tr("tblHide"), function () { w.tbl = false; sfx.tick(); }, { kind: "ghost", size: "label", sizes: ["label", "micro"] });
  cy = y + 16 + 56 + 8 + 24;
  txt(g, tr(r.xT), x + 16, cy + 10, { size: "tick", fill: C.inkSoft, maxw: lw - 24, sizes: ["tick"] });
  for (k = 0; k < nc; k++) txt(g, catL(r, k), x + lw + cw * (k + 0.5), cy + 10, { size: "tick", anchor: "middle", fill: C.inkSoft, maxw: cw - 6, sizes: ["tick"] });
  for (si = 0; si < r.S.length; si++) {
    cy += 48; marker(g, r.S[si].shape, x + 24, cy, 10, r.S[si].col);
    txt(g, tr(r.S[si].name), x + 44, cy + 10, { size: "tick", weight: REG, fill: C.ink, maxw: lw - 52, sizes: ["tick"] });
    for (k = 0; k < nc; k++) {
      el("rect", { x: x + lw + cw * k + 4, y: cy - 20, width: cw - 8, height: 40, rx: 10, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
      txt(g, String(r.S[si].vals[k]), x + lw + cw * (k + 0.5), cy + 11, { size: "label", anchor: "middle", fill: C.ink, maxw: cw - 16, sizes: ["label", "tick"] });
    }
  }
}
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var w = { pts: [], segs: [], tang: [], hist: [], sel: -1, last: -1, changed: false, dragging: false, newIdx: -1, tbl: false };
    r.S.forEach(function (s) {
      var arr = [], sg = [], i;
      for (i = 0; i < r.n; i++) arr.push(i < s.given ? s.vals[i] : null);
      for (i = 0; i < r.n - 1; i++) sg.push(i + 1 < s.given);
      w.pts.push(arr); w.segs.push(sg);
    });
    if (r.bad) w.pts[r.act][r.bad.i] = r.badV;
    w.orig = w.pts[r.act].slice();
    return w;
  },
  onStep: function (r, id, w) { w.hist = []; w.sel = -1; w.last = -1; w.changed = false; w.tang = []; w.newIdx = -1; w.tbl = false; },
  task: function (r, id, w) {
    var s = actS(r), p = { s: tr(s.name) };
    if (id === "pickS") return tr(r.k === "both" ? "tScale2" : "tScale");
    if (id === "pickM") return tr("tMark");
    if (id === "pickF") return tr("tFixP");
    if (id === "plot") return tr("tPlot", p);
    if (id === "join") return tr("tJoin");
    if (id === "fix") return tr("tFix");
    if (id === "upd") return tr("tUpd", { a: catL(r, r.upd.a), b: catL(r, r.upd.b) });
    var o = PK(r, id);
    return tr("tQ" + o.kind, o.p);
  },
  say: function (r, id, w) {
    var s = actS(r);
    if (id === "pickS") return tr("sScale");
    if (id === "plot") return r.guided ? tr("sPlotG", { a: catL(r, s.given), v: s.vals[s.given] }) : tr("sPlot");
    if (id === "join") return tr("sJoin");
    if (id === "fix") return tr("sFix");
    if (id === "upd") return tr("sUpd", { b: catL(r, r.upd.b) });
    return tr("sAns");
  },
  ready: function (r, id, w) {
    var a = r.act;
    if (id === "plot") return plottedN(r, w) === r.n - actS(r).given;
    if (id === "join") return segDone(w, a) === r.n - 1;
    return w.changed;
  },
  judge: function (r, id, w) {
    var a = r.act, s = actS(r), i, v;
    if (id === "plot" || id === "fix") {
      for (i = 0; i < r.n; i++) { v = w.pts[a][i]; if (v !== s.vals[i]) return { i: i, dir: v < s.vals[i] ? "low" : "high" }; }
      return null;
    }
    if (id === "join") return w.tang.length ? { t: 1 } : null;
    if (id === "upd") return w.pts[a][r.upd.b] > w.pts[a][r.upd.a] ? null : { v: w.pts[a][r.upd.b], u: w.pts[a][r.upd.a] };
    return null;
  },
  reveal: function (r, id, w) {
    var a = r.act, s = actS(r), i;
    if (id === "plot") { for (i = s.given; i < r.n; i++) w.pts[a][i] = s.vals[i]; w.sel = -1; }
    else if (id === "join") { for (i = 0; i < r.n - 1; i++) w.segs[a][i] = true; w.tang = []; w.last = -1; R.fx.segAt = 0; }
    else if (id === "fix") { w.pts[a] = s.vals.slice(); w.sel = -1; }
    else if (id === "upd") { w.pts[a][r.upd.b] = Math.min(r.sc.hi, w.pts[a][r.upd.a] + 1); w.sel = -1; }
  },
  pick: function (r, id) { var o = PK(r, id); return { opts: o.opts, ans: o.ans }; },
  msg: function (r, id, kind, j) {
    var w = S.w, a = r.act, s = actS(r);
    if (isPick(id)) {
      var o = PK(r, id), k = id === "pickS" ? "Scale" : id === "pickM" ? "Mark" : id === "pickF" ? "FixP" : QK[o.kind];
      if (kind === "right") return tr("r" + k, o.p);
      if (kind === "ans") return tr("a" + k, o.p);
      if (id === "pickS") { var os = r.optsS[S.chosen]; return tr(os && os.kind === "wide" ? "mScaleW" : "mScaleT", o.p); }
      return tr("m" + k, o.p);
    }
    if (id === "plot") {
      if (kind === "right") return tr("rPlot");
      if (kind === "ans") return tr("aPlot");
      return tr(j.dir === "low" ? "pLow" : "pHigh", { a: catL(r, j.i) });
    }
    if (id === "join") return tr(kind === "right" ? "rJoin" : kind === "ans" ? "aJoin" : "mJoin");
    if (id === "fix") {
      var bi = r.bad.i;
      if (kind === "right") return tr("rFix");
      if (kind === "ans") return tr("aFix", { a: catL(r, bi), v: s.vals[bi] });
      return tr(j.dir === "low" ? "pLow" : "pHigh", { a: catL(r, j.i) });
    }
    var p = { a: catL(r, r.upd.a), b: catL(r, r.upd.b), u: w.pts[a][r.upd.a], v: w.pts[a][r.upd.b] };
    if (kind === "right") return tr("rUpd", p);
    if (kind === "ans") { p.v = Math.min(r.sc.hi, p.u + 1); return tr("aUpd", p); }
    return tr("mUpd", p);
  },
  hints: function (r, id, w) {
    var a = r.act, s = actS(r), o, i, t;
    if (id === "pickS") { o = PK(r, id); return [tr("hS1"), tr("hS2"), tr("hS3", o.p), tr("hS4", o.p)]; }
    if (id === "pickM") return [tr("hM1"), tr("hM2"), tr("hM3"), tr("hM4")];
    if (id === "pickF") return [tr("hF1"), tr("hFP2"), tr("hFP3"), tr("hF3", { a: catL(r, r.bad.i) })];
    if (id === "plot") {
      t = nextTodo(r, w);
      return [tr("hP1"), tr("hP2"), tr("hP3"), t >= 0 ? tr("hP4", { a: catL(r, t), v: s.vals[t] }) : tr("hP4d")];
    }
    if (id === "join") {
      for (i = 0; i < r.n - 1; i++) if (!w.segs[a][i]) break;
      return [tr("hJ1"), tr("hJ2"), tr("hJ3"), i < r.n - 1 ? tr("hJ4", { a: catL(r, i), b: catL(r, i + 1) }) : tr("hJ4d")];
    }
    if (id === "fix") return [tr("hF1"), tr("hF2"), tr("hF3", { a: catL(r, r.bad.i) }), tr("hF4", { a: catL(r, r.bad.i), v: s.vals[r.bad.i] })];
    if (id === "upd") {
      var u = w.pts[a][r.upd.a], pp = { a: catL(r, r.upd.a), b: catL(r, r.upd.b), u: u, v: Math.min(r.sc.hi, u + 1) };
      return [tr("hU1"), tr("hU2", pp), tr("hU3", pp), tr("hU4", pp)];
    }
    o = PK(r, id);
    if (o.kind === "hi" || o.kind === "lo") return [tr(o.kind === "hi" ? "hQhi1" : "hQlo1"), tr("hQread"), tr(o.kind === "hi" ? "hQhi3" : "hQlo3"), tr(o.kind === "hi" ? "hQhi4" : "hQlo4", o.p)];
    if (o.kind === "gap") return [tr("hQgap1"), tr("hQgap2"), tr("hQgap3"), tr("hQgap4", o.p)];
    if (o.kind === "var") return [tr("hQvar1"), tr("hQvar2"), tr("hQvar3"), tr("hQvar4", o.p)];
    return [tr("hQdiff1"), tr("hQdiff2", o.p), tr("hQdiff3"), tr("hQdiff4", o.p)];
  },
  working: function (r) {
    var s = actS(r), sc = r.sc, ps = { a: sc.lo, b: sc.hi, s: sc.step }, pd = { s: tr(s.name) }, last = r.steps[r.steps.length - 1], o, bi;
    if (r.k === "fix") {
      bi = r.bad.i; return [tr("wFix1", { a: catL(r, bi), w: r.badV, v: s.vals[bi] }), tr("wFix2", { v: s.vals[bi] }), tr("wFix3")];
    }
    o = PK(r, last);
    if (r.k === "what") { var u = s.vals[r.upd.a], b0 = s.vals[r.upd.b]; return [tr("wUpd1", { a: catL(r, r.upd.a), b: catL(r, r.upd.b), u: u, w: b0 }), tr("wUpd2", { b: catL(r, r.upd.b), v: Math.min(sc.hi, u + 1) }), tr("hQhi4", o.p)]; }
    if (r.k === "kerala") return [tr("wScale", ps), tr("wDots", pd), tr("hQhi4", o.p)];
    if (r.k === "both") return [tr("wScale", ps), tr("wVar", o.p), tr("wMarks")];
    if (r.k === "shop") return [tr("wScale", ps), tr("wDots", pd), tr("hQlo4", o.p)];
    if (r.k === "shop2") return [tr("wDots", pd), tr("hQgap4", o.p), tr("wMarks")];
    return [tr("wScale", ps), tr("wDots", pd), tr("hQdiff4", o.p)];
  },
  truth: function (r) { var last = r.steps[r.steps.length - 1]; return last === "fix" ? String(actS(r).vals[r.bad.i]) : PK(r, last).ans; },
  snap: function (r, w, id) {
    var a = r.act, out = { round: r.k, scale: { lo: r.sc.lo, hi: r.sc.hi, step: r.sc.step }, categories: r.S[0].vals.map(function (_, i) { return catL(r, i); }), series: r.S.map(function (s) { return tr(s.name); }),
      table: r.S.map(function (s) { return s.vals.slice(); }), plotted: w.pts[a].slice(), joined: w.segs[a].slice(), wrongLines: w.tang.length };
    return out;
  },
  taps: function (r, id, w) {
    var a = r.act, s = actS(r), t = [], i, k, d;
    if (isPick(id)) return [];
    if (id === "plot") { for (i = s.given; i < r.n; i++) if (w.pts[a][i] !== s.vals[i]) t.push("pt:" + i + ":" + s.vals[i]); return t; }
    if (id === "join") { for (k = 0; k < r.n - 1; k++) if (!w.segs[a][k]) break; for (i = k; i < r.n && k < r.n - 1; i++) t.push("jp:" + i); return t; }
    if (id === "fix") { i = r.bad.i; d = s.vals[i] - w.pts[a][i]; t.push("sel:" + i); for (k = 0; k < Math.abs(d); k++) t.push(d > 0 ? "nu" : "nd"); return t; }
    i = r.upd.b; d = w.pts[a][r.upd.a] + 1 - w.pts[a][i]; t.push("sel:" + i); for (k = 0; k < Math.max(0, d); k++) t.push("nu"); return t;
  },
  onDrag: function (id, phase, pt, moved) {
    var r = roundOf(), w = S.w, a = r.act, i, v, sid = stepId();
    if (id.indexOf("pt:") !== 0 || !LAY) return;
    i = +id.slice(3);
    if (phase === "start") { w.dragging = false; return; }
    if (!canEdit(r, sid, i)) return;
    v = clampV(r, Math.round(LAY.valueAt(pt.y)));
    if (phase === "move" && v !== w.pts[a][i]) { if (!w.dragging) { pushHist(w); w.dragging = true; } w.pts[a][i] = v; w.sel = i; w.changed = true; w.newIdx = -1; }
    if (phase === "end" && moved) { w.dragging = false; note(i, true); }
  },
  hero: function (g, x, y, w, h) {   /* the intro example, drawn from the data only while there is no Gemini picture */
    if (IMG.hero) return;
    var X = function (k) { return x + 56 + k * (w - 112) / 11; }, Y = function (v) { return y + h - 54 - v / 40 * (h - 104); };
    el("line", { x1: x + 40, x2: x + w - 24, y1: y + h - 54, y2: y + h - 54, stroke: C.ink, "stroke-width": 5, "stroke-linecap": "round" }, g);
    el("line", { x1: x + 40, x2: x + 40, y1: y + 28, y2: y + h - 54, stroke: C.ink, "stroke-width": 5, "stroke-linecap": "round" }, g);
    [[DATA.kerala, C.accent, "circle"], [DATA.punjab, C.coral, "square"]].forEach(function (sr) {
      polyline(g, sr[0].map(function (v, k) { return [X(k), Y(v)]; }), sr[1], 6);
      sr[0].forEach(function (v, k) { marker(g, sr[2], X(k), Y(v), 10, sr[1]); });
    });
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), G = geo(bw, bh, r, id), closed = S.closed, live = id === "plot" || id === "fix" || id === "upd";
    LAY = G;
    if (id === "pickS") { drawScalePick(g, G, r, w); return; }
    var o = isPick(id) ? PK(r, id) : null, ov = null, hiCol = -1;
    if (id === "pickM") { var ch = S.chosen; ov = ch != null && o.styles[ch] ? o.styles[ch] : ["circle", C.inkSoft]; }
    else if (o && o.idx.length && S.chosen != null && o.idx[S.chosen] != null) hiCol = o.idx[S.chosen];
    drawFrame(g, G, r, r.sc, hiCol, live ? w.sel : -1);
    if (live && !closed) drawCells(g, G, r);
    drawSeries(g, G, r, w, id, ov);
    drawRows(g, G, r, w, id, ov);
    if (!isPick(id)) drawControls(g, G, r, w, id);
    if (r.tbl && !closed && (id === "pickF" || id === "fix" || id === "plot")) drawTable(g, G, r, w);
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "line_graph_builder" });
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
