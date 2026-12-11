// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch13_viral_newtools/class8_ch13_digit_lab.html ("Digit Lab: Why 9, 11, 37 and 1001 Appear", M3.S10.T10.C48.2D1; the HTML's own id was class8_ch13_digit_lab).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S10.T10.C48.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Digit Lab: Why 9, 11, 37 and 1001 Appear board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Digit Lab: Why 9, 11, 37 and 1001 Appear"></svg>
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

/* Digit Lab: Why 9, 11, 37 and 1001 Appear · M3.S10.T10.C48.2D1 · CBSE Class 8 maths ch 13 "Algebra Play" (plan cbse_eng_maths8_ch13; the HTML's own id was class8_ch13_digit_lab).
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures are Gemini images embedded as WebP (no remote fetch); the board's axes, marks, labels and controls are drawn from the data. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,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"};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M3.S10.T10.C48.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var T = { hero: 112, display: 72, xl: 56, speech: 44, prompt: 40, label: 32, micro: 31, tick: 28 };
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
function A(fn) { return function (e) { if (S.screen !== "walk" || S.closed) return; R.lastAct = now(); fn(e); invalidate(); }; }   /* an action on the board */

/* ------------------------------------------------------------ state ---- */
var S = null, R = { timers: [], sound: true, starsIn: 0, starAt: [], doneAt: 0, finishedFired: false, lastAct: 0, fx: {} };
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
  clearTimers();
  i = Math.max(0, Math.min(SESSION - 1, i | 0));
  S.i = i; S.si = 0; S.tries = {}; S.chosen = null; S.w = ENG.reset(ENG.rounds[i]); S.hintRung = 0; S.hintCard = false;
  S.closed = false; S.missed = false; S.revealed = false; S.visited[i] = true; S.screen = "walk"; R.fx = {};
  say(stageSay()); R.lastAct = now(); invalidate();
}
function startTool() { if (S.screen !== "intro") return; enterRound(0); }
function restartSession() { clearTimers(); R.starsIn = 0; R.starAt = []; S = freshState(true); enterRound(0); }
function goHome() { clearTimers(); R.starsIn = 0; R.starAt = []; S = freshState(false); invalidate(); }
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
  if (S.tries[id] < 2) { sfx.miss(); say(why, "miss"); return; }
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
  if (S.screen !== "walk" || S.closed || !ready()) return;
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
  if (S.screen !== "walk" || S.closed) return;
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
  if (S && S.screen === "walk" && !S.closed && S.pill.kind !== "hint" && now() - R.lastAct > STUCK_MS) askHint(true);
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
  txt(g, tr("pts", { n: Math.max(0, S.points) }), 1326, 52, { size: "label", anchor: "end", fill: C.ink, maxw: 220 });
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
  var x1 = 1560, pitch = Math.min(66, Math.floor((x1 - (L.bubble.x + L.bubble.w) - 24) / SESSION)), nav = grp(g, { "data-nav": "1" });   /* the dots share the strip right of the message pill: the pitch shrinks with the round count so the first dot never reaches the pill (7 rounds: 55) */
  for (var i = 0; i < SESSION; i++) {
    var cx = x1 - pitch * (SESSION - i) + pitch / 2, cy = L.bar.y + L.bar.h / 2, here = i === S.i, doneP = S.results[i] != null || (S.visited[i] && i < S.i);
    var dg = grp(nav, { class: "btn" });
    if (here) el("circle", { cx: cx, cy: cy, r: 12, fill: C.accent }, dg);
    else el("circle", { cx: cx, cy: cy, r: 9, fill: doneP ? "#8FB0D3" : "#fff", stroke: doneP ? "none" : "#B8C4D4", "stroke-width": doneP ? 0 : 2.5 }, dg);
    el("rect", { x: cx - pitch / 2, y: 822, width: pitch, height: 66, fill: "transparent" }, dg);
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
function tex(key) {   /* a Gemini texture as a fill for any shape: "url(#tx_key)"; a picture that is not there is plain cloth */
  if (!IMG[key]) return C.cloth;
  var id = "tx_" + key; if (!PATS[id]) {
    PATS[id] = 1; var p = el("pattern", { id: id, patternContentUnits: "objectBoundingBox", width: 1, height: 1 }, PATS.sd);
    el("image", { href: IMG[key], x: 0, y: 0, width: 1, height: 1, preserveAspectRatio: "none" }, p);
  }
  return "url(#" + id + ")";
}
function texAt(id, key, x, y, w, h) {   /* a texture pinned to a fixed box (for wedges cut from one picture) */
  if (!IMG[key]) return C.cloth;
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
var PICN = 0;
function picture(parent, key, x, y, w, h, o) {   /* a Gemini picture in a rounded frame; "slice" fills the box, "meet" shows all of it. Nothing is drawn when the picture is missing */
  if (!IMG[key]) return null; o = o || {};
  var root = parent.ownerSVGElement || parent, id = "pc" + (PICN++), d0 = root.querySelector("defs") || el("defs", null, root);
  var cp = el("clipPath", { id: id }, d0); el("rect", { x: x, y: y, width: w, height: h, rx: o.r != null ? o.r : 18 }, cp);
  var g = grp(parent, o.cls ? { class: o.cls } : {});
  if (o.frame !== false) el("rect", { x: x - 4, y: y - 4, width: w + 8, height: h + 8, rx: (o.r != null ? o.r : 18) + 4, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  el("image", { href: IMG[key], x: x, y: y, width: w, height: h, preserveAspectRatio: o.fit === "meet" ? "xMidYMid meet" : "xMidYMid slice", "clip-path": "url(#" + id + ")" }, g);
  return g;
}

/* ------------------------------------------------------------ helpers for the data tools ---- */
function scenePt(e) {   /* a pointer event -> board units */
  var p = scene.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; var m = scene.getScreenCTM();
  return m ? p.matrixTransform(m.inverse()) : { x: 0, y: 0 };
}
/* Drags: draw a node with data-drag="id". The engine gets ENG.onDrag(id, "start" | "move" | "end", pt, moved) with pt in board units.
   The board is redrawn on every change, so keep the dragged state in the engine's own `w`, never in a node. A press that does not move is still a tap. */
var DRG = null;
scene.addEventListener("pointerdown", function (e) {
  if (!S || S.screen !== "walk" || S.closed || !ENG || !ENG.onDrag) return;
  var n = e.target; while (n && n !== scene) { if (n.getAttribute && n.getAttribute("data-drag")) break; n = n.parentNode; }
  if (!n || n === scene) return;
  DRG = { id: n.getAttribute("data-drag"), pid: e.pointerId, moved: false, x0: e.clientX, y0: e.clientY, hit: hitOf(e) };
  try { scene.setPointerCapture(e.pointerId); } catch (x) {}
  R.lastAct = now(); ENG.onDrag(DRG.id, "start", scenePt(e), false); invalidate();
});
scene.addEventListener("pointermove", function (e) {
  if (!DRG || e.pointerId !== DRG.pid) return;
  if (Math.abs(e.clientX - DRG.x0) + Math.abs(e.clientY - DRG.y0) > 6) DRG.moved = true;
  if (!DRG.moved) return; R.lastAct = now(); ENG.onDrag(DRG.id, "move", scenePt(e), true); invalidate();
});
function endDrag(e) {   /* pointer capture sends the release to the board, so a press that never moved is turned back into its tap here */
  if (!DRG || e.pointerId !== DRG.pid) return; var d = DRG; DRG = null;
  if (S.screen !== "walk" || S.closed) return;
  ENG.onDrag(d.id, "end", scenePt(e), d.moved);
  if (!d.moved && d.hit) { FIRED = now(); fire(d.hit, e); }
  invalidate();
}
scene.addEventListener("pointerup", endDrag); scene.addEventListener("pointercancel", endDrag);

function stepper(g, idp, x, y, valueW, val, min, max, stp, onSet, o) {   /* [-] value [+] ; 104-unit buttons ; o.fmt formats the value ; returns the right edge */
  o = o || {}; var b = TOUCH, fmt = o.fmt || String, off = !!o.disabled;
  bbtn(g, idp + "-", "decrease", x, y, b, b, "−", function () { var v = Math.max(min, +(val - stp).toFixed(6)); if (v !== val) { onSet(v); sfx.tick(); } }, { kind: "ghost", size: "xl", disabled: off || val <= min });
  el("rect", { x: x + b + 10, y: y, width: valueW, height: b, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, fmt(val), x + b + 10 + valueW / 2, y + b / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink, maxw: valueW - 16, sizes: ["xl", "prompt", "label"] });
  bbtn(g, idp + "+", "increase", x + b + valueW + 20, y, b, b, "+", function () { var v = Math.min(max, +(val + stp).toFixed(6)); if (v !== val) { onSet(v); sfx.tick(); } }, { kind: "ghost", size: "xl", disabled: off || val >= max });
  return x + 2 * b + valueW + 20;
}
function marker(g, kind, cx, cy, r, fill, stroke, a) {   /* circle | square | triangle | diamond : the shape tells two series apart in black and white */
  a = a || {}; var at = { fill: fill, stroke: stroke || "#fff", "stroke-width": a["stroke-width"] || 3, "stroke-linejoin": "round", class: a.class, style: a.style };
  if (kind === "square") { at.x = cx - r * 0.9; at.y = cy - r * 0.9; at.width = r * 1.8; at.height = r * 1.8; return el("rect", at, g); }
  if (kind === "triangle") { at.d = "M" + cx + " " + (cy - r * 1.15) + " L" + (cx + r * 1.1) + " " + (cy + r * 0.85) + " L" + (cx - r * 1.1) + " " + (cy + r * 0.85) + " Z"; return el("path", at, g); }
  if (kind === "diamond") { at.d = "M" + cx + " " + (cy - r * 1.2) + " L" + (cx + r * 1.2) + " " + cy + " L" + cx + " " + (cy + r * 1.2) + " L" + (cx - r * 1.2) + " " + cy + " Z"; return el("path", at, g); }
  at.cx = cx; at.cy = cy; at.r = r; return el("circle", at, g);
}
function polyline(g, pts, col, wd, dash) {   /* pts = [[x, y], ...] ; fewer than two points draws nothing */
  if (!pts || pts.length < 2) return null;
  return el("path", { d: "M" + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L"), fill: "none", stroke: col, "stroke-width": wd || 6, "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": dash || null }, g);
}
/* plotFrame: axes, grid and tick labels inside the box (x, y, w, h).
   o = { cats:[labels] | xMin, xMax, xStep ; yMin, yMax, yStep ; yFmt, xFmt, xTitle, yTitle, left, bottom, top, right }
   returns { x0, x1, y0, y1, X(i or x-value), Y(value), valueAt(py), catAt(px) }. The grid is light, the axes are ink, tick labels are 28 units and never smaller. */
function plotFrame(g, x, y, w, h, o) {
  var lp = o.left != null ? o.left : 96, bp = o.bottom != null ? o.bottom : 70, tp = o.top != null ? o.top : 18, rp = o.right != null ? o.right : 28;
  var x0 = x + lp, x1 = x + w - rp, y0 = y + tp, y1 = y + h - bp, yf = o.yFmt || String;
  function Y(v) { return y1 - (v - o.yMin) / (o.yMax - o.yMin) * (y1 - y0); }
  function X(i2) { return o.cats ? x0 + (x1 - x0) * (i2 + 0.5) / o.cats.length : x0 + (i2 - o.xMin) / (o.xMax - o.xMin) * (x1 - x0); }
  for (var v = o.yMin; v <= o.yMax + 1e-9; v += o.yStep) {
    el("line", { x1: x0, x2: x1, y1: Y(v), y2: Y(v), stroke: v === o.yMin ? C.ink : "#C9D2DE", "stroke-width": v === o.yMin ? 4 : 2 }, g);
    txt(g, yf(+v.toFixed(6)), x0 - 12, Y(v) + T.tick * 0.35, { size: "tick", weight: REG, anchor: "end", fill: C.inkSoft });
  }
  el("line", { x1: x0, x2: x0, y1: y0, y2: y1, stroke: C.ink, "stroke-width": 4 }, g);
  if (o.cats) {
    var slot = (x1 - x0) / o.cats.length;
    o.cats.forEach(function (c, k) { el("line", { x1: X(k), x2: X(k), y1: y1, y2: y1 + 10, stroke: C.ink, "stroke-width": 3 }, g); txt(g, c, X(k), y1 + 10 + T.tick * 1.15, { size: "tick", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: slot - 4, sizes: ["tick"] }); });
  } else {
    var xf = o.xFmt || String; for (var xv = o.xMin; xv <= o.xMax + 1e-9; xv += o.xStep) { el("line", { x1: X(xv), x2: X(xv), y1: y1, y2: y1 + 10, stroke: C.ink, "stroke-width": 3 }, g); txt(g, xf(+xv.toFixed(6)), X(xv), y1 + 10 + T.tick * 1.15, { size: "tick", weight: REG, anchor: "middle", fill: C.inkSoft }); }
  }
  if (o.yTitle) { var yt = txt(g, o.yTitle, x + 28, (y0 + y1) / 2, { size: "tick", anchor: "middle", fill: C.inkSoft, maxw: (y1 - y0) - 10, sizes: ["tick"] }); yt.setAttribute("transform", "rotate(-90 " + (x + 28) + " " + ((y0 + y1) / 2) + ")"); }
  if (o.xTitle) txt(g, o.xTitle, (x0 + x1) / 2, y + h - 6, { size: "tick", anchor: "middle", fill: C.inkSoft, maxw: x1 - x0, sizes: ["tick"] });
  return { x0: x0, x1: x1, y0: y0, y1: y1, X: X, Y: Y,
    valueAt: function (py) { return o.yMin + (y1 - py) / (y1 - y0) * (o.yMax - o.yMin); },
    catAt: function (px) { return o.cats ? Math.max(0, Math.min(o.cats.length - 1, Math.floor((px - x0) / (x1 - x0) * o.cats.length))) : null; } };
}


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
  var hasBtn = !S.closed, cw = 1472 - 40 - (hasBtn ? 250 : 0);
  var lay = layoutData(task, cw, ["prompt", "label", "micro"]), th = cardH(lay.lines.length);
  card(g, 64, 108, 1472, th);
  var lh = T[lay.size] * 1.25, ty = 108 + th / 2 - (lay.lines.length - 1) * lh / 2 + T[lay.size] * 0.35;
  lay.lines.forEach(function (ln, i) { txt(g, ln, 92, ty + i * lh, { size: lay.size, fill: C.ink }); });
  if (hasBtn) button(g, "core:check", "Check", 1536 - 24 - 220, 108 + th / 2 - 32, 220, 64, tr(ENG.checkKey ? ENG.checkKey(id) : "check"), check, { kind: "primary", size: "prompt", disabled: !ready() });
  var wy = 108 + th + 12, hh = 816 - wy, pk = isPick(id), bw = pk ? 1050 : 1472, bh = hh - 28;
  placeEngine(64, wy, bw, bh); drawScene(bw, bh);
  if (pk) {
    var p = ENG.pick(r, id), lay2 = pickLayout(p.opts.length, 1134, wy + 6), grpS = grp(g, { "data-band": "surface" });
    var osz = ["prompt", "label", "micro"].filter(function (z) { return p.opts.every(function (o) { return FRACRE.test(o) || measure(o, T[z]) <= lay2[0].w - 24; }); })[0] || "micro";   /* one type size for the whole set: the biggest that fits every option */
    p.opts.forEach(function (o, i) {
      var b = lay2[i], isAns = S.closed && o === p.ans, picked = S.chosen === i;
      button(grpS, "opt:" + o, o, b.x, b.y, b.w, b.h, o, (function (v) { return function () { choose(v); }; })(i),
        { kind: isAns ? "good" : "ghost", selected: picked && !isAns, r: 26, frac: true, fsize: p.opts.length > 4 ? 44 : 52, disabled: S.closed, dim: false, size: osz, sizes: [osz] });
    });
  }
  if (S.hintCard) hintCard(g, 64, wy);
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
  el("rect", { x: hx - 6, y: hy - 6, width: hw + 12, height: hh + 12, rx: 34, fill: IMG.hero ? "#fff" : C.cloth, stroke: IMG.hero ? C.hair : C.frame, "stroke-width": 3, filter: "url(#fCard)" }, g);
  if (IMG.hero) el("image", { href: IMG.hero, x: hx, y: hy, width: hw, height: hh, preserveAspectRatio: "xMidYMid slice", "clip-path": "url(#heroClip)" }, g);
  if (ENG.hero) ENG.hero(g, hx, hy, hw, hh);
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
function render() {
  while (main.firstChild) main.removeChild(main.firstChild);
  if (S.screen === "intro" || S.screen === "finish") engEl.style.visibility = "hidden";
  if (S.screen === "intro") introView(main);
  else { header(main); if (S.screen === "finish") finishView(main); else stepView(main); footer(main); }
  document.documentElement.lang = lang === "hi" ? "hi" : lang === "gu" ? "gu" : "en";
  Array.prototype.forEach.call(document.querySelectorAll("#lang button"), function (b) { b.classList.toggle("on", b.getAttribute("data-l") === lang); });
  post({ type: "state", state: snapshot() }); saveProgress();
}
/* a page reload (an auto-reloading preview, F5) must not throw the child back to the start: progress is kept per tab and resumed on a reload only */
var SAVE_KEY = "c8ch12:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
    phaseDone: S.closed, done: S.finished,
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


/* Digit Lab - engine for the Viral_V3 shell (ops/drivers/class8_ch12_viral_kit/shell, read-only).
   Class 8 ch 13 (plan cbse_eng_maths8_ch13_v26, slot M3.S8.T8.C31.2D1): NCERT Ganita Prakash Grade 8 Part 2 "Algebra Play".
   REDESIGNED 2026-11-05 (the old six-card digit-tile / four-operation engine is in .attic/M3.S10.T10.C48.2D1_old_engine.js).
   ONE trick, one workspace: choose a two-digit number with different digits (52 first), reverse it, subtract (bigger - smaller),
   divide by 9, and compare the quotient with the difference of the two digits. FOUR rounds = the brief's steps (the shell shows one dot per
   round): 1 choose the number (52), 2 reverse and subtract, 3 divide and discover, then independent practice with three numbers
   the child chooses. Each sub-task (number, difference, quotient, digit difference) is TYPED with the keys.
   Every value is computed from the chosen number; the "why" (9 x (a - b)) is derived from its digits. Nothing is typed in as a result. */

/*STR*/
var ENG_STR = {
  title: ["Digit Lab: Why 9, 11, 37 and 1001 Appear", "अंक प्रयोगशाला: 9, 11, 37 और 1001 क्यों आते हैं", "અંક પ્રયોગશાળા: 9, 11, 37 અને 1001 કેમ આવે છે"],
  blurb: ["Reverse a number, subtract, divide by 9 and find the digits hiding in the answer.", "संख्या को उलटो, घटाओ, 9 से भाग दो और उत्तर में छिपे अंक खोजो।", "સંખ્યાને ઊલટાવો, બાદ કરો, 9 થી ભાગો અને જવાબમાં છુપાયેલા અંકો શોધો."],
  finishTitle: ["You can see why 9 appears!", "तुम देख सकते हो कि 9 क्यों आता है!", "તમે જોઈ શકો છો કે 9 કેમ આવે છે!"],
  w_num: ["number", "संख्या", "સંખ્યા"], w_rev: ["reversed", "उलटी", "ઊલટી"], w_diff: ["difference", "अंतर", "તફાવત"], w_quo: ["quotient", "भागफल", "ભાગફળ"],
  w_why: ["Why it works", "यह क्यों काम करता है", "આ કેમ કામ કરે છે"],
  bReset: ["Reset", "फिर से", "ફરીથી"], bAnother: ["Try another number", "दूसरी संख्या आज़माओ", "બીજી સંખ્યા અજમાવો"],
  typeFirst: ["Type with the keys first.", "पहले कुंजियों से लिखो।", "પહેલાં કીથી લખો."],
  /* the task card, one per step */
  pre1: ["Step 1:", "चरण 1:", "પગલું 1:"], pre2: ["Step 2:", "चरण 2:", "પગલું 2:"], pre3: ["Step 3:", "चरण 3:", "પગલું 3:"], preP: ["Practice:", "अभ्यास:", "અભ્યાસ:"],
  t_eg: ["Type the example number {n}.", "उदाहरण की संख्या {n} लिखो।", "ઉદાહરણની સંખ્યા {n} લખો."],
  t_enter: ["Type any two-digit number with different digits.", "अलग-अलग अंकों वाली कोई भी दो अंकों की संख्या लिखो।", "જુદા જુદા અંકોવાળી કોઈ પણ બે અંકની સંખ્યા લખો."],
  t_diff: ["{n} reversed is {v}. Find the difference.", "{n} का उलटा {v} है। अंतर निकालो।", "{n} નું ઊલટું {v} છે. તફાવત કાઢો."],
  t_div: ["Divide the difference {d} by 9.", "अंतर {d} को 9 से भाग दो।", "તફાવત {d} ને 9 થી ભાગો."],
  /* the message pill before the child acts */
  s_enter: ["Use the keys. Two different digits.", "कुंजियाँ दबाओ। दो अलग अंक।", "કી દબાવો. બે જુદા અંક."],
  s_diff: ["Type the difference, then press Check.", "अंतर लिखो, फिर जाँचें दबाओ।", "તફાવત લખો, પછી તપાસો દબાવો."],
  s_div: ["Type the quotient, then press Check.", "भागफल लिखो, फिर जाँचें दबाओ।", "ભાગફળ લખો, પછી તપાસો દબાવો."],
  enterNote: ["Two different digits, like 52.", "दो अलग अंक, जैसे 52।", "બે જુદા અંક, જેમ કે 52."],
  /* refusals while typing the number */
  r_zero: ["A two-digit number cannot start with 0.", "दो अंकों की संख्या 0 से शुरू नहीं होती।", "બે અંકની સંખ્યા 0 થી શરૂ થતી નથી."],
  r_same: ["Use two different digits.", "दो अलग अंक लो।", "બે જુદા અંક લો."],
  /* right / miss / answer */
  m_enter: ["Your number is {n}. Reversed it is {v}.", "तुम्हारी संख्या {n} है। उलटी {v} है।", "તમારી સંખ્યા {n} છે. ઊલટી {v} છે."],
  x_enter: ["For this example use {n}.", "इस उदाहरण में {n} लो।", "આ ઉદાહરણમાં {n} લો."],
  a_enter: ["The example number is {n}.", "उदाहरण की संख्या {n} है।", "ઉદાહરણની સંખ્યા {n} છે."],
  m_diff: ["Right! {a} − {b} = {d}.", "सही! {a} − {b} = {d}।", "સાચું! {a} − {b} = {d}."],
  x_diff: ["Not yet. Take {b} away from {a}.", "अभी नहीं। {a} में से {b} घटाओ।", "હજી નહીં. {a} માંથી {b} બાદ કરો."],
  m_div: ["Right! {d} ÷ 9 = {q}, and the digits give {h} − {l} = {q} too!", "सही! {d} ÷ 9 = {q}, और अंकों से भी {h} − {l} = {q}!", "સાચું! {d} ÷ 9 = {q}, અને અંકોથી પણ {h} − {l} = {q}!"],
  x_div: ["Not yet. How many 9s make {d}?", "अभी नहीं। {d} में कितने 9 हैं?", "હજી નહીં. {d} માં કેટલા 9 છે?"],
  m_reset: ["Starting {n} again.", "{n} फिर से शुरू करते हैं।", "{n} ફરીથી શરૂ કરીએ."],
  m_another: ["Type a new number.", "नई संख्या लिखो।", "નવી સંખ્યા લખો."],
  disc: ["The quotient {q} is the difference of the digits {h} − {l}.", "भागफल {q} अंकों का अंतर {h} − {l} है।", "ભાગફળ {q} એ અંકોનો તફાવત {h} − {l} છે."],
  /* hints: four rungs each */
  he1: ["A number like 52 has a tens digit and a ones digit.", "52 जैसी संख्या में दहाई का अंक और इकाई का अंक होता है।", "52 જેવી સંખ્યામાં દશકનો અંક અને એકમનો અંક હોય છે."],
  he2: ["The two digits must be different.", "दोनों अंक अलग होने चाहिए।", "બંને અંક જુદા હોવા જોઈએ."],
  he3: ["Press the tens digit first, then the ones digit.", "पहले दहाई का अंक दबाओ, फिर इकाई का।", "પહેલાં દશકનો અંક દબાવો, પછી એકમનો."],
  he4: ["Try {n}.", "{n} आज़माओ।", "{n} અજમાવો."],
  hd1: ["Write the number backwards, then subtract the smaller from the bigger.", "संख्या को उलटा लिखो, फिर बड़ी में से छोटी घटाओ।", "સંખ્યાને ઊલટી લખો, પછી મોટીમાંથી નાની બાદ કરો."],
  hd2: ["Which is bigger: {a} or {b}?", "कौन-सी बड़ी है: {a} या {b}?", "કઈ મોટી છે: {a} કે {b}?"],
  hd3: ["{a} − {b} = ?", "{a} − {b} = ?", "{a} − {b} = ?"],
  hd4: ["{a} − {b} = {d}.", "{a} − {b} = {d}।", "{a} − {b} = {d}."],
  hv1: ["How many 9s fit in {d}?", "{d} में कितने 9 आते हैं?", "{d} માં કેટલા 9 આવે છે?"],
  hv2: ["Think of the 9 times table.", "9 का पहाड़ा सोचो।", "9 નો ઘડિયો વિચારો."],
  hv3: ["9 × {q} = {d}.", "9 × {q} = {d}।", "9 × {q} = {d}."],
  hv4: ["{d} ÷ 9 = {q}.", "{d} ÷ 9 = {q}।", "{d} ÷ 9 = {q}."],
  t_go: ["Press Next to try another number.", "दूसरी संख्या आज़माने के लिए आगे दबाओ।", "બીજી સંખ્યા અજમાવવા આગળ દબાવો."],
  s_go: ["Look at the digits, then press Next.", "अंकों को देखो, फिर आगे दबाओ।", "અંકો જુઓ, પછી આગળ દબાવો."],
  m_go: ["Now choose another number.", "अब दूसरी संख्या चुनो।", "હવે બીજી સંખ્યા પસંદ કરો."],
  /* the Working card */
  wk_1: ["{n} and {v}: {a} − {b} = {d}", "{n} और {v}: {a} − {b} = {d}", "{n} અને {v}: {a} − {b} = {d}"],
  wk_2: ["{d} ÷ 9 = {q}", "{d} ÷ 9 = {q}", "{d} ÷ 9 = {q}"],
  wk_3: ["The digits: {h} − {l} = {q}", "अंक: {h} − {l} = {q}", "અંકો: {h} − {l} = {q}"]
};
/*ENDSTR*/
Object.assign(STR, ENG_STR);

/*MATH*/
/* ------------------------------------------------------------ the arithmetic: all from the two digits ---- */
function nums(s) {
  var a = +s.charAt(0), b = +s.charAt(1), n = +s, rev = b * 10 + a, big = Math.max(n, rev), small = Math.min(n, rev), d = big - small;
  return { s: s, a: a, b: b, n: n, rev: rev, revS: String(b) + String(a), big: big, small: small, bigS: n >= rev ? s : String(b) + String(a), smallS: n >= rev ? String(b) + String(a) : s, d: d, q: d / 9, H: Math.max(a, b), L: Math.min(a, b) };
}
(function () {   /* the discovery must hold for EVERY allowed number, or the tool teaches a falsehood */
  for (var t = 1; t <= 9; t++) for (var o = 0; o <= 9; o++) if (t !== o) { var x = nums(String(t) + String(o)); if (x.d % 9 || x.q !== x.H - x.L) throw new Error("digit lab: " + x.s + " breaks the 9 rule"); }
})();
var DEMO = "52", PRACTICE = ["74", "83", "61"];   /* the guided example; the numbers the QA robot uses in practice */
var RR = [
  { eg: true, steps: ["enter"] },                 /* Step 1: choose the number */
  { eg: true, steps: ["diff"] },                  /* Step 2: reverse and subtract */
  { eg: true, steps: ["div"] },            /* Step 3: divide and discover */
  { eg: false, steps: ["enter0", "diff0", "div0", "go0", "enter1", "diff1", "div1", "go1", "enter2", "diff2", "div2"] }   /* practice: three numbers of the child's own */
];
var MAXLEN = { enter: 2, diff: 3, div: 2, go: 0 }, ST = { enter: 0, diff: 1, div: 2, go: 4 };
function B(id) { return id.replace(/\d$/, ""); }                  /* enter1 -> enter */
function nIdx(id) { var m = /(\d)$/.exec(id); return m ? +m[1] : 0; }  /* which practice number */
function stageOf(r, id, off) { return off ? { enter: 1, diff: 2, div: 4 }[B(r.steps[r.steps.length - 1])] : ST[B(id)]; }   /* how much of the chain is shown: 0 = nothing .. 4 = all */
function cur() { return S.w.num ? nums(S.w.num) : null; }
function entryBad(typ) { return typ.length >= 1 && typ.charAt(0) === "0" ? "r_zero" : typ.length === 2 && typ.charAt(0) === typ.charAt(1) ? "r_same" : null; }
function resetFrom(w, step) { w.typ = ""; S.si = step; S.tries = {}; S.hintRung = 0; S.hintCard = false; S.chosen = null; if (step % 4 === 0) w.num = ""; }

/* ------------------------------------------------------------ the engine ---- */
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { num: r.steps[0] === "enter" || !r.eg ? "" : DEMO, typ: "" }; },   /* Steps 2 and 3 carry on with the example number */
  onStep: function (r, id, w) { if (B(id) === "enter") { w.num = ""; w.typ = ""; } },
  task: function (r, id, w) {
    var N = cur(), b = B(id), pre = r.eg ? tr(b === "enter" ? "pre1" : b === "diff" ? "pre2" : "pre3") + " " : b === "enter" ? tr("preP") + " " : "";
    return pre + (b === "enter" ? (r.eg ? tr("t_eg", { n: DEMO }) : tr("t_enter")) : b === "diff" ? tr("t_diff", { n: N.s, v: N.revS }) : b === "div" ? tr("t_div", { d: N.d }) : tr("t_go"));
  },
  say: function (r, id, w) { var b = B(id); return tr(b === "enter" ? "s_enter" : b === "diff" ? "s_diff" : b === "div" ? "s_div" : "s_go"); },
  ready: function (r, id, w) { return B(id) === "go" ? true : B(id) === "enter" ? w.typ.length === 2 : w.typ !== ""; },
  checkKey: function (id) { return B(id) === "go" ? "next" : "check"; },
  judge: function (r, id, w) {
    var N = cur(); id = B(id);
    if (id === "enter") { if (r.eg && w.typ !== DEMO) return { k: "eg" }; w.num = w.typ; w.typ = ""; return null; }
    if (id === "go") return null;
    var want = id === "diff" ? N.d : N.q;
    if (+w.typ !== want) return { k: id };
    w.typ = ""; return null;
  },
  reveal: function (r, id, w) { if (B(id) === "enter") w.num = DEMO; w.typ = ""; },
  msg: function (r, id, kind, j) {
    id = B(id);
    var N = cur() || nums(DEMO), p = { n: N.s, v: N.revS, a: N.bigS, b: N.smallS, d: N.d, q: N.q, h: N.H, l: N.L };
    if (id === "enter") return kind === "right" ? tr("m_enter", p) : tr(kind === "miss" ? "x_enter" : "a_enter", { n: DEMO });
    var ok = id === "diff" ? "m_diff" : id === "div" ? "m_div" : "m_go";
    return kind === "miss" ? tr(id === "diff" ? "x_diff" : "x_div", p) : tr(ok, p);
  },
  hints: function (r, id, w) {
    var N = cur() || nums(DEMO), ix = nIdx(id), p = { n: N.s, a: N.bigS, b: N.smallS, d: N.d, q: N.q, h: N.H, l: N.L };
    id = B(id);
    if (id === "enter") return [tr("he1"), tr("he2"), tr("he3"), tr("he4", { n: r.eg ? DEMO : PRACTICE[ix] })];
    if (id === "diff") return [tr("hd1"), tr("hd2", p), tr("hd3", p), tr("hd4", p)];
    if (id === "div") return [tr("hv1", p), tr("hv2"), tr("hv3", p), tr("hv4", p)];
    return [tr("s_go"), tr("s_go"), tr("s_go"), tr("s_go")];
  },
  working: function (r) {
    var N = cur() || nums(DEMO), p = { n: N.s, v: N.revS, a: N.bigS, b: N.smallS, d: N.d, q: N.q, h: N.H, l: N.L };
    return [tr("wk_1", p), tr("wk_2", p), tr("wk_3", p)];
  },
  truth: function (r) { var N = cur() || nums(DEMO); return String(N.q); },
  snap: function (r, w, id) {   /* only what the child has typed or already sees on the board */
    var N = cur(), si = stageOf(r, id, S.closed), o = { cardIndex: S.i, typed: w.typ };
    if (N && si >= 1) { o.number = N.n; o.reversed = N.revS; }
    if (N && si >= 2) o.difference = N.d;
    if (N && si >= 3) o.quotient = N.q;
    if (N && si >= 4) o.digitDifference = N.H - N.L;
    return o;
  },
  taps: function (r, id, w) {
    var t = [], i, N = cur();
    for (i = 0; i < w.typ.length; i++) t.push("kp:b");
    var b = B(id), s = b === "enter" ? (r.eg ? DEMO : PRACTICE[nIdx(id)]) : b === "diff" ? String(N.d) : b === "div" ? String(N.q) : "";
    s.split("").forEach(function (c) { t.push("kp:" + c); });
    return t;
  },
  hero: function (g, x, y, w, h) {   /* a fallback preview when there is no picture: the number, its reverse (UI, not artwork) */
    if (IMG.hero) return;
    var bw0 = 150, bh0 = 110, gp = 90, tot = 2 * bw0 + gp, x0 = x + (w - tot) / 2, y0 = y + h / 2 - bh0 / 2;
    ["52", "25"].forEach(function (s, i) {
      var bx = x0 + i * (bw0 + gp);
      el("rect", { x: bx, y: y0, width: bw0, height: bh0, rx: 22, fill: C.accentPale, stroke: C.accent, "stroke-width": 3 }, g);
      txt(g, s, bx + bw0 / 2, y0 + bh0 / 2 + T.display * 0.35, { size: "display", anchor: "middle", fill: C.accentDark });
    });
    txt(g, "→", x0 + bw0 + gp / 2, y0 + bh0 / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.inkSoft });
  },
  draw: function (g, bw, bh) { drawLab(g, bw, bh); }
};

/* ------------------------------------------------------------ drawing ---- */
var TENS = function () { return { ink: C.accentDark, pale: C.accentPale, line: C.accent }; };
var ONES = function () { return { ink: C.warmDark, pale: C.warmPale, line: C.warm }; };
function seq(g, pieces, cx, y, size) {   /* pieces side by side, the row centred on cx: [{t, fill, gap}] */
  var tot = 0, ws = pieces.map(function (p) { var q = measure(p.t, T[size]); tot += q + (p.gap == null ? 14 : p.gap); return q; });
  tot -= pieces[pieces.length - 1].gap == null ? 14 : pieces[pieces.length - 1].gap;
  var x = cx - tot / 2;
  pieces.forEach(function (p, i) { txt(g, p.t, x, y + T[size] * 0.35, { size: size, fill: p.fill }); x += ws[i] + (p.gap == null ? 14 : p.gap); });
}
function digitsOf(s, tensFirst) {   /* the pieces of a two-character number, each digit in the colour of the place it started in */
  var c1 = tensFirst ? TENS() : ONES(), c2 = tensFirst ? ONES() : TENS();
  return [{ t: s.charAt(0), fill: c1.ink, gap: 3 }, { t: s.charAt(1), fill: c2.ink }];
}
function key(g, x, y, kw, id, aria, label, fn, kind, off) { bbtn(g, id, aria, x, y, kw, TOUCH, label, fn, { kind: kind || "ghost", size: "xl", sizes: ["xl", "prompt", "label"], r: 20, disabled: off, dim: false }); }
function drawLab(g, bw, bh) {
  var r = roundOf(), w = S.w, sid = stepId(), id = B(sid), off = S.closed || id === "go", x0 = 44, x1 = bw - 44, W = x1 - x0, ctrlY = bh - 44 - TOUCH;
  var st = stageOf(r, sid, off), N = w.num ? nums(w.num) : null, ag = 84, bwid = Math.floor((W - 3 * ag) / 4), top = 44 + 38, bhh = 108, i;
  /* the chain: number -> reversed -> difference (number - reversed) -> quotient (/ 9), each box lit when it is the one being worked */
  var labels = [tr("w_num"), tr("w_rev"), tr("w_diff"), tr("w_quo")], typed = w.typ;
  var typedDigits = (typed + "??").slice(0, 2);
  for (i = 0; i < 4; i++) {
    var bx = x0 + i * (bwid + ag), done = st > i, now = !off && st === i, good = st === 4 && i === 3;
    txt(g, labels[i], bx + bwid / 2, 44 + 22, { size: "tick", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: bwid, sizes: ["tick"] });
    el("rect", { x: bx, y: top, width: bwid, height: bhh, rx: 24, fill: good ? C.goodPale : done || now ? "#fff" : "#FBF6EC", stroke: good ? C.good : now ? C.accent : done ? C.accentLight : C.hair, "stroke-width": now ? 6 : 3, filter: "url(#fCard)" }, g);
    var cx = bx + bwid / 2, cy = top + bhh / 2;
    if (i === 0) {
      if (N && st >= 1) seq(g, digitsOf(N.s, true), cx, cy, "display");
      else if (st === 0) seq(g, [{ t: typedDigits.charAt(0), fill: typed.length >= 1 ? TENS().ink : C.inkSoft, gap: 3 }, { t: typedDigits.charAt(1), fill: typed.length >= 2 ? ONES().ink : C.inkSoft }], cx, cy, "display");
    } else if (i === 1) {
      if (N && st >= 1) seq(g, digitsOf(N.revS, false), cx, cy, "display"); else txt(g, "?", cx, cy + T.display * 0.35, { size: "display", anchor: "middle", fill: C.inkSoft });
    } else if (i === 2) {
      if (N && st >= 2) txt(g, String(N.d), cx, cy + T.display * 0.35, { size: "display", anchor: "middle", fill: C.ink });
      else txt(g, st === 1 && typed !== "" ? typed : "?", cx, cy + T.display * 0.35, { size: "display", anchor: "middle", fill: st === 1 && typed !== "" ? C.accentDark : C.inkSoft });
    } else {
      if (N && st >= 3) txt(g, String(N.q), cx, cy + T.display * 0.35, { size: "display", anchor: "middle", fill: off ? C.goodDark : C.ink });
      else txt(g, st === 2 && typed !== "" ? typed : "?", cx, cy + T.display * 0.35, { size: "display", anchor: "middle", fill: st === 2 && typed !== "" ? C.accentDark : C.inkSoft });
    }
    if (i < 3) txt(g, i === 2 ? "÷ 9" : "→", bx + bwid + ag / 2, cy + T.xl * 0.35, { size: i === 2 ? "prompt" : "xl", anchor: "middle", fill: st > i ? C.accentDark : C.inkSoft, maxw: ag - 8, sizes: i === 2 ? ["prompt", "label"] : ["xl"] });
  }
  /* the work zone: the one thing being asked now */
  var zy = top + bhh + 30, zc = x0 + W / 2, T1 = TENS(), O1 = ONES(), zst = off && st < 4 ? st - 1 : st;   /* the work zone shows the sub-task being asked, or the one just finished */
  var q = off && zst >= 1 && zst <= 3 ? String([0, N.d, N.q, N.H - N.L][zst]) : typed === "" ? "?" : typed;
  if (!off && st === 0) txt(g, tr("enterNote"), zc, zy + 30, { size: "label", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: W, sizes: ["label", "micro", "tick"] });
  else if (zst === 1) {   /* the bigger of the number and its reverse, minus the smaller, each digit in its own colour */
    var bigFirst = N.n >= N.rev, bp = digitsOf(N.bigS, bigFirst), sp = digitsOf(N.smallS, !bigFirst);
    bp[1].gap = 20; sp[1].gap = 20;
    seq(g, bp.concat([{ t: "−", fill: C.inkSoft, gap: 20 }], sp, [{ t: "=", fill: C.inkSoft, gap: 20 }, { t: q, fill: C.accentDark }]), zc, zy + 36, "display");
  }
  else if (zst === 2) seq(g, [{ t: String(N.d), fill: C.ink, gap: 20 }, { t: "÷", fill: C.inkSoft, gap: 20 }, { t: "9", fill: C.ink, gap: 20 }, { t: "=", fill: C.inkSoft, gap: 20 }, { t: q, fill: C.accentDark }], zc, zy + 36, "display");
  else if (zst === 3) {
    var hc = N.a >= N.b ? T1 : O1, lc = N.a >= N.b ? O1 : T1;
    seq(g, [{ t: String(N.H), fill: hc.ink, gap: 20 }, { t: "−", fill: C.inkSoft, gap: 20 }, { t: String(N.L), fill: lc.ink, gap: 20 }, { t: "=", fill: C.inkSoft, gap: 20 }, { t: q, fill: C.accentDark }], zc, zy + 36, "display");
  } else if (zst === 4) {   /* closed: the discovery, then why it works */
    var hc2 = N.a >= N.b ? T1 : O1, lc2 = N.a >= N.b ? O1 : T1, dh = 84;
    el("rect", { x: x0, y: zy - 6, width: W, height: dh, rx: 22, fill: C.goodPale, stroke: C.good, "stroke-width": 4 }, g);
    seq(g, [{ t: String(N.q), fill: C.goodDark, gap: 18 }, { t: "=", fill: C.inkSoft, gap: 18 }, { t: String(N.H), fill: hc2.ink, gap: 18 }, { t: "−", fill: C.inkSoft, gap: 18 }, { t: String(N.L), fill: lc2.ink }], x0 + 150 + 120, zy - 6 + dh / 2, "xl");
    txt(g, tr("disc", { q: N.q, h: N.H, l: N.L }), x0 + 470, zy - 6 + dh / 2 + T.label * 0.35, { size: "label", fill: C.goodDark, maxw: W - 490, sizes: ["label", "micro", "tick"] });
    var wy = zy + dh + 10, room = bh - 40 - wy;
    if (room >= 86) {
      var three = room >= 130, ln = 38, bgn = N.n >= N.rev;
      el("rect", { x: x0, y: wy, width: W, height: three ? 132 : 90, rx: 20, fill: C.accentPale, stroke: C.accent, "stroke-width": 3 }, g);
      var ty = wy + 34;
      txt(g, tr("w_why") + ":  " + N.bigS + " − " + N.smallS + " = (10 × " + N.H + " + " + N.L + ") − (10 × " + N.L + " + " + N.H + ")", x0 + 20, ty, { size: "label", weight: REG, fill: C.ink, maxw: W - 40, sizes: ["label", "micro", "tick"] });
      ty += ln; txt(g, "= 9 × " + N.H + " − 9 × " + N.L + " = 9 × (" + N.H + " − " + N.L + ")", x0 + 20, ty, { size: "label", weight: REG, fill: C.ink, maxw: W - 40, sizes: ["label", "micro", "tick"] });
      if (three) { ty += ln; txt(g, N.d + " ÷ 9 = " + N.H + " − " + N.L + " = " + N.q, x0 + 20, ty, { size: "label", fill: C.accentDark, maxw: W - 40, sizes: ["label", "micro", "tick"] }); }
    }
  }
  if (off) return;
  /* the keys, and the two small options: Reset (this number again) and Try another number (back to the start) */
  var kw = r.eg ? 76 : 64, gp = 6, kx = x0, ids = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0], max = MAXLEN[id];
  ids.forEach(function (d) {
    key(g, kx, ctrlY, kw, "kp:" + d, "digit " + d, String(d), function () {
      if (w.typ.length >= max) return;
      w.typ += d; sfx.tick();
      if (id === "enter") { var bad = entryBad(w.typ); if (bad) { w.typ = ""; softMiss(tr(bad)); } }
    }, "ghost", false); kx += kw + gp;
  });
  key(g, kx, ctrlY, kw, "kp:b", "back", "←", function () { w.typ = w.typ.slice(0, -1); sfx.tick(); }, "ghost", false); kx += kw + 18;
  if (r.eg) return;   /* Reset and Try another number belong to the practice only: the guided steps show just the keys */
  var b0 = Math.floor(S.si / 4) * 4, within = S.si - b0, rw1 = 200, rw2 = x1 - kx - rw1 - 12, canReset = within > 0 || w.typ !== "";
  bbtn(g, "reset", "Reset", kx, ctrlY, rw1, TOUCH, tr("bReset"), function () { var n = w.num; if (within > 0) { resetFrom(w, b0 + 1); } else w.typ = ""; sfx.tick(); say(n && within > 0 ? tr("m_reset", { n: n }) : tr("s_enter"), "info"); }, { kind: "ghost", size: "label", sizes: ["label", "micro", "tick"], disabled: !canReset, dim: false });
  bbtn(g, "another", "Try another number", kx + rw1 + 12, ctrlY, rw2, TOUCH, tr("bAnother"), function () { resetFrom(w, b0); sfx.tick(); say(tr("m_another"), "info"); }, { kind: "ghost", size: "label", sizes: ["label", "micro", "tick"], disabled: !canReset, dim: false });
}


SESSION = ENG.rounds.length;
if (qs.get("test") === "1") window.__test = {   /* for the check scripts only: the taps that solve the current step, and the right option */
  taps: function () { return ENG.taps(roundOf(), stepId(), S.w); },
  answer: function () { return ENG.pick(roundOf(), stepId()).ans; }, step: function () { return stepId(); }, steps: function () { return stepsOf(); }, rounds: function () { return SESSION; }
};
S = freshState(false);
resumeProgress();
render();
/* the start page is shown; the Start button (or the host's start()) begins */
post({ type: "ready", toolId: TOOL_ID, toolKey: "digit_lab" });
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
