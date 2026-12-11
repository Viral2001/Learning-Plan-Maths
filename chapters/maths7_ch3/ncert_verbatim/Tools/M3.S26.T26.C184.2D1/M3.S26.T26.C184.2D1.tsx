// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch3_viral_newtools/class7_ch3_zero_filled_subtraction_column.html ("Zero Filled Subtraction Column", M3.S26.T26.C184.2D1; the HTML's own id was class7_ch3_zero_filled_subtraction_column).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S26.T26.C184.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Zero Filled Subtraction Column board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Zero Filled Subtraction Column"></svg>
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
/* Zero Filled Subtraction Column · M3.S26.T26.C184.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 3 A Peek Beyond the Point.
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
var TOOL_ID = "M3.S26.T26.C184.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch3:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Zero Filled Subtraction Column
// KEY: zero_filled_subtraction_column
// PICS: hero_subcol

/* NCERT Ganita Prakash Grade 7 ch 3, subtracting decimals. Learning object: a vertical subtraction FRAME with a fixed decimal-point column.
   The child (1) estimates the difference from the whole parts, (2) slides the lower number until its point sits in the point column and taps the empty
   places of the shorter number to fill them with zero tiles, (3) subtracts from the right: borrows when a digit is too small and types each digit on a keypad.
   Every number is held as exact digits / whole thousandths (never floating point). Six cards = the plan's six tool_questions, in order. */
