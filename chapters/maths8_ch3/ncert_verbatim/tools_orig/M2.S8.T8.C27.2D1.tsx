// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch7_viral_newtools/class8_ch3_roman_numeral_builder.html ("Roman Numeral Builder", M2.S8.T8.C27.2D1; the HTML's own id was class8_ch3_roman_numeral_builder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S8.T8.C27.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Roman Numeral Builder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Roman Numeral Builder"></svg>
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
/* Roman Numeral Builder · M2.S8.T8.C27.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 3 A Story of Numbers.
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
var TOOL_ID = "M2.S8.T8.C27.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch3:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Roman Numeral Builder
// KEY: roman_numeral_builder
// PICS: hero_roman

/* NCERT Ganita Prakash Grade 8 ch 3 "A Story of Numbers": Roman numerals group a number into landmark numbers, largest first.
   Learning object: BUILDING a numeral from the seven tiles I V X L C D M, watching the running total, using a subtractive pair
   (IV IX XL XC CD CM) where four of a tile would be needed, reading a numeral back, adding by regrouping, comparing two numerals. */
Object.assign(STR, {
  title: ["Roman Numeral Builder", "रोमन अंक बनाओ", "રોમન અંક બનાવો"],
  blurb: ["Split the number. Build it from Roman tiles.", "संख्या को तोड़ो। रोमन टाइलों से बनाओ।", "સંખ્યાને તોડો. રોમન ટાઇલથી બનાવો."],
  finishTitle: ["Numbers built from Roman tiles", "रोमन टाइलों से बनी संख्याएँ", "રોમન ટાઇલથી બનેલી સંખ્યાઓ"],
  tTarget: ["Target", "लक्ष्य", "લક્ષ્ય"], tTotal: ["Total", "कुल", "કુલ"], tClear: ["Clear", "मिटाओ", "ભૂંસો"],
  tDrop: ["Tap or drag tiles here", "टाइल यहाँ दबाओ या खींचो", "ટાઇલ અહીં દબાવો કે ખેંચો"],
  tReadSoFar: ["Read so far", "अब तक पढ़ा", "અત્યાર સુધી વાંચ્યું"], tJoined: ["Joined row", "जुड़ी पंक्ति", "જોડેલી હરોળ"],
  pTh: ["Thousands", "हज़ार", "હજાર"], pH: ["Hundreds", "सैकड़े", "સેંકડા"], pT: ["Tens", "दहाई", "દશક"], pO: ["Ones", "इकाई", "એકમ"],
  nTiles: ["{s} tiles", "{s} टाइलें", "{s} ટાઇલ"], fTO: ["{t} tens + {o} ones", "{t} दहाई + {o} इकाई", "{t} દશક + {o} એકમ"],
  tSplit: ["Split {n} into thousands, hundreds, tens and ones.", "{n} को हज़ार, सैकड़े, दहाई और इकाई में तोड़ो।", "{n} ને હજાર, સેંકડા, દશક અને એકમમાં તોડો."],
  tBuild: ["Build {n} with Roman tiles.", "{n} को रोमन टाइलों से बनाओ।", "{n} ને રોમન ટાઇલથી બનાવો."],
  tBuildNum: ["Build {s} from tiles.", "{s} को टाइलों से बनाओ।", "{s} ને ટાઇલથી બનાવો."],
  tAddBuild: ["Regroup into one numeral for {n}.", "{n} के लिए दोबारा समूह बनाकर एक रोमन अंक बनाओ।", "{n} માટે ફરી જૂથ બનાવીને એક રોમન અંક બનાવો."],
  tRead: ["Read {s} back. Enter the number.", "{s} को पढ़ो। संख्या भरो।", "{s} વાંચો. સંખ્યા ભરો."],
  tCount: ["Join both rows. Count each tile.", "दोनों पंक्तियाँ जोड़ो। हर टाइल गिनो।", "બંને હરોળ જોડો. દરેક ટાઇલ ગણો."],
  pq2: ["How do we write 99?", "99 कैसे लिखते हैं?", "99 કેવી રીતે લખાય?"],
  pq3: ["How many X tiles does 302 need?", "302 में कितनी X टाइलें लगेंगी?", "302 માં કેટલી X ટાઇલ જોઈએ?"],
  pq4: ["Which tiles make the 60 in it?", "इसमें 60 किन टाइलों से बना है?", "તેમાં 60 કઈ ટાઇલથી બને છે?"],
  pq5: ["How many C tiles make one D?", "कितनी C टाइलों से एक D बनता है?", "કેટલી C ટાઇલથી એક D બને?"],
  pq6: ["Guess first: which is greater?", "पहले अनुमान लगाओ: कौन बड़ा है?", "પહેલાં અનુમાન કરો: કયું મોટું છે?"],
  oNone: ["None", "कोई नहीं", "એક પણ નહીં"], oOne: ["One", "एक", "એક"], oTwo: ["Two", "दो", "બે"], oSame: ["Same", "बराबर", "સરખા"],
  sayDigits: ["Tap + and − for each place.", "हर स्थान के लिए + और − दबाओ।", "દરેક સ્થાન માટે + અને − દબાવો."],
  sayBuild: ["Tap or drag tiles. Largest first.", "टाइल दबाओ या खींचो। सबसे बड़ी पहले।", "ટાઇલ દબાવો કે ખેંચો. સૌથી મોટી પહેલાં."],
  sayRead: ["Tap a tile to read it. Then enter.", "टाइल दबाकर पढ़ो। फिर भरो।", "ટાઇલ દબાવીને વાંચો. પછી ભરો."],
  sayCount: ["Count the C, X and I tiles.", "C, X और I टाइलें गिनो।", "C, X અને I ટાઇલ ગણો."],
  sayPick: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  mPlace: ["Total is now {t}.", "अब कुल {t} है।", "હવે કુલ {t} છે."],
  mFour: ["Four {s} in a row! Try {p}.", "एक साथ चार {s}! {p} आज़माओ।", "સળંગ ચાર {s}! {p} અજમાવો."],
  mNote: ["CD is the shorter way to write CCCC.", "CCCC को CD लिखना छोटा तरीका है।", "CCCC ને CD લખવું ટૂંકી રીત છે."],
  mNoSub: ["V, L and D are never subtracted.", "V, L, D को कभी घटाते नहीं।", "V, L, D ક્યારેય ઘટાડાતા નથી."],
  mOnlyI: ["I goes only before V or X.", "I सिर्फ़ V या X से पहले आता है।", "I ફક્ત V કે X પહેલાં આવે છે."],
  mOnlyX: ["X goes only before L or C.", "X सिर्फ़ L या C से पहले आता है।", "X ફક્ત L કે C પહેલાં આવે છે."],
  mOnlyC: ["C goes only before D or M.", "C सिर्फ़ D या M से पहले आता है।", "C ફક્ત D કે M પહેલાં આવે છે."],
  mOne: ["Only one small tile before a big one.", "बड़ी टाइल से पहले सिर्फ़ एक छोटी।", "મોટી ટાઇલ પહેલાં ફક્ત એક નાની."],
  mFull: ["The row is full. Press Undo.", "पंक्ति भर गई। वापस दबाओ।", "હરોળ ભરાઈ ગઈ. પાછું દબાવો."],
  fRej: ["{p} is not used. {n} = {parts}", "{p} का प्रयोग नहीं होता। {n} = {parts}", "{p} વપરાતું નથી. {n} = {parts}"],
  fPair: ["{p} = {a} − {b} = {n}", "{p} = {a} − {b} = {n}", "{p} = {a} − {b} = {n}"],
  fCmp: ["{a} = {x}  is greater than  {b} = {y}", "{a} = {x}  बड़ा है  {b} = {y} से", "{a} = {x}  મોટું છે  {b} = {y} કરતાં"],
  rSplit: ["Yes! Each place has its own tiles.", "हाँ! हर स्थान की अपनी टाइलें हैं।", "હા! દરેક સ્થાનની પોતાની ટાઇલ છે."],
  rBuild: ["{s} is {n}. Well built!", "{s} = {n}। बहुत बढ़िया!", "{s} = {n}. બહુ સરસ!"],
  rRead: ["Yes! {s} is {n}.", "हाँ! {s} = {n}।", "હા! {s} = {n}."],
  rCount: ["Counted: {c} C, {x} X, {i} I.", "गिना: {c} C, {x} X, {i} I।", "ગણ્યા: {c} C, {x} X, {i} I."],
  rPk2: ["99 is XC then IX.", "99 = XC फिर IX।", "99 = XC પછી IX."],
  rPk3: ["No X needed. Zero tens, no tile.", "X नहीं चाहिए। शून्य दहाई, कोई टाइल नहीं।", "X ની જરૂર નથી. શૂન્ય દશક, ટાઇલ નહીં."],
  rPk4: ["LX is 50 + 10 = 60.", "LX = 50 + 10 = 60।", "LX = 50 + 10 = 60."],
  rPk5: ["5 C tiles make one D.", "5 C टाइलों से एक D बनता है।", "5 C ટાઇલથી એક D બને છે."],
  rPk6: ["Guess checked. Now build both.", "अनुमान जाँचा। अब दोनों बनाओ।", "અનુમાન તપાસ્યું. હવે બંને બનાવો."],
  missSplit: ["Check each place again.", "हर स्थान फिर देखो।", "દરેક સ્થાન ફરી જુઓ."],
  missTotal: ["Total is {t}, not {n}. See each value.", "कुल {t} है, {n} नहीं। मान देखो।", "કુલ {t} છે, {n} નહીં. કિંમત જુઓ."],
  missForm: ["Right total! Use fewer tiles.", "कुल सही! कम टाइलें लगाओ।", "કુલ સાચું! ઓછી ટાઇલ વાપરો."],
  missLit: ["Copy the numeral exactly as shown.", "दिया अंक हू-ब-हू बनाओ।", "આપેલો અંક જેમ છે તેમ બનાવો."],
  missCount: ["Count again, tile by tile.", "फिर गिनो, टाइल दर टाइल।", "ફરી ગણો, ટાઇલે ટાઇલે."],
  missRead: ["Read left to right. Add each tile.", "बाएँ से दाएँ पढ़ो, जोड़ते जाओ।", "ડાબેથી જમણે વાંચો, ઉમેરતા જાઓ."],
  missPick: ["Look at the board again.", "बोर्ड को फिर देखो।", "બોર્ડ ફરી જુઓ."],
  ansSplit: ["The right digits are shown.", "सही अंक दिखाए हैं।", "સાચા અંકો બતાવ્યા છે."],
  ansBuild: ["Here is {s} for {n}.", "यह रहा {n} के लिए {s}।", "{n} માટે {s} આ રહ્યો."],
  ansCount: ["The right counts are shown.", "सही गिनती दिखाई है।", "સાચી ગણતરી બતાવી છે."],
  ansRead: ["The right number is shown.", "सही संख्या दिखाई है।", "સાચી સંખ્યા બતાવી છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hSp1: ["Look at each digit of {n} in its place.", "{n} का हर अंक उसके स्थान में देखो।", "{n} નો દરેક અંક તેના સ્થાનમાં જુઓ."],
  hSp2: ["The first digit counts the thousands.", "पहला अंक हज़ार गिनता है।", "પહેલો અંક હજાર ગણે છે."],
  hSp3: ["Set {a}, {b}, {c}, {d} from the left.", "बाएँ से {a}, {b}, {c}, {d} रखो।", "ડાબેથી {a}, {b}, {c}, {d} મૂકો."],
  hBd1: ["Which tile values fit inside {n}?", "{n} के अंदर कौन-से मान समाते हैं?", "{n} ની અંદર કયા મૂલ્ય સમાય છે?"],
  hBd2: ["Take the largest that fits. Subtract it.", "जो समाए वह सबसे बड़ी लो। घटाओ।", "જે સમાય તે સૌથી મોટી લો. ઘટાડો."],
  hBd3: ["Repeat. Use a pair like XC for 4s, 9s.", "दोहराओ। 4 और 9 के लिए XC जैसी जोड़ी लो।", "ફરી કરો. 4 અને 9 માટે XC જેવી જોડી લો."],
  hRd1: ["Read the tiles from left to right.", "टाइलें बाएँ से दाएँ पढ़ो।", "ટાઇલ ડાબેથી જમણે વાંચો."],
  hRd2: ["A small tile before a big one is taken away.", "बड़ी से पहले की छोटी टाइल घटती है।", "મોટી પહેલાંની નાની ટાઇલ ઘટે છે."],
  hRd3: ["Add place by place: {a} + {b} + {c} + {d}.", "स्थान दर स्थान जोड़ो: {a} + {b} + {c} + {d}।", "સ્થાન પ્રમાણે ઉમેરો: {a} + {b} + {c} + {d}."],
  hCn1: ["Join the rows. Put the same tiles together.", "पंक्तियाँ जोड़ो। एक-सी टाइलें साथ रखो।", "હરોળ જોડો. સરખી ટાઇલ સાથે મૂકો."],
  hCn2: ["Count the C tiles, then X, then I.", "पहले C, फिर X, फिर I गिनो।", "પહેલાં C, પછી X, પછી I ગણો."],
  hCn3: ["C: {c}, X: {x}, I: {i}.", "C: {c}, X: {x}, I: {i}।", "C: {c}, X: {x}, I: {i}."],
  hPk1: ["Use what is on the board.", "बोर्ड पर जो है उसका उपयोग करो।", "બોર્ડ પરનું વાપરો."],
  hPk2: ["Work it out from the tile values.", "टाइलों के मान से निकालो।", "ટાઇલની કિંમતોથી શોધો."],
  hPk3: ["Test each option against the board.", "हर विकल्प को बोर्ड से जाँचो।", "દરેક વિકલ્પ બોર્ડથી ચકાસો."],
  w1: ["Largest tile first, then what is left.", "पहले सबसे बड़ी टाइल, फिर जो बचे।", "પહેલાં સૌથી મોટી ટાઇલ, પછી જે વધે."],
  w2: ["A small tile before a big one is taken away.", "बड़ी टाइल से पहले की छोटी टाइल घटती है।", "મોટી ટાઇલ પહેલાંની નાની ટાઇલ ઘટે છે."]
});

/* ---- the numerals: values, legal pairs, building and reading ---- */
var RV = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }, RSYM = ["I", "V", "X", "L", "C", "D", "M"];
var RLEGAL = { IV: 1, IX: 1, XL: 1, XC: 1, CD: 1, CM: 1 }, RPLACE = [["I", "V", "X"], ["X", "L", "C"], ["C", "D", "M"], ["M", "", ""]];
function rPartOf(d, p) { var o = RPLACE[p], one = o[0], five = o[1], ten = o[2], s = "", k; if (d === 9) return one + ten; if (d === 4) return one + five; if (d >= 5) { s = five; d -= 5; } for (k = 0; k < d; k++) s += one; return s; }
function rParts(n) { var out = [], p; for (p = 3; p >= 0; p--) { var d = Math.floor(n / Math.pow(10, p)) % 10; if (d) out.push({ s: rPartOf(d, p), v: d * Math.pow(10, p) }); } return out; }
function toRoman(n) { return rParts(n).map(function (x) { return x.s; }).join(""); }
function rEval(arr) { var t = 0, i; for (i = 0; i < arr.length; i++) t += (arr[i + 1] && RV[arr[i]] < RV[arr[i + 1]]) ? -RV[arr[i]] : RV[arr[i]]; return t; }
function rVal(s) { return rEval(s.split("")); }
function isPair(a, b) { return !!b && !!RLEGAL[a + b]; }
function digitsOf(n) { return [Math.floor(n / 1000) % 10, Math.floor(n / 100) % 10, Math.floor(n / 10) % 10, n % 10]; }
function sameArr(a, b) { return a.length === b.length && a.every(function (v, i) { return v === b[i]; }); }
function countOf(s, ch) { return s.split(ch).length - 1; }
function pieces(s) {   /* "CDXC" -> "CD 400 + XC 90 = 490" */
  var a = s.split(""), out = [], i = 0;
  while (i < a.length) { if (isPair(a[i], a[i + 1])) { out.push(a[i] + a[i + 1] + " " + (RV[a[i + 1]] - RV[a[i]])); i += 2; } else { out.push(a[i] + " " + RV[a[i]]); i++; } }
  return out.join(" + ") + " = " + rEval(a);
}

