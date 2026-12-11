// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch14_viral_newtools/class8_ch14_trapezium_joiner.html ("Trapezium Joiner: Two Copies", M2.S19.T19.C154.2D1; the HTML's own id was class8_ch14_trapezium_joiner).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S19.T19.C154.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Trapezium Joiner: Two Copies board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Trapezium Joiner: Two Copies"></svg>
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
/* Trapezium Joiner: Two Copies · M2.S19.T19.C154.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 14 Area.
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
var TOOL_ID = "M2.S19.T19.C154.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Trapezium Joiner: Two Copies
// KEY: trapezium_joiner
// PICS: hero_trapezium

/* NCERT Ganita Prakash Grade 8 ch 14 Area: the area of a trapezium.
   Learning object: COPY a trapezium, TURN the copy half way round and JOIN it to a slanting side. Two copies make a parallelogram with
   base a + b and the same height h, so one trapezium is half of it. Geometry is in cm with y pointing DOWN and the baseline at y = 0;
   the copy is stored as {x, y, rot} (centroid in cm, turn in degrees), so every number on the board is measured from the shapes. */
Object.assign(STR, {
  title: ["Trapezium Joiner: Two Copies", "समलंब चतुर्भुज: दो प्रतियाँ जोड़ो", "સમલંબ ચતુષ્કોણ: બે નકલ જોડો"],
  blurb: ["Copy it. Turn it. Join two trapeziums.", "नकल बनाओ। घुमाओ। दो समलंब जोड़ो।", "નકલ બનાવો. ફેરવો. બે સમલંબ જોડો."],
  finishTitle: ["Two copies make a parallelogram", "दो प्रतियों से बना समांतर चतुर्भुज", "બે નકલથી બન્યો સમાંતર ચતુષ્કોણ"],
  sq: ["sq cm", "वर्ग सेमी", "ચોરસ સેમી"],
  baseW: ["Base", "आधार", "પાયો"], heightW: ["Height", "ऊँचाई", "ઊંચાઈ"], areaW: ["Area", "क्षेत्रफल", "ક્ષેત્રફળ"], yours: ["Your answer", "तुम्हारा उत्तर", "તમારો જવાબ"],
  copyW: ["Copy", "नकल", "નકલ"], turnW: ["Turn", "घुमाओ", "ફેરવો"], turnRead: ["Turn {d}°", "घुमाव {d}°", "ફેરવણી {d}°"],
  /* the task card */
  tShape: ["Two copies will be joined. Predict the new shape.", "दो प्रतियाँ जोड़ी जाएँगी। नई आकृति का अनुमान लगाओ।", "બે નકલ જોડાશે. નવી આકૃતિનું અનુમાન કરો."],
  tJoin: ["Copy it. Turn the copy half way. Join the slanting sides.", "नकल बनाओ। उसे आधा घुमाओ। तिरछी भुजाएँ जोड़ो।", "નકલ બનાવો. તેને અડધી ફેરવો. ત્રાંસી બાજુઓ જોડો."],
  tSlant: ["Both slants lean the same way. Join two copies.", "दोनों तिरछी भुजाएँ एक ही ओर झुकी हैं। दो प्रतियाँ जोड़ो।", "બંને ત્રાંસી બાજુ એક જ તરફ નમેલી છે. બે નકલ જોડો."],
  tBase: ["Predict the base of the joined parallelogram.", "जुड़े समांतर चतुर्भुज के आधार का अनुमान लगाओ।", "જોડાયેલા સમાંતર ચતુષ્કોણના પાયાનું અનુમાન કરો."],
  tStill: ["Is the joined shape still a parallelogram?", "क्या जुड़ी आकृति अब भी समांतर चतुर्भुज है?", "શું જોડાયેલી આકૃતિ હજી સમાંતર ચતુષ્કોણ છે?"],
  tHalf: ["What is the area of ONE trapezium?", "एक समलंब चतुर्भुज का क्षेत्रफल कितना है?", "એક સમલંબ ચતુષ્કોણનું ક્ષેત્રફળ કેટલું છે?"],
  tGrow: ["Keep a and b. If h doubles, what happens to the area?", "a और b वही रहें। h दोगुनी हो तो क्षेत्रफल का क्या होगा?", "a અને b એ જ રહે. h બમણી થાય તો ક્ષેત્રફળનું શું થાય?"],
  tHeight: ["Change only h. Make it {t}.", "सिर्फ़ h बदलो। इसे {t} करो।", "ફક્ત h બદલો. તેને {t} કરો."],
  tAt: ["Now h is {h}. What is the area of the trapezium?", "अब h = {h} है। समलंब चतुर्भुज का क्षेत्रफल कितना है?", "હવે h = {h} છે. સમલંબ ચતુષ્કોણનું ક્ષેત્રફળ કેટલું છે?"],
  tSum: ["For area {A}, what must (a + b) × h be?", "क्षेत्रफल {A} के लिए (a + b) × h कितना होना चाहिए?", "ક્ષેત્રફળ {A} માટે (a + b) × h કેટલું હોવું જોઈએ?"],
  tBuild: ["Build a trapezium with area {A}.", "क्षेत्रफल {A} वाला समलंब चतुर्भुज बनाओ।", "ક્ષેત્રફળ {A} વાળો સમલંબ ચતુષ્કોણ બનાવો."],
  tDrop: ["Drop two heights from the top corners to the base.", "ऊपर के कोनों से आधार पर दो ऊँचाइयाँ गिराओ।", "ઉપરના ખૂણાથી પાયા પર બે ઊંચાઈ ઉતારો."],
  tParts: ["Rectangle and two triangles: what is the total area?", "आयत और दो त्रिभुज: कुल क्षेत्रफल कितना है?", "લંબચોરસ અને બે ત્રિકોણ: કુલ ક્ષેત્રફળ કેટલું છે?"],
  tCmp: ["Compare with ({a} + {b}) × {h} ÷ 2.", "({a} + {b}) × {h} ÷ 2 से तुलना करो।", "({a} + {b}) × {h} ÷ 2 સાથે સરખાવો."],
  /* the answer buttons */
  oPara: ["Parallelogram", "समांतर चतुर्भुज", "સમાંતર ચતુષ્કોણ"], oRect: ["Rectangle", "आयत", "લંબચોરસ"], oTri: ["Triangle", "त्रिभुज", "ત્રિકોણ"],
  oDouble: ["It doubles", "दोगुना हो जाता है", "બમણું થાય છે"], oSameArea: ["It stays the same", "वही रहता है", "એ જ રહે છે"], oHalves: ["It halves", "आधा हो जाता है", "અડધું થાય છે"],
  oYesPara: ["Yes, a parallelogram", "हाँ, समांतर चतुर्भुज", "હા, સમાંતર ચતુષ્કોણ"], oNoSix: ["No, it has six sides", "नहीं, इसकी छह भुजाएँ हैं", "ના, તેને છ બાજુ છે"], oNoTrap: ["No, it is a trapezium", "नहीं, यह समलंब है", "ના, તે સમલંબ છે"],
  oSame: ["The same", "बराबर", "સરખું"], oLess: ["Smaller", "छोटा", "નાનું"], oMore: ["Bigger", "बड़ा", "મોટું"],
  /* what the pill says before the child acts */
  sayShape: ["Pick the shape the two copies make.", "दोनों प्रतियों से बनी आकृति चुनो।", "બંને નકલથી બનતી આકૃતિ પસંદ કરો."],
  sayJoin: ["Press Copy, then turn and join it.", "नकल दबाओ, फिर घुमाओ और जोड़ो।", "નકલ દબાવો, પછી ફેરવો અને જોડો."],
  sayBase: ["Think which sides lie along the base.", "सोचो कौन-सी भुजाएँ आधार पर होंगी।", "વિચારો કઈ બાજુઓ પાયા પર આવશે."],
  sayHalf: ["Use the parallelogram. Then take half.", "समांतर चतुर्भुज से सोचो। फिर आधा लो।", "સમાંતર ચતુષ્કોણથી વિચારો. પછી અડધું લો."],
  sayPick: ["Look at the figure. Pick an answer.", "आकृति देखो। उत्तर चुनो।", "આકૃતિ જુઓ. જવાબ પસંદ કરો."],
  sayHeight: ["Press + or − to change h.", "h बदलने के लिए + या − दबाओ।", "h બદલવા + કે − દબાવો."],
  sayBuild: ["Change a, b and h. Watch the area.", "a, b और h बदलो। क्षेत्रफल देखो।", "a, b અને h બદલો. ક્ષેત્રફળ જુઓ."],
  sayDrop: ["Slide each dot under a top corner.", "हर बिंदु को ऊपर के कोने के नीचे खिसकाओ।", "દરેક બિંદુને ઉપરના ખૂણા નીચે સરકાવો."],
  /* feedback */
  mCopy: ["Copy made. Now turn it half way round.", "नकल बन गई। अब उसे आधा घुमाओ।", "નકલ બની. હવે તેને અડધી ફેરવો."],
  mNoTurn: ["Not a parallelogram yet. Turn the copy.", "अभी समांतर चतुर्भुज नहीं। नकल घुमाओ।", "હજી સમાંતર ચતુષ્કોણ નથી. નકલ ફેરવો."],
  mSnap: ["{x}° + {y}° = 180°. The edges run straight.", "{x}° + {y}° = 180°। किनारे सीधे चलते हैं।", "{x}° + {y}° = 180°. ધાર સીધી ચાલે છે."],
  mLive: ["h = {h}. Parallelogram area {P}.", "h = {h}। समांतर चतुर्भुज का क्षेत्रफल {P}।", "h = {h}. સમાંતર ચતુષ્કોણનું ક્ષેત્રફળ {P}."],
  mLive2: ["a + b = {s}, h = {h}. Area {P}.", "a + b = {s}, h = {h}। क्षेत्रफल {P}।", "a + b = {s}, h = {h}. ક્ષેત્રફળ {P}."],
  mFoot: ["Straight down: a right angle. Height {h}.", "सीधा नीचे: समकोण। ऊँचाई {h}।", "સીધું નીચે: કાટખૂણો. ઊંચાઈ {h}."],
  rJoin: ["Joined! Base {B}, height {h}.", "जुड़ गया! आधार {B}, ऊँचाई {h}।", "જોડાયું! પાયો {B}, ઊંચાઈ {h}."],
  rShape: ["Right! Opposite sides stay parallel.", "सही! सामने की भुजाएँ समांतर रहती हैं।", "સાચું! સામસામેની બાજુ સમાંતર રહે છે."],
  rStill: ["Right! Still a parallelogram, base a + b.", "सही! अब भी समांतर चतुर्भुज, आधार a + b।", "સાચું! હજી સમાંતર ચતુષ્કોણ, પાયો a + b."],
  rBase: ["Right! The base is a + b.", "सही! आधार a + b है।", "સાચું! પાયો a + b છે."],
  rHalf: ["Right! Half of {P} is {T}.", "सही! {P} का आधा {T} है।", "સાચું! {P} નું અડધું {T} છે."],
  rGrow: ["Right! Twice the height, twice the area.", "सही! दोगुनी ऊँचाई, दोगुना क्षेत्रफल।", "સાચું! બમણી ઊંચાઈ, બમણું ક્ષેત્રફળ."],
  rHeight: ["h = {h}. The area went from {x} to {y}.", "h = {h}। क्षेत्रफल {x} से {y} हो गया।", "h = {h}. ક્ષેત્રફળ {x} થી {y} થયું."],
  rSum: ["Right! (a + b) × h = {P}.", "सही! (a + b) × h = {P}।", "સાચું! (a + b) × h = {P}."],
  rBuild: ["Built! {a}, {b} and {h} give area {A}.", "बन गया! {a}, {b}, {h} से क्षेत्रफल {A}।", "બન્યું! {a}, {b}, {h} થી ક્ષેત્રફળ {A}."],
  rDrop: ["Both heights dropped. Three pieces!", "दोनों ऊँचाइयाँ बन गईं। तीन टुकड़े!", "બંને ઊંચાઈ બની. ત્રણ ટુકડા!"],
  rParts: ["Right! {r} + {t} = {T}.", "सही! {r} + {t} = {T}।", "સાચું! {r} + {t} = {T}."],
  rSame: ["Right! Both methods give {T}.", "सही! दोनों तरीकों से {T} मिलता है।", "સાચું! બંને રીતે {T} મળે છે."],
  mHalf: ["{P} is the parallelogram. Take half!", "{P} समांतर चतुर्भुज है। आधा लो!", "{P} સમાંતર ચતુષ્કોણ છે. અડધું લો!"],
  mOne: ["Use both parallel sides, not just one.", "दोनों समांतर भुजाएँ लो, सिर्फ़ एक नहीं।", "બંને સમાંતર બાજુ લો, ફક્ત એક નહીં."],
  mSub: ["Add the parallel sides. Do not subtract.", "समांतर भुजाओं को जोड़ो, घटाओ मत।", "સમાંતર બાજુ ઉમેરો, બાદ ન કરો."],
  mSlant: ["The slanting side is not the height.", "तिरछी भुजा ऊँचाई नहीं होती।", "ત્રાંસી બાજુ ઊંચાઈ નથી."],
  mLook: ["Look at the figure again.", "आकृति को फिर देखो।", "આકૃતિ ફરી જુઓ."],
  missJoin: ["Join the copy to a slanting side first.", "पहले नकल को तिरछी भुजा से जोड़ो।", "પહેલાં નકલને ત્રાંસી બાજુ સાથે જોડો."],
  missH: ["h is {h}. Make it {t}.", "h = {h} है। इसे {t} करो।", "h = {h} છે. તેને {t} કરો."],
  mLow: ["The area is {X}. Make it bigger.", "क्षेत्रफल {X} है। इसे बड़ा करो।", "ક્ષેત્રફળ {X} છે. તેને મોટું કરો."],
  mHigh: ["The area is {X}. Make it smaller.", "क्षेत्रफल {X} है। इसे छोटा करो।", "ક્ષેત્રફળ {X} છે. તેને નાનું કરો."],
  mSameSides: ["a and b must differ for a trapezium.", "समलंब के लिए a और b अलग होने चाहिए।", "સમલંબ માટે a અને b જુદા હોવા જોઈએ."],
  missDrop: ["Both dots must sit under the corners.", "दोनों बिंदु कोनों के नीचे होने चाहिए।", "બંને બિંદુ ખૂણા નીચે હોવા જોઈએ."],
  ansJoin: ["Here are the two copies, joined.", "ये रहीं दोनों प्रतियाँ, जुड़ी हुई।", "આ રહી બંને નકલ, જોડાયેલી."],
  ansHeight: ["Here is h = {t}.", "यह रहा h = {t}।", "આ રહ્યું h = {t}."],
  ansBuild: ["One answer: {a}, {b} and {h} give {A}.", "एक हल: {a}, {b}, {h} से {A}।", "એક ઉકેલ: {a}, {b}, {h} થી {A}."],
  ansDrop: ["The dots sit at {x} and {y} from the left.", "बिंदु बाईं ओर से {x} और {y} पर हैं।", "બિંદુ ડાબેથી {x} અને {y} પર છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: three rungs, orienting -> strategic -> specific */
  hJ1: ["What shape has opposite sides parallel and an easy area?", "किस आकृति की सामने की भुजाएँ समांतर और क्षेत्रफल आसान होता है?", "કઈ આકૃતિની સામસામેની બાજુ સમાંતર અને ક્ષેત્રફળ સહેલું હોય છે?"],
  hJ2: ["Turn the copy so its long side meets the short side.", "नकल को घुमाओ ताकि उसकी लंबी भुजा छोटी भुजा से मिले।", "નકલને એવી ફેરવો કે તેની લાંબી બાજુ ટૂંકી બાજુ સાથે મળે."],
  hJ3: ["The base becomes a + b and the height stays h.", "आधार a + b हो जाता है और ऊँचाई h ही रहती है।", "પાયો a + b થાય છે અને ઊંચાઈ h જ રહે છે."],
  hS1: ["Look at the slanting sides of the trapezium.", "समलंब चतुर्भुज की तिरछी भुजाओं को देखो।", "સમલંબ ચતુષ્કોણની ત્રાંસી બાજુઓ જુઓ."],
  hS2: ["Imagine one copy turned half way round and slid close.", "सोचो एक नकल आधी घुमाकर पास खिसकाई गई।", "કલ્પો કે એક નકલ અડધી ફેરવીને પાસે સરકાવી."],
  hS3: ["The slanting sides fit, so opposite sides stay parallel.", "तिरछी भुजाएँ मेल खाती हैं, तो सामने की भुजाएँ समांतर रहती हैं।", "ત્રાંસી બાજુ બેસે છે, એટલે સામસામેની બાજુ સમાંતર રહે છે."],
  hK1: ["Count the corners of the joined shape.", "जुड़ी आकृति के कोने गिनो।", "જોડાયેલી આકૃતિના ખૂણા ગણો."],
  hK2: ["Check that opposite sides are parallel.", "देखो सामने की भुजाएँ समांतर हैं या नहीं।", "જુઓ સામસામેની બાજુ સમાંતર છે કે નહીં."],
  hK3: ["The slants still fit side by side.", "तिरछी भुजाएँ अब भी साथ-साथ बैठती हैं।", "ત્રાંસી બાજુ હજી સાથે બેસે છે."],
  hB1: ["Which sides lie along the new base?", "नए आधार पर कौन-सी भुजाएँ होंगी?", "નવા પાયા પર કઈ બાજુઓ આવશે?"],
  hB2: ["One copy's short side continues the other's long side.", "एक नकल की छोटी भुजा दूसरी की लंबी भुजा से आगे जुड़ती है।", "એક નકલની ટૂંકી બાજુ બીજીની લાંબી બાજુ સાથે આગળ જોડાય છે."],
  hB3: ["Add both parallel sides: a + b.", "दोनों समांतर भुजाएँ जोड़ो: a + b।", "બંને સમાંતર બાજુ ઉમેરો: a + b."],
  hA1: ["The two copies are equal, so each is the same part.", "दोनों प्रतियाँ बराबर हैं, इसलिए हर एक बराबर भाग है।", "બંને નકલ સરખી છે, એટલે દરેક સરખો ભાગ છે."],
  hA2: ["Find the parallelogram's area first: base × height.", "पहले समांतर चतुर्भुज का क्षेत्रफल निकालो: आधार × ऊँचाई।", "પહેલાં સમાંતર ચતુષ્કોણનું ક્ષેત્રફળ કાઢો: પાયો × ઊંચાઈ."],
  hA3: ["One trapezium is half of the parallelogram.", "एक समलंब चतुर्भुज समांतर चतुर्भुज का आधा है।", "એક સમલંબ ચતુષ્કોણ સમાંતર ચતુષ્કોણનું અડધું છે."],
  hG1: ["Think of the parallelogram: base × height.", "समांतर चतुर्भुज सोचो: आधार × ऊँचाई।", "સમાંતર ચતુષ્કોણ વિચારો: પાયો × ઊંચાઈ."],
  hG2: ["Only the height gets twice as big.", "सिर्फ़ ऊँचाई दोगुनी होती है।", "ફક્ત ઊંચાઈ બમણી થાય છે."],
  hG3: ["Area = base × height, so it grows with h.", "क्षेत्रफल = आधार × ऊँचाई, तो यह h के साथ बढ़ता है।", "ક્ષેત્રફળ = પાયો × ઊંચાઈ, એટલે h સાથે વધે છે."],
  hH1: ["Only h changes. a and b stay the same.", "सिर्फ़ h बदलती है। a और b वही रहते हैं।", "ફક્ત h બદલાય છે. a અને b એ જ રહે છે."],
  hH2: ["Press + until h reaches {t}.", "h के {t} होने तक + दबाओ।", "h {t} થાય ત્યાં સુધી + દબાવો."],
  hH3: ["Watch the area change as h grows.", "h बढ़ने पर क्षेत्रफल को बदलते देखो।", "h વધે ત્યારે ક્ષેત્રફળ બદલાતું જુઓ."],
  hT1: ["Read the parallelogram's area on the board.", "बोर्ड पर समांतर चतुर्भुज का क्षेत्रफल पढ़ो।", "બોર્ડ પર સમાંતર ચતુષ્કોણનું ક્ષેત્રફળ વાંચો."],
  hT2: ["The trapezium is half of it.", "समलंब चतुर्भुज उसका आधा है।", "સમલંબ ચતુષ્કોણ તેનું અડધું છે."],
  hT3: ["Take half of the area shown.", "दिखाए गए क्षेत्रफल का आधा लो।", "બતાવેલા ક્ષેત્રફળનું અડધું લો."],
  hQ1: ["A trapezium is half of its parallelogram.", "समलंब चतुर्भुज अपने समांतर चतुर्भुज का आधा है।", "સમલંબ ચતુષ્કોણ તેના સમાંતર ચતુષ્કોણનું અડધું છે."],
  hQ2: ["So the parallelogram is twice the trapezium.", "तो समांतर चतुर्भुज समलंब का दोगुना है।", "એટલે સમાંતર ચતુષ્કોણ સમલંબનું બમણું છે."],
  hQ3: ["(a + b) × h is the parallelogram's area.", "(a + b) × h समांतर चतुर्भुज का क्षेत्रफल है।", "(a + b) × h સમાંતર ચતુષ્કોણનું ક્ષેત્રફળ છે."],
  hX1: ["Make (a + b) × h equal {P}.", "(a + b) × h को {P} के बराबर बनाओ।", "(a + b) × h ને {P} બરાબર બનાવો."],
  hX2: ["Choose a + b first, then find h.", "पहले a + b चुनो, फिर h ढूँढो।", "પહેલાં a + b પસંદ કરો, પછી h શોધો."],
  hX3: ["For example a = {a}, b = {b} and h = {h}.", "जैसे a = {a}, b = {b} और h = {h}।", "જેમ કે a = {a}, b = {b} અને h = {h}."],
  hP1: ["Add the rectangle and both triangles.", "आयत और दोनों त्रिभुज जोड़ो।", "લંબચોરસ અને બંને ત્રિકોણ ઉમેરો."],
  hP2: ["Rectangle: width × height. Triangle: base × height ÷ 2.", "आयत: चौड़ाई × ऊँचाई। त्रिभुज: आधार × ऊँचाई ÷ 2।", "લંબચોરસ: પહોળાઈ × ઊંચાઈ. ત્રિકોણ: પાયો × ઊંચાઈ ÷ 2."],
  hP3: ["Do not miss the second triangle.", "दूसरा त्रिभुज मत भूलना।", "બીજો ત્રિકોણ ભૂલશો નહીં."],
  hC1: ["Work out ({a} + {b}) × {h} ÷ 2.", "({a} + {b}) × {h} ÷ 2 निकालो।", "({a} + {b}) × {h} ÷ 2 કાઢો."],
  hC2: ["Compare it with the total you found.", "उसकी तुलना अपने कुल से करो।", "તેને તમારા કુલ સાથે સરખાવો."],
  hC3: ["Both methods find the same trapezium.", "दोनों तरीके एक ही समलंब का क्षेत्रफल निकालते हैं।", "બંને રીત એક જ સમલંબનું ક્ષેત્રફળ કાઢે છે."],
  hD1: ["A height stands straight up: a right angle with the base.", "ऊँचाई सीधी खड़ी होती है: आधार से समकोण बनाती है।", "ઊંચાઈ સીધી ઊભી હોય છે: પાયા સાથે કાટખૂણો બનાવે છે."],
  hD2: ["Slide each dot straight under a top corner.", "हर बिंदु को ऊपर के कोने के ठीक नीचे खिसकाओ।", "દરેક બિંદુને ઉપરના ખૂણાની બરાબર નીચે સરકાવો."],
  hD3: ["The dots go {x} and {y} from the left end.", "बिंदु बाएँ सिरे से {x} और {y} पर जाते हैं।", "બિંદુ ડાબા છેડેથી {x} અને {y} પર જાય છે."],
  /* the working card */
  wTwo: ["Two copies make a parallelogram.", "दो प्रतियाँ मिलकर समांतर चतुर्भुज बनाती हैं।", "બે નકલ મળીને સમાંતર ચતુષ્કોણ બનાવે છે."],
  wBase: ["Base = a + b = {a} + {b} = {B}", "आधार = a + b = {a} + {b} = {B}", "પાયો = a + b = {a} + {b} = {B}"],
  wPara: ["Area = {B} × {h} = {P}", "क्षेत्रफल = {B} × {h} = {P}", "ક્ષેત્રફળ = {B} × {h} = {P}"],
  wHalf: ["One trapezium = {P} ÷ 2 = {T}", "एक समलंब = {P} ÷ 2 = {T}", "એક સમલંબ = {P} ÷ 2 = {T}"],
  wGrow: ["Twice the height gives twice the area.", "दोगुनी ऊँचाई से दोगुना क्षेत्रफल मिलता है।", "બમણી ઊંચાઈથી બમણું ક્ષેત્રફળ મળે છે."],
  wSum: ["(a + b) × h = {A} × 2 = {P}", "(a + b) × h = {A} × 2 = {P}", "(a + b) × h = {A} × 2 = {P}"],
  wEx: ["{a} + {b} = {s}, and {s} × {h} = {P}", "{a} + {b} = {s}, और {s} × {h} = {P}", "{a} + {b} = {s}, અને {s} × {h} = {P}"],
  wRect: ["Rectangle: {a} × {h} = {R}", "आयत: {a} × {h} = {R}", "લંબચોરસ: {a} × {h} = {R}"],
  wTris: ["Two triangles: {t1} + {t2} = {TT}", "दो त्रिभुज: {t1} + {t2} = {TT}", "બે ત્રિકોણ: {t1} + {t2} = {TT}"],
  wTot: ["{R} + {TT} = {T}, the same as before", "{R} + {TT} = {T}, पहले जितना ही", "{R} + {TT} = {T}, પહેલાં જેટલું જ"]
});

var RR = [
  { steps: ["pickShape", "join", "pickArea"], a: 7, b: 11, h: 6, s: 2 },
  { steps: ["pickBase", "join", "pickArea"], a: 24, b: 36, h: 14, s: 6 },
  { steps: ["pickGrow", "height", "pickAt"], kind: "height", fixed: true, a: 8, b: 12, h: 4, s: 2, tgt: 8, hmax: 12 },
  { steps: ["pickSum", "build"], kind: "build", fixed: true, A: 144, a: 6, b: 10, h: 8, ex: [10, 14, 12] },
  { steps: ["join", "pickStill", "pickArea"], slant: true, a: 6, b: 10, h: 12, s: 9 },
  { steps: ["drop", "pickParts", "pickCmp"], kind: "drop", a: 7, b: 11, h: 6, s: 2 }
];
var PW = 360, CAP = 70, TURN_TOL = 12, DRG = null, LY = { K: 20, OX: 0, OY: 0 };
var SQ = function (n) { return fmt(n, 1) + " " + tr("sq"); }, LEN = function (n) { return fmt(n, 1) + " " + tr("cm"); };

/* ---- geometry (cm, y DOWN, baseline y = 0): a trapezium has its long side b on the baseline, its top a shifted right by s ---- */
function dimsOf(r, w) {
  var a = w && w.a != null ? w.a : r.a, b = w && w.b != null ? w.b : r.b, h = w && w.h != null ? w.h : r.h;
  return { a: a, b: b, h: h, s: r.s != null ? r.s : (b - a) / 2 };
}
function trapPts(d) { return [[0, 0], [d.b, 0], [d.s + d.a, -d.h], [d.s, -d.h]]; }   /* BL BR TR TL */
function polyArea(p) { var s = 0, i; for (i = 0; i < p.length; i++) { var q = p[(i + 1) % p.length]; s += p[i][0] * q[1] - q[0] * p[i][1]; } return Math.abs(s) / 2; }
function polyCentroid(p) {
  var A = 0, cx = 0, cy = 0, i;
  for (i = 0; i < p.length; i++) { var q = p[(i + 1) % p.length], c = p[i][0] * q[1] - q[0] * p[i][1]; A += c; cx += (p[i][0] + q[0]) * c; cy += (p[i][1] + q[1]) * c; }
  return [cx / (3 * A), cy / (3 * A)];
}
function trapG(d) { return polyCentroid(trapPts(d)); }
function dockG(d, side) {   /* where the copy's centroid sits when it is turned half way round about the middle of a slanting side */
  var P = trapPts(d), G = trapG(d), M = side === "R" ? midP(P[1], P[2]) : midP(P[0], P[3]);
  return [2 * M[0] - G[0], 2 * M[1] - G[1]];
}
function copyPts(d, c, rot) { var G = trapG(d); return trapPts(d).map(function (p) { return addP(c, rotP(subP(p, G), rot)); }); }
function startC(d) {
  var P = trapPts(d), G = trapG(d), xs = P.map(function (p) { return p[0]; });
  return [Math.max.apply(null, xs) + 0.25 * d.b + (G[0] - Math.min.apply(null, xs)), G[1]];
}
function hull(pts) {
  var p = pts.slice().sort(function (u, v) { return u[0] - v[0] || u[1] - v[1]; }), lo = [], up = [], i;
  function cr(o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
  for (i = 0; i < p.length; i++) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p[i]) <= 1e-7) lo.pop(); lo.push(p[i]); }
  for (i = p.length - 1; i >= 0; i--) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p[i]) <= 1e-7) up.pop(); up.push(p[i]); }
  lo.pop(); up.pop(); return lo.concat(up);
}
function joinedInfo(r, w) {   /* the figure the two trapeziums make, measured from the shapes: null until they are joined */
  var side = r.fixed ? "R" : (w.snapped ? w.side : null); if (!side) return null;
  var d = dimsOf(r, w), cp = copyPts(d, dockG(d, side), 180), hp = hull(trapPts(d).concat(cp));
  var ys = hp.map(function (p) { return p[1]; }), bot = Math.max.apply(null, ys), top = Math.min.apply(null, ys);
  var bx = hp.filter(function (p) { return Math.abs(p[1] - bot) < 1e-6; }).map(function (p) { return p[0]; });
  return { d: d, side: side, cp: cp, hp: hp, base: Math.max.apply(null, bx) - Math.min.apply(null, bx), height: bot - top, area: polyArea(hp), x0: Math.min.apply(null, bx), x1: Math.max.apply(null, bx) };
}
function interiorAngle(poly, i) {
  var v = poly[i], u = subP(poly[(i + poly.length - 1) % poly.length], v), t = subP(poly[(i + 1) % poly.length], v);
  return Math.acos(clampN(dotP(u, t) / (Math.hypot(u[0], u[1]) * Math.hypot(t[0], t[1])), -1, 1)) / D2R;
}
function jointIdx(J) { return J.side === "R" ? 2 : 3; }   /* the top vertex of the original that the joint passes through */
function jointAngles(J) {
  var P = trapPts(J.d), i = jointIdx(J), v = P[i], k = 0, best = 1e9, j;
  for (j = 0; j < 4; j++) { var q = dist(J.cp[j], v); if (q < best) { best = q; k = j; } }
  return [interiorAngle(P, i), interiorAngle(J.cp, k)];
}
function turnOk(rot) { return Math.abs(angDiff(rot, 180)) <= TURN_TOL; }
function area2(r, w) { var d = dimsOf(r, w); return (d.a + d.b) * d.h; }          /* the parallelogram, closed form: used for the answers */
function nearDock(r, w) {
  var d = dimsOf(r, w), best = null;
  ["R", "L"].forEach(function (sd) { var g = dockG(d, sd), q = dist(g, [w.copy.x, w.copy.y]) * LY.K; if (!best || q < best.dd) best = { sd: sd, dd: q, g: g }; });
  return best;
}
function snapTo(w, nd) {
  var r = roundOf(); w.copy = { x: nd.g[0], y: nd.g[1], rot: 180 }; w.snapped = true; w.side = nd.sd; sfx.ok();
  var an = jointAngles(joinedInfo(r, w)), x = Math.round(an[0]);
  say(tr("mSnap", { x: x, y: 180 - x }), "good");
}
function trySnap() {
  var r = roundOf(), w = S.w; if (!w.copy || w.snapped) return;
  var nd = nearDock(r, w), ok = turnOk(w.copy.rot);
  if (ok && nd.dd <= CAP) snapTo(w, nd);
  else if (!ok && nd.dd <= CAP * 1.7) { sfx.miss(); say(tr("mNoTurn"), "miss"); }   /* a refusal: no try is used */
}
function copyBtn() { var w = S.w, c = startC(dimsOf(roundOf(), w)); if (w.copy) return; w.copy = { x: c[0], y: c[1], rot: 0 }; w.copyAt = now(); sfx.pop(); say(tr("mCopy")); }
function turnBtn() { var w = S.w; if (!w.copy || w.snapped) return; w.copy.rot = nrm360(w.copy.rot + 45); sfx.tick(); trySnap(); }
function undoBtn() { var w = S.w; w.copy = null; w.snapped = false; w.side = null; sfx.tick(); say(tr("sayJoin")); }
function setDim(k, dv, lo, hi) {
  var w = S.w, r = roundOf(), v = clampN(w[k] + dv, lo, hi); if (v === w[k]) return;
  var h0 = w.h; w[k] = v; w.touched = true; sfx.tick();
  var J = joinedInfo(r, w), d = dimsOf(r, w);
  if (r.kind === "height") say(tr("mLive", { h: fmt(d.h, 1), P: fmt(J.area, 1) }));
  else say(tr("mLive2", { s: fmt(d.a + d.b, 1), h: fmt(d.h, 1), P: fmt(J.area, 1) }));
}
function dropped(w) { return w.fs[0] && w.fs[1]; }
function footTargets(r) { return [r.s, r.s + r.a]; }

