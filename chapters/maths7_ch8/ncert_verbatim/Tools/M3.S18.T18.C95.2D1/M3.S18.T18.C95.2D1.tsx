// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch8_viral_newtools/class7_ch8_multiply_or_divide_chooser.html ("Multiply or Divide Chooser", M3.S18.T18.C95.2D1; the HTML's own id was class7_ch8_multiply_or_divide_chooser).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S18.T18.C95.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Multiply or Divide Chooser board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Multiply or Divide Chooser"></svg>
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
/* Multiply or Divide Chooser · M3.S18.T18.C95.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 8 Working with Fractions.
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
var TOOL_ID = "M3.S18.T18.C95.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Multiply or Divide Chooser
// KEY: multiply_or_divide_chooser
// PICS: hero_choose

/* NCERT Ganita Prakash Grade 7 ch 8, "Pull it together and do it: multiply or divide?".
   Learning object: a story about sharing or fitting is  (how many) x (each) = total  with ONE part missing. The child fills that frame from the story,
   picks the calculation that finds the gap (total / known part), flips the divisor to its reciprocal, types the answer and sees it PUT BACK in the frame.
   A calculation that does not find the gap is put back too, and visibly does not make the total. Round 6: the child builds a story for 3/4 / 3. */
Object.assign(STR, {
  title: ["Multiply or Divide Chooser", "गुणा या भाग चुनो", "ગુણાકાર કે ભાગાકાર પસંદ કરો"],
  blurb: ["Read the story. Fill the frame. Pick × or ÷.", "कहानी पढ़ो। फ्रेम भरो। × या ÷ चुनो।", "વાર્તા વાંચો. ફ્રેમ ભરો. × કે ÷ પસંદ કરો."],
  finishTitle: ["Stories turned into multiplications", "कहानियों को गुणा में बदला", "વાર્તાઓને ગુણાકારમાં ફેરવી"],
  lHow: ["How many", "कितने", "કેટલા"], lEach: ["Each", "हर एक", "દરેક"], lTot: ["Total", "कुल", "કુલ"],
  uM: ["m", "मी", "મી"], uKg: ["kg", "किग्रा", "કિગ્રા"], uBags: ["bags", "थैले", "થેલી"], uBadges: ["badges", "बैज", "બેજ"], uLoaves: ["loaves", "ब्रेड", "બ્રેડ"],
  uCups: ["cups", "कप", "કપ"], uLitre: ["litre", "लीटर", "લિટર"], uCake: ["cake", "केक", "કેક"], uFriends: ["friends", "दोस्त", "મિત્રો"],
  tR1: ["8 m of lace, 1/4 m for each bag. How many bags? Fill the frame.", "8 मी फीता, हर थैले में 1/4 मी। कितने थैले बनेंगे? फ्रेम भरो।", "8 મી લેસ, દરેક થેલી માટે 1/4 મી. કેટલી થેલી બનશે? ફ્રેમ ભરો."],
  tR2: ["1/2 m of ribbon for 8 badges. How much for each badge? Fill the frame.", "1/2 मी रिबन 8 बैज के लिए। हर बैज को कितना मिलेगा? फ्रेम भरो।", "1/2 મી રિબન 8 બેજ માટે. દરેક બેજને કેટલું મળશે? ફ્રેમ ભરો."],
  tR3: ["5 kg of flour, 1/6 kg for each loaf. How many loaves? Fill the frame.", "5 किग्रा आटा, हर ब्रेड में 1/6 किग्रा। कितनी ब्रेड बनेंगी? फ्रेम भरो।", "5 કિગ્રા લોટ, દરેક બ્રેડ માટે 1/6 કિગ્રા. કેટલી બ્રેડ બનશે? ફ્રેમ ભરો."],
  tR4: ["5 cups of tea share 1/4 litre of milk. Milk for each cup? Fill the frame.", "5 कप चाय में 1/4 लीटर दूध बराबर बँटा। हर कप में कितना? फ्रेम भरो।", "5 કપ ચામાં 1/4 લિટર દૂધ સરખું વહેંચાયું. દરેક કપમાં કેટલું? ફ્રેમ ભરો."],
  tR5: ["1/5 of a cake is shared by 3 friends. How much does each get? Fill the frame.", "केक का 1/5 भाग 3 दोस्तों में बाँटा। हर दोस्त को कितना? फ्रेम भरो।", "કેકનો 1/5 ભાગ 3 મિત્રોમાં વહેંચ્યો. દરેકને કેટલો? ફ્રેમ ભરો."],
  tStory: ["Write a story for 3/4 ÷ 3. Set the total and the shares.", "3/4 ÷ 3 की एक कहानी लिखो। कुल और हिस्से तय करो।", "3/4 ÷ 3 માટે એક વાર્તા લખો. કુલ અને ભાગ નક્કી કરો."],
  tPick: ["Which calculation finds the gap in {f}?", "{f} में खाली जगह कौन-सी गणना ढूँढती है?", "{f} માં ખાલી જગ્યા કઈ ગણતરી શોધે છે?"],
  tWork: ["Work out {e}. Flip, then type the answer.", "{e} निकालो। पलटो, फिर उत्तर लिखो।", "{e} શોધો. ઉલટાવો, પછી જવાબ લખો."],
  sFrame: ["Tap a card, then tap a box in the frame.", "एक कार्ड दबाओ, फिर फ्रेम का खाना दबाओ।", "કાર્ડ દબાવો, પછી ફ્રેમનું ખાનું દબાવો."],
  sStory: ["Set the numbers to build your story.", "संख्याएँ तय करके अपनी कहानी बनाओ।", "સંખ્યાઓ ગોઠવી તમારી વાર્તા બનાવો."],
  sPick: ["Pick a calculation, then press Check.", "एक गणना चुनो, फिर जाँचें दबाओ।", "એક ગણતરી પસંદ કરો, પછી તપાસો દબાવો."],
  sWork: ["Flip the fraction, then type the answer.", "भिन्न पलटो, फिर उत्तर लिखो।", "અપૂર્ણાંક ઉલટાવો, પછી જવાબ લખો."],
  rFrame: ["Right! The frame is {f}.", "सही! फ्रेम है {f}।", "સાચું! ફ્રેમ છે {f}."],
  mFrT: ["The total is the whole that is split.", "कुल वह पूरा है जिसे बाँटा जाता है।", "કુલ એ આખું છે જે વહેંચાય છે."],
  mFrO: ["How many × each = total. Match the boxes.", "कितने × हर एक = कुल। खानों को मिलाओ।", "કેટલા × દરેક = કુલ. ખાનાં મેળવો."],
  ansFrame: ["Here is the frame: {f}.", "यह रहा फ्रेम: {f}।", "આ રહ્યો ફ્રેમ: {f}."],
  mStAmt: ["The total must be 3/4 of one whole.", "कुल एक पूरे का 3/4 होना चाहिए।", "કુલ એક આખાનો 3/4 હોવો જોઈએ."],
  mStSh: ["Share it equally among 3.", "इसे 3 में बराबर बाँटो।", "તેને 3 માં સરખું વહેંચો."],
  mStBoth: ["Total 3/4, shared among 3 equal shares.", "कुल 3/4, 3 बराबर हिस्सों में बँटा।", "કુલ 3/4, 3 સરખા ભાગમાં વહેંચાયેલું."],
  rStory: ["Nice story! 3/4 shared in 3 equal parts.", "बढ़िया कहानी! 3/4 के 3 बराबर हिस्से।", "સરસ વાર્તા! 3/4 ના 3 સરખા ભાગ."],
  ansStory: ["Here is a story: 3/4 shared by 3.", "यह रही कहानी: 3/4 को 3 में बाँटा।", "આ રહી વાર્તા: 3/4 ને 3 માં વહેંચ્યું."],
  rPick: ["Yes! Divide the total: {e}.", "हाँ! कुल को भाग दो: {e}।", "હા! કુલને ભાગો: {e}."],
  mPick: ["That does not find the gap. See below.", "इससे खाली जगह नहीं मिलती। नीचे देखो।", "આથી ખાલી જગ્યા ન મળે. નીચે જુઓ."],
  ansPick: ["Answer: {e}, total ÷ known part.", "उत्तर: {e}, कुल ÷ ज्ञात भाग।", "જવાબ: {e}, કુલ ÷ જાણેલો ભાગ."],
  rWork: ["{v} × {k} = {t}. It fits the story!", "{v} × {k} = {t}। कहानी में ठीक बैठता है!", "{v} × {k} = {t}. વાર્તામાં બરાબર બેસે છે!"],
  mWork: ["Put it back: it does not make {t}.", "वापस रखो: इससे {t} नहीं बनता।", "પાછું મૂકો: આથી {t} ન બને."],
  mWorkLow: ["Right value! Write it in lowest form.", "मान सही है! सरलतम रूप में लिखो।", "કિંમત સાચી છે! સાદું રૂપ લખો."],
  ansWork: ["Answer: {v}. Put back: {v} × {k} = {t}.", "उत्तर: {v}। वापस: {v} × {k} = {t}।", "જવાબ: {v}. પાછું: {v} × {k} = {t}."],
  hF1: ["Which number is the total? Which is each?", "कुल कौन-सी संख्या है? हर एक कौन-सी?", "કુલ કઈ સંખ્યા છે? દરેક કઈ?"],
  hF2: ["How many × each = total. One is a gap.", "कितने × हर एक = कुल। एक खाली है।", "કેટલા × દરેક = કુલ. એક ખાલી છે."],
  hF3a: ["Total {t}, each {k}. The gap is how many.", "कुल {t}, हर एक {k}। खाली है: कितने।", "કુલ {t}, દરેક {k}. ખાલી છે: કેટલા."],
  hF3b: ["Total {t}, how many {k}. The gap is each.", "कुल {t}, कितने {k}। खाली है: हर एक।", "કુલ {t}, કેટલા {k}. ખાલી છે: દરેક."],
  hS1: ["Which number is shared? Which is the count?", "कौन-सी संख्या बँटती है? गिनती कौन-सी?", "કઈ સંખ્યા વહેંચાય છે? ગણતરી કઈ?"],
  hS2: ["3/4 is the total. 3 is the shares.", "3/4 कुल है। 3 हिस्से हैं।", "3/4 કુલ છે. 3 ભાગ છે."],
  hS3: ["Set numerator 3, denominator 4, shares 3.", "अंश 3, हर 4, हिस्से 3 रखो।", "અંશ 3, છેદ 4, ભાગ 3 રાખો."],
  hP1: ["Gap × known = total. How do we undo ×?", "खाली × ज्ञात = कुल। × को कैसे उलटें?", "ખાલી × જાણેલું = કુલ. × ને કેમ ઉલટાવવું?"],
  hP2: ["Undo × by dividing the total by the known.", "कुल को ज्ञात से भाग देकर × उलटो।", "કુલને જાણેલાથી ભાગી × ઉલટાવો."],
  hP3: ["Pick {e}: total divided by the known.", "चुनो {e}: कुल को ज्ञात से भाग।", "પસંદ કરો {e}: કુલને જાણેલાથી ભાગો."],
  hW1: ["Dividing by a fraction is × its reciprocal.", "भाग देना = व्युत्क्रम से गुणा करना।", "ભાગવું = વ્યસ્ત સાથે ગુણવું."],
  hW2: ["Flip {k}: its reciprocal is {rk}.", "{k} को पलटो: व्युत्क्रम {rk} है।", "{k} ઉલટાવો: વ્યસ્ત {rk} છે."],
  hW3: ["Multiply {t} × {rk}, then lowest form.", "{t} × {rk} करो, फिर सरलतम रूप।", "{t} × {rk} કરો, પછી સાદું રૂપ."],
  bFlip: ["Flip", "पलटो", "ઉલટાવો"], lAns: ["Answer", "उत्तर", "જવાબ"],
  noteWhole: ["Whole number? Leave the bottom as 1.", "पूर्ण संख्या? नीचे 1 रहने दो।", "પૂર્ણ સંખ્યા? નીચે 1 રહેવા દો."],
  capFlip: ["Dividing by {k} is multiplying by {rk}.", "{k} से भाग देना = {rk} से गुणा करना।", "{k} થી ભાગવું = {rk} થી ગુણવું."],
  capPick: ["Test a calculation: put its answer back in the frame.", "एक गणना परखो: उसका उत्तर फ्रेम में वापस रखो।", "એક ગણતરી ચકાસો: તેનો જવાબ ફ્રેમમાં પાછો મૂકો."],
  lTried: ["You tried", "तुमने चुना", "તમે પસંદ કર્યું"], lPut: ["Put back", "वापस रखा", "પાછું મૂક્યું"],
  tryNo: ["That is not the total {t}. Try another.", "यह कुल {t} नहीं है। दूसरी चुनो।", "આ કુલ {t} નથી. બીજી પસંદ કરો."],
  szMore: ["{v} is more than {t}: each part is less than 1.", "{v}, {t} से ज़्यादा है: हर भाग 1 से कम है।", "{v}, {t} કરતાં વધારે છે: દરેક ભાગ 1 કરતાં ઓછો છે."],
  szLess: ["{v} is less than {t}: sharing makes parts smaller.", "{v}, {t} से कम है: बाँटने पर भाग छोटे होते हैं।", "{v}, {t} કરતાં ઓછું છે: વહેંચવાથી ભાગ નાના થાય છે."],
  w1: ["Frame: {f}. The ? is the missing part.", "फ्रेम: {f}। ? खाली भाग है।", "ફ્રેમ: {f}. ? ખાલી ભાગ છે."],
  w2: ["Undo the × by dividing: {e}.", "× को उलटने के लिए भाग दो: {e}।", "× ઉલટાવવા ભાગો: {e}."],
  w3: ["Divide by {k} = multiply by {rk}: {t} × {rk} = {v}.", "{k} से भाग = {rk} से गुणा: {t} × {rk} = {v}।", "{k} થી ભાગ = {rk} થી ગુણાકાર: {t} × {rk} = {v}."],
  w4: ["Put back: {v} × {k} = {t}. It fits the story.", "वापस रखो: {v} × {k} = {t}। कहानी में ठीक बैठता है।", "પાછું મૂકો: {v} × {k} = {t}. વાર્તામાં બરાબર બેસે છે."],
  lNum: ["Numerator", "अंश", "અંશ"], lDen: ["Denominator", "हर", "છેદ"], lSh: ["Shared by", "हिस्से", "ભાગ"],
  nCake: ["cake", "केक", "કેક"], nPizza: ["pizza", "पिज़्ज़ा", "પિઝા"], nBar: ["chocolate bar", "चॉकलेट बार", "ચોકલેટ બાર"],
  pFriends: ["friends", "दोस्तों", "મિત્રો"], pChildren: ["children", "बच्चों", "બાળકો"], pGuests: ["guests", "मेहमानों", "મહેમાનો"],
  sTpl: ["{a} of a {x} is shared equally among {b} {y}.", "{x} का {a} भाग {b} {y} में बराबर बाँटा।", "{x}નો {a} ભાગ {b} {y}માં સરખો વહેંચ્યો."]
});

