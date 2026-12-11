// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch12_viral_newtools/class7_ch12_decimal_column_drop_chart.html ("Decimal Column Drop Chart", M2.S13.T13.C72.2D1; the HTML's own id was class7_ch12_decimal_column_drop_chart).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S13.T13.C72.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Decimal Column Drop Chart board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Decimal Column Drop Chart"></svg>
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
/* Decimal Column Drop Chart · M2.S13.T13.C72.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 12 Another Peek Beyond the Point.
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
var TOOL_ID = "M2.S13.T13.C72.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch12:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Decimal Column Drop Chart
// KEY: decimal_column_drop_chart
// PICS: hero_columndrop

/* NCERT Ganita Prakash Grade 7 ch 12, "Dividing a Decimal by 10, 100 and 1000". Learning object: a place value chart (Thousands .. Millionths).
   MINIMAL (educator FEED1): the board is the chart and its tiles, nothing else. The child slides the WHOLE row of digit tiles as many columns as the divisor has
   zeroes (right to divide, left to check); the point stays still. Empty places between the point and the first digit take a 0: tap the empty place.
   No divisor buttons, no live reading, no zero tray, no results table (the ribbon stays on the last card as its context). Numbers are exact: a digit string plus a count of decimal places. */
Object.assign(STR, {
  title: ["Decimal Column Drop Chart", "दशमलव स्तंभ खिसकाने का चार्ट", "દશાંશ સ્તંભ ખસેડવાનો ચાર્ટ"],
  blurb: ["Divide by 10, 100, 1000. Slide the tiles right.", "10, 100, 1000 से भाग दो। टाइलें दाएँ खिसकाओ।", "10, 100, 1000 વડે ભાગો. ટાઇલ જમણે ખસેડો."],
  finishTitle: ["Dividing decimals by 10, 100 and 1000", "दशमलव को 10, 100, 1000 से भाग देना", "દશાંશને 10, 100, 1000 વડે ભાગવા"],
  tP1: ["Will 21.1 ÷ 10 be bigger or smaller than 21.1?", "21.1 ÷ 10, 21.1 से बड़ा होगा या छोटा?", "21.1 ÷ 10, 21.1 કરતાં મોટો હશે કે નાનો?"],
  tP2: ["0.13 ÷ 1000: how many zeroes right after the point?", "0.13 ÷ 1000: बिंदु के तुरंत बाद कितने शून्य?", "0.13 ÷ 1000: ચિહ્ન પછી તરત કેટલા શૂન્ય?"],
  tP3: ["Predict: what is 214.6 ÷ 100?", "अनुमान लगाओ: 214.6 ÷ 100 क्या है?", "અંદાજ લગાવો: 214.6 ÷ 100 શું થાય?"],
  tP4: ["Where is the decimal point in 58?", "58 में दशमलव बिंदु कहाँ है?", "58 માં દશાંશ ચિહ્ન ક્યાં છે?"],
  tP5: ["3.9 cm in metres: divide 3.9 by what?", "3.9 सेमी को मीटर में: 3.9 को किससे भाग दें?", "3.9 સેમી મીટરમાં: 3.9 ને શેનાથી ભાગવા?"],
  tSl: ["Work out {a} ÷ {d}. Slide the tiles.", "{a} ÷ {d} निकालो। टाइलें खिसकाओ।", "{a} ÷ {d} કરો. ટાઇલ ખસેડો."],
  tBk: ["Check: {a} × {d}. Slide the tiles back.", "जाँच: {a} × {d}। टाइलें वापस खिसकाओ।", "તપાસ: {a} × {d}. ટાઇલ પાછી ખસેડો."],
  oBig: ["Bigger", "बड़ा", "મોટો"], oSmall: ["Smaller", "छोटा", "નાનો"], oSame: ["The same", "बराबर", "સરખો"],
  oAf5: ["After the 5", "5 के बाद", "5 પછી"], oAf8: ["After the 8", "8 के बाद", "8 પછી"], oBe5: ["Before the 5", "5 से पहले", "5 પહેલાં"],
  pl1: ["tenths", "दसवें भाग", "દશાંશ"], pl2: ["hundredths", "सौवें भाग", "સોમો ભાગ"], pl3: ["thousandths", "हज़ारवें भाग", "હજારમો ભાગ"],
  pl4: ["ten-thousandths", "दस-हज़ारवें भाग", "દસ-હજારમો ભાગ"], pl5: ["hundred-thousandths", "लाखवें भाग", "લાખમો ભાગ"], pl6: ["millionths", "दस-लाखवें भाग", "દસ-લાખમો ભાગ"],
  rbWhole: ["Ribbon: 3.9 m cut into 100 pieces", "रिबन: 3.9 मी, 100 टुकड़े", "રિબન: 3.9 મી, 100 ટુકડા"],
  rbPiece: ["One piece = 3.9 cm = ? m", "एक टुकड़ा = 3.9 सेमी = ? मी", "એક ટુકડો = 3.9 સેમી = ? મી"],
  sayPick: ["Predict first. Pick an answer.", "पहले अनुमान लगाओ। उत्तर चुनो।", "પહેલાં અંદાજ લગાવો. જવાબ પસંદ કરો."],
  saySl: ["Slide the tiles right. Tap a gap for 0.", "टाइलें दाएँ खिसकाओ। 0 के लिए खाली जगह दबाओ।", "ટાઇલ જમણે ખસેડો. 0 માટે ખાલી જગ્યા દબાવો."],
  sayBk: ["Slide the tiles back to the left.", "टाइलें वापस बाएँ खिसकाओ।", "ટાઇલ પાછી ડાબે ખસેડો."],
  mZeroNo: ["Drop 0 in an empty place after the point.", "0 को बिंदु के बाद खाली जगह में रखो।", "0 ને ચિહ્ન પછીની ખાલી જગ્યામાં મૂકો."],
  rPick: ["Good prediction! Now try it on the chart.", "बढ़िया अनुमान! अब चार्ट पर आज़माओ।", "સરસ અંદાજ! હવે ચાર્ટ પર અજમાવો."],
  rSl: ["= {q}. Check: {q} × {d} = {a}", "= {q}। जाँच: {q} × {d} = {a}", "= {q}. તપાસ: {q} × {d} = {a}"],
  rBk: ["{a} × {d} = {q}. Back at the start!", "{a} × {d} = {q}। फिर शुरुआत पर!", "{a} × {d} = {q}. પાછા શરૂઆતે!"],
  mWayDiv: ["{a} × {m} = {b}. Slide right.", "{a} × {m} = {b}। दाएँ खिसकाओ।", "{a} × {m} = {b}. જમણે ખસેડો."],
  mWayMul: ["{a} ÷ {m} = {b}. Slide left.", "{a} ÷ {m} = {b}। बाएँ खिसकाओ।", "{a} ÷ {m} = {b}. ડાબે ખસેડો."],
  mAmt: ["Zeroes in {d}: {k}. You slid {n}.", "{d} में शून्य: {k}। तुमने {n} खिसकाया।", "{d} માં શૂન્ય: {k}. તમે {n} ખસેડ્યા."],
  mZero: ["Empty places need a 0. Tap them.", "खाली जगहों में 0 चाहिए। उन्हें दबाओ।", "ખાલી જગ્યામાં 0 જોઈએ. તેને દબાવો."],
  mZeroX: ["Put 0 only between the point and the digits.", "0 केवल बिंदु और अंकों के बीच रखो।", "0 ફક્ત ચિહ્ન અને અંકોની વચ્ચે મૂકો."],
  mPickMiss: ["Not quite. Look at the chart again.", "ठीक नहीं। चार्ट फिर देखो।", "બરાબર નથી. ચાર્ટ ફરી જુઓ."],
  ansSl: ["Chart: {a} {s} {d} = {q}", "चार्ट: {a} {s} {d} = {q}", "ચાર્ટ: {a} {s} {d} = {q}"],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hA1: ["Bigger or smaller than the starting number?", "शुरुआती संख्या से बड़ा या छोटा?", "શરૂઆતના આંકથી મોટો કે નાનો?"],
  hA2: ["Each zero moves the point one place left.", "हर शून्य बिंदु को एक स्थान बाएँ ले जाता है।", "દરેક શૂન્ય ચિહ્નને એક સ્થાન ડાબે લઈ જાય."],
  hA3: ["Count the zeroes. Fill any gap with a 0.", "शून्य गिनो। खाली जगह में 0 भरो।", "શૂન્ય ગણો. ખાલી જગ્યામાં 0 ભરો."],
  hB2: ["Each zero moves the point one place right.", "हर शून्य बिंदु को एक स्थान दाएँ ले जाता है।", "દરેક શૂન્ય ચિહ્નને એક સ્થાન જમણે લઈ જાય."],
  hB3: ["Slide the tiles left by the same number.", "टाइलें उतने ही स्थान बाएँ खिसकाओ।", "ટાઇલ એટલા જ સ્થાન ડાબે ખસેડો."],
  hp1: ["Dividing by 10 makes every digit smaller.", "10 से भाग देने पर हर अंक छोटा होता है।", "10 વડે ભાગતાં દરેક અંક નાનો થાય છે."],
  hp2: ["3 zeroes in 1000: the point moves 3 left.", "1000 में 3 शून्य: बिंदु 3 बाएँ जाता है।", "1000 માં 3 શૂન્ય: ચિહ્ન 3 ડાબે જાય."],
  hp3: ["2 zeroes in 100: the point moves 2 left.", "100 में 2 शून्य: बिंदु 2 बाएँ जाता है।", "100 માં 2 શૂન્ય: ચિહ્ન 2 ડાબે જાય."],
  hp4: ["58 is whole: the point sits at its end.", "58 पूर्ण संख्या है: बिंदु अंत में होता है।", "58 પૂર્ણ આંક છે: ચિહ્ન અંતે હોય છે."],
  hp5: ["1 m has how many cm? Divide by that.", "1 मी में कितने सेमी? उसी से भाग दो।", "1 મીમાં કેટલા સેમી? તેનાથી ભાગો."],
  wDiv: ["{a} ÷ {d} = {q}. Every digit moves {k} to the right.", "{a} ÷ {d} = {q}। हर अंक {k} स्थान दाएँ जाता है।", "{a} ÷ {d} = {q}. દરેક અંક {k} સ્થાન જમણે જાય છે."],
  wZero: ["Empty places after the point get a 0.", "बिंदु के बाद की खाली जगहों में 0 आता है।", "ચિહ્ન પછીની ખાલી જગ્યાઓમાં 0 આવે છે."],
  wBk: ["{a} × {d} = {q}. The tiles slide back to the left.", "{a} × {d} = {q}। टाइलें वापस बाएँ खिसकती हैं।", "{a} × {d} = {q}. ટાઇલ પાછી ડાબે ખસે છે."],
  wRib: ["3.9 cm = 0.039 m. Slide left 3 places: 39 mm.", "3.9 सेमी = 0.039 मी। 3 स्थान बाएँ: 39 मिमी।", "3.9 સેમી = 0.039 મી. 3 સ્થાન ડાબે: 39 મિમી."],
  wSame: ["Dividing by 10, 100 or 1000 moves the point left by the zeroes.", "10, 100, 1000 से भाग देने पर बिंदु शून्यों जितना बाएँ जाता है।", "10, 100, 1000 વડે ભાગતાં ચિહ્ન શૂન્ય જેટલું ડાબે જાય છે."]
});

