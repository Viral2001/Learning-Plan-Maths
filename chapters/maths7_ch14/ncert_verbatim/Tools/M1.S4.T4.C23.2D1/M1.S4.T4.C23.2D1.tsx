// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch14_viral_newtools/class7_ch14_perpendicular_bisector_bench.html ("Perpendicular Bisector Bench", M1.S4.T4.C23.2D1; the HTML's own id was class7_ch14_perpendicular_bisector_bench).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S4.T4.C23.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Perpendicular Bisector Bench board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Perpendicular Bisector Bench"></svg>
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
/* Perpendicular Bisector Bench · M1.S4.T4.C23.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 14 Constructions and Tilings.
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
var TOOL_ID = "M1.S4.T4.C23.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch14:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
  o = o || {}; var leg = o.leg || 330, d = dist(P, Q), m = midP(P, Q), hgt = o.hgt != null ? o.hgt : Math.max(60, Math.sqrt(Math.max(400, leg * leg - d * d / 4)) * (o.view || 0.5));
  /* o.up = the unit direction the hinge stands off the chord (default straight up the screen). Straight up is wrong for a VERTICAL chord: the hinge lands on the
     chord's own line and both legs overlap into one stick, so a tool that measures a steep chord passes the side (the perpendicular to PQ) and, optionally, o.hgt. */
  var up = o.up || [0, -1], H = [m[0] + up[0] * hgt, m[1] + up[1] * hgt];
  var cg = grp(g, { "pointer-events": "none" }), steel = "#8794A6", hi = "#E3EAF2", dark = "#4A5A70";
  function legLine(a, b, extra) { gline(cg, a, b, dark, 17); gline(cg, a, b, steel, 12); gline(cg, a, b, hi, 4); }
  /* shadow of the head on the sheet */
  gline(cg, [P[0] + 8, P[1] + 8], [Q[0] + 8, Q[1] + 8], "#1D2330", 7).setAttribute("opacity", 0.10);   /* the shadow of the span on the sheet */
  legLine(H, P); legLine(H, Q);
  var uQ = unitP(subP(Q, H));
  if (o.up) { var uN = unitP(subP(P, H)), nN = [-uN[1], uN[0]], bN = subP(P, mulP(uN, 40)); el("path", { d: pathOf([addP(bN, mulP(nN, 9)), P, subP(bN, mulP(nN, 9))]), fill: "#C9D2DE", stroke: dark, "stroke-width": 2.5, "stroke-linejoin": "round" }, cg); }   /* the needle, along its own leg */
  else el("path", { d: pathOf([[P[0] - 8, P[1] - 36], P, [P[0] + 8, P[1] - 36]]), fill: "#C9D2DE", stroke: dark, "stroke-width": 2.5, "stroke-linejoin": "round" }, cg);   /* the needle */
  var tipLen = 46, a2 = addP(Q, mulP(uQ, -tipLen)), pencilCol = o.pencil || C.purple;
  gline(cg, a2, Q, "#F6E9D0", 15); gline(cg, addP(Q, mulP(uQ, -16)), Q, pencilCol, 13);   /* pencil: wood then lead */
  el("circle", { cx: Q[0], cy: Q[1], r: 6, fill: "#2B2F3A" }, cg);
  gline(cg, H, [H[0] + up[0] * 34, H[1] + up[1] * 34], dark, 12); gline(cg, H, [H[0] + up[0] * 34, H[1] + up[1] * 34], steel, 8);   /* the stem and its knob */
  el("circle", { cx: H[0] + up[0] * 46, cy: H[1] + up[1] * 46, r: 15, fill: steel, stroke: dark, "stroke-width": 3 }, cg);
  el("circle", { cx: H[0], cy: H[1], r: 15, fill: hi, stroke: dark, "stroke-width": 4 }, cg);
  return H;
}
function pencilHandle(g, Q, name, on) {   /* the grab target on the pencil end of the compass */
  var h = grp(g, { "data-drag": name }); el("circle", { cx: Q[0], cy: Q[1], r: 40, fill: "transparent" }, h);
  if (on) el("circle", { cx: Q[0], cy: Q[1], r: 24, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, h); return h;
}

/* ---- where a compass reads best. A compass measuring a chord PQ lies on the sheet with its hinge standing off the chord; straight up the screen is wrong for a steep chord (see compassDraw),
        so hingeFor() picks the side of PQ AWAY from the vertex V (it never lands on the figure), lowers the hinge to the room that side has, and only when there is none uses the other side.
        lim = the sheet {L, R, T, B}. Returns the options for compassDraw. chipSpotFor() finds a place for the opening's readout chip beside the knob, never on it. ---- */
function roomAlong(P, ang, lim) {   /* the distance from P to the edge of the sheet along ang (degrees) */
  var c = Math.cos(ang * D2R), s = Math.sin(ang * D2R), t = 1e9;
  if (c > 1e-6) t = Math.min(t, (lim.R - P[0]) / c); else if (c < -1e-6) t = Math.min(t, (lim.L - P[0]) / c);
  if (s > 1e-6) t = Math.min(t, (lim.B - P[1]) / s); else if (s < -1e-6) t = Math.min(t, (lim.T - P[1]) / s);
  return Math.max(t, 0);
}
function hingeFor(P, Q, V, lim) {
  var d = dist(P, Q), u = unitP(subP(Q, P)), n = [-u[1], u[0]], m = midP(P, Q), leg = Math.max(d * 1.25, 190), hgt0 = Math.sqrt(Math.max(400, leg * leg - d * d / 4)) * 0.85;
  if (dotP(n, subP(m, V)) < 0) n = mulP(n, -1);
  function room(v) { return roomAlong(m, angOf([0, 0], v), lim) - 72; }   /* the knob and its stem need ~72 beyond the hinge */
  var rA = room(n), rB = room(mulP(n, -1));
  if (rA < Math.max(0.45 * d, 70) && rB > rA) { n = mulP(n, -1); rA = rB; }
  return { up: n, hgt: Math.max(Math.min(hgt0, rA), 40), leg: leg };
}
function chipSpotFor(H, up, cw, lim) {
  var tries = [0, 60, -60, 110, -110, 180], i, v, c;
  for (i = 0; i < tries.length; i++) {
    v = rotP(up, tries[i]); c = addP(H, mulP(v, 61 + 18 + Math.abs(v[0]) * cw + Math.abs(v[1]) * 24));
    if (c[0] - cw >= lim.L && c[0] + cw <= lim.R && c[1] - 24 >= lim.T && c[1] + 24 <= lim.B) return c;
  }
  return [clampN(H[0], lim.L + cw, lim.R - cw), clampN(H[1] + 90, lim.T + 26, lim.B - 26)];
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
// TITLE: Perpendicular Bisector Bench
// KEY: perpendicular_bisector_bench
// PICS: hero_bisector

/* NCERT Ganita Prakash Grade 7 ch 14, "Constructing the Perpendicular Bisector" (slot M1.S4.T4.C23.2D1).
   Learning object: a compass with a radius control and an unmarked ruler on the segment AB.
   The child sets a radius, taps A and then B to draw two arcs (true circle arcs from the real geometry), sees whether they cross
   (they only do if the radius is more than half of AB), then lays the ruler through the two crossing dots. The check panel (angle with AB,
   AM and MB) is computed from the line that was really drawn, so a wrong pair of radii shows unequal parts and stays red.
   World coordinates are in cm (A = origin, B = d at ang degrees, y down); the board maps them with one scale k, so every length shown is a real one. */
Object.assign(STR, {
  title: ["Perpendicular Bisector Bench", "लंब समद्विभाजक बेंच", "લંબદ્વિભાજક બેન્ચ"],
  blurb: ["Set a radius. Draw two arcs. Join the crossings.", "त्रिज्या चुनो। दो चाप खींचो। कटान बिंदु जोड़ो।", "ત્રિજ્યા પસંદ કરો. બે ચાપ દોરો. છેદબિંદુ જોડો."],
  finishTitle: ["Perpendicular bisectors made", "बने लंब समद्विभाजक", "બનાવેલા લંબદ્વિભાજક"],
  join: ["Join", "जोड़ें", "જોડો"],
  abLen: ["AB = {d} cm", "AB = {d} सेमी", "AB = {d} સેમી"],
  ckAngle: ["Angle {v}", "कोण {v}", "ખૂણો {v}"], ckAM: ["AM {v}", "AM {v}", "AM {v}"], ckMB: ["MB {v}", "MB {v}", "MB {v}"],
  arcA: ["Arc A: {v}", "चाप A: {v}", "ચાપ A: {v}"], arcB: ["Arc B: {v}", "चाप B: {v}", "ચાપ B: {v}"],
  gapW: ["Gap {g} cm", "खाली जगह {g} सेमी", "ખાલી જગ્યા {g} સેમી"],
  tArcs: ["AB is {d} cm. Draw arcs from A and B that cross.", "AB {d} सेमी है। A और B से ऐसे चाप खींचो जो कटें।", "AB {d} સેમી છે. A અને B થી એકબીજાને છેદતા ચાપ દોરો."],
  tArcs4: ["AB slants at 30°. Draw arcs from A and B that cross.", "AB 30° तिरछा है। A और B से ऐसे चाप खींचो जो कटें।", "AB 30° ત્રાંસું છે. A અને B થી એકબીજાને છેદતા ચાપ દોરો."],
  tArcs5: ["Draw a {a} cm arc from A and a {b} cm arc from B.", "A से {a} सेमी और B से {b} सेमी का चाप खींचो।", "A થી {a} સેમી અને B થી {b} સેમી ચાપ દોરો."],
  tSet: ["Set the radius to {r} cm. Draw arcs from A and B.", "त्रिज्या {r} सेमी करो। A और B से चाप खींचो।", "ત્રિજ્યા {r} સેમી કરો. A અને B થી ચાપ દોરો."],
  tPair: ["Use {r} cm arcs from A and B to find a point.", "A और B से {r} सेमी के चाप लगाकर बिंदु ढूँढो।", "A અને B થી {r} સેમી ચાપ વડે બિંદુ શોધો."],
  tJoin: ["Use the ruler to join the two crossing dots.", "पटरी से दोनों कटान बिंदुओं को जोड़ो।", "પટ્ટીથી બંને છેદબિંદુઓને જોડો."],
  tJoin6: ["Use the ruler to join the 4 cm and 6 cm points.", "पटरी से 4 सेमी और 6 सेमी वाले बिंदु जोड़ो।", "પટ્ટીથી 4 સેમી અને 6 સેમી વાળાં બિંદુ જોડો."],
  pAngle: ["What angle does the line make with AB?", "यह रेखा AB से कितना कोण बनाती है?", "આ રેખા AB સાથે કેટલો ખૂણો બનાવે છે?"],
  pRad: ["For AB = {d} cm, what radius makes the arcs meet?", "AB = {d} सेमी हो तो चाप मिलने के लिए त्रिज्या कितनी हो?", "AB = {d} સેમી હોય તો ચાપ મળવા ત્રિજ્યા કેટલી જોઈએ?"],
  pMid: ["How far from A is the midpoint M?", "मध्य बिंदु M, A से कितना दूर है?", "મધ્યબિંદુ M, A થી કેટલું દૂર છે?"],
  pCut: ["How does the line cut AB?", "रेखा AB को कैसे काटती है?", "રેખા AB ને કેવી રીતે કાપે છે?"],
  pBis: ["Is this line the perpendicular bisector of AB?", "क्या यह रेखा AB का लंब समद्विभाजक है?", "શું આ રેખા AB નો લંબદ્વિભાજક છે?"],
  oDeg: ["{a}°", "{a}°", "{a}°"], oCm: ["{v} cm", "{v} सेमी", "{v} સેમી"],
  oMore: ["More than {h} cm", "{h} सेमी से ज़्यादा", "{h} સેમીથી વધુ"], oExact: ["Exactly {h} cm", "ठीक {h} सेमी", "બરાબર {h} સેમી"], oLess: ["Less than {h} cm", "{h} सेमी से कम", "{h} સેમીથી ઓછું"],
  oHalfAt: ["In half, at {a}°", "आधा-आधा, {a}° पर", "અડધું-અડધું, {a}° પર"], oUnAt: ["Unequal, at {a}°", "असमान, {a}° पर", "અસમાન, {a}° પર"],
  oYes: ["Yes, in half", "हाँ, आधा-आधा", "હા, અડધું-અડધું"], oNoUn: ["No, unequal parts", "नहीं, असमान भाग", "ના, અસમાન ભાગ"], oNoAng: ["No, not at 90°", "नहीं, 90° नहीं", "ના, 90° નથી"],
  sayArcs: ["Set a radius. Tap A, then tap B.", "त्रिज्या चुनो। A पर दबाओ, फिर B पर।", "ત્રિજ્યા પસંદ કરો. A ટેપ કરો, પછી B."],
  saySet: ["Radius {r} cm. Tap A, then tap B.", "त्रिज्या {r} सेमी। A पर दबाओ, फिर B पर।", "ત્રિજ્યા {r} સેમી. A ટેપ કરો, પછી B."],
  sayArcs5: ["Set {a} cm, tap A. Set {b} cm, tap B.", "{a} सेमी चुनो, A दबाओ। {b} सेमी चुनो, B।", "{a} સેમી પસંદ કરો, A ટેપ. {b} સેમી, B ટેપ."],
  sayJoin: ["Press Join to lay the ruler.", "पटरी रखने के लिए जोड़ें दबाओ।", "પટ્ટી મૂકવા જોડો દબાવો."],
  sayPick: ["Look at your drawing. Pick an answer.", "अपनी आकृति देखो। उत्तर चुनो।", "તમારી આકૃતિ જુઓ. જવાબ પસંદ કરો."],
  mArc1: ["Arc from {p} drawn. Now tap {q}.", "{p} से चाप खिंच गया। अब {q} पर दबाओ।", "{p} થી ચાપ દોરાયો. હવે {q} ટેપ કરો."],
  mCross: ["The arcs cross at two points!", "चाप दो बिंदुओं पर कटते हैं!", "ચાપ બે બિંદુએ છેદે છે!"],
  mMiss: ["The arcs do not meet. Try a bigger radius.", "चाप नहीं मिलते। बड़ी त्रिज्या आज़माओ।", "ચાપ મળતા નથી. મોટી ત્રિજ્યા અજમાવો."],
  mTouchM: ["They only touch. Make the radius bigger.", "वे सिर्फ़ छूते हैं। त्रिज्या बढ़ाओ।", "તે ફક્ત અડે છે. ત્રિજ્યા વધારો."],
  mGapSay: ["The arcs fall {g} cm short of each other.", "चाप आपस में {g} सेमी दूर रह गए।", "ચાપ એકબીજાથી {g} સેમી દૂર રહ્યા."],
  mTouchSay: ["The arcs touch at one point. Need two!", "चाप एक बिंदु पर छूते हैं। दो चाहिए!", "ચાપ એક બિંદુએ અડે છે. બે જોઈએ!"],
  mTap: ["Tap the point A or B on the paper.", "कागज़ पर बिंदु A या B पर दबाओ।", "કાગળ પર બિંદુ A કે B ટેપ કરો."],
  mLaid: ["Line drawn. Read the check panel.", "रेखा खिंच गई। जाँच पैनल पढ़ो।", "રેખા દોરાઈ. તપાસ પેનલ વાંચો."],
  rSmall: ["Arcs of {r} cm fall {g} cm short.", "{r} सेमी के चाप {g} सेमी पहले रुक गए।", "{r} સેમીના ચાપ {g} સેમી ટૂંકા પડ્યા."],
  rTouch: ["Arcs of {r} cm just touch: one point.", "{r} सेमी के चाप बस छूते हैं: एक बिंदु।", "{r} સેમીના ચાપ ફક્ત અડે છે: એક બિંદુ."],
  rPair: ["This point is {r} cm from A and B.", "यह बिंदु A और B से {r} सेमी दूर है।", "આ બિંદુ A અને B થી {r} સેમી દૂર છે."],
  rJoinEq: ["AM and MB are both {v} cm. Angle {a}°.", "AM और MB दोनों {v} सेमी हैं। कोण {a}°।", "AM અને MB બંને {v} સેમી છે. ખૂણો {a}°."],
  rJoinUn: ["AM {x} cm, MB {y} cm. Not equal!", "AM {x} सेमी, MB {y} सेमी। बराबर नहीं!", "AM {x} સેમી, MB {y} સેમી. સરખા નથી!"],
  rPick: ["Right! Your drawing shows it.", "सही! आपकी आकृति यही दिखाती है।", "સાચું! તમારી આકૃતિ આ બતાવે છે."],
  rPickRad: ["Right! More than half of AB, {h} cm.", "सही! AB के आधे, {h} सेमी, से ज़्यादा।", "સાચું! AB ના અડધા, {h} સેમી, થી વધુ."],
  rPickMid: ["Right! M is half of AB: {v} cm.", "सही! M, AB का आधा है: {v} सेमी।", "સાચું! M, AB નો અડધો છે: {v} સેમી."],
  rPickNo: ["Right! Different radii, unequal parts.", "सही! अलग त्रिज्या, असमान भाग।", "સાચું! જુદી ત્રિજ્યા, અસમાન ભાગ."],
  mPick: ["Look at the check panel again.", "जाँच पैनल को फिर देखो।", "તપાસ પેનલ ફરી જુઓ."],
  mPickRad: ["Look again: when do the arcs meet?", "फिर देखो: चाप कब मिलते हैं?", "ફરી જુઓ: ચાપ ક્યારે મળે છે?"],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  mSame: ["Use the same radius from A and B.", "A और B से एक ही त्रिज्या लो।", "A અને B થી એક જ ત્રિજ્યા લો."],
  mRad: ["Need {a} cm from A and {b} cm from B.", "A से {a} सेमी और B से {b} सेमी चाहिए।", "A થી {a} સેમી અને B થી {b} સેમી જોઈએ."],
  mSet: ["Set both arcs to {r} cm.", "दोनों चाप {r} सेमी के करो।", "બંને ચાપ {r} સેમીના કરો."],
  ansSet: ["Here: {a} cm from A, {b} cm from B.", "यह देखो: A से {a} सेमी, B से {b} सेमी।", "જુઓ: A થી {a} સેમી, B થી {b} સેમી."],
  hRad1: ["What happens if the radius is very small?", "अगर त्रिज्या बहुत छोटी हो तो क्या होगा?", "ત્રિજ્યા બહુ નાની હોય તો શું થાય?"],
  hRad2: ["More than half of AB, the same from A and B.", "AB के आधे से बड़ी, A और B से एक-सी।", "AB ના અડધાથી મોટી, A અને B થી સરખી."],
  hSpec: ["For AB = {d} cm, try {r} cm from both ends.", "AB = {d} सेमी: दोनों छोर से {r} सेमी लो।", "AB = {d} સેમી: બંને છેડેથી {r} સેમી લો."],
  hR5b: ["Each arc has its own radius. Set it first.", "हर चाप की अपनी त्रिज्या है। पहले चुनो।", "દરેક ચાપની ત્રિજ્યા અલગ. પહેલાં પસંદ કરો."],
  hR5c: ["Use {a} cm for A and {b} cm for B.", "A के लिए {a} सेमी, B के लिए {b} सेमी लो।", "A માટે {a} સેમી, B માટે {b} સેમી લો."],
  hP2: ["Both arcs need the same radius.", "दोनों चाप की त्रिज्या एक-सी चाहिए।", "બંને ચાપની ત્રિજ્યા સરખી જોઈએ."],
  hP3: ["Set {r} cm, then tap A and B.", "{r} सेमी चुनो, फिर A और B दबाओ।", "{r} સેમી પસંદ કરો, પછી A અને B ટેપ કરો."],
  hS1: ["Press + or − to set the radius.", "त्रिज्या के लिए + या − दबाओ।", "ત્રિજ્યા માટે + કે − દબાવો."],
  hS2: ["Set {r} cm, then tap A and B.", "{r} सेमी चुनो, फिर A और B दबाओ।", "{r} સેમી પસંદ કરો, પછી A અને B ટેપ કરો."],
  hS3: ["Look at the space between the two arcs.", "दोनों चाप के बीच की जगह देखो।", "બંને ચાપ વચ્ચેની જગ્યા જુઓ."],
  hJ1: ["Find the two crossing dots on the paper.", "कागज़ पर दोनों कटान बिंदु ढूँढो।", "કાગળ પર બંને છેદબિંદુ શોધો."],
  hJ2: ["Press Join. The ruler uses both dots.", "जोड़ें दबाओ। पटरी दोनों बिंदुओं पर लगेगी।", "જોડો દબાવો. પટ્ટી બંને બિંદુ પર મૂકાશે."],
  hJ3: ["The line must pass through both dots.", "रेखा दोनों बिंदुओं से गुज़रे।", "રેખા બંને બિંદુમાંથી પસાર થવી જોઈએ."],
  hPk1: ["Read the check panel above the paper.", "कागज़ के ऊपर का जाँच पैनल पढ़ो।", "કાગળ ઉપરની તપાસ પેનલ વાંચો."],
  hPk2: ["Compare the numbers in the panel.", "पैनल की संख्याओं की तुलना करो।", "પેનલની સંખ્યાઓની સરખામણી કરો."],
  w1: ["Every point of the bisector is as far from A as from B.", "लंब समद्विभाजक का हर बिंदु A और B से बराबर दूरी पर है।", "લંબદ્વિભાજકનું દરેક બિંદુ A અને B થી સરખા અંતરે છે."],
  w2: ["Arcs of one radius, more than half of AB, cross twice.", "AB के आधे से बड़ी एक ही त्रिज्या के चाप दो बार कटते हैं।", "AB ના અડધાથી મોટી એક જ ત્રિજ્યાના ચાપ બે વાર છેદે છે."],
  w3: ["The line through the crossings cuts AB in half at 90°.", "कटान बिंदुओं की रेखा AB को आधा-आधा, 90° पर काटती है।", "છેદબિંદુઓની રેખા AB ને અડધું-અડધું, 90° પર કાપે છે."],
  w4: ["Arcs of different radii give a line that misses the midpoint.", "अलग त्रिज्या के चाप ऐसी रेखा देते हैं जो मध्य बिंदु से चूकती है।", "જુદી ત્રિજ્યાના ચાપ મધ્યબિંદુ ચૂકતી રેખા આપે છે."],
  w5: ["Any two points as far from A as from B fix the bisector.", "A और B से बराबर दूर कोई भी दो बिंदु लंब समद्विभाजक तय करते हैं।", "A અને B થી સરખા અંતરે કોઈ પણ બે બિંદુ લંબદ્વિભાજક નક્કી કરે છે."],
  w6: ["The arcs meet only if the radius is more than half of AB.", "चाप तभी मिलते हैं जब त्रिज्या AB के आधे से बड़ी हो।", "ત્રિજ્યા AB ના અડધાથી મોટી હોય તો જ ચાપ મળે છે."]
});

var ARC_MS = 520, SPAN = 80;
var RR = [
  { d: 5, ang: 0, steps: ["arcs", "join", "pick"], design: [4], r0: 3, ans: 4, pk: "angle" },
  { d: 5, ang: 0, steps: ["small", "touch", "pick"], design: [4], r0: 1.5, pk: "rad" },
  { d: 9.5, ang: 0, steps: ["arcs", "join", "pick"], design: [6], r0: 4, ans: 5.5, pk: "mid" },
  { d: 5, ang: -30, steps: ["arcs", "join", "pick"], design: [4], r0: 3, ans: 4, pk: "cut", slant: true },
  { d: 5, ang: 0, steps: ["arcs", "join", "pick"], design: [4], r0: 3, need: [4, 3], pk: "bis" },
  { d: 5, ang: 0, steps: ["pair4", "pair6", "join"], design: [6], r0: 3, up: true, accum: true }
];

var G = { O: [0, 0], k: 40, rmax: 4, Ap: [0, 0], Bp: [0, 0] };   /* the last drawn layout: world cm -> board units, and where A and B sit */
function wB(rd) { var a = rd.ang * D2R; return [rd.d * Math.cos(a), rd.d * Math.sin(a)]; }
function S2(p) { return [G.O[0] + G.k * p[0], G.O[1] + G.k * p[1]]; }
function cm2(n) { return fmt(n, 2) + " " + tr("cm"); }
function pairSteps(rd) { return rd.steps.filter(function (s) { return s !== "join" && !isPick(s); }); }
function isPairStep(rd, id) { return pairSteps(rd).indexOf(id) >= 0; }
function shownKeys(rd, id) {   /* the pair steps whose arcs are on the paper at this step */
  var i = rd.steps.indexOf(id), up = pairSteps(rd).filter(function (s) { return rd.steps.indexOf(s) <= i; });
  return rd.accum ? up : up.slice(-1);
}
function needOf(rd, id) {   /* the radii a step asks for ({A, B}) or null when any equal pair that crosses is right */
  if (id === "small") return { A: 2, B: 2 };
  if (id === "touch") return { A: 2.5, B: 2.5 };
  if (id === "pair4") return { A: 4, B: 4 };
  if (id === "pair6") return { A: 6, B: 6 };
  return rd.need ? { A: rd.need[0], B: rd.need[1] } : null;
}
function ansOf(rd, id) { return needOf(rd, id) || { A: rd.ans, B: rd.ans }; }
function pairInfo(rd, pr) {   /* what two arcs of radii pr.A.r, pr.B.r do on this AB: miss (with the gap), touch, or cross (up point first) */
  if (!pr || !pr.A || !pr.B) return null;
  var d = rd.d, s = pr.A.r + pr.B.r, c = (s < d - 1e-6 || Math.abs(pr.A.r - pr.B.r) > d + 1e-6) ? "miss" : Math.abs(s - d) < 1e-6 ? "touch" : "cross", out = { cls: c, gap: Math.max(0, d - s) };
  if (c === "cross") out.pts = circleCircle([0, 0], pr.A.r, wB(rd), pr.B.r);
  if (c === "touch") out.pts = [mulP(unitP(wB(rd)), pr.A.r)];
  return out;
}
function lineOf(rd, w) {   /* the two points the ruler joins: both crossings of the pair, or the upper crossing of each pair (last round) */
  var ks = pairSteps(rd), inf, pts;
  if (rd.accum) {
    pts = ks.map(function (k) { inf = pairInfo(rd, w.pairs[k]); return inf && inf.cls === "cross" ? inf.pts[0] : null; });
    return pts.some(function (p) { return !p; }) ? null : pts;
  }
  inf = pairInfo(rd, w.pairs[ks[ks.length - 1]]);
  return inf && inf.cls === "cross" ? inf.pts.slice(0, 2) : null;
}
function resOf(rd, w) {   /* the check panel: from the line that was really drawn */
  if (!w.line) return null;
  var p1 = w.line.p1, p2 = w.line.p2, B = wB(rd), d1 = subP(p2, p1);
  var cr = function (a, b) { return a[0] * b[1] - a[1] * b[0]; }, t = cr(p1, d1) / cr(B, d1), ang = Math.abs(angDiff(angOf([0, 0], d1), angOf([0, 0], B)));
  if (ang > 90) ang = 180 - ang;
  var am = t * rd.d, mb = (1 - t) * rd.d;
  return { am: am, mb: mb, ang: ang, eq: Math.abs(am - mb) < 0.005, right: Math.abs(ang - 90) < 0.05, M: mulP(B, t) };
}
function joinMsg(rd, w) {
  var res = resOf(rd, w); if (!res) return "";
  return res.eq ? tr("rJoinEq", { v: fmt(res.am, 2), a: fmt(res.ang, 0) }) : tr("rJoinUn", { x: fmt(res.am, 2), y: fmt(res.mb, 2) });
}
function fitsIn(P, sx, sy, sw, sh) { return P.every(function (p) { return p[0] >= sx + 40 && p[0] <= sx + sw - 40 && p[1] >= sy + 38 && p[1] <= sy + sh - 42; }); }
function placeRound(rd, sx, sy, sw, sh) {   /* the largest scale at which A, B and the crossings of every designed radius stay on the paper; and the largest radius that still fits */
  var B = wB(rd), cx = sx + sw / 2, cy = rd.up ? sy + sh - 64 : sy + sh / 2, k, rr, rmax = 0.5;
  function origin(kk) { return [cx - kk * B[0] / 2, cy - kk * B[1] / 2]; }
  function pts(kk, r) {
    var O = origin(kk), P = [O, [O[0] + kk * B[0], O[1] + kk * B[1]]];
    if (2 * r > rd.d + 1e-6) circleCircle([0, 0], r, B, r).forEach(function (c, i) { if (!(rd.up && i === 1)) P.push([O[0] + kk * c[0], O[1] + kk * c[1]]); });
    return P;
  }
  for (k = 78; k > 20; k--) if (Math.abs(B[0]) * k <= sw - 200 && rd.design.every(function (r) { return fitsIn(pts(k, r), sx, sy, sw, sh); })) break;
  for (rr = 0.5; rr <= 7; rr += 0.5) { if (fitsIn(pts(k, rr), sx, sy, sw, sh)) rmax = rr; else break; }
  return { k: k, O: origin(k), rmax: rmax };
}
function setRadius(d) { var w = S.w; w.r = clampN(w.r + d, 0.5, G.rmax); sfx.tick(); }
function drawArc(which) {
  var r = roundOf(), id = stepId(), w = S.w, pr = w.pairs[id] = w.pairs[id] || {}, o = which === "A" ? "B" : "A", nd = needOf(r, id), inf;
  pr[which] = { r: w.r, t0: now() }; sfx.fold(); tween(ARC_MS + 60);
  if (!pr[o]) { say(tr("mArc1", { p: which, q: o })); return; }
  inf = pairInfo(r, pr);
  if (id === "small" || id === "touch") {
    if (pr.A.r !== nd.A || pr.B.r !== nd.B) say(tr("mSet", { r: nd.A }));
    else say(id === "small" ? tr("mGapSay", { g: fmt(inf.gap, 2) }) : tr("mTouchSay"));
    return;
  }
  if (inf.cls === "miss") softMiss(tr("mMiss"));
  else if (inf.cls === "touch") softMiss(tr("mTouchM"));
  else say(tr("mCross"));
}
function doJoin() {
  var r = roundOf(), w = S.w, L = lineOf(r, w);
  if (!L || w.line) return;
  w.line = { p1: L[0], p2: L[1], t0: now() }; sfx.fold(); tween(1100); say(tr("mLaid"));
}
function resetStep() {
  var r = roundOf(), w = S.w, id = stepId();
  if (id === "join") w.line = null; else { delete w.pairs[id]; }
  sfx.tick();
}
function pickCut(rd, res) {
  var ang = Math.round(res.ang), alt = ang === 60 ? 45 : 60;
  function lab(eq, a) { return eq ? tr("oHalfAt", { a: a }) : tr("oUnAt", { a: a }); }
  return { opts: [lab(res.eq, alt), lab(!res.eq, ang), lab(res.eq, ang)], ans: lab(res.eq, ang) };
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { r: r.r0, pairs: {}, line: null }; },
  task: function (r, id) {
    if (id === "arcs") return r.need ? tr("tArcs5", { a: r.need[0], b: r.need[1] }) : r.slant ? tr("tArcs4") : tr("tArcs", { d: fmt(r.d, 1) });
    if (id === "small" || id === "touch") return tr("tSet", { r: needOf(r, id).A });
    if (id === "pair4" || id === "pair6") return tr("tPair", { r: needOf(r, id).A });
    if (id === "join") return r.accum ? tr("tJoin6") : tr("tJoin");
    return tr({ angle: "pAngle", rad: "pRad", mid: "pMid", cut: "pCut", bis: "pBis" }[r.pk], { d: fmt(r.d, 1) });
  },
  say: function (r, id) {
    if (id === "arcs") return r.need ? tr("sayArcs5", { a: r.need[0], b: r.need[1] }) : tr("sayArcs");
    if (id === "join") return tr("sayJoin");
    if (isPick(id)) return tr("sayPick");
    return tr("saySet", { r: needOf(r, id).A });
  },
  ready: function (r, id, w) {
    if (id === "join") return !!w.line;
    var pr = w.pairs[id]; if (!pr || !pr.A || !pr.B) return false;
    if (id === "small" || id === "touch") return true;
    return pairInfo(r, pr).cls === "cross";
  },
  judge: function (r, id, w) {
    if (id === "join") return null;
    var pr = w.pairs[id], nd = needOf(r, id);
    if (!nd) return pr.A.r === pr.B.r ? null : { kind: "same" };
    return pr.A.r === nd.A && pr.B.r === nd.B ? null : { kind: "rad" };
  },
  reveal: function (r, id, w) {
    var T0 = now() - ARC_MS - 200, n;
    if (id === "join") { var L = lineOf(r, w); if (L) w.line = { p1: L[0], p2: L[1], t0: T0 - 2000 }; return; }
    n = ansOf(r, id); w.pairs[id] = { A: { r: n.A, t0: T0 }, B: { r: n.B, t0: T0 } }; w.r = n.A;
  },
  pick: function (r, id) {
    var w = S.w, res = resOf(r, w), h = fmt(r.d / 2, 2), a;
    if (r.pk === "rad") return { opts: [tr("oExact", { h: h }), tr("oMore", { h: h }), tr("oLess", { h: h })], ans: tr("oMore", { h: h }) };
    if (r.pk === "angle") { a = Math.round(res ? res.ang : 90); return { opts: [tr("oDeg", { a: a === 60 ? 45 : 60 }), tr("oDeg", { a: a }), tr("oDeg", { a: a === 45 ? 30 : 45 })], ans: tr("oDeg", { a: a }) }; }
    if (r.pk === "mid") {
      var am = res ? res.am : r.d / 2;
      return { opts: [tr("oCm", { v: fmt(r.d, 2) }), tr("oCm", { v: fmt(am, 2) }), tr("oCm", { v: fmt(Math.floor(r.d) / 2, 2) })], ans: tr("oCm", { v: fmt(am, 2) }) };
    }
    if (r.pk === "cut") return pickCut(r, res || { eq: true, ang: 90 });
    var eq = res ? res.eq : false, ok = res ? res.right : true;
    return { opts: [tr("oNoAng"), tr("oYes"), tr("oNoUn")], ans: eq ? tr("oYes") : ok ? tr("oNoUn") : tr("oNoAng") };
  },
  truth: function (r) { return r.pk ? ENG.pick(r, "pick").ans : joinMsg(r, S.w); },
  msg: function (r, id, kind, j) {
    var w = S.w, nd, inf, pr;
    if (id === "join") return joinMsg(r, w);
    if (isPick(id)) {
      if (kind === "ans") return tr("ansPick");
      if (kind === "miss") return r.pk === "rad" ? tr("mPickRad") : tr("mPick");
      if (r.pk === "rad") return tr("rPickRad", { h: fmt(r.d / 2, 2) });
      if (r.pk === "mid") return tr("rPickMid", { v: fmt(resOf(r, w).am, 2) });
      if (r.pk === "bis") return tr("rPickNo");
      return tr("rPick");
    }
    nd = needOf(r, id); pr = w.pairs[id]; inf = pairInfo(r, pr);
    if (kind === "ans") { var an = ansOf(r, id); return tr("ansSet", { a: an.A, b: an.B }); }
    if (kind === "miss") return !nd ? tr("mSame") : r.need ? tr("mRad", { a: nd.A, b: nd.B }) : tr("mSet", { r: nd.A });
    if (id === "small") return tr("rSmall", { r: nd.A, g: fmt(inf.gap, 2) });
    if (id === "touch") return tr("rTouch", { r: nd.A });
    if (id === "pair4" || id === "pair6") return tr("rPair", { r: nd.A });
    return tr("mCross");
  },
  hints: function (r, id) {
    var nd = needOf(r, id);
    if (id === "join") return [tr("hJ1"), tr("hJ2"), tr("hJ3")];
    if (isPick(id)) return [tr("hPk1"), tr("hPk2")];
    if (id === "small" || id === "touch") return [tr("hS1"), tr("hS2", { r: nd.A }), tr("hS3")];
    if (id === "pair4" || id === "pair6") return [tr("hRad1"), tr("hP2"), tr("hP3", { r: nd.A })];
    if (r.need) return [tr("hRad1"), tr("hR5b"), tr("hR5c", { a: r.need[0], b: r.need[1] })];
    return [tr("hRad1"), tr("hRad2"), tr("hSpec", { d: fmt(r.d, 1), r: r.ans })];
  },
  working: function (r) {
    if (r.pk === "rad") return [tr("w6"), tr("w2")];
    if (r.need) return [tr("w1"), tr("w4")];
    if (r.accum) return [tr("w1"), tr("w5")];
    return [tr("w1"), tr("w2"), tr("w3")];
  },
  snap: function (r, w, id) {
    var res = resOf(r, w), o = { radiusCm: w.r, arcs: {}, lineDrawn: !!w.line };
    Object.keys(w.pairs).forEach(function (k) { var p = w.pairs[k]; o.arcs[k] = { A: p.A ? p.A.r : null, B: p.B ? p.B.r : null }; });
    if (res) { o.angleDeg = +res.ang.toFixed(2); o.amCm = +res.am.toFixed(2); o.mbCm = +res.mb.toFixed(2); o.partsEqual = res.eq; }
    return o;
  },
  solve: function (r, id, w) { if (isPick(id)) return; this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    var T0 = now() - ARC_MS - 200, a = 3, b = 3;
    if (id === "join" || isPick(id)) return;
    if (id === "arcs" && !r.need) { a = r.d > 6 ? 6 : 4; b = a - 1; }
    if (id === "pair4" || id === "pair6") { a = 5; b = 5; }
    w.pairs[id] = { A: { r: a, t0: T0 }, B: { r: b, t0: T0 } }; w.r = a;
  },
  introArt: function (g, x, y, w, h) {
    var A = [x + w / 2 - 160, y + h / 2 + 50], B = [x + w / 2 + 160, y + h / 2 + 50], M = midP(A, B);
    gline(g, A, B, "#2B2F3A", 8); gline(g, [M[0], M[1] - 120], [M[0], M[1] + 70], C.good, 7); pointDot(g, A, "A", { dx: -40, dy: -16 }); pointDot(g, B, "B", { dx: 20, dy: -16 });
  },
  pointer: function (kind, x, y, name, moved) {
    if (kind !== "up" || moved || name !== "") return;
    var r = roundOf(), id = stepId(); if (!isPairStep(r, id)) return;
    var da = dist([x, y], G.Ap), db = dist([x, y], G.Bp);
    if (Math.min(da, db) > 80) { say(tr("mTap")); return; }
    drawArc(da <= db ? "A" : "B");
  },
  draw: function (g, bw, bh, sd) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), join = id === "join", i;
    var px = bw - 40 - 330, sx = 44, sy = 68, sw = (pk ? bw - 40 : px - 30) - sx, sh = bh - sy - 28;
    var P = placeRound(r, sx, sy, sw, sh), k = P.k; G.O = P.O; G.k = k; G.rmax = P.rmax; w.r = clampN(w.r, 0.5, P.rmax);
    var Wb = wB(r), A = S2([0, 0]), Bs = S2(Wb), u = unitP(subP(Bs, A)), nUp = [u[1], -u[0]], res = resOf(r, w), anim = false;
    G.Ap = A; G.Bp = Bs;
    var cp = el("clipPath", { id: "pbclip" }, sd); el("rect", { x: sx + 3, y: sy + 3, width: sw - 6, height: sh - 6, rx: 10 }, cp);
    paperSheet(g, sx, sy, sw, sh);
    /* the check panel strip, above the paper: AB, then angle / AM / MB read from the line that was drawn */
    var chips = [
      { t: tr("abLen", { d: fmt(r.d, 1) }), minw: 190, o: {} },
      { t: tr("ckAngle", { v: res ? fmt(res.ang, 1) + "°" : "–" }), minw: 200, o: res ? (res.right ? "g" : "b") : "" },
      { t: tr("ckAM", { v: res ? cm2(res.am) : "–" }), minw: 224, o: res ? (res.eq ? "g" : "b") : "" },
      { t: tr("ckMB", { v: res ? cm2(res.mb) : "–" }), minw: 224, o: res ? (res.eq ? "g" : "b") : "" }
    ], gp = 12, tot = 0, cx0;
    function cw(c, m) { return Math.max(m ? c.minw : 0, measure(c.t, T.micro) + 34); }
    var useMin = chips.reduce(function (s, c) { return s + cw(c, true); }, 0) + gp * 3 <= sw;
    cx0 = sx;
    chips.forEach(function (c) {
      var wc = cw(c, useMin), st = c.o === "g" ? { fill: C.goodPale, stroke: C.good, ink: C.goodDark } : c.o === "b" ? { fill: "#FDECE8", stroke: C.coralDark, ink: C.coralDark } : {};
      chip(g, cx0 + wc / 2, 40, c.t, { size: "micro", minw: wc, fill: st.fill, stroke: st.stroke, ink: st.ink }); cx0 += wc + gp;
    });
    /* the segment AB */
    gline(g, A, Bs, "#2B2F3A", 7);
    var cg = grp(g, { "clip-path": "url(#pbclip)" }), ks = shownKeys(r, id), compass = [], dotsDone = [], arcsShown = [];
    ks.forEach(function (key, ki) {
      var pr = w.pairs[key], inf = pairInfo(r, pr), last = ki === ks.length - 1;
      if (!pr) return;
      ["A", "B"].forEach(function (wh) {
        var a = pr[wh]; if (!a) return;
        var C0 = wh === "A" ? A : Bs, C1 = wh === "A" ? Bs : A, base = angOf(C0, C1), p = ease((now() - a.t0) / ARC_MS), a0 = r.up ? (wh === "A" ? base - SPAN : base) : base - SPAN, a1 = a0 + (r.up ? 1 : 2) * SPAN * p, col = wh === "A" ? C.accent : C.coral;
        if (p > 0) { el("path", { d: arcXY(C0, a.r * k, a0, Math.max(a1, a0 + 0.01)), fill: "none", stroke: col, "stroke-width": last ? 7 : 5, "stroke-linecap": "round" }, cg); arcsShown.push({ c: C0, R: a.r * k }); }
        if (p < 1) { anim = true; compass.push({ c: C0, tip: polar(C0, a.r * k, a1), r: a.r * k, col: col }); }
      });
      if (!(pr.A && pr.B) || now() - Math.max(pr.A.t0, pr.B.t0) < ARC_MS) return;
      if (inf.cls === "miss" && inf.gap > 0) {   /* the gap between the two arcs, highlighted along AB */
        var g1 = addP(A, mulP(u, pr.A.r * k)), g2 = subP(Bs, mulP(u, pr.B.r * k)), gm = midP(g1, g2);
        gline(g, g1, g2, C.coralDark, 11);
        [g1, g2].forEach(function (q) { gline(g, addP(q, mulP(nUp, 18)), subP(q, mulP(nUp, 18)), C.coralDark, 6); });
        var gt = tr("gapW", { g: fmt(inf.gap, 2) }), gc = addP(gm, mulP(nUp, 58));
        chip(g, clampN(gc[0], sx + 130, sx + sw - 130), clampN(gc[1], sy + 40, sy + sh - 40), gt, { size: "micro", fill: "#FDECE8", stroke: C.coralDark, ink: C.coralDark });
      }
      if (inf.pts) dotsDone.push({ pts: inf.pts, ki: ki, cls: inf.cls });
    });
    /* the ruler line, laid through the two dots (an unmarked ruler first, then the pencil line) */
    var lineIn = 1;
    if (w.line) {
      var a2 = S2(w.line.p1), b2 = S2(w.line.p2), lu = unitP(subP(b2, a2)), lm = midP(a2, b2), el0 = now() - w.line.t0, q = ease(el0 / 500), fo = el0 < 600 ? 1 : Math.max(0, 1 - (el0 - 600) / 400);
      lineIn = q;
      if (fo > 0) {
        var rg = grp(cg, { transform: "translate(" + lm[0].toFixed(1) + "," + lm[1].toFixed(1) + ") rotate(" + angOf(a2, b2).toFixed(2) + ")", "pointer-events": "none", opacity: (0.85 * fo).toFixed(3) });
        el("rect", { x: -560, y: 0, width: 1120, height: 62, rx: 8, fill: tex("ruler_tex"), "fill-opacity": 0.85, stroke: "#4E81B6", "stroke-width": 2.5 }, rg);
        el("line", { x1: -560, y1: 0, x2: 560, y2: 0, stroke: "#1B3A5A", "stroke-width": 3 }, rg);
      }
      gline(cg, subP(lm, mulP(lu, 2500 * q)), addP(lm, mulP(lu, 2500 * q)), res && res.right && res.eq ? C.good : C.ink, 7);
      if (el0 < 1100) anim = true;
    }
    /* A and B, the crossing dots, and the foot M with its marks */
    dotsDone.forEach(function (dd) {
      dd.pts.forEach(function (pt, j) {
        if (r.up && j) return;   /* the last round shows only the side above AB */
        var q = S2(pt), lab = dd.cls === "touch" ? "" : (r.accum ? (dd.ki ? "Q" : "P") : (j ? "Q" : "P"));
        var tA = mulP(unitP(subP(A, Bs)), 40);   /* towards A: the open wedge between the two arcs */
        pointDot(g, q, lab, { r: 13, fill: dd.cls === "touch" ? C.good : C.brand, dx: tA[0] + (tA[0] < 0 ? -2 : 2), dy: tA[1] + 10, anchor: tA[0] < 0 ? "end" : "start" });
      });
    });
    if (res && lineIn >= 1) {
      var M = S2(res.M), p1w = S2(w.line.p1), p2w = S2(w.line.p2), up = p1w[1] <= p2w[1] ? p1w : p2w, lv = unitP(subP(up, M)), xsC = [], am = res.am, dd2 = r.d;
      ks.forEach(function (key) { var pr = w.pairs[key]; if (!pr) return; if (pr.A) xsC.push(pr.A.r); if (pr.B) xsC.push(dd2 - pr.B.r); });   /* cm from A where an arc crosses AB */
      var gapM = xsC.reduce(function (m, x) { return Math.min(m, Math.abs(x - am) * k); }, 1e9);
      if (res.right) rightAngleMark(g, M, Bs, up, clampN(gapM * 0.6, 22, 34), C.good);
      /* the equal marks: where they sit clear of every arc crossing (and of the ends), the same distance either side of M when AM = MB */
      var free = function (x, lo, hi) { return xsC.reduce(function (m, c) { return Math.min(m, Math.abs(c - x)); }, Math.min(x - lo, hi - x)); };
      var tk1 = am / 2, tk2 = am + (dd2 - am) / 2, bestC = -1, sOff;
      for (sOff = 0.12; sOff <= 0.88; sOff += 0.02) {
        var c1 = res.eq ? Math.min(free(am - sOff * am, 0, am), free(am + sOff * am, am, dd2)) : free(sOff * am, 0, am);
        if (c1 > bestC + 1e-9) { bestC = c1; tk1 = am - sOff * am; tk2 = res.eq ? am + sOff * am : tk2; }
      }
      if (!res.eq) { bestC = -1; for (sOff = 0.12; sOff <= 0.88; sOff += 0.02) { var c2 = free(am + sOff * (dd2 - am), am, dd2); if (c2 > bestC + 1e-9) { bestC = c2; tk2 = am + sOff * (dd2 - am); } } }
      [[tk1, 1], [tk2, res.eq ? 1 : 2]].forEach(function (t) { var tp = addP(A, mulP(u, t[0] * k)); equalTicks(g, subP(tp, u), addP(tp, u), t[1], C.accentDark); });
      /* the letter M: the clearest spot round M (off the arcs, the line and AB, outside the right-angle mark); on the ruler line just below M when nowhere is clear */
      var mClr = function (c0) {
        var m = 1e9; arcsShown.forEach(function (a3) { m = Math.min(m, Math.abs(dist(c0, a3.c) - a3.R) / 28); });
        m = Math.min(m, Math.abs((c0[0] - A[0]) * u[1] - (c0[1] - A[1]) * u[0]) / 26, Math.abs((c0[0] - M[0]) * lv[1] - (c0[1] - M[1]) * lv[0]) / 26);
        return m;
      }, bestM = null, bs = 0.99;
      [46, 62].forEach(function (rad) { [45, 135, 225, 315].forEach(function (deg) {
        var dv = [Math.cos(deg * D2R), Math.sin(deg * D2R)], cM = addP(M, mulP(dv, rad));
        if (dotP(dv, u) > 0 && dotP(dv, lv) > 0) return;   /* the right-angle mark's corner */
        var sc = mClr(cM); if (sc > bs) { bs = sc; bestM = cM; }
      }); });
      if (bestM) pointDot(g, M, "M", { r: 10, fill: C.ink, dx: bestM[0] - M[0], dy: bestM[1] - M[1] + 11, anchor: "middle" });
      else { var dn = lv[1] > 0 ? lv : mulP(lv, -1); pointDot(g, M, "M", { r: 10, fill: C.ink, dx: dn[0] * 50, dy: dn[1] * 50 + 11, anchor: "middle" }); }
    }
    var pcur = isPairStep(r, id) ? w.pairs[id] : w.pairs[ks[ks.length - 1]];
    ["A", "B"].forEach(function (wh) {
      var C0 = wh === "A" ? A : Bs, tapOn = isPairStep(r, id) && !S.closed && !(w.pairs[id] && w.pairs[id][wh]);
      if (tapOn) el("circle", { cx: C0[0], cy: C0[1], r: 36, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, g);
      pointDot(g, C0, wh, wh === "A" ? { dx: -42, dy: -18, fill: C.ink, ink: C.ink } : { dx: 20, dy: -18, fill: C.ink, ink: C.ink });
    });
    compass.forEach(function (cm) { compassDraw(g, cm.c, cm.tip, { leg: Math.max(cm.r * 1.15, 230), view: 0.5, pencil: cm.col }); });
    if (anim) tween(ARC_MS + 80);
    if (pk) return;
    /* the control panel: radius, Join, Reset, and the radii of the arcs drawn so far */
    var off = S.closed;
    txt(g, tr("radiusW"), px, 54, { size: "micro", weight: REG, fill: C.inkSoft });
    stepper(g, "rad", px, 70, 330, 104, cmS(w.r), function () { setRadius(-0.5); }, function () { setRadius(0.5); }, { off: off || join, minusOff: w.r <= 0.5, plusOff: w.r >= P.rmax });
    var canJoin = join && !off && !w.line && !!lineOf(r, w), canReset = !off && (join ? !!w.line : !!w.pairs[id]);
    mkIconBtn(g, "join", "Join with the ruler", px, 186, 205, 104, function (gg, x0, y0, col) {
      gline(gg, [x0 - 14, y0 + 12], [x0 + 14, y0 - 12], col, 6); el("circle", { cx: x0 - 14, cy: y0 + 12, r: 7, fill: col }, gg); el("circle", { cx: x0 + 14, cy: y0 - 12, r: 7, fill: col }, gg);
    }, tr("join"), doJoin, { kind: "primary", size: "prompt", disabled: !canJoin });
    mkIconBtn(g, "reset", "Reset this step", px + 217, 186, 113, 104, function (gg, x0, y0, col) { turnIcon(gg, x0, y0, col, false, 1.25); }, null, resetStep, { kind: "ghost", size: "prompt", disabled: !canReset });
    pill2(g, px, 302, 330, 48, tr("arcA", { v: pcur && pcur.A ? cmS(pcur.A.r) : "–" }), { size: "micro" });
    pill2(g, px, 358, 330, 48, tr("arcB", { v: pcur && pcur.B ? cmS(pcur.B.r) : "–" }), { size: "micro" });
  },
  geo: function () { return { A: G.Ap, B: G.Bp, k: G.k, rmax: G.rmax, r: S.w.r }; },
  pillKeys: { sayArcs: 0, saySet: { r: 4 }, sayArcs5: { a: 4, b: 3 }, sayJoin: 0, sayPick: 0, mArc1: { p: "A", q: "B" }, mCross: 0, mMiss: 0, mTouchM: 0, mGapSay: { g: 1 }, mTouchSay: 0, mTap: 0, mLaid: 0,
    rSmall: { r: 2, g: 1 }, rTouch: { r: 2.5 }, rPair: { r: 4 }, rJoinEq: { v: 4.75, a: 90 }, rJoinUn: { x: 3.2, y: 1.8 }, rPick: 0, rPickRad: { h: 2.5 }, rPickMid: { v: 4.75 }, rPickNo: 0,
    mPick: 0, mPickRad: 0, ansPick: 0, mSame: 0, mRad: { a: 4, b: 3 }, mSet: { r: 2.5 }, ansSet: { a: 5.5, b: 5.5 }, hRad1: 0, hRad2: 0, hSpec: { d: 9.5, r: 5.5 }, hR5b: 0, hR5c: { a: 4, b: 3 },
    hP2: 0, hP3: { r: 4 }, hS1: 0, hS2: { r: 2.5 }, hS3: 0, hJ1: 0, hJ2: 0, hJ3: 0, hPk1: 0, hPk2: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "perpendicular_bisector_bench" });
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
