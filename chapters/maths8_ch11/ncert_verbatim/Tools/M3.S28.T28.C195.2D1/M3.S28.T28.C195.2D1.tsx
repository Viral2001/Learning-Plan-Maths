// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch11_viral_newtools/class8_ch11_isometric_grid_builder.html ("Isometric Grid Builder", M3.S28.T28.C195.2D1; the HTML's own id was class8_ch11_isometric_grid_builder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S28.T28.C195.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Isometric Grid Builder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Isometric Grid Builder"></svg>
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
/* Isometric Grid Builder · M3.S28.T28.C195.2D1 · CBSE Class 8 maths ch 11 Exploring Some Geometric Themes.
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
var TOOL_ID = "M3.S28.T28.C195.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch11:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Isometric Grid Builder
// KEY: isometric_grid_builder
// PICS: hero_iso

/* NCERT Ganita Prakash Grade 8 ch 11, isometric projection and drawing: on isometric dot paper the three directions (length, depth, height)
   are three families of parallel lines with the same unit length, so a solid made of cubes is drawn by counting units.
   Learning object: the DRAWING PAPER. Predict the units, draw the visible edges with the pen or the cube stamp, erase the hidden lines.
   Maths: a lattice dot is (m, k); length step = (1, 1), depth step = (1, -1), height step = (0, -2). A cube cell (x, y, z) projects to
   m = x + y, k = x - y - 2z (the viewer sees the +x, -y and +z faces). The visible edges of the target are COMPUTED from the cells
   (crease edges that no solid cell hides along the view ray), never typed in. */
