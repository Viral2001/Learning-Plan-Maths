// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch4_viral_newtools/class8_ch4_rhombus_hinge.html ("Rhombus Hinge", M4.S16.T16.C128.2D1; the HTML's own id was class8_ch4_rhombus_hinge).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S16.T16.C128.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Rhombus Hinge board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Rhombus Hinge"></svg>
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
/* Rhombus Hinge · M4.S16.T16.C128.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 4 Quadrilaterals.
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
var TOOL_ID = "M4.S16.T16.C128.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch4:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Rhombus Hinge
// KEY: rhombus_hinge
// PICS: hero_hinge

/* NCERT Ganita Prakash Grade 8 ch 4 "Quadrilaterals", the rhombus: four equal rods hinged at the corners.
   Learning object: OPEN THE HINGE. Opposite angles stay equal, neighbouring angles stay at 180, the diagonals bisect each other at 90 and bisect the corners;
   they are equal only at the square. Six cards = six rounds. Hinge rounds: rod 5 cm, A slides along AC (A at the left, C at the right, O fixed).
   Diagonal round: the two diagonals are set with sliders and the rods follow. Every number on the board is computed by rhG(). */
Object.assign(STR, {
  title: ["Rhombus Hinge", "समचतुर्भुज कब्ज़ा", "સમચતુષ્કોણ ટકોર"],
  blurb: ["Four equal rods, one hinge. What stays the same?", "चार बराबर छड़ें, एक कब्ज़ा। क्या नहीं बदलता?", "ચાર સરખા સળિયા, એક ટકોર. શું બદલાતું નથી?"],
  finishTitle: ["The diagonals always meet at 90°", "विकर्ण हमेशा 90° पर मिलते हैं", "વિકર્ણ હંમેશા 90° એ મળે છે"],
  /* task cards */
  tPredict: ["What stays true as the hinge opens?", "कब्ज़ा खुलने पर क्या सही बना रहता है?", "ટકોર ખૂલતાં શું સાચું રહે છે?"],
  tHinge: ["Open the hinge until angle A is {t}°.", "कब्ज़ा तब तक खोलो जब तक कोण A {t}° न हो जाए।", "ટકોર ત્યાં સુધી ખોલો કે ખૂણો A {t}° થાય."],
  tReadB: ["A is {a}°. What is angle B, next to A?", "A {a}° है। A के पास का कोण B कितना है?", "A {a}° છે. A ની બાજુનો ખૂણો B કેટલો?"],
  tDang: ["In rhombus UVWX make the diagonal angle at V {t}°.", "समचतुर्भुज UVWX में V पर विकर्ण का कोण {t}° करो।", "સમચતુષ્કોણ UVWX માં V પર વિકર્ણનો ખૂણો {t}° કરો."],
  tCornerV: ["The diagonal makes {t}° at V. What is corner V?", "V पर विकर्ण {t}° बनाता है। कोण V कितना है?", "V પર વિકર્ણ {t}° બનાવે છે. ખૂણો V કેટલો?"],
  tCornerU: ["Corner V is {c}°. What is corner U beside it?", "कोण V {c}° है। उसके पास का कोण U कितना है?", "ખૂણો V {c}° છે. તેની બાજુનો ખૂણો U કેટલો?"],
  tDiag: ["Set the diagonals AC = {p} cm and BD = {q} cm.", "विकर्ण AC = {p} सेमी और BD = {q} सेमी रखो।", "વિકર્ણ AC = {p} સેમી અને BD = {q} સેમી રાખો."],
  tSide: ["The diagonals are {p} cm and {q} cm. What is the side?", "विकर्ण {p} सेमी और {q} सेमी हैं। भुजा कितनी है?", "વિકર્ણ {p} સેમી અને {q} સેમી છે. બાજુ કેટલી?"],
  tPeri: ["Each side is {s} cm. What is the perimeter?", "हर भुजा {s} सेमी है। परिमाप कितना है?", "દરેક બાજુ {s} સેમી છે. પરિમિતિ કેટલી?"],
  tSquare: ["Open the hinge until the rhombus is a square.", "कब्ज़ा तब तक खोलो जब तक समचतुर्भुज वर्ग न बन जाए।", "ટકોર ત્યાં સુધી ખોલો કે સમચતુષ્કોણ ચોરસ બને."],
  tSqDiag: ["It is a square now. What about the diagonals?", "अब यह वर्ग है। विकर्णों का क्या हुआ?", "હવે આ ચોરસ છે. વિકર્ણનું શું થયું?"],
  tSqRect: ["Equal diagonals mark a rectangle. Is this square one?", "बराबर विकर्ण आयत की पहचान हैं। क्या यह वर्ग आयत है?", "સરખા વિકર્ણ લંબચોરસની ઓળખ છે. શું આ ચોરસ લંબચોરસ છે?"],
  tSweep: ["Sweep the hinge from {lo}° to {hi}°.", "कब्ज़े को {lo}° से {hi}° तक घुमाओ।", "ટકોરને {lo}° થી {hi}° સુધી ફેરવો."],
  tNoOther: ["Is AC = BD at any angle other than 90°?", "क्या 90° के अलावा किसी कोण पर AC = BD होता है?", "શું 90° સિવાય કોઈ ખૂણે AC = BD થાય છે?"],
  /* answer options (short: one line in a 396-unit button) */
  oOpp: ["Opposite angles equal", "सम्मुख कोण बराबर", "સામસામેના ખૂણા સરખા"],
  oAllSame: ["No angle changes", "कोई कोण नहीं बदलता", "કોઈ ખૂણો બદલાતો નથી"],
  oDiagEq: ["Diagonals stay equal", "विकर्ण बराबर रहते हैं", "વિકર્ણ સરખા રહે છે"],
  oEq90: ["Equal, meet at 90°", "बराबर, 90° पर मिलते", "સરખા, 90° એ મળે"],
  oEqNo90: ["Equal, not at 90°", "बराबर, 90° पर नहीं", "સરખા, 90° એ નહીં"],
  oUneq: ["Still unequal", "अब भी असमान", "હજી અસમાન"],
  oYesRect: ["Yes, a rectangle too", "हाँ, आयत भी है", "હા, લંબચોરસ પણ"],
  oNoRect: ["No, only a rhombus", "नहीं, केवल समचतुर्भुज", "ના, ફક્ત સમચતુષ્કોણ"],
  oCannot: ["Cannot say", "कह नहीं सकते", "કહી ન શકાય"],
  oNone: ["No, only at 90°", "नहीं, केवल 90° पर", "ના, ફક્ત 90° એ"],
  oOneMore: ["Yes, at one more", "हाँ, एक और पर", "હા, બીજા એક એ"],
  oMany: ["Yes, at many", "हाँ, कई पर", "હા, ઘણા એ"],
  /* words on the board */
  lAngA: ["Angle A", "कोण A", "ખૂણો A"],
  lAngV: ["Diagonal angle at V", "V पर विकर्ण का कोण", "V પર વિકર્ણનો ખૂણો"],
  lAC: ["Diagonal AC", "विकर्ण AC", "વિકર્ણ AC"],
  lBD: ["Diagonal BD", "विकर्ण BD", "વિકર્ણ BD"],
  rowHalfAC: ["Half of AC", "AC का आधा", "AC નો અડધો"],
  rowHalfBD: ["Half of BD", "BD का आधा", "BD નો અડધો"],
  rowSide: ["Side", "भुजा", "બાજુ"],
  rowPeri: ["Perimeter", "परिमाप", "પરિમિતિ"],
  seen: ["Angles seen: {n} of {m}", "देखे कोण: {m} में से {n}", "જોયેલા ખૂણા: {m} માંથી {n}"],
  /* what the pill says while the child works */
  sayPredict: ["Think first. Pick what stays true.", "पहले सोचो। चुनो कि क्या सही रहता है।", "પહેલા વિચારો. શું સાચું રહે છે તે પસંદ કરો."],
  sayHinge: ["Drag the handle at A, or press + and −.", "A का हैंडल खींचो, या + और − दबाओ।", "A નું હેન્ડલ ખેંચો, અથવા + અને − દબાવો."],
  sayDang: ["Drag V, or press + and −.", "V को खींचो, या + और − दबाओ।", "V ને ખેંચો, અથવા + અને − દબાવો."],
  sayDiag: ["Slide each diagonal to its length.", "हर विकर्ण को उसकी लंबाई तक सरकाओ।", "દરેક વિકર્ણને તેની લંબાઈ સુધી સરકાવો."],
  saySweep: ["Drag A along. Watch bars AC and BD.", "A को खींचो। पट्टियाँ AC और BD देखो।", "A ને ખેંચો. પટ્ટીઓ AC અને BD જુઓ."],
  sayPick: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  mAng: ["Angle A is {a}°.", "कोण A {a}° है।", "ખૂણો A {a}° છે."],
  mAngV: ["The diagonal angle at V is {t}°.", "V पर विकर्ण का कोण {t}° है।", "V પર વિકર્ણનો ખૂણો {t}° છે."],
  mDiag: ["AC = {p} cm, BD = {q} cm.", "AC = {p} सेमी, BD = {q} सेमी।", "AC = {p} સેમી, BD = {q} સેમી."],
  mEq: ["Equal only here: {x} = {y} = {d} cm!", "केवल यहाँ बराबर: {x} = {y} = {d} सेमी!", "ફક્ત અહીં સરખા: {x} = {y} = {d} સેમી!"],
  mSeen: ["{n} of {m} angles seen.", "{m} में से {n} कोण देखे।", "{m} માંથી {n} ખૂણા જોયા."],
  /* right / miss / answer */
  okPredict: ["Yes! Opposite angles stay equal.", "हाँ! सम्मुख कोण बराबर रहते हैं।", "હા! સામસામેના ખૂણા સરખા રહે છે."],
  noPredict: ["Not quite. Compare A with C.", "ठीक नहीं। A की C से तुलना करो।", "બરાબર નથી. A ને C સાથે સરખાવો."],
  okHinge: ["Angle A is {t}°. Now read B, C, D.", "कोण A {t}° है। अब B, C, D पढ़ो।", "ખૂણો A {t}° છે. હવે B, C, D વાંચો."],
  noHinge: ["A is {a}° now. We need {t}°.", "अभी A {a}° है। {t}° चाहिए।", "હમણાં A {a}° છે. {t}° જોઈએ."],
  anHinge: ["Here is the hinge at {t}°.", "यह रहा {t}° पर कब्ज़ा।", "આ રહી {t}° પર ટકોર."],
  okSquare: ["A square! All four corners are 90°.", "वर्ग! चारों कोण 90° हैं।", "ચોરસ! ચારે ખૂણા 90° છે."],
  noDang: ["It is {a}° now. We need {t}°.", "अभी {a}° है। {t}° चाहिए।", "હમણાં {a}° છે. {t}° જોઈએ."],
  anDang: ["Here is the diagonal angle {t}° at V.", "यह रहा V पर विकर्ण का कोण {t}°।", "આ રહ્યો V પર વિકર્ણનો ખૂણો {t}°."],
  okDiag: ["AC = {p} cm, BD = {q} cm. Well set!", "AC = {p} सेमी, BD = {q} सेमी। बढ़िया!", "AC = {p} સેમી, BD = {q} સેમી. સરસ!"],
  noDiag: ["Now {p} and {q}. We need {tp} and {tq}.", "अभी {p} और {q}। {tp} और {tq} चाहिए।", "હમણાં {p} અને {q}. {tp} અને {tq} જોઈએ."],
  anDiag: ["Here are diagonals {p} cm and {q} cm.", "ये रहे {p} सेमी और {q} सेमी के विकर्ण।", "આ રહ્યા {p} સેમી અને {q} સેમીના વિકર્ણ."],
  okSweep: ["You swept the whole hinge. Now decide.", "तुमने पूरा कब्ज़ा घुमा लिया। अब तय करो।", "તમે આખી ટકોર ફેરવી. હવે નક્કી કરો."],
  anSweep: ["Here, every angle has been seen.", "लो, सभी कोण देख लिए गए।", "લો, બધા ખૂણા જોવાઈ ગયા."],
  okB: ["B = 180° − {a}° = {b}°. C = A, D = B.", "B = 180° − {a}° = {b}°। C = A, D = B।", "B = 180° − {a}° = {b}°. C = A, D = B."],
  noB: ["Neighbours add to 180°. Try again.", "पास के कोण मिलकर 180° होते हैं।", "બાજુના ખૂણા મળીને 180° થાય છે."],
  okV: ["V = {t}° + {t}° = {c}°.", "V = {t}° + {t}° = {c}°।", "V = {t}° + {t}° = {c}°."],
  noV: ["Corner = twice the diagonal's angle.", "कोण = विकर्ण के कोण का दुगुना।", "ખૂણો = વિકર્ણના ખૂણાથી બમણો."],
  okU: ["U = 180° − {c}° = {u}°.", "U = 180° − {c}° = {u}°।", "U = 180° − {c}° = {u}°."],
  okS: ["{h}² + {k}² = {q}. Side = {s} cm.", "{h}² + {k}² = {q}। भुजा = {s} सेमी।", "{h}² + {k}² = {q}. બાજુ = {s} સેમી."],
  noS: ["The side is the hypotenuse. Try again.", "भुजा कर्ण है। फिर कोशिश करो।", "બાજુ કર્ણ છે. ફરી પ્રયત્ન કરો."],
  okP: ["4 sides of {s} cm: perimeter {p} cm.", "{s} सेमी की 4 भुजाएँ: परिमाप {p} सेमी।", "{s} સેમીની 4 બાજુ: પરિમિતિ {p} સેમી."],
  noP: ["A rhombus has four equal sides.", "समचतुर्भुज की चारों भुजाएँ बराबर होती हैं।", "સમચતુષ્કોણની ચારે બાજુ સરખી હોય છે."],
  okQ: ["Equal diagonals, still meeting at 90°.", "विकर्ण बराबर, फिर भी 90° पर मिलते हैं।", "વિકર્ણ સરખા, તોય 90° એ મળે છે."],
  noQ: ["Look at bars AC, BD and the mark at O.", "पट्टियाँ AC, BD और O का चिह्न देखो।", "પટ્ટીઓ AC, BD અને O નું નિશાન જુઓ."],
  okR: ["A square is a rhombus and a rectangle.", "वर्ग समचतुर्भुज भी है और आयत भी।", "ચોરસ સમચતુષ્કોણ પણ છે અને લંબચોરસ પણ."],
  noR: ["Which shape has equal diagonals?", "किस आकृति के विकर्ण बराबर होते हैं?", "કઈ આકૃતિના વિકર્ણ સરખા હોય છે?"],
  okN: ["Only at 90°, the square. Nowhere else.", "केवल 90° पर, यानी वर्ग। और कहीं नहीं।", "ફક્ત 90° એ, એટલે ચોરસ. બીજે ક્યાંય નહીં."],
  noN: ["Sweep again. When did the bars match?", "फिर घुमाओ। पट्टियाँ कब बराबर थीं?", "ફરી ફેરવો. પટ્ટીઓ ક્યારે સરખી હતી?"],
  anPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting -> strategic -> specific */
  hP1: ["What stays: the rods, angles or diagonals?", "क्या रहता है: छड़ें, कोण या विकर्ण?", "શું રહે છે: સળિયા, ખૂણા કે વિકર્ણ?"],
  hP2: ["Compare angle A with C, and B with D.", "कोण A की C से और B की D से तुलना करो।", "ખૂણો A ને C સાથે અને B ને D સાથે સરખાવો."],
  hP3: ["Opposite corners stay a matching pair.", "सामने के कोण बराबर जोड़ी बने रहते हैं।", "સામસામેના ખૂણા સરખી જોડી બની રહે છે."],
  hH1: ["The rods stay equal. Only the hinge opens.", "छड़ें बराबर रहती हैं। केवल कब्ज़ा खुलता है।", "સળિયા સરખા રહે છે. ફક્ત ટકોર ખૂલે છે."],
  hH2: ["Each press of + or − turns A by 5°.", "+ या − के हर दबाव से A 5° बदलता है।", "+ કે − ના દરેક દબાવથી A 5° બદલાય છે."],
  hH3: ["Stop when the table shows A = {t}°.", "जब तालिका में A = {t}° दिखे, रुको।", "ટેબલમાં A = {t}° દેખાય ત્યારે અટકો."],
  hB1: ["Look at the corner table on the left.", "बाईं ओर की कोण-तालिका देखो।", "ડાબી બાજુનું ખૂણાનું ટેબલ જુઓ."],
  hB2: ["Neighbouring corners add up to 180°.", "पास-पास के कोण मिलकर 180° होते हैं।", "બાજુ-બાજુના ખૂણા મળીને 180° થાય છે."],
  hB3: ["Take {a}° away from 180°.", "180° में से {a}° घटाओ।", "180° માંથી {a}° બાદ કરો."],
  hD1: ["The diagonal halves the corner at V.", "विकर्ण V के कोण को आधा करता है।", "વિકર્ણ V ના ખૂણાને અડધો કરે છે."],
  hD2: ["Each press of + or − changes it by 5°.", "+ या − के हर दबाव से यह 5° बदलता है।", "+ કે − ના દરેક દબાવથી તે 5° બદલાય છે."],
  hD3: ["Stop when the diagonal angle reads {t}°.", "जब विकर्ण का कोण {t}° दिखे, रुको।", "વિકર્ણનો ખૂણો {t}° દેખાય ત્યારે અટકો."],
  hV1: ["Each corner is twice its diagonal angle.", "हर कोण अपने विकर्ण-कोण का दुगुना है।", "દરેક ખૂણો તેના વિકર્ણ-ખૂણાથી બમણો છે."],
  hV2: ["Look at the row for V in the table.", "तालिका में V वाली पंक्ति देखो।", "ટેબલમાં V ની હરોળ જુઓ."],
  hV3: ["{t}° + {t}° = ?", "{t}° + {t}° = ?", "{t}° + {t}° = ?"],
  hU2: ["Use the corner V you just found.", "अभी मिला कोण V इस्तेमाल करो।", "હમણાં મળેલો ખૂણો V વાપરો."],
  hU3: ["180° − {c}° = ?", "180° − {c}° = ?", "180° − {c}° = ?"],
  hG1: ["The two diagonals decide the shape.", "दोनों विकर्ण आकृति तय करते हैं।", "બંને વિકર્ણ આકાર નક્કી કરે છે."],
  hG2: ["Slide AC first, then BD.", "पहले AC सरकाओ, फिर BD।", "પહેલા AC સરકાવો, પછી BD."],
  hG3: ["Make AC read {p} cm and BD {q} cm.", "AC {p} सेमी और BD {q} सेमी करो।", "AC {p} સેમી અને BD {q} સેમી કરો."],
  hS1: ["Look at the small triangle AOB.", "छोटे त्रिभुज AOB को देखो।", "નાનો ત્રિકોણ AOB જુઓ."],
  hS2: ["Its legs are half of each diagonal.", "इसकी दो भुजाएँ हर विकर्ण का आधा हैं।", "તેની બે બાજુ દરેક વિકર્ણનો અડધો ભાગ છે."],
  hS3: ["Legs {h} and {k}: side² = {h}² + {k}².", "भुजाएँ {h} और {k}: भुजा² = {h}² + {k}²।", "બાજુઓ {h} અને {k}: બાજુ² = {h}² + {k}²."],
  hF1: ["All four sides are equal.", "चारों भुजाएँ बराबर हैं।", "ચારે બાજુ સરખી છે."],
  hF2: ["Perimeter = 4 × side.", "परिमाप = 4 × भुजा।", "પરિમિતિ = 4 × બાજુ."],
  hF3: ["4 × {s} cm = ?", "4 × {s} सेमी = ?", "4 × {s} સેમી = ?"],
  hQ1: ["A square has all four corners equal.", "वर्ग के चारों कोण बराबर होते हैं।", "ચોરસના ચારે ખૂણા સરખા હોય છે."],
  hQ3: ["So each corner must be 90°.", "तो हर कोण 90° होना चाहिए।", "તો દરેક ખૂણો 90° હોવો જોઈએ."],
  hX1: ["Compare bars AC and BD.", "पट्टियाँ AC और BD की तुलना करो।", "પટ્ટીઓ AC અને BD સરખાવો."],
  hX2: ["Look at the mark at O.", "O पर बना चिह्न देखो।", "O પરનું નિશાન જુઓ."],
  hX3: ["Equal bars, and the right angle stays.", "बराबर पट्टियाँ, और समकोण बना रहता है।", "સરખી પટ્ટીઓ, અને કાટખૂણો રહે છે."],
  hR1: ["Which shape has equal diagonals?", "किस आकृति के विकर्ण बराबर होते हैं?", "કઈ આકૃતિના વિકર્ણ સરખા હોય છે?"],
  hR2: ["A rectangle does.", "आयत के होते हैं।", "લંબચોરસના હોય છે."],
  hR3: ["Equal rods and equal diagonals: both.", "बराबर छड़ें, बराबर विकर्ण: दोनों।", "સરખા સળિયા, સરખા વિકર્ણ: બંને."],
  hW1: ["Watch bars AC and BD as you drag.", "खींचते समय पट्टियाँ AC और BD देखो।", "ખેંચતી વખતે પટ્ટીઓ AC અને BD જુઓ."],
  hW2: ["Drag A slowly from far left to near O.", "A को बाईं ओर से O के पास तक धीरे खींचो।", "A ને ડાબેથી O ની નજીક સુધી ધીમે ખેંચો."],
  hW3: ["Fill every cell in the strip.", "पट्टी के सभी खाने भरो।", "પટ્ટીના બધા ખાના ભરો."],
  hN1: ["Did the bars ever match? Where?", "क्या पट्टियाँ कभी बराबर हुईं? कहाँ?", "શું પટ્ટીઓ ક્યારેય સરખી થઈ? ક્યાં?"],
  hN2: ["They matched once, at the square.", "वे एक बार बराबर हुईं, वर्ग पर।", "તે એક વાર સરખી થઈ, ચોરસ પર."],
  hN3: ["At every other angle one bar is longer.", "बाकी हर कोण पर एक पट्टी लंबी है।", "બીજા દરેક ખૂણે એક પટ્ટી લાંબી છે."],
  /* the working card (after the last hint) */
  wB1: ["B = 180° − {a}° = {b}°", "B = 180° − {a}° = {b}°", "B = 180° − {a}° = {b}°"],
  wB2: ["C = A = {a}° and D = B = {b}°", "C = A = {a}° और D = B = {b}°", "C = A = {a}° અને D = B = {b}°"],
  wV: ["V = {t}° + {t}° = {c}°", "V = {t}° + {t}° = {c}°", "V = {t}° + {t}° = {c}°"],
  wU: ["U = 180° − {c}° = {u}°", "U = 180° − {c}° = {u}°", "U = 180° − {c}° = {u}°"],
  wS1: ["Half of AC = {h} cm, half of BD = {k} cm", "AC का आधा = {h} सेमी, BD का आधा = {k} सेमी", "AC નો અડધો = {h} સેમી, BD નો અડધો = {k} સેમી"],
  wS2: ["Side² = {h}² + {k}² = {q}", "भुजा² = {h}² + {k}² = {q}", "બાજુ² = {h}² + {k}² = {q}"],
  wS3: ["Side = {s} cm", "भुजा = {s} सेमी", "બાજુ = {s} સેમી"],
  wP: ["Perimeter = 4 × {s} = {p} cm", "परिमाप = 4 × {s} = {p} सेमी", "પરિમિતિ = 4 × {s} = {p} સેમી"],
  wQ1: ["Square: A = B = C = D = 90°", "वर्ग: A = B = C = D = 90°", "ચોરસ: A = B = C = D = 90°"],
  wQ2: ["AC = BD, and the diagonals meet at 90°", "AC = BD, और विकर्ण 90° पर मिलते हैं", "AC = BD, અને વિકર્ણ 90° એ મળે છે"],
  wN1: ["AC and BD are equal only at the square.", "AC और BD केवल वर्ग पर बराबर होते हैं।", "AC અને BD ફક્ત ચોરસ પર સરખા થાય છે."],
  wN2: ["At every other angle one is longer.", "बाकी हर कोण पर एक लंबा होता है।", "બીજા દરેક ખૂણે એક લાંબો હોય છે."]
});

