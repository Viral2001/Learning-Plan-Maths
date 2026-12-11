// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch12_viral_newtools/class8_ch12_activity_strip_painter.html ("Activity Strip Painter", M2.S21.T21.C164.2D1; the HTML's own id was class8_ch12_activity_strip_painter).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S21.T21.C164.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Activity Strip Painter board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Activity Strip Painter"></svg>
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

/* Activity Strip Painter · M2.S21.T21.C164.2D1 · CBSE Class 8 NCERT Ganita Prakash Part II ch 5 "Tales by Dots and Lines" (plan chapter 12).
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
var TOOL_ID = "M2.S21.T21.C164.2D1", DONE_ID = TOOL_ID + ".DONE";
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


/* ---------------------------------------------------------------- Activity Strip Painter - words (en / hi / gu) */
Object.assign(STR, {
  title: ["Activity Strip Painter", "गतिविधि पट्टी पेंटर", "પ્રવૃત્તિ પટ્ટી પેઇન્ટર"],
  blurb: ["Paint a day on a 48-box strip, then read what strips say!", "48 डिब्बों की पट्टी पर दिन रंगो, फिर पट्टियाँ पढ़ो!", "48 ખાનાંની પટ્ટી પર દિવસ રંગો, પછી પટ્ટીઓ વાંચો!"],
  finishTitle: ["A strip shows how a day is spent", "पट्टी बताती है कि दिन कैसे बीता", "પટ્ટી બતાવે છે કે દિવસ કેમ વીત્યો"],
  /* units, times, names */
  min30: ["30 minutes", "30 मिनट", "30 મિનિટ"], hr1: ["1 hour", "1 घंटा", "1 કલાક"], hrN: ["{h} hours", "{h} घंटे", "{h} કલાક"], hShort: ["{h} h", "{h} घंटे", "{h} કલાક"],
  tNight: ["", "रात", "રાત્રે"], tMorn: ["", "सुबह", "સવારે"], tNoon: ["", "दोपहर", "બપોરે"], tEve: ["", "शाम", "સાંજે"],
  and: ["and", "और", "અને"], strip: ["Strip {n}", "पट्टी {n}", "પટ્ટી {n}"], empty: ["empty", "खाली", "ખાલી"], boxNote: ["{t}: {n}", "{t}: {n}", "{t}: {n}"],
  nS: ["sleeping", "नींद", "ઊંઘ"], nE: ["eating", "भोजन", "ભોજન"], nF: ["friends and hobbies", "दोस्त और शौक", "મિત્રો અને શોખ"],
  nC: ["classes and study", "कक्षा और पढ़ाई", "વર્ગ અને અભ્યાસ"], nP: ["getting ready", "तैयारी", "તૈયારી"], nT: ["travelling", "यात्रा", "મુસાફરી"],
  sS: ["Sleep", "नींद", "ઊંઘ"], sE: ["Eat", "भोजन", "ભોજન"], sF: ["Friends", "दोस्त", "મિત્રો"], sC: ["Study", "पढ़ाई", "અભ્યાસ"], sP: ["Get ready", "तैयारी", "તૈયારી"], sT: ["Travel", "यात्रा", "મુસાફરી"],
  cS: ["Light blue", "हल्का नीला", "આછો વાદળી"], cE: ["Green", "हरा", "લીલો"], cF: ["Yellow", "पीला", "પીળો"], cC: ["Orange", "नारंगी", "નારંગી"], cP: ["Purple", "बैंगनी", "જાંબલી"], cT: ["Grey", "धूसर", "રાખોડી"],
  capA: ["Strip 1: Manoj's school day", "पट्टी 1: मनोज का स्कूल का दिन", "પટ્ટી 1: મનોજનો શાળાનો દિવસ"],
  reset: ["Reset", "रीसेट", "રીસેટ"], pickCat: ["Pick a colour first.", "पहले रंग चुनो।", "પહેલાં રંગ પસંદ કરો."],
  stripPick: ["Strip {s} chosen. Press Check.", "पट्टी {s} चुनी। जाँचें दबाओ।", "પટ્ટી {s} પસંદ કરી. તપાસો દબાવો."],
  selCat: ["{c}: {n}. Tap or drag on the strip.", "{c}: {n}। पट्टी पर टैप करो या खींचो।", "{c}: {n}. પટ્ટી પર ટેપ કરો અથવા ખેંચો."],
  paintNote: ["{n}: {t} · {h} in all", "{n}: {t} · कुल {h}", "{n}: {t} · કુલ {h}"], rubNote: ["Rubbed out {t}.", "{t} मिटाया।", "{t} ભૂંસ્યું."],
  /* tasks */
  tTravel: ["Grey means travelling. Tap every grey box on the strip.", "धूसर का मतलब है यात्रा। पट्टी पर हर धूसर डिब्बे पर टैप करो।", "રાખોડી એટલે મુસાફરી. પટ્ટી પરના દરેક રાખોડી ખાના પર ટેપ કરો."],
  tTravelH: ["How long does Manoj spend travelling on this day?", "मनोज इस दिन कुल कितनी देर यात्रा करता है?", "મનોજ આ દિવસે કુલ કેટલો સમય મુસાફરી કરે છે?"],
  tMostP: ["Which activity takes the most time on this strip?", "इस पट्टी पर किस गतिविधि में सबसे ज़्यादा समय लगता है?", "આ પટ્ટી પર કઈ પ્રવૃત્તિમાં સૌથી વધુ સમય લાગે છે?"],
  tMostH: ["How many hours does {a} take in all?", "{a} में कुल कितने घंटे लगते हैं?", "{a} માં કુલ કેટલા કલાક લાગે છે?"],
  tLunch: ["Manoj eats lunch at school. Tap the green box for his lunch.", "मनोज स्कूल में दोपहर का भोजन करता है। भोजन वाले हरे डिब्बे पर टैप करो।", "મનોજ શાળામાં બપોરનું ભોજન કરે છે. ભોજનના લીલા ખાના પર ટેપ કરો."],
  tLunchT: ["At what time does the lunch box start?", "भोजन वाला डिब्बा किस समय शुरू होता है?", "ભોજનનું ખાનું કયા સમયે શરૂ થાય છે?"],
  tPaint: ["Paint the strip to match the plan. Pick a colour, then tap or drag.", "योजना के अनुसार पट्टी रंगो। रंग चुनो, फिर टैप करो या खींचो।", "યોજના પ્રમાણે પટ્ટી રંગો. રંગ પસંદ કરો, પછી ટેપ કરો અથવા ખેંચો."],
  tFix: ["This strip has mistakes. Fix it: classes start at {a} and lunch is at {b}.", "इस पट्टी में गलतियाँ हैं। ठीक करो: कक्षा {a} पर शुरू होती है और भोजन {b} पर है।", "આ પટ્ટીમાં ભૂલો છે. સુધારો: વર્ગ {a} એ શરૂ થાય છે અને ભોજન {b} એ છે."],
  tOwn: ["Paint a day of your own with {s} of sleep and {c} of classes and study.", "अपना एक दिन रंगो: {s} नींद और {c} कक्षा व पढ़ाई।", "તમારો એક દિવસ રંગો: {s} ઊંઘ અને {c} વર્ગ અને અભ્યાસ."],
  tMostF: ["Which strip has the most time for friends and hobbies?", "किस पट्टी में दोस्तों और शौक के लिए सबसे ज़्यादा समय है?", "કઈ પટ્ટીમાં મિત્રો અને શોખ માટે સૌથી વધુ સમય છે?"],
  tMovie: ["On one day Manoj went to watch a long movie. Tap the strip that fits best.", "एक दिन मनोज लंबी फ़िल्म देखने गया। सबसे ठीक बैठने वाली पट्टी पर टैप करो।", "એક દિવસે મનોજ લાંબી ફિલ્મ જોવા ગયો. સૌથી બંધબેસતી પટ્ટી પર ટેપ કરો."],
  tMovieW: ["Why does strip {s} fit? Choose the best reason.", "पट्टी {s} क्यों ठीक बैठती है? सबसे अच्छा कारण चुनो।", "પટ્ટી {s} કેમ બંધબેસે છે? શ્રેષ્ઠ કારણ પસંદ કરો."],
  /* options */
  oYel: ["Long yellow stretch", "लंबा पीला हिस्सा", "લાંબો પીળો ભાગ"], oSleep: ["Most sleep of all", "सबसे ज़्यादा नींद", "સૌથી વધુ ઊંઘ"], oTravel: ["No travelling", "यात्रा नहीं", "મુસાફરી નથી"],
  /* pill lines */
  sTravel: ["Look for grey boxes on both rows.", "दोनों पंक्तियों में धूसर डिब्बे ढूँढो।", "બંને હરોળમાં રાખોડી ખાનાં શોધો."],
  sPick: ["Choose an answer, then press Check.", "उत्तर चुनो, फिर जाँचें दबाओ।", "જવાબ પસંદ કરો, પછી તપાસો દબાવો."],
  sLunch: ["Each box is half an hour. Look for green boxes.", "हर डिब्बा आधा घंटा है। हरे डिब्बे ढूँढो।", "દરેક ખાનું અડધો કલાક છે. લીલાં ખાનાં શોધો."],
  sPaint: ["Pick a colour, then tap or drag on the strip.", "रंग चुनो, फिर पट्टी पर टैप करो या खींचो।", "રંગ પસંદ કરો, પછી પટ્ટી પર ટેપ કરો અથવા ખેંચો."],
  sFix: ["Pick a colour, then tap a box to paint over it.", "रंग चुनो, फिर डिब्बे पर टैप करके बदलो।", "રંગ પસંદ કરો, પછી ખાના પર ટેપ કરીને બદલો."],
  sOwn: ["Watch the hours on the colour buttons.", "रंग वाले बटनों पर घंटे देखते रहो।", "રંગના બટનો પર કલાક જોતા રહો."],
  sMovie: ["Compare the three strips. Look at the yellow.", "तीनों पट्टियों की तुलना करो। पीला रंग देखो।", "ત્રણે પટ્ટીઓની સરખામણી કરો. પીળો રંગ જુઓ."],
  sWhy: ["Choose a reason. Its boxes will light up.", "कारण चुनो। उसके डिब्बे चमकेंगे।", "કારણ પસંદ કરો. તેનાં ખાનાં ચમકશે."],
  /* right / miss / answer */
  rTravel: ["Yes! The grey boxes are at {a} and {b}.", "सही! धूसर डिब्बे {a} और {b} पर हैं।", "સાચું! રાખોડી ખાનાં {a} અને {b} એ છે."],
  mNotGrey: ["The box at {t} is not grey. Grey is travelling.", "{t} वाला डिब्बा धूसर नहीं है। धूसर यानी यात्रा।", "{t} નું ખાનું રાખોડી નથી. રાખોડી એટલે મુસાફરી."],
  mMoreGrey: ["Some grey boxes are missing. Check both rows.", "कुछ धूसर डिब्बे छूट गए। दोनों पंक्तियाँ देखो।", "કેટલાંક રાખોડી ખાનાં રહી ગયાં. બંને હરોળ જુઓ."],
  aTravel: ["The grey boxes are at {a} and {b}.", "धूसर डिब्बे {a} और {b} पर हैं।", "રાખોડી ખાનાં {a} અને {b} એ છે."],
  rTravelH: ["Yes! {n} boxes × 30 minutes = {h}.", "सही! {n} डिब्बे × 30 मिनट = {h}।", "સાચું! {n} ખાનાં × 30 મિનિટ = {h}."],
  mTravelH: ["Not yet. Count the grey boxes, half an hour each.", "अभी नहीं। धूसर डिब्बे गिनो, हर एक आधा घंटा।", "હજી નહીં. રાખોડી ખાનાં ગણો, દરેક અડધો કલાક."],
  aTravelH: ["{n} boxes × half an hour = {h}.", "{n} डिब्बे × आधा घंटा = {h}।", "{n} ખાનાં × અડધો કલાક = {h}."],
  rMost: ["Yes! {a} fills {n} boxes, more than any other.", "सही! {a} के {n} डिब्बे हैं, सबसे ज़्यादा।", "સાચું! {a} નાં {n} ખાનાં છે, સૌથી વધુ."],
  mMost: ["Not yet. Compare how many boxes each colour has.", "अभी नहीं। देखो हर रंग के कितने डिब्बे हैं।", "હજી નહીં. જુઓ દરેક રંગનાં કેટલાં ખાનાં છે."],
  aMost: ["{a} has {n} boxes, the most of all.", "{a} के {n} डिब्बे हैं, सबसे ज़्यादा।", "{a} નાં {n} ખાનાં છે, સૌથી વધુ."],
  rMostH: ["Yes! {n} boxes ÷ 2 = {h}.", "सही! {n} डिब्बे ÷ 2 = {h}।", "સાચું! {n} ખાનાં ÷ 2 = {h}."],
  mMostH: ["Not yet. Two boxes make an hour: halve the boxes.", "अभी नहीं। दो डिब्बे = एक घंटा: डिब्बों का आधा लो।", "હજી નહીં. બે ખાનાં = એક કલાક: ખાનાંનું અડધું લો."],
  aMostH: ["{n} boxes ÷ 2 = {h}.", "{n} डिब्बे ÷ 2 = {h}।", "{n} ખાનાં ÷ 2 = {h}."],
  rLunch: ["Yes! The lunch box starts at {t}.", "सही! भोजन का डिब्बा {t} पर शुरू होता है।", "સાચું! ભોજનનું ખાનું {t} એ શરૂ થાય છે."],
  mNotGreen: ["That box is not green. Green means eating.", "वह डिब्बा हरा नहीं है। हरा यानी भोजन।", "તે ખાનું લીલું નથી. લીલો એટલે ભોજન."],
  mEarly: ["That is breakfast, before school. Find lunch.", "वह नाश्ता है, स्कूल से पहले। भोजन ढूँढो।", "તે નાસ્તો છે, શાળા પહેલાં. ભોજન શોધો."],
  mLate: ["That is supper, after school. Find lunch.", "वह रात का भोजन है, स्कूल के बाद। दोपहर का ढूँढो।", "તે રાતનું ભોજન છે, શાળા પછી. બપોરનું શોધો."],
  mMany: ["Tap just one box: the lunch box.", "सिर्फ़ एक डिब्बे पर टैप करो: भोजन वाला।", "ફક્ત એક ખાના પર ટેપ કરો: ભોજનવાળા."],
  aLunch: ["Lunch is at {t}, between two orange stretches.", "भोजन {t} पर है, दो नारंगी हिस्सों के बीच।", "ભોજન {t} એ છે, બે નારંગી ભાગની વચ્ચે."],
  rLunchT: ["Yes! The box runs from {a} to {b}.", "सही! डिब्बा {a} से {b} तक है।", "સાચું! ખાનું {a} થી {b} સુધી છે."],
  mLunchT: ["Not yet. Count half hours along the pm row.", "अभी नहीं। pm पंक्ति में आधे घंटे गिनो।", "હજી નહીં. pm હરોળમાં અડધા કલાક ગણો."],
  aLunchT: ["The box runs from {a} to {b}.", "डिब्बा {a} से {b} तक है।", "ખાનું {a} થી {b} સુધી છે."],
  rPaint: ["Yes! The strip matches the plan.", "सही! पट्टी योजना से मेल खाती है।", "સાચું! પટ્ટી યોજના સાથે મેળ ખાય છે."],
  mEmptyBox: ["The box at {t} is still empty.", "{t} वाला डिब्बा अभी खाली है।", "{t} નું ખાનું હજી ખાલી છે."],
  mExtraBox: ["The box at {t} should stay empty.", "{t} वाला डिब्बा खाली रहना चाहिए।", "{t} નું ખાનું ખાલી રહેવું જોઈએ."],
  mWrongBox: ["The box at {t} has the wrong colour.", "{t} वाले डिब्बे का रंग गलत है।", "{t} નાં ખાનાંનો રંગ ખોટો છે."],
  aPaint: ["Painted for you to match the plan.", "योजना के अनुसार तुम्हारे लिए रंग दिया।", "યોજના પ્રમાણે તમારા માટે રંગી દીધું."],
  rFix: ["Yes! The strip is fixed.", "सही! पट्टी ठीक हो गई।", "સાચું! પટ્ટી સુધરી ગઈ."],
  aFix: ["Fixed for you: classes from {a}, lunch at {b}.", "तुम्हारे लिए ठीक किया: कक्षा {a} से, भोजन {b} पर।", "તમારા માટે સુધાર્યું: વર્ગ {a} થી, ભોજન {b} એ."],
  rOwn: ["Yes! {s} of sleep, {c} of classes.", "सही! {s} नींद, {c} कक्षा।", "સાચું! {s} ઊંઘ, {c} વર્ગ."],
  mOwnS: ["Sleeping is {n} now. It should be {t}.", "नींद अभी {n} है। यह {t} होनी चाहिए।", "ઊંઘ હમણાં {n} છે. તે {t} હોવી જોઈએ."],
  mOwnC: ["Classes and study are {n} now. Aim for {t}.", "कक्षा और पढ़ाई अभी {n} है। लक्ष्य {t}।", "વર્ગ અને અભ્યાસ હમણાં {n} છે. લક્ષ્ય {t}."],
  aOwn: ["Here is one way to reach both totals.", "दोनों कुल पाने का एक तरीका यह है।", "બંને કુલ મેળવવાની એક રીત આ છે."],
  rMoreF: ["Yes! Strip {s} has {n} yellow boxes, the most.", "सही! पट्टी {s} में {n} पीले डिब्बे हैं, सबसे ज़्यादा।", "સાચું! પટ્ટી {s} માં {n} પીળાં ખાનાં છે, સૌથી વધુ."],
  mMoreF: ["Not yet. Count the yellow boxes in each strip.", "अभी नहीं। हर पट्टी में पीले डिब्बे गिनो।", "હજી નહીં. દરેક પટ્ટીમાં પીળાં ખાનાં ગણો."],
  aMoreF: ["Strip {s} has {n} yellow boxes, the most.", "पट्टी {s} में {n} पीले डिब्बे हैं, सबसे ज़्यादा।", "પટ્ટી {s} માં {n} પીળાં ખાનાં છે, સૌથી વધુ."],
  rMovie: ["Strip {s} fits: {h} of yellow in a row.", "पट्टी {s} ठीक है: लगातार {h} पीला।", "પટ્ટી {s} બંધબેસે છે: સળંગ {h} પીળો."],
  mMovie: ["Strip {s} has only {h} of yellow in a row.", "पट्टी {s} में लगातार केवल {h} पीला है।", "પટ્ટી {s} માં સળંગ માત્ર {h} પીળો છે."],
  aMovie: ["Strips {s} fit: {h} of yellow in a row each.", "पट्टियाँ {s} ठीक हैं: हर एक में लगातार {h} पीला।", "પટ્ટીઓ {s} બંધબેસે છે: દરેકમાં સળંગ {h} પીળો."],
  rWhy: ["Yes! The lit boxes support that reason.", "सही! चमकते डिब्बे उस कारण का समर्थन करते हैं।", "સાચું! ચમકતાં ખાનાં એ કારણને ટેકો આપે છે."],
  mWhy: ["Not yet. The lit boxes do not support it.", "अभी नहीं। चमकते डिब्बे इसका समर्थन नहीं करते।", "હજી નહીં. ચમકતાં ખાનાં તેને ટેકો આપતાં નથી."],
  aWhy: ["Best reason: a long yellow stretch, unbroken.", "सबसे अच्छा कारण: लंबा, लगातार पीला हिस्सा।", "શ્રેષ્ઠ કારણ: લાંબો, સળંગ પીળો ભાગ."],
  /* hint ladder (orienting, strategic, specific, bottom-out) */
  hHalf: ["Each box is half an hour.", "हर डिब्बा आधा घंटा है।", "દરેક ખાનું અડધો કલાક છે."],
  hTwo: ["Two boxes make one hour.", "दो डिब्बे मिलकर एक घंटा होते हैं।", "બે ખાનાં મળીને એક કલાક થાય છે."],
  hDiv: ["{n} boxes ÷ 2 = {h}.", "{n} डिब्बे ÷ 2 = {h}।", "{n} ખાનાં ÷ 2 = {h}."],
  hTA1: ["Grey stands for travelling. Look for grey boxes.", "धूसर का मतलब यात्रा है। धूसर डिब्बे ढूँढो।", "રાખોડી એટલે મુસાફરી. રાખોડી ખાનાં શોધો."],
  hTA2: ["Check both rows: the top row is am, the bottom is pm.", "दोनों पंक्तियाँ देखो: ऊपर am, नीचे pm।", "બંને હરોળ જુઓ: ઉપર am, નીચે pm."],
  hTA3: ["One grey box is just after lunch. One is after classes.", "एक धूसर डिब्बा भोजन के ठीक बाद है, एक कक्षा के बाद।", "એક રાખોડી ખાનું ભોજન પછી તરત છે, એક વર્ગ પછી."],
  hTA4: ["Tap the grey boxes at {a} and {b}.", "{a} और {b} वाले धूसर डिब्बों पर टैप करो।", "{a} અને {b} વાળાં રાખોડી ખાનાં પર ટેપ કરો."],
  hTH2: ["Count the grey boxes: {n}.", "धूसर डिब्बे गिनो: {n}।", "રાખોડી ખાનાં ગણો: {n}."],
  hTH3: ["Halve the number of boxes to get hours.", "घंटे पाने के लिए डिब्बों का आधा लो।", "કલાક મેળવવા ખાનાંનું અડધું લો."],
  hMP1: ["Find the colour that covers the most boxes.", "वह रंग ढूँढो जो सबसे ज़्यादा डिब्बों में है।", "જે રંગ સૌથી વધુ ખાનાંમાં છે તે શોધો."],
  hMP2: ["Choose an option: its boxes light up on the strip.", "एक विकल्प चुनो: पट्टी पर उसके डिब्बे चमकेंगे।", "એક વિકલ્પ પસંદ કરો: પટ્ટી પર તેનાં ખાનાં ચમકશે."],
  hMP3: ["{a} and {b} are the two biggest. Compare them.", "{a} और {b} सबसे बड़े हैं। इनकी तुलना करो।", "{a} અને {b} સૌથી મોટા છે. તેમની સરખામણી કરો."],
  hMP4: ["{a} has {n} boxes; {b} has {m}. {a} is more.", "{a} के {n} डिब्बे; {b} के {m}। {a} ज़्यादा है।", "{a} નાં {n} ખાનાં; {b} નાં {m}. {a} વધુ છે."],
  hMS3: ["{a} fills {n} boxes. Halve that number.", "{a} के {n} डिब्बे हैं। इस संख्या का आधा लो।", "{a} નાં {n} ખાનાં છે. આ સંખ્યાનું અડધું લો."],
  hLA1: ["Green stands for eating. There are {n} green boxes.", "हरा रंग भोजन के लिए है। {n} हरे डिब्बे हैं।", "લીલો રંગ ભોજન માટે છે. {n} લીલાં ખાનાં છે."],
  hLA2: ["School lunch comes between two orange stretches.", "स्कूल का भोजन दो नारंगी हिस्सों के बीच है।", "શાળાનું ભોજન બે નારંગી ભાગની વચ્ચે છે."],
  hLA3: ["One green box is before school, one is after.", "एक हरा डिब्बा स्कूल से पहले है, एक बाद में।", "એક લીલું ખાનું શાળા પહેલાં છે, એક પછી."],
  hLA4: ["Tap the green box at {t}.", "{t} वाले हरे डिब्बे पर टैप करो।", "{t} વાળા લીલા ખાના પર ટેપ કરો."],
  hLT1: ["Each box is half an hour. The pm row starts at 12 pm.", "हर डिब्बा आधा घंटा है। pm पंक्ति 12 pm से शुरू होती है।", "દરેક ખાનું અડધો કલાક છે. pm હરોળ 12 pm થી શરૂ થાય છે."],
  hLT2: ["Count the boxes from 12 pm up to the lunch box.", "12 pm से भोजन वाले डिब्बे तक डिब्बे गिनो।", "12 pm થી ભોજનના ખાના સુધી ખાનાં ગણો."],
  hLT3: ["Boxes before it in the pm row: {k}.", "pm पंक्ति में इससे पहले के डिब्बे: {k}।", "pm હરોળમાં તેની પહેલાંનાં ખાનાં: {k}."],
  hLT4: ["{k} × half an hour after 12 pm = {a}.", "12 pm के {k} × आधा घंटा बाद = {a}।", "12 pm પછી {k} × અડધો કલાક = {a}."],
  hPA1: ["Pick a colour, then tap or drag along the strip.", "रंग चुनो, फिर पट्टी पर टैप करो या खींचो।", "રંગ પસંદ કરો, પછી પટ્ટી પર ટેપ કરો અથવા ખેંચો."],
  hPA2: ["Each box is half an hour: 2 boxes make 1 hour.", "हर डिब्बा आधा घंटा है: 2 डिब्बे = 1 घंटा।", "દરેક ખાનું અડધો કલાક છે: 2 ખાનાં = 1 કલાક."],
  hPA3: ["Count half hours from the left. {a} first, then {b}.", "बाईं ओर से आधे घंटे गिनो। पहले {a}, फिर {b}।", "ડાબેથી અડધા કલાક ગણો. પહેલાં {a}, પછી {b}."],
  hPA4: ["Paint {n1} boxes of {a}, then {n2} of {b}.", "{a} के {n1} डिब्बे रंगो, फिर {b} के {n2}।", "{a} નાં {n1} ખાનાં રંગો, પછી {b} નાં {n2}."],
  hFA1: ["Compare the strip with the two facts in the task.", "पट्टी की तुलना काम में दी दो बातों से करो।", "પટ્ટીની સરખામણી કાર્યમાંની બે વાતો સાથે કરો."],
  hFA2: ["Pick a colour, then tap a box to paint over it.", "रंग चुनो, फिर डिब्बे पर टैप करके उसे बदलो।", "રંગ પસંદ કરો, પછી ખાના પર ટેપ કરીને બદલો."],
  hFA3: ["Classes start at {a}. Lunch is at {b}.", "कक्षा {a} पर शुरू होती है। भोजन {b} पर है।", "વર્ગ {a} એ શરૂ થાય છે. ભોજન {b} એ છે."],
  hFA4: ["Paint orange at {a} and {b}, and green at {c}.", "{a} और {b} पर नारंगी, और {c} पर हरा रंगो।", "{a} અને {b} પર નારંગી, અને {c} પર લીલો રંગો."],
  hOA1: ["Watch the hours shown on the colour buttons.", "रंग वाले बटनों पर दिखते घंटे देखते रहो।", "રંગના બટનો પર દેખાતા કલાક જોતા રહો."],
  hOA2: ["Each box is half an hour: {s} = {n} boxes.", "हर डिब्बा आधा घंटा है: {s} = {n} डिब्बे।", "દરેક ખાનું અડધો કલાક છે: {s} = {n} ખાનાં."],
  hOA3: ["Paint sleep until its button shows {s}.", "नींद तब तक रंगो जब तक बटन {s} दिखाए।", "ઊંઘ ત્યાં સુધી રંગો જ્યાં સુધી બટન {s} બતાવે."],
  hOA4: ["Try sleep {a}; classes {b}.", "आज़माओ: नींद {a}; कक्षा {b}।", "અજમાવો: ઊંઘ {a}; વર્ગ {b}."],
  hMF1: ["Yellow is friends, hobbies, media and family.", "पीला रंग दोस्त, शौक, मीडिया और परिवार है।", "પીળો રંગ મિત્રો, શોખ, મીડિયા અને પરિવાર છે."],
  hMF2: ["Choose a strip: its yellow boxes light up.", "एक पट्टी चुनो: उसके पीले डिब्बे चमकेंगे।", "એક પટ્ટી પસંદ કરો: તેનાં પીળાં ખાનાં ચમકશે."],
  hMF3: ["Yellow boxes: strip 1 has {a}, strip 2 {b}, strip 3 {c}.", "पीले डिब्बे: पट्टी 1 में {a}, पट्टी 2 में {b}, पट्टी 3 में {c}।", "પીળાં ખાનાં: પટ્ટી 1 માં {a}, પટ્ટી 2 માં {b}, પટ્ટી 3 માં {c}."],
  hMF4: ["Strip {s} has {n} yellow boxes, the most.", "पट्टी {s} में {n} पीले डिब्बे हैं, सबसे ज़्यादा।", "પટ્ટી {s} માં {n} પીળાં ખાનાં છે, સૌથી વધુ."],
  hMA1: ["A long movie takes several hours.", "लंबी फ़िल्म में कई घंटे लगते हैं।", "લાંબી ફિલ્મમાં ઘણા કલાક લાગે છે."],
  hMA2: ["Look for one long, unbroken yellow stretch.", "एक लंबा, लगातार पीला हिस्सा ढूँढो।", "એક લાંબો, સળંગ પીળો ભાગ શોધો."],
  hMA3: ["Grey boxes near yellow show going out.", "पीले के पास धूसर डिब्बे बाहर जाना दिखाते हैं।", "પીળા પાસેનાં રાખોડી ખાનાં બહાર જવાનું બતાવે છે."],
  hMA4: ["Strips {s} each have {h} of yellow in a row.", "पट्टियाँ {s} में हर एक में लगातार {h} पीला है।", "પટ્ટીઓ {s} માં દરેકમાં સળંગ {h} પીળો છે."],
  hMW1: ["Test each reason: the lit boxes are the evidence.", "हर कारण जाँचो: चमकते डिब्बे ही सबूत हैं।", "દરેક કારણ ચકાસો: ચમકતાં ખાનાં જ પુરાવો છે."],
  hMW2: ["Does the reason match the colours on the strip?", "क्या कारण पट्टी के रंगों से मेल खाता है?", "શું કારણ પટ્ટીના રંગો સાથે મેળ ખાય છે?"],
  hMW3: ["Two of the reasons do not match the strip.", "दो कारण पट्टी से मेल नहीं खाते।", "બે કારણ પટ્ટી સાથે મેળ ખાતાં નથી."],
  hMW4: ["The best reason: {r}.", "सबसे अच्छा कारण: {r}।", "શ્રેષ્ઠ કારણ: {r}."],
  /* working (the answer card) */
  wHalf: ["Each box is half an hour.", "हर डिब्बा आधा घंटा है।", "દરેક ખાનું અડધો કલાક છે."],
  wGrey: ["Grey boxes: {n}, at {a} and {b}.", "धूसर डिब्बे: {n}, {a} और {b} पर।", "રાખોડી ખાનાં: {n}, {a} અને {b} એ."],
  wTravelH: ["{n} boxes × 30 minutes = {h}.", "{n} डिब्बे × 30 मिनट = {h}।", "{n} ખાનાં × 30 મિનિટ = {h}."],
  wMost1: ["{a} fills {n} boxes.", "{a} के {n} डिब्बे हैं।", "{a} નાં {n} ખાનાં છે."],
  wDiv: ["{n} boxes ÷ 2 = {h}.", "{n} डिब्बे ÷ 2 = {h}।", "{n} ખાનાં ÷ 2 = {h}."],
  wLunch1: ["Lunch is the green box between two orange stretches.", "भोजन दो नारंगी हिस्सों के बीच का हरा डिब्बा है।", "ભોજન બે નારંગી ભાગની વચ્ચેનું લીલું ખાનું છે."],
  wLunch2: ["The pm row starts at 12 pm; each box is half an hour.", "pm पंक्ति 12 pm से शुरू होती है; हर डिब्बा आधा घंटा है।", "pm હરોળ 12 pm થી શરૂ થાય છે; દરેક ખાનું અડધો કલાક છે."],
  wLunch3: ["So the lunch box runs from {a} to {b}.", "इसलिए भोजन का डिब्बा {a} से {b} तक है।", "તેથી ભોજનનું ખાનું {a} થી {b} સુધી છે."],
  wPaint: ["{a}: {t} = {n} boxes.", "{a}: {t} = {n} डिब्बे।", "{a}: {t} = {n} ખાનાં."],
  wFix1: ["Classes start at {a}: paint orange from there.", "कक्षा {a} पर शुरू होती है: वहाँ से नारंगी रंगो।", "વર્ગ {a} એ શરૂ થાય છે: ત્યાંથી નારંગી રંગો."],
  wFix2: ["Lunch is at {b}: paint that box green.", "भोजन {b} पर है: उस डिब्बे को हरा रंगो।", "ભોજન {b} એ છે: તે ખાનું લીલું રંગો."],
  wFix3: ["Paint over a box to change its colour.", "रंग बदलने के लिए डिब्बे पर दोबारा रंगो।", "રંગ બદલવા ખાના પર ફરી રંગો."],
  wOwn1: ["Sleeping: {s} = {n} boxes.", "नींद: {s} = {n} डिब्बे।", "ઊંઘ: {s} = {n} ખાનાં."],
  wOwn2: ["Classes and study: {c} = {m} boxes.", "कक्षा और पढ़ाई: {c} = {m} डिब्बे।", "વર્ગ અને અભ્યાસ: {c} = {m} ખાનાં."],
  wOwn3: ["Boxes ÷ 2 = hours.", "डिब्बे ÷ 2 = घंटे।", "ખાનાં ÷ 2 = કલાક."],
  wMovie1: ["Yellow boxes: strip 1 has {a}, strip 2 {b}, strip 3 {c}.", "पीले डिब्बे: पट्टी 1 में {a}, पट्टी 2 में {b}, पट्टी 3 में {c}।", "પીળાં ખાનાં: પટ્ટી 1 માં {a}, પટ્ટી 2 માં {b}, પટ્ટી 3 માં {c}."],
  wMovie2: ["Longest yellow stretch: {h} (strips {s}).", "सबसे लंबा पीला हिस्सा: {h} (पट्टियाँ {s})।", "સૌથી લાંબો પીળો ભાગ: {h} (પટ્ટીઓ {s})."],
  wMovie3: ["A long movie shows as a long unbroken yellow stretch.", "लंबी फ़िल्म लंबे, लगातार पीले हिस्से जैसी दिखती है।", "લાંબી ફિલ્મ લાંબા, સળંગ પીળા ભાગ જેવી દેખાય છે."]
});

