// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch13_viral_newtools/class7_ch13_zoomed_axis_bar_comparer.html ("Zoomed Axis Bar Comparer", M4.S23.T23.C100.2D1; the HTML's own id was class7_ch13_zoomed_axis_bar_comparer).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S23.T23.C100.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Zoomed Axis Bar Comparer board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Zoomed Axis Bar Comparer"></svg>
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
/* Zoomed Axis Bar Comparer · M4.S23.T23.C100.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 13 Connecting the Dots (statistics).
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
var TOOL_ID = "M4.S23.T23.C100.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch13:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Zoomed Axis Bar Comparer
// KEY: zoomed_axis_bar_comparer
// PICS: hero_zoomed

/* NCERT Ganita Prakash Grade 7 ch 13 "Connecting the Dots...", the chart that starts at 145 cm.
   Learning object: a BAR CHART with a movable axis start. Two bars stand on a vertical axis that may not begin at 0;
   the child predicts how many times taller the first bar looks, drags the axis start and watches the lengths and the length ratio change,
   and compares that with the true ratio of the values (value / value, read from the axis). Every number is computed in code from the card's data. */
Object.assign(STR, {
  title: ["Zoomed Axis Bar Comparer", "ज़ूम किए अक्ष पर दंडों की तुलना", "ઝૂમ કરેલા અક્ષ પર સ્તંભની સરખામણી"],
  blurb: ["Slide the axis start. Do the bars tell the truth?", "अक्ष की शुरुआत खिसकाओ। क्या दंड सच बताते हैं?", "અક્ષની શરૂઆત સરકાવો. શું સ્તંભ સાચું કહે છે?"],
  finishTitle: ["Bars on a zoomed axis", "ज़ूम किए अक्ष पर दंड", "ઝૂમ કરેલા અક્ષ પર સ્તંભ"],
  m: ["m", "मी", "મી"],
  first: ["First", "पहला", "પહેલો"], second: ["Second", "दूसरा", "બીજો"],
  timesE: ["{n} times", "{n} गुना", "{n} ગણું"], timesA: ["about {n} times", "लगभग {n} गुना", "લગભગ {n} ગણું"],
  bigE: ["{n} times as big", "{n} गुना बड़ा", "{n} ગણું મોટું"], bigA: ["about {n} times as big", "लगभग {n} गुना बड़ा", "લગભગ {n} ગણું મોટું"],
  axFrom: ["Axis from {n}", "अक्ष {n} से शुरू", "અક્ષ {n} થી શરૂ"],
  axisAt: ["Axis starts at {s}", "अक्ष {s} से शुरू होता है", "અક્ષ {s} થી શરૂ થાય છે"],
  axisLbl: ["Axis start", "अक्ष की शुरुआत", "અક્ષની શરૂઆત"],
  lookLbl: ["Looks (bar lengths)", "दिखता है (दंड की लंबाई)", "દેખાય છે (સ્તંભની લંબાઈ)"],
  trueLbl: ["True ratio (values)", "सही अनुपात (मान)", "સાચો ગુણોત્તર (મૂલ્ય)"],
  predLbl: ["The first bar looks this many times as tall:", "पहला दंड इतना गुना ऊँचा दिखता है:", "પહેલો સ્તંભ આટલા ગણો ઊંચો દેખાય છે:"],
  tol: ["Within 0.5 is fine.", "0.5 के भीतर ठीक है।", "0.5 ની અંદર ચાલશે."],
  zoomed: ["Zoomed", "ज़ूम", "ઝૂમ"], from0: ["From 0", "0 से", "0 થી"],
  tPred: ["How many times taller does the first bar look?", "पहला दंड कितना गुना ऊँचा दिखता है?", "પહેલો સ્તંભ કેટલા ગણો ઊંચો દેખાય છે?"],
  tDown: ["Slide the axis start down to 0.", "अक्ष की शुरुआत को 0 तक खिसकाओ।", "અક્ષની શરૂઆતને 0 સુધી સરકાવો."],
  tUp: ["Slide the axis start up to {s}.", "अक्ष की शुरुआत को {s} तक ऊपर खिसकाओ।", "અક્ષની શરૂઆતને {s} સુધી ઉપર સરકાવો."],
  tChoose: ["Pick a start that makes the {d} gap clear.", "ऐसी शुरुआत चुनो कि {d} का अंतर साफ़ दिखे।", "એવી શરૂઆત પસંદ કરો કે {d} નો તફાવત સ્પષ્ટ દેખાય."],
  tTrue: ["Truly, how many times as big is {a} as {b}?", "सच में {a}, {b} का कितना गुना है?", "ખરેખર {a} એ {b} કરતાં કેટલા ગણું છે?"],
  tHonest: ["Which axis start shows the honest picture?", "कौन-सी अक्ष शुरुआत सच्ची तस्वीर दिखाती है?", "કયો અક્ષ-આરંભ સાચું ચિત્ર બતાવે છે?"],
  tWords: ["In words: how do {a} and {b} truly compare?", "शब्दों में: {a} और {b} की सच्ची तुलना क्या है?", "શબ્દોમાં: {a} અને {b} ની સાચી સરખામણી શું છે?"],
  sayPred: ["Guess by looking, then press Check.", "देखकर अंदाज़ा लगाओ, फिर जाँचें दबाओ।", "જોઈને અંદાજ લગાવો, પછી તપાસો દબાવો."],
  sayDown: ["Drag the knob left until it shows 0.", "गोले को बाईं ओर 0 तक खींचो।", "ગોળાને ડાબી તરફ 0 સુધી ખેંચો."],
  sayUp: ["Drag the knob right to {s}.", "गोले को दाईं ओर {s} तक खींचो।", "ગોળાને જમણી તરફ {s} સુધી ખેંચો."],
  sayChoose: ["Drag the knob. Find a clear gap.", "गोला खींचो। अंतर साफ़ दिखाओ।", "ગોળો ખેંચો. તફાવત સ્પષ્ટ દેખાડો."],
  sayPick: ["Think about the real values. Pick one.", "असली मानों के बारे में सोचो। चुनो।", "સાચા મૂલ્ય વિશે વિચારો. પસંદ કરો."],
  rPred: ["Yes! Looks {n} times as tall.", "सही! यह {n} गुना ऊँचा दिखता है।", "સાચું! તે {n} ગણું ઊંચું દેખાય છે."],
  rDown: ["Axis at 0. Now the picture is honest!", "अक्ष 0 पर है। अब तस्वीर सच्ची है!", "અક્ષ 0 પર છે. હવે ચિત્ર સાચું છે!"],
  rUp: ["Zoomed again: it looks {n} times!", "फिर ज़ूम हुआ: {n} गुना दिखता है!", "ફરી ઝૂમ: {n} ગણું દેખાય છે!"],
  rChoose: ["Start {s}: looks {n} times. Truly {t}.", "शुरू {s}: {n} गुना दिखता है। सच में {t}।", "શરૂ {s}: {n} ગણું દેખાય. ખરેખર {t}."],
  rTrue: ["Right! {a} ÷ {b} is about {t}.", "सही! {a} ÷ {b} लगभग {t} है।", "સાચું! {a} ÷ {b} લગભગ {t} છે."],
  rHonest: ["Yes! Starting at 0 shows true size.", "सही! 0 से शुरू करने पर सही आकार दिखता है।", "સાચું! 0 થી શરૂ કરવાથી સાચું કદ દેખાય છે."],
  missPred: ["Bars are {x} and {y} above the axis.", "दंड अक्ष से {x} और {y} ऊपर हैं।", "સ્તંભ અક્ષથી {x} અને {y} ઉપર છે."],
  missDown: ["Not yet. Drag the knob all the way to 0.", "अभी नहीं। गोले को पूरा 0 तक खींचो।", "હજી નહીં. ગોળાને પૂરો 0 સુધી ખેંચો."],
  missUp: ["Not yet. Drag the knob right to {s}.", "अभी नहीं। गोले को दाईं ओर {s} तक खींचो।", "હજી નહીં. ગોળાને જમણી તરફ {s} સુધી ખેંચો."],
  missChoose: ["Move the start up: the gap is tiny.", "शुरुआत ऊपर करो: अंतर बहुत छोटा है।", "શરૂઆત ઉપર કરો: તફાવત બહુ નાનો છે."],
  missTrue: ["Divide the values: {a} ÷ {b}.", "मानों को भाग दो: {a} ÷ {b}।", "મૂલ્યોને ભાગો: {a} ÷ {b}."],
  missHonest: ["Look where the vertical line starts.", "देखो ऊर्ध्वाधर रेखा कहाँ से शुरू होती है।", "ઊભી રેખા ક્યાંથી શરૂ થાય છે તે જુઓ."],
  ansPred: ["Lengths show it: {x} ÷ {y} = {n}.", "लंबाइयाँ बताती हैं: {x} ÷ {y} = {n}।", "લંબાઈઓ બતાવે છે: {x} ÷ {y} = {n}."],
  ansDown: ["Here is the axis at 0.", "यह रहा 0 पर अक्ष।", "આ રહ્યો 0 પર અક્ષ."],
  ansUp: ["Here is the axis at {s}.", "यह रहा {s} पर अक्ष।", "આ રહ્યો {s} પર અક્ષ."],
  ansChoose: ["Try start {s}: it looks {n} times.", "शुरुआत {s} आज़माओ: {n} गुना दिखता है।", "શરૂઆત {s} અજમાવો: {n} ગણું દેખાય છે."],
  ansTrue: ["True ratio: {a} ÷ {b} = {t}.", "सही अनुपात: {a} ÷ {b} = {t}।", "સાચો ગુણોત્તર: {a} ÷ {b} = {t}."],
  ansHonest: ["Green: the axis from 0 is honest.", "हरा: 0 से शुरू अक्ष सच्चा है।", "લીલો: 0 થી શરૂ અક્ષ સાચો છે."],
  hWhere: ["Where does the vertical line start?", "ऊर्ध्वाधर रेखा कहाँ से शुरू होती है?", "ઊભી રેખા ક્યાંથી શરૂ થાય છે?"],
  hFrom: ["Measure each bar from the axis start.", "हर दंड को अक्ष की शुरुआत से नापो।", "દરેક સ્તંભ અક્ષની શરૂઆતથી માપો."],
  hDivLen: ["Divide the two lengths above the axis.", "अक्ष के ऊपर की दोनों लंबाइयों को भाग दो।", "અક્ષ ઉપરની બંને લંબાઈને ભાગો."],
  hDown: ["Drag the knob until it shows 0.", "गोले को तब तक खींचो जब तक 0 न दिखे।", "ગોળાને 0 દેખાય ત્યાં સુધી ખેંચો."],
  hUp: ["Drag the knob until it shows {s}.", "गोले को तब तक खींचो जब तक {s} न दिखे।", "ગોળાને {s} દેખાય ત્યાં સુધી ખેંચો."],
  hChoose: ["Start near the shorter bar's value.", "छोटे दंड के मान के पास से शुरू करो।", "નાના સ્તંભના મૂલ્યની નજીકથી શરૂ કરો."],
  hVal: ["Divide the values: {a} ÷ {b}.", "मानों को भाग दो: {a} ÷ {b}।", "મૂલ્યોને ભાગો: {a} ÷ {b}."],
  hZero: ["Bars compare fairly only from 0.", "दंडों की सही तुलना सिर्फ़ 0 से होती है।", "સ્તંભની સાચી સરખામણી ફક્ત 0 થી થાય."],
  hZero2: ["Which start makes bars match values?", "कौन-सी शुरुआत दंड को मान के बराबर बनाती है?", "કઈ શરૂઆત સ્તંભને મૂલ્ય જેટલો બનાવે?"],
  w1: ["Length above the axis = value − axis start.", "अक्ष के ऊपर की लंबाई = मान − अक्ष की शुरुआत।", "અક્ષ ઉપરની લંબાઈ = મૂલ્ય − અક્ષની શરૂઆત."],
  w2: ["Looks: {x} ÷ {y} = {n}.", "दिखता है: {x} ÷ {y} = {n}।", "દેખાય છે: {x} ÷ {y} = {n}."],
  w3: ["Truly: {a} ÷ {b} = {t}.", "सच में: {a} ÷ {b} = {t}।", "ખરેખર: {a} ÷ {b} = {t}."],
  w4: ["A zoomed axis exaggerates a small difference.", "ज़ूम किया अक्ष छोटे अंतर को बड़ा दिखाता है।", "ઝૂમ કરેલો અક્ષ નાના તફાવતને મોટો બતાવે છે."]
});