var HS = 5, PW = 410, LW = 430, GK = 19, ANG_LO = 30, ANG_HI = 150, PURP = "#5B55E7", PAIR = ["#D9604C", "#2F5D8A"];
var RR = [
  { key: "open", mode: "hinge", st: 5, a0: 70, tgt: 50, steps: ["pickA", "hinge", "pickB"] },
  { key: "diagAng", mode: "dang", st: 10, a0: 80, tgt: 30, steps: ["dang", "pickV", "pickU"] },
  { key: "d54", mode: "diag", p0: 6, q0: 6, tp: 5, tq: 4, steps: ["diag", "pickS"] },
  { key: "d86", mode: "diag", p0: 3, q0: 7, tp: 8, tq: 6, steps: ["diag", "pickS", "pickP"] },
  { key: "square", mode: "hinge", st: 5, a0: 60, tgt: 90, steps: ["hinge", "pickQ", "pickR"] },
  { key: "sweep", mode: "hinge", st: 5, a0: 100, lo: 30, hi: 150, steps: ["sweep", "pickN"] }
];
var RH = { O: [0, 0], k: 30, P: [[0, 0], [0, 0], [0, 0], [0, 0]], sl: [{ x0: 0, x1: 1, top: 0 }, { x0: 0, x1: 1, top: 0 }] };

