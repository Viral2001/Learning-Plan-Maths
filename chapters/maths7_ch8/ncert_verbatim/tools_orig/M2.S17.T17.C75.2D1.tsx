// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch8_viral_newtools/class7_ch8_reciprocal_flipper.html ("Reciprocal Flipper", M2.S17.T17.C75.2D1; the HTML's own id was class7_ch8_reciprocal_flipper).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S17.T17.C75.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Reciprocal Flipper board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Reciprocal Flipper"></svg>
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
/* Reciprocal Flipper · M2.S17.T17.C75.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 8 Working with Fractions.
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
var TOOL_ID = "M2.S17.T17.C75.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch8:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Reciprocal Flipper
// KEY: reciprocal_flipper
// PICS: hero_flip

/* NCERT Ganita Prakash Grade 7 ch 8, "Dividing Fractions with Reciprocals": a/b / (c/d) = a/b x d/c.
   Learning object: the FLIP. Two cards on a table with a division sign between them; the divisor card carries a Flip button. The child guesses the
   reciprocal, flips the card like a coin (the sign turns into x and the check line fills with divisor x reciprocal = 1), cancels common factors,
   multiplies, and multiplies back to see the dividend return. Flipping the wrong card (or both) is allowed and the check line shows it does not fit. */
Object.assign(STR, {
  title: ["Reciprocal Flipper", "व्युत्क्रम पलटो", "વ્યસ્ત ફેરવો"],
  blurb: ["Flip the divisor. Turn ÷ into ×.", "भाजक को पलटो। ÷ को × बनाओ।", "ભાજકને ફેરવો. ÷ ને × બનાવો."],
  finishTitle: ["Dividing by flipping the divisor", "भाजक पलटकर भाग करना", "ભાજક ફેરવીને ભાગાકાર"],
  tFlip: ["Guess the reciprocal of {f}. Then flip it.", "{f} का व्युत्क्रम सोचो। फिर पलटो।", "{f} નો વ્યસ્ત ધારો. પછી ફેરવો."],
  tMul: ["Multiply to find {a} ÷ {b}.", "गुणा करके {a} ÷ {b} निकालो।", "ગુણાકાર કરીને {a} ÷ {b} શોધો."],
  tWrong: ["Flip the dividend {a}. Does it fit?", "भाज्य {a} को पलटो। क्या यह ठीक है?", "ભાજ્ય {a} ને ફેરવો. શું તે બંધબેસે?"],
  tConvert: ["Change both mixed fractions to fractions.", "दोनों मिश्र भिन्नों को भिन्न बनाओ।", "બંને મિશ્ર અપૂર્ણાંકને અપૂર્ણાંક બનાવો."],
  tFind: ["Find a divisor that flips to itself.", "ऐसा भाजक ढूँढो जो पलटकर वही रहे।", "એવો ભાજક શોધો જે ફેરવતાં એ જ રહે."],
  pT: ["A fraction times its reciprocal is…", "भिन्न × उसका व्युत्क्रम = …", "અપૂર્ણાંક × તેનો વ્યસ્ત = …"],
  pM: ["Write {q} as a mixed fraction.", "{q} को मिश्र भिन्न में लिखो।", "{q} ને મિશ્ર અપૂર્ણાંકમાં લખો."],
  pW: ["Which card did we turn over?", "हमने कौन-सा पत्ता पलटा?", "આપણે કયું પત્તું ફેરવ્યું?"],
  pS: ["Which number is its own reciprocal?", "कौन-सी संख्या अपना ही व्युत्क्रम है?", "કઈ સંખ્યા પોતાનો જ વ્યસ્ત છે?"],
  oZero: ["0", "0", "0"], oOne: ["1", "1", "1"], oSame: ["The same fraction", "वही भिन्न", "એ જ અપૂર્ણાંક"],
  oDivisor: ["The divisor", "भाजक", "ભાજક"], oDividend: ["The dividend", "भाज्य", "ભાજ્ય"], oBoth: ["Both cards", "दोनों पत्ते", "બંને પત્તાં"],
  cDivd: ["Dividend", "भाज्य", "ભાજ્ય"], cDivr: ["Divisor", "भाजक", "ભાજક"], cFlipped: ["Flipped", "पलटा हुआ", "ફેરવેલું"],
  flipW: ["Flip", "पलटो", "ફેરવો"], guessW: ["Your guess", "तुम्हारा अनुमान", "તમારો અંદાજ"],
  topW: ["Top", "अंश", "અંશ"], botW: ["Bottom", "हर", "છેદ"],
  lineW: ["Check line", "जाँच रेखा", "ચકાસણી રેખા"],
  emptyLine: ["Flip a card. The line fills in.", "कोई पत्ता पलटो। रेखा भरेगी।", "પત્તું ફેરવો. રેખા ભરાશે."],
  testLine: ["Multiply back to test your answer.", "वापस गुणा करके उत्तर परखो।", "પાછું ગુણાકાર કરીને જવાબ ચકાસો."],
  testW: ["Multiply back", "वापस गुणा करो", "પાછું ગુણાકાર કરો"],
  yesFit: ["It fits", "ठीक बैठता है", "બંધબેસે છે"], noFit: ["Does not fit", "ठीक नहीं बैठता", "બંધબેસતું નથી"],
  fitQ: ["Does it fit?", "क्या ठीक बैठता है?", "શું બંધબેસે છે?"],
  capMul: ["{a} ÷ {b} becomes {a} × {f}", "{a} ÷ {b} बनता है {a} × {f}", "{a} ÷ {b} બને છે {a} × {f}"],
  bkOk: ["Back to the dividend!", "भाज्य वापस मिल गया!", "ભાજ્ય પાછો મળ્યો!"], bkNo: ["Not the dividend yet", "अभी भाज्य नहीं मिला", "હજી ભાજ્ય નથી મળ્યો"],
  sameW: ["Same number!", "वही संख्या!", "એ જ સંખ્યા!"], diffW: ["Not the same", "वही नहीं", "એ જ નથી"],
  sayFlip: ["Type your guess, then flip the divisor.", "अनुमान लिखो, फिर भाजक पलटो।", "અંદાજ લખો, પછી ભાજક ફેરવો."],
  sayMul: ["Multiply. Then test it by going back.", "गुणा करो। फिर वापस जाकर परखो।", "ગુણાકાર કરો. પછી પાછા જઈ ચકાસો."],
  sayCancel: ["Tap two numbers to cancel. Then multiply.", "काटने को दो संख्याएँ दबाओ। फिर गुणा।", "છેદ ઉડાડવા બે સંખ્યા ટેપ કરો."],
  sayWrong: ["Flip the dividend. Read the check line.", "भाज्य पलटो। जाँच रेखा पढ़ो।", "ભાજ્ય ફેરવો. ચકાસણી રેખા વાંચો."],
  sayConvert: ["Type the top number of each fraction.", "हर भिन्न का अंश लिखो।", "દરેક અપૂર્ણાંકનો અંશ લખો."],
  sayFind: ["Type a divisor, then flip it.", "भाजक लिखो, फिर पलटो।", "ભાજક લખો, પછી ફેરવો."],
  sayPick: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  mGuessFirst: ["Type your guess first.", "पहले अपना अनुमान लिखो।", "પહેલાં તમારો અંદાજ લખો."],
  mLong: ["Three digits at most.", "अधिकतम तीन अंक।", "વધુમાં વધુ ત્રણ અંક."],
  mFill: ["Type the top and the bottom first.", "पहले अंश और हर लिखो।", "પહેલાં અંશ અને છેદ લખો."],
  mFlipV: ["÷ turns into ×. The line makes 1!", "÷ बना ×। रेखा से 1 मिला!", "÷ બન્યો ×. રેખાથી 1 મળ્યો!"],
  mFlipD: ["That makes {x}, not 1. Try the divisor.", "इससे {x} मिला, 1 नहीं। भाजक आज़माओ।", "આથી {x} મળ્યું, 1 નહીં. ભાજક અજમાવો."],
  mNot1: ["{x} is not 1. It does not fit.", "{x} है, 1 नहीं। ठीक नहीं बैठता।", "{x} છે, 1 નહીં. બંધબેસતું નથી."],
  mBoth: ["That check gives {x}, not {a}.", "जाँच से {x} मिला, {a} नहीं।", "ચકાસણીથી {x} મળ્યું, {a} નહીં."],
  mCancel: ["Cancelled {g}!", "{g} कट गया!", "{g} છેદ ઉડ્યો!"],
  mNoCommon: ["No common factor in that pair.", "इस जोड़ी में उभयनिष्ठ गुणनखंड नहीं।", "આ જોડીમાં સામાન્ય અવયવ નથી."],
  mTypeFirst: ["Type your quotient first.", "पहले भागफल लिखो।", "પહેલાં ભાગફળ લખો."],
  rFlip: ["{f} flips to {g}. {f} × {g} = 1.", "{f} पलटकर {g}। {f} × {g} = 1।", "{f} ફેરવતાં {g}. {f} × {g} = 1."],
  rMul: ["{a} ÷ {b} = {q}. It checks out!", "{a} ÷ {b} = {q}। जाँच ठीक है!", "{a} ÷ {b} = {q}. ચકાસણી બરાબર!"],
  rWrong: ["Right. Only the divisor's flip fits.", "सही। सिर्फ़ भाजक का पलटना ठीक है।", "સાચું. ફક્ત ભાજકનું ફેરવવું બંધબેસે."],
  rConvert: ["{x} and {y}. Now both are fractions.", "{x} और {y}। अब दोनों भिन्न हैं।", "{x} અને {y}. હવે બંને અપૂર્ણાંક છે."],
  rFind: ["{n}/{d} flips to itself. It is 1!", "{n}/{d} पलटकर वही रहा। यह 1 है!", "{n}/{d} ફેરવતાં એ જ રહ્યું. તે 1 છે!"],
  rPT: ["Right! A fraction × its flip is 1.", "सही! भिन्न × उसका व्युत्क्रम = 1।", "સાચું! અપૂર્ણાંક × તેનો વ્યસ્ત = 1."],
  rPM: ["Right! {q} is {m}.", "सही! {q} = {m}।", "સાચું! {q} = {m}."],
  rPW: ["Right! We turn over the divisor.", "सही! हम भाजक को पलटते हैं।", "સાચું! આપણે ભાજકને ફેરવીએ છીએ."],
  rPS: ["Right! 1 is its own reciprocal.", "सही! 1 अपना ही व्युत्क्रम है।", "સાચું! 1 પોતાનો જ વ્યસ્ત છે."],
  xSide: ["Turn over only the divisor card.", "सिर्फ़ भाजक का पत्ता पलटो।", "ફક્ત ભાજકનું પત્તું ફેરવો."],
  xGuess: ["Not quite. Match your guess to the card.", "ठीक नहीं। अनुमान को पत्ते से मिलाओ।", "બરાબર નથી. અંદાજ પત્તા સાથે મેળવો."],
  xLow: ["Same value. Cancel to the lowest form.", "मान वही है। सरलतम रूप बनाओ।", "કિંમત એ જ છે. સાદું રૂપ બનાવો."],
  xMul: ["Not yet. Multiply back to get {a}.", "अभी नहीं। वापस गुणा से {a} पाओ।", "હજી નહીં. પાછા ગુણાકારથી {a} મેળવો."],
  xWrong: ["Read the line again. Is it 1?", "रेखा फिर पढ़ो। क्या यह 1 है?", "રેખા ફરી વાંચો. શું તે 1 છે?"],
  xConvert: ["Check both: whole × bottom + top.", "दोनों जाँचो: पूर्ण × हर + अंश।", "બંને તપાસો: પૂર્ણ × છેદ + અંશ."],
  xFind: ["{n}/{d} flips to {d}/{n}. Not the same.", "{n}/{d} पलटकर {d}/{n}। वही नहीं।", "{n}/{d} ફેરવતાં {d}/{n}. એ જ નથી."],
  xPick: ["Look at the board again.", "बोर्ड को फिर देखो।", "બોર્ડ ફરી જુઓ."],
  aFlip: ["The reciprocal of {f} is {g}.", "{f} का व्युत्क्रम {g} है।", "{f} નો વ્યસ્ત {g} છે."],
  aMul: ["Answer: {a} ÷ {b} = {q}.", "उत्तर: {a} ÷ {b} = {q}।", "જવાબ: {a} ÷ {b} = {q}."],
  aWrong: ["Only the divisor's flip makes 1.", "सिर्फ़ भाजक का पलटना 1 देता है।", "ફક્ત ભાજકનું ફેરવવું 1 આપે છે."],
  aConvert: ["It is {x} and {y}.", "यह {x} और {y} है।", "તે {x} અને {y} છે."],
  aFind: ["Any n/n works, like 1/1 or 2/2.", "कोई भी n/n चलेगा, जैसे 1/1, 2/2।", "કોઈપણ n/n ચાલશે, જેમ કે 1/1, 2/2."],
  aPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hF1: ["Which of the two fractions do we turn over?", "दोनों में से किसे पलटना है?", "બેમાંથી કોને ફેરવવાનું છે?"],
  hF2: ["Turn over the divisor, the one after ÷.", "भाजक को पलटो, जो ÷ के बाद है।", "ભાજકને ફેરવો, જે ÷ પછી છે."],
  hF3: ["Swap its top and bottom numbers.", "इसका अंश और हर बदल दो।", "તેના અંશ અને છેદ અદલાબદલી કરો."],
  hM1: ["Change the sign ÷ into ×.", "चिह्न ÷ को × बना दो।", "ચિહ્ન ÷ ને × બનાવો."],
  hM2: ["Multiply the dividend by the flipped card.", "भाज्य को पलटे पत्ते से गुणा करो।", "ભાજ્યને ફેરવેલા પત્તા સાથે ગુણો."],
  hM3: ["Multiply the tops, then the bottoms.", "पहले अंश, फिर हर गुणा करो।", "પહેલાં અંશ, પછી છેદનો ગુણાકાર કરો."],
  hC1: ["Is any top number also a bottom number?", "क्या कोई अंश किसी हर जैसा है?", "શું કોઈ અંશ કોઈ છેદ જેવો છે?"],
  hC2: ["Tap the two matching numbers to cancel.", "मेल खाती दो संख्याएँ दबाकर काटो।", "મળતી બે સંખ્યા ટેપ કરીને છેદ ઉડાડો."],
  hC3: ["Cancel the two {g}s. Then multiply.", "दोनों {g} काटो। फिर गुणा करो।", "બંને {g} છેદ ઉડાડો. પછી ગુણાકાર."],
  hW1: ["Flip the dividend card and read the line.", "भाज्य का पत्ता पलटो, रेखा पढ़ो।", "ભાજ્યનું પત્તું ફેરવો, રેખા વાંચો."],
  hW2: ["A flip that fits makes exactly 1.", "जो पलटना ठीक बैठे, वह ठीक 1 देता है।", "જે ફેરવવું બંધબેસે તે બરાબર 1 આપે."],
  hW3: ["Only the divisor's flip made 1 before.", "पहले सिर्फ़ भाजक का पलटना 1 देता था।", "પહેલાં ફક્ત ભાજકનું ફેરવવું 1 આપતું."],
  hV1: ["Turn each whole into equal parts first.", "पहले हर पूर्ण के बराबर भाग बनाओ।", "પહેલાં દરેક પૂર્ણના સરખા ભાગ બનાવો."],
  hV2: ["Whole × bottom + top: {w} × {b} + {t} = ?", "पूर्ण × हर + अंश: {w} × {b} + {t} = ?", "પૂર્ણ × છેદ + અંશ: {w} × {b} + {t} = ?"],
  hV3: ["Same for the divisor: {w} × {b} + {t}.", "भाजक के लिए भी: {w} × {b} + {t}।", "ભાજક માટે પણ: {w} × {b} + {t}."],
  hS1: ["Try a divisor, then flip it.", "एक भाजक चुनो, फिर पलटो।", "એક ભાજક અજમાવો, પછી ફેરવો."],
  hS2: ["Does the flipped card look the same?", "क्या पलटा पत्ता वैसा ही दिखता है?", "ફેરવેલું પત્તું એવું જ દેખાય છે?"],
  hS3: ["Try the same number on top and bottom.", "अंश और हर में एक ही संख्या रखो।", "અંશ અને છેદમાં એક જ સંખ્યા મૂકો."],
  hPT1: ["Look at the check line on the board.", "बोर्ड की जाँच रेखा देखो।", "બોર્ડ પરની ચકાસણી રેખા જુઓ."],
  hPT3: ["Equal tops and bottoms make 1 whole.", "अंश और हर बराबर हों तो 1 पूर्ण।", "અંશ અને છેદ સરખા હોય તો 1 પૂર્ણ."],
  hPM1: ["How many wholes are in {q}?", "{q} में कितने पूर्ण हैं?", "{q} માં કેટલા પૂર્ણ છે?"],
  hPM2: ["Divide the top by the bottom.", "अंश को हर से भाग दो।", "અંશને છેદથી ભાગો."],
  hPM3: ["{n} ÷ {d} is {w}, with {r} left over.", "{n} ÷ {d} = {w}, बचा {r}।", "{n} ÷ {d} = {w}, વધ્યું {r}."],
  hPW1: ["Look at the sign between the cards.", "पत्तों के बीच का चिह्न देखो।", "પત્તાં વચ્ચેનું ચિહ્ન જુઓ."],
  hPW2: ["The card after ÷ is the divisor.", "÷ के बाद वाला पत्ता भाजक है।", "÷ પછીનું પત્તું ભાજક છે."],
  hPW3: ["We turn over the divisor only.", "हम सिर्फ़ भाजक को पलटते हैं।", "આપણે ફક્ત ભાજકને ફેરવીએ છીએ."],
  hPS1: ["Which flipped cards looked the same?", "कौन-से पलटे पत्ते वैसे ही दिखे?", "કયાં ફેરવેલાં પત્તાં એવાં જ દેખાયાં?"],
  hPS2: ["Top and bottom were the same number.", "अंश और हर एक ही संख्या थे।", "અંશ અને છેદ એક જ સંખ્યા હતા."],
  hPS3: ["Such a fraction is equal to 1.", "ऐसी भिन्न 1 के बराबर होती है।", "આવો અપૂર્ણાંક 1 બરાબર હોય છે."],
  w1: ["Flip the divisor: {b} → {f}.", "भाजक पलटो: {b} → {f}।", "ભાજક ફેરવો: {b} → {f}."],
  w2: ["{a} ÷ {b} = {a} × {f} = {q}", "{a} ÷ {b} = {a} × {f} = {q}", "{a} ÷ {b} = {a} × {f} = {q}"],
  w3: ["Check: {q} × {b} = {a}", "जाँच: {q} × {b} = {a}", "ચકાસણી: {q} × {b} = {a}"],
  wS1: ["Flipping n/d gives d/n.", "n/d को पलटने पर d/n मिलता है।", "n/d ફેરવતાં d/n મળે છે."],
  wS2: ["They are the same only when n = d.", "ये तभी एक-से हैं जब n = d।", "તે ત્યારે જ સરખા જ્યારે n = d."],
  wS3: ["Then the fraction is 1, and 1 × 1 = 1.", "तब भिन्न 1 है, और 1 × 1 = 1।", "ત્યારે અપૂર્ણાંક 1 છે, અને 1 × 1 = 1."]
});