/* the six plan cards. vals = the card's own data; s0 = where the axis starts; top = the highest value on the axis; goal = where the slide step must end;
   smax/sstep = the slider; alt = the other start shown in the inset; pd = the prediction box's first value (never already right). */
var RR = [
  { steps: ["predict", "slide", "pickTrue"], vals: [165, 155], unit: 1, s0: 145, top: 170, goal: 0, smax: 150, sstep: 5, alt: 145, pd: 1 },
  { steps: ["predict", "slide", "pickHonest"], vals: [165, 155], unit: 1, s0: 0, top: 170, goal: 145, smax: 150, sstep: 5, alt: 145, pd: 3 },
  { steps: ["predict", "pickTrue"], vals: [160, 150], unit: 1, s0: 145, top: 165, pd: 1 },
  { steps: ["predict", "pickTrue"], vals: [12.5, 4.5], unit: 0, s0: 0, top: 14, pd: 1 },
  { steps: ["predict", "pickTrue"], vals: [300, 86], unit: 0, s0: 0, top: 320, pd: 1 },
  { steps: ["choose", "pickWords"], vals: [165, 155], unit: 1, s0: 0, top: 170, smax: 150, sstep: 5, alt: 140, pd: 1 }
];
var ZG = { tx0: 0, tx1: 1, yc: 0 }, ZCOL = [C.accent, C.coral], ZDK = [C.accentDark, C.coralDark];
function zLen(r, s, i) { return r.vals[i] - s; }
function zLook(r, s) { return zLen(r, s, 0) / zLen(r, s, 1); }
function zTrue(r) { return r.vals[0] / r.vals[1]; }
function zN(x) { return fmt(x, 2); }
function zExact(x) { return Math.abs(Math.round(x * 100) / 100 - x) < 1e-9; }
function zU(r) { return r.unit ? " " + tr("cm") : ""; }
function zV(r, i) { return fmt(r.vals[i], 1) + zU(r); }
function zTimes(x) { return tr(zExact(x) ? "timesE" : "timesA", { n: zN(x) }); }
function zBig(x) { return tr(zExact(x) ? "bigE" : "bigA", { n: zN(x) }); }
function zNice(x) { var c = [0.5, 1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500], i; for (i = 0; i < c.length; i++) if (c[i] >= x) return c[i]; return c[c.length - 1]; }
function zPredOn(r) { return r.steps[0] === "predict" && stepId() === "predict"; }   /* the prediction is still being made */
function zTrueOn(id) { return S.closed || id === "slide" || id === "choose" || id === "pickHonest"; }
function zSetS(v) { var w = S.w; if (v !== w.s) { w.s = v; w.moved = true; sfx.tick(); } }
function zSetX(x) {
  var r = roundOf(), f = clampN((x - ZG.tx0) / (ZG.tx1 - ZG.tx0), 0, 1);
  zSetS(clampN(Math.round(f * r.smax / r.sstep) * r.sstep, 0, r.smax));
}
function zPick(r, id) {
  var a = r.vals[0], b = r.vals[1], t = zTrue(r), look = zLook(r, r.s0), opts = [], seen = {}, i, k;
  function add(x, wide) { var key = zN(x); if (seen[key] || opts.length >= 3) return; seen[key] = 1; opts.push(wide ? zBig(x) : zTimes(x)); }
  if (id === "pickHonest") {
    var hs = [0, r.alt, 100]; hs.forEach(function (n) { opts.push(tr("axFrom", { n: n })); });
    return { opts: opts, ans: opts[0] };
  }
  var wide = id === "pickWords";
  add(t, wide); if (Math.abs(look - t) > 1e-9) add(look, wide); add(b / a, wide); add(a - b, wide);
  var ans = opts[0]; k = S.i % 3; opts.splice(0, 1); opts.splice(k, 0, ans);
  return { opts: opts, ans: ans };
}

