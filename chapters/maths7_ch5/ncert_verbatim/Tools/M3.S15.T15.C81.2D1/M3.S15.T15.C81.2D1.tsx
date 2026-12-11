// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch5_viral_newtools/class7_ch5_corresponding_angle_parallel_test.html ("Corresponding Angle Parallel Test", M3.S15.T15.C81.2D1; the HTML's own id was class7_ch5_corresponding_angle_parallel_test).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S15.T15.C81.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Corresponding Angle Parallel Test board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Corresponding Angle Parallel Test"></svg>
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
/* Corresponding Angle Parallel Test · M3.S15.T15.C81.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 5 Parallel and Intersecting Lines.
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
var TOOL_ID = "M3.S15.T15.C81.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch5:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Corresponding Angle Parallel Test
// KEY: corresponding_angle_parallel_test
// PICS: hero_corresp

/* NCERT Ganita Prakash Grade 7 ch 5 (Parallel and Intersecting Lines): equal corresponding angles are a test for parallel lines.
   Learning object: line l and a transversal t cross at X; Y is on t below X; line m through Y turns on a handle. Two readouts show the
   corresponding angles at X and at Y, a lamp turns green when they are equal (and the arrow marks appear), a tracing-paper copy of the angle
   at X slides down t to Y, and Check extends the lines (parallel never meet, the others meet and the meeting point is marked). */