/* ---------------------------------------------------------------- the data (data/chart_data.json -> "strips", read cell by cell from the textbook; box k covers k/2 h to (k+1)/2 h from midnight) */
var DATA = {
  1: "SSSSSSSSSSSSSPPPFFECCCCCCETCCCCCCTSFFECCCSSSSSSS",
  2: "SSSSSSSSSSSSSSPPETFFFFFFFECFFFFFFTCCCEFCCSSSSSSS",
  3: "SSSSSSSSSSSSSSPPETFFFFFFFCTESSCCCCCCCTEFCCCSSSSS"
};
/* S sleeping, E eating, F friends / hobbies / media / family, C classes / study / homework, P showering / getting dressed / exercise, T travelling */
var ORDER = ["S", "E", "F", "C", "P", "T"];
var CATS = {
  S: { col: "#A9DEF2", ink: "#1D2330", pat: "" }, E: { col: "#5DBB7E", ink: "#1D2330", pat: "dots" }, F: { col: "#F7EE7D", ink: "#1D2330", pat: "vert" },
  C: { col: "#F58D63", ink: "#1D2330", pat: "diag" }, P: { col: "#B18FCF", ink: "#1D2330", pat: "cross" }, T: { col: "#6F7378", ink: "#FFFFFF", pat: "horiz" }
};
var ST = { 1: DATA[1].split(""), 2: DATA[2].split(""), 3: DATA[3].split("") }, A1 = ST[1];
function cnt(cells, k) { var n = 0, i; for (i = 0; i < cells.length; i++) if (cells[i] === k) n++; return n; }
function idxOf(cells, k) { var o = [], i; for (i = 0; i < cells.length; i++) if (cells[i] === k) o.push(i); return o; }
function longest(cells, k) { var best = 0, at = 0, cur = 0, i; for (i = 0; i < cells.length; i++) { if (cells[i] === k) { cur++; if (cur > best) { best = cur; at = i - cur + 1; } } else cur = 0; } return { n: best, a: at }; }
function runsOf(cells) { var out = [], i = 0, j; while (i < cells.length) { if (!cells[i]) { i++; continue; } j = i; while (j < cells.length && cells[j] === cells[i]) j++; out.push({ k: cells[i], a: i, n: j - i }); i = j; } return out; }
function blank() { var o = [], i; for (i = 0; i < 48; i++) o.push(""); return o; }
function cs(cells) { return cells.map(function (c) { return c || "."; }).join(""); }
function fm(v) { return String(+(+v).toFixed(2)); }
function rot(list, k) { var n = list.length; k = ((k % n) + n) % n; return list.slice(k).concat(list.slice(0, k)); }
function diffs(cells, target) { var o = [], i; for (i = 0; i < 48; i++) if ((cells[i] || "") !== (target[i] || "")) o.push(i); return o; }
function numAsc(a, b) { return a - b; }

