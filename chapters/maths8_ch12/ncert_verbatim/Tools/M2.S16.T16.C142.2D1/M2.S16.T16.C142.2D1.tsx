// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch12_viral_newtools/class8_ch12_rain_map_compare.html ("Rain Map Compare", M2.S16.T16.C142.2D1; the HTML's own id was class8_ch12_rain_map_compare).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S16.T16.C142.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Rain Map Compare board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Rain Map Compare"></svg>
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

/* Rain Map Compare · M2.S16.T16.C142.2D1 · CBSE Class 8 NCERT Ganita Prakash Part II ch 5 "Tales by Dots and Lines" (plan chapter 12).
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
var TOOL_ID = "M2.S16.T16.C142.2D1", DONE_ID = TOOL_ID + ".DONE";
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
  var x1 = 1560, pitch = Math.min(66, Math.floor((x1 - (L.bubble.x + L.bubble.w) - 24) / SESSION)), nav = grp(g, { "data-nav": "1" });   /* the dots share the strip right of the message pill: the pitch shrinks with the round count so the first dot never reaches the pill (4 rounds: 66) */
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


/* ---------------------------------------------------------------- Rain Map Compare - words (en / hi / gu) */
Object.assign(STR, {
  title: ["Rain Map Compare", "वर्षा मानचित्र तुलना", "વરસાદ નકશા સરખામણી"],
  blurb: ["Compare the rainy days of four cities, month by month.", "चार शहरों के वर्षा के दिनों की महीने-दर-महीने तुलना करो।", "ચાર શહેરોના વરસાદના દિવસોની મહિના પ્રમાણે સરખામણી કરો."],
  finishTitle: ["A graph shows the data, not the reasons", "आलेख आँकड़े दिखाता है, कारण नहीं", "આલેખ માહિતી બતાવે છે, કારણો નહીં"],
  nm0: ["Mangaluru", "मंगलुरु", "મંગલુરુ"], nm1: ["Port Blair", "पोर्ट ब्लेयर", "પોર્ટ બ્લેર"],
  nm2: ["Rameswaram", "रामेश्वरम", "રામેશ્વરમ"], nm3: ["New Delhi", "नई दिल्ली", "નવી દિલ્હી"],
  yTitle: ["Days of rain", "वर्षा के दिन", "વરસાદના દિવસો"],
  tableW: ["Table", "सारणी", "કોષ્ટક"],
  tapDot: ["Tap a dot to read it.", "पढ़ने के लिए बिंदु पर टैप करो।", "વાંચવા માટે ટપકાં પર ટેપ કરો."],
  noLine: ["Switch a city on to see its line.", "रेखा देखने के लिए शहर चालू करो।", "રેખા જોવા શહેર ચાલુ કરો."],
  readOut: ["{c} · {m} · {v} days", "{c} · {m} · {v} दिन", "{c} · {m} · {v} દિવસ"],
  readPill: ["Read it on the left axis: {v} days.", "बाएँ अक्ष पर पढ़ो: {v} दिन।", "ડાબા અક્ષ પર વાંચો: {v} દિવસ."],
  chosen: ["Months chosen: {l}", "चुने गए महीने: {l}", "પસંદ કરેલા મહિના: {l}"],
  noneYet: ["No month chosen yet.", "अभी कोई महीना नहीं चुना।", "હજી કોઈ મહિનો પસંદ કર્યો નથી."],
  guideNote: ["Dashed guide: 2/5 of the top month ({g} days).", "बिंदीदार रेखा: सबसे ऊँचे महीने का 2/5 ({g} दिन)।", "તૂટક રેખા: ટોચના મહિનાનો 2/5 ({g} દિવસ)."],
  guideNote2: ["Guides: 2/5 of each city's top month.", "रेखाएँ: हर शहर के सबसे ऊँचे महीने का 2/5।", "રેખાઓ: દરેક શહેરના ટોચના મહિનાનો 2/5."],
  noteSpread: ["Spread out = rain in many months.", "फैली हुई = कई महीनों में वर्षा।", "ફેલાયેલો = ઘણા મહિનામાં વરસાદ."],
  /* pill lines */
  sRead: ["Tap the city button to show its line.", "शहर के बटन से उसकी रेखा दिखाओ।", "શહેરના બટનથી તેની રેખા બતાવો."],
  sOn: ["{c} is on. Now find Jul.", "{c} चालू है। अब Jul ढूँढो।", "{c} ચાલુ છે. હવે Jul શોધો."],
  sOff: ["{c} is off.", "{c} बंद है।", "{c} બંધ છે."],
  sMost: ["Switch all three on, then compare Jul.", "तीनों चालू करो, फिर Jul की तुलना करो।", "ત્રણેય ચાલુ કરો, પછી Jul ની સરખામણી કરો."],
  sSeason: ["Tap a month to choose it. Tap again to clear.", "महीने पर टैप करके चुनो। दोबारा टैप से हटाओ।", "મહિના પર ટેપ કરીને પસંદ કરો. ફરી ટેપથી કાઢો."],
  sPick: ["Choose your answer, then press Check.", "अपना उत्तर चुनो, फिर जाँचें दबाओ।", "તમારો જવાબ પસંદ કરો, પછી તપાસો દબાવો."],
  sTable: ["Use + and − to move the dashed level.", "+ और − से बिंदीदार स्तर रेखा खिसकाओ।", "+ અને − થી તૂટક સ્તર રેખા ખસેડો."],
  sPlot: ["Tap a month column at the height of its number.", "महीने के स्तंभ में उसकी संख्या की ऊँचाई पर टैप करो।", "મહિનાના સ્તંભમાં તેની સંખ્યાની ઊંચાઈ પર ટેપ કરો."],
  sInfer: ["Does the graph show this? Pick one.", "क्या आलेख यह दिखाता है? एक चुनो।", "શું આલેખ આ બતાવે છે? એક પસંદ કરો."],
  lvl: ["{m}: level at {v} days", "{m}: स्तर {v} दिन पर", "{m}: સ્તર {v} દિવસ પર"],
  plotted: ["{m}: dot at {v} days", "{m}: बिंदु {v} दिन पर", "{m}: ટપકું {v} દિવસ પર"],
  /* tasks */
  tRead: ["Switch Mangaluru on, then tap its Jul dot.", "मंगलुरु चालू करो, फिर उसके Jul बिंदु पर टैप करो।", "મંગલુરુ ચાલુ કરો, પછી તેના Jul ટપકાં પર ટેપ કરો."],
  tMost: ["Switch all three on. Tap the Jul dot with the most rainy days.", "तीनों चालू करो। सबसे ज़्यादा वर्षा के दिनों वाले Jul बिंदु पर टैप करो।", "ત્રણેય ચાલુ કરો. સૌથી વધુ વરસાદી દિવસોવાળા Jul ટપકાં પર ટેપ કરો."],
  tSeason: ["Tap the 4 months of {c}'s rainy season.", "{c} की वर्षा ऋतु के महीनों पर टैप करो।", "{c}ની વરસાદી ઋતુના મહિનાઓ પર ટેપ કરો."],
  tSpread: ["Which city's rain is spread over more months?", "किस शहर की वर्षा ज़्यादा महीनों में फैली है?", "કયા શહેરનો વરસાદ વધુ મહિનાઓમાં ફેલાયેલો છે?"],
  tTable: ["Move the level to New Delhi's line at {m}.", "{m} पर नई दिल्ली की रेखा तक स्तर रेखा ले जाओ।", "{m} પર નવી દિલ્હીની રેખા સુધી સ્તર રેખા લઈ જાઓ."],
  tPlot: ["Plot Rameswaram from the table: one dot a month.", "सारणी से रामेश्वरम के बिंदु लगाओ: हर महीने एक।", "કોષ્ટકમાંથી રામેશ્વરમના ટપકાં મૂકો: દર મહિને એક."],
  tInferA: ["Rameswaram: under {n} rainy days a month, Jan to Sep.", "रामेश्वरम: Jan से Sep तक हर महीने {n} से कम वर्षा के दिन।", "રામેશ્વરમ: Jan થી Sep સુધી દર મહિને {n} થી ઓછા વરસાદી દિવસ."],
  tInferB: ["Rameswaram's rain comes from the north-east monsoon.", "रामेश्वरम की वर्षा उत्तर-पूर्वी मानसून से आती है।", "રામેશ્વરમનો વરસાદ ઉત્તર-પૂર્વીય ચોમાસાથી આવે છે."],
  tInferC: ["Rameswaram has more rainy days in Jul than in Nov.", "रामेश्वरम में Jul में Nov से ज़्यादा वर्षा के दिन हैं।", "રામેશ્વરમમાં Jul માં Nov કરતાં વધુ વરસાદી દિવસ છે."],
  /* pick options */
  oShown: ["The graph shows it", "आलेख यह दिखाता है", "આલેખ આ બતાવે છે"],
  oMore: ["Needs more facts", "और तथ्य चाहिए", "વધુ હકીકતો જોઈએ"],
  oNo: ["The graph says no", "आलेख कहता है: नहीं", "આલેખ કહે છે: ના"],
  oSame: ["Both the same", "दोनों बराबर", "બંને સરખા"],
  /* right / miss / answer */
  rRead: ["Yes! Mangaluru has {v} rainy days in Jul.", "सही! मंगलुरु में Jul में {v} वर्षा के दिन हैं।", "સાચું! મંગલુરુમાં Jul માં {v} વરસાદી દિવસ છે."],
  mReadM: ["That is {m}. Find Jul at the bottom.", "यह {m} है। नीचे Jul ढूँढो।", "આ {m} છે. નીચે Jul શોધો."],
  aRead: ["The Jul dot shows {v} days.", "Jul का बिंदु {v} दिन दिखाता है।", "Jul નું ટપકું {v} દિવસ બતાવે છે."],
  rMost: ["Yes! {c} has the most: {v} days in Jul.", "सही! {c} में सबसे ज़्यादा: Jul में {v} दिन।", "સાચું! {c}માં સૌથી વધુ: Jul માં {v} દિવસ."],
  mMostC: ["{c} has {v} days in Jul. Another dot is higher.", "{c} में Jul में {v} दिन हैं। कोई और बिंदु ऊँचा है।", "{c}માં Jul માં {v} દિવસ છે. બીજું ટપકું વધુ ઊંચું છે."],
  aMost: ["{c} is highest in Jul: {v} days.", "Jul में {c} सबसे ऊपर है: {v} दिन।", "Jul માં {c} સૌથી ઉપર છે: {v} દિવસ."],
  rSeason: ["Yes! The rainy season is {l}.", "सही! वर्षा ऋतु {l} है।", "સાચું! વરસાદી ઋતુ {l} છે."],
  mSeasonX: ["{m} has few rainy days. Take it out.", "{m} में वर्षा के दिन कम हैं। इसे हटाओ।", "{m} માં વરસાદી દિવસો ઓછા છે. તેને કાઢો."],
  mSeasonM: ["Some rainy months are missing.", "वर्षा के कुछ महीने छूट गए हैं।", "વરસાદના કેટલાક મહિના રહી ગયા છે."],
  aSeason: ["Rainy season: {l}, above the dashed guide.", "वर्षा ऋतु: {l}, बिंदीदार रेखा के ऊपर।", "વરસાદી ઋતુ: {l}, તૂટક રેખાની ઉપર."],
  rSpread: ["Yes! {a} has {na} rainy months, {b} only {nb}.", "सही! {a} में {na} वर्षा के महीने, {b} में केवल {nb}।", "સાચું! {a}માં {na} વરસાદી મહિના, {b}માં માત્ર {nb}."],
  mSpread: ["Count the months with high dots for each city.", "हर शहर के ऊँचे बिंदुओं वाले महीने गिनो।", "દરેક શહેરના ઊંચા ટપકાંવાળા મહિના ગણો."],
  aSpread: ["{a} has {na} rainy months, {b} only {nb}.", "{a} में {na} वर्षा के महीने, {b} में केवल {nb}।", "{a}માં {na} વરસાદી મહિના, {b}માં માત્ર {nb}."],
  rTab: ["Yes! New Delhi has about {v} rainy days in {m}.", "सही! नई दिल्ली में {m} में लगभग {v} वर्षा के दिन हैं।", "સાચું! નવી દિલ્હીમાં {m} માં લગભગ {v} વરસાદી દિવસ છે."],
  mTabLo: ["The level is below the line. Press +.", "स्तर रेखा से नीचे है। + दबाओ।", "સ્તર રેખાથી નીચે છે. + દબાવો."],
  mTabHi: ["The level is above the line. Press −.", "स्तर रेखा से ऊपर है। − दबाओ।", "સ્તર રેખાથી ઉપર છે. − દબાવો."],
  aTab: ["The line meets {m} at about {v} days.", "रेखा {m} पर लगभग {v} दिन पर मिलती है।", "રેખા {m} પર લગભગ {v} દિવસ પર મળે છે."],
  rPlot: ["Plotted! Rameswaram peaks in {m}: {v} days.", "बन गया! रामेश्वरम में सबसे ज़्यादा {m} में: {v} दिन।", "થઈ ગયું! રામેશ્વરમમાં સૌથી વધુ {m} માં: {v} દિવસ."],
  mPlot: ["Check {m}: the table says {v}.", "{m} जाँचो: सारणी में {v} है।", "{m} તપાસો: કોષ્ટકમાં {v} છે."],
  aPlot: ["The dots now match the table.", "बिंदु अब सारणी से मेल खाते हैं।", "ટપકાં હવે કોષ્ટક સાથે મેળ ખાય છે."],
  rInfA: ["Yes: every Jan to Sep dot is under {n} days.", "सही: Jan से Sep तक हर बिंदु {n} दिन से कम है।", "સાચું: Jan થી Sep સુધી દરેક ટપકું {n} દિવસથી ઓછું છે."],
  mInfA: ["Look at Jan to Sep. Is every dot low?", "Jan से Sep देखो। क्या हर बिंदु नीचा है?", "Jan થી Sep જુઓ. શું દરેક ટપકું નીચું છે?"],
  aInfA: ["The graph shows it: Jan to Sep stay under {n}.", "आलेख दिखाता है: Jan से Sep तक {n} से कम।", "આલેખ બતાવે છે: Jan થી Sep સુધી {n} થી ઓછા."],
  rInfB: ["Yes: the graph shows rain, not its cause.", "सही: आलेख वर्षा दिखाता है, उसका कारण नहीं।", "સાચું: આલેખ વરસાદ બતાવે છે, તેનું કારણ નહીં."],
  mInfB: ["Does the line say anything about winds?", "क्या रेखा हवाओं के बारे में कुछ कहती है?", "શું રેખા પવનો વિશે કંઈ કહે છે?"],
  aInfB: ["Causes need more facts than this graph.", "कारणों के लिए इस आलेख से ज़्यादा तथ्य चाहिए।", "કારણો માટે આ આલેખ કરતાં વધુ હકીકતો જોઈએ."],
  rInfC: ["Yes: Jul has {a} days but Nov has {b}.", "सही: Jul में {a} दिन हैं, पर Nov में {b}।", "સાચું: Jul માં {a} દિવસ છે, પણ Nov માં {b}."],
  mInfC: ["Compare the Jul dot with the Nov dot.", "Jul के बिंदु की तुलना Nov के बिंदु से करो।", "Jul ના ટપકાંની સરખામણી Nov ના ટપકાં સાથે કરો."],
  aInfC: ["The graph says no: Jul {a}, Nov {b}.", "आलेख कहता है नहीं: Jul {a}, Nov {b}।", "આલેખ કહે છે ના: Jul {a}, Nov {b}."],
  /* hint ladder (orienting, strategic, specific, bottom-out) */
  hRead1: ["Each dot is one month. Find Jul at the bottom.", "हर बिंदु एक महीना है। नीचे Jul ढूँढो।", "દરેક ટપકું એક મહિનો છે. નીચે Jul શોધો."],
  hRead2: ["Switch Mangaluru on, then look straight above Jul.", "मंगलुरु चालू करो, फिर Jul के ठीक ऊपर देखो।", "મંગલુરુ ચાલુ કરો, પછી Jul ની બરાબર ઉપર જુઓ."],
  hRead3: ["Go straight up from Jul to the dot.", "Jul से सीधे ऊपर बिंदु तक जाओ।", "Jul થી સીધા ઉપર ટપકાં સુધી જાઓ."],
  hRead4: ["Tap the Jul dot: it shows {v} days.", "Jul का बिंदु टैप करो: यह {v} दिन दिखाता है।", "Jul નું ટપકું ટેપ કરો: તે {v} દિવસ બતાવે છે."],
  hMost1: ["Compare the three dots above Jul.", "Jul के ऊपर के तीनों बिंदुओं की तुलना करो।", "Jul ની ઉપરના ત્રણેય ટપકાંની સરખામણી કરો."],
  hMost2: ["A higher dot means more rainy days.", "ऊँचा बिंदु यानी ज़्यादा वर्षा के दिन।", "વધુ ઊંચું ટપકું એટલે વધુ વરસાદી દિવસ."],
  hMost3: ["One dot is above {t} days. Which city is it?", "एक बिंदु {t} दिन से ऊपर है। वह किस शहर का है?", "એક ટપકું {t} દિવસથી ઉપર છે. તે કયા શહેરનું છે?"],
  hMost4: ["{c} has the most: {v} days in Jul.", "{c} में सबसे ज़्यादा: Jul में {v} दिन।", "{c}માં સૌથી વધુ: Jul માં {v} દિવસ."],
  hSea1: ["A rainy season is where the line stays high.", "वर्षा ऋतु वह है जहाँ रेखा ऊँची रहती है।", "વરસાદી ઋતુ એ છે જ્યાં રેખા ઊંચી રહે છે."],
  hSea2: ["Compare each month with {c}'s low months.", "हर महीने की तुलना {c} के कम वर्षा वाले महीनों से करो।", "દરેક મહિનાની સરખામણી {c}ના ઓછા વરસાદવાળા મહિનાઓ સાથે કરો."],
  hSea3: ["The dashed guide is on. Pick the months above it.", "बिंदीदार रेखा आ गई है। उसके ऊपर के महीने चुनो।", "તૂટક રેખા આવી ગઈ છે. તેની ઉપરના મહિના પસંદ કરો."],
  hSea4: ["Tap each month: {l}.", "हर महीने पर टैप करो: {l}।", "દરેક મહિના પર ટેપ કરો: {l}."],
  hSpr1: ["Spread out means rain falls in many months.", "फैली हुई का मतलब है कई महीनों में वर्षा।", "ફેલાયેલો એટલે ઘણા મહિનામાં વરસાદ."],
  hSpr2: ["Count the months with a high dot for each city.", "हर शहर के ऊँचे बिंदुओं वाले महीने गिनो।", "દરેક શહેરના ઊંચા ટપકાંવાળા મહિના ગણો."],
  hSpr3: ["Count the dots above each dashed guide.", "हर बिंदीदार रेखा के ऊपर के बिंदु गिनो।", "દરેક તૂટક રેખાની ઉપરના ટપકાં ગણો."],
  hSpr4: ["{a}: {na} months. {b}: {nb} months.", "{a}: {na} महीने। {b}: {nb} महीने।", "{a}: {na} મહિના. {b}: {nb} મહિના."],
  hTab1: ["Find {m} at the bottom, then go up to the line.", "नीचे {m} ढूँढो, फिर ऊपर रेखा तक जाओ।", "નીચે {m} શોધો, પછી ઉપર રેખા સુધી જાઓ."],
  hTab2: ["Move the dashed level until it touches the line.", "बिंदीदार स्तर रेखा को खिसकाओ जब तक वह रेखा को छू ले।", "તૂટક સ્તર રેખાને ત્યાં સુધી ખસેડો જ્યાં સુધી તે રેખાને અડે."],
  hTab3L: ["Your level is below the line: press +.", "तुम्हारा स्तर रेखा से नीचे है: + दबाओ।", "તમારું સ્તર રેખાથી નીચે છે: + દબાવો."],
  hTab3H: ["Your level is above the line: press −.", "तुम्हारा स्तर रेखा से ऊपर है: − दबाओ।", "તમારું સ્તર રેખાથી ઉપર છે: − દબાવો."],
  hTab3E: ["Your level touches the line: press Check.", "तुम्हारा स्तर रेखा को छू रहा है: जाँचें दबाओ।", "તમારું સ્તર રેખાને અડે છે: તપાસો દબાવો."],
  hTab4: ["The line is at about {v} days in {m}. Set {v}.", "{m} में रेखा लगभग {v} दिन पर है। {v} रखो।", "{m} માં રેખા લગભગ {v} દિવસ પર છે. {v} રાખો."],
  hPlt1: ["The table row gives each month's number.", "सारणी की पंक्ति हर महीने की संख्या देती है।", "કોષ્ટકની હરોળ દરેક મહિનાની સંખ્યા આપે છે."],
  hPlt2: ["Use ▲ and ▼ to fix the last dot by 1 day.", "▲ और ▼ से आखिरी बिंदु को 1 दिन ठीक करो।", "▲ અને ▼ થી છેલ્લું ટપકું 1 દિવસ ગોઠવો."],
  hPlt3: ["Next: {m} is {v} days in the table.", "अगला: सारणी में {m} के {v} दिन हैं।", "આગળ: કોષ્ટકમાં {m} ના {v} દિવસ છે."],
  hPlt3E: ["All twelve dots are in. Press Check.", "बारहों बिंदु लग गए। जाँचें दबाओ।", "બારેય ટપકાં મૂકાઈ ગયાં. તપાસો દબાવો."],
  hPlt4: ["Put the {m} dot at {v} days.", "{m} का बिंदु {v} दिन पर रखो।", "{m} નું ટપકું {v} દિવસ પર મૂકો."],
  hInf1: ["Ask: can I see this on the graph, or do I need other facts?", "सोचो: क्या यह आलेख में दिखता है, या और तथ्य चाहिए?", "વિચારો: શું આ આલેખમાં દેખાય છે, કે વધુ હકીકતો જોઈએ?"],
  hIA2: ["Look along the line from Jan to Sep.", "Jan से Sep तक रेखा को देखो।", "Jan થી Sep સુધી રેખા જુઓ."],
  hIA3: ["Is every dot there under {n} days?", "क्या वहाँ हर बिंदु {n} दिन से नीचे है?", "શું ત્યાં દરેક ટપકું {n} દિવસથી નીચે છે?"],
  hIA4: ["Yes, all are under {n}: the graph shows it.", "हाँ, सब {n} से कम हैं: आलेख यह दिखाता है।", "હા, બધા {n} થી ઓછા છે: આલેખ આ બતાવે છે."],
  hIB2: ["Does the graph show winds or reasons?", "क्या आलेख हवाएँ या कारण दिखाता है?", "શું આલેખ પવનો કે કારણો બતાવે છે?"],
  hIB3: ["It shows only the rainy days of each month.", "यह केवल हर महीने के वर्षा के दिन दिखाता है।", "તે માત્ર દરેક મહિનાના વરસાદી દિવસ બતાવે છે."],
  hIB4: ["A cause needs more facts: pick that one.", "कारण के लिए और तथ्य चाहिए: वही चुनो।", "કારણ માટે વધુ હકીકતો જોઈએ: તે પસંદ કરો."],
  hIC2: ["Find the Jul dot and the Nov dot.", "Jul का बिंदु और Nov का बिंदु ढूँढो।", "Jul નું ટપકું અને Nov નું ટપકું શોધો."],
  hIC3: ["Jul is {a} days. Nov is {b} days.", "Jul {a} दिन है। Nov {b} दिन है।", "Jul {a} દિવસ છે. Nov {b} દિવસ છે."],
  hIC4: ["Jul has fewer days: the graph says no.", "Jul में दिन कम हैं: आलेख कहता है नहीं।", "Jul માં દિવસ ઓછા છે: આલેખ કહે છે ના."],
  /* working (the answer card) */
  wRead1: ["Mangaluru, Jul: {v} rainy days.", "मंगलुरु, Jul: {v} वर्षा के दिन।", "મંગલુરુ, Jul: {v} વરસાદી દિવસ."],
  wRead2: ["Each dot is one month's average.", "हर बिंदु एक महीने का औसत है।", "દરેક ટપકું એક મહિનાની સરેરાશ છે."],
  wRead3: ["Read straight across to the days axis.", "सीधे दिनों वाले अक्ष तक पढ़ो।", "સીધા દિવસવાળા અક્ષ સુધી વાંચો."],
  wMost1: ["Jul rainy days: {t}.", "Jul के वर्षा के दिन: {t}।", "Jul ના વરસાદી દિવસ: {t}."],
  wMost2: ["The highest dot is the wettest city in Jul.", "सबसे ऊँचा बिंदु Jul का सबसे ज़्यादा वर्षा वाला शहर है।", "સૌથી ઊંચું ટપકું Jul નું સૌથી વધુ વરસાદવાળું શહેર છે."],
  wMost3: ["Days of rain do not tell how much rain fell.", "वर्षा के दिन यह नहीं बताते कि कितनी वर्षा हुई।", "વરસાદના દિવસો એ નથી કહેતા કે કેટલો વરસાદ પડ્યો."],
  wSea1: ["{c}: the line is high in {l}.", "{c}: रेखा {l} में ऊँची है।", "{c}: રેખા {l} માં ઊંચી છે."],
  wSea3: ["Months above the guide are the rainy season.", "रेखा के ऊपर के महीने वर्षा ऋतु हैं।", "રેખાની ઉપરના મહિના વરસાદી ઋતુ છે."],
  wSpr1: ["{a}: {na} months above its guide.", "{a}: अपनी रेखा के ऊपर {na} महीने।", "{a}: પોતાની રેખાની ઉપર {na} મહિના."],
  wSpr3: ["More months above the guide means more spread out.", "रेखा के ऊपर ज़्यादा महीने यानी ज़्यादा फैली वर्षा।", "રેખાની ઉપર વધુ મહિના એટલે વધુ ફેલાયેલો વરસાદ."],
  wTab1: ["New Delhi (read from the line): {m1} {a}, {m2} {b}.", "नई दिल्ली (रेखा से पढ़ा): {m1} {a}, {m2} {b}।", "નવી દિલ્હી (રેખા પરથી વાંચ્યું): {m1} {a}, {m2} {b}."],
  wTab2: ["Go up from the month, then across to the axis.", "महीने से ऊपर जाओ, फिर अक्ष तक सीधे।", "મહિનાથી ઉપર જાઓ, પછી અક્ષ સુધી સીધા."],
  wTab3: ["Values read from a line are about values.", "रेखा से पढ़े मान लगभग मान होते हैं।", "રેખા પરથી વાંચેલા મૂલ્ય લગભગ મૂલ્ય હોય છે."],
  wPlt1: ["Each dot is the table value of its month.", "हर बिंदु अपने महीने का सारणी का मान है।", "દરેક ટપકું તેના મહિનાનું કોષ્ટકનું મૂલ્ય છે."],
  wPlt2: ["Rameswaram peaks in {m}: {v} days.", "रामेश्वरम में सबसे ज़्यादा {m} में: {v} दिन।", "રામેશ્વરમમાં સૌથી વધુ {m} માં: {v} દિવસ."],
  wPlt3: ["Rainy season: Rameswaram {a}, Mangaluru {b}.", "वर्षा ऋतु: रामेश्वरम {a}, मंगलुरु {b}।", "વરસાદી ઋતુ: રામેશ્વરમ {a}, મંગલુરુ {b}."],
  wInf1: ["Shown: Jan to Sep are all under {n} days.", "दिखता है: Jan से Sep सब {n} दिन से कम हैं।", "દેખાય છે: Jan થી Sep બધા {n} દિવસથી ઓછા છે."],
  wInf2: ["Needs more facts: this graph shows no causes.", "और तथ्य चाहिए: यह आलेख कारण नहीं दिखाता।", "વધુ હકીકતો જોઈએ: આ આલેખ કારણો બતાવતો નથી."],
  wInf3: ["No: Jul has {a} days, Nov has {b}.", "नहीं: Jul में {a} दिन, Nov में {b}।", "ના: Jul માં {a} દિવસ, Nov માં {b}."]
});

