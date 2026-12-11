// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch14_viral_newtools/class7_ch14_parallel_line_builder.html ("Parallel Line Builder", M2.S17.T17.C80.2D1; the HTML's own id was class7_ch14_parallel_line_builder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S17.T17.C80.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Parallel Line Builder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Parallel Line Builder"></svg>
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
/* Parallel Line Builder · M2.S17.T17.C80.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 14 Constructions and Tilings.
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
var TOOL_ID = "M2.S17.T17.C80.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Parallel Line Builder
// KEY: parallel_line_builder
// PICS: hero_parallel

/* NCERT Ganita Prakash Grade 7 ch 14, "A Line Parallel to a Given Line" (slot M2.S17.T17.C80.2D1).
   Learning object: copy the angle a transversal makes with l, from the cutting point Q to P, on the SAME side: equal corresponding angles.
   Each round is: trans (tap l: the ruler joins that point to P), copy (arc at Q, the same arc at P, measure the chord BC, carry it from Z,
   pick the mark, the line n is drawn through P), pick (a question about that drawing).
   World coordinates are in cm (P = origin, y down); the board maps them with one scale PLK, so every length and angle shown is a real one.
   The gap meter reads the distance from n to l at two stations 11 cm either side of P along n. "Equal" means the two numbers read the same
   to 0.1 cm (that single rule colours the meter AND decides the Check). The compass is exact, so a copy with ONE radius is exactly parallel;
   a different radius at P, or the mark on the other side of the transversal, shows unequal gaps. */
