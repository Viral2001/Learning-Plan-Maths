// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch7_viral_newtools/class7_ch7_angle_sum_parallel_line.html ("Angle Sum with a Parallel Line", M2.S27.T27.C114.2D1; the HTML's own id was class7_ch7_angle_sum_parallel_line).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S27.T27.C114.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Angle Sum with a Parallel Line board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Angle Sum with a Parallel Line"></svg>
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
/* Angle Sum with a Parallel Line · M2.S27.T27.C114.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 7 A Tale of Three Intersecting Lines.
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
var TOOL_ID = "M2.S27.T27.C114.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch7:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Angle Sum with a Parallel Line
// KEY: angle_sum_parallel_line
// PICS: hero_anglesum

/* NCERT Ganita Prakash Grade 7 ch 7, "the angle sum of a triangle" (finding the third angle).
   Learning object: a triangle ABC on a base BC with its angles ALREADY SET (no sliders), a line through the top vertex A that the child swivels
   by dragging until it is parallel to BC (it turns green and locks), the two alternate angles that then appear at A (tap the WEDGE itself, then its
   partner; round 1 does the first pair for the child, Z shape drawn, then hands over), and a 0-180 straight-angle bar the matched angles drop into.
   What is left of the bar is the third angle, typed on a keypad. The last round drags B or C sideways (they stay equal) until A hits a target. */
