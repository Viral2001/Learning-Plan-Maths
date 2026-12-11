// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch14_viral_newtools/class7_ch14_equal_distance_finder.html ("Equal Distance Finder", M1.S2.T2.C5.2D1; the HTML's own id was class7_ch14_equal_distance_finder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S2.T2.C5.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Equal Distance Finder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Equal Distance Finder"></svg>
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
/* Equal Distance Finder · M1.S2.T2.C5.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 14 Constructions and Tilings.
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
var TOOL_ID = "M1.S2.T2.C5.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Equal Distance Finder
// KEY: equal_distance_finder
// PICS: hero_equidist

/* NCERT Ganita Prakash Grade 7 ch 14, "Eyes and the Perpendicular Bisector" (slot M1.S2.T2.C5.2D1).
   Learning object: every point equally far from X and Y lies on ONE line - the perpendicular bisector of XY.
   The child drags P round a square grid (1 square = 1 cm), reads PX and PY, and drops a dot only where they agree.
   Tolerance: PX and PY count as equal when they differ by 0.25 cm or less; P then clicks exactly onto the line.
   The plan's "Show Line" switch is NOT a switch here: it is a step of round 1 (a board button), after the dots are down and the shape is predicted. */
Object.assign(STR, {
  title: ["Equal Distance Finder", "बराबर दूरी खोजक", "સરખું અંતર શોધક"],
  blurb: ["Slide P. Find points equally far from X and Y.", "P को खिसकाओ। X और Y से बराबर दूरी के बिंदु खोजो।", "P ને ખસેડો. X અને Y થી સરખા અંતરનાં બિંદુ શોધો."],
  finishTitle: ["Equal-distance points: the perpendicular bisector", "बराबर दूरी के बिंदु: लंब समद्विभाजक", "સરખા અંતરનાં બિંદુ: લંબદ્વિભાજક"],
  dropW: ["Drop", "गिराओ", "મૂકો"], showW: ["Show Line", "रेखा दिखाओ", "રેખા બતાવો"],
  /* the task cards */
  tDrop: ["Drop {n} points with PX = PY, above and below XY.", "PX = PY वाले {n} बिंदु XY के ऊपर और नीचे गिराओ।", "PX = PY વાળાં {n} બિંદુ XY ની ઉપર અને નીચે મૂકો."],
  tDropS: ["XY now slants. Drop {n} points with PX = PY.", "XY अब तिरछी है। PX = PY वाले {n} बिंदु गिराओ।", "XY હવે ત્રાંસી છે. PX = PY વાળાં {n} બિંદુ મૂકો."],
  tMid: ["Drop the one equal-distance point on XY itself.", "XY पर ही स्थित बराबर दूरी का बिंदु गिराओ।", "XY પર જ રહેલું સરખા અંતરનું બિંદુ મૂકો."],
  tTwo: ["Drop 2 points {r} cm from X and Y, one each side.", "X और Y से {r} सेमी दूर 2 बिंदु गिराओ, हर ओर एक।", "X અને Y થી {r} સેમી દૂર 2 બિંદુ મૂકો, દરેક બાજુ એક."],
  tTry: ["P is {a} cm from X, {b} cm from Y. Try Drop.", "P, X से {a} सेमी और Y से {b} सेमी है। गिराओ दबाओ।", "P, X થી {a} સેમી અને Y થી {b} સેમી છે. મૂકો દબાવો."],
  tLine: ["Press Show Line. Tap where it meets XY.", "रेखा दिखाओ दबाओ। जहाँ XY से मिले, वहाँ दबाओ।", "રેખા બતાવો દબાવો. જ્યાં XY ને મળે ત્યાં ટેપ કરો."],
  /* the questions */
  pShape: ["Predict the shape of all your dots.", "सब बिंदुओं की आकृति का अनुमान लगाओ।", "બધાં બિંદુઓની આકૃતિનું અનુમાન કરો."],
  pMid: ["How far is that dot from X and from Y?", "वह बिंदु X और Y से कितना दूर है?", "તે બિંદુ X અને Y થી કેટલું દૂર છે?"],
  pH: ["How far is each dot from the midpoint?", "हर बिंदु मध्य बिंदु से कितना दूर है?", "દરેક બિંદુ મધ્યબિંદુથી કેટલું દૂર છે?"],
  pTurn: ["XY turned. What did the line of dots do?", "XY घूमी। बिंदुओं की रेखा ने क्या किया?", "XY ફરી. બિંદુઓની રેખાએ શું કર્યું?"],
  pOn: ["Is this P on the line of equal distances?", "क्या यह P बराबर दूरी वाली रेखा पर है?", "શું આ P સરખા અંતરની રેખા પર છે?"],
  pAng: ["What angle does the line make with XY?", "रेखा और XY के बीच कितना कोण है?", "રેખા અને XY વચ્ચે કેટલો ખૂણો છે?"],
  /* the options */
  oLine: ["A straight line", "सीधी रेखा", "સીધી રેખા"], oCircle: ["A circle", "वृत्त", "વર્તુળ"], oScatter: ["Scattered", "बिखरे हुए", "વેરવિખેર"],
  oEq: ["{a} cm and {b} cm", "{a} सेमी और {b} सेमी", "{a} સેમી અને {b} સેમી"],
  oTurned: ["It turned with XY", "वह XY के साथ घूमी", "તે XY સાથે ફરી"], oStayed: ["It stayed upright", "वह सीधी खड़ी रही", "તે ઊભી જ રહી"], oVanish: ["It vanished", "वह गायब हो गई", "તે ગાયબ થઈ ગઈ"],
  oYes: ["Yes, on the line", "हाँ, रेखा पर है", "હા, રેખા પર છે"], oNearX: ["No, nearer X", "नहीं, X के पास", "ના, X ની નજીક"], oNearY: ["No, nearer Y", "नहीं, Y के पास", "ના, Y ની નજીક"],
  /* what the pill says while the child works */
  sayDrop: ["Drag P. Drop when PX = PY (within 0.25 cm).", "P खिसकाओ। PX = PY (±0.25 सेमी) पर गिराओ।", "P ખસેડો. PX = PY (±0.25 સેમી) પર મૂકો."],
  sayMid: ["Find the dot that sits on XY itself.", "XY पर ही बैठा बिंदु खोजो।", "XY પર જ રહેલું બિંદુ શોધો."],
  sayTwo: ["Both dots: {r} cm from X and from Y.", "दोनों बिंदु X और Y से {r} सेमी पर।", "બંને બિંદુ X અને Y થી {r} સેમી પર."],
  sayTry: ["Press Drop and read the note.", "गिराओ दबाओ और संदेश पढ़ो।", "મૂકો દબાવો અને સંદેશ વાંચો."],
  sayLine: ["Press Show Line first.", "पहले रेखा दिखाओ दबाओ।", "પહેલા રેખા બતાવો દબાવો."],
  sayPick: ["Look at the board. Pick an answer.", "आकृति देखो। उत्तर चुनो।", "આકૃતિ જુઓ. જવાબ પસંદ કરો."],
  /* actions on the board */
  mDot: ["Dot dropped! {n} so far.", "बिंदु गिरा! अब तक {n}।", "બિંદુ મૂક્યું! અત્યાર સુધી {n}."],
  mOther: ["Add a dot on the other side of XY.", "XY के दूसरी ओर भी एक बिंदु लगाओ।", "XY ની બીજી બાજુ પણ એક બિંદુ મૂકો."],
  mRefuse: ["Refused: P is nearer {e}. {a} and {b} cm.", "नहीं: P, {e} के पास है। {a} और {b} सेमी।", "ના: P, {e} ની નજીક છે. {a} અને {b} સેમી."],
  mClose: ["A dot is already close to here.", "यहाँ पहले से बिंदु है।", "અહીં પહેલેથી બિંદુ છે."],
  mEnough: ["That is enough dots. Press Check.", "बिंदु काफ़ी हैं। जाँचें दबाओ।", "બિંદુ પૂરતાં છે. તપાસો દબાવો."],
  mTapMeet: ["Tap where the line crosses XY.", "जहाँ रेखा XY को काटे, वहाँ दबाओ।", "જ્યાં રેખા XY ને કાપે ત્યાં ટેપ કરો."],
  mMeet: ["It crosses XY in the middle, at 90°.", "यह XY को बीच में 90° पर काटती है।", "તે XY ને વચ્ચે 90° પર કાપે છે."],
  mShown: ["The line is drawn. Now tap its crossing.", "रेखा बन गई। अब उसका कटान बिंदु दबाओ।", "રેખા બની ગઈ. હવે તેનું છેદનબિંદુ ટેપ કરો."],
  /* right / miss / answer */
  rDrop: ["{n} equal-distance dots. Well done!", "{n} बराबर दूरी वाले बिंदु। शाबाश!", "{n} સરખા અંતરનાં બિંદુ. શાબાશ!"],
  rMid: ["That dot sits on XY. Well done!", "वह बिंदु XY पर है। शाबाश!", "તે બિંદુ XY પર છે. શાબાશ!"],
  rTwo: ["Two dots, one on each side. Well done!", "दो बिंदु, हर ओर एक। शाबाश!", "બે બિંદુ, દરેક બાજુ એક. શાબાશ!"],
  rLine: ["This is the perpendicular bisector of XY.", "यह XY का लंब समद्विभाजक है।", "આ XY નો લંબદ્વિભાજક છે."],
  rTry: ["Right! {a} and {b} differ: off the line.", "सही! {a} और {b} अलग हैं: रेखा से बाहर।", "સાચું! {a} અને {b} અલગ છે: રેખાની બહાર."],
  rShapeP: ["Right! They make a straight line.", "सही! वे सीधी रेखा बनाते हैं।", "સાચું! તે સીધી રેખા બનાવે છે."],
  rMidP: ["Yes, the midpoint is {a} cm from each end.", "हाँ, मध्य बिंदु हर सिरे से {a} सेमी है।", "હા, મધ્યબિંદુ દરેક છેડાથી {a} સેમી છે."],
  rHP: ["Right! Each is {h} cm from the midpoint.", "सही! हर बिंदु मध्य बिंदु से {h} सेमी है।", "સાચું! દરેક બિંદુ મધ્યબિંદુથી {h} સેમી છે."],
  rTurnP: ["Right! The line turns with XY.", "सही! रेखा XY के साथ घूमती है।", "સાચું! રેખા XY સાથે ફરે છે."],
  rOnP: ["Right! Not equal, so off the line.", "सही! बराबर नहीं, इसलिए रेखा से बाहर।", "સાચું! સરખા નથી, એટલે રેખાની બહાર."],
  rAngP: ["Right! The line meets XY at 90°.", "सही! रेखा XY से 90° पर मिलती है।", "સાચું! રેખા XY ને 90° પર મળે છે."],
  missMid: ["That dot is off XY. Find one ON XY.", "वह बिंदु XY से हटकर है। XY पर वाला खोजो।", "તે બિંદુ XY પરથી હટીને છે. XY પર વાળું શોધો."],
  missTwo: ["Need a dot {r} cm from X, each side.", "हर ओर X से {r} सेमी पर एक बिंदु चाहिए।", "દરેક બાજુ X થી {r} સેમી પર બિંદુ જોઈએ."],
  missPick: ["Look at the board again.", "आकृति को फिर देखो।", "આકૃતિને ફરી જુઓ."],
  ansMid: ["The dot on XY is its midpoint.", "XY पर वाला बिंदु उसका मध्य बिंदु है।", "XY પરનું બિંદુ તેનું મધ્યબિંદુ છે."],
  ansTwo: ["These two dots are {r} cm from X and Y.", "ये दो बिंदु X और Y से {r} सेमी पर हैं।", "આ બે બિંદુ X અને Y થી {r} સેમી પર છે."],
  ansLine: ["Here is the line, crossing XY at 90°.", "यह रही रेखा, XY को 90° पर काटती हुई।", "આ રહી રેખા, XY ને 90° પર કાપતી."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting, strategic, specific */
  hD1: ["When is a dot accepted? Compare PX, PY.", "बिंदु कब स्वीकार होता है? PX, PY देखो।", "બિંદુ ક્યારે સ્વીકારાય? PX, PY જુઓ."],
  hD2: ["Find the midpoint first. Then go up, down.", "पहले मध्य बिंदु खोजो। फिर ऊपर-नीचे जाओ।", "પહેલા મધ્યબિંદુ શોધો. પછી ઉપર-નીચે જાઓ."],
  hD3: ["Move at 90° to XY, through its midpoint.", "XY के मध्य बिंदु से 90° पर चलो।", "XY ના મધ્યબિંદુથી 90° પર ચાલો."],
  hD4: ["Within 0.25 cm counts as equal: P clicks on.", "0.25 सेमी तक अंतर हो तो P जुड़ जाता है।", "0.25 સેમી સુધી તફાવત હોય તો P ચોંટી જાય."],
  hT3: ["Slide along that line until PX reads {r}.", "उस रेखा पर सरको जब तक PX {r} न हो।", "તે રેખા પર સરકો જ્યાં સુધી PX {r} ન થાય."],
  hL1: ["Press the Show Line button.", "रेखा दिखाओ बटन दबाओ।", "રેખા બતાવો બટન દબાવો."],
  hL2: ["Look at where the line crosses XY.", "देखो रेखा XY को कहाँ काटती है।", "જુઓ રેખા XY ને ક્યાં કાપે છે."],
  hL3: ["Tap within 1 cm of the middle of XY.", "XY के बीच के 1 सेमी के अंदर दबाओ।", "XY ની વચ્ચેના 1 સેમીની અંદર ટેપ કરો."],
  hY1: ["Read PX and PY. Are they equal?", "PX और PY पढ़ो। क्या वे बराबर हैं?", "PX અને PY વાંચો. શું તે સરખા છે?"],
  hY2: ["Press Drop and read the note.", "गिराओ दबाओ और संदेश पढ़ो।", "મૂકો દબાવો અને સંદેશ વાંચો."],
  hY3: ["Only equal distances can be dropped.", "सिर्फ़ बराबर दूरी वाले बिंदु गिरते हैं।", "ફક્ત સરખા અંતરવાળાં બિંદુ જ મૂકાય છે."],
  hS1: ["Look at where your dots sit.", "अपने बिंदुओं की जगह देखो।", "તમારાં બિંદુઓની જગ્યા જુઓ."],
  hS2: ["Do they scatter, curve, or line up?", "वे बिखरे, मुड़े या एक कतार में हैं?", "તે વેરાયેલાં, વળેલાં કે એક હરોળમાં છે?"],
  hM1: ["Read PX and PY at the middle dot.", "बीच वाले बिंदु पर PX और PY पढ़ो।", "વચ્ચેના બિંદુ પર PX અને PY વાંચો."],
  hM2: ["The dot is in the middle of XY.", "बिंदु XY के ठीक बीच में है।", "બિંદુ XY ની બરાબર વચ્ચે છે."],
  hH1: ["Count grid squares up from the midpoint.", "मध्य बिंदु से ऊपर ग्रिड के खाने गिनो।", "મધ્યબિંદુથી ઉપર ગ્રિડના ખાના ગણો."],
  hH2: ["One grid square is 1 cm.", "ग्रिड का एक खाना 1 सेमी है।", "ગ્રિડનો એક ખાનો 1 સેમી છે."],
  hU1: ["Compare with the line in round 1.", "पहले दौर की रेखा से तुलना करो।", "પહેલા રાઉન્ડની રેખા સાથે સરખાવો."],
  hU2: ["Is it still across the middle of XY?", "क्या वह अब भी XY के बीच से गुज़रती है?", "શું તે હજી XY ની વચ્ચેથી પસાર થાય છે?"],
  hO1: ["Read PX and PY of this P.", "इस P के PX और PY पढ़ो।", "આ P ના PX અને PY વાંચો."],
  hO2: ["Which number is smaller? That end is nearer.", "कौन-सी संख्या छोटी है? वह सिरा पास है।", "કઈ સંખ્યા નાની છે? તે છેડો નજીક છે."],
  hA1: ["Look at the mark where they meet.", "जहाँ वे मिलती हैं वह निशान देखो।", "જ્યાં તે મળે છે તે નિશાન જુઓ."],
  hA2: ["A square corner is a right angle.", "चौकोर कोना समकोण होता है।", "ચોરસ ખૂણો કાટખૂણો હોય છે."],
  /* the hint card (rung 4) */
  w1: ["Every point equally far from X and Y lies on one line.", "X और Y से बराबर दूरी का हर बिंदु एक ही रेखा पर है।", "X અને Y થી સરખા અંતરનું દરેક બિંદુ એક જ રેખા પર છે."],
  w2: ["It is the perpendicular bisector: through the midpoint, at 90° to XY.", "यह लंब समद्विभाजक है: मध्य बिंदु से, XY पर 90° पर।", "આ લંબદ્વિભાજક છે: મધ્યબિંદુમાંથી, XY પર 90° એ."],
  /* board labels */
  dotsN: ["Dots: {n} of {m}", "बिंदु: {m} में से {n}", "બિંદુ: {m} માંથી {n}"], dotsK: ["Dots: {n}", "बिंदु: {n}", "બિંદુ: {n}"]
});

var TOL = 0.25, TOLM = 0.8, GAPD = 0.7, MAXD = 12, CG = { k: 40, cx: 0, cy: 0, hx: 10, hy: 4 };
var RR = [
  { M: [0, 0], vec: [6, 0], need: 5, sides: true, steps: ["drop", "pickShape", "line"] },
  { M: [0, 0], vec: [6, 0], need: 1, steps: ["mid", "pickMid"] },
  { M: [0, 0], vec: [6, 0], need: 2, R: 5, steps: ["two", "pickH"] },
  { M: [0.5, 0], vec: [3, 4], need: 4, sides: true, slant: true, steps: ["drop", "pickTurn"] },
  { M: [0, 0], vec: [6, 0], ra: 4, rb: 5, keepP: true, steps: ["try", "pickOn"] },
  { M: [0, -0.5], vec: [4, -3], need: 3, sides: true, slant: true, steps: ["drop", "pickAng"] }
];

/* ---- geometry, all in cm with y UP; the board turns it into units with sc() ---- */
function gOf(r) {
  var v = r.vec, L = Math.hypot(v[0], v[1]), u = [v[0] / L, v[1] / L], n = [-u[1], u[0]], M = r.M;
  return { M: M, L: L, u: u, n: n, X: [M[0] - v[0] / 2, M[1] - v[1] / 2], Y: [M[0] + v[0] / 2, M[1] + v[1] / 2] };
}
function sc(p) { return [CG.cx + CG.k * p[0], CG.cy - CG.k * p[1]]; }
function cmOf(x, y) { return [(x - CG.cx) / CG.k, (CG.cy - y) / CG.k]; }
function isDrag(id) { return id === "drop" || id === "mid" || id === "two"; }
function tOf(G, d) { return dotP(subP(d, G.M), G.n); }   /* how far the dot is from XY, measured along the line: + is one side, - the other */
function sideCount(G, dots) { var a = 0, b = 0; dots.forEach(function (d) { var t = tOf(G, d); if (t > 0.3) a++; else if (t < -0.3) b++; }); return { up: a, dn: b }; }
function startP(r, G) {
  if (r.ra) { var c = circleCircle(G.X, r.ra, G.Y, r.rb); return c.length ? (c[0][1] > c[1][1] ? c[0] : c[1]) : [0, 2]; }
  return addP(addP(G.M, mulP(G.u, -0.8 * G.L / 2)), mulP(G.n, 2));
}
function hOf(r, G) { return Math.sqrt(r.R * r.R - G.L * G.L / 4); }
function moveP(c) {
  var w = S.w, G = gOf(roundOf()), p = [clampN(c[0], -CG.hx, CG.hx), clampN(c[1], -CG.hy, CG.hy)];
  if (Math.abs(dist(p, G.X) - dist(p, G.Y)) <= TOL) {   /* close enough: P clicks onto the line, so both readings agree exactly */
    var f = footOf(p, G.M, addP(G.M, G.n)); p = [clampN(f[0], -CG.hx, CG.hx), clampN(f[1], -CG.hy, CG.hy)];
  }
  w.p = p;
}
function refuse(text) { sfx.miss(); say(text, "miss"); }   /* a refusal while exploring: it does not cost a try or a first-time star */
function doDrop() {
  var w = S.w, r = roundOf(), G = gOf(r), P = w.p, dx = dist(P, G.X), dy = dist(P, G.Y), id = stepId();
  if (id === "try") w.tried = true;
  if (Math.abs(dx - dy) > TOL) {
    w.bad = now(); tween(1100);
    refuse(tr("mRefuse", { e: dx < dy ? "X" : "Y", a: fmt(Math.min(dx, dy), 1), b: fmt(Math.max(dx, dy), 1) })); return;
  }
  if (w.dots.length >= MAXD) { refuse(tr("mEnough")); return; }
  if (w.dots.some(function (d) { return dist(d, P) < GAPD; })) { refuse(tr("mClose")); return; }
  w.dots.push([P[0], P[1], now()]); sfx.pop();
  var sd = sideCount(G, w.dots);
  if (r.sides && w.dots.length >= r.need && (!sd.up || !sd.dn)) say(tr("mOther"), "info"); else say(tr("mDot", { n: w.dots.length }), "good");
}
function undoDot() { var w = S.w; if (w.dots.length) { w.dots.pop(); sfx.tick(); } }
function showLine() { var w = S.w; if (w.line) return; w.line = true; w.lineAt = now(); tween(700); sfx.fold(); say(tr("mShown"), "info"); }
function tapMeet(x, y) {
  var w = S.w, G = gOf(roundOf());
  if (!w.line) { refuse(tr("sayLine")); return; }
  if (w.met) return;
  if (dist(cmOf(x, y), G.M) > TOLM) { softMiss(tr("mTapMeet")); return; }
  w.met = true; w.metAt = now(); tween(700); sfx.ok(); say(tr("mMeet"), "good");
}
function lineAngle(r, G) {   /* the angle between the line the dots lie on and XY, from the dots themselves (the geometry if fewer than two) */
  var w = S.w, best = null, a, b, d, i, j;
  for (i = 0; i < w.dots.length; i++) for (j = i + 1; j < w.dots.length; j++) { d = dist(w.dots[i], w.dots[j]); if (!best || d > best.d) best = { d: d, a: w.dots[i], b: w.dots[j] }; }
  var v = best ? unitP(subP(best.b, best.a)) : G.n;
  return Math.round(Math.acos(Math.min(1, Math.abs(dotP(v, G.u)))) / D2R);
}
function pickDef(r, id) {   /* {opts: [keys or texts], ans: index} - every answer is computed from the board */
  var G = gOf(r), h, a, d, ang;
  if (id === "pickShape") return { q: "pShape", opts: [tr("oCircle"), tr("oLine"), tr("oScatter")], ans: 1 };
  if (id === "pickMid") { h = fmt(G.L / 2, 1); return { q: "pMid", opts: [tr("oEq", { a: h, b: h }), tr("oEq", { a: 0, b: fmt(G.L, 1) }), tr("oEq", { a: fmt(G.L / 3, 1), b: fmt(G.L - G.L / 3, 1) })], ans: 0 }; }
  if (id === "pickH") { return { q: "pH", opts: [cmS(r.R), cmS(G.L / 2), cmS(hOf(r, G))], ans: 2 }; }
  if (id === "pickTurn") { var off = Math.abs(angDiff(angOf([0, 0], G.n), 90)); return { q: "pTurn", opts: [tr("oTurned"), tr("oStayed"), tr("oVanish")], ans: off > 5 ? 0 : 1 }; }
  if (id === "pickOn") {
    d = [dist(S.w.p, G.X), dist(S.w.p, G.Y)];
    return { q: "pOn", opts: [tr("oYes"), tr("oNearX"), tr("oNearY")], ans: Math.abs(d[0] - d[1]) <= TOL ? 0 : d[0] < d[1] ? 1 : 2 };
  }
  ang = lineAngle(r, G);
  return { q: "pAng", opts: ["45°", "60°", ang + "°"].filter(function (v, i, arr) { return arr.indexOf(v) === i; }), ans: 2 };
}
function rightKey(id) { return { pickShape: "rShapeP", pickMid: "rMidP", pickH: "rHP", pickTurn: "rTurnP", pickOn: "rOnP", pickAng: "rAngP" }[id]; }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { var G = gOf(r); return { p: startP(r, G), dots: [], line: false, lineAt: 0, met: false, metAt: 0, tried: false, bad: 0, drag: false, off: [0, 0] }; },
  task: function (r, id) {
    var G = gOf(r);
    if (id === "drop") return tr(r.slant ? "tDropS" : "tDrop", { n: r.need });
    if (id === "mid") return tr("tMid");
    if (id === "two") return tr("tTwo", { r: r.R });
    if (id === "try") return tr("tTry", { a: r.ra, b: r.rb });
    if (id === "line") return tr("tLine");
    return tr(pickDef(r, id).q);
  },
  say: function (r, id) {
    if (id === "drop") return tr("sayDrop");
    if (id === "mid") return tr("sayMid");
    if (id === "two") return tr("sayTwo", { r: r.R });
    if (id === "try") return tr("sayTry");
    if (id === "line") return tr("sayLine");
    return tr("sayPick");
  },
  ready: function (r, id, w) {
    var G = gOf(r), sd = sideCount(G, w.dots);
    if (id === "drop") return w.dots.length >= r.need && sd.up >= 1 && sd.dn >= 1;
    if (id === "mid") return w.dots.length >= 1;
    if (id === "two") return w.dots.length >= 2;
    if (id === "line") return !!w.met;
    if (id === "try") return !!w.tried;
    return true;
  },
  judge: function (r, id, w) {
    var G = gOf(r), up = false, dn = false;
    if (id === "mid") return w.dots.some(function (d) { return Math.abs(tOf(G, d)) <= 0.25; }) ? null : { kind: "mid" };
    if (id === "two") {
      w.dots.forEach(function (d) { if (Math.abs(dist(d, G.X) - r.R) <= TOL + 0.05) { if (tOf(G, d) > 0) up = true; else dn = true; } });
      return up && dn ? null : { kind: "two" };
    }
    return null;
  },
  reveal: function (r, id, w) {
    var G = gOf(r);
    if (id === "mid") w.dots = [[G.M[0], G.M[1], 0]];
    if (id === "two") { var h = hOf(r, G); w.dots = [addP(G.M, mulP(G.n, h)).concat(0), addP(G.M, mulP(G.n, -h)).concat(0)]; }
    if (id === "line") { w.line = true; w.met = true; }
  },
  pick: function (r, id) { var p = pickDef(r, id); return { opts: p.opts, ans: p.opts[p.ans] }; },
  truth: function (r) { var last = r.steps[r.steps.length - 1]; return isPick(last) ? this.pick(r, last).ans : tr("w2"); },
  msg: function (r, id, kind, j) {
    var G = gOf(r), w = S.w;
    if (isPick(id)) {
      if (kind === "right") return tr(rightKey(id), { a: fmt(G.L / 2, 1), h: id === "pickH" ? fmt(hOf(r, G), 1) : 0 });
      return kind === "ans" ? tr("ansPick") : tr("missPick");
    }
    if (id === "drop") return tr("rDrop", { n: w.dots.length });
    if (id === "mid") return kind === "right" ? tr("rMid") : kind === "ans" ? tr("ansMid") : tr("missMid");
    if (id === "two") return kind === "right" ? tr("rTwo") : kind === "ans" ? tr("ansTwo", { r: r.R }) : tr("missTwo", { r: r.R });
    if (id === "line") return kind === "ans" ? tr("ansLine") : tr("rLine");
    return tr("rTry", { a: fmt(dist(w.p, G.X), 1), b: fmt(dist(w.p, G.Y), 1) });
  },
  hints: function (r, id) {
    if (id === "drop" || id === "mid") return [tr("hD1"), tr("hD2"), tr("hD3"), tr("hD4")];
    if (id === "two") return [tr("hD1"), tr("hD2"), tr("hT3", { r: r.R }), tr("hD4")];
    if (id === "line") return [tr("hL1"), tr("hL2"), tr("hL3")];
    if (id === "try") return [tr("hY1"), tr("hY2"), tr("hY3")];
    return { pickShape: [tr("hS1"), tr("hS2")], pickMid: [tr("hM1"), tr("hM2")], pickH: [tr("hH1"), tr("hH2")], pickTurn: [tr("hU1"), tr("hU2")], pickOn: [tr("hO1"), tr("hO2")], pickAng: [tr("hA1"), tr("hA2")] }[id];
  },
  working: function () { return [tr("w1"), tr("w2")]; },
  snap: function (r, w, id) {
    var G = gOf(r), sd = sideCount(G, w.dots);
    return { PXcm: +fmt(dist(w.p, G.X), 2), PYcm: +fmt(dist(w.p, G.Y), 2), toleranceCm: TOL, dotsDropped: w.dots.length, dotsAbove: sd.up, dotsBelow: sd.dn, lineShown: !!w.line || isPick(id), crossingFound: !!w.met, segmentXYcm: +fmt(G.L, 1) };
  },
  solve: function (r, id, w) {
    var G = gOf(r), ts = id === "drop" ? [-2, 2, -1, 1, 0].slice(0, r.need) : id === "mid" ? [0] : id === "two" ? [hOf(r, G), -hOf(r, G)] : null;
    if (ts) { w.dots = ts.map(function (t) { return addP(G.M, mulP(G.n, t)).concat(0); }); w.p = w.dots[w.dots.length - 1].slice(0, 2); }
    if (id === "line") { w.line = true; w.met = true; }
    if (id === "try") w.tried = true;
  },
  wrong: function (r, id, w) {
    var G = gOf(r);
    if (id === "mid") w.dots = [addP(G.M, mulP(G.n, 3)).concat(0)];
    if (id === "two") w.dots = [addP(G.M, mulP(G.n, 1)).concat(0), addP(G.M, mulP(G.n, -1)).concat(0)];
  },
  introArt: function (g, x, y, w, h) {
    var c = [x + w / 2, y + h / 2], a = [c[0] - 150, c[1]], b = [c[0] + 150, c[1]];
    gline(g, [c[0], c[1] - 120], [c[0], c[1] + 120], C.accent, 6); gline(g, a, b, "#2B2F3A", 9);
    pointDot(g, a, "X", { dx: -40 }); pointDot(g, b, "Y"); pointDot(g, [c[0], c[1] - 90], "P", { fill: C.purple });
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId();
    if (id === "line") { if (kind === "up" && !moved && name === "") tapMeet(x, y); return; }
    if (!isDrag(id)) return;
    if (kind === "down" && name === "P") { var c = cmOf(x, y); w.drag = true; w.off = [w.p[0] - c[0], w.p[1] - c[1]]; }
    else if (kind === "move" && w.drag) { var m = cmOf(x, y); moveP([m[0] + w.off[0], m[1] + w.off[1]]); }
    else if (kind === "up" || kind === "cancel") { if (kind === "up" && !moved && name === "") moveP(cmOf(x, y)); w.drag = false; }
  },
  draw: function (g, bw, bh, sd) {
    var r = roundOf(), w = S.w, id = stepId(), G = gOf(r), pick = isPick(id), drag = isDrag(id), i, k;
    var px = bw - 40 - 330, sx = 44, sy = 68, sw = (pick ? bw - 40 : px - 30) - sx, sh = bh - sy - 28;
    CG.k = k = Math.min(46, sh / 10.4); CG.cx = sx + sw / 2; CG.cy = sy + sh / 2; CG.hx = (sw / 2 - 28) / k; CG.hy = (sh / 2 - 28) / k;
    var showP = drag || id === "try" || (pick && r.keepP), lineOn = id === "line" ? w.line : pick;
    var X = sc(G.X), Y = sc(G.Y), M = sc(G.M), P = sc(w.p), dX = dist(w.p, G.X), dY = dist(w.p, G.Y), eq = Math.abs(dX - dY) <= TOL;
    paperSheet(g, sx, sy, sw, sh);
    var cp = el("clipPath", { id: "sheetClip" }, sd); el("rect", { x: sx, y: sy, width: sw, height: sh, rx: 12 }, cp);
    var cg = grp(g, { "clip-path": "url(#sheetClip)" }), gd = "";
    for (i = -Math.floor(sw / 2 / k); i <= Math.floor(sw / 2 / k); i++) gd += "M" + (CG.cx + i * k).toFixed(1) + " " + sy + "V" + (sy + sh);
    for (i = -Math.floor(sh / 2 / k); i <= Math.floor(sh / 2 / k); i++) gd += "M" + sx + " " + (CG.cy + i * k).toFixed(1) + "H" + (sx + sw);
    el("path", { d: gd, stroke: "#DCD7C6", "stroke-width": 2, fill: "none" }, cg);
    /* the line of equal distances (drawn only when the step reveals it) */
    var ang = angOf([0, 0], [G.u[0], -G.u[1]]), nA = angOf([0, 0], [G.n[0], -G.n[1]]);
    if (lineOn) {
      var la = sc(addP(G.M, mulP(G.n, 14))), lb = sc(addP(G.M, mulP(G.n, -14))), len = dist(la, lb), an = id === "line" ? anim(w.lineAt, 700) : null;
      el("line", { x1: la[0], y1: la[1], x2: lb[0], y2: lb[1], stroke: C.accent, "stroke-width": 6, "stroke-linecap": "round", class: an ? "np-crease" : null, style: an ? an + ";--L:" + len.toFixed(0) : null, "stroke-dasharray": an ? len.toFixed(0) : null }, cg);
    }
    gline(cg, X, Y, "#2B2F3A", 9);
    if (lineOn) {
      equalTicks(cg, X, M, 1, C.accentDark); equalTicks(cg, M, Y, 1, C.accentDark);
      var ma = (id === "line" && w.met) || (id === "pickAng" && S.closed), mk = ma ? anim(w.metAt, 600) : null;
      if (id === "pickAng" || ma) {
        var uS = [G.u[0], -G.u[1]], nS = [G.n[0], -G.n[1]], dgl = unitP(addP(uS, nS)), chipAt = addP(M, mulP(dgl, 96));
        var mg = grp(cg, mk ? { class: "np-pop", style: mk } : {});
        if (ma) rightAngleMark(mg, M, addP(M, uS), addP(M, nS), 30, C.good);
        else el("path", { d: arcXY(M, 42, ang, ang + angDiff(nA, ang)), fill: "none", stroke: C.warm, "stroke-width": 6, "stroke-linecap": "round" }, mg);
        chip(g, clampN(chipAt[0], sx + 70, sx + sw - 70), clampN(chipAt[1], sy + 40, sy + sh - 40), ma ? "90°" : "?", { size: "micro", fill: ma ? C.goodPale : C.warmPale, stroke: ma ? C.good : C.warm, ink: ma ? C.goodDark : C.warmDark, minw: 90 });
      }
      el("circle", { cx: M[0], cy: M[1], r: 8, fill: C.good, stroke: "#fff", "stroke-width": 3 }, cg);
    }
    if (showP) {
      var colX = eq ? C.good : C.purple, colY = eq ? C.good : C.coral;
      gline(cg, P, X, colX, 5, eq ? null : "12 9"); gline(cg, P, Y, colY, 5, eq ? null : "12 9");
      if (eq) { equalTicks(cg, X, P, 1, C.good); equalTicks(cg, P, Y, 1, C.good); }
    }
    w.dots.forEach(function (d) {
      var q = sc(d), an2 = anim(d[2], 500), dg = grp(cg, an2 ? { class: "np-pop", style: an2 } : {});
      pointDot(dg, q, "", { r: 13, fill: C.good });
    });
    pointDot(g, X, "X", { dx: -40, dy: -16 }); pointDot(g, Y, "Y");
    chip(g, sx + 110, 48, "XY = " + cmS(G.L), { size: "micro", minw: 200, h: 44 });
    if (drag || (id === "line")) txt(g, w.dots.length < (r.need || 0) ? tr("dotsN", { n: w.dots.length, m: r.need }) : tr("dotsK", { n: w.dots.length }), sx + sw - 12, 50, { size: "micro", anchor: "end", weight: REG, fill: C.inkSoft });
    if (showP) { var left = w.p[0] < G.M[0]; pointDot(g, P, "P", { r: 15, fill: C.purple, dx: left ? -24 : 24, dy: -22, anchor: left ? "end" : "start" }); }
    /* the control panel */
    if (!pick) {
      var bad = w.bad && now() - w.bad < 1000;
      if (showP) {
        var sty = function (col) { return eq ? { fill: C.goodPale, stroke: C.good, ink: C.goodDark } : bad ? { fill: "#FBE3DE", stroke: C.coralDark, ink: C.coralDark } : { fill: "#fff", stroke: col, ink: C.ink }; };
        var s1 = sty(C.purple), s2 = sty(C.coral);
        pill2(g, px, 70, 330, 62, "PX = " + cmS(dX), { fill: s1.fill, stroke: s1.stroke, ink: s1.ink });
        pill2(g, px, 140, 330, 62, "PY = " + cmS(dY), { fill: s2.fill, stroke: s2.stroke, ink: s2.ink });
        bbtn(g, "drop", "Drop", px, 214, 330, 104, tr("dropW"), doDrop, { kind: eq || id === "try" ? "primary" : "ghost", size: "prompt", disabled: S.closed, dim: false });
        if (drag) bbtn(g, "undo", "Undo", px, 330, 330, 104, tr("undo"), undoDot, { kind: "ghost", size: "prompt", disabled: S.closed || !w.dots.length });
      } else if (id === "line") {
        bbtn(g, "showline", "Show Line", px, 130, 330, 104, tr("showW"), showLine, { kind: "primary", size: "prompt", disabled: S.closed || w.line });
      }
    }
    if (showP && drag && !S.closed) {   /* the handle goes LAST so nothing drawn later can sit on top of it */
      var hg = grp(g, { "data-drag": "P" }); el("circle", { cx: P[0], cy: P[1], r: 44, fill: "transparent" }, hg);
      el("circle", { cx: P[0], cy: P[1], r: 30, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, hg);
    }
  },
  geo: function () {
    var r = roundOf(), G = gOf(r), w = S.w;
    return { k: CG.k, P: sc(w.p), M: sc(G.M), X: sc(G.X), Y: sc(G.Y), n: G.n, u: G.u, Mcm: G.M, L: G.L, p: w.p, dots: w.dots.length };
  },
  pillKeys: { sayDrop: 0, sayMid: 0, sayTwo: { r: 5 }, sayTry: 0, sayLine: 0, sayPick: 0, mDot: { n: 12 }, mOther: 0, mRefuse: { e: "X", a: "10.5", b: "12.5" }, mClose: 0, mEnough: 0, mTapMeet: 0, mMeet: 0, mShown: 0,
    rDrop: { n: 12 }, rMid: 0, rTwo: 0, rLine: 0, rTry: { a: "4", b: "5" }, rShapeP: 0, rMidP: { a: "3" }, rHP: { h: "4" }, rTurnP: 0, rOnP: 0, rAngP: 0, missMid: 0, missTwo: { r: 5 }, missPick: 0,
    ansMid: 0, ansTwo: { r: 5 }, ansLine: 0, ansPick: 0, hD1: 0, hD2: 0, hD3: 0, hD4: 0, hT3: { r: 5 }, hL1: 0, hL2: 0, hL3: 0, hY1: 0, hY2: 0, hY3: 0, hS1: 0, hS2: 0, hM1: 0, hM2: 0, hH1: 0, hH2: 0, hU1: 0, hU2: 0, hO1: 0, hO2: 0, hA1: 0, hA2: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "equal_distance_finder" });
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