/* ---- the rounds: six cards ---- */
var RR = [
  { steps: ["split", "build"], n: 1222 },
  { steps: ["split", "build", "pick"], n: 2999, pk: "2" },
  { steps: ["buildA", "buildB", "pick"], a: 302, b: 715, pk: "3" },
  { steps: ["read", "pick"], s: "MMCCCLXVII", pk: "4" },
  { steps: ["count", "build", "pick"], sa: "CCXXXII", sb: "CCCCXIII", pk: "5" },
  { steps: ["pick", "buildA", "buildB"], sa: "CDXC", sb: "CCCC", pk: "6" }
];
function rowKey(id) { return id === "buildB" ? "B" : "A"; }
function isBuild(id) { return id === "build" || id === "buildA" || id === "buildB"; }
function targetOf(r, id) {
  if (r.pk === "6") { var s = id === "buildB" ? r.sb : r.sa; return { n: rVal(s), s: s, lit: true }; }
  var n = r.n || (r.a ? (id === "buildB" ? r.b : r.a) : rVal(r.sa) + rVal(r.sb));
  return { n: n, s: toRoman(n), lit: false };
}
function otherDone(r, id, w) {   /* a finished sibling row: [numeral, value] */
  if (id !== "buildB") return null; var s = r.pk === "6" ? r.sa : toRoman(r.a); return [s, rVal(s)];
}
function trueCounts(r) { var s = r.sa + r.sb; return [countOf(s, "C"), countOf(s, "X"), countOf(s, "I")]; }
function builtRow(r, w, id) { return (r.pk === "6" || r.a) ? (id === "buildB" ? "B" : "A") : "A"; }