/* ---------------------------------------------------------------- data (chart_data.json -> rain: average rainy DAYS per month) */
var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var DAYS = [
  [0.1, 0, 0.1, 1.8, 6.2, 24.1, 27.7, 24.5, 14, 8.8, 3.9, 0.9],                      /* 0 Mangaluru - exact, printed in the textbook table */
  [2.4, 1.3, 0.9, 3.3, 15.5, 18.7, 17.3, 18.8, 16.8, 14.1, 11.3, 5.4],                /* 1 Port Blair - exact */
  [2.6, 1.3, 1.9, 3.4, 2.5, 0.4, 1, 1, 1.9, 8.1, 10.4, 7.8],                          /* 2 Rameswaram - exact */
  [1.3, 1.5, 1.5, 1.1, 1.5, 3.8, 9.7, 9.7, 4.0, 1.0, 0.3, 1.0].map(function (v) { return Math.round(v); })   /* 3 New Delhi - READ off the textbook line, so whole days ("about") */
];
var CITY = [
  { col: C.accent, tint: "#E3ECF6", shape: "circle" },
  { col: C.warm, tint: "#FFF3DA", shape: "square" },
  { col: C.purple, tint: "#ECEBFD", shape: "triangle" },
  { col: C.brand, tint: "#F8E6E2", shape: "diamond" }
];
var BAND = "#E9E8FB";
var RR = [
  { k: "read", steps: ["act"] },
  { k: "most", steps: ["act"] },
  { k: "season", cs: { actA: 3, actB: 2 }, steps: ["actA", "actB"] },
  { k: "spread", steps: ["pickS"] }
];
function nmOf(c) { return tr("nm" + c); }
function fm(v) { return String(+(+v).toFixed(1)); }
function maxOf(a) { return Math.max.apply(null, a); }
function guideAt(c) { return 0.4 * maxOf(DAYS[c]); }                       /* the rule of this tool: a rainy month has at least 2/5 of the wettest month's days */
function seasonOf(c) { var gv = guideAt(c), o = []; DAYS[c].forEach(function (v, k) { if (v >= gv - 1e-9) o.push(k); }); return o; }
function rangeTxt(ms) {
  if (!ms.length) return "-";
  var run = true, i; for (i = 1; i < ms.length; i++) if (ms[i] !== ms[i - 1] + 1) run = false;
  return run && ms.length > 1 ? MON[ms[0]] + "–" + MON[ms[ms.length - 1]] : ms.map(function (k) { return MON[k]; }).join(", ");
}
function bestJul() { var b = 0; [0, 1, 2].forEach(function (c) { if (DAYS[c][6] > DAYS[b][6]) b = c; }); return b; }
function spreadWin() { var a = seasonOf(0).length, b = seasonOf(1).length; return a > b ? 0 : b > a ? 1 : 2; }
function claimN() { return Math.floor(maxOf(DAYS[2].slice(0, 9))) + 1; }     /* "fewer than n days a month, Jan to Sep" is true by construction */
function peakM(c) { var b = 0; DAYS[c].forEach(function (v, k) { if (v > DAYS[c][b]) b = k; }); return b; }
function nextPlot(w) { for (var k = 0; k < 12; k++) if (w.pts[k] == null || w.bad.indexOf(k) >= 0) return k; return -1; }
function cityList(r, id) {    /* the buttons at the top: t = a toggle, otherwise a legend */
  if (r.k === "read") return [{ c: 0, t: true }];
  if (r.k === "most") return [{ c: 0, t: true }, { c: 1, t: true }, { c: 2, t: true }];
  if (r.k === "season") return [{ c: r.cs[id] }];
  if (r.k === "spread") return [{ c: 0 }, { c: 1 }];
  if (r.k === "table") return [{ c: 3 }];
  if (r.k === "plot") return [{ c: 2 }, { c: 0 }];
  return [{ c: 2 }];
}
function visOf(r, id, w) { var o = []; cityList(r, id).forEach(function (e) { if (!e.t || w.on[e.c]) o.push(e.c); }); return o; }