/* ---- the answer buttons: options, the right one, and a tag on each wrong one that names the misconception ---- */
function pickSpec(r, id) {
  var d = dimsOf(r, {}), P = (d.a + d.b) * d.h, T = P / 2, o, tags, ans, k;
  if (id === "pickShape") { o = [tr("oPara"), tr("oRect"), tr("oTri")]; ans = o[0]; tags = ["", "", ""]; }
  else if (id === "pickBase") {
    var bs = [d.b, d.b - d.a, d.a + d.b];
    o = bs.map(LEN); ans = LEN(d.a + d.b); tags = bs.map(function (v) { return v === d.a + d.b ? "" : v === d.b - d.a ? "sub" : "one"; });
  } else if (id === "pickStill") {
    var jj = joinedInfo(r, { snapped: true, side: "R" }), q = jj.hp, par = q.length === 4 && Math.abs((q[1][0] - q[0][0]) * (q[2][1] - q[3][1]) - (q[1][1] - q[0][1]) * (q[2][0] - q[3][0])) < 1e-6 && Math.abs((q[2][0] - q[1][0]) * (q[3][1] - q[0][1]) - (q[2][1] - q[1][1]) * (q[3][0] - q[0][0])) < 1e-6;
    o = [tr("oNoSix"), tr("oYesPara"), tr("oNoTrap")]; ans = par ? tr("oYesPara") : tr("oNoTrap"); tags = ["", "", ""];
  } else if (id === "pickArea") {
    var cand, tg;
    if (r.slant) { var sl = dist(trapPts(d)[1], trapPts(d)[2]); cand = [P, (d.a + d.b) * sl / 2, T]; tg = ["half", "slant", ""]; }
    else if (r.a === 24) { cand = [T, P, d.b * d.h]; tg = ["", "half", "one"]; }
    else { cand = [d.b * d.h, T, P]; tg = ["one", "", "half"]; }
    o = cand.map(SQ); ans = SQ(T); tags = tg;
  } else if (id === "pickGrow") {
    var rt = (d.a + d.b) * (2 * d.h) / ((d.a + d.b) * d.h);
    o = [tr("oHalves"), tr("oDouble"), tr("oSameArea")]; ans = rt > 1.5 ? tr("oDouble") : tr("oSameArea"); tags = ["", "", ""];
  } else if (id === "pickAt") {
    var Pn = (d.a + d.b) * r.tgt, Tn = Pn / 2, T0 = P / 2;
    o = [SQ(Pn), SQ(T0), SQ(Tn)]; ans = SQ(Tn); tags = ["half", "", ""];
  } else if (id === "pickSum") {
    o = [r.A, 2 * r.A, r.A / 2].map(function (v) { return fmt(v, 1); }); ans = fmt(2 * r.A, 1); tags = ["", "", ""];
  } else {   /* pickParts, pickCmp */
    var rc = d.a * d.h, t1 = d.s * d.h / 2, t2 = (d.b - d.a - d.s) * d.h / 2, tot = rc + t1 + t2;
    if (id === "pickParts") { o = [rc + t1, rc + 2 * (t1 + t2), tot].map(SQ); ans = SQ(tot); tags = ["", "", ""]; }
    else { o = [tr("oLess"), tr("oSame"), tr("oMore")]; ans = Math.abs(tot - T) < 1e-9 ? tr("oSame") : tot < T ? tr("oLess") : tr("oMore"); tags = ["", "", ""]; }
  }
  return { opts: o, ans: ans, tags: tags };
}

