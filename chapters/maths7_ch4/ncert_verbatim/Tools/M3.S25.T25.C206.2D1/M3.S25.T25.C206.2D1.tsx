// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch4_viral_newtools/class7_ch4_pattern_formula_finder.html ("Pattern Formula Finder", M3.S25.T25.C206.2D1; the HTML's own id was class7_ch4_pattern_formula_finder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S25.T25.C206.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Pattern Formula Finder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Pattern Formula Finder"></svg>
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
/* Pattern Formula Finder · M3.S25.T25.C206.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 1 Large Numbers Around Us.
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
var TOOL_ID = "M3.S25.T25.C206.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch4:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Pattern Formula Finder
// KEY: pattern_formula_finder
// PICS: hero_pattern

/* NCERT Ganita Prakash Grade 7 ch 4 "Expressions using Letter-Numbers", Matchstick Patterns / find the formula of a pattern.
   Learning object: a table of counts -> the START and the JUMP -> a formula built from tiles -> proved on EVERY step -> a far step with no drawing.
   Every count is taken from the drawn geometry (sticks, layers, squares, dots), never typed in as a number. */
Object.assign(STR, {
  title: ["Pattern Formula Finder", "पैटर्न सूत्र खोजक", "પેટર્ન સૂત્ર શોધક"],
  blurb: ["Count the pattern. Find the jump. Build the formula.", "पैटर्न गिनो। बढ़त ढूँढो। सूत्र बनाओ।", "પેટર્ન ગણો. વધારો શોધો. સૂત્ર બનાવો."],
  finishTitle: ["Formulas for six patterns", "छह पैटर्न के सूत्र", "છ પેટર્નનાં સૂત્રો"],
  hStep: ["Step", "चरण", "પગથિયું"], hSq: ["Squares", "वर्ग", "ચોરસ"], hFold: ["Folds", "तह", "ગડી"], hRow: ["Row", "पंक्ति", "હરોળ"], hCol: ["Column", "स्तंभ", "સ્તંભ"],
  hCount: ["Count", "गिनती", "ગણતરી"], hFormula: ["Formula", "सूत्र", "સૂત્ર"],
  fldS: ["Start", "शुरुआत", "શરૂઆત"], fldA: ["Added each step", "हर चरण में जोड़", "દરેક પગથિયે વધારો"], fldAr: ["Added each row", "हर पंक्ति में जोड़", "દરેક હરોળે વધારો"],
  lineSA: ["Start {s} · Added {a}", "शुरुआत {s} · जोड़ {a}", "શરૂઆત {s} · વધારો {a}"], lineA: ["Added {a} each row", "हर पंक्ति में {a} जुड़ता है", "દરેક હરોળે {a} ઉમેરાય"],
  pfxC: ["Count =", "गिनती =", "ગણતરી ="], pfxN: ["Number =", "संख्या =", "સંખ્યા ="],
  simp: ["Simplified: {f}", "सरल रूप: {f}", "સાદું રૂપ: {f}"], formulaIs: ["Formula: {f}", "सूत्र: {f}", "સૂત્ર: {f}"],
  lblStepN: ["Step {n}", "चरण {n}", "પગથિયું {n}"], lblSqN: ["{n} squares", "{n} वर्ग", "{n} ચોરસ"], lblFoldN: ["{n} folds", "{n} तह", "{n} ગડી"],
  lblRC: ["Row {r}, column {c}", "पंक्ति {r}, स्तंभ {c}", "હરોળ {r}, સ્તંભ {c}"],
  legS: ["Start", "शुरुआत", "શરૂઆત"], legA: ["Added", "जोड़ा", "ઉમેર્યું"],
  tFill1: ["Count the sticks in each step. Type the counts, the start and the amount added.", "हर चरण की तीलियाँ गिनो। गिनती, शुरुआत और हर बार जुड़ने वाली संख्या लिखो।", "દરેક પગથિયાંની સળીઓ ગણો. ગણતરી, શરૂઆત અને દર વખતે ઉમેરાતી સંખ્યા લખો."],
  tFill2: ["Look at the table. Type the start and the amount added each step.", "तालिका देखो। शुरुआत और हर चरण में जुड़ने वाली संख्या लिखो।", "કોષ્ટક જુઓ. શરૂઆત અને દરેક પગથિયે ઉમેરાતી સંખ્યા લખો."],
  tFill5: ["Look at the grid. Type the amount added for each row down.", "ग्रिड देखो। हर पंक्ति नीचे जाने पर कितना जुड़ता है, लिखो।", "ગ્રિડ જુઓ. દરેક હરોળ નીચે જતાં કેટલું ઉમેરાય છે તે લખો."],
  tSet: ["Choose a start and an amount added. Watch your pattern grow.", "शुरुआत और जुड़ने वाली संख्या चुनो। अपना पैटर्न बढ़ते देखो।", "શરૂઆત અને ઉમેરાતી સંખ્યા પસંદ કરો. તમારી પેટર્ન વધતી જુઓ."],
  tBuild: ["Tap tiles to build the formula for the count. Then press Check.", "टाइलें दबाकर गिनती का सूत्र बनाओ। फिर जाँचें दबाओ।", "ટાઇલ દબાવીને ગણતરીનું સૂત્ર બનાવો. પછી તપાસો દબાવો."],
  tBuild5: ["Build the formula for the number in row r, column c.", "पंक्ति r, स्तंभ c की संख्या का सूत्र बनाओ।", "હરોળ r, સ્તંભ c ની સંખ્યાનું સૂત્ર બનાવો."],
  tFar: ["Use your formula. Type the count at each far step.", "अपने सूत्र से दूर वाले चरण की गिनती लिखो।", "તમારા સૂત્રથી દૂરના પગથિયાની ગણતરી લખો."],
  sFill1: ["Count each step, then use the keys.", "हर चरण गिनो, फिर कुंजियाँ दबाओ।", "દરેક પગથિયું ગણો, પછી કી દબાવો."],
  sFill2: ["Find the start and the jump.", "शुरुआत और बढ़त ढूँढो।", "શરૂઆત અને વધારો શોધો."],
  sFill5: ["Find the jump for each row down.", "हर पंक्ति पर बढ़त ढूँढो।", "દરેક હરોળે વધારો શોધો."],
  sSet: ["Press + and − to set your pattern.", "+ और − दबाकर पैटर्न बनाओ।", "+ અને − દબાવીને પેટર્ન બનાવો."],
  sBuild: ["Tap tiles to build the formula.", "टाइलें दबाकर सूत्र बनाओ।", "ટાઇલ દબાવીને સૂત્ર બનાવો."],
  sFar: ["Put the step number into your formula.", "अपने सूत्र में चरण संख्या रखो।", "તમારા સૂત્રમાં પગથિયાની સંખ્યા મૂકો."],
  rFill: ["Yes! Start {s}, adds {a} each step.", "सही! शुरुआत {s}, हर चरण में {a} जुड़ता है।", "સાચું! શરૂઆત {s}, દરેક પગથિયે {a} ઉમેરાય."],
  rFill5: ["Yes! {a} is added for each row down.", "सही! हर पंक्ति नीचे {a} जुड़ता है।", "સાચું! દરેક હરોળે {a} ઉમેરાય છે."],
  rSet: ["Your pattern: start {s}, adds {a}.", "तुम्हारा पैटर्न: शुरुआत {s}, जोड़ {a}।", "તમારી પેટર્ન: શરૂઆત {s}, વધારો {a}."],
  rBuild: ["Proved! It fits every step.", "सिद्ध! यह हर चरण पर सही है।", "સાબિત! દરેક પગથિયે બંધબેસે છે."],
  rBuild5: ["Proved! It fits all the numbers.", "सिद्ध! यह सभी संख्याओं पर सही है।", "સાબિત! બધી સંખ્યાઓ પર સાચું છે."],
  rFar: ["Yes! Far steps need no drawing.", "सही! दूर के चरण बिना चित्र के मिले।", "સાચું! દૂરનાં પગથિયાં ચિત્ર વગર મળ્યાં."],
  mCell: ["Step {k} is not {v}. Count again.", "चरण {k} की गिनती {v} नहीं है। फिर गिनो।", "પગથિયું {k} ની ગણતરી {v} નથી. ફરી ગણો."],
  mStart: ["The start is the count at Step 1.", "शुरुआत चरण 1 की गिनती है।", "શરૂઆત એટલે પગથિયું 1 ની ગણતરી."],
  mAdded: ["Added is the gap between steps.", "जोड़ चरणों के बीच का अंतर है।", "વધારો એટલે પગથિયાં વચ્ચેનો તફાવત."],
  mBuild: ["{v} = {k}: formula {f}, table {t}.", "{v} = {k}: सूत्र {f}, तालिका {t}।", "{v} = {k}: સૂત્ર {f}, કોષ્ટક {t}."],
  mBuildG: ["r = {k}, c = {l}: formula {f}, grid {t}.", "r = {k}, c = {l}: सूत्र {f}, ग्रिड {t}।", "r = {k}, c = {l}: સૂત્ર {f}, ગ્રિડ {t}."],
  mFew: ["Not yet proved: breaks at {v} = {k}.", "अभी सिद्ध नहीं: {v} = {k} पर गलत।", "હજી સાબિત નથી: {v} = {k} પર ખોટું."],
  mFewG: ["Not yet proved: breaks at r = {k}, c = {l}.", "अभी सिद्ध नहीं: r = {k}, c = {l} पर गलत।", "હજી સાબિત નથી: r = {k}, c = {l} પર ખોટું."],
  mFar: ["{l}: not {v}. Use the formula.", "{l}: {v} नहीं। सूत्र लगाओ।", "{l}: {v} નથી. સૂત્ર વાપરો."],
  aFill: ["Here: start {s}, adds {a} each step.", "देखो: शुरुआत {s}, हर चरण में {a} जुड़ता है।", "જુઓ: શરૂઆત {s}, દરેક પગથિયે {a} ઉમેરાય."],
  aFill5: ["Here: {a} is added for each row.", "देखो: हर पंक्ति में {a} जुड़ता है।", "જુઓ: દરેક હરોળે {a} ઉમેરાય છે."],
  aBuild: ["{f} fits every step.", "{f} हर चरण पर सही है।", "{f} દરેક પગથિયે બંધબેસે છે."],
  aFar: ["The far steps are worked out below.", "दूर के चरण नीचे हल किए हैं।", "દૂરનાં પગથિયાં નીચે ઉકેલ્યાં છે."],
  h1c: ["Count the sticks in Step 1, then Step 2.", "चरण 1 की तीलियाँ गिनो, फिर चरण 2 की।", "પગથિયું 1 ની સળીઓ ગણો, પછી પગથિયું 2 ની."],
  h1f: ["Count at Step 1? What is added each step?", "चरण 1 की गिनती? हर चरण में क्या जुड़ता है?", "પગથિયું 1 ની ગણતરી? દરેક પગથિયે શું ઉમેરાય?"],
  h2f: ["Take one count away from the next count.", "अगली गिनती में से पिछली घटाओ।", "આગલી ગણતરીમાંથી પાછલી બાદ કરો."],
  h3f: ["Step 2 − Step 1 is the jump.", "चरण 2 − चरण 1 बढ़त है।", "પગથિયું 2 − પગથિયું 1 વધારો છે."],
  h1g: ["Look down one column. What changes?", "एक स्तंभ में नीचे देखो। क्या बदलता है?", "એક સ્તંભમાં નીચે જુઓ. શું બદલાય છે?"],
  h2g: ["Take one number from the one below it.", "नीचे वाली संख्या में से ऊपर वाली घटाओ।", "નીચેની સંખ્યામાંથી ઉપરની બાદ કરો."],
  h3g: ["Try row 2, column 1 − row 1, column 1.", "पंक्ति 2, स्तंभ 1 − पंक्ति 1, स्तंभ 1 देखो।", "હરોળ 2, સ્તંભ 1 − હરોળ 1, સ્તંભ 1 અજમાવો."],
  h1s: ["Pick a small start, such as 2.", "छोटी शुरुआत चुनो, जैसे 2।", "નાની શરૂઆત પસંદ કરો, જેમ કે 2."],
  h2s: ["Pick how many dots to add each step.", "हर चरण में कितने बिंदु जुड़ें, चुनो।", "દરેક પગથિયે કેટલા ટપકાં ઉમેરવા તે પસંદ કરો."],
  h3s: ["Press Check when you like your pattern.", "पैटर्न पसंद आए तो जाँचें दबाओ।", "પેટર્ન ગમે ત્યારે તપાસો દબાવો."],
  h1b: ["What is the start? What is added each time?", "शुरुआत क्या है? हर बार क्या जुड़ता है?", "શરૂઆત શું છે? દર વખતે શું ઉમેરાય છે?"],
  h2b: ["At Step {v}, the jump is added {v} − 1 times.", "{v} पर बढ़त {v} − 1 बार जुड़ती है।", "{v} પર વધારો {v} − 1 વાર ઉમેરાય છે."],
  h2br: ["At {v} folds, the jump is added {v} times.", "{v} तह पर बढ़त {v} बार जुड़ती है।", "{v} ગડી પર વધારો {v} વાર ઉમેરાય છે."],
  h3b: ["Start + added × ({v} − 1), then simplify.", "शुरुआत + जोड़ × ({v} − 1), फिर सरल करो।", "શરૂઆત + વધારો × ({v} − 1), પછી સાદું કરો."],
  h3br: ["Start + added × {v}, then simplify.", "शुरुआत + जोड़ × {v}, फिर सरल करो।", "શરૂઆત + વધારો × {v}, પછી સાદું કરો."],
  h3bg: ["c + jump × (r − 1), then simplify.", "c + बढ़त × (r − 1), फिर सरल करो।", "c + વધારો × (r − 1), પછી સાદું કરો."],
  h1r: ["Use the formula you built.", "अपना बनाया सूत्र इस्तेमाल करो।", "તમે બનાવેલું સૂત્ર વાપરો."],
  h2r: ["Put the step number where the letter is.", "अक्षर की जगह चरण संख्या रखो।", "અક્ષરની જગ્યાએ પગથિયાની સંખ્યા મૂકો."],
  h3r: ["Try {e}, then work it out.", "{e} आज़माओ, फिर हल करो।", "{e} અજમાવો, પછી ઉકેલો."],
  w1: ["Start = {s}. Added = {a} each step.", "शुरुआत = {s}। हर चरण में जोड़ = {a}।", "શરૂઆત = {s}. દરેક પગથિયે વધારો = {a}."],
  w1g: ["Added = {a} for each row down. Row 1 has c.", "हर पंक्ति नीचे जोड़ = {a}। पंक्ति 1 में c है।", "દરેક હરોળ નીચે વધારો = {a}. હરોળ 1 માં c છે."],
  w2: ["Formula: {f}. Simplified: {g}.", "सूत्र: {f}। सरल रूप: {g}।", "સૂત્ર: {f}. સાદું રૂપ: {g}."],
  wrongShow: ["Careful: {f} gives {g} at {v} = {x}, but the table has {t}.", "ध्यान दो: {f} से {v} = {x} पर {g} मिलता है, पर तालिका में {t} है।", "ધ્યાન રાખો: {f} થી {v} = {x} પર {g} મળે છે, પણ કોષ્ટકમાં {t} છે."],
  wrongShowG: ["Careful: {f} gives {g} at row 1, column 1, but the grid has {t}.", "ध्यान दो: {f} से पंक्ति 1, स्तंभ 1 पर {g} मिलता है, पर ग्रिड में {t} है।", "ધ્યાન રાખો: {f} થી હરોળ 1, સ્તંભ 1 પર {g} મળે છે, પણ ગ્રિડમાં {t} છે."],
  trapShow: ["Fits {v} = 1, 2 but not {v} = 3: {f} gives {g}, not {t}.", "{v} = 1, 2 पर सही, {v} = 3 पर नहीं: {f} से {g} मिलता है, {t} नहीं।", "{v} = 1, 2 પર સાચું, {v} = 3 પર નહીં: {f} થી {g} મળે છે, {t} નહીં."]
});