/* ---- placing a tile ---- */
function place(sym) {
  var w = S.w, id = stepId(), r = roundOf(), row = w.rows[rowKey(id)], prev = row[row.length - 1], t = targetOf(r, id), why = null, k = 0;
  if (row.length >= 16) { sfx.miss(); say(tr("mFull"), "miss"); return; }
  if (prev && RV[prev] < RV[sym]) {
    var p2 = row[row.length - 2];
    if (!RLEGAL[prev + sym]) why = prev === "I" ? "mOnlyI" : prev === "X" ? "mOnlyX" : prev === "C" ? "mOnlyC" : "mNoSub";
    else if (p2 && (p2 === prev || RV[p2] < RV[prev])) why = "mOne";
    if (why) {   /* a pair the Romans did not use: turned away with the reason, and what the number really is */
      var nv = RV[sym] - RV[prev];
      w.flag = { k: "fRej", p: { p: prev + sym, n: nv, parts: rParts(nv).map(function (x) { return x.s; }).join(" + ") } };
      sfx.miss(); say(tr(why), "miss"); return;
    }
  }
  row.push(sym); w.lastI = row.length - 1; w.lastAt = now(); w.vals = false; w.flag = null; sfx.pop();
  while (k < row.length && row[row.length - 1 - k] === sym) k++;
  if (k >= 4 && (sym === "I" || sym === "X" || sym === "C")) {
    var pr = { I: "IV", X: "XL", C: "CD" }[sym];
    if (t.lit && t.s.indexOf(sym + sym + sym + sym) >= 0) { w.flag = { k: "mNote", p: {} }; say(tr("mNote"), "info"); }
    else { w.flag = { k: "mFour", p: { s: sym, p: pr } }; say(tr("mFour", { s: sym, p: pr }), "info"); }
    return;
  }
  if (prev && RV[prev] < RV[sym]) w.flag = { k: "fPair", p: { p: prev + sym, a: RV[sym], b: RV[prev], n: RV[sym] - RV[prev] } };
  say(tr("mPlace", { t: rEval(row) }), "info");
}
function undoTile() { var w = S.w, row = w.rows[rowKey(stepId())]; if (!row.length) return; row.pop(); w.flag = null; w.vals = false; w.lastI = -1; sfx.tick(); }
function clearRow() { var w = S.w; w.rows[rowKey(stepId())] = []; w.flag = null; w.vals = false; w.lastI = -1; sfx.tick(); }
function digStep(i, d, hi) { var w = S.w; w.dig[i] = clampN(w.dig[i] + d, 0, 9); sfx.tick(); }
function cntStep(i, d) { var w = S.w; w.cnt[i] = clampN(w.cnt[i] + d, 0, 15); sfx.tick(); }