Object.assign(STR, {
  bcLen: ["BC = {c} cm", "BC = {c} सेमी", "BC = {c} સેમી"],
  title: ["Parallel Line Builder", "समानांतर रेखा बनाओ", "સમાંતર રેખા બનાવો"],
  blurb: ["Copy an angle with a compass. Draw a parallel line.", "परकार से कोण की नकल करो। समानांतर रेखा खींचो।", "પરકારથી ખૂણાની નકલ કરો. સમાંતર રેખા દોરો."],
  finishTitle: ["Parallel lines drawn with a compass", "परकार से खींची समानांतर रेखाएँ", "પરકારથી દોરેલી સમાંતર રેખાઓ"],
  /* task cards */
  tTrans: ["Draw a transversal through P. It must cut l.", "P से होकर एक तिर्यक रेखा खींचो। वह l को काटे।", "P માંથી એક છેદિકા દોરો. તે l ને છેદે."],
  tTransSt: ["Draw a steeper transversal through P.", "P से होकर और खड़ी तिर्यक रेखा खींचो।", "P માંથી વધુ ઊભી છેદિકા દોરો."],
  tFlat: ["Draw a line through P parallel to the flat l.", "P से होकर आड़ी l के समानांतर रेखा खींचो।", "P માંથી આડી l ને સમાંતર રેખા દોરો."],
  tSlant: ["l is slanting. Draw the parallel through P.", "l तिरछी है। P से होकर समानांतर रेखा खींचो।", "l ત્રાંસી છે. P માંથી સમાંતર રેખા દોરો."],
  tFar: ["P is far from l. Draw the parallel through P.", "P, l से दूर है। P से होकर समानांतर रेखा खींचो।", "P, l થી દૂર છે. P માંથી સમાંતર રેખા દોરો."],
  tWrong: ["Copy the angle on the wrong side. See what happens.", "गलत ओर कोण की नकल करो। देखो क्या होता है।", "ખોટી બાજુ ખૂણાની નકલ કરો. શું થાય તે જુઓ."],
  tSteep: ["Copy the angle again and draw the parallel.", "कोण की फिर नकल करो और समानांतर रेखा खींचो।", "ખૂણાની ફરી નકલ કરો અને સમાંતર રેખા દોરો."],
  pCorr: ["Angle Q and angle P: how do they compare?", "कोण Q और कोण P की तुलना कैसे होती है?", "ખૂણો Q અને ખૂણો P ની સરખામણી કેવી છે?"],
  pGaps: ["How do the gaps at the two ends compare?", "दोनों सिरों पर दूरियाँ कैसी हैं?", "બંને છેડે અંતર કેવાં છે?"],
  pMeet: ["If n and l go on for ever, will they meet?", "n और l को अनंत तक बढ़ाएँ, तो क्या मिलेंगी?", "n અને l ને અનંત સુધી લંબાવીએ, તો શું મળશે?"],
  pLand: ["Where does the new line n lie?", "नई रेखा n कहाँ बैठती है?", "નવી રેખા n ક્યાં બેસે છે?"],
  /* answer buttons */
  oEq: ["Equal", "बराबर", "સરખા"], oPbig: ["Angle P is bigger", "कोण P बड़ा है", "ખૂણો P મોટો છે"], oQbig: ["Angle Q is bigger", "कोण Q बड़ा है", "ખૂણો Q મોટો છે"],
  oSameGap: ["Equal at both ends", "दोनों जगह बराबर", "બંને છેડે સરખાં"], oLeftBig: ["Bigger on the left", "बाईं ओर बड़ी", "ડાબી બાજુ મોટું"], oRightBig: ["Bigger on the right", "दाईं ओर बड़ी", "જમણી બાજુ મોટું"],
  oNever: ["Never meet", "कभी नहीं मिलेंगी", "ક્યારેય નહીં મળે"], oOnR: ["Meet on the right", "दाईं ओर मिलेंगी", "જમણી બાજુ મળશે"], oOnL: ["Meet on the left", "बाईं ओर मिलेंगी", "ડાબી બાજુ મળશે"],
  oOnFirst: ["On the first line", "पहली रेखा पर", "પહેલી રેખા પર"], oAbove: ["Above the first line", "पहली रेखा के ऊपर", "પહેલી રેખાની ઉપર"], oCross: ["Cuts the first line", "पहली को काटती है", "પહેલીને છેદે છે"],
  /* board words */
  sc1: ["Arc at Q", "Q पर चाप", "Q પર ચાપ"], sc2: ["Arc at P", "P पर चाप", "P પર ચાપ"], sc3: ["Measure chord", "जीवा नापो", "જીવા માપો"], sc4: ["Carry & join", "उतारो, जोड़ो", "ઉતારો, જોડો"],
  gapL: ["Left gap {v} cm", "बाईं दूरी {v} सेमी", "ડાબું અંતર {v} સેમી"], gapR: ["Right gap {v} cm", "दाईं दूरी {v} सेमी", "જમણું અંતર {v} સેમી"],
  lblFirst: ["First line", "पहली रेखा", "પહેલી રેખા"], lblSame: ["Same line!", "वही रेखा!", "એ જ રેખા!"],
  deg: ["{v}°", "{v}°", "{v}°"], oNum: ["{n}", "{n}", "{n}"],
  /* what to do next (pill) */
  sayTr: ["Tap l to draw a line through P.", "l पर दबाओ। P से होकर रेखा खिंचेगी।", "l પર ટેપ કરો. P માંથી રેખા દોરાશે."],
  sayTr2: ["Line PQ drawn. Press Check.", "रेखा PQ खिंच गई। जाँचें दबाओ।", "રેખા PQ દોરાઈ. તપાસો દબાવો."],
  sayA: ["Pick a radius. Tap Q to draw the arc.", "त्रिज्या चुनो। चाप के लिए Q दबाओ।", "ત્રિજ્યા પસંદ કરો. ચાપ માટે Q ટેપ કરો."],
  sayX: ["Same radius, {r} cm. Tap P.", "वही त्रिज्या, {r} सेमी। P दबाओ।", "એ જ ત્રિજ્યા, {r} સેમી. P ટેપ કરો."],
  sayB: ["Tap B or C. The compass point goes there.", "B या C दबाओ। परकार की नोक वहाँ जाएगी।", "B કે C ટેપ કરો. પરકારની અણી ત્યાં જશે."],
  sayC: ["Now tap the other point. Open on BC.", "अब दूसरा बिंदु दबाओ। BC पर खोलो।", "હવે બીજું બિંદુ ટેપ કરો. BC પર ખોલો."],
  sayZ: ["Tap Z. Swing the chord to cut the arc.", "Z दबाओ। जीवा से चाप को काटो।", "Z ટેપ કરો. જીવાથી ચાપને કાપો."],
  sayY: ["Tap the mark on the same side as l.", "l वाली ओर का निशान दबाओ।", "l વાળી બાજુનું નિશાન ટેપ કરો."],
  sayYw: ["Tap the mark on the wrong side.", "गलत ओर वाला निशान दबाओ।", "ખોટી બાજુનું નિશાન ટેપ કરો."],
  sayDone: ["Gaps equal to 0.1 cm? Press Check.", "दूरियाँ 0.1 सेमी तक बराबर? जाँचें दबाओ।", "અંતર 0.1 સેમી સુધી સરખાં? તપાસો દબાવો."],
  sayDoneW: ["See where n meets l. Press Check.", "देखो n, l से कहाँ मिलती है। जाँचें दबाओ।", "n, l ને ક્યાં મળે છે તે જુઓ. તપાસો દબાવો."],
  sayPick: ["Look at your drawing. Pick an answer.", "अपनी आकृति देखो। उत्तर चुनो।", "તમારી આકૃતિ જુઓ. જવાબ પસંદ કરો."],
  /* feedback while building */
  mOffL: ["Tap on the line l.", "रेखा l पर दबाओ।", "રેખા l પર ટેપ કરો."],
  mFlat: ["Too flat. Tap in the purple part.", "बहुत सपाट। बैंगनी भाग में दबाओ।", "બહુ સપાટ. જાંબલી ભાગમાં ટેપ કરો."],
  mSteep: ["Too steep. Tap in the purple part.", "बहुत खड़ी। बैंगनी भाग में दबाओ।", "બહુ ઊભી. જાંબલી ભાગમાં ટેપ કરો."],
  mSteeper: ["Make it steeper than the first line.", "पहली रेखा से और खड़ी बनाओ।", "પહેલી રેખા કરતાં વધુ ઊભી બનાવો."],
  mTr: ["PQ drawn. Angle Q = {v}°. Press Check.", "PQ खिंची। कोण Q = {v}°। जाँचें दबाओ।", "PQ દોરાઈ. ખૂણો Q = {v}°. તપાસો દબાવો."],
  mTapQ: ["Tap the point Q.", "बिंदु Q पर दबाओ।", "બિંદુ Q પર ટેપ કરો."], mTapP: ["Tap the point P.", "बिंदु P पर दबाओ।", "બિંદુ P પર ટેપ કરો."],
  mTapBC: ["Tap B or C.", "B या C दबाओ।", "B કે C ટેપ કરો."], mOther: ["Tap the other point.", "दूसरे बिंदु को दबाओ।", "બીજા બિંદુને ટેપ કરો."],
  mTapZ: ["Tap the point Z.", "बिंदु Z पर दबाओ।", "બિંદુ Z પર ટેપ કરો."], mTapMark: ["Tap one of the two marks.", "दो निशानों में से एक दबाओ।", "બે નિશાનમાંથી એક ટેપ કરો."],
  mTiny: ["The chord is too long for this arc.", "इस चाप के लिए जीवा बहुत लंबी है।", "આ ચાપ માટે જીવા બહુ લાંબી છે."],
  mArcQ: ["Arc cuts both arms. Now tap P.", "चाप दोनों भुजाओं पर कटा। अब P दबाओ।", "ચાપ બંને ભુજા પર કપાયો. હવે P ટેપ કરો."],
  mArcP: ["Same arc at P. Tap B or C.", "P पर वही चाप। B या C दबाओ।", "P પર એ જ ચાપ. B કે C ટેપ કરો."],
  mArcPdiff: ["{x} cm here, {y} cm at Q. Tap B or C.", "यहाँ {x} सेमी, Q पर {y} सेमी। B या C दबाओ।", "અહીં {x}, Q પર {y} સેમી. B કે C ટેપ કરો."],
  mChord: ["Compass open on BC = {c} cm. Tap Z.", "परकार BC = {c} सेमी खुला। Z दबाओ।", "પરકાર BC = {c} સેમી ખુલ્લો. Z ટેપ કરો."],
  mCut: ["The chord cuts the arc twice. Tap a mark.", "जीवा चाप को दो बार काटती है। निशान दबाओ।", "જીવા ચાપને બે વાર કાપે છે. નિશાન ટેપ કરો."],
  mLine: ["Line n drawn. Angle P = {v}°.", "रेखा n खिंची। कोण P = {v}°।", "રેખા n દોરાઈ. ખૂણો P = {v}°."],
  /* results */
  rTr: ["Transversal ready. Now copy angle Q.", "तिर्यक रेखा तैयार। अब कोण Q की नकल करो।", "છેદિકા તૈયાર. હવે ખૂણા Q ની નકલ કરો."],
  rPar: ["Gaps {a} cm and {b} cm: equal. Parallel!", "दूरी {a} सेमी और {b} सेमी: बराबर। समानांतर!", "અંતર {a} સેમી અને {b} સેમી: સરખાં. સમાંતર!"],
  rWrong: ["n meets l at X. Gaps {a} and {b} cm.", "n, l से X पर मिलती है। दूरी {a}, {b} सेमी।", "n, l ને X પર મળે છે. અંતર {a}, {b} સેમી."],
  rPick: ["Right! Your drawing shows why.", "सही! तुम्हारी आकृति यही दिखाती है।", "સાચું! તમારી આકૃતિ એ જ બતાવે છે."],
  missRad: ["Gaps {a} and {b} cm. Use one radius.", "दूरी {a}, {b} सेमी। एक ही त्रिज्या लो।", "અંતર {a}, {b} સેમી. એક જ ત્રિજ્યા લો."],
  missSide: ["Gaps {a} and {b} cm. Try the other mark.", "दूरी {a}, {b} सेमी। दूसरा निशान आज़माओ।", "અંતર {a}, {b} સેમી. બીજું નિશાન અજમાવો."],
  missRad4: ["Use one radius at Q and P first.", "पहले Q और P पर एक ही त्रिज्या लो।", "પહેલાં Q અને P પર એક જ ત્રિજ્યા લો."],
  missPar: ["That line is parallel. Take the other mark.", "वह रेखा समानांतर है। दूसरा निशान लो।", "તે રેખા સમાંતર છે. બીજું નિશાન લો."],
  missPick: ["Look at the drawing again.", "आकृति को फिर देखो।", "આકૃતિને ફરી જુઓ."],
  ansCopy: ["Here is the copy: same arc, same chord.", "यह रही नकल: वही चाप, वही जीवा।", "આ રહી નકલ: એ જ ચાપ, એ જ જીવા."],
  ansWrong: ["Here is the wrong-side line. It meets l.", "यह रही गलत ओर की रेखा। वह l से मिलती है।", "આ રહી ખોટી બાજુની રેખા. તે l ને મળે છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hint ladder: orienting, strategic, specific (the plan's rungs, shortened to fit the message pill) */
  hTr1: ["The line must pass through P and cut l.", "रेखा P से गुज़रे और l को काटे।", "રેખા P માંથી પસાર થાય અને l ને છેદે."],
  hTr2: ["Tap l where the line should cut it.", "जहाँ रेखा को काटना है, l पर दबाओ।", "જ્યાં રેખા કાપે ત્યાં l પર ટેપ કરો."],
  hTr3: ["Tap inside the purple part of l.", "l के बैंगनी भाग में दबाओ।", "l ના જાંબલી ભાગમાં ટેપ કરો."],
  hO: ["Which angle at Q must appear again at P?", "Q का कौन-सा कोण P पर फिर बनना है?", "Q નો કયો ખૂણો P પર ફરી બનવો જોઈએ?"],
  hS: ["Copy angle Q to P, on the same side.", "कोण Q की P पर नकल करो, उसी ओर।", "ખૂણા Q ની P પર નકલ કરો, એ જ બાજુ."],
  hSp: ["Arc at Q, same arc at P, then the chord.", "Q पर चाप, P पर वही चाप, फिर जीवा।", "Q પર ચાપ, P પર એ જ ચાપ, પછી જીવા."],
  hSp0: ["Use {r} cm at Q and at P.", "Q और P दोनों पर {r} सेमी लो।", "Q અને P બંને પર {r} સેમી લો."],
  hW1: ["This time copy the angle on the wrong side.", "इस बार गलत ओर कोण की नकल करो।", "આ વખતે ખોટી બાજુ ખૂણાની નકલ કરો."],
  hW2: ["The two marks lie on different sides of Z.", "दोनों निशान Z के अलग-अलग ओर हैं।", "બંને નિશાન Z ની જુદી જુદી બાજુએ છે."],
  hW3: ["Take the mark that does not line up with l.", "वह निशान लो जो l की सीध में न हो।", "એ નિશાન લો જે l ની સીધમાં ન હોય."],
  hCr1: ["Read angle Q and angle P on the board.", "बोर्ड पर कोण Q और कोण P पढ़ो।", "બોર્ડ પર ખૂણો Q અને ખૂણો P વાંચો."],
  hCr2: ["Corresponding angles sit in the same place.", "संगत कोण एक ही स्थान पर होते हैं।", "અનુરૂપ ખૂણા એક જ સ્થાને હોય છે."],
  hGp1: ["Read the two gaps in the top corners.", "ऊपर के कोनों में दोनों दूरियाँ पढ़ो।", "ઉપરના ખૂણામાં બંને અંતર વાંચો."],
  hGp2: ["Compare the left number with the right.", "बाईं संख्या की दाईं से तुलना करो।", "ડાબી સંખ્યાને જમણી સાથે સરખાવો."],
  hMt1: ["Compare the gaps at the two ends.", "दोनों सिरों की दूरियों की तुलना करो।", "બંને છેડાનાં અંતર સરખાવો."],
  hMt2: ["Equal gaps everywhere: they never meet.", "हर जगह बराबर दूरी: वे कभी नहीं मिलतीं।", "બધે સરખું અંતર: તે ક્યારેય મળતી નથી."],
  hMw1: ["Find X, where n cuts l.", "X ढूँढो, जहाँ n रेखा l को काटती है।", "X શોધો, જ્યાં n રેખા l ને કાપે છે."],
  hMw2: ["Is X to the left or right of P?", "X, P के बाईं ओर है या दाईं ओर?", "X, P ની ડાબી બાજુ છે કે જમણી?"],
  hLd1: ["Both lines pass through P.", "दोनों रेखाएँ P से गुज़रती हैं।", "બંને રેખાઓ P માંથી પસાર થાય છે."],
  hLd2: ["Is n turned away from the first line?", "क्या n पहली रेखा से मुड़ी हुई है?", "શું n પહેલી રેખાથી વળેલી છે?"],
  /* the hint card (working) */
  wk1: ["Equal corresponding angles make the line through P parallel to l.", "संगत कोण बराबर हों तो P से होकर जाने वाली रेखा l के समानांतर होती है।", "અનુરૂપ ખૂણા સરખા હોય તો P માંથી જતી રેખા l ને સમાંતર હોય છે."],
  wk2: ["Copying angle Q at P gives equal corresponding angles.", "कोण Q की P पर नकल से संगत कोण बराबर बनते हैं।", "ખૂણા Q ની P પર નકલથી અનુરૂપ ખૂણા સરખા બને છે."],
  wk3: ["So n and l have equal gaps, to 0.1 cm, at both ends.", "इसलिए n और l के बीच दोनों सिरों पर दूरी बराबर (0.1 सेमी तक) है।", "તેથી n અને l વચ્ચે બંને છેડે અંતર સરખું (0.1 સેમી સુધી) છે."],
  wkW1: ["Copying on the wrong side turns n the other way.", "गलत ओर नकल करने से n दूसरी ओर मुड़ जाती है।", "ખોટી બાજુ નકલ કરવાથી n બીજી તરફ વળે છે."],
  wkW2: ["So n is not parallel: it meets l at X.", "इसलिए n समानांतर नहीं है: वह l से X पर मिलती है।", "તેથી n સમાંતર નથી: તે l ને X પર મળે છે."]
});

var PLK = 36, PLHIT = 82, PLRMAX = 3, PLD = 11, PLAMIN = 50, PLAMAX = 72, PLSTEEP = 8, PLKMAX = 60, PLINK = "#2B2F3A";
var PLM = { cx: 0, py: 0, k: PLK, box: [0, 0, 0, 0] };
/* ang = direction of l (degrees, 0 = flat), h = distance of P from l (cm), s0 = a good tap on l (cm from the foot of P), pre = the first transversal of round 5 */
var RR = [
  { ang: 0, h: 4, s0: -2.6, task: "tFlat", trans: "tTrans", steps: ["trans", "copy", "pick"], pick: "corr", ord: ["oPbig", "oEq", "oQbig"] },
  { ang: -10, h: 4, s0: 2.4, task: "tSlant", trans: "tTrans", steps: ["trans", "copy", "pick"], pick: "gaps", ord: ["oSameGap", "oLeftBig", "oRightBig"] },
  { ang: 0, h: 5.5, s0: -3.2, task: "tFar", trans: "tTrans", steps: ["trans", "copy", "pick"], pick: "meet", ord: ["oOnL", "oOnR", "oNever"] },
  { ang: 0, h: 4, s0: 2.2, task: "tWrong", trans: "tTrans", wrong: true, steps: ["trans", "copy", "pick"], pick: "meet", ord: ["oOnR", "oNever", "oOnL"] },
  { ang: 0, h: 4.5, s0: 2.4, pre: -4.5, task: "tSteep", trans: "tTransSt", steps: ["trans", "copy", "pick"], pick: "land", ord: ["oAbove", "oCross", "oOnFirst"] }
];

/* ---- pure geometry, in cm (P = origin) ---- */
function plSp(p) { return [PLM.cx + p[0] * PLM.k, PLM.py + p[1] * PLM.k]; }
function plCm(x, y) { return [(x - PLM.cx) / PLM.k, (y - PLM.py) / PLM.k]; }
function plNew() { return { rA: null, rX: null, ch1: "", chord: false, zArc: false, yi: -1, tA: 0, tX: 0, tZ: 0, tY: 0 }; }
function plSt(c) { return c.rA == null ? 0 : c.rX == null ? 1 : !c.chord ? 2 : !c.zArc ? 3 : c.yi < 0 ? 4 : 5; }
function plBase(r) { var t = polar([0, 0], 1, r.ang), nd = rotP(t, 90); return { t: t, nd: nd, L0: mulP(nd, r.h) }; }   /* L0 = the foot of P on l */
function plAlpha(r, s) { return Math.atan2(r.h, Math.abs(s)) / D2R; }   /* the acute angle the transversal through the point s makes with l */
function plZone(r) { var aMin = r.pre != null ? plAlpha(r, r.pre) + PLSTEEP : PLAMIN; return [r.h / Math.tan(PLAMAX * D2R), r.h / Math.tan(aMin * D2R)]; }   /* |s| range that is allowed */
function plRMin(th) { return Math.ceil(1.9 / (2 * Math.sin(th * D2R / 2)) * 2) / 2; }   /* the chord must be at least ~1.9 cm long so both its ends can be tapped */
function plG(r, w) {
  var b = plBase(r), c = w.c, G = { b: b, P: [0, 0] };
  if (w.sQ == null) return G;
  var Q = addP(b.L0, mulP(b.t, w.sQ)), u = unitP(subP(G.P, Q));
  G.Q = Q; G.u = u; G.aT = angOf([0, 0], b.t); G.aU = angOf([0, 0], u); G.th = Math.abs(angDiff(G.aT, G.aU)); G.side = angDiff(G.aT, G.aU) >= 0 ? 1 : -1;
  if (c.rA != null) { G.B = addP(Q, mulP(b.t, c.rA)); G.C = addP(Q, mulP(u, c.rA)); G.ch = dist(G.B, G.C); }
  if (c.rX != null) G.Z = mulP(u, c.rX);
  if (G.Z && G.ch != null) {
    G.mk = circleCircle(G.P, c.rX, G.Z, G.ch).map(function (p) { return { p: p, good: (angDiff(angOf(G.P, p), G.aU) >= 0 ? 1 : -1) === G.side }; });
    if (c.yi >= 0 && G.mk[c.yi]) {
      G.Y = G.mk[c.yi].p; G.aN = angOf(G.P, G.Y); G.dn = unitP(G.Y); G.phi = Math.abs(angDiff(G.aN, G.aU));
      var da = G.dn[0] < 0 ? mulP(G.dn, -1) : G.dn, nL = mulP(da, -PLD), nR = mulP(da, PLD);
      var pd = function (p) { return Math.abs(dotP(subP(p, b.L0), b.nd)); };
      var gL = pd(nL), gR = pd(nR), den = dotP(G.dn, b.nd), gp = { nL: nL, nR: nR, gL: gL, gR: gR, eq: fmt(gL, 1) === fmt(gR, 1), X: null };
      if (!gp.eq && Math.abs(den) > 1e-6) gp.X = mulP(G.dn, r.h / den);
      G.gap = gp; G.same = Math.abs(G.dn[0] * b.t[1] - G.dn[1] * b.t[0]) < 0.01;   /* n lies on the line through P parallel to l (the first line of round 5) */
    }
  }
  return G;
}
function plDone(r, w, wrongMark) {   /* the finished, correct (or deliberately wrong-sided) construction */
  if (w.sQ == null) w.sQ = r.s0;
  var th = plG(r, w).th, rr = clampN(Math.max(w.r, plRMin(th)), plRMin(th), PLRMAX), c = plNew(), G, gi = -1, bi = -1;
  w.r = rr; c.rA = rr; c.rX = rr; c.ch1 = "B"; c.chord = true; c.zArc = true; w.c = c; G = plG(r, w);
  G.mk.forEach(function (m, i) { if (m.good) gi = i; else bi = i; });
  c.yi = wrongMark ? bi : gi; w.bad = false; w.hist = [];
}
function plBadRad(r, w) {   /* a copy with two different radii (the good-side mark) */
  if (w.sQ == null) w.sQ = r.s0;
  var th = plG(r, w).th, lo = plRMin(th), vals = [], a, x, i, j, c = plNew(), G, gi = 0;
  for (a = lo; a <= PLRMAX + 1e-9; a += 0.5) vals.push(a);
  outer: for (i = 0; i < vals.length; i++) for (j = 0; j < vals.length; j++) {
    if (i === j || 2 * vals[i] * Math.sin(th * D2R / 2) > 2 * vals[j] - 0.2) continue;
    c.rA = vals[i]; c.rX = vals[j]; break outer;
  }
  c.ch1 = "B"; c.chord = true; c.zArc = true; w.c = c; G = plG(r, w); w.r = c.rA;
  (G.mk || []).forEach(function (m, k) { if (m.good) gi = k; });
  c.yi = gi; w.bad = false; w.hist = [];
}
function plPickAns(r, w) {
  var G = plG(r, w), gp = G.gap; if (!gp) return r.ord[0];
  if (r.pick === "corr") return Math.abs(G.th - G.phi) < 0.5 ? "oEq" : G.phi > G.th ? "oPbig" : "oQbig";
  if (r.pick === "gaps") return gp.eq ? "oSameGap" : gp.gL > gp.gR ? "oLeftBig" : "oRightBig";
  if (r.pick === "meet") return gp.eq || !gp.X ? "oNever" : gp.X[0] > 0 ? "oOnR" : "oOnL";
  return G.same ? "oOnFirst" : "oCross";
}

/* ---- the actions ---- */
function plSave(w) { w.hist.push(JSON.stringify(w.c)); w.bad = false; }
function plTapTrans(x, y) {
  var w = S.w, r = roundOf(), b = plBase(r), p = plCm(x, y), rel = subP(p, b.L0), s = dotP(rel, b.t), z = plZone(r);
  if (Math.abs(dotP(rel, b.nd)) * PLK > 70) { softMiss(tr("mOffL")); return; }
  if (Math.abs(s) < z[0]) { softMiss(tr("mSteep")); return; }
  if (Math.abs(s) > z[1]) { softMiss(tr(r.pre != null ? "mSteeper" : "mFlat")); return; }
  w.sQ = s; w.c = plNew(); w.hist = []; sfx.pop();
  var G = plG(r, w); w.r = clampN(3, plRMin(G.th), PLRMAX);
  say(tr("mTr", { v: fmt(G.th, 1) }), "good");
}
function plTapCopy(x, y) {
  var w = S.w, r = roundOf(), c = w.c, G = plG(r, w), st = plSt(c), p = [x, y], d, best;
  if (st === 5 || !G.Q) return;
  if (st === 0) {
    if (dist(p, plSp(G.Q)) > PLHIT) { softMiss(tr("mTapQ")); return; }
    plSave(w); c.rA = w.r; c.tA = now(); sfx.pop(); say(tr("mArcQ"), "good");
  } else if (st === 1) {
    if (dist(p, plSp(G.P)) > PLHIT) { softMiss(tr("mTapP")); return; }
    plSave(w); c.rX = w.r; c.tX = now(); sfx.pop();
    if (Math.abs(c.rX - c.rA) > 1e-9) say(tr("mArcPdiff", { x: fmt(c.rX, 1), y: fmt(c.rA, 1) }), "info"); else say(tr("mArcP"), "good");
  } else if (st === 2) {
    var dB = dist(p, plSp(G.B)), dC = dist(p, plSp(G.C)), near = dB <= dC ? "B" : "C";
    if (Math.min(dB, dC) > PLHIT) { softMiss(tr("mTapBC")); return; }
    if (!c.ch1) { plSave(w); c.ch1 = near; sfx.pop(); say(tr("sayC"), "info"); }
    else if (near === c.ch1) softMiss(tr("mOther"));
    else { plSave(w); c.chord = true; sfx.pop(); say(tr("mChord", { c: fmt(G.ch, 1) }), "good"); }
  } else if (st === 3) {
    if (dist(p, plSp(G.Z)) > PLHIT) { softMiss(tr("mTapZ")); return; }
    if (!G.mk.length) { softMiss(tr("mTiny")); return; }
    plSave(w); c.zArc = true; c.tZ = now(); sfx.pop(); say(tr("mCut"), "info");
  } else if (st === 4) {
    best = -1; d = PLHIT;
    G.mk.forEach(function (m, i) { var dd = dist(p, plSp(m.p)); if (dd < d) { d = dd; best = i; } });
    if (best < 0) { softMiss(tr("mTapMark")); return; }
    plSave(w); c.yi = best; c.tY = now(); sfx.pop();
    say(tr("mLine", { v: fmt(plG(r, w).phi, 1) }), "good");
  }
}
function plUndo() { var w = S.w; if (!w.hist.length || S.closed) return; w.c = JSON.parse(w.hist.pop()); w.bad = false; sfx.tick(); say(stageSay(), "info"); }
function plReset() { var w = S.w; if (S.closed) return; w.c = plNew(); w.hist = []; w.bad = false; sfx.tick(); say(stageSay(), "info"); }
function plStep(d) { var w = S.w, G = plG(roundOf(), w); if (S.closed || w.c.rX != null || !G.Q) return; w.r = clampN(w.r + d, plRMin(G.th), PLRMAX); sfx.tick(); }

/* ---- small drawing parts ---- */
function plLine(g, p, d, col, wd, dash) {   /* a line through p (cm) in direction d, long enough to leave the sheet */
  return gline(g, plSp(addP(p, mulP(d, -60))), plSp(addP(p, mulP(d, 60))), col, wd, dash);
}
function plArc(g, d, len, col, wd, t0) {   /* a stroke that is drawn in as the arc is inked, then simply sits there */
  var an = anim(t0, 520), a = { d: d, fill: "none", stroke: col, "stroke-width": wd, "stroke-linecap": "round" };
  if (an) { a["class"] = "np-crease"; a.style = an + ";--L:" + len.toFixed(0) + "px"; a["stroke-dasharray"] = len.toFixed(0); }
  return el("path", a, g);
}
function plHalo(t) { t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t; }
function plLabel(g, P, ang, s, col) {   /* ang = one angle or a list: the first spot that stays inside the sheet is used */
  var q, i, a = [].concat(ang), bx = PLM.box;
  for (i = 0; i < a.length + 12; i++) { q = polar(P, 38, i < a.length ? a[i] : a[0] + (i - a.length) * 30); if (q[0] > bx[0] + 30 && q[0] < bx[2] - 30 && q[1] > bx[1] + 34 && q[1] < bx[3] - 22) break; }
  plHalo(txt(g, s, q[0], q[1] + 11, { size: "label", anchor: "middle", fill: col || C.brand }));
}
function plMark(g, P, ang, s, col) { pointDot(g, P, "", { r: 11, fill: col || C.brand }); if (s) plLabel(g, P, ang, s, col || C.brand); }
function plRing(g, P) { el("circle", { cx: P[0], cy: P[1], r: 30, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round", "pointer-events": "none" }, g); }
function plFree(dirs) {   /* the screen angle with the most room between the given line directions */
  var best = 0, bs = -1, a, s;
  for (a = 0; a < 360; a += 10) { s = Math.min.apply(null, dirs.map(function (d) { return Math.min(Math.abs(angDiff(a, d)), Math.abs(angDiff(a, d + 180))); })); if (s > bs) { bs = s; best = a; } }
  return best;
}
function plWedge(g, v, rad, a0, a1, fill, stroke) {
  var d = angDiff(a1, a0), p0 = polar(v, rad, a0), p1 = polar(v, rad, a0 + d);
  el("path", { d: "M" + v[0].toFixed(1) + " " + v[1].toFixed(1) + " L" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + rad.toFixed(1) + " " + rad.toFixed(1) + " 0 0 " + (d >= 0 ? 1 : 0) + " " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " Z", fill: fill, "fill-opacity": 0.9, stroke: stroke, "stroke-width": 3, "stroke-linejoin": "round" }, g);
}
function plAngLabel(g, v, rad, a0, a1, val, col) {   /* the angle's number, inside its filled wedge, on the bisector */
  var q = polar(v, Math.min(rad - 8, Math.max(64, 0.66 * rad)), a0 + angDiff(a1, a0) / 2); plHalo(txt(g, tr("deg", { v: fmt(val, 1) }), q[0], q[1] + 11, { size: "micro", anchor: "middle", fill: col }));
}
function plRows(g, x, y, keys, done, cur) {
  keys.forEach(function (k, i) {
    var yy = y + i * 40, d = done[i], here = i === cur;
    el("circle", { cx: x + 18, cy: yy + 18, r: 17, fill: d ? C.good : here ? C.purple : "#fff", stroke: d || here ? "none" : C.hair, "stroke-width": 3 }, g);
    if (d) tickMark(g, x + 18, yy + 19, 16, "#fff"); else txt(g, String(i + 1), x + 18, yy + 29, { size: "micro", anchor: "middle", fill: here ? "#fff" : C.inkSoft });
    txt(g, tr(k), x + 46, yy + 29, { size: "micro", weight: here ? BOLD : REG, fill: d ? C.goodDark : here ? C.ink : C.inkSoft, maxw: 282, sizes: ["micro"] });
  });
}
function plRuler(g, P, ang) {   /* an unmarked ruler lying along the line, edge on the line, hanging on the side away from the sheet's middle */
  var rg = grp(g, { transform: "translate(" + P[0].toFixed(1) + "," + P[1].toFixed(1) + ") rotate(" + ang.toFixed(2) + ")", "pointer-events": "none", opacity: 0.88 });
  el("rect", { x: 63, y: 5, width: 330, height: 56, rx: 8, fill: "#1D2330", "fill-opacity": 0.12 }, rg);
  el("rect", { x: 60, y: 0, width: 330, height: 56, rx: 8, fill: tex("ruler_tex"), "fill-opacity": 0.82, stroke: "#4E81B6", "stroke-width": 2.5 }, rg);
  el("line", { x1: 60, y1: 0, x2: 390, y2: 0, stroke: "#1B3A5A", "stroke-width": 3 }, rg);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { r: 3, sQ: null, c: plNew(), hist: [], bad: false }; },
  onStep: function (r, id, w) { w.hist = []; w.bad = false; },
  task: function (r, id) {
    if (id === "trans") return tr(r.trans);
    if (id === "copy") return tr(r.task);
    return tr(r.pick === "corr" ? "pCorr" : r.pick === "gaps" ? "pGaps" : r.pick === "meet" ? "pMeet" : "pLand");
  },
  say: function (r, id, w) {
    if (id === "trans") return tr(w.sQ == null ? "sayTr" : "sayTr2");
    if (id === "copy") {
      var c = w.c, st = plSt(c);
      return st === 0 ? tr("sayA") : st === 1 ? tr("sayX", { r: fmt(c.rA, 1) }) : st === 2 ? tr(c.ch1 ? "sayC" : "sayB") : st === 3 ? tr("sayZ") : st === 4 ? tr(r.wrong ? "sayYw" : "sayY") : tr(r.wrong ? "sayDoneW" : "sayDone");
    }
    return tr("sayPick");
  },
  ready: function (r, id, w) {
    if (id === "trans") return w.sQ != null;
    if (id === "copy") return plSt(w.c) === 5;
    return true;
  },
  judge: function (r, id, w) {
    if (id !== "copy") return null;
    var G = plG(r, w), gp = G.gap, c = w.c, same = Math.abs(c.rA - c.rX) < 1e-9, good = G.mk[c.yi].good;
    if (!r.wrong) { if (gp.eq) { w.bad = false; return null; } w.bad = true; return { kind: same ? "side" : "rad", a: fmt(gp.gL, 1), b: fmt(gp.gR, 1) }; }
    if (same && !good && !gp.eq) { w.bad = false; return null; }
    w.bad = true; return { kind: same ? "par" : "rad4" };
  },
  reveal: function (r, id, w) { if (id === "copy") plDone(r, w, !!r.wrong); },
  pick: function (r) { var w = S.w; return { opts: r.ord.map(function (k) { return tr(k); }), ans: tr(plPickAns(r, w)) }; },
  truth: function (r) { return r.pick ? tr(plPickAns(r, S.w)) : ""; },
  msg: function (r, id, kind, j) {
    var w = S.w;
    if (id === "trans") return tr("rTr");
    if (id === "copy") {
      var gp = plG(r, w).gap || { gL: 0, gR: 0 };
      if (kind === "right") return r.wrong ? tr("rWrong", { a: fmt(gp.gL, 1), b: fmt(gp.gR, 1) }) : tr("rPar", { a: fmt(gp.gL, 1), b: fmt(gp.gR, 1) });
      if (kind === "ans") return tr(r.wrong ? "ansWrong" : "ansCopy");
      return j && j.kind === "par" ? tr("missPar") : j && j.kind === "rad4" ? tr("missRad4") : j && j.kind === "side" ? tr("missSide", { a: j.a, b: j.b }) : tr("missRad", { a: j ? j.a : 0, b: j ? j.b : 0 });
    }
    return kind === "right" ? tr("rPick") : kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id, w) {
    if (id === "trans") return [tr("hTr1"), tr("hTr2"), tr("hTr3")];
    if (id === "copy") {
      if (r.wrong) return [tr("hW1"), tr("hW2"), tr("hW3")];
      return [tr("hO"), tr("hS"), plSt(w.c) <= 1 ? tr("hSp0", { r: fmt(w.c.rA != null ? w.c.rA : w.r, 1) }) : tr("hSp")];
    }
    return r.pick === "corr" ? [tr("hCr1"), tr("hCr2")] : r.pick === "gaps" ? [tr("hGp1"), tr("hGp2")] : r.pick === "meet" ? (r.wrong ? [tr("hMw1"), tr("hMw2")] : [tr("hMt1"), tr("hMt2")]) : [tr("hLd1"), tr("hLd2")];
  },
  working: function (r) { return r.wrong ? [tr("wkW1"), tr("wkW2")] : [tr("wk1"), tr("wk2"), tr("wk3")]; },
  snap: function (r, w, id) {
    var G = plG(r, w), o = { lineAngleDeg: r.ang, pHeightCm: r.h, radiusCm: w.r, stage: id === "copy" ? plSt(w.c) : null, wrongSideRound: !!r.wrong };
    if (G.Q) { o.cuttingPointCm = Math.round(w.sQ * 10) / 10; o.transversalAngleDeg = Math.round(G.th * 10) / 10; }
    if (w.c.rA != null) o.arcQcm = w.c.rA;
    if (w.c.rX != null) o.arcPcm = w.c.rX;
    if (G.gap) { o.copiedAngleDeg = Math.round(G.phi * 10) / 10; o.gapLeftCm = Math.round(G.gap.gL * 10) / 10; o.gapRightCm = Math.round(G.gap.gR * 10) / 10; o.gapsEqual = G.gap.eq; o.parallel = G.gap.eq; }
    return o;
  },
  solve: function (r, id, w) {
    if (id === "trans") { w.sQ = r.s0; w.c = plNew(); w.hist = []; w.r = clampN(3, plRMin(plG(r, w).th), PLRMAX); }
    if (id === "copy") plDone(r, w, !!r.wrong);
  },
  wrong: function (r, id, w) {
    if (id !== "copy") return;
    if (r.wrong) plDone(r, w, false); else plBadRad(r, w);
  },
  introArt: function (g, x, y, w, h) {
    var l0 = [x + 40, y + h - 70], l1 = [x + w - 40, y + h - 70], pp = [x + w / 2 + 60, y + 80], qq = [x + w / 2 - 80, y + h - 70];
    gline(g, l0, l1, "#2B2F3A", 8); gline(g, [qq[0] - 50, qq[1] + 90], polar(pp, 100, angOf(qq, pp)), "#2B2F3A", 8);
    gline(g, [x + 40, pp[1]], [x + w - 40, pp[1]], C.purple, 8); pointDot(g, pp, "P", { dx: 18, dy: -18 });
  },
  pointer: function (kind, x, y, name, moved) {
    if (kind !== "up" || moved || name !== "") return;
    var id = stepId(); if (id === "trans") plTapTrans(x, y); else if (id === "copy") plTapCopy(x, y);
  },
  draw: function (g, bw, bh, sd) {
    var r = roundOf(), w = S.w, id = stepId(), pick = isPick(id), panel = !pick, c = w.c, k = PLK, i;
    var px = bw - 40 - 330, sx = 44, sy = 44, sw = (panel ? px - 30 : bw - 40) - sx, sh = bh - sy - 28;
    /* P must leave room ABOVE it for Z (the second arc's centre point sits rX cm beyond P along the transversal, up to 3 cm x sin 72 = 2.85 cm up) and l room BELOW for its label:
       the biggest scale at which h + 2.85 cm plus the two margins still fit the sheet */
    PLK = k = PLM.k = clampN(Math.floor((sh - 108) / (r.h + 2.85)), 30, PLKMAX); var pyOff = Math.round(44 + 2.85 * k);
    PLM.cx = sx + sw / 2; PLM.py = sy + pyOff; PLM.box = [sx, sy, sx + sw, sy + sh];
    var G = plG(r, w), b = G.b, Pp = plSp(G.P), Qp = G.Q ? plSp(G.Q) : null, st = id === "copy" ? plSt(c) : 5, gp = G.gap, bad = w.bad;
    paperSheet(g, sx, sy, sw, sh);
    var cp = el("clipPath", { id: "plClip" }, sd); el("rect", { x: sx, y: sy, width: sw, height: sh, rx: 12 }, cp);
    var cg = grp(g, { "clip-path": "url(#plClip)" });
    /* where the transversal may cut l (the trans step) */
    if (id === "trans" && !S.closed) {
      var z = plZone(r);
      [-1, 1].forEach(function (sg) { gline(cg, plSp(addP(b.L0, mulP(b.t, sg * z[0]))), plSp(addP(b.L0, mulP(b.t, sg * z[1]))), C.purple, 24).setAttribute("opacity", 0.4); });
    }
    /* the matching angles, filled, under the lines */
    if (G.Y) {
      var rq = c.rA * k, rp = c.rX * k, okSide = G.mk[c.yi].good;
      plWedge(cg, Qp, rq, G.aT, G.aU, C.warmPale, C.warm);
      plWedge(cg, Pp, rp, G.aU, G.aN, okSide ? C.warmPale : "#FBE3DD", okSide ? C.warm : C.coralDark);
    }
    /* l, the first line and transversal of round 5, then the child's transversal */
    plLine(cg, b.L0, b.t, PLINK, 6);
    if (r.pre != null) {
      var q1 = addP(b.L0, mulP(b.t, r.pre));
      plLine(cg, q1, unitP(subP(G.P, q1)), C.inkSoft, 4, "10 10"); plLine(cg, G.P, b.t, C.inkSoft, 5, "10 10");
      var fl = plSp(mulP(b.t, -Math.min(8.5, (sw / 2 - 110) / k))); plHalo(txt(cg, tr("lblFirst"), fl[0], fl[1] - 24, { size: "micro", anchor: "middle", fill: C.inkSoft, weight: REG }));
    }
    var Lp0 = plSp(b.L0), mL = b.t[1] / b.t[0], xl = sx + 44, ymaxL = sy + sh - 22 - 46;   /* the letter l sits 46 under the line near its left end; a line that falls to the left would put it below the sheet, so slide it right until it fits */
    if (Lp0[1] + (xl - Lp0[0]) * mL > ymaxL && Math.abs(mL) > 1e-6) xl = clampN(Lp0[0] + (ymaxL - Lp0[1]) / mL, sx + 44, sx + sw * 0.5);
    var ll = [xl, Lp0[1] + (xl - Lp0[0]) * mL];
    plHalo(txt(cg, "l", ll[0], ll[1] + 46, { size: "label", anchor: "middle", fill: PLINK }));
    if (G.Q) plLine(cg, G.Q, G.u, PLINK, 6);
    if (id === "trans" && G.Q && !S.closed) plRuler(cg, Pp, G.aU);
    /* arcs */
    if (c.rA != null) {
      var d0 = angDiff(G.aU, G.aT), sg0 = d0 >= 0 ? 1 : -1;
      plArc(cg, arcXY(Qp, c.rA * k, G.aT - 9 * sg0, G.aT + d0 + 9 * sg0), c.rA * k * (Math.abs(d0) + 18) * D2R, C.accent, 5, c.tA);
      if (c.chord) gline(cg, plSp(G.B), plSp(G.C), C.purple, 4, "3 9");
    }
    if (c.rX != null) {
      var span = Math.min(170, Math.max(G.th, G.phi || 0) + 14);
      plArc(cg, arcXY(Pp, c.rX * k, G.aU - span, G.aU + span), c.rX * k * 2 * span * D2R, C.accent, 5, c.tX);
    }
    if (c.zArc && G.mk) {
      var Zp = plSp(G.Z);
      G.mk.forEach(function (m) { var a0 = angOf(Zp, plSp(m.p)); plArc(cg, arcXY(Zp, G.ch * k, a0 - 18, a0 + 18), G.ch * k * 36 * D2R, C.purple, 5, c.tZ); });
    }
    /* the new line n, the gap bars, and (on a miss) where the line should have gone */
    if (G.Y) {
      if (bad) {
        var gi2 = -1; G.mk.forEach(function (m, j) { if (m.good === !r.wrong) gi2 = j; });
        if (gi2 >= 0 && gi2 !== c.yi) plLine(cg, G.P, unitP(G.mk[gi2].p), C.good, 6, "4 10");
      }
      gline(cg, plSp(G.Z), plSp(G.Y), C.purple, 4, "3 9");
      plLine(cg, G.P, G.dn, bad ? C.coral : C.purple, 7);
      var col = gp.eq ? C.good : C.coral;
      [gp.nL, gp.nR].forEach(function (np) {
        var a = plSp(np), f = plSp(footOf(np, b.L0, addP(b.L0, b.t)));
        gline(cg, a, f, col, 5); pointDot(cg, a, "", { r: 8, fill: col }); pointDot(cg, f, "", { r: 8, fill: col });
      });
      var nl = G.dn[0] < 0 ? mulP(G.dn, -1) : G.dn, tt = 9; while (tt > 2 && (Math.abs(nl[0] * tt) > (sw / 2 - 50) / k || Math.abs(nl[1] * tt + pyOff / k) > (sh - 120) / k + 2 || nl[1] * tt < -pyOff / k + 1)) tt -= 0.5;
      plLabel(cg, plSp(mulP(nl, tt)), [90, -90], "n", bad ? C.coralDark : C.purple);
    }
    /* points and their letters */
    if (G.Q) {
      var qa = plFree([G.aT, G.aU]);
      plMark(cg, Qp, qa, "Q", C.brand);
      if (G.B) { plMark(cg, plSp(G.B), angOf(G.Q, G.P) < 0 ? 100 : -100, "B", C.brand); plMark(cg, plSp(G.C), G.aU - 80 * G.side, "C", C.brand); }
      if (G.Z) plMark(cg, plSp(G.Z), G.aU - 80 * G.side, "Z", C.accentDark);
    }
    if (c.zArc && G.mk) G.mk.forEach(function (m, j) {
      if (j === c.yi) plMark(cg, plSp(m.p), [G.aN, G.aN + 50 * (angDiff(G.aN, G.aU) >= 0 ? 1 : -1)], "Y", C.accentDark); else pointDot(cg, plSp(m.p), "", { r: 9, fill: C.accentDark });
    });
    if (gp && gp.X) { var Xp = plSp(gp.X); plMark(cg, Xp, plFree([b.t ? angOf([0, 0], b.t) : 0, G.aN]), "X", C.coralDark); }
    var pa = G.Q ? plFree([G.aU, G.aN == null ? G.aT : G.aN, G.aT]) : 225;
    pointDot(cg, Pp, "", { r: 12 }); plLabel(cg, Pp, pa, "P", C.brand);
    /* angle numbers */
    if (G.Y) {
      plAngLabel(cg, Qp, c.rA * k, G.aT, G.aU, G.th, C.warmDark);
      plAngLabel(cg, Pp, c.rX * k, G.aU, G.aN, G.phi, G.mk[c.yi].good ? C.warmDark : C.coralDark);
    }
    /* the compass while its opening matters: the chord it measures is bold under it, the hinge stands on the side AWAY from the angle at Q (or P), and the opening is read out beside it */
    if (id === "copy" && !S.closed && (st === 3 || st === 4)) {
      var lim = { L: sx + 24, R: sx + sw - 24, T: sy + 20, B: sy + sh - 24 }, Bp = plSp(G.B), Cq = plSp(G.C), P0 = st === 3 ? Bp : plSp(G.Z), Q0 = st === 3 ? Cq : plSp(G.mk[0].p);
      var hg = hingeFor(P0, Q0, st === 3 ? Qp : Pp, lim), bct = tr("bcLen", { c: fmt(G.ch, 1) });
      if (st === 3) gline(cg, P0, Q0, C.purple, 10).setAttribute("opacity", 0.9); else gline(cg, P0, Q0, C.purple, 5, "3 9");
      var Hh = compassDraw(cg, P0, Q0, { leg: hg.leg, hgt: hg.hgt, up: hg.up }), cw2 = (measure(bct, T.micro) + 34) / 2, cp2 = chipSpotFor(Hh, hg.up, cw2, lim);
      chip(cg, cp2[0], cp2[1], bct, { size: "micro", stroke: C.purple });
    }
    /* where to tap next */
    if (id === "copy" && !S.closed) {
      if (st === 0) plRing(cg, Qp); else if (st === 1) plRing(cg, Pp);
      else if (st === 2) { if (!c.ch1 || c.ch1 === "C") plRing(cg, plSp(G.B)); if (!c.ch1 || c.ch1 === "B") plRing(cg, plSp(G.C)); }
      else if (st === 3) plRing(cg, plSp(G.Z));
      else if (st === 4) G.mk.forEach(function (m) { plRing(cg, plSp(m.p)); });
    }
    /* the gap meter (top corners) and the round-5 verdict (bottom) */
    if (gp) {
      var fl2 = gp.eq ? { fill: C.goodPale, stroke: C.good, ink: C.goodDark } : { fill: C.warmPale, stroke: C.coralDark, ink: C.coralDark };
      var tl = tr("gapL", { v: fmt(gp.gL, 1) }), trr = tr("gapR", { v: fmt(gp.gR, 1) });
      chip(g, sx + 16 + (measure(tl, T.micro) + 34) / 2, sy + 34, tl, { size: "micro", fill: fl2.fill, stroke: fl2.stroke, ink: fl2.ink });
      chip(g, sx + sw - 16 - (measure(trr, T.micro) + 34) / 2, sy + 34, trr, { size: "micro", fill: fl2.fill, stroke: fl2.stroke, ink: fl2.ink });
      if (r.pre != null && G.same) {   /* the verdict sits on the bottom edge, to the left of Q (and clear of the letter l); l now runs near that edge */
        var lsT = tr("lblSame"), lsW = measure(lsT, T.micro) + 34, lsX = Qp ? Qp[0] - 70 - lsW / 2 : PLM.cx;
        chip(g, clampN(lsX, sx + 130 + lsW / 2, sx + sw - lsW / 2 - 20), sy + sh - 34, lsT, { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
      }
    }
    /* the control panel */
    if (panel) {
      var done = [c.rA != null, c.rX != null, c.chord, c.yi >= 0], cur = id === "trans" ? -1 : done.indexOf(false), off = id === "trans";
      plRows(g, px, 54, ["sc1", "sc2", "sc3", "sc4"], done, cur);
      txt(g, tr("radiusW"), px, 246, { size: "micro", weight: REG, fill: C.inkSoft });
      var lock = S.closed || off || c.rX != null, rmin = G.Q ? plRMin(G.th) : 1;
      stepper(g, "rad", px, 254, 330, 104, cmS(w.r), function () { plStep(-0.5); }, function () { plStep(0.5); }, { off: lock, minusOff: w.r <= rmin, plusOff: w.r >= PLRMAX });
      bbtn(g, "undo", "Undo", px, 372, 160, 104, tr("undo"), plUndo, { kind: "ghost", size: "prompt", disabled: S.closed || off || !w.hist.length });
      bbtn(g, "reset", "Reset", px + 170, 372, 160, 104, tr("reset"), plReset, { kind: "ghost", size: "prompt", disabled: S.closed || off || (!w.hist.length && c.rA == null) });
    }
  },
  geo: function () {
    var r = roundOf(), w = S.w, G = plG(r, w), b = G.b, o = { k: PLK, P: plSp([0, 0]), L0: plSp(b.L0), t: b.t, zone: plZone(r), s0: r.s0, tapL: plSp(addP(b.L0, mulP(b.t, r.s0))), sQ: w.sQ, r: w.r };
    if (G.Q) { o.Q = plSp(G.Q); o.th = G.th; }
    if (G.B) { o.B = plSp(G.B); o.C = plSp(G.C); }
    if (G.Z) { o.Z = plSp(G.Z); o.marks = (G.mk || []).map(function (m) { return { p: plSp(m.p), good: m.good }; }); }
    if (G.gap) { o.gL = G.gap.gL; o.gR = G.gap.gR; o.eq = G.gap.eq; o.phi = G.phi; }
    return o;
  },
  pillKeys: { sayTr: 0, sayTr2: 0, sayA: 0, sayX: { r: 3.5 }, sayB: 0, sayC: 0, sayZ: 0, sayY: 0, sayYw: 0, sayDone: 0, sayDoneW: 0, sayPick: 0,
    mOffL: 0, mFlat: 0, mSteep: 0, mSteeper: 0, mTr: { v: 118.8 }, mTapQ: 0, mTapP: 0, mTapBC: 0, mOther: 0, mTapZ: 0, mTapMark: 0, mTiny: 0, mArcQ: 0, mArcP: 0, mArcPdiff: { x: 3.5, y: 2.5 }, mChord: { c: 5.1 }, mCut: 0, mLine: { v: 118.8 },
    rTr: 0, rPar: { a: 5.5, b: 5.5 }, rWrong: { a: 17.3, b: 14.8 }, rPick: 0, missRad: { a: 17.3, b: 14.8 }, missSide: { a: 17.3, b: 14.8 }, missRad4: 0, missPar: 0, missPick: 0, ansCopy: 0, ansWrong: 0, ansPick: 0,
    hTr1: 0, hTr2: 0, hTr3: 0, hO: 0, hS: 0, hSp: 0, hSp0: { r: 3.5 }, hW1: 0, hW2: 0, hW3: 0, hCr1: 0, hCr2: 0, hGp1: 0, hGp2: 0, hMt1: 0, hMt2: 0, hMw1: 0, hMw2: 0, hLd1: 0, hLd2: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "parallel_line_builder" });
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