/* ---- layout: one scale for the whole step, fitted to everything the shapes can do ---- */
function extPts(r, w, id) {
  var d = dimsOf(r, w), dm;
  if (r.kind === "build") return [[-10, -16], [42, 0]];
  if (r.kind === "height") { dm = dimsOf(r, { h: r.hmax }); return trapPts(dm).concat(copyPts(dm, dockG(dm, "R"), 180)); }
  if (r.kind === "drop") return trapPts(d);
  if (id && isPick(id)) return trapPts(d).concat(w.snapped ? copyPts(d, dockG(d, w.side), 180) : []);   /* a question step: only what it shows */
  return trapPts(d).concat(copyPts(d, startC(d), 0), copyPts(d, dockG(d, "R"), 180), copyPts(d, dockG(d, "L"), 180));
}
function layoutFor(r, w, id, bh, fx0, fx1, rows) {
  var pts = extPts(r, w, id), xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
  var minx = Math.min.apply(null, xs), maxx = Math.max.apply(null, xs), miny = Math.min.apply(null, ys), Ft = 104, y0max = bh - 162 - (rows - 1) * 58;
  var aw = fx1 - fx0 - 24, ah = y0max - Ft, K = Math.min(aw / (maxx - minx), ah / Math.max(1, -miny), 70);
  var uw = (maxx - minx) * K, uh = -miny * K;
  return { K: K, OX: fx0 + 12 + (aw - uw) / 2 - minx * K, OY: Ft + uh + (ah - uh) / 2 };
}
function chipList(r, w) {
  var out = [], J = joinedInfo(r, w), d = dimsOf(r, w), id = stepId();
  if (r.kind === "drop") {
    if (dropped(w)) {
      var rc = d.a * d.h, t1 = d.s * d.h / 2, t2 = (d.b - d.a - d.s) * d.h / 2;
      out.push({ t: fmt(d.a, 1) + " × " + fmt(d.h, 1) + " = " + fmt(rc, 1), k: "trap" }, { t: fmt(d.s, 1) + " × " + fmt(d.h, 1) + " ÷ 2 = " + fmt(t1, 1), k: "warm" }, { t: fmt(d.b - d.a - d.s, 1) + " × " + fmt(d.h, 1) + " ÷ 2 = " + fmt(t2, 1), k: "good" });
      if (S.closed) out.push({ t: "= " + fmt(rc + t1 + t2, 1), k: "good" });
    }
    return out;
  }
  if (J) {
    out.push({ t: tr("baseW") + " " + fmt(J.base, 1), k: "info" }, { t: tr("heightW") + " " + fmt(J.height, 1), k: "info" }, { t: tr("areaW") + " " + fmt(J.area, 1), k: "good" });
    if (S.closed) out.push({ t: "½ × " + fmt(J.area, 1) + " = " + fmt(J.area / 2, 1), k: "trap" });
  } else {
    out.push({ t: tr("baseW") + " " + fmt(d.b, 1), k: "info" }, { t: tr("heightW") + " " + fmt(d.h, 1), k: "info" });
    if (w.copy && id === "join") out.push({ t: tr("turnRead", { d: Math.round(w.copy.rot) }), k: "info" });
  }
  if (R.fx.half) out.push({ t: tr("yours") + " " + fmt(R.fx.half, 1), k: "miss" });
  return out;
}
var CHIPK = {
  info: {}, good: { fill: C.goodPale, stroke: C.good, ink: C.goodDark }, trap: { fill: C.accentPale, stroke: C.accent, ink: C.accentDark },
  miss: { fill: "#FBE3DE", stroke: C.coral, ink: C.coralDark }, warm: { fill: C.warmPale, stroke: C.warm, ink: C.warmDark }
};
function chipRows(chips, W) {
  var rows = [[]], i, ws = chips.map(function (c) { return measure(c.t, T.micro) + 34; });
  function used(rw) { return rw.reduce(function (s, c) { return s + c.w + 14; }, -14); }
  for (i = 0; i < chips.length; i++) {
    var rw = rows[rows.length - 1];
    if (rw.length && used(rw) + 14 + ws[i] > W) { rw = []; rows.push(rw); }
    rw.push({ c: chips[i], w: ws[i] });
  }
  while (rows.length > 2) { rows.shift(); }   /* the oldest chips give way; a readout that cannot fit is never squeezed */
  return rows;
}
function lab(g, s, x, y, anchor, col) {
  var t = txt(g, s, x, y, { size: "micro", anchor: anchor || "middle", fill: col || C.ink });
  t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t;
}
function poly(g, ps, fill, stroke, sw, o) {
  o = o || {}; return el("path", { d: pathOf(ps), fill: fill, "fill-opacity": o.fo == null ? 1 : o.fo, stroke: stroke, "stroke-width": sw, "stroke-linejoin": "round", "stroke-dasharray": o.dash || null }, g);
}
function handleVec(d, K, rot) {   /* from the copy's centroid to its turn handle: out from the middle of its base, turned with it */
  var P = trapPts(d), G = trapG(d), v = mulP(subP(midP(P[0], P[1]), G), K);
  return rotP([v[0], v[1] + 54], rot);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { a: r.a, b: r.b, h: r.h, copy: null, copyAt: 0, snapped: false, side: null, touched: false, feet: [0, r.b], fs: [false, false] }; },
  task: function (r, id) {
    var d = dimsOf(r, {});
    if (id === "join") return tr(r.slant ? "tSlant" : "tJoin");
    if (id === "pickShape") return tr("tShape");
    if (id === "pickBase") return tr("tBase");
    if (id === "pickStill") return tr("tStill");
    if (id === "pickArea") return tr("tHalf");
    if (id === "pickGrow") return tr("tGrow");
    if (id === "height") return tr("tHeight", { t: r.tgt });
    if (id === "pickAt") return tr("tAt", { h: r.tgt });
    if (id === "pickSum") return tr("tSum", { A: r.A });
    if (id === "build") return tr("tBuild", { A: r.A });
    if (id === "drop") return tr("tDrop");
    if (id === "pickParts") return tr("tParts");
    return tr("tCmp", { a: d.a, b: d.b, h: d.h });
  },
  say: function (r, id) {
    return id === "join" ? tr("sayJoin") : id === "pickShape" ? tr("sayShape") : id === "pickBase" ? tr("sayBase") : id === "pickArea" || id === "pickAt" ? tr("sayHalf") :
      id === "height" ? tr("sayHeight") : id === "build" ? tr("sayBuild") : id === "drop" ? tr("sayDrop") : tr("sayPick");
  },
  ready: function (r, id, w) {
    if (id === "join") return !!w.snapped;
    if (id === "height" || id === "build") return !!w.touched;
    if (id === "drop") return dropped(w);
    return true;
  },
  judge: function (r, id, w) {
    if (id === "join") return w.snapped ? null : { kind: "join" };
    if (id === "height") return w.h === r.tgt ? null : { kind: "h", h: w.h };
    if (id === "drop") return dropped(w) ? null : { kind: "drop" };
    if (id === "build") {
      var J = joinedInfo(r, w), X = J.area / 2;
      if (w.a === w.b) return { kind: "same" };
      return Math.abs(X - r.A) < 1e-9 ? null : { kind: X < r.A ? "low" : "high", X: X };
    }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "join") { var g = dockG(dimsOf(r, w), "R"); w.copy = { x: g[0], y: g[1], rot: 180 }; w.snapped = true; w.side = "R"; }
    if (id === "height") { w.h = r.tgt; w.touched = true; }
    if (id === "build") { w.a = r.ex[0]; w.b = r.ex[1]; w.h = r.ex[2]; w.touched = true; }
    if (id === "drop") { w.feet = footTargets(r).slice(); w.fs = [true, true]; }
  },
  pick: function (r, id) { var p = pickSpec(r, id); return { opts: p.opts, ans: p.ans }; },
  truth: function (r) {
    var d = dimsOf(r, {});
    if (r.kind === "height") return SQ((d.a + d.b) * r.tgt / 2);
    if (r.kind === "build") return fmt(r.A, 1);
    return SQ((d.a + d.b) * d.h / 2);
  },
  msg: function (r, id, kind, j) {
    var d = dimsOf(r, S.w), P = area2(r, {}), T = P / 2;
    if (id === "join") {
      if (kind === "right") { var J = joinedInfo(r, S.w); return tr("rJoin", { B: fmt(J.base, 1), h: fmt(J.height, 1) }); }
      return kind === "ans" ? tr("ansJoin") : tr("missJoin");
    }
    if (id === "height") return kind === "right" ? tr("rHeight", { h: r.tgt, x: fmt((d.a + d.b) * r.h, 1), y: fmt((d.a + d.b) * r.tgt, 1) }) : kind === "ans" ? tr("ansHeight", { t: r.tgt }) : tr("missH", { h: j ? j.h : d.h, t: r.tgt });
    if (id === "build") {
      if (kind === "right") return tr("rBuild", { a: d.a, b: d.b, h: d.h, A: r.A });
      if (kind === "ans") return tr("ansBuild", { a: r.ex[0], b: r.ex[1], h: r.ex[2], A: r.A });
      return j.kind === "same" ? tr("mSameSides") : tr(j.kind === "low" ? "mLow" : "mHigh", { X: fmt(j.X, 1) });
    }
    if (id === "drop") {
      var ft = footTargets(r);
      return kind === "right" ? tr("rDrop") : kind === "ans" ? tr("ansDrop", { x: fmt(ft[0], 1), y: fmt(ft[1], 1) }) : tr("missDrop");
    }
    var sp = pickSpec(r, id);
    if (kind === "right") {
      if (id === "pickShape") return tr("rShape");
      if (id === "pickBase") return tr("rBase");
      if (id === "pickStill") return tr("rStill");
      if (id === "pickGrow") return tr("rGrow");
      if (id === "pickSum") return tr("rSum", { P: fmt(2 * r.A, 1) });
      if (id === "pickParts") { var rc = d.a * d.h; return tr("rParts", { r: fmt(rc, 1), t: fmt(pickTot(d) - rc, 1), T: fmt(pickTot(d), 1) }); }
      if (id === "pickCmp") return tr("rSame", { T: fmt(T, 1) });
      if (id === "pickAt") return tr("rHalf", { P: fmt((d.a + d.b) * r.tgt, 1), T: fmt((d.a + d.b) * r.tgt / 2, 1) });
      return tr("rHalf", { P: fmt(P, 1), T: fmt(T, 1) });
    }
    if (kind === "ans") return tr("ansPick");
    var tag = S.chosen != null ? sp.tags[S.chosen] : "";
    if (tag === "half") { var shown = id === "pickAt" ? (d.a + d.b) * r.tgt : P; R.fx.half = shown; return tr("mHalf", { P: fmt(shown, 1) }); }
    return tag === "one" ? tr("mOne") : tag === "sub" ? tr("mSub") : tag === "slant" ? tr("mSlant") : tr("mLook");
  },
  hints: function (r, id) {
    var d = dimsOf(r, {});
    if (id === "join") return [tr("hJ1"), tr("hJ2"), tr("hJ3")];
    if (id === "pickShape") return [tr("hS1"), tr("hS2"), tr("hS3")];
    if (id === "pickBase") return [tr("hB1"), tr("hB2"), tr("hB3")];
    if (id === "pickStill") return [tr("hK1"), tr("hK2"), tr("hK3")];
    if (id === "pickArea") return [tr("hA1"), tr("hA2"), tr("hA3")];
    if (id === "pickGrow") return [tr("hG1"), tr("hG2"), tr("hG3")];
    if (id === "height") return [tr("hH1"), tr("hH2", { t: r.tgt }), tr("hH3")];
    if (id === "pickAt") return [tr("hT1"), tr("hT2"), tr("hT3")];
    if (id === "pickSum") return [tr("hQ1"), tr("hQ2"), tr("hQ3")];
    if (id === "build") return [tr("hX1", { P: fmt(2 * r.A, 1) }), tr("hX2"), tr("hX3", { a: r.ex[0], b: r.ex[1], h: r.ex[2] })];
    if (id === "pickParts") return [tr("hP1"), tr("hP2"), tr("hP3")];
    if (id === "pickCmp") return [tr("hC1", { a: d.a, b: d.b, h: d.h }), tr("hC2"), tr("hC3")];
    var ft = footTargets(r);
    return [tr("hD1"), tr("hD2"), tr("hD3", { x: fmt(ft[0], 1), y: fmt(ft[1], 1) })];
  },
  working: function (r) {
    var d = dimsOf(r, {}), B = d.a + d.b, P = B * d.h, T = P / 2;
    if (r.kind === "height") return [tr("wTwo"), tr("wBase", { a: d.a, b: d.b, B: B }), tr("wPara", { B: B, h: r.tgt, P: B * r.tgt }), tr("wHalf", { P: B * r.tgt, T: B * r.tgt / 2 }), tr("wGrow")];
    if (r.kind === "build") return [tr("wSum", { A: r.A, P: 2 * r.A }), tr("wEx", { a: r.ex[0], b: r.ex[1], s: r.ex[0] + r.ex[1], h: r.ex[2], P: 2 * r.A }), tr("wHalf", { P: 2 * r.A, T: r.A })];
    if (r.kind === "drop") {
      var rc = d.a * d.h, t1 = d.s * d.h / 2, t2 = (d.b - d.a - d.s) * d.h / 2;
      return [tr("wRect", { a: d.a, h: d.h, R: fmt(rc, 1) }), tr("wTris", { t1: fmt(t1, 1), t2: fmt(t2, 1), TT: fmt(t1 + t2, 1) }), tr("wTot", { R: fmt(rc, 1), TT: fmt(t1 + t2, 1), T: fmt(T, 1) })];
    }
    return [tr("wTwo"), tr("wBase", { a: d.a, b: d.b, B: B }), tr("wPara", { B: B, h: d.h, P: P }), tr("wHalf", { P: P, T: T })];
  },
  snap: function (r, w, id) {
    var J = joinedInfo(r, w), d = dimsOf(r, w);
    return { a: d.a, b: d.b, h: d.h, copied: !!w.copy || !!r.fixed, rotation: w.copy ? Math.round(w.copy.rot) : 0, snapped: !!J, joinedBase: J ? J.base : null, figureArea: J ? J.area : null, cardIndex: S.i,
      heightsDropped: r.kind === "drop" ? dropped(w) : null };
  },
  solve: function (r, id, w) { this.reveal(r, id, w); if (id === "build") { w.touched = true; } },
  wrong: function (r, id, w) {
    if (id === "height") { w.h = r.tgt === 8 ? 6 : r.tgt - 1; w.touched = true; }
    if (id === "build") { w.a = r.a; w.b = r.b; w.h = r.h; w.touched = true; }
  },
  introArt: function (g, x, y, w, h) {
    var d = { a: 4, b: 8, h: 3, s: 2 }, K = 40, o = [x + w / 2 - 160, y + h / 2 + 60];
    poly(g, trapPts(d).map(function (p) { return [o[0] + p[0] * K, o[1] + p[1] * K]; }), "#D8E7F7", C.accent, 5);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, r = roundOf(), id = stepId(), dd, hv, c;
    if (S.closed) { DRG = null; return; }
    if (id === "join" && w.copy && !w.snapped) {
      c = [LY.OX + w.copy.x * LY.K, LY.OY + w.copy.y * LY.K]; dd = dimsOf(r, w);
      if (kind === "down") { DRG = name === "copy" ? { m: "copy", off: [c[0] - x, c[1] - y] } : name === "turn" ? { m: "turn" } : null; }
      else if (kind === "move" && DRG) {
        if (DRG.m === "copy") {
          var pts = extPts(r, w, "join"), xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
          w.copy.x = clampN((x + DRG.off[0] - LY.OX) / LY.K, Math.min.apply(null, xs), Math.max.apply(null, xs));
          w.copy.y = clampN((y + DRG.off[1] - LY.OY) / LY.K, Math.min.apply(null, ys), 0);
        } else {
          hv = handleVec(dd, LY.K, 0);
          var rot = nrm360(Math.round((angOf(c, [x, y]) - angOf([0, 0], hv)) / 5) * 5);
          w.copy.rot = Math.abs(angDiff(rot, 180)) <= 9 ? 180 : Math.abs(angDiff(rot, 0)) <= 9 ? 0 : rot;
        }
      } else if (kind === "up" || kind === "cancel") { if (DRG) trySnap(); DRG = null; }
    } else if (id === "drop") {
      var k = name === "foot0" ? 0 : name === "foot1" ? 1 : -1;
      if (kind === "down") DRG = k >= 0 ? { m: "foot", k: k } : null;
      else if (kind === "move" && DRG) { w.feet[DRG.k] = clampN((x - LY.OX) / LY.K, 0, dimsOf(r, w).b); w.fs[DRG.k] = false; }
      else if (kind === "up" || kind === "cancel") {
        if (DRG) {
          var t = footTargets(r)[DRG.k], f = w.feet[DRG.k];
          if (Math.abs(f - t) * LY.K <= 36) {
            w.feet[DRG.k] = t; w.fs[DRG.k] = true; sfx.pop();
            say(dropped(w) ? tr("rDrop") : tr("mFoot", { h: fmt(dimsOf(r, w).h, 1) }), "good");
          }
        }
        DRG = null;
      }
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), d = dimsOf(r, w), P = trapPts(d), i;
    var panel = !pk && (id === "join" || id === "height" || id === "build"), px = bw - 40 - PW, fx0 = 44, fx1 = panel ? px - 20 : bw - 44;
    var chips = chipList(r, w), rows = chipRows(chips, fx1 - fx0), L = layoutFor(r, w, id, bh, fx0, fx1, rows.length), K = L.K;
    LY = L;
    function Sx(p) { return [L.OX + p[0] * K, L.OY + p[1] * K]; }
    var Ps = P.map(Sx), J = joinedInfo(r, w), off = S.closed;
    /* a faint outline of where the height started, so the change can be SEEN (card 3) */
    if (r.kind === "height" && w.h !== r.h) {
      var J0 = joinedInfo(r, { h: r.h }); poly(g, J0.hp.map(Sx), "none", C.hair, 4, { dash: "8 10" });
    }
    /* the shapes */
    if (r.kind === "drop") {
      if (dropped(w)) {
        var ft = footTargets(r), A0 = Sx([0, 0]), A1 = Sx([d.b, 0]);
        poly(g, [Ps[0], Sx([ft[0], 0]), Ps[3]], "#FBE3DE", C.coral, 4);
        poly(g, [Sx([ft[0], 0]), Sx([ft[1], 0]), Ps[2], Ps[3]], "#D8E7F7", C.accent, 4);
        poly(g, [Sx([ft[1], 0]), Ps[1], Ps[2]], "#E2F3E5", C.good, 4);
      } else poly(g, Ps, "#D8E7F7", C.accent, 5);
    } else {
      poly(g, Ps, "#D8E7F7", C.accent, J ? 4 : 5);
      if (w.copy || J) {
        var cc = J ? J.cp : copyPts(d, [w.copy.x, w.copy.y], w.copy.rot), an = anim(w.copyAt, 350);
        var ca = {}; if (!J && !off) ca["data-drag"] = "copy"; if (an && !J) { ca["class"] = "np-lay"; ca.style = an; }
        var cg = grp(g, ca);
        poly(cg, cc.map(Sx), "#FBDDD6", C.coral, J ? 4 : 5, { fo: J ? 1 : 0.94 });
        if (!J && w.copy && turnOk(w.copy.rot)) {   /* the copy is turned right: show where it would fit, once it is close */
          var nd = nearDock(r, w);
          if (nd.dd <= CAP * 2.6) poly(g, copyPts(d, nd.g, 180).map(Sx), "none", C.good, 5, { dash: "10 10" });
        }
      }
      if (J) {
        poly(g, J.hp.map(Sx), "none", C.good, 6);
        var an2 = jointAngles(J), v = Sx(P[jointIdx(J)]), nb = J.side === "R" ? [P[1], P[3]] : [P[0], P[2]];
        var a1 = angOf(v, Sx(nb[0])), a2 = angOf(v, Sx(nb[1]));
        el("path", { d: arcXY(v, 46, a1, a1 + angDiff(a2, a1)), fill: "none", stroke: C.accent, "stroke-width": 6, "stroke-linecap": "round" }, g);
        var k2 = 0, bst = 1e9, j2; for (j2 = 0; j2 < 4; j2++) { var q2 = dist(J.cp[j2], P[jointIdx(J)]); if (q2 < bst) { bst = q2; k2 = j2; } }
        var cn = [J.cp[(k2 + 3) % 4], J.cp[(k2 + 1) % 4]], b1 = angOf(v, Sx(cn[0])), b2 = angOf(v, Sx(cn[1]));
        el("path", { d: arcXY(v, 70, b1, b1 + angDiff(b2, b1)), fill: "none", stroke: C.coral, "stroke-width": 6, "stroke-linecap": "round" }, g);
      }
    }
    /* the dashed height from the top-left corner, with its right angle (card 6 builds its own) */
    var foot = Sx([d.s, 0]);
    if (r.kind !== "drop") {
      if (d.s < 0 || d.s > d.b) gline(g, Sx([d.s < 0 ? 0 : d.b, 0]), foot, C.hair, 3, "3 9");
      gline(g, Ps[3], foot, C.goodDark, 4, "10 10");
      rightAngleMark(g, foot, Sx([d.s, -1]), Sx([d.s + (d.s < d.b / 2 ? 1 : -1), 0]), 22, C.goodDark);
      lab(g, "h = " + fmt(d.h, 1), foot[0] + (d.s < d.b / 2 ? 14 : -14), (Ps[3][1] + foot[1]) / 2 + 11, d.s < d.b / 2 ? "start" : "end", C.goodDark);
    }
    lab(g, "a = " + fmt(d.a, 1), (Ps[2][0] + Ps[3][0]) / 2, Ps[3][1] - 14, "middle", C.accentDark);
    if (J) {   /* the long base a + b, read off the joined shape */
      var y1 = L.OY + 22, xa = Sx([J.x0, 0])[0], xb = Sx([J.x1, 0])[0];
      gline(g, [xa, y1], [xb, y1], C.goodDark, 4); gline(g, [xa, y1 - 9], [xa, y1 + 9], C.goodDark, 4); gline(g, [xb, y1 - 9], [xb, y1 + 9], C.goodDark, 4);
      lab(g, "a + b = " + fmt(d.a, 1) + " + " + fmt(d.b, 1) + " = " + fmt(J.base, 1), (xa + xb) / 2, y1 + 38, "middle", C.goodDark);
    } else if (r.kind !== "drop" || !dropped(w)) lab(g, "b = " + fmt(d.b, 1), Sx([d.b / 2, 0])[0], L.OY + 44, "middle", C.accentDark);
    /* the readout chips, bottom rows */
    rows.forEach(function (rw, j) {
      var tot = rw.reduce(function (s, c) { return s + c.w + 14; }, -14), cx = fx0 + (fx1 - fx0 - tot) / 2, cy = bh - 58 - (rows.length - 1 - j) * 58;
      rw.forEach(function (it) { var ks = CHIPK[it.c.k]; chip(g, cx + it.w / 2, cy, it.c.t, { size: "micro", fill: ks.fill, stroke: ks.stroke, ink: ks.ink }); cx += it.w + 14; });
    });
    /* the control panel */
    if (panel) {
      if (id === "join") {
        mkIconBtn(g, "copy", "Copy", px, 70, PW, 104, function (gg, x0, y0, col) {
          el("rect", { x: x0 - 16, y: y0 - 16, width: 24, height: 28, rx: 5, fill: "none", stroke: col, "stroke-width": 4.5 }, gg);
          el("rect", { x: x0 - 6, y: y0 - 8, width: 24, height: 28, rx: 5, fill: "none", stroke: col, "stroke-width": 4.5 }, gg);
        }, tr("copyW"), copyBtn, { kind: "primary", size: "prompt", disabled: off || !!w.copy });
        mkIconBtn(g, "turn", "Turn", px, 186, PW, 104, function (gg, x0, y0, col) { turnIcon(gg, x0, y0, col, true, 0.95); }, tr("turnW"), turnBtn, { kind: "primary", size: "prompt", disabled: off || !w.copy || w.snapped });
        bbtn(g, "undo", "Undo", px, 302, PW, 104, tr("undo"), undoBtn, { kind: "ghost", size: "prompt", disabled: off || !w.copy });
      } else if (id === "height") {
        stepper(g, "h", px, 70, PW, 104, "h = " + fmt(w.h, 1), function () { setDim("h", -1, 2, r.hmax); }, function () { setDim("h", 1, 2, r.hmax); }, { off: off, minusOff: w.h <= 2, plusOff: w.h >= r.hmax });
        bbtn(g, "reset", "Reset", px, 186, PW, 104, tr("reset"), function () { w.h = r.h; w.touched = false; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: off || w.h === r.h });
      } else {
        stepper(g, "a", px, 56, PW, 104, "a = " + fmt(w.a, 1), function () { setDim("a", -1, 2, 20); }, function () { setDim("a", 1, 2, 20); }, { off: off, minusOff: w.a <= 2, plusOff: w.a >= 20 });
        stepper(g, "b", px, 172, PW, 104, "b = " + fmt(w.b, 1), function () { setDim("b", -1, 2, 20); }, function () { setDim("b", 1, 2, 20); }, { off: off, minusOff: w.b <= 2, plusOff: w.b >= 20 });
        stepper(g, "hh", px, 288, PW, 104, "h = " + fmt(w.h, 1), function () { setDim("h", -1, 2, 16); }, function () { setDim("h", 1, 2, 16); }, { off: off, minusOff: w.h <= 2, plusOff: w.h >= 16 });
      }
    }
    /* the handles are drawn LAST so that nothing sits on top of them */
    if (id === "join" && w.copy && !w.snapped && !off) {
      var c = [L.OX + w.copy.x * K, L.OY + w.copy.y * K], hv = handleVec(d, K, w.copy.rot), hp = addP(c, hv);
      gline(g, c, hp, C.purple, 4, "3 9").setAttribute("pointer-events", "none");
      var hg = grp(g, { "data-drag": "turn" });
      el("circle", { cx: hp[0], cy: hp[1], r: 52, fill: "transparent" }, hg);
      el("circle", { cx: hp[0], cy: hp[1], r: 30, fill: "#fff", stroke: C.purple, "stroke-width": 5 }, hg);
      turnIcon(hg, hp[0], hp[1], C.purple, true, 0.95);
    }
    if (id === "drop") {
      var tg = footTargets(r);
      [0, 1].forEach(function (k) {
        var top = Ps[k === 0 ? 3 : 2], fp = Sx([w.feet[k], 0]);
        if (w.fs[k]) { gline(g, top, fp, C.good, 6); rightAngleMark(g, fp, top, Sx([w.feet[k] + (k === 0 ? 1 : -1), 0]), 24, C.good); }
        else gline(g, top, fp, C.coral, 5, "10 10");
      });
      if (w.fs[0]) lab(g, "h = " + fmt(d.h, 1), Sx([w.feet[0], 0])[0] + 14, (Ps[3][1] + L.OY) / 2 + 11, "start", C.goodDark);
      [0, 1].forEach(function (k) {
        var fp = Sx([w.feet[k], 0]), hg2 = grp(g, { "data-drag": "foot" + k });
        el("circle", { cx: fp[0], cy: fp[1], r: 52, fill: "transparent" }, hg2);
        el("circle", { cx: fp[0], cy: fp[1], r: 22, fill: w.fs[k] ? C.good : C.purple, stroke: "#fff", "stroke-width": 4 }, hg2);
        if (!w.fs[k] && !off) { el("circle", { cx: fp[0], cy: fp[1], r: 34, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, hg2); }
      });
    }
  },
  geo: function () {
    var w = S.w, r = roundOf(), d = dimsOf(r, w), o = { K: LY.K, OX: LY.OX, OY: LY.OY, snapped: !!w.snapped, copy: w.copy ? { x: LY.OX + w.copy.x * LY.K, y: LY.OY + w.copy.y * LY.K, rot: w.copy.rot } : null };
    if (w.copy) { var hv = handleVec(d, LY.K, w.copy.rot); o.handle = [o.copy.x + hv[0], o.copy.y + hv[1]]; }
    o.dockR = [LY.OX + dockG(d, "R")[0] * LY.K, LY.OY + dockG(d, "R")[1] * LY.K]; o.dockL = [LY.OX + dockG(d, "L")[0] * LY.K, LY.OY + dockG(d, "L")[1] * LY.K];
    o.feet = w.feet.map(function (f) { return [LY.OX + f * LY.K, LY.OY]; }); o.targets = footTargets(r).map(function (f) { return [LY.OX + f * LY.K, LY.OY]; });
    return o;
  },
  pillKeys: { sayShape: 0, sayJoin: 0, sayBase: 0, sayHalf: 0, sayPick: 0, sayHeight: 0, sayBuild: 0, sayDrop: 0, mCopy: 0, mNoTurn: 0, mSnap: { x: 115, y: 65 }, mLive: { h: 12, P: 240 }, mLive2: { s: 40, h: 16, P: 640 },
    mFoot: { h: 6 }, rJoin: { B: 18, h: 6 }, rShape: 0, rBase: 0, rStill: 0, rHalf: { P: 108, T: 54 }, rGrow: 0, rHeight: { h: 8, x: 80, y: 160 }, rSum: { P: 288 }, rBuild: { a: 10, b: 14, h: 12, A: 144 }, rDrop: 0,
    rParts: { r: 42, t: 12, T: 54 }, rSame: { T: 54 }, mHalf: { P: 108 }, mOne: 0, mSub: 0, mSlant: 0, mLook: 0, missJoin: 0, missH: { h: 12, t: 8 }, mLow: { X: 100.5 }, mHigh: { X: 100.5 }, mSameSides: 0,
    missDrop: 0, ansJoin: 0, ansHeight: { t: 8 }, ansBuild: { a: 10, b: 14, h: 12, A: 144 }, ansDrop: { x: 2, y: 9 }, ansPick: 0 }
};
function pickTot(d) { return d.a * d.h + d.s * d.h / 2 + (d.b - d.a - d.s) * d.h / 2; }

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
post({ type: "ready", toolId: TOOL_ID, toolKey: "trapezium_joiner" });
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
