// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch14_viral_newtools/class8_ch14_parallelogram_cutter.html ("Parallelogram Cutter: Cut and Slide", M2.S14.T14.C106.2D1; the HTML's own id was class8_ch14_parallelogram_cutter).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S14.T14.C106.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Parallelogram Cutter: Cut and Slide board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Parallelogram Cutter: Cut and Slide"></svg>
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
/* Parallelogram Cutter: Cut and Slide · M2.S14.T14.C106.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 14 Area.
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
var TOOL_ID = "M2.S14.T14.C106.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Parallelogram Cutter: Cut and Slide
// KEY: parallelogram_cutter
// PICS: hero_parallelogram

/* NCERT Ganita Prakash Grade 8 ch 14 "Area", parallelogram section.
   Learning object: a parallelogram on a grid with a dashed cut line that always stays square to the chosen base. Cut off the right triangle, slide it to the other end,
   and the rectangle with the same base and height lights up. Area = base x height, for either side taken as the base; the slanting side is never the height.
   Educator feedback 2026-11-23 ("answer is already given, it should not reveal before ask"): a round that ASKS for the area (r.ask = the step whose answer is, or needs, the area)
   draws, says and exposes NO area, product or formula until that step is answered (or revealed after two misses): see pcShow. The panel carries the givens only (base, height, slant side). */