Object.assign(STR, {
  title: ["Isometric Grid Builder", "समदैर्घ्य ग्रिड बिल्डर", "આઇસોમેટ્રિક ગ્રિડ બિલ્ડર"],
  blurb: ["Build solids on dot paper. Count the units.", "बिंदु-कागज़ पर ठोस बनाओ। इकाइयाँ गिनो।", "ટપકાંવાળા કાગળ પર ઘન બનાવો. એકમ ગણો."],
  finishTitle: ["Solids drawn on isometric paper", "समदैर्घ्य कागज़ पर बने ठोस", "આઇસોમેટ્રિક કાગળ પર દોરેલા ઘન"],
  dL: ["Length", "लंबाई", "લંબાઈ"], dD: ["Depth", "गहराई", "ઊંડાઈ"], dH: ["Height", "ऊँचाई", "ઊંચાઈ"],
  shCube1: ["a 1 by 1 by 1 cube", "1 × 1 × 1 का घन", "1 × 1 × 1 નો સમઘન"],
  shCube2: ["a 2 by 2 by 2 cube", "2 × 2 × 2 का घन", "2 × 2 × 2 નો સમઘન"],
  shRow: ["a row of 4 cubes along the depth axis", "गहराई की ओर 4 घनों की पंक्ति", "ઊંડાઈની દિશામાં 4 સમઘનની હરોળ"],
  shL: ["the L shaped tetris piece", "L आकार का टेट्रिस टुकड़ा", "L આકારનો ટેટ્રિસ ટુકડો"],
  shT: ["the T shaped tetris piece", "T आकार का टेट्रिस टुकड़ा", "T આકારનો ટેટ્રિસ ટુકડો"],
  shTw: ["4 cubes glued in a shape that is not flat", "4 घन जुड़े हुए, आकृति सपाट नहीं", "4 સમઘન જોડેલા, આકાર સપાટ નથી"],
  tPredict: ["Predict the units for {s}: length, depth, height.", "{s}: लंबाई, गहराई, ऊँचाई की इकाइयाँ बताओ।", "{s}: લંબાઈ, ઊંડાઈ, ઊંચાઈના એકમ કહો."],
  tDraw: ["Draw {s}. Keep only the visible edges.", "{s} बनाओ। सिर्फ़ दिखने वाली कोरें रखो।", "{s} દોરો. ફક્ત દેખાતી ધાર રાખો."],
  pEdges: ["How many edges of the cube can you see?", "घन की कितनी कोरें दिखती हैं?", "સમઘનની કેટલી ધાર દેખાય છે?"],
  pEdgeLen: ["How many units long is each visible edge?", "हर दिखने वाली कोर कितनी इकाई लंबी है?", "દરેક દેખાતી ધાર કેટલા એકમ લાંબી છે?"],
  pLong: ["Which direction is the long edge of the row?", "पंक्ति की सबसे लंबी कोर किस दिशा में है?", "હરોળની સૌથી લાંબી ધાર કઈ દિશામાં છે?"],
  pThree: ["Which direction takes 3 units?", "कौन-सी दिशा 3 इकाई लेती है?", "કઈ દિશા 3 એકમ લે છે?"],
  pDeep: ["How many units deep is this piece?", "यह टुकड़ा कितनी इकाई गहरा है?", "આ ટુકડો કેટલા એકમ ઊંડો છે?"],
  pFlat: ["Is this piece flat on the paper?", "क्या यह टुकड़ा कागज़ पर सपाट है?", "શું આ ટુકડો કાગળ પર સપાટ છે?"],
  oRise: ["No, it rises up", "नहीं, ऊपर उठता है", "ના, ઉપર ઊઠે છે"], oFlat: ["Yes, it is flat", "हाँ, सपाट है", "હા, સપાટ છે"],
  bPen: ["Pen", "कलम", "પેન"], bStamp: ["Stamp", "ठप्पा", "છાપ"], bErase: ["Erase", "मिटाओ", "ભૂંસો"],
  uDrawn: ["Units drawn", "बनी इकाइयाँ", "દોરેલા એકમ"], tgt: ["Target solid", "लक्ष्य ठोस", "લક્ષ્ય ઘન"], solidW: ["The solid", "ठोस", "ઘન"], drawW: ["Your drawing", "तुम्हारा चित्र", "તમારું ચિત્ર"],
  sayPredict: ["Count the units of the box round it.", "इसके चारों ओर के डिब्बे की इकाइयाँ गिनो।", "તેની ફરતેના ડબ્બાના એકમ ગણો."],
  sayDraw: ["Use the pen, the stamp and the eraser.", "कलम, ठप्पा और रबर का उपयोग करो।", "પેન, છાપ અને રબરનો ઉપયોગ કરો."],
  sayPick: ["Look at your drawing. Pick an answer.", "अपना चित्र देखो। उत्तर चुनो।", "તમારું ચિત્ર જુઓ. જવાબ પસંદ કરો."],
  mUnits: ["{d}: {n} units", "{d}: {n} इकाई", "{d}: {n} એકમ"],
  mUnit1: ["{d}: 1 unit", "{d}: 1 इकाई", "{d}: 1 એકમ"],
  mOff: ["Not a grid direction. Try {d}.", "यह ग्रिड की दिशा नहीं। {d} आज़माओ।", "આ ગ્રિડની દિશા નથી. {d} અજમાવો."],
  mStamp: ["Cube stamped.", "घन छपा।", "સમઘન છપાયો."],
  mHid: ["Flashing lines are hidden. Erase them.", "चमकती रेखाएँ छिपी हैं। मिटाओ।", "ઝબકતી રેખાઓ છુપી છે. ભૂંસો."],
  mErase: ["Line erased.", "रेखा मिटी।", "રેખા ભૂંસાઈ."], mNone: ["Nothing to erase there.", "वहाँ मिटाने को कुछ नहीं।", "ત્યાં ભૂંસવા કંઈ નથી."],
  mOut: ["Keep inside the grid.", "ग्रिड के अंदर रखो।", "ગ્રિડની અંદર રાખો."], mTip: ["Drag along the dots.", "बिंदुओं के साथ खींचो।", "ટપકાં પર ખેંચો."],
  rPredict: ["Right! {l} long, {d} deep, {h} high.", "सही! {l} लंबा, {d} गहरा, {h} ऊँचा।", "સાચું! {l} લાંબો, {d} ઊંડો, {h} ઊંચો."],
  missPredict: ["Check the {d} count again.", "{d} की गिनती फिर देखो।", "{d} ની ગણતરી ફરી જુઓ."],
  ansPredict: ["Shown: {l} long, {d} deep, {h} high.", "दिखाया: {l} लंबा, {d} गहरा, {h} ऊँचा।", "બતાવ્યું: {l} લાંબો, {d} ઊંડો, {h} ઊંચો."],
  rDraw: ["Every visible edge is right!", "हर दिखने वाली कोर सही है!", "દરેક દેખાતી ધાર સાચી છે!"],
  missShort: ["An edge needs more units. See the dashes.", "किसी कोर में और इकाइयाँ चाहिए। धारियाँ देखो।", "કોઈ ધારમાં વધુ એકમ જોઈએ. લીટીઓ જુઓ."],
  missExtra: ["Erase the purple lines. They do not belong.", "बैंगनी रेखाएँ मिटाओ। वे ग़लत हैं।", "જાંબલી રેખાઓ ભૂંસો. તે ખોટી છે."],
  missHid: ["A hidden line is left. Erase it.", "एक छिपी रेखा बची है। मिटाओ।", "એક છુપી રેખા રહી ગઈ. ભૂંસો."],
  ansDraw: ["Here is the finished drawing.", "यह रहा पूरा चित्र।", "આ રહ્યું પૂરું ચિત્ર."],
  rPick: ["Right! You counted well.", "सही! तुमने ठीक गिना।", "સાચું! તમે બરાબર ગણ્યું."],
  missPick: ["Look at the drawing again.", "चित्र को फिर देखो।", "ચિત્રને ફરી જુઓ."], ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hPr1: ["Which way is height, length, depth? See the key.", "ऊँचाई, लंबाई, गहराई किस ओर है? कुंजी देखो।", "ઊંચાઈ, લંબાઈ, ઊંડાઈ કઈ બાજુ? ચાવી જુઓ."],
  hPr2: ["Count the cubes along one direction at a time.", "एक बार में एक दिशा में घन गिनो।", "એક વારમાં એક દિશામાં સમઘન ગણો."],
  hPr3: ["The box round the solid gives the counts.", "ठोस के चारों ओर का डिब्बा गिनती देता है।", "ઘનની ફરતેનો ડબ્બો ગણતરી આપે છે."],
  hDr1: ["Which line is height, length, depth? See the key.", "कौन-सी रेखा ऊँचाई, लंबाई, गहराई है? कुंजी देखो।", "કઈ રેખા ઊંચાઈ, લંબાઈ, ઊંડાઈ? ચાવી જુઓ."],
  hDr2: ["Count units along one direction at a time.", "एक बार में एक दिशा की इकाइयाँ गिनो।", "એક વારમાં એક દિશાના એકમ ગણો."],
  hDr3: ["Front vertical edges first, then top, then side.", "पहले आगे की खड़ी कोरें, फिर ऊपर, फिर बगल।", "પહેલાં આગળની ઊભી ધાર, પછી ઉપર, પછી બાજુ."],
  hPk1: ["Look at the drawing you made.", "अपना बनाया चित्र देखो।", "તમે દોરેલું ચિત્ર જુઓ."], hPk2: ["Count along one direction.", "एक दिशा में गिनो।", "એક દિશામાં ગણો."],
  w1: ["On isometric paper, upright lines show height.", "समदैर्घ्य कागज़ पर खड़ी रेखाएँ ऊँचाई दिखाती हैं।", "આઇસોમેટ્રિક કાગળ પર ઊભી રેખાઓ ઊંચાઈ બતાવે છે."],
  w2: ["The two slanting families show length and depth.", "दोनों तिरछी रेखाएँ लंबाई और गहराई दिखाती हैं।", "બંને ત્રાંસી રેખાઓ લંબાઈ અને ઊંડાઈ બતાવે છે."],
  w3: ["One unit is the same length in all three directions.", "तीनों दिशाओं में एक इकाई बराबर लंबी होती है।", "ત્રણેય દિશામાં એક એકમ સરખી લંબાઈનો હોય છે."]
});