/* ---- layout ---- */
function bLay(bw, bh) { var sl = Math.max(0, bh - 464); return { rowY: Math.round(98 + sl * 0.35), totalY: Math.round(216 + sl * 0.6), trayY: Math.round(326 + sl), sx: 60 }; }
var RG = { rowTop: 0, rowBot: 0, tray: {} };
function tile(g, x, y, w, h, sym, o) {   /* one numeral tile: the letter on top, its value beneath when asked */
  o = o || {};
  var tg = grp(g, o.cls ? { class: o.cls, style: o.sty || null } : {});
  el("rect", { x: x, y: y, width: w, height: h, rx: 18, fill: o.fill || "#fff", stroke: o.stroke || C.accent, "stroke-width": 3 }, tg);
  var big = o.small ? "label" : "xl";
  if (o.val != null) {
    txt(tg, sym, x + w / 2, y + 46, { size: "speech", anchor: "middle", fill: o.ink || C.accentDark });
    txt(tg, String(o.val), x + w / 2, y + h - 8, { size: "micro", anchor: "middle", weight: REG, fill: o.vink || C.inkSoft, maxw: w - 6, sizes: ["micro"] });
  } else txt(tg, sym, x + w / 2, y + h / 2 + T[big] * 0.35, { size: big, anchor: "middle", fill: o.ink || C.accentDark });
  return tg;
}
function rowTiles(g, x, y, availW, arr, o) {   /* the build row: pairs snap together in a green pill with their value on top */
  o = o || {}; var units = [], i = 0, gap = 12, pad = 8, tw = 112, th = o.h || 108;
  while (i < arr.length) { if (isPair(arr[i], arr[i + 1])) { units.push([i, 2]); i += 2; } else { units.push([i, 1]); i++; } }
  function wid(t) { return units.reduce(function (a, u) { return a + u[1] * t + (u[1] === 2 ? 2 * pad : 0); }, 0) + Math.max(0, units.length - 1) * gap; }
  while (tw > 60 && wid(tw) > availW) tw -= 2;
  var cx = x + (availW - wid(tw)) / 2;
  units.forEach(function (u) {
    var i0 = u[0], len = u[1], k;
    if (len === 2) {
      var wv = RV[arr[i0 + 1]] - RV[arr[i0]];
      el("rect", { x: cx, y: y - 6, width: 2 * tw + 2 * pad, height: th + 12, rx: 24, fill: C.goodPale, stroke: C.good, "stroke-width": 3 }, g);
      chip(g, cx + tw + pad, y - 22, String(wv), { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark, h: 38, minw: 70 });
      cx += pad;
    }
    for (k = 0; k < len; k++) {
      var ix = i0 + k, shown = o.vals === true || (typeof o.vals === "number" && ix <= o.vals), last = ix === o.lastI && o.lastAt, an = last ? anim(o.lastAt, 350) : null;
      var tg = tile(g, cx, y, tw, th, arr[ix], { fill: len === 2 ? "#fff" : C.accentPale, stroke: len === 2 ? C.good : C.accent, val: shown ? RV[arr[ix]] : null, cls: an ? "np-lay" : null, sty: an });
      if (o.tap) { (function (j) { mkTap(tg, "rd:" + j, arr[j], A(function () { o.tap(j); }), false); })(ix); }
      cx += tw;
    }
    if (len === 2) cx += pad;
    cx += gap;
  });
}
function strip(g, bw, label, val) {   /* "Target 1222": returns the x where free space starts */
  txt(g, label, 60, 72, { size: "label", weight: REG, fill: C.inkSoft });
  var x = 60 + measure(label, T.label, REG) + 16; txt(g, val, x, 74, { size: "xl", fill: C.ink });
  return x + measure(val, T.xl) + 36;
}
function flagChip(g, x0, bw, key, p, bad) {   /* a flag or a refusal, in the strip */
  var s = tr(key, p), wmax = bw - 50 - x0, wd = Math.min(wmax, measure(s, T.micro) + 40);
  el("rect", { x: bw - 50 - wd, y: 38, width: wd, height: 52, rx: 26, fill: bad ? "#FDEDEA" : C.warmPale, stroke: bad ? C.coralDark : C.warm, "stroke-width": 3 }, g);
  txt(g, s, bw - 50 - wd / 2, 74, { size: "micro", anchor: "middle", fill: bad ? C.coralDark : C.warmDark, maxw: wd - 20, sizes: ["micro"] });
}
function trayDraw(g, bw, y, on) {
  var gap = 14, tw = Math.min(150, (bw - 100 - 6 * gap) / 7), x0 = (bw - (7 * tw + 6 * gap)) / 2, i;
  RG.tray = {};
  RSYM.forEach(function (s, i) {
    var x = x0 + i * (tw + gap), tg = tile(g, x, y, tw, 104, s, { val: RV[s] });
    if (!on) tg.setAttribute("opacity", 0.45); else { tg.setAttribute("data-drag", "t:" + s); tg.style.cursor = "grab"; }
    RG.tray[s] = [x + tw / 2, y + 52];
  });
}
function ghostTile(g) {
  var w = S.w; if (!w.drag || S.closed) return;
  var tg = tile(g, w.drag.x - 52, w.drag.y - 52, 104, 104, w.drag.s, { val: RV[w.drag.s], fill: C.accentPale }); tg.setAttribute("opacity", 0.9); tg.setAttribute("pointer-events", "none");
}
function digitCols(g, bw, y, labelY) {   /* four place columns: Thousands, Hundreds, Tens, Ones, each [-] digit [+] */
  var w = S.w, colW = 318, gp = 24, x0 = (bw - (4 * colW + 3 * gp)) / 2, keys = ["pTh", "pH", "pT", "pO"];
  keys.forEach(function (k, i) {
    var x = x0 + i * (colW + gp);
    txt(g, tr(k), x + colW / 2, labelY, { size: "label", anchor: "middle", fill: C.inkSoft, maxw: colW, sizes: ["label", "micro"] });
    stepper(g, "d" + i, x, y, colW, 104, String(w.dig[i]), function () { digStep(i, -1); }, function () { digStep(i, 1); }, { off: S.closed, minusOff: w.dig[i] <= 0, plusOff: w.dig[i] >= 9 });
  });
}
function placeValText(w) { var s = w.dig[0] * 1000 + w.dig[1] * 100 + w.dig[2] * 10 + w.dig[3]; return s; }

