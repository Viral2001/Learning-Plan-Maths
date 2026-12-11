// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch14_viral_newtools/class8_ch14_triangle_slider.html ("Triangle Slider: Parallel Lines", M1.S8.T8.C33.2D1; the HTML's own id was class8_ch14_triangle_slider).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S8.T8.C33.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Triangle Slider: Parallel Lines board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Triangle Slider: Parallel Lines"></svg>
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
/* Triangle Slider: Parallel Lines · M1.S8.T8.C33.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 14 Area.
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
var TOOL_ID = "M1.S8.T8.C33.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch14:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Triangle Slider: Parallel Lines
// KEY: triangle_slider
// PICS: hero_slider

/* NCERT Ganita Prakash Grade 8 ch 14 Area, "Using the Triangle Formula" (slot C33).
   Learning object: a SLIDER. Base BC is fixed on a grid, the line l runs parallel above it, the top vertex A is dragged along l.
   The area (half base times height) never moves, the perimeter does and leaves a trail of dots, and the reflection of C in l finds the lowest one.
   Every number on the board is computed from the geometry; the grid is 1 unit per square. */
Object.assign(STR, {
  title: ["Triangle Slider: Parallel Lines", "त्रिभुज स्लाइडर: समांतर रेखाएँ", "ત્રિકોણ સ્લાઇડર: સમાંતર રેખાઓ"],
  blurb: ["Slide A along a parallel line. What changes, and what stays?", "A को समांतर रेखा पर खिसकाओ। क्या बदलता है, क्या नहीं?", "A ને સમાંતર રેખા પર સરકાવો. શું બદલાય, શું નહીં?"],
  finishTitle: ["Triangles between parallel lines", "समांतर रेखाओं के बीच के त्रिभुज", "સમાંતર રેખાઓ વચ્ચેના ત્રિકોણ"],
  /* words on the board */
  baseW: ["Base", "आधार", "પાયો"], hgtW: ["Height", "ऊँचाई", "ઊંચાઈ"], areaW: ["Area", "क्षेत्रफल", "ક્ષેત્રફળ"], perW: ["Perimeter", "परिमाप", "પરિમિતિ"],
  trailW: ["Perimeter trail", "परिमाप के निशान", "પરિમિતિના નિશાન"], lowW: ["Lowest {n}", "सबसे कम {n}", "સૌથી ઓછી {n}"], highW: ["Highest {n}", "सबसे अधिक {n}", "સૌથી વધુ {n}"],
  recW: ["Recorded", "दर्ज", "નોંધ્યું"], recBtn: ["Record", "दर्ज करें", "નોંધો"], clearW: ["Clear trail", "निशान मिटाओ", "નિશાન ભૂંસો"],
  reflW: ["Reflect", "प्रतिबिंब बनाओ", "પ્રતિબિંબ બનાવો"], mAB: ["Measure AB", "AB मापें", "AB માપો"], mAC: ["Measure AC", "AC मापें", "AC માપો"],
  givenW: ["Given", "दिया है", "આપેલું"], sameW: ["Same", "वही", "સરખું"], bentW: ["BA + AC' = {n}", "BA + AC' = {n}", "BA + AC' = {n}"], hOf: ["Height {h}", "ऊँचाई {h}", "ઊંચાઈ {h}"],
  /* the cards */
  tPredict: ["Base {b}, height {h}. A will slide along l. Will the area change?", "आधार {b}, ऊँचाई {h}। A, l पर खिसकेगा। क्या क्षेत्रफल बदलेगा?", "પાયો {b}, ઊંચાઈ {h}. A, l પર સરકશે. શું ક્ષેત્રફળ બદલાશે?"],
  tSlide1: ["Slide A to 3 different places. Record the area each time.", "A को 3 अलग जगहों पर खिसकाओ। हर बार क्षेत्रफल दर्ज करो।", "A ને 3 જુદી જગ્યાએ સરકાવો. દરેક વખતે ક્ષેત્રફળ નોંધો."],
  tConst: ["A slid along l. Which one never changed?", "A, l पर खिसका। कौन-सा कभी नहीं बदला?", "A, l પર સરક્યો. કયું ક્યારેય ન બદલાયું?"],
  tSlide2: ["Slide A far along l. Find the largest perimeter you can.", "A को l पर दूर तक खिसकाओ। सबसे बड़ा परिमाप ढूँढो।", "A ને l પર દૂર સુધી સરકાવો. સૌથી મોટી પરિમિતિ શોધો."],
  tMax: ["Is there a largest perimeter on l?", "क्या l पर कोई सबसे बड़ा परिमाप है?", "શું l પર કોઈ સૌથી મોટી પરિમિતિ છે?"],
  tMin: ["Where on l is the perimeter the lowest?", "l पर परिमाप सबसे कम कहाँ है?", "l પર પરિમિતિ સૌથી ઓછી ક્યાં છે?"],
  tRefl: ["Press Reflect. C is mirrored in l and lands on C'.", "'प्रतिबिंब बनाओ' दबाओ। C का l में प्रतिबिंब C' बनता है।", "'પ્રતિબિંબ બનાવો' દબાવો. C નું l માં પ્રતિબિંબ C' બને છે."],
  tPath: ["Drag the pen from B to C' to draw the straight path.", "कलम को B से C' तक खींचकर सीधा पथ बनाओ।", "પેનને B થી C' સુધી ખેંચી સીધો માર્ગ દોરો."],
  tPlace: ["Place A where the path crosses l for the smallest perimeter.", "सबसे छोटे परिमाप के लिए A को वहाँ रखो जहाँ पथ l को काटता है।", "સૌથી નાની પરિમિતિ માટે A ને ત્યાં મૂકો જ્યાં માર્ગ l ને કાપે."],
  tMeasure: ["Tap AB and AC to measure both sides.", "दोनों भुजाएँ मापने के लिए AB और AC दबाओ।", "બંને બાજુ માપવા AB અને AC ટેપ કરો."],
  tEq: ["At the smallest perimeter, how do AB and AC compare?", "सबसे कम परिमाप पर AB और AC की तुलना कैसी है?", "સૌથી ઓછી પરિમિતિ પર AB અને AC ની સરખામણી કેવી છે?"],
  tBis: ["A is on the perpendicular bisector of BC. Where does it meet BC?", "A, BC के लंब समद्विभाजक पर है। यह BC से कहाँ मिलता है?", "A, BC ના લંબદ્વિભાજક પર છે. તે BC ને ક્યાં મળે છે?"],
  tHeight: ["Set the height to {h}. Use − and + to move l.", "ऊँचाई {h} करो। l को हिलाने के लिए − और + दबाओ।", "ઊંચાઈ {h} કરો. l ખસેડવા − અને + દબાવો."],
  tPred5: ["Base {b}, height {h}. Predict the new area before sliding.", "आधार {b}, ऊँचाई {h}। खिसकाने से पहले नया क्षेत्रफल बताओ।", "પાયો {b}, ઊંચાઈ {h}. સરકાવતા પહેલાં નવું ક્ષેત્રફળ કહો."],
  tSlide5: ["Now slide A to 2 places. Record the area each time.", "अब A को 2 जगहों पर खिसकाओ। हर बार क्षेत्रफल दर्ज करो।", "હવે A ને 2 જગ્યાએ સરકાવો. દરેક વખતે ક્ષેત્રફળ નોંધો."],
  tFind: ["AX = {h}, BC = {b}. Slide A until AC = {c}.", "AX = {h}, BC = {b}। A को तब तक खिसकाओ जब तक AC = {c} न हो।", "AX = {h}, BC = {b}. AC = {c} થાય ત્યાં સુધી A ને સરકાવો."],
  tArea6: ["Using base BC = {b} and height AX = {h}, what is the area?", "आधार BC = {b} और ऊँचाई AX = {h} लेने पर क्षेत्रफल क्या है?", "પાયો BC = {b} અને ઊંચાઈ AX = {h} લેતાં ક્ષેત્રફળ કેટલું?"],
  tBY: ["Now base AC = {c}: ½ × {c} × BY = area. What is BY?", "अब आधार AC = {c}: ½ × {c} × BY = क्षेत्रफल। BY कितना है?", "હવે પાયો AC = {c}: ½ × {c} × BY = ક્ષેત્રફળ. BY કેટલો?"],
  /* options */
  oSame: ["It stays the same", "वही रहेगा", "સરખું રહેશે"], oGrow: ["It grows", "बढ़ेगा", "વધશે"], oShrink: ["It shrinks", "घटेगा", "ઘટશે"],
  oArea: ["The area", "क्षेत्रफल", "ક્ષેત્રફળ"], oPer: ["The perimeter", "परिमाप", "પરિમિતિ"], oNeither: ["Neither", "कोई नहीं", "કોઈ નહીં"],
  oNoMax: ["No largest one", "कोई सबसे बड़ा नहीं", "સૌથી મોટી નથી"], oYesL: ["Yes, far left", "हाँ, बहुत बाएँ", "હા, ખૂબ ડાબે"], oYesR: ["Yes, far right", "हाँ, बहुत दाएँ", "હા, ખૂબ જમણે"],
  oMid: ["Above the middle", "बीच के ऊपर", "વચ્ચેની ઉપર"], oAboveB: ["Above B", "B के ऊपर", "B ની ઉપર"], oAboveC: ["Above C", "C के ऊपर", "C ની ઉપર"],
  oEq: ["AB = AC", "AB = AC", "AB = AC"], oABl: ["AB is longer", "AB लंबा है", "AB લાંબો છે"], oACl: ["AC is longer", "AC लंबा है", "AC લાંબો છે"],
  oMiddle: ["The middle of BC", "BC का मध्य", "BC નું મધ્ય"], oNearB: ["Close to B", "B के पास", "B ની પાસે"], oNearC: ["Close to C", "C के पास", "C ની પાસે"],
  /* the pill: what to do */
  sayPredict: ["Think first. Pick your prediction.", "पहले सोचो। अपना अनुमान चुनो।", "પહેલાં વિચારો. તમારું અનુમાન પસંદ કરો."],
  saySlide: ["Drag the purple dot A along l.", "बैंगनी बिंदु A को l पर खिसकाओ।", "જાંબલી બિંદુ A ને l પર સરકાવો."],
  sayRec: ["Slide A, then press Record.", "A खिसकाओ, फिर दर्ज करें दबाओ।", "A સરકાવો, પછી નોંધો દબાવો."],
  sayExplore: ["Slide A far left and far right.", "A को बहुत बाएँ और दाएँ ले जाओ।", "A ને ખૂબ ડાબે અને જમણે લઈ જાઓ."],
  sayPick: ["Look at the figure. Pick an answer.", "आकृति देखो। उत्तर चुनो।", "આકૃતિ જુઓ. જવાબ પસંદ કરો."],
  sayRefl: ["Press the Reflect button.", "प्रतिबिंब बनाओ बटन दबाओ।", "પ્રતિબિંબ બનાવો બટન દબાવો."],
  sayPath: ["Drag the pen from B to C'.", "कलम को B से C' तक खींचो।", "પેનને B થી C' સુધી ખેંચો."],
  sayPlace: ["Put A on the straight path.", "A को सीधे पथ पर रखो।", "A ને સીધા માર્ગ પર મૂકો."],
  sayMeas: ["Tap AB, then AC.", "पहले AB, फिर AC दबाओ।", "પહેલાં AB, પછી AC ટેપ કરો."],
  sayHt: ["Press − or + until the height is {h}.", "ऊँचाई {h} होने तक − या + दबाओ।", "ઊંચાઈ {h} થાય ત્યાં સુધી − કે + દબાવો."],
  sayFind: ["Slide A until AC reads {c}.", "A को तब तक खिसकाओ जब तक AC = {c} हो।", "AC = {c} થાય ત્યાં સુધી A ને સરકાવો."],
  /* the pill: events */
  mArea: ["Recorded: area {a}.", "दर्ज हुआ: क्षेत्रफल {a}।", "નોંધાયું: ક્ષેત્રફળ {a}."],
  mNear2: ["Slide A to a new place first.", "पहले A को नई जगह ले जाओ।", "પહેલાં A ને નવી જગ્યાએ લઈ જાઓ."],
  mCjump: ["C is mirrored to C'. AC = AC'.", "C का प्रतिबिंब C' है। AC = AC'।", "C નું પ્રતિબિંબ C' છે. AC = AC'."],
  mPathOK: ["The straight path BC' is {n} long.", "सीधा पथ BC' {n} लंबा है।", "સીધો માર્ગ BC' {n} લાંબો છે."],
  mPathMiss: ["Finish the path exactly at C'.", "पथ को ठीक C' पर खत्म करो।", "માર્ગ બરાબર C' પર પૂરો કરો."],
  mMeas: ["{s} = {n}", "{s} = {n}", "{s} = {n}"],
  /* the pill: right */
  rPredict: ["Good thinking. Now test it with A.", "अच्छा सोचा। अब A से जाँचो।", "સારું વિચાર્યું. હવે A થી ચકાસો."],
  rSlide1: ["Area was {a} at all 3 places!", "तीनों जगह क्षेत्रफल {a} रहा!", "ત્રણેય જગ્યાએ ક્ષેત્રફળ {a} રહ્યું!"],
  rConst: ["Yes! Same base and height, same area.", "हाँ! वही आधार और ऊँचाई, वही क्षेत्रफल।", "હા! સરખા પાયા-ઊંચાઈ, સરખું ક્ષેત્રફળ."],
  rExplore: ["Perimeter keeps changing. See the trail.", "परिमाप बदलता रहा। निशान देखो।", "પરિમિતિ બદલાતી રહી. નિશાન જુઓ."],
  rNoMax: ["No largest: it keeps growing.", "सबसे बड़ा नहीं: यह बढ़ता ही रहता है।", "સૌથી મોટી નથી: તે વધતી જ રહે છે."],
  rLowest: ["Lowest is above the middle of BC.", "सबसे कम परिमाप BC के बीच के ऊपर है।", "સૌથી ઓછી પરિમિતિ BC ની વચ્ચે ઉપર છે."],
  rRefl: ["C' is the mirror image of C in l.", "C', l में C का प्रतिबिंब है।", "C', l માં C નું પ્રતિબિંબ છે."],
  rPath: ["Straight path BC' = {n}.", "सीधा पथ BC' = {n}।", "સીધો માર્ગ BC' = {n}."],
  rPlace: ["Smallest perimeter: {n}!", "सबसे कम परिमाप: {n}!", "સૌથી ઓછી પરિમિતિ: {n}!"],
  rMeas: ["AB and AC are both {n}.", "AB और AC दोनों {n} हैं।", "AB અને AC બંને {n} છે."],
  rEq: ["Yes, AB = AC at the best A.", "हाँ, सबसे अच्छे A पर AB = AC।", "હા, શ્રેષ્ઠ A પર AB = AC."],
  rBis: ["A is above the middle of BC.", "A, BC के बीच के ऊपर है।", "A, BC ની વચ્ચે ઉપર છે."],
  rHt: ["Height is now {h}. Predict the area.", "ऊँचाई अब {h} है। क्षेत्रफल बताओ।", "ઊંચાઈ હવે {h} છે. ક્ષેત્રફળ કહો."],
  rPred5: ["Yes: ½ × {b} × {h} = {a}. Test it!", "हाँ: ½ × {b} × {h} = {a}। जाँचो!", "હા: ½ × {b} × {h} = {a}. ચકાસો!"],
  rSlide5: ["Area {a} again, at both places!", "दोनों जगह फिर क्षेत्रफल {a}!", "બંને જગ્યાએ ફરી ક્ષેત્રફળ {a}!"],
  rFind: ["AC is {c}. Now work out the area.", "AC = {c} है। अब क्षेत्रफल निकालो।", "AC = {c} છે. હવે ક્ષેત્રફળ કાઢો."],
  rArea6: ["Area = ½ × {b} × {h} = {a}.", "क्षेत्रफल = ½ × {b} × {h} = {a}।", "ક્ષેત્રફળ = ½ × {b} × {h} = {a}."],
  rBY: ["½ × {c} × BY = {a} gives BY = {by}.", "½ × {c} × BY = {a} से BY = {by}।", "½ × {c} × BY = {a} થી BY = {by}."],
  /* the pill: miss and answer */
  missPred: ["Let us test it. Watch the height bar.", "चलो जाँचें। ऊँचाई की पट्टी देखो।", "ચાલો ચકાસીએ. ઊંચાઈની પટ્ટી જુઓ."],
  missConst: ["Check the Area chip as A moves.", "A के चलने पर क्षेत्रफल देखो।", "A ખસે ત્યારે ક્ષેત્રફળ જુઓ."],
  missPick: ["Not yet. Look at the figure again.", "अभी नहीं। आकृति फिर देखो।", "હજી નહીં. આકૃતિ ફરી જુઓ."],
  missHt: ["Set the height to {h} first.", "पहले ऊँचाई {h} करो।", "પહેલાં ઊંચાઈ {h} કરો."],
  missPlace: ["A is not on the straight path yet.", "A अभी सीधे पथ पर नहीं है।", "A હજી સીધા માર્ગ પર નથી."],
  missMeas: ["Put A back above the middle of BC.", "A को BC के बीच के ऊपर वापस रखो।", "A ને BC ની વચ્ચે ઉપર પાછો મૂકો."],
  missFind: ["AC is {a}. Make it {c}.", "AC = {a} है। इसे {c} करो।", "AC = {a} છે. તેને {c} કરો."],
  ansPred: ["The area stays the same. Test it!", "क्षेत्रफल वही रहता है। जाँचो!", "ક્ષેત્રફળ સરખું રહે છે. ચકાસો!"],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansSlide: ["Here are places and their areas.", "ये रहीं जगहें और उनके क्षेत्रफल।", "આ રહી જગ્યાઓ અને તેમનાં ક્ષેત્રફળ."],
  ansHt: ["The height is now {h}.", "ऊँचाई अब {h} है।", "ઊંચાઈ હવે {h} છે."],
  ansPlace: ["Here is the best place for A.", "A की सबसे अच्छी जगह यह है।", "A માટે શ્રેષ્ઠ જગ્યા આ રહી."],
  ansMeas: ["Here AB and AC are measured.", "यहाँ AB और AC मापे गए हैं।", "અહીં AB અને AC મપાયા છે."],
  ansFind: ["Here AC = {c}.", "यहाँ AC = {c} है।", "અહીં AC = {c} છે."],
  /* hints */
  h1: ["Which two measures decide the area?", "क्षेत्रफल किन दो मापों से तय होता है?", "ક્ષેત્રફળ કયા બે માપથી નક્કી થાય?"],
  h2: ["Does A's distance from BC change on l?", "क्या l पर A की BC से दूरी बदलती है?", "l પર A ની BC થી દૂરી બદલાય છે?"],
  hBar: ["Watch the height bar as A slides.", "A खिसकने पर ऊँचाई की पट्टी देखो।", "A સરકે ત્યારે ઊંચાઈની પટ્ટી જુઓ."],
  hRec: ["Move A to a new place, then Record.", "A को नई जगह ले जाओ, फिर दर्ज करो।", "A ને નવી જગ્યાએ લઈ જાઓ, પછી નોંધો."],
  hQ1: ["Compare the Area and Perimeter chips.", "क्षेत्रफल और परिमाप के चिप देखो।", "ક્ષેત્રફળ અને પરિમિતિના ચિપ જુઓ."],
  hExp1: ["Drag A far out on both sides.", "A को दोनों ओर दूर तक खींचो।", "A ને બંને બાજુ દૂર સુધી ખેંચો."],
  hExp2: ["Watch the dots in the perimeter trail.", "परिमाप के निशान के बिंदु देखो।", "પરિમિતિના નિશાનના ટપકાં જુઓ."],
  hExp3: ["The dots keep rising on both sides.", "बिंदु दोनों ओर ऊपर चढ़ते रहते हैं।", "ટપકાં બંને બાજુ ઊંચે ચઢતાં રહે છે."],
  hMax1: ["Does the trail ever stop going up?", "क्या निशान कभी ऊपर जाना रोकता है?", "શું નિશાન ક્યારેય ઊંચે જતું અટકે છે?"],
  hMax2: ["Keep sliding A out. Is there an end?", "A को और दूर ले जाओ। क्या अंत है?", "A ને વધુ દૂર લઈ જાઓ. શું અંત છે?"],
  hMin1: ["Find the lowest dot in the trail.", "निशान में सबसे नीचा बिंदु ढूँढो।", "નિશાનમાં સૌથી નીચું ટપકું શોધો."],
  hMin2: ["Where was A when that dot was made?", "वह बिंदु बनते समय A कहाँ था?", "તે ટપકું બન્યું ત્યારે A ક્યાં હતો?"],
  hRf1: ["Reflect C in l to get the mirror image C'.", "l में C का प्रतिबिंब C' बनाओ।", "l માં C નું પ્રતિબિંબ C' બનાવો."],
  hRf2: ["Use the Reflect button below.", "नीचे का प्रतिबिंब बनाओ बटन दबाओ।", "નીચેનું પ્રતિબિંબ બનાવો બટન દબાવો."],
  hPa1: ["The shortest way is a straight line.", "सबसे छोटा रास्ता सीधी रेखा है।", "સૌથી ટૂંકો રસ્તો સીધી રેખા છે."],
  hPa2: ["Join B to C' with one straight path.", "B को C' से एक सीधे पथ से जोड़ो।", "B ને C' સાથે એક સીધા માર્ગથી જોડો."],
  hPl1: ["BA + AC' is shortest when it is straight.", "BA + AC' सीधा होने पर सबसे छोटा होता है।", "BA + AC' સીધો હોય ત્યારે સૌથી ટૂંકો હોય."],
  hPl2: ["AC = AC', so BA + AC = BA + AC'.", "AC = AC' है, इसलिए BA + AC = BA + AC'।", "AC = AC' છે, તેથી BA + AC = BA + AC'."],
  hPl3: ["A is where the line BC' crosses l.", "A वहाँ है जहाँ रेखा BC', l को काटती है।", "A ત્યાં છે જ્યાં રેખા BC', l ને કાપે છે."],
  hPl4: ["A is shown above the middle of BC.", "A, BC के बीच के ऊपर दिखाया गया है।", "A, BC ની વચ્ચે ઉપર બતાવ્યો છે."],
  hMe1: ["Tap the side AB, then the side AC.", "पहले भुजा AB, फिर भुजा AC दबाओ।", "પહેલાં બાજુ AB, પછી બાજુ AC ટેપ કરો."],
  hMe2: ["Compare the two lengths you read.", "पढ़ी हुई दोनों लंबाइयों की तुलना करो।", "વાંચેલી બંને લંબાઈની સરખામણી કરો."],
  hEq1: ["Compare AB and AC on the board.", "बोर्ड पर AB और AC की तुलना करो।", "બોર્ડ પર AB અને AC ની સરખામણી કરો."],
  hBi1: ["Look where the dashed line meets BC.", "देखो धराशायी रेखा BC से कहाँ मिलती है।", "જુઓ, તૂટક રેખા BC ને ક્યાં મળે છે."],
  hBi2: ["It is a perpendicular line from A.", "यह A से खींची लंब रेखा है।", "તે A માંથી દોરેલી લંબ રેખા છે."],
  hH1: ["Press − until the height reads {h}.", "ऊँचाई {h} होने तक − दबाओ।", "ઊંચાઈ {h} થાય ત્યાં સુધી − દબાવો."],
  hPr1: ["Area = half of base times height.", "क्षेत्रफल = आधार × ऊँचाई का आधा।", "ક્ષેત્રફળ = પાયો × ઊંચાઈનો અડધો."],
  hPr2: ["Use the new height, not the old one.", "पुरानी नहीं, नई ऊँचाई लो।", "જૂની નહીં, નવી ઊંચાઈ લો."],
  hFi1: ["A is on l, {h} above BC. Watch AC.", "A, l पर है, BC से {h} ऊपर। AC देखो।", "A, l પર છે, BC થી {h} ઉપર. AC જુઓ."],
  hFi2: ["Use the arrows until AC reads {c}.", "AC = {c} होने तक तीर दबाओ।", "AC = {c} થાય ત્યાં સુધી તીર દબાવો."],
  hAr1: ["Area = ½ × base × height.", "क्षेत्रफल = ½ × आधार × ऊँचाई।", "ક્ષેત્રફળ = ½ × પાયો × ઊંચાઈ."],
  hBY1: ["The area is also ½ × AC × BY.", "क्षेत्रफल = ½ × AC × BY भी है।", "ક્ષેત્રફળ = ½ × AC × BY પણ છે."],
  hBY2: ["So BY = 2 × area ÷ AC.", "इसलिए BY = 2 × क्षेत्रफल ÷ AC।", "તેથી BY = 2 × ક્ષેત્રફળ ÷ AC."],
  /* working */
  w1a: ["Same base {b}, same height {h}: area = ½ × {b} × {h} = {a}.", "वही आधार {b}, वही ऊँचाई {h}: क्षेत्रफल = ½ × {b} × {h} = {a}।", "સરખો પાયો {b}, સરખી ઊંચાઈ {h}: ક્ષેત્રફળ = ½ × {b} × {h} = {a}."],
  w1b: ["The perimeter changes as A moves. The area does not.", "A के चलने पर परिमाप बदलता है, क्षेत्रफल नहीं।", "A ખસે ત્યારે પરિમિતિ બદલાય છે, ક્ષેત્રફળ નહીં."],
  w2a: ["The farther A is from the middle, the longer AB + AC.", "A जितना बीच से दूर, AB + AC उतना लंबा।", "A જેટલો વચ્ચેથી દૂર, AB + AC એટલો લાંબો."],
  w2b: ["So there is no largest perimeter, only a lowest one.", "इसलिए सबसे बड़ा परिमाप नहीं है, सिर्फ़ सबसे छोटा है।", "તેથી સૌથી મોટી પરિમિતિ નથી, ફક્ત સૌથી નાની છે."],
  w3a: ["C' is the mirror image of C in l, so AC = AC'.", "C', l में C का प्रतिबिंब है, इसलिए AC = AC'।", "C', l માં C નું પ્રતિબિંબ છે, તેથી AC = AC'."],
  w3b: ["BA + AC' is shortest when B, A, C' are on a straight line.", "B, A, C' एक सीधी रेखा में हों तो BA + AC' सबसे छोटा है।", "B, A, C' સીધી રેખામાં હોય ત્યારે BA + AC' સૌથી ટૂંકો છે."],
  w3c: ["So A is where BC' crosses l. The smallest perimeter is {n}.", "इसलिए A वहाँ है जहाँ BC', l को काटता है। सबसे कम परिमाप {n} है।", "તેથી A ત્યાં છે જ્યાં BC', l ને કાપે. સૌથી ઓછી પરિમિતિ {n} છે."],
  w4a: ["At the best A, AB = AC = {n}.", "सबसे अच्छे A पर AB = AC = {n}।", "શ્રેષ્ઠ A પર AB = AC = {n}."],
  w4b: ["So A is on the perpendicular bisector of BC.", "इसलिए A, BC के लंब समद्विभाजक पर है।", "તેથી A, BC ના લંબદ્વિભાજક પર છે."],
  w5a: ["Area = ½ × {b} × {h} = {a} wherever A is on l.", "A, l पर कहीं भी हो, क्षेत्रफल = ½ × {b} × {h} = {a}।", "A, l પર ક્યાંય પણ હોય, ક્ષેત્રફળ = ½ × {b} × {h} = {a}."],
  w6a: ["Base BC: ½ × {b} × {h} = {a}.", "आधार BC: ½ × {b} × {h} = {a}।", "પાયો BC: ½ × {b} × {h} = {a}."],
  w6b: ["Base AC: ½ × {c} × BY = {a}, so BY = {by}.", "आधार AC: ½ × {c} × BY = {a}, इसलिए BY = {by}।", "પાયો AC: ½ × {c} × BY = {a}, તેથી BY = {by}."]
});