var S3 = 0.8660254, DKEY = ["dL", "dD", "dH"], DCOL = [C.coral, C.good, C.accent], DINK = [C.coralDark, C.goodDark, C.accentDark];
var UNIT = [[1, 1], [1, -1], [0, -2]], SCRV = [[S3, 0.5], [S3, -0.5], [0, -1]];
var GG = null;   /* the paper on screen: ox, oy, u, M, K (set by drawBoard, read by the pointer code) */
var RR = [
  { steps: ["predict", "draw", "pick"], cells: [[0, 0, 0]], sh: "shCube1", pk: "edges" },
  { steps: ["predict", "draw", "pick"], cells: [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], sh: "shCube2", pk: "len" },
  { steps: ["predict", "draw", "pick"], cells: [[0, 0, 0], [0, 1, 0], [0, 2, 0], [0, 3, 0]], sh: "shRow", pk: "long" },
  { steps: ["predict", "draw", "pick"], cells: [[0, 0, 0], [1, 0, 0], [2, 0, 0], [2, 1, 0]], sh: "shL", pk: "three" },
  { steps: ["predict", "draw", "pick"], cells: [[0, 0, 0], [1, 0, 0], [2, 0, 0], [1, 1, 0]], sh: "shT", pk: "deep" },
  { steps: ["predict", "draw", "pick"], cells: [[0, 0, 0], [1, 0, 0], [1, 1, 0], [1, 1, 1]], sh: "shTw", pk: "flat" }
];

/* ---------------- lattice and segments ---------------- */
function P3(x, y, z) { return [x + y, x - y - 2 * z]; }
function skey(a, b) { if (a[0] > b[0] || (a[0] === b[0] && a[1] > b[1])) { var t = a; a = b; b = t; } return a[0] + "," + a[1] + "|" + b[0] + "," + b[1]; }
function sparse(k) { var p = k.split("|"), a = p[0].split(","), b = p[1].split(","); return [+a[0], +a[1], +b[0], +b[1]]; }
function sdir(s) { return s[2] === s[0] ? 2 : (s[3] - s[1] === 1 ? 0 : 1); }   /* 0 length, 1 depth, 2 height */
function sshift(k, o) { var s = sparse(k); return (s[0] + o[0]) + "," + (s[1] + o[1]) + "|" + (s[2] + o[0]) + "," + (s[3] + o[1]); }
function runsOf(map) {   /* maximal straight runs of unit segments: the "edges" of the drawing */
  var lines = {}, out = [], id;
  Object.keys(map).map(sparse).forEach(function (s) { var d = sdir(s), lid = d === 2 ? "H" + s[0] : d === 0 ? "L" + (s[1] - s[0]) : "D" + (s[1] + s[0]); (lines[lid] = lines[lid] || []).push(s); });
  for (id in lines) {
    var cur = null; lines[id].sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).forEach(function (s) {
      if (cur && cur.to[0] === s[0] && cur.to[1] === s[1]) { cur.to = [s[2], s[3]]; cur.n++; } else { if (cur) out.push(cur); cur = { dir: sdir(s), from: [s[0], s[1]], to: [s[2], s[3]], n: 1 }; }
    }); if (cur) out.push(cur);
  }
  return out;
}
function geoOf(r) {   /* everything about the target solid, worked out once from its cells */
  if (r._g) return r._g;
  var set = {}, mins = [99, 99, 99], maxs = [-99, -99, -99], T = {}, WF = {}, seen = {}, i;
  r.cells.forEach(function (c) { set[c.join(",")] = 1; for (i = 0; i < 3; i++) { mins[i] = Math.min(mins[i], c[i]); maxs[i] = Math.max(maxs[i], c[i]); } });
  function has(x, y, z) { return !!set[x + "," + y + "," + z]; }
  function hidden(p) {   /* does the ray from p towards the viewer (+1, -1, +1) pass through a cube? exact: test the middle of every stretch between lattice planes */
    var ts = [0], a, n, t, j, d;
    for (a = 0; a < 3; a++) { d = a === 1 ? -1 : 1; for (n = -20; n <= 20; n++) { t = (n - p[a]) / d; if (t > 1e-9 && t < 14) ts.push(t); } }
    ts.sort(function (x, y) { return x - y; });
    for (j = 0; j < ts.length - 1; j++) { if (ts[j + 1] - ts[j] < 1e-9) continue; t = (ts[j] + ts[j + 1]) / 2; if (has(Math.floor(p[0] + t), Math.floor(p[1] - t), Math.floor(p[2] + t))) return true; }
    return false;
  }
  r.cells.forEach(function (c) {
    var a, ob, od;
    for (a = 0; a < 3; a++) {
      var b = (a + 1) % 3, d = (a + 2) % 3;
      for (ob = 0; ob < 2; ob++) for (od = 0; od < 2; od++) {
        var s = [c[0], c[1], c[2]]; s[b] += ob; s[d] += od;
        var ek = a + ":" + s.join(","); if (seen[ek]) continue; seen[ek] = 1;
        var e = [s[0], s[1], s[2]]; e[a] += 1;
        var key = skey(P3(s[0], s[1], s[2]), P3(e[0], e[1], e[2])); WF[key] = a;
        var h = [[0, 0], [0, 0]], q, db, dd;
        for (db = -1; db <= 0; db++) for (dd = -1; dd <= 0; dd++) { q = [s[0], s[1], s[2]]; q[b] += db; q[d] += dd; h[db + 1][dd + 1] = has(q[0], q[1], q[2]) ? 1 : 0; }
        var cnt = h[0][0] + h[0][1] + h[1][0] + h[1][1], diag = (h[0][0] && h[1][1] && !h[0][1] && !h[1][0]) || (h[0][1] && h[1][0] && !h[0][0] && !h[1][1]);
        if (cnt === 1 || cnt === 3 || (cnt === 2 && diag)) { var mid = [s[0], s[1], s[2]]; mid[a] += 0.5; if (!hidden(mid)) T[key] = a; }
      }
    }
  });
  var m0 = 99, mM = -99, k0 = 99, kM = -99;
  r.cells.forEach(function (c) { var dx, dy, dz; for (dx = 0; dx < 2; dx++) for (dy = 0; dy < 2; dy++) for (dz = 0; dz < 2; dz++) { var p = P3(c[0] + dx, c[1] + dy, c[2] + dz); m0 = Math.min(m0, p[0]); mM = Math.max(mM, p[0]); k0 = Math.min(k0, p[1]); kM = Math.max(kM, p[1]); } });
  r._g = { T: T, WF: WF, set: set, has: has, dims: [maxs[0] - mins[0] + 1, maxs[1] - mins[1] + 1, maxs[2] - mins[2] + 1], bb: { m0: m0, mM: mM, k0: k0, kM: kM }, runs: runsOf(T),
    cells: r.cells.slice().sort(function (a, b) { return (a[0] - a[1] + a[2]) - (b[0] - b[1] + b[2]); }) };
  return r._g;
}
function bestOff(D, Tm) {   /* the shift that lays the target on the child's drawing with the most lines in common */
  var dk = Object.keys(D).map(sparse), tk = Object.keys(Tm).map(sparse), cnt = {}, best = null, bn = 0, i, j, o, key;
  for (i = 0; i < dk.length; i++) for (j = 0; j < tk.length; j++) {
    if (sdir(dk[i]) !== sdir(tk[j])) continue; o = [dk[i][0] - tk[j][0], dk[i][1] - tk[j][1]]; key = o[0] + "," + o[1];
    cnt[key] = (cnt[key] || 0) + 1; if (cnt[key] > bn) { bn = cnt[key]; best = o; }
  }
  return best;
}
function cmpDraw(r, w) {   /* the drawing against the target: extra lines, missing lines, and which extra lines are hidden/interior ones */
  var g = geoOf(r), D = w.segs, off = bestOff(D, g.T) || [0, 0], sh = {}, shw = {}, extra = [], missing = [], hid = {}, k;
  for (k in g.T) sh[sshift(k, off)] = 1;
  for (k in g.WF) shw[sshift(k, off)] = 1;
  for (k in D) if (!sh[k]) { extra.push(k); if (shw[k]) hid[k] = 1; }
  for (k in sh) if (!D[k]) missing.push(k);
  return { off: off, extra: extra, missing: missing, hid: hid, ok: !extra.length && !missing.length };
}
function gxy(m, k) { return [GG.ox + m * S3 * GG.u, GG.oy + k * 0.5 * GG.u]; }
function placed(r) {   /* the finished drawing, centred on the paper */
  var g = geoOf(r), bb = g.bb, M = GG ? GG.M : 11, K = GG ? GG.K : 12, sm = Math.floor((M - (bb.mM - bb.m0)) / 2) - bb.m0, sk = Math.floor((K - (bb.kM - bb.k0)) / 2) - bb.k0, o = {}, k;
  if (Math.abs(sm + sk) % 2) sk += 1;
  for (k in g.T) o[sshift(k, [sm, sk])] = 1;
  return o;
}
function unitsBy(w) { var n = [0, 0, 0], k; for (k in w.segs) n[sdir(sparse(k))]++; return n; }
function pickSpec(r) {
  var g = geoOf(r), k = r.pk, mx = 0, md = 0, i;
  g.runs.forEach(function (u) { if (u.n > mx) { mx = u.n; md = u.dir; } });
  if (k === "edges") return { q: "pEdges", opts: ["6", String(g.runs.length), "12"], ans: String(g.runs.length) };
  if (k === "len") return { q: "pEdgeLen", opts: ["4", "1", String(mx)], ans: String(mx) };
  if (k === "long") return { q: "pLong", opts: [tr("dH"), tr("dL"), tr("dD")], ans: tr(DKEY[md]) };
  if (k === "three") { for (i = 0; i < 3; i++) if (g.dims[i] === 3) break; return { q: "pThree", opts: [tr("dH"), tr("dD"), tr("dL")], ans: tr(DKEY[i]) }; }
  if (k === "deep") return { q: "pDeep", opts: ["3", String(g.dims[1]), "1"], ans: String(g.dims[1]) };
  return { q: "pFlat", opts: [tr("oRise"), tr("oFlat")], ans: g.dims[2] > 1 ? tr("oRise") : tr("oFlat") };
}

