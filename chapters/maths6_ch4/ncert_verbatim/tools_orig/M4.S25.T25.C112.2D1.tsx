// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch4_viral_newtools/class6_ch4_honest_graph_checker.html ("Honest Graph Checker", M4.S25.T25.C112.2D1; the HTML's own id was class6_ch4_honest_graph_checker).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S25.T25.C112.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Honest Graph Checker board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Honest Graph Checker"></svg>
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
/* Honest Graph Checker · M4.S25.T25.C112.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 4 Data Handling and Presentation.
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
var TOOL_ID = "M4.S25.T25.C112.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "ch4:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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


/* ---------------------------------------------------------------- constructions kit (shared by all eight ch 4 tools)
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
// TITLE: Honest Graph Checker
// KEY: honest_graph_checker
// PICS: hero_honest

/* NCERT Ganita Prakash Grade 6 ch 4 "Data Handling and Presentation", Pretty Pictures and Honest Graphs. Slot M4.S25.T25.C112.2D1, plan v84.
   Learning object: a fact-checker's desk. The table of seven tallest mountains sits beside a plain equal-width column graph and a triangle picture
   (taller triangles are also WIDER). The child measures with a ruler line (slide it, or tap a shape: height in m and width in cm are computed from
   the data), calls the picture honest or misleading (honest before measuring brings the ruler up and asks for a measurement), runs the doubling
   check on Everest and Elbrus (type 5642 x 2), chooses vertical or horizontal bars (the preview turns), and subtracts Denali - Kilimanjaro = 299. */