/* ---------- the patterns: every count is taken from drawn geometry ---------- */
function pfTri(y) {   /* matchsticks: y triangles in a row = a zigzag of y+1 sticks and y flat sticks */
  var v = [], st = [], i; for (i = 0; i <= y + 1; i++) v.push([i * 0.5, i % 2 ? 0 : 0.866]);
  for (i = 0; i <= y; i++) st.push([v[i], v[i + 1]]);
  for (i = 0; i < y; i++) st.push([v[i], v[i + 2]]);
  return st;
}
function pfSq(w) {   /* matchsticks: w squares in a row */
  var st = [], i; for (i = 0; i < w; i++) { st.push([[i, 0], [i + 1, 0]]); st.push([[i, 1], [i + 1, 1]]); }
  for (i = 0; i <= w; i++) st.push([[i, 0], [i, 1]]); return st;
}
function pfRope(r) {   /* a rope folded zigzag r times has r + 1 layers; one straight cut crosses every layer */
  var layers = [], i; for (i = 0; i <= r; i++) layers.push(i); return layers;
}
function pfPlus(n) {   /* a square with an arm of n squares on each side */
  var c = [[0, 0]], k; for (k = 1; k <= n; k++) c.push([k, 0], [-k, 0], [0, k], [0, -k]); return c;
}
function pfDots(s, a, x) {   /* one entry per dot: 0 = a start dot, j = a dot of the j-th lot added */
  var d = [], i, j; for (i = 0; i < s; i++) d.push(0); for (j = 1; j < x; j++) for (i = 0; i < a; i++) d.push(j); return d;
}
var PF_DEF = {
  tri: { v: "y", hdr: "hStep", xs: [1, 2, 3, 4], x0: 1, far: [33, 84, 108], farKind: "step", pic: "tri", count: function (x) { return pfTri(x).length; } },
  sq: { v: "w", hdr: "hSq", xs: [1, 2, 3, 4], x0: 1, far: [10], farKind: "sq", pic: "sq", count: function (x) { return pfSq(x).length; } },
  rope: { v: "r", hdr: "hFold", xs: [0, 1, 2, 3], x0: 0, far: [40], farKind: "fold", pic: "rope", count: function (x) { return pfRope(x).length + 1; } },
  plus: { v: "n", hdr: "hStep", xs: [1, 2, 3, 4], x0: 1, far: [50], farKind: "step", pic: "plus", count: function (x) { return pfPlus(x).length; } },
  grid: { v: "r", hdr: "hRow", grid: true, far: [[31, 4]], farKind: "rc", count: function (r, c) { return (r - 1) * 4 + c; } },
  own: { v: "y", hdr: "hStep", xs: [1, 2, 3, 4], x0: 1, far: [40], farKind: "step", dyn: true }
};
var RR = [
  { pat: "tri", typed: true, steps: ["fill", "build", "far"] }, { pat: "sq", steps: ["fill", "build", "far"] }, { pat: "rope", steps: ["fill", "build", "far"] },
  { pat: "plus", steps: ["fill", "build", "far"] }, { pat: "grid", steps: ["fill", "build", "far"] }, { pat: "own", steps: ["set", "build", "far"] }
];
var PF_C = {}, PF_RED = "#FBE3DF";
function pfUniq(a) { var o = []; a.forEach(function (x) { if (o.indexOf(x) < 0) o.push(x); }); return o; }
function pfMake(d, count) {
  var P = {}, k; for (k in d) P[k] = d[k]; P.count = count; P.vars = d.grid ? ["r", "c"] : [d.v];
  if (d.grid) { P.S = null; P.A = count(2, 1) - count(1, 1); P.nums = [P.A, 1]; }
  else {
    P.S = count(d.xs[0]); P.A = count(d.xs[1]) - count(d.xs[0]); P.nums = pfUniq([P.S, P.A, 1]);
    for (var i = 0; i + 1 < d.xs.length; i++) if (count(d.xs[i + 1]) - count(d.xs[i]) !== P.A) console.error("pattern jump is not constant", d.v);
  }
  return P;
}
function pf(r) {
  var d = PF_DEF[r.pat];
  if (d.dyn) { var w = S.w || {}, s0 = w.s0 || 2, a0 = w.a0 || 3; return pfMake(d, function (x) { return pfDots(s0, a0, x).length; }); }
  if (!PF_C[r.pat]) PF_C[r.pat] = pfMake(d, d.count);
  return PF_C[r.pat];
}
function pfCount(P, e) { return P.grid ? P.count(e.r, e.c) : P.count(e[P.v]); }