/* ---------------- editing the drawing ---------------- */
function pushHist(w) { w.hist.push(Object.keys(w.segs)); if (w.hist.length > 40) w.hist.shift(); w.snapped = true; }
function undo() { var w = S.w, ks; if (!w.hist.length) return; ks = w.hist.pop(); w.segs = {}; ks.forEach(function (k) { w.segs[k] = 1; }); w.cmp = false; w.cur = null; w.snapped = false; sfx.tick(); }
function nearDot(x, y) {
  var G = GG, m0 = Math.round((x - G.ox) / (S3 * G.u)), k0 = Math.round((y - G.oy) / (0.5 * G.u)), best = null, bd = 1e9, m, k, p, d;
  for (m = m0 - 1; m <= m0 + 1; m++) for (k = k0 - 1; k <= k0 + 1; k++) {
    if (m < 0 || m > G.M || k < 0 || k > G.K || ((m + k) % 2)) continue;
    p = gxy(m, k); d = Math.hypot(p[0] - x, p[1] - y); if (d < bd) { bd = d; best = { m: m, k: k, d: d }; }
  }
  return best;
}
function penTo(w, q) {   /* walk the pen from its dot to q along ONE of the three directions, a unit at a time; false if q is off all three */
  var c = w.cur, dm = q.m - c[0], dk = q.k - c[1], dir, n, st, i, a, b;
  if (dm === 0) { dir = 2; n = Math.abs(dk) / 2; st = [0, dk > 0 ? 2 : -2]; }
  else if (dk === dm) { dir = 0; n = Math.abs(dm); st = dm > 0 ? [1, 1] : [-1, -1]; }
  else if (dk === -dm) { dir = 1; n = Math.abs(dm); st = dm > 0 ? [1, -1] : [-1, 1]; }
  else return false;
  if (!w.snapped) pushHist(w);
  for (i = 0; i < n; i++) { a = [c[0] + st[0] * i, c[1] + st[1] * i]; b = [a[0] + st[0], a[1] + st[1]]; w.segs[skey(a, b)] = 1; }
  w.cur = [q.m, q.k]; w.stroke = { d: dir, n: (w.stroke && w.stroke.d === dir ? w.stroke.n : 0) + n }; w.cmp = false; sfx.tick();
  say(tr(w.stroke.n === 1 ? "mUnit1" : "mUnits", { d: tr(DKEY[dir]), n: w.stroke.n }), "info");
  return true;
}
function refuseDir(w, q) {   /* the edge is off all three directions: say which direction is nearest and show one unit of it */
  var c = w.cur, vx = (q.m - c[0]) * S3, vy = (q.k - c[1]) * 0.5, a = Math.atan2(vy, vx) / D2R, d, sg, dl, dd, dh;
  if (now() - (w.off ? w.off.at : 0) < 700) return;
  while (a > 90) a -= 180; while (a <= -90) a += 180;
  dl = Math.abs(a - 30); dd = Math.abs(a + 30); dh = Math.min(Math.abs(a - 90), Math.abs(a + 90));
  d = dl <= dd && dl <= dh ? 0 : dd <= dh ? 1 : 2; sg = vx * SCRV[d][0] + vy * SCRV[d][1] >= 0 ? 1 : -1;
  w.off = { d: d, at: now(), from: c.slice(), to: [c[0] + sg * UNIT[d][0], c[1] + sg * UNIT[d][1]] };
  softMiss(tr("mOff", { d: tr(DKEY[d]) })); later(2600, invalidate);
}
function stampSegs(m, k) {   /* a cube: the hexagon and all six spokes (three are hidden behind the nearest corner) */
  var V = [[m, k - 2], [m + 1, k - 1], [m + 1, k + 1], [m, k + 2], [m - 1, k + 1], [m - 1, k - 1]], out = [], i;
  for (i = 0; i < 6; i++) { out.push(skey(V[i], V[(i + 1) % 6])); out.push(skey([m, k], V[i])); }
  return out;
}
function stampAt(x, y) {
  var w = S.w, q = nearDot(x, y), ss, add = 0, cd;
  if (!q || q.d > 0.7 * GG.u) return;
  if (q.m < 1 || q.m > GG.M - 1 || q.k < 2 || q.k > GG.K - 2) { softMiss(tr("mOut")); return; }
  ss = stampSegs(q.m, q.k); ss.forEach(function (k) { if (!w.segs[k]) add++; });
  if (!add) return;
  pushHist(w); w.snapped = false; ss.forEach(function (k) { w.segs[k] = 1; }); w.cmp = false; sfx.pop();
  cd = cmpDraw(roundOf(), w); say(Object.keys(cd.hid).length ? tr("mHid") : tr("mStamp"), "info");
}
function distSeg(p, a, b) { var v = subP(b, a), t = clampN(dotP(subP(p, a), v) / dotP(v, v), 0, 1); return dist(p, addP(a, mulP(v, t))); }
function eraseAt(w, x, y) {
  var best = null, bd = 0.42 * GG.u, k, s, d;
  for (k in w.segs) { s = sparse(k); d = distSeg([x, y], gxy(s[0], s[1]), gxy(s[2], s[3])); if (d < bd) { bd = d; best = k; } }
  if (!best) return false;
  if (!w.snapped) pushHist(w);
  delete w.segs[best]; w.cmp = false; sfx.tick(); say(tr("mErase"), "info"); return true;
}
function pDigit(d) { var w = S.w; w.f[w.sel] = d; if (w.sel < 2) w.sel++; sfx.tick(); }
function pDel() { var w = S.w; if (w.f[w.sel] == null && w.sel > 0) w.sel--; w.f[w.sel] = null; sfx.tick(); }