/* facts every round is built from, all computed from the strips above */
var TR = idxOf(A1, "T");                                  /* the travelling boxes of strip 1 */
var FIRSTC = A1.indexOf("C");                             /* classes begin */
var LUNCH = A1.indexOf("E", FIRSTC);                      /* the first eating box after classes begin = the school lunch */
var PAINT = A1.map(function (c, i) { return i < A1.indexOf("F") ? c : ""; });    /* the morning: everything before the first friends box */
var FIXSTART = A1.slice(); FIXSTART[FIRSTC] = "F"; FIXSTART[FIRSTC + 1] = "F"; FIXSTART[LUNCH] = "C";   /* strip 1 with two mistakes put in */
var SLEEP_H = 9, CLASS_H = 7;                             /* the textbook: people sleep about 7-9 hours; Manoj's school day (9:30 am - 4:30 pm) is 7 hours */
var OWN = (function () { var c = blank(), i, a = 14, b = SLEEP_H * 2 - a; for (i = 0; i < a; i++) c[i] = "S"; for (i = 0; i < b; i++) c[47 - i] = "S"; for (i = 0; i < CLASS_H * 2; i++) c[18 + i] = "C"; return c; })();
var MOVIE_BOXES = 6;                                      /* "a long movie": at least 3 hours of yellow in one stretch (a rule of thumb stated on screen, not a hidden key) */
var TOPS = ORDER.map(function (k) { return { k: k, n: cnt(A1, k) }; }).sort(function (a, b) { return b.n - a.n; });
var FITS = [1, 2, 3].filter(function (s) { return longest(ST[s], "F").n >= MOVIE_BOXES; });
var MOSTF = [1, 2, 3].slice().sort(function (a, b) { return cnt(ST[b], "F") - cnt(ST[a], "F"); })[0];   /* the strip with the most friends / hobbies boxes */
var BEST = [1, 2, 3].slice().sort(function (a, b) { var la = longest(ST[a], "F").n, lb = longest(ST[b], "F").n; return lb - la || cnt(ST[b], "F") - cnt(ST[a], "F"); })[0];