var FLIP_MS = 520, PW = 380;
var RR = [
  { steps: ["flip", "mul", "pickT"], dv: [1, 1], ds: [2, 3] },
  { steps: ["flip", "mul", "pickM"], dv: [3, 1], ds: [2, 3] },
  { steps: ["flip", "wrong", "mul"], dv: [1, 5], ds: [1, 2] },
  { steps: ["flip", "mul", "pickW"], dv: [2, 3], ds: [3, 5] },
  { steps: ["convert", "flip", "mul"], dv: [11, 3], ds: [11, 8], mixA: [3, 2, 3], mixB: [1, 3, 8], cancel: true },
  { steps: ["find", "pickS"] }
];
function red(n, d) { var g = gcd(n, d) || 1; return [n / g, d / g]; }
function fs(p) { return p[1] === 1 ? String(p[0]) : p[0] + "/" + p[1]; }
function rec(p) { return [p[1], p[0]]; }
function qOf(r) { return red(r.dv[0] * r.ds[1], r.dv[1] * r.ds[0]); }
function mixedOf(p) { var wh = Math.floor(p[0] / p[1]), rm = p[0] % p[1]; return rm === 0 ? String(wh) : wh ? wh + " " + rm + "/" + p[1] : p[0] + "/" + p[1]; }
function pTok(p, col) { return p[1] === 1 ? { i: p[0], c: col } : { f: p, c: col }; }
function tf(p, col) { return { f: p, c: col }; }

