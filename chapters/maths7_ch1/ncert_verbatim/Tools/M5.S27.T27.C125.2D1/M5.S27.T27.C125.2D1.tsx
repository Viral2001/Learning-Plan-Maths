// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch1_viral_newtools/class7_ch1_halve_and_double.html ("Halve and Double", M5.S27.T27.C125.2D1; the HTML's own id was class7_ch1_halve_and_double).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M5.S27.T27.C125.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Halve and Double board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Halve and Double"></svg>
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
/* Halve and Double · M5.S27.T27.C125.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 1 Large Numbers Around Us.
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
var TOOL_ID = "M5.S27.T27.C125.2D1", DONE_ID = TOOL_ID + ".DONE";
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
  /* opt-in: ENG.checkCue(r,id,w) true => a 3-pulse halo round Check (same bounded cue as Next), for "it is right, now press Check" */
  if (hasBtn && ready() && ENG.checkCue && ENG.checkCue(r, id, S.w)) el("rect", { x: 1536 - 24 - 220 - 6, y: 108 + th / 2 - 32 - 6, width: 232, height: 76, rx: 32, fill: "none", stroke: C.accentLight, "stroke-width": 5, class: "np-halo" }, g);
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
var SAVE_KEY = "c7ch1:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Halve and Double
// KEY: halve_and_double
// PICS: hero_halve

/* NCERT Ganita Prakash Grade 7 ch 1, "A Multiplication Shortcut". Learning object: a PRODUCT LINE of number cards.
   Halving one card and doubling another keeps the product; pairing cards whose product is 10, 100 or 1,000 turns a long product into a number followed by zeros.
   The child taps or drags cards, presses Halve / Double / Pair, and the running product box shows what stays equal. */