/* ---- the board ---- */
function drawSplit(g, bw, bh, r) {
  var w = S.w, x = strip(g, bw, tr("tTarget"), String(r.n)), y0 = 100 + (bh - 26 - 100 - 250) / 2;
  digitCols(g, bw, y0 + 46, y0 + 28);
  var colW = 318, gp = 24, x0 = (bw - (4 * colW + 3 * gp)) / 2;
  [1000, 100, 10, 1].forEach(function (m, i) { txt(g, w.dig[i] * m + "", x0 + i * (colW + gp) + colW / 2, y0 + 46 + 104 + 46, { size: "label", anchor: "middle", weight: REG, fill: C.inkSoft }); });
  var lab = tr("tTotal"), tot = String(placeValText(w)), lw = measure(lab, T.label, REG) + 16 + measure(tot, T.xl), sx = bw / 2 - lw / 2;
  txt(g, lab, sx, y0 + 46 + 104 + 46 + 78, { size: "label", weight: REG, fill: C.inkSoft }); txt(g, tot, sx + measure(lab, T.label, REG) + 16, y0 + 46 + 104 + 46 + 80, { size: "xl", fill: tot === String(r.n) ? C.goodDark : C.ink });
}
function drawRead(g, bw, bh, r) {
  var w = S.w, L = bLay(bw, bh), arr = r.s.split(""), rd = w.rd == null ? -1 : w.rd, sofar = rd >= 0 ? String(rEval(arr.slice(0, rd + 1))) : "–";
  strip(g, bw, tr("tReadSoFar"), sofar);
  rowTiles(g, 50, L.rowY, bw - 100, arr, { vals: rd, tap: function (j) { S.w.rd = j; sfx.tick(); } });
  digitCols(g, bw, L.trayY, L.trayY - 12);
}
function drawCount(g, bw, bh, r) {
  var w = S.w, tc = (r.sa + r.sb).split("").sort(function (a, b) { return RV[b] - RV[a]; }), gp = 28, i;
  var s = r.sa + "  +  " + r.sb; txt(g, s, bw / 2, 76, { size: "xl", anchor: "middle", fill: C.ink, maxw: bw - 100, sizes: ["xl", "prompt"] });
  txt(g, tr("tJoined"), 60, 150, { size: "label", weight: REG, fill: C.inkSoft });
  var tw = Math.min(70, (bw - 120 - (tc.length - 1) * 8) / tc.length), x0 = (bw - (tc.length * tw + (tc.length - 1) * 8)) / 2;
  tc.forEach(function (c, k) { tile(g, x0 + k * (tw + 8), 168, tw, 72, c, { small: true, fill: C.accentPale }); });
  var colW = 318, x1 = (bw - (3 * colW + 2 * 60)) / 2, y = bh - 138;
  ["C", "X", "I"].forEach(function (c, k) {
    var x = x1 + k * (colW + 60);
    txt(g, tr("nTiles", { s: c }), x + colW / 2, y - 12, { size: "label", anchor: "middle", fill: C.inkSoft });
    stepper(g, "c" + k, x, y, colW, 104, String(w.cnt[k]), function () { cntStep(k, -1); }, function () { cntStep(k, 1); }, { off: S.closed, minusOff: w.cnt[k] <= 0, plusOff: w.cnt[k] >= 15 });
  });
}
function drawBuild(g, bw, bh, r, id) {
  var w = S.w, L = bLay(bw, bh), t = targetOf(r, id), key = rowKey(id), row = w.rows[key], tot = rEval(row), done = otherDone(r, id, w), x;
  x = strip(g, bw, tr("tTarget"), t.lit ? t.s : String(t.n));
  /* flags and refusals */
  if (w.flag) flagChip(g, x, bw, w.flag.k, w.flag.p, w.flag.k === "fRej");
  else if (r.pk === "5") { var tc = trueCounts(r), s5 = tc[0] + " C · " + tc[1] + " X · " + tc[2] + " I"; txt(g, s5, bw - 50, 74, { size: "micro", anchor: "end", weight: REG, fill: C.inkSoft }); }
  else if (r.pk === "6" && S.closed) flagChip(g, x, bw, "fCmp", { a: r.sa, x: rVal(r.sa), b: r.sb, y: rVal(r.sb) }, false);
  /* the build row */
  el("rect", { x: 40, y: L.rowY - 12, width: bw - 80, height: 132, rx: 22, fill: "#fff", "fill-opacity": 0.65, stroke: w.drag ? C.accent : C.hair, "stroke-width": 3, "stroke-dasharray": row.length ? null : "10 10" }, g);
  RG.rowTop = L.rowY - 44; RG.rowBot = L.totalY + 104;
  if (!row.length) txt(g, tr("tDrop"), bw / 2, L.rowY + 54 + 11, { size: "label", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: bw - 160, sizes: ["label", "micro"] });
  else rowTiles(g, 50, L.rowY, bw - 100, row, { vals: w.vals ? true : null, lastI: w.lastI, lastAt: w.lastAt });
  /* the running total under the row */
  var lab = tr("tTotal"), by = L.totalY + 52, lw = measure(lab, T.label, REG);
  txt(g, lab, 60, by + 12, { size: "label", weight: REG, fill: C.inkSoft });
  txt(g, String(tot), 60 + lw + 16, by + 20, { size: "xl", fill: !t.lit && tot === t.n ? C.goodDark : C.ink });
  if (done) { var ds = done[0] + " = " + done[1]; chip(g, 60 + lw + 16 + measure(String(tot), T.xl) + 40 + (measure(ds, T.micro) + 34) / 2, by, ds, { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark }); }
  var off = S.closed || !row.length;
  bbtn(g, "undo", "Undo", bw - 60 - 2 * 180 - 14, L.totalY, 180, 104, tr("undo"), undoTile, { kind: "ghost", size: "label", disabled: off });
  bbtn(g, "clear", "Clear", bw - 60 - 180, L.totalY, 180, 104, tr("tClear"), clearRow, { kind: "ghost", size: "label", disabled: off });
  trayDraw(g, bw, L.trayY, !S.closed);
  ghostTile(g);
}
function drawPickCtx(g, bw, bh, r) {
  var w = S.w, cy = bh / 2, pk = r.pk, rowA = w.rows.A;
  if (pk === "2") {
    txt(g, "99", bw / 2, cy - 4, { size: "display", anchor: "middle", fill: C.ink });
    txt(g, tr("fTO", { t: 9, o: 9 }), bw / 2, cy + 64, { size: "prompt", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: bw - 100, sizes: ["prompt", "label", "micro"] });
  } else if (pk === "3") {
    var n = r.a, dg = digitsOf(n), keys = ["pH", "pT", "pO"], colW = 260, gp = 30, x0 = (bw - (3 * colW + 2 * gp)) / 2;
    txt(g, String(n), 60, 72, { size: "xl", fill: C.ink });
    keys.forEach(function (k, i) {
      var x = x0 + i * (colW + gp); card(g, x, cy - 90, colW, 190, { flat: true });
      txt(g, tr(k), x + colW / 2, cy - 38, { size: "label", anchor: "middle", fill: C.inkSoft, maxw: colW - 20, sizes: ["label", "micro"] });
      txt(g, String(dg[i + 1]), x + colW / 2, cy + 56, { size: "display", anchor: "middle", fill: C.ink });
    });
  } else if (pk === "4") {
    var arr = r.s.split(""); txt(g, "= ?", bw - 50, 74, { size: "xl", anchor: "end", fill: C.inkSoft });
    rowTiles(g, 40, cy - 54, bw - 80, arr, { vals: true });
  } else if (pk === "5") {
    var tc = trueCounts(r); txt(g, tc[0] + " C · " + tc[1] + " X · " + tc[2] + " I", bw / 2, 76, { size: "xl", anchor: "middle", fill: C.ink });
    rowTiles(g, 40, cy - 54, bw - 80, rowA.length ? rowA : toRoman(rVal(r.sa) + rVal(r.sb)).split(""), {});
  } else {
    txt(g, "?", bw / 2, cy + 20, { size: "display", anchor: "middle", fill: C.inkSoft });
    [r.sa, r.sb].forEach(function (s, i) { var cx = i ? bw * 0.76 : bw * 0.24; txt(g, s, cx, cy + 20, { size: "display", anchor: "middle", fill: C.accentDark, maxw: bw * 0.4, sizes: ["display", "xl"] }); });
  }
}