var RR = [
  { k: "a", b: 6, h: 4, hMax: 4, ax0: 1, snap: 0.25, nudge: 0.5, rec: 3, steps: ["pickP", "slide", "pickQ"] },
  { k: "b", b: 6, h: 4, hMax: 4, ax0: 1, snap: 0.25, nudge: 0.5, span: 1, steps: ["slide", "pickA", "pickB"] },
  { k: "c", b: 6, h: 4, hMax: 4, ax0: -1.5, snap: 0.25, nudge: 0.5, reflect: 1, steps: ["reflect", "path", "place"] },
  { k: "d", b: 6, h: 4, hMax: 4, ax0: 3, snap: 0.25, nudge: 0.5, steps: ["measure", "pickA", "pickB"] },
  { k: "e", b: 6, h: 4, hMax: 5, hT: 3, ax0: 1.5, snap: 0.25, nudge: 0.5, rec: 2, steps: ["height", "pickA", "slide"] },
  { k: "f", b: 5, h: 3, hMax: 3, ax0: 1.6, snap: 0.1, nudge: 0.1, c: 4, steps: ["place", "pickA", "pickB"] }
];
var CUR = null;

/* ---- the geometry: everything shown is computed from these ---- */
function tri(b, h, ax) { var AB = Math.hypot(ax, h), AC = Math.hypot(b - ax, h); return { AB: AB, AC: AC, per: b + AB + AC, area: b * h / 2 }; }
function addTrail(w, x) {
  var key = Math.round(x * 10); if (w.trail.some(function (t) { return Math.round(t[0] * 10) === key; })) return;
  w.trail.push([x, +tri(w.b, w.h, x).per.toFixed(4)]);
}
function walkTo(w, nx, step) {   /* the trail is filled in between two positions, so a fast drag leaves no gaps */
  var a = w.ax, n = Math.max(1, Math.round(Math.abs(nx - a) / step)), i;
  for (i = 1; i <= n; i++) addTrail(w, +(a + (nx - a) * i / n).toFixed(3));
}
function putA(w, nx) { walkTo(w, nx, roundOf().snap); w.ax = nx; w.moved = true; }
function setHeight(w, h) { w.h = h; w.trail = []; w.recs = []; addTrail(w, w.ax); }
function trailRange(w) { var lo = 1e9, hi = -1e9; w.trail.forEach(function (t) { lo = Math.min(lo, t[0]); hi = Math.max(hi, t[0]); }); return [lo, hi]; }
function spanOk(r, w) { var s = trailRange(w); return s[0] <= -2 && s[1] >= r.b + 2; }
function sideAB(w) { return tri(w.b, w.h, w.ax).AB; }
function stepKey(r, id) { return r.k + ":" + id; }
function slotsFor(r, id) {
  var w = S.w, t = tri(w.b, w.h, w.ax), area = t.area, c = r.c || 0;
  return { b: fmt(w.b), h: fmt(r.hT && (id === "height" || id === "pickA" || id === "slide") ? r.hT : w.h), c: fmt(c), a: fmt(area), by: c ? fmt(2 * area / c, 2) : "",
    n: id === "path" ? fmt(Math.hypot(w.b, 2 * w.h), 1) : id === "measure" ? fmt(t.AB, 1) : fmt(t.per, 1) };
}
function pickOf(r, id) {   /* the multiple-choice steps: question key, options (text) and the answer, all from the geometry */
  var w = S.w, b = r.b, h = w.h, o = function (k) { return tr(k); }, a;
  switch (stepKey(r, id)) {
    case "a:pickP": return { q: "tPredict", opts: ["oGrow", "oSame", "oShrink"].map(o), ans: o("oSame") };
    case "a:pickQ": return { q: "tConst", opts: ["oArea", "oPer", "oNeither"].map(o), ans: o("oArea") };
    case "b:pickA": return { q: "tMax", opts: ["oYesL", "oNoMax", "oYesR"].map(o), ans: o("oNoMax") };
    case "b:pickB": {
      var c = [["oAboveB", tri(b, h, 0).per], ["oAboveC", tri(b, h, b).per], ["oMid", tri(b, h, b / 2).per]], best = c[0];
      c.forEach(function (x) { if (x[1] < best[1] - 1e-9) best = x; });
      return { q: "tMin", opts: c.map(function (x) { return o(x[0]); }), ans: o(best[0]) };
    }
    case "d:pickA": {
      var t = tri(b, h, b / 2), k = Math.abs(t.AB - t.AC) < 1e-6 ? "oEq" : t.AB > t.AC ? "oABl" : "oACl";
      return { q: "tEq", opts: ["oABl", "oACl", "oEq"].map(o), ans: o(k) };
    }
    case "d:pickB": return { q: "tBis", opts: ["oMiddle", "oNearB", "oNearC"].map(o), ans: o("oMiddle") };
    case "e:pickA": a = [b * r.hT, b * r.h / 2, b * r.hT / 2]; return { q: "tPred5", opts: a.map(function (v) { return fmt(v, 2); }), ans: fmt(b * r.hT / 2, 2) };
    case "f:pickA": a = [b * h / 2, b * h, b + h]; return { q: "tArea6", opts: a.map(function (v) { return fmt(v, 2); }), ans: fmt(b * h / 2, 2) };
    case "f:pickB": a = [h, 2 * (b * h / 2) / r.c, b * h / 2 / r.c]; return { q: "tBY", opts: a.map(function (v) { return fmt(v, 2); }), ans: fmt(2 * (b * h / 2) / r.c, 2) };
  }
  return { q: "tConst", opts: [], ans: "" };
}
function fitA(w, lo, hi) { w.ax = clampN(w.ax, lo, hi); }