Object.assign(STR, {
  title: ["Zero Filled Subtraction Column", "शून्य भरकर घटाने का स्तंभ", "શૂન્ય ભરીને બાદબાકીનો સ્તંભ"],
  blurb: ["Line up the points. Fill zeros. Subtract place by place.", "दशमलव बिंदु एक सीध में रखो। शून्य भरो। स्थान-स्थान पर घटाओ।", "દશાંશ ચિહ્ન એક લીટીમાં ગોઠવો. શૂન્ય ભરો. સ્થાન પ્રમાણે બાદ કરો."],
  finishTitle: ["Decimals subtracted in a column", "दशमलव स्तंभ में घटाए", "દશાંશ સ્તંભમાં બાદ કર્યા"],
  tEst: ["{a} − {b}. Using the whole parts, pick the range for the difference.", "{a} − {b}। पूर्ण भागों से अंतर की सीमा चुनो।", "{a} − {b}. પૂર્ણ ભાગ પરથી તફાવતની સીમા પસંદ કરો."],
  tAlign: ["Slide the lower number so its point sits under the point.", "नीचे की संख्या ऐसे खिसकाओ कि उसका बिंदु ऊपर के बिंदु के नीचे आए।", "નીચેની સંખ્યા એવી ખસેડો કે તેનું ચિહ્ન ઉપરના ચિહ્ન નીચે આવે."],
  tBuild: ["Put the points in one line. Fill the short number with zeros.", "बिंदु एक सीध में लाओ। छोटी संख्या में शून्य भरो।", "ચિહ્ન એક લીટીમાં લાવો. ટૂંકી સંખ્યામાં શૂન્ય ભરો."],
  tSub: ["Subtract {a} − {b}. Start at the right.", "{a} − {b} घटाओ। दाईं ओर से शुरू करो।", "{a} − {b} બાદ કરો. જમણેથી શરૂ કરો."],
  oRange: ["Between {a} and {b}", "{a} और {b} के बीच", "{a} અને {b} ની વચ્ચે"],
  sEst: ["Look at the whole number parts first.", "पहले पूर्ण संख्या वाले भाग देखो।", "પહેલાં પૂર્ણ સંખ્યાવાળા ભાગ જુઓ."],
  sAlign: ["Slide the lower number under the point.", "नीचे की संख्या को बिंदु के नीचे खिसकाओ।", "નીચેની સંખ્યાને ચિહ્ન નીચે ખસેડો."],
  sFill: ["Tap each dashed place to add a zero.", "हर बिंदीदार जगह दबाकर शून्य भरो।", "દરેક ડૅશવાળી જગ્યા દબાવી શૂન્ય ભરો."],
  sSub: ["Start at the right. Type each digit.", "दाईं ओर से शुरू करो। हर अंक लिखो।", "જમણેથી શરૂ કરો. દરેક અંક લખો."],
  mShift: ["The points are not in one line yet.", "बिंदु अभी एक सीध में नहीं हैं।", "ચિહ્ન હજી એક લીટીમાં નથી."],
  mAligned: ["Points in one line!", "बिंदु एक सीध में हैं!", "ચિહ્ન એક લીટીમાં છે!"],
  mAlignedZ: ["Points in line! Now add the zeros.", "बिंदु सीध में! अब शून्य भरो।", "ચિહ્ન લીટીમાં! હવે શૂન્ય ભરો."],
  mZero: ["A zero added. The value is the same.", "शून्य जुड़ा। मान वही रहा।", "શૂન્ય ઉમેર્યું. કિંમત એ જ રહી."],
  mZeroAll: ["All places filled. Press Check.", "सब जगह भर गईं। जाँचें दबाओ।", "બધી જગ્યા ભરાઈ. તપાસો દબાવો."],
  mBorrowFirst: ["{t} is too small for {b}. Borrow first.", "{t} में से {b} नहीं घटता। पहले उधार लो।", "{t} માંથી {b} ન ઘટે. પહેલાં ઉછીનું લો."],
  mBorrowNo: ["No borrow needed here.", "यहाँ उधार की ज़रूरत नहीं।", "અહીં ઉછીનું લેવાની જરૂર નથી."],
  mBorrowed: ["Borrowed. This place is now {t}.", "उधार लिया। यहाँ अब {t} है।", "ઉછીનું લીધું. અહીં હવે {t} છે."],
  mChain: ["Borrowed across zeros. Now {t}.", "शून्यों के पार उधार लिया। अब {t}।", "શૂન્યોની પાર ઉછીનું લીધું. હવે {t}."],
  mDigit: ["Look again: {t} − {b}.", "फिर देखो: {t} − {b}।", "ફરી જુઓ: {t} − {b}."],
  mDigitOk: ["{t} − {b} = {d}. Next place.", "{t} − {b} = {d}। अगला स्थान।", "{t} − {b} = {d}. આગળનું સ્થાન."],
  mAllDone: ["Every place done. Press Check.", "सब स्थान हो गए। जाँचें दबाओ।", "બધાં સ્થાન થઈ ગયાં. તપાસો દબાવો."],
  mReset: ["Column cleared. Start again.", "स्तंभ साफ़ हुआ। फिर शुरू करो।", "સ્તંભ સાફ થયો. ફરી શરૂ કરો."],
  rEst: ["Yes! The answer is near {wd}.", "हाँ! उत्तर {wd} के पास है।", "હા! જવાબ {wd} ની પાસે છે."],
  rBuild: ["Points in line, zeros filled. Now subtract.", "बिंदु सीध में, शून्य भरे। अब घटाओ।", "ચિહ્ન લીટીમાં, શૂન્ય ભર્યાં. હવે બાદ કરો."],
  rAlign: ["Points are in one line. Now subtract.", "बिंदु एक सीध में हैं। अब घटाओ।", "ચિહ્ન એક લીટીમાં છે. હવે બાદ કરો."],
  rSub: ["{d} lies between {lo} and {hi}. Correct!", "{d}, {lo} और {hi} के बीच है। सही!", "{d}, {lo} અને {hi} ની વચ્ચે છે. સાચું!"],
  missEst: ["Look at the whole parts {wa} and {wb}.", "पूर्ण भाग {wa} और {wb} देखो।", "પૂર્ણ ભાગ {wa} અને {wb} જુઓ."],
  missAlign: ["The points are not in one line yet.", "बिंदु अभी एक सीध में नहीं हैं।", "ચિહ્ન હજી એક લીટીમાં નથી."],
  missZero: ["Some empty places still need a zero.", "कुछ खाली जगहों पर शून्य बाकी है।", "કેટલીક ખાલી જગ્યાએ શૂન્ય બાકી છે."],
  missSub: ["Not yet. Check each place again.", "अभी नहीं। हर स्थान फिर देखो।", "હજી નહીં. દરેક સ્થાન ફરી જુઓ."],
  ansEst: ["The right range is shown in green.", "सही सीमा हरे रंग में है।", "સાચી સીમા લીલા રંગમાં છે."],
  ansBuild: ["Points lined up and zeros filled for you.", "बिंदु और शून्य तुम्हारे लिए भर दिए।", "ચિહ્ન અને શૂન્ય તમારા માટે ગોઠવ્યાં."],
  ansSub: ["The column is done. Answer {d}.", "स्तंभ पूरा हुआ। उत्तर {d}।", "સ્તંભ પૂરો થયો. જવાબ {d}."],
  hE1: ["Use only the whole parts: {wa} and {wb}.", "सिर्फ़ पूर्ण भाग लो: {wa} और {wb}।", "ફક્ત પૂર્ણ ભાગ લો: {wa} અને {wb}."],
  hE2: ["{wa} − {wb} = {wd}. The answer is near it.", "{wa} − {wb} = {wd}। उत्तर इसके पास है।", "{wa} − {wb} = {wd}. જવાબ તેની પાસે છે."],
  hE3: ["Decimals shift it by less than 1 each way.", "दशमलव इसे दोनों ओर 1 से कम खिसकाते हैं।", "દશાંશ તેને બંને બાજુ 1 થી ઓછું ખસેડે છે."],
  hB1: ["Are the points in one line? Same places?", "क्या बिंदु एक सीध में हैं? स्थान बराबर?", "ચિહ્ન એક લીટીમાં છે? સ્થાન સરખાં?"],
  hB2: ["Fill zeros on the right of the short one.", "छोटी संख्या के दाईं ओर शून्य भरो।", "ટૂંકી સંખ્યાની જમણે શૂન્ય ભરો."],
  hB3: ["Slide with the arrows. Tap each dashed 0.", "तीरों से खिसकाओ। बिंदीदार 0 दबाओ।", "તીરથી ખસેડો. ડૅશવાળા 0 દબાવો."],
  hS1: ["Begin at the right. Top digit big enough?", "दाईं ओर से शुरू करो। ऊपर का अंक बड़ा है?", "જમણેથી શરૂ કરો. ઉપરનો અંક મોટો છે?"],
  hS2: ["If the top digit is smaller, borrow.", "ऊपर का अंक छोटा हो तो उधार लो।", "ઉપરનો અંક નાનો હોય તો ઉછીનું લો."],
  hS3: ["Borrow 1 from the left: it becomes 10 here.", "बाएँ से 1 उधार लो: यहाँ वह 10 बनता है।", "ડાબેથી 1 ઉછીનું લો: અહીં તે 10 બને."],
  wk1: ["{a} − {b}: put the points in one line.", "{a} − {b}: बिंदु एक सीध में रखो।", "{a} − {b}: ચિહ્ન એક લીટીમાં રાખો."],
  wk2: ["Fill zeros on the right: {a} − {b}.", "दाईं ओर शून्य भरो: {a} − {b}।", "જમણે શૂન્ય ભરો: {a} − {b}."],
  wk2b: ["Both have the same places: {a} − {b}.", "दोनों में स्थान बराबर हैं: {a} − {b}।", "બંનેમાં સ્થાન સરખાં છે: {a} − {b}."],
  wk3: ["Subtract from the right, borrow when a digit is too small: {d}.", "दाईं ओर से घटाओ, अंक छोटा हो तो उधार लो: {d}।", "જમણેથી બાદ કરો, અંક નાનો હોય તો ઉછીનું લો: {d}."],
  wk4: ["{d} lies between {lo} and {hi}, so it fits the estimate.", "{d}, {lo} और {hi} के बीच है, इसलिए अनुमान से मेल खाता है।", "{d}, {lo} અને {hi} ની વચ્ચે છે, તેથી અંદાજ સાથે મેળ ખાય છે."],
  slideW: ["Slide the lower number", "नीचे की संख्या खिसकाओ", "નીચેની સંખ્યા ખસેડો"],
  stAl: ["Points in one line", "बिंदु एक सीध में", "ચિહ્ન એક લીટીમાં"],
  stNo: ["Points not in one line", "बिंदु एक सीध में नहीं", "ચિહ્ન એક લીટીમાં નથી"],
  zerosN: ["Zeros added: {n} of {m}", "शून्य जुड़े: {m} में से {n}", "શૂન્ય ઉમેર્યાં: {m} માંથી {n}"],
  noteZ: ["A zero at the end of a decimal changes nothing.", "दशमलव के अंत में शून्य जोड़ने से मान नहीं बदलता।", "દશાંશના અંતે શૂન્ય ઉમેરવાથી કિંમત બદલાતી નથી."],
  noteB: ["Borrow: 1 less on the left, 10 more here.", "उधार: बाएँ में 1 कम, यहाँ 10 अधिक।", "ઉછીનું: ડાબે 1 ઓછું, અહીં 10 વધારે."],
  borrow: ["Borrow", "उधार लो", "ઉછીનું લો"],
  barQ: ["Where can the answer sit?", "उत्तर कहाँ हो सकता है?", "જવાબ ક્યાં હોઈ શકે?"],
  barR: ["Estimate: between {lo} and {hi}", "अनुमान: {lo} और {hi} के बीच", "અંદાજ: {lo} અને {hi} ની વચ્ચે"],
  barD: ["{d} is between {lo} and {hi}", "{d}, {lo} और {hi} के बीच है", "{d}, {lo} અને {hi} ની વચ્ચે છે"],
  pl1: ["Tens", "दहाई", "દસક"], pl0: ["Ones", "इकाई", "એકમ"], pl_1: ["Tenths", "दसवाँ भाग", "દશાંશ"],
  pl_2: ["Hundredths", "सौवाँ भाग", "સોમો ભાગ"], pl_3: ["Thousandths", "हज़ारवाँ भाग", "હજારમો ભાગ"],
  doneW: ["Done", "पूरा हुआ", "પૂરું થયું"],
  dashed: ["add a zero", "शून्य जोड़ो", "શૂન્ય ઉમેરો"]
});

