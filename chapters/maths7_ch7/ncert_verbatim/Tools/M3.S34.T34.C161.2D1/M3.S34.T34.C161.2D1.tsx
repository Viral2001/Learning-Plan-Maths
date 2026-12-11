// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch7_viral_newtools/class7_ch7_triangle_classifier.html ("Triangle Classifier", M3.S34.T34.C161.2D1; the HTML's own id was class7_ch7_triangle_classifier).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S34.T34.C161.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Triangle Classifier board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Triangle Classifier"></svg>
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
/* Triangle Classifier · M3.S34.T34.C161.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 7 A Tale of Three Intersecting Lines.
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
var TOOL_ID = "M3.S34.T34.C161.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Triangle Classifier
// KEY: triangle_classifier
// PICS: hero_classify

/* NCERT Ganita Prakash Grade 7 ch 7 (types of triangles). Learning object: a triangle whose three corners the child drags, read off a dot grid,
   and a 3 x 3 table of names (rows = by sides, columns = by angles). The table headers ARE the two name slots: tap one row, one column.
   Corners snap onto exact "rails" (equal sides, right angles) so that the cases the lesson needs can really be reached; every number shown
   is computed from the corner positions. */
Object.assign(STR, {
  title: ["Triangle Classifier", "त्रिभुज वर्गीकरण", "ત્રિકોણ વર્ગીકરણ"],
  blurb: ["Move A, B and C. Name the triangle two ways.", "A, B और C को खिसकाओ। त्रिभुज को दो तरह से नाम दो।", "A, B અને C ને ખસેડો. ત્રિકોણને બે રીતે નામ આપો."],
  finishTitle: ["Triangles named by sides and angles", "भुजा और कोण से नामित त्रिभुज", "બાજુ અને ખૂણાથી નામ આપેલા ત્રિકોણ"],
  nEq: ["Equilateral", "समबाहु", "સમબાજુ"], nIso: ["Isosceles", "समद्विबाहु", "સમદ્વિબાજુ"], nSca: ["Scalene", "विषमबाहु", "વિષમબાજુ"],
  nAcu: ["Acute", "न्यूनकोण", "લઘુકોણ"], nRig: ["Right", "समकोण", "કાટકોણ"], nObt: ["Obtuse", "अधिक कोण", "ગુરુકોણ"],
  oAcu: ["Acute-angled", "न्यूनकोण", "લઘુકોણ"], oRig: ["Right-angled", "समकोण", "કાટકોણ"], oObt: ["Obtuse-angled", "अधिक कोण", "ગુરુકોણ"],
  oNever: ["No, never", "नहीं, कभी नहीं", "ના, ક્યારેય નહીં"], oSome: ["Yes, sometimes", "हाँ, कभी-कभी", "હા, ક્યારેક"], oAlways: ["Yes, always", "हाँ, हमेशा", "હા, હંમેશા"],
  hSides: ["By sides", "भुजा से", "બાજુ પ્રમાણે"], hAngles: ["By angles", "कोण से", "ખૂણા પ્રમાણે"],
  slotS: ["Sides: {n}", "भुजा: {n}", "બાજુ: {n}"], slotA: ["Angles: {n}", "कोण: {n}", "ખૂણા: {n}"],
  sumL: ["Angles: {a} + {b} + {c} = 180", "कोण: {a} + {b} + {c} = 180", "ખૂણા: {a} + {b} + {c} = 180"],
  legend: ["Same tick marks = equal sides", "एक-से चिह्न = बराबर भुजाएँ", "સરખાં નિશાન = સરખી બાજુઓ"],
  unitN: ["Sides in cm", "भुजाएँ सेमी में", "બાજુ સેમીમાં"],
  addB: ["Add", "जोड़ें", "ઉમેરો"],
  /* tasks */
  tEq: ["Make an equilateral triangle. Drag A, B or C.", "समबाहु त्रिभुज बनाओ। A, B या C को खींचो।", "સમબાજુ ત્રિકોણ બનાવો. A, B કે C ને ખેંચો."],
  tIsoR: ["Make an isosceles triangle with a right angle.", "समकोण वाला समद्विबाहु त्रिभुज बनाओ।", "એક કાટકોણવાળો સમદ્વિબાજુ ત્રિકોણ બનાવો."],
  tIsoO: ["Make an isosceles triangle with an obtuse angle.", "अधिक कोण वाला समद्विबाहु त्रिभुज बनाओ।", "એક ગુરુકોણવાળો સમદ્વિબાજુ ત્રિકોણ બનાવો."],
  tScaA: ["Make a scalene triangle with all angles acute.", "ऐसा विषमबाहु त्रिभुज बनाओ जिसके सब कोण न्यूनकोण हों।", "બધા ખૂણા લઘુકોણ હોય એવો વિષમબાજુ ત્રિકોણ બનાવો."],
  tTry: ["Try to make an equilateral triangle with a right angle.", "समकोण वाला समबाहु त्रिभुज बनाने की कोशिश करो।", "કાટકોણવાળો સમબાજુ ત્રિકોણ બનાવવાનો પ્રયત્ન કરો."],
  tName: ["Read the sides and angles. Tap both names.", "भुजाएँ और कोण पढ़ो। दोनों नाम चुनो।", "બાજુઓ અને ખૂણા વાંચો. બંને નામ પસંદ કરો."],
  tFill: ["Fill the table. Build each kind, then tap Add.", "तालिका भरो। हर प्रकार बनाओ, फिर जोड़ें दबाओ।", "કોષ્ટક ભરો. દરેક પ્રકાર બનાવો, પછી ઉમેરો દબાવો."],
  tPAng: ["Its angles are {a}, {b} and {c}. Name it by angles.", "इसके कोण {a}, {b} और {c} हैं। कोण के अनुसार नाम दो।", "તેના ખૂણા {a}, {b} અને {c} છે. ખૂણા પ્રમાણે નામ આપો."],
  tLeft: ["A right angle takes 90 of the 180. What is left for the other two?", "समकोण 180 में से 90 लेता है। बाकी दो कोणों के लिए कितना बचा?", "કાટકોણ 180 માંથી 90 લે છે. બાકીના બે ખૂણા માટે કેટલું બચે?"],
  tCan: ["Can an equilateral triangle have a right angle?", "क्या समबाहु त्रिभुज में समकोण हो सकता है?", "શું સમબાજુ ત્રિકોણમાં કાટકોણ હોઈ શકે?"],
  tCount: ["How many of the 9 cells can hold a triangle?", "9 में से कितने खानों में त्रिभुज आ सकता है?", "9 માંથી કેટલા ખાનામાં ત્રિકોણ આવી શકે?"],
  /* pill: start of a step */
  sBuild: ["Drag A, B or C. Read the numbers.", "A, B या C को खींचो। संख्याएँ पढ़ो।", "A, B કે C ખેંચો. સંખ્યાઓ વાંચો."],
  sName: ["Tap one name by sides, one by angles.", "एक भुजा से, एक कोण से नाम चुनो।", "એક બાજુથી, એક ખૂણાથી નામ પસંદ કરો."],
  sTry: ["Move A, B, C. Watch the angles.", "A, B, C को खिसकाओ। कोणों को देखो।", "A, B, C ખસેડો. ખૂણા જુઓ."],
  sFill: ["Build a kind. Tap Add to fill its cell.", "एक प्रकार बनाओ। खाना भरने जोड़ें दबाओ।", "એક પ્રકાર બનાવો. ખાનું ભરવા ઉમેરો દબાવો."],
  sPick: ["Look at the figure. Pick an answer.", "आकृति देखो। उत्तर चुनो।", "આકૃતિ જુઓ. જવાબ પસંદ કરો."],
  /* pill: right */
  rEq: ["Equilateral! All three sides are equal.", "समबाहु! तीनों भुजाएँ बराबर हैं।", "સમબાજુ! ત્રણેય બાજુ સરખી છે."],
  rIsoR: ["Isosceles with a right angle!", "समकोण वाला समद्विबाहु!", "કાટકોણવાળો સમદ્વિબાજુ!"],
  rIsoO: ["Isosceles with an obtuse angle!", "अधिक कोण वाला समद्विबाहु!", "ગુરુકોણવાળો સમદ્વિબાજુ!"],
  rScaA: ["Scalene, and every angle is acute!", "विषमबाहु, और हर कोण न्यूनकोण!", "વિષમબાજુ, અને દરેક ખૂણો લઘુકોણ!"],
  rTry: ["Equal sides: every angle is 60.", "बराबर भुजाएँ: हर कोण 60 है।", "સરખી બાજુઓ: દરેક ખૂણો 60 છે."],
  rName: ["Yes! {s} and {a}.", "हाँ! {s} और {a}।", "હા! {s} અને {a}."],
  rAng: ["Right! All three are under 90.", "सही! तीनों 90 से कम हैं।", "સાચું! ત્રણેય 90 થી નાના છે."],
  rLeft: ["Right! 180 − 90 leaves 90.", "सही! 180 − 90 = 90 बचते हैं।", "સાચું! 180 − 90 = 90 બચે."],
  rCan: ["Right! Two angles of 60 pass 90.", "सही! 60 के दो कोण 90 से ज़्यादा हैं।", "સાચું! 60 ના બે ખૂણા 90 થી વધુ છે."],
  rCnt: ["Right! Seven cells can be filled.", "सही! सात खाने भरे जा सकते हैं।", "સાચું! સાત ખાના ભરી શકાય."],
  rFill: ["The table is full!", "तालिका भर गई!", "કોષ્ટક ભરાઈ ગયું!"],
  /* pill: miss */
  mSide: ["Sides {a}, {b}, {c} cm. Need {n}.", "भुजाएँ {a}, {b}, {c} सेमी। चाहिए {n}।", "બાજુ {a}, {b}, {c} સેમી. જોઈએ {n}."],
  mAngR: ["Angles {a}, {b}, {c}. Make one exactly 90.", "कोण {a}, {b}, {c}। एक ठीक 90 बनाओ।", "ખૂણા {a}, {b}, {c}. એક બરાબર 90 બનાવો."],
  mAngO: ["Angles {a}, {b}, {c}. Make one over 90.", "कोण {a}, {b}, {c}। एक 90 से बड़ा बनाओ।", "ખૂણા {a}, {b}, {c}. એક 90 થી મોટો બનાવો."],
  mAngA: ["Angles {a}, {b}, {c}. Make all under 90.", "कोण {a}, {b}, {c}। सब 90 से छोटे बनाओ।", "ખૂણા {a}, {b}, {c}. બધા 90 થી નાના બનાવો."],
  mTry: ["Make all three sides equal first.", "पहले तीनों भुजाएँ बराबर बनाओ।", "પહેલાં ત્રણેય બાજુ સરખી બનાવો."],
  mEqNow: ["All sides equal. Read the angles.", "सब भुजाएँ बराबर। कोण पढ़ो।", "બધી બાજુ સરખી. ખૂણા વાંચો."],
  mNameS: ["Sides {a}, {b}, {c} cm. Which are equal?", "भुजाएँ {a}, {b}, {c} सेमी। कौन बराबर हैं?", "બાજુ {a}, {b}, {c} સેમી. કઈ સરખી છે?"],
  mNameA: ["Angles {a}, {b}, {c}. Find the biggest.", "कोण {a}, {b}, {c}। सबसे बड़ा ढूँढो।", "ખૂણા {a}, {b}, {c}. સૌથી મોટો શોધો."],
  mAcute: ["{m} is not under 90. Acute needs all 3.", "{m}, 90 से कम नहीं। सभी 3 कम चाहिए।", "{m} એ 90 થી નાનો નથી. ત્રણેય નાના જોઈએ."],
  mFill: ["{n} cells left. Build one and tap Add.", "{n} खाने बाकी। एक बनाकर जोड़ें दबाओ।", "{n} ખાના બાકી. એક બનાવી ઉમેરો દબાવો."],
  mPick: ["Look at the figure again.", "आकृति को फिर देखो।", "આકૃતિ ફરી જુઓ."],
  /* pill: answer shown */
  aBuild: ["Here is one: {s}, {a}.", "यह रहा एक: {s}, {a}।", "આ રહ્યો એક: {s}, {a}."],
  aName: ["It is {s} and {a}.", "यह {s} और {a} है।", "આ {s} અને {a} છે."],
  aTry: ["Equal sides always give 60, 60, 60.", "बराबर भुजाओं पर हमेशा 60, 60, 60।", "સરખી બાજુએ હંમેશા 60, 60, 60."],
  aFill: ["The missing ones are filled in.", "बाकी खाने भर दिए गए।", "બાકીનાં ખાનાં ભરી દીધાં."],
  aPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* pill: events */
  eAdd: ["Added: {s}, {a}.", "जुड़ गया: {s}, {a}।", "ઉમેર્યું: {s}, {a}."],
  eHave: ["That kind is already in the table.", "यह प्रकार तालिका में पहले से है।", "આ પ્રકાર કોષ્ટકમાં પહેલેથી છે."],
  eImp: ["Equilateral = 60, 60, 60. Never 90 or more.", "समबाहु = 60, 60, 60। कभी 90 या अधिक नहीं।", "સમબાજુ = 60, 60, 60. ક્યારેય 90 કે વધુ નહીં."],
  /* hints */
  hb1: ["Sides give one name. Angles give another.", "भुजाएँ एक नाम देती हैं, कोण दूसरा।", "બાજુઓ એક નામ આપે છે, ખૂણા બીજું."],
  hbEq2: ["Make the three side numbers match.", "तीनों भुजाओं की संख्याएँ बराबर करो।", "ત્રણેય બાજુની સંખ્યા સરખી કરો."],
  hbEq3: ["Three equal angles add to 180. Each is?", "तीन बराबर कोणों का योग 180। हर एक?", "ત્રણ સરખા ખૂણાનો સરવાળો 180. દરેક કેટલો?"],
  hbIsoR2: ["Match two sides. Then look for a square.", "दो भुजाएँ बराबर करो। फिर वर्ग-निशान ढूँढो।", "બે બાજુ સરખી કરો. પછી ચોરસ નિશાન શોધો."],
  hbIsoR3: ["A 90 angle leaves 90 for two equal angles.", "90 के बाद दो बराबर कोणों के लिए 90 बचता है।", "90 પછી બે સરખા ખૂણા માટે 90 બચે."],
  hbIsoO2: ["Match two sides. Then open the top angle.", "दो भुजाएँ बराबर करो। फिर ऊपर का कोण खोलो।", "બે બાજુ સરખી કરો. પછી ઉપરનો ખૂણો ખોલો."],
  hbIsoO3: ["A big angle leaves little for the rest.", "90 से बड़ा कोण बाकी के लिए कम छोड़ता है।", "90 થી મોટો ખૂણો બાકીના માટે ઓછું છોડે."],
  hbScaA2: ["Make all three side numbers different.", "तीनों भुजाओं की संख्याएँ अलग-अलग करो।", "ત્રણેય બાજુની સંખ્યા જુદી કરો."],
  hbScaA3: ["Keep the biggest angle under 90.", "सबसे बड़ा कोण 90 से कम रखो।", "સૌથી મોટો ખૂણો 90 થી નાનો રાખો."],
  hn1: ["Count equal sides. Find the biggest angle.", "बराबर भुजाएँ गिनो। सबसे बड़ा कोण ढूँढो।", "સરખી બાજુ ગણો. સૌથી મોટો ખૂણો શોધો."],
  hn2: ["Angles add to 180. Check the biggest.", "कोणों का योग 180 है। सबसे बड़ा देखो।", "ખૂણાનો સરવાળો 180 છે. સૌથી મોટો જુઓ."],
  hn3: ["Acute: all under 90. Right: one is 90.", "न्यूनकोण: सब 90 से कम। समकोण: एक 90।", "લઘુકોણ: બધા 90 થી નાના. કાટકોણ: એક 90."],
  ht1: ["Equal sides? Then read the three angles.", "बराबर भुजाएँ? तो तीनों कोण पढ़ो।", "સરખી બાજુ? તો ત્રણેય ખૂણા વાંચો."],
  ht2: ["Add the angles. A right angle leaves 90.", "कोण जोड़ो। समकोण के बाद 90 बचता है।", "ખૂણા ઉમેરો. કાટકોણ પછી 90 બચે."],
  ht3: ["Two angles of 60 already make 120.", "60 के दो कोण पहले ही 120 बनाते हैं।", "60 ના બે ખૂણા પહેલેથી 120 થાય."],
  hf1: ["Each empty cell needs its own kind.", "हर खाली खाने को अपना प्रकार चाहिए।", "દરેક ખાલી ખાનાને પોતાનો પ્રકાર જોઈએ."],
  hf2: ["Set the sides first, then the biggest angle.", "पहले भुजाएँ, फिर सबसे बड़ा कोण तय करो।", "પહેલાં બાજુ, પછી સૌથી મોટો ખૂણો નક્કી કરો."],
  hf3: ["Grey cells are impossible. Skip them.", "स्लेटी खाने असंभव हैं। उन्हें छोड़ो।", "રાખોડી ખાના અશક્ય છે. તેમને છોડો."],
  hp1: ["Look at the biggest angle in the figure.", "आकृति का सबसे बड़ा कोण देखो।", "આકૃતિનો સૌથી મોટો ખૂણો જુઓ."],
  hl2: ["Take 90 away from 180.", "180 में से 90 घटाओ।", "180 માંથી 90 બાદ કરો."],
  hc1: ["Equilateral means three equal angles.", "समबाहु में तीनों कोण बराबर होते हैं।", "સમબાજુમાં ત્રણેય ખૂણા સરખા હોય છે."],
  hc2: ["Three equal angles add to 180.", "तीन बराबर कोणों का योग 180 है।", "ત્રણ સરખા ખૂણાનો સરવાળો 180 છે."],
  hc3: ["That is 60 each, never 90.", "यानी हर एक 60, कभी 90 नहीं।", "એટલે દરેક 60, ક્યારેય 90 નહીં."],
  hk1: ["Count the grey cells first.", "पहले स्लेटी खाने गिनो।", "પહેલાં રાખોડી ખાના ગણો."],
  hk2: ["Take them away from the 9 cells.", "उन्हें 9 खानों में से घटाओ।", "તેમને 9 ખાનામાંથી બાદ કરો."],
  /* working */
  wSum: ["The three angles add up to 180.", "तीनों कोणों का योग 180 होता है।", "ત્રણેય ખૂણાનો સરવાળો 180 થાય."],
  wEq1: ["Three equal sides: equilateral.", "तीन बराबर भुजाएँ: समबाहु।", "ત્રણ સરખી બાજુ: સમબાજુ."],
  wEq2: ["60 + 60 + 60 = 180, all under 90: acute.", "60 + 60 + 60 = 180, सब 90 से कम: न्यूनकोण।", "60 + 60 + 60 = 180, બધા 90 થી નાના: લઘુકોણ."],
  wIso: ["Two equal sides: isosceles.", "दो बराबर भुजाएँ: समद्विबाहु।", "બે સરખી બાજુ: સમદ્વિબાજુ."],
  wIsoR: ["45 + 45 + 90 = 180: one right angle.", "45 + 45 + 90 = 180: एक समकोण।", "45 + 45 + 90 = 180: એક કાટકોણ."],
  wIsoO: ["30 + 30 + 120 = 180: one obtuse angle.", "30 + 30 + 120 = 180: एक अधिक कोण।", "30 + 30 + 120 = 180: એક ગુરુકોણ."],
  wSca: ["Three different sides: scalene.", "तीन अलग भुजाएँ: विषमबाहु।", "ત્રણ જુદી બાજુ: વિષમબાજુ."],
  wScaA: ["50 + 60 + 70 = 180: all under 90.", "50 + 60 + 70 = 180: सब 90 से कम।", "50 + 60 + 70 = 180: બધા 90 થી નાના."],
  wR4a: ["Equilateral: all three angles are 60.", "समबाहु: तीनों कोण 60 हैं।", "સમબાજુ: ત્રણેય ખૂણા 60 છે."],
  wR4b: ["A right angle leaves only 90 to share.", "समकोण के बाद बाँटने को सिर्फ़ 90 बचता है।", "કાટકોણ પછી વહેંચવા માટે ફક્ત 90 બચે."],
  wR4c: ["Two angles of 60 make 120: too much.", "60 के दो कोण 120 होते हैं: बहुत ज़्यादा।", "60 ના બે ખૂણા 120 થાય: ખૂબ વધારે."],
  wR6a: ["Two right or two obtuse angles use 180 or more.", "दो समकोण या दो अधिक कोण 180 या उससे अधिक लेते हैं।", "બે કાટકોણ કે બે ગુરુકોણ 180 કે વધુ લે છે."],
  wR6b: ["So a triangle has at most one of them.", "इसलिए त्रिभुज में इनमें से अधिकतम एक होता है।", "તેથી ત્રિકોણમાં તેમાંથી વધુમાં વધુ એક હોય."],
  wR6c: ["Equilateral cannot be right or obtuse: 7 cells.", "समबाहु समकोण या अधिक कोण नहीं हो सकता: 7 खाने।", "સમબાજુ કાટકોણ કે ગુરુકોણ ન હોય: 7 ખાના."]
});