/* ---- gestures ---- */
function nudgeA(d) {
  var w = S.w, r = roundOf(); if (!CUR) return; var nx = clampN(+(w.ax + d).toFixed(3), CUR.xlo, CUR.xhi); if (nx === w.ax) return;
  walkTo(w, nx, r.snap); w.ax = nx; w.moved = true; sfx.tick();
}
function moveToWorld(wx) {
  var w = S.w, r = roundOf(); if (!CUR) return; var nx = clampN(+(Math.round(wx / r.snap) * r.snap).toFixed(3), CUR.xlo, CUR.xhi); if (nx === w.ax) return;
  walkTo(w, nx, r.snap); w.ax = nx; w.moved = true;
}
function segDist(p, a, b) { var f = footOf(p, a, b), u = subP(b, a), t = dotP(subP(f, a), u) / (dotP(u, u) || 1); return dist(p, lerpP(a, b, clampN(t, 0, 1))); }
function measureSide(which) {
  var w = S.w; if (which === "AB") w.mAB = 1; else w.mAC = 1;
  var t = tri(w.b, w.h, w.ax); sfx.pop(); say(tr("mMeas", { s: which, n: fmt(which === "AB" ? t.AB : t.AC, 1) }), "good");
}
function doRecord() {
  var w = S.w, r = roundOf(); if (w.recs.length >= r.rec) return;
  if (w.recs.some(function (q) { return Math.abs(q.x - w.ax) < 1; })) { softMiss(tr("mNear2")); return; }
  var a = tri(w.b, w.h, w.ax).area; w.recs.push({ x: w.ax, a: a }); sfx.pop(); say(tr("mArea", { a: fmt(a) }), "good");
}
function doReflect() { var w = S.w; if (w.refl) return; w.refl = 1; sfx.fold(); say(tr("mCjump"), "good"); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var w = { b: r.b, h: r.h, ax: r.ax0, trail: [], recs: [], hi: false, refl: 0, path: 0, pen: null, mAB: 0, mAC: 0, moved: false, drag: false, best: false };
    addTrail(w, r.ax0); return w;
  },
  onStep: function (r, id, w) {
    w.moved = false; w.drag = false; w.pen = null;
    if (isPick(id)) { w.ax = clampN(w.ax, r.b / 2 - 4, r.b / 2 + 4); }   /* the question view shows a narrower board: A must be in it */
  },
  task: function (r, id) {
    var s = slotsFor(r, id);
    switch (stepKey(r, id)) {
      case "a:slide": return tr("tSlide1"); case "b:slide": return tr("tSlide2");
      case "c:reflect": return tr("tRefl"); case "c:path": return tr("tPath"); case "c:place": return tr("tPlace");
      case "d:measure": return tr("tMeasure"); case "e:height": return tr("tHeight", s); case "e:slide": return tr("tSlide5");
      case "f:place": return tr("tFind", { h: fmt(r.h), b: fmt(r.b), c: fmt(r.c) });
    }
    var p = pickOf(r, id); return tr(p.q, { b: fmt(r.b), h: fmt(r.hT || r.h), c: fmt(r.c || 0) });
  },
  say: function (r, id) {
    var s = slotsFor(r, id);
    switch (stepKey(r, id)) {
      case "a:pickP": return tr("sayPredict"); case "a:slide": case "e:slide": return tr("sayRec"); case "b:slide": return tr("sayExplore");
      case "c:reflect": return tr("sayRefl"); case "c:path": return tr("sayPath"); case "c:place": return tr("sayPlace");
      case "d:measure": return tr("sayMeas"); case "e:height": return tr("sayHt", s); case "f:place": return tr("sayFind", s);
    }
    return tr("sayPick");
  },
  ready: function (r, id, w) {
    if (id === "slide") return r.rec ? w.recs.length >= r.rec : spanOk(r, w);
    if (id === "reflect") return !!w.refl;
    if (id === "path") return !!w.path;
    if (id === "place") return w.moved;
    if (id === "measure") return !!(w.mAB && w.mAC);
    return true;
  },
  judge: function (r, id, w) {
    if (id === "height") return w.h === r.hT ? null : { kind: "h" };
    if (id === "place" && r.c) { var ac = tri(w.b, w.h, w.ax).AC; if (Math.abs(ac - r.c) > 0.1001) return { kind: "ac", a: ac }; w.ax = w.b - Math.sqrt(r.c * r.c - w.h * w.h); return null; }   /* accepted within 0.1: A is then set exactly, so AC = 4 and BY = 3.75 are exact */
    if (id === "place" || id === "measure") {
      if (Math.abs(w.ax - w.b / 2) <= 0.3) { if (w.ax !== w.b / 2) { walkTo(w, w.b / 2, 0.25); w.ax = w.b / 2; } return null; }
      return { kind: "off" };
    }
    return null;
  },
  reveal: function (r, id, w) { this.solve(r, id, w); },
  pick: function (r, id) { var p = pickOf(r, id); return { opts: p.opts, ans: p.ans }; },
  truth: function (r) {
    var w = S.w, t = tri(w.b, w.h, w.ax);
    switch (r.k) {
      case "a": return fmt(t.area); case "b": return tr("oNoMax"); case "c": return fmt(tri(r.b, r.h, r.b / 2).per, 1);
      case "d": return fmt(tri(r.b, r.h, r.b / 2).AB, 1); case "e": return fmt(r.b * r.hT / 2); default: return fmt(2 * (r.b * r.h / 2) / r.c, 2);
    }
  },
  msg: function (r, id, kind, j) {
    var s = slotsFor(r, id), w = S.w, key = stepKey(r, id);
    if (id === "pickP" && kind !== "right") w.hi = true;   /* the prediction was a change: the height bar is shown as unchanged */
    if (kind === "right") {
      var rt = { "a:pickP": "rPredict", "a:slide": "rSlide1", "a:pickQ": "rConst", "b:slide": "rExplore", "b:pickA": "rNoMax", "b:pickB": "rLowest",
        "c:reflect": "rRefl", "c:path": "rPath", "c:place": "rPlace", "d:measure": "rMeas", "d:pickA": "rEq", "d:pickB": "rBis",
        "e:height": "rHt", "e:pickA": "rPred5", "e:slide": "rSlide5", "f:place": "rFind", "f:pickA": "rArea6", "f:pickB": "rBY" };
      return tr(rt[key], s);
    }
    if (kind === "ans") {
      var an = { "a:pickP": "ansPred", "a:slide": "ansSlide", "b:slide": "ansSlide", "e:slide": "ansSlide", "e:height": "ansHt", "c:place": "ansPlace", "d:measure": "ansMeas", "f:place": "ansFind" };
      return tr(an[key] || "ansPick", s);
    }
    if (key === "a:pickP") return tr("missPred"); if (key === "a:pickQ") return tr("missConst");
    if (id === "height") return tr("missHt", s); if (key === "c:place") return tr("missPlace"); if (id === "measure") return tr("missMeas");
    if (key === "f:place") return tr("missFind", { a: fmt(j ? j.a : 0, 2), c: fmt(r.c) });
    return tr("missPick");
  },
  hints: function (r, id) {
    var s = { h: fmt(r.hT || r.h), c: fmt(r.c || 0) }, L = function (a) { return a.map(function (k) { return tr(k, s); }); };
    switch (stepKey(r, id)) {
      case "a:pickP": return L(["h1", "h2", "hBar"]); case "a:slide": return L(["h1", "h2", "hRec", "hBar"]); case "a:pickQ": return L(["hQ1", "h2", "hBar"]);
      case "b:slide": return L(["hExp1", "hExp2", "hExp3"]); case "b:pickA": return L(["hMax1", "hMax2", "hExp3"]); case "b:pickB": return L(["hMin1", "hMin2", "hExp2"]);
      case "c:reflect": return L(["hPa1", "hRf1", "hRf2"]); case "c:path": return L(["hPa1", "hPa2", "hRf1"]);
      case "c:place": return L(["hPl1", "hPl2", "hPl3", "hPl4"]);
      case "d:measure": return L(["hMe1", "hMe2", "hEq1"]); case "d:pickA": return L(["hEq1", "hMe2", "hPl2"]); case "d:pickB": return L(["hBi1", "hBi2", "hPl4"]);
      case "e:height": return L(["hH1", "hBar", "hH1"]); case "e:pickA": return L(["h1", "hPr1", "hPr2"]); case "e:slide": return L(["hRec", "h2", "hBar"]);
      case "f:place": return L(["hFi1", "hFi2", "h2"]); case "f:pickA": return L(["h1", "hAr1", "hPr2"]); case "f:pickB": return L(["hBY1", "hBY2", "hAr1"]);
    }
    return L(["h1", "h2"]);
  },
  onHint: function (r, id, w, rung) { if (r.k === "c" && id === "place" && rung >= 3) w.best = true; },
  working: function (r) {
    var w = S.w, s = { b: fmt(r.b), h: fmt(r.hT || r.h), c: fmt(r.c || 0), a: fmt(r.b * (r.hT || r.h) / 2), by: r.c ? fmt(2 * (r.b * r.h / 2) / r.c, 2) : "", n: fmt(tri(r.b, r.h, r.b / 2).per, 1) };
    if (r.k === "d") s.n = fmt(tri(r.b, r.h, r.b / 2).AB, 1);
    var m = { a: ["w1a", "w1b"], b: ["w2a", "w2b"], c: ["w3a", "w3b", "w3c"], d: ["w4a", "w4b"], e: ["w5a"], f: ["w6a", "w6b"] }[r.k];
    return m.map(function (k) { return tr(k, s); });
  },
  snap: function (r, w, id) {
    var t = tri(w.b, w.h, w.ax);
    return { baseB: [0, 0], baseC: [w.b, 0], lineHeight: w.h, apexX: w.ax, area: +t.area.toFixed(3), perimeter: +t.per.toFixed(3), reflected: !!w.refl, cardIndex: S.i,
      recorded: w.recs.length, trailPoints: w.trail.length };
  },
  solve: function (r, id, w) {
    var b = r.b, xs;
    if (id === "slide") {
      if (r.rec) { xs = r.rec === 3 ? [0.5, 3, 5.5] : [1, 4]; w.recs = []; xs.forEach(function (x) { putA(w, x); w.recs.push({ x: x, a: tri(w.b, w.h, x).area }); }); }
      else { putA(w, -3); putA(w, b + 3); }
    }
    if (id === "height") setHeight(w, r.hT);
    if (id === "reflect") w.refl = 1;
    if (id === "path") w.path = 1;
    if (id === "place") putA(w, r.c ? +(b - Math.sqrt(r.c * r.c - r.h * r.h)).toFixed(1) : b / 2);
    if (id === "measure") { putA(w, b / 2); w.mAB = 1; w.mAC = 1; }
  },
  wrong: function (r, id, w) {
    if (id === "height") w.h = r.hMax;
    if (id === "place") putA(w, r.c ? 0 : r.b / 2 - 3);
    if (id === "measure") { putA(w, 0); w.mAB = 1; w.mAC = 1; }
  },
  introArt: function (g, x, y, w, h) {
    var a = y + 70, c = y + h - 60, cx = x + w / 2;
    gline(g, [x + 30, a], [x + w - 30, a], C.accent, 6); gline(g, [x + 30, c], [x + w - 30, c], "#2B2F3A", 8);
    el("path", { d: pathOf([[cx - 120, c], [cx + 120, c], [cx + 40, a]]), fill: C.accentPale, stroke: "#2B2F3A", "stroke-width": 6, "stroke-linejoin": "round" }, g);
    pointDot(g, [cx + 40, a], "A", { fill: C.purple, ink: C.purple, dx: 0, dy: -24, anchor: "middle" });
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), r = roundOf(); if (isPick(id) || !CUR) return;
    var movable = id === "slide" || id === "place" || id === "measure";
    if (name === "A" && movable) {
      if (kind === "down") w.drag = true;
      else if (kind === "move" && w.drag) moveToWorld(CUR.wx(x));
      else if (kind === "up" || kind === "cancel") { if (w.drag && moved) moveToWorld(CUR.wx(x)); w.drag = false; }
    } else if (name === "pen" && id === "path") {
      if (kind === "down" || kind === "move") w.pen = [CUR.wx(x), CUR.wy(y)];
      else {
        var Cp = [CUR.sx(w.b), CUR.sy(2 * w.h)];
        if (w.pen && kind === "up" && Math.hypot(x - Cp[0], y - Cp[1]) < 64) { w.path = 1; w.pen = null; sfx.ok(); say(tr("mPathOK", { n: fmt(Math.hypot(w.b, 2 * w.h), 1) }), "good"); }
        else { w.pen = null; if (kind === "up") softMiss(tr("mPathMiss")); }
      }
    } else if (kind === "up" && !moved && name === "") {
      if (id === "measure") {
        var A = [CUR.sx(w.ax), CUR.sy(w.h)], B = [CUR.sx(0), CUR.sy(0)], C2 = [CUR.sx(w.b), CUR.sy(0)];
        if (segDist([x, y], B, A) < 40) { measureSide("AB"); return; }
        if (segDist([x, y], C2, A) < 40) { measureSide("AC"); return; }
      }
      if (movable && x > CUR.plotL - 10 && x < CUR.plotR + 10 && y > CUR.gy0 && y < CUR.gy1) moveToWorld(CUR.wx(x));
    }
  },

  /* ---------------------------------------------------------------- the board ---------------------------------------------------------------- */
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), G = geom(bw, bh, r, pk), i, b = w.b, h = w.h, t = tri(b, h, w.ax);
    CUR = G;
    var B = [G.sx(0), G.sy(0)], Cv = [G.sx(b), G.sy(0)], A = [G.sx(w.ax), G.sy(h)], X = [A[0], B[1]];
    /* the readout strip: base, height, area, perimeter (all computed) */
    var texts = [tr("baseW") + " " + fmt(b), tr("hgtW") + " " + fmt(h), tr("areaW") + " " + fmt(t.area), tr("perW") + " " + fmt(t.per, 1)];
    var ws = texts.map(function (s) { return measure(s, T.micro) + 34; }), tot = ws.reduce(function (a, v) { return a + v; }, 0), gap = Math.min(14, Math.max(4, (bw - 88 - tot) / 3)), cx = 44;
    var sty = [{}, {}, { fill: C.goodPale, stroke: C.good, ink: C.goodDark }, { fill: C.accentPale, stroke: C.accentLight, ink: C.accentDark }];
    texts.forEach(function (s, k) { chip(g, cx + ws[k] / 2, 60, s, { size: "micro", h: 48, fill: sty[k].fill, stroke: sty[k].stroke, ink: sty[k].ink }); cx += ws[k] + gap; });
    /* the sheet and its grid */
    paperSheet(g, G.gx0, G.gy0, G.gx1 - G.gx0, G.gy1 - G.gy0);
    var d = "", xx, yy;
    for (xx = Math.ceil(G.xmin); G.sx(xx) <= G.plotR; xx++) d += "M" + G.sx(xx).toFixed(1) + " " + (G.gy0 + 8) + "V" + (G.gy1 - 8);
    for (yy = Math.ceil(G.ymin); yy <= Math.floor(G.ymax); yy++) { var gy = G.sy(yy); if (gy > G.gy0 + 8 && gy < G.gy1 - 8) d += "M" + G.plotL + " " + gy.toFixed(1) + "H" + G.plotR; }
    el("path", { d: d, stroke: "#E4E9F1", "stroke-width": 2, fill: "none", "pointer-events": "none" }, g);
    /* the height bar: the distance from l to BC, the same wherever A is */
    var gx = G.gx0 + 52, gy0 = A[1], gy1 = B[1];
    if (w.hi) el("rect", { x: gx - 30, y: gy0 - 16, width: 60, height: gy1 - gy0 + 32, rx: 18, fill: C.warmPale, stroke: C.warm, "stroke-width": 4 }, g);
    gline(g, [gx, gy0], [gx, gy1], C.good, w.hi ? 12 : 8); gline(g, [gx - 16, gy0], [gx + 16, gy0], C.good, 6); gline(g, [gx - 16, gy1], [gx + 16, gy1], C.good, 6);
    txt(g, "h = " + fmt(h), gx, gy0 - 30, { size: "micro", anchor: "middle", fill: C.goodDark });
    if (w.hi) txt(g, tr("sameW"), gx, gy1 + 50, { size: "micro", anchor: "middle", fill: C.warmDark });
    /* the line l, with arrows: it goes on for ever */
    gline(g, [G.plotL - 8, A[1]], [G.plotR + 10, A[1]], C.accent, 6);
    el("path", { d: pathOf([[G.plotL - 24, A[1]], [G.plotL - 6, A[1] - 11], [G.plotL - 6, A[1] + 11]]), fill: C.accent }, g);
    el("path", { d: pathOf([[G.plotR + 26, A[1]], [G.plotR + 8, A[1] - 11], [G.plotR + 8, A[1] + 11]]), fill: C.accent }, g);
    txt(g, "l", G.plotR - 8, A[1] + 40, { size: "label", anchor: "end", fill: C.accent });
    /* the triangle */
    el("path", { d: pathOf([B, Cv, A]), fill: C.accentPale, "fill-opacity": 0.9, stroke: "none" }, g);
    if (X[0] < B[0] - 1) gline(g, B, X, "#8794A6", 4, "4 9"); else if (X[0] > Cv[0] + 1) gline(g, Cv, X, "#8794A6", 4, "4 9");
    gline(g, A, X, C.good, 5, "4 9"); rightAngleMark(g, X, A, [X[0] + 10, X[1]], 22, C.good);
    var lit = function (on) { return on ? C.good : "#2B2F3A"; };
    gline(g, B, A, lit(w.mAB), w.mAB ? 8 : 6); gline(g, Cv, A, lit(w.mAC), w.mAC ? 8 : 6); gline(g, B, Cv, "#2B2F3A", 9);
    /* the records made so far, as flags on l */
    w.recs.forEach(function (q) { el("circle", { cx: G.sx(q.x), cy: A[1], r: 11, fill: C.good, stroke: "#fff", "stroke-width": 3 }, g); });
    if (w.best) { var BA = [G.sx(b / 2), A[1]]; el("circle", { cx: BA[0], cy: BA[1], r: 36, fill: "none", stroke: C.good, "stroke-width": 5, "stroke-dasharray": "3 9", "stroke-linecap": "round" }, g); }
    /* the side lengths a child has asked for */
    var cen = [(A[0] + B[0] + Cv[0]) / 3, (A[1] + B[1] + Cv[1]) / 3];
    function sideTag(P, Q, s, f) {
      var m = lerpP(P, Q, f == null ? 0.5 : f), n = unitP(subP(m, cen)), px = m[0] + n[0] * 22, py = m[1] + n[1] * 22 + 10;
      var tt = txt(g, s, px, py, { size: "micro", anchor: n[0] < 0 ? "end" : "start", fill: C.goodDark }); tt.setAttribute("stroke", "#fff"); tt.setAttribute("stroke-width", 7); tt.setAttribute("paint-order", "stroke");
    }
    if (w.mAB) sideTag(B, A, "AB = " + fmt(t.AB, 1)); if (w.mAC) sideTag(Cv, A, "AC = " + fmt(t.AC, 1));
    if (r.k === "f") { sideTag(Cv, A, "AC = " + fmt(t.AC, 2), 0.3); var ax = txt(g, "AX", A[0] + 14, (A[1] + B[1]) / 2 + 10, { size: "micro", fill: C.goodDark }); ax.setAttribute("stroke", "#fff"); ax.setAttribute("stroke-width", 7); ax.setAttribute("paint-order", "stroke"); }
    if (w.mAB && w.mAC && Math.abs(t.AB - t.AC) < 0.05) { equalTicks(g, B, A, 1, C.accentDark); equalTicks(g, Cv, A, 1, C.accentDark); }
    /* the bisector, once the question about it is asked */
    if (r.k === "d" && id === "pickB") {
      var M = [G.sx(b / 2), B[1]]; gline(g, M, [M[0], A[1] - 6], C.purple, 5, "10 9"); rightAngleMark(g, M, [M[0], M[1] - 10], [M[0] + 10, M[1]], 24, C.purple);
      pointDot(g, M, "M", { r: 9, fill: C.purple, ink: C.purple, dx: 0, dy: 50, anchor: "middle" });
    }
    /* the altitude from B to the line AC (card 6) */
    if (r.k === "f" && pk) {
      var Yw = footOf([0, 0], [w.ax, h], [b, 0]), Y = [G.sx(Yw[0]), G.sy(Yw[1])];
      gline(g, B, Y, C.coral, 6, "9 8"); rightAngleMark(g, Y, B, A, 22, C.coral);
      var by = Math.hypot(Yw[0], Yw[1]), bl = "BY" + (S.closed && id === "pickB" ? " = " + fmt(by, 2) : ""), mm = midP(B, Y);
      var bt = txt(g, bl, Y[0] + 24, Y[1] + 12, { size: "micro", fill: C.coralDark }); bt.setAttribute("stroke", "#fff"); bt.setAttribute("stroke-width", 7); bt.setAttribute("paint-order", "stroke");
      pointDot(g, X, "X", { r: 8, fill: C.good, ink: C.goodDark, dx: 0, dy: 50, anchor: "middle" });
    }
    if (r.k === "f" && !pk) pointDot(g, X, "X", { r: 8, fill: C.good, ink: C.goodDark, dx: 0, dy: 50, anchor: "middle" });
    /* the reflection of Cv in l, and the straight path from B to C' */
    var Cp = [Cv[0], G.sy(2 * h)];
    if (r.reflect && w.refl) {
      gline(g, Cv, Cp, "#7B8596", 3, "3 9"); rightAngleMark(g, [Cv[0], A[1]], Cv, [Cv[0] - 10, A[1]], 22, C.good);
      gline(g, A, Cp, C.coral, 5, "10 8"); equalTicks(g, A, Cv, 1, C.accentDark); equalTicks(g, A, Cp, 1, C.coral);
    }
    if (r.reflect && w.path) {
      gline(g, B, Cp, C.coral, 8);
      var lab = "BC' = " + fmt(Math.hypot(b, 2 * h), 1), lw = measure(lab, T.micro) + 34; chip(g, Cp[0] - 30 - lw / 2, Cp[1] + 6, lab, { size: "micro", fill: "#FDEDEA", stroke: C.coral, ink: C.coralDark });
    } else if (r.reflect && w.pen) gline(g, B, [G.sx(w.pen[0]), G.sy(w.pen[1])], C.coral, 6, "2 10");
    if (r.reflect && w.refl) pointDot(g, Cp, "C'", { fill: C.coral, ink: C.coralDark, dx: 22, dy: 10, r: 12 });
    /* the corners */
    pointDot(g, B, "B", { fill: "#2B2F3A", ink: "#2B2F3A", dx: 0, dy: 50, anchor: "middle" });
    pointDot(g, Cv, "C", { fill: "#2B2F3A", ink: "#2B2F3A", dx: 0, dy: 50, anchor: "middle" });
    pointDot(g, A, "A", { fill: C.purple, ink: C.purple, dx: 0, dy: -28, anchor: "middle", r: 14 });
    /* the panel: the trail, then the controls */
    panel(g, G, r, w, id, t);
    /* handles are drawn LAST so nothing sits on top of them */
    var movable = id === "slide" || id === "place" || id === "measure";
    if (movable && !S.closed) { var hd = grp(g, { "data-drag": "A" }); el("circle", { cx: A[0], cy: A[1], r: 46, fill: "transparent" }, hd); el("circle", { cx: A[0], cy: A[1], r: 27, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, hd); }
    if (id === "path" && !w.path && !S.closed) { var ph = grp(g, { "data-drag": "pen" }); el("circle", { cx: B[0], cy: B[1], r: 46, fill: "transparent" }, ph); el("circle", { cx: B[0], cy: B[1], r: 27, fill: "none", stroke: C.coral, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, ph); }
  },
  geo: function () {
    var G = CUR, w = S.w, r = roundOf();
    return { A: [G.sx(w.ax), G.sy(w.h)], B: [G.sx(0), G.sy(0)], C: [G.sx(w.b), G.sy(0)], Cp: [G.sx(w.b), G.sy(2 * w.h)], k: G.k, plotL: G.plotL, plotR: G.plotR, xlo: G.xlo, xhi: G.xhi,
      lY: G.sy(w.h), wx: function (x) { return G.sx(x); }, sx0: G.sx(0), ax: w.ax, h: w.h, recs: w.recs.length, trail: w.trail.length, panelX: G.px, panelW: G.pw, snap: r.snap };
  },
  pillKeys: { sayPredict: 0, saySlide: 0, sayRec: 0, sayExplore: 0, sayPick: 0, sayRefl: 0, sayPath: 0, sayPlace: 0, sayMeas: 0, sayHt: { h: 3 }, sayFind: { c: 4 },
    mArea: { a: 12 }, mNear2: 0, mCjump: 0, mPathOK: { n: 10 }, mPathMiss: 0, mMeas: { s: "AB", n: 5.8 },
    rPredict: 0, rSlide1: { a: 12 }, rConst: 0, rExplore: 0, rNoMax: 0, rLowest: 0, rRefl: 0, rPath: { n: 10 }, rPlace: { n: 16 }, rMeas: { n: 5 }, rEq: 0, rBis: 0, rHt: { h: 3 },
    rPred5: { b: 6, h: 3, a: 9 }, rSlide5: { a: 9 }, rFind: { c: 4 }, rArea6: { b: 5, h: 3, a: 7.5 }, rBY: { c: 4, a: 7.5, by: 3.75 },
    missPred: 0, missConst: 0, missPick: 0, missHt: { h: 3 }, missPlace: 0, missMeas: 0, missFind: { a: 4.07, c: 4 },
    ansPred: 0, ansPick: 0, ansSlide: 0, ansHt: { h: 3 }, ansPlace: 0, ansMeas: 0, ansFind: { c: 4 },
    h1: 0, h2: 0, hBar: 0, hRec: 0, hQ1: 0, hExp1: 0, hExp2: 0, hExp3: 0, hMax1: 0, hMax2: 0, hMin1: 0, hMin2: 0, hRf1: 0, hRf2: 0, hPa1: 0, hPa2: 0, hPl1: 0, hPl2: 0, hPl3: 0, hPl4: 0,
    hMe1: 0, hMe2: 0, hEq1: 0, hBi1: 0, hBi2: 0, hH1: { h: 3 }, hPr1: 0, hPr2: 0, hFi1: { h: 3 }, hFi2: { c: 4 }, hAr1: 0, hBY1: 0, hBY2: 0 }
};