/* ---- the maths: ONE place computes every number the board shows ---- */
function rhG(r, w) {
  var s, ac, bd, a;
  if (r.mode === "diag") { ac = w.p; bd = w.q; s = Math.hypot(ac / 2, bd / 2); a = 2 * Math.atan2(bd / 2, ac / 2) / D2R; }
  else { a = w.a; s = HS; ac = 2 * s * Math.cos(a / 2 * D2R); bd = 2 * s * Math.sin(a / 2 * D2R); }
  return { s: s, ac: ac, bd: bd, a: a, b: 180 - a, eq: Math.abs(ac - bd) < 1e-6 };
}
function rhSd(x) { return Math.abs(x - Math.round(x)) < 1e-9 ? String(Math.round(x)) : x.toFixed(2); }
function rhCm(x) { return rhSd(x) + " " + tr("cm"); }
function rhN(x) { return fmt(x, 2); }   /* half a diagonal: 2.5, 2 */
function rhEnd(r) { return r.mode === "diag" ? { p: r.tp, q: r.tq } : { a: r.mode === "dang" ? 2 * r.tgt : (r.tgt || 90) }; }
function rhSeenMax(r) { return (r.hi - r.lo) / 5 + 1; }
function rhSeenN(r, w) { var n = 0, a; for (a = r.lo; a <= r.hi; a += 5) if (w.seen[a]) n++; return n; }
function rhPlace(ans, wr, pos) { var o = wr.slice(); o.splice(pos, 0, ans); return { opts: o, ans: ans }; }
function rhHalo(t) { t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t; }
function rhWedge(g, V, A1, A2, rad, col) {   /* the corner at V between the rays to A1 and A2 (always the inside angle, < 180) */
  var a1 = angOf(V, A1), d = angDiff(angOf(V, A2), a1), p0 = polar(V, rad, a1), p1 = polar(V, rad, a1 + d);
  el("path", { d: "M" + V[0].toFixed(1) + " " + V[1].toFixed(1) + " L" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + rad.toFixed(1) + " " + rad.toFixed(1) + " 0 0 " + (d > 0 ? 1 : 0) + " " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " Z", fill: col, "fill-opacity": 0.35, stroke: col, "stroke-width": 3, "stroke-linejoin": "round" }, g);
}