var TCK = 34, TCW = 698, TCN = ["nEq", "nIso", "nSca"], TCA = ["nAcu", "nRig", "nObt"], TCMEM = {}, TCD = null;
var TC = { cx: 0, cy: 0, x0: 0, x1: 0, y0: 0, y1: 0, px: 0, py: 0, pw: 0, ph: 0, at: 0, ab: 0, tx: 0, ty: 0, rowH: 104 };

/* a triangle from two base angles (degrees) and the base AB (cm), centred on its box; A bottom left, B bottom right, C above */
function triFrom(a, b, base) {
  var c = 180 - a - b, side = base * Math.sin(b * D2R) / Math.sin(c * D2R), C = [side * Math.cos(a * D2R), -side * Math.sin(a * D2R)];
  var t = [[0, 0], [base, 0], C], mx = (Math.min(0, base, C[0]) + Math.max(0, base, C[0])) / 2, my = (Math.min(0, C[1]) + Math.max(0, C[1])) / 2;
  return t.map(function (p) { return [+(p[0] - mx).toFixed(4), +(p[1] - my).toFixed(4)]; });
}
var TC_CANON = { 0: [60, 60, 5], 3: [55, 55, 5.2], 4: [45, 45, 5.6], 5: [30, 30, 6.9], 6: [50, 60, 5.4], 7: [30, 60, 5.6], 8: [25, 35, 6] };
function tcCanon(key) { var c = TC_CANON[key]; return triFrom(c[0], c[1], c[2]); }
function tcClone(t) { return t.map(function (p) { return [p[0], p[1]]; }); }
function tcPt(p) { return [TC.cx + p[0] * TCK, TC.cy + p[1] * TCK]; }
function tcCm(p) { return [(p[0] - TC.cx) / TCK, (p[1] - TC.cy) / TCK]; }
function tcSides(t) { return [dist(t[1], t[2]), dist(t[2], t[0]), dist(t[0], t[1])]; }   /* a, b, c: each opposite the corner of the same index */
function tcAngles(t) {
  return [0, 1, 2].map(function (i) { var j = (i + 1) % 3, k = (i + 2) % 3; return Math.abs(angDiff(angOf(t[i], t[k]), angOf(t[i], t[j]))); });
}
/* what the figure shows: sides to 0.1 cm (equal sides show the same number), whole-degree angles that add to 180, and the two names */
function tcInfo(t) {
  var s = tcSides(t), A = tcAngles(t), eq = function (u, v) { return Math.abs(u - v) < 0.03; }, d = s.map(function (v) { return Math.round(v * 10) / 10; });
  var e01 = eq(s[0], s[1]), e12 = eq(s[1], s[2]), e02 = eq(s[0], s[2]), sc, ang, eqS = [], p, q, r;
  if (e01 && e12) { sc = 0; d = [d[0], d[0], d[0]]; ang = [60, 60, 60]; eqS = [0, 1, 2]; }
  else if (e01 || e12 || e02) {
    sc = 1; p = e01 ? 0 : e12 ? 1 : 0; q = e01 ? 1 : 2; r = 3 - p - q; d[q] = d[p]; eqS = [p, q];
    var base = Math.round((A[p] + A[q]) / 2); ang = []; ang[p] = base; ang[q] = base; ang[r] = 180 - 2 * base;
  } else {
    sc = 2; var f = A.map(Math.floor), rem = 180 - f[0] - f[1] - f[2], ord = [0, 1, 2].sort(function (x, y) { return (A[y] - f[y]) - (A[x] - f[x]); }), i;
    for (i = 0; i < rem; i++) f[ord[i]]++; ang = f;
  }
  var mx = Math.max(ang[0], ang[1], ang[2]), ac = mx > 90 ? 2 : mx === 90 ? 1 : 0;
  return { s: d, ang: ang, sc: sc, ac: ac, key: sc * 3 + ac, eqS: eqS, mx: mx };
}
function tcRep(t, i, q) { var c = t.slice(); c[i] = q; return c; }
function tcValid(t, i) {   /* no sliver, no tiny side, and the moved corner stays on the sheet */
  var s = tcSides(t), A = tcAngles(t), q = tcPt(t[i]), k;
  for (k = 0; k < 3; k++) if (s[k] < 2.5 || A[k] < 22) return false;
  return q[0] >= TC.x0 && q[0] <= TC.x1 && q[1] >= TC.y0 && q[1] <= TC.y1;
}
function tcFree(t, i, p) { var q = [Math.round(p[0] * 4) / 4, Math.round(p[1] * 4) / 4]; return tcValid(tcRep(t, i, q), i) ? q : null; }
/* the rails a corner clicks onto when the other two stay put: equal to a neighbour, equal to the other, a right angle at each corner;
   a place where two rails cross (equilateral, 45-45-90, ...) pulls harder than one rail */