Object.assign(STR, {
  title: ["Halve and Double", "आधा करो, दोगुना करो", "અડધું કરો, બમણું કરો"],
  blurb: ["Halve one number, double another. The product stays the same.", "एक संख्या आधी करो, दूसरी दोगुनी। गुणनफल वही रहता है।", "એક સંખ્યા અડધી કરો, બીજી બમણી. ગુણાકાર એ જ રહે છે."],
  finishTitle: ["Long products made short", "लंबे गुणनफल छोटे हुए", "લાંબા ગુણાકાર ટૂંકા થયા"],
  bHalve: ["Halve", "आधा", "અડધું"], bDouble: ["Double", "दोगुना", "બમણું"], bPair: ["Pair", "जोड़ी", "જોડી"],
  prodW: ["Product", "गुणनफल", "ગુણાકાર"], sameW: ["Same", "वही", "એ જ"], nowW: ["Now {p}", "अब {p}", "હવે {p}"],
  lineK: ["Line {k}", "पंक्ति {k}", "લીટી {k}"], lineW: ["Line {k} of {n}", "पंक्ति {k} / {n}", "લીટી {k} / {n}"], movesW: ["Moves: {n}", "चालें: {n}", "ચાલ: {n}"],
  /* tasks */
  tPickT: ["Which two cards multiply to make {t}?", "कौन-से दो कार्ड गुणा करने पर {t} बनते हैं?", "કયા બે કાર્ડનો ગુણાકાર {t} થાય?"],
  tPairYN: ["Can {a} and {b} pair to make 10, 100 or 1,000?", "क्या {a} और {b} की जोड़ी 10, 100 या 1,000 बनाती है?", "શું {a} અને {b} ની જોડી 10, 100 કે 1,000 બનાવે છે?"],
  tBPair: ["Pair two cards to make {t}.", "दो कार्ड जोड़कर {t} बनाओ।", "બે કાર્ડની જોડી બનાવી {t} બનાવો."],
  tBHD: ["Halve one, double another. Make a {t} card.", "एक आधा, दूसरा दोगुना करो। {t} का कार्ड बनाओ।", "એક અડધું, બીજું બમણું કરો. {t} નું કાર્ડ બનાવો."],
  tBHDk: ["Line {k}: halve one, double another to make {t}.", "पंक्ति {k}: एक आधा, दूसरा दोगुना करके {t} बनाओ।", "લીટી {k}: એક અડધું, બીજું બમણું કરી {t} બનાવો."],
  tBAll: ["Pair the cards until one card is left.", "कार्ड जोड़ते जाओ, जब तक एक कार्ड बचे।", "એક કાર્ડ બાકી રહે ત્યાં સુધી જોડી બનાવો."],
  tZeros: ["{m} followed by how many zeros makes {P}?", "{m} के बाद कितने शून्य लगाने पर {P} बनता है?", "{m} પછી કેટલાં શૂન્ય લગાવતાં {P} બને?"],
  tSame: ["Both lines are done. Are the products equal?", "दोनों पंक्तियाँ पूरी हुईं। क्या गुणनफल बराबर हैं?", "બંને લીટી પૂરી થઈ. શું ગુણાકાર સરખા છે?"],
  /* options */
  oPairOf: ["{a} and {b}", "{a} और {b}", "{a} અને {b}"], oYes: ["Yes, they pair", "हाँ, जोड़ी बनती है", "હા, જોડી બને"], oNo: ["No, they do not", "नहीं, नहीं बनती", "ના, નથી બનતી"],
  oZero1: ["1 zero", "1 शून्य", "1 શૂન્ય"], oZeros: ["{n} zeros", "{n} शून्य", "{n} શૂન્ય"],
  oSameY: ["Yes, both {P}", "हाँ, दोनों {P}", "હા, બંને {P}"], oBigger: ["No, line {k} is bigger", "नहीं, पंक्ति {k} बड़ी है", "ના, લીટી {k} મોટી છે"],
  /* the pill: the stage prompt */
  sayPick: ["Look at the line. Pick an answer.", "पंक्ति देखो। उत्तर चुनो।", "લીટી જુઓ. જવાબ પસંદ કરો."],
  sayBuild: ["Tap cards, then press a button.", "कार्ड दबाओ, फिर बटन दबाओ।", "કાર્ડ ટેપ કરો, પછી બટન દબાવો."],
  /* the pill: actions on the board */
  mPick1: ["Tap a card first.", "पहले एक कार्ड दबाओ।", "પહેલાં એક કાર્ડ ટેપ કરો."],
  mPickOne: ["Choose just one card.", "सिर्फ़ एक कार्ड चुनो।", "ફક્ત એક કાર્ડ પસંદ કરો."],
  mPickTwo: ["Choose two cards to pair.", "जोड़ी के लिए दो कार्ड चुनो।", "જોડી માટે બે કાર્ડ પસંદ કરો."],
  mOdd: ["{v} is odd. Halve another card.", "{v} विषम है। दूसरा कार्ड आधा करो।", "{v} વિષમ છે. બીજું કાર્ડ અડધું કરો."],
  mHalved: ["Halved! Now double another card.", "आधा हुआ! अब दूसरा दोगुना करो।", "અડધું થયું! હવે બીજું બમણું કરો."],
  mDoubled: ["Doubled! Now halve another card.", "दोगुना हुआ! अब दूसरा आधा करो।", "બમણું થયું! હવે બીજું અડધું કરો."],
  mDoubleNow: ["Now double a card.", "अब एक कार्ड दोगुना करो।", "હવે એક કાર્ડ બમણું કરો."],
  mHalveNow: ["Now halve a card.", "अब एक कार्ड आधा करो।", "હવે એક કાર્ડ અડધું કરો."],
  mOther: ["Choose a different card.", "दूसरा कार्ड चुनो।", "બીજું કાર્ડ પસંદ કરો."],
  mFinish: ["Finish the move first.", "पहले चाल पूरी करो।", "પહેલાં ચાલ પૂરી કરો."],
  mBalanced: ["Balanced! The product is still {p}.", "संतुलन! गुणनफल अब भी {p} है।", "સંતુલન! ગુણાકાર હજી {p} છે."],
  mPaired: ["{a} × {b} = {p}. Joined!", "{a} × {b} = {p}। जुड़ गए!", "{a} × {b} = {p}. જોડાયાં!"],
  mNoPair: ["{a} × {b} = {p}. No pair.", "{a} × {b} = {p}। जोड़ी नहीं।", "{a} × {b} = {p}. જોડી નથી."],
  mPairedGo: ["{a} × {b} = {p}. Press Check!", "{a} × {b} = {p}। जाँचें दबाओ!", "{a} × {b} = {p}. તપાસો દબાવો!"],
  mBalancedGo: ["Balanced! Same product. Press Check.", "संतुलन! गुणनफल वही। जाँचें दबाओ।", "સંતુલન! ગુણાકાર એ જ. તપાસો દબાવો."],
  /* the "How to play" card, shown before the first question (g1-g4) and again before the first halve-and-double round (g1, g2, k3) */
  gTitle: ["How to play", "कैसे खेलें", "કેવી રીતે રમવું"], gGo: ["Let's go", "चलो शुरू करें", "ચાલો શરૂ કરીએ"],
  g1: ["Tap a card. Press ÷2 Halve.", "कार्ड दबाओ। ÷2 आधा दबाओ।", "કાર્ડ ટેપ કરો. ÷2 અડધું દબાવો."],
  g2: ["Tap another. Press ×2 Double.", "दूसरा दबाओ। ×2 दोगुना दबाओ।", "બીજું ટેપ કરો. ×2 બમણું દબાવો."],
  g3: ["The product stays the same.", "गुणनफल वही रहता है।", "ગુણાકાર એ જ રહે છે."],
  g4: ["Pair cards that make 10, 100 or 1,000.", "10, 100 या 1,000 बनाने वाले दो कार्ड जोड़ो।", "10, 100 કે 1,000 બનાવતાં બે કાર્ડ જોડો."],
  k3: ["Make a 10, 100 or 1,000 card. Press Check.", "10, 100 या 1,000 का कार्ड बनाओ। जाँचें दबाओ।", "10, 100 કે 1,000 નું કાર્ડ બનાવો. તપાસો દબાવો."],
  mUndo: ["Undone.", "वापस किया।", "પાછું કર્યું."],
  /* right / miss / answer */
  rPickT: ["Yes! Those two make {t}.", "हाँ! ये दोनों {t} बनाते हैं।", "હા! આ બંને {t} બનાવે છે."],
  rYN: ["Right! {a} × {b} = {p}: no pair.", "सही! {a} × {b} = {p}: जोड़ी नहीं।", "સાચું! {a} × {b} = {p}: જોડી નથી."],
  rBuild: ["Well done! The product is still {p}.", "बहुत बढ़िया! गुणनफल अब भी {p} है।", "બહુ સરસ! ગુણાકાર હજી {p} છે."],
  rZero: ["{m} and {z} zeros make {P}.", "{m} और {z} शून्य से {P} बनता है।", "{m} અને {z} શૂન્યથી {P} બને."],
  rSame: ["Yes! Both lines make {P}.", "हाँ! दोनों पंक्तियों से {P} बनता है।", "હા! બંને લીટીથી {P} બને."],
  missPickT: ["Check the product of each pair.", "हर जोड़ी का गुणनफल जाँचो।", "દરેક જોડીનો ગુણાકાર તપાસો."],
  missYN: ["Multiply the two numbers first.", "पहले दोनों संख्याएँ गुणा करो।", "પહેલાં બંને સંખ્યાનો ગુણાકાર કરો."],
  missBuild: ["Not yet. Make a {t} card.", "अभी नहीं। {t} का कार्ड बनाओ।", "હજી નહીં. {t} નું કાર્ડ બનાવો."],
  missAll: ["Not yet. Pair until one is left.", "अभी नहीं। एक बचने तक जोड़ी बनाओ।", "હજી નહીં. એક બાકી રહે ત્યાં સુધી જોડી બનાવો."],
  missZero: ["Count the zeros again.", "शून्य फिर से गिनो।", "શૂન્ય ફરી ગણો."],
  missSame: ["Look at both product boxes.", "दोनों गुणनफल देखो।", "બંને ગુણાકાર જુઓ."],
  ansBuild: ["Here is the short line. Product {p}.", "यह रही छोटी पंक्ति। गुणनफल {p}।", "આ રહી ટૂંકી લીટી. ગુણાકાર {p}."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting, strategic, specific (the last also carries the answer) */
  hOr: ["Which two cards make 10, 100 or 1,000?", "कौन-से दो कार्ड 10, 100 या 1,000 बनाते हैं?", "કયા બે કાર્ડથી 10, 100 કે 1,000 બને?"],
  hStr: ["Halve one, double another to form a pair.", "एक आधा, दूसरा दोगुना करो; जोड़ी बनेगी।", "એક અડધું, બીજું બમણું કરો; જોડી બનશે."],
  hMulPairs: ["Multiply the two numbers of each pair.", "हर जोड़ी की दोनों संख्याएँ गुणा करो।", "દરેક જોડીની બંને સંખ્યાનો ગુણાકાર કરો."],
  h3Pair: ["Pair {a} × {b} = {t}.", "{a} × {b} = {t} की जोड़ी बनाओ।", "{a} × {b} = {t} ની જોડી બનાવો."],
  h3Pair2: ["{a} × {b} and {c} × {d} both make {t}.", "{a} × {b} और {c} × {d} दोनों {t} बनाते हैं।", "{a} × {b} અને {c} × {d} બંને {t} બનાવે છે."],
  h3HD: ["Double {a} to {b}, halve {c} to {d}.", "{a} को दोगुना: {b}, {c} को आधा: {d}।", "{a} ને બમણું: {b}, {c} ને અડધું: {d}."],
  hYN2: ["Work out {a} × {b}. Is it 10, 100, 1,000?", "{a} × {b} निकालो। क्या यह 10, 100, 1,000 है?", "{a} × {b} શોધો. શું તે 10, 100, 1,000 છે?"],
  hYN3: ["{a} × {b} = {p}. Not a pair.", "{a} × {b} = {p}। जोड़ी नहीं।", "{a} × {b} = {p}. જોડી નથી."],
  hz1: ["Look at the product box.", "गुणनफल का डिब्बा देखो।", "ગુણાકારનું ખાનું જુઓ."],
  hz2: ["Count the zeros after {m} in {P}.", "{P} में {m} के बाद के शून्य गिनो।", "{P} માં {m} પછીનાં શૂન્ય ગણો."],
  hz3: ["{P} is {m} and {z} zeros.", "{P} यानी {m} और {z} शून्य।", "{P} એટલે {m} અને {z} શૂન્ય."],
  hs1: ["Look at both product boxes.", "दोनों गुणनफल के डिब्बे देखो।", "બંને ગુણાકારનાં ખાનાં જુઓ."],
  hs2: ["Line 1 makes {P}. What about line 2?", "पंक्ति 1 से {P} बनता है। पंक्ति 2 से?", "લીટી 1 થી {P} બને. લીટી 2 થી?"],
  hs3: ["Both lines make {P}.", "दोनों पंक्तियों से {P} बनता है।", "બંને લીટીથી {P} બને."]
});

/* ---- helpers (all prefixed hd so they cannot meet a lib.js / shell.js name) ---- */
function hdI(n) {   /* Indian grouping: 176800 -> 1,76,800 ; 120000000 -> 12,00,00,000 */
  n = Math.round(+n); var s = String(Math.abs(n)), h, r;
  if (s.length > 3) { h = s.slice(-3); r = s.slice(0, -3); s = r.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + h; }
  return (n < 0 ? "-" : "") + s;
}
function hdIsPow(v) { return v >= 10 && /^10*$/.test(String(v)); }
function hdProd(vs) { return vs.reduce(function (a, b) { return a * b; }, 1); }
function hdEq(vs) { return vs.map(hdI).join(" × ") + " = " + hdI(hdProd(vs)); }
function hdChain(v, op, n) { var o = [hdI(v)], i; for (i = 0; i < n; i++) { v = op === "h" ? v / 2 : v * 2; o.push(hdI(v)); } return o.join(" → "); }
function hdIdx(w, id) { var i; for (i = 0; i < w.cards.length; i++) if (w.cards[i].id === id) return i; return -1; }
function hdLoad(r, w, k) {   /* put part k of the round on the board */
  w.cur = k; w.cards = r.parts[k].map(function (v) { return { id: ++w.nid, v: v }; }); w.K = hdProd(r.parts[k]);
  w.sel = []; w.pend = null; w.hist = []; w.pop = null; w.fx = null; w.drag = null; w.moves = 0; w.pairs = 0;
}
function hdPush(w) { w.hist.push(JSON.stringify({ c: w.cards, p: w.pend, m: w.moves, a: w.pairs })); }
function hdRefuse(text) { sfx.miss(); say(text, "miss"); }   /* a refused action: no try used, no star lost */
function hdGoal(r, w) {   /* the line is finished: a 10, 100, 1000 ... card and at most one other card (all of them merged for "single") */
  var vs = w.cards.map(function (c) { return c.v; }).filter(function (v) { return v !== 1; });
  return r.single ? (vs.length === 1 && hdIsPow(vs[0])) : (vs.length <= 2 && vs.some(hdIsPow));
}
var CL = [];   /* the live cards on the board now, {id,x,y,w,h,v}: the drag hit-test and geo() */
var HD_RR = [
  { steps: ["pickP", "build0", "pickR"], mode: "pair", parts: [[2, 1768, 50]], goal: [[1768, 100]], t: [100], P: 176800, m: 1768, z: 2, rot: 0,
    pickP: { kind: "pair", t: 100, opts: [[1768, 50], [2, 50], [2, 1768]], ai: 1 }, h3s: [["h3Pair", { a: 2, b: 50, t: 100 }]] },
  { steps: ["pickP", "build0", "pickR"], mode: "hd", parts: [[72, 125]], goal: [[9, 1000]], t: [1000], P: 9000, m: 9, z: 3, rot: 1,
    pickP: { kind: "yn", a: 72, b: 125 }, h3s: [["h3HD", { a: 125, b: 1000, c: 72, d: 9 }]] },
  { steps: ["pickP", "build0", "pickR"], mode: "all", single: true, parts: [[125, 40, 8, 25]], goal: [[1000000]], t: [1000], P: 1000000, m: 1, z: 6, rot: 2,
    pickP: { kind: "pair", t: 1000, opts: [[125, 8], [40, 8], [125, 40]], ai: 0 }, h3s: [["h3Pair2", { a: 125, b: 8, c: 40, d: 25, t: 1000 }]] },
  { steps: ["build0", "build1", "pickR"], mode: "hd", parts: [[25, 12], [25, 240]], goal: [[100, 3], [100, 60]], t: [100, 100], P: 6000, m: 60, z: 2, rot: 1,
    h3s: [["h3HD", { a: 25, b: 100, c: 12, d: 3 }], ["h3HD", { a: 25, b: 100, c: 240, d: 60 }]] },
  { steps: ["build0", "build1", "pickS"], mode: "hd", parts: [[250, 120], [2500, 12]], goal: [[1000, 30], [10000, 3]], t: [1000, 10000], P: 30000, rot: 0,
    h3s: [["h3HD", { a: 250, b: 1000, c: 120, d: 30 }], ["h3HD", { a: 2500, b: 10000, c: 12, d: 3 }]] }
];
var RR = HD_RR;

/* ---- the moves ---- */
function hdToggle(id) { var w = S.w, i = w.sel.indexOf(id); if (i >= 0) w.sel.splice(i, 1); else { w.sel.push(id); if (w.sel.length > 2) w.sel.shift(); } sfx.tick(); }
function hdAct(op) {   /* Halve ("h") or Double ("d"): one half of a move; the other half is the complementary press on ANOTHER card */
  var w = S.w, other = op === "h" ? "d" : "h", c, i;
  if (w.pend && w.pend.op === op) { hdRefuse(tr(op === "h" ? "mDoubleNow" : "mHalveNow")); return; }
  if (!w.sel.length) { hdRefuse(tr("mPick1")); return; }
  if (w.sel.length > 1) { hdRefuse(tr("mPickOne")); return; }
  i = hdIdx(w, w.sel[0]); if (i < 0) return; c = w.cards[i];
  if (op === "h" && c.v % 2) { hdRefuse(tr("mOdd", { v: hdI(c.v) })); return; }
  if (w.pend && w.pend.id === c.id) { hdRefuse(tr("mOther")); return; }
  hdPush(w); c.v = op === "h" ? c.v / 2 : c.v * 2; w.sel = []; w.fx = { id: c.id, tag: op === "h" ? "÷2" : "×2", at: now() };
  if (w.pend) { w.pend = null; w.moves++; sfx.ok(); say(hdGoal(roundOf(), w) ? tr("mBalancedGo") : tr("mBalanced", { p: hdI(w.K) }), "good"); }
  else { w.pend = { op: op, id: c.id }; sfx.fold(); say(tr(op === "h" ? "mHalved" : "mDoubled"), "info"); }
  tween(1700);
}
function hdPair(a, b) {   /* join two cards if their product is 10, 100, 1000 ...; otherwise they pop apart with the product shown */
  var w = S.w, i = hdIdx(w, a), j = hdIdx(w, b), va, vb, p, lo, hi, nc;
  if (i < 0 || j < 0 || i === j) return;
  if (w.pend) { w.sel = []; hdRefuse(tr("mFinish")); return; }
  va = w.cards[i].v; vb = w.cards[j].v; p = va * vb;
  if (!hdIsPow(p)) { w.pop = { a: a, b: b, p: p, at: now() }; w.sel = []; hdRefuse(tr("mNoPair", { a: hdI(va), b: hdI(vb), p: hdI(p) })); tween(3200); return; }
  hdPush(w); lo = Math.min(i, j); hi = Math.max(i, j); nc = { id: ++w.nid, v: p };
  w.cards.splice(hi, 1, nc); w.cards.splice(lo, 1); w.sel = []; w.pairs++; w.moves++; w.fx = { id: nc.id, tag: "", at: now() };
  sfx.ok(); say(tr(hdGoal(roundOf(), w) ? "mPairedGo" : "mPaired", { a: hdI(va), b: hdI(vb), p: hdI(p) }), "good"); tween(700);
}
function hdPairBtn() { var w = S.w; if (w.sel.length !== 2) { hdRefuse(tr("mPickTwo")); return; } hdPair(w.sel[0], w.sel[1]); }
function hdUndo() { var w = S.w, o; if (!w.hist.length) return; o = JSON.parse(w.hist.pop()); w.cards = o.c; w.pend = o.p; w.moves = o.m; w.pairs = o.a; w.sel = []; w.fx = null; w.pop = null; sfx.tick(); say(tr("mUndo"), "info"); }
function hdResetPart() { var w = S.w; if (!w.hist.length) return; hdLoad(roundOf(), w, w.cur); sfx.tick(); say(stageSay(), "info"); }
function hdCardAt(x, y, except) {
  var i, c; for (i = 0; i < CL.length; i++) { c = CL[i]; if (c.id !== except && x >= c.x && x <= c.x + c.w && y >= c.y && y <= c.y + c.h) return c.id; } return null;
}

/* ---- drawing ---- */
function hdRow(g, cards, x, y, aw, ch, live) {   /* a row of cards with x signs between; live = the child can tap / drag them */
  var w = S.w, n = cards.length, labs = cards.map(function (c) { return hdI(c.v); }), sizes = ["xl", "prompt", "label"], gap = 64, si, ws, sum = 0, tot = 0, i, size, out = [], cx, dragC = null, hov = null;
  for (si = 0; si < sizes.length; si++) {
    ws = labs.map(function (l) { return Math.max(104, measure(l, T[sizes[si]]) + 44); });
    sum = ws.reduce(function (a, b) { return a + b; }, 0); tot = sum + (n - 1) * gap;
    if (tot <= aw) break;
  }
  size = sizes[Math.min(si, sizes.length - 1)];
  if (tot > aw && n > 1) { gap = Math.max(40, (aw - sum) / (n - 1)); tot = sum + (n - 1) * gap; }
  cx = x + Math.max(0, (aw - tot) / 2);
  for (i = 0; i < n; i++) { out.push({ id: cards[i].id, x: cx, y: y, w: ws[i], h: ch, v: cards[i].v }); cx += ws[i] + gap; }
  for (i = 0; i < n - 1; i++) txt(g, "×", out[i].x + out[i].w + gap / 2, y + ch / 2 + 20, { size: "xl", anchor: "middle", fill: C.inkSoft, weight: REG });
  if (live && w.drag && w.drag.moved) { dragC = w.drag; hov = hdCardAt(dragC.x, dragC.y, dragC.id); }
  var late = null;
  out.forEach(function (q, k) {
    var c = cards[k], sel = live && w.sel.indexOf(c.id) >= 0, pend = live && w.pend && w.pend.id === c.id, pow = hdIsPow(c.v), dx = 0, dy = 0, dragged = dragC && dragC.id === c.id;
    if (live && w.pop && now() - w.pop.at < 700 && (w.pop.a === c.id || w.pop.b === c.id)) {   /* a refused pair: the two cards slam together, then spring apart */
      var oid = w.pop.a === c.id ? w.pop.b : w.pop.a, oq = out.filter(function (z) { return z.id === oid; })[0];
      if (oq) dx = ((oq.x + oq.w / 2) - (q.x + q.w / 2)) * 0.42 * (1 - ease((now() - w.pop.at) / 700));
    }
    if (dragged) {   /* a dashed slot stays; the card itself is drawn last, under the finger */
      el("rect", { x: q.x, y: q.y, width: q.w, height: q.h, rx: 24, fill: "none", stroke: C.hair, "stroke-width": 4, "stroke-dasharray": "6 12" }, g);
      late = { q: q, c: c, dx: dragC.x - (q.x + q.w / 2), dy: dragC.y - (q.y + q.h / 2) }; return;
    }
    hdCardDraw(g, q, c, size, { sel: sel, pend: pend, pow: pow, live: live, dx: dx, dy: dy, hov: hov === c.id });
  });
  if (late) hdCardDraw(g, late.q, late.c, size, { sel: true, pend: false, pow: hdIsPow(late.c.v), live: false, dx: late.dx, dy: late.dy, lift: true });
  if (live) CL = out;
  return out;
}
function hdCardDraw(g, q, c, size, o) {
  var w = S.w, fxp = w.fx && w.fx.id === c.id ? anim(w.fx.at, 500) : null, cg = grp(g, o.live ? { "data-drag": "card:" + c.id, style: "cursor:grab" } : { "pointer-events": "none", transform: o.dx || o.dy ? "translate(" + o.dx.toFixed(1) + "," + o.dy.toFixed(1) + ")" : null });
  if (o.live && o.dx) cg.setAttribute("transform", "translate(" + o.dx.toFixed(1) + ",0)");
  var inner = grp(cg, fxp ? { class: "np-pop", style: fxp } : {}), lift = o.lift ? 6 : 0;
  el("rect", { x: q.x + 4, y: q.y + 7 + lift, width: q.w, height: q.h, rx: 24, fill: "#1D2330", "fill-opacity": o.lift ? 0.2 : 0.13 }, inner);
  el("rect", { x: q.x, y: q.y - lift, width: q.w, height: q.h, rx: 24, fill: o.sel ? C.accentPale : o.pow ? C.warmPale : "#fff", stroke: o.hov ? C.good : o.sel ? C.accent : o.pend ? C.warm : o.pow ? C.warm : C.hair, "stroke-width": o.sel || o.pend || o.hov ? 7 : 4 }, inner);
  txt(inner, hdI(c.v), q.x + q.w / 2, q.y - lift + q.h / 2 + T[size] * 0.35, { size: size, anchor: "middle", fill: o.pow ? C.warmDark : C.ink });
  if (w.fx && w.fx.id === c.id && w.fx.tag && now() - w.fx.at < 1600 && !o.lift) {
    var tg = grp(g, { "pointer-events": "none" }); chip(tg, q.x + q.w / 2 + (o.dx || 0), q.y - 30, w.fx.tag, { size: "micro", fill: C.warmPale, stroke: C.warm, ink: C.warmDark, minw: 84 });
  }
}
function hdProdBox(g, x, y, bwid, h, val, good, right, rightOk) {
  el("rect", { x: x, y: y, width: bwid, height: h, rx: 26, fill: good ? C.goodPale : C.accentPale, stroke: good ? C.good : C.accent, "stroke-width": 4 }, g);
  txt(g, tr("prodW"), x + 26, y + h / 2 + 11, { size: "micro", weight: REG, fill: C.inkSoft });
  txt(g, val, x + bwid / 2, y + h / 2 + 20, { size: "xl", anchor: "middle", fill: good ? C.goodDark : C.accentDark, maxw: bwid - 400, sizes: ["xl", "prompt", "label"] });
  if (right) {
    var rw = measure(right, T.micro);
    if (rightOk) { tickMark(g, x + bwid - 26 - rw - 28, y + h / 2, 20, C.good); txt(g, right, x + bwid - 26, y + h / 2 + 11, { size: "micro", anchor: "end", fill: C.goodDark }); }
    else txt(g, right, x + bwid - 26, y + h / 2 + 11, { size: "micro", anchor: "end", fill: C.warmDark });
  }
}
function hdCompareView(g, bw, bh, ax, aw) {   /* the two finished lines, side by side in rows, each with its own product */
  var w = S.w, ch = 110, tot = 2 * ch + 50, y0 = 26 + Math.max(10, (bh - 52 - tot) / 2), k;
  for (k = 0; k < 2; k++) {
    var vs = w.fin[k] || [], y = y0 + k * (ch + 50), P = hdProd(vs);
    txt(g, tr("lineK", { k: k + 1 }), ax + 8, y + ch / 2 + 11, { size: "micro", weight: REG, fill: C.inkSoft });
    hdRow(g, vs.map(function (v) { return { id: -1, v: v }; }), ax + 150, y, aw - 150 - 320, ch, false);
    pill2(g, ax + aw - 300, y + (ch - 72) / 2, 300, 72, "= " + hdI(P), { size: "prompt", fill: C.accentPale, stroke: C.accent, ink: C.accentDark });
  }
}

function hdMini(g, x, cy, w, label, o) {   /* a small card for the guide pictures */
  o = o || {}; el("rect", { x: x, y: cy - 30, width: w, height: 60, rx: 14, fill: o.fill || "#fff", stroke: o.stroke || C.hair, "stroke-width": 3 }, g);
  txt(g, label, x + w / 2, cy + 11, { size: "micro", anchor: "middle", fill: o.ink || C.ink });
}
function hdArrow(g, x, cy, len) { el("path", { d: "M" + x + " " + cy + " h" + len + " m-12 -12 l12 12 l-12 12", fill: "none", stroke: C.accent, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var w = { nid: 0, fin: [], cur: 0, cards: [], sel: [], pend: null, hist: [], pop: null, fx: null, drag: null, moves: 0, pairs: 0, K: r.P };
    hdLoad(r, w, 0);
    return w;
  },
  onStep: function (r, id, w) {
    if (w.cur != null && r.parts && w.cards) w.fin[w.cur] = w.cards.map(function (c) { return c.v; });
    if (id.indexOf("build") === 0) { var k = +id.slice(5); if (k !== w.cur) hdLoad(r, w, k); }
  },
  task: function (r, id, w) {
    if (id === "pickP") { var p = r.pickP; return p.kind === "pair" ? tr("tPickT", { t: hdI(p.t) }) : tr("tPairYN", { a: hdI(p.a), b: hdI(p.b) }); }
    if (id === "pickR") return tr("tZeros", { m: hdI(r.m), P: hdI(r.P) });
    if (id === "pickS") return tr("tSame");
    if (r.mode === "all") return tr("tBAll");
    if (r.mode === "pair") return tr("tBPair", { t: hdI(r.t[0]) });
    return r.parts.length > 1 ? tr("tBHDk", { k: w.cur + 1, t: hdI(r.t[w.cur]) }) : tr("tBHD", { t: hdI(r.t[0]) });
  },
  say: function (r, id) { return isPick(id) ? tr("sayPick") : tr("sayBuild"); },
  ready: function (r, id, w) {
    return !w.drag && !w.pend && (w.moves > 0 || w.pairs > 0);
  },
  checkCue: function (r, id, w) { return id.indexOf("build") === 0 && !w.pend && !w.drag && hdGoal(r, w); },   /* the line is right: halo the Check button */
  guideKey: function (r) { return r.mode === "hd" ? "hd" : "i"; },
  guide: function (r) {
    return r.mode === "hd" ? [{ pic: "halve", t: tr("g1") }, { pic: "double", t: tr("g2") }, { pic: "check", t: tr("k3") }]
      : [{ pic: "halve", t: tr("g1") }, { pic: "double", t: tr("g2") }, { pic: "same", t: tr("g3") }, { pic: "pair", t: tr("g4") }];
  },
  guideArt: function (g, pic, cx, cy) {
    var x0;
    if (pic === "halve" || pic === "double") {   /* 72 -> 36 / 125 -> 250 */
      var h = pic === "halve", cw = h ? 60 : 74; x0 = cx - (2 * cw + 34) / 2;   /* 4 cards share a 1050-wide board: each picture stays under ~190 units */
      hdMini(g, x0, cy, cw, h ? "72" : "125"); hdArrow(g, x0 + cw + 4, cy, 26); hdMini(g, x0 + cw + 34, cy, cw, h ? "36" : "250", { fill: C.warmPale, stroke: C.warm, ink: C.warmDark });
      txt(g, h ? "÷2" : "×2", cx, cy - 42, { size: "micro", anchor: "middle", fill: C.warmDark });
    } else if (pic === "same") {   /* the product box with its tick */
      el("rect", { x: cx - 85, y: cy - 32, width: 170, height: 64, rx: 18, fill: C.goodPale, stroke: C.good, "stroke-width": 3 }, g);
      tickMark(g, cx - 48, cy, 20, C.good); txt(g, tr("sameW"), cx + 20, cy + 11, { size: "micro", anchor: "middle", fill: C.goodDark });
    } else if (pic === "pair") {   /* 2 and 50 join into 100 */
      x0 = cx - 99; hdMini(g, x0, cy, 38, "2"); hdMini(g, x0 + 42, cy, 54, "50"); hdArrow(g, x0 + 100, cy, 22); hdMini(g, x0 + 126, cy, 72, "100", { fill: C.warmPale, stroke: C.warm, ink: C.warmDark });
    } else {   /* check */
      el("rect", { x: cx - 90, y: cy - 32, width: 180, height: 64, rx: 26, fill: "url(#gAccent)" }, g); txt(g, tr("check"), cx, cy + 11, { size: "micro", anchor: "middle", fill: "#fff", maxw: 160 });
    }
  },
  judge: function (r, id, w) {
    if (w.pend) return { kind: "pend" };
    return hdGoal(r, w) ? null : { kind: "notyet" };
  },
  reveal: function (r, id, w) {
    w.cards = r.goal[w.cur].map(function (v) { return { id: ++w.nid, v: v }; }); w.pend = null; w.sel = []; w.moves = Math.max(1, w.moves); w.pop = null; w.fx = null; w.drag = null;
  },
  pick: function (r, id) {
    var p, opts, z;
    if (id === "pickP") {
      p = r.pickP;
      if (p.kind === "yn") return { opts: [tr("oYes"), tr("oNo")], ans: tr("oNo") };
      opts = p.opts.map(function (q) { return tr("oPairOf", { a: hdI(q[0]), b: hdI(q[1]) }); }); return { opts: opts, ans: opts[p.ai] };
    }
    if (id === "pickS") return { opts: [tr("oBigger", { k: 1 }), tr("oSameY", { P: hdI(r.P) }), tr("oBigger", { k: 2 })], ans: tr("oSameY", { P: hdI(r.P) }) };
    z = [r.z, r.z + 1, r.z - 1]; z = z.slice(r.rot).concat(z.slice(0, r.rot));
    var s = function (n) { return n === 1 ? tr("oZero1") : tr("oZeros", { n: n }); };
    return { opts: z.map(s), ans: s(r.z) };
  },
  truth: function (r) { return hdI(r.P); },
  msg: function (r, id, kind, j) {
    var w = S.w, p;
    if (id === "pickP") {
      p = r.pickP;
      if (kind === "right") return p.kind === "pair" ? tr("rPickT", { t: hdI(p.t) }) : tr("rYN", { a: hdI(p.a), b: hdI(p.b), p: hdI(p.a * p.b) });
      return kind === "ans" ? tr("ansPick") : tr(p.kind === "pair" ? "missPickT" : "missYN");
    }
    if (id === "pickR") return kind === "right" ? tr("rZero", { m: hdI(r.m), z: r.z, P: hdI(r.P) }) : kind === "ans" ? tr("ansPick") : tr("missZero");
    if (id === "pickS") return kind === "right" ? tr("rSame", { P: hdI(r.P) }) : kind === "ans" ? tr("ansPick") : tr("missSame");
    if (kind === "right") return tr("rBuild", { p: hdI(w.K) });
    if (kind === "ans") return tr("ansBuild", { p: hdI(w.K) });
    return j && j.kind === "pend" ? tr("mFinish") : r.single ? tr("missAll") : tr("missBuild", { t: hdI(r.t[w.cur]) });
  },
  hints: function (r, id, w) {
    var h, q;
    if (id === "pickP") {
      q = r.pickP;
      return q.kind === "pair" ? [tr("hOr"), tr("hMulPairs"), tr("h3Pair", { a: hdI(q.opts[q.ai][0]), b: hdI(q.opts[q.ai][1]), t: hdI(q.t) })]
        : [tr("hOr"), tr("hYN2", { a: hdI(q.a), b: hdI(q.b) }), tr("hYN3", { a: hdI(q.a), b: hdI(q.b), p: hdI(q.a * q.b) })];
    }
    if (id === "pickR") return [tr("hz1"), tr("hz2", { m: hdI(r.m), P: hdI(r.P) }), tr("hz3", { m: hdI(r.m), P: hdI(r.P), z: r.z })];
    if (id === "pickS") return [tr("hs1"), tr("hs2", { P: hdI(r.P) }), tr("hs3", { P: hdI(r.P) })];
    h = r.h3s[w.cur]; var sl = {}; for (q in h[1]) sl[q] = hdI(h[1][q]);
    return [tr("hOr"), tr("hStr"), tr(h[0], sl)];
  },
  working: function (r) {
    var rz = tr("rZero", { m: hdI(r.m || 0), z: r.z || 0, P: hdI(r.P) });
    if (r.mode === "pair") return [hdEq([2, 50]), hdEq([1768, 100]), rz];
    if (r.mode === "all") return [hdEq([125, 8]), hdEq([40, 25]), hdEq([1000, 1000]), rz];
    if (r.steps[2] === "pickS") return [hdChain(250, "d", 2) + "  |  " + hdChain(120, "h", 2), hdEq([1000, 30]), hdChain(2500, "d", 2) + "  |  " + hdChain(12, "h", 2), hdEq([10000, 3]), tr("rSame", { P: hdI(r.P) })];
    if (r.parts.length > 1) return [hdChain(25, "d", 2) + "  |  " + hdChain(12, "h", 2), hdEq([100, 3]), hdChain(25, "d", 2) + "  |  " + hdChain(240, "h", 2), hdEq([100, 60]), rz];
    return [hdChain(72, "h", 3) + "  |  " + hdChain(125, "d", 3), hdEq([9, 1000]), rz];
  },
  snap: function (r, w, id) {
    var o = { cards: w.cards.map(function (c) { return c.v; }), runningProduct: w.cards.length ? hdProd(w.cards.map(function (c) { return c.v; })) : null, keptProduct: w.K, moves: w.moves, pairs: w.pairs, selected: w.sel.map(function (s) { return hdIdx(w, s); }), cardIndex: w.cur };
    return o;
  },
  solve: function (r, id, w) {
    w.cards = r.goal[w.cur].map(function (v) { return { id: ++w.nid, v: v }; }); w.pend = null; w.sel = []; w.moves = Math.max(1, w.moves); w.pairs = Math.max(w.pairs, 1); w.drag = null;
  },
  wrong: function (r, id, w) {
    w.moves = Math.max(1, w.moves);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId();
    if (id.indexOf("build") !== 0) return;
    if (kind === "down" && name.indexOf("card:") === 0) w.drag = { id: +name.slice(5), x: x, y: y, moved: false };
    else if (kind === "move" && w.drag) { w.drag.x = x; w.drag.y = y; w.drag.moved = !!moved; }
    else if ((kind === "up" || kind === "cancel") && w.drag) {
      var d = w.drag, t; w.drag = null;
      if (kind === "cancel") return;
      if (!moved) hdToggle(d.id);
      else { t = hdCardAt(x, y, d.id); if (t != null) hdPair(d.id, t); }
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), build = id.indexOf("build") === 0, pw = 340, px = bw - 40 - pw, ax = 44, aw = (build ? px - 30 : bw - 40) - ax;
    CL = [];
    if (id === "pickS") { hdCompareView(g, bw, bh, ax, aw); return; }
    var blockH = 92 + 64 + 150 + 26 + 40, y0 = 26 + Math.max(10, (bh - 52 - blockH) / 2), bwid = Math.min(aw, 760), bx = ax + (aw - bwid) / 2, cy = y0 + 92 + 64, off = S.closed;
    var cur = w.cards.reduce(function (a, c) { return a * c.v; }, 1), pending = build && w.pend && cur !== w.K;
    hdProdBox(g, bx, y0, bwid, 92, hdI(w.K), false, build ? (pending ? tr("nowW", { p: hdI(cur) }) : tr("sameW")) : null, !pending);
    hdRow(g, w.cards, ax, cy, aw, 150, build && !off);
    if (build) {
      var cap = cy + 150 + 26 + 30;
      if (r.parts.length > 1) txt(g, tr("lineW", { k: w.cur + 1, n: r.parts.length }), ax + 8, cap, { size: "micro", weight: REG, fill: C.inkSoft });
      txt(g, tr("movesW", { n: w.moves }), ax + aw - 8, cap, { size: "micro", weight: REG, anchor: "end", fill: C.inkSoft });
      if (w.pop && now() - w.pop.at < 3000) {
        var pa = w.cards[hdIdx(w, w.pop.a)], pb = w.cards[hdIdx(w, w.pop.b)];
        if (pa && pb) chip(g, ax + aw / 2, cap - 11, hdI(pa.v) + " × " + hdI(pb.v) + " = " + hdI(w.pop.p), { size: "micro", fill: C.warmPale, stroke: C.warm, ink: C.warmDark, minw: 260 });
      }
      var py = 26 + (bh - 52 - 440) / 2, hOn = w.pend && w.pend.op === "d", dOn = w.pend && w.pend.op === "h";
      bbtn(g, "halve", "halve", px, py, pw, 104, "÷2  " + tr("bHalve"), function () { hdAct("h"); }, { kind: hOn ? "warm" : "ghost", size: "prompt", disabled: off });
      bbtn(g, "double", "double", px, py + 112, pw, 104, "×2  " + tr("bDouble"), function () { hdAct("d"); }, { kind: dOn ? "warm" : "ghost", size: "prompt", disabled: off });
      bbtn(g, "pair", "pair", px, py + 224, pw, 104, tr("bPair"), hdPairBtn, { kind: "primary", size: "prompt", disabled: off });
      bbtn(g, "undo", "undo", px, py + 336, 164, 104, tr("undo"), hdUndo, { kind: "ghost", size: "label", disabled: off || !w.hist.length });
      bbtn(g, "reset", "reset", px + 176, py + 336, 164, 104, tr("reset"), hdResetPart, { kind: "ghost", size: "label", disabled: off || !w.hist.length });
    }
  },
  geo: function () { return { cards: CL.map(function (c) { return { id: c.id, v: c.v, cx: c.x + c.w / 2, cy: c.y + c.h / 2, w: c.w, h: c.h }; }), sel: S.w.sel.slice(), pend: S.w.pend, K: S.w.K, moves: S.w.moves }; },
  pillKeys: { sayPick: 0, sayBuild: 0, sayMake: 0, mPick1: 0, mPickOne: 0, mPickTwo: 0, mOdd: { v: "10,00,001" }, mHalved: 0, mDoubled: 0, mDoubleNow: 0, mHalveNow: 0, mOther: 0, mFinish: 0,
    mBalanced: { p: "12,00,00,000" }, mBalancedGo: 0, mPairedGo: { a: "1,000", b: "1,000", p: "10,00,000" }, mPaired: { a: "1,000", b: "1,000", p: "10,00,000" }, mNoPair: { a: "1,768", b: "1,000", p: "17,68,000" }, mUndo: 0,
    rPickT: { t: "1,000" }, rYN: { a: "72", b: "125", p: "9,000" }, rBuild: { p: "10,00,000" }, rZero: { m: "1,768", z: 7, P: "12,00,00,000" }, rSame: { P: "30,000" },
    missPickT: 0, missYN: 0, missBuild: { t: "10,000" }, missAll: 0, missZero: 0, missSame: 0,
    ansBuild: { p: "10,00,000" }, ansPick: 0,
    hOr: 0, hStr: 0, hMulPairs: 0, h3Pair: { a: "1,768", b: "50", t: "1,000" }, h3Pair2: { a: "125", b: "8", c: "40", d: "25", t: "1,000" }, h3HD: { a: "2,500", b: "10,000", c: "240", d: "60" },
    hYN2: { a: "72", b: "125" }, hYN3: { a: "72", b: "125", p: "9,000" }, hz1: 0, hz2: { m: "1,768", P: "1,76,800" }, hz3: { m: "1,768", P: "1,76,800", z: 2 }, hs1: 0, hs2: { P: "30,000" }, hs3: { P: "30,000" } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "halve_and_double" });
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