/* ---- drawing: stacked fractions and token rows ---- */
function fW(p, sz) { return Math.max(measure(String(p[0]), sz), measure(String(p[1]), sz)) + 30; }
function sfrac(g, n, d, cx, cy, sz, fill) {   /* numerator over a bar over denominator; spans cy - sz .. cy + 0.95 sz */
  var a = String(n), b = String(d), bwid = Math.max(measure(a, sz), measure(b, sz)) + 18;
  txt(g, a, cx, cy - sz * 0.28, { anchor: "middle", fill: fill }).setAttribute("font-size", sz);
  el("line", { x1: cx - bwid / 2, x2: cx + bwid / 2, y1: cy, y2: cy, stroke: fill, "stroke-width": Math.max(4, sz * 0.08), "stroke-linecap": "round" }, g);
  txt(g, b, cx, cy + sz * 0.95, { anchor: "middle", fill: fill }).setAttribute("font-size", sz);
}
function tokW(t, sz) {
  if (t.f) return fW(t.f, sz);
  if (t.m) return measure(String(t.m[0]), sz) + 16 + fW([t.m[1], t.m[2]], sz * 0.85);
  if (t.i != null) return measure(String(t.i), sz) + 24;
  if (t.q) return measure("?", sz) + 24;
  return measure(t.t, sz) + 40;
}
function row(g, toks, cx, cy, sz) {
  var tot = toks.reduce(function (a, t) { return a + tokW(t, sz); }, 0), x = cx - tot / 2, out = [];
  toks.forEach(function (t) {
    var wd = tokW(t, sz), mx = x + wd / 2, col = t.c || C.ink;
    if (t.f) sfrac(g, t.f[0], t.f[1], mx, cy, sz, col);
    else if (t.m) {
      var ww = measure(String(t.m[0]), sz), fw = fW([t.m[1], t.m[2]], sz * 0.85);
      txt(g, String(t.m[0]), x + ww / 2, cy + sz * 0.35, { anchor: "middle", fill: col }).setAttribute("font-size", sz);
      sfrac(g, t.m[1], t.m[2], x + ww + 16 + fw / 2, cy, sz * 0.85, col);
    } else txt(g, t.i != null ? String(t.i) : t.q ? "?" : t.t, mx, cy + sz * 0.35, { anchor: "middle", fill: col }).setAttribute("font-size", sz);
    out.push({ x: x, w: wd, cx: mx }); x += wd;
  });
  return out;
}