var RR = [
  { k: "travel", steps: ["act", "pickH"] },
  { k: "most", steps: ["pickM", "pickS"] },
  { k: "lunch", steps: ["act", "pickT"] },
  { k: "paint", steps: ["act"] },
  { k: "fix", steps: ["act"] },
  { k: "own", steps: ["act"] },
  { k: "movie", steps: ["pickF", "act", "pickW"] }
];
function isPaintRound(r) { return r.k === "paint" || r.k === "fix" || r.k === "own"; }
function targetOf(r) { return r.k === "paint" ? PAINT : r.k === "fix" ? A1 : OWN; }

/* ---------------------------------------------------------------- words built from the data */
function tm(h) {   /* hours since midnight (a multiple of 0.5) -> "6:30 am" / "सुबह 6:30" / "સવારે 6:30" */
  var hh = Math.floor(h + 1e-9), mm = Math.round((h - hh) * 60), h12 = hh % 12 || 12, t = h12 + (mm ? ":" + (mm < 10 ? "0" + mm : mm) : "");
  if (lang === "en") return t + (hh % 24 < 12 ? " am" : " pm");
  var hr = hh % 24;
  return tr(hr < 4 ? "tNight" : hr < 12 ? "tMorn" : hr < 16 ? "tNoon" : hr < 20 ? "tEve" : "tNight") + " " + t;
}
function span(a, n) { return tm(a / 2) + " – " + tm((a + n) / 2); }
function cap(s) { return lang === "en" ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
function nm(k) { return tr("n" + k); }
function shortNm(k) { return tr("s" + k); }
function hrs(h) { return h === 0.5 ? tr("min30") : h === 1 ? tr("hr1") : tr("hrN", { h: fm(h) }); }
function hShort(h) { return tr("hShort", { h: fm(h) }); }
function joinAnd(list) { return list.length < 2 ? list.join("") : list.slice(0, -1).join(", ") + " " + tr("and") + " " + list[list.length - 1]; }
function spans(cells, k) { return joinAnd(runsOf(cells).filter(function (r) { return r.k === k; }).map(function (r) { return span(r.a, r.n); })); }
function hourDistractors(n) {
  var ans = n / 2, c = [n, Math.floor(n / 2), n / 2 + 1, n / 4, n / 2 - 1], out = [], i;
  for (i = 0; i < c.length && out.length < 2; i++) if (c[i] > 0 && c[i] <= 24 && (c[i] * 2) % 1 === 0 && c[i] !== ans && out.indexOf(c[i]) < 0) out.push(c[i]);
  return out;
}
function claim(key, s) {
  if (key === "yel") return longest(ST[s], "F").n >= MOVIE_BOXES;
  if (key === "sleep") { var mine = cnt(ST[s], "S"); return [1, 2, 3].every(function (o) { return o === s || mine > cnt(ST[o], "S"); }); }
  return cnt(ST[s], "T") === 0;   /* "travel": no travelling boxes */
}
function claimBoxes(key, s) {   /* the boxes that are the evidence for or against a reason: { strip: [indices] } */
  var m = {};
  if (key === "yel") { var L = longest(ST[s], "F"), o = [], i; for (i = 0; i < L.n; i++) o.push(L.a + i); m[s] = o; }
  else if (key === "sleep") [1, 2, 3].forEach(function (x) { m[x] = idxOf(ST[x], "S"); });
  else m[s] = idxOf(ST[s], "T");
  return m;
}

/* what a pick step offers: items (text + the data it stands for) and the position of the right one (the right one moves from step to step) */
function pickSpec(r, id) {
  var w = S.w, base, ansKey, items, shift = S.i + S.si;
  if (id === "pickH") { base = [n2(TR.length / 2)].concat(hourDistractors(TR.length).map(n2)); }
  else if (id === "pickS") { base = [n2(TOPS[0].n / 2)].concat(hourDistractors(TOPS[0].n).map(n2)); }
  else if (id === "pickM") { base = TOPS.slice(0, 3).map(function (o) { return { t: cap(nm(o.k)), cat: o.k }; }); }
  else if (id === "pickT") { base = [LUNCH / 2, (LUNCH - 1) / 2, (LUNCH + 1) / 2].map(function (h) { return { t: tm(h), v: h }; }); }
  else if (id === "pickF") { base = [1, 2, 3].sort(function (a, b) { return cnt(ST[b], "F") - cnt(ST[a], "F"); }).map(function (s) { return { t: tr("strip", { n: s }), s: s }; }); }
  else { var sx = w.strip || BEST, keys = ["yel", "sleep", "travel"], good = keys.filter(function (k) { return claim(k, sx); }), bad = keys.filter(function (k) { return !claim(k, sx); });
    base = good.slice(0, 1).concat(bad).map(function (k) { return { t: tr({ yel: "oYel", sleep: "oSleep", travel: "oTravel" }[k]), key: k }; }); }
  items = rot(base, shift);
  return { items: items, ans: items.indexOf(base[0]) };
}
function n2(h) { return { t: hrs(h), v: h }; }
function chosenItem(r, id) {
  var sp = pickSpec(r, id), i = S.closed ? sp.ans : (typeof S.chosen === "number" ? S.chosen : -1);
  return i >= 0 ? sp.items[i] : null;
}

/* ---------------------------------------------------------------- doing things on the board */
function pushHist(w) { w.hist.push(w.cells.slice()); if (w.hist.length > 40) w.hist.shift(); }
function recount(w) { w.changed = cs(w.cells) !== w.init; }
function notePaint(w, a, n) {
  if (S.pill.kind === "hint") return;
  say(tr("paintNote", { n: cap(nm(w.cat)), t: span(a, n), h: hShort(cnt(w.cells, w.cat) / 2) }));
}
function paintTap(i) {
  var w = S.w; if (!w.cat) { softMiss(tr("pickCat")); return; }
  pushHist(w);
  if (w.cells[i] === w.cat) { w.cells[i] = ""; sfx.fold(); if (S.pill.kind !== "hint") say(tr("rubNote", { t: span(i, 1) })); }
  else { w.cells[i] = w.cat; sfx.tick(); notePaint(w, i, 1); }
  recount(w);
}
function boxNote(w, i) { if (S.pill.kind !== "hint") say(tr("boxNote", { t: span(i, 1), n: w.cells[i] ? nm(w.cells[i]) : tr("empty") })); }
function togBox(i) { var w = S.w, p = w.sel.indexOf(i); if (p >= 0) w.sel.splice(p, 1); else w.sel.push(i); sfx.tick(); boxNote(w, i); }
function oneBox(i) { var w = S.w; w.sel = (w.sel.length === 1 && w.sel[0] === i) ? [] : [i]; sfx.tick(); boxNote(w, i); }
function pickCat(k) { var w = S.w; w.cat = k; sfx.tick(); if (S.pill.kind !== "hint") say(tr("selCat", { c: tr("c" + k), n: nm(k) })); }
function undo() { var w = S.w, h = w.hist.pop(); if (!h) return; w.cells = h; recount(w); sfx.tick(); }
function resetAll() { var w = S.w; pushHist(w); w.cells = w.init.split("").map(function (c) { return c === "." ? "" : c; }); recount(w); sfx.fold(); }
var LAY = { x0: 46, cw: 57, y0: 116, rowH: 98, bh: 56 };
function idxAt(pt) {
  var col = Math.max(0, Math.min(23, Math.floor((pt.x - LAY.x0) / LAY.cw))), row = pt.y < LAY.y0 + (LAY.bh + LAY.rowH) / 2 ? 0 : 1;
  return row * 24 + col;
}

/* ---------------------------------------------------------------- drawing helpers */
function patDefs(sd) {
  ORDER.forEach(function (k) {
    var c = CATS[k]; if (!c.pat) return;
    var ink = c.ink === "#FFFFFF" ? "rgba(255,255,255,.42)" : "rgba(29,35,48,.30)", p = el("pattern", { id: "pt_" + k, patternUnits: "userSpaceOnUse", width: 10, height: 10 }, sd), st = { stroke: ink, "stroke-width": 2 };
    if (c.pat === "dots") el("circle", { cx: 5, cy: 5, r: 2, fill: ink }, p);
    else if (c.pat === "vert") el("line", { x1: 5, x2: 5, y1: 0, y2: 10, stroke: ink, "stroke-width": 2 }, p);
    else if (c.pat === "horiz") el("line", { x1: 0, x2: 10, y1: 5, y2: 5, stroke: ink, "stroke-width": 2 }, p);
    else if (c.pat === "diag") el("path", { d: "M0 10 L10 0 M-1 1 L1 -1 M9 11 L11 9", fill: "none", stroke: st.stroke, "stroke-width": 2 }, p);
    else el("path", { d: "M0 0 L10 10 M10 0 L0 10", fill: "none", stroke: st.stroke, "stroke-width": 1.6 }, p);
  });
}
function boxCell(g, k, x, y, w, h, letter) {
  if (!k) { el("rect", { x: x + 1, y: y + 1, width: w - 2, height: h - 2, rx: 6, fill: "#fff", stroke: C.hair, "stroke-width": 2 }, g); return; }
  var c = CATS[k];
  el("rect", { x: x + 1, y: y + 1, width: w - 2, height: h - 2, rx: 6, fill: c.col, stroke: "#fff", "stroke-width": 2 }, g);
  if (c.pat) el("rect", { x: x + 1, y: y + 1, width: w - 2, height: h - 2, rx: 6, fill: "url(#pt_" + k + ")", "pointer-events": "none" }, g);
  if (letter) txt(g, k, x + w / 2, y + h / 2 + T.tick * 0.35, { size: "tick", anchor: "middle", fill: c.ink });
}
function swatch(g, k, x, y, s) {
  var c = CATS[k];
  el("rect", { x: x, y: y, width: s, height: s, rx: 9, fill: c.col, stroke: "#fff", "stroke-width": 2 }, g);
  if (c.pat) el("rect", { x: x, y: y, width: s, height: s, rx: 9, fill: "url(#pt_" + k + ")" }, g);
  txt(g, k, x + s / 2, y + s / 2 + T.tick * 0.35, { size: "tick", anchor: "middle", fill: c.ink });
}
function chipBox(g, x, y, w, h, it) {
  el("rect", { x: x, y: y, width: w, height: h, rx: h / 2, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  var tx = x + 24, mw = w - 48;
  if (it.k) { swatch(g, it.k, x + 12, y + (h - 44) / 2, 44); tx = x + 68; mw = w - 68 - 22; }
  txt(g, it.t, tx, y + h / 2 + T.label * 0.35, { size: "label", fill: C.ink, maxw: mw, sizes: ["label", "micro", "tick"] });
}
function topRow(g, bw, y, items, pic) {   /* a picture (when there is one) and one or more chips: the strip's caption or the plan to paint */
  var x = 40, n = items.length, gap = 12, cw;
  if (pic && IMG[pic]) { picture(g, pic, 46, y + 4, 56, 56, { r: 28 }); x = 124; }
  cw = (bw - 40 - x - gap * (n - 1)) / n;
  items.forEach(function (it, i) { chipBox(g, x + i * (cw + gap), y, cw, 64, it); });
}
function legend(g, bw, y, hk) {
  var cw = (bw - 80) / 3;
  ORDER.forEach(function (k, i) {
    var x = 40 + (i % 3) * cw, yy = y + Math.floor(i / 3) * 44, lg = grp(g, hk && hk !== k ? { opacity: 0.45 } : {});
    swatch(lg, k, x, yy, 38);
    txt(lg, cap(nm(k)), x + 50, yy + 29, { size: "label", fill: C.ink, maxw: cw - 62, sizes: ["label", "micro", "tick"], weight: hk === k ? BOLD : REG });
  });
}
function bigStrip(g, bw, y0, cells, o) {   /* the 48 boxes as two rows of 24: the top row is am, the bottom row is pm */
  var pad = 46, cw = (bw - 2 * pad) / 24, bhh = 56, band = 34, gap = 8, rowH = bhh + band + gap, step = cw * 2 >= 100 ? 1 : 2, row, col, b;
  LAY = { x0: pad, cw: cw, y0: y0, rowH: rowH, bh: bhh };
  var sg = grp(g, o.drag ? { "data-drag": "strip" } : {});
  for (row = 0; row < 2; row++) {
    var ry = y0 + row * rowH;
    for (col = 0; col < 24; col++) {
      var i = row * 24 + col, x = pad + col * cw, dim = o.hl && o.hl.indexOf(i) < 0, lit = o.hl && !dim;
      var cg = grp(sg, dim ? { opacity: 0.3 } : {});
      boxCell(cg, cells[i], x, ry, cw, bhh, true);
      if (lit) el("rect", { x: x + 2, y: ry + 2, width: cw - 4, height: bhh - 4, rx: 5, fill: "none", stroke: C.ink, "stroke-width": 4, "pointer-events": "none" }, cg);
      if (o.ans && o.ans.indexOf(i) >= 0) el("rect", { x: x + 2, y: ry + 2, width: cw - 4, height: bhh - 4, rx: 5, fill: "none", stroke: C.good, "stroke-width": 6, "pointer-events": "none" }, cg);
      if (o.sel && o.sel.indexOf(i) >= 0) el("rect", { x: x + 4, y: ry + 4, width: cw - 8, height: bhh - 8, rx: 4, fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "9 6", "pointer-events": "none" }, cg);
      if (o.tap) mkTap(cg, "box:" + i, "box " + i, (function (k2) { return A(function () { o.tap(k2); }); })(i), false);
    }
    for (b = 0; b <= 12; b++) {
      var tx = pad + b * 2 * cw, hh = row * 12 + b;
      el("line", { x1: tx, x2: tx, y1: ry + bhh, y2: ry + bhh + 9, stroke: C.inkSoft, "stroke-width": 2 }, g);
      if (b % step) continue;
      var ends = b === 0 || b === 12, lab = ends ? (hh % 12 || 12) + " " + (hh % 24 < 12 ? "am" : "pm") : String(hh % 12 || 12);
      txt(g, lab, tx, ry + bhh + 28, { size: "tick", weight: REG, anchor: b === 0 ? "start" : b === 12 ? "end" : "middle", fill: C.inkSoft });
    }
  }
}
function bars(g, bw, y0, o) {   /* the three strips side by side for comparing: one bar of 48 boxes each */
  var lx = 40, labW = 132, x0 = lx + labW + 8, x1 = bw - 46, cw = (x1 - x0) / 48, bhh = 64, gap = 12, s, i;
  for (s = 1; s <= 3; s++) {
    var y = y0 + (s - 1) * (bhh + gap), cells = ST[s], hs = o.hl ? o.hl[s] : null, picked = o.sel === s;
    var sg = grp(g, {});
    if (picked) el("rect", { x: lx - 8, y: y - 8, width: x1 - lx + 16, height: bhh + 16, rx: 16, fill: "#EEEDFE", stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "12 8" }, sg);
    txt(sg, tr("strip", { n: s }), lx + 4, y + bhh / 2 + T.label * 0.35, { size: "label", fill: picked ? C.purple : C.ink, maxw: labW - 8, sizes: ["label", "micro", "tick"] });
    for (i = 0; i < 48; i++) {
      var x = x0 + i * cw, off = o.hl && !(hs && hs.indexOf(i) >= 0), cg = grp(sg, off ? { opacity: 0.3 } : {});
      boxCell(cg, cells[i], x, y, cw, bhh, false);
      if (o.hl && !off) el("rect", { x: x + 1, y: y + 1, width: cw - 2, height: bhh - 2, rx: 4, fill: "none", stroke: C.ink, "stroke-width": 3.5, "pointer-events": "none" }, cg);
    }
    runsOf(cells).forEach(function (rn) { if (rn.n * cw >= 28) txt(sg, rn.k, x0 + (rn.a + rn.n / 2) * cw, y + bhh / 2 + T.tick * 0.35, { size: "tick", anchor: "middle", fill: CATS[rn.k].ink }); });
    if (o.tap) { el("rect", { x: lx - 8, y: y - 8, width: x1 - lx + 16, height: bhh + 16, fill: "transparent" }, sg); mkTap(sg, "bar:" + s, tr("strip", { n: s }), (function (k2) { return A(function () { o.tap(k2); }); })(s), false); }
  }
  var ay = y0 + 3 * bhh + 2 * gap;
  for (i = 0; i <= 8; i++) {
    var tx = x0 + i * (x1 - x0) / 8, h24 = i * 3;
    el("line", { x1: tx, x2: tx, y1: ay + 6, y2: ay + 15, stroke: C.inkSoft, "stroke-width": 2 }, g);
    txt(g, i === 0 || i === 8 ? "12 am" : i === 4 ? "12 pm" : String(h24 % 12 || 12), tx, ay + 40, { size: "tick", weight: REG, anchor: i === 0 ? "start" : i === 8 ? "end" : "middle", fill: C.inkSoft });
  }
}
function palette(g, bw, bh, w, off) {
  var y = bh - 142, pw = (bw - 80 - 260 - 70) / 6, ux;
  ORDER.forEach(function (k, i) {
    var x = 40 + i * (pw + 10), c = CATS[k], sel = w.cat === k, bg = grp(g, { class: off ? "off" : "btn" });
    el("rect", { class: "face", x: x, y: y, width: pw, height: 104, rx: 26, fill: c.col, stroke: sel ? C.ink : "#fff", "stroke-width": sel ? 7 : 3 }, bg);
    txt(bg, cap(shortNm(k)), x + pw / 2, y + 40, { size: "label", anchor: "middle", fill: c.ink, maxw: pw - 24, sizes: ["label", "micro", "tick"] });
    el("rect", { x: x + 12, y: y + 56, width: pw - 24, height: 36, rx: 18, fill: "#fff", "pointer-events": "none" }, bg);
    txt(bg, k + " · " + hShort(cnt(w.cells, k) / 2), x + pw / 2, y + 82, { size: "tick", anchor: "middle", fill: C.ink, maxw: pw - 40, sizes: ["tick"] });
    if (sel) tickMark(bg, x + pw - 26, y + 22, 13, c.ink);
    mkTap(bg, "cat:" + k, k, A(function () { pickCat(k); }), off);
  });
  ux = 40 + 6 * (pw + 10);
  bbtn(g, "undo", "undo", ux, y, 130, 104, tr("undo"), undo, { kind: "ghost", size: "label", disabled: off || !w.hist.length });
  bbtn(g, "reset", "reset", ux + 140, y, 130, 104, tr("reset"), resetAll, { kind: "ghost", size: "label", disabled: off || !w.changed });
}
function centred(bh, groupH) { return Math.max(0, Math.round((bh - 80 - groupH) / 2)); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var cells = r.k === "movie" ? [] : r.k === "fix" ? FIXSTART.slice() : isPaintRound(r) ? blank() : A1.slice();
    return { cells: cells, init: cs(cells), cat: "", sel: [], strip: 0, hist: [], changed: false, dfrom: -1, dbase: null, dwarn: false };
  },
  task: function (r, id, w) {
    if (id === "pickH") return tr("tTravelH");
    if (id === "pickM") return tr("tMostP");
    if (id === "pickS") return tr("tMostH", { a: nm(TOPS[0].k) });
    if (id === "pickT") return tr("tLunchT");
    if (id === "pickF") return tr("tMostF");
    if (id === "pickW") return tr("tMovieW", { s: w.strip || BEST });
    if (r.k === "travel") return tr("tTravel");
    if (r.k === "lunch") return tr("tLunch");
    if (r.k === "paint") return tr("tPaint");
    if (r.k === "fix") return tr("tFix", { a: tm(FIRSTC / 2), b: tm(LUNCH / 2) });
    if (r.k === "own") return tr("tOwn", { s: hrs(SLEEP_H), c: hrs(CLASS_H) });
    return tr("tMovie");
  },
  say: function (r, id) {
    if (id === "pickF") return tr("sMovie");
    if (id === "pickW") return tr("sWhy");
    if (isPick(id)) return tr("sPick");
    return tr({ travel: "sTravel", lunch: "sLunch", paint: "sPaint", fix: "sFix", own: "sOwn", movie: "sMovie" }[r.k]);
  },
  ready: function (r, id, w) {
    if (r.k === "travel" || r.k === "lunch") return w.sel.length > 0;
    if (r.k === "movie") return w.strip > 0;
    return w.changed;
  },
  judge: function (r, id, w) {
    var d, t;
    if (r.k === "travel") {
      var extra = w.sel.filter(function (i) { return A1[i] !== "T"; }).sort(numAsc), miss = TR.filter(function (i) { return w.sel.indexOf(i) < 0; });
      return extra.length || miss.length ? { extra: extra.length ? extra[0] : -1, miss: miss.length } : null;
    }
    if (r.k === "lunch") {
      if (w.sel.length !== 1) return { kind: "many" };
      if (w.sel[0] === LUNCH) return null;
      return { kind: A1[w.sel[0]] !== "E" ? "notE" : w.sel[0] < LUNCH ? "early" : "late" };
    }
    if (r.k === "paint" || r.k === "fix") { t = targetOf(r); d = diffs(w.cells, t); return d.length ? { i: d[0], want: t[d[0]], have: w.cells[d[0]] } : null; }
    if (r.k === "own") {
      var s = cnt(w.cells, "S"), c = cnt(w.cells, "C");
      return s === SLEEP_H * 2 && c === CLASS_H * 2 ? null : { s: s / 2, c: c / 2, bad: s !== SLEEP_H * 2 ? "S" : "C" };
    }
    var L = longest(ST[w.strip], "F").n;
    return L >= MOVIE_BOXES ? null : { s: w.strip, h: L / 2 };
  },
  reveal: function (r, id, w) {
    if (r.k === "travel") w.sel = TR.slice();
    else if (r.k === "lunch") w.sel = [LUNCH];
    else if (isPaintRound(r)) w.cells = targetOf(r).slice();
    else if (r.k === "movie") w.strip = BEST;
    w.changed = true;
  },
  pick: function (r, id) { var sp = pickSpec(r, id); return { opts: sp.items.map(function (o) { return o.t; }), ans: sp.items[sp.ans].t }; },
  truth: function (r) {
    if (r.k === "travel") return hrs(TR.length / 2);
    if (r.k === "most") return cap(nm(TOPS[0].k)) + ": " + hrs(TOPS[0].n / 2);
    if (r.k === "lunch") return span(LUNCH, 1);
    if (r.k === "paint") return runsOf(PAINT).map(function (rn) { return nm(rn.k) + " " + span(rn.a, rn.n); }).join("; ");
    if (r.k === "fix") return cap(nm("C")) + " " + tm(FIRSTC / 2) + "; " + nm("E") + " " + tm(LUNCH / 2);
    if (r.k === "own") return hrs(SLEEP_H) + " / " + hrs(CLASS_H);
    return FITS.map(function (s) { return tr("strip", { n: s }); }).join(", ") + " (" + hrs(longest(ST[BEST], "F").n / 2) + ")";
  },
  msg: function (r, id, kind, j) {
    var w = S.w, p, sp, it, pre = kind === "right" ? "r" : kind === "miss" ? "m" : "a";
    if (id === "pickH") { p = { n: TR.length, h: hrs(TR.length / 2) }; return tr(kind === "right" ? "rTravelH" : kind === "miss" ? "mTravelH" : "aTravelH", p); }
    if (id === "pickM") return tr(pre + "Most", { a: cap(nm(TOPS[0].k)), n: TOPS[0].n });
    if (id === "pickS") return tr(pre + "MostH", { n: TOPS[0].n, h: hrs(TOPS[0].n / 2) });
    if (id === "pickT") return tr(pre + "LunchT", { a: tm(LUNCH / 2), b: tm((LUNCH + 1) / 2) });
    if (id === "pickF") return tr(pre + "MoreF", { s: MOSTF, n: cnt(ST[MOSTF], "F") });
    if (id === "pickW") return tr(pre + "Why");
    if (r.k === "travel") {
      if (kind === "miss") return j.extra >= 0 ? tr("mNotGrey", { t: tm(j.extra / 2) }) : tr("mMoreGrey");
      return tr(kind === "right" ? "rTravel" : "aTravel", { a: tm(TR[0] / 2), b: tm(TR[1] / 2) });
    }
    if (r.k === "lunch") {
      if (kind === "miss") return tr({ many: "mMany", notE: "mNotGreen", early: "mEarly", late: "mLate" }[j.kind]);
      return tr(kind === "right" ? "rLunch" : "aLunch", { t: tm(LUNCH / 2) });
    }
    if (r.k === "paint" || r.k === "fix") {
      if (kind === "right") return tr(r.k === "paint" ? "rPaint" : "rFix");
      if (kind === "ans") return r.k === "paint" ? tr("aPaint") : tr("aFix", { a: tm(FIRSTC / 2), b: tm(LUNCH / 2) });
      return tr(!j.have ? "mEmptyBox" : !j.want ? "mExtraBox" : "mWrongBox", { t: tm(j.i / 2) });
    }
    if (r.k === "own") {
      if (kind === "right") return tr("rOwn", { s: hrs(SLEEP_H), c: hrs(CLASS_H) });
      if (kind === "ans") return tr("aOwn");
      return j.bad === "S" ? tr("mOwnS", { n: hrs(j.s), t: hrs(SLEEP_H) }) : tr("mOwnC", { n: hrs(j.c), t: hrs(CLASS_H) });
    }
    var h = hrs(longest(ST[kind === "ans" ? BEST : w.strip], "F").n / 2);
    if (kind === "miss") return tr("mMovie", { s: j.s, h: hrs(j.h) });
    return kind === "right" ? tr("rMovie", { s: w.strip, h: h }) : tr("aMovie", { s: joinAnd(FITS.map(String)), h: h });
  },
  hints: function (r, id, w) {
    var p, runs, ks, sp;
    if (id === "pickH") { p = { n: TR.length, h: hrs(TR.length / 2) }; return [tr("hHalf"), tr("hTH2", p), tr("hTH3"), tr("hDiv", p)]; }
    if (id === "pickM") { p = { a: cap(nm(TOPS[0].k)), b: nm(TOPS[1].k), n: TOPS[0].n, m: TOPS[1].n }; return [tr("hMP1"), tr("hMP2"), tr("hMP3", p), tr("hMP4", p)]; }
    if (id === "pickS") { p = { a: cap(nm(TOPS[0].k)), n: TOPS[0].n, h: hrs(TOPS[0].n / 2) }; return [tr("hHalf"), tr("hTwo"), tr("hMS3", p), tr("hDiv", p)]; }
    if (id === "pickT") { p = { k: LUNCH - 24, a: tm(LUNCH / 2) }; return [tr("hLT1"), tr("hLT2"), tr("hLT3", p), tr("hLT4", p)]; }
    if (id === "pickF") { p = { a: cnt(ST[1], "F"), b: cnt(ST[2], "F"), c: cnt(ST[3], "F"), s: MOSTF, n: cnt(ST[MOSTF], "F") }; return [tr("hMF1"), tr("hMF2"), tr("hMF3", p), tr("hMF4", p)]; }
    if (id === "pickW") { sp = pickSpec(r, id); return [tr("hMW1"), tr("hMW2"), tr("hMW3"), tr("hMW4", { r: sp.items[sp.ans].t.toLowerCase() })]; }
    if (r.k === "travel") { p = { a: tm(TR[0] / 2), b: tm(TR[1] / 2) }; return [tr("hTA1"), tr("hTA2"), tr("hTA3"), tr("hTA4", p)]; }
    if (r.k === "lunch") { p = { n: cnt(A1, "E"), t: tm(LUNCH / 2) }; return [tr("hLA1", p), tr("hLA2"), tr("hLA3"), tr("hLA4", p)]; }
    if (r.k === "paint") {
      runs = runsOf(PAINT); p = { a: nm(runs[0].k), b: nm(runs[1].k), n1: runs[0].n, n2: runs[1].n };
      return [tr("hPA1"), tr("hPA2"), tr("hPA3", p), tr("hPA4", p)];
    }
    if (r.k === "fix") {
      ks = diffs(FIXSTART, A1); p = { a: tm(ks[0] / 2), b: tm(ks[1] / 2), c: tm(ks[2] / 2) };
      return [tr("hFA1"), tr("hFA2"), tr("hFA3", { a: tm(FIRSTC / 2), b: tm(LUNCH / 2) }), tr("hFA4", p)];
    }
    if (r.k === "own") { p = { s: hrs(SLEEP_H), n: SLEEP_H * 2, a: spans(OWN, "S"), b: spans(OWN, "C") }; return [tr("hOA1"), tr("hOA2", p), tr("hOA3", p), tr("hOA4", p)]; }
    return [tr("hMA1"), tr("hMA2"), tr("hMA3"), tr("hMA4", { s: joinAnd(FITS.map(String)), h: hrs(longest(ST[BEST], "F").n / 2) })];
  },
  working: function (r) {
    var p, runs, ks;
    if (r.k === "travel") return [tr("wGrey", { n: TR.length, a: tm(TR[0] / 2), b: tm(TR[1] / 2) }), tr("wHalf"), tr("wTravelH", { n: TR.length, h: hrs(TR.length / 2) })];
    if (r.k === "most") return [tr("wMost1", { a: cap(nm(TOPS[0].k)), n: TOPS[0].n }), tr("wHalf"), tr("wDiv", { n: TOPS[0].n, h: hrs(TOPS[0].n / 2) })];
    if (r.k === "lunch") return [tr("wLunch1"), tr("wLunch2"), tr("wLunch3", { a: tm(LUNCH / 2), b: tm((LUNCH + 1) / 2) })];
    if (r.k === "paint") { runs = runsOf(PAINT); return [tr("wPaint", { a: cap(nm(runs[0].k)), t: span(runs[0].a, runs[0].n), n: runs[0].n }), tr("wPaint", { a: cap(nm(runs[1].k)), t: span(runs[1].a, runs[1].n), n: runs[1].n }), tr("wHalf")]; }
    if (r.k === "fix") return [tr("wFix1", { a: tm(FIRSTC / 2) }), tr("wFix2", { b: tm(LUNCH / 2) }), tr("wFix3")];
    if (r.k === "own") return [tr("wOwn1", { s: hrs(SLEEP_H), n: SLEEP_H * 2 }), tr("wOwn2", { c: hrs(CLASS_H), m: CLASS_H * 2 }), tr("wOwn3")];
    return [tr("wMovie1", { a: cnt(ST[1], "F"), b: cnt(ST[2], "F"), c: cnt(ST[3], "F") }), tr("wMovie2", { h: hrs(longest(ST[BEST], "F").n / 2), s: joinAnd(FITS.map(String)) }), tr("wMovie3")];
  },
  checkKey: function () { return "check"; },
  snap: function (r, w) {
    var o = { round: r.k, strip: w.cells.length ? cs(w.cells) : "", selection: w.sel.slice(), chosenStrip: w.strip, colour: w.cat, hours: {} };
    if (w.cells.length) ORDER.forEach(function (k) { o.hours[k] = cnt(w.cells, k) / 2; });
    return o;
  },
  taps: function (r, id, w) {
    if (isPick(id)) return [];
    var t = [], tg, cur = "", i;
    if (r.k === "travel") return TR.map(function (i2) { return "box:" + i2; });
    if (r.k === "lunch") return ["box:" + LUNCH];
    if (r.k === "movie") return ["bar:" + BEST];
    tg = targetOf(r);
    for (i = 0; i < 48; i++) if ((w.cells[i] || "") !== (tg[i] || "")) { if (tg[i] !== cur) { cur = tg[i]; t.push("cat:" + cur); } t.push("box:" + i); }
    return t;
  },
  onDrag: function (id, phase, pt) {
    var r = roundOf(), w = S.w, i, a, b;
    if (id !== "strip" || !isPaintRound(r) || stepId() !== "act") return;
    if (phase === "start") { w.dfrom = idxAt(pt); w.dbase = null; w.dwarn = false; return; }
    if (!w.cat) { if (phase === "move" && !w.dwarn) { w.dwarn = true; softMiss(tr("pickCat")); } return; }
    if (phase === "move") {
      i = idxAt(pt); if (!w.dbase) { pushHist(w); w.dbase = w.cells.slice(); }
      a = Math.min(w.dfrom, i); b = Math.max(w.dfrom, i);
      w.cells = w.dbase.slice(); for (i = a; i <= b; i++) w.cells[i] = w.cat;
      recount(w); w.dlast = [a, b];
    } else if (phase === "end" && w.dbase) { w.dbase = null; sfx.tick(); if (w.dlast) notePaint(w, w.dlast[0], w.dlast[1] - w.dlast[0] + 1); }
  },
  hero: function (g, x, y, w, h) {   /* the intro example: the three strips side by side, drawn from the data (only while there is no Gemini picture) */
    if (IMG.hero) return;
    var bx = x + 30, bwid = w - 60, bhh = 54, gap = 24, y0 = y + (h - (3 * bhh + 2 * gap)) / 2, cw = bwid / 48, s, i;
    for (s = 1; s <= 3; s++) for (i = 0; i < 48; i++) el("rect", { x: bx + i * cw, y: y0 + (s - 1) * (bhh + gap), width: cw + 0.7, height: bhh, fill: CATS[ST[s][i]].col }, g);
  },
  draw: function (g, bw, bh, sd) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), closed = S.closed, it, y0, off, hl = null, sel = null, ans = null, tap = null, hk = null, hlm = null, sx;
    patDefs(sd);
    if (r.k === "movie") {
      off = centred(bh, 216 + 44 + 20 + 88);
      if (id === "pickF") { it = chosenItem(r, id); if (it) { hlm = {}; hlm[it.s] = idxOf(ST[it.s], "F"); } }
      else if (id === "pickW") { it = chosenItem(r, id); if (it) hlm = claimBoxes(it.key, w.strip || BEST); }
      else if (closed) { hlm = {}; FITS.forEach(function (s) { var L = longest(ST[s], "F"), o = [], i2; for (i2 = 0; i2 < L.n; i2++) o.push(L.a + i2); hlm[s] = o; }); }
      sx = id === "act" ? w.strip : pk && id === "pickW" ? (w.strip || BEST) : 0;
      bars(g, bw, 40 + off, { hl: hlm, sel: sx, tap: id === "act" && !closed ? function (s) { S.w.strip = S.w.strip === s ? 0 : s; sfx.tick(); if (S.pill.kind !== "hint" && S.w.strip) say(tr("stripPick", { s: s })); } : null });
      legend(g, bw, 40 + off + 216 + 44 + 20, null);
      return;
    }
    if (isPaintRound(r)) {
      y0 = 116 + Math.round(Math.max(0, bh - 464) * 0.3);
      var chips = r.k === "paint" ? runsOf(PAINT).map(function (rn) { return { k: rn.k, t: cap(shortNm(rn.k)) + "  " + span(rn.a, rn.n) }; })
        : r.k === "fix" ? [{ k: "C", t: cap(shortNm("C")) + "  " + tm(FIRSTC / 2) + " →" }, { k: "E", t: cap(shortNm("E")) + "  " + tm(LUNCH / 2) }]
        : [{ k: "S", t: cap(shortNm("S")) + "  " + hrs(SLEEP_H) }, { k: "C", t: cap(shortNm("C")) + "  " + hrs(CLASS_H) }];
      topRow(g, bw, 40, chips, "pencils");
      bigStrip(g, bw, y0, w.cells, { drag: !closed, tap: closed ? null : paintTap });
      palette(g, bw, bh, w, closed);
      return;
    }
    /* the reading rounds: strip 1, its caption on top and the key below */
    off = centred(bh, 64 + 12 + 188 + 28 + 88); y0 = 40 + off + 76;
    if (r.k === "travel") { if (id === "act") { sel = w.sel; tap = togBox; if (closed) ans = TR; } else hl = TR; }
    else if (r.k === "most") { if (id === "pickM") { it = chosenItem(r, id); if (it) { hl = idxOf(A1, it.cat); hk = it.cat; } } else { hl = idxOf(A1, TOPS[0].k); hk = TOPS[0].k; } }
    else if (r.k === "lunch") { if (id === "act") { sel = w.sel; tap = oneBox; if (closed) ans = [LUNCH]; } else hl = [LUNCH]; }
    topRow(g, bw, 40 + off, [{ t: tr("capA") }], "manoj");
    bigStrip(g, bw, y0, w.cells, { hl: hl, sel: sel, ans: ans, tap: closed ? null : tap });
    legend(g, bw, y0 + 188 + 28, hk);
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "activity_strip_painter" });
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