Object.assign(STR, {
  title: ["Honest Graph Checker", "सही आलेख जाँचक", "સાચા આલેખની તપાસ"],
  blurb: ["Measure each picture. Is it honest?", "हर चित्र को नापो। क्या वह सही है?", "દરેક ચિત્ર માપો. શું તે સાચું છે?"],
  finishTitle: ["Six graph checks made", "छह आलेख जाँचे", "છ આલેખ તપાસ્યા"],
  nm0: ["Everest", "एवरेस्ट", "એવરેસ્ટ"], nm1: ["Aconcagua", "अकोंकागुआ", "એકોન્કાગુઆ"], nm2: ["Denali", "देनाली", "ડેનાલી"], nm3: ["Kilimanjaro", "किलिमंजारो", "કિલિમંજારો"],
  nm4: ["Elbrus", "एल्ब्रुस", "એલ્બ્રુસ"], nm5: ["Vinson Massif", "विन्सन मैसिफ़", "વિન્સન મેસિફ"], nm6: ["Kosciuszko", "कोसिउस्को", "કોસિયુસ્કો"],
  rv0: ["Nile", "नील", "નાઇલ"], rv1: ["Amazon", "अमेज़न", "એમેઝોન"], rv2: ["Yangtze", "यांग्त्से", "યાંગ્ત્સે"],
  mtn: ["Mountain", "पर्वत", "પર્વત"], tHeightM: ["Height (m)", "ऊँचाई (मी)", "ઊંચાઈ (મી)"], mW: ["m", "मी", "મી"], kmW: ["km", "किमी", "કિમી"],
  tPickTall: ["Which mountain is the tallest?", "सबसे ऊँचा पर्वत कौन-सा है?", "સૌથી ઊંચો પર્વત કયો છે?"],
  tVerdict: ["Measure 2 triangles. Is the picture honest?", "2 त्रिकोण नापो। क्या चित्र सही है?", "2 ત્રિકોણ માપો. શું ચિત્ર સાચું છે?"],
  tWider: ["Do taller triangles also get wider?", "क्या ऊँचे त्रिकोण चौड़े भी होते हैं?", "શું ઊંચા ત્રિકોણ પહોળા પણ હોય છે?"],
  tCalc: ["Everest looks twice Elbrus. Type {v} × 2.", "एवरेस्ट एल्ब्रुस का दुगुना दिखता है। {v} × 2 लिखो।", "એવરેસ્ટ એલ્બ્રુસથી બમણો લાગે છે. {v} × 2 લખો."],
  tTwice: ["Is Everest twice as tall as Elbrus?", "क्या एवरेस्ट एल्ब्रुस से दुगुना ऊँचा है?", "શું એવરેસ્ટ એલ્બ્રુસથી બમણો ઊંચો છે?"],
  tDirH: ["Heights of the tallest persons in each class. Which bars?", "हर कक्षा के सबसे लंबे व्यक्ति की ऊँचाई। कौन-से दंड?", "દરેક વર્ગની સૌથી ઊંચી વ્યક્તિની ઊંચાઈ. કયા સ્તંભ?"],
  tDirL: ["Lengths of the longest rivers. Which bars?", "सबसे लंबी नदियों की लंबाइयाँ। कौन-से दंड?", "સૌથી લાંબી નદીઓની લંબાઈ. કયા સ્તંભ?"],
  tDiff: ["How much taller is Denali? Type the difference.", "देनाली कितना ज़्यादा ऊँचा है? अंतर लिखो।", "ડેનાલી કેટલો વધુ ઊંચો છે? તફાવત લખો."],
  sayVerdict: ["Measure two triangles, then decide.", "दो त्रिकोण नापो, फिर तय करो।", "બે ત્રિકોણ માપો, પછી નક્કી કરો."],
  sayPick: ["Look at the picture. Pick an answer.", "चित्र देखो। उत्तर चुनो।", "ચિત્ર જુઓ. જવાબ પસંદ કરો."],
  sayCalc: ["Type it with the keys.", "कुंजियों से लिखो।", "કી વડે લખો."],
  sayDir: ["Choose a direction. The picture turns.", "दिशा चुनो। चित्र घूमेगा।", "દિશા પસંદ કરો. ચિત્ર ફરશે."],
  sayDiff: ["Subtract the two heights.", "दोनों ऊँचाइयाँ घटाओ।", "બંને ઊંચાઈ બાદ કરો."],
  mMeas: ["{n}: {v} m tall, {w} cm wide.", "{n}: {v} मी ऊँचा, {w} सेमी चौड़ा।", "{n}: {v} મી ઊંચો, {w} સેમી પહોળો."],
  mTapOff: ["Tap a bar or slide the line.", "दंड दबाओ या रेखा खिसकाओ।", "સ્તંભ ટેપ કરો અથવા રેખા સરકાવો."],
  mMeasureFirst: ["Measure first! Tap two triangles.", "पहले नापो! दो त्रिकोण दबाओ।", "પહેલાં માપો! બે ત્રિકોણ ટેપ કરો."],
  mVerdSel: ["Now press Check.", "अब जाँचें दबाओ।", "હવે તપાસો દબાવો."],
  mTypeFirst: ["Type a number first.", "पहले संख्या लिखो।", "પહેલાં સંખ્યા લખો."],
  mDirFirst: ["Choose a direction first.", "पहले दिशा चुनो।", "પહેલાં દિશા પસંદ કરો."],
  mStack: ["Elbrus stacked twice.", "एल्ब्रुस दो बार रखा।", "એલ્બ્રુસ બે વાર મૂક્યો."],
  rTall: ["Yes! Everest, 8848 m, is the tallest.", "सही! एवरेस्ट, 8848 मी, सबसे ऊँचा है।", "સાચું! એવરેસ્ટ, 8848 મી, સૌથી ઊંચો છે."],
  missTall: ["Compare the bar tops again.", "दंडों के सिरे फिर देखो।", "સ્તંભના છેડા ફરી જુઓ."],
  ansTall: ["Everest has the tallest bar: 8848 m.", "सबसे ऊँचा दंड एवरेस्ट का है: 8848 मी।", "સૌથી ઊંચો સ્તંભ એવરેસ્ટનો: 8848 મી."],
  rVerd: ["Right! The widths grow with height.", "सही! चौड़ाई ऊँचाई के साथ बढ़ती है।", "સાચું! પહોળાઈ ઊંચાઈ સાથે વધે છે."],
  missVerd: ["Check the widths. Are they equal?", "चौड़ाइयाँ देखो। क्या बराबर हैं?", "પહોળાઈ જુઓ. શું સરખી છે?"],
  ansVerd: ["Misleading: the table gives heights only.", "भ्रामक: तालिका सिर्फ़ ऊँचाई देती है।", "ભ્રામક: કોષ્ટક ફક્ત ઊંચાઈ આપે છે."],
  rWider: ["Yes! Taller triangles are wider too.", "हाँ! ऊँचे त्रिकोण चौड़े भी हैं।", "હા! ઊંચા ત્રિકોણ પહોળા પણ છે."],
  missWider: ["Compare the widths you measured.", "नापी हुई चौड़ाइयाँ मिलाओ।", "માપેલી પહોળાઈ સરખાવો."],
  ansWider: ["Taller triangles are wider: see the widths.", "ऊँचे त्रिकोण चौड़े हैं: चौड़ाइयाँ देखो।", "ઊંચા ત્રિકોણ પહોળા છે: પહોળાઈ જુઓ."],
  rCalc: ["Yes! {a} × 2 = {b}.", "सही! {a} × 2 = {b}।", "સાચું! {a} × 2 = {b}."],
  missCalc: ["{x} is not double {a}. Try again.", "{x} दुगुना नहीं है। फिर कोशिश करो।", "{x}, {a} નો બમણો નથી. ફરી પ્રયત્ન કરો."],
  ansCalc: ["{a} × 2 = {b}. See the stack.", "{a} × 2 = {b}। ढेर देखो।", "{a} × 2 = {b}. ઢગલો જુઓ."],
  rTwice: ["No! {b} is more than {c}.", "नहीं! {b}, {c} से ज़्यादा है।", "ના! {b}, {c} થી વધારે છે."],
  missTwice: ["Compare the stack with the Everest bar.", "ढेर की तुलना एवरेस्ट के दंड से करो।", "ઢગલાને એવરેસ્ટના સ્તંભ સાથે સરખાવો."],
  ansTwice: ["No: {c} is less than {b}.", "नहीं: {c}, {b} से कम है।", "ના: {c}, {b} થી ઓછો છે."],
  rDirV: ["Yes! Heights go upward: vertical bars.", "सही! ऊँचाई ऊपर जाती है: खड़े दंड।", "સાચું! ઊંચાઈ ઉપર જાય: ઊભા સ્તંભ."],
  rDirL: ["Yes! Lengths lie along the ground.", "सही! लंबाई ज़मीन पर लेटी होती है।", "સાચું! લંબાઈ જમીન પર પડેલી હોય."],
  missDir: ["Does it go up, or lie along the ground?", "यह ऊपर जाता है या ज़मीन पर लेटता है?", "તે ઉપર જાય કે જમીન પર પડે?"],
  ansDirV: ["Heights go upward: vertical bars.", "ऊँचाई ऊपर जाती है: खड़े दंड।", "ઊંચાઈ ઉપર જાય: ઊભા સ્તંભ."],
  ansDirL: ["Lengths lie flat: horizontal bars.", "लंबाई लेटी होती है: आड़े दंड।", "લંબાઈ પડેલી હોય: આડા સ્તંભ."],
  noteV: ["Heights go upward, so we draw vertical bars. Horizontal bars could also be drawn.", "ऊँचाई ऊपर की ओर जाती है, इसलिए खड़े दंड बनाते हैं। आड़े दंड भी बनाए जा सकते हैं।", "ઊંચાઈ ઉપર જાય છે, તેથી ઊભા સ્તંભ દોરીએ. આડા સ્તંભ પણ દોરી શકાય."],
  noteL: ["Lengths lie along the ground, so we draw horizontal bars. Vertical bars could also be drawn.", "लंबाई ज़मीन पर लेटी होती है, इसलिए आड़े दंड बनाते हैं। खड़े दंड भी बनाए जा सकते हैं।", "લંબાઈ જમીન પર પડેલી હોય છે, તેથી આડા સ્તંભ દોરીએ. ઊભા સ્તંભ પણ દોરી શકાય."],
  rDiff: ["Yes! Denali is {d} m taller.", "सही! देनाली {d} मी ज़्यादा ऊँचा है।", "સાચું! ડેનાલી {d} મી વધુ ઊંચો છે."],
  missDiff: ["{x} is not the difference. Try again.", "{x} अंतर नहीं है। फिर कोशिश करो।", "{x} તફાવત નથી. ફરી પ્રયત્ન કરો."],
  ansDiff: ["{a} − {b} = {d}. Denali is taller.", "{a} − {b} = {d}। देनाली ज़्यादा ऊँचा है।", "{a} − {b} = {d}. ડેનાલી વધુ ઊંચો છે."],
  hT1: ["Which number in the table is biggest?", "तालिका में सबसे बड़ी संख्या कौन-सी है?", "કોષ્ટકમાં સૌથી મોટી સંખ્યા કઈ છે?"],
  hT2: ["Find the tallest bar on the graph.", "आलेख में सबसे ऊँचा दंड ढूँढो।", "આલેખમાં સૌથી ઊંચો સ્તંભ શોધો."],
  hT3: ["Match its number to the table.", "उसकी संख्या तालिका से मिलाओ।", "તેની સંખ્યા કોષ્ટક સાથે મેળવો."],
  hV1: ["The table gives heights only.", "तालिका सिर्फ़ ऊँचाई देती है।", "કોષ્ટક ફક્ત ઊંચાઈ આપે છે."],
  hV2: ["Measure two triangles with the ruler.", "पटरी से दो त्रिकोण नापो।", "પટ્ટીથી બે ત્રિકોણ માપો."],
  hV3: ["Compare a tall and a short triangle.", "एक ऊँचे और एक छोटे त्रिकोण की तुलना करो।", "એક ઊંચા અને એક નાના ત્રિકોણને સરખાવો."],
  hW1: ["Look at the widths you measured.", "नापी हुई चौड़ाइयाँ देखो।", "માપેલી પહોળાઈ જુઓ."],
  hW2: ["Is the tall triangle wider than the short?", "क्या ऊँचा त्रिकोण छोटे से चौड़ा है?", "શું ઊંચો ત્રિકોણ નાના કરતાં પહોળો છે?"],
  hW3: ["Tap a few triangles and compare cm.", "कुछ त्रिकोण दबाओ, सेमी की तुलना करो।", "થોડા ત્રિકોણ ટેપ કરો, સેમી સરખાવો."],
  hC1: ["Double the smaller value. Compare.", "छोटे मान को दुगुना करो। तुलना करो।", "નાના મૂલ્યને બમણું કરો. સરખાવો."],
  hC2: ["Press ×2 to stack Elbrus twice.", "×2 दबाओ: एल्ब्रुस दो बार रखा जाएगा।", "×2 દબાવો: એલ્બ્રુસ બે વાર મુકાશે."],
  hC3: ["Type {v} × 2 with the keys.", "कुंजियों से {v} × 2 लिखो।", "કી વડે {v} × 2 લખો."],
  hD1: ["Is the stack taller than Everest?", "क्या ढेर एवरेस्ट से ऊँचा है?", "શું ઢગલો એવરેસ્ટ કરતાં ઊંચો છે?"],
  hD2: ["Compare 8848 with the doubled height.", "8848 की तुलना दुगुनी ऊँचाई से करो।", "8848 ને બમણી ઊંચાઈ સાથે સરખાવો."],
  hD3: ["Twice means exactly {c}. Is that 8848?", "दुगुना यानी ठीक {c}। क्या वह 8848 है?", "બમણું એટલે બરાબર {c}. શું તે 8848 છે?"],
  hI1: ["Does this go up, or lie on the ground?", "यह ऊपर जाता है या ज़मीन पर लेटता है?", "તે ઉપર જાય કે જમીન પર પડે?"],
  hI2: ["Press each button. Watch the picture.", "हर बटन दबाओ। चित्र को देखो।", "દરેક બટન દબાવો. ચિત્ર જુઓ."],
  hI3: ["Heights go up. Lengths lie flat.", "ऊँचाई ऊपर जाती है। लंबाई लेटी होती है।", "ઊંચાઈ ઉપર જાય. લંબાઈ પડેલી હોય."],
  hF1: ["The bars look almost equal.", "दंड लगभग बराबर दिखते हैं।", "સ્તંભ લગભગ સરખા લાગે છે."],
  hF2: ["Take the smaller height from the larger.", "बड़ी ऊँचाई में से छोटी घटाओ।", "મોટી ઊંચાઈમાંથી નાની બાદ કરો."],
  hF3: ["Work out {a} − {b}.", "{a} − {b} निकालो।", "{a} − {b} શોધો."],
  w1a: ["Table: Everest is 8848 m.", "तालिका: एवरेस्ट 8848 मी है।", "કોષ્ટક: એવરેસ્ટ 8848 મી છે."],
  w1b: ["Graph: its bar is the tallest.", "आलेख: उसका दंड सबसे ऊँचा है।", "આલેખ: તેનો સ્તંભ સૌથી ઊંચો છે."],
  w1c: ["Check: 8848 is the biggest number.", "जाँच: 8848 सबसे बड़ी संख्या है।", "તપાસ: 8848 સૌથી મોટી સંખ્યા છે."],
  w2a: ["Table: heights only, no widths.", "तालिका: सिर्फ़ ऊँचाई, चौड़ाई नहीं।", "કોષ્ટક: ફક્ત ઊંચાઈ, પહોળાઈ નહીં."],
  w2b: ["Picture: taller triangles are wider.", "चित्र: ऊँचे त्रिकोण चौड़े हैं।", "ચિત્ર: ઊંચા ત્રિકોણ પહોળા છે."],
  w2c: ["Check: the picture says more than the table.", "जाँच: चित्र तालिका से ज़्यादा कहता है।", "તપાસ: ચિત્ર કોષ્ટક કરતાં વધુ કહે છે."],
  w3a: ["Table: Everest 8848 m, Elbrus 5642 m.", "तालिका: एवरेस्ट 8848 मी, एल्ब्रुस 5642 मी।", "કોષ્ટક: એવરેસ્ટ 8848 મી, એલ્બ્રુસ 5642 મી."],
  w3b: ["Picture: Everest looks twice Elbrus.", "चित्र: एवरेस्ट एल्ब्रुस का दुगुना दिखता है।", "ચિત્ર: એવરેસ્ટ એલ્બ્રુસથી બમણો લાગે છે."],
  w3c: ["Check: 5642 × 2 = 11284, more than 8848.", "जाँच: 5642 × 2 = 11284, यह 8848 से ज़्यादा है।", "તપાસ: 5642 × 2 = 11284, જે 8848 થી વધુ છે."],
  w4a: ["Heights go upward.", "ऊँचाई ऊपर की ओर जाती है।", "ઊંચાઈ ઉપર તરફ જાય છે."],
  w4b: ["So we draw vertical bars.", "इसलिए खड़े दंड बनाते हैं।", "તેથી ઊભા સ્તંભ દોરીએ છીએ."],
  w5a: ["Lengths lie along the ground.", "लंबाई ज़मीन पर लेटी होती है।", "લંબાઈ જમીન પર પડેલી હોય છે."],
  w5b: ["So we draw horizontal bars.", "इसलिए आड़े दंड बनाते हैं।", "તેથી આડા સ્તંભ દોરીએ છીએ."],
  w45c: ["The other direction could also be drawn.", "दूसरी दिशा में भी बनाया जा सकता है।", "બીજી દિશામાં પણ દોરી શકાય."],
  w6a: ["Table: Denali 6194 m, Kilimanjaro 5895 m.", "तालिका: देनाली 6194 मी, किलिमंजारो 5895 मी।", "કોષ્ટક: ડેનાલી 6194 મી, કિલિમંજારો 5895 મી."],
  w6b: ["Picture: the bars look almost equal.", "चित्र: दंड लगभग बराबर दिखते हैं।", "ચિત્ર: સ્તંભ લગભગ સરખા લાગે છે."],
  w6c: ["Check: 6194 − 5895 = 299 m.", "जाँच: 6194 − 5895 = 299 मी।", "તપાસ: 6194 − 5895 = 299 મી."],
  pHeight: ["Height {v} m", "ऊँचाई {v} मी", "ઊંચાઈ {v} મી"], pWidth: ["Width {v} cm", "चौड़ाई {v} सेमी", "પહોળાઈ {v} સેમી"],
  pCount: ["Measured {n} of {m}", "नापे: {m} में से {n}", "માપ્યા: {m} માંથી {n}"],
  bHonest: ["Honest", "सही", "સાચો"], bMislead: ["Misleading", "भ्रामक", "ભ્રામક"], bVert: ["Vertical bars", "खड़े दंड", "ઊભા સ્તંભ"], bHorz: ["Horizontal bars", "आड़े दंड", "આડા સ્તંભ"],
  capTri: ["Triangle picture", "त्रिकोण वाला चित्र", "ત્રિકોણવાળું ચિત્ર"], capBars: ["Equal-width bars", "बराबर चौड़े दंड", "સરખા પહોળા સ્તંભ"],
  capCls: ["Heights in cm", "ऊँचाई (सेमी)", "ઊંચાઈ (સેમી)"], capRiv: ["Lengths in km", "लंबाई (किमी)", "લંબાઈ (કિમી)"],
  stackW: ["Elbrus × 2", "एल्ब्रुस × 2", "એલ્બ્રુસ × 2"], dblKey: ["×2", "×2", "×2"], clrKey: ["C", "C", "C"]
});