/* ---------- tokens, the evaluator, the simplifier ---------- */
function pfN(v) { return { k: "n", v: v }; } function pfV(v) { return { k: "v", v: v }; } function pfO(v) { return { k: "o", v: v }; } function pfPr(v) { return { k: "p", v: v }; }
function pfCanon(P) {
  var v = P.v;
  if (P.grid) return [pfN(P.A), pfO("×"), pfPr("("), pfV("r"), pfO("−"), pfN(1), pfPr(")"), pfO("+"), pfV("c")];
  if (P.x0 === 0) return [pfN(P.S), pfO("+"), pfN(P.A), pfO("×"), pfV(v)];
  return [pfN(P.S), pfO("+"), pfN(P.A), pfO("×"), pfPr("("), pfV(v), pfO("−"), pfN(1), pfPr(")")];
}
function pfWrongTok(P) {   /* the tempting slip: y where y − 1 belongs (and the mirror slip on a count that starts at fold 0) */
  var v = P.v;
  if (P.grid) return [pfN(P.A), pfO("×"), pfV("r"), pfO("+"), pfV("c")];
  if (P.x0 === 0) return [pfN(P.S), pfO("+"), pfN(P.A), pfO("×"), pfPr("("), pfV(v), pfO("−"), pfN(1), pfPr(")")];
  return [pfN(P.S), pfO("+"), pfN(P.A), pfO("×"), pfV(v)];
}
function pfStr(tok, env) {   /* "3 + 2 × (y − 1)"; with env, each letter is replaced by its number */
  var s = "";
  tok.forEach(function (t) {
    var x = t.k === "v" && env ? String(env[t.v]) : String(t.v);
    s += t.k === "o" ? " " + x + " " : x;
  });
  return s.replace(/\( /g, "(").replace(/ \)/g, ")").replace(/^ +| +$/g, "").replace(/ {2,}/g, " ");
}
function pfCompile(tok) {
  var i = 0, n = tok.length;
  function bin(a, b, op) { return op === "+" ? function (e) { return a(e) + b(e); } : op === "−" ? function (e) { return a(e) - b(e); } : function (e) { return a(e) * b(e); }; }
  function factor() {
    var t = tok[i]; if (!t) return null;
    if (t.k === "n") { i++; return function () { return t.v; }; }
    if (t.k === "v") { i++; return function (e) { return e[t.v]; }; }
    if (t.k === "p" && t.v === "(") { i++; var x = expr(); if (!x || !tok[i] || tok[i].k !== "p" || tok[i].v !== ")") return null; i++; return x; }
    return null;
  }
  function term() {   /* "×" between factors, or none at all before a letter or a bracket: 2y and 4(r − 1) are products (two numbers side by side are not) */
    var a = factor();
    while (a && tok[i]) {
      var t = tok[i], times = t.k === "o" && t.v === "×", glue = t.k === "v" || (t.k === "p" && t.v === "(");
      if (!times && !glue) break;
      if (times) i++;
      var b = factor(); if (!b) return null; a = bin(a, b, "×");
    }
    return a;
  }
  function expr() { var a = term(); while (a && tok[i] && tok[i].k === "o" && (tok[i].v === "+" || tok[i].v === "−")) { var op = tok[i].v; i++; var b = term(); if (!b) return null; a = bin(a, b, op); } return a; }
  var f = expr(); return f && i === n ? f : null;
}
function pfLin(terms, k) {
  var s = "", first = true;
  terms.forEach(function (t) { var m = t[0]; if (!m) return; var body = (Math.abs(m) === 1 ? "" : String(Math.abs(m))) + t[1]; s += first ? (m < 0 ? "−" : "") + body : (m < 0 ? " − " : " + ") + body; first = false; });
  if (first) return String(k); if (k) s += (k < 0 ? " − " : " + ") + Math.abs(k); return s;
}
function pfSimp(tok, P) {   /* the simplified form of a formula that is a straight-line one; "" if it is not */
  var f = pfCompile(tok); if (!f) return "";
  if (P.grid) { var k = f({ r: 0, c: 0 }), a = f({ r: 1, c: 0 }) - k, b = f({ r: 0, c: 1 }) - k; return f({ r: 3, c: 5 }) === k + 3 * a + 5 * b ? pfLin([[a, "r"], [b, "c"]], k) : ""; }
  var e = function (x) { var o = {}; o[P.v] = x; return f(o); }, c0 = e(0), m = e(1) - c0;
  return e(2) === c0 + 2 * m && e(5) === c0 + 5 * m ? pfLin([[m, P.v]], c0) : "";
}
function pfItems(P) {   /* every case a proved formula must match: the table first, then further steps */
  var it = [], i, r, c, x;
  if (P.grid) { for (r = 1; r <= 6; r++) for (c = 1; c <= 4; c++) it.push({ env: { r: r, c: c }, k: r, l: c, want: P.count(r, c) }); return it; }
  for (i = 0; i < P.xs.length; i++) { x = P.xs[i]; var e = {}; e[P.v] = x; it.push({ env: e, k: x, want: P.count(x) }); }
  for (x = P.xs[P.xs.length - 1] + 1; x <= P.xs[P.xs.length - 1] + 8; x++) { var e2 = {}; e2[P.v] = x; it.push({ env: e2, k: x, want: P.count(x) }); }
  return it;
}
function pfTab(P) { return P.grid ? 16 : P.xs.length; }
function pfCheck(P, tok) {
  var f = pfCompile(tok); if (!f) return null;
  var it = pfItems(P), vals = it.map(function (q) { return f(q.env); }), fail = -1, i;
  for (i = 0; i < it.length; i++) if (vals[i] !== it[i].want) { fail = i; break; }
  return { vals: vals.slice(0, pfTab(P)), fail: fail, it: fail >= 0 ? it[fail] : null, got: fail >= 0 ? vals[fail] : null };
}