Object.assign(STR, {
  title: ["Angle Sum with a Parallel Line", "समानांतर रेखा से कोणों का योग", "સમાંતર રેખાથી ખૂણાનો સરવાળો"],
  blurb: ["Draw a line parallel to the base. Find the third angle.", "आधार के समानांतर रेखा खींचो। तीसरा कोण ढूँढो।", "પાયાને સમાંતર રેખા દોરો. ત્રીજો ખૂણો શોધો."],
  finishTitle: ["Three angles make 180°", "तीन कोण मिलकर 180° बनाते हैं", "ત્રણ ખૂણા મળીને 180° બનાવે છે"],
  tSet: ["Turn the line at A until it is parallel to BC.", "A की रेखा को BC के समानांतर होने तक घुमाओ।", "A ની રેખાને BC ને સમાંતર થાય ત્યાં સુધી ફેરવો."],
  tMatch: ["Match each angle at A with the base angle equal to it.", "A के हर कोण को उसके बराबर आधार कोण से जोड़ो।", "A ના દરેક ખૂણાને તેના જેટલા પાયાના ખૂણા સાથે જોડો."],
  tType: ["The 180° bar holds B and C. Type the angle left for A.", "180° की पट्टी में B और C हैं। A के लिए बचा कोण लिखो।", "180° ની પટ્ટીમાં B અને C છે. A માટે બાકી ખૂણો લખો."],
  tTry: ["Can all three angles be 70°? Raise A to 70° and watch the bar.", "क्या तीनों कोण 70° हो सकते हैं? A को 70° करो और पट्टी देखो।", "શું ત્રણેય ખૂણા 70° હોઈ શકે? A ને 70° કરો અને પટ્ટી જુઓ."],
  tLink: ["Drag B or C sideways until A is exactly {a}°.", "B या C को बगल में खींचो जब तक A ठीक {a}° न हो।", "B કે C ને બાજુમાં ખેંચો જ્યાં સુધી A બરાબર {a}° ન થાય."],
  /* the message pill (<= 44 characters in every language) */
  sSet: ["Drag the purple dot to turn the line.", "बैंगनी बिंदु खींचकर रेखा घुमाओ।", "જાંબલી બિંદુ ખેંચીને રેખા ફેરવો."],
  sMatch: ["Tap a base angle, then its partner at A.", "आधार कोण छुओ, फिर A का साथी कोण।", "પાયાનો ખૂણો ટેપ કરો, પછી A નો જોડીદાર."],
  mGuide: ["Watch: B = {b}° has a partner at A.", "देखो: B = {b}° का A पर साथी कोण है।", "જુઓ: B = {b}° નો A પર જોડીદાર છે."],
  mGuide2: ["Equal! Z shape. Now match C yourself.", "बराबर! Z आकार। अब C खुद जोड़ो।", "સરખા! Z આકાર. હવે C જાતે જોડો."],
  sType: ["Type the angle left for A. Try dragging C.", "A का बचा कोण लिखो। C को खींचकर देखो।", "A નો બાકી ખૂણો લખો. C ને ખેંચી જુઓ."],
  sTry: ["Raise A to 70° with +. Watch the bar.", "+ से A को 70° करो। पट्टी देखो।", "+ થી A ને 70° કરો. પટ્ટી જુઓ."],
  sLink: ["Drag B or C. Aim for A = {a}°.", "B या C खींचो। लक्ष्य A = {a}°।", "B કે C ખેંચો. લક્ષ્ય A = {a}°."],
  mLock: ["Parallel! The line turns green and locks.", "समानांतर! रेखा हरी हुई और रुक गई।", "સમાંતર! રેખા લીલી થઈ અને અટકી."],
  mHit: ["A is exactly {t}°! Press Check.", "A ठीक {t}° है! जाँचें दबाओ।", "A બરાબર {t}° છે! તપાસો દબાવો."],
  mPickTop: ["Now tap the angle at A equal to it.", "अब A का उसके बराबर कोण छुओ।", "હવે A પર તેના જેટલો ખૂણો ટેપ કરો."],
  mPickBase: ["Now tap the base angle equal to it.", "अब उसके बराबर आधार कोण छुओ।", "હવે તેના જેટલો પાયાનો ખૂણો ટેપ કરો."],
  mMatchB: ["Yes! Top-left angle = angle B (Z shape).", "हाँ! ऊपर का बायाँ कोण = कोण B (Z आकार)।", "હા! ઉપરનો ડાબો ખૂણો = ખૂણો B (Z આકાર)."],
  mMatchC: ["Yes! Top-right angle = angle C (Z shape).", "हाँ! ऊपर का दायाँ कोण = कोण C (Z आकार)।", "હા! ઉપરનો જમણો ખૂણો = ખૂણો C (Z આકાર)."],
  mWrong: ["Not equal. See the Z: line, side, base.", "बराबर नहीं। Z देखो: रेखा, भुजा, आधार।", "સરખા નથી. Z જુઓ: રેખા, બાજુ, પાયો."],
  mStretch: ["New size, same angles, same bar!", "नया आकार, वही कोण, वही पट्टी!", "નવું કદ, એ જ ખૂણા, એ જ પટ્ટી!"],
  mNow: ["A is {a}° now. Aim for {t}°.", "A अब {a}° है। लक्ष्य {t}°।", "A હવે {a}° છે. લક્ષ્ય {t}°."],
  mOver: ["{a} + {b} + {c} = {s}. More than 180!", "{a} + {b} + {c} = {s}। 180 से ज़्यादा!", "{a} + {b} + {c} = {s}. 180 થી વધુ!"],
  rSet: ["Line set. Now match the angles.", "रेखा तय हुई। अब कोण मिलाओ।", "રેખા નક્કી થઈ. હવે ખૂણા જોડો."],
  rSet2: ["Line set. The angles drop into the bar.", "रेखा तय हुई। कोण पट्टी में आ गए।", "રેખા નક્કી થઈ. ખૂણા પટ્ટીમાં આવી ગયા."],
  rMatch: ["Both pairs matched: alternate angles!", "दोनों जोड़ियाँ मिलीं: एकांतर कोण!", "બંને જોડી મળી: એકાંતર ખૂણા!"],
  rType: ["Yes! 180 − {b} − {c} = {a}.", "हाँ! 180 − {b} − {c} = {a}।", "હા! 180 − {b} − {c} = {a}."],
  rTry: ["Only {a}° fits: {b} + {c} + {a} = 180.", "केवल {a}° ठीक है: {b} + {c} + {a} = 180।", "ફક્ત {a}° બંધબેસે: {b} + {c} + {a} = 180."],
  rLink: ["Right! B = C = {b}° leaves A = {a}°.", "सही! B = C = {b}° से A = {a}° बचता है।", "સાચું! B = C = {b}° થી A = {a}° બચે."],
  missType: ["Not yet. B + C = {s}. Take it from 180.", "अभी नहीं। B + C = {s}। इसे 180 से घटाओ।", "હજી નહીં. B + C = {s}. 180 માંથી બાદ કરો."],
  missLink: ["A is {a}°, not {t}°. Try again.", "A = {a}° है, {t}° नहीं। फिर कोशिश करो।", "A = {a}° છે, {t}° નહીં. ફરી પ્રયત્ન કરો."],
  ansSet: ["The line is parallel. It turns green.", "रेखा समानांतर है। वह हरी हो गई।", "રેખા સમાંતર છે. તે લીલી થઈ."],
  ansMatch: ["Top-left = B and top-right = C.", "ऊपर बायाँ = B और ऊपर दायाँ = C।", "ઉપર ડાબો = B અને ઉપર જમણો = C."],
  ansType: ["The third angle is {a}°.", "तीसरा कोण {a}° है।", "ત્રીજો ખૂણો {a}° છે."],
  ansTry: ["Only {a}° fits: the angles make 180.", "केवल {a}° ठीक है: कोण 180 बनाते हैं।", "ફક્ત {a}° બંધબેસે: ખૂણા 180 બનાવે છે."],
  ansLink: ["B = C = {b}° leaves exactly {t}°.", "B = C = {b}° से ठीक {t}° बचता है।", "B = C = {b}° થી બરાબર {t}° બચે."],
  hS1: ["Grab the purple dot at the end of the line.", "रेखा के सिरे पर बैंगनी बिंदु पकड़ो।", "રેખાના છેડે જાંબલી બિંદુ પકડો."],
  hS2: ["Turn it until the line lies flat.", "रेखा को तब तक घुमाओ जब तक वह सीधी न हो।", "રેખા સીધી થાય ત્યાં સુધી ફેરવો."],
  hS3: ["Level with BC: it turns green.", "BC की सीध में: वह हरी हो जाएगी।", "BC ની સીધમાં: તે લીલી થશે."],
  hM1: ["Which top angles equal the base angles?", "ऊपर के कौन-से कोण आधार कोणों के बराबर हैं?", "ઉપરના કયા ખૂણા પાયાના ખૂણા જેટલા છે?"],
  hM2: ["Look for a Z: line, side, base.", "Z ढूँढो: रेखा, भुजा, आधार।", "Z શોધો: રેખા, બાજુ, પાયો."],
  hM3: ["B goes with top-left, C with top-right.", "B ऊपर-बाएँ के साथ, C ऊपर-दाएँ के साथ।", "B ઉપર-ડાબા સાથે, C ઉપર-જમણા સાથે."],
  hT1: ["The three angles at the top fill 180°.", "ऊपर के तीनों कोण मिलकर 180° भरते हैं।", "ઉપરના ત્રણેય ખૂણા મળીને 180° ભરે છે."],
  hT2: ["The bar is a straight line: 180°.", "पट्टी सीधी रेखा है: 180°।", "પટ્ટી સીધી રેખા છે: 180°."],
  hT3: ["Take B and C away from 180°.", "180° में से B और C घटाओ।", "180° માંથી B અને C બાદ કરો."],
  hY1: ["Press + on the A row. It adds 10°.", "A वाली पंक्ति में + दबाओ। यह 10° जोड़ता है।", "A વાળી હરોળમાં + દબાવો. તે 10° ઉમેરે છે."],
  hY2: ["Watch the bar when A reaches 70°.", "A के 70° होने पर पट्टी देखो।", "A 70° થાય ત્યારે પટ્ટી જુઓ."],
  hY3: ["70 + 70 + 70 is more than 180.", "70 + 70 + 70, 180 से ज़्यादा है।", "70 + 70 + 70, 180 થી વધુ છે."],
  hL1: ["B and C move together. Drag either.", "B और C साथ चलते हैं। कोई भी खींचो।", "B અને C સાથે ચાલે છે. કોઈ પણ ખેંચો."],
  hL2: ["The bar must leave {t}° for A.", "पट्टी में A के लिए {t}° बचना चाहिए।", "પટ્ટીમાં A માટે {t}° બચવા જોઈએ."],
  hL3: ["Share 180 − {t} between B and C.", "180 − {t} को B और C में बाँटो।", "180 − {t} ને B અને C માં વહેંચો."],
  w1: ["Alternate angles: top-left = B = {b}°, top-right = C = {c}°.", "एकांतर कोण: ऊपर बायाँ = B = {b}°, ऊपर दायाँ = C = {c}°।", "એકાંતર ખૂણા: ઉપર ડાબો = B = {b}°, ઉપર જમણો = C = {c}°."],
  w2: ["The three angles at A fill a straight line: 180°.", "A पर तीनों कोण मिलकर सरल रेखा भरते हैं: 180°।", "A પર ત્રણેય ખૂણા મળીને સીધી રેખા ભરે છે: 180°."],
  w3: ["A = 180° − {b}° − {c}° = {a}°", "A = 180° − {b}° − {c}° = {a}°", "A = 180° − {b}° − {c}° = {a}°"],
  w4: ["A = {t}° and B = C, so B + C = 180° − {t}° = {s}°.", "A = {t}° और B = C, इसलिए B + C = 180° − {t}° = {s}°।", "A = {t}° અને B = C, તેથી B + C = 180° − {t}° = {s}°."],
  w5: ["B = C = {s}° ÷ 2 = {b}°", "B = C = {s}° ÷ 2 = {b}°", "B = C = {s}° ÷ 2 = {b}°"],
  lineMax: ["A line holds 180°", "रेखा में 180° होते हैं", "રેખામાં 180° હોય છે"]
});