/* ---------- the six cards: the plan's tool_questions, in order. Digits are kept as strings {w: whole part, f: decimals}. ---------- */
var CARDS = [
  { a: { w: "3", f: "5" }, b: { w: "2", f: "7" }, d0: 1 },
  { a: { w: "84", f: "691" }, b: { w: "77", f: "345" }, d0: -2 },
  { a: { w: "17", f: "" }, b: { w: "16", f: "198" }, d0: 2 },
  { a: { w: "17", f: "" }, b: { w: "0", f: "05" }, d0: -1 },
  { a: { w: "34", f: "505" }, b: { w: "18", f: "1" }, d0: 2 },
  { a: { w: "9", f: "9" }, b: { w: "9", f: "09" }, d0: -2 }
];
var PERM = [[0, 1, 2], [1, 0, 2], [2, 1, 0], [1, 2, 0], [2, 0, 1], [0, 2, 1]];   /* where the right range sits among the three options */
function digOf(n, p) {   /* the digit of n at power p (p >= 0 whole, p < 0 decimal), or null if n has no digit there */
  if (p >= 0) { var i = n.w.length - 1 - p; return i >= 0 ? +n.w.charAt(i) : null; }
  var j = -p - 1; return j < n.f.length ? +n.f.charAt(j) : null;
}
function thou(n) { return (+n.w) * 1000 + (+((n.f + "000").slice(0, 3))); }   /* the number as whole thousandths */
function txtN(n, pad) { var f = n.f; while (f.length < pad) f += "0"; return n.w + (f ? "." + f : ""); }
function diffTxt(t) { var fr = String(1000 + t % 1000).slice(1).replace(/0+$/, ""); return Math.floor(t / 1000) + (fr ? "." + fr : ""); }
function expD(r, p) { return Math.floor(r.tD / Math.pow(10, p + 3)) % 10; }   /* the right digit of the difference at power p */
function req(r, p) { return p <= 0 || r.tD >= Math.pow(10, p + 3); }          /* a leading zero above the ones place is not asked for */
var RR = CARDS.map(function (c, i) {
  var dec = Math.max(c.a.f.length, c.b.f.length), tA = thou(c.a), tB = thou(c.b), wa = +c.a.w, wb = +c.b.w, wd = wa - wb;
  var lo = Math.max(0, wd - 1), hi = wd === 0 ? 1 : wd + 1, base = [[lo, hi], [hi, hi + 2], [hi + 3, hi + 5]];
  return { a: c.a, b: c.b, dec: dec, top: c.a.w.length - 1, tA: tA, tB: tB, tD: tA - tB, wa: wa, wb: wb, wd: wd, lo: lo, hi: hi, d0: c.d0, opts: PERM[i].map(function (j) { return base[j]; }),
    A: txtN(c.a, 0), B: txtN(c.b, 0), Ap: txtN(c.a, dec), Bp: txtN(c.b, dec), D: diffTxt(tA - tB), steps: ["pickEst", "build", "sub"] };
});
function ghosts(r) {   /* the empty places on the right of the shorter number (keys like "a-2" = number a, power -2) */
  var g = [], p; [["a", r.a], ["b", r.b]].forEach(function (x) { for (p = -x[1].f.length - 1; p >= -r.dec; p--) g.push(x[0] + p); }); return g;
}
function bDig(r, w, p) { var d = digOf(r.b, p); return d != null ? d : (w.z["b" + p] ? 0 : null); }
function ensure(r, w) {   /* the working numbers of the subtraction, made the first time the step is used */
  if (w.tops) return;
  w.tops = {}; for (var p = r.top; p >= -r.dec; p--) { var d = digOf(r.a, p); w.tops[p] = d == null ? 0 : d; }
  w.ty = {}; w.bor = []; w.c = -r.dec;
}
function botV(r, w, p) { var d = bDig(r, w, p); return d == null ? 0 : d; }
function advanceC(r, c) { c++; return (c > r.top || (c > 0 && !req(r, c))) ? 99 : c; }
function placeName(p) { return tr(p === 1 ? "pl1" : p === 0 ? "pl0" : "pl_" + (-p)); }
function tyStr(r, w) {   /* what the child has typed so far, as a number */
  var s = "", p, any = false; for (p = r.top; p >= -r.dec; p--) { var v = w.ty[p]; if (v == null) { if (p > 0 && !req(r, p)) continue; s += "_"; } else { if (p > 0 && !any && v === 0) continue; any = true; s += v; } if (p === 0) s += "."; }
  return s.replace(/^\./, "0.").replace(/\.$/, "");
}