function tcSnap(t, i, p) {
  var P = t[(i + 1) % 3], Q = t[(i + 2) % 3], d = dist(P, Q), u = unitP(subP(Q, P)), nv = [-u[1], u[0]], M = midP(P, Q);
  var lines = [[M, nv], [P, nv], [Q, nv]], circs = [[P, d], [Q, d], [M, d / 2]], c1 = [], c2 = [];
  lines.forEach(function (l) {
    c1.push(footOf(p, l[0], addP(l[0], l[1])));
    circs.forEach(function (c) { lineCircle(l[0], addP(l[0], l[1]), c[0], c[1]).forEach(function (q) { c2.push(q); }); });
  });
  circs.forEach(function (c, ci) {
    var v = subP(p, c[0]), n = Math.hypot(v[0], v[1]) || 1, b; c1.push(addP(c[0], mulP(v, c[1] / n)));
    for (b = ci + 1; b < 3; b++) circleCircle(c[0], c[1], circs[b][0], circs[b][1]).forEach(function (q) { c2.push(q); });
  });
  function best(cs, tol) {
    var bq = null, bd = 1e9; cs.forEach(function (q) { var dd = dist(q, p); if (dd <= tol && dd < bd && tcValid(tcRep(t, i, q), i)) { bq = q; bd = dd; } }); return bq;
  }
  return best(c2, 0.8) || best(c1, 0.4) || tcFree(t, i, p);
}
function tcFound(w) {   /* the table cells that hold a triangle now (key = side name * 3 + angle name) */
  var f = {}, i = S.i;
  RR.forEach(function (x, j) { if (x.key != null && (j < i || (j === i && S.closed))) f[x.key] = 1; });
  (w.added || []).forEach(function (k) { f[k] = 1; });
  return f;
}
function tcImp() { var i = S.i, o = {}; if (i > 3 || (i === 3 && S.closed)) o[1] = 1; if (i >= 5) { o[1] = 1; o[2] = 1; } return o; }
function tcMissing(w) { var f = tcFound(w); return [0, 3, 4, 5, 6, 7, 8].filter(function (k) { return !f[k]; }); }
function tcName(sc, ac) { return { s: tr(TCN[sc]), a: tr(TCA[ac]) }; }
function tcAdd() {
  var w = S.w, f = tcInfo(w.tri), found = tcFound(w);
  if (found[f.key]) { softMiss(tr("eHave")); return; }
  w.added.push(f.key); TCMEM[f.key] = tcClone(w.tri); sfx.pop(); say(tr("eAdd", tcName(f.sc, f.ac)), "good");
}