/* ---- the engine ---- */
function pickOf(r) {
  var pk = r.pk;
  if (pk === "2") return { opts: ["IC", "XCVIIII", toRoman(99)], ans: toRoman(99) };
  if (pk === "3") return { opts: [tr("oNone"), tr("oOne"), tr("oTwo")], ans: tr("oNone") };
  if (pk === "4") return { opts: [toRoman(40), toRoman(60), toRoman(70)], ans: toRoman(60) };
  if (pk === "5") { var q = String(RV.D / RV.C); return { opts: [q, "10", "2"], ans: q }; }
  var a = rVal(r.sa), b = rVal(r.sb); return { opts: [tr("oSame"), r.sb, r.sa], ans: a > b ? r.sa : b > a ? r.sb : tr("oSame") };
}
function workLine(s, lit) { return lit ? s + ": " + pieces(s) : s + ": " + pieces(s); }
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { dig: [0, 0, 0, 0], cnt: [0, 0, 0], rows: { A: [], B: [] }, flag: null, vals: false, rd: -1, drag: null, lastI: -1, lastAt: 0 }; },
  task: function (r, id) {
    var t = isBuild(id) ? targetOf(r, id) : null;
    if (id === "split") return tr("tSplit", { n: r.n });
    if (id === "read") return tr("tRead", { s: r.s });
    if (id === "count") return tr("tCount");
    if (id === "pick") return tr("pq" + r.pk);
    return r.pk === "6" ? tr("tBuildNum", { s: t.s }) : r.pk === "5" ? tr("tAddBuild", { n: t.n }) : tr("tBuild", { n: t.n });
  },
  say: function (r, id) { return id === "split" ? tr("sayDigits") : id === "read" ? tr("sayRead") : id === "count" ? tr("sayCount") : id === "pick" ? tr("sayPick") : tr("sayBuild"); },
  ready: function (r, id, w) {
    if (id === "split" || id === "read") return w.dig.some(function (d) { return d > 0; });
    if (id === "count") return w.cnt.some(function (d) { return d > 0; });
    return w.rows[rowKey(id)].length > 0;
  },
  judge: function (r, id, w) {
    if (id === "split") return sameArr(w.dig, digitsOf(r.n)) ? null : { kind: "split" };
    if (id === "read") return sameArr(w.dig, digitsOf(rVal(r.s))) ? null : { kind: "read" };
    if (id === "count") return sameArr(w.cnt, trueCounts(r)) ? null : { kind: "count" };
    var t = targetOf(r, id), row = w.rows[rowKey(id)], tot = rEval(row);
    if (row.join("") === t.s) return null;
    if (tot !== t.n) return { kind: "total", t: tot, n: t.n };
    return { kind: t.lit ? "lit" : "form" };
  },
  reveal: function (r, id, w) {
    if (id === "split") w.dig = digitsOf(r.n);
    else if (id === "read") w.dig = digitsOf(rVal(r.s));
    else if (id === "count") w.cnt = trueCounts(r);
    else if (isBuild(id)) { w.rows[rowKey(id)] = targetOf(r, id).s.split(""); w.vals = true; w.flag = null; }
  },
  pick: function (r) { return pickOf(r); },
  truth: function (r) { return r.pk ? pickOf(r).ans : (r.n ? toRoman(r.n) : r.s); },
  msg: function (r, id, kind, j) {
    var t = isBuild(id) ? targetOf(r, id) : null;
    if (id === "split") return kind === "right" ? tr("rSplit") : kind === "ans" ? tr("ansSplit") : tr("missSplit");
    if (id === "read") return kind === "right" ? tr("rRead", { s: r.s, n: rVal(r.s) }) : kind === "ans" ? tr("ansRead") : tr("missRead");
    if (id === "count") { var c = trueCounts(r); return kind === "right" ? tr("rCount", { c: c[0], x: c[1], i: c[2] }) : kind === "ans" ? tr("ansCount") : tr("missCount"); }
    if (id === "pick") return kind === "right" ? tr("rPk" + r.pk) : kind === "ans" ? tr("ansPick") : tr("missPick");
    if (kind === "right") return tr("rBuild", { s: t.s, n: t.n });
    if (kind === "ans") return tr("ansBuild", { s: t.s, n: t.n });
    S.w.vals = true;
    return j && j.kind === "total" ? tr("missTotal", { t: j.t, n: j.n }) : j && j.kind === "lit" ? tr("missLit") : tr("missForm");
  },
  hints: function (r, id) {
    if (id === "split") { var d = digitsOf(r.n); return [tr("hSp1", { n: r.n }), tr("hSp2"), tr("hSp3", { a: d[0], b: d[1], c: d[2], d: d[3] })]; }
    if (id === "read") { var p = rParts(rVal(r.s)).map(function (x) { return x.v; }); return [tr("hRd1"), tr("hRd2"), tr("hRd3", { a: p[0], b: p[1], c: p[2], d: p[3] })]; }
    if (id === "count") { var c = trueCounts(r); return [tr("hCn1"), tr("hCn2"), tr("hCn3", { c: c[0], x: c[1], i: c[2] })]; }
    if (id === "pick") return [tr("hPk1"), tr("hPk2"), tr("hPk3")];
    var n = targetOf(r, id).n; return [tr("hBd1", { n: n }), tr("hBd2"), tr("hBd3")];
  },
  working: function (r) {
    var out = [];
    if (r.n) out.push(r.n + " = " + rParts(r.n).map(function (x) { return x.v; }).join(" + ") + "  ( " + rParts(r.n).map(function (x) { return x.s; }).join(" + ") + " )");
    else if (r.a) [r.a, r.b].forEach(function (n) { out.push(n + " = " + rParts(n).map(function (x) { return x.s; }).join(" + ") + " = " + toRoman(n)); });
    else if (r.pk === "4") out.push(r.s + " = " + rParts(rVal(r.s)).map(function (x) { return x.v; }).join(" + ") + " = " + rVal(r.s));
    else if (r.pk === "5") out.push(r.sa + " + " + r.sb + " = " + rVal(r.sa) + " + " + rVal(r.sb) + " = " + (rVal(r.sa) + rVal(r.sb)) + " = " + toRoman(rVal(r.sa) + rVal(r.sb)));
    else { out.push(pieces(r.sa)); out.push(r.sb + " = " + rVal(r.sb)); }
    out.push(tr("w1")); out.push(tr("w2")); return out;
  },
  snap: function (r, w, id) {
    var key = rowKey(id), row = w.rows[key] || [];
    return { row: row.join(""), runningTotal: rEval(row), digits: w.dig.slice(), counts: w.cnt.slice(), cardIndex: S.i, target: isBuild(id) ? targetOf(r, id).n : null };
  },
  solve: function (r, id, w) {
    if (id === "split" || id === "read" || id === "count" || isBuild(id)) this.reveal(r, id, w);
    w.vals = false;
  },
  wrong: function (r, id, w) {
    if (id === "split" || id === "read") w.dig = [0, 0, 0, 9];
    else if (id === "count") w.cnt = [1, 0, 0];
    else if (isBuild(id)) { w.rows[rowKey(id)] = ["I"]; }
  },
  introArt: function (g, x, y, w, h) { ["I", "V", "X"].forEach(function (s, i) { tile(g, x + w / 2 - 195 + i * 135, y + h / 2 - 60, 120, 120, s, { val: RV[s] }); }); },
  pts: function (id) { return isBuild(id) ? [70, 35] : id === "pick" ? [40, 20] : [50, 25]; },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(); if (!isBuild(id)) return;
    if (kind === "down" && name.indexOf("t:") === 0) w.drag = { s: name.slice(2), x: x, y: y };
    else if (kind === "move" && w.drag) { w.drag.x = x; w.drag.y = y; }
    else if (kind === "up" && w.drag) { var d = w.drag; w.drag = null; if (!moved || (y > RG.rowTop && y < RG.rowBot)) place(d.s); }
    else if (kind === "cancel") w.drag = null;
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), id = stepId();
    if (id === "split") drawSplit(g, bw, bh, r);
    else if (id === "read") drawRead(g, bw, bh, r);
    else if (id === "count") drawCount(g, bw, bh, r);
    else if (id === "pick") drawPickCtx(g, bw, bh, r);
    else drawBuild(g, bw, bh, r, id);
  },
  geo: function () { var L = bLay(1472, 572); return { tray: RG.tray, rowTop: RG.rowTop, rowBot: RG.rowBot, rowMid: (RG.rowTop + RG.rowBot) / 2 - 20 }; },
  pillKeys: { sayDigits: 0, sayBuild: 0, sayRead: 0, sayCount: 0, sayPick: 0, mPlace: { t: 1220 }, mFour: { s: "I", p: "IV" }, mNote: 0, mNoSub: 0, mOnlyI: 0, mOnlyX: 0, mOnlyC: 0, mOne: 0, mFull: 0,
    rSplit: 0, rBuild: { s: "MMCMXCIX", n: 2999 }, rRead: { s: "MMCCCLXVII", n: 2367 }, rCount: { c: 6, x: 4, i: 5 }, rPk2: 0, rPk3: 0, rPk4: 0, rPk5: 0, rPk6: 0,
    missSplit: 0, missTotal: { t: 1220, n: 1222 }, missForm: 0, missLit: 0, missCount: 0, missRead: 0, missPick: 0, ansSplit: 0, ansBuild: { s: "MMCMXCIX", n: 2999 }, ansCount: 0, ansRead: 0, ansPick: 0,
    hSp1: { n: 2999 }, hSp2: 0, hSp3: { a: 2, b: 9, c: 9, d: 9 }, hBd1: { n: 2999 }, hBd2: 0, hBd3: 0, hRd1: 0, hRd2: 0, hRd3: { a: 2000, b: 300, c: 60, d: 7 }, hCn1: 0, hCn2: 0, hCn3: { c: 6, x: 4, i: 5 }, hPk1: 0, hPk2: 0, hPk3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "roman_numeral_builder" });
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
