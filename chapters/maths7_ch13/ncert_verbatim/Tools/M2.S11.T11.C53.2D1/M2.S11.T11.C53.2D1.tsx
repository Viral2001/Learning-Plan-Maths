// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch13_viral_newtools/class7_ch13_outlier_pull_mean_median_tracker.html ("Outlier Pull Mean Median Tracker", M2.S11.T11.C53.2D1; the HTML's own id was class7_ch13_outlier_pull_mean_median_tracker).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S11.T11.C53.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Outlier Pull Mean Median Tracker board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Outlier Pull Mean Median Tracker"></svg>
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
/* Outlier Pull Mean Median Tracker · M2.S11.T11.C53.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 13 Connecting the Dots (statistics).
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
var TOOL_ID = "M2.S11.T11.C53.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Outlier Pull Mean Median Tracker
// KEY: outlier_pull_mean_median_tracker
// PICS: hero_outlier

/* NCERT Ganita Prakash Grade 7 ch 13, outliers and the median. Learning object: a DOT PLOT with one bright draggable dot, a triangle (mean) and a diamond (median)
   riding on two lanes under the number line, each leaving a trail. Predict which marker moves further, then drag the dot and read the two trails. */
Object.assign(STR, {
  title: ["Outlier Pull Mean Median Tracker", "माध्य–माध्यिका और बहिष्कृत मान", "સરેરાશ–મધ્યસ્થ અને અસામાન્ય મૂલ્ય"],
  blurb: ["Drag one dot far away. Watch the mean and median.", "एक बिंदु को दूर खींचो। माध्य और माध्यिका देखो।", "એક બિંદુને દૂર ખેંચો. સરેરાશ (mean) અને મધ્યસ્થ જુઓ."],
  finishTitle: ["An outlier pulls the mean, not the median", "बहिष्कृत मान माध्य को खींचता है, माध्यिका को नहीं", "અસામાન્ય મૂલ્ય સરેરાશને ખેંચે છે, મધ્યસ્થને નહીં"],
  nMean: ["Mean", "माध्य", "સરેરાશ"], nMed: ["Median", "माध्यिका", "મધ્યસ્થ"],
  moved: ["moved {d}", "बदलाव {d}", "ફેરફાર {d}"],
  wWith: ["With the dot", "बिंदु सहित", "બિંદુ સાથે"], wWithout: ["Without it", "बिंदु के बिना", "બિંદુ વગર"],
  btnRemove: ["Remove outlier", "बहिष्कृत मान हटाओ", "અસામાન્ય મૂલ્ય હટાવો"], btnBack: ["Put it back", "वापस रखो", "પાછું મૂકો"],
  uCm: ["cm", "सेमी", "સેમી"], uStories: ["stories", "कहानियाँ", "વાર્તાઓ"], uPages: ["pages", "पन्ने", "પાનાં"], uFeet: ["feet", "फ़ीट", "ફૂટ"],
  cx1: ["Family heights in cm", "परिवार की ऊँचाइयाँ (सेमी)", "પરિવારની ઊંચાઈ (સેમી)"],
  cx2: ["Stories read", "पढ़ी गई कहानियाँ", "વાંચેલી વાર્તાઓ"],
  cx3: ["Newspaper pages", "अख़बार के पन्ने", "છાપાનાં પાનાં"],
  cx4: ["Seven values", "सात मान", "સાત મૂલ્યો"],
  cx5: ["Six heights in cm", "छह ऊँचाइयाँ (सेमी)", "છ ઊંચાઈ (સેમી)"],
  cx6: ["Palm tree heights, feet", "ताड़ की ऊँचाई (फ़ीट)", "તાડની ઊંચાઈ (ફૂટ)"],
  sc1: ["Family", "परिवार", "પરિવાર"], sc2: ["Stories", "कहानियाँ", "વાર્તાઓ"], sc3: ["Newspaper", "अख़बार", "છાપું"],
  sc4: ["Seven values", "सात मान", "સાત મૂલ્યો"], sc5: ["Six heights", "छह ऊँचाइयाँ", "છ ઊંચાઈ"], sc6: ["Palm trees", "ताड़ के पेड़", "તાડનાં ઝાડ"],
  tPred: ["The bright dot will go to {t} {u}. Which marker moves further?", "चमकीला बिंदु {t} {u} पर जाएगा। कौन-सा चिह्न ज़्यादा खिसकेगा?", "ચમકતું બિંદુ {t} {u} પર જશે. કયું ચિહ્ન વધુ ખસશે?"],
  tPred2: ["Two dots go out to {a} and {b}. How far will the mean move?", "दो बिंदु {a} और {b} पर जाएँगे। माध्य कितना खिसकेगा?", "બે બિંદુ {a} અને {b} પર જશે. સરેરાશ કેટલી ખસશે?"],
  tDrag: ["Drag the bright dot to {t} {u}.", "चमकीले बिंदु को {t} {u} पर खींचो।", "ચમકતા બિંદુને {t} {u} પર ખેંચો."],
  tDrag2: ["Drag the two bright dots to {a} and {b}.", "दोनों चमकीले बिंदुओं को {a} और {b} पर खींचो।", "બંને ચમકતાં બિંદુઓને {a} અને {b} પર ખેંચો."],
  tBack: ["Now drag it back to {t} {u}.", "अब इसे वापस {t} {u} पर खींचो।", "હવે તેને પાછું {t} {u} પર ખેંચો."],
  tRemove: ["Press Remove outlier. Compare before and after.", "बहिष्कृत मान हटाओ। पहले और बाद की तुलना करो।", "અસામાન્ય મૂલ્ય હટાવો. પહેલાં અને પછીની સરખામણી કરો."],
  tMed: ["What is the median of these six heights?", "इन छह ऊँचाइयों की माध्यिका क्या है?", "આ છ ઊંચાઈનું મધ્યસ્થ શું છે?"],
  tResist: ["Which measure changes less with an outlier?", "बहिष्कृत मान से कौन-सा माप कम बदलता है?", "અસામાન્ય મૂલ્યથી કયું માપ ઓછું બદલાય છે?"],
  oMean: ["The mean", "माध्य", "સરેરાશ"], oMed: ["The median", "माध्यिका", "મધ્યસ્થ"], oSame: ["Both the same", "दोनों बराबर", "બંને સરખા"],
  oLot: ["A lot", "बहुत", "ઘણી"], oLittle: ["A little", "थोड़ा-सा", "થોડી"], oNone: ["Not at all", "बिलकुल नहीं", "બિલકુલ નહીં"],
  sPred: ["{c}. Predict first.", "{c}। पहले अनुमान लगाओ।", "{c}. પહેલાં અનુમાન કરો."],
  sDrag: ["Drop it within {t} of {x}. It snaps in.", "{x} के पास छोड़ो। {t} तक की चूक चलेगी।", "{x} ની પાસે છોડો. {t} સુધીની ભૂલ ચાલશે."],
  sDrag2: ["Drop each within {t} of its mark.", "हर एक को निशान के {t} के भीतर छोड़ो।", "દરેકને નિશાનની {t} અંદર છોડો."],
  sRemove: ["Press the button. Then compare.", "बटन दबाओ। फिर तुलना करो।", "બટન દબાવો. પછી સરખામણી કરો."],
  sPick: ["Think it through. Pick an answer.", "सोचो और उत्तर चुनो।", "વિચારો અને જવાબ પસંદ કરો."],
  mGoodPred: ["Good thinking. Now drag and check.", "बढ़िया सोच! अब खींचकर जाँचो।", "સરસ વિચાર! હવે ખેંચીને તપાસો."],
  mMissPred: ["Not quite. Watch the slow replay.", "ठीक नहीं। धीमा रीप्ले देखो।", "બરાબર નથી. ધીમું રીપ્લે જુઓ."],
  mAnsPred: ["Change: mean {a}, median {b}.", "बदलाव: माध्य {a}, माध्यिका {b}।", "ફેરફાર: સરેરાશ {a}, મધ્યસ્થ {b}."],
  rDrag: ["Mean moved {a}. Median moved {b}.", "माध्य का बदलाव {a}, माध्यिका का {b}।", "સરેરાશનો ફેરફાર {a}, મધ્યસ્થનો {b}."],
  rBack: ["Back again. The mean is {m} once more.", "वापस! माध्य फिर {m} हो गया।", "પાછા! સરેરાશ ફરી {m} થઈ."],
  rRemove: ["Without it: mean {a}, median {b}.", "इसके बिना: माध्य {a}, माध्यिका {b}।", "તેના વગર: સરેરાશ {a}, મધ્યસ્થ {b}."],
  rMed: ["Middle two: {a}, {b}. Median {m}.", "बीच के दो: {a}, {b}। माध्यिका {m}।", "વચ્ચેના બે: {a}, {b}. મધ્યસ્થ {m}."],
  rResist: ["Yes! The median hardly moves.", "हाँ! माध्यिका लगभग नहीं बदलती।", "હા! મધ્યસ્થ લગભગ બદલાતું નથી."],
  mMissMed: ["Sort the list. Find the middle two.", "सूची क्रम में लगाओ। बीच के दो खोजो।", "યાદી ક્રમમાં ગોઠવો. વચ્ચેના બે શોધો."],
  mMissRes: ["Which one stayed put each time?", "हर बार कौन-सा टिका रहा?", "દરેક વખતે કયું સ્થિર રહ્યું?"],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hP1: ["Which marker uses every value?", "कौन-सा चिह्न हर मान का उपयोग करता है?", "કયું ચિહ્ન દરેક મૂલ્ય વાપરે છે?"],
  hP2: ["Does the middle change if an end moves?", "छोर का मान हटे तो क्या बीच का मान बदलेगा?", "છેડાનું મૂલ્ય ખસે તો શું વચ્ચેનું બદલાશે?"],
  hP3: ["Bigger value, bigger total, bigger mean.", "बड़ा मान, बड़ा जोड़, बड़ा माध्य।", "મોટું મૂલ્ય, મોટો સરવાળો, મોટી સરેરાશ."],
  hD1: ["Press the bright dot and slide it.", "चमकीले बिंदु को दबाकर सरकाओ।", "ચમકતા બિંદુને દબાવીને સરકાવો."],
  hD2: ["Watch both markers under the line.", "रेखा के नीचे दोनों चिह्न देखो।", "રેખા નીચેનાં બંને ચિહ્નો જુઓ."],
  hD3: ["Stop at the dashed line at {x}.", "{x} की बिंदीदार रेखा पर रुको।", "{x} ની ટપકાંવાળી રેખા પર અટકો."],
  hD3b: ["Stop at the two dashed lines.", "दोनों बिंदीदार रेखाओं पर रुको।", "બંને ટપકાંવાળી રેખાઓ પર અટકો."],
  hR1: ["Press the Remove outlier button.", "'बहिष्कृत मान हटाओ' बटन दबाओ।", "'અસામાન્ય મૂલ્ય હટાવો' બટન દબાવો."],
  hR2: ["Compare the cards: with and without.", "दोनों कार्ड देखो: सहित और बिना।", "બંને કાર્ડ જુઓ: સાથે અને વગર."],
  hR3: ["Which changed more, mean or median?", "कौन ज़्यादा बदला, माध्य या माध्यिका?", "કયું વધુ બદલાયું, સરેરાશ કે મધ્યસ્થ?"],
  hM1: ["Sort the numbers, smallest first.", "संख्याएँ छोटी से बड़ी क्रम में लगाओ।", "સંખ્યાઓ નાનીથી મોટી ક્રમમાં ગોઠવો."],
  hM2: ["Six values: there is no single middle.", "छह मान हैं, बीच में एक मान नहीं।", "છ મૂલ્યો છે, વચ્ચે એક મૂલ્ય નથી."],
  hM3: ["Median = mean of the middle two values.", "माध्यिका = बीच के दो मानों का माध्य।", "મધ્યસ્થ = વચ્ચેનાં બે મૂલ્યોની સરેરાશ."],
  hZ1: ["Think about all six cases.", "छहों स्थितियों के बारे में सोचो।", "છએ કિસ્સાઓનો વિચાર કરો."],
  hZ2: ["Which marker hardly moved each time?", "हर बार कौन-सा चिह्न लगभग टिका रहा?", "દરેક વખતે કયું ચિહ્ન લગભગ સ્થિર રહ્યું?"],
  hZ3: ["The median stayed; the mean was pulled.", "माध्यिका टिकी रही, माध्य खिंच गया।", "મધ્યસ્થ સ્થિર રહ્યું, સરેરાશ ખેંચાઈ."],
  w1: ["The mean adds every value, so an outlier pulls it.", "माध्य हर मान जोड़ता है, इसलिए बहिष्कृत मान उसे खींचता है।", "સરેરાશ દરેક મૂલ્ય ઉમેરે છે, તેથી અસામાન્ય મૂલ્ય તેને ખેંચે છે."],
  w2: ["The median is the middle of the sorted list, so it hardly moves.", "माध्यिका क्रमबद्ध सूची का बीच का मान है, इसलिए वह लगभग नहीं खिसकती।", "મધ્યસ્થ ક્રમબદ્ધ યાદીનું વચ્ચેનું મૂલ્ય છે, તેથી તે લગભગ ખસતું નથી."],
  sSorted1: ["Sorted list: the middle value is boxed", "क्रमबद्ध सूची: बीच का मान डिब्बे में", "ક્રમબદ્ધ યાદી: વચ્ચેનું મૂલ્ય ખાનામાં"],
  sSorted2: ["Sorted list: the middle two are boxed", "क्रमबद्ध सूची: बीच के दो मान डिब्बे में", "ક્રમબદ્ધ યાદી: વચ્ચેનાં બે મૂલ્યો ખાનામાં"]
});