var RR = [
  { steps: ["build", "pickAng"], key: 0, tgt: { s: 0, a: null }, init: triFrom(75, 50, 5.2), rm: "rEq", hb2: "hbEq2", hb3: "hbEq3", w: ["wEq1", "wEq2", "wSum"], tk: "tEq" },
  { steps: ["build", "name"], key: 4, tgt: { s: 1, a: 1 }, init: triFrom(62, 48, 5.4), rm: "rIsoR", hb2: "hbIsoR2", hb3: "hbIsoR3", w: ["wIso", "wIsoR", "wSum"], tk: "tIsoR" },
  { steps: ["build", "name"], key: 5, tgt: { s: 1, a: 2 }, init: triFrom(58, 58, 5), rm: "rIsoO", hb2: "hbIsoO2", hb3: "hbIsoO3", w: ["wIso", "wIsoO", "wSum"], tk: "tIsoO" },
  { steps: ["try", "pickLeft", "pickCan"], key: null, tgt: { s: 0, a: null }, init: triFrom(35, 55, 4.6), w: ["wR4a", "wR4b", "wR4c"], tk: "tTry" },
  { steps: ["build", "name"], key: 6, tgt: { s: 2, a: 0 }, init: triFrom(45, 45, 5.6), rm: "rScaA", hb2: "hbScaA2", hb3: "hbScaA3", w: ["wSca", "wScaA", "wSum"], tk: "tScaA" },
  { steps: ["fill", "pickCount"], key: null, init: triFrom(80, 55, 5.2), w: ["wR6a", "wR6b", "wR6c"], tk: "tFill" }
];