/* ---------- actions ---------- */
function fillZero(key) {
  var w = S.w, r = roundOf(); if (w.z[key]) return; w.z[key] = 1; sfx.pop();
  say(ghosts(r).filter(function (k) { return !w.z[k]; }).length ? tr("mZero") : tr("mZeroAll"), "good");
}
function slide(dd) {
  var w = S.w, r = roundOf(), nd = clampN(w.d + dd, -2, 2); if (nd === w.d) { sfx.tick(); return; } w.d = nd; sfx.tick();
  if (nd === 0) say(ghosts(r).length ? tr("mAlignedZ") : tr("mAligned"), "good"); else say(tr("mShift"), "info");
}
function doBorrow() {
  var r = roundOf(), w = S.w, c = w.c, q, p; ensure(r, w); if (c === 99) return;
  if (w.tops[c] >= botV(r, w, c)) { softMiss(tr("mBorrowNo")); return; }
  for (q = c + 1; q <= r.top && w.tops[q] < 1; q++);
  if (q > r.top) { softMiss(tr("mBorrowNo")); return; }
  w.tops[q]--; for (p = q - 1; p > c; p--) w.tops[p] = 9; w.tops[c] += 10; w.bor.push([q, c]); sfx.fold();
  say(tr(q === c + 1 ? "mBorrowed" : "mChain", { t: w.tops[c] }), "good");
}
function typeDigit(v) {
  var r = roundOf(), w = S.w, c; ensure(r, w); c = w.c; if (c === 99) return;
  var t = w.tops[c], b = botV(r, w, c);
  if (t < b) { softMiss(tr("mBorrowFirst", { t: t, b: b })); return; }
  if (v !== t - b) { softMiss(tr("mDigit", { t: t, b: b })); return; }
  w.ty[c] = v; w.c = advanceC(r, c); sfx.pop();
  say(w.c === 99 ? tr("mAllDone") : tr("mDigitOk", { t: t, b: b, d: v }), "good");
}
function backDigit() {
  var r = roundOf(), w = S.w, p, last = null; ensure(r, w);
  for (p = -r.dec; p <= r.top; p++) if (w.ty[p] != null) last = p;
  if (last == null) { sfx.tick(); return; }
  delete w.ty[last]; w.c = last; sfx.tick();
}
function resetSub() { var w = S.w; w.tops = null; ensure(roundOf(), w); sfx.tick(); say(tr("mReset"), "info"); }
function solveBuild(r, w) { w.d = 0; ghosts(r).forEach(function (k) { w.z[k] = 1; }); }
function solveSub(r, w) {
  solveBuild(r, w); w.tops = null; ensure(r, w); var guard = 40;
  while (w.c !== 99 && guard-- > 0) { if (w.tops[w.c] < botV(r, w, w.c)) doBorrow(); typeDigit(w.tops[w.c] - botV(r, w, w.c)); }
}

