// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch4_viral_newtools/class8_ch4_crossing_strips.html ("Crossing Strips", M2.S3.T3.C8.2D1; the HTML's own id was class8_ch4_crossing_strips).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S3.T3.C8.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Crossing Strips board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Crossing Strips"></svg>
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
/* Crossing Strips · M2.S3.T3.C8.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 4 Quadrilaterals.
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
var TOOL_ID = "M2.S3.T3.C8.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Crossing Strips
// KEY: crossing_strips
// PICS: hero_strips

/* NCERT Ganita Prakash Grade 8 ch 4, "Rectangles from Their Diagonals": two strips AC and BD cross at O, a thread runs round the four ends.
   Learning object: equal diagonals that bisect each other make a rectangle, whatever angle they cross at.
   Every corner, side and figure name is COMPUTED from the strip lengths, the joint and the crossing angle (csGeom); nothing shown is typed in. */
Object.assign(STR, {
  title: ["Crossing Strips", "आर-पार पट्टियाँ", "આરપાર પટ્ટીઓ"],
  blurb: ["Cross two strips. Pull the thread tight. Make a rectangle.", "दो पट्टियाँ क्रॉस करो। धागा कसो। आयत बनाओ।", "બે પટ્ટીઓ ક્રોસ કરો. દોરો ખેંચો. લંબચોરસ બનાવો."],
  finishTitle: ["Rectangles from crossing strips", "आर-पार पट्टियों से बने आयत", "આરપાર પટ્ટીઓથી બનેલા લંબચોરસ"],
  /* tasks */
  tPred: ["Before you touch anything: will this thread make a rectangle?", "कुछ छूने से पहले: क्या यह धागा आयत बनाएगा?", "કંઈ અડકતા પહેલાં: શું આ દોરો લંબચોરસ બનાવશે?"],
  tBuild: ["AC is {n} cm. Set BD and the joint O to make a rectangle.", "AC {n} सेमी है। आयत बनाने के लिए BD और जोड़ O सेट करो।", "AC {n} સેમી છે. લંબચોરસ બનાવવા BD અને સાંધો O ગોઠવો."],
  tWhy: ["What makes the thread a rectangle?", "धागे को आयत क्या बनाता है?", "દોરાને લંબચોરસ શું બનાવે છે?"],
  tAng: ["Turn the crossing angle to {a}°.", "क्रॉसिंग कोण को {a}° करो।", "ક્રોસિંગ ખૂણો {a}° કરો."],
  tAngP: ["Cross the strips at {a}°. Predict the corners first.", "पट्टियों को {a}° पर क्रॉस करो। पहले कोणों का अनुमान लगाओ।", "પટ્ટીઓને {a}° પર ક્રોસ કરો. પહેલાં ખૂણાનું અનુમાન કરો."],
  tCorner: ["What does each corner read?", "हर कोण कितने अंश का है?", "દરેક ખૂણો કેટલા અંશનો છે?"],
  tPredC: ["Predict: what will each corner read?", "अनुमान लगाओ: हर कोण कितने अंश का होगा?", "અનુમાન કરો: દરેક ખૂણો કેટલા અંશનો હશે?"],
  tSide: ["How long is each side?", "हर भुजा कितनी लंबी है?", "દરેક બાજુ કેટલી લાંબી છે?"],
  tSq: ["All four corners are 90°. Is it a rectangle too?", "चारों कोण 90° हैं। क्या यह आयत भी है?", "ચારેય ખૂણા 90° છે. શું તે લંબચોરસ પણ છે?"],
  tSix: ["Make BD {b} cm and the angle {a}°.", "BD को {b} सेमी और कोण को {a}° करो।", "BD ને {b} સેમી અને ખૂણો {a}° કરો."],
  tTry: ["Turn the angle to 3 new values. Watch the corners.", "कोण को 3 नए मान पर घुमाओ। कोणों को देखो।", "ખૂણાને 3 નવા માપ પર ફેરવો. ખૂણા જુઓ."],
  tNo: ["Does any crossing angle give a rectangle?", "क्या कोई क्रॉसिंग कोण आयत बनाता है?", "શું કોઈ ક્રોસિંગ ખૂણો લંબચોરસ બનાવે છે?"],
  tSlide: ["Slide the joint O to {d} cm from A.", "जोड़ O को A से {d} सेमी पर खिसकाओ।", "સાંધો O ને A થી {d} સેમી પર સરકાવો."],
  tBroke: ["What happens to the corners now?", "अब कोणों का क्या होता है?", "હવે ખૂણાનું શું થાય છે?"],
  /* answer options (one line each, at most ~20 characters) */
  oYes: ["Yes, it will", "हाँ, बनाएगा", "હા, બનાવશે"], oNo: ["No, it will not", "नहीं बनाएगा", "નહીં બનાવે"],
  oEqMid: ["Equal, at midpoints", "बराबर, मध्य पर", "સરખી, મધ્યબિંદુએ"], oEqAny: ["Equal, anywhere", "बराबर, कहीं भी", "સરખી, ગમે ત્યાં"], oAnyMid: ["Any, at midpoints", "कोई भी, मध्य पर", "ગમે તે, મધ્યબિંદુએ"],
  oYesR: ["Yes, it is", "हाँ, है", "હા, છે"], oNoR: ["No, it is not", "नहीं, नहीं है", "ના, નથી"], oOnlySq: ["Only a square", "सिर्फ़ वर्ग", "ફક્ત ચોરસ"],
  oNone: ["No angle works", "कोई कोण नहीं", "કોઈ ખૂણો નહીં"], oNinety: ["Only at 90°", "सिर्फ़ 90° पर", "ફક્ત 90° પર"], oEvery: ["Every angle works", "हर कोण चलेगा", "દરેક ખૂણો ચાલે"],
  oStay: ["Still all 90°", "अब भी सब 90°", "હજી બધા 90°"], oNotAll: ["Not all 90° now", "अब सब 90° नहीं", "હવે બધા 90° નહીં"], oSmaller: ["All get smaller", "सब छोटे हो जाते हैं", "બધા નાના થાય છે"],
  /* figure names and read-out headings */
  shRect: ["Rectangle", "आयत", "લંબચોરસ"], shSquare: ["Square, also a rectangle", "वर्ग, यह आयत भी है", "ચોરસ, તે લંબચોરસ પણ છે"], shRhombus: ["Rhombus", "समचतुर्भुज", "સમચતુષ્કોણ"],
  shPara: ["Parallelogram", "समांतर चतुर्भुज", "સમાંતર ચતુષ્કોણ"], shKite: ["Kite", "पतंग", "પતંગ"], shQuad: ["Quadrilateral", "चतुर्भुज", "ચતુષ્કોણ"],
  rdCorners: ["Corners", "कोण", "ખૂણા"], rdSides: ["Sides (cm)", "भुजाएँ (सेमी)", "બાજુઓ (સેમી)"], rdShape: ["Figure", "आकृति", "આકૃતિ"], angW: ["Angle", "कोण", "ખૂણો"],
  /* the message pill, at most 44 characters in every language */
  sayPred: ["Look at the strips. Pick an answer.", "पट्टियाँ देखो। उत्तर चुनो।", "પટ્ટીઓ જુઓ. જવાબ પસંદ કરો."],
  sayBuild: ["Press − or + to set the strips.", "पट्टियाँ सेट करने को − या + दबाओ।", "પટ્ટીઓ ગોઠવવા − કે + દબાવો."],
  sayAng: ["Press − or + to turn the strips.", "पट्टियाँ घुमाने को − या + दबाओ।", "પટ્ટીઓ ફેરવવા − કે + દબાવો."],
  saySlide: ["Press − or + to slide the joint.", "जोड़ खिसकाने को − या + दबाओ।", "સાંધો સરકાવવા − કે + દબાવો."],
  sayTry: ["Try 3 new angles. Watch the corners.", "3 नए कोण आज़माओ। कोणों को देखो।", "3 નવા ખૂણા અજમાવો. ખૂણા જુઓ."],
  sayPick: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  mRect: ["All four corners read 90°.", "चारों कोण 90° हैं।", "ચારેય ખૂણા 90° છે."],
  mNot: ["The corners are not all 90°.", "सारे कोण 90° नहीं हैं।", "બધા ખૂણા 90° નથી."],
  mHidden: ["Corners are hidden. Predict first.", "कोण छिपे हैं। पहले अनुमान लगाओ।", "ખૂણા છુપાયેલા છે. પહેલાં અનુમાન કરો."],
  mFull: ["That is as far as the control goes.", "यह नियंत्रक की आख़िरी सीमा है।", "નિયંત્રણની આ છેલ્લી હદ છે."],
  rBuild: ["A rectangle! All four corners read 90°.", "आयत बन गया! चारों कोण 90° हैं।", "લંબચોરસ બન્યો! ચારેય ખૂણા 90° છે."],
  rAngC: ["Turned to {a}°. Now read the corners.", "{a}° कर दिया। अब कोण पढ़ो।", "{a}° કર્યું. હવે ખૂણા વાંચો."],
  rAngP: ["Turned to {a}°. Now predict the corners.", "{a}° कर दिया। अब कोणों का अनुमान लगाओ।", "{a}° કર્યું. હવે ખૂણાનું અનુમાન કરો."],
  rAngS: ["Turned to {a}°. Now read the sides.", "{a}° कर दिया। अब भुजाएँ पढ़ो।", "{a}° કર્યું. હવે બાજુઓ વાંચો."],
  rSix: ["BD is {b} cm and the angle is {a}°.", "BD {b} सेमी और कोण {a}° है।", "BD {b} સેમી અને ખૂણો {a}° છે."],
  rTry: ["You tried {n} new angles. Now think.", "आपने {n} नए कोण आज़माए। अब सोचो।", "તમે {n} નવા ખૂણા અજમાવ્યા. હવે વિચારો."],
  rSlide: ["O is now {d} cm from A. Read the corners.", "O अब A से {d} सेमी पर है। कोण पढ़ो।", "O હવે A થી {d} સેમી છે. ખૂણા વાંચો."],
  rPick: ["Right! That is what the board shows.", "सही! बोर्ड यही दिखाता है।", "સાચું! બોર્ડ આ જ બતાવે છે."],
  rWhy: ["Right! Equal strips, joined at midpoints.", "सही! बराबर पट्टियाँ, मध्य बिंदु पर जुड़ी।", "સાચું! સરખી પટ્ટીઓ, મધ્યબિંદુએ જોડાયેલી."],
  rNo: ["Right! Unequal strips never make one.", "सही! असमान पट्टियाँ कभी नहीं बनातीं।", "સાચું! અસમાન પટ્ટીઓ ક્યારેય ન બનાવે."],
  missLen: ["Not a rectangle. Check the two lengths.", "आयत नहीं। दोनों लंबाइयाँ जाँचो।", "લંબચોરસ નથી. બંને લંબાઈ તપાસો."],
  missJoint: ["Not a rectangle. Check the joint O.", "आयत नहीं। जोड़ O जाँचो।", "લંબચોરસ નથી. સાંધો O તપાસો."],
  missAng: ["The angle is {a}°. Need {b}°.", "कोण {a}° है। {b}° चाहिए।", "ખૂણો {a}° છે. {b}° જોઈએ."],
  missSix: ["Need BD = {b} cm and the angle {a}°.", "BD = {b} सेमी और कोण {a}° चाहिए।", "BD = {b} સેમી અને ખૂણો {a}° જોઈએ."],
  missSlide: ["AO is {a} cm. It should be {d} cm.", "AO {a} सेमी है। {d} सेमी चाहिए।", "AO {a} સેમી છે. {d} સેમી જોઈએ."],
  missPick: ["Look at the board again.", "बोर्ड फिर से देखो।", "બોર્ડ ફરી જુઓ."],
  ansBuild: ["Equal {n} cm strips, joined at midpoints.", "बराबर {n} सेमी पट्टियाँ, मध्य बिंदु पर।", "સરખી {n} સેમી પટ્ટીઓ, મધ્યબિંદુએ."],
  ansAng: ["The angle is set to {a}° for you.", "कोण आपके लिए {a}° कर दिया।", "ખૂણો તમારા માટે {a}° કર્યો."],
  ansSix: ["BD is set to {b} cm, angle {a}°.", "BD {b} सेमी, कोण {a}° कर दिया।", "BD {b} સેમી, ખૂણો {a}° કર્યો."],
  ansTry: ["Four angles are tried for you.", "आपके लिए चार कोण आज़माए गए।", "તમારા માટે ચાર ખૂણા અજમાવ્યા."],
  ansSlide: ["The joint is set {d} cm from A.", "जोड़ A से {d} सेमी पर रखा।", "સાંધો A થી {d} સેમી પર મૂક્યો."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting, strategic, specific */
  hB1: ["What is true of the strips and the joint?", "पट्टियों और जोड़ के बारे में क्या सच है?", "પટ્ટીઓ અને સાંધા વિશે શું સાચું છે?"],
  hB2: ["Make them equal. Join at the midpoints.", "उन्हें बराबर करो। मध्य बिंदु पर जोड़ो।", "તેમને સરખી કરો. મધ્યબિંદુએ જોડો."],
  hB3: ["Equal {n} cm strips at midpoints: all 90°.", "बराबर {n} सेमी, मध्य पर: सब 90°।", "સરખી {n} સેમી, મધ્યે: બધા 90°."],
  hPd1: ["Look at the lengths of AC and BD.", "AC और BD की लंबाइयाँ देखो।", "AC અને BD ની લંબાઈ જુઓ."],
  hPd2: ["Is O in the middle of each strip?", "क्या O हर पट्टी के बीच में है?", "શું O દરેક પટ્ટીની વચ્ચે છે?"],
  hPd3: ["The strips differ and O is off centre.", "पट्टियाँ अलग हैं और O बीच में नहीं।", "પટ્ટીઓ જુદી છે અને O વચ્ચે નથી."],
  hW1: ["Think what you changed to make it work.", "सोचो, इसे ठीक करने को क्या बदला।", "વિચારો, તેને સાચું કરવા શું બદલ્યું."],
  hW2: ["You made BD equal to AC. And O?", "आपने BD को AC के बराबर किया। और O?", "તમે BD ને AC જેટલી કરી. અને O?"],
  hW3: ["Equal strips, with O in the middle of each.", "बराबर पट्टियाँ, O दोनों के बीच में।", "સરખી પટ્ટીઓ, O બંનેની વચ્ચે."],
  hA1: ["Find the control that turns the strips.", "पट्टियाँ घुमाने वाला बटन ढूँढो।", "પટ્ટીઓ ફેરવતું બટન શોધો."],
  hA2: ["Each press changes the angle by 10°.", "हर बार दबाने पर कोण 10° बदलता है।", "દરેક દબાવે ખૂણો 10° બદલાય છે."],
  hA3: ["Press until the angle reads {a}°.", "जब तक कोण {a}° न हो, दबाओ।", "ખૂણો {a}° થાય ત્યાં સુધી દબાવો."],
  hC1: ["Look at the corner numbers on the right.", "दाईं ओर कोणों के मान देखो।", "જમણી બાજુ ખૂણાના માપ જુઓ."],
  hC2: ["Check A, B, C and D one by one.", "A, B, C, D को एक-एक करके देखो।", "A, B, C, D ને એક-એક કરીને જુઓ."],
  hC3: ["Equal strips at midpoints: all corners 90°.", "बराबर पट्टियाँ, मध्य पर: सब कोण 90°।", "સરખી પટ્ટીઓ, મધ્યે: બધા ખૂણા 90°."],
  hQ1: ["Recall the corners from the last card.", "पिछले कार्ड के कोण याद करो।", "પાછલા કાર્ડના ખૂણા યાદ કરો."],
  hQ2: ["The strips are still equal, at midpoints.", "पट्टियाँ अब भी बराबर, मध्य पर हैं।", "પટ્ટીઓ હજી સરખી, મધ્યે છે."],
  hQ3: ["Angle changes the shape, not the corners.", "कोण आकार बदलता है, कोणों को नहीं।", "ખૂણો આકાર બદલે, ખૂણા નહીં."],
  hS1: ["Read the side numbers on the right.", "दाईं ओर भुजाओं के मान पढ़ो।", "જમણી બાજુ બાજુઓના માપ વાંચો."],
  hS2: ["Compare AB, BC, CD and DA.", "AB, BC, CD, DA की तुलना करो।", "AB, BC, CD, DA ની સરખામણી કરો."],
  hS3: ["All four sides read the same number.", "चारों भुजाओं का मान एक-सा है।", "ચારેય બાજુનું માપ સરખું છે."],
  hR1: ["What do the four corners read?", "चारों कोण कितने हैं?", "ચારેય ખૂણા કેટલા છે?"],
  hR2: ["What is the corner rule of a rectangle?", "आयत के कोणों का नियम क्या है?", "લંબચોરસના ખૂણાનો નિયમ શું છે?"],
  hR3: ["Four 90° corners make a rectangle.", "चार 90° कोण आयत बनाते हैं।", "ચાર 90° ખૂણા લંબચોરસ બનાવે છે."],
  hX1: ["Which strip must you change?", "कौन-सी पट्टी बदलनी है?", "કઈ પટ્ટી બદલવી પડશે?"],
  hX2: ["Change BD to {b} cm. Then turn the angle.", "BD को {b} सेमी करो, फिर कोण घुमाओ।", "BD ને {b} સેમી કરો, પછી ખૂણો ફેરવો."],
  hX3: ["Press BD to {b} cm and the angle to {a}°.", "BD {b} सेमी और कोण {a}° तक दबाओ।", "BD {b} સેમી અને ખૂણો {a}° સુધી દબાવો."],
  hT1: ["Change only the angle. BD stays {b} cm.", "सिर्फ़ कोण बदलो। BD {b} सेमी रहे।", "ફક્ત ખૂણો બદલો. BD {b} સેમી રહે."],
  hT2: ["Read all four corners each time.", "हर बार चारों कोण पढ़ो।", "દર વખતે ચારેય ખૂણા વાંચો."],
  hT3: ["Do all four ever read 90° together?", "क्या चारों कभी साथ 90° होते हैं?", "શું ચારેય ક્યારેય સાથે 90° થાય છે?"],
  hN1: ["Think of the four corners at every angle.", "हर कोण पर चारों कोणों को सोचो।", "દરેક ખૂણે ચારેય ખૂણા વિચારો."],
  hN2: ["Did you ever see four 90° corners?", "क्या कभी चारों 90° दिखे?", "શું ક્યારેય ચારેય 90° દેખાયા?"],
  hN3: ["Unequal strips never make a rectangle.", "असमान पट्टियाँ कभी आयत नहीं बनातीं।", "અસમાન પટ્ટીઓ ક્યારેય લંબચોરસ ન બનાવે."],
  hD1: ["Find the control for the joint on AC.", "AC पर जोड़ वाला बटन ढूँढो।", "AC પરના સાંધાનું બટન શોધો."],
  hD2: ["AO is how far O is from A.", "AO यानी O की A से दूरी।", "AO એટલે O ની A થી દૂરી."],
  hD3: ["Press − until AO reads {d} cm.", "AO {d} सेमी होने तक − दबाओ।", "AO {d} સેમી થાય ત્યાં સુધી − દબાવો."],
  hK1: ["Read the four corner numbers now.", "अब चारों कोणों के मान पढ़ो।", "હવે ચારેય ખૂણાના માપ વાંચો."],
  hK2: ["Is each one still 90°?", "क्या हर कोण अब भी 90° है?", "શું દરેક ખૂણો હજી 90° છે?"],
  hK3: ["O is no longer the midpoint of AC.", "O अब AC का मध्य बिंदु नहीं है।", "O હવે AC નું મધ્યબિંદુ નથી."],
  /* working (the hint card) */
  wP1: ["Equal strips joined at their midpoints make four isosceles triangles.", "बराबर पट्टियाँ मध्य बिंदु पर जुड़ें तो चार समद्विबाहु त्रिभुज बनते हैं।", "સરખી પટ્ટીઓ મધ્યબિંદુએ જોડાય તો ચાર સમદ્વિબાજુ ત્રિકોણ બને છે."],
  wP2: ["For crossing angle x, the base angles are 90° − x/2 and x/2.", "क्रॉसिंग कोण x हो तो आधार कोण 90° − x/2 और x/2 होते हैं।", "ક્રોસિંગ ખૂણો x હોય તો પાયાના ખૂણા 90° − x/2 અને x/2 છે."],
  wP3: ["Each corner is their sum: 90°, whatever x is.", "हर कोण उनका योग है: 90°, x चाहे जो हो।", "દરેક ખૂણો તેમનો સરવાળો છે: 90°, x ગમે તે હોય."],
  wNote: ["Measuring three angles only suggests the rule. The working proves it.", "तीन कोण नापने से बस नियम का संकेत मिलता है। हल उसे सिद्ध करता है।", "ત્રણ ખૂણા માપવાથી નિયમનો ફક્ત અણસાર મળે છે. ઉકેલ તેને સાબિત કરે છે."],
  wU1: ["Strips of {a} cm and {b} cm joined at midpoints, crossing at 90°, make a rhombus with sides of {s} cm.", "{a} सेमी और {b} सेमी की पट्टियाँ मध्य बिंदु पर 90° पर क्रॉस हों तो {s} सेमी भुजा का समचतुर्भुज बनता है।", "{a} સેમી અને {b} સેમીની પટ્ટીઓ મધ્યબિંદુએ 90° પર ક્રોસ થાય તો {s} સેમી બાજુનો સમચતુષ્કોણ બને છે."],
  wU2: ["Its corners are {p}° and {q}°, so it is not a rectangle.", "इसके कोण {p}° और {q}° हैं, इसलिए यह आयत नहीं है।", "તેના ખૂણા {p}° અને {q}° છે, તેથી તે લંબચોરસ નથી."],
  wU3: ["Unequal strips never give four 90° corners, at any angle.", "असमान पट्टियाँ किसी भी कोण पर चार 90° कोण नहीं देतीं।", "અસમાન પટ્ટીઓ કોઈ પણ ખૂણે ચાર 90° ખૂણા આપતી નથી."],
  wO1: ["The halves of AC are {a} cm and {b} cm: not equal.", "AC के दोनों भाग {a} सेमी और {b} सेमी हैं: बराबर नहीं।", "AC ના બંને ભાગ {a} સેમી અને {b} સેમી છે: સરખા નથી."],
  wO2: ["The corners read {c1}°, {c2}°, {c3}° and {c4}°.", "कोण {c1}°, {c2}°, {c3}° और {c4}° हैं।", "ખૂણા {c1}°, {c2}°, {c3}° અને {c4}° છે."],
  wO3: ["Equal strips must also be joined at their midpoints.", "बराबर पट्टियाँ मध्य बिंदु पर भी जुड़नी चाहिए।", "સરખી પટ્ટીઓ મધ્યબિંદુએ પણ જોડાવી જોઈએ."],
});

/* ---------------------------------------------------------------- the model */
/* w = { la, lb: strip lengths (cm), ao, bo: distance A->O and B->O (cm), th: the angle between the strips at O (angle COB, degrees), moved, tried } */
function csGeom(w) {
  var v = [Math.cos(w.th * D2R), -Math.sin(w.th * D2R)];
  var P = [[-w.ao, 0], mulP(v, w.bo), [w.la - w.ao, 0], mulP(v, -(w.lb - w.bo))], ang = [], side = [], i;   /* A B C D */
  for (i = 0; i < 4; i++) {
    var p = P[i], t1 = subP(P[(i + 3) % 4], p), t2 = subP(P[(i + 1) % 4], p);
    ang.push(Math.acos(clampN(dotP(t1, t2) / (Math.hypot(t1[0], t1[1]) * Math.hypot(t2[0], t2[1])), -1, 1)) / D2R);
    side.push(dist(p, P[(i + 1) % 4]));   /* AB BC CD DA */
  }
  return { P: P, ang: ang, side: side };
}
function csRect(g) { return g.ang.every(function (a) { return Math.abs(a - 90) < 0.5; }); }
function csName(g, w) {
  var eq = g.side.every(function (s) { return Math.abs(s - g.side[0]) < 0.005; }), mid = Math.abs(w.ao - w.la / 2) < 1e-9 && Math.abs(w.bo - w.lb / 2) < 1e-9, s = g.side;
  if (csRect(g)) return eq ? "shSquare" : "shRect";
  if (mid) return eq ? "shRhombus" : "shPara";
  if ((Math.abs(s[0] - s[3]) < 0.005 && Math.abs(s[1] - s[2]) < 0.005) || (Math.abs(s[0] - s[1]) < 0.005 && Math.abs(s[2] - s[3]) < 0.005)) return "shKite";
  return "shQuad";
}
function csWith(w, ch) { var o = {}, k; for (k in w) o[k] = w[k]; for (k in ch) o[k] = ch[k]; return o; }
function csAnyRect(w) { var t; for (t = 10; t <= 170; t += 5) if (csRect(csGeom(csWith(w, { th: t })))) return true; return false; }
function csMasked() { var r = roundOf(), id = stepId(); return (r.k === 1 && id === "pickPred") || (!!r.mask && !S.closed); }
function csDeg(a) { return Math.round(a) + "°"; }

var RR = [
  { k: 1, steps: ["pickPred", "build", "pickWhy"], la: 8, init: { lb: 5, ao: 3, bo: 2, th: 70 }, ext: [9, 9] },
  { k: 2, steps: ["ang", "pickCorner"], la: 8, init: { lb: 8, ao: 4, bo: 4, th: 100 }, tgt: 60, after: "rAngC", ext: [8.5, 8.5] },
  { k: 3, steps: ["ang", "pickCorner"], la: 8, init: { lb: 8, ao: 4, bo: 4, th: 100 }, tgt: 140, after: "rAngP", mask: true, ext: [8.5, 8.5] },
  { k: 4, steps: ["ang", "pickSide", "pickSq"], la: 8, init: { lb: 8, ao: 4, bo: 4, th: 130 }, tgt: 90, after: "rAngS", ext: [8.5, 8.5] },
  { k: 5, steps: ["set6", "try", "pickNo"], la: 8, init: { lb: 8, ao: 4, bo: 4, th: 60 }, six: 6, mid: true, ext: [8.5, 9] },
  { k: 6, steps: ["slide", "pickBroke"], la: 8, init: { lb: 8, ao: 4, bo: 4, th: 90 }, off: 2, ext: [8.5, 8.5] }
];

/* the controls shown on each action step: [key, id, low, high] */
function csRows(r, id) {
  if (id === "build") return [["lb", "bd", 4, 9], ["ao", "ao", 1, r.la - 1], ["bo", "bo", 1, S.w.lb - 1]];
  if (id === "ang") return [["th", "an", 20, 160]];
  if (id === "set6") return [["lb", "bd", 4, 9], ["th", "an", 20, 160]];
  if (id === "try") return [["th", "an", 20, 160]];
  if (id === "slide") return [["ao", "ao", 1, r.la - 1]];
  return [];
}
function csLabel(key, w) { return key === "lb" ? "BD " + cmS(w.lb) : key === "ao" ? "AO " + cmS(w.ao) : key === "bo" ? "BO " + cmS(w.bo) : tr("angW") + " " + w.th + "°"; }
function csLive() {
  var w = S.w, g = csGeom(w);
  if (csMasked()) say(tr("mHidden")); else say(tr(csRect(g) ? "mRect" : "mNot"));
}
function csChg(row, d) {
  var w = S.w, r = roundOf(), key = row[0], st = key === "th" ? 10 : 1, v = clampN(w[key] + d * st, row[2], row[3]);
  if (v === w[key]) { softMiss(tr("mFull")); return; }
  w[key] = v; w.moved = (w.moved || 0) + 1;
  if (key === "lb") { w.bo = r.mid ? w.lb / 2 : Math.min(w.bo, w.lb - 1); }
  if (key === "th" && w.tried.indexOf(v) < 0) w.tried.push(v);
  sfx.tick(); csLive();
}
function csOpts(list) { return list.map(function (k) { return tr(k); }); }
function csCornerOpts(w) {   /* the true corner and the two tempting wrong ones, ascending */
  var a = Math.round(csGeom(w).ang[0]), set = [a, w.th, 180 - w.th].filter(function (v, i, arr) { return arr.indexOf(v) === i; });
  while (set.length < 3) set.push(set[set.length - 1] + 30);
  return { opts: set.sort(function (x, y) { return x - y; }).map(csDeg), ans: csDeg(a) };
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { la: r.la, lb: r.init.lb, ao: r.init.ao, bo: r.init.bo, th: r.init.th, moved: 0, tried: [] }; },
  task: function (r, id, w) {
    if (id === "pickPred") return tr("tPred");
    if (id === "build") return tr("tBuild", { n: r.la });
    if (id === "pickWhy") return tr("tWhy");
    if (id === "ang") return r.mask ? tr("tAngP", { a: r.tgt }) : tr("tAng", { a: r.tgt });
    if (id === "pickCorner") return r.mask ? tr("tPredC") : tr("tCorner");
    if (id === "pickSide") return tr("tSide");
    if (id === "pickSq") return tr("tSq");
    if (id === "set6") return tr("tSix", { a: 90, b: r.six });
    if (id === "try") return tr("tTry");
    if (id === "pickNo") return tr("tNo");
    if (id === "slide") return tr("tSlide", { d: r.off });
    return tr("tBroke");
  },
  say: function (r, id) { return tr(id === "pickPred" ? "sayPred" : id === "build" || id === "set6" ? "sayBuild" : id === "ang" ? "sayAng" : id === "try" ? "sayTry" : id === "slide" ? "saySlide" : "sayPick"); },
  ready: function (r, id, w) { return id === "try" ? w.tried.length >= 4 : (w.moved || 0) > 0; },
  judge: function (r, id, w) {
    if (id === "build") return csRect(csGeom(w)) ? null : { kind: w.lb !== r.la ? "len" : "joint" };
    if (id === "ang") return w.th === r.tgt ? null : { a: w.th };
    if (id === "set6") return w.lb === r.six && w.th === 90 ? null : {};
    if (id === "slide") return w.ao === r.off ? null : { a: w.ao };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "build") { w.lb = r.la; w.ao = r.la / 2; w.bo = r.la / 2; }
    if (id === "ang") w.th = r.tgt;
    if (id === "set6") { w.lb = r.six; w.bo = r.six / 2; w.th = 90; }
    if (id === "try") w.tried = [w.th, 30, 60, 120];
    if (id === "slide") w.ao = r.off;
  },
  pick: function (r, id) {
    var w = S.w, g = csGeom(w), s;
    if (id === "pickPred") return { opts: csOpts(["oYes", "oNo"]), ans: tr(csRect(g) ? "oYes" : "oNo") };
    if (id === "pickWhy") return { opts: csOpts(["oEqMid", "oEqAny", "oAnyMid"]), ans: tr("oEqMid") };
    if (id === "pickCorner") return csCornerOpts(w);
    if (id === "pickSide") {
      s = [w.la / 2, g.side[0], w.la].map(function (v) { return fmt(v, 2) + " " + tr("cm"); });
      return { opts: s, ans: fmt(g.side[0], 2) + " " + tr("cm") };
    }
    if (id === "pickSq") return { opts: csOpts(["oYesR", "oNoR", "oOnlySq"]), ans: tr(csRect(g) ? "oYesR" : "oNoR") };
    if (id === "pickNo") return { opts: csOpts(["oNone", "oNinety", "oEvery"]), ans: tr(csAnyRect(w) ? "oEvery" : "oNone") };
    return { opts: csOpts(["oStay", "oNotAll", "oSmaller"]), ans: tr(csRect(g) ? "oStay" : "oNotAll") };
  },
  truth: function (r) { var g = csGeom(S.w); return tr(csName(g, S.w)) + ": " + g.ang.map(csDeg).join(", "); },
  msg: function (r, id, kind, j) {
    var w = S.w;
    if (id.indexOf("pick") === 0) return tr(kind === "right" ? (id === "pickWhy" ? "rWhy" : id === "pickNo" ? "rNo" : "rPick") : kind === "ans" ? "ansPick" : "missPick");
    if (id === "build") return kind === "right" ? tr("rBuild") : kind === "ans" ? tr("ansBuild", { n: r.la }) : tr(j && j.kind === "len" ? "missLen" : "missJoint");
    if (id === "ang") return kind === "right" ? tr(r.after, { a: r.tgt }) : kind === "ans" ? tr("ansAng", { a: r.tgt }) : tr("missAng", { a: j ? j.a : w.th, b: r.tgt });
    if (id === "set6") return kind === "right" ? tr("rSix", { a: 90, b: r.six }) : kind === "ans" ? tr("ansSix", { a: 90, b: r.six }) : tr("missSix", { a: 90, b: r.six });
    if (id === "try") return kind === "ans" ? tr("ansTry") : tr("rTry", { n: Math.max(0, w.tried.length - 1) });
    return kind === "right" ? tr("rSlide", { d: r.off }) : kind === "ans" ? tr("ansSlide", { d: r.off }) : tr("missSlide", { a: j ? j.a : w.ao, d: r.off });
  },
  hints: function (r, id) {
    var a = r.tgt, p = { a: a, b: r.six, d: r.off, n: r.la };
    var T3 = { pickPred: "hPd", build: "hB", pickWhy: "hW", ang: "hA", pickCorner: r.mask ? "hQ" : "hC", pickSide: "hS", pickSq: "hR", set6: "hX", "try": "hT", pickNo: "hN", slide: "hD", pickBroke: "hK" }[id];
    return [tr(T3 + "1", p), tr(T3 + "2", p), tr(T3 + "3", p)];
  },
  working: function (r) {
    var l = [tr("wP1"), tr("wP2"), tr("wP3")], g, w;
    if (r.k === 4) l.push(tr("wNote"));
    if (r.k === 5) {
      w = csWith(ENG.reset(r), { lb: r.six, bo: r.six / 2, th: 90 }); g = csGeom(w);
      l = [tr("wU1", { a: r.la, b: r.six, s: fmt(g.side[0], 2) }), tr("wU2", { p: Math.round(Math.min.apply(null, g.ang)), q: Math.round(Math.max.apply(null, g.ang)) }), tr("wU3")];
    }
    if (r.k === 6) {
      w = csWith(ENG.reset(r), { ao: r.off }); g = csGeom(w);
      l = [tr("wO1", { a: r.off, b: r.la - r.off }), tr("wO2", { c1: Math.round(g.ang[0]), c2: Math.round(g.ang[1]), c3: Math.round(g.ang[2]), c4: Math.round(g.ang[3]) }), tr("wO3"), tr("wNote")];
    }
    return l;
  },
  snap: function (r, w, id) {
    var o = { lengthAC: w.la, lengthBD: w.lb, jointAC: w.ao, jointBD: w.bo, crossingAngle: w.th, cardIndex: S.i + 1 };
    if (!csMasked()) { var g = csGeom(w); o.corners = g.ang.map(function (v) { return Math.round(v); }); o.sides = g.side.map(function (v) { return +fmt(v, 2); }); o.figure = csName(g, w); }
    return o;
  },
  solve: function (r, id, w) {
    if (id === "build") { w.lb = r.la; w.ao = r.la / 2; w.bo = r.la / 2; }
    if (id === "ang") w.th = r.tgt;
    if (id === "set6") { w.lb = r.six; w.bo = r.six / 2; w.th = 90; }
    if (id === "try") w.tried = [w.th, 30, 60, 120];
    if (id === "slide") w.ao = r.off;
    w.moved = 1;
  },
  wrong: function (r, id, w) {
    if (id === "build") { w.lb = r.la - 2; w.bo = Math.min(w.bo, w.lb - 1); w.moved = 1; }
    if (id === "ang") { w.th = r.tgt === 90 ? 70 : 90; w.moved = 1; }
    if (id === "set6") { w.lb = 7; w.bo = 3.5; w.moved = 1; }
    if (id === "slide") { w.ao = 3; w.moved = 1; }
  },
  onStep: function (r, id, w) { if (id === "try") w.tried = [w.th]; },
  introArt: function (g, x, y, w, h) {
    var O = [x + w / 2, y + h / 2], a = [O[0] - 150, O[1] + 40], c = [O[0] + 150, O[1] - 40], b = [O[0] - 60, O[1] - 110], d = [O[0] + 60, O[1] + 110];
    el("path", { d: pathOf([a, b, c, d]), fill: "none", stroke: C.purple, "stroke-width": 6 }, g); gline(g, a, c, C.accentLight, 16); gline(g, b, d, C.coral, 16); pointDot(g, O, "O", { fill: C.ink });
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pick = isPick(id), rows = csRows(r, id), RW = 300, CW = 400, i;
    var rx = pick || !rows.length ? bw - 44 - RW : bw - 44 - CW - 20 - RW, zx = 44, zy = 44, zw = rx - 20 - zx, zh = bh - 88;
    var gm = csGeom(w), masked = csMasked(), rect = !masked && csRect(gm), nm = csName(gm, w);
    var k = clampN(Math.min((zw - 120) / r.ext[0], (zh - 96) / r.ext[1]), 18, 44);
    var xs = gm.P.map(function (p) { return p[0]; }), ys = gm.P.map(function (p) { return p[1]; });
    var bx = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2, by = (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2, ccx = zx + zw / 2, ccy = zy + zh / 2;
    function scr(p) { return [ccx + (p[0] - bx) * k, ccy + (p[1] - by) * k]; }
    var Pp = gm.P.map(scr), O = scr([0, 0]), L4 = ["A", "B", "C", "D"];
    paperSheet(g, zx, zy, zw, zh);
    /* the thread, pulled tight round the four ends */
    var thread = rect ? C.good : C.purple;
    el("path", { d: pathOf(Pp), fill: thread, "fill-opacity": rect ? 0.14 : 0.07, stroke: "none" }, g);
    /* the two strips */
    gline(g, Pp[0], Pp[2], C.accentDark, 28); gline(g, Pp[0], Pp[2], C.accentLight, 20); gline(g, Pp[0], Pp[2], "#fff", 3).setAttribute("opacity", 0.45);
    gline(g, Pp[1], Pp[3], C.coralDark, 28); gline(g, Pp[1], Pp[3], C.coralLight, 20); gline(g, Pp[1], Pp[3], "#fff", 3).setAttribute("opacity", 0.45);
    el("path", { d: pathOf(Pp), fill: "none", stroke: thread, "stroke-width": 6, "stroke-linejoin": "round" }, g);
    /* equal halves carry the same number of marks, unequal halves do not */
    var eqA = Math.abs(w.ao - w.la / 2) < 1e-9, eqB = Math.abs(w.bo - w.lb / 2) < 1e-9;
    equalTicks(g, Pp[0], O, 1, C.accentDark, 20); equalTicks(g, O, Pp[2], eqA ? 1 : 2, C.accentDark, 20);
    equalTicks(g, Pp[1], O, 2, C.coralDark, 20); equalTicks(g, O, Pp[3], eqB ? 2 : 3, C.coralDark, 20);
    /* the crossing angle at O, and the right-angle marks */
    var arcR = Math.min(46, k * 1.2);
    el("path", { d: arcXY(O, arcR, -w.th, 0), fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-linecap": "round" }, g);
    for (i = 0; i < 4; i++) if (!masked && Math.abs(gm.ang[i] - 90) < 0.5) rightAngleMark(g, Pp[i], Pp[(i + 3) % 4], Pp[(i + 1) % 4], 28, C.good);
    /* the pegs, with their letters just beyond the ends */
    for (i = 0; i < 4; i++) {
      var u = unitP(subP(Pp[i], O)), lp = [clampN(Pp[i][0] + u[0] * 36, zx + 34, zx + zw - 34), clampN(Pp[i][1] + u[1] * 36, zy + 30, zy + zh - 30)];
      pointDot(g, Pp[i], L4[i], { r: 11, fill: C.ink, ink: i % 2 ? C.coralDark : C.accentDark, anchor: "middle", dx: lp[0] - Pp[i][0], dy: lp[1] - Pp[i][1] + 11 });
    }
    var bis = unitP(addP(unitP(subP(Pp[2], O)), unitP(subP(Pp[1], O)))), od = [-bis[0], -bis[1]];
    if (Math.abs(w.th - 180) < 1) od = [0, 1];
    pointDot(g, O, "O", { r: 13, fill: C.ink, ink: C.ink, anchor: "middle", dx: od[0] * 38, dy: od[1] * 38 + 11 });
    /* the read-outs: four corners, four sides, the name of the figure */
    var y = 70, bold = BOLD;
    txt(g, tr("rdCorners"), rx, y, { size: "micro", weight: REG, fill: C.inkSoft });
    for (i = 0; i < 4; i++) {
      var good = !masked && Math.abs(gm.ang[i] - 90) < 0.5;
      txt(g, L4[i] + " " + (masked ? "?" : csDeg(gm.ang[i])), rx + (i % 2) * 150, y + 40 + Math.floor(i / 2) * 38, { size: "micro", weight: bold, fill: masked ? C.inkSoft : good ? C.good : C.coralDark });
    }
    y = 196; txt(g, tr("rdSides"), rx, y, { size: "micro", weight: REG, fill: C.inkSoft });
    var SN = ["AB", "BC", "CD", "DA"];
    for (i = 0; i < 4; i++) txt(g, SN[i] + " " + (masked && r.k === 1 ? "?" : fmt(gm.side[i], 2)), rx + (i % 2) * 150, y + 40 + Math.floor(i / 2) * 38, { size: "micro", weight: bold, fill: masked && r.k === 1 ? C.inkSoft : C.ink });
    y = 320; txt(g, tr("rdShape"), rx, y, { size: "micro", weight: REG, fill: C.inkSoft });
    var nmText = masked ? "?" : tr(nm), nl = wrapLines(nmText, RW, T.micro);
    for (i = 0; i < nl.length && i < 2; i++) txt(g, nl[i], rx, y + 38 + i * 38, { size: "micro", weight: bold, fill: !masked && rect ? C.good : C.ink });
    /* the controls */
    if (!pick) rows.forEach(function (row, n) {
      var key = row[0];
      stepper(g, row[1], bw - 44 - CW, 44 + n * 116, CW, 104, csLabel(key, w), function () { csChg(row, -1); }, function () { csChg(row, 1); }, { off: S.closed, minusOff: w[key] <= row[2], plusOff: w[key] >= row[3] });
    });
  },
  geo: function () { var w = S.w, gm = csGeom(w); return { w: w, corners: gm.ang, sides: gm.side, name: csName(gm, w), step: stepId() }; },
  pillKeys: {
    sayPred: 0, sayBuild: 0, sayAng: 0, saySlide: 0, sayTry: 0, sayPick: 0, mRect: 0, mNot: 0, mHidden: 0, mFull: 0, rBuild: 0, rAngC: { a: 140 }, rAngP: { a: 140 }, rAngS: { a: 140 },
    rSix: { a: 90, b: 6 }, rTry: { n: 3 }, rSlide: { d: 2 }, rPick: 0, rWhy: 0, rNo: 0, missLen: 0, missJoint: 0, missAng: { a: 150, b: 140 }, missSix: { a: 90, b: 6 },
    missSlide: { a: 3, d: 2 }, missPick: 0, ansBuild: { n: 8 }, ansAng: { a: 140 }, ansSix: { a: 90, b: 6 }, ansTry: 0, ansSlide: { d: 2 }, ansPick: 0,
    hB1: 0, hB2: 0, hB3: { n: 8 }, hPd1: 0, hPd2: 0, hPd3: 0, hW1: 0, hW2: 0, hW3: 0, hA1: 0, hA2: 0, hA3: { a: 140 }, hC1: 0, hC2: 0, hC3: 0, hQ1: 0, hQ2: 0, hQ3: 0,
    hS1: 0, hS2: 0, hS3: 0, hR1: 0, hR2: 0, hR3: 0, hX1: 0, hX2: { b: 6 }, hX3: { a: 90, b: 6 }, hT1: { b: 6 }, hT2: 0, hT3: 0, hN1: 0, hN2: 0, hN3: 0,
    hD1: 0, hD2: 0, hD3: { d: 2 }, hK1: 0, hK2: 0, hK3: 0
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "crossing_strips" });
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