/* ---- the child's actions ---- */
function rhMsg(r, w) {
  var g = rhG(r, w);
  if (g.eq) return tr("mEq", { d: fmt(g.ac, 1), x: r.mode === "dang" ? "VX" : "AC", y: r.mode === "dang" ? "WU" : "BD" });
  if (r.key === "sweep") return tr("mSeen", { n: rhSeenN(r, w), m: rhSeenMax(r) });
  if (r.mode === "dang") return tr("mAngV", { t: fmt(w.a / 2, 0) });
  return tr("mAng", { a: fmt(w.a, 0) });
}
function rhSetAngle(r, w, a) {   /* the hinge clicks in steps of r.st degrees; every 5-degree opening it passes is remembered for the sweep */
  a = clampN(Math.round(a / r.st) * r.st, ANG_LO, ANG_HI);
  if (a === w.a) return;
  var i, d = a > w.a ? 5 : -5;
  for (i = w.a; i !== a; i += d) w.seen[i] = 1;
  w.seen[a] = 1; w.a = a; w.moved = true; sfx.tick(); say(rhMsg(r, w), "info");
}
function rhSetDiag(r, w, key, v) {
  v = clampN(Math.round(v), 2, 10);
  if (w[key] === v) return;
  w[key] = v; w.moved = true; sfx.tick(); say(tr("mDiag", { p: w.p, q: w.q }), "info");
}
function rhDrag(r, w, name, x) {
  var s;
  if (name === "hinge") { var c = clampN((RH.O[0] - (x + w.off)) / (RH.k * HS), 0, 1); rhSetAngle(r, w, 2 * Math.acos(c) / D2R); }
  else if (name === "dAC" || name === "dBD") { s = RH.sl[name === "dAC" ? 0 : 1]; rhSetDiag(r, w, name === "dAC" ? "p" : "q", 2 + (x - s.x0) / (s.x1 - s.x0) * 8); }
}