var RR = [
  { b: 36, c: 72, guided: true, steps: ["set", "match", "type"] },
  { b: 150, c: 15, steps: ["set", "match", "type"] },
  { b: 90, c: 30, steps: ["set", "match", "type"] },
  { b: 75, c: 45, steps: ["set", "match", "type"] },
  { b: 70, c: 70, steps: ["set", "type", "try"] },
  { top: 50, linked: true, steps: ["link"] }
];
var TILT0 = [21, -18, 24, -15, 27, 0];
var LY = { o: 0 }, PWID = 580, GUIDE_MS = 3600;
function asBase(r) { return r.linked ? (180 - r.top) / 2 : r.b; }      /* the base angle B (= C when linked) */
function asExp(r) { return r.linked ? asBase(r) : 180 - r.b - r.c; }    /* the number the child types */
function asLeft(w) { return 180 - w.B - w.C; }
function asTri(B, C) { var A = 180 - B - C, c = Math.sin(C * D2R) / Math.sin(A * D2R); return { ux: c * Math.cos(B * D2R), uy: c * Math.sin(B * D2R) }; }
function asGuiding(w) { return !!w.gd && now() - w.gd < GUIDE_MS; }
function asLay(r, w, bw, bh, id) {
  var o = LY, pan = id === "type" || id === "try";   /* the side panel (keypad / stepper) exists only on those two steps: every other step gives the board its full width */
  o.bw = bw; o.bh = bh; o.px = bw - 40 - PWID; o.sx = 44; o.sw = (pan ? o.px - 20 : bw - 40) - o.sx; o.zl = o.sx + 30; o.zr = o.sx + o.sw - 30;
  o.barY = bh - 144; o.yb = o.barY - 68; o.zt = 84; o.H = o.yb - o.zt; o.cx = (o.zl + o.zr) / 2;
  o.u = Math.min((o.zr - o.zl - 10) / 222, pan ? 99 : 4.8);   /* bar: units per degree, room for up to 222 degrees (the overflow step) */
  o.x0 = pan ? o.zl + 5 : o.cx - 90 * o.u;
  if (r.linked) {   /* B and C are dragged sideways: the apex stays at the top, so the vertex under the finger is exactly where the angle says */
    var hw = o.H / Math.tan(clampN(w.B, 28, 78) * D2R);
    o.A = [o.cx, o.zt]; o.B = [o.cx - hw, o.yb]; o.C = [o.cx + hw, o.yb]; o.L = 2 * hw; o.Lmax = o.L; o.cxo = 0.5; return;
  }
  var t = asTri(w.B, w.C), minx = Math.min(0, t.ux), maxx = Math.max(1, t.ux);
  var ml = t.ux < 0 ? 60 : measure("B " + w.B + "°", T.label) + 34, mr = t.ux > 1 ? 60 : measure("C " + w.C + "°", T.label) + (id === "type" ? 56 : 34);   /* room for the base-angle labels */
  o.cxo = (minx + maxx) / 2; o.wU = maxx - minx;
  o.Lmax = Math.min((o.zr - o.zl - ml - mr) / o.wU, o.H / t.uy);   /* fit the triangle's bounding box to the board, whatever its angles */
  o.L = o.Lmax * (id === "type" ? clampN(w.sc, 0.45, 1) : 1);
  var Bx = (o.zl + ml + o.zr - mr) / 2 - o.cxo * o.L;
  o.B = [Bx, o.yb]; o.C = [Bx + o.L, o.yb]; o.A = [Bx + t.ux * o.L, o.yb - t.uy * o.L];
  o.cxs = (o.zl + ml + o.zr - mr) / 2;
}
function asSector(g, c, r, a0, a1, col, op, dash) {
  el("path", { d: "M" + c[0].toFixed(1) + " " + c[1].toFixed(1) + " L" + arcXY(c, r, a0, a1).slice(1) + " Z", fill: col, "fill-opacity": op, stroke: col, "stroke-width": 5, "stroke-linejoin": "round", "stroke-dasharray": dash || null }, g);
}
function asLbl(g, p, s, col, size, anchor) {   /* a number or letter with a white halo, centred on p */
  var o = LY, x = clampN(p[0], o.sx + 40, o.sx + o.sw - 40), y = clampN(p[1], 70, o.barY - 52);
  var t = txt(g, s, x, y + 11, { size: size || "label", anchor: anchor || "middle", fill: col });
  t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t;
}
function asTopVal(which) {   /* the two alternate angles AT A, measured from the drawn geometry */
  var o = LY, A = o.A; return which === "B" ? Math.abs(angDiff(180, angOf(A, o.B))) : Math.abs(angDiff(angOf(A, o.C), 0));
}
function asDragV(x) {   /* the last round: B and C move together, sideways; the integer base angle that the pointer's distance from the middle makes */
  var w = S.w, r = roundOf(), o = LY, v = clampN(Math.round(Math.atan2(o.H, Math.max(6, Math.abs(x - o.cx))) / D2R), 28, 78);
  if (v === w.B) return; w.B = v; w.C = v; w.moved = true; sfx.tick();
  if (asLeft(w) === r.top) say(tr("mHit", { t: r.top }), "good"); else say(tr("mNow", { a: asLeft(w), t: r.top }));
}
function asAuto(r, w) {   /* a round with no match step: the two alternate angles count as matched once the line is parallel, and drop into the bar */
  if (r.steps.indexOf("match") < 0 && !w.m.B) { w.m = { B: true, C: true }; w.mAt = { B: now(), C: now() }; }
}
function asLock(w) { w.tilt = 0; if (!w.lock) { w.lock = true; asAuto(roundOf(), w); sfx.ok(); say(tr("mLock"), "good"); } }
function asSwivel(x, y, first) {   /* the line turns about A by the angle of the pointer; the first touch keeps the line where it is (no jump when grabbed off its middle) */
  var w = S.w, A = LY.A, dx = x - A[0], dy = y - A[1]; if (Math.abs(dx) + Math.abs(dy) < 24) return;
  var t = dx < 0 ? angOf([0, 0], [-dx, -dy]) : angOf([0, 0], [dx, dy]);
  if (first) w.toff = w.tilt - t;
  t = clampN(Math.round(t + (w.toff || 0)), -40, 40); if (Math.abs(t) <= 2) asLock(w); else w.tilt = t;
}
function asScale(x) {
  var w = S.w, o = LY, k = 1 - o.cxo; if (k < 0.25) return;
  var L = (x - o.cxs) / k, sc = clampN(L / o.Lmax, 0.45, 1); if (Math.abs(sc - w.sc) > 0.004) { w.sc = sc; w.stretched = true; }
}
function asGuide(w) {   /* round 1 only: the tool matches B itself, slowly, with the Z drawn, then hands the C pair to the child */
  var at = now(), r = roundOf(); w.gd = at; sfx.tick(); say(tr("mGuide", { b: r.b }));
  later(GUIDE_MS, function () {
    var cw = S && S.w; if (!cw || cw.gd !== at || stepId() !== "match") return;
    cw.gd = null; cw.m.B = true; cw.mAt.B = now(); sfx.ok(); say(tr("mGuide2"), "good"); invalidate();
  });
}
function asTap(n) {   /* the matching step: a base angle, then the angle at A that equals it (either order) */
  var w = S.w, base = n === "angB" || n === "angC", key = n === "angB" || n === "topL" ? "B" : "C";
  if (asGuiding(w)) return;
  if (!w.sel || w.sel.base === base) { w.sel = { base: base, key: key }; sfx.tick(); say(tr(base ? "mPickTop" : "mPickBase")); return; }
  var bk = base ? key : w.sel.key, tk = base ? w.sel.key : key; w.sel = null;
  if (bk === tk) {
    if (!w.m[bk]) { w.m[bk] = true; w.mAt[bk] = now(); sfx.ok(); say(tr(bk === "B" ? "mMatchB" : "mMatchC"), "good"); }
  } else {
    w.z = { key: bk, at: now() }; S.missed = true; sfx.miss(); say(tr("mWrong"), "miss"); later(4100, function () { invalidate(); });
  }
}