/* ---- the chart: a vertical axis that starts at w.s, two bars standing on its bottom ---- */
function zChart(g, r, w, bw, bh, pk) {
  var s = w.s, top = r.top, cw = pk ? 470 : 640, x0 = 44, ax = x0 + 116, pr = x0 + cw, yt = 100, yb = bh - 112, ph = yb - yt, i;
  function Y(v) { return yb - (v - s) / (top - s) * ph; }
  var step = zNice((top - s) / 6), k0 = Math.ceil(s / step - 1e-9), kk, v, yy, id = stepId();
  var showLen = !zPredOn(r) || w.showLen;
  for (kk = k0; kk * step <= top + 1e-9; kk++) {   /* gridlines and the numbers on the axis */
    v = kk * step; yy = Y(v); if (Math.abs(v - s) < 1e-9 || yy > yb - 44) continue;
    gline(g, [ax, yy], [pr, yy], C.hair, 2);
    gline(g, [ax - 10, yy], [ax, yy], C.ink, 4);
    txt(g, fmt(v, 1), ax - 18, yy + 11, { size: "micro", anchor: "end", weight: REG, fill: C.inkSoft });
  }
  txt(g, fmt(s, 1), ax - 18, yb + 11, { size: "micro", anchor: "end", fill: s > 0 ? C.brand : C.ink });
  /* the axis; when it starts above 0 it is drawn broken, so the picture says so */
  if (s > 0) {
    gline(g, [ax, yt - 8], [ax, yb - 54], C.ink, 5);
    el("path", { d: "M" + ax + " " + (yb - 54) + " L" + (ax - 13) + " " + (yb - 45) + " L" + (ax + 13) + " " + (yb - 36) + " L" + (ax - 13) + " " + (yb - 27) + " L" + ax + " " + (yb - 20), fill: "none", stroke: C.brand, "stroke-width": 5, "stroke-linejoin": "round", "stroke-linecap": "round" }, g);
    gline(g, [ax, yb - 20], [ax, yb], C.ink, 5);
  } else gline(g, [ax, yt - 8], [ax, yb], C.ink, 5);
  var bwd = Math.min(150, (pr - ax) * 0.3), cs = [ax + (pr - ax) * 0.28, ax + (pr - ax) * 0.72];
  for (i = 0; i < 2; i++) gline(g, [ax, Y(r.vals[i])], [cs[i] - bwd / 2, Y(r.vals[i])], ZCOL[i], 3, "6 9").setAttribute("opacity", 0.7);   /* read the value across to the axis */
  gline(g, [ax, yb], [pr, yb], C.ink, 5);
  for (i = 0; i < 2; i++) {
    var yTop = Y(r.vals[i]), lenPx = yb - yTop;
    el("rect", { x: cs[i] - bwd / 2, y: yTop, width: bwd, height: lenPx, rx: 8, fill: ZCOL[i], "fill-opacity": 0.92, stroke: ZDK[i], "stroke-width": 3 }, g);
    txt(g, zV(r, i), cs[i], yTop - 14, { size: "label", anchor: "middle", fill: ZDK[i] });
    if (showLen) chip(g, cs[i], yb - Math.min(lenPx / 2, 50), fmt(zLen(r, s, i), 1) + zU(r), { size: "micro", stroke: ZCOL[i], ink: ZDK[i] });
    txt(g, tr(i ? "second" : "first"), cs[i], yb + 46, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft });
  }
}
function zRow(g, x, y, w, h, label, formula, result, col) {
  card(g, x, y, w, h, { r: 22, flat: true });
  el("rect", { x: x + 14, y: y + 16, width: 8, height: h - 32, rx: 4, fill: col }, g);
  txt(g, label, x + 38, y + 30, { size: "micro", weight: REG, fill: C.inkSoft, maxw: w - 56, sizes: ["micro"] });
  if (formula) txt(g, formula, x + 38, y + 68, { size: "label", fill: C.ink, maxw: w - 56 });
  txt(g, result, x + 38, y + 120, { size: "prompt", fill: col, maxw: w - 56, sizes: ["prompt", "label", "micro"] });
}
function zMini(g, r, s, x, y, w, h, title) {   /* the other picture: the same two values on an axis that starts somewhere else */
  card(g, x, y, w, h, { r: 22, flat: true });
  txt(g, title, x + w / 2, y + 38, { size: "micro", anchor: "middle", fill: C.inkSoft, maxw: w - 20, sizes: ["micro"] });
  var yb = y + h - 72, yt = y + 58, ph = yb - yt, bwd = 56, cs = [x + w * 0.3, x + w * 0.7], i;
  for (i = 0; i < 2; i++) {
    var hh = (r.vals[i] - s) / (r.top - s) * ph;
    el("rect", { x: cs[i] - bwd / 2, y: yb - hh, width: bwd, height: hh, rx: 6, fill: ZCOL[i], "fill-opacity": 0.85 }, g);
  }
  gline(g, [x + 20, yb], [x + w - 20, yb], C.ink, 4);
  txt(g, "× " + zN(zLook(r, s)), x + w / 2, y + h - 22, { size: "label", anchor: "middle", fill: C.ink, maxw: w - 24 });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { s: r.s0, pred: r.pd, touched: false, showLen: false, drag: false, moved: false }; },
  task: function (r, id) {
    var a = zV(r, 0), b = zV(r, 1);
    if (id === "predict") return tr("tPred");
    if (id === "slide") return r.goal ? tr("tUp", { s: r.goal }) : tr("tDown");
    if (id === "choose") return tr("tChoose", { d: fmt(r.vals[0] - r.vals[1], 1) + zU(r) });
    if (id === "pickHonest") return tr("tHonest");
    return tr(id === "pickWords" ? "tWords" : "tTrue", { a: a, b: b });
  },
  say: function (r, id) { return id === "predict" ? tr("sayPred") : id === "slide" ? (r.goal ? tr("sayUp", { s: r.goal }) : tr("sayDown")) : id === "choose" ? tr("sayChoose") : tr("sayPick"); },
  ready: function (r, id, w) { return id === "predict" ? w.touched : (id === "slide" || id === "choose") ? w.moved : true; },
  judge: function (r, id, w) {
    if (id === "predict") { if (Math.abs(w.pred - zLook(r, r.s0)) <= 0.5) return null; w.showLen = true; return { kind: "pred" }; }
    if (id === "slide") return w.s === r.goal ? null : { kind: "slide" };
    if (id === "choose") return zLook(r, w.s) >= 1.5 ? null : { kind: "low" };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "predict") { w.pred = clampN(Math.round(zLook(r, r.s0) * 2) / 2, 1, 8); w.showLen = true; }
    if (id === "slide") { w.s = r.goal; w.moved = true; }
    if (id === "choose") { w.s = r.alt; w.moved = true; }
  },
  onStep: function (r, id, w) { if (id === "pickTrue" && r.s0 > 0) w.s = r.s0; },   /* the zoomed chart comes back: its look is what the child must set against the true ratio */
  pick: function (r, id) { return zPick(r, id); },
  truth: function (r) { return r.steps[1] === "pickHonest" ? tr("axFrom", { n: 0 }) : r.steps[1] === "pickWords" ? zBig(zTrue(r)) : zTimes(zTrue(r)); },
  msg: function (r, id, kind, j) {
    var a = fmt(r.vals[0], 1), b = fmt(r.vals[1], 1), w = S.w, s0 = r.s0, look = zLook(r, id === "choose" ? w.s : s0);
    if (id === "predict") return kind === "right" ? tr("rPred", { n: zN(look) }) : kind === "ans" ? tr("ansPred", { x: fmt(zLen(r, s0, 0), 1), y: fmt(zLen(r, s0, 1), 1), n: zN(look) }) : tr("missPred", { x: fmt(zLen(r, s0, 0), 1), y: fmt(zLen(r, s0, 1), 1) });
    if (id === "slide") return kind === "right" ? (r.goal ? tr("rUp", { n: zN(zLook(r, r.goal)) }) : tr("rDown")) : kind === "ans" ? (r.goal ? tr("ansUp", { s: r.goal }) : tr("ansDown")) : (r.goal ? tr("missUp", { s: r.goal }) : tr("missDown"));
    if (id === "choose") return kind === "right" ? tr("rChoose", { s: w.s, n: zN(look), t: zN(zTrue(r)) }) : kind === "ans" ? tr("ansChoose", { s: r.alt, n: zN(zLook(r, r.alt)) }) : tr("missChoose");
    if (id === "pickHonest") return kind === "right" ? tr("rHonest") : kind === "ans" ? tr("ansHonest") : tr("missHonest");
    return kind === "right" ? tr("rTrue", { a: a, b: b, t: zN(zTrue(r)) }) : kind === "ans" ? tr("ansTrue", { a: a, b: b, t: zN(zTrue(r)) }) : tr("missTrue", { a: a, b: b });
  },
  hints: function (r, id) {
    var a = fmt(r.vals[0], 1), b = fmt(r.vals[1], 1);
    if (id === "predict") return [tr("hWhere"), tr("hFrom"), tr("hDivLen")];
    if (id === "slide") return [tr("hWhere"), tr("hFrom"), r.goal ? tr("hUp", { s: r.goal }) : tr("hDown")];
    if (id === "choose") return [tr("hWhere"), tr("hFrom"), tr("hChoose")];
    if (id === "pickHonest") return [tr("hWhere"), tr("hZero"), tr("hZero2")];
    return [tr("hWhere"), tr("hFrom"), tr("hVal", { a: a, b: b })];
  },
  working: function (r) {
    var s = r.steps[0] === "choose" ? S.w.s : r.s0, a = fmt(r.vals[0], 1), b = fmt(r.vals[1], 1);
    return [tr("w1"), tr("w2", { x: fmt(zLen(r, s, 0), 1), y: fmt(zLen(r, s, 1), 1), n: zN(zLook(r, s)) }), tr("w3", { a: a, b: b, t: zTimes(zTrue(r)) }), tr("w4")];
  },
  snap: function (r, w, id) {
    var look = zLook(r, w.s), shown = id !== "predict";
    return { axisStart: w.s, values: r.vals.slice(), lengthRatio: shown ? Math.round(look * 100) / 100 : null,
      trueRatio: zTrueOn(id) ? Math.round(zTrue(r) * 100) / 100 : null, prediction: r.steps[0] === "predict" ? w.pred : null };
  },
  solve: function (r, id, w) {
    if (id === "predict") { w.pred = clampN(Math.round(zLook(r, r.s0) * 2) / 2, 1, 8); w.touched = true; }
    if (id === "slide") { w.s = r.goal; w.moved = true; }
    if (id === "choose") { w.s = 140; w.moved = true; }
  },
  wrong: function (r, id, w) {
    if (id === "predict") { w.pred = clampN(zLook(r, r.s0) + 2, 1, 8); if (Math.abs(w.pred - zLook(r, r.s0)) <= 0.5) w.pred = 1; w.touched = true; }
    if (id === "slide") { w.s = r.goal ? 50 : 100; w.moved = true; }
    if (id === "choose") { w.s = 0; w.moved = true; }
  },
  introArt: function (g, x, y, w, h) {
    gline(g, [x + 90, y + 30], [x + 90, y + h - 40], C.ink, 5); gline(g, [x + 90, y + h - 40], [x + w - 60, y + h - 40], C.ink, 5);
    el("rect", { x: x + 160, y: y + 60, width: 110, height: h - 100, fill: C.accent }, g); el("rect", { x: x + 310, y: y + 130, width: 110, height: h - 170, fill: C.coral }, g);
  },
  pointer: function (kind, x, y, name) {
    var id = stepId(), w = S.w;
    if (id !== "slide" && id !== "choose") return;
    if (kind === "down" && name === "knob") { w.drag = true; zSetX(x); }
    else if (kind === "move" && w.drag) zSetX(x);
    else if (kind === "up" || kind === "cancel") w.drag = false;
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), px = pk ? 44 + 470 + 30 : 44 + 640 + 36, pw = bw - 44 - px, closed = S.closed;
    zChart(g, r, w, bw, bh, pk);
    var look = zLook(r, w.s), lookOn = id !== "predict" || closed, trueOn = zTrueOn(id), t = zTrue(r);
    var a = fmt(r.vals[0], 1), b = fmt(r.vals[1], 1);
    if (id === "predict") {   /* the prediction box: nothing is read out until the child has guessed */
      txt(g, tr("axisAt", { s: fmt(w.s, 1) }), px, 84, { size: "label", fill: w.s > 0 ? C.brand : C.ink, maxw: pw });
      wrapTxt(g, tr("predLbl"), px, 150, pw, { size: "micro", max: 2, lh: 38 });
      stepper(g, "pr", px, 230, Math.min(pw, 560), TOUCH, zTimes(w.pred), function () { w.pred = Math.max(1, w.pred - 0.5); w.touched = true; sfx.tick(); },
        function () { w.pred = Math.min(8, w.pred + 0.5); w.touched = true; sfx.tick(); }, { off: closed, minusOff: w.pred <= 1, plusOff: w.pred >= 8 });
      wrapTxt(g, tr("tol"), px, 388, pw, { size: "micro", max: 1 });
      return;
    }
    var rowsW = (!pk && (id === "slide" || id === "choose")) ? 440 : pw, ry = pk ? 84 : 46;
    zRow(g, px, ry, rowsW, 134, tr("lookLbl"), lookOn ? fmt(zLen(r, w.s, 0), 1) + " ÷ " + fmt(zLen(r, w.s, 1), 1) : "", lookOn ? zTimes(look) : "?", C.accentDark);
    zRow(g, px, ry + 142, rowsW, 134, tr("trueLbl"), trueOn ? a + " ÷ " + b : "", trueOn ? zTimes(t) : "?", C.goodDark);
    if (pk) return;
    if (id === "pickHonest") return;
    /* the other picture, beside the readouts */
    var other = w.s > 0 ? 0 : r.alt;
    if (other != null && other !== w.s) zMini(g, r, other, px + rowsW + 16, ry, pw - rowsW - 16, 276, tr(other > 0 ? "zoomed" : "from0"));
    /* the slider: two >=104 buttons round a track, and a knob that drags */
    var sy = bh - 44 - 148, yc = sy + 44 + TOUCH / 2, tx0 = px + TOUCH + 20 + 44, tx1 = px + pw - TOUCH - 20 - 44, kx = tx0 + (tx1 - tx0) * w.s / r.smax;
    ZG = { tx0: tx0, tx1: tx1, yc: yc };
    txt(g, tr("axisLbl"), px, sy + 26, { size: "micro", weight: REG, fill: C.inkSoft, maxw: pw });
    bbtn(g, "ax-", "less", px, sy + 44, TOUCH, TOUCH, "−", function () { zSetS(Math.max(0, w.s - r.sstep)); }, { kind: "ghost", size: "xl", disabled: closed || w.s <= 0 });
    bbtn(g, "ax+", "more", px + pw - TOUCH, sy + 44, TOUCH, TOUCH, "+", function () { zSetS(Math.min(r.smax, w.s + r.sstep)); }, { kind: "ghost", size: "xl", disabled: closed || w.s >= r.smax });
    gline(g, [tx0, yc], [tx1, yc], C.hair, 14);
    gline(g, [tx0, yc], [kx, yc], C.accentLight, 14);
    var hg = grp(g, { "data-drag": "knob" });   /* the handle goes LAST, so nothing drawn later can sit on top of it */
    el("rect", { x: tx0 - 44, y: yc - 52, width: tx1 - tx0 + 88, height: TOUCH, fill: "transparent" }, hg);
    el("circle", { cx: kx, cy: yc, r: 44, fill: C.accent, stroke: "#fff", "stroke-width": 5 }, hg);
    txt(hg, fmt(w.s, 1), kx, yc + 11, { size: "micro", anchor: "middle", fill: "#fff" });
  },
  geo: function () { var r = roundOf(), w = S.w; return { tx0: ZG.tx0, tx1: ZG.tx1, yc: ZG.yc, s: w.s, smax: r.smax, sstep: r.sstep }; },
  pts: function (id) { return isPick(id) ? [40, 20] : [60, 30]; },
  pillKeys: { sayPred: 0, sayDown: 0, sayUp: { s: 145 }, sayChoose: 0, sayPick: 0, rPred: { n: 2.78 }, rDown: 0, rUp: { n: 2.78 }, rChoose: { s: 140, n: 2.78, t: 1.07 }, rTrue: { a: 165, b: 155, t: 1.06 }, rHonest: 0,
    missPred: { x: 165, y: 155 }, missDown: 0, missUp: { s: 145 }, missChoose: 0, missTrue: { a: 165, b: 155 }, missHonest: 0, ansPred: { x: 165, y: 155, n: 1.06 }, ansDown: 0, ansUp: { s: 145 },
    ansChoose: { s: 140, n: 2 }, ansTrue: { a: 165, b: 155, t: 1.06 }, ansHonest: 0, hWhere: 0, hFrom: 0, hDivLen: 0, hDown: 0, hUp: { s: 145 }, hChoose: 0, hVal: { a: 165, b: 155 }, hZero: 0, hZero2: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "zoomed_axis_bar_comparer" });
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