/* ---- exact fractions: [numerator, denominator], always in lowest terms ---- */
function fr(n, d) { d = d == null ? 1 : d; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; return [n / g, d / g]; }
function frMul(a, b) { return fr(a[0] * b[0], a[1] * b[1]); }
function frDiv(a, b) { return fr(a[0] * b[1], a[1] * b[0]); }
function frAdd(a, b) { return fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
function frEq(a, b) { return a[0] * b[1] === b[0] * a[1]; }
function frRec(a) { return fr(a[1], a[0]); }
function frS(f) { return f[1] === 1 ? String(f[0]) : f[0] + "/" + f[1]; }
function frM(f) { if (f[1] === 1 || f[0] < f[1]) return frS(f); var wh = Math.floor(f[0] / f[1]); return wh + " " + (f[0] - wh * f[1]) + "/" + f[1]; }   /* a value shown as a mixed number when it is above 1 */

/* ---- the six stories. tot = the total, kn = the known part, gap = which factor is missing ("things" = how many, "each" = size of each) ---- */
var RR = [
  { story: "tR1", tot: [8, 1], kn: [1, 4], gap: "things", uT: "uM", uK: "uM", uG: "uBags", tray: ["T", "K", "G"], ord: ["mult", "right", "rev", "sum"], steps: ["frame", "pick", "work"] },
  { story: "tR2", tot: [1, 2], kn: [8, 1], gap: "each", uT: "uM", uK: "uBadges", uG: "uM", tray: ["G", "T", "K"], ord: ["rev", "sum", "mult", "right"], steps: ["frame", "pick", "work"] },
  { story: "tR3", tot: [5, 1], kn: [1, 6], gap: "things", uT: "uKg", uK: "uKg", uG: "uLoaves", tray: ["K", "G", "T"], ord: ["right", "mult", "sum", "rev"], steps: ["frame", "pick", "work"] },
  { story: "tR4", tot: [1, 4], kn: [5, 1], gap: "each", uT: "uLitre", uK: "uCups", uG: "uLitre", tray: ["T", "K", "G"], ord: ["sum", "rev", "right", "mult"], steps: ["frame", "pick", "work"] },
  { story: "tR5", tot: [1, 5], kn: [3, 1], gap: "each", uT: "uCake", uK: "uFriends", uG: "uCake", tray: ["K", "T", "G"], ord: ["rev", "right", "sum", "mult"], steps: ["frame", "pick", "work"] },
  { story: "tStory", tot: [3, 4], kn: [3, 1], gap: "each", uT: "", uK: "", uG: "", tray: [], ord: ["mult", "sum", "right", "rev"], steps: ["story", "pick", "work"] }
];
var KINDS = [["nCake", "pFriends"], ["nPizza", "pChildren"], ["nBar", "pGuests"]];
var KEYS = ["1", "2", "3", "del", "4", "5", "6", "/", "7", "8", "9", "0"];

function frameOf(r) { return r.gap === "things" ? ["G", "K", "T"] : ["K", "G", "T"]; }
function cardTxt(r, c) { return c === "G" ? "?" : frS(c === "K" ? r.kn : r.tot); }
function frameStr(r) { var f = frameOf(r).map(function (c) { return cardTxt(r, c); }); return f[0] + " × " + f[1] + " = " + f[2]; }
function unitOf(r, c) { return c === "T" ? r.uT : c === "K" ? r.uK : r.uG; }
function truthV(r) { return frDiv(r.tot, r.kn); }
function exprParts(r, k) { return k === "right" ? [r.tot, "÷", r.kn] : k === "rev" ? [r.kn, "÷", r.tot] : k === "mult" ? [r.tot, "×", r.kn] : [r.tot, "+", r.kn]; }
function exprVal(r, k) { var p = exprParts(r, k); return p[1] === "÷" ? frDiv(p[0], p[2]) : p[1] === "×" ? frMul(p[0], p[2]) : frAdd(p[0], p[2]); }
function exprStr(r, k) { var p = exprParts(r, k); return frS(p[0]) + " " + p[1] + " " + frS(p[2]); }
function putBack(r, k) { return frMul(exprVal(r, k), r.kn); }   /* the value in the gap, times the known part: it must give the total */
function tkW(s, size) {   /* width of one token: "a/b", "w a/b", "ok", "ne" or plain text */
  var m = /^(\d+) (\d+)\/(\d+)$/.exec(s), p = /^(\d+)\/(\d+)$/.exec(s);
  if (m) return measure(m[1], size) + 10 + Math.max(measure(m[2], size), measure(m[3], size)) + size * 0.3;
  if (p) return Math.max(measure(p[1], size), measure(p[2], size)) + size * 0.3;
  if (s === "ok") return size * 0.9;
  if (s === "ne") return measure("=", size);
  return measure(s, size);
}
function sfracAt(g, n, d, x, cy, size, fill) {   /* a stacked fraction with its left edge at x and its bar on the line cy; returns its width */
  var w = Math.max(measure(n, size), measure(d, size)) + size * 0.3, cx = x + w / 2;
  txt(g, n, cx, cy - size * 0.31, { anchor: "middle", fill: fill }).setAttribute("font-size", size);
  el("line", { x1: x + size * 0.04, x2: x + w - size * 0.04, y1: cy, y2: cy, stroke: fill, "stroke-width": Math.max(3, size * 0.08), "stroke-linecap": "round" }, g);
  txt(g, d, cx, cy + size * 1.03, { anchor: "middle", fill: fill }).setAttribute("font-size", size);
  return w;
}
function tkDraw(g, s, x, cy, size, fill) {
  var m = /^(\d+) (\d+)\/(\d+)$/.exec(s), p = /^(\d+)\/(\d+)$/.exec(s), w = tkW(s, size);
  if (m) { txt(g, m[1], x + measure(m[1], size) / 2, cy + size * 0.36, { anchor: "middle", fill: fill }).setAttribute("font-size", size); sfracAt(g, m[2], m[3], x + measure(m[1], size) + 10, cy, size, fill); }
  else if (p) sfracAt(g, p[1], p[2], x, cy, size, fill);
  else if (s === "ok") tickMark(g, x + w / 2, cy + size * 0.04, size * 0.9, C.good);
  else if (s === "ne") {
    txt(g, "=", x + w / 2, cy + size * 0.36, { anchor: "middle", fill: fill }).setAttribute("font-size", size);
    el("line", { x1: x + w * 0.2, y1: cy + size * 0.34, x2: x + w * 0.8, y2: cy - size * 0.34, stroke: fill, "stroke-width": Math.max(4, size * 0.1), "stroke-linecap": "round" }, g);
  } else txt(g, s, x + w / 2, cy + size * 0.36, { anchor: "middle", fill: fill }).setAttribute("font-size", size);
  return w;
}
function tokens(g, toks, cx, cy, size, fill) {   /* a line of fractions, numbers and signs centred on cx; a token may be [text, colour] */
  var gap = size * 0.3, items = toks.map(function (t) { var s = typeof t === "string" ? t : t[0]; return { s: s, c: typeof t === "string" ? fill : t[1], w: tkW(s, size) }; });
  var tot = items.reduce(function (a, it) { return a + it.w; }, 0) + gap * (items.length - 1), x = cx - tot / 2;
  items.forEach(function (it) { tkDraw(g, it.s, x, cy, size, it.c); x += it.w + gap; });
  return tot;
}
function cardFace(g, r, c, cx, cy, ink) {   /* a story card: the number and its unit, centred */
  var num = cardTxt(r, c), unit = tr(unitOf(r, c)), size = 48, nw = tkW(num, size), uw = measure(unit, T.label, REG), x = cx - (nw + 18 + uw) / 2;
  tkDraw(g, num, x, cy, size, ink);
  txt(g, unit, x + nw + 18, cy + T.label * 0.35, { size: "label", weight: REG, fill: ink });
}
function roleLabel(g, role, cx, y, wd) { txt(g, tr(role === 0 ? "lHow" : role === 1 ? "lEach" : "lTot"), cx, y, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: wd }); }

