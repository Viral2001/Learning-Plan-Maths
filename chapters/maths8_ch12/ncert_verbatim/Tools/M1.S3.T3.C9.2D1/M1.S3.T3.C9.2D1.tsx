// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch12_viral_newtools/class8_ch12_data_explorer.html ("Data Explorer: Balance and Change", M1.S3.T3.C9.2D1; the HTML's own id was class8_ch12_data_explorer).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S3.T3.C9.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Data Explorer: Balance and Change board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Data Explorer: Balance and Change"></svg>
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

/* Data Explorer: Balance and Change · M1.S3.T3.C9.2D1 · CBSE Class 8 NCERT Ganita Prakash Part II ch 5 "Tales by Dots and Lines" (plan chapter 12).
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures are Gemini images embedded as WebP (no remote fetch); the board's axes, marks, labels and controls are drawn from the data. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M1.S3.T3.C9.2D1", DONE_ID = TOOL_ID + ".DONE";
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


/* ---------------------------------------------------------------- Data Explorer: Balance and Change - words (en / hi / gu) */
Object.assign(STR, {
  title: ["Data Explorer: Balance and Change", "डेटा खोजी: संतुलन और बदलाव", "ડેટા એક્સપ્લોરર: સંતુલન અને ફેરફાર"],
  blurb: ["Add, remove and move dots. Watch the mean keep the balance!", "बिंदु जोड़ो, हटाओ और खिसकाओ। देखो माध्य संतुलन कैसे बनाए रखता है!", "ટપકાં ઉમેરો, કાઢો અને ખસેડો. જુઓ સરેરાશ સંતુલન કેવી રીતે જાળવે છે!"],
  finishTitle: ["The mean is the balance point", "माध्य संतुलन बिंदु है", "સરેરાશ એ સંતુલન બિંદુ છે"],
  remove: ["Remove", "हटाओ", "કાઢો"],
  left: ["Left total: {n}", "बायाँ कुल: {n}", "ડાબો કુલ: {n}"], right: ["Right total: {n}", "दायाँ कुल: {n}", "જમણો કુલ: {n}"],
  meanIs: ["Mean = {m}", "माध्य = {m}", "સરેરાશ = {m}"], meanQ: ["Mean = ?", "माध्य = ?", "સરેરાશ = ?"],
  meanMove: ["Mean {a} → {b}", "माध्य {a} → {b}", "સરેરાશ {a} → {b}"],
  tapAdd: ["Tap the line to add a dot", "बिंदु जोड़ने के लिए रेखा पर टैप करो", "ટપકું ઉમેરવા રેખા પર ટેપ કરો"],
  noAdd: ["You cannot add dots in this round.", "इस दौर में बिंदु नहीं जोड़ सकते।", "આ રાઉન્ડમાં ટપકાં ઉમેરી શકાતાં નથી."],
  tooMany: ["That is enough dots.", "बिंदु काफ़ी हैं।", "ટપકાં પૂરતાં છે."],
  keepTwo: ["Keep at least two dots.", "कम से कम दो बिंदु रखो।", "ઓછામાં ઓછાં બે ટપકાં રાખો."],
  /* tasks */
  tBal: ["Slide the marker until the left and right totals are equal.", "चिह्न को तब तक खिसकाओ जब तक बायाँ और दायाँ कुल बराबर न हों।", "ચિહ્નને ત્યાં સુધી ખસેડો જ્યાં સુધી ડાબો અને જમણો કુલ સરખા ન થાય."],
  tMidP: ["Is the balance point exactly halfway between 10 and 17, at 13.5?", "क्या संतुलन बिंदु ठीक 10 और 17 के बीच, यानी 13.5 पर है?", "શું સંતુલન બિંદુ બરાબર 10 અને 17 ની વચ્ચે, એટલે કે 13.5 પર છે?"],
  tUpP: ["You will add a value above the mean. What happens to the mean?", "तुम माध्य से बड़ा मान जोड़ोगे। माध्य का क्या होगा?", "તમે સરેરાશથી મોટું મૂલ્ય ઉમેરશો. સરેરાશનું શું થશે?"],
  tUp: ["Tap the line to add a value that makes the mean go up.", "रेखा पर टैप करके ऐसा मान जोड़ो जिससे माध्य बढ़े।", "રેખા પર ટેપ કરીને એવું મૂલ્ય ઉમેરો જેથી સરેરાશ વધે."],
  tDownP: ["You will take away a value above the mean. What happens to the mean?", "तुम माध्य से बड़ा मान हटाओगे। माध्य का क्या होगा?", "તમે સરેરાશથી મોટું મૂલ્ય કાઢશો. સરેરાશનું શું થશે?"],
  tDown: ["Tap a dot, then press Remove so that the mean goes down.", "एक बिंदु पर टैप करो, फिर हटाओ दबाओ ताकि माध्य घटे।", "એક ટપકાં પર ટેપ કરો, પછી કાઢો દબાવો જેથી સરેરાશ ઘટે."],
  tSameP: ["Which new value keeps the mean exactly the same?", "कौन-सा नया मान माध्य को बिलकुल वही रखेगा?", "કયું નવું મૂલ્ય સરેરાશને બરાબર એટલી જ રાખશે?"],
  tSame: ["Add or remove values, but keep the mean at {a}.", "मान जोड़ो या हटाओ, पर माध्य {a} ही रखो।", "મૂલ્ય ઉમેરો કે કાઢો, પણ સરેરાશ {a} જ રાખો."],
  tMove: ["Move one dot so that the mean becomes 6. Drag it, or tap it and use the arrows.", "एक बिंदु को ऐसे खिसकाओ कि माध्य 6 हो जाए। खींचो, या टैप करके तीरों का उपयोग करो।", "એક ટપકાંને એવું ખસેડો કે સરેરાશ 6 થાય. ખેંચો, અથવા ટેપ કરીને તીરનો ઉપયોગ કરો."],
  /* pick options */
  oYes135: ["Yes, at 13.5", "हाँ, 13.5 पर", "હા, 13.5 પર"], oNear10: ["No, it is nearer to 10", "नहीं, यह 10 के पास है", "ના, તે 10 ની નજીક છે"], oNear17: ["No, it is nearer to 17", "नहीं, यह 17 के पास है", "ના, તે 17 ની નજીક છે"],
  oUp: ["It goes up", "बढ़ेगा", "વધશે"], oDown: ["It goes down", "घटेगा", "ઘટશે"], oSame: ["It stays the same", "वही रहेगा", "એટલી જ રહેશે"],
  oAbove: ["A value above the mean", "माध्य से बड़ा मान", "સરેરાશથી મોટું મૂલ્ય"], oBelow: ["A value below the mean", "माध्य से छोटा मान", "સરેરાશથી નાનું મૂલ્ય"], oEqual: ["A value equal to the mean", "माध्य के बराबर मान", "સરેરાશ જેટલું મૂલ્ય"],  /* pill lines */
  sBal: ["Slide the marker and watch the two totals.", "चिह्न खिसकाओ और दोनों कुल देखो।", "ચિહ્ન ખસેડો અને બંને કુલ જુઓ."],
  sPick: ["Choose your prediction, then press Check.", "अपना अनुमान चुनो, फिर जाँचें दबाओ।", "તમારો અંદાજ પસંદ કરો, પછી તપાસો દબાવો."],
  sAdd: ["Tap the number line to add a dot.", "संख्या रेखा पर टैप करके बिंदु जोड़ो।", "સંખ્યારેખા પર ટેપ કરીને ટપકું ઉમેરો."],
  sRem: ["Tap a dot, then press Remove.", "बिंदु पर टैप करो, फिर हटाओ दबाओ।", "ટપકાં પર ટેપ કરો, પછી કાઢો દબાવો."],
  sSame: ["Add or remove values. The mean stays {a}.", "मान जोड़ो या हटाओ। माध्य {a} ही रहे।", "મૂલ્ય ઉમેરો કે કાઢો. સરેરાશ {a} જ રહે."],
  sMove: ["Drag a dot, or tap it and use the arrows.", "बिंदु खींचो, या टैप करके तीर दबाओ।", "ટપકું ખેંચો, અથવા ટેપ કરીને તીર દબાવો."],
  /* right / miss / answer */
  rBal: ["Balanced! Both totals are {t}. Mean = {m}.", "संतुलित! दोनों कुल {t} हैं। माध्य = {m}।", "સંતુલિત! બંને કુલ {t} છે. સરેરાશ = {m}."],
  mL: ["Left total {L} is bigger. Slide the marker left.", "बायाँ कुल {L} बड़ा है। चिह्न बाईं ओर खिसकाओ।", "ડાબો કુલ {L} મોટો છે. ચિહ્ન ડાબે ખસેડો."],
  mR: ["Right total {R} is bigger. Slide the marker right.", "दायाँ कुल {R} बड़ा है। चिह्न दाईं ओर खिसकाओ।", "જમણો કુલ {R} મોટો છે. ચિહ્ન જમણે ખસેડો."],
  aBal: ["The balance point is {m} = {s} ÷ {n}.", "संतुलन बिंदु {m} = {s} ÷ {n} है।", "સંતુલન બિંદુ {m} = {s} ÷ {n} છે."],
  rUp: ["Yes! The mean went up: {a} → {b}.", "सही! माध्य बढ़ा: {a} → {b}।", "સાચું! સરેરાશ વધી: {a} → {b}."],
  mUpDown: ["The mean went down: {a} → {b}. Add a higher value.", "माध्य घटा: {a} → {b}। बड़ा मान जोड़ो।", "સરેરાશ ઘટી: {a} → {b}. મોટું મૂલ્ય ઉમેરો."],
  mUpSame: ["The mean is still {a}. Add a value above {a}.", "माध्य अब भी {a} है। {a} से बड़ा मान जोड़ो।", "સરેરાશ હજી {a} છે. {a} થી મોટું મૂલ્ય ઉમેરો."],
  aUp: ["Add a value above {a}, such as 12: the mean becomes 6.75.", "{a} से बड़ा मान जोड़ो, जैसे 12: माध्य 6.75 हो जाएगा।", "{a} થી મોટું મૂલ્ય ઉમેરો, જેમ કે 12: સરેરાશ 6.75 થશે."],
  rDown: ["Yes! The mean went down: {a} → {b}.", "सही! माध्य घटा: {a} → {b}।", "સાચું! સરેરાશ ઘટી: {a} → {b}."],
  mDownUp: ["The mean went up: {a} → {b}. Remove a value above {a}.", "माध्य बढ़ा: {a} → {b}। {a} से बड़ा मान हटाओ।", "સરેરાશ વધી: {a} → {b}. {a} થી મોટું મૂલ્ય કાઢો."],
  mDownSame: ["The mean is still {a}. Remove a dot first.", "माध्य अब भी {a} है। पहले एक बिंदु हटाओ।", "સરેરાશ હજી {a} છે. પહેલાં એક ટપકું કાઢો."],
  aDown: ["Remove 9, the dot above {a}: the mean becomes 3.", "{a} से बड़ा बिंदु 9 हटाओ: माध्य 3 हो जाएगा।", "{a} થી મોટું ટપકું 9 કાઢો: સરેરાશ 3 થશે."],
  rSame: ["Yes! The mean is still {a}.", "सही! माध्य अब भी {a} है।", "સાચું! સરેરાશ હજી {a} છે."],
  mSameChg: ["The mean changed: {a} → {b}. Use a value equal to {a}.", "माध्य बदल गया: {a} → {b}। {a} के बराबर मान लो।", "સરેરાશ બદલાઈ: {a} → {b}. {a} જેટલું મૂલ્ય લો."],
  mSameNone: ["Change the data first: add or remove a dot.", "पहले डेटा बदलो: बिंदु जोड़ो या हटाओ।", "પહેલાં ડેટા બદલો: ટપકું ઉમેરો કે કાઢો."],
  aSame: ["Add {a}, a value equal to the mean: it stays {a}.", "माध्य के बराबर {a} जोड़ो: वह {a} ही रहेगा।", "સરેરાશ જેટલું {a} ઉમેરો: તે {a} જ રહેશે."],
  rMove: ["Yes! The mean is now {b}.", "सही! माध्य अब {b} है।", "સાચું! સરેરાશ હવે {b} છે."],
  mMove: ["The mean is {b}. It should be 6.", "माध्य {b} है। यह 6 होना चाहिए।", "સરેરાશ {b} છે. તે 6 હોવી જોઈએ."],
  aMove: ["Move 7 to 10: 3 + 5 + 10 = 18, and 18 ÷ 3 = 6.", "7 को 10 पर ले जाओ: 3 + 5 + 10 = 18, और 18 ÷ 3 = 6।", "7 ને 10 પર લઈ જાઓ: 3 + 5 + 10 = 18, અને 18 ÷ 3 = 6."],
  rMid: ["Yes: the mean is 48 ÷ 4 = 12, nearer to 10.", "सही: माध्य 48 ÷ 4 = 12 है, जो 10 के पास है।", "સાચું: સરેરાશ 48 ÷ 4 = 12 છે, જે 10 ની નજીક છે."],
  mMid: ["Not quite. Work out the mean: 48 ÷ 4.", "ठीक नहीं। माध्य निकालो: 48 ÷ 4।", "બરાબર નથી. સરેરાશ શોધો: 48 ÷ 4."],
  aMid: ["The mean is 12, not 13.5. It is nearer to 10.", "माध्य 12 है, 13.5 नहीं। यह 10 के पास है।", "સરેરાશ 12 છે, 13.5 નહીં. તે 10 ની નજીક છે."],
  rUpP: ["Yes: a value above the mean raises the mean.", "सही: माध्य से बड़ा मान माध्य को बढ़ाता है।", "સાચું: સરેરાશથી મોટું મૂલ્ય સરેરાશ વધારે છે."],
  mUpP: ["Not yet. Does a big value add more than a fair share?", "अभी नहीं। क्या बड़ा मान उचित हिस्से से ज़्यादा जोड़ता है?", "હજી નહીં. શું મોટું મૂલ્ય વાજબી ભાગથી વધારે ઉમેરે છે?"],
  aUpP: ["A value above the mean raises the mean.", "माध्य से बड़ा मान माध्य को बढ़ाता है।", "સરેરાશથી મોટું મૂલ્ય સરેરાશ વધારે છે."],
  rDownP: ["Yes: taking away a high value lowers the mean.", "सही: बड़ा मान हटाने से माध्य घटता है।", "સાચું: મોટું મૂલ્ય કાઢવાથી સરેરાશ ઘટે છે."],
  mDownP: ["Not yet. The total drops by more than the mean.", "अभी नहीं। कुल माध्य से ज़्यादा घटता है।", "હજી નહીં. કુલ સરેરાશ કરતાં વધારે ઘટે છે."],
  aDownP: ["Removing a value above the mean lowers the mean.", "माध्य से बड़ा मान हटाने से माध्य घटता है।", "સરેરાશથી મોટું મૂલ્ય કાઢવાથી સરેરાશ ઘટે છે."],
  rSameP: ["Yes: a value equal to the mean pulls neither way.", "सही: माध्य के बराबर मान किसी ओर नहीं खींचता।", "સાચું: સરેરાશ જેટલું મૂલ્ય કોઈ બાજુ ખેંચતું નથી."],
  mSameP: ["Not yet. Which value does not pull up or down?", "अभी नहीं। कौन-सा मान ऊपर या नीचे नहीं खींचता?", "હજી નહીં. કયું મૂલ્ય ઉપર કે નીચે ખેંચતું નથી?"],
  aSameP: ["A value equal to the mean leaves it unchanged.", "माध्य के बराबर मान माध्य को नहीं बदलता।", "સરેરાશ જેટલું મૂલ્ય સરેરાશ બદલતું નથી."],
  /* hint ladder (orienting, strategic, specific, bottom-out) */
  hBal1: ["The mean is the balance point of the dots.", "माध्य बिंदुओं का संतुलन बिंदु है।", "સરેરાશ એ ટપકાંનું સંતુલન બિંદુ છે."],
  hBal2: ["Make the left total and the right total equal.", "बायाँ और दायाँ कुल बराबर करो।", "ડાબો અને જમણો કુલ સરખા કરો."],
  hBalL: ["The left total is bigger: slide the marker left.", "बायाँ कुल बड़ा है: चिह्न बाईं ओर खिसकाओ।", "ડાબો કુલ મોટો છે: ચિહ્ન ડાબે ખસેડો."],
  hBalR: ["The right total is bigger: slide the marker right.", "दायाँ कुल बड़ा है: चिह्न दाईं ओर खिसकाओ।", "જમણો કુલ મોટો છે: ચિહ્ન જમણે ખસેડો."],
  hBalE: ["The totals are equal: press Check.", "कुल बराबर हैं: जाँचें दबाओ।", "કુલ સરખા છે: તપાસો દબાવો."],
  hBal4: ["Mean = {s} ÷ {n} = {m}. Put the marker on {m}.", "माध्य = {s} ÷ {n} = {m}। चिह्न {m} पर रखो।", "સરેરાશ = {s} ÷ {n} = {m}. ચિહ્ન {m} પર મૂકો."],
  hMid1: ["Work out the mean first: add all four values.", "पहले माध्य निकालो: चारों मान जोड़ो।", "પહેલાં સરેરાશ શોધો: ચારેય મૂલ્ય ઉમેરો."],
  hMid2: ["10 + 10 + 11 + 17 = 48.", "10 + 10 + 11 + 17 = 48।", "10 + 10 + 11 + 17 = 48."],
  hMid3: ["48 ÷ 4 = 12. Is 12 the middle of 10 and 17?", "48 ÷ 4 = 12। क्या 12, 10 और 17 के बीच में है?", "48 ÷ 4 = 12. શું 12, 10 અને 17 ની વચ્ચે છે?"],
  hMid4: ["The middle is 13.5. The mean 12 is nearer to 10.", "बीच का मान 13.5 है। माध्य 12, 10 के पास है।", "વચ્ચેનું મૂલ્ય 13.5 છે. સરેરાશ 12, 10 ની નજીક છે."],
  hUp1: ["A value above the mean pulls the mean up.", "माध्य से बड़ा मान माध्य को ऊपर खींचता है।", "સરેરાશથી મોટું મૂલ્ય સરેરાશને ઉપર ખેંચે છે."],
  hUp2: ["Tap the line to the right of {a}.", "{a} के दाईं ओर रेखा पर टैप करो।", "{a} ની જમણી બાજુ રેખા પર ટેપ કરો."],
  hUp3: ["Try 9 or 12: the total grows, and the mean follows.", "9 या 12 आज़माओ: कुल बढ़ता है, माध्य भी बढ़ता है।", "9 કે 12 અજમાવો: કુલ વધે છે, સરેરાશ પણ વધે છે."],
  hUp4: ["Tap 12: (15 + 12) ÷ 4 = 6.75, up from 5.", "12 पर टैप करो: (15 + 12) ÷ 4 = 6.75, यानी 5 से ज़्यादा।", "12 પર ટેપ કરો: (15 + 12) ÷ 4 = 6.75, એટલે 5 થી વધુ."],
  hUpP1: ["Compare the new value with the mean {a}.", "नए मान की तुलना माध्य {a} से करो।", "નવા મૂલ્યની સરખામણી સરેરાશ {a} સાથે કરો."],
  hUpP2: ["Each dot gets a fair share. A big value adds more.", "हर बिंदु को उचित हिस्सा मिलता है। बड़ा मान ज़्यादा जोड़ता है।", "દરેક ટપકાંને વાજબી ભાગ મળે છે. મોટું મૂલ્ય વધારે ઉમેરે છે."],
  hUpP3: ["So the fair share per dot gets bigger.", "तो प्रति बिंदु उचित हिस्सा बढ़ जाता है।", "તેથી દરેક ટપકાં દીઠ વાજબી ભાગ વધે છે."],
  hUpP4: ["The mean goes up.", "माध्य बढ़ता है।", "સરેરાશ વધે છે."],
  hDownP1: ["Compare the removed value with the mean {a}.", "हटाए जाने वाले मान की तुलना माध्य {a} से करो।", "કાઢવાના મૂલ્યની સરખામણી સરેરાશ {a} સાથે કરો."],
  hDownP2: ["Taking it away removes more than a fair share.", "इसे हटाने से उचित हिस्से से ज़्यादा घटता है।", "તેને કાઢવાથી વાજબી ભાગ કરતાં વધારે ઘટે છે."],
  hDownP3: ["So the fair share per dot gets smaller.", "तो प्रति बिंदु उचित हिस्सा घट जाता है।", "તેથી દરેક ટપકાં દીઠ વાજબી ભાગ ઘટે છે."],
  hDownP4: ["The mean goes down.", "माध्य घटता है।", "સરેરાશ ઘટે છે."],
  hDown1: ["A value above the mean holds the mean up.", "माध्य से बड़ा मान माध्य को ऊपर थामे रखता है।", "સરેરાશથી મોટું મૂલ્ય સરેરાશને ઉપર પકડી રાખે છે."],
  hDown2: ["Tap a dot to the right of {a}.", "{a} के दाईं ओर के बिंदु पर टैप करो।", "{a} ની જમણી બાજુના ટપકાં પર ટેપ કરો."],
  hDown3: ["Then press Remove.", "फिर हटाओ दबाओ।", "પછી કાઢો દબાવો."],
  hDown4: ["Remove 9: (2 + 4) ÷ 2 = 3, down from 5.", "9 हटाओ: (2 + 4) ÷ 2 = 3, यानी 5 से कम।", "9 કાઢો: (2 + 4) ÷ 2 = 3, એટલે 5 થી ઓછી."],
  hSame1: ["A value equal to the mean pulls neither way.", "माध्य के बराबर मान किसी ओर नहीं खींचता।", "સરેરાશ જેટલું મૂલ્ય કોઈ બાજુ ખેંચતું નથી."],
  hSame2: ["The mean is {a}: tap {a} on the line.", "माध्य {a} है: रेखा पर {a} पर टैप करो।", "સરેરાશ {a} છે: રેખા પર {a} પર ટેપ કરો."],
  hSame3: ["The total and the count grow in step.", "कुल और गिनती साथ-साथ बढ़ते हैं।", "કુલ અને ગણતરી સાથે વધે છે."],
  hSame4: ["({s} + {a}) ÷ {n1} = {a}. Tap {a}.", "({s} + {a}) ÷ {n1} = {a}। {a} पर टैप करो।", "({s} + {a}) ÷ {n1} = {a}. {a} પર ટેપ કરો."],
  hSameP: ["Which value neither pulls the mean up nor down?", "कौन-सा मान माध्य को न ऊपर खींचता है न नीचे?", "કયું મૂલ્ય સરેરાશને ન ઉપર ખેંચે ન નીચે?"],
  hMove1: ["Mean = total ÷ 3. For mean 6 the total must be 18.", "माध्य = कुल ÷ 3। माध्य 6 के लिए कुल 18 होना चाहिए।", "સરેરાશ = કુલ ÷ 3. સરેરાશ 6 માટે કુલ 18 હોવો જોઈએ."],
  hMove2: ["The total is 15 now. It must grow by 3.", "अभी कुल 15 है। इसे 3 बढ़ाना है।", "અત્યારે કુલ 15 છે. તેને 3 વધારવો છે."],
  hMove3: ["Tap a dot, then move it 3 steps to the right.", "एक बिंदु पर टैप करो, फिर उसे 3 कदम दाईं ओर ले जाओ।", "એક ટપકાં પર ટેપ કરો, પછી તેને 3 પગલાં જમણે ખસેડો."],
  hMove4: ["Move 7 to 10: 3 + 5 + 10 = 18, and 18 ÷ 3 = 6.", "7 को 10 पर ले जाओ: 3 + 5 + 10 = 18, और 18 ÷ 3 = 6।", "7 ને 10 પર લઈ જાઓ: 3 + 5 + 10 = 18, અને 18 ÷ 3 = 6."],
  /* working (the answer card) */
  wMean: ["Mean = {s} ÷ {n} = {m}.", "माध्य = {s} ÷ {n} = {m}।", "સરેરાશ = {s} ÷ {n} = {m}."],
  wLR: ["Left total {L}, right total {R}.", "बायाँ कुल {L}, दायाँ कुल {R}।", "ડાબો કુલ {L}, જમણો કુલ {R}."],
  wBal3: ["At the mean the two totals are equal.", "माध्य पर दोनों कुल बराबर होते हैं।", "સરેરાશ પર બંને કુલ સરખા હોય છે."],
  wMid3: ["The mean 12 is not the midpoint 13.5.", "माध्य 12, मध्य बिंदु 13.5 नहीं है।", "સરેરાશ 12, મધ્ય બિંદુ 13.5 નથી."],
  wUp3: ["A value above the mean raises the mean.", "माध्य से बड़ा मान माध्य को बढ़ाता है।", "સરેરાશથી મોટું મૂલ્ય સરેરાશ વધારે છે."],
  wDown3: ["Removing a value above the mean lowers it.", "माध्य से बड़ा मान हटाने से माध्य घटता है।", "સરેરાશથી મોટું મૂલ્ય કાઢવાથી સરેરાશ ઘટે છે."],
  wSame3: ["A value equal to the mean leaves it unchanged.", "माध्य के बराबर मान माध्य नहीं बदलता।", "સરેરાશ જેટલું મૂલ્ય સરેરાશ બદલતું નથી."],
  wMove3: ["Mean 6 needs a total of 18.", "माध्य 6 के लिए कुल 18 चाहिए।", "સરેરાશ 6 માટે કુલ 18 જોઈએ."]
});