/* ---------------------------------------------------------------- actions */
function pushHist(w) { w.hist.push({ pts: JSON.parse(JSON.stringify(w.pts)), act: w.act }); if (w.hist.length > 30) w.hist.shift(); }
function toggleCity(c) {
  var w = S.w; w.on[c] = !w.on[c]; if (!w.on[c] && w.sel && w.sel.c === c) w.sel = null; sfx.tick();
  if (S.pill.kind !== "hint") say(tr(w.on[c] ? "sOn" : "sOff", { c: nmOf(c) }));
}
function pickPt(c, m) {
  var w = S.w; w.sel = { c: c, m: m }; R.fx.selAt = now(); sfx.tick();
  if (S.pill.kind !== "hint") say(tr("readPill", { v: fm(DAYS[c][m]) }));
}
function toggleMonth(m) {
  var w = S.w, i = w.ms.indexOf(m); if (i >= 0) w.ms.splice(i, 1); else { w.ms.push(m); w.ms.sort(function (a, b) { return a - b; }); } sfx.tick();
}
function plotAt(k, v) {
  var w = S.w; pushHist(w); w.pts[k] = v; w.act = k; w.bad = w.bad.filter(function (x) { return x !== k; }); sfx.pop();
  if (S.pill.kind !== "hint") say(tr("plotted", { m: MON[k], v: v }));
}
function nudgeDot(dir) {
  var w = S.w; if (w.act < 0 || w.pts[w.act] == null) return;
  var v = Math.max(0, Math.min(30, Math.round(w.pts[w.act]) + dir)); pushHist(w); w.pts[w.act] = v; w.bad = w.bad.filter(function (x) { return x !== w.act; }); sfx.tick();
  if (S.pill.kind !== "hint") say(tr("plotted", { m: MON[w.act], v: v }));
}
function undoPlot() { var w = S.w, h = w.hist.pop(); if (!h) return; w.pts = h.pts; w.act = h.act; w.bad = []; sfx.tick(); }
function setLevel(v) {
  var w = S.w, m = roundOf().rd[stepId()]; w.lv = v; w.touched = true;
  if (S.pill.kind !== "hint") say(tr("lvl", { m: MON[m], v: v }));
}