/* ---- drawing parts ---- */
function tcLayout(bw, bh, id) {
  var pick = isPick(id), fill = id === "fill";
  TC.px = 44; TC.py = 38; TC.ph = bh - 76; TC.pw = pick ? bw - 88 : bw - 88 - TCW - 18;
  TC.tx = pick ? (bw - TCW) / 2 : bw - 44 - TCW; TC.ty = 38; TC.rowH = clampN((bh - 76 - 104 - 18) / 3, 84, 112);
  TC.at = TC.py + 68; TC.ab = TC.py + TC.ph - 64; TCK = clampN(Math.floor((TC.ab - TC.at - 116) / 6), 30, 46);
  TC.cx = TC.px + (TC.pw - (fill ? 160 : 0)) / 2; TC.cy = (TC.at + TC.ab) / 2;
  TC.x0 = TC.px + 62; TC.x1 = TC.px + TC.pw - 62 - (fill ? 180 : 0); TC.y0 = TC.at + 58; TC.y1 = TC.ab - 58;
}
function tcMini(g, t, cx, cy, size, ac) {
  var xs = t.map(function (p) { return p[0]; }), ys = t.map(function (p) { return p[1]; }), w0 = Math.max.apply(null, xs) - Math.min.apply(null, xs), h0 = Math.max.apply(null, ys) - Math.min.apply(null, ys);
  var k = size / Math.max(w0, h0, 0.1), mx = (Math.max.apply(null, xs) + Math.min.apply(null, xs)) / 2, my = (Math.max.apply(null, ys) + Math.min.apply(null, ys)) / 2;
  var pts = t.map(function (p) { return [cx + (p[0] - mx) * k, cy + (p[1] - my) * k]; });
  var col = ac === 1 ? C.good : ac === 2 ? C.coral : C.accent;
  el("path", { d: pathOf(pts), fill: ac === 1 ? C.goodPale : ac === 2 ? "#FCE4E0" : C.accentPale, stroke: col, "stroke-width": 4, "stroke-linejoin": "round", "pointer-events": "none" }, g);
}
function tcTable(g, id, w) {
  var X = TC.tx, Y = TC.ty, rh = TC.rowH, hh = 104, cw = 148, rw = 236, gp = 6, i, j, pick = id === "name" && !S.closed;
  var found = tcFound(w), imp = tcImp(), live = (id === "try" || id === "fill") ? tcInfo(w.tri).key : -1;
  txt(g, tr("hSides"), X + 14, Y + 42, { size: "micro", weight: REG, fill: C.inkSoft, maxw: rw - 60, sizes: ["micro"] });
  el("path", { d: "M" + (X + rw - 26) + " " + (Y + 28) + " v22 m-9 -10 l9 10 l9 -10", fill: "none", stroke: C.inkSoft, "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
  txt(g, tr("hAngles"), X + 14, Y + 86, { size: "micro", weight: REG, fill: C.inkSoft, maxw: rw - 60, sizes: ["micro"] });
  el("path", { d: "M" + (X + rw - 38) + " " + (Y + 76) + " h22 m-10 -9 l10 9 l-10 9", fill: "none", stroke: C.inkSoft, "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
  function head(x, y, ww, hhh, key, sel, fn, idn) {
    if (pick) { bbtn(g, idn, tr(key), x, y, ww, hhh, tr(key), fn, { kind: "ghost", selected: sel, size: "label", sizes: ["label", "micro"], dim: false }); return; }
    el("rect", { x: x, y: y, width: ww, height: hhh, rx: 26, fill: C.accentPale, stroke: C.hair, "stroke-width": 3 }, g);
    txt(g, tr(key), x + ww / 2, y + hhh / 2 + T.label * 0.35, { size: "label", anchor: "middle", fill: C.accentDark, maxw: ww - 24, sizes: ["label", "micro"] });
  }
  for (j = 0; j < 3; j++) head(X + rw + gp + j * (cw + gp), Y, cw, hh, TCA[j], w.an === j, (function (k) { return function () { w.an = k; sfx.tick(); }; })(j), "an:" + j);
  for (i = 0; i < 3; i++) {
    var cy0 = Y + hh + gp + i * (rh + gp);
    head(X, cy0, rw, rh, TCN[i], w.sn === i, (function (k) { return function () { w.sn = k; sfx.tick(); }; })(i), "sn:" + i);
    for (j = 0; j < 3; j++) {
      var cx0 = X + rw + gp + j * (cw + gp), key = i * 3 + j, on = pick && (w.sn === i || w.an === j);
      if (imp[key]) {
        var b = bbtn(g, "imp:" + key, "impossible", cx0, cy0, cw, rh, null, function () { say(tr("eImp"), "info"); }, { kind: "ghost", dim: false });
        el("rect", { x: cx0, y: cy0, width: cw, height: rh, rx: 26, fill: "#E9EDF2", stroke: C.hair, "stroke-width": 3, "pointer-events": "none" }, b);
        el("path", { d: "M" + (cx0 + cw / 2 - 20) + " " + (cy0 + rh / 2 - 20) + " l40 40 m0 -40 l-40 40", stroke: C.inkSoft, "stroke-width": 7, "stroke-linecap": "round", "pointer-events": "none" }, b);
        continue;
      }
      el("rect", { x: cx0, y: cy0, width: cw, height: rh, rx: 26, fill: found[key] ? C.goodPale : on ? C.accentPale : "#fff", stroke: found[key] ? C.good : C.hair, "stroke-width": found[key] ? 4 : 3 }, g);
      if (found[key]) tcMini(g, TCMEM[key] || tcCanon(key), cx0 + cw / 2, cy0 + rh / 2, Math.min(rh - 30, 88), key % 3);
      if (pick && w.sn === i && w.an === j) el("rect", { x: cx0 + 4, y: cy0 + 4, width: cw - 8, height: rh - 8, rx: 22, fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "4 12", "stroke-linecap": "round", "pointer-events": "none" }, g);
      if (live === key) el("rect", { x: cx0 + 3, y: cy0 + 3, width: cw - 6, height: rh - 6, rx: 23, fill: "none", stroke: C.purple, "stroke-width": 6, "pointer-events": "none" }, g);
    }
  }
}
function tcSlot(g, x, y, ww, text, st) {
  el("rect", { x: x, y: y, width: ww, height: 52, rx: 26, fill: "#fff", stroke: st === "no" ? C.coral : st === "ok" ? C.good : C.hair, "stroke-width": 3 }, g);
  txt(g, text, x + 20, y + 36, { size: "micro", fill: C.ink, maxw: ww - (st ? 76 : 40), sizes: ["micro"] });
  if (st === "ok") tickMark(g, x + ww - 34, y + 27, 18, C.good);
  if (st === "no") el("path", { d: "M" + (x + ww - 44) + " " + (y + 17) + " l20 20 m0 -20 l-20 20", stroke: C.coral, "stroke-width": 5, "stroke-linecap": "round" }, g);
}
function tcHalo(t) { t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t; }
function tcCmS(v) { return fmt(v, 1) + " " + tr("cm"); }
function tcSideMsg(r, f) { return { a: fmt(f.s[0], 1), b: fmt(f.s[1], 1), c: fmt(f.s[2], 1), n: tr(TCN[r.tgt.s]) }; }
function tcAngMsg(f) { return { a: f.ang[0], b: f.ang[1], c: f.ang[2] }; }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    if (r === RR[0]) TCMEM = {};
    return { tri: tcClone(r.init), moved: false, sn: -1, an: -1, sawEq: false, added: [] };
  },
  task: function (r, id, w) {
    if (id === "pickAng") { var f = tcInfo(w.tri); return tr("tPAng", tcAngMsg(f)); }
    return tr({ build: r.tk, name: "tName", try: "tTry", fill: "tFill", pickLeft: "tLeft", pickCan: "tCan", pickCount: "tCount" }[id]);
  },
  say: function (r, id) { return tr(id === "build" ? "sBuild" : id === "name" ? "sName" : id === "try" ? "sTry" : id === "fill" ? "sFill" : "sPick"); },
  ready: function (r, id, w) {
    if (id === "build" || id === "try") return !!w.moved;
    if (id === "name") return w.sn >= 0 && w.an >= 0;
    if (id === "fill") return tcMissing(w).length === 0;
    return true;
  },
  judge: function (r, id, w) {
    var f = tcInfo(w.tri);
    if (id === "build") {
      var okS = f.sc === r.tgt.s, okA = r.tgt.a == null || f.ac === r.tgt.a;
      if (okS && okA) { TCMEM[r.key] = tcClone(w.tri); return null; }
      return { okS: okS, f: f };
    }
    if (id === "name") return w.sn === f.sc && w.an === f.ac ? null : { s: w.sn !== f.sc, an: w.an, f: f };
    if (id === "try") return w.sawEq ? null : { f: f };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "build") { w.tri = tcCanon(r.key); w.moved = true; TCMEM[r.key] = tcClone(w.tri); }
    if (id === "name") { var f = tcInfo(w.tri); w.sn = f.sc; w.an = f.ac; }
    if (id === "try") { w.tri = tcCanon(0); w.moved = true; w.sawEq = true; }
    if (id === "fill") tcMissing(w).forEach(function (k) { w.added.push(k); TCMEM[k] = tcCanon(k); });
  },
  pick: function (r, id) {
    if (id === "pickAng") return { opts: [tr("oRig"), tr("oAcu"), tr("oObt")], ans: tr("oAcu") };
    if (id === "pickLeft") return { opts: ["180", "90", "60"], ans: "90" };
    if (id === "pickCan") return { opts: [tr("oSome"), tr("oNever"), tr("oAlways")], ans: tr("oNever") };
    return { opts: ["5", "7", "9"], ans: "7" };
  },
  truth: function (r) {
    var last = r.steps[r.steps.length - 1];
    if (isPick(last)) return this.pick(r, last).ans;
    return r.key != null ? tr(TCN[Math.floor(r.key / 3)]) + " / " + tr(TCA[r.key % 3]) : "";
  },
  msg: function (r, id, kind, j) {
    if (id === "build") {
      if (kind === "right") return tr(r.rm);
      if (kind === "ans") return tr("aBuild", tcName(Math.floor(r.key / 3), r.key % 3));
      if (!j.okS) return tr("mSide", tcSideMsg(r, j.f));
      return tr(r.tgt.a === 1 ? "mAngR" : r.tgt.a === 2 ? "mAngO" : "mAngA", tcAngMsg(j.f));
    }
    if (id === "name") {
      var f = tcInfo(S.w.tri);
      if (kind === "right") return tr("rName", tcName(f.sc, f.ac));
      if (kind === "ans") return tr("aName", tcName(f.sc, f.ac));
      if (j.s) return tr("mNameS", { a: fmt(f.s[0], 1), b: fmt(f.s[1], 1), c: fmt(f.s[2], 1) });
      if (j.an === 0 && f.ac > 0) return tr("mAcute", { m: f.mx });
      return tr("mNameA", tcAngMsg(f));
    }
    if (id === "try") return kind === "right" ? tr("rTry") : kind === "ans" ? tr("aTry") : tr("mTry");
    if (id === "fill") return kind === "right" ? tr("rFill") : kind === "ans" ? tr("aFill") : tr("mFill", { n: tcMissing(S.w).length });
    if (kind === "ans") return tr("aPick");
    if (kind === "miss") return tr("mPick");
    return tr({ pickAng: "rAng", pickLeft: "rLeft", pickCan: "rCan", pickCount: "rCnt" }[id]);
  },
  hints: function (r, id) {
    if (id === "build") return [tr("hb1"), tr(r.hb2), tr(r.hb3)];
    if (id === "name") return [tr("hn1"), tr("hn2"), tr("hn3")];
    if (id === "try") return [tr("ht1"), tr("ht2"), tr("ht3")];
    if (id === "fill") return [tr("hf1"), tr("hf2"), tr("hf3")];
    if (id === "pickAng") return [tr("hp1"), tr("hn3")];
    if (id === "pickLeft") return [tr("wSum"), tr("hl2")];
    if (id === "pickCan") return [tr("hc1"), tr("hc2"), tr("hc3")];
    return [tr("hk1"), tr("hk2")];
  },
  working: function (r) { return r.w.map(function (k) { return tr(k); }); },
  snap: function (r, w, id) {
    var f = tcInfo(w.tri), o = { sidesCm: f.s, anglesDeg: f.ang, vertices: w.tri.map(function (p) { return [+p[0].toFixed(2), +p[1].toFixed(2)]; }), tableFilled: Object.keys(tcFound(w)).map(Number), chosenSide: w.sn, chosenAngle: w.an };
    if (S.closed || id === "try" || id === "fill") { o.sideName = f.sc; o.angleName = f.ac; }
    return o;
  },
  solve: function (r, id, w) {
    if (id === "build") { w.tri = tcCanon(r.key); w.moved = true; }
    if (id === "name") { var f = tcInfo(w.tri); w.sn = f.sc; w.an = f.ac; }
    if (id === "try") { w.tri = tcCanon(0); w.moved = true; w.sawEq = true; }
    if (id === "fill") this.reveal(r, id, w);
  },
  wrong: function (r, id, w) {
    if (id === "build") { w.tri = tcClone(r.init); w.moved = true; }
    if (id === "name") { var f = tcInfo(w.tri); w.sn = (f.sc + 1) % 3; w.an = f.ac === 0 ? 1 : 0; }
    if (id === "try") { w.tri = tcClone(r.init); w.moved = true; w.sawEq = false; }
  },
  introArt: function (g, x, y, w, h) { var t = triFrom(60, 60, 5).map(function (p) { return [x + w / 2 + p[0] * 40, y + h / 2 + p[1] * 40]; }); el("path", { d: pathOf(t), fill: C.accentPale, stroke: C.accent, "stroke-width": 6, "stroke-linejoin": "round" }, g); },
  pointer: function (kind, x, y, name) {
    var w = S.w, id = stepId();
    if (id !== "build" && id !== "try" && id !== "fill" && id !== "name") return;
    if (kind === "down") {
      var m = /^v([012])$/.exec(name); if (!m) { TCD = null; return; }
      var v = tcPt(w.tri[+m[1]]); TCD = { i: +m[1], dx: v[0] - x, dy: v[1] - y }; return;
    }
    if (kind === "move" && TCD) {
      var q = tcSnap(w.tri, TCD.i, tcCm([x + TCD.dx, y + TCD.dy])); if (!q) return;
      var was = tcInfo(w.tri).sc === 0; w.tri[TCD.i] = [+q[0].toFixed(4), +q[1].toFixed(4)]; w.moved = true;
      var isEq = tcInfo(w.tri).sc === 0; if (isEq && !was) { sfx.pop(); if (id === "try") { w.sawEq = true; say(tr("mEqNow"), "good"); } }
    } else if (kind === "up" || kind === "cancel") TCD = null;
  },
  geo: function () {
    var w = S.w; return { k: TCK, handles: w.tri.map(tcPt), bounds: [TC.x0, TC.x1, TC.y0, TC.y1], tri: w.tri, info: tcInfo(w.tri) };
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pick = isPick(id), f = tcInfo(w.tri), i, X, Y, PW, PH, pts;
    tcLayout(bw, bh, id);
    if (id === "pickCount") { tcTable(g, id, w); return; }
    X = TC.px; Y = TC.py; PW = TC.pw; PH = TC.ph; pts = w.tri.map(tcPt);
    paperSheet(g, X, Y, PW, PH);
    /* the dot grid: one dot per cm, so a length can be counted */
    var dd = "", xx, yy;
    for (xx = TC.cx - Math.floor((TC.cx - X - 24) / TCK) * TCK; xx <= X + PW - 24; xx += TCK) for (yy = TC.cy - Math.floor((TC.cy - TC.at) / TCK) * TCK; yy <= TC.ab + 6; yy += TCK) dd += "M" + xx.toFixed(1) + " " + yy.toFixed(1) + "h0.01";
    el("path", { d: dd, stroke: "#C9D1DC", "stroke-width": 5, "stroke-linecap": "round", fill: "none", "pointer-events": "none" }, g);
    /* the strip above the sheet: a legend while building, the two name slots while naming, the live names while exploring */
    var sw = (PW - 36 - 12) / 2, bad = S.tries.name > 0 || S.closed;
    if (id === "name") {
      tcSlot(g, X + 12, Y + 10, sw, tr("slotS", { n: w.sn >= 0 ? tr(TCN[w.sn]) : "–" }), bad && w.sn >= 0 ? (w.sn === f.sc ? "ok" : "no") : null);
      tcSlot(g, X + 24 + sw, Y + 10, sw, tr("slotA", { n: w.an >= 0 ? tr(TCA[w.an]) : "–" }), bad && w.an >= 0 ? (w.an === f.ac ? "ok" : "no") : null);
    } else if (id === "try" || id === "fill") {
      tcSlot(g, X + 12, Y + 10, sw, tr("slotS", { n: tr(TCN[f.sc]) }), null); tcSlot(g, X + 24 + sw, Y + 10, sw, tr("slotA", { n: tr(TCA[f.ac]) }), null);
    } else if (id === "build") {
      equalTicks(g, [X + 40, Y + 36], [X + 84, Y + 36], 1, C.accentDark, 14);
      txt(g, tr("legend"), X + 108, Y + 47, { size: "micro", weight: REG, fill: C.inkSoft, maxw: PW - 140, sizes: ["micro"] });
    }
    /* the triangle */
    var fillCol = f.ac === 1 ? C.goodPale : f.ac === 2 ? "#FCE4E0" : C.accentPale;
    el("path", { d: pathOf(pts), fill: fillCol, "fill-opacity": 0.8, "pointer-events": "none" }, g);
    el("path", { d: pathOf(pts), fill: "none", stroke: "#2B2F3A", "stroke-width": 6, "stroke-linejoin": "round", "pointer-events": "none" }, g);
    f.eqS.forEach(function (e) { equalTicks(g, pts[(e + 1) % 3], pts[(e + 2) % 3], 1, C.accentDark, 16); });
    var cen = [(pts[0][0] + pts[1][0] + pts[2][0]) / 3, (pts[0][1] + pts[1][1] + pts[2][1]) / 3];
    /* angles: a wedge and a number outside the corner; the right angle gets the little square */
    for (i = 0; i < 3; i++) {
      var V = pts[i], P = pts[(i + 1) % 3], Q = pts[(i + 2) % 3], d1 = angOf(V, P), dl = angDiff(angOf(V, Q), d1), a = f.ang[i];
      var col = a === 90 ? C.good : a > 90 ? C.coral : C.accent;
      if (a === 90) {
        var u1 = mulP(unitP(subP(P, V)), 36), u2 = mulP(unitP(subP(Q, V)), 36);
        el("path", { d: pathOf([V, addP(V, u1), addP(addP(V, u1), u2), addP(V, u2)]), fill: col, "fill-opacity": 0.2, "pointer-events": "none" }, g);
        rightAngleMark(g, V, P, Q, 36, col);
      } else {
        el("path", { d: "M" + V[0].toFixed(1) + " " + V[1].toFixed(1) + " " + arcXY(V, 42, d1, d1 + dl).replace("M", "L") + " Z", fill: col, "fill-opacity": 0.2, "pointer-events": "none" }, g);
        el("path", { d: arcXY(V, 42, d1, d1 + dl), fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round", "pointer-events": "none" }, g);
      }
      var lp = polar(V, 62, d1 + dl / 2 + 180);
      tcHalo(txt(g, a + "°", clampN(lp[0], X + 46, X + PW - 46), clampN(lp[1], Y + 84, Y + PH - 76) + 11, { size: "label", anchor: "middle", fill: col }));
    }
    /* sides: the length in a chip beside each side */
    for (i = 0; i < 3; i++) {
      var A1 = pts[(i + 1) % 3], B1 = pts[(i + 2) % 3], mid = midP(A1, B1), u = unitP(subP(B1, A1)), nv = [-u[1], u[0]];
      if (dotP(nv, subP(cen, mid)) > 0) nv = [-nv[0], -nv[1]];
      var cp = addP(mid, mulP(nv, 42)), isEq = f.eqS.indexOf(i) >= 0;
      chip(g, clampN(cp[0], X + 70, X + PW - 70), clampN(cp[1], Y + 92, Y + PH - 80), fmt(f.s[i], 1), { size: "micro", fill: isEq ? C.accentPale : "#fff", stroke: isEq ? C.accent : C.hair });
    }
    /* sum line, Add button */
    txt(g, tr("unitN"), X + 22, Y + PH - 24, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 200, sizes: ["micro"] });
    txt(g, tr("sumL", { a: f.ang[0], b: f.ang[1], c: f.ang[2] }), X + PW - 22, Y + PH - 24, { size: "label", anchor: "end", weight: REG, fill: C.inkSoft, maxw: PW - 270, sizes: ["label", "micro"] });
    if (id === "fill") bbtn(g, "add", "Add", X + PW - 12 - 150, TC.cy - 52, 150, 104, tr("addB"), tcAdd, { kind: "primary", size: "prompt", disabled: S.closed });
    /* the table */
    if (!pick) tcTable(g, id, w);
    /* corner handles last, so nothing sits on top of the press */
    var drag = !pick && !S.closed;
    pts.forEach(function (p, k) {
      var h = grp(g, drag ? { "data-drag": "v" + k } : { "pointer-events": "none" });
      el("circle", { cx: p[0], cy: p[1], r: 44, fill: "transparent" }, h);
      el("circle", { cx: p[0], cy: p[1], r: 27, fill: "#fff", stroke: drag ? C.purple : C.inkSoft, "stroke-width": 5 }, h);
      txt(h, "ABC".charAt(k), p[0], p[1] + 11, { size: "micro", anchor: "middle", fill: drag ? C.purple : C.inkSoft });
    });
  },
  pillKeys: {
    sBuild: 0, sName: 0, sTry: 0, sFill: 0, sPick: 0, rEq: 0, rIsoR: 0, rIsoO: 0, rScaA: 0, rTry: 0, rName: { s: "Equilateral", a: "Obtuse" }, rAng: 0, rLeft: 0, rCan: 0, rCnt: 0, rFill: 0,
    mSide: { a: 4.5, b: 4.5, c: 6.4, n: "Equilateral" }, mAngR: { a: 120, b: 30, c: 30 }, mAngO: { a: 120, b: 30, c: 30 }, mAngA: { a: 120, b: 30, c: 30 }, mTry: 0, mEqNow: 0,
    mNameS: { a: 4.5, b: 4.5, c: 6.4 }, mNameA: { a: 120, b: 30, c: 30 }, mAcute: { m: 120 }, mFill: { n: 3 }, mPick: 0,
    aBuild: { s: "Equilateral", a: "Obtuse" }, aName: { s: "Equilateral", a: "Obtuse" }, aTry: 0, aFill: 0, aPick: 0,
    eAdd: { s: "Equilateral", a: "Obtuse" }, eHave: 0, eImp: 0,
    hb1: 0, hbEq2: 0, hbEq3: 0, hbIsoR2: 0, hbIsoR3: 0, hbIsoO2: 0, hbIsoO3: 0, hbScaA2: 0, hbScaA3: 0, hn1: 0, hn2: 0, hn3: 0, ht1: 0, ht2: 0, ht3: 0,
    hf1: 0, hf2: 0, hf3: 0, hp1: 0, hl2: 0, hc1: 0, hc2: 0, hc3: 0, hk1: 0, hk2: 0, wSum: 0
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "triangle_classifier" });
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