var MT = [8848, 6962, 6194, 5895, 5642, 4892, 2228];          /* the table: Everest, Aconcagua, Denali, Kilimanjaro, Elbrus, Vinson Massif, Kosciuszko (m) */
var HDATA = { cls: { names: ["6A", "6B", "6C", "6D"], vals: [152, 148, 155, 150], cap: "capCls", unit: "cm" },
              riv: { names: ["rv0", "rv1", "rv2"], vals: [6650, 6400, 6300], cap: "capRiv", unit: "kmW" } };
var RR = [
  { steps: ["pick"], pic: "bar", pick: ["tPickTall", 1, ["nm2", "nm0", "nm1"]], w: ["w1a", "w1b", "w1c"] },
  { steps: ["verdict", "pick"], pic: "tri", need: 2, pick: ["tWider", 0, ["yes", "no"]], w: ["w2a", "w2b", "w2c"] },
  { steps: ["calc", "pick"], pick: ["tTwice", 1, ["yes", "no"]], w: ["w3a", "w3b", "w3c"] },
  { steps: ["dir"], data: "cls", ans: 0, w: ["w4a", "w4b", "w45c"] },
  { steps: ["dir"], data: "riv", ans: 1, w: ["w5a", "w5b", "w45c"] },
  { steps: ["diff"], w: ["w6a", "w6b", "w6c"] }
];
var HG = { on: false, base: 0, ppm: 0, gy: 0, pitch: 0, x0: 0, x1: 0, hx: 0 };   /* geometry of the picture on screen, for the pointer */
var TOL = 10;                                                                     /* snap distance in board units */