Object.assign(STR, {
  title: ["Corresponding Angle Parallel Test", "संगत कोण से समानांतर जाँच", "અનુરૂપ ખૂણાથી સમાંતર કસોટી"],
  blurb: ["Turn a line. Match the corner angles. Test parallel.", "एक रेखा घुमाओ। कोने के कोण मिलाओ। समानांतर जाँचो।", "એક રેખા ફેરવો. ખૂણા મેળવો. સમાંતર તપાસો."],
  finishTitle: ["Equal corresponding angles: parallel!", "बराबर संगत कोण: समानांतर!", "સરખા અનુરૂપ ખૂણા: સમાંતર!"],
  /* the task cards */
  tSetX: ["Turn line t until the angle at X is {a}°.", "रेखा t को तब तक घुमाओ जब तक X पर कोण {a}° न हो।", "રેખા t ને ત્યાં સુધી ફેરવો કે X પરનો ખૂણો {a}° થાય."],
  tTurn: ["Turn line m until the angle at Y matches X.", "रेखा m को घुमाओ ताकि Y का कोण X के बराबर हो।", "રેખા m ને ફેરવો કે Y પરનો ખૂણો X જેટલો થાય."],
  tRead: ["Tap a corner at X. Tap the same corner at Y.", "X पर एक कोना दबाओ। Y पर वही कोना दबाओ।", "X પર એક ખૂણો ટેપ કરો. Y પર એ જ ખૂણો ટેપ કરો."],
  tLean: ["Try 3 different transversals. Compare the angles.", "3 अलग तिर्यक रेखाएँ आज़माओ। कोणों की तुलना करो।", "3 અલગ છેદિકા અજમાવો. ખૂણાની સરખામણી કરો."],
  tFill: ["The lines are parallel. One angle is {a}°. Find the other seven.", "रेखाएँ समानांतर हैं। एक कोण {a}° है। बाकी सात ढूँढो।", "રેખાઓ સમાંતર છે. એક ખૂણો {a}° છે. બાકીના સાત શોધો."],
  pOther: ["What is the other angle at each crossing?", "हर कटान पर दूसरा कोण कितना है?", "દરેક છેદન પર બીજો ખૂણો કેટલો છે?"],
  pPar: ["The corresponding angles are {a}° and {b}°. Are the lines parallel?", "संगत कोण {a}° और {b}° हैं। क्या रेखाएँ समानांतर हैं?", "અનુરૂપ ખૂણા {a}° અને {b}° છે. શું રેખાઓ સમાંતર છે?"],
  pLean: ["How far apart were the two angles each time?", "दोनों कोणों में हर बार कितना अंतर था?", "બંને ખૂણામાં દર વખતે કેટલો તફાવત હતો?"],
  pName: ["The two marked {a}° angles are called?", "ये दो चिह्नित {a}° कोण क्या कहलाते हैं?", "આ બે ચિહ્નિત {a}° ખૂણા શું કહેવાય?"],
  /* answer buttons */
  oCorr: ["Corresponding", "संगत", "અનુરૂપ"], oVert: ["Vertically opposite", "शीर्षाभिमुख", "અભિકોણ"], oAlt: ["Alternate", "एकांतर", "એકાંતર"],
  oTen: ["{d}° every time", "हर बार {d}°", "દર વખતે {d}°"], oZero: ["0° once", "एक बार 0°", "એક વાર 0°"], oVary: ["A new size each time", "हर बार नया अंतर", "દર વખતે નવો તફાવત"],
  /* board labels and buttons */
  atX: ["At X", "X पर", "X પર"], atY: ["At Y", "Y पर", "Y પર"], tracing: ["Tracing paper", "ट्रेसिंग पेपर", "ટ્રેસિંગ પેપર"],
  capT: ["Turn t", "t घुमाओ", "t ફેરવો"], capM: ["Turn m", "m घुमाओ", "m ફેરવો"], capCorner: ["This corner is", "यह कोना है", "આ ખૂણો છે"],
  noteIt: ["Note this pair", "जोड़ी दर्ज करो", "જોડ નોંધો"], triesW: ["Pairs noted", "दर्ज जोड़ियाँ", "નોંધેલી જોડ"],
  capNever: ["The lines never meet.", "रेखाएँ कभी नहीं मिलतीं।", "રેખાઓ ક્યારેય મળતી નથી."], capMeet: ["The lines meet here.", "रेखाएँ यहाँ मिलती हैं।", "રેખાઓ અહીં મળે છે."],
  capZoom: ["zoomed out", "छोटा करके", "નાનું કરીને"], cap2nd: ["Second transversal: {a}° and {a}°", "दूसरी तिर्यक रेखा: {a}° और {a}°", "બીજી છેદિકા: {a}° અને {a}°"],
  /* pill: what to do */
  sayX: ["Drag the handle or press + and −.", "हैंडल खींचो या + − दबाओ।", "હેન્ડલ ખેંચો અથવા + − દબાવો."],
  sayM: ["Turn m with the handle. Watch the lamp.", "हैंडल से m घुमाओ। लैंप देखो।", "હેન્ડલથી m ફેરવો. લેમ્પ જુઓ."],
  sayRead: ["Same corner at both crossings.", "दोनों कटानों पर एक ही कोना।", "બંને છેદન પર એ જ ખૂણો."],
  sayLean: ["Turn t. Read both angles each time.", "t घुमाओ। हर बार दोनों कोण पढ़ो।", "t ફેરવો. દર વખતે બંને ખૂણા વાંચો."],
  sayFill: ["Tap a corner, then pick its angle.", "कोना दबाओ, फिर उसका कोण चुनो।", "ખૂણો ટેપ કરો, પછી તેનો માપ પસંદ કરો."],
  sayPick: ["Look at the two numbers. Pick an answer.", "दोनों संख्याएँ देखो। उत्तर चुनो।", "બંને સંખ્યા જુઓ. જવાબ પસંદ કરો."],
  /* pill: events */
  mTrace: ["The copy of X slides down to Y.", "X की प्रति Y तक खिसकती है।", "X ની નકલ Y સુધી સરકે છે."],
  mCorner: ["Corner at {p}: {v}°", "{p} पर कोना: {v}°", "{p} પર ખૂણો: {v}°"],
  mNew: ["Pair {n} of 3 noted.", "जोड़ी {n}/3 दर्ज।", "જોડ {n}/3 નોંધાઈ."],
  mSame: ["Turn t to a new slope first.", "पहले t को नई ढलान दो।", "પહેલાં t ને નવો ઢાળ આપો."],
  mGiven: ["That corner is given.", "यह कोना दिया हुआ है।", "આ ખૂણો આપેલો છે."],
  mPick: ["Pick a corner first.", "पहले कोना चुनो।", "પહેલાં ખૂણો ચૂંટો."],
  typePh: ["Type the angle", "कोण लिखो", "ખૂણો લખો"], setW: ["Set", "रखो", "મૂકો"],
  mLong: ["Only three digits.", "सिर्फ़ तीन अंक।", "ફક્ત ત્રણ અંક."], mType: ["Type a number first.", "पहले संख्या लिखो।", "પહેલાં સંખ્યા લખો."], mSet: ["Corner set to {v}°.", "कोना {v}° रखा।", "ખૂણો {v}° મૂક્યો."],
  mFar: ["Tap near X or near Y.", "X या Y के पास दबाओ।", "X કે Y ની પાસે ટેપ કરો."],
  /* pill: right */
  rSetX: ["Angle at X is {a}°. Now turn m.", "X पर कोण {a}° है। अब m घुमाओ।", "X પર ખૂણો {a}° છે. હવે m ફેરવો."],
  rTurn: ["{a}° and {a}°: equal. Lamp is green!", "{a}° और {a}°: बराबर। लैंप हरा!", "{a}° અને {a}°: સરખા. લેમ્પ લીલો!"],
  rRead: ["Good: the same corner at X and Y.", "बढ़िया: X और Y पर एक ही कोना।", "સરસ: X અને Y પર એ જ ખૂણો."],
  rLean: ["Three tries. Never equal!", "तीन प्रयास। कभी बराबर नहीं!", "ત્રણ પ્રયાસ. ક્યારેય સરખા નહીં!"],
  rFill: ["All seven corners are right!", "सातों कोने सही हैं!", "સાતેય ખૂણા સાચા છે!"],
  rOther: ["Yes! A straight line is 180°: {b}°.", "हाँ! सरल रेखा 180° है: {b}°।", "હા! સીધી રેખા 180° છે: {b}°."],
  rPar: ["{a}° and {b}°: equal. Parallel!", "{a}° और {b}°: बराबर। समानांतर!", "{a}° અને {b}°: સરખા. સમાંતર!"],
  rNot: ["{a}° and {b}°: not equal. Not parallel.", "{a}° और {b}°: बराबर नहीं। समानांतर नहीं।", "{a}° અને {b}°: સરખા નથી. સમાંતર નથી."],
  rLeanP: ["Always {d}° apart: never parallel.", "हर बार {d}° का अंतर: समानांतर नहीं।", "દર વખતે {d}° તફાવત: સમાંતર નહીં."],
  rName: ["Right: corresponding angles!", "सही: संगत कोण!", "સાચું: અનુરૂપ ખૂણા!"],
  /* pill: miss */
  missSetX: ["That is {a}°. Need {b}°. Use + or −.", "यह {a}° है। {b}° चाहिए। + या − दबाओ।", "આ {a}° છે. {b}° જોઈએ. + કે − દબાવો."],
  missTurn: ["Y shows {a}°, X shows {b}°. Keep turning.", "Y {a}° है, X {b}° है। घुमाते रहो।", "Y {a}° છે, X {b}° છે. ફેરવતા રહો."],
  missPairEq: ["Equal, but not the same corner. Wrong pair.", "बराबर हैं, पर एक ही कोना नहीं। गलत जोड़ी।", "સરખા છે, પણ એ જ ખૂણો નથી. ખોટી જોડ."],
  missPair: ["Those are not the same corner.", "ये एक ही कोना नहीं हैं।", "આ એ જ ખૂણો નથી."],
  missFill: ["{n} corners are wrong. Look again.", "{n} कोने गलत हैं। फिर देखो।", "{n} ખૂણા ખોટા છે. ફરી જુઓ."],
  missOther: ["Think of the line: 180° − {a}°.", "रेखा सोचो: 180° − {a}°।", "રેખા વિચારો: 180° − {a}°."],
  missCmp: ["Compare {a}° with {b}° again.", "{a}° और {b}° की फिर तुलना करो।", "{a}° અને {b}° ફરી સરખાવો."],
  missPick: ["Look at the pairs you noted.", "दर्ज जोड़ियों को देखो।", "નોંધેલી જોડ જુઓ."],
  missName: ["Same corner, two crossings. Think again.", "एक कोना, दो कटान। फिर सोचो।", "એક ખૂણો, બે છેદન. ફરી વિચારો."],
  /* pill: the answer shown */
  ansSetX: ["Here is {a}° at X.", "यह X पर {a}° है।", "આ X પર {a}° છે."],
  ansTurn: ["m turned until both read {a}°.", "m घुमाया: दोनों {a}° हैं।", "m ફેરવ્યો: બંને {a}° છે."],
  ansRead: ["The same corner at X and Y is a pair.", "X और Y का एक ही कोना जोड़ी है।", "X અને Y નો એ જ ખૂણો જોડ છે."],
  ansLean: ["Each try differs by {d}°.", "हर प्रयास में {d}° का अंतर है।", "દરેક પ્રયાસમાં {d}° તફાવત છે."],
  ansFill: ["Every angle is {a}° or {b}°.", "हर कोण {a}° या {b}° है।", "દરેક ખૂણો {a}° અથવા {b}° છે."],
  ansOther: ["The other angle is {b}°.", "दूसरा कोण {b}° है।", "બીજો ખૂણો {b}° છે."],
  ansYn: ["The extended lines show the answer.", "बढ़ाई रेखाएँ उत्तर दिखाती हैं।", "લંબાવેલી રેખાઓ જવાબ બતાવે છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints, three rungs: orienting, strategic, specific */
  hCorr1: ["Which angles are corresponding? Same corner.", "कौन से कोण संगत हैं? एक ही कोना।", "કયા ખૂણા અનુરૂપ? એ જ ખૂણો."],
  hEq: ["Equal corresponding angles: parallel lines.", "बराबर संगत कोण: समानांतर रेखाएँ।", "સરખા અનુરૂપ ખૂણા: સમાંતર રેખાઓ."],
  hRead: ["Read both numbers. Compare them.", "दोनों संख्याएँ पढ़ो। तुलना करो।", "બંને સંખ્યા વાંચો. સરખાવો."],
  hSx1: ["Drag the handle at the end of t.", "t के सिरे का हैंडल खींचो।", "t ના છેડાનું હેન્ડલ ખેંચો."],
  hSx2: ["Press + or − to land on {a}° exactly.", "ठीक {a}° के लिए + या − दबाओ।", "બરાબર {a}° માટે + કે − દબાવો."],
  hSx3: ["The number at X is the angle.", "X की संख्या ही कोण है।", "X પરની સંખ્યા એ જ ખૂણો છે."],
  hTn1: ["Turn m. Watch the number at Y.", "m घुमाओ। Y की संख्या देखो।", "m ફેરવો. Y ની સંખ્યા જુઓ."],
  hTn2: ["Slide the copy of angle X down t.", "X के कोण की प्रति t पर खिसकाओ।", "X ના ખૂણાની નકલ t પર સરકાવો."],
  hTn3: ["Turn until the lamp turns green.", "जब तक लैंप हरा न हो घुमाओ।", "લેમ્પ લીલો ન થાય ત્યાં સુધી ફેરવો."],
  hLn1: ["Turn t to a new slope. Read both angles.", "t को नई ढलान दो। दोनों कोण पढ़ो।", "t ને નવો ઢાળ આપો. બંને ખૂણા વાંચો."],
  hLn2: ["Subtract the two numbers each time.", "हर बार दोनों संख्याओं का अंतर निकालो।", "દર વખતે બંને સંખ્યાનો તફાવત કાઢો."],
  hOt1: ["Two angles on a line make 180°.", "रेखा पर दो कोण मिलकर 180° बनाते हैं।", "રેખા પર બે ખૂણા મળી 180° થાય."],
  hOt2: ["The corner beside {a}° is the rest.", "{a}° के बगल का कोना बाकी है।", "{a}° ની બાજુનો ખૂણો બાકીનો છે."],
  hOt3: ["180° minus {a}°.", "180° में से {a}° घटाओ।", "180° માંથી {a}° બાદ કરો."],
  hLp1: ["Look at the pairs you noted.", "दर्ज जोड़ियों को देखो।", "નોંધેલી જોડ જુઓ."],
  hLp2: ["Is any pair equal?", "क्या कोई जोड़ी बराबर है?", "શું કોઈ જોડ સરખી છે?"],
  hLp3: ["Each pair differs by the same amount.", "हर जोड़ी में अंतर एक-सा है।", "દરેક જોડમાં તફાવત એકસરખો છે."],
  hFl1: ["Parallel lines: corresponding angles equal.", "समानांतर रेखाओं के संगत कोण बराबर।", "સમાંતર રેખાઓના અનુરૂપ ખૂણા સરખા."],
  hFl2: ["Angles on a straight line add to 180°.", "सरल रेखा पर कोण जुड़कर 180° होते हैं।", "સીધી રેખા પરના ખૂણા મળી 180° થાય."],
  hFl3: ["Vertically opposite angles are equal.", "शीर्षाभिमुख कोण बराबर होते हैं।", "અભિકોણ સરખા હોય છે."],
  hNm1: ["Look at where the two angles sit.", "देखो दोनों कोण कहाँ हैं।", "બંને ખૂણા ક્યાં છે તે જુઓ."],
  hNm3: ["Same corner at the two crossings.", "दोनों कटानों पर एक ही कोना।", "બંને છેદન પર એ જ ખૂણો."],
  /* the working shown under the hint */
  w1: ["Corresponding angles sit in the same corner at each crossing.", "संगत कोण दोनों कटानों पर एक ही कोने में होते हैं।", "અનુરૂપ ખૂણા બંને છેદન પર એ જ ખૂણામાં હોય છે."],
  w2: ["Equal corresponding angles: the lines are parallel.", "बराबर संगत कोण: रेखाएँ समानांतर हैं।", "સરખા અનુરૂપ ખૂણા: રેખાઓ સમાંતર છે."],
  w3: ["Unequal ones: the lines are not parallel and will meet.", "बराबर नहीं: रेखाएँ समानांतर नहीं हैं और मिलेंगी।", "સરખા નથી: રેખાઓ સમાંતર નથી અને મળશે."],
  w4: ["Parallel lines always give equal corresponding angles.", "समानांतर रेखाओं के संगत कोण हमेशा बराबर होते हैं।", "સમાંતર રેખાઓના અનુરૂપ ખૂણા હંમેશા સરખા હોય છે."]
});

var RR = [
  { kind: "free", steps: ["setx", "turn", "other"], a: 60, al0: 105, ph0: -24, pk: "" },
  { kind: "read", steps: ["read", "pick"], a: 75, ph: 0, pk: "yn" },
  { kind: "read", steps: ["read", "pick"], a: 64, ph: 2, pk: "yn" },
  { kind: "read", steps: ["read", "pick"], a: 110, ph: -40, pk: "yn" },
  { kind: "lean", steps: ["lean", "pick"], a: 70, ph: 10, pk: "lean" },
  { kind: "fill", steps: ["fill", "pick"], a: 65, ph: 0, pk: "name" }
];
var CPG = {}, CP_X = C.coral, CP_Y = C.purple, CP_L = "#2F5D8A", CP_M = "#2B2F3A", CP_T = "#6B7487";
function cpVal(nm, A) { return nm === "UR" || nm === "LL" ? A : 180 - A; }
function cpCorner(nm, lam, al, A) {   /* a corner of a crossing: its first edge (screen degrees), its size, its value */
  if (nm === "UR") return { s0: -al, sz: A };
  if (nm === "LR") return { s0: lam, sz: 180 - A };
  if (nm === "LL") return { s0: 180 - al, sz: A };
  return { s0: lam + 180, sz: 180 - A };
}
function cpCornerAt(lam, A, p, c) {   /* which corner of the crossing c the point p is in */
  var u = nrm360(angOf(c, p) - lam), lr = 180 - A;
  return u < lr ? "LR" : u < lr + A ? "LL" : u < 360 - A ? "UL" : "UR";
}
function cpSector(c, rad, a0, sz) {
  var p0 = polar(c, rad, a0), p1 = polar(c, rad, a0 + sz);
  return "M" + c[0].toFixed(1) + " " + c[1].toFixed(1) + " L" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + rad + " " + rad + " 0 " + (sz > 180 ? 1 : 0) + " 1 " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " Z";
}
function cpWedge(g, c, rad, nm, lam, al, A, o) {
  var cd = cpCorner(nm, lam, al, A);
  el("path", { d: cpSector(c, rad, cd.s0, cd.sz), fill: o.fill, "fill-opacity": o.fo == null ? 0.3 : o.fo, stroke: o.stroke, "stroke-width": o.sw || 4, "stroke-linejoin": "round", "stroke-dasharray": o.dash || null }, g);
  return cd;
}
function cpChipAt(g, c, nm, lam, al, A, rc, text, o) {   /* a value chip on the bisector of a corner */
  var cd = cpCorner(nm, lam, al, A), q = polar(c, rc, cd.s0 + cd.sz / 2);
  chip(g, q[0], q[1], text, { size: "micro", minw: 84, h: 46, fill: o.fill, stroke: o.stroke, ink: o.ink });
}
function cpLab(g, s, p, col) { var t = txt(g, s, p[0], p[1], { size: "label", anchor: "middle", fill: col }); t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); }
function cpChev(g, p, ang, col) {   /* the arrow mark on a line: two chevrons pointing along it */
  var u = [Math.cos(ang * D2R), Math.sin(ang * D2R)], nv = [-u[1], u[0]], k;
  for (k = 0; k < 2; k++) { var c = addP(p, mulP(u, k * 24)); el("path", { d: "M" + (c[0] - u[0] * 14 + nv[0] * 16).toFixed(1) + " " + (c[1] - u[1] * 14 + nv[1] * 16).toFixed(1) + " L" + (c[0] + u[0] * 6).toFixed(1) + " " + (c[1] + u[1] * 6).toFixed(1) + " L" + (c[0] - u[0] * 14 - nv[0] * 16).toFixed(1) + " " + (c[1] - u[1] * 14 - nv[1] * 16).toFixed(1), fill: "none", stroke: col, "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); }
}
function cpLay(bw, bh, id, r) {   /* where the drawing sits on this board; the numbers come from the board size, never constants */
  var pk = isPick(id), kp = id === "other" || id === "fill", px = bw - 40 - (kp ? 664 : 330), sx = 44, sy = 44, right = pk ? bw - 44 : px - 24, sh = bh - 88, fill = r.kind === "fill";
  var LY = { sx: sx, sy: sy, sw: right - sx, sh: sh, px: px, pk: pk, kp: kp, row: !fill, lx: r.kind === "lean" ? 230 : 0 };
  LY.cx0 = sx + LY.lx; LY.cw = LY.sw - LY.lx; LY.mx = LY.cx0 + LY.cw / 2;
  if (fill) { LY.y0 = sy + 105; LY.Hs = clampN(sh - 225, 150, 215); LY.rc = 92; }
  else { LY.y0 = sy + 178; LY.Hs = clampN(sh - 305, 125, 175); LY.rc = 110; }
  LY.top = LY.row ? sy + 62 : sy + 4;
  return LY;
}
function cpGeom(r, w, LY) {   /* every point and every angle, computed from the two numbers al (the angle at X) and ph (how far m leans from l) */
  var al = w.al, ph = w.ph, Hs = LY.Hs, sn = Math.sin(al * D2R), cs = Math.cos(al * D2R), X, Y, d;
  if (r.kind === "lean") { X = [LY.mx, LY.y0]; var s = Hs / (sn + Math.tan(ph * D2R) * cs); Y = [X[0] - s * cs, X[1] + s * sn]; }
  else { X = [r.kind === "free" ? LY.mx + 40 : LY.mx + Hs * cs / sn / 2, LY.y0]; Y = [X[0] - Hs * cs / sn, X[1] + Hs]; }
  d = dist(X, Y);
  var down = [-cs, sn], gm = { X: X, Y: Y, al: al, ph: ph, AX: al, AY: al + ph, d: d, down: down, Lh: r.kind === "lean" ? 170 : 235, C: [LY.mx, (X[1] + Y[1]) / 2] };
  gm.hT = addP(X, mulP(down, d + 85)); gm.hM = addP(Y, mulP([Math.cos(ph * D2R), Math.sin(ph * D2R)], gm.Lh - 20));
  gm.hT = [clampN(gm.hT[0], LY.cx0 + 40, LY.cx0 + LY.cw - 40), Math.min(gm.hT[1], LY.sy + LY.sh - 36)];
  return gm;
}
function cpMeet(gm) { if (gm.ph === 0) return null; return [gm.Y[0] + (gm.X[1] - gm.Y[1]) / Math.tan(gm.ph * D2R), gm.X[1]]; }
function cpScale(gm, LY) { var M = cpMeet(gm); if (!M) return 0.5; return clampN((LY.cw / 2 - 60) / Math.max(1, Math.abs(M[0] - gm.C[0])), 0.07, 1); }
function cpLamp(r, w, id, gm) {
  if (r.kind === "free") return id !== "setx" && gm.AX === gm.AY;
  if (r.kind === "read") return !!(S.closed && w.cx && w.cx === w.cy && gm.AX === gm.AY);
  if (r.kind === "lean") return gm.AX === gm.AY;
  return false;
}
function cpVals(r, w, id, gm) {
  if (r.kind === "read") return { vx: w.cx ? cpVal(w.cx, gm.AX) : null, vy: w.cy ? cpVal(w.cy, gm.AY) : null };
  return { vx: gm.AX, vy: id === "setx" ? null : gm.AY };
}
function cpExt(w) { if (!w.ext) { w.ext = now(); tween(650); } }
function cpFillKeys() { var o = [], k; for (k = 0; k < 4; k++) { o.push("X-" + ["UR", "LR", "LL", "UL"][k]); o.push("Y-" + ["UR", "LR", "LL", "UL"][k]); } return o.filter(function (x) { return x !== "X-UR"; }); }
function cpFillVal(key, a) { var nm = key.split("-")[1]; return nm === "UR" || nm === "LL" ? a : 180 - a; }
function cpBack(g, cx, cy, col) { el("path", { d: "M" + (cx + 18) + " " + cy + " H" + (cx - 14) + " M" + (cx - 14) + " " + cy + " l14 -14 M" + (cx - 14) + " " + cy + " l14 14", fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); }
function cpKeypad(g, x, y, w, setFn) {   /* the number box and keypad: 6 columns, every key 104 units */
  var kw = 104, gp = 8, off = S.closed, y1 = y + 84 + 14, y2 = y1 + kw + gp;
  el("rect", { x: x, y: y, width: 664, height: 84, rx: 24, fill: "#fff", stroke: S.closed ? C.good : C.accentLight, "stroke-width": 4 }, g);
  if (w.typ) txt(g, w.typ + "°", x + 332, y + 42 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: S.closed ? C.goodDark : C.ink });
  else txt(g, tr("typePh"), x + 332, y + 42 + T.label * 0.35, { size: "label", anchor: "middle", fill: C.inkSoft, weight: REG, maxw: 620 });
  ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].forEach(function (d, j) {
    bbtn(g, "key:" + d, d, x + (j % 6) * (kw + gp), j < 6 ? y1 : y2, kw, kw, d, function () { if (w.typ.length >= 3) { softMiss(tr("mLong")); return; } w.typ += d; sfx.tick(); }, { kind: "ghost", size: "xl", disabled: off });
  });
  var bw2 = setFn ? kw : 2 * kw + gp, bk = bbtn(g, "key:bk", "delete", x + 4 * (kw + gp), y2, bw2, kw, null, function () { w.typ = w.typ.slice(0, -1); sfx.tick(); }, { kind: "ghost", disabled: off || !w.typ });
  cpBack(bk, x + 4 * (kw + gp) + bw2 / 2, y2 + kw / 2, C.accent);
  if (setFn) bbtn(g, "key:set", "set", x + 5 * (kw + gp), y2, kw, kw, tr("setW"), setFn, { kind: "primary", size: "label", disabled: off || !w.typ });
}
function cpReads(r, w) { var cx = w.cx || "UR", cy = w.cy || cx; return { a: cpVal(cx, r.a), b: cpVal(cy, r.a + (r.ph || 0)) }; }
function cpTap(x, y) {
  var r = roundOf(), w = S.w, id = stepId(), q = CPG; if (!q.X || (id !== "read" && id !== "fill")) return;
  var p = [x, y], dX = dist(p, q.X), dY = dist(p, q.Y), c = dX <= dY ? "X" : "Y", cc = c === "X" ? q.X : q.Y;
  if (Math.min(dX, dY) > 175) { say(tr("mFar"), "info"); return; }
  var lam = c === "X" ? 0 : q.ph, A = c === "X" ? q.AX : q.AY, nm = cpCornerAt(lam, A, p, cc);
  if (id === "read") { if (c === "X") w.cx = nm; else w.cy = nm; w.flag = 0; sfx.pop(); say(tr("mCorner", { p: c, v: cpVal(nm, A) }), "info"); }
  else { if (c + "-" + nm === "X-UR") { say(tr("mGiven"), "info"); return; } w.sel = c + "-" + nm; w.typ = ""; sfx.tick(); }
}
function cpDragTo(w, x, y) {
  var q = CPG, id = stepId();
  if (w.drag === "t") { var th = angOf(q.X, [x, y]); if (th <= 5 || th >= 175) return; w.al = clampN(Math.round(180 - th), 40, 140); w.tc = 1; }
  else if (w.drag === "m") { if (x < q.Y[0] + 40) return; w.ph = clampN(Math.round(angOf(q.Y, [x, y])), -40, 40); w.mc = 1; }
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { al: r.kind === "free" ? r.al0 : r.a, ph: r.kind === "free" ? r.ph0 : r.ph, tc: 0, mc: 0, drag: "", trace: 0, ext: 0, cx: "", cy: "", tries: [], fill: {}, sel: "", bad: [], flag: 0, typ: "" }; },
  onStep: function (r, id, w) { w.typ = ""; w.sel = ""; },
  task: function (r, id, w) {
    if (id === "setx") return tr("tSetX", { a: r.a });
    if (id === "turn") return tr("tTurn");
    if (id === "read") return tr("tRead");
    if (id === "lean") return tr("tLean");
    if (id === "fill") return tr("tFill", { a: r.a });
    if (id === "other") return tr("pOther");
    if (r.pk === "yn") { var rv = cpReads(r, w); return tr("pPar", { a: rv.a, b: rv.b }); }
    if (r.pk === "lean") return tr("pLean");
    return tr("pName", { a: r.a });
  },
  say: function (r, id) { return id === "setx" ? tr("sayX") : id === "turn" ? tr("sayM") : id === "read" ? tr("sayRead") : id === "lean" ? tr("sayLean") : id === "fill" ? tr("sayFill") : tr("sayPick"); },
  ready: function (r, id, w) {
    if (id === "setx") return !!w.tc;
    if (id === "turn") return !!w.mc;
    if (id === "read") return !!(w.cx && w.cy);
    if (id === "lean") return w.tries.length >= 3;
    if (id === "other") return !!w.typ;
    if (id === "fill") return cpFillKeys().every(function (k) { return w.fill[k] != null; });
    return true;
  },
  judge: function (r, id, w) {
    if (id === "setx") return w.al === r.a ? null : { a: w.al };
    if (id === "turn") return w.ph === 0 ? null : { a: w.al + w.ph, b: w.al };
    if (id === "read") {
      if (w.cx === w.cy) return null;
      w.flag = 1; return { eq: cpVal(w.cx, w.al) === cpVal(w.cy, w.al + w.ph) };
    }
    if (id === "other") return parseInt(w.typ, 10) === 180 - r.a ? null : { v: parseInt(w.typ, 10) };
    if (id === "fill") {
      w.bad = cpFillKeys().filter(function (k) { return w.fill[k] !== cpFillVal(k, r.a); });
      return w.bad.length ? { n: w.bad.length } : null;
    }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "setx") { w.al = r.a; w.tc = 1; }
    if (id === "turn") { w.ph = 0; w.mc = 1; }
    if (id === "read") { w.cx = "UR"; w.cy = "UR"; w.flag = 0; }
    if (id === "lean") { w.tries = [50, 90, 125]; }
    if (id === "other") { w.typ = String(180 - r.a); }
    if (id === "fill") { cpFillKeys().forEach(function (k) { w.fill[k] = cpFillVal(k, r.a); }); w.bad = []; w.sel = ""; }
  },
  pick: function (r) {
    var a = r.a, par = r.ph === 0;
    if (r.pk === "yn") return { opts: [tr("yes"), tr("no")], ans: par ? tr("yes") : tr("no") };
    if (r.pk === "lean") return { opts: [tr("oVary"), tr("oTen", { d: r.ph }), tr("oZero")], ans: tr("oTen", { d: r.ph }) };
    return { opts: [tr("oVert"), tr("oAlt"), tr("oCorr")], ans: tr("oCorr") };
  },
  truth: function (r) { return r.kind === "free" ? fmt(180 - r.a) + "°" : r.pk === "yn" ? tr(r.ph === 0 ? "yes" : "no") : r.pk === "lean" ? tr("oTen", { d: r.ph }) : tr("oCorr"); },
  msg: function (r, id, kind, j) {
    var w = S.w, a = r.a, b = r.a + (r.ph || 0);
    if (id === "setx") return kind === "right" ? tr("rSetX", { a: a }) : kind === "ans" ? tr("ansSetX", { a: a }) : tr("missSetX", { a: j ? j.a : w.al, b: a });
    if (id === "turn") return kind === "right" ? tr("rTurn", { a: a }) : kind === "ans" ? tr("ansTurn", { a: a }) : tr("missTurn", { a: j ? j.a : 0, b: j ? j.b : 0 });
    if (id === "read") return kind === "right" ? tr("rRead") : kind === "ans" ? tr("ansRead") : (j && j.eq ? tr("missPairEq") : tr("missPair"));
    if (id === "lean") return kind === "right" ? tr("rLean") : tr("ansLean", { d: r.ph });
    if (id === "other") { if (kind !== "miss") cpExt(w); return kind === "right" ? tr("rOther", { b: 180 - a }) : kind === "ans" ? tr("ansOther", { b: 180 - a }) : tr("missOther", { a: a }); }
    if (id === "fill") return kind === "right" ? tr("rFill") : kind === "ans" ? tr("ansFill", { a: a, b: 180 - a }) : tr("missFill", { n: w.bad.length });
    /* the last step of a card: the lines are extended and the answer shows */
    if (r.pk === "yn") { cpExt(w); var rv = cpReads(r, w); return kind === "right" ? (r.ph === 0 ? tr("rPar", { a: rv.a, b: rv.b }) : tr("rNot", { a: rv.a, b: rv.b })) : kind === "ans" ? tr("ansYn") : tr("missCmp", { a: rv.a, b: rv.b }); }
    if (r.pk === "lean") { cpExt(w); return kind === "right" ? tr("rLeanP", { d: r.ph }) : kind === "ans" ? tr("ansLean", { d: r.ph }) : tr("missPick"); }
    var ch = ENG.pick(r, id), vert = S.chosen != null && ch.opts[S.chosen] === tr("oVert");
    return kind === "right" ? tr("rName") : kind === "ans" ? tr("ansPick") : vert ? tr("missPairEq") : tr("missName");
  },
  hints: function (r, id, w) {
    if (id === "setx") return [tr("hSx1"), tr("hSx2", { a: r.a }), tr("hSx3")];
    if (id === "turn") return [tr("hTn1"), tr("hTn2"), tr("hTn3")];
    if (id === "read") return [tr("hCorr1"), tr("hEq"), tr("hRead")];
    if (id === "lean") return [tr("hLn1"), tr("hLn2"), tr("hEq")];
    if (id === "fill") return [tr("hFl1"), tr("hFl2"), tr("hFl3")];
    if (id === "other") return [tr("hOt1"), tr("hOt2", { a: r.a }), tr("hOt3", { a: r.a })];
    if (r.pk === "yn") return [tr("hCorr1"), tr("hEq"), tr("hRead")];
    if (r.pk === "lean") return [tr("hLp1"), tr("hLp2"), tr("hLp3")];
    return [tr("hNm1"), tr("hCorr1"), tr("hNm3")];
  },
  working: function (r) { return r.pk === "name" || r.kind === "free" ? [tr("w1"), tr("w4")] : [tr("w1"), tr("w2"), tr("w3")]; },
  snap: function (r, w, id) {
    var q = CPG, v = q.X ? cpVals(r, w, id, q) : { vx: null, vy: null }, o = { cardIndex: S.i, lamp: !!(q.X && cpLamp(r, w, id, q)) };
    o.angleAtX = v.vx; o.angleAtY = v.vy;
    if (r.kind === "free" || r.kind === "lean") o.transversalAngle = w.al;
    if (r.kind === "free" && id !== "setx") o.linesLean = w.ph;
    if (S.closed) { o.transversalAngle = w.al; o.linesLean = w.ph; }
    return o;
  },
  solve: function (r, id, w) {
    if (id === "setx") { w.al = r.a; w.tc = 1; }
    if (id === "turn") { w.ph = 0; w.mc = 1; }
    if (id === "read") { w.cx = "UR"; w.cy = "UR"; w.flag = 0; }
    if (id === "lean") { w.tries = [50, 90, 125]; w.al = 125; }
    if (id === "other") { w.typ = String(180 - r.a); }
    if (id === "fill") { cpFillKeys().forEach(function (k) { w.fill[k] = cpFillVal(k, r.a); }); w.bad = []; }
  },
  wrong: function (r, id, w) {
    if (id === "setx") { w.al = r.a + 25; w.tc = 1; }
    if (id === "turn") { w.ph = 12; w.mc = 1; }
    if (id === "read") { w.cx = "UR"; w.cy = "LL"; }
    if (id === "other") { w.typ = String(r.a); }
    if (id === "fill") { cpFillKeys().forEach(function (k) { w.fill[k] = cpFillVal(k, r.a) === r.a ? 180 - r.a : r.a; }); }
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId();
    if (kind === "down") { if (name === "t" && (id === "setx" || id === "lean")) w.drag = "t"; else if (name === "m" && id === "turn") w.drag = "m"; return; }
    if (kind === "move") { if (w.drag) cpDragTo(w, x, y); return; }
    var d = w.drag; w.drag = "";
    if (kind === "up" && !d && !moved && name === "") cpTap(x, y);
  },
  draw: function (g, bw, bh, sd) {
    var r = roundOf(), w = S.w, id = stepId(), LY = cpLay(bw, bh, id, r), gm = cpGeom(r, w, LY), X = gm.X, Y = gm.Y, i;
    CPG = gm; CPG.LY = LY;
    var showM = id !== "setx", ext = w.ext ? ease((now() - w.ext) / 500) : 0, ex = ext > 0, closed = S.closed;
    if (w.ext && now() - w.ext < 560) tween(100);
    if (w.trace && now() - w.trace < 1900) tween(100);
    var sT = ex ? cpScale(gm, LY) : 1, s = 1 + (sT - 1) * ext, C0 = gm.C, M = cpMeet(gm);
    function tf(p) { return [C0[0] + s * (p[0] - C0[0]), C0[1] + s * (p[1] - C0[1])]; }
    var cp = el("clipPath", { id: "cpclip" }, sd); el("rect", { x: LY.cx0, y: LY.top, width: LY.cw, height: LY.sy + LY.sh - LY.top }, cp);
    var lg = grp(g, { "clip-path": "url(#cpclip)" }), vals = cpVals(r, w, id, gm), lamp = cpLamp(r, w, id, gm), up = [-gm.down[0], -gm.down[1]];
    var um = [Math.cos(gm.ph * D2R), Math.sin(gm.ph * D2R)], A0 = tf(X), B0 = tf(Y), Lh = gm.Lh * s, extra;
    /* the three lines (l and m get dashed extensions when Check extends them) */
    if (ex) {
      gline(lg, [A0[0] - 2500, A0[1]], [A0[0] + 2500, A0[1]], CP_L, 4, "14 12").setAttribute("opacity", ext);
      gline(lg, subP(B0, mulP(um, 2500)), addP(B0, mulP(um, 2500)), CP_M, 4, "14 12").setAttribute("opacity", ext);
    }
    gline(lg, [A0[0] - Lh, A0[1]], [A0[0] + Lh, A0[1]], CP_L, 7);
    if (showM) gline(lg, subP(B0, mulP(um, Lh)), addP(B0, mulP(um, Lh)), CP_M, 7);
    gline(lg, tf(addP(X, mulP(up, 62))), tf(addP(X, mulP(gm.down, gm.d + 105))), CP_T, 6);
    if (lamp && showM) { cpChev(lg, tf([X[0] - 175, X[1]]), 0, C.good); cpChev(lg, tf(subP(Y, mulP(um, 175))), gm.ph, C.good); }
    /* a second transversal repeats the match (parallel lines only, after Check) */
    if (ex && ext > 0.6 && gm.ph === 0 && (r.kind === "free" || r.kind === "read")) {
      var a2 = 180 - gm.al, X2 = [X[0] + (gm.al < 90 ? 210 : -210), X[1]], Y2 = [X2[0] - LY.Hs * Math.cos(a2 * D2R) / Math.sin(a2 * D2R), X2[1] + LY.Hs];
      gline(lg, tf(X2), tf(Y2), CP_T, 5, "3 11"); extra = { X2: tf(X2), Y2: tf(Y2), a2: a2 };
    }
    /* the lettered points */
    var pdX = tf(X), pdY = tf(Y), lab = !ex || s >= 0.45;   /* once the picture is zoomed far out the letters would collide: the lines tell the story */
    var fl = r.kind === "fill", dxy = fl ? [up[0] * 46 - 8, up[1] * 46 + 12] : [-50, 40];   /* in the fill round every corner holds a chip, so the letter sits on t */
    pointDot(g, pdX, lab ? "X" : "", { dx: dxy[0], dy: dxy[1], r: 11, fill: CP_X });
    if (showM) pointDot(g, pdY, lab ? "Y" : "", { dx: dxy[0], dy: dxy[1], r: 11, fill: CP_Y });
    if (lab) cpLab(g, "l", [A0[0] - Lh - 26, A0[1] - 14], CP_L);
    if (showM && lab) cpLab(g, "m", addP(subP(B0, mulP(um, Lh)), [-26, -14]), CP_M);
    if (lab) cpLab(g, "t", addP(tf(addP(X, mulP(up, 62))), [up[0] * 24, up[1] * 24]), CP_T);
    /* wedges and value chips (not once the lines are extended) */
    var ra = Math.min(76, LY.Hs * 0.56), rw = Math.min(100, LY.Hs * 0.62), AX = gm.AX, AY = gm.AY;
    if (!ex) {
      if (r.kind === "free" || r.kind === "lean") {
        cpWedge(lg, X, ra, "UR", 0, gm.al, AX, { fill: CP_X, stroke: CP_X });
        if (showM) cpWedge(lg, Y, ra, "UR", gm.ph, gm.al, AY, { fill: CP_Y, stroke: CP_Y });
        if (id === "other") {
          cpWedge(lg, X, ra, "UL", 0, gm.al, AX, { fill: C.warm, stroke: C.warm, fo: 0.35 }); cpWedge(lg, Y, ra, "UL", gm.ph, gm.al, AY, { fill: C.warm, stroke: C.warm, fo: 0.35 });
          cpChipAt(g, X, "UL", 0, gm.al, AX, LY.rc, closed ? fmt(180 - AX) + "°" : "?", { stroke: C.warm }); cpChipAt(g, Y, "UL", gm.ph, gm.al, AY, LY.rc, closed ? fmt(180 - AY) + "°" : "?", { stroke: C.warm });
        }
      } else if (r.kind === "read") {
        var colr = w.flag ? C.coralDark : null;
        [["X", w.cx, X, 0, AX, CP_X], ["Y", w.cy, Y, gm.ph, AY, CP_Y]].forEach(function (c) {
          if (!c[1]) { el("circle", { cx: c[2][0], cy: c[2][1], r: 96, fill: "none", stroke: c[5], "stroke-width": 4, "stroke-dasharray": "3 13", "stroke-linecap": "round", opacity: 0.8 }, lg); return; }
          cpWedge(lg, c[2], ra, c[1], c[3], gm.al, c[4], { fill: c[5], stroke: colr || c[5], sw: w.flag ? 6 : 4 });
          cpChipAt(g, c[2], c[1], c[3], gm.al, c[4], LY.rc, cpVal(c[1], c[4]) + "°", { stroke: colr || c[5] });
        });
      } else if (r.kind === "fill") {
        ["X", "Y"].forEach(function (cn) {
          var cc = cn === "X" ? X : Y, lam = cn === "X" ? 0 : gm.ph, A = cn === "X" ? AX : AY;
          ["UR", "LR", "LL", "UL"].forEach(function (nm) {
            var key = cn + "-" + nm, given = key === "X-UR", val = w.fill[key], bad = w.bad.indexOf(key) >= 0, sel = w.sel === key;
            var pair = id === "pick" && nm === "UR";   /* on the last question the two corresponding corners are marked */
            cpWedge(lg, cc, 86, nm, lam, gm.al, A, { fill: pair ? (cn === "X" ? CP_X : CP_Y) : given ? C.good : bad ? C.coral : val != null ? C.accentLight : "#B8C4D4", fo: pair ? 0.4 : given ? 0.3 : 0.2, stroke: pair ? (cn === "X" ? CP_X : CP_Y) : sel ? C.accent : bad ? C.coralDark : "#fff", sw: pair ? 6 : sel ? 7 : 3 });
            cpChipAt(g, cc, nm, lam, gm.al, A, LY.rc, given ? fmt(r.a) + "°" : val != null ? fmt(val) + "°" : "?", { stroke: sel ? C.accent : bad ? C.coralDark : C.hair, fill: given ? C.goodPale : "#fff" });
          });
        });
      }
      /* the tracing paper: a copy of the corner at X, lifted and slid down t to Y */
      if (w.trace && showM) {
        var nm = w.cx || "UR", cd = cpCorner(nm, 0, gm.al, AX), tt = now() - w.trace, p = ease((tt - 450) / 1100), pos = lerpP(X, Y, p);
        var fits = p >= 1 && gm.ph === 0 && (!w.cy || w.cy === nm);
        if (p > 0.02) el("path", { d: cpSector(X, rw, cd.s0, cd.sz), fill: "none", stroke: C.accentDark, "stroke-width": 3, "stroke-dasharray": "3 9", "stroke-linecap": "round", opacity: 0.6 }, lg);
        el("path", { d: cpSector(pos, rw, cd.s0, cd.sz), fill: C.accent, "fill-opacity": 0.3, stroke: fits ? C.good : C.accentDark, "stroke-width": fits ? 7 : 4, "stroke-linejoin": "round" }, lg);
      }
    }
    /* the second transversal's chips and the extension caption */
    if (extra) {
      cpChipAt(g, extra.X2, "UR", 0, extra.a2, extra.a2, 62, fmt(extra.a2) + "°", { stroke: CP_X }); cpChipAt(g, extra.Y2, "UR", 0, extra.a2, extra.a2, 62, fmt(extra.a2) + "°", { stroke: CP_Y });
    }
    if (ex && ext > 0.9) {
      var par = !M, yb = LY.sy + LY.sh - 24;
      if (M) { var Mt = tf(M); el("circle", { cx: Mt[0], cy: Mt[1], r: 26, fill: "none", stroke: C.coral, "stroke-width": 7 }, g); el("circle", { cx: Mt[0], cy: Mt[1], r: 10, fill: C.coral }, g); }
      pill2(g, LY.cx0 + 20, yb - 48, LY.cw - 40, 48, (par ? tr("capNever") : tr("capMeet")) + (s < 0.95 ? "  (" + tr("capZoom") + ")" : ""), { size: "micro", fill: par ? C.goodPale : C.warmPale, stroke: par ? C.good : C.warm, ink: par ? C.goodDark : C.warmDark });
      if (extra) pill2(g, LY.cx0 + 20, yb - 106, LY.cw - 40, 48, tr("cap2nd", { a: fmt(extra.a2) }), { size: "micro", fill: "#fff" });
    }
    /* the readouts and the lamp */
    if (LY.row) {
      var yr = LY.sy + 32, tX = tr("atX") + "  " + (vals.vx == null ? "?" : vals.vx + "°"), tY = tr("atY") + "  " + (vals.vy == null ? "?" : vals.vy + "°");
      var w1 = Math.max(220, measure(tX, T.micro) + 34), w2 = Math.max(220, measure(tY, T.micro) + 34), x1 = LY.sx + 16, xl = x1 + w1 + 14 + 30, x2 = xl + 30 + 14;
      chip(g, x1 + w1 / 2, yr, tX, { size: "micro", minw: w1, h: 52, stroke: CP_X });
      el("circle", { cx: xl, cy: yr, r: 28, fill: lamp ? C.good : "#DDE2EA", stroke: lamp ? C.goodDark : "#B8C4D4", "stroke-width": 3 }, g);
      txt(g, lamp ? "=" : (vals.vx != null && vals.vy != null && (r.kind !== "read" || (closed && w.cx === w.cy))) ? "≠" : "?", xl, yr + 11, { size: "label", anchor: "middle", fill: lamp ? "#fff" : C.inkSoft });
      chip(g, x2 + w2 / 2, yr, tY, { size: "micro", minw: w2, h: 52, stroke: CP_Y });
    }
    if (r.kind === "lean") {
      txt(g, tr("triesW"), LY.sx + 16, LY.sy + 100, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 205 });
      w.tries.forEach(function (a, k) { chip(g, LY.sx + 16 + 105, LY.sy + 142 + k * 58, fmt(a) + "° ≠ " + fmt(a + gm.ph) + "°", { size: "micro", minw: 210, h: 48 }); });
    }
    /* the control panel */
    if (!LY.pk) {
      var off = closed, px = LY.px, tracing = function (yy) {
        bbtn(g, "trace", "Tracing paper", px, yy, 330, 104, tr("tracing"), function () { w.trace = w.trace ? 0 : now(); if (w.trace) { tween(1800); sfx.fold(); say(tr("mTrace"), "info"); } else sfx.tick(); }, { kind: "ghost", selected: !!w.trace, size: "prompt", disabled: off || ex });
      };
      if (id === "setx") {
        txt(g, tr("capT"), px, 56, { size: "micro", weight: REG, fill: C.inkSoft });
        stepper(g, "st", px, 70, 330, 104, fmt(w.al) + "°", function () { w.al = Math.max(40, w.al - 1); w.tc = 1; sfx.tick(); }, function () { w.al = Math.min(140, w.al + 1); w.tc = 1; sfx.tick(); }, { off: off, minusOff: w.al <= 40, plusOff: w.al >= 140 });
        bbtn(g, "reset", "Reset", px, 186, 330, 104, tr("reset"), function () { w.al = r.al0; w.tc = 0; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: off || !w.tc });
      } else if (id === "turn") {
        txt(g, tr("capM") + " · " + tr("atY"), px, 56, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 330 });
        stepper(g, "sm", px, 70, 330, 104, fmt(gm.AY) + "°", function () { w.ph = Math.max(-40, w.ph - 1); w.mc = 1; sfx.tick(); }, function () { w.ph = Math.min(40, w.ph + 1); w.mc = 1; sfx.tick(); }, { off: off, minusOff: w.ph <= -40, plusOff: w.ph >= 40 });
        tracing(186);
        bbtn(g, "reset", "Reset", px, 302, 330, 104, tr("reset"), function () { w.ph = r.ph0; w.mc = 0; w.trace = 0; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: off || !w.mc });
      } else if (id === "read") {
        tracing(70);
        bbtn(g, "reset", "Reset", px, 186, 330, 104, tr("reset"), function () { w.cx = ""; w.cy = ""; w.flag = 0; w.trace = 0; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: off || (!w.cx && !w.cy) });
      } else if (id === "lean") {
        txt(g, tr("capT") + " · " + tr("atX"), px, 56, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 330 });
        stepper(g, "st", px, 70, 330, 104, fmt(w.al) + "°", function () { w.al = Math.max(40, w.al - 1); sfx.tick(); }, function () { w.al = Math.min(140, w.al + 1); sfx.tick(); }, { off: off, minusOff: w.al <= 40, plusOff: w.al >= 140 });
        bbtn(g, "note", "Note this pair", px, 186, 330, 104, tr("noteIt"), function () {
          if (w.tries.some(function (a) { return Math.abs(a - w.al) < 12; })) { softMiss(tr("mSame")); return; }
          w.tries.push(w.al); sfx.pop(); say(tr("mNew", { n: w.tries.length }), "good");
        }, { kind: "primary", size: "prompt", disabled: off || w.tries.length >= 3 });
        tracing(302);
      } else if (id === "other" || id === "fill") {
        cpKeypad(g, px, 60, w, id === "fill" ? function () {
          if (!w.sel) { softMiss(tr("mPick")); return; }
          if (!w.typ) { softMiss(tr("mType")); return; }
          w.fill[w.sel] = parseInt(w.typ, 10); w.bad = w.bad.filter(function (b) { return b !== w.sel; }); say(tr("mSet", { v: w.typ }), "good"); w.typ = ""; w.sel = ""; sfx.pop();
        } : null);
      }
    }
    /* the handles go LAST so nothing drawn later can sit on top of them */
    if (!ex && !closed) {
      if (id === "setx" || id === "lean") { var ht = grp(g, { "data-drag": "t" }); el("circle", { cx: gm.hT[0], cy: gm.hT[1], r: 48, fill: "transparent" }, ht); el("circle", { cx: gm.hT[0], cy: gm.hT[1], r: 24, fill: C.purple, stroke: "#fff", "stroke-width": 5 }, ht); el("circle", { cx: gm.hT[0], cy: gm.hT[1], r: 9, fill: "#fff" }, ht); }
      if (id === "turn") { var hm = grp(g, { "data-drag": "m" }); el("circle", { cx: gm.hM[0], cy: gm.hM[1], r: 48, fill: "transparent" }, hm); el("circle", { cx: gm.hM[0], cy: gm.hM[1], r: 24, fill: C.purple, stroke: "#fff", "stroke-width": 5 }, hm); el("circle", { cx: gm.hM[0], cy: gm.hM[1], r: 9, fill: "#fff" }, hm); }
    }
  },
  geo: function () { var q = CPG; return { X: q.X, Y: q.Y, hT: q.hT, hM: q.hM, al: S.w.al, ph: S.w.ph, d: q.d, down: q.down, LY: q.LY }; },
  pillKeys: { sayX: 0, sayM: 0, sayRead: 0, sayLean: 0, sayFill: 0, sayPick: 0, mTrace: 0, mCorner: { p: "X", v: 110 }, mNew: { n: 3 }, mSame: 0, mGiven: 0, mPick: 0, mFar: 0, mLong: 0, mType: 0, mSet: { v: 115 }, rSetX: { a: 60 }, rTurn: { a: 110 }, rRead: 0, rLean: 0, rFill: 0, rOther: { b: 120 }, rPar: { a: 110, b: 110 }, rNot: { a: 110, b: 70 }, rLeanP: { d: 10 }, rName: 0, missSetX: { a: 155, b: 120 }, missTurn: { a: 104, b: 104 }, missPairEq: 0, missPair: 0, missFill: { n: 7 }, missOther: { a: 110 }, missCmp: { a: 110, b: 110 }, missPick: 0, missName: 0, ansSetX: { a: 110 }, ansTurn: { a: 110 }, ansRead: 0, ansLean: { d: 10 }, ansFill: { a: 115, b: 115 }, ansOther: { b: 120 }, ansYn: 0, ansPick: 0, hCorr1: 0, hEq: 0, hRead: 0, hSx1: 0, hSx2: { a: 110 }, hSx3: 0, hTn1: 0, hTn2: 0, hTn3: 0, hLn1: 0, hLn2: 0, hOt1: 0, hOt2: { a: 110 }, hOt3: { a: 110 }, hLp1: 0, hLp2: 0, hLp3: 0, hFl1: 0, hFl2: 0, hFl3: 0, hNm1: 0, hNm3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "corresponding_angle_parallel_test" });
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