/* ---------------------------------------------------------------- drawing pieces */
function cityChips(g, bw, y, list, w, rightW) {
  var n = list.length, gap = 16, cw = Math.min(340, (bw - 80 - rightW - gap * (n - 1)) / n), x = 40;
  list.forEach(function (e) {
    var c = e.c, on = e.t ? w.on[c] : true, cl = CITY[c], gg = grp(g, e.t ? { class: "btn" } : {}), pic = IMG["city" + c], mx = x + 36, tx = x + 66;
    el("rect", { class: "face", x: x, y: y, width: cw, height: 64, rx: 32, fill: on ? cl.tint : "#fff", stroke: on ? cl.col : C.hair, "stroke-width": on ? 5 : 3 }, gg);
    if (pic) { picture(gg, "city" + c, x + 8, y + 8, 48, 48, { r: 24, frame: false }); mx = x + 82; tx = x + 108; }
    marker(gg, cl.shape, mx, y + 32, 14, on ? cl.col : "#fff", on ? "#fff" : "#9AA4B5");
    txt(gg, nmOf(c), tx, y + 32 + T.label * 0.35, { size: "label", fill: on ? C.ink : C.inkSoft, maxw: cw - (tx - x) - 14, sizes: ["label", "micro", "tick"] });
    if (e.t) { el("rect", { x: x, y: y - 20, width: cw, height: 104, fill: "transparent" }, gg); mkTap(gg, "city:" + c, nmOf(c), A(function () { toggleCity(c); }), S.closed); }
    x += cw + gap;
  });
}
function infoPill(g, bw, y, text, stroke) {
  var tw = Math.min(bw - 80, measure(text, T.label) + 64);
  el("rect", { x: 40, y: y, width: tw, height: 44, rx: 22, fill: "#fff", stroke: stroke || C.hair, "stroke-width": 3 }, g);
  txt(g, text, 40 + 32, y + 22 + T.label * 0.35, { size: "label", fill: C.ink, maxw: tw - 64, sizes: ["label", "micro", "tick"] });
}
function band(g, F, colW, k0, k1, fill, stroke) {
  el("rect", { x: F.X(k0) - colW / 2, y: F.y0 - 10, width: F.X(k1) - F.X(k0) + colW, height: F.y1 - F.y0 + 66, rx: 14, fill: fill, stroke: stroke || "none", "stroke-width": stroke ? 3 : 0 }, g);
}
function series(g, F, c, o) {   /* one city: the line, and the dots unless it is a line only */
  o = o || {}; var cl = CITY[c], sg = grp(g, { "pointer-events": "none", opacity: o.op || 1 });
  polyline(sg, DAYS[c].map(function (v, k) { return [F.X(k), F.Y(v)]; }), cl.col, o.wd || 8);
  if (o.mk !== false) DAYS[c].forEach(function (v, k) { marker(sg, cl.shape, F.X(k), F.Y(v), 17, cl.col); });
}
function guideLine(g, F, c) { el("line", { x1: F.x0, x2: F.x1, y1: F.Y(guideAt(c)), y2: F.Y(guideAt(c)), stroke: CITY[c].col, "stroke-width": 4, "stroke-dasharray": "14 10", "pointer-events": "none" }, g); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function () { return { on: [false, false, false, false], sel: null, ms: [], pts: {}, act: -1, lv: 0, touched: false, tbl: {}, help: false, bad: [], hist: [] }; },
  onStep: function (r, id, w) { w.ms = []; w.help = false; w.lv = 0; w.touched = false; w.sel = null; },
  onHint: function (r, id, w, rung) { if (rung >= 2) w.help = true; },
  task: function (r, id) {
    if (r.k === "read") return tr("tRead");
    if (r.k === "most") return tr("tMost");
    if (r.k === "season") return tr("tSeason", { c: nmOf(r.cs[id]) });
    if (r.k === "spread") return tr("tSpread");
    if (r.k === "table") return tr("tTable", { m: MON[r.rd[id]] });
    if (r.k === "plot") return tr("tPlot");
    return tr({ pickA: "tInferA", pickB: "tInferB", pickC: "tInferC" }[id], { n: claimN() });
  },
  say: function (r, id) {
    if (isPick(id)) return tr(r.k === "infer" ? "sInfer" : "sPick");
    return tr({ read: "sRead", most: "sMost", season: "sSeason", table: "sTable", plot: "sPlot" }[r.k]);
  },
  ready: function (r, id, w) {
    if (r.k === "read") return !!w.sel;
    if (r.k === "most") return !!w.sel && w.on[0] && w.on[1] && w.on[2];
    if (r.k === "season") return w.ms.length > 0;
    if (r.k === "table") return w.touched;
    if (r.k === "plot") return Object.keys(w.pts).length === 12;
    return true;
  },
  judge: function (r, id, w) {
    var k = r.k, c, i;
    if (k === "read") { if (w.sel && w.sel.c === 0 && w.sel.m === 6) return null; w.help = true; return { m: w.sel ? MON[w.sel.m] : "" }; }
    if (k === "most") {
      if (w.sel && w.sel.m === 6 && w.sel.c === bestJul()) return null; w.help = true;
      return w.sel && w.sel.m === 6 ? { kind: "c", c: w.sel.c, v: fm(DAYS[w.sel.c][6]) } : { kind: "m", m: w.sel ? MON[w.sel.m] : "" };
    }
    if (k === "season") {
      c = r.cs[id]; var want = seasonOf(c), extra = w.ms.filter(function (x) { return want.indexOf(x) < 0; }), miss = want.filter(function (x) { return w.ms.indexOf(x) < 0; });
      if (!extra.length && !miss.length) return null; w.help = true;
      return extra.length ? { kind: "x", m: MON[extra[0]] } : { kind: "m" };
    }
    if (k === "table") {
      var m = r.rd[id], v = DAYS[3][m];
      if (Math.abs(w.lv - v) <= 1 + 1e-9) { w.tbl[m] = w.lv; return null; }
      w.help = true; return { dir: w.lv < v ? "lo" : "hi" };
    }
    if (k === "plot") {
      var bad = []; for (i = 0; i < 12; i++) if (Math.abs(w.pts[i] - DAYS[2][i]) > 1 + 1e-9) bad.push(i);
      w.bad = bad; if (!bad.length) return null; w.help = true; return { m: MON[bad[0]], v: fm(DAYS[2][bad[0]]) };
    }
    return null;
  },
  reveal: function (r, id, w) {
    var k = r.k, i;
    if (k === "read") { w.on[0] = true; w.sel = { c: 0, m: 6 }; }
    else if (k === "most") { w.on = [true, true, true, false]; w.sel = { c: bestJul(), m: 6 }; }
    else if (k === "season") { w.ms = seasonOf(r.cs[id]).slice(); w.help = true; }
    else if (k === "table") { var m = r.rd[id]; w.lv = Math.round(DAYS[3][m]); w.tbl[m] = w.lv; w.help = true; }
    else if (k === "plot") { for (i = 0; i < 12; i++) w.pts[i] = DAYS[2][i]; w.bad = []; w.act = -1; }
  },
  pick: function (r, id) {
    if (r.k === "spread") { var o = [tr("nm0"), tr("nm1"), tr("oSame")]; return { opts: o, ans: o[spreadWin()] }; }
    var q = [tr("oShown"), tr("oMore"), tr("oNo")], ans;
    if (id === "pickB") ans = q[1];
    else if (id === "pickA") ans = maxOf(DAYS[2].slice(0, 9)) < claimN() ? q[0] : q[2];
    else ans = DAYS[2][6] > DAYS[2][10] ? q[0] : q[2];
    return { opts: q, ans: ans };
  },
  truth: function (r) {
    if (r.k === "read") return fm(DAYS[0][6]);
    if (r.k === "most") return nmOf(bestJul());
    if (r.k === "season") return nmOf(3) + ": " + rangeTxt(seasonOf(3)) + "; " + nmOf(2) + ": " + rangeTxt(seasonOf(2));
    if (r.k === "spread") return spreadWin() === 2 ? tr("oSame") : nmOf(spreadWin());
    if (r.k === "table") return Math.round(DAYS[3][r.rd.actA]) + "; " + Math.round(DAYS[3][r.rd.actB]);
    if (r.k === "plot") return DAYS[2].join(", ");
    return tr("oShown") + "; " + tr("oMore") + "; " + tr("oNo");
  },
  msg: function (r, id, kind, j) {
    var k = r.k, w = S.w, key = kind === "right" ? "r" : kind === "miss" ? "m" : "a", c, m, v;
    if (k === "read") return tr(kind === "miss" ? "mReadM" : key + "Read", { v: fm(DAYS[0][6]), m: j ? j.m : "" });
    if (k === "most") {
      var b = bestJul();
      if (kind === "miss") return j.kind === "c" ? tr("mMostC", { c: nmOf(j.c), v: j.v }) : tr("mReadM", { m: j.m });
      return tr(kind === "right" ? "rMost" : "aMost", { c: nmOf(b), v: fm(DAYS[b][6]) });
    }
    if (k === "season") {
      c = r.cs[id];
      if (kind === "miss") return j.kind === "x" ? tr("mSeasonX", { m: j.m }) : tr("mSeasonM");
      return tr(kind === "right" ? "rSeason" : "aSeason", { l: rangeTxt(seasonOf(c)) });
    }
    if (k === "spread") {
      var win = spreadWin(), lose = win === 0 ? 1 : 0;
      if (kind === "miss") return tr("mSpread");
      return tr(key + "Spread", { a: nmOf(win), na: seasonOf(win).length, b: nmOf(lose), nb: seasonOf(lose).length });
    }
    if (k === "table") {
      m = r.rd[id]; v = Math.round(DAYS[3][m]);
      if (kind === "miss") return tr(j.dir === "lo" ? "mTabLo" : "mTabHi");
      return tr(kind === "right" ? "rTab" : "aTab", { m: MON[m], v: v });
    }
    if (k === "plot") {
      if (kind === "miss") return tr("mPlot", { m: j.m, v: j.v });
      if (kind === "ans") return tr("aPlot");
      var pm = peakM(2); return tr("rPlot", { m: MON[pm], v: fm(DAYS[2][pm]) });
    }
    var L = { pickA: "InfA", pickB: "InfB", pickC: "InfC" }[id];
    return tr(key + L, { n: claimN(), a: fm(DAYS[2][6]), b: fm(DAYS[2][10]) });
  },
  hints: function (r, id, w) {
    var k = r.k, p, c, m, v;
    if (k === "read") return [tr("hRead1"), tr("hRead2"), tr("hRead3"), tr("hRead4", { v: fm(DAYS[0][6]) })];
    if (k === "most") { var b = bestJul(); return [tr("hMost1"), tr("hMost2"), tr("hMost3", { t: Math.floor(DAYS[b][6] / 5) * 5 }), tr("hMost4", { c: nmOf(b), v: fm(DAYS[b][6]) })]; }
    if (k === "season") { c = r.cs[id]; return [tr("hSea1"), tr("hSea2", { c: nmOf(c) }), tr("hSea3"), tr("hSea4", { l: rangeTxt(seasonOf(c)) })]; }
    if (k === "spread") { var win = spreadWin(), lose = win === 0 ? 1 : 0; return [tr("hSpr1"), tr("hSpr2"), tr("hSpr3"), tr("hSpr4", { a: nmOf(win), na: seasonOf(win).length, b: nmOf(lose), nb: seasonOf(lose).length })]; }
    if (k === "table") {
      m = r.rd[id]; v = Math.round(DAYS[3][m]);
      return [tr("hTab1", { m: MON[m] }), tr("hTab2"), tr(Math.abs(w.lv - DAYS[3][m]) <= 1 ? "hTab3E" : w.lv < DAYS[3][m] ? "hTab3L" : "hTab3H"), tr("hTab4", { m: MON[m], v: v })];
    }
    if (k === "plot") {
      var nx = nextPlot(w);
      return [tr("hPlt1"), tr("hPlt2"), nx < 0 ? tr("hPlt3E") : tr("hPlt3", { m: MON[nx], v: fm(DAYS[2][nx]) }), nx < 0 ? tr("hPlt3E") : tr("hPlt4", { m: MON[nx], v: Math.round(DAYS[2][nx]) })];
    }
    p = { n: claimN(), a: fm(DAYS[2][6]), b: fm(DAYS[2][10]) };
    var s = { pickA: "hIA", pickB: "hIB", pickC: "hIC" }[id];
    return [tr("hInf1"), tr(s + "2", p), tr(s + "3", p), tr(s + "4", p)];
  },
  working: function (r) {
    var k = r.k, p;
    if (k === "read") return [tr("wRead1", { v: fm(DAYS[0][6]) }), tr("wRead2"), tr("wRead3")];
    if (k === "most") return [tr("wMost1", { t: [0, 1, 2].map(function (c) { return nmOf(c) + " " + fm(DAYS[c][6]); }).join(", ") }), tr("wMost2"), tr("wMost3")];
    if (k === "season") return [tr("wSea1", { c: nmOf(3), l: rangeTxt(seasonOf(3)) }), tr("wSea1", { c: nmOf(2), l: rangeTxt(seasonOf(2)) }), tr("wSea3")];
    if (k === "spread") return [tr("wSpr1", { a: nmOf(0), na: seasonOf(0).length }), tr("wSpr1", { a: nmOf(1), na: seasonOf(1).length }), tr("wSpr3")];
    if (k === "table") return [tr("wTab1", { m1: MON[r.rd.actA], a: Math.round(DAYS[3][r.rd.actA]), m2: MON[r.rd.actB], b: Math.round(DAYS[3][r.rd.actB]) }), tr("wTab2"), tr("wTab3")];
    if (k === "plot") { var pm = peakM(2); return [tr("wPlt1"), tr("wPlt2", { m: MON[pm], v: fm(DAYS[2][pm]) }), tr("wPlt3", { a: rangeTxt(seasonOf(2)), b: rangeTxt(seasonOf(0)) })]; }
    p = { n: claimN(), a: fm(DAYS[2][6]), b: fm(DAYS[2][10]) };
    return [tr("wInf1", p), tr("wInf2"), tr("wInf3", p)];
  },
  checkKey: function () { return "check"; },
  snap: function (r, w, id) {
    var o = { round: r.k, step: id, cities: visOf(r, id, w).map(function (c) { return nmOf(c); }), selected: w.sel ? { city: nmOf(w.sel.c), month: MON[w.sel.m], days: DAYS[w.sel.c][w.sel.m] } : null, monthsChosen: w.ms.map(function (m) { return MON[m]; }) };
    if (r.k === "table") o.level = w.lv;
    if (r.k === "plot") o.plotted = Object.keys(w.pts).length;
    return o;
  },
  taps: function (r, id, w) {
    var t = [], i;
    if (isPick(id)) return [];
    if (r.k === "read") return ["city:0", "pt:0:6"];
    if (r.k === "most") return ["city:0", "city:1", "city:2", "pt:" + bestJul() + ":6"];
    if (r.k === "season") return seasonOf(r.cs[id]).map(function (m) { return "mo:" + m; });
    if (r.k === "table") { var n = Math.round(DAYS[3][r.rd[id]]); for (i = 0; i < n; i++) t.push("lv+"); return t; }
    if (r.k === "plot") { for (i = 0; i < 12; i++) t.push("pl:" + i + ":" + Math.round(DAYS[2][i])); return t; }
    return t;
  },
  hero: function (g, x, y, w, h) {   /* the intro example (a small line graph drawn from the data), only while there is no Gemini picture */
    if (IMG.hero) return;
    var px = x + 56, py = y + 40, pw = w - 100, ph = h - 100;
    function X(k) { return px + pw * (k + 0.5) / 12; }
    function Y(v) { return py + ph - v / 30 * ph; }
    el("line", { x1: px, x2: px + pw, y1: py + ph, y2: py + ph, stroke: C.ink, "stroke-width": 5, "stroke-linecap": "round" }, g);
    el("line", { x1: px, x2: px, y1: py, y2: py + ph, stroke: C.ink, "stroke-width": 5, "stroke-linecap": "round" }, g);
    [0, 2].forEach(function (c) {
      polyline(g, DAYS[c].map(function (v, k) { return [X(k), Y(v)]; }), CITY[c].col, 7);
      DAYS[c].forEach(function (v, k) { marker(g, CITY[c].shape, X(k), Y(v), 9, CITY[c].col); });
    });
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), id = stepId(), w = S.w, closed = S.closed, k = r.k, help = w.help || closed, i, c, m;
    var topH = k === "table" ? 104 : 64, hasInfo = k !== "table" && k !== "infer";
    var chipY = 40 + (topH - 64) / 2, infoY = 40 + topH + 8, py = hasInfo ? infoY + 52 : infoY;
    var under = grp(g);
    var F = plotFrame(g, 40, py, bw - 80, bh - 36 - py, { cats: MON, yMin: 0, yMax: 30, yStep: 5, yTitle: tr("yTitle"), left: 96, right: 20, top: 16, bottom: 56 });
    var colW = (F.x1 - F.x0) / 12, vis = visOf(r, id, w), rightW = k === "plot" ? 458 : 0;
    var disabled = closed;

    if (k === "read" || k === "most") {
      if (help) band(under, F, colW, 6, 6, BAND);
      vis.forEach(function (cc) { series(g, F, cc, { mk: false }); });
      vis.forEach(function (cc) {
        DAYS[cc].forEach(function (v, mm) {
          var pg = grp(g), x = F.X(mm), y = F.Y(v);
          marker(pg, CITY[cc].shape, x, y, 17, CITY[cc].col);
          el("circle", { cx: x, cy: y, r: 34, fill: "transparent" }, pg);
          mkTap(pg, "pt:" + cc + ":" + mm, nmOf(cc) + " " + MON[mm], A(function () { pickPt(cc, mm); }), false);
        });
      });
      if (w.sel) {
        var sx = F.X(w.sel.m), sy = F.Y(DAYS[w.sel.c][w.sel.m]), sa = anim(R.fx.selAt, 450), sg = grp(g, { "pointer-events": "none" });
        el("line", { x1: sx, x2: sx, y1: sy, y2: F.y1, stroke: C.inkSoft, "stroke-width": 3, "stroke-dasharray": "8 8" }, sg);
        el("line", { x1: F.x0, x2: sx, y1: sy, y2: sy, stroke: C.inkSoft, "stroke-width": 3, "stroke-dasharray": "8 8" }, sg);
        el("circle", { cx: sx, cy: sy, r: 31, fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "10 7", class: sa ? "np-pop" : null, style: sa }, sg);
      }
      infoPill(g, bw, infoY, w.sel ? tr("readOut", { c: nmOf(w.sel.c), m: MON[w.sel.m], v: fm(DAYS[w.sel.c][w.sel.m]) }) : tr(vis.length ? "tapDot" : "noLine"), w.sel ? C.purple : C.hair);
    }

    if (k === "season") {
      c = r.cs[id];
      if (closed || help) guideLine(g, F, c);
      w.ms.forEach(function (mm) { band(under, F, colW, mm, mm, BAND, C.purple); });
      series(g, F, c, { mk: c !== 3 });
      w.ms.forEach(function (mm) {
        var pw2 = Math.min(76, colW - 6), by = F.y1 + 10 + T.tick * 1.15;
        el("rect", { x: F.X(mm) - pw2 / 2, y: by - 31, width: pw2, height: 38, rx: 19, fill: C.purple }, g);
        txt(g, MON[mm], F.X(mm), by, { size: "tick", weight: REG, anchor: "middle", fill: "#fff" });
      });
      infoPill(g, bw, infoY, (closed || help) ? tr("guideNote", { g: fm(guideAt(c)) }) : w.ms.length ? tr("chosen", { l: w.ms.map(function (x) { return MON[x]; }).join(", ") }) : tr("noneYet"));
      for (m = 0; m < 12; m++) {
        var hg = grp(g); el("rect", { x: F.X(m) - colW / 2, y: F.y0 - 10, width: colW, height: F.y1 - F.y0 + 66, fill: "transparent" }, hg);
        mkTap(hg, "mo:" + m, MON[m], (function (mm) { return A(function () { toggleMonth(mm); }); })(m), false);
      }
    }

    if (k === "spread") {
      if (closed || help) [0, 1].forEach(function (cc) { guideLine(g, F, cc); });
      [0, 1].forEach(function (cc) { series(g, F, cc, {}); });
      infoPill(g, bw, infoY, (closed || help) ? tr("guideNote2") : tr("noteSpread"));
    }

    if (k === "table") {
      var tm = r.rd[id], tv = DAYS[3][tm];
      band(under, F, colW, tm, tm, BAND);
      series(g, F, 3, { mk: false });
      if (closed) DAYS[3].forEach(function (v, mm) { marker(g, "diamond", F.X(mm), F.Y(v), 15, C.brand); });
      else if (help) { marker(g, "diamond", F.X(tm), F.Y(tv), 17, C.brand); el("circle", { cx: F.X(tm), cy: F.Y(tv), r: 31, fill: "none", stroke: C.ink, "stroke-width": 4 }, g); }
      var lx = F.X(tm), ly = F.Y(w.lv);
      el("line", { x1: lx, x2: lx, y1: F.y1, y2: ly, stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "10 8" }, g);
      el("line", { x1: F.x0, x2: lx, y1: ly, y2: ly, stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "14 10" }, g);
      el("circle", { cx: lx, cy: ly, r: 14, fill: "#fff", stroke: C.purple, "stroke-width": 6 }, g);
      /* the table cells being filled */
      var cx0 = 40 + 300 + 20;
      ["actA", "actB"].forEach(function (sid, ii) {
        var mm = r.rd[sid], done = w.tbl[mm] != null, cur = sid === id && !closed, label = MON[mm] + " = " + (done ? w.tbl[mm] : cur ? w.lv : "?");
        var cxx = cx0 + ii * 212;
        el("rect", { x: cxx, y: chipY, width: 200, height: 64, rx: 20, fill: done ? C.goodPale : "#fff", stroke: done ? C.good : cur ? C.purple : C.hair, "stroke-width": cur || done ? 4 : 3 }, g);
        txt(g, label, cxx + 100, chipY + 32 + T.label * 0.35, { size: "label", anchor: "middle", fill: done ? C.goodDark : C.ink, maxw: 176, sizes: ["label", "micro"] });
      });
      cityChips(g, bw, chipY, cityList(r, id), w, bw - 80 - 300);   /* one legend chip, 300 wide */
      stepper(g, "lv", bw - 40 - 358, 40, 130, w.lv, 0, 30, 1, setLevel, { disabled: disabled });
    }

    if (k === "plot") {
      var ch = (F.y1 - F.y0) / 30;
      series(g, F, 0, { op: 0.55, wd: 6 });
      var ks = Object.keys(w.pts).map(Number).sort(function (a, b) { return a - b; });
      var pgp = grp(g, { "pointer-events": "none" });
      polyline(pgp, ks.map(function (kk) { return [F.X(kk), F.Y(w.pts[kk])]; }), C.purple, 8);
      ks.forEach(function (kk) {
        var bad = w.bad.indexOf(kk) >= 0;
        marker(pgp, "triangle", F.X(kk), F.Y(w.pts[kk]), 17, C.purple, bad ? C.coral : "#fff", { "stroke-width": bad ? 6 : 3 });
        if (kk === w.act) {
          el("circle", { cx: F.X(kk), cy: F.Y(w.pts[kk]), r: 31, fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "10 7" }, pgp);
          var tgx = F.X(kk) + 36, tw2 = 64; if (tgx + tw2 > bw - 40) tgx = F.X(kk) - 36 - tw2;
          el("rect", { x: tgx, y: F.Y(w.pts[kk]) - 20, width: tw2, height: 40, rx: 14, fill: "#fff", stroke: C.purple, "stroke-width": 3 }, pgp);
          txt(pgp, fm(w.pts[kk]), tgx + tw2 / 2, F.Y(w.pts[kk]) + T.tick * 0.35, { size: "tick", anchor: "middle", fill: C.ink });
        }
      });
      /* the table row, one number above each month column */
      var nx = help ? nextPlot(w) : -1;
      el("rect", { x: 40, y: infoY, width: bw - 80, height: 44, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
      txt(g, tr("tableW"), 58, infoY + 22 + T.tick * 0.35, { size: "tick", fill: C.inkSoft, maxw: 76, sizes: ["tick"] });
      for (m = 0; m < 12; m++) {
        var isBad = w.bad.indexOf(m) >= 0, isIn = w.pts[m] != null && !isBad;
        if (m === nx) el("rect", { x: F.X(m) - colW / 2 + 4, y: infoY + 4, width: colW - 8, height: 36, rx: 14, fill: BAND }, g);
        txt(g, fm(DAYS[2][m]), F.X(m), infoY + 22 + T.label * 0.35, { size: "label", anchor: "middle", fill: isBad ? C.coralDark : isIn ? C.goodDark : C.ink, maxw: colW - 8, sizes: ["label", "micro", "tick"] });
      }
      if (nx >= 0) band(under, F, colW, nx, nx, BAND);
      /* the controls */
      cityChips(g, bw, chipY, cityList(r, id), w, rightW);
      var bx = bw - 40 - 210;
      bbtn(g, "undo", "undo", bx, chipY, 210, 64, tr("undo"), undoPlot, { kind: "ghost", size: "label", disabled: disabled || !w.hist.length });
      bbtn(g, "up", "up", bx - 12 - 104, chipY, 104, 64, "▲", function () { nudgeDot(1); }, { kind: "ghost", size: "label", disabled: disabled || w.act < 0 });
      bbtn(g, "down", "down", bx - 24 - 208, chipY, 104, 64, "▼", function () { nudgeDot(-1); }, { kind: "ghost", size: "label", disabled: disabled || w.act < 0 });
      if (!closed) for (m = 0; m < 12; m++) for (var vv = 0; vv <= 30; vv++) {
        var cg = grp(g); el("rect", { x: F.X(m) - colW / 2, y: F.Y(vv) - ch / 2, width: colW, height: ch, fill: "transparent" }, cg);
        mkTap(cg, "pl:" + m + ":" + vv, MON[m] + " " + vv, (function (mm, v2) { return A(function () { plotAt(mm, v2); }); })(m, vv), false);
        cg.setAttribute("tabindex", "-1");
      }
    }

    if (k === "infer") {
      if (help) {
        if (id === "pickA") { band(under, F, colW, 0, 8, BAND); el("line", { x1: F.x0, x2: F.x1, y1: F.Y(claimN()), y2: F.Y(claimN()), stroke: C.ink, "stroke-width": 4, "stroke-dasharray": "14 10" }, g); }
        if (id === "pickC") { band(under, F, colW, 6, 6, BAND); band(under, F, colW, 10, 10, BAND); }
      }
      series(g, F, 2, {});
    }

    if (k !== "table" && k !== "plot") cityChips(g, bw, chipY, cityList(r, id), w, rightW);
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "rain_map_compare" });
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