/* ---- layout: the grid column on the left, the trail and the controls in a panel on the right (the trail alone on a question step) ---- */
function geom(bw, bh, r, pk) {
  var G = { pk: pk, gx0: 44, gy0: 100, gy1: bh - 32, py: 100 };
  G.pw = pk ? 346 : 504; G.px = bw - 44 - G.pw; G.gx1 = G.px - 20; G.plotL = G.gx0 + 104; G.plotR = G.gx1 - 20;
  var ymax = r.reflect ? 2 * r.hMax + 0.55 : r.hMax + 1.1, ymin = -1.15, avH = G.gy1 - G.gy0 - 16;
  G.k = Math.min(48, avH / (ymax - ymin)); G.ymax = ymax; G.ymin = ymin; G.top = G.gy0 + 8 + (avH - (ymax - ymin) * G.k) / 2;
  var xr = (G.plotR - G.plotL) / G.k, m = Math.floor((xr / 2 - 0.7) * 2) / 2;
  var xrNP = (904 - 20 - 148) / G.k, mNP = Math.floor((xrNP / 2 - 0.7) * 2) / 2;   /* the range A can travel and the trail covers is the same on a question step */
  G.xmin = r.b / 2 - xr / 2; G.xlo = r.b / 2 - mNP; G.xhi = r.b / 2 + mNP;
  G.sx = function (x) { return G.plotL + (x - G.xmin) * G.k; }; G.sy = function (y) { return G.top + (ymax - y) * G.k; };
  G.wx = function (X) { return G.xmin + (X - G.plotL) / G.k; }; G.wy = function (Y) { return ymax - (Y - G.top) / G.k; };
  return G;
}
function lowOf(w) { var lo = 1e9; w.trail.forEach(function (t) { lo = Math.min(lo, t[1]); }); return lo; }
function highOf(w) { var hi = -1e9; w.trail.forEach(function (t) { hi = Math.max(hi, t[1]); }); return hi; }
function panel(g, G, r, w, id, t) {
  var x = G.px, wd = G.pw, y = G.py, two = r.k === "b", hdr = 40 + 36 * (two ? 2 : 1);
  var rows = (id === "slide" && r.rec) || id === "place" ? 3 : 2;
  var plotH = G.pk ? 100 : clampN(G.gy1 - 6 - (y + hdr + 14 + 8 + 104 + 8 + (rows === 3 ? 90 : 0)), 30, 76), ch = r.c ? (G.pk ? 176 : 110) : hdr + plotH + 14;
  el("rect", { x: x, y: y, width: wd, height: ch, rx: 20, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  if (r.c) {   /* card 6: what is given */
    txt(g, tr("givenW"), x + 16, y + 34, { size: "micro", fill: C.ink });
    var gl = ["AX = " + fmt(r.h), "BC = " + fmt(r.b), "AC = " + fmt(r.c)];
    if (G.pk) gl.forEach(function (s, k) { txt(g, s, x + 16, y + 76 + k * 40, { size: "micro", weight: REG, fill: C.inkSoft }); });
    else txt(g, gl.join(",  "), x + 16, y + 76, { size: "micro", weight: REG, fill: C.inkSoft });
  } else {
    txt(g, tr("trailW"), x + 16, y + 34, { size: "micro", fill: C.ink });
    txt(g, tr("lowW", { n: w.trail.length ? fmt(lowOf(w), 1) : "–" }), x + 16, y + 34 + 36, { size: "micro", weight: REG, fill: C.goodDark });
    if (two) txt(g, tr("highW", { n: w.trail.length ? fmt(highOf(w), 1) : "–" }), x + 16, y + 34 + 72, { size: "micro", weight: REG, fill: C.inkSoft });
    var p0 = y + hdr + 6, p1 = y + ch - 12, q0 = x + 24, q1 = x + wd - 24;
    var pLo = tri(r.b, r.h, r.b / 2).per, pHi = Math.max(tri(r.b, r.h, G.xlo).per, tri(r.b, r.h, G.xhi).per);
    var px = function (v) { return q0 + (v - G.xlo) / (G.xhi - G.xlo) * (q1 - q0); }, py = function (v) { return p1 - 8 - (v - pLo) / (pHi - pLo || 1) * (p1 - p0 - 16); };
    gline(g, [q0, p1], [q1, p1], C.hair, 3);
    var lo = lowOf(w);
    w.trail.forEach(function (d) { el("circle", { cx: px(d[0]), cy: py(d[1]), r: 5, fill: C.accentLight }, g); });
    w.trail.forEach(function (d) { if (Math.abs(d[1] - lo) < 1e-6) { el("circle", { cx: px(d[0]), cy: py(d[1]), r: 12, fill: "none", stroke: C.good, "stroke-width": 4 }, g); el("circle", { cx: px(d[0]), cy: py(d[1]), r: 6, fill: C.good }, g); } });
    el("circle", { cx: px(w.ax), cy: py(t.per), r: 8, fill: C.purple, stroke: "#fff", "stroke-width": 3 }, g);
  }
  if (G.pk) return;
  var y2 = y + ch + 8, y3 = y2 + 112, k = r.nudge, off = S.closed;
  function nudgeRow(wd2) {
    var bl = bbtn(g, "nl", "left", x, y2, 104, 104, null, function () { nudgeA(-k); }, { kind: "ghost", disabled: off || w.ax <= G.xlo + 1e-6 });
    el("path", { d: "M" + (x + 60) + " " + (y2 + 30) + " L" + (x + 40) + " " + (y2 + 52) + " L" + (x + 60) + " " + (y2 + 74), fill: "none", stroke: C.accent, "stroke-width": 10, "stroke-linecap": "round", "stroke-linejoin": "round", "pointer-events": "none" }, bl);
    var br = bbtn(g, "nr", "right", x + 112, y2, 104, 104, null, function () { nudgeA(k); }, { kind: "ghost", disabled: off || w.ax >= G.xhi - 1e-6 });
    el("path", { d: "M" + (x + 112 + 44) + " " + (y2 + 30) + " L" + (x + 112 + 64) + " " + (y2 + 52) + " L" + (x + 112 + 44) + " " + (y2 + 74), fill: "none", stroke: C.accent, "stroke-width": 10, "stroke-linecap": "round", "stroke-linejoin": "round", "pointer-events": "none" }, br);
  }
  if (id === "slide" && r.rec) {
    nudgeRow(); bbtn(g, "rec", "Record", x + 224, y2, wd - 224, 104, tr("recBtn"), doRecord, { kind: "primary", size: "prompt", disabled: off || w.recs.length >= r.rec });
    txt(g, tr("recW"), x + 8, y3 + 62, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 168 });
    for (var q = 0; q < r.rec; q++) {
      var bx = x + 190 + q * ((wd - 190) / r.rec), bwid = (wd - 190) / r.rec - 10, rec = w.recs[q];
      el("rect", { x: bx, y: y3 + 20, width: bwid, height: 64, rx: 18, fill: rec ? C.goodPale : "#fff", stroke: rec ? C.good : C.hair, "stroke-width": 3, "stroke-dasharray": rec ? null : "6 8" }, g);
      if (rec) txt(g, fmt(rec.a), bx + bwid / 2, y3 + 62, { size: "label", anchor: "middle", fill: C.goodDark });
    }
  } else if (id === "slide") {
    nudgeRow(); bbtn(g, "clr", "Clear", x + 224, y2, wd - 224, 104, tr("clearW"), function () { w.trail = []; addTrail(w, w.ax); sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: off || w.trail.length < 2 });
  } else if (id === "height") {
    stepper(g, "ht", x, y2, wd, 104, tr("hOf", { h: fmt(w.h) }), function () { if (w.h > 1) { setHeight(w, w.h - 1); sfx.tick(); } }, function () { if (w.h < r.hMax) { setHeight(w, w.h + 1); sfx.tick(); } },
      { off: off, minusOff: w.h <= 1, plusOff: w.h >= r.hMax });
  } else if (id === "reflect") {
    bbtn(g, "refl", "Reflect", x, y2, wd, 104, tr("reflW"), doReflect, { kind: "primary", size: "prompt", disabled: off || !!w.refl });
  } else if (id === "path") {
    bbtn(g, "redo", "Redo", x, y2, wd, 104, tr("reset"), function () { w.path = 0; w.pen = null; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: off || !w.path });
  } else if (id === "place") {
    nudgeRow();
    if (r.c) pill2(g, x, y3, wd, 64, "AC = " + fmt(tri(w.b, w.h, w.ax).AC, 2), { size: "label", fill: C.accentPale, stroke: C.accentLight, ink: C.accentDark });
    else pill2(g, x, y3, wd, 64, tr("bentW", { n: fmt(sideAB(w) + tri(w.b, w.h, w.ax).AC, 1) }), { size: "label", fill: "#FDEDEA", stroke: C.coral, ink: C.coralDark });
  } else if (id === "measure") {
    var hw = (wd - 8) / 2;
    bbtn(g, "mab", "Measure AB", x, y2, hw, 104, tr("mAB"), function () { measureSide("AB"); }, { kind: w.mAB ? "good" : "ghost", size: "prompt", disabled: off });
    bbtn(g, "mac", "Measure AC", x + hw + 8, y2, hw, 104, tr("mAC"), function () { measureSide("AC"); }, { kind: w.mAC ? "good" : "ghost", size: "prompt", disabled: off });
  }
}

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
post({ type: "ready", toolId: TOOL_ID, toolKey: "triangle_slider" });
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