function hgTriW(i) { return 0.8 + 1.1 * MT[i] / 8848; }                          /* picture width in cm: the taller, the wider */
function hgW(pic, i) { return pic === "tri" ? hgTriW(i) : 1.2; }                  /* bars are 1.2 cm wide, all alike */
function hgNm(i) { return tr("nm" + i); }
function hgCx(L, i) { return L.x0 + L.pitch * (i + 0.5); }
function hgPicOf(r) { return r.pic || "bar"; }

/* ---- the ruler line and the taps ---- */
function hgMark(w, i) {
  if (w.meas.indexOf(i) < 0) w.meas.push(i);
  w.sel = i; w.ym = MT[i];
  sfx.pop(); say(tr("mMeas", { n: hgNm(i), v: MT[i], w: fmt(hgW(hgPicOf(roundOf()), i), 1) }), "info");
}
function hgSetLine(w, y) {   /* y = board y of the ruler edge; snap to a shape top that is within TOL */
  var m = clampN((HG.base - y) / HG.ppm, 0, 9400), i, best = -1, bd = 1e9;
  for (i = 0; i < 7; i++) { var d = Math.abs(HG.base - MT[i] * HG.ppm - y); if (d < bd) { bd = d; best = i; } }
  if (bd <= TOL) { w.ym = MT[best]; w.sel = best; }   /* a shape counts as measured only when the line is LEFT on it (release), not when it slides past */
  else { w.ym = m; w.sel = -1; }
}
function hgTap(x, y) {
  var w = S.w, i, hit = -1;
  for (i = 0; i < 7; i++) if (Math.abs(x - hgCx(HG, i)) <= HG.pitch / 2 && y >= HG.gy - 30 && y <= HG.base + 90) hit = i;
  if (hit < 0) { if (x > HG.x0 && x < HG.x1) softMiss(tr("mTapOff")); return; }
  hgMark(w, hit);
}
function hgPickVerdict(v) {
  var w = S.w, r = roundOf();
  if (w.meas.length < r.need) {   /* honest (or misleading) before measuring: the ruler comes up and a measurement is asked for */
    w.ym = 9200; w.sel = -1; w.callAt = now(); sfx.miss(); say(tr("mMeasureFirst"), "miss"); return;
  }
  w.verdict = v; sfx.tick(); say(tr("mVerdSel"), "info");
}

/* ---- keys ---- */
function hgDigit(d) { var w = S.w; if (w.bad) { w.typed = ""; w.bad = false; } if (w.typed.length < 6) w.typed = w.typed === "0" ? d : w.typed + d; sfx.tick(); }
function hgBack() { var w = S.w; w.bad = false; w.typed = w.typed.slice(0, -1); sfx.tick(); }
function hgKeys(g, bw, by, last) {
  var kg = 8, kw = (bw - 88 - 11 * kg) / 12, keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "back", last];
  keys.forEach(function (key, n) {
    var x = 44 + n * (kw + kg);
    if (key === "back") mkIconBtn(g, "k:back", "delete", x, by, kw, 104, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
      el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
    }, null, hgBack, { kind: "ghost" });
    else if (key === "x2") bbtn(g, "k:x2", "double", x, by, kw, 104, tr("dblKey"), function () { S.w.stack = true; sfx.pop(); say(tr("mStack"), "info"); }, { kind: "warm", size: "xl", sizes: ["xl", "prompt"] });
    else if (key === "clr") bbtn(g, "k:clr", "clear", x, by, kw, 104, tr("clrKey"), function () { S.w.typed = ""; S.w.bad = false; sfx.tick(); }, { kind: "warm", size: "xl", sizes: ["xl", "prompt"] });
    else bbtn(g, "k:" + key, key, x, by, kw, 104, key, function () { hgDigit(key); }, { kind: "ghost", size: "xl" });
  });
}
function hgBox(g, x, y, w, h, s, w0) {   /* the typed-answer box */
  el("rect", { x: x, y: y, width: w, height: h, rx: 18, fill: w0.bad ? "#FBE3DE" : S.closed ? C.goodPale : C.accentPale, stroke: w0.bad ? C.coralDark : S.closed ? C.good : C.accent, "stroke-width": 6 }, g);
  txt(g, s, x + w / 2, y + h / 2 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: w0.bad ? C.coralDark : S.closed ? C.goodDark : C.accentDark, maxw: w - 24, sizes: ["prompt", "label"] });
  if (!s && !S.closed) gline(g, [x + w / 2, y + 14], [x + w / 2, y + h - 14], C.accent, 4);
}

/* ---- the table (it is also the key to the numbers under the shapes) ---- */
function hgTable(g, x, y, tw, w) {
  card(g, x, y, tw, 62 + 7 * 44 + 10, { flat: true, fill: "#fff" });
  txt(g, tr("mtn"), x + 16, y + 44, { size: "micro", weight: REG, fill: C.inkSoft, maxw: tw / 2 - 20 });
  txt(g, tr("tHeightM"), x + tw - 16, y + 44, { size: "micro", weight: REG, fill: C.inkSoft, anchor: "end", maxw: tw / 2 - 20 });
  for (var i = 0; i < 7; i++) {
    var ry = y + 62 + i * 44, isSel = w && w.sel === i, isM = w && w.meas.indexOf(i) >= 0;
    if (isSel) el("rect", { x: x + 6, y: ry, width: tw - 12, height: 44, rx: 12, fill: C.accentPale }, g);
    el("circle", { cx: x + 34, cy: ry + 22, r: 19, fill: isM ? C.goodPale : "#fff", stroke: isM ? C.good : C.ink, "stroke-width": 3 }, g);
    txt(g, String(i + 1), x + 34, ry + 33, { size: "micro", anchor: "middle", fill: C.ink });
    txt(g, hgNm(i), x + 64, ry + 33, { size: "micro", weight: REG, fill: C.ink, maxw: tw - 64 - 16 - 80 });
    txt(g, String(MT[i]), x + tw - 16, ry + 33, { size: "micro", anchor: "end", fill: C.ink });
  }
}