/* ---------- fields (typed with the on-board keypad) ---------- */
function pfFields(r, id) {
  var P = pf(r), f = [], i;
  if (id === "fill") {
    if (!P.grid && r.typed) for (i = 0; i < P.xs.length; i++) f.push({ id: "c" + i, kind: "cell", k: i, val: "", want: P.count(P.xs[i]) });
    if (!P.grid) f.push({ id: "s", kind: "s", val: "", want: P.S });
    f.push({ id: "a", kind: "a", val: "", want: P.A });
  } else if (id === "far") {
    P.far.forEach(function (n, i) { f.push({ id: "f" + i, kind: "far", k: i, val: "", n: n, want: P.grid ? P.count(n[0], n[1]) : P.count(n) }); });
  }
  return f;
}
function pfFarLabel(P, n) {
  return P.farKind === "rc" ? tr("lblRC", { r: n[0], c: n[1] }) : tr(P.farKind === "sq" ? "lblSqN" : P.farKind === "fold" ? "lblFoldN" : "lblStepN", { n: n });
}
function pfKey(k) {
  var w = S.w, f = w.f[w.foc];
  if (k === "next") { if (w.f.length) w.foc = (w.foc + 1) % w.f.length; sfx.tick(); return; }
  if (!f) return;
  if (k === "del") f.val = f.val.slice(0, -1); else if (f.val.length < 3) f.val = f.val === "0" ? String(k) : f.val + k;
  f.bad = false; sfx.tick();
}
function pfAdd(t) { var w = S.w; if (w.tok.length >= 14) { softMiss(tr("sBuild")); return; } w.tok.push(t); w.chk = null; sfx.tick(); }
function pfUndo() { var w = S.w; if (w.tok.length) w.tok.pop(); w.chk = null; sfx.tick(); }
function pfFarEnv(P, n) { var e = {}; if (P.grid) { e.r = n[0]; e.c = n[1]; } else e[P.v] = n; return e; }