var COLS = 10, HEADS = ["1000", "100", "10", "1", "0.1", "0.01", "0.001", "0.0001", "0.00001", "0.000001"], TX = 28;   /* NOT "PG": shell.js owns a global PG (the pointer gesture, null between touches) and a clash turned every size into null after the first tap */
var G = { x0: 40, gap: 28, colW: 100, cellsTop: 0, cellH: 80 };

/* ---- exact numbers: a digit string and a count of decimal places ---- */
function numStr(dg, dp) {
  if (dp <= 0) return dg + new Array(1 - dp).join("0");
  while (dg.length <= dp) dg = "0" + dg;
  return (dg.slice(0, dg.length - dp) + "." + dg.slice(dg.length - dp)).replace(/0+$/, "").replace(/\.$/, "");
}
function pow10(k) { return "1" + new Array(k + 1).join("0"); }
function tilesOf(dg, dp) { var n = dg.length, t = [], i; for (i = 0; i < n; i++) t.push({ c: 3 - (n - 1 - i - dp), d: +dg.charAt(i) }); return t; }

var RR = [
  { dg: "211", dp: 1, steps: ["pick", "s1", "s2"], sl: { s1: { op: "div", k: 1 }, s2: { op: "div", k: 4 } }, pick: { task: "tP1", opts: ["oBig", "oSmall", "oSame"], ans: "oSmall", expr: "21.1 ÷ 10 = ?", hint: "hp1" } },
  { dg: "13", dp: 2, steps: ["pick", "s1", "s2"], sl: { s1: { op: "div", k: 1 }, s2: { op: "div", k: 3 } }, pick: { task: "tP2", opts: ["2", "3", "4"], ans: "3", expr: "0.13 ÷ 1000 = ?", hint: "hp2" } },
  { dg: "2146", dp: 1, steps: ["pick", "s1", "s2"], sl: { s1: { op: "div", k: 2 }, s2: { op: "div", k: 4 } }, pick: { task: "tP3", opts: ["2.146", "21.46", "0.2146"], ans: "2.146", expr: "214.6 ÷ 100 = ?", hint: "hp3" } },
  { dg: "58", dp: 0, steps: ["pick", "s1", "s2"], sl: { s1: { op: "div", k: 1 }, s2: { op: "div", k: 3 } }, pick: { task: "tP4", opts: ["oAf5", "oAf8", "oBe5"], ans: "oAf8", expr: "58", hint: "hp4" } },
  { dg: "39", dp: 1, ribbon: true, steps: ["pick", "s1", "s2"], sl: { s1: { op: "div", k: 2 }, s2: { op: "mul", k: 2, from: "s1" } }, pick: { task: "tP5", opts: ["10", "100", "1000"], ans: "100", expr: "3.9 cm = ? m", hint: "hp5" } }
];
function slInfo(r, id) {   /* everything the strings need about one slide step */
  var s = r.sl[id], sd = s.from ? r.dp + r.sl[s.from].k : r.dp, ed = s.op === "div" ? sd + s.k : sd - s.k;
  return { op: s.op, k: s.k, sg: s.op === "div" ? 1 : -1, s: s.op === "div" ? "÷" : "×", d: pow10(s.k), a: numStr(r.dg, sd), q: numStr(r.dg, ed), sd: sd };
}
function startTiles(r, id) {
  var s = r.sl[id]; if (!s) return tilesOf(r.dg, r.dp);
  if (!s.from) return tilesOf(r.dg, r.dp);
  var t = tilesOf(r.dg, r.dp + r.sl[s.from].k), first = Math.min.apply(null, t.map(function (x) { return x.c; })), c;
  for (c = 4; c < first; c++) t.push({ c: c, d: 0, z: 1 });
  return t;
}
function reqZeros(r, id) {
  var s = r.sl[id], z = [], c; if (s.op !== "div") return z;
  var first = Math.min.apply(null, tilesOf(r.dg, r.dp).map(function (x) { return x.c; })) + s.k;
  for (c = 4; c < first; c++) z.push(c); return z;
}
function initStep(r, id, w) {
  var s = r.sl[id]; w.tiles = startTiles(r, isPick(id) ? "none" : id); w.off = 0; w.zeros = []; w.drag = null; w.op = s ? s.op : null;
}
function cellMap(w) { var m = {}; w.tiles.forEach(function (t) { m[t.c + w.off] = t.d; }); w.zeros.forEach(function (c) { m[c] = 0; }); return m; }
function writtenStr(w) {   /* the number as it would be WRITTEN from the tiles: gaps leave no mark */
  var m = cellMap(w), ip = "", dpt = "", last = -1, c;
  for (c = 0; c < 4; c++) if (m[c] != null) ip += m[c];
  for (c = 4; c < COLS; c++) if (m[c] != null) last = c;
  for (c = 4; c <= last; c++) if (m[c] != null) dpt += m[c];
  ip = ip.replace(/^0+(?=\d)/, ""); if (ip === "") ip = "0";
  return dpt ? ip + "." + dpt : ip;
}
function readStr(s) {   /* "0.13" -> "13 hundredths" */
  var p = s.split("."); if (p.length < 2) return ""; var n = p[1].length;
  return n >= 1 && n <= 6 ? (p[0] + p[1]).replace(/^0+(?=\d)/, "") + " " + tr("pl" + n) : "";
}
function clampOff(w, o) {
  var cs = w.tiles.map(function (t) { return t.c; }); return clampN(o, -Math.min.apply(null, cs), COLS - 1 - Math.max.apply(null, cs));
}
function colX(c) { return G.x0 + c * G.colW + (c >= 4 ? G.gap : 0); }
function colAt(x) { var c; for (c = 0; c < COLS; c++) if (x >= colX(c) && x < colX(c) + G.colW) return c; return -1; }
function placeZero(c) {   /* a tap on an empty place after the point writes a 0; a tap on a tile or on a back-check card does nothing */
  var w = S.w, m = cellMap(w);
  if (w.op !== "div" || c < 0 || m[c] != null) return;
  if (c < 4) { softMiss(tr("mZeroNo")); return; }
  w.zeros.push(c); sfx.pop();
}
function t28(g, s, x, y, o) { o = o || {}; var t = txt(g, s, x, y, o); t.setAttribute("font-size", o.fs || TX); return t; }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { var w = {}; initStep(r, r.steps[0], w); return w; },
  onStep: function (r, id, w) { initStep(r, id, w); },
  task: function (r, id) {
    if (isPick(id)) return tr(r.pick.task);
    var i = slInfo(r, id); return i.op === "div" ? tr("tSl", { a: i.a, d: i.d }) : tr("tBk", { a: i.a, d: i.d });
  },
  say: function (r, id) {
    if (isPick(id)) return tr("sayPick");
    var i = slInfo(r, id); return i.op === "div" ? tr("saySl", { d: i.d }) : tr("sayBk", { d: i.d });
  },
  ready: function (r, id, w) { return isPick(id) || w.off !== 0; },
  judge: function (r, id, w) {
    if (isPick(id)) return null;
    var i = slInfo(r, id), req = reqZeros(r, id), have = w.zeros.slice();
    if (w.off * i.sg < 0) return { kind: "way", a: i.a, m: pow10(Math.abs(w.off)), b: numStr(r.dg, i.sd + w.off), op: i.op };
    if (Math.abs(w.off) !== i.k) return { kind: "amt", n: Math.abs(w.off), k: i.k, d: i.d };
    var extra = have.filter(function (c) { return req.indexOf(c) < 0; }), miss = req.filter(function (c) { return have.indexOf(c) < 0; });
    if (extra.length) return { kind: "zx" };
    if (miss.length) { var wr = writtenStr(w); return { kind: "zero", w: wr, r: readStr(wr) }; }
    return null;
  },
  reveal: function (r, id, w) {
    if (isPick(id)) return; var i = slInfo(r, id);
    w.off = i.sg * i.k; w.zeros = reqZeros(r, id); w.drag = null;
  },
  pick: function (r) { var p = r.pick; return { opts: p.opts.map(function (k) { return STR[k] ? tr(k) : k; }), ans: STR[p.ans] ? tr(p.ans) : p.ans }; },
  truth: function (r) { return slInfo(r, "s2").q; },
  msg: function (r, id, kind, j) {
    if (isPick(id)) return kind === "right" ? tr("rPick") : kind === "ans" ? tr("ansPick") : tr("mPickMiss");
    var i = slInfo(r, id);
    if (kind === "right") return i.op === "div" ? tr("rSl", { a: i.a, d: i.d, q: i.q }) : tr("rBk", { a: i.a, d: i.d, q: i.q });
    if (kind === "ans") return tr("ansSl", { a: i.a, s: i.s, d: i.d, q: i.q });
    if (!j) return tr("mPickMiss");
    if (j.kind === "way") return tr(j.op === "div" ? "mWayDiv" : "mWayMul", { a: j.a, m: j.m, b: j.b });
    if (j.kind === "amt") return tr("mAmt", { d: j.d, k: j.k, n: j.n });
    if (j.kind === "zx") return tr("mZeroX");
    return tr("mZero", { w: j.w, r: j.r });
  },
  hints: function (r, id) {
    if (isPick(id)) return [tr("hA1"), tr("hA2"), tr(r.pick.hint)];
    return r.sl[id].op === "div" ? [tr("hA1"), tr("hA2"), tr("hA3")] : [tr("hA1"), tr("hB2"), tr("hB3")];
  },
  working: function (r) {
    var out = [], zero = false;
    ["s1", "s2"].forEach(function (id) {
      var i = slInfo(r, id);
      if (i.op === "div") { out.push(tr("wDiv", { a: i.a, d: i.d, q: i.q, k: i.k })); if (reqZeros(r, id).length) zero = true; }
      else out.push(tr("wBk", { a: i.a, d: i.d, q: i.q }));
    });
    if (zero) out.push(tr("wZero"));
    if (r.ribbon) out.push(tr("wRib"));
    return out;
  },
  snap: function (r, w, id) {
    var s = r.sl[id]; return { dividend: numStr(r.dg, r.dp), divisor: s ? pow10(s.k) : null, shift: w.off, zerosAdded: w.zeros.length, rowIndex: S.i, written: s ? writtenStr(w) : null };
  },
  solve: function (r, id, w) {
    if (isPick(id)) return; var i = slInfo(r, id);
    w.off = i.sg * i.k; w.zeros = reqZeros(r, id); w.drag = null;
  },
  wrong: function (r, id, w) {
    if (isPick(id)) return; var i = slInfo(r, id);
    w.off = -i.sg; w.zeros = []; w.drag = null;
  },
  introArt: function (g, x, y, w, h) { var i; for (i = 0; i < 5; i++) el("rect", { x: x + 40 + i * 90, y: y + 120, width: 76, height: 100, rx: 14, fill: C.accent }, g); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(); if (isPick(id)) return;
    if (kind === "down") {
      if (name === "row") w.drag = { k: "row", x0: x, o0: w.off };
      return;
    }
    var d = w.drag; if (!d) return;
    if (kind === "move") {
      if (moved) w.off = clampOff(w, d.o0 + Math.round((x - d.x0) / G.colW));
      return;
    }
    w.drag = null; if (kind === "cancel") return;
    if (!moved) {
      var c = colAt(x);
      if (c >= 0 && w.zeros.indexOf(c) >= 0) { w.zeros = w.zeros.filter(function (z) { return z !== c; }); sfx.tick(); }
      else placeZero(c);
    } else {
      var cm = {}; w.tiles.forEach(function (t) { cm[t.c + w.off] = 1; });
      w.zeros = w.zeros.filter(function (z) { return !cm[z]; }); sfx.fold();
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), x0 = 40, i, c;
    G.x0 = x0; G.gap = 28; G.colW = (bw - 80 - G.gap) / COLS;
    var tabW = bw - 80, hdH = 34, lead = pk ? 90 : hdH + 12, ribH = r.ribbon ? 24 + 40 + 80 : 0;   /* the lead is the expression (pick) or the place names (slide) */
    G.cellH = clampN(bh - 80 - lead - ribH, 80, 160);
    var top = Math.max(24, Math.floor((bh - lead - G.cellH - ribH) / 2));
    G.cellsTop = top + lead;
    if (pk) t28(g, r.pick.expr, bw / 2, top + 56, { anchor: "middle", fs: T.xl, fill: C.brand });
    else for (c = 0; c < COLS; c++) t28(g, HEADS[c], colX(c) + G.colW / 2, top + 24, { anchor: "middle", fill: C.inkSoft });
    /* the chart cells */
    for (c = 0; c < COLS; c++) el("rect", { x: colX(c) + 2, y: G.cellsTop, width: G.colW - 4, height: G.cellH, rx: 10, fill: c < 4 ? C.accentPale : C.warmPale, stroke: C.hair, "stroke-width": 2 }, g);
    var px = colX(4) - G.gap / 2;
    gline(g, [px, G.cellsTop - 4], [px, G.cellsTop + G.cellH + 4], C.brand, 5);
    el("circle", { cx: px, cy: G.cellsTop + G.cellH / 2, r: 9, fill: C.brand, stroke: "#fff", "stroke-width": 3 }, g);
    var th = G.cellH - 12, fsz = Math.min(64, th - 36), m = cellMap(w);
    if (w.off) w.tiles.forEach(function (t) { if (!t.z) el("rect", { x: colX(t.c) + 8, y: G.cellsTop + 6, width: G.colW - 16, height: th, rx: 14, fill: "none", stroke: C.inkSoft, "stroke-width": 3, "stroke-dasharray": "6 8", opacity: 0.6 }, g); });
    if (!pk && (m[0] == null && m[1] == null && m[2] == null && m[3] == null) && writtenStr(w).indexOf(".") > 0) t28(g, "0", colX(3) + G.colW / 2, G.cellsTop + G.cellH / 2 + fsz * 0.35, { anchor: "middle", fs: fsz, fill: "#B8C4D4" });
    function tile(col, d, z) {
      el("rect", { x: colX(col) + 8, y: G.cellsTop + 6, width: G.colW - 16, height: th, rx: 14, fill: z ? C.warmPale : "url(#gAccent)", stroke: z ? C.warm : "none", "stroke-width": 3 }, g);
      t28(g, String(d), colX(col) + G.colW / 2, G.cellsTop + G.cellH / 2 + fsz * 0.35, { anchor: "middle", fs: fsz, fill: z ? C.warmDark : "#fff" });
    }
    w.zeros.forEach(function (zc) { tile(zc, 0, true); });
    w.tiles.forEach(function (t) { tile(t.c + w.off, t.d, !!t.z); });
    /* the last card is a length: its ribbon is the only thing under the chart */
    if (r.ribbon) {
      var by = G.cellsTop + G.cellH + 24, n = 100, sw = tabW / n;
      el("rect", { x: x0, y: by, width: tabW, height: 40, rx: 8, fill: C.coralLight, stroke: C.coralDark, "stroke-width": 3 }, g);
      el("rect", { x: x0, y: by, width: sw, height: 40, rx: 4, fill: C.star }, g);
      for (i = 1; i < n; i++) gline(g, [x0 + i * sw, by + 2], [x0 + i * sw, by + 38], "#fff", 1.5);
      t28(g, tr("rbWhole"), x0, by + 40 + 38, { fs: 31, fill: C.ink, maxw: tabW });
      t28(g, tr("rbPiece"), x0, by + 40 + 78, { fs: 31, fill: C.brand, maxw: tabW });
    }
    /* the grab target LAST: the whole row slides, a tap on an empty place writes a 0 */
    if (!pk) { var hb = grp(g, { "data-drag": "row" }); el("rect", { x: x0, y: G.cellsTop, width: bw - 80, height: G.cellH, fill: "transparent" }, hb); }
  },
  geo: function () { var w = S.w, r = roundOf(), id = stepId(), cs = isPick(id) ? [] : w.tiles.map(function (t) { return t.c; }); return { x0: G.x0, gap: G.gap, colW: G.colW, cellsTop: G.cellsTop, cellH: G.cellH, off: w.off, zeros: w.zeros.slice(), written: writtenStr(w), first: cs.length ? Math.min.apply(null, cs) + w.off : null, need: isPick(id) ? [] : reqZeros(r, id), k: isPick(id) ? 0 : r.sl[id].k, sg: isPick(id) ? 0 : slInfo(r, id).sg }; },
  pillKeys: { sayPick: 0, saySl: 0, sayBk: 0, mZeroNo: 0, rPick: 0,
    rSl: { a: "214.6", d: 10000, q: "0.02146" }, rBk: { a: "0.039", d: 100, q: "3.9" }, mWayDiv: { a: "214.6", m: 10, b: "2146" }, mWayMul: { a: "0.039", m: 100, b: "0.00039" },
    mAmt: { d: 10000, k: 4, n: 3 }, mZero: 0, mZeroX: 0, mPickMiss: 0, ansSl: { a: "0.039", s: "×", d: 100, q: "3.9" }, ansPick: 0,
    hA1: 0, hA2: 0, hA3: 0, hB2: 0, hB3: 0, hp1: 0, hp2: 0, hp3: 0, hp4: 0, hp5: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "decimal_column_drop_chart" });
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