/* ---------------------------------------------------------------- the six rounds (textbook 5.1 The Balancing Act; every mean and total is computed from the data) */
var RR = [
  { k: "bal",  data: [3, 5, 7],       lo: 0, hi: 10, manual: true, m0: 3,  steps: ["act"] },
  { k: "mid",  data: [10, 10, 11, 17], lo: 6, hi: 20, manual: true, m0: 10, steps: ["pickP", "act"] },
  { k: "up",   data: [3, 5, 7],       lo: 0, hi: 14, canAdd: true, maxN: 6, steps: ["pickP", "act"] },
  { k: "down", data: [2, 4, 9],       lo: 0, hi: 12, canRemove: true, steps: ["pickP", "act"] },
  { k: "same", data: [3, 5, 7, 9],    lo: 0, hi: 12, canAdd: true, canRemove: true, maxN: 7, steps: ["pickP", "act"] },
  { k: "move", data: [3, 5, 7],       lo: 0, hi: 12, canMove: true, steps: ["act"] }
];
function sum(d) { return d.reduce(function (a, b) { return a + b; }, 0); }
function meanOf(d) { return sum(d) / d.length; }
function fm(v) { return String(+(+v).toFixed(2)); }
function sides(d, m) { var L = 0, R = 0; d.forEach(function (x) { if (x < m - 1e-9) L += m - x; else if (x > m + 1e-9) R += x - m; }); return { L: L, R: R }; }
function eq(a, b) { return Math.abs(a - b) < 1e-9; }
function mk(w, r) { return r.manual ? w.m : meanOf(w.d); }   /* where the marker is drawn */
var LAY = { lo: 0, hi: 10, pad: 70, bw: 1472, ly: 318 };               /* the last drawn number-line mapping, for drags */
function xOf(v) { return LAY.pad + (v - LAY.lo) / (LAY.hi - LAY.lo) * (LAY.bw - 2 * LAY.pad); }
function vOf(x) { return LAY.lo + (x - LAY.pad) / (LAY.bw - 2 * LAY.pad) * (LAY.hi - LAY.lo); }
function pushHist(w) { w.hist.push({ d: w.d.slice(), m: w.m, sel: w.sel }); if (w.hist.length > 30) w.hist.shift(); }
function note(w, r) {   /* the pill after an action, unless a hint is showing */
  if (S.pill.kind === "hint") return;
  if (r.manual) { var s = sides(w.d, w.m); say(eq(s.L, s.R) ? tr("rBal", { t: fm(s.L), m: fm(meanOf(w.d)) }) : tr(s.L > s.R ? "mL" : "mR", { L: fm(s.L), R: fm(s.R) })); }
  else say(eq(w.start, meanOf(w.d)) ? tr("meanIs", { m: fm(meanOf(w.d)) }) : tr("meanMove", { a: fm(w.start), b: fm(meanOf(w.d)) }));
}
function addAt(n) {
  var r = roundOf(), w = S.w; if (!r.canAdd) { softMiss(tr("noAdd")); return; }
  if (w.d.length >= (r.maxN || 7)) { softMiss(tr("tooMany")); return; }
  pushHist(w); w.d.push(n); w.sel = -1; w.changed = true; w.addIdx = w.d.length - 1; R.fx.addAt = now(); sfx.pop(); note(w, r);
}
function removeSel() {
  var r = roundOf(), w = S.w; if (!r.canRemove || w.sel < 0) return;
  if (w.d.length <= 2) { softMiss(tr("keepTwo")); return; }
  pushHist(w); w.d.splice(w.sel, 1); w.sel = -1; w.changed = true; w.addIdx = -1; sfx.fold(); note(w, r);
}
function nudge(dir) {
  var r = roundOf(), w = S.w;
  if (r.manual) { var m = Math.max(r.lo, Math.min(r.hi, w.m + dir * 0.5)); if (m !== w.m) { pushHist(w); R.fx.mkFrom = w.m; R.fx.mkAt = now(); w.m = m; w.touched = true; sfx.tick(); note(w, r); } return; }
  if (r.canMove && w.sel >= 0) { var v = Math.max(r.lo, Math.min(r.hi, w.d[w.sel] + dir)); if (v !== w.d[w.sel]) { pushHist(w); w.d[w.sel] = v; w.changed = true; sfx.tick(); note(w, r); } }
}
function undo() {
  var w = S.w, h = w.hist.pop(); if (!h) return; w.d = h.d; w.m = h.m; w.sel = h.sel; w.addIdx = -1;
  w.changed = w.hist.length > 0 || !eq(sum(w.d), sum(roundOf().data)) || w.d.length !== roundOf().data.length; sfx.tick(); note(w, roundOf());
}
function drawDot(g, i, v, level, per, rd, side, selected, fresh) {
  var x = xOf(v), y = LAY.ly - rd - 6 - level * per, col = side === 0 ? C.purple : side < 0 ? C.coral : C.accent, a = fresh ? anim(R.fx.addAt, 450) : null;
  var live = roundOf().canRemove || roundOf().canMove, dg = grp(g, live ? { "data-drag": "dot:" + i } : { "pointer-events": "none" });
  var inner = grp(dg, a ? { class: "np-drop", style: a } : {});
  el("circle", { cx: x, cy: y, r: rd, fill: col, stroke: "#fff", "stroke-width": 3 }, inner);
  if (selected) el("circle", { cx: x, cy: y, r: rd + 8, fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "10 7" }, inner);
  el("circle", { cx: x, cy: y, r: Math.max(rd + 4, 30), fill: "transparent" }, dg);
  if (live) mkTap(dg, "dot:" + i, "dot " + v, A(function () { var w = S.w; w.sel = (w.sel === i ? -1 : i); sfx.tick(); if (S.pill.kind !== "hint" && w.sel >= 0) say(tr(roundOf().canRemove ? "sRem" : "sMove")); }), false);
}
function chip(g, x, y, w, label, fill, stroke, ink) {
  el("rect", { x: x, y: y, width: w, height: 64, rx: 32, fill: fill, stroke: stroke, "stroke-width": 3 }, g);
  txt(g, label, x + w / 2, y + 32 + T.label * 0.35, { size: "label", anchor: "middle", fill: ink, maxw: w - 28, sizes: ["label", "micro"] });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { var d = r.data.slice(), m = meanOf(d); return { d: d, m: r.m0 != null ? r.m0 : m, start: m, sel: -1, hist: [], touched: false, changed: false, addIdx: -1 }; },
  task: function (r, id, w) {
    var a = fm(w.start);
    if (id === "pickP") return tr({ mid: "tMidP", up: "tUpP", down: "tDownP", same: "tSameP" }[r.k]);
    return tr({ bal: "tBal", mid: "tBal", up: "tUp", down: "tDown", same: "tSame", move: "tMove" }[r.k], { a: a });
  },
  say: function (r, id, w) {
    if (isPick(id)) return tr("sPick");
    return tr({ bal: "sBal", mid: "sBal", up: "sAdd", down: "sRem", same: "sSame", move: "sMove" }[r.k], { a: fm(w.start) });
  },
  ready: function (r, id, w) { return r.manual ? w.touched : w.changed; },
  judge: function (r, id, w) {
    var m0 = w.start, m = meanOf(w.d), s;
    if (r.k === "bal" || r.k === "mid") { s = sides(w.d, w.m); return eq(w.m, m) ? null : { L: s.L, R: s.R }; }
    if (r.k === "up") return m > m0 + 1e-9 ? null : { a: fm(m0), b: fm(m), dir: m < m0 - 1e-9 ? "down" : "same" };
    if (r.k === "down") return m < m0 - 1e-9 ? null : { a: fm(m0), b: fm(m), dir: m > m0 + 1e-9 ? "up" : "same" };
    if (r.k === "same") return eq(m, m0) && !(w.d.length === r.data.length && eq(sum(w.d), sum(r.data))) ? null : { a: fm(m0), b: fm(m), same: eq(m, m0) };
    if (r.k === "move") return w.d.length === 3 && eq(m, 6) ? null : { b: fm(m) };
    return null;
  },
  reveal: function (r, id, w) {
    var m0 = w.start;
    if (r.k === "bal" || r.k === "mid") w.m = meanOf(w.d);
    else if (r.k === "up") { w.d.push(12); w.addIdx = w.d.length - 1; R.fx.addAt = now(); }
    else if (r.k === "down") { w.d.splice(w.d.indexOf(9), 1); w.sel = -1; }
    else if (r.k === "same") { w.d = r.data.slice(); w.d.push(Math.round(m0)); }
    else if (r.k === "move") { w.d = [3, 5, 10]; }
  },
  pick: function (r, id) {
    if (r.k === "mid") return { opts: [tr("oYes135"), tr("oNear10"), tr("oNear17")], ans: tr("oNear10") };
    if (r.k === "up") return { opts: [tr("oUp"), tr("oDown"), tr("oSame")], ans: tr("oUp") };
    if (r.k === "down") return { opts: [tr("oUp"), tr("oDown"), tr("oSame")], ans: tr("oDown") };
    return { opts: [tr("oAbove"), tr("oBelow"), tr("oEqual")], ans: tr("oEqual") };
  },
  truth: function (r) { return fm(meanOf(r.data)); },
  msg: function (r, id, kind, j) {
    var w = S.w, m0 = w.start, p = { a: fm(m0), b: fm(meanOf(w.d)), s: sum(w.d), n: w.d.length, m: fm(meanOf(w.d)) }, s;
    if (isPick(id)) {
      var key = { mid: "MidP", up: "UpP", down: "DownP", same: "SameP" }[r.k];
      if (r.k === "mid" && id === "pickP") return tr(kind === "right" ? "rMid" : kind === "miss" ? "mMid" : "aMid");
      return tr((kind === "right" ? "r" : kind === "miss" ? "m" : "a") + key, p);
    }
    if (r.k === "bal" || r.k === "mid") {
      s = sides(w.d, w.m);
      if (kind === "right") return tr("rBal", { t: fm(s.L), m: fm(meanOf(w.d)) });
      if (kind === "ans") return tr("aBal", p);
      return tr(j.L > j.R ? "mL" : "mR", { L: fm(j.L), R: fm(j.R) });
    }
    if (r.k === "up") return tr(kind === "right" ? "rUp" : kind === "ans" ? "aUp" : j.dir === "down" ? "mUpDown" : "mUpSame", p);
    if (r.k === "down") return tr(kind === "right" ? "rDown" : kind === "ans" ? "aDown" : j.dir === "up" ? "mDownUp" : "mDownSame", p);
    if (r.k === "same") return tr(kind === "right" ? "rSame" : kind === "ans" ? "aSame" : j.same ? "mSameNone" : "mSameChg", p);
    return tr(kind === "right" ? "rMove" : kind === "ans" ? "aMove" : "mMove", p);
  },
  hints: function (r, id, w) {
    var m0 = w.start, p = { a: fm(m0), s: sum(r.data), n: r.data.length, n1: r.data.length + 1, m: fm(m0), x: fm(m0 + 2) }, s;
    if (id === "pickP") {
      if (r.k === "mid") return ["hMid1", "hMid2", "hMid3", "hMid4"].map(function (k) { return tr(k, p); });
      if (r.k === "same") return ["hSameP", "hSame1", "hSame3", "aSameP"].map(function (k) { return tr(k, p); });
      return [1, 2, 3, 4].map(function (i) { return tr((r.k === "down" ? "hDownP" : "hUpP") + i, p); });
    }
    if (r.k === "bal" || r.k === "mid") {
      s = sides(w.d, w.m); p.s = sum(w.d); p.n = w.d.length; p.m = fm(meanOf(w.d));
      return [tr("hBal1"), tr("hBal2"), tr(eq(s.L, s.R) ? "hBalE" : s.L > s.R ? "hBalL" : "hBalR"), tr("hBal4", p)];
    }
    var pre = { up: "hUp", down: "hDown", same: "hSame", move: "hMove" }[r.k];
    return [1, 2, 3, 4].map(function (i) { return tr(pre + i, p); });
  },
  working: function (r) {
    var d = r.data, m = meanOf(d), p = { s: sum(d), n: d.length, m: fm(m) }, s = sides(d, m);
    var last = { bal: "wBal3", mid: "wMid3", up: "wUp3", down: "wDown3", same: "wSame3", move: "wMove3" }[r.k];
    return [tr("wMean", p), tr("wLR", { L: fm(s.L), R: fm(s.R) }), tr(last)];
  },
  checkKey: function () { return "check"; },
  snap: function (r, w) { var m = meanOf(w.d), s = sides(w.d, r.manual ? w.m : m); return { data: w.d.slice(), mean: +m.toFixed(4), marker: r.manual ? w.m : m, leftTotal: s.L, rightTotal: s.R, round: r.k }; },
  taps: function (r, id, w) {
    if (id === "pickP") return [];
    var t = [], k;
    if (r.k === "bal" || r.k === "mid") { var steps = Math.round((meanOf(r.data) - r.m0) / 0.5); for (k = 0; k < Math.abs(steps); k++) t.push(steps > 0 ? "nr" : "nl"); return t; }
    if (r.k === "up") return ["pos:12"];
    if (r.k === "down") return ["dot:2", "remove"];
    if (r.k === "same") return ["pos:6"];
    return ["dot:2", "nr", "nr", "nr"];
  },
  onDrag: function (id, phase, pt, moved) {
    var r = roundOf(), w = S.w, v = vOf(pt.x);
    if (phase === "start") { w.dragging = false; return; }
    if (id === "mk" && r.manual) {
      var m = Math.max(r.lo, Math.min(r.hi, Math.round(v * 2) / 2));
      if (phase === "move" && m !== w.m) { if (!w.dragging) { pushHist(w); w.dragging = true; } w.m = m; w.touched = true; }
      if (phase === "end" && moved) note(w, r);
    } else if (id.indexOf("dot:") === 0 && r.canMove) {
      var i = +id.slice(4);
      if (phase === "move") {
        var nv = Math.max(r.lo, Math.min(r.hi, Math.round(v)));
        if (nv !== w.d[i]) { if (!w.dragging) { pushHist(w); w.dragging = true; } w.sel = i; w.d[i] = nv; w.changed = true; }
      }
      if (phase === "end" && moved) note(w, r);
    }
  },
  hero: function (g, x, y, w, h) {   /* the intro example (not one of the rounds), drawn only while there is no Gemini picture */
    if (IMG.hero) return;
    var ly = y + h * 0.66, vals = [2, 4, 9], lo = 0, hi = 10, X = function (v) { return x + 50 + (v - lo) / (hi - lo) * (w - 100); }, m = meanOf(vals);
    el("line", { x1: X(lo) - 14, x2: X(hi) + 14, y1: ly, y2: ly, stroke: C.ink, "stroke-width": 6, "stroke-linecap": "round" }, g);
    vals.forEach(function (v) { el("circle", { cx: X(v), cy: ly - 30, r: 26, fill: v < m ? C.coral : C.accent, stroke: "#fff", "stroke-width": 3 }, g); });
    el("path", { d: "M" + X(m) + " " + (ly + 6) + " L" + (X(m) + 26) + " " + (ly + 54) + " L" + (X(m) - 26) + " " + (ly + 54) + " Z", fill: C.purple, stroke: "#fff", "stroke-width": 3 }, g);
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, closed = S.closed, act = !isPick(stepId()), m = mk(w, r), s = sides(w.d, m), mean = meanOf(w.d), i;
    /* the board is 1472 or 1050 wide and 464-572 tall (the task card grows to 1-3 lines): everything is placed against bw and bh */
    var ly = act ? bh - 228 : bh - 188, cy = bh - 142;
    LAY = { lo: r.lo, hi: r.hi, pad: 70, bw: bw, ly: ly };
    var bal = eq(s.L, s.R);
    /* the two totals and the mean */
    var cw = 300, lf = bal ? C.goodPale : "#FDE9E5", ls = bal ? C.good : C.coral, li = bal ? C.goodDark : C.coralDark, rf = bal ? C.goodPale : C.accentPale, rs = bal ? C.good : C.accent, ri = bal ? C.goodDark : C.accentDark;
    chip(g, 40, 40, cw, tr("left", { n: fm(s.L) }), lf, ls, li);
    chip(g, bw - 40 - cw, 40, cw, tr("right", { n: fm(s.R) }), rf, rs, ri);
    var mw = Math.min(440, bw - 80 - 2 * cw - 28), moved = !r.manual && !eq(w.start, mean), mt;
    if (r.manual) mt = (bal || closed) ? tr("meanIs", { m: fm(mean) }) : tr("meanQ"); else mt = moved ? tr("meanMove", { a: fm(w.start), b: fm(mean) }) : tr("meanIs", { m: fm(mean) });
    chip(g, bw / 2 - mw / 2, 40, mw, mt, "#fff", C.hair, C.ink);
    /* the number line, the dots and the marker */
    var cnt = {}, lvl = [], maxS = 1;
    w.d.forEach(function (v, k) { cnt[v] = (cnt[v] || 0) + 1; lvl[k] = cnt[v] - 1; maxS = Math.max(maxS, cnt[v]); });
    var per = Math.min(52, (ly - 128) / maxS), rd = Math.min(26, per * 0.46);
    if (act && !closed && r.canAdd) for (i = r.lo; i <= r.hi; i++) {
      var slot = (bw - 2 * LAY.pad) / (r.hi - r.lo), pg = grp(g);
      el("rect", { x: xOf(i) - slot / 2, y: 120, width: slot, height: ly + 16 - 120, fill: "transparent" }, pg);
      mkTap(pg, "pos:" + i, "add " + i, (function (n) { return A(function () { addAt(n); }); })(i), false);
    }
    el("line", { x1: xOf(r.lo) - 26, x2: xOf(r.hi) + 26, y1: ly, y2: ly, stroke: C.ink, "stroke-width": 6, "stroke-linecap": "round" }, g);
    var every = (r.hi - r.lo) > 15 ? 2 : 1;
    for (i = r.lo; i <= r.hi; i++) {
      el("line", { x1: xOf(i), x2: xOf(i), y1: ly - 8, y2: ly + 8, stroke: C.ink, "stroke-width": 3 }, g);
      if ((i - r.lo) % every === 0) txt(g, String(i), xOf(i), ly + 74, { size: "tick", weight: REG, anchor: "middle", fill: C.inkSoft });
    }
    w.d.forEach(function (v, k) { drawDot(g, k, v, lvl[k], per, rd, eq(v, m) ? 0 : v < m ? -1 : 1, w.sel === k, k === w.addIdx && R.fx.addAt && now() - R.fx.addAt < 480); });
    var mx = xOf(m), slide = R.fx.mkFrom != null && R.fx.mkAt && now() - R.fx.mkAt < 480 ? anim(R.fx.mkAt, 480) : null;
    var mg = grp(g, r.manual && !closed ? { "data-drag": "mk" } : {}), mi = grp(mg, slide ? { class: "np-slide", style: slide + ";--fx:" + (xOf(R.fx.mkFrom) - mx) + "px;--fy:0px;--tx:0px;--ty:0px" } : {});
    el("path", { d: "M" + mx + " " + (ly + 8) + " L" + (mx + 24) + " " + (ly + 44) + " L" + (mx - 24) + " " + (ly + 44) + " Z", fill: r.manual ? C.purple : C.accentDark, stroke: "#fff", "stroke-width": 3, "stroke-linejoin": "round" }, mi);
    if (r.manual && !closed) { el("rect", { x: mx - 46, y: ly, width: 92, height: 100, fill: "transparent" }, mg); }
    /* the controls */
    var disabled = closed || !act;
    if (act && (r.manual || r.canMove)) {
      bbtn(g, "nl", "left", 60, cy, 104, 104, "◀", function () { nudge(-1); }, { kind: "ghost", size: "xl", disabled: disabled || (!r.manual && w.sel < 0) });
      bbtn(g, "nr", "right", 176, cy, 104, 104, "▶", function () { nudge(1); }, { kind: "ghost", size: "xl", disabled: disabled || (!r.manual && w.sel < 0) });
    }
    var bx = (act && (r.manual || r.canMove)) ? 300 : 60;
    if (act && r.canRemove) { bbtn(g, "remove", "remove", bx, cy, 210, 104, tr("remove"), removeSel, { kind: "warm", size: "label", disabled: disabled || w.sel < 0 }); bx += 226; }
    if (act && (r.canAdd || r.canRemove || r.canMove || r.manual)) bbtn(g, "undo", "undo", bx, cy, 210, 104, tr("undo"), undo, { kind: "ghost", size: "label", disabled: disabled || !w.hist.length });
    if (act && r.canAdd && bw > 1100) txt(g, tr("tapAdd"), bw - 60, cy + 64, { size: "label", weight: REG, anchor: "end", fill: C.inkSoft, maxw: bw - bx - 330, sizes: ["label", "micro"] });
  }
};


SESSION = ENG.rounds.length;
if (qs.get("test") === "1") window.__test = {   /* for the check scripts only: the taps that solve the current step, and the right option */
  taps: function () { return ENG.taps(roundOf(), stepId(), S.w); },
  answer: function () { return ENG.pick(roundOf(), stepId()).ans; }, step: function () { return stepId(); }, steps: function () { return stepsOf(); }, rounds: function () { return SESSION; }
};
S = freshState(false);
resumeProgress();
render();
/* the start page is shown; the Start button (or the host's start()) begins */
post({ type: "ready", toolId: TOOL_ID, toolKey: "data_explorer" });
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