/* ---- actions ---- */
function tapCard(c) { var w = S.w; if (w.box.indexOf(c) >= 0) return; w.sel = w.sel === c ? null : c; sfx.tick(); }
function tapBox(i) {
  var w = S.w, j;
  if (w.sel != null) { j = w.box.indexOf(w.sel); if (j >= 0) w.box[j] = null; w.box[i] = w.sel; w.sel = null; sfx.pop(); }
  else if (w.box[i] != null) { w.box[i] = null; sfx.tick(); }
}
function keyPress(k) {
  var w = S.w, f = w.f ? "d" : "n";
  if (k === "/") { w.f = 1; return; }
  if (k === "del") { if (w[f] === "" && w.f === 1) w.f = 0; else w[f] = w[f].slice(0, -1); return; }
  if (w[f].length >= 3) return;
  w[f] = (w[f] === "0" ? "" : w[f]) + k;
}
function typedFr(w) { return [+w.n, w.d === "" ? 1 : +w.d]; }
function setStory(key, d) {
  var w = S.w;
  if (key === "sd") { w.sd = clampN(w.sd + d, 2, 9); w.sn = Math.min(w.sn, w.sd - 1); }
  else if (key === "sn") w.sn = clampN(w.sn + d, 1, w.sd - 1);
  else w.ss = clampN(w.ss + d, 2, 9);
  sfx.tick();
}