/* ---- the check line: what the flips so far make ---- */
function checkInfo(r, w) {
  var dv = r.dv, ds = r.ds, F = rec(ds), Af = rec(dv), p, X, Y;
  if (w.fv && !w.fd) return { toks: [tf(ds), { t: "×" }, tf(F, C.purple), { t: "=" }, { i: 1, c: C.good }], res: [1, 1] };
  if (w.fd && !w.fv) { p = red(ds[0] * Af[0], ds[1] * Af[1]); return { toks: [tf(ds), { t: "×" }, tf(Af, C.coralDark), { t: "=" }, pTok(p, C.coralDark)], res: p }; }
  if (w.fd && w.fv) {
    X = red(Af[0] * F[0], Af[1] * F[1]); Y = red(X[0] * ds[0], X[1] * ds[1]);
    return { toks: [pTok(X, C.coralDark), { t: "×" }, tf(ds), { t: "=" }, pTok(Y, C.coralDark)], res: Y };
  }
  return null;
}

/* ---- actions ---- */
function doFlip(which) {
  var w = S.w, r = roundOf(), id = stepId();
  if (S.closed) return;
  if (which === "v" && !w.touched && id === "flip") { say(tr("mGuessFirst")); return; }
  if (which === "v") { w.fv = !w.fv; w.tv = now(); } else { w.fd = !w.fd; w.td = now(); }
  sfx.fold(); tween(FLIP_MS + 80);
  var ck = checkInfo(r, w);
  if (!ck) say(stageSay());
  else if (w.fv && !w.fd) say(tr("mFlipV"), "good");
  else if (w.fd && !w.fv) say(id === "wrong" ? tr("mNot1", { x: fs(ck.res) }) : tr("mFlipD", { x: fs(ck.res) }));
  else say(tr("mBoth", { x: fs(ck.res), a: fs(r.dv) }));
}
/* ---- typing: every number the child gives (guess, converted tops, quotient, divisor to find) is typed on a number pad, never stepped with + ----
   A box holds 0 = empty, else the digits typed so far. The pad types into the ACTIVE box; tapping a box (or the arrow key) changes which. */