/* ---- drawing helpers ---- */
function asChev(g, x, y, col) { el("path", { d: "M" + (x - 8) + " " + (y - 15) + " L" + (x + 10) + " " + y + " L" + (x - 8) + " " + (y + 15), fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); }
function asWedge(g, c, r, a0, a1, name, sel) {   /* a whole angle is the tap target: the transparent sector (+ a dashed outline while it is the chosen one) */
  var d = "M" + c[0].toFixed(1) + " " + c[1].toFixed(1) + " L" + arcXY(c, r, a0, a1).slice(1) + " Z", hg = grp(g, { "data-drag": name });
  el("path", { d: d, fill: "transparent" }, hg);
  if (sel) el("path", { d: "M" + c[0].toFixed(1) + " " + c[1].toFixed(1) + " L" + arcXY(c, r * 0.8, a0, a1).slice(1) + " Z", fill: "none", stroke: C.ink, "stroke-width": 5, "stroke-dasharray": "2 9", "stroke-linecap": "round", "stroke-linejoin": "round" }, hg);
  return hg;
}
function asKeys(g, x, y, w, off) {   /* the answer keypad: a display, a delete key, and 0-9 in two rows (every key 104 x 104) */
  var s = w.typed, pre = "A = ";
  pill2(g, x, y, 466, 104, pre + (s ? s + "°" : (off ? "" : "_")), { stroke: C.purple, size: "prompt" });
  mkIconBtn(g, "kdel", "delete", x + 476, y, 104, 104, function (gg, cx, cy, col) {
    el("path", { d: "M" + (cx + 16) + " " + cy + " L" + (cx - 16) + " " + cy + " M" + (cx - 16) + " " + cy + " L" + (cx - 3) + " " + (cy - 13) + " M" + (cx - 16) + " " + cy + " L" + (cx - 3) + " " + (cy + 13), fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, gg);
  }, null, function () { var t = S.w.typed; S.w.typed = t.slice(0, -1); sfx.tick(); }, { kind: "ghost", disabled: off });
  for (var d = 0; d < 10; d++) (function (dd) {
    var row = dd < 5 ? 1 : 2, col = dd < 5 ? dd : dd - 5, digit = (dd + 1) % 10;   /* 1 2 3 4 5 / 6 7 8 9 0 */
    bbtn(g, "k" + digit, "digit " + digit, x + col * 119, y + row * 114, 104, 104, String(digit), function () { var t = S.w.typed; if (t.length < 3) { S.w.typed = t + digit; sfx.tick(); } }, { kind: "ghost", size: "prompt", disabled: off });
  })(d);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var i = RR.indexOf(r), lk = !!r.linked;
    return { B: lk ? 40 : r.b, C: lk ? 40 : r.c, tilt: TILT0[i] || 0, lock: lk, m: { B: lk, C: lk }, mAt: {}, sel: null, z: null, typed: "", sc: 1, drag: null, tryA: 0, tried: false, moved: false, stretched: false, gd: null, toff: 0 };
  },
  onStep: function (r, id, w) {
    if (id === "try") w.tryA = 180 - r.b - r.c;
    w.typed = "";
    if (id === "match" && r.guided && !w.m.B && !w.gd) asGuide(w);
  },
  task: function (r, id) {
    if (id === "set") return tr("tSet");
    if (id === "match") return tr("tMatch");
    if (id === "try") return tr("tTry");
    if (id === "link") return tr("tLink", { a: r.top });
    return tr("tType");
  },
  say: function (r, id) {
    if (id === "set") return tr("sSet"); if (id === "match") return tr("sMatch"); if (id === "try") return tr("sTry");
    if (id === "link") return tr("sLink", { a: r.top }); return tr("sType");
  },
  ready: function (r, id, w) {
    if (id === "set") return w.lock; if (id === "link") return w.moved; if (id === "match") return w.m.B && w.m.C;
    if (id === "try") return w.tried; return w.typed.length > 0;
  },
  judge: function (r, id, w) {
    if (id === "link") return asLeft(w) === r.top ? null : { kind: "A", a: asLeft(w) };
    if (id === "type") return +w.typed === asExp(r) ? null : { kind: "num" };
    return null;   /* set: the angles are given, the line is only ever parallel or not yet (Check is off until it is) */
  },
  reveal: function (r, id, w) {
    if (id === "set") { w.tilt = 0; w.lock = true; asAuto(r, w); }
    if (id === "match") { w.m = { B: true, C: true }; w.gd = null; }
    if (id === "type") w.typed = String(asExp(r));
    if (id === "try") { w.tried = true; w.tryA = 180 - r.b - r.c; }
    if (id === "link") { w.B = asBase(r); w.C = asBase(r); w.moved = true; }
  },
  truth: function (r) { return String(asExp(r)); },
  msg: function (r, id, kind, j) {
    var b = r.linked ? asBase(r) : r.b, c = r.c, a = asExp(r);
    if (id === "set") return kind === "right" ? tr(r.steps.indexOf("match") < 0 ? "rSet2" : "rSet") : tr("ansSet");
    if (id === "match") return kind === "right" ? tr("rMatch") : tr("ansMatch");
    if (id === "try") return kind === "right" ? tr("rTry", { a: a, b: r.b, c: r.c }) : tr("ansTry", { a: a });
    if (id === "link") return kind === "right" ? tr("rLink", { a: r.top, b: b }) : kind === "ans" ? tr("ansLink", { b: b, t: r.top }) : tr("missLink", { a: j ? j.a : 0, t: r.top });
    return kind === "right" ? tr("rType", { b: r.b, c: r.c, a: a }) : kind === "ans" ? tr("ansType", { a: a }) : tr("missType", { s: r.b + r.c });
  },
  hints: function (r, id) {
    if (id === "set") return [tr("hS1"), tr("hS2"), tr("hS3")];
    if (id === "match") return [tr("hM1"), tr("hM2"), tr("hM3")];
    if (id === "try") return [tr("hY1"), tr("hY2"), tr("hY3")];
    if (id === "link") return [tr("hL1"), tr("hL2", { t: r.top }), tr("hL3", { t: r.top })];
    return [tr("hT1"), tr("hT2"), tr("hT3")];
  },
  working: function (r) {
    if (r.linked) return [tr("w4", { t: r.top, s: 180 - r.top }), tr("w5", { s: 180 - r.top, b: asBase(r) })];
    return [tr("w1", { b: r.b, c: r.c }), tr("w2"), tr("w3", { b: r.b, c: r.c, a: asExp(r) })];
  },
  snap: function (r, w, id) { return { baseB: w.B, baseC: w.C, parallelDrawn: !!w.lock, thirdAngle: S.closed ? asLeft(w) : null, cardIndex: S.i }; },
  solve: function (r, id, w) { this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id === "set") { w.tilt = 15; w.lock = false; }
    if (id === "link") { w.B = 50; w.C = 50; w.moved = true; }
    if (id === "type") w.typed = String(asExp(r) + 5);
  },
  introArt: function (g, x, y, w, h) {
    var B = [x + w / 2 - 150, y + h - 70], Cc = [x + w / 2 + 150, y + h - 70], A = [x + w / 2 - 40, y + 70];
    gline(g, [x + 30, A[1]], [x + w - 30, A[1]], C.good, 7); el("path", { d: pathOf([B, Cc, A]), fill: "none", stroke: C.ink, "stroke-width": 6, "stroke-linejoin": "round" }, g);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId();
    if (kind === "down") {
      if ((name === "vB" || name === "vC") && id === "link") { w.drag = name; asDragV(x); }
      else if (name === "line" && id === "set" && !w.lock) { w.drag = "line"; asSwivel(x, y, true); }
      else if (name === "scale" && id === "type") { w.drag = "scale"; }
    } else if (kind === "move") {
      if (w.drag === "vB" || w.drag === "vC") asDragV(x);
      else if (w.drag === "line") asSwivel(x, y);
      else if (w.drag === "scale") asScale(x);
    } else {
      if (kind === "up" && !moved && id === "match" && (name === "topL" || name === "topR" || name === "angB" || name === "angC")) asTap(name);
      if (w.drag === "scale" && w.stretched) { say(tr("mStretch"), "good"); w.stretched = false; }
      w.drag = null;
    }
  },
  geo: function () {
    var o = LY, w = S.w;
    return { A: o.A, B: o.B, C: o.C, tilt: w.tilt, lock: w.lock, handle: o.hLine, topL: o.hTL, topR: o.hTR, angB: o.hB, angC: o.hC, wTL: o.wTL, wTR: o.wTR, wB: o.wB, wC: o.wC, sc: w.sc, L: o.L, H: o.H, cx: o.cx, B_: w.B, C_: w.C, m: w.m, guiding: asGuiding(w) };
  },
  draw: function (g, bw, bh, sd) {
    var r = roundOf(), w = S.w, id = stepId(), o = LY, off = S.closed, i, A, Bp, Cp;
    asLay(r, w, bw, bh, id); A = o.A; Bp = o.B; Cp = o.C;
    var linked = !!r.linked, bOn = w.m.B, cOn = w.m.C, gOn = id === "match" && asGuiding(w), yb = o.yb;
    var matchOn = (id !== "set" && id !== "link") || (id === "set" && w.lock && bOn && cOn);
    paperSheet(g, o.sx, 44, o.sw, bh - 88);
    var cp = el("clipPath", { id: "asClip" }, sd); el("rect", { x: o.sx + 4, y: 50, width: o.sw - 8, height: yb - 50 + 34 }, cp);
    /* triangle */
    el("path", { d: pathOf([Bp, Cp, A]), fill: "#F3F7FC", stroke: C.ink, "stroke-width": 6, "stroke-linejoin": "round" }, g);
    /* the line through A */
    var d = [Math.cos(w.tilt * D2R), Math.sin(w.tilt * D2R)], lcol = w.lock ? C.good : "#2B2F3A";
    gline(grp(g, { "clip-path": "url(#asClip)" }), subP(A, mulP(d, 1500)), addP(A, mulP(d, 1500)), lcol, w.lock ? 8 : 6);
    if (w.lock) {
      asChev(g, (Bp[0] + Cp[0]) / 2, yb, C.good);
      var cx2 = A[0] + 130 < o.zr ? A[0] + 130 : A[0] - 130; asChev(g, cx2, A[1], C.good);
    }
    /* Z shape of the pair that was just matched wrongly (and, in round 1, of the pair the tool is matching for the child) */
    var zk = gOn ? "B" : (w.z && now() - w.z.at < 4000 ? w.z.key : null);
    if (zk) {
      var zc = zk === "B" ? C.coral : C.accentLight;
      var zp = zk === "B" ? [[A[0] - 130, A[1]], A, Bp, [Bp[0] + 130, Bp[1]]] : [[A[0] + 130, A[1]], A, Cp, [Cp[0] - 130, Cp[1]]];
      el("path", { d: pathOf(zp, true), fill: "none", stroke: zc, "stroke-width": 14, "stroke-opacity": 0.55, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    }
    /* base angles: wedge at the vertex, "B 36°" beside it */
    var rB = clampN(o.L * 0.24, 40, 70);
    asSector(g, Bp, rB, -w.B, 0, C.coral, 0.3); asSector(g, Cp, rB, 180, 180 + w.C, C.accent, 0.28);
    var wBt = "B " + w.B + "°", wCt = "C " + w.C + "°", bOff = w.B > 90 ? rB + 10 : linked ? 44 : 16, cOff = w.C > 90 ? rB + 10 : linked ? 44 : id === "type" ? 34 : 16;   /* the label clears an obtuse wedge, the scale ring and the link rings */
    var hB = [Bp[0] - bOff - measure(wBt, T.label) / 2, yb + 1], hC = [Cp[0] + cOff + measure(wCt, T.label) / 2, yb + 1];
    txt(g, wBt, Bp[0] - bOff, yb + 12, { size: "label", anchor: "end", fill: C.coralDark });
    txt(g, wCt, Cp[0] + cOff, yb + 12, { size: "label", anchor: "start", fill: C.accentDark });
    o.hB = hB; o.hC = hC; o.wB = polar(Bp, rB * 0.7, -w.B / 2); o.wC = polar(Cp, rB * 0.7, 180 + w.C / 2);
    /* the two alternate angles at A, and the third angle between the sides */
    var rT = clampN(o.L * 0.28, 44, 90), hTL = polar(A, w.B >= 75 ? rT * 0.62 : rT + 54, 180 - w.B / 2), hTR = polar(A, w.C >= 75 ? rT * 0.62 : rT + 54, w.C / 2);
    if (w.B < 30) hTL[1] = A[1] - 30; if (w.C < 30) hTR[1] = A[1] - 30;   /* a narrow angle: its number sits above the line, clear of the third-angle label */
    o.hTL = hTL; o.hTR = hTR; o.wTL = polar(A, rT * 0.7, 180 - w.B / 2); o.wTR = polar(A, rT * 0.7, w.C / 2);
    if (matchOn) {
      var flash = function (key, p, col) { var an = anim(w.mAt[key], 800); if (an) el("circle", { cx: p[0], cy: p[1], r: 34, fill: "none", stroke: col, "stroke-width": 5, class: "np-ring", style: an }, g); };
      asSector(g, A, rT, 180 - w.B, 180, bOn ? C.coral : "#8A8FA8", bOn ? 0.3 : 0.14, bOn ? null : "3 9");
      asSector(g, A, rT, 0, w.C, cOn ? C.accent : "#8A8FA8", cOn ? 0.28 : 0.14, cOn ? null : "3 9");
      asLbl(g, hTL, bOn ? fmt(asTopVal("B"), 1) + "°" : "?", bOn ? C.coralDark : C.inkSoft);
      asLbl(g, hTR, cOn ? fmt(asTopVal("C"), 1) + "°" : "?", cOn ? C.accentDark : C.inkSoft);
      flash("B", hTL, C.coral); flash("C", hTR, C.accent);
      if (gOn) [[A, rT, 180 - w.B, 180], [Bp, rB, -w.B, 0]].forEach(function (q) { el("path", { d: "M" + q[0][0].toFixed(1) + " " + q[0][1].toFixed(1) + " L" + arcXY(q[0], q[1] * 1.3, q[2], q[3]).slice(1) + " Z", fill: "none", stroke: C.coralDark, "stroke-width": 5, "stroke-dasharray": "2 9", "stroke-linecap": "round", "stroke-linejoin": "round" }, g); });   /* the two equal wedges, outlined while the tool shows the pair */
      if (id === "type" || id === "try") {
        var solved = S.closed && id === "type" || id === "try", aw2 = asLeft(w);
        asSector(g, A, rT * 0.62, w.C, 180 - w.B, C.purple, solved ? 0.25 : 0.12, solved ? null : "3 9");
        asLbl(g, polar(A, 78, (w.C + 180 - w.B) / 2), solved ? aw2 + "°" : (w.typed ? w.typed + "°" : "?"), C.purple);
      }
    } else if (id === "link") {
      asSector(g, A, rT * 0.62, w.C, 180 - w.B, C.purple, 0.25);
      asLbl(g, polar(A, 78, (w.C + 180 - w.B) / 2), asLeft(w) + "°", C.purple);
    }
    /* vertices */
    pointDot(g, A, "", { r: 10 }); pointDot(g, Bp, "", { r: 10 }); pointDot(g, Cp, "", { r: 10 });
    txt(g, "A", A[0] + 18, A[1] - 14, { size: "label", fill: C.ink });
    /* the straight-angle bar, 0 to 180 degrees */
    var x0 = o.x0, u = o.u, by = o.barY, bhh = 52, aVal = 0, showA = false;
    el("rect", { x: x0, y: by, width: 180 * u, height: bhh, rx: 10, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    for (i = 0; i <= 6; i++) el("line", { x1: x0 + i * 30 * u, y1: by + bhh, x2: x0 + i * 30 * u, y2: by + bhh + 11, stroke: C.inkSoft, "stroke-width": 3 }, g);
    [0, 90, 180].forEach(function (a) { txt(g, a + "°", x0 + a * u, by + bhh + 42, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft }); });
    var showB = bOn, showC = cOn;
    if (id === "type") { showA = true; aVal = asLeft(w); } else if (id === "link") { showA = true; aVal = asLeft(w); } else if (id === "try") { showA = true; aVal = w.tryA || asLeft(w); }
    var bW = showB ? w.B : 0, cW = showC ? w.C : 0;
    function blk(a0, a1, fill, stroke, ch, an, dash) {
      var gg = grp(g, an ? { class: "np-drop", style: an } : {});
      el("rect", { x: x0 + a0 * u, y: by, width: (a1 - a0) * u, height: bhh, rx: 6, fill: fill, stroke: stroke, "stroke-width": 3, "stroke-dasharray": dash || null }, gg);
      if ((a1 - a0) * u >= 34) txt(gg, ch, x0 + (a0 + a1) / 2 * u, by + bhh / 2 + 11, { size: "label", anchor: "middle", fill: stroke });
    }
    if (showB) blk(0, w.B, "#FBD9D2", C.coral, "B", anim(w.mAt.B, 450));
    if (showC) blk(w.B, w.B + w.C, "#D3E2F3", C.accent, "C", anim(w.mAt.C, 450));
    var total = bW + cW;
    if (showA) {
      var aDone = (id === "type" && S.closed) || id === "try" || id === "link";
      blk(total, total + aVal, aDone ? "#DDDCFB" : "#F4F3FE", C.purple, "A", null, aDone ? null : "5 7");
      total += aVal;
    }
    if (total > 180) {   /* past the end of the straight line */
      el("rect", { x: x0 + 180 * u, y: by - 6, width: (total - 180) * u, height: bhh + 12, rx: 6, fill: C.coral, "fill-opacity": 0.25, stroke: C.coralDark, "stroke-width": 3, "stroke-dasharray": "6 6" }, g);
    }
    el("line", { x1: x0 + 180 * u, y1: by - 10, x2: x0 + 180 * u, y2: by + bhh + 12, stroke: C.ink, "stroke-width": 5, "stroke-linecap": "round" }, g);
    /* the sum, above the bar */
    var parts = [[showB ? w.B + "°" : "?", C.coralDark], ["+", C.ink], [showC ? w.C + "°" : "?", C.accentDark], ["+", C.ink],
      [showA ? (id === "type" && !S.closed ? (w.typed ? w.typed + "°" : "?") : aVal + "°") : "?", C.purple], ["=", C.ink],
      [total > 180 ? total + "°  !" : (showB && showC && showA && !(id === "type" && !S.closed) ? total + "°" : "180°"), total > 180 ? C.coralDark : C.ink]];
    var pw = function (p) { return measure(p[0], T.label) + (p[1] === C.ink ? 28 : 0); };   /* the + and = get room either side (a leading space would be collapsed) */
    var tw = parts.reduce(function (a, p) { return a + pw(p); }, 0), xx = (o.zl + o.zr) / 2 - tw / 2;
    parts.forEach(function (p) { txt(g, p[0], xx + (p[1] === C.ink && p[0].length === 1 ? 14 : 0), by - 16, { size: "label", fill: p[1] }); xx += pw(p); });
    /* ---- the side panel: only the keypad (type) and the A stepper (try); every other step has no panel ---- */
    var px = o.px, ry = [56, 170, 284];
    if (id === "try") {
      var ta = w.tryA || asLeft(w);
      stepper(g, "ya", px, ry[0], PWID, 104, "A = " + ta + "°", function () { var v = Math.max(10, S.w.tryA - 10); S.w.tryA = v; sfx.tick(); }, function () {
        var v = Math.min(80, S.w.tryA + 10); S.w.tryA = v; sfx.tick();
        if (S.w.B + S.w.C + v > 180) { S.w.tried = true; say(tr("mOver", { a: S.w.B, b: S.w.C, c: v, s: S.w.B + S.w.C + v }), "miss"); }
      }, { off: off, minusOff: ta <= 10, plusOff: ta >= 80 });
      pill2(g, px, ry[1], PWID, 104, "B = " + w.B + "°   C = " + w.C + "°", { stroke: C.hair, size: "label" });
      pill2(g, px, ry[2], PWID, 104, tr("lineMax"), { stroke: C.ink, size: "label" });
    } else if (id === "type") asKeys(g, px, ry[0], w, off);
    /* handles last: nothing drawn after them can swallow a press */
    if (id === "set" && !w.lock && !off) {
      var dh = d, reach = function (hs) {   /* how far the dot can sit from A on that side of the line and still be on the sheet */
        var dx = dh[0] * hs, dy = dh[1] * hs, t = hs > 0 ? (o.zr - 20 - A[0]) / dx : (o.zl + 20 - A[0]) / dx;
        if (dy > 0.001) t = Math.min(t, (yb - 24 - A[1]) / dy); else if (dy < -0.001) t = Math.min(t, (60 - A[1]) / dy);
        return t;
      }, hs = reach(1) >= reach(-1) ? 1 : -1, H = addP(A, mulP([dh[0] * hs, dh[1] * hs], Math.max(70, reach(hs)))); o.hLine = H;
      var hg = grp(g, { "data-drag": "line" }), t1 = (o.zr - A[0]) / dh[0], t2 = (A[0] - o.zl) / dh[0];   /* the whole line is grabbable, not just the dot at its end */
      el("line", { x1: A[0] - dh[0] * t2, y1: A[1] - dh[1] * t2, x2: A[0] + dh[0] * t1, y2: A[1] + dh[1] * t1, stroke: "transparent", "stroke-width": 110, "stroke-linecap": "round" }, hg);
      el("circle", { cx: H[0], cy: H[1], r: 52, fill: "transparent" }, hg);
      el("circle", { cx: H[0], cy: H[1], r: 30, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, hg);
      el("circle", { cx: H[0], cy: H[1], r: 15, fill: C.purple, stroke: "#fff", "stroke-width": 3 }, hg);
    } else o.hLine = null;
    if (id === "match" && !off && !gOn) {
      var sel = w.sel, rH = Math.max(rT, 130), rBH = Math.max(rB, 130);   /* the hit sector is a generous version of the drawn wedge */
      if (!bOn) {
        var hl = asWedge(g, A, rH, 180 - w.B, 180, "topL", sel && !sel.base && sel.key === "B"); el("circle", { cx: hTL[0], cy: hTL[1], r: 52, fill: "transparent" }, hl);
        var hb = asWedge(g, Bp, rBH, -w.B, 0, "angB", sel && sel.base && sel.key === "B"); el("circle", { cx: hB[0], cy: hB[1], r: 52, fill: "transparent" }, hb);
      }
      if (!cOn) {
        var hr = asWedge(g, A, rH, 0, w.C, "topR", sel && !sel.base && sel.key === "C"); el("circle", { cx: hTR[0], cy: hTR[1], r: 52, fill: "transparent" }, hr);
        var hc = asWedge(g, Cp, rBH, 180, 180 + w.C, "angC", sel && sel.base && sel.key === "C"); el("circle", { cx: hC[0], cy: hC[1], r: 52, fill: "transparent" }, hc);
      }
    }
    if (id === "link" && !off) {
      [Bp, Cp].forEach(function (p, k) {
        var hv = grp(g, { "data-drag": k ? "vC" : "vB" });
        el("circle", { cx: p[0], cy: p[1], r: 56, fill: "transparent" }, hv);
        el("circle", { cx: p[0], cy: p[1], r: 26, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, hv);
      });
    }
    if (id === "type" && !off && !linked) {
      var sg = grp(g, { "data-drag": "scale" });
      el("circle", { cx: Cp[0], cy: Cp[1], r: 52, fill: "transparent" }, sg);
      el("circle", { cx: Cp[0], cy: Cp[1], r: 28, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, sg);
    }
  },
  pillKeys: {
    sSet: 0, sMatch: 0, sType: 0, sTry: 0, sLink: { a: 50 }, mLock: 0, mGuide: { b: 36 }, mGuide2: 0, mPickTop: 0, mPickBase: 0, mMatchB: 0, mMatchC: 0, mWrong: 0, mStretch: 0,
    mNow: { a: 100, t: 50 }, mHit: { t: 50 }, mOver: { a: 70, b: 70, c: 80, s: 220 }, rSet: 0, rSet2: 0, rMatch: 0, rType: { b: 150, c: 15, a: 15 }, rTry: { a: 40, b: 70, c: 70 }, rLink: { a: 50, b: 65 },
    missType: { s: 165 }, missLink: { a: 100, t: 50 }, ansSet: 0, ansMatch: 0, ansType: { a: 15 }, ansTry: { a: 40 }, ansLink: { b: 65, t: 50 },
    hS1: 0, hS2: 0, hS3: 0, hM1: 0, hM2: 0, hM3: 0, hT1: 0, hT2: 0, hT3: 0, hY1: 0, hY2: 0, hY3: 0, hL1: 0, hL2: { t: 50 }, hL3: { t: 50 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "angle_sum_parallel_line" });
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