var PALM = [44, 46, 47, 48, 50, 51, 52, 53, 54, 54, 55, 55, 56, 56, 56, 56, 57, 57, 58, 58, 59, 59, 60, 60, 61, 62, 63, 66, 68];
var RR = [
  { cx: "cx1", sc: "sc1", u: "uCm", vals: [170, 173, 165, 175, 170], hl: [4], lo: 110, hi: 180, tol: 3, steps: ["pickPred", "drag", "remove"], t: { drag: [118] }, order: ["oMean", "oMed", "oSame"] },
  { cx: "cx2", sc: "sc2", u: "uStories", vals: [6, 8, 5, 15, 3, 0, 2, 7, 12, 15, 10, 5, 0, 8, 1], hl: [9], lo: 0, hi: 42, tol: 2, steps: ["pickPred", "drag", "remove"], t: { drag: [40] }, order: ["oMed", "oMean", "oSame"] },
  { cx: "cx3", sc: "sc3", u: "uPages", vals: [16, 18, 20, 22, 26, 16, 10], hl: [4], lo: 5, hi: 65, tol: 3, steps: ["pickPred", "drag", "back"], t: { drag: [60], back: [26] }, order: ["oSame", "oMean", "oMed"] },
  { cx: "cx4", sc: "sc4", u: "", vals: [20, 21, 22, 23, 24, 21, 23], hl: [5, 6], lo: 0, hi: 48, tol: 2, steps: ["pickPred", "drag"], t: { drag: [2, 45] }, pred: "cancel", order: ["oLot", "oLittle", "oNone"] },
  { cx: "cx5", sc: "sc5", u: "uCm", vals: [155, 160, 164, 165, 169, 173], hl: [5], lo: 150, hi: 205, tol: 3, steps: ["pickPred", "drag", "pickMed"], t: { drag: [200] }, order: ["oSame", "oMean", "oMed"] },
  { cx: "cx6", sc: "sc6", u: "uFeet", vals: PALM, hl: [28], lo: 36, hi: 104, tol: 3, steps: ["pickPred", "drag", "pickResist"], t: { drag: [100] }, order: ["oMean", "oSame", "oMed"], res: ["oSame", "oMed", "oMean"] }
];
var REP_MS = 3200, GEO = null, COL_MEAN = "#5B55E7", COL_MED = "#2E8540", COL_DOT = "#4E81B6", COL_HL = "#E8743B";