/* ---- the board ---- */
function frameRow(g, cx, y, bwid, bhgt, gw, vals, size) {   /* the frame, read only: (how many) x (each) = total; a "?" is the gap */
  var x0 = cx - (3 * bwid + 2 * gw) / 2, i;
  for (i = 0; i < 3; i++) {
    var x = x0 + i * (bwid + gw), gp = vals[i] === "?";
    el("rect", { x: x, y: y, width: bwid, height: bhgt, rx: 22, fill: gp ? C.warmPale : "#fff", stroke: gp ? C.purple : C.hair, "stroke-width": gp ? 5 : 3, "stroke-dasharray": gp ? "14 10" : null }, g);
    tokens(g, [vals[i]], x + bwid / 2, y + bhgt / 2, size, gp ? C.purple : C.ink);
    roleLabel(g, i, x + bwid / 2, y + bhgt + 46, bwid + gw - 10);
    if (i < 2) txt(g, i === 0 ? "×" : "=", x + bwid + gw / 2, y + bhgt / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.inkSoft });
  }
}
function drawFrameStep(g, bw, bh, r, w) {
  var oy = clampN((bh - 480) / 3, 0, 40), y0 = 56 + oy, bwid = 250, bhgt = 150, gw = 90, x0 = (bw - (3 * bwid + 2 * gw)) / 2, i;
  for (i = 0; i < 3; i++) {
    var x = x0 + i * (bwid + gw), c = w.box[i], b = bbtn(g, "box:" + i, "box " + (i + 1), x, y0, bwid, bhgt, null, (function (k) { return function () { tapBox(k); }; })(i), { kind: c === "G" ? "warm" : c ? "selected" : "ghost", r: 22, dim: false });
    if (c) tokens(b, [cardTxt(r, c)], x + bwid / 2, y0 + bhgt / 2, 56, c === "G" ? C.warmDark : C.accentDark);
    else if (w.sel) el("rect", { x: x + 6, y: y0 + 6, width: bwid - 12, height: bhgt - 12, rx: 18, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "12 10", "pointer-events": "none" }, b);
    roleLabel(g, i, x + bwid / 2, y0 + bhgt + 46, bwid + gw - 10);
    if (i < 2) txt(g, i === 0 ? "×" : "=", x + bwid + gw / 2, y0 + bhgt / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.inkSoft });
  }
  var ty = y0 + bhgt + 96, cw = 340, th = 130, tg = 40, tx0 = (bw - (3 * cw + 2 * tg)) / 2;
  r.tray.forEach(function (c, k) {
    var x = tx0 + k * (cw + tg), placed = w.box.indexOf(c) >= 0;
    if (placed) { el("rect", { x: x, y: ty, width: cw, height: th, rx: 24, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "12 10" }, g); return; }
    var b = bbtn(g, "card:" + c, "card " + c, x, ty, cw, th, null, (function (cc) { return function () { tapCard(cc); }; })(c), { kind: w.sel === c ? "selected" : "ghost", r: 24, dim: false });
    cardFace(b, r, c, x + cw / 2, ty + th / 2, w.sel === c ? C.accentDark : C.ink);
  });
}
function drawStoryStep(g, bw, bh, r, w) {
  var oy = clampN((bh - 480) / 3, 0, 40), y0 = 100 + oy, sw = 320, sg = 64, sx0 = (bw - (3 * sw + 2 * sg)) / 2;
  var defs3 = [["sn", "lNum", String(w.sn), w.sn <= 1, w.sn >= w.sd - 1], ["sd", "lDen", String(w.sd), w.sd <= 2, w.sd >= 9], ["ss", "lSh", String(w.ss), w.ss <= 2, w.ss >= 9]];
  defs3.forEach(function (s, i) {
    var x = sx0 + i * (sw + sg);
    txt(g, tr(s[1]), x + sw / 2, y0 - 16, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: sw });
    stepper(g, s[0], x, y0, sw, 104, s[2], (function (k) { return function () { setStory(k, -1); }; })(s[0]), (function (k) { return function () { setStory(k, 1); }; })(s[0]), { minusOff: s[3], plusOff: s[4] });
  });
  var cy0 = y0 + 104 + 52, cw = 320;
  KINDS.forEach(function (k, i) {
    bbtn(g, "kind:" + i, tr(k[0]), sx0 + i * (cw + sg), cy0, cw, 104, tr(k[0]), (function (n) { return function () { w.kind = n; sfx.tick(); }; })(i), { kind: "ghost", selected: w.kind === i, size: "prompt", dim: false });
  });
  var K3 = KINDS[w.kind], s = tr("sTpl", { x: tr(K3[0]), y: tr(K3[1]), b: w.ss }), parts = s.split("{a}"), amt = w.sn + "/" + w.sd, size = 40, sy = cy0 + 104 + 90, lt = parts[0].trim(), rt = (parts[1] || "").trim(), tot, x;
  [40, 36, 32, 31].some(function (sz) { size = sz; return measure(lt, sz) + measure(rt, sz) + tkW(amt, 44) + 2 * sz * 0.5 <= bw - 80; });
  tot = measure(lt, size) + measure(rt, size) + tkW(amt, 44) + 2 * size * 0.5; x = (bw - tot) / 2;
  txt(g, lt, x, sy + size * 0.35, { size: "prompt" }).setAttribute("font-size", size); x += measure(lt, size) + size * 0.5;
  x += tkDraw(g, amt, x, sy, 44, C.accentDark) + size * 0.5;
  txt(g, rt, x, sy + size * 0.35, { size: "prompt" }).setAttribute("font-size", size);
}
function drawPickStep(g, bw, bh, r, w) {
  var y0 = 36 + clampN((bh - 480) / 4, 0, 14), vals = frameOf(r).map(function (c) { return cardTxt(r, c); });
  frameRow(g, bw / 2, y0, 200, 100, 70, vals, 44);
  if (!w.tried) { wrapTxt(g, tr("capPick"), 90, y0 + 240, bw - 180, { size: "micro", lh: 40, max: 2 }); return; }
  var r1 = exprParts(r, w.tried), v = exprVal(r, w.tried), pb = putBack(r, w.tried), ya = y0 + 214, yb = ya + 112;
  txt(g, tr("lTried"), 60, ya + 10, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 200 });
  tokens(g, [frS(r1[0]), r1[1], frS(r1[2]), "=", frM(v)], bw / 2 + 80, ya, 40, C.ink);
  txt(g, tr("lPut"), 60, yb + 10, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 200 });
  tokens(g, [frM(v), "×", frS(r.kn), "=", frM(pb), ["ne", C.coralDark], frS(r.tot)], bw / 2 + 80, yb, 40, C.ink);
  txt(g, tr("tryNo", { t: frS(r.tot) }), bw / 2, yb + 94, { size: "label", anchor: "middle", fill: C.coralDark, maxw: bw - 100, sizes: ["label", "micro"] });
}
function delIcon(b, x, y) {
  el("path", { d: "M" + (x + 24) + " " + (y + 52) + " L" + (x + 44) + " " + (y + 28) + " H" + (x + 82) + " V" + (y + 76) + " H" + (x + 44) + " Z", fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linejoin": "round" }, b);
  el("path", { d: "M" + (x + 54) + " " + (y + 42) + " L" + (x + 72) + " " + (y + 62) + " M" + (x + 72) + " " + (y + 42) + " L" + (x + 54) + " " + (y + 62), stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round" }, b);
}
function fieldBox(g, id, x, y, wd, val, ph, active, off, onTap) {
  var b = bbtn(g, id, id, x, y, wd, 104, null, onTap, { kind: "ghost", selected: active, r: 20, disabled: off, dim: false });
  if (val !== "") txt(b, val, x + wd / 2, y + 52 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink });
  else txt(b, ph, x + wd / 2, y + 52 + T.xl * 0.35, { size: "xl", anchor: "middle", weight: REG, fill: "#B8C4D4" });
}
function drawWorkStep(g, bw, bh, r, w) {
  var kx = bw - 44 - 440, ky = 62, lx = 44, lw = kx - 30 - lx, rk = frRec(r.kn), v = truthV(r), done = S.closed;
  /* row 1: the calculation, then flipped */
  var toks = w.flipped ? [frS(r.tot), "×", [frS(rk), C.accent]] : [frS(r.tot), "÷", frS(r.kn)];
  if (done) toks = toks.concat(["=", [frM(v), C.goodDark]]);
  tokens(g, toks, lx + (lw - 270) / 2, 100, 48, C.ink);
  bbtn(g, "flip", "flip", lx + lw - 250, 40, 250, 104, tr("bFlip"), function () { w.flipped = true; sfx.fold(); }, { kind: "primary", size: "prompt", disabled: w.flipped || done });
  if (w.flipped) txt(g, tr("capFlip", { k: frS(r.kn), rk: frS(rk) }), lx, 204, { size: "micro", weight: REG, fill: C.inkSoft, maxw: lw });
  /* row 2: the answer, typed on the keypad */
  var fy = 226;
  txt(g, tr("lAns"), lx, fy + 52 + T.micro * 0.35, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 130 });
  fieldBox(g, "fld:0", 190, fy, 150, w.n, "–", w.f === 0 && !done, done, function () { w.f = 0; });
  txt(g, "/", 366, fy + 52 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.inkSoft });
  fieldBox(g, "fld:1", 392, fy, 150, w.d, "1", w.f === 1 && !done, done, function () { w.f = 1; });
  wrapTxt(g, tr("noteWhole"), 572, fy + 36, lx + lw - 572, { size: "micro", lh: 38, max: 2 });
  /* row 3: the answer put back in the frame */
  var yb = fy + 104 + 58, cxb = lx + 200 + (lw - 200) / 2, shown = false;
  if (done) { tokens(g, [frS(v), "×", frS(r.kn), "=", frS(r.tot), "ok"], cxb, yb, 40, C.goodDark); shown = true; }
  else if (w.lastTry) { tokens(g, [frS(w.lastTry), "×", frS(r.kn), "=", frM(frMul(w.lastTry, r.kn)), ["ne", C.coralDark], frS(r.tot)], cxb, yb, 40, C.ink); shown = true; }
  if (shown) txt(g, tr("lPut"), lx, yb + 10, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 190 });
  if (done) txt(g, tr(v[0] * r.tot[1] > r.tot[0] * v[1] ? "szMore" : "szLess", { v: frS(v), t: frS(r.tot) }), lx, bh - 42, { size: "micro", weight: REG, fill: C.inkSoft, maxw: bw - 88, sizes: ["micro"] });
  /* the keypad */
  KEYS.forEach(function (k, i) {
    var x = kx + (i % 4) * 112, y = ky + Math.floor(i / 4) * 112;
    var b = bbtn(g, "key:" + k, k === "del" ? "delete" : k, x, y, 104, 104, k === "del" ? null : k, function () { keyPress(k); sfx.tick(); }, { kind: "ghost", size: "xl", disabled: done });
    if (k === "del") delIcon(b, x, y);
  });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function () { return { box: [null, null, null], sel: null, flipped: false, n: "", d: "", f: 0, tried: null, lastTry: null, sn: 1, sd: 2, ss: 2, kind: 0 }; },
  task: function (r, id) {
    if (id === "frame" || id === "story") return tr(r.story);
    if (id === "pick") return tr("tPick", { f: frameStr(r) });
    return tr("tWork", { e: exprStr(r, "right") });
  },
  say: function (r, id) { return tr(id === "frame" ? "sFrame" : id === "story" ? "sStory" : id === "pick" ? "sPick" : "sWork"); },
  ready: function (r, id, w) {
    if (id === "frame") return w.box.every(function (c) { return c != null; });
    if (id === "story") return true;
    return w.flipped && w.n !== "" && (w.d === "" || +w.d > 0);
  },
  judge: function (r, id, w) {
    if (id === "frame") {
      var ok = frameOf(r);
      if (w.box[2] !== "T") return { kind: "tot" };
      return w.box[0] === ok[0] && w.box[1] === ok[1] ? null : { kind: "ord" };
    }
    if (id === "story") {
      var amtOk = frEq([w.sn, w.sd], [3, 4]), shOk = w.ss === 3;
      return amtOk && shOk ? null : { kind: amtOk ? "sh" : shOk ? "amt" : "both" };
    }
    var n = +w.n, d = w.d === "" ? 1 : +w.d, tv = truthV(r);
    if (n * tv[1] === tv[0] * d) { w.lastTry = null; return gcd(n, d) === 1 ? null : { kind: "low" }; }
    w.lastTry = fr(n, d); return { kind: "val" };
  },
  reveal: function (r, id, w) {
    if (id === "frame") w.box = frameOf(r).slice();
    if (id === "story") { w.sn = 3; w.sd = 4; w.ss = 3; }
    if (id === "work") { var v = truthV(r); w.flipped = true; w.n = String(v[0]); w.d = v[1] === 1 ? "" : String(v[1]); w.lastTry = null; }
  },
  pick: function (r) { return { opts: r.ord.map(function (k) { return exprStr(r, k); }), ans: exprStr(r, "right") }; },
  truth: function (r) { return exprStr(r, "right") + " = " + frS(truthV(r)); },
  msg: function (r, id, kind, j) {
    var f = frameStr(r), e = exprStr(r, "right"), v = frS(truthV(r)), k = frS(r.kn), t = frS(r.tot);
    if (id === "frame") return kind === "right" ? tr("rFrame", { f: f }) : kind === "ans" ? tr("ansFrame", { f: f }) : tr(j && j.kind === "tot" ? "mFrT" : "mFrO");
    if (id === "story") return kind === "right" ? tr("rStory") : kind === "ans" ? tr("ansStory") : tr(j.kind === "amt" ? "mStAmt" : j.kind === "sh" ? "mStSh" : "mStBoth");
    if (id === "pick") {
      if (kind === "right") return tr("rPick", { e: e });
      if (S.chosen != null && r.ord[S.chosen]) S.w.tried = r.ord[S.chosen];   /* the calculation just tried is put back on the board */
      return kind === "ans" ? tr("ansPick", { e: e }) : tr("mPick");
    }
    if (kind === "right") return tr("rWork", { v: v, k: k, t: t });
    if (kind === "ans") return tr("ansWork", { v: v, k: k, t: t });
    return tr(j && j.kind === "low" ? "mWorkLow" : "mWork", { t: t });
  },
  hints: function (r, id) {
    var e = exprStr(r, "right"), k = frS(r.kn), t = frS(r.tot), rk = frS(frRec(r.kn));
    if (id === "frame") return [tr("hF1"), tr("hF2"), tr(r.gap === "things" ? "hF3a" : "hF3b", { t: t, k: k })];
    if (id === "story") return [tr("hS1"), tr("hS2"), tr("hS3")];
    if (id === "pick") return [tr("hP1"), tr("hP2"), tr("hP3", { e: e })];
    return [tr("hW1"), tr("hW2", { k: k, rk: rk }), tr("hW3", { t: t, rk: rk })];
  },
  working: function (r) {
    var v = frS(truthV(r)), k = frS(r.kn), t = frS(r.tot), rk = frS(frRec(r.kn));
    return [tr("w1", { f: frameStr(r) }), tr("w2", { e: exprStr(r, "right") }), tr("w3", { k: k, rk: rk, t: t, v: v }), tr("w4", { v: v, k: k, t: t })];
  },
  snap: function (r, w, id) {
    return { frameBoxes: w.box.slice(), selectedCard: w.sel, flipped: w.flipped, typedNumerator: w.n, typedDenominator: w.d, storyNumerator: w.sn, storyDenominator: w.sd, storyShares: w.ss, storyKind: w.kind };
  },
  solve: function (r, id, w) { if (id !== "pick") this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id === "frame") { var o = frameOf(r).slice(); w.box = [o[2], o[1], o[0]]; }
    if (id === "story") { w.sn = 1; w.sd = 2; w.ss = 2; }
    if (id === "work") { var v = truthV(r); w.flipped = true; w.n = String(v[0] + 1); w.d = v[1] === 1 ? "" : String(v[1]); }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId();
    (id === "frame" ? drawFrameStep : id === "story" ? drawStoryStep : id === "pick" ? drawPickStep : drawWorkStep)(g, bw, bh, r, w);
  },
  introArt: function (g, x, y, w, h) { tokens(g, ["?", "×", "1/4", "=", "8"], x + w / 2, y + h / 2, 64, C.accentDark); },
  geo: function () { return { step: stepId(), keys: KEYS, tray: roundOf().tray, ids: "card:T|K|G box:0|1|2 flip fld:0|1 key:0-9,/,del sn-|sn+ sd-|sd+ ss-|ss+ kind:0|1|2" }; },
  pillKeys: { sFrame: 0, sStory: 0, sPick: 0, sWork: 0, rFrame: { f: "8 × ? = 1/2" }, mFrT: 0, mFrO: 0, ansFrame: { f: "8 × ? = 1/2" }, mStAmt: 0, mStSh: 0, mStBoth: 0, rStory: 0, ansStory: 0,
    rPick: { e: "3/4 ÷ 3" }, mPick: 0, ansPick: { e: "3/4 ÷ 3" }, rWork: { v: "1/20", k: "5", t: "1/4" }, mWork: { t: "1/4" }, mWorkLow: 0, ansWork: { v: "1/20", k: "5", t: "1/4" },
    hF1: 0, hF2: 0, hF3a: { t: "8", k: "1/4" }, hF3b: { t: "1/4", k: "5" }, hS1: 0, hS2: 0, hS3: 0, hP1: 0, hP2: 0, hP3: { e: "3/4 ÷ 3" }, hW1: 0, hW2: { k: "1/4", rk: "4" }, hW3: { t: "1/4", rk: "1/5" } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "multiply_or_divide_chooser" });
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