/* ---- the question steps ---- */
function rhPickOf(r, id) {
  var w = S.w, g = rhG(r, w), a = fmt(g.a, 0), b = fmt(g.b, 0), t = fmt(w.a / 2, 0), p;
  if (id === "pickA") { p = rhPlace(tr("oOpp"), [tr("oAllSame"), tr("oDiagEq")], 2); p.q = tr("tPredict"); }
  else if (id === "pickB") { p = rhPlace(b + "°", [a + "°", fmt(90 - g.a, 0) + "°"], 1); p.q = tr("tReadB", { a: a }); }
  else if (id === "pickV") { p = rhPlace(a + "°", [t + "°", b + "°"], 0); p.q = tr("tCornerV", { t: t }); }
  else if (id === "pickU") { p = rhPlace(b + "°", [a + "°", fmt(180 - w.a / 2, 0) + "°"], 2); p.q = tr("tCornerU", { c: a }); }
  else if (id === "pickS") { p = rhPlace(rhCm(g.s), [rhCm((g.ac + g.bd) / 2), rhCm(g.ac + g.bd)], r.key === "d54" ? 1 : 0); p.q = tr("tSide", { p: w.p, q: w.q }); }
  else if (id === "pickP") { p = rhPlace(rhCm(4 * g.s), [rhCm(g.s), rhCm(2 * (g.ac + g.bd))], 1); p.q = tr("tPeri", { s: rhSd(g.s) }); }
  else if (id === "pickQ") { p = rhPlace(tr("oEq90"), [tr("oEqNo90"), tr("oUneq")], 0); p.q = tr("tSqDiag"); }
  else if (id === "pickR") { p = rhPlace(tr("oYesRect"), [tr("oNoRect"), tr("oCannot")], 2); p.q = tr("tSqRect"); }
  else { p = rhPlace(tr("oNone"), [tr("oOneMore"), tr("oMany")], 1); p.q = tr("tNoOther"); }
  return p;
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { var w = { a: r.a0 || 0, p: r.p0 || 0, q: r.q0 || 0, seen: {}, moved: false, drag: "", off: 0 }; if (r.a0) w.seen[r.a0] = 1; return w; },
  task: function (r, id, w) {
    if (isPick(id)) return rhPickOf(r, id).q;
    if (id === "hinge") return r.key === "square" ? tr("tSquare") : tr("tHinge", { t: r.tgt });
    if (id === "dang") return tr("tDang", { t: r.tgt });
    if (id === "diag") return tr("tDiag", { p: r.tp, q: r.tq });
    return tr("tSweep", { lo: r.lo, hi: r.hi });
  },
  say: function (r, id) {
    if (isPick(id)) return r.steps[0] === id && id === "pickA" ? tr("sayPredict") : tr("sayPick");
    return id === "hinge" ? tr("sayHinge") : id === "dang" ? tr("sayDang") : id === "diag" ? tr("sayDiag") : tr("saySweep");
  },
  ready: function (r, id, w) { return id === "sweep" ? rhSeenN(r, w) >= rhSeenMax(r) : !!w.moved; },
  judge: function (r, id, w) {
    if (id === "hinge") return w.a === r.tgt ? null : { a: w.a };
    if (id === "dang") return w.a === 2 * r.tgt ? null : { a: w.a / 2 };
    if (id === "diag") return w.p === r.tp && w.q === r.tq ? null : { p: w.p, q: w.q };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "hinge") { w.a = r.tgt; w.seen[w.a] = 1; }
    if (id === "dang") { w.a = 2 * r.tgt; w.seen[w.a] = 1; }
    if (id === "diag") { w.p = r.tp; w.q = r.tq; }
    if (id === "sweep") { var a; for (a = r.lo; a <= r.hi; a += 5) w.seen[a] = 1; }
    w.moved = true; w.drag = "";
  },
  pick: function (r, id) { var p = rhPickOf(r, id); return { opts: p.opts, ans: p.ans }; },
  truth: function (r) {
    var g = rhG(r, rhEnd(r));
    if (r.key === "open") return "A = C = " + fmt(g.a, 0) + "°, B = D = " + fmt(g.b, 0) + "°";
    if (r.key === "diagAng") return "V = " + fmt(g.a, 0) + "°, U = " + fmt(g.b, 0) + "°";
    if (r.mode === "diag") return "side = " + rhSd(g.s) + " cm, perimeter = " + rhSd(4 * g.s) + " cm";
    return r.key === "square" ? "AC = BD and they meet at 90°" : "AC = BD only at 90°";
  },
  msg: function (r, id, kind) {
    var w = S.w, g = rhG(r, w), e = rhEnd(r), ge = rhG(r, e), a = fmt(g.a, 0), b = fmt(g.b, 0);
    if (isPick(id)) {
      if (kind === "ans") return tr("anPick");
      var ok = kind === "right";
      if (id === "pickA") return tr(ok ? "okPredict" : "noPredict");
      if (id === "pickB") return ok ? tr("okB", { a: a, b: b }) : tr("noB");
      if (id === "pickV") return ok ? tr("okV", { t: fmt(w.a / 2, 0), c: a }) : tr("noV");
      if (id === "pickU") return ok ? tr("okU", { c: a, u: b }) : tr("noB");
      if (id === "pickS") return ok ? tr("okS", { h: rhN(g.ac / 2), k: rhN(g.bd / 2), q: rhN(g.ac * g.ac / 4 + g.bd * g.bd / 4), s: rhSd(g.s) }) : tr("noS");
      if (id === "pickP") return ok ? tr("okP", { s: rhSd(g.s), p: rhSd(4 * g.s) }) : tr("noP");
      if (id === "pickQ") return tr(ok ? "okQ" : "noQ");
      if (id === "pickR") return tr(ok ? "okR" : "noR");
      return tr(ok ? "okN" : "noN");
    }
    if (id === "hinge") return kind === "right" ? (r.key === "square" ? tr("okSquare") : tr("okHinge", { t: r.tgt })) : kind === "ans" ? tr("anHinge", { t: r.tgt }) : tr("noHinge", { a: a, t: r.tgt });
    if (id === "dang") return kind === "right" ? tr("mAngV", { t: r.tgt }) : kind === "ans" ? tr("anDang", { t: r.tgt }) : tr("noDang", { a: fmt(w.a / 2, 0), t: r.tgt });
    if (id === "diag") return kind === "right" ? tr("okDiag", { p: r.tp, q: r.tq }) : kind === "ans" ? tr("anDiag", { p: r.tp, q: r.tq }) : tr("noDiag", { p: w.p, q: w.q, tp: r.tp, tq: r.tq });
    return tr(kind === "ans" ? "anSweep" : "okSweep");
  },
  hints: function (r, id, w) {
    var g = rhG(r, w), a = fmt(g.a, 0), t = fmt(r.tgt || 0, 0);
    if (id === "pickA") return [tr("hP1"), tr("hP2"), tr("hP3")];
    if (id === "hinge") return r.key === "square" ? [tr("hQ1"), tr("hB2"), tr("hQ3")] : [tr("hH1"), tr("hH2"), tr("hH3", { t: t })];
    if (id === "pickB") return [tr("hB1"), tr("hB2"), tr("hB3", { a: a })];
    if (id === "dang") return [tr("hD1"), tr("hD2"), tr("hD3", { t: t })];
    if (id === "pickV") return [tr("hV1"), tr("hV2"), tr("hV3", { t: fmt(w.a / 2, 0) })];
    if (id === "pickU") return [tr("hB2"), tr("hU2"), tr("hU3", { c: a })];
    if (id === "diag") return [tr("hG1"), tr("hG2"), tr("hG3", { p: r.tp, q: r.tq })];
    if (id === "pickS") return [tr("hS1"), tr("hS2"), tr("hS3", { h: rhN(g.ac / 2), k: rhN(g.bd / 2) })];
    if (id === "pickP") return [tr("hF1"), tr("hF2"), tr("hF3", { s: rhSd(g.s) })];
    if (id === "pickQ") return [tr("hX1"), tr("hX2"), tr("hX3")];
    if (id === "pickR") return [tr("hR1"), tr("hR2"), tr("hR3")];
    if (id === "sweep") return [tr("hW1"), tr("hW2"), tr("hW3")];
    return [tr("hN1"), tr("hN2"), tr("hN3")];
  },
  working: function (r) {
    var g = rhG(r, rhEnd(r)), a = fmt(g.a, 0), b = fmt(g.b, 0), h = rhN(g.ac / 2), k = rhN(g.bd / 2), s = rhSd(g.s);
    if (r.key === "open") return [tr("wB1", { a: a, b: b }), tr("wB2", { a: a, b: b })];
    if (r.key === "diagAng") return [tr("wV", { t: r.tgt, c: a }), tr("wU", { c: a, u: b })];
    if (r.mode === "diag") {
      var L = [tr("wS1", { h: h, k: k }), tr("wS2", { h: h, k: k, q: rhN(g.ac * g.ac / 4 + g.bd * g.bd / 4) }), tr("wS3", { s: s })];
      if (r.key === "d86") L.push(tr("wP", { s: s, p: rhSd(4 * g.s) }));
      return L;
    }
    return r.key === "square" ? [tr("wQ1"), tr("wQ2")] : [tr("wN1"), tr("wN2")];
  },
  snap: function (r, w, id) {
    var g = rhG(r, w);
    return { hingeAngle: +g.a.toFixed(2), cornerA: +g.a.toFixed(2), cornerB: +g.b.toFixed(2), diagonalAC: +g.ac.toFixed(3), diagonalBD: +g.bd.toFixed(3), side: r.mode === "diag" && id === "pickS" && !S.closed ? null : +g.s.toFixed(3), diagonalsEqual: g.eq, cardIndex: S.i + 1 };
  },
  solve: function (r, id, w) { if (!isPick(id)) this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id === "hinge") { w.a = r.tgt === 90 ? 70 : r.tgt + 10; w.moved = true; }
    if (id === "dang") { w.a = 2 * r.tgt + 20; w.moved = true; }
    if (id === "diag") { w.p = r.tp + 1; w.moved = true; }
  },
  introArt: function (g, x, y, w, h) {
    var O = [x + w / 2, y + h / 2], P = [[O[0] - 110, O[1]], [O[0], O[1] - 70], [O[0] + 110, O[1]], [O[0], O[1] + 70]];
    el("path", { d: pathOf(P), fill: "#fff", stroke: "#2B2F3A", "stroke-width": 8, "stroke-linejoin": "round" }, g);
    gline(g, P[0], P[2], PURP, 5); gline(g, P[1], P[3], PURP, 5); rightAngleMark(g, O, P[2], P[1], 22, C.good);
  },
  pointer: function (kind, x, y, name, moved) {
    var r = roundOf(), w = S.w, id = stepId();
    if (isPick(id)) return;
    if (kind === "down") {
      w.drag = name; w.off = RH.P[0][0] - x;
      if (name === "dAC" || name === "dBD") rhDrag(r, w, name, x);
    } else if (kind === "move") { if (w.drag) rhDrag(r, w, w.drag, x); }
    else w.drag = "";
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), mode = r.mode, gm = rhG(r, w), i, j;
    var RX = bw - 44 - PW, dx0 = 44 + LW + 20, dx1 = pk ? bw - 44 : RX - 20, cx = (dx0 + dx1) / 2, cy = bh / 2;
    var maxD = mode === "diag" ? 10 : 9.7, k = Math.min((dx1 - dx0 - 110) / maxD, (bh - 170) / maxD), O = [cx, cy], hx = gm.ac / 2 * k, hy = gm.bd / 2 * k;
    var P = [[cx - hx, cy], [cx, cy - hy], [cx + hx, cy], [cx, cy + hy]], lab = mode === "dang" ? ["V", "W", "X", "U"] : ["A", "B", "C", "D"];
    var sq = mode !== "diag" && Math.abs(gm.a - 90) < 1e-9, hideS = id === "pickS" && !S.closed, hideP = (id === "pickS" || id === "pickP") && !S.closed;
    RH.O = O; RH.k = k; RH.P = P;
    /* the rhombus and what is marked on it */
    el("path", { d: pathOf(P), fill: "#fff", "fill-opacity": 0.75, stroke: "#2B2F3A", "stroke-width": 9, "stroke-linejoin": "round" }, g);
    if (mode === "diag") el("path", { d: pathOf([P[0], O, P[1]]), fill: C.warmPale, stroke: C.warm, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    else for (i = 0; i < 4; i++) {
      var V = P[i], pr = P[(i + 3) % 4], nx = P[(i + 1) % 4];
      if (sq) rightAngleMark(g, V, nx, pr, 26, PAIR[i % 2]); else rhWedge(g, V, pr, nx, clampN(0.45 * dist(V, O), 24, 58), PAIR[i % 2]);
    }
    for (i = 0; i < 4; i++) equalTicks(g, P[i], P[(i + 1) % 4], 1, C.accentDark, 14);
    var dash = gm.eq ? "16 10" : null;   /* equal diagonals are drawn dashed: true at this opening only */
    gline(g, P[0], P[2], PURP, 6, dash); gline(g, P[1], P[3], PURP, 6, dash);
    rightAngleMark(g, O, P[2], P[1], clampN(0.6 * Math.min(hx, hy), 14, 28), C.good);
    for (i = 0; i < 4; i++) el("circle", { cx: P[i][0], cy: P[i][1], r: 9, fill: "#fff", stroke: "#2B2F3A", "stroke-width": 4 }, g);
    pointDot(g, O, "O", { r: 8, fill: C.good, dx: 16, dy: 36, size: "micro", ink: C.goodDark });
    if (mode === "diag") {
      var M = midP(P[0], P[1]), Ls = addP(M, mulP(unitP(subP(M, O)), 42));
      rhHalo(txt(g, hideS ? "?" : rhSd(gm.s), Ls[0], Ls[1] + 11, { size: "micro", anchor: "middle", fill: C.brand }));
    }
    var dirs = [[-1, 0], [0, -1], [1, 0], [0, 1]];
    for (i = 0; i < 4; i++) rhHalo(txt(g, lab[i], P[i][0] + dirs[i][0] * 46, P[i][1] + dirs[i][1] * 46 + 11, { size: "label", anchor: "middle", fill: mode === "diag" ? C.ink : PAIR[i % 2] }));
    /* left column: the corner table (hinge rounds) or the working numbers (diagonal rounds) */
    var x = 44;
    function row(y, lbl, val) {
      el("rect", { x: x, y: y, width: LW, height: 50, rx: 25, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
      txt(g, lbl, x + 24, y + 36, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 220, sizes: ["micro"] });
      txt(g, val, x + LW - 24, y + 36, { size: "micro", anchor: "end", fill: C.ink });
    }
    if (mode !== "diag") {
      var ord = mode === "dang" ? [3, 0, 1, 2] : [0, 1, 2, 3];
      ord.forEach(function (vi, rw) {
        var y = 56 + rw * 58, c = vi % 2 ? gm.b : gm.a, col = PAIR[vi % 2];
        el("rect", { x: x, y: y, width: LW, height: 50, rx: 25, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
        el("circle", { cx: x + 27, cy: y + 25, r: 20, fill: col }, g);
        txt(g, lab[vi], x + 27, y + 36, { size: "micro", anchor: "middle", fill: "#fff" });
        txt(g, fmt(c, 1) + "°", x + 62, y + 36, { size: "micro", fill: C.ink });
        txt(g, "= " + fmt(c / 2, 1) + "° + " + fmt(c / 2, 1) + "°", x + 148, y + 36, { size: "micro", weight: REG, fill: PURP, maxw: LW - 160, sizes: ["micro"] });
      });
      var gy = 56 + 4 * 58 + 18, gc = gm.eq ? C.good : PURP;
      if (gm.eq) el("rect", { x: x - 8, y: gy - 4, width: LW + 16, height: 108, rx: 18, fill: "none", stroke: PURP, "stroke-width": 4, "stroke-dasharray": "14 10" }, g);
      [[lab[0] + lab[2], gm.ac], [lab[1] + lab[3], gm.bd]].forEach(function (bar, j2) {
        var yy = gy + 24 + j2 * 50;
        txt(g, bar[0], x + 8, yy + 11, { size: "micro", fill: C.ink });
        el("rect", { x: x + 66, y: yy - 11, width: Math.max(4, bar[1] * GK), height: 22, rx: 11, fill: gc, "fill-opacity": 0.85 }, g);
        txt(g, fmt(bar[1], 1) + " " + tr("cm"), x + LW - 8, yy + 11, { size: "micro", anchor: "end", fill: gm.eq ? C.goodDark : C.ink });
      });
    } else {
      row(56, tr("rowHalfAC"), rhN(gm.ac / 2) + " " + tr("cm")); row(114, tr("rowHalfBD"), rhN(gm.bd / 2) + " " + tr("cm"));
      row(172, tr("rowSide"), hideS ? "?" : rhCm(gm.s)); row(230, tr("rowPeri"), hideP ? "?" : rhCm(4 * gm.s));
    }
    /* right column: the controls of an action step */
    var handle = false;
    if (!pk) {
      var off = S.closed;
      if (mode === "diag") {
        [["p", "lAC", "dAC"], ["q", "lBD", "dBD"]].forEach(function (sd2, j2) {
          var top = 84 + j2 * 160, ty = top + 52, x0 = RX + 52, x1 = RX + PW - 52, v = w[sd2[0]], kx = x0 + (v - 2) / 8 * (x1 - x0), t2;
          RH.sl[j2] = { x0: x0, x1: x1, top: top };
          txt(g, tr(sd2[1]), RX, top - 14, { size: "micro", weight: REG, fill: C.inkSoft, maxw: PW - 140, sizes: ["micro"] });
          txt(g, rhCm(v), RX + PW, top - 14, { size: "micro", anchor: "end", fill: C.ink });
          el("line", { x1: x0, y1: ty, x2: x1, y2: ty, stroke: C.hair, "stroke-width": 12, "stroke-linecap": "round" }, g);
          el("line", { x1: x0, y1: ty, x2: kx, y2: ty, stroke: C.accentLight, "stroke-width": 12, "stroke-linecap": "round" }, g);
          for (t2 = 0; t2 <= 8; t2++) el("line", { x1: x0 + t2 * (x1 - x0) / 8, y1: ty + 20, x2: x0 + t2 * (x1 - x0) / 8, y2: ty + 30, stroke: "#9AA7B8", "stroke-width": 3 }, g);
          var sg = off ? grp(g, {}) : grp(g, { "data-drag": sd2[2] });
          el("rect", { x: x0 - 52, y: top, width: x1 - x0 + 104, height: 104, fill: "transparent" }, sg);
          el("circle", { cx: kx, cy: ty, r: 28, fill: off ? C.hair : C.accent, stroke: "#fff", "stroke-width": 5 }, sg);
        });
      } else {
        var rd = (mode === "dang" ? fmt(w.a / 2, 0) : fmt(w.a, 0)) + "°";
        txt(g, tr(mode === "dang" ? "lAngV" : "lAngA"), RX, 70, { size: "micro", weight: REG, fill: C.inkSoft, maxw: PW, sizes: ["micro"] });
        stepper(g, "ang", RX, 84, PW, 104, rd, function () { rhSetAngle(r, w, w.a - r.st); }, function () { rhSetAngle(r, w, w.a + r.st); }, { off: off, minusOff: w.a <= ANG_LO, plusOff: w.a >= ANG_HI });
        if (id === "sweep") {
          var n = rhSeenMax(r), cw = PW / n, sy = 226, cur = clampN(w.a, r.lo, r.hi), mx = RX + ((cur - r.lo) / 5 + 0.5) * cw, a2;
          for (j = 0; j < n; j++) { a2 = r.lo + j * 5; el("rect", { x: RX + j * cw + 1, y: sy, width: cw - 2, height: 40, rx: 4, fill: w.seen[a2] ? C.good : "#fff", stroke: a2 === 90 ? PURP : C.hair, "stroke-width": a2 === 90 ? 4 : 2 }, g); }
          el("path", { d: "M" + (mx - 10) + " " + (sy - 16) + " L" + (mx + 10) + " " + (sy - 16) + " L" + mx + " " + (sy - 3) + " Z", fill: PURP }, g);
          txt(g, "90°", RX + PW / 2, sy + 76, { size: "micro", anchor: "middle", fill: PURP });
          txt(g, tr("seen", { n: rhSeenN(r, w), m: n }), RX + PW / 2, sy + 130, { size: "micro", anchor: "middle", fill: C.inkSoft, weight: REG, maxw: PW, sizes: ["micro"] });
        }
        handle = !off;
      }
    }
    /* the handle at the corner A (V) goes LAST so nothing drawn after it can swallow the press */
    if (handle) {
      var hg = grp(g, { "data-drag": "hinge" });
      el("circle", { cx: P[0][0], cy: P[0][1], r: 52, fill: "transparent" }, hg);
      el("circle", { cx: P[0][0], cy: P[0][1], r: 26, fill: PURP, "fill-opacity": 0.18, stroke: PURP, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, hg);
    }
  },
  geo: function () { return { O: RH.O, k: RH.k, P: RH.P, sl: RH.sl, hs: HS, a: S.w.a, p: S.w.p, q: S.w.q, step: stepId() }; },
  pillKeys: {
    sayPredict: 0, sayHinge: 0, sayDang: 0, sayDiag: 0, saySweep: 0, sayPick: 0, mAng: { a: 125 }, mAngV: { t: 40 }, mDiag: { p: 10, q: 10 }, mEq: { d: "7.1", x: "AC", y: "BD" }, mSeen: { n: 25, m: 25 },
    okPredict: 0, noPredict: 0, okHinge: { t: 50 }, noHinge: { a: 160, t: 50 }, anHinge: { t: 50 }, okSquare: 0, noDang: { a: 40, t: 30 }, anDang: { t: 30 },
    okDiag: { p: 10, q: 10 }, noDiag: { p: 10, q: 10, tp: 10, tq: 10 }, anDiag: { p: 10, q: 10 }, okSweep: 0, anSweep: 0,
    okB: { a: 50, b: 130 }, noB: 0, okV: { t: 30, c: 60 }, noV: 0, okU: { c: 60, u: 120 }, okS: { h: 2.5, k: 2, q: 10.25, s: "3.20" }, noS: 0, okP: { s: "5", p: "20" }, noP: 0,
    okQ: 0, noQ: 0, okR: 0, noR: 0, okN: 0, noN: 0, anPick: 0,
    hP1: 0, hP2: 0, hP3: 0, hH1: 0, hH2: 0, hH3: { t: 50 }, hB1: 0, hB2: 0, hB3: { a: 50 }, hD1: 0, hD2: 0, hD3: { t: 30 }, hV1: 0, hV2: 0, hV3: { t: 30 }, hU2: 0, hU3: { c: 60 },
    hG1: 0, hG2: 0, hG3: { p: 10, q: 10 }, hS1: 0, hS2: 0, hS3: { h: 2.5, k: 2 }, hF1: 0, hF2: 0, hF3: { s: "5" }, hQ1: 0, hQ3: 0, hX1: 0, hX2: 0, hX3: 0, hR1: 0, hR2: 0, hR3: 0,
    hW1: 0, hW2: 0, hW3: 0, hN1: 0, hN2: 0, hN3: 0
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "rhombus_hinge" });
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