/* ---- the numbers: every mean / median / shift is computed here from the card's own data ---- */
function mean(a) { var s = 0; a.forEach(function (x) { s += x; }); return s / a.length; }
function median(a) { var b = a.slice().sort(function (x, y) { return x - y; }), n = b.length; return n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2; }
function numSort(a) { return a.slice().sort(function (x, y) { return x - y; }); }
function finalVals(r) { var v = r.vals.slice(); r.hl.forEach(function (i, k) { v[i] = r.t.drag[k]; }); return v; }
function shiftOf(r) {
  var f = finalVals(r), td = 0; r.hl.forEach(function (i, k) { td += Math.abs(r.t.drag[k] - r.vals[i]); });
  return { dm: Math.abs(mean(f) - mean(r.vals)), dd: Math.abs(median(f) - median(r.vals)), td: td };
}
function predAns(r) {
  var s = shiftOf(r);
  if (r.pred === "cancel") return s.dm < 1e-9 ? "oNone" : (s.dm / s.td < 0.05 ? "oLittle" : "oLot");
  return s.dm > s.dd + 1e-9 ? "oMean" : s.dd > s.dm + 1e-9 ? "oMed" : "oSame";
}
function shown(r, w) {   /* what the board draws: the live values, a replay in progress, or the set without the outlier */
  var list = [], f = 1, fin = null, i;
  if (w.rep) { f = now() - w.rep.t0 >= REP_MS ? 1 : 0; fin = finalVals(r); }   /* a replay shows the start while it runs (the board animates it itself), then the end */
  for (i = 0; i < r.vals.length; i++) {
    var hl = r.hl.indexOf(i) >= 0, v = w.rep ? r.vals[i] + (fin[i] - r.vals[i]) * f : w.v[i];
    if (hl && w.removed) continue;
    list.push({ i: i, v: v, hl: hl });
  }
  var vs = list.map(function (d) { return d.v; });
  return { list: list, mean: mean(vs), med: median(vs), f: f };
}
function withoutStat(r, w) { var vs = []; w.v.forEach(function (v, i) { if (r.hl.indexOf(i) < 0) vs.push(v); }); return { mean: mean(vs), med: median(vs) }; }
function unitOf(r) { return r.u ? tr(r.u) : ""; }
function tgOf(r, id) { return id === "back" ? r.t.back : r.t.drag; }
function colMax(vs) { var c = {}, m = 0; vs.forEach(function (v) { var k = Math.round(v); c[k] = (c[k] || 0) + 1; if (c[k] > m) m = c[k]; }); return m; }
function placeDot(r, w, id, idx, x) {   /* a board x becomes a whole-number value; it snaps to a mark it lands within the tolerance of */
  if (!GEO) return;
  var v = clampN(Math.round(GEO.lo + (x - GEO.px0) / (GEO.px1 - GEO.px0) * (GEO.hi - GEO.lo)), r.lo, r.hi);
  tgOf(r, id).forEach(function (t) { if (Math.abs(v - t) <= r.tol) v = t; });
  w.v[idx] = v;
}