/* ---- the pictures: one plain column graph (equal widths) or one triangle picture, drawn from the table ---- */
function hgLayout(bw, bh, x0, x1) { var base = bh - 107, gy = 70; return { x0: x0, x1: x1, pitch: (x1 - x0) / 7, base: base, gy: gy, ppm: (base - gy) / 8848 }; }
function hgShapes(g, L, pic, w) {
  var i, meas = w ? w.meas : [], sel = w ? w.sel : -1;
  gline(g, [L.x0 - 12, L.base], [L.x1 + 4, L.base], C.ink, 5);
  for (i = 0; i < 7; i++) {
    var cx = hgCx(L, i), top = L.base - MT[i] * L.ppm, ws = hgW(pic, i) / 2 * L.pitch, isSel = i === sel, isM = meas.indexOf(i) >= 0, cy = L.base + 56;
    var fill = isSel ? C.purple : isM ? (pic === "tri" ? C.coral : C.accent) : (pic === "tri" ? C.coralLight : C.accentLight);
    if (pic === "tri") el("path", { d: "M" + (cx - ws / 2).toFixed(1) + " " + L.base + " L" + cx.toFixed(1) + " " + top.toFixed(1) + " L" + (cx + ws / 2).toFixed(1) + " " + L.base + " Z", fill: fill, stroke: "#fff", "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
    else el("rect", { x: cx - ws / 2, y: top, width: ws, height: MT[i] * L.ppm, rx: 3, fill: fill, stroke: "#fff", "stroke-width": 2.5 }, g);
    el("circle", { cx: cx, cy: cy, r: 25, fill: isSel ? C.purple : isM ? C.goodPale : "#fff", stroke: isM && !isSel ? C.good : C.ink, "stroke-width": 3.5 }, g);
    txt(g, String(i + 1), cx, cy + 11, { size: "micro", anchor: "middle", fill: isSel ? "#fff" : C.ink });
  }
}
function hgBrackets(g, L, pic, i) {   /* the measuring marks of the shape the ruler is on: its height at the left, its width under the baseline */
  var cx = hgCx(L, i), ws = hgW(pic, i) / 2 * L.pitch, top = L.base - MT[i] * L.ppm, bx = cx - ws / 2 - 14, by = L.base + 14;
  var d = "M" + (bx - 8) + " " + top + " h16 M" + bx + " " + top + " V" + L.base + " M" + (bx - 8) + " " + L.base + " h16";
  d += " M" + (cx - ws / 2) + " " + (by - 8) + " v16 M" + (cx - ws / 2) + " " + by + " H" + (cx + ws / 2) + " M" + (cx + ws / 2) + " " + (by - 8) + " v16";
  el("path", { d: d, fill: "none", stroke: C.ink, "stroke-width": 4.5, "stroke-linecap": "round", "pointer-events": "none" }, g);
}
function hgRuler(g, L, w) {   /* a flat ruler lying on the graph: its lower edge is the reading line */
  var y = L.base - w.ym * L.ppm, x0 = 56, x1 = L.x1 + 4, d = "", k;
  el("rect", { x: x0, y: y - 28, width: x1 - x0, height: 28, rx: 5, fill: "#BFE3F2", "fill-opacity": 0.78, stroke: "#4E81B6", "stroke-width": 2.5, "pointer-events": "none" }, g);
  for (k = 0; x0 + 20 + k * 18 < x1 - 8; k++) d += "M" + (x0 + 20 + k * 18) + " " + (y - 1) + " v" + (k % 5 === 0 ? -14 : -8) + " ";
  el("path", { d: d, stroke: "#1B3A5A", "stroke-width": 2, fill: "none", "pointer-events": "none" }, g);
  gline(g, [x0, y], [x1, y], C.purple, 5).setAttribute("pointer-events", "none");
}
function hgHandle(g, L, w) {   /* drawn LAST so nothing sits on top of it */
  var y = L.base - w.ym * L.ppm - 14, hg = grp(g, { "data-drag": "ruler" });
  var ring = w.callAt && now() - w.callAt < 3600 ? anim(w.callAt, 3600) : null;
  if (ring) el("circle", { cx: HG.hx, cy: y, r: 40, fill: "none", stroke: C.coral, "stroke-width": 7, class: "np-halo", style: ring, "pointer-events": "none" }, hg);
  el("circle", { cx: HG.hx, cy: y, r: 46, fill: "transparent" }, hg);
  el("circle", { cx: HG.hx, cy: y, r: 25, fill: C.purple, stroke: "#fff", "stroke-width": 4 }, hg);
  el("path", { d: "M" + HG.hx + " " + (y - 15) + " l9 11 h-18 Z M" + HG.hx + " " + (y + 15) + " l9 -11 h-18 Z", fill: "#fff" }, hg);
}

function hgPanel(g, px, pw, r, id, w) {
  var sel = w.sel, hv = sel >= 0 ? MT[sel] : Math.round(w.ym), wv = sel >= 0 ? fmt(hgW(hgPicOf(r), sel), 1) : "–";
  card(g, px, 40, pw, 150, { flat: true, fill: "#fff" });
  txt(g, tr("pHeight", { v: hv }), px + 20, 40 + 46, { size: "label", maxw: pw - 36, sizes: ["label", "micro"] });
  txt(g, tr("pWidth", { v: wv }), px + 20, 40 + 88, { size: "label", maxw: pw - 36, sizes: ["label", "micro"] });
  txt(g, tr("pCount", { n: Math.min(w.meas.length, r.need), m: r.need }), px + 20, 40 + 130, { size: "micro", weight: REG, fill: C.inkSoft, maxw: pw - 36 });
  if (id === "verdict") {
    bbtn(g, "v:honest", "honest", px, 204, pw, 104, tr("bHonest"), function () { hgPickVerdict(0); }, { kind: "ghost", selected: w.verdict === 0, size: "prompt", disabled: S.closed, dim: false });
    bbtn(g, "v:mislead", "misleading", px, 320, pw, 104, tr("bMislead"), function () { hgPickVerdict(1); }, { kind: "ghost", selected: w.verdict === 1, size: "prompt", disabled: S.closed, dim: false });
  }
}

function hgSide(g, bw, bh, r, w) {   /* the triangle picture next to equal-width bars for the SAME table */
  var pw = (bw - 88 - 30) / 2, i, Lt = hgLayout(bw, bh, 44, 44 + pw), Lb = hgLayout(bw, bh, 44 + pw + 30, bw - 44);
  Lt.gy = Lb.gy = 100; Lt.ppm = Lb.ppm = (Lt.base - 100) / 8848;
  HG.on = false;
  hgShapes(g, Lt, "tri", w); hgShapes(g, Lb, "bar", w);
  gline(g, [44 + pw + 15, 60], [44 + pw + 15, bh - 40], C.hair, 3, "3 10");
  txt(g, tr("capTri"), 44 + pw / 2, 66, { size: "label", anchor: "middle", fill: C.brand, maxw: pw - 20, sizes: ["label", "micro"] });
  txt(g, tr("capBars"), 44 + pw + 30 + pw / 2, 66, { size: "label", anchor: "middle", fill: C.goodDark, maxw: pw - 20, sizes: ["label", "micro"] });
}

function hgPicRound(g, bw, bh, r, id, w) {
  var pic = hgPicOf(r), gauge = id === "verdict";
  if (pic === "tri" && (id === "pick" || S.closed)) { hgSide(g, bw, bh, r, w); return; }
  var tw = 372, pw = 296, px = bw - 44 - pw, tx = gauge ? px - 20 - tw : bw - 44 - tw, x0 = gauge ? 130 : 70, L = hgLayout(bw, bh, x0, tx - 24);
  HG.on = gauge && !S.closed; HG.base = L.base; HG.ppm = L.ppm; HG.gy = L.gy; HG.pitch = L.pitch; HG.x0 = L.x0; HG.x1 = L.x1; HG.hx = 84;
  hgTable(g, tx, 40, tw, w);
  hgShapes(g, L, pic, w);
  if (gauge) {
    hgRuler(g, L, w);
    if (w.sel >= 0) hgBrackets(g, L, pic, w.sel);
    hgPanel(g, px, pw, r, id, w);
    hgHandle(g, L, w);
  }
}

/* ---- round 3: the doubling check ---- */
function hgDouble(g, bw, bh, r, id, w) {
  var calc = id === "calc", solved = id === "pick" || S.closed, by = bh - 42 - 104, bottom = calc ? by - 18 : bh - 40, base = bottom - 50, ppm = (base - 90) / 11284;
  var stack = w.stack || !calc, tp = bw > 1200 ? 360 : 290, E = 8848, B = 5642, i, eh = E * ppm, bh1 = B * ppm;
  HG.on = false;
  /* the picture: the two mountains as triangles, drawn at the same height scale */
  var t1 = 44 + tp * 0.27, t2 = 44 + tp * 0.74, cmpx = 60;
  [[t1, 0, E], [t2, 4, B]].forEach(function (q) {
    var ws = hgTriW(q[1]) * cmpx, top = base - q[2] * ppm;
    el("path", { d: "M" + (q[0] - ws / 2).toFixed(1) + " " + base + " L" + q[0].toFixed(1) + " " + top.toFixed(1) + " L" + (q[0] + ws / 2).toFixed(1) + " " + base + " Z", fill: C.coralLight, stroke: "#fff", "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
    txt(g, hgNm(q[1]), q[0], base + 38, { size: "micro", anchor: "middle", fill: C.ink, maxw: tp / 2 - 6 });
  });
  gline(g, [44, base], [44 + tp, base], C.ink, 5);
  gline(g, [44 + tp + 14, 50], [44 + tp + 14, bottom], C.hair, 3, "3 10");
  /* the bars: Everest, and Elbrus once or twice */
  var x1 = 44 + tp + 40, ec = x1 + 70, sc = ec + 190, bwid = 110, stackTop = base - 2 * B * ppm;
  gline(g, [x1 - 10, base], [sc + bwid / 2 + 20, base], C.ink, 5);
  el("rect", { x: ec - bwid / 2, y: base - eh, width: bwid, height: eh, rx: 3, fill: C.accent, stroke: "#fff", "stroke-width": 2.5 }, g);
  txt(g, String(E), ec, base - eh - 14, { size: "micro", anchor: "middle", fill: C.ink });
  txt(g, hgNm(0), ec, base + 38, { size: "micro", anchor: "middle", fill: C.ink, maxw: 180 });
  for (i = 0; i < (stack ? 2 : 1); i++) {
    var sy = base - (i + 1) * bh1;
    el("rect", { x: sc - bwid / 2, y: sy, width: bwid, height: bh1, rx: 3, fill: i ? C.accentLight : C.accent, stroke: "#fff", "stroke-width": 2.5, class: i && w.stack && !solved ? "np-lay" : null }, g);
    txt(g, String(B), sc, sy + bh1 * (i ? 0.72 : 0.5) + 11, { size: "micro", anchor: "middle", fill: "#fff" });
  }
  txt(g, tr(stack ? "stackW" : "nm4"), sc, base + 38, { size: "micro", anchor: "middle", fill: C.ink, maxw: 230 });
  if (stack) {
    gline(g, [ec - bwid / 2 - 8, base - eh], [sc + bwid / 2 + 16, base - eh], C.coral, 4, "4 10");
    txt(g, solved ? String(2 * B) : "?", sc, stackTop - 14, { size: "micro", anchor: "middle", fill: solved ? C.goodDark : C.inkSoft });
  }
  /* the sum */
  var bx = sc + bwid / 2 + 44, bwid2 = 44 + bw - 88 - bx + 0, mid = (calc ? 60 + (by - 18 - 60) / 2 : 60 + (bh - 100) / 2);
  var line = B + " × 2 =";
  if (calc) {
    txt(g, line, bx, mid - 10, { size: "prompt", fill: C.ink, maxw: bwid2 });
    hgBox(g, bx, mid + 8, Math.min(240, bwid2), 76, w.typed, w);
  } else {
    txt(g, line + " " + 2 * B, bx, mid - 30, { size: "prompt", fill: C.goodDark, maxw: bwid2, sizes: ["prompt", "label", "micro"] });
    chip(g, bx + Math.min(bwid2, 280) / 2, mid + 26, E + " < " + 2 * B, { size: "label", minw: Math.min(bwid2, 280), h: 64, fill: C.goodPale, stroke: C.good, ink: C.goodDark });
  }
  if (calc) hgKeys(g, bw, by, "x2");
}

/* ---- rounds 4 and 5: vertical or horizontal bars ---- */
function hgDir(g, bw, bh, r, id, w) {
  var D = HDATA[r.data], n = D.vals.length, pw = 296, px = bw - 44 - pw, cw = px - 20 - 44, vmax = Math.max.apply(null, D.vals), i;
  HG.on = false;
  var t0 = w.t0 == null ? 0 : w.t0, tt = clampN((now() - (w.tAt || 0)) / 450, 0, 1), t = w.dir == null || w.dir < 0 ? t0 : t0 + (w.dir - t0) * ease(tt), moving = tt < 1 && w.dir >= 0, noteY = bh - 40 - 112;
  var yt = 108, yb = noteY - 54, Hh = yb - yt, left = 60, Wp = cw - 40;
  txt(g, tr(D.cap), 60, 66, { size: "label", fill: C.brand, maxw: cw - 40, sizes: ["label", "micro"] });
  /* axes fade between the two layouts */
  gline(g, [left, yb], [left + Wp, yb], C.ink, 5).setAttribute("opacity", 1 - t);
  gline(g, [left + 160, yt - 10], [left + 160, yb], C.ink, 5).setAttribute("opacity", t);
  for (i = 0; i < n; i++) {
    var slotW = Wp / n, bwv = Math.min(120, slotW * 0.5), hv = D.vals[i] / vmax * Hh * 0.92, xv = left + slotW * (i + 0.5) - bwv / 2, yv = yb - hv;
    var slotH = Hh / n, thh = Math.min(64, slotH * 0.6), lh = D.vals[i] / vmax * (Wp - 160 - 150), xh = left + 160, yh = yt + slotH * (i + 0.5) - thh / 2;
    var x = xv + (xh - xv) * t, y = yv + (yh - yv) * t, ww = bwv + (lh - bwv) * t, hh = hv + (thh - hv) * t;
    el("rect", { x: x, y: y, width: Math.max(2, ww), height: Math.max(2, hh), rx: 3, fill: D.unit === "cm" ? C.accentLight : C.accent, stroke: "#fff", "stroke-width": 2.5 }, g);
    if (!moving && (t < 0.001 || t > 0.999)) {
      var nm = D.names[i].indexOf("rv") === 0 ? tr(D.names[i]) : D.names[i];
      if (t < 0.5) { txt(g, String(D.vals[i]), xv + bwv / 2, yv - 12, { size: "micro", anchor: "middle", fill: C.ink }); txt(g, nm, xv + bwv / 2, yb + 38, { size: "micro", anchor: "middle", fill: C.ink, maxw: slotW - 8 }); }
      else { txt(g, String(D.vals[i]) + " " + tr(D.unit === "cm" ? "cm" : "kmW"), xh + lh + 14, yh + thh / 2 + 11, { size: "micro", fill: C.ink }); txt(g, nm, left + 146, yh + thh / 2 + 11, { size: "micro", anchor: "end", fill: C.ink, maxw: 138 }); }
    }
  }
  /* the choice */
  var ok = S.closed ? r.ans : -1;
  bbtn(g, "d:v", "vertical bars", px, 60, pw, 104, tr("bVert"), function () { hgChoose(0); }, { kind: "ghost", selected: w.dir === 0 && ok !== 0, size: "prompt", disabled: S.closed, dim: false, sizes: ["prompt", "label", "micro"] });
  bbtn(g, "d:h", "horizontal bars", px, 176, pw, 104, tr("bHorz"), function () { hgChoose(1); }, { kind: "ghost", selected: w.dir === 1 && ok !== 1, size: "prompt", disabled: S.closed, dim: false, sizes: ["prompt", "label", "micro"] });
  if (S.closed) {   /* the right button turns green, and the note says why */
    var gb = ok === 0 ? 60 : 176;
    bbtn(g, "d:ok", "right direction", px, gb, pw, 104, tr(ok === 0 ? "bVert" : "bHorz"), function () {}, { kind: "good", size: "prompt", disabled: true, dim: false, sizes: ["prompt", "label", "micro"] });
    card(g, 44, noteY, bw - 88, 112, { flat: true, fill: C.goodPale, stroke: C.good });
    wrapTxt(g, tr(r.ans === 0 ? "noteV" : "noteL"), 66, noteY + 40, bw - 88 - 44, { size: "micro", max: 3, lh: 34 });
  }
}
function hgChoose(d) {
  var w = S.w, tt = clampN((now() - (w.tAt || 0)) / 450, 0, 1), t0 = w.t0 == null ? 0 : w.t0, cur = w.dir == null || w.dir < 0 ? t0 : t0 + (w.dir - t0) * ease(tt);
  if (w.dir === d) return;
  w.t0 = cur; w.dir = d; w.tAt = now(); sfx.fold(); tween(520);
}

/* ---- round 6: how much taller is Denali? ---- */
function hgDiff(g, bw, bh, r, id, w) {
  var by = bh - 42 - 104, base = by - 18 - 52, ppm = (base - 84) / 6194, A0 = MT[2], B0 = MT[3], ac = 250, kc = 560, bwid = 120;
  HG.on = false;
  gline(g, [60, base], [kc + 120, base], C.ink, 5);
  el("rect", { x: ac - bwid / 2, y: base - A0 * ppm, width: bwid, height: A0 * ppm, rx: 3, fill: C.accent, stroke: "#fff", "stroke-width": 2.5 }, g);
  el("rect", { x: kc - bwid / 2, y: base - B0 * ppm, width: bwid, height: B0 * ppm, rx: 3, fill: C.accentLight, stroke: "#fff", "stroke-width": 2.5 }, g);
  txt(g, String(A0), ac, base - A0 * ppm + 48, { size: "micro", anchor: "middle", fill: "#fff" });
  txt(g, String(B0), kc, base - B0 * ppm + 48, { size: "micro", anchor: "middle", fill: "#fff" });
  txt(g, hgNm(2), ac, base + 38, { size: "micro", anchor: "middle", fill: C.ink, maxw: 220 });
  txt(g, hgNm(3), kc, base + 38, { size: "micro", anchor: "middle", fill: C.ink, maxw: 250 });
  var yA = base - A0 * ppm, yK = base - B0 * ppm;
  gline(g, [ac + bwid / 2 + 4, yA], [kc + bwid / 2 + 36, yA], C.coral, 4, "4 10");
  el("path", { d: "M" + (kc + bwid / 2 + 24) + " " + yA + " h12 M" + (kc + bwid / 2 + 24) + " " + yK + " h12 M" + (kc + bwid / 2 + 30) + " " + yA + " V" + yK, stroke: C.coralDark, "stroke-width": 4.5, fill: "none", "stroke-linecap": "round" }, g);
  txt(g, S.closed ? (A0 - B0) + " " + tr("mW") : "? " + tr("mW"), kc + bwid / 2 + 56, (yA + yK) / 2 + 11, { size: "label", fill: S.closed ? C.goodDark : C.coralDark, maxw: 200, sizes: ["label", "micro"] });
  var bx = 780, wd = bw - 44 - bx, mid = 60 + (by - 18 - 60) / 2;
  txt(g, A0 + " − " + B0 + " =", bx, mid - 10, { size: "prompt", fill: C.ink, maxw: wd });
  hgBox(g, bx, mid + 8, Math.min(240, wd), 76, w.typed, w);
  hgKeys(g, bw, by, "clr");
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { ym: 0, sel: -1, meas: [], dr: false, callAt: 0, verdict: -1, typed: "", bad: false, stack: false, dir: -1, t0: 0, tAt: 0 }; },
  task: function (r, id) {
    if (id === "verdict") return tr("tVerdict");
    if (id === "calc") return tr("tCalc", { v: MT[4] });
    if (id === "dir") return tr(r.data === "cls" ? "tDirH" : "tDirL");
    if (id === "diff") return tr("tDiff");
    return tr(r.pick[0]);
  },
  say: function (r, id) { return id === "verdict" ? tr("sayVerdict") : id === "calc" ? tr("sayCalc") : id === "dir" ? tr("sayDir") : id === "diff" ? tr("sayDiff") : tr("sayPick"); },
  ready: function (r, id, w) {
    if (id === "verdict") return w.verdict >= 0 && w.meas.length >= r.need;
    if (id === "calc" || id === "diff") return w.typed.length > 0;
    if (id === "dir") return w.dir >= 0;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "verdict") return w.verdict === 1 ? null : { kind: "honest" };
    if (id === "calc") { if (Number(w.typed) === 2 * MT[4]) return null; w.bad = true; return { x: w.typed }; }
    if (id === "diff") { if (Number(w.typed) === MT[2] - MT[3]) return null; w.bad = true; return { x: w.typed }; }
    if (id === "dir") return w.dir === r.ans ? null : { kind: "dir" };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "verdict") { w.verdict = 1; if (w.meas.length < r.need) { w.meas = [0, 4]; } }
    if (id === "calc") { w.typed = String(2 * MT[4]); w.bad = false; w.stack = true; }
    if (id === "diff") { w.typed = String(MT[2] - MT[3]); w.bad = false; }
    if (id === "dir") { w.t0 = w.dir == null || w.dir < 0 ? 0 : w.dir; w.dir = r.ans; w.tAt = now(); }
  },
  pick: function (r) { var p = r.pick; return { opts: p[2].map(function (k) { return tr(k); }), ans: tr(p[2][p[1]]) }; },
  truth: function (r) { var id = r.steps[r.steps.length - 1]; return id === "diff" ? String(MT[2] - MT[3]) : id === "dir" ? tr(r.ans === 0 ? "bVert" : "bHorz") : tr(r.pick[2][r.pick[1]]); },
  msg: function (r, id, kind, j) {
    var right = kind === "right", ans = kind === "ans";
    if (id === "verdict") return right ? tr("rVerd") : ans ? tr("ansVerd") : tr("missVerd");
    if (id === "calc") return right ? tr("rCalc", { a: MT[4], b: 2 * MT[4] }) : ans ? tr("ansCalc", { a: MT[4], b: 2 * MT[4] }) : tr("missCalc", { x: j ? j.x : "", a: MT[4] });
    if (id === "diff") return right ? tr("rDiff", { d: MT[2] - MT[3] }) : ans ? tr("ansDiff", { a: MT[2], b: MT[3], d: MT[2] - MT[3] }) : tr("missDiff", { x: j ? j.x : "" });
    if (id === "dir") return right ? tr(r.ans === 0 ? "rDirV" : "rDirL") : ans ? tr(r.ans === 0 ? "ansDirV" : "ansDirL") : tr("missDir");
    var k = r.pick[0];
    if (k === "tPickTall") return right ? tr("rTall") : ans ? tr("ansTall") : tr("missTall");
    if (k === "tWider") return right ? tr("rWider") : ans ? tr("ansWider") : tr("missWider");
    return right ? tr("rTwice", { b: 2 * MT[4], c: MT[0] }) : ans ? tr("ansTwice", { b: 2 * MT[4], c: MT[0] }) : tr("missTwice");
  },
  hints: function (r, id) {
    if (id === "verdict") return [tr("hV1"), tr("hV2"), tr("hV3")];
    if (id === "calc") return [tr("hC1"), tr("hC2"), tr("hC3", { v: MT[4] })];
    if (id === "dir") return [tr("hI1"), tr("hI2"), tr("hI3")];
    if (id === "diff") return [tr("hF1"), tr("hF2"), tr("hF3", { a: MT[2], b: MT[3] })];
    var k = r.pick[0];
    return k === "tPickTall" ? [tr("hT1"), tr("hT2"), tr("hT3")] : k === "tWider" ? [tr("hW1"), tr("hW2"), tr("hW3")] : [tr("hD1"), tr("hD2"), tr("hD3", { c: 2 * MT[4] })];
  },
  working: function (r) { return r.w.map(function (k) { return tr(k); }); },
  snap: function (r, w, id) { return { picture: hgPicOf(r) === "tri" ? "triangles" : r.data ? "preview" : "bars", measured: w.meas.map(function (i) { return MT[i]; }), rulerM: Math.round(w.ym), typed: w.typed, direction: w.dir === 0 ? "vertical" : w.dir === 1 ? "horizontal" : "none", verdict: w.verdict === 0 ? "honest" : w.verdict === 1 ? "misleading" : "none" }; },
  solve: function (r, id, w) {
    if (id === "verdict") { if (w.meas.length < r.need) w.meas = [0, 4]; w.sel = 4; w.ym = MT[4]; w.verdict = 1; }
    if (id === "calc") { w.typed = String(2 * MT[4]); w.stack = true; w.bad = false; }
    if (id === "diff") { w.typed = String(MT[2] - MT[3]); w.bad = false; }
    if (id === "dir") { w.t0 = r.ans; w.dir = r.ans; w.tAt = 0; }
  },
  wrong: function (r, id, w) {
    if (id === "verdict") { if (w.meas.length < r.need) w.meas = [0, 4]; w.verdict = 0; }
    if (id === "calc") { w.typed = String(2 * MT[4] + 1); w.bad = false; }
    if (id === "diff") { w.typed = String(MT[2] - MT[3] + 10); w.bad = false; }
    if (id === "dir") { w.t0 = 1 - r.ans; w.dir = 1 - r.ans; w.tAt = 0; }
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w;
    if (!HG.on) return;
    if (name === "ruler") {
      if (kind === "down") w.dr = true;
      else if (kind === "move" && w.dr) hgSetLine(w, y + 14);
      else if (kind === "up" || kind === "cancel") { w.dr = false; if (kind === "up" && w.sel >= 0) hgMark(w, w.sel); }
    } else if (kind === "up" && !moved && name === "") hgTap(x, y);
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId();
    if (r.steps[0] === "calc") hgDouble(g, bw, bh, r, id, w);
    else if (r.steps[0] === "dir") hgDir(g, bw, bh, r, id, w);
    else if (id === "diff") hgDiff(g, bw, bh, r, id, w);
    else hgPicRound(g, bw, bh, r, id, w);
  },
  geo: function () {
    var w = S.w, cx = [], i; for (i = 0; i < 7; i++) cx.push(hgCx(HG, i));
    return { on: HG.on, base: HG.base, ppm: HG.ppm, gy: HG.gy, pitch: HG.pitch, cx: cx, tops: MT.map(function (v) { return HG.base - v * HG.ppm; }), hx: HG.hx, hy: HG.base - w.ym * HG.ppm - 14, ym: w.ym, sel: w.sel, meas: w.meas.slice(), typed: w.typed, verdict: w.verdict, dir: w.dir };
  },
  pillKeys: { sayVerdict: 0, sayPick: 0, sayCalc: 0, sayDir: 0, sayDiff: 0, mMeas: { n: "Kilimanjaro", v: 5895, w: 1.9 }, mTapOff: 0, mMeasureFirst: 0, mVerdSel: 0, mTypeFirst: 0, mDirFirst: 0, mStack: 0,
    rTall: 0, missTall: 0, ansTall: 0, rVerd: 0, missVerd: 0, ansVerd: 0, rWider: 0, missWider: 0, ansWider: 0, rCalc: { a: 5642, b: 11284 }, missCalc: { x: 123456, a: 5642 }, ansCalc: { a: 5642, b: 11284 },
    rTwice: { b: 11284, c: 8848 }, missTwice: 0, ansTwice: { b: 11284, c: 8848 }, rDirV: 0, rDirL: 0, missDir: 0, ansDirV: 0, ansDirL: 0, rDiff: { d: 299 }, missDiff: { x: 123456 }, ansDiff: { a: 6194, b: 5895, d: 299 },
    hT1: 0, hT2: 0, hT3: 0, hV1: 0, hV2: 0, hV3: 0, hW1: 0, hW2: 0, hW3: 0, hC1: 0, hC2: 0, hC3: { v: 5642 }, hD1: 0, hD2: 0, hD3: { c: 11284 }, hI1: 0, hI2: 0, hI3: 0, hF1: 0, hF2: 0, hF3: { a: 6194, b: 5895 } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "honest_graph_checker" });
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
