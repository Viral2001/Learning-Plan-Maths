// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch7_viral_newtools/class8_ch7_temperature_twins.html ("Temperature Twins", M4.S28.T28.C113.2D1; the HTML's own id was class8_ch7_temperature_twins).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S28.T28.C113.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Temperature Twins board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Temperature Twins"></svg>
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
/* Temperature Twins · M4.S28.T28.C113.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 7 Proportional Reasoning.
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
var TOOL_ID = "M4.S28.T28.C113.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch7:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Temperature Twins
// KEY: temperature_twins
// PICS: hero_temp

/* NCERT Ganita Prakash Grade 8 ch 7, section 7.4 (converting units): temperature is the one conversion that is NOT a simple ratio.
   Learning object: two thermometers over ONE tube of mercury (a Celsius labelling and a Fahrenheit labelling), a slider for the Celsius reading,
   a Double button, and a table that keeps each pair of readings with F / C. The ratio keeps changing, because F = 9/5 x C + 32. */
Object.assign(STR, {
  title: ["Temperature Twins", "तापमान जुड़वाँ", "તાપમાન જોડિયાં"],
  blurb: ["Slide °C, watch °F. Does it double?", "°C खिसकाओ, °F देखो। क्या यह दोगुना होता है?", "°C સરકાવો, °F જુઓ. શું તે બમણું થાય છે?"],
  finishTitle: ["Temperature is not a simple ratio", "तापमान सीधा अनुपात नहीं है", "તાપમાન સીધો ગુણોત્તર નથી"],
  hC: ["°C", "°C", "°C"], hF: ["°F", "°F", "°F"], hR: ["F ÷ C", "F ÷ C", "F ÷ C"],
  double: ["Double", "दोगुना", "બમણું"], save: ["Save pair", "जोड़ी रखें", "જોડી રાખો"], guess: ["guess", "अनुमान", "અનુમાન"],
  ratioMoves: ["The ratio keeps changing", "अनुपात बदलता रहता है", "ગુણોત્તર બદલાતો રહે છે"],
  /* task cards */
  tSlide: ["Move the slider to {c} °C.", "स्लाइडर को {c} °C पर ले जाओ।", "સ્લાઇડરને {c} °C પર લઈ જાઓ."],
  tSlide4: ["Is 50 °C equal to 64 °F? Set 50 °C and see.", "क्या 50 °C = 64 °F है? 50 °C लगाकर देखो।", "શું 50 °C = 64 °F છે? 50 °C મૂકીને જુઓ."],
  tRead: ["Read the °F thermometer. Type the value.", "°F थर्मामीटर पढ़ो। मान लिखो।", "°F થર્મોમીટર વાંચો. કિંમત લખો."],
  tDouble: ["Press Double. Watch both thermometers.", "दोगुना दबाओ। दोनों थर्मामीटर देखो।", "બમણું દબાવો. બંને થર્મોમીટર જુઓ."],
  tSub: ["Subtract 32 from {f}. Type the result.", "{f} में से 32 घटाओ। उत्तर लिखो।", "{f} માંથી 32 બાદ કરો. જવાબ લખો."],
  tConv: ["Multiply {s} by 5/9. Type the °C reading.", "{s} को 5/9 से गुणा करो। °C लिखो।", "{s} ને 5/9 વડે ગુણો. °C લખો."],
  pRatio: ["What is F ÷ C at 0 °C?", "0 °C पर F ÷ C क्या है?", "0 °C પર F ÷ C શું છે?"],
  pDbl: ["C went from 10 to 20. Did F double?", "C 10 से 20 हुआ। क्या F दोगुना हुआ?", "C 10 થી 20 થયું. શું F બમણું થયું?"],
  pFifty: ["What does 50 °C read in °F?", "50 °C पर °F में क्या पढ़ा?", "50 °C પર °F માં શું વંચાય?"],
  /* answer buttons */
  oCant: ["Cannot divide by 0", "0 से भाग नहीं", "0 વડે ભાગ નહીં"], oIs32: ["It is 32", "यह 32 है", "તે 32 છે"], oIs0: ["It is 0", "यह 0 है", "તે 0 છે"],
  oYes: ["Yes, to 100", "हाँ, 100 हुआ", "હા, 100 થયું"], oNo32: ["No: 32 stays", "नहीं: 32 वही", "ના: 32 એ જ"], oFell: ["No, it falls", "नहीं, घटा", "ના, ઘટ્યું"],
  o64: ["64 °F", "64 °F", "64 °F"], o90: ["90 °F", "90 °F", "90 °F"], o122: ["122 °F", "122 °F", "122 °F"],
  /* the pill: what to do */
  saySlide: ["Drag the purple dot, or use − and +.", "बैंगनी बिंदु खींचो, या − और + दबाओ।", "જાંબલી બિંદુ ખેંચો, અથવા − અને + દબાવો."],
  sayRead: ["Read °F: where does the mercury stop?", "°F पढ़ो: पारा कहाँ रुका है?", "°F વાંચો: પારો ક્યાં અટક્યો?"],
  sayDouble: ["Double makes °C twice as big.", "दोगुना °C को दो गुना कर देता है।", "બમણું °C ને બમણો કરે છે."],
  saySub: ["First take away 32.", "पहले 32 घटाओ।", "પહેલાં 32 બાદ કરો."],
  sayConv: ["Now multiply by 5/9.", "अब 5/9 से गुणा करो।", "હવે 5/9 વડે ગુણો."],
  sayPick: ["Look at the table. Pick an answer.", "तालिका देखो। उत्तर चुनो।", "કોષ્ટક જુઓ. જવાબ પસંદ કરો."],
  /* the pill: things that happen */
  mSaved: ["Saved {c} °C and {f} °F.", "{c} °C और {f} °F रख लिया।", "{c} °C અને {f} °F રાખ્યું."],
  mHave: ["This pair is already in the table.", "यह जोड़ी तालिका में पहले से है।", "આ જોડી કોષ્ટકમાં પહેલેથી છે."],
  mDbl: ["°C doubled to {c}. °F is {f}, not {g}.", "°C दोगुना होकर {c}। °F {f}, {g} नहीं।", "°C બમણો થઈ {c}. °F {f}, {g} નહીં."],
  mNeedPos: ["Double needs a reading above 0.", "दोगुना के लिए 0 से ऊपर मान चाहिए।", "બમણા માટે 0 થી ઉપર કિંમત જોઈએ."],
  mTooHot: ["Too hot for this thermometer.", "इस थर्मामीटर के लिए बहुत गर्म।", "આ થર્મોમીટર માટે બહુ ગરમ."],
  /* right */
  rSlide: ["Set! {c} °C reads {f} °F.", "सेट! {c} °C पर {f} °F।", "સેટ! {c} °C પર {f} °F."],
  rRead: ["Yes! {c} °C is {f} °F.", "सही! {c} °C = {f} °F।", "સાચું! {c} °C = {f} °F."],
  rRead0: ["Yes! 0 °C is already {f} °F.", "सही! 0 °C पर ही {f} °F है।", "સાચું! 0 °C પર જ {f} °F છે."],
  rDouble: ["Doubled! {b} °C reads {f} °F.", "दोगुना! {b} °C पर {f} °F।", "બમણું! {b} °C પર {f} °F."],
  rRatio: ["Right! C is 0, so no ratio.", "सही! C शून्य है, अनुपात नहीं।", "સાચું! C શૂન્ય છે, ગુણોત્તર નહીં."],
  rDbl: ["Right! The 32 does not double.", "सही! 32 दोगुना नहीं होता।", "સાચું! 32 બમણું થતું નથી."],
  rFifty: ["Right! 50 °C is {f} °F, not 64.", "सही! 50 °C = {f} °F, 64 नहीं।", "સાચું! 50 °C = {f} °F, 64 નહીં."],
  rSub: ["Good! {f} − 32 = {s}.", "बढ़िया! {f} − 32 = {s}।", "સરસ! {f} − 32 = {s}."],
  rConv: ["{c} °C matches {f} °F. Levels agree!", "{c} °C = {f} °F। स्तर मिल गए!", "{c} °C = {f} °F. સ્તર મળી ગયા!"],
  /* miss */
  mmSlide: ["That is {a} °C. Need {c} °C.", "यह {a} °C है। {c} °C चाहिए।", "આ {a} °C છે. {c} °C જોઈએ."],
  mmRead: ["Not {a}. Read the °F side again.", "{a} नहीं। °F वाला भाग फिर पढ़ो।", "{a} નહીં. °F બાજુ ફરી વાંચો."],
  mmPress: ["Press the Double button first.", "पहले दोगुना बटन दबाओ।", "પહેલાં બમણું બટન દબાવો."],
  mmPick: ["Look at the table again.", "तालिका को फिर देखो।", "કોષ્ટક ફરી જુઓ."],
  mmSub: ["Not {a}. Take 32 away from {f}.", "{a} नहीं। {f} में से 32 घटाओ।", "{a} નહીં. {f} માંથી 32 બાદ કરો."],
  mmConv: ["{a} °C is not at the {f} °F level.", "{a} °C, {f} °F के स्तर पर नहीं है।", "{a} °C, {f} °F ના સ્તરે નથી."],
  /* answer shown */
  ansSlide: ["The slider is now at {c} °C.", "स्लाइडर अब {c} °C पर है।", "સ્લાઇડર હવે {c} °C પર છે."],
  ansRead: ["{c} °C reads {f} °F.", "{c} °C पर {f} °F है।", "{c} °C પર {f} °F છે."],
  ansDouble: ["Doubled: {b} °C reads {f} °F, not {g}.", "दोगुना: {b} °C पर {f} °F, {g} नहीं।", "બમણું: {b} °C પર {f} °F, {g} નહીં."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansSub: ["{f} − 32 = {s}.", "{f} − 32 = {s}।", "{f} − 32 = {s}."],
  ansConv: ["{s} × 5/9 = {c} °C.", "{s} × 5/9 = {c} °C।", "{s} × 5/9 = {c} °C."],
  /* hints: orienting, strategic, specific */
  hSl1: ["Watch both thermometers as you slide.", "स्लाइड करते हुए दोनों थर्मामीटर देखो।", "સ્લાઇડ કરતાં બંને થર્મોમીટર જુઓ."],
  hSl2: ["Use − and + to move one degree at a time.", "एक-एक अंश चलने के लिए − और + दबाओ।", "એક-એક અંશ ચાલવા − અને + દબાવો."],
  hSl3: ["Stop when the readout shows {c} °C.", "रीडआउट {c} °C दिखाए तब रुको।", "રીડઆઉટ {c} °C બતાવે ત્યારે અટકો."],
  hRd1: ["Look at where the mercury stops on °F.", "°F पर पारा कहाँ रुका है, देखो।", "°F પર પારો ક્યાં અટક્યો છે તે જુઓ."],
  hRd2: ["Read the number above the °F tube.", "°F नली के ऊपर की संख्या पढ़ो।", "°F નળીની ઉપરનો આંકડો વાંચો."],
  hRd3: ["Check: 9/5 × {c} + 32 gives °F.", "जाँचो: 9/5 × {c} + 32 से °F मिलता है।", "તપાસો: 9/5 × {c} + 32 થી °F મળે છે."],
  hRt1: ["Find the F ÷ C cell for 0 °C.", "0 °C के लिए F ÷ C वाला खाना देखो।", "0 °C માટે F ÷ C નું ખાનું જુઓ."],
  hRt2: ["Try 32 ÷ 0. Does it work?", "32 ÷ 0 करके देखो। क्या होता है?", "32 ÷ 0 કરી જુઓ. શું થાય છે?"],
  hRt3: ["A ratio needs C to be more than 0.", "अनुपात के लिए C का 0 से बड़ा होना ज़रूरी है।", "ગુણોત્તર માટે C 0 થી વધુ હોવું જોઈએ."],
  hDb1: ["Press Double. Compare with the first pair.", "दोगुना दबाओ। पहली जोड़ी से तुलना करो।", "બમણું દબાવો. પહેલી જોડી સાથે સરખાવો."],
  hDb2: ["F ÷ C: {a} at {c} °C, {b} at {d} °C.", "F ÷ C: {c} °C पर {a}, {d} °C पर {b}।", "F ÷ C: {c} °C પર {a}, {d} °C પર {b}."],
  hDb3: ["Compare the guess {g} with the new °F.", "अनुमान {g} को नए °F से मिलाओ।", "અનુમાન {g} ને નવા °F સાથે સરખાવો."],
  hDp1: ["Compare the two rows of the table.", "तालिका की दोनों पंक्तियाँ मिलाओ।", "કોષ્ટકની બંને હરોળ સરખાવો."],
  hDp2: ["°F = 9/5 × °C + 32. Try it for both rows.", "°F = 9/5 × °C + 32। दोनों पंक्तियों पर लगाओ।", "°F = 9/5 × °C + 32. બંને હરોળ માટે વાપરો."],
  hDp3: ["9/5 × 10 + 32 = {a}; 9/5 × 20 + 32 = {b}", "9/5 × 10 + 32 = {a}; 9/5 × 20 + 32 = {b}", "9/5 × 10 + 32 = {a}; 9/5 × 20 + 32 = {b}"],
  hFf1: ["Set the slider to 50 °C and read °F.", "स्लाइडर 50 °C पर रखकर °F पढ़ो।", "સ્લાઇડર 50 °C પર મૂકી °F વાંચો."],
  hFf2: ["Use 9/5 × °C + 32.", "9/5 × °C + 32 का उपयोग करो।", "9/5 × °C + 32 વાપરો."],
  hFf3: ["9/5 × 50 = 90. Now add 32.", "9/5 × 50 = 90। अब 32 जोड़ो।", "9/5 × 50 = 90. હવે 32 ઉમેરો."],
  hSb1: ["Going back? Take away the 32 first.", "वापस चलें? पहले 32 घटाओ।", "પાછા જઈએ? પહેલાં 32 બાદ કરો."],
  hSb2: ["Work out {f} − 32.", "{f} − 32 निकालो।", "{f} − 32 કાઢો."],
  hSb3: ["Count back 32 from {f}.", "{f} से 32 पीछे गिनो।", "{f} થી 32 પાછળ ગણો."],
  hCv1: ["Now multiply {s} by 5/9.", "अब {s} को 5/9 से गुणा करो।", "હવે {s} ને 5/9 વડે ગુણો."],
  hCv2: ["5/9 of {s}: divide by 9, then times 5.", "{s} का 5/9: 9 से भाग, फिर 5 से गुणा।", "{s} નો 5/9: 9 થી ભાગો, પછી 5 થી ગુણો."],
  hCv3: ["{s} ÷ 9 = {t}. Now {t} × 5.", "{s} ÷ 9 = {t}। अब {t} × 5।", "{s} ÷ 9 = {t}. હવે {t} × 5."],
  /* the working card */
  wForm: ["°F = 9/5 × °C + 32", "°F = 9/5 × °C + 32", "°F = 9/5 × °C + 32"],
  wNum: ["9/5 × {c} + 32 = {a} + 32 = {f}", "9/5 × {c} + 32 = {a} + 32 = {f}", "9/5 × {c} + 32 = {a} + 32 = {f}"],
  wDbl: ["Only 9/5 × C doubles. The 32 stays.", "सिर्फ़ 9/5 × C दोगुना होता है। 32 वही रहता है।", "ફક્ત 9/5 × C બમણું થાય. 32 એ જ રહે છે."],
  wBack: ["{f} − 32 = {s}", "{f} − 32 = {s}", "{f} − 32 = {s}"],
  wBack2: ["{s} × 5/9 = {c}", "{s} × 5/9 = {c}", "{s} × 5/9 = {c}"]
});

var RR = [
  { steps: ["slide", "type"], c: 25, s0: 0, kind: "set" },
  { steps: ["slide", "type", "pick"], c: 0, s0: 20, kind: "zero", pick: ["pRatio", "oCant", ["oIs32", "oCant", "oIs0"]] },
  { steps: ["slide", "double", "pick"], c: 10, s0: 30, kind: "dbl", pick: ["pDbl", "oNo32", ["oYes", "oFell", "oNo32"]] },
  { steps: ["slide", "pick"], c: 50, s0: 0, kind: "fifty", seed: [10, 25], pick: ["pFifty", "o122", ["o122", "o64", "o90"]] },
  { steps: ["sub", "conv"], f: 77, kind: "back" },
  { steps: ["sub", "conv"], f: 98.6, kind: "back" }
];
var CMIN = -10, CMAX = 60, TG = null, KNOB = null;
function rd(x) { return Math.round(x * 1e6) / 1e6; }
function f9(c) { return rd(c * 9 / 5 + 32); }
function cOf(f) { return rd((f - 32) * 5 / 9); }
function mix(a, b, t) { return a + (b - a) * t; }
function cNow(w, key) {   /* the level of the mercury this frame: the value, or part-way along an animation to it */
  var a = w.anim, v = w[key]; if (!a || a.key !== key) return v;
  var t = (now() - a.t0) / a.ms; if (t >= 1) { w.anim = null; return v; }
  return mix(a.from, a.to, ease(t));
}
function ratioOf(c) { return fmt(rd(f9(c) / c), 2); }
function addRow(w, c) {
  if (!w.rows.some(function (x) { return x.c === c; })) { w.rows.push({ c: c }); if (w.rows.length > 8) w.rows.shift(); }
  w.newest = c;
}
function setC(w, c) { c = clampN(c, CMIN, CMAX); if (c !== w.c) { w.c = c; w.dbl = null; w.anim = null; sfx.tick(); } }
function stepC(d) { var w = S.w; if (S.closed || stepId() !== "slide") return; setC(w, w.c + d); }
function setFromY(y) {
  var w = S.w, G = TG, c = clampN(Math.round(CMIN + (G.yB - y) / G.k), CMIN, CMAX), m = Math.round(c / 5) * 5;
  if (Math.abs(c - m) <= 1) c = clampN(m, CMIN, CMAX);   /* a magnet at every 5, so a finger can land on 10, 25, 50 */
  setC(w, c);
}
function doSave() {
  var w = S.w; if (S.closed || stepId() !== "slide") return;
  if (w.rows.some(function (x) { return x.c === w.c; })) { softMiss(tr("mHave")); return; }
  addRow(w, w.c); sfx.pop(); say(tr("mSaved", { c: w.c, f: f9(w.c) }), "info");
}
function doubleNow(w, glide) {   /* only a real press glides: a redraw every frame is the one thing a scripted click can miss */
  var b = w.c; w.dbl = { from: b, guess: rd(2 * f9(b)) }; addRow(w, b); w.c = 2 * b; addRow(w, w.c);
  if (glide) { w.anim = { from: b, to: w.c, t0: now(), ms: 360, key: "c" }; tween(380); }
}
function doDouble() {
  var w = S.w; if (S.closed || stepId() !== "double" || w.dbl) return;
  if (w.c <= 0) { softMiss(tr("mNeedPos")); return; }
  if (w.c * 2 > CMAX) { softMiss(tr("mTooHot")); return; }
  doubleNow(w, true); sfx.fold(); say(tr("mDbl", { c: w.c, f: f9(w.c), g: w.dbl.guess }), "info");
}
function undoDouble() { var w = S.w; if (S.closed || !w.dbl) return; w.c = w.dbl.from; w.dbl = null; w.anim = null; sfx.tick(); say(tr("sayDouble")); }
function typeKey(k) {
  var w = S.w, t = w.txt || ""; if (S.closed) return;
  if (k === ".") { if (t.indexOf(".") >= 0) return; if (!t) t = "0"; }
  else if (t === "0") t = "";
  if (t.length >= 5) return; w.txt = t + k; sfx.tick();
}
function backspace() { var w = S.w; if (S.closed) return; w.txt = (w.txt || "").slice(0, -1); sfx.tick(); }
function typed(w) { var v = parseFloat(w.txt); return isNaN(v) ? null : v; }
function ansOf(r, id) { return id === "type" ? f9(r.c) : id === "sub" ? rd(r.f - 32) : cOf(r.f); }
function ratioMoves(w) {
  var seen = {}, n = 0; w.rows.forEach(function (x) { if (x.c !== 0) { var k = ratioOf(x.c); if (!seen[k]) { seen[k] = 1; n++; } } }); return n >= 2;
}

function geom(bw, bh, typing) {
  var bottom = typing ? bh - 164 : bh - 44, br = 30, bcy = bottom - br - 2, yB = bcy - 12, yT = 132;
  return { Cx: 180, Fx: 480, tw: 44, yT: yT, yB: yB, bcy: bcy, br: br, k: (yB - yT) / (CMAX - CMIN), bottom: bottom };
}
function yOfC(G, c) { return G.yB - (clampN(c, CMIN, CMAX) - CMIN) * G.k; }
function marksC(G) { var out = [], lab = G.k * 20 >= 46 ? [0, 20, 40, 60] : [0, 30, 60], c; for (c = CMIN; c <= CMAX; c += 10) out.push({ c: c, text: lab.indexOf(c) >= 0 ? String(c) : null }); return out; }
function marksF(G) { var out = [], lab = G.k * 22.2 >= 46 ? [40, 80, 120] : [40, 120], f; for (f = 20; f <= 140; f += 20) out.push({ c: cOf(f), text: lab.indexOf(f) >= 0 ? String(f) : null }); return out; }
function tube(g, G, x, lvl, side, col, marks) {   /* glass outline, mercury, ticks; side -1 = numbers on the left, +1 = on the right */
  var hw = G.tw / 2, y0 = G.yT - 14, ym = yOfC(G, lvl);
  el("rect", { x: x - hw, y: y0, width: G.tw, height: G.bcy - y0, rx: hw, fill: "#9AA7B8" }, g);
  el("circle", { cx: x, cy: G.bcy, r: G.br, fill: "#9AA7B8" }, g);
  el("rect", { x: x - hw + 4, y: y0 + 4, width: G.tw - 8, height: G.bcy - y0 - 4, rx: hw - 4, fill: "#fff" }, g);
  el("circle", { cx: x, cy: G.bcy, r: G.br - 4, fill: "#fff" }, g);
  el("rect", { x: x - 8, y: ym, width: 16, height: G.bcy - ym, rx: 8, fill: C.coral }, g);
  el("circle", { cx: x, cy: G.bcy, r: G.br - 10, fill: C.coral }, g);
  marks.forEach(function (m) {
    var yy = yOfC(G, m.c), len = m.text ? 16 : 9, x0 = x + side * hw;
    gline(g, [x0, yy], [x0 + side * len, yy], col, m.text ? 4 : 3);
    if (m.text) txt(g, m.text, x + side * (hw + 24), yy + 11, { size: "micro", weight: REG, anchor: side < 0 ? "end" : "start", fill: col });
  });
}
function drawTable(g, w, x, y, tw, bottom) {
  var headH = 50, rowH = 46, n = Math.max(2, Math.min(5, Math.floor((bottom - y - headH - 14) / rowH))), th = headH + n * rowH + 14, rows = w.rows.slice(-n);
  var cx = [x + tw * 0.17, x + tw * 0.5, x + tw * 0.83];
  el("rect", { x: x, y: y, width: tw, height: th, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  [["hC", C.accentDark], ["hF", C.purple], ["hR", C.ink]].forEach(function (h, j) { txt(g, tr(h[0]), cx[j], y + 36, { size: "micro", anchor: "middle", fill: h[1] }); });
  gline(g, [x + 16, y + headH], [x + tw - 16, y + headH], C.hair, 3);
  rows.forEach(function (rw, k) {
    var ry = y + headH + k * rowH, ty = ry + rowH / 2 + 11, f = f9(rw.c);
    if (rw.c === w.newest) el("rect", { x: x + 8, y: ry + 2, width: tw - 16, height: rowH - 4, rx: 12, fill: C.accentPale }, g);
    txt(g, fmt(rw.c, 1), cx[0], ty, { size: "micro", weight: REG, anchor: "middle", fill: C.accentDark });
    txt(g, fmt(f, 1), cx[1], ty, { size: "micro", weight: REG, anchor: "middle", fill: C.purple });
    txt(g, rw.c === 0 ? "–" : ratioOf(rw.c), cx[2], ty, { size: "micro", anchor: "middle", fill: rw.c === 0 ? C.coralDark : C.ink });
  });
  var msg = tr("ratioMoves"), cy = y + th + 38;
  if (ratioMoves(w) && cy + 24 <= bottom && measure(msg, T.micro) + 34 <= tw) chip(g, x + tw / 2, cy, msg, { size: "micro", fill: C.warmPale, stroke: C.warm, ink: C.warmDark });
}
function workRow(g, x, y, ww, lbl, val, unit, active, done) {
  var h = 92, lw = measure(lbl, T.prompt), bx = x + 32 + lw + 22, bw2 = 210;
  el("rect", { x: x, y: y, width: ww, height: h, rx: 24, fill: done ? C.goodPale : "#fff", stroke: done ? C.good : active ? C.purple : C.hair, "stroke-width": active || done ? 5 : 3 }, g);
  txt(g, lbl, x + 32, y + h / 2 + T.prompt * 0.35, { size: "prompt", fill: C.ink });
  el("rect", { x: bx, y: y + 14, width: bw2, height: h - 28, rx: 16, fill: "#fff", stroke: done ? C.good : C.purple, "stroke-width": 4 }, g);
  txt(g, val, bx + bw2 / 2, y + h / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: done ? C.goodDark : val === "?" ? C.inkSoft : C.ink, maxw: bw2 - 20, sizes: ["xl", "prompt", "label"] });
  if (unit) txt(g, unit, bx + bw2 + 18, y + h / 2 + T.prompt * 0.35, { size: "prompt", fill: C.ink });
}
function drawKeys(g, bw, bh) {
  var py = bh - 148, x0 = 44, tot = bw - 88, kg = 8, kw = (tot - 11 * kg) / 12, keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", ".", "back"];
  keys.forEach(function (key, n) {
    var x = x0 + n * (kw + kg);
    if (key === "back") mkIconBtn(g, "k:back", "delete", x, py, kw, 104, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
      el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
    }, null, backspace, { kind: "ghost", disabled: S.closed });
    else bbtn(g, "k:" + (key === "." ? "dot" : key), key, x, py, kw, 104, key, function () { typeKey(key); }, { kind: "ghost", size: "xl", disabled: S.closed });
  });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    return { c: r.f != null ? null : r.s0, cShow: null, txt: "", rows: (r.seed || []).map(function (c) { return { c: c }; }), newest: null, dbl: null, anim: null, drag: false };
  },
  task: function (r, id) {
    if (id === "slide") return r.kind === "fifty" ? tr("tSlide4") : tr("tSlide", { c: r.c });
    if (id === "type") return tr("tRead");
    if (id === "double") return tr("tDouble");
    if (id === "sub") return tr("tSub", { f: fmt(r.f, 1) });
    if (id === "conv") return tr("tConv", { s: fmt(rd(r.f - 32), 1) });
    return tr(r.pick[0]);
  },
  say: function (r, id) { return id === "slide" ? tr("saySlide") : id === "type" ? tr("sayRead") : id === "double" ? tr("sayDouble") : id === "sub" ? tr("saySub") : id === "conv" ? tr("sayConv") : tr("sayPick"); },
  ready: function (r, id, w) {
    if (id === "double") return !!w.dbl;
    if (id === "type" || id === "sub" || id === "conv") return typed(w) != null;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "slide") { if (w.c === r.c) { addRow(w, w.c); return null; } return { a: w.c }; }
    if (id === "double") return w.dbl ? null : { a: 0 };
    var v = typed(w), ok = Math.abs(v - ansOf(r, id)) < 1e-6;
    if (id === "conv") { w.cShow = clampN(v, CMIN, CMAX); }
    if (ok) return null;
    w.txt = ""; return { a: fmt(v, 2) };
  },
  reveal: function (r, id, w) {
    if (id === "slide") { w.c = r.c; w.dbl = null; addRow(w, r.c); }
    if (id === "double") { if (!w.dbl) { w.c = r.c; doubleNow(w); } }
    if (id === "type" || id === "sub" || id === "conv") w.txt = fmt(ansOf(r, id), 1);
    if (id === "conv") w.cShow = ansOf(r, id);
  },
  onStep: function (r, id, w) { w.txt = ""; },
  pick: function (r) { var p = r.pick; return { opts: p[2].map(function (k) { return tr(k); }), ans: tr(p[1]) }; },
  truth: function (r) { return r.pick ? tr(r.pick[1]) : r.f != null ? fmt(cOf(r.f), 1) + " °C" : fmt(f9(r.c), 1) + " °F"; },
  msg: function (r, id, kind, j) {
    var c = r.c, f = c != null ? f9(c) : 0;
    if (id === "slide") return kind === "right" ? tr("rSlide", { c: c, f: f }) : kind === "ans" ? tr("ansSlide", { c: c }) : tr("mmSlide", { a: j ? j.a : 0, c: c });
    if (id === "type") return kind === "right" ? tr(r.kind === "zero" ? "rRead0" : "rRead", { c: c, f: f }) : kind === "ans" ? tr("ansRead", { c: c, f: f }) : tr("mmRead", { a: j ? j.a : 0 });
    if (id === "double") return kind === "miss" ? tr("mmPress") : kind === "right" ? tr("rDouble", { b: 2 * c, f: f9(2 * c) }) : tr("ansDouble", { b: 2 * c, f: f9(2 * c), g: rd(2 * f) });
    if (id === "sub") return kind === "right" ? tr("rSub", { f: fmt(r.f, 1), s: fmt(rd(r.f - 32), 1) }) : kind === "ans" ? tr("ansSub", { f: fmt(r.f, 1), s: fmt(rd(r.f - 32), 1) }) : tr("mmSub", { a: j ? j.a : 0, f: fmt(r.f, 1) });
    if (id === "conv") return kind === "right" ? tr("rConv", { c: fmt(cOf(r.f), 1), f: fmt(r.f, 1) }) : kind === "ans" ? tr("ansConv", { s: fmt(rd(r.f - 32), 1), c: fmt(cOf(r.f), 1) }) : tr("mmConv", { a: j ? j.a : 0, f: fmt(r.f, 1) });
    if (kind === "right") return r.kind === "zero" ? tr("rRatio") : r.kind === "dbl" ? tr("rDbl") : tr("rFifty", { f: f9(50) });
    return kind === "ans" ? tr("ansPick") : tr("mmPick");
  },
  hints: function (r, id) {
    var c = r.c, s = r.f != null ? rd(r.f - 32) : 0;
    if (id === "slide") return [tr("hSl1"), tr("hSl2"), tr("hSl3", { c: c })];
    if (id === "type") return [tr("hRd1"), tr("hRd2"), tr("hRd3", { c: c })];
    if (id === "double") return [tr("hDb1"), tr("hDb2", { a: ratioOf(c), b: ratioOf(2 * c), c: c, d: 2 * c }), tr("hDb3", { g: rd(2 * f9(c)) })];
    if (id === "sub") return [tr("hSb1"), tr("hSb2", { f: fmt(r.f, 1) }), tr("hSb3", { f: fmt(r.f, 1) })];
    if (id === "conv") return [tr("hCv1", { s: fmt(s, 1) }), tr("hCv2", { s: fmt(s, 1) }), tr("hCv3", { s: fmt(s, 1), t: fmt(rd(s / 9), 1) })];
    if (r.kind === "zero") return [tr("hRt1"), tr("hRt2"), tr("hRt3")];
    if (r.kind === "dbl") return [tr("hDp1"), tr("hDp2"), tr("hDp3", { a: f9(10), b: f9(20) })];
    return [tr("hFf1"), tr("hFf2"), tr("hFf3")];
  },
  working: function (r) {
    function num(c) { return tr("wNum", { c: c, a: rd(c * 9 / 5), f: f9(c) }); }
    if (r.f != null) return [tr("wBack", { f: fmt(r.f, 1), s: fmt(rd(r.f - 32), 1) }), tr("wBack2", { s: fmt(rd(r.f - 32), 1), c: fmt(cOf(r.f), 1) })];
    if (r.kind === "dbl") return [num(10), num(20), tr("wDbl")];
    return [tr("wForm"), num(r.c)];
  },
  snap: function (r, w, id) {
    var conv = r.f != null;
    return { celsius: conv ? w.cShow : w.c, fahrenheit: conv ? r.f : f9(w.c), typed: w.txt || "", doubled: !!w.dbl, cardIndex: S.i,
      table: w.rows.map(function (x) { return { celsius: x.c, fahrenheit: f9(x.c) }; }) };
  },
  solve: function (r, id, w) {
    if (id === "slide") { w.c = r.c; w.dbl = null; w.anim = null; }
    else if (id === "double") { if (!w.dbl) { w.c = r.c; doubleNow(w); } }
    else if (id === "type" || id === "sub" || id === "conv") w.txt = fmt(ansOf(r, id), 1);
  },
  wrong: function (r, id, w) {
    if (id === "slide") { w.c = r.c === 0 ? 5 : r.c - 5; w.dbl = null; w.anim = null; }
    else if (id === "type" || id === "sub" || id === "conv") w.txt = "999";
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, G = TG; if (stepId() !== "slide" || !G) return;
    if (kind === "down") { if (name === "slide" || (Math.abs(x - G.Cx) < 70 && y > G.yT - 30 && y < G.bcy + 10)) { w.drag = true; setFromY(y); } }
    else if (kind === "move" && w.drag) setFromY(y);
    else if (kind === "up" || kind === "cancel") w.drag = false;
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), conv = r.f != null, typing = id === "type" || id === "sub" || id === "conv", G = geom(bw, bh, typing);
    TG = G;
    var cl, fl, cTxt, fTxt;
    if (conv) { fl = cOf(r.f); cl = w.cShow == null ? null : cNow(w, "cShow"); cTxt = w.cShow == null ? "? °C" : fmt(w.cShow, 1) + " °C"; fTxt = fmt(r.f, 1) + " °F"; }
    else { cl = fl = cNow(w, "c"); cTxt = fmt(w.c, 1) + " °C"; fTxt = fmt(f9(w.c), 1) + " °F"; }
    tube(g, G, G.Cx, cl == null ? CMIN : cl, -1, C.accentDark, marksC(G));
    tube(g, G, G.Fx, fl, 1, C.purple, marksF(G));
    /* the level of each mercury, carried across the gap: blue for °C, purple for °F (one line when they agree) */
    var x1 = G.Cx + G.tw / 2 + 6, x2 = G.Fx - G.tw / 2 - 6, yc = cl == null ? null : yOfC(G, cl), yf = yOfC(G, fl);
    if (yc != null) gline(g, [x1, yc], [x2, yc], C.accent, 4, "10 10");
    if (yc == null || Math.abs(yc - yf) > 2) gline(g, [x1, yf], [x2, yf], C.purple, 4, "10 10");
    if (w.dbl) {   /* where the first pair was, and where doubling the °F would have gone */
      var yb = yOfC(G, w.dbl.from), yg = yOfC(G, cOf(w.dbl.guess)), gt = tr("guess") + " " + fmt(w.dbl.guess, 1), gw = measure(gt, T.micro) + 34;
      gline(g, [x1, yb], [x2, yb], "#B8C4D4", 3, "2 9");
      gline(g, [G.Fx - G.tw / 2 - 30, yg], [G.Fx + G.tw / 2 + 10, yg], C.coralDark, 5, "6 8");
      chip(g, G.Fx - G.tw / 2 - 36 - gw / 2, yg, gt, { size: "micro", fill: "#FBE3DE", stroke: C.coralDark, ink: C.coralDark });
    }
    chip(g, G.Cx, 72, cTxt, { size: "label", minw: 170, h: 52, stroke: C.accent, ink: C.accentDark });
    chip(g, G.Fx, 72, fTxt, { size: "label", minw: 170, h: 52, stroke: C.purple, ink: C.purple });
    var tx = 620, px = bw - 44 - 330;
    if (conv) {
      var s = rd(r.f - 32), ww = bw - 44 - tx;
      workRow(g, tx, 56, ww, fmt(r.f, 1) + " − 32 =", id === "sub" ? (w.txt || "?") : fmt(s, 1), "", id === "sub", id === "conv");
      if (id === "conv") workRow(g, tx, 164, ww, fmt(s, 1) + " × 5/9 =", w.txt || "?", "°C", !S.closed, S.closed);
    } else drawTable(g, w, tx, 44, pk ? bw - 44 - tx : 450, G.bottom);
    if (id === "slide") {
      stepper(g, "c", px, 56, 330, 104, fmt(w.c, 0) + " °C", function () { stepC(-1); }, function () { stepC(1); }, { off: S.closed, minusOff: w.c <= CMIN, plusOff: w.c >= CMAX });
      bbtn(g, "save", "Save pair", px, 172, 330, 104, tr("save"), doSave, { kind: "ghost", size: "prompt", disabled: S.closed });
    } else if (id === "double") {
      bbtn(g, "dbl", "Double", px, 56, 330, 104, tr("double"), doDouble, { kind: "primary", size: "prompt", disabled: S.closed || !!w.dbl });
      bbtn(g, "undo", "Undo", px, 172, 330, 104, tr("undo"), undoDouble, { kind: "ghost", size: "prompt", disabled: S.closed || !w.dbl });
    } else if (id === "type") {
      el("rect", { x: px, y: 56, width: 330, height: 104, rx: 26, fill: "#fff", stroke: C.purple, "stroke-width": 5 }, g);
      txt(g, (w.txt || "?") + " °F", px + 165, 56 + 52 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: w.txt ? C.ink : C.inkSoft, maxw: 300, sizes: ["xl", "prompt", "label"] });
    }
    if (typing) drawKeys(g, bw, bh);
    KNOB = null;
    if (id === "slide" && !S.closed) {   /* the slider knob: drawn LAST so nothing sits on top of it */
      var ky = yOfC(G, cNow(w, "c")), kx = G.Cx, hg = grp(g, { "data-drag": "slide" }); KNOB = [kx, ky];
      el("circle", { cx: kx, cy: ky, r: 54, fill: "transparent" }, hg);
      el("circle", { cx: kx, cy: ky, r: 27, fill: C.purple, stroke: "#fff", "stroke-width": 4 }, hg);
      el("path", { d: "M" + (kx - 9) + " " + (ky - 4) + " L" + kx + " " + (ky - 14) + " L" + (kx + 9) + " " + (ky - 4) + " M" + (kx - 9) + " " + (ky + 4) + " L" + kx + " " + (ky + 14) + " L" + (kx + 9) + " " + (ky + 4), fill: "none", stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }, hg);
    }
  },
  geo: function () { var G = TG || {}, w = S.w; return { Cx: G.Cx, Fx: G.Fx, yT: G.yT, yB: G.yB, k: G.k, knob: KNOB, c: w.c, cShow: w.cShow, rows: w.rows.length, txt: w.txt, dbl: w.dbl }; },
  pillKeys: { saySlide: 0, sayRead: 0, sayDouble: 0, saySub: 0, sayConv: 0, sayPick: 0, mSaved: { c: 50, f: 122 }, mHave: 0, mDbl: { c: 20, f: 68, g: 100 }, mNeedPos: 0, mTooHot: 0,
    rSlide: { c: 25, f: 77 }, rRead: { c: 25, f: 77 }, rRead0: { f: 32 }, rDouble: { b: 20, f: 68 }, rRatio: 0, rDbl: 0, rFifty: { f: 122 }, rSub: { f: 98.6, s: 66.6 }, rConv: { c: 37, f: 98.6 },
    mmSlide: { a: -10, c: 25 }, mmRead: { a: "999" }, mmPress: 0, mmPick: 0, mmSub: { a: "999", f: 98.6 }, mmConv: { a: "999", f: 98.6 },
    ansSlide: { c: 25 }, ansRead: { c: 25, f: 77 }, ansDouble: { b: 20, f: 68, g: 100 }, ansPick: 0, ansSub: { f: 98.6, s: 66.6 }, ansConv: { s: 66.6, c: 37 },
    hSl1: 0, hSl2: 0, hSl3: { c: 25 }, hRd1: 0, hRd2: 0, hRd3: { c: 25 }, hRt1: 0, hRt2: 0, hRt3: 0, hDb1: 0, hDb2: { a: 5, b: 3.4, c: 10, d: 20 }, hDb3: { g: 100 },
    hDp1: 0, hDp2: 0, hDp3: { a: 50, b: 68 }, hFf1: 0, hFf2: 0, hFf3: 0, hSb1: 0, hSb2: { f: 98.6 }, hSb3: { f: 98.6 }, hCv1: { s: 66.6 }, hCv2: { s: 66.6 }, hCv3: { s: 66.6, t: 7.4 } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "temperature_twins" });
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