Object.assign(STR, {
  title: ["Parallelogram Cutter: Cut and Slide", "समांतर चतुर्भुज कटर: काटो और खिसकाओ", "સમાંતર ચતુષ્કોણ કટર: કાપો અને સરકાવો"],
  blurb: ["Cut a slanted shape. Slide a piece. Find its area.", "तिरछी आकृति काटो। टुकड़ा खिसकाओ। क्षेत्रफल पाओ।", "ત્રાંસો આકાર કાપો. ટુકડો સરકાવો. ક્ષેત્રફળ મેળવો."],
  finishTitle: ["Area of a parallelogram = base × height", "समांतर चतुर्भुज का क्षेत्रफल = आधार × ऊँचाई", "સમાંતર ચતુષ્કોણનું ક્ષેત્રફળ = પાયો × ઊંચાઈ"],
  wBase: ["Base", "आधार", "પાયો"], wHeight: ["Height", "ऊँचाई", "ઊંચાઈ"], wSlant: ["Slant side", "तिरछी भुजा", "ત્રાંસી બાજુ"], wArea: ["Area", "क्षेत्रफल", "ક્ષેત્રફળ"],
  wSl2: ["Slant", "तिरछी", "ત્રાંસી"],
  keep: ["Keep it", "रखो", "રાખો"], chBase: ["Change base", "आधार बदलो", "પાયો બદલો"],
  /* the cards (tasks) */
  tPred: ["Base {b}, height {h}. Same area after cut and slide? Guess.", "आधार {b}, ऊँचाई {h}। काटकर खिसकाने पर क्या क्षेत्रफल वही रहेगा? अनुमान लगाओ।", "પાયો {b}, ઊંચાઈ {h}. કાપી સરકાવ્યા પછી ક્ષેત્રફળ એટલું જ રહેશે? અંદાજ લગાવો."],
  tCut: ["Drag the dashed cut line to the top corner.", "बिंदीदार कट रेखा को ऊपर के कोने तक खींचो।", "ટપકાંવાળી કાપ-રેખાને ઉપરના ખૂણા સુધી ખેંચો."],
  tSlide: ["Slide the triangle to the other end.", "त्रिभुज को दूसरे सिरे तक खिसकाओ।", "ત્રિકોણને બીજા છેડે સરકાવો."],
  tCS: ["Base {b}, height {h}: cut and slide to make a rectangle.", "आधार {b}, ऊँचाई {h}: काटो और खिसकाकर आयत बनाओ।", "પાયો {b}, ઊંચાઈ {h}: કાપો અને સરકાવીને લંબચોરસ બનાવો."],
  tCS5: ["Sides {b} and {sl}, height {h} on side {b}. Cut and slide.", "भुजाएँ {b} और {sl}, भुजा {b} पर ऊँचाई {h}। काटो और खिसकाओ।", "બાજુઓ {b} અને {sl}, બાજુ {b} પર ઊંચાઈ {h}. કાપો અને સરકાવો."],
  tTurn: ["Use the other side as base. Cut again.", "दूसरी भुजा को आधार लो। फिर काटो।", "બીજી બાજુને પાયો લો. ફરી કાપો."],
  tBuild: ["Base {b}, height {h}: keep three different parallelograms.", "आधार {b}, ऊँचाई {h}: तीन अलग समांतर चतुर्भुज रखो।", "પાયો {b}, ઊંચાઈ {h}: ત્રણ અલગ સમાંતર ચતુષ્કોણ રાખો."],
  tTilt: ["Sides {b} and {sl}. Lean the parallelogram.", "भुजाएँ {b} और {sl}। समांतर चतुर्भुज को झुकाओ।", "બાજુઓ {b} અને {sl}. સમાંતર ચતુષ્કોણને નમાવો."],
  pArea: ["What is the area of the parallelogram?", "समांतर चतुर्भुज का क्षेत्रफल कितना है?", "સમાંતર ચતુષ્કોણનું ક્ષેત્રફળ કેટલું છે?"],
  pSlant: ["Was the slanting side used anywhere?", "क्या तिरछी भुजा कहीं काम आई?", "શું ત્રાંસી બાજુ ક્યાંય વપરાઈ?"],
  pSame: ["The three areas: what do you see?", "तीनों क्षेत्रफल: तुम क्या देखते हो?", "ત્રણેય ક્ષેત્રફળ: તમે શું જુઓ છો?"],
  pBig: ["Both have sides {b} and {sl}. Which is bigger?", "दोनों की भुजाएँ {b} और {sl} हैं। कौन बड़ा है?", "બંનેની બાજુઓ {b} અને {sl} છે. કયું મોટું છે?"],
  pWhy: ["Why is the parallelogram's area less?", "समांतर चतुर्भुज का क्षेत्रफल कम क्यों है?", "સમાંતર ચતુષ્કોણનું ક્ષેત્રફળ ઓછું કેમ છે?"],
  pH: ["Find the height on the side {sl}.", "भुजा {sl} पर ऊँचाई ज्ञात करो।", "બાજુ {sl} પર ઊંચાઈ શોધો."],
  pArea2: ["With the new base {b}, what is the area?", "नए आधार {b} के साथ क्षेत्रफल क्या है?", "નવા પાયા {b} સાથે ક્ષેત્રફળ કેટલું છે?"],
  /* answer buttons: short, one line each */
  oSame: ["Yes, same", "हाँ, वही", "હા, સરખું"], oBigger: ["No, bigger", "नहीं, बड़ा", "ના, મોટું"], oSmaller: ["No, smaller", "नहीं, छोटा", "ના, નાનું"],
  oNotUsed: ["No, not used", "नहीं, नहीं लगी", "ના, નથી વપરાઈ"], oUsedH: ["Yes, as height", "हाँ, ऊँचाई बनी", "હા, ઊંચાઈ તરીકે"], oUsedB: ["Yes, as base", "हाँ, आधार बनी", "હા, પાયા તરીકે"],
  oAllSame: ["All equal", "सब बराबर", "બધા સરખા"], oSlantBig: ["Most slanted wins", "सबसे तिरछी बड़ी", "સૌથી ત્રાંસો મોટો"], oUprightBig: ["Least slanted wins", "सबसे सीधी बड़ी", "સૌથી સીધો મોટો"],
  oRect: ["The rectangle", "आयत", "લંબચોરસ"], oPara: ["Parallelogram", "समांतर चतुर्भुज", "સમાંતર ચતુષ્કોણ"], oEqual: ["Both equal", "दोनों बराबर", "બંને સરખા"],
  oHLess: ["Height is less", "ऊँचाई कम है", "ઊંચાઈ ઓછી છે"], oBShort: ["Base is shorter", "आधार छोटा है", "પાયો નાનો છે"], oSlLong: ["Slant is longer", "तिरछी लंबी है", "ત્રાંસી લાંબી છે"],
  /* the message pill (<= 44 characters in every language) */
  sayPred: ["Guess first. Pick an answer.", "पहले अनुमान लगाओ। उत्तर चुनो।", "પહેલાં અંદાજ લગાવો. જવાબ પસંદ કરો."],
  sayCut: ["Drag the dashed line along the base.", "बिंदीदार रेखा को आधार पर खींचो।", "ટપકાંવાળી રેખાને પાયા પર ખેંચો."],
  saySlide: ["Drag the orange triangle across.", "नारंगी त्रिभुज को खिसकाओ।", "નારંગી ત્રિકોણને સરકાવો."],
  sayCS: ["Cut along the height. Then slide.", "ऊँचाई पर काटो। फिर खिसकाओ।", "ઊંચાઈ પર કાપો. પછી સરકાવો."],
  sayBuild: ["Drag the top side. Keep three shapes.", "ऊपरी भुजा खींचो। तीन आकृतियाँ रखो।", "ઉપરની બાજુ ખેંચો. ત્રણ આકાર રાખો."],
  sayTilt: ["Drag the top side to lean it.", "ऊपरी भुजा खींचकर झुकाओ।", "ઉપરની બાજુ ખેંચીને નમાવો."],
  sayTurn: ["Press Change base. Then cut again.", "आधार बदलो दबाओ। फिर काटो।", "પાયો બદલો દબાવો. પછી ફરી કાપો."],
  sayPick: ["Look at the figure. Pick an answer.", "आकृति देखो। उत्तर चुनो।", "આકૃતિ જુઓ. જવાબ પસંદ કરો."],
  mCut: ["Square to the base. Cut made!", "आधार पर समकोण। कट लग गया!", "પાયા પર કાટખૂણો. કાપ થયો!"],
  mNearCut: ["Move it to the top corner.", "इसे ऊपर के कोने तक ले जाओ।", "તેને ઉપરના ખૂણા સુધી લઈ જાઓ."],
  mTilt: ["The cut stays square to the base.", "कट आधार से समकोण पर ही रहता है।", "કાપ પાયા સાથે કાટખૂણે જ રહે છે."],
  mShort: ["Slide it all the way across.", "इसे पूरा खिसकाओ।", "તેને પૂરેપૂરો સરકાવો."],
  mFit: ["It fits! Area = {b} × {h} = {a}.", "ठीक बैठा! क्षेत्रफल = {b} × {h} = {a}।", "બરાબર બેઠો! ક્ષેત્રફળ = {b} × {h} = {a}."],
  mFit2: ["It fits! It is a rectangle now.", "ठीक बैठा! अब यह आयत है।", "બરાબર બેઠો! હવે આ લંબચોરસ છે."],
  mKept: ["Kept: slant {s}.", "रखा: तिरछी {s}।", "રાખ્યું: ત્રાંસી {s}."],
  mDup: ["You kept this one already.", "यह पहले ही रखा है।", "આ તો પહેલેથી રાખ્યું છે."],
  mFlat: ["Lean it first: slide the top side.", "पहले झुकाओ: ऊपरी भुजा खिसकाओ।", "પહેલાં નમાવો: ઉપરની બાજુ સરકાવો."],
  mTurned: ["Turned. Now cut along the new height.", "घुमा दिया। नई ऊँचाई पर काटो।", "ફેરવ્યું. નવી ઊંચાઈ પર કાપો."],
  rPred: ["Let us check it by cutting.", "काटकर जाँचते हैं।", "કાપીને તપાસીએ."],
  rCut: ["Cut made along the height.", "ऊँचाई पर कट लग गया।", "ઊંચાઈ પર કાપ થયો."],
  rSlide: ["The rectangle has area {a}.", "आयत का क्षेत्रफल {a} है।", "લંબચોરસનું ક્ષેત્રફળ {a} છે."],
  rRect: ["The pieces make a rectangle.", "टुकड़ों से आयत बन गया।", "ટુકડાઓથી લંબચોરસ બન્યો."],
  rArea: ["Area = base × height = {a}.", "क्षेत्रफल = आधार × ऊँचाई = {a}।", "ક્ષેત્રફળ = પાયો × ઊંચાઈ = {a}."],
  rSlant: ["Right! The slant side is not used.", "सही! तिरछी भुजा काम नहीं आती।", "સાચું! ત્રાંસી બાજુ વપરાતી નથી."],
  rBuild: ["Three shapes kept. Compare them.", "तीन आकृतियाँ रखीं। तुलना करो।", "ત્રણ આકાર રાખ્યા. સરખાવો."],
  rSame: ["Right! Same base, same height, same area.", "सही! वही आधार, वही ऊँचाई, वही क्षेत्रफल।", "સાચું! પાયો, ઊંચાઈ સરખાં, ક્ષેત્રફળ સરખું."],
  rTilt: ["Leaned! The sides stay {b} and {sl}.", "झुकाया! भुजाएँ {b} और {sl} ही रहीं।", "નમાવ્યું! બાજુઓ {b} અને {sl} જ રહી."],
  rBig: ["Right! The rectangle covers more.", "सही! आयत ज़्यादा ढकता है।", "સાચું! લંબચોરસ વધારે ઢાંકે છે."],
  rWhy: ["Yes! The height got smaller.", "हाँ! ऊँचाई घट गई।", "હા! ઊંચાઈ ઘટી ગઈ."],
  rH: ["Right! {a} ÷ {sl} is about {x}.", "सही! {a} ÷ {sl} लगभग {x} है।", "સાચું! {a} ÷ {sl} લગભગ {x} છે."],
  rTurn: ["Base {b}, height {h}: a rectangle again.", "आधार {b}, ऊँचाई {h}: फिर आयत।", "પાયો {b}, ઊંચાઈ {h}: ફરી લંબચોરસ."],
  rSame2: ["Right! Any side as base: same area.", "सही! कोई भी भुजा आधार हो: वही क्षेत्रफल।", "સાચું! કોઈ પણ બાજુ પાયો: સરખું ક્ષેત્રફળ."],
  missPred: ["Think: the pieces are the same.", "सोचो: टुकड़े तो वही हैं।", "વિચારો: ટુકડા તો એ જ છે."],
  missDis: ["Slant gives {x}. It is not the height.", "तिरछी से {x}। यह ऊँचाई नहीं है।", "ત્રાંસીથી {x}. એ ઊંચાઈ નથી."],
  missPick: ["Look at the figure again.", "आकृति को फिर देखो।", "આકૃતિને ફરી જુઓ."],
  missSlant2: ["Look at what the area used.", "देखो क्षेत्रफल में क्या लगा।", "જુઓ ક્ષેત્રફળમાં શું વપરાયું."],
  missWhy: ["Compare the two heights.", "दोनों ऊँचाइयों की तुलना करो।", "બંને ઊંચાઈ સરખાવો."],
  missH: ["Area = base × height. Use side {sl}.", "क्षेत्रफल = आधार × ऊँचाई। भुजा {sl} लो।", "ક્ષેત્રફળ = પાયો × ઊંચાઈ. બાજુ {sl} લો."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansDo: ["Here is the cut and slide.", "यह रहा काटना और खिसकाना।", "આ રહ્યું કાપવું અને સરકાવવું."],
  /* hints: orienting, strategic, specific */
  hCut1: ["What if the slanting ends stood upright?", "अगर तिरछे सिरे सीधे खड़े हों तो?", "જો ત્રાંસા છેડા સીધા ઊભા હોય તો?"],
  hCut2: ["Cut along a height: a right triangle.", "ऊँचाई पर काटो: समकोण त्रिभुज बनेगा।", "ઊંચાઈ પર કાપો: કાટકોણ ત્રિકોણ બનશે."],
  hCut3: ["Dashed line on the top corner. Then slide.", "रेखा ऊपर के कोने पर रखो। फिर खिसकाओ।", "રેખા ઉપરના ખૂણે મૂકો. પછી સરકાવો."],
  hSl1: ["Where is the gap at the other end?", "दूसरे सिरे पर खाली जगह कहाँ है?", "બીજા છેડે ખાલી જગ્યા ક્યાં છે?"],
  hSl2: ["Slide the orange triangle there.", "नारंगी त्रिभुज को वहाँ खिसकाओ।", "નારંગી ત્રિકોણને ત્યાં સરકાવો."],
  hSl3: ["Stop when the slanted edges meet.", "तब रुको जब तिरछे किनारे मिल जाएँ।", "ત્રાંસી ધાર મળે ત્યારે અટકો."],
  hAr3: ["Same base, same height: multiply them.", "वही आधार, वही ऊँचाई: गुणा करो।", "એ જ પાયો, એ જ ઊંચાઈ: ગુણાકાર કરો."],
  hPr1: ["What did you move? Did the pieces change?", "तुमने क्या खिसकाया? क्या टुकड़े बदले?", "તમે શું સરકાવ્યું? શું ટુકડા બદલાયા?"],
  hPr2: ["Moving a piece keeps the area the same.", "टुकड़ा खिसकाने से क्षेत्रफल वही रहता है।", "ટુકડો સરકાવવાથી ક્ષેત્રફળ એ જ રહે છે."],
  hPr3: ["Same pieces, same space. Try it and see.", "वही टुकड़े, उतनी ही जगह। करके देखो।", "એ જ ટુકડા, એટલી જ જગ્યા. કરીને જુઓ."],
  hSk1: ["Which numbers did you multiply?", "तुमने कौन-सी संख्याएँ गुणा कीं?", "તમે કઈ સંખ્યાઓનો ગુણાકાર કર્યો?"],
  hSk2: ["The rectangle's sides: base and height.", "आयत की भुजाएँ: आधार और ऊँचाई।", "લંબચોરસની બાજુઓ: પાયો અને ઊંચાઈ."],
  hSk3: ["Area used base and height, not the slant.", "क्षेत्रफल में आधार, ऊँचाई लगी; तिरछी नहीं।", "ક્ષેત્રફળમાં પાયો, ઊંચાઈ; ત્રાંસી નહીં."],
  hBu2: ["Slide it to a new place. Press Keep it.", "नई जगह खिसकाओ। रखो दबाओ।", "નવી જગ્યાએ સરકાવો. રાખો દબાવો."],
  hBu3: ["Keep three with different slants.", "अलग-अलग झुकाव वाली तीन रखो।", "અલગ-અલગ ત્રાંસ વાળા ત્રણ રાખો."],
  hBd1: ["Look at the three shapes: base and height.", "तीनों आकृतियों को देखो: आधार और ऊँचाई।", "ત્રણેય આકાર જુઓ: પાયો અને ઊંચાઈ."],
  hBd2: ["Same base and same height in each shape.", "हर आकृति में वही आधार और ऊँचाई।", "દરેક આકારમાં એ જ પાયો અને ઊંચાઈ."],
  hBd3: ["Same base × same height gives the same area.", "वही आधार × वही ऊँचाई से वही क्षेत्रफल।", "સરખો પાયો × સરખી ઊંચાઈથી સરખું ક્ષેત્રફળ."],
  hTl1: ["Drag the round handle on the top side.", "ऊपरी भुजा पर गोल हैंडल खींचो।", "ઉપરની બાજુ પરનું ગોળ હેન્ડલ ખેંચો."],
  hTl2: ["Lean it to the right.", "इसे दाईं ओर झुकाओ।", "તેને જમણી તરફ નમાવો."],
  hTl3: ["Lean it at least 1 square, then Check.", "कम से कम 1 वर्ग झुकाओ, फिर जाँचो।", "ઓછામાં ઓછો 1 ચોરસ નમાવો, પછી તપાસો."],
  hBg1: ["Count the squares each shape covers.", "हर आकृति कितने वर्ग ढकती है, गिनो।", "દરેક આકાર કેટલા ચોરસ ઢાંકે છે તે ગણો."],
  hBg2: ["Compare the two heights.", "दोनों ऊँचाइयों की तुलना करो।", "બંને ઊંચાઈ સરખાવો."],
  hBg3: ["Same base: smaller height, less area.", "आधार वही: कम ऊँचाई, कम क्षेत्रफल।", "પાયો એ જ: ઓછી ઊંચાઈ, ઓછું ક્ષેત્રફળ."],
  hHh1: ["First find the area: 12 × 6.", "पहले क्षेत्रफल निकालो: 12 × 6।", "પહેલાં ક્ષેત્રફળ શોધો: 12 × 6."],
  hHh2: ["Now area = base × height, with the base {sl}.", "अब क्षेत्रफल = आधार × ऊँचाई, आधार {sl} लेकर।", "હવે ક્ષેત્રફળ = પાયો × ઊંચાઈ, પાયો {sl} લઈને."],
  hHh3: ["Divide the area by {sl}.", "क्षेत्रफल को {sl} से भाग दो।", "ક્ષેત્રફળને {sl} વડે ભાગો."],
  hTu1: ["Press Change base to turn the figure.", "आकृति घुमाने के लिए आधार बदलो दबाओ।", "આકૃતિ ફેરવવા પાયો બદલો દબાવો."],
  hTu2: ["Cut along the new height.", "नई ऊँचाई पर काटो।", "નવી ઊંચાઈ પર કાપો."],
  hTu3: ["Then slide the triangle across again.", "फिर त्रिभुज को दोबारा खिसकाओ।", "પછી ત્રિકોણને ફરી સરકાવો."],
  /* the working shown after the last hint */
  wk1: ["Cut along the height: a right triangle comes off.", "ऊँचाई पर काटो: एक समकोण त्रिभुज अलग होता है।", "ઊંચાઈ પર કાપો: એક કાટકોણ ત્રિકોણ અલગ થાય છે."],
  wk2: ["Slide it to the other end: a rectangle.", "उसे दूसरे सिरे पर खिसकाओ: आयत बनता है।", "તેને બીજા છેડે સરકાવો: લંબચોરસ બને છે."],
  wk3: ["Area = base × height = {b} × {h} = {a}", "क्षेत्रफल = आधार × ऊँचाई = {b} × {h} = {a}", "ક્ષેત્રફળ = પાયો × ઊંચાઈ = {b} × {h} = {a}"],
  wk4a: ["Same base {b} and same height {h} every time.", "हर बार वही आधार {b} और वही ऊँचाई {h}।", "દરેક વખતે એ જ પાયો {b} અને એ જ ઊંચાઈ {h}."],
  wk4b: ["Cut and slide: each makes the same rectangle.", "काटो और खिसकाओ: हर एक से वही आयत बनता है।", "કાપો અને સરકાવો: દરેકમાંથી એ જ લંબચોરસ બને છે."],
  wk5a: ["Rectangle: {b} × {sl} = {a} squares.", "आयत: {b} × {sl} = {a} वर्ग।", "લંબચોરસ: {b} × {sl} = {a} ચોરસ."],
  wk5b: ["The parallelogram's height is less than {sl}.", "समांतर चतुर्भुज की ऊँचाई {sl} से कम है।", "સમાંતર ચતુષ્કોણની ઊંચાઈ {sl} કરતાં ઓછી છે."],
  wk5c: ["So its area is less than {a}.", "इसलिए उसका क्षेत्रफल {a} से कम है।", "તેથી તેનું ક્ષેત્રફળ {a} કરતાં ઓછું છે."],
  wk6a: ["Height on the side {sl} = area ÷ base = {a} ÷ {sl}", "भुजा {sl} पर ऊँचाई = क्षेत्रफल ÷ आधार = {a} ÷ {sl}", "બાજુ {sl} પર ઊંચાઈ = ક્ષેત્રફળ ÷ પાયો = {a} ÷ {sl}"],
  wk6b: ["That is about {x}.", "यह लगभग {x} है।", "તે લગભગ {x} છે."],
  wk7a: ["Base {b}, height {h}: area {a}.", "आधार {b}, ऊँचाई {h}: क्षेत्रफल {a}।", "પાયો {b}, ઊંચાઈ {h}: ક્ષેત્રફળ {a}."],
  wk7b: ["Base {b}, height {h}: area {a} again.", "आधार {b}, ऊँचाई {h}: फिर क्षेत्रफल {a}।", "પાયો {b}, ઊંચાઈ {h}: ફરી ક્ષેત્રફળ {a}."],
  wk7c: ["Any side can be the base. The area stays.", "कोई भी भुजा आधार हो सकती है। क्षेत्रफल वही रहता है।", "કોઈ પણ બાજુ પાયો બની શકે. ક્ષેત્રફળ સરખું રહે છે."]
});

var RR = [
  { kind: "cut", steps: ["pickPred", "cut", "slide"], b: 7, h: 4, s: 3 },
  { kind: "cut", steps: ["cutslide", "pickArea", "pickSlant"], b: 5, h: 3, s: 2, slantCard: 1, ask: "pickArea" },
  { kind: "build", steps: ["build", "pickSame"], b: 6, h: 3, s0: 2, ask: "pickSame" },
  { kind: "tilt", steps: ["tilt", "pickBig", "pickWhy"], b: 5, sl: 4, ask: "pickBig" },
  { kind: "cut", steps: ["cutslide", "pickH"], b: 12, h: 6, sl: 7.6, ask: "pickH" },
  { kind: "cut", steps: ["cutslide", "turncut", "pickArea2"], b: 8, h: 4, s: 3, turn: 1, ask: "pickArea2" }
];
var TURN_MS = 700, LY = null, PX = 6.5, KCOL = [C.purple, C.coral, C.good];

/* ---- geometry: base along the bottom (X right, Y up, in cm). s = how far the top side is shifted (signed); everything shown is computed from these ---- */
function pcBase0(r) { return { b: r.b, h: r.h, s: r.s != null ? r.s : Math.sqrt(r.sl * r.sl - r.h * r.h) }; }
function pcFig(r, w) {
  var b, h, s, n, L;
  if (r.kind === "build") { b = r.b; h = r.h; s = w.s; }
  else if (r.kind === "tilt") { b = r.b; s = w.s; h = Math.sqrt(r.sl * r.sl - s * s); }
  else {
    n = pcBase0(r);
    if (w.base === 1) { L = Math.hypot(n.s, n.h); b = L; h = n.b * n.h / L; s = -n.b * n.s / L; }   /* the other side of the same parallelogram is the base */
    else { b = n.b; h = n.h; s = n.s; }
  }
  return { b: b, h: h, s: s, sl: Math.hypot(s, h), area: b * h, F: s >= 0 ? s : s + b, dir: s >= 0 ? 1 : -1, x0: Math.min(0, s), x1: Math.max(b, s + b) };
}
function pcCx0(r, w) { var f = pcFig(r, w); return Math.round((f.F < f.b / 2 ? f.b * 0.85 : f.b * 0.15) * 10) / 10; }
function pcP(L, X, Y) { return [L.ox + X * L.k, L.oy - Y * L.k]; }
function pcPath(L, pts, lift) { return pathOf(pts.map(function (p) { var q = pcP(L, p[0], p[1]); return [q[0], q[1] - (lift || 0)]; })); }
function pcLay(r, bw, bh, f) {
  var pw = 290, px = bw - 40 - pw, top = (r.kind === "build" || r.kind === "tilt" || r.slantCard) ? 60 : 0, gx = 44, gy = 44, gw = px - 24 - gx, gh = bh - 44 - gy, x0, x1, ym;
  if (r.kind === "tilt") { x0 = 0; x1 = PX + r.b + 3.5; ym = r.sl; }
  else if (r.kind === "build") { x0 = 0; x1 = r.b + 5; ym = r.h; }
  else { x0 = f.x0; x1 = f.x1; ym = r.slantCard ? Math.max(f.h, f.sl) : f.h; }
  var availW = gw - 60, availH = gh - top - 64 - 24, k = Math.min(90, availW / (x1 - x0 + 0.4), availH / ym);
  return { px: px, pw: pw, gx: gx, gy: gy, gw: gw, gh: gh, k: k, top: top, ox: gx + 30 + (availW - (x1 - x0) * k) / 2 - x0 * k, oy: gy + gh - 64 };
}
function pcShow(r, w) { return r.ask ? S.closed || S.si > r.steps.indexOf(r.ask) : !!w.fit || S.closed; }   /* may the area (or base x height) be drawn, said or put in the state yet? Not while the round still asks for it */
function pcCutStep(id) { return id === "cut" || id === "cutslide" || id === "turncut"; }
function pcSlideStep(id) { return id === "slide" || id === "cutslide" || id === "turncut"; }
function pcDoCut(w, f) { w.cx = f.F; w.cut = true; w.cutAt = now(); }
function pcDoFit(w, f) { w.t = f.dir * f.b; w.fit = true; w.fitAt = now(); }
function pcRefuse(text) { sfx.miss(); say(text, "miss"); }
function pcReset() {
  var r = roundOf(), w = S.w; w.cut = false; w.fit = false; w.t = 0; w.tilt = 0; sfx.tick();
  if (r.kind === "cut") w.cx = pcCx0(r, w); else if (r.kind === "build") { w.s = r.s0; w.kept = []; } else w.s = 0;
}
function pcTurn() {
  var r = roundOf(), w = S.w; if (w.base === 1) return;
  w.base = 1; w.cut = false; w.fit = false; w.t = 0; w.tilt = 0; w.turnAt = now(); w.cx = pcCx0(r, w); tween(TURN_MS + 60); sfx.fold(); say(tr("mTurned"), "info");
}
function pcKeep() {
  var r = roundOf(), w = S.w, sl;
  if (w.s < 1) { pcRefuse(tr("mFlat")); return; }
  if (w.kept.indexOf(w.s) >= 0) { pcRefuse(tr("mDup")); return; }
  if (w.kept.length >= 3) return;
  w.kept.push(w.s); sl = Math.hypot(w.s, r.h); sfx.pop(); say(tr("mKept", { s: fmt(sl, 1), a: fmt(r.b * r.h, 1) }), "good");
}
function pcNums(r, w) { var f = pcFig(r, w); return { b: fmt(f.b, 1), h: fmt(f.h, 1), a: fmt(f.area, 1), sl: fmt(f.sl, 1) }; }

/* ---- drawing ---- */
function pcPaper(g, L) {
  var d = "", i, x, y;
  paperSheet(g, L.gx, L.gy, L.gw, L.gh);
  for (i = -40; i <= 40; i++) { x = L.ox + i * L.k; if (x > L.gx + 8 && x < L.gx + L.gw - 8) d += "M" + x.toFixed(1) + " " + (L.gy + 8) + "V" + L.oy.toFixed(1); }
  for (i = 0; i < 60; i++) { y = L.oy - i * L.k; if (y <= L.gy + 8) break; d += "M" + (L.gx + 8) + " " + y.toFixed(1) + "H" + (L.gx + L.gw - 8); }
  el("path", { d: d, stroke: "#E4DDC6", "stroke-width": 2, fill: "none", "pointer-events": "none" }, g);
  gline(g, [L.gx + 8, L.oy], [L.gx + L.gw - 8, L.oy], "#8A93A3", 3);
}
function pcHandle(g, name, p, col, kind) {   /* a grab target; drawn LAST so nothing sits on top of it */
  var h = grp(g, { "data-drag": name });
  el("circle", { cx: p[0], cy: p[1], r: 52, fill: "transparent" }, h);
  if (kind === "ring") { el("circle", { cx: p[0], cy: p[1], r: 16, fill: "#fff", stroke: col, "stroke-width": 5 }, h); return h; }
  el("circle", { cx: p[0], cy: p[1], r: 26, fill: col, stroke: "#fff", "stroke-width": 4 }, h);
  el("path", { d: "M" + (p[0] - 14) + " " + p[1] + " H" + (p[0] + 14) + " M" + (p[0] - 14) + " " + p[1] + " l8 -8 M" + (p[0] - 14) + " " + p[1] + " l8 8 M" + (p[0] + 14) + " " + p[1] + " l-8 -8 M" + (p[0] + 14) + " " + p[1] + " l-8 8", fill: "none", stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }, h);
  return h;
}
function pcTri(f) { return f.s >= 0 ? [[0, 0], [f.F, 0], [f.s, f.h]] : [[f.F, 0], [f.b, 0], [f.F, f.h]]; }   /* the right triangle that comes away */
function pcRem(f) { return f.s >= 0 ? [[f.F, 0], [f.b, 0], [f.s + f.b, f.h], [f.s, f.h]] : [[0, 0], [f.F, 0], [f.F, f.h], [f.s, f.h]]; }
function pcWhole(f) { return [[0, 0], [f.b, 0], [f.s + f.b, f.h], [f.s, f.h]]; }
function pcRectPts(f) { return [[f.s, 0], [f.s + f.b, 0], [f.s + f.b, f.h], [f.s, f.h]]; }
function pcPoly(g, L, pts, fill, stroke, sw, lift) { return el("path", { d: pcPath(L, pts, lift), fill: fill, stroke: stroke, "stroke-width": sw || 5, "stroke-linejoin": "round" }, g); }

function pcDrawTurn(g, r, w, bw, bh) {   /* the parallelogram turns so that its other side lies on the base */
  var u = ease((now() - w.turnAt) / TURN_MS), fo = pcFig(r, { base: 0 }), fn = pcFig(r, { base: 1 }), Lo = pcLay(r, bw, bh, fo), Ln = pcLay(r, bw, bh, fn);
  var Ao = pcP(Lo, 0, 0), Bo = pcP(Lo, fo.b, 0), Co = pcP(Lo, fo.s + fo.b, fo.h), Do = pcP(Lo, fo.s, fo.h), Bn = pcP(Ln, 0, 0);
  var a = -angOf(Bo, Co) * u, sc = 1 + (Ln.k / Lo.k - 1) * u, pv = lerpP(Bo, Bn, u);
  function T(p) { return addP(pv, mulP(rotP(subP(p, Bo), a), sc)); }
  pcPaper(g, Ln); LY = Ln;
  el("path", { d: pathOf([T(Ao), T(Bo), T(Co), T(Do)]), fill: C.accentPale, stroke: C.accent, "stroke-width": 5, "stroke-linejoin": "round" }, g);
}
function pcDrawCut(g, r, w, id, f, L) {
  var P = function (X, Y) { return pcP(L, X, Y); }, cutStep = pcCutStep(id), slideStep = pcSlideStep(id), fx = L.ox + w.cx * L.k, flash = now() - w.markAt < 2500, i;
  if (w.fit) {
    var fl = anim(w.fitAt, 900);
    el("path", { d: pcPath(L, pcRectPts(f)), fill: C.goodPale, stroke: C.good, "stroke-width": 7, "stroke-linejoin": "round", class: fl ? "np-glow" : null, style: fl }, g);
  }
  if (w.disagree) {   /* the slanting side used as a height: a taller rectangle that does not exist */
    var sl = f.sl, X0 = f.s, X1 = f.s + f.b;
    el("path", { d: pcPath(L, [[X0, f.h], [X1, f.h], [X1, sl], [X0, sl]]), fill: C.coral, "fill-opacity": 0.22, stroke: C.coralDark, "stroke-width": 5, "stroke-dasharray": "14 9", "stroke-linejoin": "round" }, g);
    var tg = fmt(f.b, 1) + " × " + fmt(f.h, 1) + " = " + fmt(f.area, 1), tc = fmt(f.b, 1) + " × " + fmt(f.sl, 1) + " = " + fmt(f.b * f.sl, 1), showT = pcShow(r, w);
    var wg = showT ? measure(tg, T.micro) + 34 : 0, wc = measure(tc, T.micro) + 34, cxm = L.gx + L.gw / 2, y0 = L.gy + 34, gap = showT ? 24 : 0;
    if (showT) chip(g, cxm - (wg + wc + gap) / 2 + wg / 2, y0, tg, { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark });   /* the true working is the reward, not the first reply to a miss */
    chip(g, cxm + (wg + gap) / 2, y0, tc, { size: "micro", fill: "#FBE3DE", stroke: C.coralDark, ink: C.coralDark });
  }
  var tri = pcTri(f), tx = w.t, lift = w.fit ? 0 : 14;
  if (!w.cut) pcPoly(g, L, pcWhole(f), C.accentPale, C.accent, 5);
  else {
    pcPoly(g, L, pcRem(f), C.accentPale, C.accent, 5);
    pcPoly(g, L, tri.map(function (p) { return [p[0] + tx, p[1]]; }), C.warmPale, C.warm, 5, lift);
  }
  if (w.fit && pcShow(r, w)) {
    var cc = P(f.s + f.b / 2, f.h / 2), txt1 = fmt(f.b, 1) + " × " + fmt(f.h, 1) + " = " + fmt(f.area, 1);
    chip(g, cc[0], cc[1], txt1, { size: "label", h: 56, fill: "#fff", stroke: C.good, ink: C.goodDark });
  }
  /* the top corner the cut must reach, and the cut line itself */
  if (cutStep && !w.cut) { var tv = P(f.F, f.h); el("circle", { cx: tv[0], cy: tv[1], r: 22, fill: "none", stroke: C.coral, "stroke-width": 4, "stroke-dasharray": "3 9", "stroke-linecap": "round" }, g); }
  var foot = [fx, L.oy], tiltR = (w.tilt || 0) * D2R, lineLen = (f.h + 0.45) * L.k, top = [foot[0] + lineLen * Math.sin(tiltR), foot[1] - lineLen * Math.cos(tiltR)];
  if (cutStep && !w.cut || (w.cut && !w.fit)) {
    gline(g, foot, [fx, L.oy + 38], C.coral, 6, "14 10");
    gline(g, foot, w.cut ? [fx, L.oy - f.h * L.k] : top, C.coral, 6, "14 10");
  }
  if ((cutStep || w.cut) && !w.fit) {   /* the right angle marker where the cut meets the base */
    flash = flash && !w.cut && !w.tilt;
    var msz = flash ? 40 : 26, up = w.cut ? [fx, L.oy - 100] : top;
    rightAngleMark(g, foot, [fx + 100, L.oy], up, msz, w.tilt ? C.coral : C.good);
    if (flash) chip(g, fx + 78, L.oy - 74, "90°", { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
    else if (w.tilt) chip(g, fx + 78, L.oy - 74, Math.round(90 - w.tilt) + "°", { size: "micro", fill: "#FBE3DE", stroke: C.coralDark, ink: C.coralDark });
  }
  if (w.cut && !w.fit && id !== "pickArea") {   /* the height, labelled, on the side away from the triangle */
    var hx = fx + (f.dir > 0 ? 1 : -1) * 70, hy = L.oy - f.h * L.k / 2;
    chip(g, clampN(hx, L.gx + 90, L.gx + L.gw - 90), hy, tr("wHeight") + " " + fmt(f.h, 1), { size: "micro", fill: "#fff", stroke: C.coral, ink: C.coralDark });
  }
  /* handles last */
  if (cutStep && !w.cut) {
    pcHandle(g, "tilt", top, C.coral, "ring");
    pcHandle(g, "cut", [fx, L.oy + 38], C.coral, "lr");
  }
  if (w.cut && !w.fit && slideStep) {
    var cx3 = (tri[0][0] + tri[1][0] + tri[2][0]) / 3 + tx, cy3 = (tri[0][1] + tri[1][1] + tri[2][1]) / 3, hp = P(cx3, cy3);
    pcHandle(g, "tri", [hp[0], hp[1] - lift], C.warm, f.dir > 0 ? "lr" : "rl");
  }
}
function pcDrawBuild(g, r, w, id, f, L) {
  var P = function (X, Y) { return pcP(L, X, Y); }, i, a = P(0, f.h), z = P(r.b + 5.4, f.h), y0 = L.gy + 34;
  gline(g, a, z, C.accentLight, 3, "10 10"); /* the top line the slide moves along */
  w.kept.forEach(function (s, j) { pcPoly(g, L, pcWhole({ b: r.b, h: r.h, s: s }), "none", KCOL[j], 6); });
  el("path", { d: pcPath(L, pcRectPts(f)), fill: "none", stroke: C.good, "stroke-width": 4, "stroke-dasharray": "12 9", "stroke-linejoin": "round" }, g);
  pcPoly(g, L, pcWhole(f), "rgba(227,236,246,0.82)", C.accent, 5);
  var fhx = P(f.s, f.h), ft = P(f.s, 0);
  gline(g, fhx, ft, C.coral, 5, "10 9");
  if (f.s > 0.2) rightAngleMark(g, ft, [ft[0] + 100, ft[1]], fhx, 24, C.good);
  /* the kept shapes as chips on the top strip: slant and area */
  var showA = pcShow(r, w), lab = function (s, withName) { return (withName ? tr("wSl2") + " " : "") + fmt(Math.hypot(s, r.h), 1) + (showA ? " → " + fmt(r.b * r.h, 1) : ""); };
  var ws = w.kept.map(function (s) { return measure(lab(s, true), T.micro) + 34; }), tot = ws.reduce(function (p, c) { return p + c + 14; }, -14), named = tot <= L.gw - 24;
  if (!named) { ws = w.kept.map(function (s) { return measure(lab(s, false), T.micro) + 34; }); tot = ws.reduce(function (p, c) { return p + c + 14; }, -14); }   /* too wide to carry the name: numbers only */
  var x = L.gx + L.gw / 2 - tot / 2;
  w.kept.forEach(function (s, j) { chip(g, x + ws[j] / 2, y0, lab(s, named), { size: "micro", stroke: KCOL[j] }); x += ws[j] + 14; });
  if (!w.kept.length) txt(g, tr("wSlant"), L.gx + L.gw / 2, y0 + 11, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: L.gw - 40 });
  if (id === "build" && !S.closed) pcHandle(g, "top", P(f.s + r.b / 2, f.h), C.accent, "ring");
}
function pcDrawTilt(g, r, w, id, f, L) {
  var P = function (X, Y) { return pcP(L, X, Y); }, b = r.b, s = w.s, h = f.h, i;
  pcPoly(g, L, [[0, 0], [b, 0], [b, r.sl], [0, r.sl]], C.goodPale, C.good, 5);
  pcPoly(g, L, [[PX, 0], [PX + b, 0], [PX + s + b, h], [PX + s, h]], C.accentPale, C.accent, 5);
  equalTicks(g, P(0, 0), P(0, r.sl), 1, C.goodDark); equalTicks(g, P(b, 0), P(b, r.sl), 1, C.goodDark);
  equalTicks(g, P(PX, 0), P(PX + s, h), 1, C.accentDark); equalTicks(g, P(PX + b, 0), P(PX + s + b, h), 1, C.accentDark);
  equalTicks(g, P(0, 0), P(b, 0), 2, C.goodDark); equalTicks(g, P(PX, 0), P(PX + b, 0), 2, C.accentDark);
  var hx = P(PX + s, h), hf = P(PX + s, 0);
  if (s > 0.2) { gline(g, hx, hf, C.coral, 5, "10 9"); rightAngleMark(g, hf, [hf[0] + 100, hf[1]], hx, 24, C.good); }
  var y0 = L.gy + 34, c1 = P(b / 2, 0)[0], c2 = P(PX + b / 2 + 0.75, 0)[0];   /* one area chip above each shape */
  if (pcShow(r, w)) {
    chip(g, c1, y0, tr("wArea") + " " + fmt(b * r.sl, 1), { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
    chip(g, c2, y0, tr("wArea") + " " + fmt(b * h, 1), { size: "micro", fill: C.accentPale, stroke: C.accent, ink: C.accentDark });
  }
  if (id === "tilt" && !S.closed) pcHandle(g, "top2", P(PX + s + b / 2, h), C.accent, "ring");
}
function pcPanel(g, r, w, id, f, L, bh) {
  var px = L.px, pw = L.pw, pitch = bh >= 500 ? 50 : 38, y = 80, rows = [["wBase", fmt(f.b, 1)], ["wHeight", fmt(f.h, 1)], ["wSlant", fmt(f.sl, 1)]], i;   /* the givens only: never the area, which is what the round asks for */
  el("rect", { x: px - 12, y: 44, width: pw + 24, height: y + 2 * pitch - (pitch === 38 ? 4 : 0) + 16 - 44, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  rows.forEach(function (rw, j) {
    var yy = y + j * pitch - (pitch === 38 ? 4 : 0);
    txt(g, tr(rw[0]), px + 6, yy, { size: "micro", weight: REG, fill: C.inkSoft, maxw: pw - 100 });
    txt(g, rw[1], px + pw - 6, yy, { size: "micro", anchor: "end", fill: C.ink });
  });
  if (isPick(id)) return;
  var by = bh - 32 - TOUCH, off = S.closed;
  if (r.kind === "cut") {
    if (r.turn) bbtn(g, "chbase", "Change base", px, by - 116, pw, TOUCH, tr("chBase"), pcTurn, { kind: "primary", size: "prompt", disabled: off || id !== "turncut" || w.base === 1 });
    bbtn(g, "reset", "Reset", px, by, pw, TOUCH, tr("reset"), pcReset, { kind: "ghost", size: "prompt", disabled: off || (!w.cut && !w.fit && !w.base) });
  } else if (r.kind === "build") {
    bbtn(g, "keep", "Keep it", px, by - 116, pw, TOUCH, tr("keep"), pcKeep, { kind: "primary", size: "prompt", disabled: off || w.kept.length >= 3 });
    bbtn(g, "reset", "Reset", px, by, pw, TOUCH, tr("reset"), pcReset, { kind: "ghost", size: "prompt", disabled: off || (!w.kept.length && w.s === r.s0) });
  } else bbtn(g, "reset", "Reset", px, by, pw, TOUCH, tr("reset"), pcReset, { kind: "ghost", size: "prompt", disabled: off || !w.s });
}

/* ---- the questions ---- */
function pcPick(r, id) {
  var f0 = r.kind === "cut" ? pcFig(r, { base: 0 }) : null, a;
  /* fixed order per question; the right seat runs 0 1 2 0 1 2 ... through the card (pickPred 0, pickArea 1, pickSlant 0, pickSame 2, pickBig 1, pickWhy 0, pickH 1, pickArea2 2), and the right number is the smallest, the largest or the middle one in turn */
  if (id === "pickPred") return { opts: [tr("oSame"), tr("oBigger"), tr("oSmaller")], ans: tr("oSame") };
  if (id === "pickArea") { a = fmt(f0.b * f0.h, 1); return { opts: [fmt(f0.b * f0.sl, 1), a, fmt(2 * (f0.b + f0.h), 1)], ans: a }; }   /* slant as height / the perimeter */
  if (id === "pickSlant") return { opts: [tr("oNotUsed"), tr("oUsedH"), tr("oUsedB")], ans: tr("oNotUsed") };
  if (id === "pickSame") return { opts: [tr("oSlantBig"), tr("oUprightBig"), tr("oAllSame")], ans: tr("oAllSame") };
  if (id === "pickBig") return { opts: [tr("oPara"), tr("oRect"), tr("oEqual")], ans: tr("oRect") };
  if (id === "pickWhy") return { opts: [tr("oHLess"), tr("oBShort"), tr("oSlLong")], ans: tr("oHLess") };
  if (id === "pickH") { a = fmt(f0.b * f0.h / r.sl, 2); return { opts: [fmt(f0.h, 1), a, fmt(f0.b * f0.h / r.sl / 2, 2)], ans: a }; }   /* the other height / half of it */
  a = fmt(f0.b * f0.h, 1);   /* pickArea2: the area with either base */
  return { opts: [fmt(f0.b * pcFig(r, { base: 1 }).b, 1), fmt(f0.b * pcFig(r, { base: 1 }).h, 1), a], ans: a };   /* the two bases multiplied / this base with the other height */
}
function pcSlantOpt(r) { var f0 = pcFig(r, { base: 0 }); return fmt(f0.b * f0.sl, 1); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var w = { base: 0, cx: 0, cut: false, cutAt: 0, t: 0, d0: 0, t0: 0, fit: false, fitAt: 0, tilt: 0, markAt: 0, turnAt: 0, s: r.kind === "build" ? r.s0 : 0, kept: [], disagree: false };
    if (r.kind === "cut") w.cx = pcCx0(r, w);
    return w;
  },
  task: function (r, id, w) {
    var n = pcBase0(r), f1 = r.turn ? pcFig(r, { base: 1 }) : null;
    if (id === "pickPred") return tr("tPred", { b: n.b, h: n.h });
    if (id === "cut") return tr("tCut");
    if (id === "slide") return tr("tSlide");
    if (id === "cutslide") return r.sl ? tr("tCS5", { b: fmt(n.b, 1), sl: fmt(r.sl, 1), h: fmt(n.h, 1) }) : tr("tCS", { b: fmt(n.b, 1), h: fmt(n.h, 1) });
    if (id === "turncut") return tr("tTurn");
    if (id === "build") return tr("tBuild", { b: r.b, h: r.h });
    if (id === "tilt") return tr("tTilt", { b: r.b, sl: r.sl });
    if (id === "pickArea") return tr("pArea");
    if (id === "pickSlant") return tr("pSlant");
    if (id === "pickSame") return tr("pSame");
    if (id === "pickBig") return tr("pBig", { b: r.b, sl: r.sl });
    if (id === "pickWhy") return tr("pWhy");
    if (id === "pickH") return tr("pH", { sl: fmt(r.sl, 1) });
    return tr("pArea2", { b: fmt(f1.b, 1) });
  },
  say: function (r, id) {
    if (id === "pickPred") return tr("sayPred");
    if (id === "cut") return tr("sayCut");
    if (id === "slide") return tr("saySlide");
    if (id === "cutslide") return tr("sayCS");
    if (id === "turncut") return tr("sayTurn");
    if (id === "build") return tr("sayBuild");
    if (id === "tilt") return tr("sayTilt");
    return tr("sayPick");
  },
  ready: function (r, id, w) {
    if (id === "cut") return w.cut;
    if (id === "slide" || id === "cutslide") return w.fit;
    if (id === "turncut") return w.base === 1 && w.fit;
    if (id === "build") return w.kept.length >= 3;
    if (id === "tilt") return w.s >= 1;
    return true;
  },
  judge: function () { return null; },   /* an action step is only ready once it is right: the cut sits on the corner, the triangle fits, three different shapes are kept */
  reveal: function (r, id, w) { var f = pcFig(r, w); if (id === "cut" || id === "cutslide" || id === "turncut") { pcDoCut(w, f); pcDoFit(w, f); } if (id === "slide") pcDoFit(w, f); },
  pick: function (r, id) { return pcPick(r, id); },
  truth: function (r) {
    var n = pcFig(r, { base: 0 }), id = r.steps[r.steps.length - 1];
    if (id === "pickPred") return tr("oSame"); if (id === "slide") return fmt(n.area, 1);
    if (id === "pickSlant") return tr("oNotUsed"); if (id === "pickSame") return tr("oAllSame"); if (id === "pickWhy") return tr("oHLess");
    if (id === "pickH") return fmt(n.area / r.sl, 2); return fmt(n.area, 1);
  },
  msg: function (r, id, kind, j) {
    var w = S.w, nm = pcNums(r, w), f0 = r.kind === "cut" ? pcFig(r, { base: 0 }) : null, f1;
    if (kind === "ans") return (id === "cut" || id === "slide" || id === "cutslide" || id === "turncut" || id === "build" || id === "tilt") ? tr("ansDo") : tr("ansPick");
    var right = kind === "right";
    if (id === "pickPred") return right ? tr("rPred") : tr("missPred");
    if (id === "cut") return tr("rCut");
    if (id === "slide") return tr("rSlide", { a: nm.a });
    if (id === "cutslide") return tr("rRect");
    if (id === "turncut") return tr("rTurn", { b: nm.b, h: nm.h });
    if (id === "build") return tr("rBuild");
    if (id === "tilt") return tr("rTilt", { b: r.b, sl: r.sl });
    if (id === "pickArea") {
      if (right) return tr("rArea", { a: fmt(f0.area, 1) });
      var p = pcPick(r, id);
      if (S.chosen != null && p.opts[S.chosen] === pcSlantOpt(r)) { w.disagree = true; return tr("missDis", { x: pcSlantOpt(r) }); }
      return tr("missPick");
    }
    if (id === "pickSlant") return right ? tr("rSlant") : tr("missSlant2");
    if (id === "pickSame") return right ? tr("rSame") : tr("missPick");
    if (id === "pickBig") return right ? tr("rBig") : tr("missPick");
    if (id === "pickWhy") return right ? tr("rWhy") : tr("missWhy");
    if (id === "pickH") return right ? tr("rH", { a: fmt(f0.area, 1), sl: fmt(r.sl, 1), x: fmt(f0.area / r.sl, 2) }) : tr("missH", { sl: fmt(r.sl, 1) });
    return right ? tr("rSame2") : tr("missPick");
  },
  hints: function (r, id) {
    if (id === "cut" || id === "cutslide") return [tr("hCut1"), tr("hCut2"), tr("hCut3")];
    if (id === "slide") return [tr("hSl1"), tr("hSl2"), tr("hSl3")];
    if (id === "turncut") return [tr("hTu1"), tr("hTu2"), tr("hTu3")];
    if (id === "build") return [tr("hTl1"), tr("hBu2"), tr("hBu3")];
    if (id === "tilt") return [tr("hTl1"), tr("hTl2"), tr("hTl3")];
    if (id === "pickPred") return [tr("hPr1"), tr("hPr2"), tr("hPr3")];
    if (id === "pickSlant") return [tr("hSk1"), tr("hSk2"), tr("hSk3")];
    if (id === "pickSame") return [tr("hBd1"), tr("hBd2"), tr("hBd3")];
    if (id === "pickBig" || id === "pickWhy") return [tr("hBg1"), tr("hBg2"), tr("hBg3")];
    if (id === "pickH") return [tr("hHh1"), tr("hHh2", { sl: fmt(r.sl, 1) }), tr("hHh3", { sl: fmt(r.sl, 1) })];
    return [tr("hCut1"), tr("hCut2"), tr("hAr3")];
  },
  working: function (r) {
    var f0 = r.kind === "cut" ? pcFig(r, { base: 0 }) : { b: 0, h: 0, area: 0 }, a = fmt(f0.area, 1), nb = { b: fmt(f0.b, 1), h: fmt(f0.h, 1), a: a }, f1;
    if (r.kind === "build") return [tr("wk4a", { b: r.b, h: r.h }), tr("wk4b"), tr("wk3", { b: r.b, h: r.h, a: fmt(r.b * r.h, 1) })];
    if (r.kind === "tilt") return [tr("wk5a", { b: r.b, sl: r.sl, a: fmt(r.b * r.sl, 1) }), tr("wk5b", { sl: r.sl }), tr("wk5c", { a: fmt(r.b * r.sl, 1) })];
    if (r.sl) return [tr("wk3", nb), tr("wk6a", { sl: fmt(r.sl, 1), a: a }), tr("wk6b", { x: fmt(f0.area / r.sl, 2) })];
    if (r.turn) { f1 = pcFig(r, { base: 1 }); return [tr("wk7a", nb), tr("wk7b", { b: fmt(f1.b, 1), h: fmt(f1.h, 1), a: a }), tr("wk7c")]; }
    return [tr("wk1"), tr("wk2"), tr("wk3", nb)];
  },
  snap: function (r, w, id) {
    var f = pcFig(r, w), o = { cardIndex: S.i, base: +f.b.toFixed(2), height: +f.h.toFixed(2), side: +f.sl.toFixed(2), baseChoice: w.base, cutX: r.kind === "cut" ? +w.cx.toFixed(2) : null, cutMade: !!w.cut, slid: +(w.t || 0).toFixed(2), rectangleFormed: !!w.fit };
    if (r.kind === "build") { o.lean = w.s; o.keptCount = w.kept.length; }
    if (r.kind === "tilt") o.lean = w.s;
    if (pcShow(r, w)) o.area = +f.area.toFixed(2);   /* the state says no more than the board: no area while the round still asks for it */
    return o;
  },
  solve: function (r, id, w) {
    var f = pcFig(r, w);
    if (id === "cut") pcDoCut(w, f);
    if (id === "slide") { if (!w.cut) pcDoCut(w, f); pcDoFit(w, f); }
    if (id === "cutslide") { pcDoCut(w, f); pcDoFit(w, f); }
    if (id === "turncut") { if (w.base !== 1) { pcTurn(); w.turnAt = 0; animUntil = 0; } f = pcFig(r, w); pcDoCut(w, f); pcDoFit(w, f); }
    if (id === "build") w.kept = [1, 3, 5];
    if (id === "tilt") w.s = 2;
  },
  wrong: function (r, id, w) {
    var f = pcFig(r, w);
    if (id === "cut") { w.cut = false; w.cx = f.F < f.b / 2 ? f.b : 0; }
    if (id === "slide" || id === "cutslide") { w.cut = true; w.cx = f.F; w.t = f.dir * f.b * 0.4; w.fit = false; }
    if (id === "turncut") { w.cut = false; w.fit = false; }
    if (id === "build") w.kept = [1, 3];
    if (id === "tilt") w.s = 0;
  },
  introArt: function (g, x, y, w, h) {
    var o = [x + w / 2 - 150, y + h / 2 + 70], k = 40, q = function (X, Y) { return [o[0] + X * k, o[1] - Y * k]; };
    el("path", { d: pathOf([q(0, 0), q(6, 0), q(8, 3), q(2, 3)]), fill: C.accentPale, stroke: C.accent, "stroke-width": 6, "stroke-linejoin": "round" }, g);
    gline(g, q(2, 3), q(2, 0), C.coral, 5, "10 9");
  },
  pointer: function (kind, x, y, name, moved) {
    var r = roundOf(), w = S.w, id = stepId(), L = LY, f, tol, tt, fx, dx, dy, v;
    if (!L || isPick(id)) return;
    f = pcFig(r, w); tol = Math.max(0.3, 20 / L.k);
    if (name === "cut" && pcCutStep(id) && !w.cut) {
      if (kind === "down" || kind === "move") { w.cx = clampN(Math.round((x - L.ox) / L.k * 10) / 10, 0, f.b); w.tilt = 0; }
      else if (kind === "up") {
        if (Math.abs(w.cx - f.F) <= tol) { pcDoCut(w, f); sfx.fold(); say(tr("mCut"), "good"); }
        else say(tr("mNearCut"), "info");
      }
    } else if (name === "tilt" && pcCutStep(id) && !w.cut) {
      fx = L.ox + w.cx * L.k;
      if (kind === "down" || kind === "move") { dx = x - fx; dy = L.oy - y; w.tilt = clampN(Math.atan2(dx, Math.max(dy, 20)) / D2R, -35, 35); }
      else { if (Math.abs(w.tilt) > 3) { pcRefuse(tr("mTilt")); w.markAt = now(); later(2600, invalidate); } w.tilt = 0; }
    } else if (name === "tri" && w.cut && !w.fit && pcSlideStep(id)) {
      if (kind === "down") { w.d0 = x; w.t0 = w.t; }
      else if (kind === "move") { tt = w.t0 + (x - w.d0) / L.k; w.t = f.dir > 0 ? clampN(tt, 0, f.b) : clampN(tt, -f.b, 0); }
      else if (kind === "up") {
        if (Math.abs(w.t - f.dir * f.b) <= tol) { pcDoFit(w, f); sfx.ok(); say(pcShow(r, w) ? tr("mFit", { b: fmt(f.b, 1), h: fmt(f.h, 1), a: fmt(f.area, 1) }) : tr("mFit2"), "good"); }
        else say(tr("mShort"), "info");
      }
    } else if (name === "top" && id === "build" && !S.closed) {
      if (kind === "down" || kind === "move") w.s = clampN(Math.round((x - L.ox) / L.k - r.b / 2), 0, 5);
    } else if (name === "top2" && id === "tilt" && !S.closed) {
      if (kind === "down" || kind === "move") { v = (x - L.ox) / L.k - PX - r.b / 2; w.s = clampN(Math.round(v * 2) / 2, 0, 3.5); }
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), f = pcFig(r, w), L = pcLay(r, bw, bh, f);
    LY = L;
    if (r.turn && w.turnAt && now() - w.turnAt < TURN_MS) { pcDrawTurn(g, r, w, bw, bh); LY = pcLay(r, bw, bh, pcFig(r, { base: 1 })); }
    else {
      pcPaper(g, L);
      if (r.kind === "cut") pcDrawCut(g, r, w, id, f, L); else if (r.kind === "build") pcDrawBuild(g, r, w, id, f, L); else pcDrawTilt(g, r, w, id, f, L);
    }
    pcPanel(g, r, w, id, f, LY, bh);
  },
  geo: function () {
    var L = LY, r = roundOf(), w = S.w, f = pcFig(r, w), tri = pcTri(f), cx3 = (tri[0][0] + tri[1][0] + tri[2][0]) / 3 + w.t, cy3 = (tri[0][1] + tri[1][1] + tri[2][1]) / 3;
    return { k: L.k, ox: L.ox, oy: L.oy, F: f.F, dir: f.dir, b: f.b, h: f.h, s: w.s, cutHandle: [L.ox + w.cx * L.k, L.oy + 38], cutTarget: [L.ox + f.F * L.k, L.oy + 38], cutTop: [L.ox + w.cx * L.k, L.oy - (f.h + 0.45) * L.k],
      tri: pcP(L, cx3, cy3).map(function (v, i) { return i ? v - (w.fit ? 0 : 14) : v; }), triTo: [L.ox + (cx3 + f.dir * f.b - w.t) * L.k, L.oy - cy3 * L.k - 14],
      top: pcP(L, f.s + f.b / 2, f.h), top2: pcP(L, PX + w.s + r.b / 2, f.h) };
  },
  pillKeys: { sayPred: 0, sayCut: 0, saySlide: 0, sayCS: 0, sayBuild: 0, sayTilt: 0, sayTurn: 0, sayPick: 0, mCut: 0, mNearCut: 0, mTilt: 0, mShort: 0, mFit: { b: 12, h: 6, a: 72 }, mFit2: 0, mKept: { s: 5.8 }, mDup: 0, mFlat: 0, mTurned: 0,
    rPred: 0, rCut: 0, rSlide: { a: 72 }, rArea: { a: 15 }, rSlant: 0, rBuild: 0, rSame: 0, rRect: 0, rTilt: { b: 10, sl: 10 }, rBig: 0, rWhy: 0, rH: { a: 72, sl: 7.6, x: 9.47 }, rTurn: { b: 12.5, h: 12.5 }, rSame2: 0,
    missPred: 0, missDis: { x: 100 }, missPick: 0, missSlant2: 0, missWhy: 0, missH: { sl: 7.6 }, ansPick: 0, ansDo: 0, hCut1: 0, hCut2: 0, hCut3: 0, hSl1: 0, hSl2: 0, hSl3: 0, hAr3: 0, hPr1: 0, hPr2: 0, hPr3: 0, hSk1: 0, hSk2: 0, hSk3: 0, hBu2: 0, hBu3: 0, hBd1: 0, hBd2: 0, hBd3: 0, hTl1: 0, hTl2: 0, hTl3: 0, hBg1: 0, hBg2: 0, hBg3: 0, hHh1: 0, hHh2: { sl: 7.6 }, hHh3: { sl: 7.6 }, hTu1: 0, hTu2: 0, hTu3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "parallelogram_cutter" });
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