/* ---------------- drawing helpers ---------------- */
function figMap(bb, px, py, pw, ph, uuMax) {   /* maps lattice (m, k) into a box, centred, at the biggest unit that fits */
  var dm = Math.max(1, bb.mM - bb.m0), dk = Math.max(1, bb.kM - bb.k0), uu = Math.min(uuMax, pw / (S3 * dm), ph / (0.5 * dk));
  var ox = px + (pw - S3 * dm * uu) / 2 - bb.m0 * S3 * uu, oy = py + (ph - 0.5 * dk * uu) / 2 - bb.k0 * 0.5 * uu;
  return { uu: uu, f: function (m, k) { return [ox + m * S3 * uu, oy + k * 0.5 * uu]; } };
}
function segLine(g, F, key, col, wd, dash) {
  var s = sparse(key), a = F(s[0], s[1]), b = F(s[2], s[3]);
  return el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: col, "stroke-width": wd, "stroke-linecap": "round", "stroke-dasharray": dash || null }, g);
}
function solidDraw(g, r, F) {   /* the solid, shaded: top light, right mid, left darker; far cubes first */
  var G = geoOf(r), has = G.has;
  G.cells.forEach(function (c) {
    var x = c[0], y = c[1], z = c[2], faces = [];
    if (!has(x, y, z + 1)) faces.push([[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1], "#DCE9F7"]);
    if (!has(x + 1, y, z)) faces.push([[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1], "#7FA3CC"]);
    if (!has(x, y - 1, z)) faces.push([[x, y, z], [x + 1, y, z], [x + 1, y, z + 1], [x, y, z + 1], "#A9C4E3"]);
    faces.forEach(function (f) {
      var pts = [0, 1, 2, 3].map(function (i) { var p = P3(f[i][0], f[i][1], f[i][2]); return F(p[0], p[1]); });
      el("path", { d: pathOf(pts), fill: f[4], stroke: C.accentDark, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
    });
  });
}
function axisKey(g, ox, oy, AL, hl) {   /* three coloured arrows from one point: length, depth, height */
  var tips = [[ox + S3 * AL, oy + 0.5 * AL], [ox + S3 * AL, oy - 0.5 * AL], [ox, oy - AL]], i, a, l, n;
  for (i = 0; i < 3; i++) {
    if (hl === i) gline(g, [ox, oy], tips[i], C.purple, 22).setAttribute("opacity", 0.35);
    gline(g, [ox, oy], tips[i], DCOL[i], 9);
    a = [tips[i][0] - ox, tips[i][1] - oy]; l = Math.hypot(a[0], a[1]); a = [a[0] / l, a[1] / l]; n = [-a[1], a[0]];
    el("path", { d: pathOf([[tips[i][0] + a[0] * 14, tips[i][1] + a[1] * 14], [tips[i][0] - a[0] * 10 + n[0] * 11, tips[i][1] - a[1] * 10 + n[1] * 11], [tips[i][0] - a[0] * 10 - n[0] * 11, tips[i][1] - a[1] * 10 - n[1] * 11]]), fill: DCOL[i] }, g);
  }
  el("circle", { cx: ox, cy: oy, r: 8, fill: C.ink }, g);
  txt(g, tr("dL"), tips[0][0] + 20, tips[0][1] + 18, { size: "micro", fill: DINK[0] });
  txt(g, tr("dD"), tips[1][0] + 20, tips[1][1] + 6, { size: "micro", fill: DINK[1] });
  txt(g, tr("dH"), tips[2][0], tips[2][1] - 26, { size: "micro", anchor: "middle", fill: DINK[2] });
}
function penIcon(g, cx, cy, col) { gline(g, [cx - 14, cy + 14], [cx + 12, cy - 12], col, 9); el("circle", { cx: cx - 15, cy: cy + 15, r: 5, fill: col }, g); }
function cubeIcon(g, cx, cy, col) {
  var V = [[0, -18], [16, -9], [16, 9], [0, 18], [-16, 9], [-16, -9]].map(function (p) { return [cx + p[0], cy + p[1]]; });
  el("path", { d: pathOf(V), fill: "none", stroke: col, "stroke-width": 4, "stroke-linejoin": "round" }, g);
  gline(g, [cx, cy], V[3], col, 4); gline(g, [cx, cy], V[5], col, 4); gline(g, [cx, cy], V[1], col, 4);
}
function eraseIcon(g, cx, cy, col) {
  var e = grp(g, { transform: "rotate(-30 " + cx + " " + cy + ")" });
  el("rect", { x: cx - 19, y: cy - 11, width: 38, height: 22, rx: 6, fill: "none", stroke: col, "stroke-width": 4 }, e);
  el("line", { x1: cx - 3, y1: cy - 11, x2: cx - 3, y2: cy + 11, stroke: col, "stroke-width": 4 }, e);
}
function unitChips(g, x, y, w) {
  var n = unitsBy(w), i, cx;
  txt(g, tr("uDrawn"), x, y - 12, { size: "micro", weight: REG, fill: C.inkSoft });
  for (i = 0; i < 3; i++) {
    cx = x + i * 118;
    el("rect", { x: cx, y: y, width: 106, height: 48, rx: 24, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    el("circle", { cx: cx + 28, cy: y + 24, r: 11, fill: DCOL[i] }, g);
    txt(g, String(n[i]), cx + 72, y + 35, { size: "label", anchor: "middle", fill: C.ink });
  }
}
function bbOfSegs(map) {
  var b = { m0: 999, mM: -999, k0: 999, kM: -999 }, k, s;
  for (k in map) { s = sparse(k); b.m0 = Math.min(b.m0, s[0], s[2]); b.mM = Math.max(b.mM, s[0], s[2]); b.k0 = Math.min(b.k0, s[1], s[3]); b.kM = Math.max(b.kM, s[1], s[3]); }
  return b.m0 > b.mM ? { m0: 0, mM: 1, k0: 0, kM: 2 } : b;
}

/* ---------------- the three boards ---------------- */
function drawPredict(g, bw, bh, r, w) {
  var G = geoOf(r), PW = 420, PH = bh - 76, keyH = 168, F, i, fx = 500, fw = 380, fy, kx = 930, ky = 56, d, kid;
  el("rect", { x: 44, y: 48, width: PW, height: PH, rx: 20, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, tr("tgt"), 64, 84, { size: "micro", weight: REG, fill: C.inkSoft });
  F = figMap(G.bb, 64, 100, PW - 40, PH - 52 - keyH, 90); solidDraw(g, r, F.f);
  axisKey(g, 44 + 90, 48 + PH - 62, 46, -1);
  for (i = 0; i < 3; i++) {
    fy = ky + i * 118;
    var b = bbtn(g, "f" + i, tr(DKEY[i]), fx, fy, fw, 104, null, (function (j) { return function () { w.sel = j; sfx.tick(); }; })(i), { kind: "ghost", selected: w.sel === i && !S.closed, disabled: S.closed, dim: false, size: "label" });
    el("circle", { cx: fx + 36, cy: fy + 52, r: 14, fill: DCOL[i] }, b);
    txt(b, tr(DKEY[i]), fx + 66, fy + 52 + T.label * 0.35, { size: "label", fill: DINK[i], maxw: 190, sizes: ["label", "micro"] });
    if (w.f[i] != null) txt(b, String(w.f[i]), fx + fw - 62, fy + 52 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink });
    else el("line", { x1: fx + fw - 90, x2: fx + fw - 34, y1: fy + 70, y2: fy + 70, stroke: C.hair, "stroke-width": 6, "stroke-linecap": "round" }, b);
  }
  for (i = 0; i < 10; i++) {
    d = (i + 1) % 10; kid = i;
    bbtn(g, "k" + d, String(d), kx + (i % 4) * 112, ky + Math.floor(i / 4) * 112, 104, 104, String(d), (function (dd) { return function () { pDigit(dd); }; })(d), { kind: "ghost", size: "xl", disabled: S.closed, dim: false });
  }
  var dl = bbtn(g, "kdel", "delete", kx + 2 * 112, ky + 2 * 112, 104, 104, null, pDel, { kind: "ghost", disabled: S.closed || (w.f[w.sel] == null && w.sel === 0), dim: false });
  var cx = kx + 2 * 112 + 52, cy = ky + 2 * 112 + 52;
  el("path", { d: "M" + (cx + 26) + " " + (cy - 18) + " h-34 l-24 18 l24 18 h34 z", fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linejoin": "round" }, dl);
  el("path", { d: "M" + (cx - 2) + " " + (cy - 8) + " l16 16 M" + (cx + 14) + " " + (cy - 8) + " l-16 16", stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round" }, dl);
}
function drawBoard(g, bw, bh, r, w) {
  var G = geoOf(r), LW = 290, px = bw - 40 - 360, gx0 = 44 + LW + 16, gw = px - 16 - gx0, gy0 = 48, gh = bh - 48 - 28, m, k, p, s, cd, hl = -1, i;
  var u = clampN(Math.floor(Math.min(gw / (S3 * 11.5), gh / 7.5)), 50, 78), M = Math.floor((gw - 60) / (S3 * u)), K = Math.floor((gh - 60) / (0.5 * u)), dts = "";
  GG = { ox: gx0 + (gw - M * S3 * u) / 2, oy: gy0 + (gh - K * 0.5 * u) / 2, u: u, M: M, K: K };
  paperSheet(g, gx0, gy0, gw, gh);
  for (m = 0; m <= M; m++) for (k = 0; k <= K; k++) if (!((m + k) % 2)) { p = gxy(m, k); dts += "M" + p[0].toFixed(1) + " " + p[1].toFixed(1) + "h0.01"; }
  el("path", { d: dts, stroke: "#9AA7B8", "stroke-width": 6, "stroke-linecap": "round", fill: "none", "pointer-events": "none" }, g);
  cd = cmpDraw(r, w);
  if (w.off && now() - w.off.at < 2500) hl = w.off.d;
  /* purple marks on what does not match (after a Check that missed), then the flashing hidden lines under the drawing */
  if (w.cmp && !S.closed) {
    cd.extra.forEach(function (key) { segLine(g, gxy, key, C.purple, 22).setAttribute("opacity", 0.4); });
    cd.missing.forEach(function (key) { segLine(g, gxy, key, C.purple, 8, "12 14"); });
  }
  var seen = w.hidSeen || (w.hidSeen = {}), fresh = false, hk = Object.keys(cd.hid);
  hk.forEach(function (key) { if (!seen[key]) { seen[key] = 1; fresh = true; } });
  Object.keys(seen).forEach(function (key) { if (!cd.hid[key]) delete seen[key]; });
  if (fresh) w.flashAt = now();
  if (!S.closed) hk.forEach(function (key) {
    var ln = segLine(g, gxy, key, C.warm, 22), a = anim(w.flashAt, 3600);
    if (a) { ln.setAttribute("class", "np-halo"); ln.setAttribute("style", a); } else ln.setAttribute("opacity", 0.5);
  });
  Object.keys(w.segs).forEach(function (key) { segLine(g, gxy, key, DCOL[sdir(sparse(key))], 8); });
  if (w.off && now() - w.off.at < 2500) {
    var a0 = gxy(w.off.from[0], w.off.from[1]), a1 = gxy(w.off.to[0], w.off.to[1]);
    gline(g, a0, a1, C.purple, 8, "10 12");
  }
  if (w.cur) {
    var cp = gxy(w.cur[0], w.cur[1]);
    el("circle", { cx: cp[0], cy: cp[1], r: 18, fill: "none", stroke: C.purple, "stroke-width": 5 }, g);
    if (w.stroke && w.stroke.n) chip(g, clampN(cp[0] + 20, gx0 + 130, gx0 + gw - 130), clampN(cp[1] - 50, gy0 + 36, gy0 + gh - 36), tr(DKEY[w.stroke.d]) + " " + w.stroke.n, { size: "micro", stroke: DCOL[w.stroke.d] });
  }
  /* left column: the target solid, then the axis key */
  var TH = Math.round((bh - 76 - 12) * 0.52), KY = 48 + TH + 12, KH = bh - 28 - KY, F;
  el("rect", { x: 44, y: 48, width: LW, height: TH, rx: 20, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, tr("tgt"), 62, 84, { size: "micro", weight: REG, fill: C.inkSoft });
  F = figMap(G.bb, 62, 98, LW - 36, TH - 64, 46); solidDraw(g, r, F.f);
  if (w.cmp && !S.closed) {
    var back = [-cd.off[0], -cd.off[1]];
    cd.extra.forEach(function (key) { var kk = sshift(key, back), q = sparse(kk), a = F.f(q[0], q[1]), b = F.f(q[2], q[3]); if (a[0] > 52 && b[0] > 52 && a[0] < 44 + LW - 8 && b[0] < 44 + LW - 8 && a[1] > 90 && b[1] > 90 && a[1] < 48 + TH - 6 && b[1] < 48 + TH - 6) segLine(g, F.f, kk, C.purple, 6, "8 8"); });
    cd.missing.forEach(function (key) { segLine(g, F.f, sshift(key, back), C.purple, 9); });
  }
  el("rect", { x: 44, y: KY, width: LW, height: KH, rx: 20, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  var AL = Math.min(70, KH * 0.36);
  axisKey(g, 44 + 84, KY + KH * 0.64, AL, hl);
  /* right panel: tools */
  var tools = [["pen", "bPen", penIcon, 0, 0], ["stamp", "bStamp", cubeIcon, 1, 0], ["erase", "bErase", eraseIcon, 0, 1]];
  tools.forEach(function (t) {
    mkIconBtn(g, t[0], t[0], px + t[3] * 185, 48 + t[4] * 114, 175, 104, t[2], tr(t[1]), function () { w.mode = t[0]; w.cur = null; sfx.tick(); }, { kind: w.mode === t[0] ? "primary" : "ghost", size: "label", disabled: S.closed, dim: false });
  });
  bbtn(g, "undo", "Undo", px + 185, 48 + 114, 175, 104, tr("undo"), undo, { kind: "ghost", size: "label", disabled: S.closed || !w.hist.length });
  bbtn(g, "reset", "Reset", px, 48 + 2 * 114, 360, 104, tr("reset"), function () { if (Object.keys(w.segs).length) pushHist(w); w.snapped = false; w.segs = {}; w.cmp = false; w.cur = null; sfx.tick(); }, { kind: "ghost", size: "label", disabled: S.closed || !Object.keys(w.segs).length });
  unitChips(g, px, 48 + 3 * 114 + 40, w);
}
function drawPick(g, bw, bh, r, w) {
  var G = geoOf(r), pw = Math.floor((bw - 88 - 16) / 2), ph = bh - 76, x2 = 44 + pw + 16, F1, F2, uu, b2 = bbOfSegs(w.segs), k;
  [44, x2].forEach(function (x, i) {
    el("rect", { x: x, y: 48, width: pw, height: ph, rx: 20, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    txt(g, tr(i ? "drawW" : "solidW"), x + 20, 84, { size: "micro", weight: REG, fill: C.inkSoft });
  });
  F1 = figMap(G.bb, 64, 104, pw - 40, ph - 80, 90); F2 = figMap(b2, x2 + 20, 104, pw - 40, ph - 80, 90); uu = Math.min(F1.uu, F2.uu);
  F1 = figMap(G.bb, 64, 104, pw - 40, ph - 80, uu); F2 = figMap(b2, x2 + 20, 104, pw - 40, ph - 80, uu);
  solidDraw(g, r, F1.f);
  for (k in w.segs) segLine(g, F2.f, k, DCOL[sdir(sparse(k))], 9);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function () { return { f: [null, null, null], sel: 0, mode: "pen", segs: {}, hist: [], cur: null, stroke: null, snapped: false, cmp: false, off: null, hidSeen: {}, flashAt: 0 }; },
  pts: function (id) { return id === "predict" ? [30, 15] : id === "draw" ? [60, 30] : [40, 20]; },
  task: function (r, id) {
    if (id === "predict") return tr("tPredict", { s: tr(r.sh) });
    if (id === "draw") return tr("tDraw", { s: tr(r.sh) });
    return tr(pickSpec(r).q);
  },
  say: function (r, id) { return id === "predict" ? tr("sayPredict") : id === "draw" ? tr("sayDraw") : tr("sayPick"); },
  ready: function (r, id, w) { return id === "predict" ? w.f[0] != null && w.f[1] != null && w.f[2] != null : id === "draw" ? Object.keys(w.segs).length > 0 : true; },
  judge: function (r, id, w) {
    var d, i, c;
    if (id === "predict") { d = geoOf(r).dims; for (i = 0; i < 3; i++) if (w.f[i] !== d[i]) return { i: i }; return null; }
    if (id === "draw") {
      c = cmpDraw(r, w); if (c.ok) return null; w.cmp = true;
      return { kind: c.missing.length ? "short" : Object.keys(c.hid).length === c.extra.length ? "hid" : "extra" };
    }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "predict") w.f = geoOf(r).dims.slice();
    if (id === "draw") { w.segs = placed(r); w.cmp = false; w.cur = null; w.hist = []; w.hidSeen = {}; }
  },
  pick: function (r) { var p = pickSpec(r); return { opts: p.opts, ans: p.ans }; },
  truth: function (r) { return pickSpec(r).ans; },
  msg: function (r, id, kind, j) {
    var d = geoOf(r).dims, o = { l: d[0], d: d[1], h: d[2] };
    if (id === "predict") return kind === "right" ? tr("rPredict", o) : kind === "ans" ? tr("ansPredict", o) : tr("missPredict", { d: tr(DKEY[j ? j.i : 0]) });
    if (id === "draw") return kind === "right" ? tr("rDraw") : kind === "ans" ? tr("ansDraw") : tr(j && j.kind === "short" ? "missShort" : j && j.kind === "hid" ? "missHid" : "missExtra");
    return kind === "right" ? tr("rPick") : kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id) {
    if (id === "predict") return [tr("hPr1"), tr("hPr2"), tr("hPr3")];
    if (id === "draw") return [tr("hDr1"), tr("hDr2"), tr("hDr3")];
    return [tr("hPk1"), tr("hPk2")];
  },
  working: function () { return [tr("w1"), tr("w2"), tr("w3")]; },
  snap: function (r, w, id) { var n = unitsBy(w); return { predicted: w.f.slice(), unitsDrawn: { length: n[0], depth: n[1], height: n[2] }, tool: w.mode, linesDrawn: Object.keys(w.segs).length }; },
  solve: function (r, id, w) {
    if (id === "predict") this.reveal(r, id, w);
    if (id === "draw") { this.reveal(r, id, w); }
  },
  wrong: function (r, id, w) {
    var ks;
    if (id === "predict") { w.f = geoOf(r).dims.slice(); w.f[0] = w.f[0] === 1 ? 2 : 1; }
    if (id === "draw") { w.segs = placed(r); ks = Object.keys(w.segs); delete w.segs[ks[ks.length - 1]]; }
  },
  introArt: function (g, x, y, w, h) {
    var F = figMap({ m0: 0, mM: 2, k0: -2, kM: 2 }, x + 40, y + 20, w - 80, h - 40, 120), V = [[1, -2], [2, -1], [2, 1], [1, 2], [0, 1], [0, -1]].map(function (p) { return F.f(p[0], p[1]); });
    el("path", { d: pathOf(V), fill: "#DCE9F7", stroke: C.accentDark, "stroke-width": 6, "stroke-linejoin": "round" }, g);
    [V[3], V[5], V[1]].forEach(function (q) { gline(g, F.f(1, 0), q, C.accentDark, 6); });
  },
  geo: function () { return GG ? { ox: GG.ox, oy: GG.oy, u: GG.u, M: GG.M, K: GG.K, mode: S.w.mode, T: geoOf(roundOf()).T } : null; },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, q;
    if (stepId() !== "draw" || !GG || S.closed) return;
    if (w.mode === "pen") {
      if (kind === "down") { q = nearDot(x, y); w.cur = q && q.d < 0.6 * GG.u ? [q.m, q.k] : null; w.stroke = null; w.snapped = false; }
      else if (kind === "move") {
        q = nearDot(x, y); if (!q || q.d > 0.42 * GG.u) return;
        if (!w.cur) { if (q.d < 0.3 * GG.u) { w.cur = [q.m, q.k]; w.snapped = false; } return; }
        if (q.m === w.cur[0] && q.k === w.cur[1]) return;
        if (!penTo(w, q)) refuseDir(w, q);
      } else if (kind === "up" || kind === "cancel") {
        if (kind === "up" && !moved) say(tr("mTip"), "info");
        w.cur = null; w.snapped = false;
      }
    } else if (w.mode === "erase") {
      if (kind === "down") { w.snapped = false; w.erased = eraseAt(w, x, y); }
      else if (kind === "move") { if (eraseAt(w, x, y)) w.erased = true; }
      else if (kind === "up") { if (!w.erased && !moved) softMiss(tr("mNone")); w.snapped = false; w.erased = false; }
      else { w.snapped = false; }
    } else if (kind === "up" && !moved && name === "") stampAt(x, y);
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId();
    if (id === "predict") drawPredict(g, bw, bh, r, w); else if (id === "draw") drawBoard(g, bw, bh, r, w); else drawPick(g, bw, bh, r, w);
  },
  pillKeys: { sayPredict: 0, sayDraw: 0, sayPick: 0, mUnits: { d: "Length", n: 4 }, mUnit1: { d: "Length" }, mOff: { d: "Height" }, mStamp: 0, mHid: 0, mErase: 0, mNone: 0, mOut: 0, mTip: 0, rPredict: { l: 3, d: 2, h: 1 }, missPredict: { d: "Height" }, ansPredict: { l: 3, d: 2, h: 1 },
    rDraw: 0, missShort: 0, missExtra: 0, missHid: 0, ansDraw: 0, rPick: 0, missPick: 0, ansPick: 0, hPr1: 0, hPr2: 0, hPr3: 0, hDr1: 0, hDr2: 0, hDr3: 0, hPk1: 0, hPk2: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "isometric_grid_builder" });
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