/* ---------- drawing ---------- */
function geom(id) {
  var b = id === "build", pitch = b ? 96 : 104, k0 = b ? -2 : 0, n = b ? 9 : 5, X0 = b ? 104 : 120, PT = 44;
  return { pitch: pitch, k0: k0, n: n, X0: X0, PT: PT, tw: pitch - 8, cx: function (k) { return X0 + (k - k0) * pitch + (k >= 2 ? PT : 0); },
    ptx: X0 + (2 - k0) * pitch + PT / 2, right: X0 + (k0 + n - 1 - k0) * pitch + PT + pitch };
}
function tileAt(g, x, y, tw, th, s, o) {
  o = o || {}; el("rect", { x: x, y: y, width: tw, height: th, rx: 16, fill: o.fill || "#fff", stroke: o.stroke || C.hair, "stroke-width": 3, "stroke-dasharray": o.dash || null }, g);
  if (s !== "") txt(g, s, x + tw / 2, y + th / 2 + T.xl * 0.35, { anchor: "middle", fill: o.ink || C.ink, size: "xl" });
}
function pointDotAt(g, x, y, th) { el("circle", { cx: x, cy: y + th * 0.76, r: 8, fill: C.ink }, g); }
function arrowIcon(g, cx, cy, dir, col) {
  el("path", { d: "M" + (cx - 28 * dir) + " " + cy + " L" + (cx + 28 * dir) + " " + cy + " M" + (cx + 6 * dir) + " " + (cy - 22) + " L" + (cx + 28 * dir) + " " + cy + " L" + (cx + 6 * dir) + " " + (cy + 22), fill: "none", stroke: col, "stroke-width": 8, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
}
function exprDraw(g, cxm, y, r) {
  var sz = T.display, gap = 56, mi = measure("−", sz), wa = measure(r.a.w, sz), fa = r.a.f ? measure("." + r.a.f, sz) : 0, wb = measure(r.b.w, sz), fb = r.b.f ? measure("." + r.b.f, sz) : 0;
  var x = cxm - (wa + fa + gap + mi + gap + wb + fb) / 2;
  txt(g, r.a.w, x, y, { size: "display", fill: C.accent }); x += wa;
  if (r.a.f) { txt(g, "." + r.a.f, x, y, { size: "display", fill: C.inkSoft }); x += fa; }
  x += gap; txt(g, "−", x, y, { size: "display", fill: C.ink }); x += mi + gap;
  txt(g, r.b.w, x, y, { size: "display", fill: C.accent }); x += wb;
  if (r.b.f) txt(g, "." + r.b.f, x, y, { size: "display", fill: C.inkSoft });
}
function estBar(g, x, y, W, r, mode, mark) {   /* the estimate bar: a number line with the range the difference must lie in; mark = the difference sits on it */
  var t0 = Math.max(0, r.wd - 2), v, ok = r.tD > r.lo * 1000 && r.tD < r.hi * 1000;
  function px(u) { return x + (u - t0) / 4 * W; }
  txt(g, mode === 0 ? tr("barQ") : mark ? tr("barD", { d: r.D, lo: r.lo, hi: r.hi }) : tr("barR", { lo: r.lo, hi: r.hi }), x - 10, y + 26, { size: "micro", fill: mark ? (ok ? C.goodDark : C.coralDark) : C.inkSoft, maxw: W + 40, weight: mark ? BOLD : REG });
  el("rect", { x: x, y: y + 56, width: W, height: 10, rx: 5, fill: "#E7DFC9" }, g);
  if (mode >= 1) el("rect", { x: px(r.lo), y: y + 48, width: px(r.hi) - px(r.lo), height: 26, rx: 8, fill: C.goodPale, stroke: C.good, "stroke-width": 3 }, g);
  for (v = t0; v <= t0 + 4; v++) {
    el("line", { x1: px(v), x2: px(v), y1: y + 46, y2: y + 76, stroke: C.inkSoft, "stroke-width": 3 }, g);
    txt(g, String(v), px(v), y + 110, { size: "micro", anchor: "middle", fill: C.inkSoft, weight: REG });
  }
  if (mark) { var mx = px(r.tD / 1000); el("path", { d: "M" + (mx - 15) + " " + (y + 32) + " L" + (mx + 15) + " " + (y + 32) + " L" + mx + " " + (y + 58) + " Z", fill: ok ? C.good : C.coral, stroke: "#fff", "stroke-width": 2 }, g); }
}
function keypad(g, x, y, kh) {
  var r = roundOf(), w = S.w, off = S.closed || w.c === 99, rows = [[1, 2, 3], [4, 5, 6], [7, 8, 9], ["b", 0, "r"]], i, j;
  var nothing = true, p; for (p = -r.dec; p <= r.top; p++) if (w.ty[p] != null) nothing = false;
  for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) {
    var key = rows[i][j], kx = x + j * 112, ky = y + i * (kh + 8), b;
    if (typeof key === "number") bbtn(g, "key:" + key, String(key), kx, ky, 104, kh, String(key), (function (v) { return function () { typeDigit(v); }; })(key), { kind: "ghost", size: "xl", disabled: off });
    else if (key === "b") {
      b = bbtn(g, "key:back", "delete last digit", kx, ky, 104, kh, null, backDigit, { kind: "ghost", disabled: S.closed || nothing });
      var cx = kx + 52, cy = ky + kh / 2;
      el("path", { d: "M" + (cx - 30) + " " + cy + " L" + (cx - 8) + " " + (cy - 22) + " L" + (cx + 30) + " " + (cy - 22) + " L" + (cx + 30) + " " + (cy + 22) + " L" + (cx - 8) + " " + (cy + 22) + " Z M" + (cx - 2) + " " + (cy - 10) + " L" + (cx + 18) + " " + (cy + 10) + " M" + (cx + 18) + " " + (cy - 10) + " L" + (cx - 2) + " " + (cy + 10), fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linejoin": "round", "stroke-linecap": "round" }, b);
    } else {
      b = bbtn(g, "key:reset", "clear the column", kx, ky, 104, kh, null, resetSub, { kind: "ghost", disabled: S.closed || (nothing && !w.bor.length) });
      turnIcon(b, kx + 52, ky + kh / 2, C.accent, false, 1.3);
    }
  }
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { d: r.d0, z: {}, tops: null, ty: {}, bor: [], c: -r.dec }; },
  task: function (r, id, w) {
    if (id === "pickEst") return tr("tEst", { a: r.A, b: r.B });
    if (id === "build") return tr(ghosts(r).length ? "tBuild" : "tAlign");
    return tr("tSub", { a: r.A, b: r.B });
  },
  say: function (r, id, w) {
    if (id === "pickEst") return tr("sEst");
    if (id === "build") return tr(w.d === 0 && ghosts(r).length ? "sFill" : "sAlign");
    return tr("sSub");
  },
  ready: function (r, id, w) {
    if (id === "build") return w.d === 0 && ghosts(r).every(function (k) { return w.z[k]; });
    if (id === "sub") return w.c === 99;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "build") return w.d !== 0 ? { k: "align" } : ghosts(r).every(function (k) { return w.z[k]; }) ? null : { k: "zero" };
    if (id === "sub") { ensure(r, w); for (var p = -r.dec; p <= r.top; p++) if (req(r, p) && w.ty[p] !== expD(r, p)) return { k: "sub", p: p }; }
    return null;
  },
  reveal: function (r, id, w) { if (id === "build") solveBuild(r, w); if (id === "sub") solveSub(r, w); },
  pick: function (r, id) {
    return { opts: r.opts.map(function (x) { return tr("oRange", { a: x[0], b: x[1] }); }), ans: tr("oRange", { a: r.lo, b: r.hi }) };
  },
  truth: function (r) { return r.D; },
  msg: function (r, id, kind, j) {
    var sl = { wa: r.wa, wb: r.wb, wd: r.wd, lo: r.lo, hi: r.hi, d: r.D };
    if (id === "pickEst") return tr(kind === "right" ? "rEst" : kind === "ans" ? "ansEst" : "missEst", sl);
    if (id === "build") return kind === "right" ? tr(ghosts(r).length ? "rBuild" : "rAlign") : kind === "ans" ? tr("ansBuild") : tr(j && j.k === "zero" ? "missZero" : "missAlign");
    return tr(kind === "right" ? "rSub" : kind === "ans" ? "ansSub" : "missSub", sl);
  },
  hints: function (r, id) {
    var sl = { wa: r.wa, wb: r.wb, wd: r.wd };
    if (id === "pickEst") return [tr("hE1", sl), tr("hE3"), tr("hE2", sl)];
    if (id === "build") return [tr("hB1"), tr("hB2"), tr("hB3")];
    return [tr("hS1"), tr("hS2"), tr("hS3")];
  },
  working: function (r) {
    return [tr("wk1", { a: r.A, b: r.B }), tr(r.Ap === r.A && r.Bp === r.B ? "wk2b" : "wk2", { a: r.Ap, b: r.Bp }), tr("wk3", { d: r.D }), tr("wk4", { d: r.D, lo: r.lo, hi: r.hi })];
  },
  snap: function (r, w, id) {
    return { minuend: r.A, subtrahend: r.B, zerosFilled: Object.keys(w.z).length, pointsAligned: w.d === 0, borrows: w.bor.length, estimateLow: r.lo, estimateHigh: r.hi,
      difference: id === "sub" && w.tops ? tyStr(r, w) : "", cardIndex: S.i };
  },
  solve: function (r, id, w) { if (id === "build") solveBuild(r, w); if (id === "sub") solveSub(r, w); },
  wrong: function (r, id, w) {
    if (id === "build") { w.d = w.d === 0 ? 1 : w.d; }
    if (id === "sub") { solveSub(r, w); w.ty[-r.dec] = (expD(r, -r.dec) + 1) % 10; }
  },
  introArt: function (g, x, y, w, h) { txt(g, "17.00", x + w / 2, y + h / 2 - 8, { size: "xl", anchor: "middle" }); txt(g, "− 0.05", x + w / 2, y + h / 2 + 62, { size: "xl", anchor: "middle" }); },
  geo: function () { var w = S.w; return { d: w.d, c: w.c, z: Object.keys(w.z).length, bor: w.bor ? w.bor.length : 0, ty: w.ty }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), sub = id === "sub", build = id === "build", i, p, k;
    var barTop = bh - 156;
    if (id === "pickEst") { exprDraw(g, bw / 2, 150, r); estBar(g, 130, 236, bw - 260, r, 0, false); return; }
    if (sub) ensure(r, w);
    var Q = geom(id), tw = Q.tw, th = Math.max(60, Math.min(84, Math.floor((bh - 232) / 3.4))), vp = th + 8, yA = 76, yB = yA + vp, yRule = yB + th + 8, yR = yB + th + 16;
    var al = w.d === 0, done = sub && w.c === 99;
    function row(y) { el("rect", { x: Q.X0 - 8, y: y - 4, width: Q.right - Q.X0 + 12, height: th + 8, rx: 20, fill: "#FFEFC8" }, g); }
    row(yA); row(yB); if (sub) row(yR);
    if (sub && w.c !== 99) el("rect", { x: Q.cx(1 - w.c) - 3, y: yA - 8, width: tw + 6, height: yR + th - yA + 16, rx: 18, fill: C.accentPale, "fill-opacity": 0.9, stroke: C.accent, "stroke-width": 3, "stroke-dasharray": "3 9" }, g);
    /* the fixed decimal-point column */
    el("line", { x1: Q.ptx, x2: Q.ptx, y1: yA - 10, y2: (sub ? yR + th : yB + th) + 10, stroke: build && al ? C.good : C.accent, "stroke-width": build && al ? 6 : 4, "stroke-dasharray": "3 11", "stroke-linecap": "round" }, g);
    pointDotAt(g, Q.ptx, yA, th); if (al || sub) pointDotAt(g, Q.ptx, yB, th); if (sub) pointDotAt(g, Q.ptx, yR, th);
    txt(g, "−", Q.X0 - 40, yB + th / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink });
    /* the upper number A */
    for (p = r.top; p >= -r.dec; p--) {
      k = 1 - p; var dA = digOf(r.a, p), x = Q.cx(k), zf = dA == null && w.z["a" + p];
      if (dA == null && !zf) continue;
      if (sub) { var val = w.tops[p], chg = val !== (dA == null ? 0 : dA); tileAt(g, x, yA, tw, th, String(val), { fill: chg ? C.warmPale : zf ? C.goodPale : "#fff", stroke: chg ? C.warm : zf ? C.good : C.hair, ink: chg ? C.warmDark : C.ink }); }
      else tileAt(g, x, yA, tw, th, String(zf ? 0 : dA), zf ? { fill: C.goodPale, stroke: C.good, ink: C.goodDark } : null);
    }
    /* borrow arrows between the places that lent and the places that received */
    if (sub) w.bor.forEach(function (b) {
      var x1 = Q.cx(1 - b[0]) + tw / 2, x2 = Q.cx(1 - b[1]) + tw / 2, y0 = yA - 10, hh = Math.min(54, 26 + 14 * (b[0] - b[1] - 1));
      el("path", { d: "M" + x1 + " " + y0 + " Q" + ((x1 + x2) / 2) + " " + (y0 - hh * 1.6) + " " + x2 + " " + y0, fill: "none", stroke: C.warm, "stroke-width": 5, "stroke-linecap": "round" }, g);
      el("path", { d: "M" + (x2 - 11) + " " + (y0 - 14) + " L" + x2 + " " + y0 + " L" + (x2 + 11) + " " + (y0 - 14), fill: "none", stroke: C.warm, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    });
    /* the lower number B (moves with the slide) */
    var bTop = r.b.w.length - 1;
    for (p = Math.max(bTop, r.top); p >= -r.dec; p--) {
      var dB = bDig(r, w, p); if (dB == null) continue;
      k = 1 - p + (build ? w.d : 0); var zb = digOf(r.b, p) == null;
      tileAt(g, Q.cx(k), yB, tw, th, String(dB), zb ? { fill: C.goodPale, stroke: C.good, ink: C.goodDark } : null);
    }
    if (build && !al) { var kb = 1 + w.d, bx = Q.cx(kb) + Q.pitch - 4; el("circle", { cx: bx, cy: yB + th * 0.76, r: 8, fill: C.coral }, g); }
    /* the answer row */
    if (sub) {
      el("line", { x1: Q.X0 - 6, x2: Q.right + 4, y1: yRule, y2: yRule, stroke: C.ink, "stroke-width": 6, "stroke-linecap": "round" }, g);
      for (p = r.top; p >= -r.dec; p--) {
        if (!req(r, p)) continue; k = 1 - p; var ty = w.ty[p];
        if (ty != null) tileAt(g, Q.cx(k), yR, tw, th, String(ty), { fill: C.accentPale, stroke: C.accent, ink: C.accentDark });
        else tileAt(g, Q.cx(k), yR, tw, th, "", { fill: "#fff", stroke: p === w.c ? C.accent : C.hair, dash: p === w.c ? "10 8" : null });
      }
    }
    /* the zero-fill slots: shown once the points are in one line (they are the buttons, so they go last among the tiles) */
    if (build && al) ghosts(r).forEach(function (key) {
      if (w.z[key]) return; var who = key.charAt(0), pw = +key.slice(1), kk = 1 - pw, yy = who === "a" ? yA : yB, gx = Q.cx(kk);
      var gg = grp(g, { class: S.closed ? "off" : "btn" });
      el("rect", { class: "face", x: gx, y: yy, width: tw, height: th, rx: 16, fill: "#fff", stroke: C.accent, "stroke-width": 4, "stroke-dasharray": "10 8" }, gg);
      txt(gg, "0", gx + tw / 2, yy + th / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: "#B8C4D4" });
      el("rect", { x: gx - 4, y: yy + th / 2 - 52, width: Q.pitch + 8 - 0, height: 104, fill: "transparent" }, gg);
      mkTap(gg, "z:" + key, tr("dashed"), A(function () { fillZero(key); }), S.closed);
    });
    estBar(g, Q.X0 + 10, barTop, 560, r, 1, done);
    /* the right-hand panel */
    if (build) {
      var px0 = 1040, nG = ghosts(r).length, nF = ghosts(r).filter(function (q) { return w.z[q]; }).length;
      var ys = wrapTxt(g, tr("slideW"), px0, 70, 388, { size: "micro", max: 2, lh: 38, fill: C.inkSoft });
      arrowIcon(bbtn(g, "sl-", "slide left", px0, 124, 184, 104, null, function () { slide(-1); }, { kind: "ghost", disabled: S.closed || w.d <= -2 }), px0 + 92, 176, -1, C.accent);
      arrowIcon(bbtn(g, "sl+", "slide right", px0 + 204, 124, 184, 104, null, function () { slide(1); }, { kind: "ghost", disabled: S.closed || w.d >= 2 }), px0 + 296, 176, 1, C.accent);
      pill2(g, px0, 248, 388, 64, tr(al ? "stAl" : "stNo"), { fill: al ? C.goodPale : C.warmPale, stroke: al ? C.good : C.warm, ink: al ? C.goodDark : C.warmDark });
      if (nG) pill2(g, px0, 324, 388, 64, tr("zerosN", { n: nF, m: nG }), { fill: nF === nG ? C.goodPale : "#fff", stroke: nF === nG ? C.good : C.hair, ink: nF === nG ? C.goodDark : C.ink });
      wrapTxt(g, tr("noteZ"), px0, nG ? 424 : 348, 388, { size: "micro", max: 3, lh: 36, fill: C.inkSoft });
    } else {
      var kh = Math.max(84, Math.min(104, Math.floor((bh - 34 - 36 - 24) / 4))), kx0 = bw - 44 - 328, qx = Q.right + 28, pw = kx0 - 16 - qx;
      keypad(g, kx0, 34, kh);
      var cur = w.c;
      pill2(g, qx, 34, pw, 64, cur === 99 ? tr("doneW") : placeName(cur), { fill: C.accentPale, stroke: C.accent, ink: C.accentDark });
      pill2(g, qx, 108, pw, 96, cur === 99 ? tyStr(r, w) : w.tops[cur] + " − " + botV(r, w, cur) + " = ?", { size: "prompt", fill: cur !== 99 && w.tops[cur] < botV(r, w, cur) ? C.coralLight : "#fff", stroke: cur !== 99 && w.tops[cur] < botV(r, w, cur) ? C.coralDark : C.hair, ink: cur !== 99 && w.tops[cur] < botV(r, w, cur) ? "#fff" : C.ink });
      bbtn(g, "borrow", "borrow", qx, 218, pw, 104, tr("borrow"), doBorrow, { kind: "warm", size: "prompt", disabled: S.closed || cur === 99 });
      wrapTxt(g, tr("noteB"), qx, 366, pw, { size: "micro", max: 3, lh: 36, fill: C.inkSoft });
    }
  },
  pillKeys: { sEst: 0, sAlign: 0, sFill: 0, sSub: 0, mShift: 0, mAligned: 0, mAlignedZ: 0, mZero: 0, mZeroAll: 0, mBorrowFirst: { t: 12, b: 7 }, mBorrowNo: 0, mBorrowed: { t: 15 }, mChain: { t: 10 }, mDigit: { t: 12, b: 7 }, mDigitOk: { t: 12, b: 7, d: 5 }, mAllDone: 0, mReset: 0,
    rEst: { wd: 17 }, rBuild: 0, rAlign: 0, rSub: { d: "16.405", lo: 15, hi: 17 }, missEst: { wa: 84, wb: 77 }, missAlign: 0, missZero: 0, missSub: 0, ansEst: 0, ansBuild: 0, ansSub: { d: "16.405" },
    hE1: { wa: 84, wb: 77 }, hE2: { wa: 34, wb: 18, wd: 16 }, hE3: 0, hB1: 0, hB2: 0, hB3: 0, hS1: 0, hS2: 0, hS3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "zero_filled_subtraction_column" });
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