/* ---------- drawing parts ---------- */
function pfStick(g, a, b, sc, ox, oy) {
  var x1 = ox + a[0] * sc, y1 = oy + a[1] * sc, x2 = ox + b[0] * sc, y2 = oy + b[1] * sc;
  gline(g, [x1, y1], [x2, y2], "#3B6EA5", 8); el("circle", { cx: x1, cy: y1, r: 7.5, fill: C.coral }, g);
}
function pfPic(g, P, i, cx, cy) {   /* the drawing of step i, centred on (cx, cy) in a 230 x 120 box */
  var x = P.xs[i], k, st, s, ox, oy;
  if (P.pic === "tri") { s = 84; st = pfTri(x); ox = cx - (x + 1) * 0.5 * s / 2; oy = cy - 0.866 * s / 2; st.forEach(function (q) { pfStick(g, q[0], q[1], s, ox, oy); }); }
  else if (P.pic === "sq") { s = 50; st = pfSq(x); ox = cx - x * s / 2; oy = cy - s / 2; st.forEach(function (q) { pfStick(g, q[0], q[1], s, ox, oy); }); }
  else if (P.pic === "rope") {
    var L = pfRope(x), sp = 24, top = cy - (L.length - 1) * sp / 2, xl = cx - 75, xr = cx + 75, d = "M" + xl + " " + top + " L" + xr + " " + top;
    L.forEach(function (j) { if (!j) return; var yy = top + j * sp; d += " A12 12 0 0 " + (j % 2 ? 1 : 0) + " " + (j % 2 ? xr : xl) + " " + yy + " L" + (j % 2 ? xl : xr) + " " + yy; });
    el("path", { d: d, fill: "none", stroke: "#3B6EA5", "stroke-width": 8, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    gline(g, [cx + 12, top - 16], [cx + 12, top + (L.length - 1) * sp + 16], C.coral, 5, "7 7");
  } else if (P.pic === "plus") {
    if (i > 2) { txt(g, "…", cx, cy + 14, { size: "xl", anchor: "middle", fill: C.inkSoft }); return; }
    s = 17; pfPlus(x).forEach(function (q, j) { el("rect", { x: cx + q[0] * s - s / 2 + 1, y: cy + q[1] * s - s / 2 + 1, width: s - 2, height: s - 2, rx: 3, fill: j ? "#7FA6D3" : C.coral, stroke: "#3B6EA5", "stroke-width": 1.5 }, g); });
  }
}
function pfJump(g, x1, x2, y, d) {
  el("path", { d: "M" + x1 + " " + y + " Q" + (x1 + x2) / 2 + " " + (y - 30) + " " + x2 + " " + y, fill: "none", stroke: C.warm, "stroke-width": 4, "stroke-linecap": "round" }, g);
  chip(g, (x1 + x2) / 2, y - 24, (d < 0 ? "−" : "+") + Math.abs(d), { size: "micro", fill: C.warmPale, stroke: C.warm, ink: C.warmDark, h: 44 });
}
function pfBox(g, id, aria, x, y, w, h, o, fn) {   /* a tappable box: o.fill / o.stroke / o.sw */
  var b = grp(g, { class: o.tap ? "btn" : null });
  el("rect", { class: "face", x: x, y: y, width: w, height: h, rx: 18, fill: o.fill || "#fff", stroke: o.stroke || C.hair, "stroke-width": o.sw || 3 }, b);
  if (o.tap) { el("rect", { x: x, y: y, width: w, height: h, fill: "transparent" }, b); mkTap(b, id, aria, A(fn), false); }
  return b;
}
function pfFieldBox(g, f, idx, x, y, w, h, label) {
  var wk = S.w, foc = !S.closed && wk.foc === idx, st = S.closed ? C.good : f.bad ? C.coral : foc ? C.purple : C.hair;
  var b = pfBox(g, "fld:" + f.id, label || "box", x, y, w, h, { tap: !S.closed, fill: S.closed ? C.goodPale : f.bad ? PF_RED : foc ? "#F1F0FE" : "#fff", stroke: st, sw: foc || f.bad || S.closed ? 6 : 3 },
    function () { wk.foc = idx; sfx.tick(); });
  var vs = S.closed ? String(f.want) : f.val, vw = Math.max(70, measure(vs || "?", T.xl) + 8);
  if (label) txt(b, label, x + 22, y + h / 2 + 11, { size: "micro", fill: C.inkSoft, maxw: w - 44 - vw, sizes: ["micro"] });
  txt(b, vs || "?", label ? x + w - 24 : x + w / 2, y + h / 2 + 20, { size: "xl", anchor: label ? "end" : "middle", fill: S.closed ? C.goodDark : f.bad ? C.coralDark : vs ? C.ink : C.inkSoft });
  return b;
}
function pfIcon(g, kind, cx, cy, col) {
  if (kind === "del") { el("path", { d: "M" + (cx - 30) + " " + cy + " l18 -20 h38 v40 h-38 z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, g); el("path", { d: "M" + (cx - 2) + " " + (cy - 9) + " l18 18 M" + (cx + 16) + " " + (cy - 9) + " l-18 18", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, g); }
  else { el("path", { d: "M" + (cx - 24) + " " + cy + " h46 M" + (cx + 4) + " " + (cy - 18) + " l20 18 l-20 18", fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); }
}
function pfKeypad(g, x, y) {
  [7, 8, 9, 4, 5, 6, 1, 2, 3, "del", 0, "next"].forEach(function (k, i) {
    var kx = x + (i % 3) * 112, ky = y + Math.floor(i / 3) * 108, num = typeof k === "number";
    var b = bbtn(g, "key:" + k, num ? "digit " + k : k === "del" ? "delete" : "next box", kx, ky, 104, 104, num ? String(k) : null, (function (kk) { return function () { pfKey(kk); }; })(k), { kind: num ? "ghost" : "primary", size: "xl", sizes: ["xl"], r: 24 });
    if (!num) pfIcon(b, k, kx + 52, ky + 52, "#fff");
  });
}
function pfInfoCard(g, x, y, w, h, lines) {
  el("rect", { x: x, y: y, width: w, height: h, rx: 24, fill: C.goodPale, stroke: C.good, "stroke-width": 4 }, g);
  var yy = y + 58; lines.forEach(function (l) { txt(g, l.t, x + w / 2, yy, { size: l.size || "label", anchor: "middle", fill: l.fill || C.goodDark, maxw: w - 36, sizes: [l.size || "label", "micro"] }); yy += l.gap || 62; });
}
function pfTable(g, P, w, x0, y0) {   /* the build step's table: step | count | what the formula gives */
  var cx = [x0, x0 + 190, x0 + 320], cw = [190, 130, 206], rh = 46, tl = P.xs.length, i;
  el("rect", { x: x0, y: y0, width: 526, height: 48, rx: 14, fill: C.accentPale, stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, tr(P.hdr) + " " + P.v, cx[0] + cw[0] / 2, y0 + 34, { size: "micro", anchor: "middle", fill: C.accentDark, maxw: cw[0] - 12, sizes: ["micro"] });
  txt(g, tr("hCount"), cx[1] + cw[1] / 2, y0 + 34, { size: "micro", anchor: "middle", fill: C.accentDark, maxw: cw[1] - 12, sizes: ["micro"] });
  txt(g, tr("hFormula"), cx[2] + cw[2] / 2, y0 + 34, { size: "micro", anchor: "middle", fill: C.accentDark, maxw: cw[2] - 12, sizes: ["micro"] });
  for (i = 0; i < tl; i++) {
    var yy = y0 + 48 + i * rh, want = P.count(P.xs[i]), has = w.chk && w.chk.vals, got = has ? w.chk.vals[i] : null, ok = has && got === want;
    el("rect", { x: x0, y: yy + 4, width: 526, height: rh - 4, rx: 12, fill: has ? (ok ? C.goodPale : PF_RED) : "#fff", stroke: has ? (ok ? C.good : C.coral) : C.hair, "stroke-width": 3 }, g);
    txt(g, String(P.xs[i]), cx[0] + cw[0] / 2, yy + 36, { size: "micro", anchor: "middle" });
    txt(g, String(want), cx[1] + cw[1] / 2, yy + 36, { size: "micro", anchor: "middle" });
    if (has) {
      txt(g, String(got), cx[2] + 128, yy + 36, { size: "micro", anchor: "middle", fill: ok ? C.goodDark : C.coralDark });
      if (ok) tickMark(g, cx[2] + 44, yy + 26, 16, C.good); else el("path", { d: "M" + (cx[2] + 34) + " " + (yy + 16) + " l20 20 M" + (cx[2] + 54) + " " + (yy + 16) + " l-20 20", stroke: C.coral, "stroke-width": 5, "stroke-linecap": "round" }, g);
    } else txt(g, "?", cx[2] + cw[2] / 2, yy + 36, { size: "micro", anchor: "middle", fill: C.inkSoft });
  }
  return y0 + 48 + tl * rh;
}
function pfGrid(g, P, w, x0, y0, chk) {   /* the 4 column grid of numbers; after Check each cell is green (formula agrees) or red */
  var lw = 150, cw = 94, rh = 44, r, c, hy = y0 + 36;
  txt(g, tr("hCol") + " c", x0 + lw + 2 * cw, y0 + 30, { size: "micro", anchor: "middle", fill: C.accentDark, maxw: 4 * cw, sizes: ["micro"] });
  for (c = 1; c <= 4; c++) txt(g, String(c), x0 + lw + (c - 0.5) * cw, hy + 30, { size: "micro", anchor: "middle", fill: C.accentDark });
  for (r = 1; r <= 4; r++) {
    var yy = hy + 38 + (r - 1) * rh;
    txt(g, tr("hRow") + " " + r, x0 + 6, yy + 33, { size: "micro", fill: C.accentDark, maxw: lw - 12, sizes: ["micro"] });
    for (c = 1; c <= 4; c++) {
      var idx = (r - 1) * 4 + (c - 1), want = P.count(r, c), has = chk && chk.vals, ok = has && chk.vals[idx] === want;
      el("rect", { x: x0 + lw + (c - 1) * cw + 3, y: yy + 3, width: cw - 6, height: rh - 6, rx: 10, fill: has ? (ok ? C.goodPale : PF_RED) : "#fff", stroke: has ? (ok ? C.good : C.coral) : C.hair, "stroke-width": 3 }, g);
      txt(g, String(want), x0 + lw + (c - 0.5) * cw, yy + 33, { size: "micro", anchor: "middle", fill: has ? (ok ? C.goodDark : C.coralDark) : C.ink });
    }
  }
  return hy + 38 + 4 * rh;
}
function pfWrongCard(g, P, x, y, w, maxBottom) {   /* the tempting slip, computed and shown against the table */
  var wt = pfWrongTok(P), f = pfCompile(wt), e, got, want, s;
  if (P.grid) { e = { r: 1, c: 1 }; got = f(e); want = P.count(1, 1); s = tr("wrongShowG", { f: pfStr(wt), g: got, t: want }); }
  else { e = {}; e[P.v] = P.xs[0]; got = f(e); want = P.count(P.xs[0]); s = tr("wrongShow", { f: pfStr(wt), g: got, v: P.v, x: P.xs[0], t: want }); }
  var ls = wrapLines(s, w - 44, T.micro, REG), h = 30 + Math.min(ls.length, 4) * 38;
  if (maxBottom && y + h > maxBottom) return;   /* no room on a short board: the same line is in the working card */
  el("rect", { x: x, y: y, width: w, height: h, rx: 18, fill: PF_RED, stroke: C.coral, "stroke-width": 3 }, g);
  wrapTxt(g, s, x + 22, y + 40, w - 44, { size: "micro", lh: 38, max: 4, fill: C.ink });
}

/* ---------- the three board layouts ---------- */
function pfDrawFill(g, r, P, w) {
  var x0 = PF.LX, i, cxs = [], top = 44;
  if (P.grid) {
    pfGrid(g, P, w, x0, top, null);
    var fa = w.f[0]; pfFieldBox(g, fa, 0, x0 + 20, 326, 486, 104, tr("fldAr"));
  } else {
    for (i = 0; i < 4; i++) cxs.push(x0 + 130 + 260 * i);
    for (i = 0; i < 4; i++) {
      pfPic(g, P, i, cxs[i], top + 60);
      txt(g, tr(P.hdr) + " " + P.xs[i], cxs[i], 200, { size: "micro", anchor: "middle", fill: C.accentDark, maxw: 230, sizes: ["micro"] });
    }
    var cy0 = 214, typed = r.typed, ch = typed ? 104 : 64, known = [];
    for (i = 0; i < 4; i++) {
      if (typed) { var f = w.f[i]; pfFieldBox(g, f, i, cxs[i] - 105, cy0, 210, ch, null); known.push(S.closed ? f.want : f.val === "" ? null : +f.val); }
      else {
        el("rect", { x: cxs[i] - 105, y: cy0, width: 210, height: ch, rx: 18, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
        txt(g, String(P.count(P.xs[i])), cxs[i], cy0 + 46, { size: "xl", anchor: "middle" }); known.push(S.closed ? P.count(P.xs[i]) : null);
      }
    }
    for (i = 0; i < 3; i++) if (known[i] != null && known[i + 1] != null) pfJump(g, cxs[i] + 70, cxs[i + 1] - 70, cy0 - 2, known[i + 1] - known[i]);
    var fy = cy0 + ch + 18, base = typed ? 4 : 0;
    pfFieldBox(g, w.f[base], base, 84, fy, 460, 104, tr("fldS")); pfFieldBox(g, w.f[base + 1], base + 1, 584, fy, 460, 104, tr("fldA"));
  }
}
function pfDrawSet(g, r, P, w) {
  var s0 = w.s0, a0 = w.a0, k, j, dots, yy, x, lot, col;
  for (k = 1; k <= 4; k++) {
    yy = 78 + (k - 1) * 84; dots = pfDots(s0, a0, k);
    txt(g, tr("hStep") + " " + k, PF.LX + 4, yy + 11, { size: "micro", fill: C.accentDark, maxw: 150, sizes: ["micro"] });
    x = 214; lot = 0;
    dots.forEach(function (d) {
      if (d !== lot) { x += 14; lot = d; }
      col = d === 0 ? C.accent : d % 2 ? C.coral : C.purple;
      el("circle", { cx: x, cy: yy, r: 15, fill: col, stroke: "#fff", "stroke-width": 2 }, g); x += 36;
    });
    txt(g, String(dots.length), 1050, yy + 19, { size: "xl", anchor: "end", fill: C.ink });
  }
  el("circle", { cx: PF.LX + 18, cy: 436, r: 14, fill: C.accent }, g); txt(g, tr("legS"), PF.LX + 42, 447, { size: "micro", fill: C.inkSoft });
  el("circle", { cx: PF.LX + 240, cy: 436, r: 14, fill: C.coral }, g); el("circle", { cx: PF.LX + 268, cy: 436, r: 14, fill: C.purple }, g); txt(g, tr("legA"), PF.LX + 292, 447, { size: "micro", fill: C.inkSoft });
  var rx = PF.RX;
  txt(g, tr("fldS"), rx, 62, { size: "micro", weight: REG, fill: C.inkSoft });
  stepper(g, "st", rx, 76, PF.RW, 104, String(s0), function () { w.s0 = Math.max(1, s0 - 1); w.touched = true; sfx.tick(); }, function () { w.s0 = Math.min(5, s0 + 1); w.touched = true; sfx.tick(); }, { off: S.closed, minusOff: s0 <= 1, plusOff: s0 >= 5 });
  txt(g, tr("fldA"), rx, 232, { size: "micro", weight: REG, fill: C.inkSoft, maxw: PF.RW, sizes: ["micro"] });
  stepper(g, "ad", rx, 246, PF.RW, 104, String(a0), function () { w.a0 = Math.max(1, a0 - 1); w.touched = true; sfx.tick(); }, function () { w.a0 = Math.min(4, a0 + 1); w.touched = true; sfx.tick(); }, { off: S.closed, minusOff: a0 <= 1, plusOff: a0 >= 4 });
}
function pfFormulaLine(g, r, P, w, x0, y0, lw) {
  var good = S.closed || (w.chk && w.chk.fail < 0), bad = w.chk && w.chk.fail >= 0;
  el("rect", { x: x0, y: y0, width: lw, height: 104, rx: 22, fill: "#fff", stroke: good ? C.good : bad ? C.coral : C.accent, "stroke-width": 5 }, g);
  var pfx = tr(P.grid ? "pfxN" : "pfxC"), pw = measure(pfx, T.label), avail = lw - pw - 80, tok = w.tok, sz = "prompt", strs = tok.map(function (t) { return t.k === "o" ? "\u2002" + t.v + "\u2002" : t.k === "p" ? t.v + "\u200A" : String(t.v) + "\u200A"; }), tw;
  function total(sk) { return strs.reduce(function (a, s) { return a + measure(s, T[sk]); }, 0); }
  ["prompt", "label", "micro"].some(function (sk) { sz = sk; tw = total(sk); return tw <= avail; });
  txt(g, pfx, x0 + 24, y0 + 64, { size: "label", fill: C.inkSoft });
  var x = x0 + 24 + pw + 18;
  if (!tok.length) { txt(g, "…", x, y0 + 66, { size: "prompt", fill: C.hair }); return; }
  tok.forEach(function (t, i) { var tw2 = measure(strs[i], T[sz]); txt(g, t.v === undefined ? "" : String(t.v), x + tw2 / 2, y0 + 52 + T[sz] * 0.35, { size: sz, anchor: "middle", fill: t.k === "v" ? C.warmDark : t.k === "o" ? C.accent : C.ink }); x += tw2; });
}
function pfDrawBuild(g, r, P, w) {
  var px = PF.PX, pw = PF.PW, ty;
  if (P.grid) { ty = pfGrid(g, P, w, PF.LX, 44, w.chk); txt(g, tr("lineA", { a: P.A }), PF.LX + 4, ty + 32, { size: "micro", fill: C.inkSoft, maxw: 520, sizes: ["micro"] }); }
  else { ty = pfTable(g, P, w, PF.LX, 44); txt(g, tr("lineSA", { s: P.S, a: P.A }), PF.LX + 4, ty + 32, { size: "micro", fill: C.inkSoft, maxw: 520, sizes: ["micro"] }); }
  pfFormulaLine(g, r, P, w, px, 44, pw);
  var sp = S.closed || (w.chk && w.chk.fail < 0) ? pfSimp(w.tok, P) : "";
  if (sp) { var cw2 = measure(tr("simp", { f: sp }), T.label) + 40; chip(g, px + cw2 / 2, 184, tr("simp", { f: sp }), { size: "label", fill: C.goodPale, stroke: C.good, ink: C.goodDark, h: 52 }); }
  /* the tiles: numbers and letters, then the signs and an undo */
  var row1 = P.nums.map(function (n) { return { t: pfN(n), s: String(n), kind: "ghost" }; }).concat(P.vars.map(function (v) { return { t: pfV(v), s: v, kind: "warm" }; }));
  var row2 = ["+", "−", "×", "(", ")"].map(function (o) { return { t: o === "(" || o === ")" ? pfPr(o) : pfO(o), s: o, kind: "ghost" }; });
  row1.forEach(function (q, i) { bbtn(g, "tile:" + q.s, "tile " + q.s, px + i * 112, 222, 104, 104, q.s, (function (t) { return function () { pfAdd(t); }; })(q.t), { kind: q.kind, size: "xl", sizes: ["xl"], r: 22, disabled: S.closed }); });
  row2.forEach(function (q, i) { bbtn(g, "tile:" + q.s, "tile " + q.s, px + i * 112, 334, 104, 104, q.s, (function (t) { return function () { pfAdd(t); }; })(q.t), { kind: "ghost", size: "xl", sizes: ["xl"], r: 22, disabled: S.closed }); });
  var ub = bbtn(g, "tile:undo", "undo", px + 5 * 112, 334, 104, 104, null, pfUndo, { kind: "ghost", r: 22, disabled: S.closed || !w.tok.length }); pfIcon(ub, "del", px + 5 * 112 + 52, 386, C.accent);
}
function pfDrawFar(g, r, P, w, bh) {
  var x0 = PF.LX, y = 118, tok = w.tok.length ? w.tok : pfCanon(P), sp = pfSimp(tok, P), fs = tr("formulaIs", { f: pfStr(tok) + (sp ? "  =  " + sp : "") });
  txt(g, fs, x0 + 4, 84, { size: "label", fill: C.accentDark, maxw: 1040, sizes: ["label", "micro"] });
  w.f.forEach(function (f, i) {
    var yy = y + i * 112, ok = S.closed;
    txt(g, pfFarLabel(P, f.n), x0 + 4, yy + 64, { size: "label", fill: C.ink, maxw: 380, sizes: ["label", "micro"] });
    txt(g, "=", x0 + 396, yy + 66, { size: "xl", anchor: "middle", fill: C.inkSoft });
    pfFieldBox(g, f, i, x0 + 430, yy, 200, 104, null);
    if (ok) txt(g, pfStr(tok, pfFarEnv(P, f.n)) + " = " + f.want, x0 + 656, yy + 64, { size: "label", fill: C.goodDark, maxw: 400, sizes: ["label", "micro"] });
  });
  if (S.closed) pfWrongCard(g, P, x0, y + w.f.length * 112 + 4, 1040, bh - 36);   /* the tempting slip, computed against the table */
}
function pfRight(g, r, P, id, w) {   /* the right-hand panel of a typing step: the keypad, or the answer card once the step is done */
  if (!S.closed) { pfKeypad(g, PF.RX, 44); return; }
  var canon = pfCanon(P), sp = pfSimp(canon, P);
  if (id === "fill") pfInfoCard(g, PF.RX, 70, PF.RW, 230, P.grid ? [{ t: tr("fldAr"), size: "micro" }, { t: "+" + P.A, size: "display", gap: 80 }] : [{ t: tr("fldS") + "  " + P.S, size: "label" }, { t: tr("fldA"), size: "micro" }, { t: "+" + P.A, size: "display", gap: 60 }]);
  else pfInfoCard(g, PF.RX, 70, PF.RW, 230, [{ t: pfStr(canon), size: "label", gap: 72 }, { t: sp ? "= " + sp : "", size: "xl" }]);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { var w = { f: [], foc: 0, tok: [], chk: null, s0: 2, a0: 3, touched: false }; w.f = pfFields(r, r.steps[0]); return w; },
  onStep: function (r, id, w) { w.f = pfFields(r, id); w.foc = 0; w.chk = null; },
  task: function (r, id) {
    if (id === "fill") return tr(r.typed ? "tFill1" : r.pat === "grid" ? "tFill5" : "tFill2");
    if (id === "set") return tr("tSet");
    if (id === "build") return tr(r.pat === "grid" ? "tBuild5" : "tBuild");
    return tr("tFar");
  },
  say: function (r, id) { return id === "fill" ? tr(r.typed ? "sFill1" : r.pat === "grid" ? "sFill5" : "sFill2") : id === "set" ? tr("sSet") : id === "build" ? tr("sBuild") : tr("sFar"); },
  ready: function (r, id, w) {
    if (id === "set") return !!w.touched;
    if (id === "build") return !!pfCompile(w.tok);
    return w.f.length > 0 && w.f.every(function (f) { return f.val !== ""; });
  },
  judge: function (r, id, w) {
    var P = pf(r), bad = null;
    if (id === "set") return null;
    if (id === "build") {
      var res = pfCheck(P, w.tok); w.chk = { vals: res.vals, fail: res.fail };
      return res.fail < 0 ? null : { idx: res.fail, it: res.it, got: res.got };
    }
    w.f.forEach(function (f) { f.bad = +f.val !== f.want; if (f.bad && !bad) bad = f; });
    return bad ? { kind: bad.kind, f: bad } : null;
  },
  reveal: function (r, id, w) {
    var P = pf(r);
    if (id === "build") { w.tok = pfCanon(P); var res = pfCheck(P, w.tok); w.chk = { vals: res.vals, fail: res.fail }; }
    else w.f.forEach(function (f) { f.val = String(f.want); f.bad = false; });
  },
  pick: function () { return { opts: [], ans: "" }; },
  truth: function (r) { var P = pf(r), c = pfCanon(P), sp = pfSimp(c, P); return pfStr(c) + (sp ? " = " + sp : ""); },
  msg: function (r, id, kind, j) {
    var P = pf(r), g5 = r.pat === "grid";
    if (id === "fill") {
      if (kind === "right") return g5 ? tr("rFill5", { a: P.A }) : tr("rFill", { s: P.S, a: P.A });
      if (kind === "ans") return g5 ? tr("aFill5", { a: P.A }) : tr("aFill", { s: P.S, a: P.A });
      return j.kind === "cell" ? tr("mCell", { k: P.xs[j.f.k], v: j.f.val }) : j.kind === "s" ? tr("mStart") : tr("mAdded");
    }
    if (id === "set") return tr("rSet", { s: S.w.s0, a: S.w.a0 });
    if (id === "build") {
      if (kind === "right") return tr(g5 ? "rBuild5" : "rBuild");
      if (kind === "ans") return tr("aBuild", { f: pfStr(pfCanon(P)) });
      if (g5) return j.idx >= 2 ? tr("mFewG", { k: j.it.k, l: j.it.l }) : tr("mBuildG", { k: j.it.k, l: j.it.l, f: j.got, t: j.it.want });
      return j.idx >= 2 ? tr("mFew", { v: P.v, k: j.it.k }) : tr("mBuild", { v: P.v, k: j.it.k, f: j.got, t: j.it.want });
    }
    if (kind === "right") return tr("rFar");
    if (kind === "ans") return tr("aFar");
    return tr("mFar", { l: pfFarLabel(P, j.f.n), v: j.f.val });
  },
  hints: function (r, id, w) {
    var P = pf(r);
    if (id === "fill") return r.typed ? [tr("h1c"), tr("h2f"), tr("h3f", { s: P.S, a: P.A })] : r.pat === "grid" ? [tr("h1g"), tr("h2g"), tr("h3g", { a: P.A })] : [tr("h1f"), tr("h2f"), tr("h3f", { s: P.S, a: P.A })];
    if (id === "set") return [tr("h1s"), tr("h2s"), tr("h3s")];
    if (id === "build") return [tr("h1b"), tr(P.x0 === 0 ? "h2br" : "h2b", { v: P.v }), tr(P.grid ? "h3bg" : P.x0 === 0 ? "h3br" : "h3b", { v: P.v })];
    return [tr("h1r"), tr("h2r"), tr("h3r", { e: pfStr(pfCanon(P), pfFarEnv(P, P.far[0])) })];
  },
  working: function (r) {
    var P = pf(r), c = pfCanon(P), sp = pfSimp(c, P), wt = pfWrongTok(P), wf = pfCompile(wt), e, ls = [];
    ls.push(P.grid ? tr("w1g", { a: P.A }) : tr("w1", { s: P.S, a: P.A }));
    ls.push(tr("w2", { f: pfStr(c), g: sp }));
    if (P.grid) { e = { r: 1, c: 1 }; ls.push(tr("wrongShowG", { f: pfStr(wt), g: wf(e), t: P.count(1, 1) })); }
    else { e = {}; e[P.v] = P.xs[0]; ls.push(tr("wrongShow", { f: pfStr(wt), g: wf(e), v: P.v, x: P.xs[0], t: P.count(P.xs[0]) })); }
    if (r.pat === "tri") {   /* a slip that fits Steps 1 and 2 only: y × y − y + 3 */
      var tf = function (y) { return y * y - y + P.S; };
      ls.push(tr("trapShow", { f: "y × y − y + " + P.S, v: "y", g: tf(3), t: P.count(3) }));
    }
    return ls;
  },
  snap: function (r, w, id) {
    var P = pf(r);
    return { pattern: r.pat, start: P.grid ? null : P.S, added: P.A, formula: w.tok.length ? pfStr(w.tok) : "", simplified: w.tok.length ? pfSimp(w.tok, P) : "",
      typed: w.f.map(function (f) { return f.val; }), proof: w.chk ? { fail: w.chk.fail } : null };
  },
  solve: function (r, id, w) {
    var P = pf(r);
    if (id === "set") w.touched = true; else if (id === "build") { w.tok = pfCanon(P); w.chk = null; } else w.f.forEach(function (f) { f.val = String(f.want); f.bad = false; });
  },
  wrong: function (r, id, w) {
    var P = pf(r);
    if (id === "build") { w.tok = pfWrongTok(P); w.chk = null; }
    else if (id !== "set" && w.f.length) { w.f.forEach(function (f) { f.val = String(f.want); }); w.f[0].val = String(w.f[0].want + 1); }
  },
  introArt: function (g, x, y, w, h) { pfTri(3).forEach(function (q) { pfStick(g, q[0], q[1], 110, x + w / 2 - 82, y + h / 2 - 48); }); },
  geo: function () { var P = pf(roundOf()); return { pat: roundOf().pat, step: stepId(), want: S.w.f.map(function (f) { return f.want; }), tok: P.grid ? null : pfStr(pfCanon(P)) }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), id = stepId(), P = pf(r), w = S.w;
    if (id === "fill") { pfDrawFill(g, r, P, w); pfRight(g, r, P, id, w); }
    else if (id === "set") pfDrawSet(g, r, P, w);
    else if (id === "build") pfDrawBuild(g, r, P, w);
    else { pfDrawFar(g, r, P, w, bh); pfRight(g, r, P, id, w); }
  },
  pillKeys: { sFill1: 0, sFill2: 0, sFill5: 0, sSet: 0, sBuild: 0, sFar: 0, rFill: { s: 31, a: 36 }, rFill5: { a: 4 }, rSet: { s: 5, a: 4 }, rBuild: 0, rBuild5: 0, rFar: 0,
    mCell: { k: 4, v: 999 }, mStart: 0, mAdded: 0, mBuild: { v: "y", k: 4, f: 123, t: 124 }, mBuildG: { k: 4, l: 4, f: 123, t: 124 }, mFew: { v: "w", k: 10 }, mFewG: { k: 4, l: 4 }, mFar: { l: "Row 31, column 4", v: 999 },
    aFill: { s: 31, a: 36 }, aFill5: { a: 4 }, aBuild: { f: "4 × (r − 1) + c" }, aFar: 0,
    h1c: 0, h1f: 0, h2f: 0, h3f: 0, h1g: 0, h2g: 0, h3g: 0, h1s: 0, h2s: 0, h3s: 0, h1b: 0, h2b: { v: "y" }, h2br: { v: "r" }, h3b: { v: "y" }, h3br: { v: "r" }, h3bg: 0, h1r: 0, h2r: 0, h3r: { e: "4 × (31 − 1) + 4" } }
};
var PF = { LX: 44, PX: 590, PW: 842, RX: 1104, RW: 328 };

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
post({ type: "ready", toolId: TOOL_ID, toolKey: "pattern_formula_finder" });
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