var MAXD = 3, NPW = 496;
var FIELDS = { flip: [["gn", "topW"], ["gd", "botW"]], convert: [["cn", "cDivd"], ["cm", "cDivr"]], mul: [["qn", "topW"], ["qd", "botW"]], find: [["n", "topW"], ["d", "botW"]] };
function actFor(id) { var f = FIELDS[id]; return f ? f[0][0] : ""; }
function typedAfter(w, k) {   /* what a change to box k makes stale */
  if (k === "gn" || k === "gd") w.touched = w.gn > 0 && w.gd > 0;
  else if (k === "qn" || k === "qd") { w.qt = w.qn > 0 && w.qd > 0; w.tested = false; }
  else if (k === "n" || k === "d") w.f = false;
}
function typeDigit(dg) {
  var w = S.w, k = w.act, v = w[k];
  if (!k || S.closed) return;
  if (v > 0 && String(v).length >= MAXD) { say(tr("mLong")); return; }
  w[k] = v * 10 + dg; typedAfter(w, k); sfx.tick();
}
function typeDel() { var w = S.w, k = w.act; if (!k || S.closed) return; w[k] = Math.floor(w[k] / 10); typedAfter(w, k); sfx.tick(); }
function typeNext() { var w = S.w, f = FIELDS[stepId()]; if (!f) return; w.act = w.act === f[0][0] ? f[1][0] : f[0][0]; sfx.tick(); }
function rfDelIcon(gg, cx, cy, col) {
  el("path", { d: "M" + (cx - 24) + " " + cy + " L" + (cx - 8) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 8) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
  el("path", { d: "M" + (cx - 3) + " " + (cy - 7) + " L" + (cx + 13) + " " + (cy + 7) + " M" + (cx + 13) + " " + (cy - 7) + " L" + (cx - 3) + " " + (cy + 7), stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
}
function rfSwapIcon(gg, cx, cy, col) {   /* a two-headed vertical arrow: jump between the top box and the bottom box */
  el("path", { d: "M" + cx + " " + (cy - 20) + " V" + (cy + 20) + " M" + (cx - 13) + " " + (cy - 7) + " L" + cx + " " + (cy - 20) + " L" + (cx + 13) + " " + (cy - 7) + " M" + (cx - 13) + " " + (cy + 7) + " L" + cx + " " + (cy + 20) + " L" + (cx + 13) + " " + (cy + 7), fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, gg);
}
function numBox(g, k, x, y, wd, label, val, on) {   /* one typed number: a labelled box, framed in purple while it is the one being typed */
  var z = grp(g, { class: "btn" });
  el("rect", { class: "face", x: x, y: y, width: wd, height: TOUCH, rx: 22, fill: on ? C.accentPale : "#fff", stroke: on ? C.purple : C.hair, "stroke-width": on ? 5 : 3 }, z);
  txt(z, label, x + 16, y + 28, { size: "micro", weight: REG, fill: C.inkSoft, maxw: wd - 28 });
  txt(z, val > 0 ? String(val) : "?", x + wd / 2, y + 98, { size: "xl", anchor: "middle", fill: val > 0 ? C.ink : C.inkSoft });
  mkTap(z, "b:" + k, label, A(function () { S.w.act = k; sfx.tick(); }), false);
}
function numPanel(g, X) {   /* the right panel of a typing step: two boxes (a stacked fraction when there is a top and a bottom) and the pad */
  var w = X.w, f = FIELDS[X.id], x = X.px, bx = 156, padH = 4 * TOUCH + 3 * 8, ky = X.y0 + Math.round((X.H - padH) / 2), kx = x + NPW - (3 * TOUCH + 2 * 8), mid = ky + padH / 2;
  var ys = [mid - 12 - TOUCH, mid + 12];
  if (X.id !== "convert") gline(g, [x + 8, mid], [x + bx - 8, mid], C.ink, 6);
  f.forEach(function (fd, i) { numBox(g, fd[0], x, ys[i], bx, tr(fd[1]), w[fd[0]], w.act === fd[0]); });
  [["1", "2", "3"], ["4", "5", "6"], ["7", "8", "9"], ["del", "0", "swap"]].forEach(function (row, ri) {
    row.forEach(function (kc, ci) {
      var bxx = kx + ci * (TOUCH + 8), byy = ky + ri * (TOUCH + 8), off = S.closed;
      if (kc === "del") mkIconBtn(g, "kdel", "delete", bxx, byy, TOUCH, TOUCH, rfDelIcon, null, function () { typeDel(); }, { kind: "ghost", size: "prompt", disabled: off });
      else if (kc === "swap") mkIconBtn(g, "kswap", "other box", bxx, byy, TOUCH, TOUCH, rfSwapIcon, null, function () { typeNext(); }, { kind: "ghost", size: "prompt", disabled: off });
      else bbtn(g, "k" + kc, kc, bxx, byy, TOUCH, TOUCH, kc, function () { typeDigit(+kc); }, { kind: "ghost", size: "xl", disabled: off });
    });
  });
}
function pairOk(a, b) { return (a === 0 && b === 3) || (a === 3 && b === 0) || (a === 2 && b === 1) || (a === 1 && b === 2); }
function applyCancel(w, a, b, g) { [a, b].forEach(function (k) { if (w.o[k] == null) w.o[k] = w.v[k]; w.v[k] = w.v[k] / g; }); w.canceled = true; w.tested = false; }
function tapSlot(i) {
  var w = S.w, v = w.v, g;
  if (S.closed) return;
  if (w.sel < 0 || w.sel === i) { w.sel = w.sel === i ? -1 : i; sfx.tick(); return; }
  if (!pairOk(w.sel, i)) { w.sel = i; sfx.tick(); return; }
  g = gcd(v[w.sel], v[i]);
  if (g < 2) { w.sel = -1; say(tr("mNoCommon")); sfx.tick(); return; }   /* a pair with nothing to cancel: no try is lost */
  applyCancel(w, w.sel, i, g); w.sel = -1; sfx.ok(); say(tr("mCancel", { g: g }), "good");
}
function cancelAll(w) { [[0, 3], [2, 1]].forEach(function (pr) { var g = gcd(w.v[pr[0]], w.v[pr[1]]); if (g > 1) applyCancel(w, pr[0], pr[1], g); }); w.sel = -1; }
function testBack() {
  var w = S.w; if (S.closed) return;
  if (!w.qt) { say(tr("mTypeFirst")); return; }
  w.tested = true; sfx.pop();
}
function backInfo(r, w) {   /* the child's quotient x the divisor: does the dividend come back? */
  var pr = red(w.qn * r.ds[0], w.qd * r.ds[1]), dv = red(r.dv[0], r.dv[1]);
  return { prod: pr, ok: pr[0] === dv[0] && pr[1] === dv[1] };
}

/* ---- the cards ---- */
function cardBox(g, x, y, cw, ch, label, face, o) {
  var p = o.t ? (now() - o.t) / FLIP_MS : 1, mid = x + cw / 2, shownFlip = (p < 0.5) ? !o.flipped : o.flipped;
  var sx = p < 1 ? Math.max(0.05, Math.abs(Math.cos(Math.PI * p))) : 1, f = shownFlip ? [face[1], face[0]] : face;
  var fg = grp(g, { transform: "translate(" + mid + ",0) scale(" + sx.toFixed(3) + ",1) translate(" + (-mid) + ",0)" });
  el("rect", { x: x, y: y, width: cw, height: ch, rx: 24, fill: "url(#gSurface)", stroke: shownFlip ? C.purple : C.hair, "stroke-width": shownFlip ? 5 : 3, filter: "url(#fCard)" }, fg);
  txt(fg, label, mid, y + 34, { size: "micro", anchor: "middle", fill: C.inkSoft, weight: REG, maxw: cw - 24 });
  sfrac(fg, f[0], f[1], mid, y + 40 + o.zone / 2, o.sz, shownFlip ? C.purple : C.ink);
  if (o.btn) bbtn(g, o.btn.id, "flip", x + 12, y + ch - 104 - 10, cw - 24, 104, tr("flipW"), o.btn.fn, { kind: o.btn.kind, size: "prompt", disabled: o.btn.off });
}
function slotZone(g, id, cx, cy, fn) {
  var z = grp(g, { class: "btn" }); el("rect", { x: cx - 52, y: cy - 52, width: 104, height: 104, rx: 16, fill: "transparent" }, z); mkTap(z, id, "number", A(fn), false); return z;
}
function lineFrame(g, X, ck, empty, noLabel) {   /* the check line: a framed strip along the bottom of the table */
  var chk = 112, ly = X.y0 + X.H - chk - 12, lx = X.xl + 14, lw = X.sw - 28;
  el("rect", { x: lx, y: ly, width: lw, height: chk, rx: 20, fill: "#fff", stroke: ck ? C.accent : C.hair, "stroke-width": 3, "stroke-dasharray": ck ? null : "10 10" }, g);
  if (!noLabel) txt(g, tr("lineW"), lx + 20, ly + 36, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 170 });
  if (!ck) txt(g, tr(empty), lx + 200 + (lw - 220) / 2, ly + chk / 2 + 11, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: lw - 240 });
  return { cx: lx + 200 + (lw - 200) / 2, cy: ly + chk / 2, x: lx, y: ly, w: lw, h: chk };
}

/* ---- the stages ---- */
function stageFlip(g, X) {   /* flip (and the wrong-card experiment): two cards, a sign between, the check line */
  var r = X.r, w = X.w, wrong = X.id === "wrong", chk = 112, cardH = X.H - chk - 36, cw = clampN((X.sw - 150) / 2, 200, 300), gap = 130;
  var x0 = X.cx - (2 * cw + gap) / 2, cy0 = X.y0 + 12, zone = cardH - 40 - 104 - 12, sz = clampN(zone / 2.05, 36, 60);
  cardBox(g, x0, cy0, cw, cardH, tr("cDivd"), r.dv, { t: w.td, flipped: w.fd, zone: zone, sz: sz, btn: { id: "flipD", fn: function () { doFlip("d"); }, kind: wrong ? "primary" : "ghost", off: S.closed } });
  cardBox(g, x0 + cw + gap, cy0, cw, cardH, tr("cDivr"), r.ds, { t: w.tv, flipped: w.fv, zone: zone, sz: sz, btn: { id: "flipV", fn: function () { doFlip("v"); }, kind: wrong ? "ghost" : "primary", off: S.closed } });
  txt(g, w.fv ? "×" : "÷", X.cx, cy0 + 40 + zone / 2 + T.display * 0.3, { size: "display", anchor: "middle", fill: w.fv ? C.purple : C.ink });
  var ck = checkInfo(r, w), L2 = lineFrame(g, X, ck, "emptyLine");
  if (ck) row(g, ck.toks, L2.cx, L2.cy, 44);
  if (wrong) {
    txt(g, tr("fitQ"), X.px, 62, { size: "micro", fill: C.inkSoft, maxw: PW });
    bbtn(g, "vfit", "fits", X.px, 84, PW, 104, tr("yesFit"), function () { w.verdict = "yes"; sfx.tick(); }, { kind: "ghost", selected: w.verdict === "yes", size: "prompt", disabled: S.closed, dim: false });
    bbtn(g, "vno", "does not fit", X.px, 200, PW, 104, tr("noFit"), function () { w.verdict = "no"; sfx.tick(); }, { kind: "ghost", selected: w.verdict === "no", size: "prompt", disabled: S.closed, dim: false });
  } else {
    numPanel(g, X);
  }
}
function stageConvert(g, X) {
  var r = X.r, w = X.w, cardH = 190, cw = clampN((X.sw - 150) / 2, 200, 300), gap = 130, x0 = X.cx - (2 * cw + gap) / 2, cy0 = X.y0 + 12, i;
  var ds = [r.dv, r.ds], mx = [r.mixA, r.mixB], names = ["cDivd", "cDivr"], vals = [w.cn, w.cm];
  for (i = 0; i < 2; i++) {
    var x = x0 + i * (cw + gap);
    el("rect", { x: x, y: cy0, width: cw, height: cardH, rx: 24, fill: "url(#gSurface)", stroke: C.hair, "stroke-width": 3, filter: "url(#fCard)" }, g);
    txt(g, tr(names[i]), x + cw / 2, cy0 + 34, { size: "micro", anchor: "middle", fill: C.inkSoft, weight: REG, maxw: cw - 24 });
    row(g, [{ m: mx[i] }], x + cw / 2, cy0 + 112, 56);
    row(g, [{ t: "=" }, { f: [vals[i] > 0 ? vals[i] : "?", ds[i][1]], c: C.accent }], x + cw / 2, cy0 + cardH + 28 + 56, 56);
  }
  txt(g, "÷", X.cx, cy0 + 112 + T.display * 0.3 - 10, { size: "display", anchor: "middle", fill: C.ink });
  numPanel(g, X);
}
function stageMul(g, X) {
  var r = X.r, w = X.w, v = w.v, o = w.o, sz = 56, cy = X.y0 + 66 + 108, Q = qOf(r), F = rec(r.ds);
  txt(g, tr("capMul", { a: fs(r.dv), b: fs(r.ds), f: fs(F) }), X.cx, X.y0 + 44, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: X.sw - 40 });
  function cellW(i) { return o[i] != null ? measure(String(o[i]), sz) + 16 + measure(String(v[i]), sz) : measure(String(v[i]), sz); }
  function colW(i, j) { return Math.max(cellW(i), cellW(j)) + 34; }
  var shown = w.qn > 0 || w.qd > 0, mixed = w.ok && Q[0] > Q[1] && Q[0] % Q[1] !== 0, opW = measure("×", sz) + 40, wAns = shown ? fW([w.qn > 0 ? w.qn : "?", w.qd > 0 ? w.qd : "?"], sz) : tokW({ q: 1 }, sz);
  var wMix = mixed ? tokW({ m: [Math.floor(Q[0] / Q[1]), Q[0] % Q[1], Q[1]] }, sz) : 0;
  var wA = colW(0, 1), wF = colW(2, 3), tot = wA + opW + wF + opW + wAns + (mixed ? opW + wMix : 0), x = X.cx - tot / 2, cols = [], k;
  function col(i, j, wd) {
    var cx = x + wd / 2, ii = [i, j], ys = [cy - sz * 0.28, cy + sz * 0.95], t;
    el("line", { x1: cx - wd / 2 + 8, x2: cx + wd / 2 - 8, y1: cy, y2: cy, stroke: C.ink, "stroke-width": 5, "stroke-linecap": "round" }, g);
    ii.forEach(function (s, n) {
      var cw_ = cellW(s), x1 = cx - cw_ / 2, ow;
      if (w.sel === s) el("rect", { x: cx - 52, y: n ? cy + 6 : cy - 110, width: 104, height: 104, rx: 18, fill: C.accentPale, stroke: C.purple, "stroke-width": 4 }, g);
      if (o[s] != null) {
        ow = measure(String(o[s]), sz);
        t = txt(g, String(o[s]), x1, ys[n], { fill: C.inkSoft }); t.setAttribute("font-size", sz);
        el("line", { x1: x1 - 4, y1: ys[n] - sz * 0.15, x2: x1 + ow + 4, y2: ys[n] - sz * 0.62, stroke: C.coral, "stroke-width": 6, "stroke-linecap": "round" }, g);
        t = txt(g, String(v[s]), x1 + ow + 16, ys[n], { fill: C.goodDark }); t.setAttribute("font-size", sz);
      } else { t = txt(g, String(v[s]), cx, ys[n], { anchor: "middle", fill: w.sel === s ? C.purple : C.ink }); t.setAttribute("font-size", sz); }
    });
    cols.push(cx); x += wd;
  }
  function op(s) { txt(g, s, x + opW / 2, cy + sz * 0.35, { anchor: "middle", fill: C.ink }).setAttribute("font-size", sz); x += opW; }
  col(0, 1, wA); op("×"); col(2, 3, wF); op("=");
  if (shown) { sfrac(g, w.qn > 0 ? w.qn : "?", w.qd > 0 ? w.qd : "?", x + wAns / 2, cy, sz, C.accent); } else txt(g, "?", x + wAns / 2, cy + sz * 0.35, { anchor: "middle", fill: C.inkSoft }).setAttribute("font-size", sz);
  x += wAns;
  if (mixed) { op("="); row(g, [{ m: [Math.floor(Q[0] / Q[1]), Q[0] % Q[1], Q[1]], c: C.goodDark }], x + wMix / 2, cy, sz); }
  /* the back test */
  var ck = w.tested, bi, chipTxt, L2;
  if (!ck) bbtn(g, "test", "multiply back", X.xl + 14 + (X.sw - 28 - 420) / 2, X.y0 + X.H - 112 - 12 + 4, 420, TOUCH, tr("testW"), testBack, { kind: "primary", size: "prompt", disabled: S.closed || !w.qt });   /* the strip where the check line will appear holds the button until it is pressed */
  else {
    bi = backInfo(r, w); chipTxt = tr(bi.ok ? "bkOk" : "bkNo");
    var tks = [tf([w.qn, w.qd], C.accent), { t: "×" }, tf(r.ds), { t: "=" }, pTok(bi.prod, bi.ok ? C.goodDark : C.coralDark)], tw0 = tks.reduce(function (a, t) { return a + tokW(t, 44); }, 0), cwd = measure(chipTxt, T.micro) + 34, tot0 = tw0 + 20 + cwd;
    var fit = tot0 <= X.sw - 28 - 220;   /* beside the "Check line" label if it fits, else the label gives way and the line is centred on the strip */
    L2 = lineFrame(g, X, ck, "testLine", !fit);
    var sx0 = (fit ? L2.x + 200 + (L2.w - 220 - tot0) / 2 : L2.x + (L2.w - tot0) / 2) + tw0 / 2;
    row(g, tks, sx0, L2.cy, 44);
    chip(g, sx0 + tw0 / 2 + 20 + cwd / 2, L2.cy, chipTxt, { size: "micro", fill: bi.ok ? C.goodPale : C.warmPale, stroke: bi.ok ? C.good : C.warm, ink: bi.ok ? C.goodDark : C.warmDark });
  }
  /* the cancel zones go LAST so nothing drawn later sits on top of a press */
  var cxs = [cols[0], cols[0], cols[1], cols[1]];
  for (k = 0; k < 4; k++) (function (kk) { slotZone(g, "num" + kk, cxs[kk], cy + (kk % 2 ? 58 : -58), function () { tapSlot(kk); }); })(k);
  numPanel(g, X);
}
function stageFind(g, X) {
  var w = X.w, cw = 300, gap = 150, x0 = X.cx - (2 * cw + gap) / 2, cardH = X.H - 28 - 110, cy0 = X.y0 + 14, zone = cardH - 40 - 104 - 12, sz = clampN(zone / 2.05, 40, 72);
  var rx = x0 + cw + gap;
  cardBox(g, x0, cy0, cw, cardH, tr("cDivr"), [w.n > 0 ? w.n : "?", w.d > 0 ? w.d : "?"], { zone: zone, sz: sz, flipped: false, btn: { id: "flipF", fn: function () { if (!(w.n > 0 && w.d > 0)) { say(tr("mFill")); return; } w.f = !w.f; w.tf = now(); sfx.fold(); }, kind: "primary", off: S.closed } });
  txt(g, "→", X.cx, cy0 + 40 + zone / 2 + 22, { size: "display", anchor: "middle", fill: C.inkSoft });
  if (w.f) {
    var ci = anim(w.tf, 550), fg = grp(g, ci ? { class: "np-cardin", style: ci } : {});
    el("rect", { x: rx, y: cy0, width: cw, height: cardH, rx: 24, fill: "url(#gSurface)", stroke: w.n === w.d ? C.good : C.purple, "stroke-width": 5, filter: "url(#fCard)" }, fg);
    txt(fg, tr("cFlipped"), rx + cw / 2, cy0 + 34, { size: "micro", anchor: "middle", fill: C.inkSoft, weight: REG, maxw: cw - 24 });
    sfrac(fg, w.d, w.n, rx + cw / 2, cy0 + 40 + zone / 2, sz, w.n === w.d ? C.goodDark : C.purple);
  } else {
    el("rect", { x: rx, y: cy0, width: cw, height: cardH, rx: 24, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "10 10" }, g);
    txt(g, "?", rx + cw / 2, cy0 + cardH / 2 + 24, { size: "display", anchor: "middle", fill: C.inkSoft });
  }
  if (w.f) chip(g, X.cx, X.y0 + X.H - 52, tr(w.n === w.d ? "sameW" : "diffW"), { size: "micro", minw: 240, fill: w.n === w.d ? C.goodPale : C.warmPale, stroke: w.n === w.d ? C.good : C.warm, ink: w.n === w.d ? C.goodDark : C.warmDark });
  numPanel(g, X);
}
function stagePick(g, X) {   /* the recap on a pick step */
  var r = X.r, w = X.w, id = X.id, cy = X.y0 + X.H / 2 - 20, sz = 64, Q, F;
  if (id === "pickS") {
    row(g, [tf([w.n, w.d], C.ink), { t: "→" }, tf([w.d, w.n], C.purple)], X.cx, cy, sz);
    return;
  }
  Q = qOf(r); F = rec(r.ds);
  if (id === "pickT") row(g, [tf(r.ds, C.ink), { t: "×" }, tf(F, C.purple), { t: "=" }, { q: 1 }], X.cx, cy, sz);
  else if (id === "pickM") row(g, [tf(r.dv, C.ink), { t: "÷" }, tf(r.ds, C.ink), { t: "=" }, tf(Q, C.accent)], X.cx, cy, sz);
  else {   /* pickW: the division and the multiplication it became, the flipped card in purple */
    row(g, [tf(r.dv, C.ink), { t: "÷" }, tf(r.ds, C.ink)], X.cx, cy - 100, 56);
    row(g, [tf(r.dv, C.ink), { t: "×" }, tf(F, C.purple)], X.cx, cy + 120, 56);
    txt(g, "↓", X.cx, cy + 30, { size: "display", anchor: "middle", fill: C.inkSoft });
  }
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    return { gn: 0, gd: 0, touched: false, fv: false, fd: false, tv: 0, td: 0, verdict: null, cn: 0, cm: 0, qn: 0, qd: 0, qt: false, tested: false, canceled: false, ok: false,
      v: r.dv ? [r.dv[0], r.dv[1], r.ds[1], r.ds[0]] : [], o: [null, null, null, null], sel: -1, n: 0, d: 0, f: false, tf: 0, act: actFor(r.steps[0]) };
  },
  onStep: function (r, id, w) {
    w.act = actFor(id);
    if (id === "wrong") { w.fv = false; w.fd = false; w.verdict = null; w.tv = 0; w.td = 0; }
    else if (id === "mul" || isPick(id)) { w.fv = true; w.fd = false; w.tv = 0; w.td = 0; }
  },
  task: function (r, id) {
    if (id === "flip") return tr("tFlip", { f: fs(r.ds) });
    if (id === "mul") return tr("tMul", { a: fs(r.dv), b: fs(r.ds) });
    if (id === "wrong") return tr("tWrong", { a: fs(r.dv) });
    if (id === "convert") return tr("tConvert");
    if (id === "find") return tr("tFind");
    if (id === "pickM") return tr("pM", { q: fs(qOf(r)) });
    return tr(id === "pickT" ? "pT" : id === "pickW" ? "pW" : "pS");
  },
  say: function (r, id) {
    if (id === "flip") return tr("sayFlip");
    if (id === "mul") return tr(r.cancel ? "sayCancel" : "sayMul");
    if (id === "wrong") return tr("sayWrong");
    if (id === "convert") return tr("sayConvert");
    if (id === "find") return tr("sayFind");
    return tr("sayPick");
  },
  ready: function (r, id, w) {
    if (id === "flip") return w.fv && !w.fd;
    if (id === "convert") return w.cn > 0 && w.cm > 0;
    if (id === "mul") return w.qt && w.tested && (!r.cancel || w.canceled);
    if (id === "wrong") return w.fd && w.verdict != null;
    if (id === "find") return w.f;
    return true;
  },
  judge: function (r, id, w) {
    var Q;
    if (id === "flip") { if (!w.fv || w.fd) return { kind: "side" }; return (w.gn === r.ds[1] && w.gd === r.ds[0]) ? null : { kind: "guess" }; }
    if (id === "convert") return (w.cn === r.dv[0] && w.cm === r.ds[0]) ? null : { kind: "conv" };
    if (id === "mul") {
      Q = qOf(r);
      if (w.qn === Q[0] && w.qd === Q[1]) { w.ok = true; return null; }
      return w.qn * Q[1] === w.qd * Q[0] ? { kind: "low" } : { kind: "wrong" };
    }
    if (id === "wrong") return w.verdict === "no" ? null : { kind: "fits" };
    if (id === "find") return w.n === w.d ? null : { kind: "diff", n: w.n, d: w.d };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "flip") { w.fv = true; w.fd = false; w.gn = r.ds[1]; w.gd = r.ds[0]; w.touched = true; w.tv = 0; }
    if (id === "convert") { w.cn = r.dv[0]; w.cm = r.ds[0]; }
    if (id === "mul") { var Q = qOf(r); if (r.cancel) cancelAll(w); w.qn = Q[0]; w.qd = Q[1]; w.qt = true; w.tested = true; w.ok = true; }
    if (id === "wrong") { w.fd = true; w.verdict = "no"; }
    if (id === "find") { w.n = 1; w.d = 1; w.f = true; w.tf = 0; }
  },
  pick: function (r, id, w) {
    if (id === "pickT") return { opts: [tr("oZero"), tr("oOne"), tr("oSame")], ans: tr("oOne") };
    if (id === "pickW") return { opts: [tr("oDivisor"), tr("oDividend"), tr("oBoth")], ans: tr("oDivisor") };
    if (id === "pickS") return { opts: ["2", "3", "1"], ans: "1" };
    var Q = qOf(r), wh = Math.floor(Q[0] / Q[1]), rm = Q[0] % Q[1], sl = "\u2044", good = wh + " " + rm + sl + Q[1];   /* a fraction slash, so the option is plain text: the shell stacks "a/b" labels too tightly for QA */
    var d2 = (Q[1] - rm) !== rm ? wh + " " + (Q[1] - rm) + sl + Q[1] : wh + " " + rm + sl + (Q[1] + 1);
    return { opts: [(wh + 1) + " " + rm + sl + Q[1], d2, good], ans: good };
  },
  truth: function (r) { return r.dv ? fs(qOf(r)) : "1"; },
  msg: function (r, id, kind, j) {
    var Q = r.dv ? qOf(r) : null;
    if (id === "flip") {
      var sl = { f: fs(r.ds), g: fs(rec(r.ds)) };
      return kind === "right" ? tr("rFlip", sl) : kind === "ans" ? tr("aFlip", sl) : tr(j && j.kind === "side" ? "xSide" : "xGuess");
    }
    if (id === "mul") {
      var sm = { a: fs(r.dv), b: fs(r.ds), q: fs(Q) };
      return kind === "right" ? tr("rMul", sm) : kind === "ans" ? tr("aMul", sm) : tr(j && j.kind === "low" ? "xLow" : "xMul", sm);
    }
    if (id === "wrong") return kind === "right" ? tr("rWrong") : kind === "ans" ? tr("aWrong") : tr("xWrong");
    if (id === "convert") {
      var sc = { x: fs(r.dv), y: fs(r.ds) };
      return kind === "right" ? tr("rConvert", sc) : kind === "ans" ? tr("aConvert", sc) : tr("xConvert");
    }
    if (id === "find") {
      var w = S.w;
      return kind === "right" ? tr("rFind", { n: w.n, d: w.d }) : kind === "ans" ? tr("aFind") : tr("xFind", { n: j ? j.n : w.n, d: j ? j.d : w.d });
    }
    if (kind === "right") {
      if (id === "pickT") return tr("rPT");
      if (id === "pickM") return tr("rPM", { q: fs(Q), m: mixedOf(Q) });
      if (id === "pickW") return tr("rPW");
      return tr("rPS");
    }
    return kind === "ans" ? tr("aPick") : tr("xPick");
  },
  hints: function (r, id) {
    var Q = r.dv ? qOf(r) : null;
    if (id === "flip") return [tr("hF1"), tr("hF2"), tr("hF3")];
    if (id === "mul") return r.cancel ? [tr("hC1"), tr("hC2"), tr("hC3", { g: gcd(r.dv[0], r.ds[0]) })] : [tr("hM1"), tr("hM2"), tr("hM3")];
    if (id === "wrong") return [tr("hW1"), tr("hW2"), tr("hW3")];
    if (id === "convert") return [tr("hV1"), tr("hV2", { w: r.mixA[0], b: r.mixA[2], t: r.mixA[1] }), tr("hV3", { w: r.mixB[0], b: r.mixB[2], t: r.mixB[1] })];
    if (id === "find") return [tr("hS1"), tr("hS2"), tr("hS3")];
    if (id === "pickT") return [tr("hPT1"), tr("hM3"), tr("hPT3")];
    if (id === "pickM") return [tr("hPM1", { q: fs(Q) }), tr("hPM2"), tr("hPM3", { n: Q[0], d: Q[1], w: Math.floor(Q[0] / Q[1]), r: Q[0] % Q[1] })];
    if (id === "pickW") return [tr("hPW1"), tr("hPW2"), tr("hPW3")];
    return [tr("hPS1"), tr("hPS2"), tr("hPS3")];
  },
  working: function (r) {
    if (!r.dv) return [tr("wS1"), tr("wS2"), tr("wS3")];
    var Q = qOf(r), s = { a: fs(r.dv), b: fs(r.ds), f: fs(rec(r.ds)), q: fs(Q) };
    return [tr("w1", s), tr("w2", s), tr("w3", s)];
  },
  snap: function (r, w, id) {
    var o = { dividend: r.dv ? fs(r.dv) : null, divisor: r.ds ? fs(r.ds) : w.n + "/" + w.d, flipped: !!(w.fv || w.f), cardIndex: S.i, checkProduct: null, quotient: w.qt ? w.qn + "/" + w.qd : null };
    if (r.dv && w.tested) o.checkProduct = fs(backInfo(r, w).prod);
    return o;
  },
  solve: function (r, id, w) {
    if (id === "flip") this.reveal(r, id, w);
    if (id === "convert") this.reveal(r, id, w);
    if (id === "mul") this.reveal(r, id, w);
    if (id === "wrong") { w.fd = true; w.fv = false; w.verdict = "no"; }
    if (id === "find") { w.n = 2; w.d = 2; w.f = true; }
  },
  wrong: function (r, id, w) {
    if (id === "flip") { w.fv = true; w.fd = false; w.touched = true; w.gn = r.ds[0]; w.gd = r.ds[1]; }
    if (id === "convert") { w.cn = r.dv[0] + 1; w.cm = r.ds[0]; }
    if (id === "mul") { var Q = qOf(r); if (r.cancel) cancelAll(w); w.qn = Q[0] * 2; w.qd = Q[1] * 2; w.qt = true; w.tested = true; }
    if (id === "wrong") { w.fd = true; w.verdict = "yes"; }
    if (id === "find") { w.n = 2; w.d = 3; w.f = true; }
  },
  introArt: function (g, x, y, w, h) { row(g, [tf([2, 3], C.ink), { t: "⇄" }, tf([3, 2], C.purple)], x + w / 2, y + h / 2 - 10, 72); },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pick = isPick(id), y0 = 44, H = bh - 80, xl = 44, px = bw - 44 - (FIELDS[id] ? NPW : PW), xr = pick ? bw - 44 : px - 24, sw = xr - xl;
    var X = { g: g, r: r, w: w, id: id, y0: y0, H: H, xl: xl, xr: xr, sw: sw, cx: xl + sw / 2, px: px };
    el("rect", { x: xl, y: y0, width: sw, height: H, rx: 20, fill: "#FFFEFA", stroke: C.hair, "stroke-width": 3 }, g);
    if (id === "flip" || id === "wrong") stageFlip(g, X);
    else if (id === "convert") stageConvert(g, X);
    else if (id === "mul") stageMul(g, X);
    else if (id === "find") stageFind(g, X);
    else stagePick(g, X);
  },
  geo: function () { var r = roundOf(), w = S.w; return { step: stepId(), v: w.v, o: w.o, q: r.dv ? qOf(r) : [1, 1], gn: w.gn, gd: w.gd, fv: w.fv, fd: w.fd }; },
  pillKeys: { sayFlip: 0, sayMul: 0, sayCancel: 0, sayWrong: 0, sayConvert: 0, sayFind: 0, sayPick: 0, mGuessFirst: 0, mFlipV: 0, mFlipD: { x: "9/10" }, mNot1: { x: "9/10" }, mBoth: { x: "10/9", a: "11/3" }, mCancel: { g: 11 }, mNoCommon: 0, mTypeFirst: 0, mLong: 0, mFill: 0,
    rFlip: { f: "11/8", g: "8/11" }, rMul: { a: "11/3", b: "11/8", q: "8/3" }, rWrong: 0, rConvert: { x: "11/3", y: "11/8" }, rFind: { n: 12, d: 12 }, rPT: 0, rPM: { q: "10/9", m: "1 1/9" }, rPW: 0, rPS: 0,
    xSide: 0, xGuess: 0, xLow: 0, xMul: { a: "11/3" }, xWrong: 0, xConvert: 0, xFind: { n: 9, d: 8 }, xPick: 0, aFlip: { f: "11/8", g: "8/11" }, aMul: { a: "11/3", b: "11/8", q: "8/3" }, aWrong: 0, aConvert: { x: "11/3", y: "11/8" }, aFind: 0, aPick: 0,
    hF1: 0, hF2: 0, hF3: 0, hM1: 0, hM2: 0, hM3: 0, hC1: 0, hC2: 0, hC3: { g: 11 }, hW1: 0, hW2: 0, hW3: 0, hV1: 0, hV2: { w: 3, b: 3, t: 2 }, hV3: { w: 1, b: 8, t: 3 }, hS1: 0, hS2: 0, hS3: 0,
    hPT1: 0, hPT3: 0, hPM1: { q: "10/9" }, hPM2: 0, hPM3: { n: 10, d: 9, w: 1, r: 1 }, hPW1: 0, hPW2: 0, hPW3: 0, hPS1: 0, hPS2: 0, hPS3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "reciprocal_flipper" });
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