/* ---- small drawing parts ---- */
function markShape(g, kind, cx, cy, s, ghost) {
  var col = kind === "mean" ? COL_MEAN : COL_MED;
  var d = kind === "mean" ? "M" + cx + " " + (cy - s) + " L" + (cx + s * 1.1) + " " + (cy + s * 0.85) + " L" + (cx - s * 1.1) + " " + (cy + s * 0.85) + " Z"
    : "M" + cx + " " + (cy - s) + " L" + (cx + s) + " " + cy + " L" + cx + " " + (cy + s) + " L" + (cx - s) + " " + cy + " Z";
  return el("path", { d: d, fill: ghost ? "none" : col, stroke: ghost ? col : "#fff", "stroke-width": ghost ? 4 : 3, "stroke-dasharray": ghost ? "6 7" : null, "stroke-linejoin": "round" }, g);
}
function readCard(g, x, y, w, h, kind, val, mv) {   /* glyph, "Mean 160.2" and, under it, "moved 10.4" */
  var col = kind === "mean" ? COL_MEAN : COL_MED;
  el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: "#fff", stroke: col, "stroke-width": 3 }, g);
  markShape(g, kind, x + 40, y + h / 2, 17);
  txt(g, tr(kind === "mean" ? "nMean" : "nMed") + " " + val, x + 78, y + 33, { size: "label", fill: col, maxw: w - 98, sizes: ["label", "micro"] });
  txt(g, mv, x + 78, y + 77, { size: "micro", weight: REG, fill: C.inkSoft, maxw: w - 98, sizes: ["micro"] });
}
function pairCard(g, x, y, w, h, cap, m, d) {   /* "With the dot" / "Without it": the mean and the median side by side */
  el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, cap, x + 24, y + 34, { size: "micro", weight: REG, fill: C.inkSoft, maxw: w - 48, sizes: ["micro"] });
  markShape(g, "mean", x + 36, y + 66, 14); txt(g, m, x + 62, y + 77, { size: "label", fill: COL_MEAN, maxw: w / 2 - 80, sizes: ["label", "micro"] });
  markShape(g, "med", x + w / 2 + 24, y + 66, 14); txt(g, d, x + w / 2 + 50, y + 77, { size: "label", fill: COL_MED, maxw: w / 2 - 70, sizes: ["label", "micro"] });
}
function sortedStrip(g, x, y, w, h, list) {   /* the sorted list with its middle value (or middle two) boxed */
  var s = list.slice().sort(function (a, b) { return a.v - b.v; }), n = s.length, even = n % 2 === 0, mid = Math.floor(n / 2), a0 = 0, a1 = n, cells = [], i;
  if (n > 13) { a0 = Math.max(0, Math.min(n - 13, mid - 6)); a1 = a0 + 13; }
  if (a0 > 0) cells.push({ t: "…" });
  for (i = a0; i < a1; i++) cells.push({ t: fmt(s[i].v, 2), mid: even ? (i === mid - 1 || i === mid) : i === mid, hl: s[i].hl });
  if (a1 < n) cells.push({ t: "…" });
  el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: "#fff", stroke: C.good, "stroke-width": 3 }, g);
  txt(g, tr(even ? "sSorted2" : "sSorted1"), x + 24, y + 31, { size: "micro", weight: REG, fill: C.inkSoft, maxw: w - 48, sizes: ["micro"] });
  var cw = Math.min(130, (w - 40) / cells.length), cx0 = x + w / 2 - cw * cells.length / 2;
  cells.forEach(function (c, k) {
    var cx = cx0 + cw * (k + 0.5);
    if (c.mid) el("rect", { x: cx - cw / 2 + 4, y: y + 39, width: cw - 8, height: 44, rx: 12, fill: C.goodPale, stroke: C.good, "stroke-width": 4 }, g);
    txt(g, c.t, cx, y + 71, { size: "label", anchor: "middle", fill: c.hl ? C.coralDark : C.ink, maxw: cw - 12, sizes: ["label", "micro"] });
  });
}
function summaryDraw(g, bw, bh) {   /* the six cases at a glance: how far the mean and the median moved in each */
  var x0 = 44, y0 = 40, rowH = Math.min(58, (bh - 52 - y0) / 7), labW = 300, colW = (bw - 88 - labW) / 2, bx1 = x0 + labW, bx2 = bx1 + colW, mx = 0.0001, sh = RR.map(shiftOf), i;
  sh.forEach(function (s) { mx = Math.max(mx, s.dm, s.dd); });
  markShape(g, "mean", bx1 + 22, y0 + rowH / 2, 14); txt(g, tr("nMean"), bx1 + 50, y0 + rowH / 2 + 11, { size: "micro", fill: COL_MEAN, maxw: colW - 60, sizes: ["micro"] });
  markShape(g, "med", bx2 + 22, y0 + rowH / 2, 14); txt(g, tr("nMed"), bx2 + 50, y0 + rowH / 2 + 11, { size: "micro", fill: COL_MED, maxw: colW - 60, sizes: ["micro"] });
  for (i = 0; i < 6; i++) {
    var yy = y0 + rowH * (i + 1) + rowH / 2, s = sh[i], bl = colW - 150;
    if (i % 2 === 0) el("rect", { x: x0 - 10, y: yy - rowH / 2 + 2, width: bw - 68, height: rowH - 4, rx: 14, fill: "#F5F1E4" }, g);
    el("circle", { cx: x0 + 22, cy: yy, r: 19, fill: C.accent }, g); txt(g, String(i + 1), x0 + 22, yy + 11, { size: "micro", anchor: "middle", fill: "#fff" });
    txt(g, tr(RR[i].sc), x0 + 54, yy + 11, { size: "micro", weight: REG, fill: C.ink, maxw: labW - 64, sizes: ["micro"] });
    [[s.dm, bx1, COL_MEAN], [s.dd, bx2, COL_MED]].forEach(function (b) {
      var len = b[0] < 1e-9 ? 0 : Math.max(6, b[0] / mx * bl);
      if (len) el("rect", { x: b[1], y: yy - 12, width: len, height: 24, rx: 12, fill: b[2] }, g); else el("rect", { x: b[1], y: yy - 12, width: 5, height: 24, rx: 2.5, fill: b[2] }, g);
      txt(g, fmt(b[0], 2), b[1] + Math.max(len, 5) + 12, yy + 11, { size: "micro", fill: b[2], maxw: 130, sizes: ["micro"] });
    });
  }
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { v: r.vals.slice(), m0: mean(r.vals), d0: median(r.vals), drag: -1, rep: null, removed: false, touched: false }; },
  onStep: function (r, id, w) { w.m0 = mean(w.v); w.d0 = median(w.v); w.rep = null; w.drag = -1; w.removed = false; w.touched = false; },
  task: function (r, id) {
    var t = r.t.drag, u = unitOf(r);
    if (id === "pickPred") return r.pred === "cancel" ? tr("tPred2", { a: t[0], b: t[1] }) : tr("tPred", { t: t[0], u: u });
    if (id === "drag") return t.length > 1 ? tr("tDrag2", { a: t[0], b: t[1] }) : tr("tDrag", { t: t[0], u: u });
    if (id === "back") return tr("tBack", { t: r.t.back[0], u: u });
    if (id === "remove") return tr("tRemove");
    if (id === "pickMed") return tr("tMed");
    return tr("tResist");
  },
  say: function (r, id) {
    if (id === "pickPred") return tr("sPred", { c: tr(r.cx) });
    if (id === "drag" || id === "back") { var t = tgOf(r, id); return t.length > 1 ? tr("sDrag2", { t: r.tol }) : tr("sDrag", { t: r.tol, x: t[0] }); }
    if (id === "remove") return tr("sRemove");
    return tr("sPick");
  },
  ready: function (r, id, w) {
    if (id === "drag" || id === "back") { var t = numSort(tgOf(r, id)), h = numSort(r.hl.map(function (i) { return w.v[i]; })); return t.every(function (x, k) { return h[k] === x; }); }
    if (id === "remove") return !!w.removed;
    return true;
  },
  judge: function () { return null; },
  reveal: function (r, id, w) {
    if (id === "drag" || id === "back") { var t = tgOf(r, id); r.hl.forEach(function (i, k) { w.v[i] = t[k]; }); }
    if (id === "remove") w.removed = true;
  },
  pick: function (r, id) {
    if (id === "pickPred") return { opts: r.order.map(function (k) { return tr(k); }), ans: tr(predAns(r)) };
    if (id === "pickResist") return { opts: r.res.map(function (k) { return tr(k); }), ans: tr("oMed") };
    var f = numSort(finalVals(r)), n = f.length, a = f[n / 2 - 1], b = f[n / 2], m = (a + b) / 2, mm = Math.round(mean(f));
    var o = numSort([a, m, b, mm]).filter(function (x, k, z) { return k === 0 || x !== z[k - 1]; });
    return { opts: o.map(function (x) { return fmt(x, 2); }), ans: fmt(m, 2) };
  },
  truth: function (r) { var s = r.steps[r.steps.length - 1]; if (isPick(s)) return ENG.pick(r, s).ans; var f = finalVals(r); return "mean " + fmt(mean(f), 2) + ", median " + fmt(median(f), 2); },
  msg: function (r, id, kind) {
    var w = S.w, D = shown(r, w);
    if (id === "pickPred") {
      if (kind === "right") return tr("mGoodPred");
      var s = shiftOf(r); if (kind === "ans") return tr("mAnsPred", { a: fmt(s.dm, 2), b: fmt(s.dd, 2) });
      w.rep = { t0: now() }; later(REP_MS + 60, invalidate); return tr("mMissPred");   /* a wrong prediction replays the drag slowly, both trails labelled */
    }
    if (id === "drag") return tr("rDrag", { a: fmt(Math.abs(D.mean - w.m0), 2), b: fmt(Math.abs(D.med - w.d0), 2) });
    if (id === "back") return tr("rBack", { m: fmt(D.mean, 2) });
    if (id === "remove") return tr("rRemove", { a: fmt(D.mean, 2), b: fmt(D.med, 2) });
    if (kind === "ans") return tr("ansPick");
    if (id === "pickMed") { if (kind === "miss") return tr("mMissMed"); var f = numSort(finalVals(r)), n = f.length; return tr("rMed", { a: fmt(f[n / 2 - 1], 2), b: fmt(f[n / 2], 2), m: fmt(median(f), 2) }); }
    return kind === "right" ? tr("rResist") : tr("mMissRes");
  },
  hints: function (r, id, w) {
    if (id === "pickPred") { var s = shiftOf(r); return [tr("hP1"), tr("hP2"), tr("hP3"), tr("mAnsPred", { a: fmt(s.dm, 2), b: fmt(s.dd, 2) })]; }
    if (id === "drag" || id === "back") return [tr("hD1"), tr("hD2"), tgOf(r, id).length > 1 ? tr("hD3b") : tr("hD3", { x: tgOf(r, id)[0] })];
    if (id === "remove") return [tr("hR1"), tr("hR2"), tr("hR3")];
    if (id === "pickMed") return [tr("hM1"), tr("hM2"), tr("hM3")];
    return [tr("hZ1"), tr("hZ2"), tr("hZ3")];
  },
  working: function () { return [tr("w1"), tr("w2")]; },
  snap: function (r, w, id) {
    var D = shown(r, w), hide = id === "pickMed" && !S.closed;
    return { values: w.v.slice(), highlighted: r.hl.slice(), targets: (r.t[id] || (id === "pickPred" ? r.t.drag : null)), mean: +fmt(D.mean, 2), median: hide ? null : +fmt(D.med, 2),
      trailMean: +fmt(Math.abs(D.mean - w.m0), 2), trailMedian: hide ? null : +fmt(Math.abs(D.med - w.d0), 2), removed: !!w.removed, dragIndex: w.drag, prediction: S.chosen };
  },
  solve: function (r, id, w) { if (id === "drag" || id === "back" || id === "remove") this.reveal(r, id, w); },
  wrong: function (r, id, w) { if (id === "drag" || id === "back") { w.v[r.hl[0]] = r.lo + Math.round((r.hi - r.lo) * 0.2); } if (id === "remove") w.removed = false; },
  introArt: function (g, x, y, w, h) {
    var i, base = y + h - 70; gline(g, [x + 40, base], [x + w - 40, base], C.ink, 5);
    [0.15, 0.25, 0.3, 0.38, 0.45].forEach(function (f, k) { el("circle", { cx: x + w * f + 20, cy: base - 20, r: 17, fill: COL_DOT }, g); });
    el("circle", { cx: x + w * 0.88, cy: base - 20, r: 21, fill: COL_HL }, g);
    markShape(g, "mean", x + w * 0.5, base + 38, 18); markShape(g, "med", x + w * 0.3, base + 38, 18);
  },
  pointer: function (kind, x, y, name) {
    var r = roundOf(), w = S.w, id = stepId();
    if (id !== "drag" && id !== "back") return;
    if (kind === "down" && name.charAt(0) === "d") { w.drag = parseInt(name.slice(1), 10); w.touched = true; w.rep = null; placeDot(r, w, id, w.drag, x); }
    else if (kind === "move" && w.drag >= 0) placeDot(r, w, id, w.drag, x);
    else if (kind === "up" || kind === "cancel") {
      if (w.drag < 0) return;
      w.drag = -1; var D = shown(r, w);
      if (ENG.ready(r, id, w)) { sfx.pop(); say(tr("rDrag", { a: fmt(Math.abs(D.mean - w.m0), 2), b: fmt(Math.abs(D.med - w.d0), 2) }), "info"); }
      else say(stageSay(), "info");
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), closed = S.closed, i;
    if (id === "pickResist") { GEO = null; summaryDraw(g, bw, bh); return; }
    var D = shown(r, w), rm = id === "remove", isDrag = id === "drag" || id === "back";
    var rp = w.rep && D.f < 1 ? (now() - w.rep.t0) / 1000 : -1, fin = finalVals(r);   /* seconds into a running replay, else -1 */
    function smil(nd, attr, from, to) { el("animate", { attributeName: attr, from: from, to: to, dur: REP_MS / 1000 + "s", begin: "-" + rp.toFixed(3) + "s", fill: "freeze", calcMode: "spline", keyTimes: "0;1", keySplines: "0.4 0 0.2 1" }, nd); }
    function slide(nd, dx) { el("animateTransform", { attributeName: "transform", type: "translate", from: "0 0", to: dx + " 0", dur: REP_MS / 1000 + "s", begin: "-" + rp.toFixed(3) + "s", fill: "freeze", calcMode: "spline", keyTimes: "0;1", keySplines: "0.4 0 0.2 1" }, nd); }
    var TOPY = 38, TOPH = rm ? 104 : 92, zoneTop = TOPY + TOPH + 14;
    var y2 = bh - 62, y1 = y2 - 62, ytk = y1 - 44, yax = ytk - 40, px0 = 70, px1 = bw - 70, uw = (px1 - px0) / (r.hi - r.lo);
    function X(v) { return px0 + (v - r.lo) * uw; }
    var hideMed = id === "pickMed" && !closed, dmv = Math.abs(D.mean - w.m0), ddv = Math.abs(D.med - w.d0);

    /* ---- top row: the two read-outs, the sorted list (when the median moves), or the with / without cards ---- */
    var cx0 = 44, cw = bw - 88;
    if (rm) {
      bbtn(g, "remove", "Remove outlier", 44, TOPY, 340, 104, tr(w.removed ? "btnBack" : "btnRemove"), function () {
        w.removed = !w.removed; sfx.fold();
        if (w.removed) { var ws = withoutStat(r, w); say(tr("rRemove", { a: fmt(ws.mean, 2), b: fmt(ws.med, 2) }), "info"); } else say(tr("sRemove"), "info");
      }, { kind: w.removed ? "ghost" : "primary", size: "prompt", disabled: closed });
      cx0 = 44 + 340 + 12; cw = bw - 88 - 352;
    }
    var cy0 = TOPY + (TOPH - 92) / 2, half = (cw - 14) / 2;
    if (isDrag && ddv > 1e-9 || (id === "pickMed" && closed)) sortedStrip(g, cx0, cy0, cw, 92, D.list);
    else if (rm && w.removed) {
      var ws0 = withoutStat(r, w);
      pairCard(g, cx0, cy0, half, 92, tr("wWith"), fmt(w.m0, 2), fmt(w.d0, 2));
      pairCard(g, cx0 + half + 14, cy0, half, 92, tr("wWithout"), fmt(ws0.mean, 2), fmt(ws0.med, 2));
    } else {
      readCard(g, cx0, cy0, half, 92, "mean", fmt(D.mean, 2), tr("moved", { d: fmt(dmv, 2) }));
      readCard(g, cx0 + half + 14, cy0, half, 92, "med", hideMed ? "?" : fmt(D.med, 2), hideMed ? "" : tr("moved", { d: fmt(ddv, 2) }));
    }

    /* ---- the number line ---- */
    var cand = [1, 2, 5, 10, 20, 25, 50, 100], st = 10;
    for (i = 0; i < cand.length; i++) if (cand[i] * uw >= 100) { st = cand[i]; break; }
    var tg = (id === "pickPred" || id === "drag") ? r.t.drag : id === "back" ? r.t.back : [];
    tg.forEach(function (t) {
      gline(g, [X(t), zoneTop + 40], [X(t), yax], COL_HL, 3, "4 10").setAttribute("opacity", 0.85);
      txt(g, String(t), clampN(X(t), px0 + 12, px1 - 12), zoneTop + 30, { size: "micro", anchor: "middle", fill: C.coralDark });
    });
    gline(g, [px0 - 20, yax], [px1 + 20, yax], C.inkSoft, 4);
    if (uw >= 9) for (i = r.lo; i <= r.hi; i++) gline(g, [X(i), yax], [X(i), yax + 9], "#9AA7B8", 2);
    for (i = Math.ceil(r.lo / st) * st; i <= r.hi; i += st) {
      gline(g, [X(i), yax - 3], [X(i), yax + 15], C.inkSoft, 4);
      txt(g, String(i), X(i), ytk, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft });
    }
    /* the markers also leave a colour tick on the line itself */
    var tkA = gline(g, [X(D.mean) - 1.5, yax], [X(D.mean) - 1.5, yax + 15], COL_MEAN, 6), tkB = hideMed ? null : gline(g, [X(D.med) + 1.5, yax], [X(D.med) + 1.5, yax + 15], COL_MED, 6);
    if (rp >= 0) { slide(tkA, X(mean(fin)) - X(D.mean)); slide(tkB, X(median(fin)) - X(D.med)); }

    /* ---- the two lanes: a trail from where each marker started to where it is now ---- */
    [[y1, "mean", D.mean, w.m0, COL_MEAN], [y2, "med", D.med, w.d0, COL_MED]].forEach(function (L2) {
      el("rect", { x: px0 - 34, y: L2[0] - 26, width: px1 - px0 + 68, height: 52, rx: 26, fill: "#F1F5FB" }, g);
      if (L2[1] === "med" && hideMed) return;
      var a = X(L2[3]), b = X(L2[2]);
      if (rp >= 0) {   /* a replay: the trail grows and the marker slides, over REP_MS */
        var e2 = X(L2[1] === "mean" ? mean(fin) : median(fin)), ln = el("line", { x1: a, y1: L2[0], x2: a, y2: L2[0], stroke: L2[4], "stroke-width": 10, "stroke-linecap": "round", opacity: 0.5 }, g);
        smil(ln, "x2", a, e2); markShape(g, L2[1], a, L2[0], 16, true); slide(markShape(g, L2[1], a, L2[0], 18), e2 - a); return;
      }
      if (Math.abs(b - a) > 1) { el("line", { x1: a, y1: L2[0], x2: b, y2: L2[0], stroke: L2[4], "stroke-width": 10, "stroke-linecap": "round", opacity: 0.5 }, g); markShape(g, L2[1], a, L2[0], 16, true); }
      markShape(g, L2[1], b, L2[0], 18);
    });

    /* ---- the dots, stacked on whole numbers; the bright one is always on top ---- */
    var ms = Math.max(colMax(r.vals), colMax(finalVals(r)), colMax(D.list.map(function (d) { return d.v; }))) + (isDrag ? 1 : 0);
    var zoneUse = yax - 4 - (zoneTop + 38), cols = [], gap = 99;   /* the dot size follows the closest two columns of plain dots, so neighbours never touch */
    r.vals.forEach(function (v, i) { if (r.hl.indexOf(i) < 0) cols.push(Math.round(v)); });
    cols = numSort(cols).filter(function (v, k, z) { return k === 0 || v !== z[k - 1]; }); for (i = 1; i < cols.length; i++) gap = Math.min(gap, cols[i] - cols[i - 1]);
    var rr = clampN(Math.min(gap * uw / 2 - 2, 22, (zoneUse / ms - 2) / 2), 7, 22), rh = Math.max(rr + 5, 18), cnt = {}, hls = [];
    function colY(k) { return yax - 4 - rr - k * (2 * rr + 2); }
    D.list.filter(function (d) { return !d.hl; }).forEach(function (d) {
      var k = Math.round(d.v); d.k = cnt[k] || 0; cnt[k] = d.k + 1;
      el("circle", { cx: X(d.v), cy: colY(d.k), r: rr, fill: COL_DOT, stroke: "#fff", "stroke-width": 2.5 }, g);
    });
    D.list.filter(function (d) { return d.hl; }).forEach(function (d) {
      var k = Math.round(d.v), kk = cnt[k] || 0; cnt[k] = kk + 1;
      var cx = X(d.v), cy = rp >= 0 ? colY(ms - 1) - (rh - rr) : colY(kk) - (rh - rr), dragging = w.drag === d.i;   /* in a replay the dot rides above the stacks */
      var hh = el("circle", { cx: cx, cy: cy, r: rh + 5, fill: "#fff", "fill-opacity": 0.95 }, g);
      var hb = el("circle", { cx: cx, cy: cy, r: rh, fill: COL_HL, stroke: C.coralDark, "stroke-width": dragging ? 5 : 3.5 }, g);
      if (rp >= 0) { smil(hh, "cx", cx, X(fin[d.i])); smil(hb, "cx", cx, X(fin[d.i])); }
      hls.push({ i: d.i, x: cx, y: cy, v: d.v });
    });
    GEO = { px0: px0, px1: px1, lo: r.lo, hi: r.hi, yax: yax, hl: hls, rm: rm ? [44, TOPY, 340, 104] : null };
    if (isDrag && !closed && !w.touched) hls.forEach(function (h) {   /* "slide me" arrows on either side */
      [-1, 1].forEach(function (s) { var ax = h.x + s * (rh + 22); el("path", { d: "M" + ax + " " + (h.y - 13) + " L" + (ax + s * 17) + " " + h.y + " L" + ax + " " + (h.y + 13) + " Z", fill: COL_HL, "pointer-events": "none" }, g); });
    });
    if (isDrag && !closed) hls.forEach(function (h) {   /* the grab targets go LAST, so nothing drawn later can sit on top of them */
      var hg = grp(g, { "data-drag": "d" + h.i }); el("circle", { cx: h.x, cy: h.y, r: Math.max(42, rh + 20), fill: "transparent" }, hg);
    });
  },
  geo: function () { return GEO; },
  pillKeys: {
    sPred: { c: "Palm tree heights, feet" }, sDrag: { t: 3, x: 118 }, sDrag2: { t: 2 }, sRemove: 0, sPick: 0, mGoodPred: 0, mMissPred: 0, mAnsPred: { a: 10.45, b: 0 },
    rDrag: { a: 10.45, b: 0 }, rBack: { m: 164.33 }, rRemove: { a: 170.75, b: 171.5 }, rMed: { a: 164, b: 165, m: 164.5 }, rResist: 0, mMissMed: 0, mMissRes: 0, ansPick: 0,
    hP1: 0, hP2: 0, hP3: 0, hD1: 0, hD2: 0, hD3: { x: 118 }, hD3b: 0, hR1: 0, hR2: 0, hR3: 0, hM1: 0, hM2: 0, hM3: 0, hZ1: 0, hZ2: 0, hZ3: 0
  }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "outlier_pull_mean_median_tracker" });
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
