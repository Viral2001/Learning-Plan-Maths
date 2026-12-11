// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch12_viral_newtools/class8_ch12_data_project_workspace.html ("Data Project Workspace", M3.S24.T24.C207.2D1; the HTML's own id was class8_ch12_data_project_workspace).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S24.T24.C207.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Data Project Workspace board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Data Project Workspace"></svg>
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

/* Data Project Workspace · M3.S24.T24.C207.2D1 · CBSE Class 8 NCERT Ganita Prakash Part II ch 5 "Tales by Dots and Lines" (plan chapter 12).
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
var TOOL_ID = "M3.S24.T24.C207.2D1", DONE_ID = TOOL_ID + ".DONE";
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
  var x1 = 1560, pitch = Math.min(66, Math.floor((x1 - (L.bubble.x + L.bubble.w) - 24) / SESSION)), nav = grp(g, { "data-nav": "1" });   /* the dots share the strip right of the message pill: the pitch shrinks with the round count so the first dot never reaches the pill (6 rounds: 55) */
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


/* ---------------------------------------------------------------- Data Project Workspace - words (en / hi / gu)
   Textbook: NCERT Ganita Prakash Grade 8 Part II ch 5 "Tales by Dots and Lines", the individual and group projects (Figure it Out 12-13).
   The textbook prints no data for these projects, so every number a child enters or sees here is SAMPLE data and is labelled SAMPLE on screen
   (the three day strips are the textbook's own three example strips A, B, C, used as the sample days). Every mean, median, average and total is
   recomputed in code from the entries. */
Object.assign(STR, {
  title: ["Data Project Workspace", "डेटा प्रोजेक्ट वर्कस्पेस", "ડેટા પ્રોજેક્ટ વર્કસ્પેસ"],
  blurb: ["Pick a project, enter data, and find the mean and median.", "प्रोजेक्ट चुनो, आँकड़े भरो और माध्य व माध्यक निकालो।", "પ્રોજેક્ટ પસંદ કરો, માહિતી ભરો અને સરેરાશ-મધ્યસ્થ શોધો."],
  finishTitle: ["Say only what the data shows", "वही कहो जो आँकड़े दिखाते हैं", "માત્ર એટલું કહો જે માહિતી બતાવે છે"],
  /* ---- small words used on the boards */
  sample: ["SAMPLE data", "नमूना आँकड़े", "નમૂનાની માહિતી"], sampleDays: ["SAMPLE days", "नमूना दिन", "નમૂનાના દિવસો"], sampleSch: ["SAMPLE schools", "नमूना स्कूल", "નમૂનાની શાળાઓ"],
  h: ["{n} h", "{n} घंटे", "{n} કલાક"], min: ["{n} min", "{n} मिनट", "{n} મિનિટ"], age: ["{n} yrs", "{n} वर्ष", "{n} વર્ષ"],
  gCh: ["Children", "बच्चे", "બાળકો"], gAd: ["Adults", "वयस्क", "પુખ્તો"], gEl: ["Elderly", "बुज़ुर्ग", "વડીલો"],
  gChl: ["children", "बच्चे", "બાળકો"], gAdl: ["adults", "वयस्क", "પુખ્તો"], gEll: ["elderly people", "बुज़ुर्ग", "વડીલો"],
  meanV: ["Mean {v}", "माध्य {v}", "સરેરાશ {v}"], medV: ["Median {v}", "माध्यक {v}", "મધ્યસ્થ {v}"],
  meanMove: ["Mean {a} → {b}", "माध्य {a} → {b}", "સરેરાશ {a} → {b}"], medMove: ["Median {a} → {b}", "माध्यक {a} → {b}", "મધ્યસ્થ {a} → {b}"],
  axisSleep: ["Sleep per night, in hours", "रोज़ रात की नींद, घंटों में", "રોજ રાતની ઊંઘ, કલાકમાં"],
  rule: ["Children: under 15 · Adults: 15 to 59 · Elderly: 60 and over", "बच्चे: 15 से कम · वयस्क: 15 से 59 · बुज़ुर्ग: 60 और ऊपर", "બાળકો: 15 થી નાના · પુખ્તો: 15 થી 59 · વડીલો: 60 અને ઉપર"],
  hoursOf: ["{p} sleep (hours)", "{p} की नींद (घंटे)", "{p} ની ઊંઘ (કલાક)"], pickPerson: ["Tap a person", "व्यक्ति पर टैप करो", "વ્યક્તિ પર ટેપ કરો"],
  groupedN: ["Grouped: {a} of {b}", "समूह में: {b} में से {a}", "જૂથમાં: {b} માંથી {a}"],
  rowsCap: ["{g}: 1 box = 30 min of sleep", "{g}: 1 डिब्बा = 30 मिनट की नींद", "{g}: 1 ખાનું = 30 મિનિટની ઊંઘ"],
  stripCap: ["1 box = 30 minutes, midnight to midnight", "1 डिब्बा = 30 मिनट, आधी रात से आधी रात तक", "1 ખાનું = 30 મિનિટ, મધ્યરાત્રિથી મધ્યરાત્રિ"],
  dayN: ["Day {d}", "दिन {d}", "દિવસ {d}"], schN: ["School {s}", "स्कूल {s}", "શાળા {s}"],
  aS: ["Sleeping", "सोना", "ઊંઘ"], aP: ["Self care", "खुद की देखभाल", "પોતાની સંભાળ"], aF: ["Friends & fun", "दोस्त और शौक", "મિત્રો અને શોખ"],
  aE: ["Eating", "खाना", "જમવું"], aC: ["School & study", "स्कूल और पढ़ाई", "શાળા અને અભ્યાસ"], aT: ["Travelling", "यात्रा", "મુસાફરી"],
  avgDay: ["Average day · 1 box = 30 min", "औसत दिन · 1 डिब्बा = 30 मिनट", "સરેરાશ દિવસ · 1 ખાનું = 30 મિનિટ"],
  avgN: ["avg {v}", "औसत {v}", "સરેરાશ {v}"], boxesTot: ["Boxes: {t} of 48", "डिब्बे: 48 में से {t}", "ખાનાં: 48 માંથી {t}"],
  hSch: ["School", "स्कूल", "શાળા"], hStart: ["Starts", "शुरू", "શરૂ"], hEnd: ["Ends", "समाप्त", "પૂરું"], hDay: ["Day", "दिन", "દિવસ"], hBreak: ["Breaks", "अवकाश", "વિરામ"], hClass: ["Classes", "कक्षाएँ", "વર્ગો"],
  endsOf: ["School {s} ends", "स्कूल {s} समाप्त", "શાળા {s} પૂરું"],
  facts: ["12 people · 1 group · 1 week", "12 लोग · 1 समूह · 1 सप्ताह", "12 લોકો · 1 જૂથ · 1 અઠવાડિયું"],
  meansLine: ["Means: children {a} · adults {b} · elderly {c}", "माध्य: बच्चे {a} · वयस्क {b} · बुज़ुर्ग {c}", "સરેરાશ: બાળકો {a} · પુખ્તો {b} · વડીલો {c}"],
  stmtN: ["Statement {n}", "कथन {n}", "કથન {n}"],
  sPick: ["Choose your answer, then press Check.", "अपना उत्तर चुनो, फिर जाँचें दबाओ।", "તમારો જવાબ પસંદ કરો, પછી તપાસો દબાવો."],
  nowH: ["{p} = {v} h", "{p} = {v} घंटे", "{p} = {v} કલાક"], nowG: ["{p} → {g}", "{p} → {g}", "{p} → {g}"], nowU: ["{p} has no group", "{p} का कोई समूह नहीं", "{p} નું કોઈ જૂથ નથી"],
  nowB: ["{n}: {v} boxes", "{n}: {v} डिब्बे", "{n}: {v} ખાનાં"], nowS: ["School A: {a} to {b} = {d} hours", "स्कूल A: {a} से {b} = {d} घंटे", "શાળા A: {a} થી {b} = {d} કલાક"],
  /* ---- project cards and options */
  pj1: ["Family sleep", "परिवार की नींद", "પરિવારની ઊંઘ"], pj2: ["Daily activities", "रोज़ की गतिविधियाँ", "રોજની પ્રવૃત્તિઓ"], pj3: ["School timings", "स्कूल का समय", "શાળાનો સમય"],
  pj1d: ["Record sleep hours for a week. Compare children, adults and elderly.", "एक हफ़्ते की नींद के घंटे दर्ज करो। बच्चों, वयस्कों, बुज़ुर्गों की तुलना करो।", "એક અઠવાડિયાની ઊંઘના કલાક નોંધો. બાળકો, પુખ્તો, વડીલોની સરખામણી કરો."],
  pj2d: ["Make strips of your day. Compare days and find an average day.", "अपने दिन की पट्टियाँ बनाओ। दिनों की तुलना करो, औसत दिन निकालो।", "તમારા દિવસની પટ્ટીઓ બનાવો. દિવસોની સરખામણી કરો, સરેરાશ દિવસ શોધો."],
  pj3d: ["Find when schools start, end and break. Compare schools.", "स्कूल कब शुरू, खत्म और अवकाश होते हैं, पता करो। स्कूलों की तुलना करो।", "શાળા ક્યારે શરૂ, પૂરી અને વિરામ થાય છે તે શોધો. શાળાઓની સરખામણી કરો."],
  oMeanOnly: ["Only the mean fell", "सिर्फ़ माध्य घटा", "ફક્ત સરેરાશ ઘટી"], oBothFell: ["Both fell", "दोनों घटे", "બંને ઘટ્યા"], oMedOnly: ["Only the median fell", "सिर्फ़ माध्यक घटा", "ફક્ત મધ્યસ્થ ઘટ્યું"],
  oMore: ["Ask more families", "और परिवारों से पूछो", "વધુ પરિવારોને પૂછો"], oSkip: ["Skip short sleepers", "कम सोने वालों को छोड़ो", "ઓછું ઊંઘનારને છોડો"], oEdit: ["Change the numbers", "संख्याएँ बदल दो", "સંખ્યાઓ બદલી નાખો"],
  cS1: ["In this sample, {a} sleep more than {b}, on average.", "इस नमूने में औसतन {a} {b} से ज़्यादा सोते हैं।", "આ નમૂનામાં સરેરાશ {a} {b} કરતાં વધુ ઊંઘે છે."],
  cS2: ["Every child in India sleeps 9 hours or more.", "भारत का हर बच्चा 9 घंटे या उससे ज़्यादा सोता है।", "ભારતનું દરેક બાળક 9 કે તેથી વધુ કલાક ઊંઘે છે."],
  cS3: ["Sleeping longer makes people healthier.", "ज़्यादा सोने से लोग ज़्यादा स्वस्थ होते हैं।", "વધુ ઊંઘવાથી લોકો વધુ સ્વસ્થ બને છે."],
  /* ---- 1. choose a project, then enter the data */
  choose_pickP_task: ["Your class wants to compare how long children, adults and elderly people sleep. Which project fits?", "तुम्हारी कक्षा जानना चाहती है कि बच्चे, वयस्क और बुज़ुर्ग कितनी देर सोते हैं। कौन-सा प्रोजेक्ट ठीक रहेगा?", "તમારો વર્ગ જાણવા માંગે છે કે બાળકો, પુખ્તો અને વડીલો કેટલું ઊંઘે છે. કયો પ્રોજેક્ટ યોગ્ય રહેશે?"],
  choose_pickP_r: ["Yes! It compares the sleep of different age groups.", "सही! यह अलग-अलग आयु-समूहों की नींद की तुलना करता है।", "સાચું! તે જુદા જુદા ઉંમર-જૂથોની ઊંઘની સરખામણી કરે છે."],
  choose_pickP_m: ["Not that one. Which project is about different ages?", "यह नहीं। कौन-सा प्रोजेक्ट अलग-अलग आयु का है?", "આ નહીં. કયો પ્રોજેક્ટ જુદી જુદી ઉંમરનો છે?"],
  choose_pickP_a: ["Family sleep: it compares children, adults and elderly.", "परिवार की नींद: इसमें बच्चे, वयस्क और बुज़ुर्ग की तुलना है।", "પરિવારની ઊંઘ: તેમાં બાળકો, પુખ્તો અને વડીલોની સરખામણી છે."],
  choose_pickP_h1: ["Read what each project collects.", "हर प्रोजेक्ट में क्या इकट्ठा होता है, पढ़ो।", "દરેક પ્રોજેક્ટમાં શું એકઠું થાય છે તે વાંચો."],
  choose_pickP_h2: ["Which one records hours of sleep for different ages?", "कौन-सा अलग-अलग आयु की नींद के घंटे दर्ज करता है?", "કયો જુદી જુદી ઉંમરની ઊંઘના કલાક નોંધે છે?"],
  choose_pickP_h3: ["Look for the words children, adults and elderly.", "बच्चे, वयस्क और बुज़ुर्ग शब्द ढूँढो।", "બાળકો, પુખ્તો અને વડીલો શબ્દો શોધો."],
  choose_pickP_h4: ["The answer is the first project: Family sleep.", "उत्तर पहला प्रोजेक्ट है: परिवार की नींद।", "જવાબ પહેલો પ્રોજેક્ટ છે: પરિવારની ઊંઘ."],
  choose_act_task: ["The notebook says {u} slept {a} h and {v} slept {b} h. Correct both entries.", "नोटबुक में {u} की नींद {a} घंटे और {v} की नींद {b} घंटे लिखी है। दोनों प्रविष्टियाँ सही करो।", "નોટબુકમાં {u} ની ઊંઘ {a} કલાક અને {v} ની ઊંઘ {b} કલાક લખી છે. બંને નોંધ સુધારો."],
  choose_act_say: ["Tap a person, then use − and + to change the hours.", "किसी व्यक्ति पर टैप करो, फिर − और + से घंटे बदलो।", "કોઈ વ્યક્તિ પર ટેપ કરો, પછી − અને + થી કલાક બદલો."],
  choose_act_r: ["Both entries match the notebook now.", "दोनों प्रविष्टियाँ अब नोटबुक से मिलती हैं।", "બંને નોંધ હવે નોટબુક સાથે મળે છે."],
  choose_act_m1: ["{p} does not match the notebook yet.", "{p} अभी नोटबुक से नहीं मिलता।", "{p} હજી નોટબુક સાથે મળતું નથી."],
  choose_act_m2: ["Only {x} are wrong. Undo the other changes.", "सिर्फ़ {x} गलत हैं। बाकी बदलाव वापस करो।", "ફક્ત {x} ખોટા છે. બાકીના ફેરફાર પાછા લો."],
  choose_act_a: ["The notebook says {u} = {a} h and {v} = {b} h.", "नोटबुक में {u} = {a} घंटे और {v} = {b} घंटे है।", "નોટબુકમાં {u} = {a} કલાક અને {v} = {b} કલાક છે."],
  choose_act_h1: ["Compare the notebook line with the table.", "नोटबुक की पंक्ति को सारणी से मिलाओ।", "નોટબુકની લીટીને કોષ્ટક સાથે મેળવો."],
  choose_act_h2: ["Tap a person chip, then change it with − and +.", "व्यक्ति के चिप पर टैप करो, फिर − और + से बदलो।", "વ્યક્તિની ચિપ પર ટેપ કરો, પછી − અને + થી બદલો."],
  choose_act_h3: ["These entries are wrong: {p}.", "ये प्रविष्टियाँ गलत हैं: {p}।", "આ નોંધ ખોટી છે: {p}."],
  choose_act_h3ok: ["Both match the notebook. Press Check.", "दोनों नोटबुक से मिलती हैं। जाँचें दबाओ।", "બંને નોટબુક સાથે મળે છે. તપાસો દબાવો."],
  choose_act_h4: ["Set {u} to {a} h and {v} to {b} h.", "{u} को {a} घंटे और {v} को {b} घंटे करो।", "{u} ને {a} કલાક અને {v} ને {b} કલાક કરો."],
  /* ---- 2. group the people */
  group_act_task: ["Group the people by age. Pick a group, then tap each person.", "लोगों को आयु के अनुसार समूहों में बाँटो। एक समूह चुनो, फिर हर व्यक्ति पर टैप करो।", "લોકોને ઉંમર પ્રમાણે જૂથમાં વહેંચો. એક જૂથ પસંદ કરો, પછી દરેક વ્યક્તિ પર ટેપ કરો."],
  group_act_say: ["Use the rule line: under 15, 15 to 59, 60 and over.", "नियम देखो: 15 से कम, 15 से 59, 60 और ऊपर।", "નિયમ જુઓ: 15 થી નાના, 15 થી 59, 60 અને ઉપર."],
  group_act_r: ["All {n} people are in the right group.", "सभी {n} लोग सही समूह में हैं।", "બધા {n} લોકો સાચા જૂથમાં છે."],
  group_act_m1: ["{n} people have no group yet.", "{n} लोगों का अभी कोई समूह नहीं है।", "{n} લોકોનું હજી કોઈ જૂથ નથી."],
  group_act_m2: ["{p} is in the wrong group. Check its age.", "{p} गलत समूह में है। उसकी आयु देखो।", "{p} ખોટા જૂથમાં છે. તેની ઉંમર જુઓ."],
  group_act_a: ["Under 15: children. 15 to 59: adults. 60+: elderly.", "15 से कम: बच्चे। 15 से 59: वयस्क। 60+: बुज़ुर्ग।", "15 થી નાના: બાળકો. 15 થી 59: પુખ્તો. 60+: વડીલો."],
  group_act_h1: ["Each person has an age. Use the rule line.", "हर व्यक्ति की आयु लिखी है। नियम देखो।", "દરેક વ્યક્તિની ઉંમર લખી છે. નિયમ જુઓ."],
  group_act_h2: ["Pick Children, then tap everyone under 15.", "बच्चे चुनो, फिर 15 से कम आयु वालों पर टैप करो।", "બાળકો પસંદ કરો, પછી 15 થી નાની ઉંમરવાળા પર ટેપ કરો."],
  group_act_h3: ["Children: {a}. Elderly: {c}.", "बच्चे: {a}। बुज़ुर्ग: {c}।", "બાળકો: {a}. વડીલો: {c}."],
  group_act_h4: ["Adults: {b}. Tap them with the Adults group.", "वयस्क: {b}। उन पर वयस्क समूह से टैप करो।", "પુખ્તો: {b}. તેમના પર પુખ્તો જૂથથી ટેપ કરો."],
  /* ---- 3. mean and median of one group */
  stats_pickM_task: ["What is the mean sleep of these four children, in hours?", "इन चारों बच्चों की नींद का माध्य कितने घंटे है?", "આ ચારેય બાળકોની ઊંઘની સરેરાશ કેટલા કલાક છે?"],
  stats_pickM_r: ["Yes! {s} ÷ {n} = {m} hours.", "सही! {s} ÷ {n} = {m} घंटे।", "સાચું! {s} ÷ {n} = {m} કલાક."],
  stats_pickM_m: ["Not yet. Add all four values, then divide by 4.", "अभी नहीं। चारों मान जोड़ो, फिर 4 से भाग दो।", "હજી નહીં. ચારેય મૂલ્ય ઉમેરો, પછી 4 વડે ભાગો."],
  stats_pickM_a: ["Mean = {s} ÷ {n} = {m} hours.", "माध्य = {s} ÷ {n} = {m} घंटे।", "સરેરાશ = {s} ÷ {n} = {m} કલાક."],
  stats_pickM_h1: ["The mean is the total shared out equally.", "माध्य वह है जो कुल को बराबर बाँटने पर मिलता है।", "સરેરાશ એટલે કુલને સરખે ભાગે વહેંચતાં મળે તે."],
  stats_pickM_h2: ["Add the four sleep times, then divide by 4.", "चारों नींद के समय जोड़ो, फिर 4 से भाग दो।", "ચારેય ઊંઘના સમય ઉમેરો, પછી 4 વડે ભાગો."],
  stats_pickM_h3: ["{l} = {s}. Now divide by {n}.", "{l} = {s}। अब {n} से भाग दो।", "{l} = {s}. હવે {n} વડે ભાગો."],
  stats_pickM_h4: ["{s} ÷ {n} = {m}.", "{s} ÷ {n} = {m}।", "{s} ÷ {n} = {m}."],
  stats_pickD_task: ["Now the median: the middle value when the sleep times are in order.", "अब माध्यक: नींद के समय क्रम में रखने पर बीच का मान।", "હવે મધ્યસ્થ: ઊંઘના સમય ક્રમમાં ગોઠવતાં વચ્ચેનું મૂલ્ય."],
  stats_pickD_r: ["Yes! The middle two are {a} and {b}: mean {md}.", "सही! बीच के दो मान {a} और {b} हैं: माध्य {md}।", "સાચું! વચ્ચેના બે મૂલ્ય {a} અને {b} છે: સરેરાશ {md}."],
  stats_pickD_m: ["Not yet. Four values have two in the middle.", "अभी नहीं। चार मानों में बीच के दो होते हैं।", "હજી નહીં. ચાર મૂલ્યોમાં વચ્ચેનાં બે હોય છે."],
  stats_pickD_a: ["Median = ({a} + {b}) ÷ 2 = {md} hours.", "माध्यक = ({a} + {b}) ÷ 2 = {md} घंटे।", "મધ્યસ્થ = ({a} + {b}) ÷ 2 = {md} કલાક."],
  stats_pickD_h1: ["The strips are in order, shortest to longest.", "पट्टियाँ क्रम में हैं, सबसे छोटी से सबसे लंबी।", "પટ્ટીઓ ક્રમમાં છે, સૌથી ટૂંકીથી સૌથી લાંબી."],
  stats_pickD_h2: ["With four values, the median uses the middle two.", "चार मानों में माध्यक बीच के दो मानों से बनता है।", "ચાર મૂલ્યોમાં મધ્યસ્થ વચ્ચેનાં બે મૂલ્યથી બને છે."],
  stats_pickD_h3: ["The middle two are {a} and {b}.", "बीच के दो मान {a} और {b} हैं।", "વચ્ચેનાં બે મૂલ્ય {a} અને {b} છે."],
  stats_pickD_h4: ["({a} + {b}) ÷ 2 = {md}.", "({a} + {b}) ÷ 2 = {md}।", "({a} + {b}) ÷ 2 = {md}."],
  /* ---- 4. revise one entry and watch the mean and the median */
  revise_act_task: ["Change {p} from {a} h to {b} h. Watch the mean and the median.", "{p} को {a} घंटे से {b} घंटे करो। माध्य और माध्यक देखो।", "{p} ને {a} કલાકથી {b} કલાક કરો. સરેરાશ અને મધ્યસ્થ જુઓ."],
  revise_act_say: ["Tap {p}, then press − to lower its hours.", "{p} पर टैप करो, फिर − दबाकर घंटे घटाओ।", "{p} પર ટેપ કરો, પછી − દબાવી કલાક ઘટાડો."],
  revise_act_r: ["{p} is {b} h. Mean {a1} → {b1}; median {a2} → {b2}.", "{p} अब {b} घंटे है। माध्य {a1} → {b1}; माध्यक {a2} → {b2}।", "{p} હવે {b} કલાક છે. સરેરાશ {a1} → {b1}; મધ્યસ્થ {a2} → {b2}."],
  revise_act_m1: ["{p} must be {b} h. It is {v} h now.", "{p} {b} घंटे होना चाहिए। अभी {v} घंटे है।", "{p} {b} કલાક હોવું જોઈએ. હવે {v} કલાક છે."],
  revise_act_m2: ["Only {p} should change. Undo the others.", "सिर्फ़ {p} बदलना है। बाकी वापस करो।", "ફક્ત {p} બદલવાનું છે. બાકીના પાછા લો."],
  revise_act_a: ["{p} goes to {b} h: press − {k} times.", "{p} को {b} घंटे करो: − को {k} बार दबाओ।", "{p} ને {b} કલાક કરો: − ને {k} વાર દબાવો."],
  revise_act_h1: ["The mean and the median both come from the entries.", "माध्य और माध्यक दोनों प्रविष्टियों से बनते हैं।", "સરેરાશ અને મધ્યસ્થ બંને નોંધોમાંથી બને છે."],
  revise_act_h2: ["Tap {p}: it is the lowest adult.", "{p} पर टैप करो: वह सबसे कम सोने वाला वयस्क है।", "{p} પર ટેપ કરો: તે સૌથી ઓછું ઊંઘતો પુખ્ત છે."],
  revise_act_h3: ["From {a} to {b} is {k} presses of −.", "{a} से {b} तक − के {k} दबाव हैं।", "{a} થી {b} સુધી − ના {k} દબાવ છે."],
  revise_act_h4: ["Tap {p}, press − {k} times, then Check.", "{p} पर टैप करो, − को {k} बार दबाओ, फिर जाँचें।", "{p} પર ટેપ કરો, − ને {k} વાર દબાવો, પછી તપાસો."],
  revise_pickW_task: ["{p} went down to {b} h. What happened to the mean and the median?", "{p} घटकर {b} घंटे हो गया। माध्य और माध्यक का क्या हुआ?", "{p} ઘટીને {b} કલાક થયું. સરેરાશ અને મધ્યસ્થનું શું થયું?"],
  revise_pickW_r: ["Yes! The median is the middle value: it stayed {m}.", "सही! माध्यक बीच का मान है: वह {m} ही रहा।", "સાચું! મધ્યસ્થ વચ્ચેનું મૂલ્ય છે: તે {m} જ રહ્યું."],
  revise_pickW_m: ["Not yet. Compare the old and new values on the chips.", "अभी नहीं। चिप्स पर पुराने और नए मान मिलाओ।", "હજી નહીં. ચિપ્સ પર જૂનાં અને નવાં મૂલ્ય સરખાવો."],
  revise_pickW_a: ["The mean fell {a1} → {b1}; the median stayed {m}.", "माध्य {a1} → {b1} घटा; माध्यक {m} ही रहा।", "સરેરાશ {a1} → {b1} ઘટી; મધ્યસ્થ {m} જ રહ્યું."],
  revise_pickW_h1: ["Compare the mean and median before and after.", "पहले और बाद के माध्य और माध्यक की तुलना करो।", "પહેલાં અને પછીની સરેરાશ અને મધ્યસ્થની સરખામણી કરો."],
  revise_pickW_h2: ["Is the middle value of the ordered list different?", "क्या क्रम में रखी सूची का बीच का मान बदला?", "શું ક્રમમાં ગોઠવેલી યાદીનું વચ્ચેનું મૂલ્ય બદલાયું?"],
  revise_pickW_h3: ["In order: {l}. The middle is still {m}.", "क्रम में: {l}। बीच का मान अब भी {m} है।", "ક્રમમાં: {l}. વચ્ચેનું મૂલ્ય હજી {m} છે."],
  revise_pickW_h4: ["Only the mean fell: {a1} → {b1}.", "सिर्फ़ माध्य घटा: {a1} → {b1}।", "ફક્ત સરેરાશ ઘટી: {a1} → {b1}."],
  /* ---- 5. the daily-activity project: average per activity, then the average day */
  avg_pickP_task: ["Over the three days, about how many hours a day go to {n}? One box is half an hour.", "तीन दिनों में औसतन रोज़ कितने घंटे {n} में जाते हैं? एक डिब्बा आधा घंटा है।", "ત્રણ દિવસમાં સરેરાશ રોજ કેટલા કલાક {n} માં જાય છે? એક ખાનું અડધો કલાક છે."],
  avg_pickP_r: ["Yes! {t} ÷ 3 = {x} boxes, so {h} hours a day.", "सही! {t} ÷ 3 = {x} डिब्बे, यानी रोज़ {h} घंटे।", "સાચું! {t} ÷ 3 = {x} ખાનાં, એટલે રોજ {h} કલાક."],
  avg_pickP_m: ["Not yet. Count the boxes, add, divide by 3, halve.", "अभी नहीं। डिब्बे गिनो, जोड़ो, 3 से भाग दो, आधा करो।", "હજી નહીં. ખાનાં ગણો, ઉમેરો, 3 વડે ભાગો, અડધું કરો."],
  avg_pickP_a: ["{t} boxes ÷ 3 days = {x} boxes = {h} hours a day.", "{t} डिब्बे ÷ 3 दिन = {x} डिब्बे = रोज़ {h} घंटे।", "{t} ખાનાં ÷ 3 દિવસ = {x} ખાનાં = રોજ {h} કલાક."],
  avg_pickP_h1: ["Count the boxes of this colour on each strip.", "हर पट्टी में इस रंग के डिब्बे गिनो।", "દરેક પટ્ટીમાં આ રંગનાં ખાનાં ગણો."],
  avg_pickP_h2: ["Add the three counts, divide by 3, then halve.", "तीनों गिनतियाँ जोड़ो, 3 से भाग दो, फिर आधा करो।", "ત્રણેય ગણતરી ઉમેરો, 3 વડે ભાગો, પછી અડધું કરો."],
  avg_pickP_h3: ["Day A: {a} boxes. Day B: {b}. Day C: {c}.", "दिन A: {a} डिब्बे। दिन B: {b}। दिन C: {c}।", "દિવસ A: {a} ખાનાં. દિવસ B: {b}. દિવસ C: {c}."],
  avg_pickP_h4: ["{a} + {b} + {c} = {t}; {t} ÷ 3 = {x}; ÷ 2 = {h}.", "{a} + {b} + {c} = {t}; {t} ÷ 3 = {x}; ÷ 2 = {h}।", "{a} + {b} + {c} = {t}; {t} ÷ 3 = {x}; ÷ 2 = {h}."],
  avg_act_task: ["Build the average day: give each activity its average boxes. The total must be 48.", "औसत दिन बनाओ: हर गतिविधि को उसके औसत डिब्बे दो। कुल 48 होना चाहिए।", "સરેરાશ દિવસ બનાવો: દરેક પ્રવૃત્તિને તેનાં સરેરાશ ખાનાં આપો. કુલ 48 થવું જોઈએ."],
  avg_act_say: ["Round each average to whole boxes. Aim for 48.", "हर औसत को पूरे डिब्बों में बदलो। लक्ष्य 48।", "દરેક સરેરાશને પૂરાં ખાનામાં ફેરવો. લક્ષ્ય 48."],
  avg_act_r: ["The average day fills all 48 boxes.", "औसत दिन के सभी 48 डिब्बे भर गए।", "સરેરાશ દિવસનાં બધાં 48 ખાનાં ભરાઈ ગયાં."],
  avg_act_m1a: ["The boxes total {u}, not 48. Round one up.", "डिब्बे कुल {u} हैं, 48 नहीं। एक ऊपर करो।", "ખાનાં કુલ {u} છે, 48 નહીં. એક ઉપર કરો."],
  avg_act_m1b: ["The boxes total {u}, not 48. Round one down.", "डिब्बे कुल {u} हैं, 48 नहीं। एक नीचे करो।", "ખાનાં કુલ {u} છે, 48 નહીં. એક નીચે કરો."],
  avg_act_m2: ["{n} is far from its average. Use the nearest box.", "{n} अपने औसत से दूर है। सबसे पास का डिब्बा लो।", "{n} તેની સરેરાશથી દૂર છે. સૌથી નજીકનું ખાનું લો."],
  avg_act_a: ["Nearest boxes: S {S}, P {P}, F {F}, E {E}, C {C}, T {T}.", "सबसे पास के डिब्बे: S {S}, P {P}, F {F}, E {E}, C {C}, T {T}।", "સૌથી નજીકનાં ખાનાં: S {S}, P {P}, F {F}, E {E}, C {C}, T {T}."],
  avg_act_h1: ["Each activity shows its average in boxes (avg).", "हर गतिविधि का औसत डिब्बों में लिखा है (औसत)।", "દરેક પ્રવૃત્તિની સરેરાશ ખાનામાં લખી છે (સરેરાશ)."],
  avg_act_h2: ["Round to the nearest whole box: {x} is {y}.", "सबसे पास के पूरे डिब्बे तक: {x} यानी {y}।", "સૌથી નજીકના પૂરા ખાના સુધી: {x} એટલે {y}."],
  avg_act_h3: ["Sleeping is exactly {s} boxes and eating exactly {e}.", "सोना ठीक {s} डिब्बे और खाना ठीक {e} डिब्बे है।", "ઊંઘ બરાબર {s} ખાનાં અને જમવું બરાબર {e} ખાનાં છે."],
  avg_act_h4: ["Nearest boxes: S {S}, P {P}, F {F}, E {E}, C {C}, T {T}.", "सबसे पास के डिब्बे: S {S}, P {P}, F {F}, E {E}, C {C}, T {T}।", "સૌથી નજીકનાં ખાનાં: S {S}, P {P}, F {F}, E {E}, C {C}, T {T}."],
  /* ---- 6. the school-timings project */
  school_act_task: ["School A must run for exactly {t} hours. Change when it ends.", "स्कूल A ठीक {t} घंटे चलना चाहिए। उसके समाप्त होने का समय बदलो।", "શાળા A બરાબર {t} કલાક ચાલવી જોઈએ. તે પૂરી થવાનો સમય બદલો."],
  school_act_say: ["Press + or − to move the end time by 15 minutes.", "+ या − से समाप्ति का समय 15 मिनट बदलो।", "+ કે − થી પૂરું થવાનો સમય 15 મિનિટ બદલો."],
  school_act_r: ["Yes! {a} to {b} is {d} hours.", "सही! {a} से {b} तक {d} घंटे होते हैं।", "સાચું! {a} થી {b} સુધી {d} કલાક થાય છે."],
  school_act_m: ["That day is {d} hours. It must be {t}.", "यह दिन {d} घंटे का है। यह {t} होना चाहिए।", "આ દિવસ {d} કલાકનો છે. તે {t} હોવો જોઈએ."],
  school_act_a: ["End at {b}: from {a} that is exactly {t} hours.", "{b} पर समाप्त करो: {a} से ठीक {t} घंटे।", "{b} એ પૂરું કરો: {a} થી બરાબર {t} કલાક."],
  school_act_h1: ["The school day runs from the start to the end.", "स्कूल का दिन शुरू से समाप्ति तक चलता है।", "શાળાનો દિવસ શરૂઆતથી પૂરા થવા સુધી ચાલે છે."],
  school_act_h2: ["School A starts at {a}. Add {t} hours to it.", "स्कूल A {a} पर शुरू होता है। उसमें {t} घंटे जोड़ो।", "શાળા A {a} એ શરૂ થાય છે. તેમાં {t} કલાક ઉમેરો."],
  school_act_h3: ["{a} plus {t} hours is {b}.", "{a} में {t} घंटे जोड़ने पर {b} होता है।", "{a} માં {t} કલાક ઉમેરતાં {b} થાય છે."],
  school_act_h4: ["Press + until School A ends at {b}.", "+ दबाओ जब तक स्कूल A {b} पर समाप्त न हो।", "શાળા A {b} એ પૂરી થાય ત્યાં સુધી + દબાવો."],
  school_pickT_task: ["Which school now has the most time for classes? (day minus breaks)", "अब किस स्कूल में कक्षाओं के लिए सबसे ज़्यादा समय है? (दिन − अवकाश)", "હવે કઈ શાળામાં વર્ગો માટે સૌથી વધુ સમય છે? (દિવસ − વિરામ)"],
  school_pickT_r: ["Yes! School {s} has {c} hours of classes.", "सही! स्कूल {s} में {c} घंटे कक्षाएँ होती हैं।", "સાચું! શાળા {s} માં {c} કલાક વર્ગો હોય છે."],
  school_pickT_m: ["Not yet. Subtract the break from each day.", "अभी नहीं। हर दिन में से अवकाश घटाओ।", "હજી નહીં. દરેક દિવસમાંથી વિરામ બાદ કરો."],
  school_pickT_a: ["Classes: A {cA}, B {cB}, C {cC} hours.", "कक्षाएँ: A {cA}, B {cB}, C {cC} घंटे।", "વર્ગો: A {cA}, B {cB}, C {cC} કલાક."],
  school_pickT_h1: ["Classes = the day minus the breaks.", "कक्षाएँ = दिन − अवकाश।", "વર્ગો = દિવસ − વિરામ."],
  school_pickT_h2: ["Turn the breaks into hours: 45 min = 0.75 h.", "अवकाश को घंटों में बदलो: 45 मिनट = 0.75 घंटा।", "વિરામને કલાકમાં ફેરવો: 45 મિનિટ = 0.75 કલાક."],
  school_pickT_h3: ["School A: {dA} − {bA} = {cA} hours.", "स्कूल A: {dA} − {bA} = {cA} घंटे।", "શાળા A: {dA} − {bA} = {cA} કલાક."],
  school_pickT_h4: ["Classes: A {cA}, B {cB}, C {cC} hours.", "कक्षाएँ: A {cA}, B {cB}, C {cC} घंटे।", "વર્ગો: A {cA}, B {cB}, C {cC} કલાક."],
  /* ---- 7. compare the groups, then write a conclusion the data supports */
  conclude_pickP_task: ["Which group has the highest mean sleep?", "किस समूह की नींद का माध्य सबसे ज़्यादा है?", "કયા જૂથની ઊંઘની સરેરાશ સૌથી વધુ છે?"],
  conclude_pickP_r: ["Yes! {g} sleep most: mean {m} hours.", "सही! {g} सबसे ज़्यादा सोते हैं: माध्य {m} घंटे।", "સાચું! {g} સૌથી વધુ ઊંઘે છે: સરેરાશ {m} કલાક."],
  conclude_pickP_m: ["Not yet. Read the mean beside each row.", "अभी नहीं। हर पंक्ति के पास माध्य पढ़ो।", "હજી નહીં. દરેક હરોળ પાસે સરેરાશ વાંચો."],
  conclude_pickP_a: ["Means: children {a}, adults {b}, elderly {c} hours.", "माध्य: बच्चे {a}, वयस्क {b}, बुज़ुर्ग {c} घंटे।", "સરેરાશ: બાળકો {a}, પુખ્તો {b}, વડીલો {c} કલાક."],
  conclude_pickP_h1: ["Each row is one group. The triangle marks its mean.", "हर पंक्ति एक समूह है। त्रिभुज उसका माध्य बताता है।", "દરેક હરોળ એક જૂથ છે. ત્રિકોણ તેની સરેરાશ બતાવે છે."],
  conclude_pickP_h2: ["The mean is also written at the right of each row.", "माध्य हर पंक्ति के दाईं ओर भी लिखा है।", "સરેરાશ દરેક હરોળની જમણી બાજુ પણ લખી છે."],
  conclude_pickP_h3: ["Compare the three means: {a}, {b} and {c}.", "तीनों माध्य मिलाओ: {a}, {b} और {c}।", "ત્રણેય સરેરાશ સરખાવો: {a}, {b} અને {c}."],
  conclude_pickP_h4: ["The biggest mean is {m}: that is {g}.", "सबसे बड़ा माध्य {m} है: यह {g} का है।", "સૌથી મોટી સરેરાશ {m} છે: તે {g} ની છે."],
  conclude_pickC_task: ["Which statement does this data support?", "यह आँकड़े किस कथन का समर्थन करते हैं?", "આ માહિતી કયા કથનને ટેકો આપે છે?"],
  conclude_pickC_r: ["Yes! The means show it. Nothing more is claimed.", "सही! माध्य यह दिखाते हैं। इससे ज़्यादा कुछ नहीं कहा।", "સાચું! સરેરાશ તે બતાવે છે. તેનાથી વધુ કંઈ કહ્યું નથી."],
  conclude_pickC_m: ["That goes beyond the data. Check what was measured.", "यह आँकड़ों से आगे की बात है। देखो क्या मापा गया था।", "આ માહિતીથી આગળની વાત છે. શું માપ્યું હતું તે જુઓ."],
  conclude_pickC_a: ["Statement {n}: the means show it, for this sample.", "कथन {n}: इस नमूने के माध्य यह दिखाते हैं।", "કથન {n}: આ નમૂનાની સરેરાશ તે બતાવે છે."],
  conclude_pickC_h1: ["A conclusion must come from the numbers we have.", "निष्कर्ष हमारे पास की संख्याओं से निकलना चाहिए।", "નિષ્કર્ષ આપણી પાસેની સંખ્યાઓમાંથી નીકળવો જોઈએ."],
  conclude_pickC_h2: ["We asked only {N} people in one group.", "हमने एक समूह के सिर्फ़ {N} लोगों से पूछा।", "આપણે એક જૂથના ફક્ત {N} લોકોને પૂછ્યું."],
  conclude_pickC_h3: ["Did we measure health? Did we ask every child?", "क्या हमने स्वास्थ्य मापा? क्या हर बच्चे से पूछा?", "શું આપણે સ્વાસ્થ્ય માપ્યું? શું દરેક બાળકને પૂછ્યું?"],
  conclude_pickC_h4: ["Statement {n} follows from the three means.", "कथन {n} तीनों माध्यों से निकलता है।", "કથન {n} ત્રણેય સરેરાશમાંથી નીકળે છે."],
  conclude_pickD_task: ["How could we make this conclusion stronger?", "इस निष्कर्ष को और मज़बूत कैसे बनाएँ?", "આ નિષ્કર્ષને વધુ મજબૂત કેવી રીતે બનાવી શકાય?"],
  conclude_pickD_r: ["Yes! More people and more days give a fairer picture.", "सही! ज़्यादा लोग और ज़्यादा दिन बेहतर तस्वीर देते हैं।", "સાચું! વધુ લોકો અને વધુ દિવસ સારું ચિત્ર આપે છે."],
  conclude_pickD_m: ["Not that. Honest data comes from asking more people.", "यह नहीं। ईमानदार आँकड़े ज़्यादा लोगों से मिलते हैं।", "આ નહીં. પ્રામાણિક માહિતી વધુ લોકો પાસેથી મળે છે."],
  conclude_pickD_a: ["Ask more families, for more days. Never edit data.", "ज़्यादा परिवारों से, ज़्यादा दिन पूछो। आँकड़े कभी मत बदलो।", "વધુ પરિવારોને, વધુ દિવસ પૂછો. માહિતી ક્યારેય ન બદલો."],
  conclude_pickD_h1: ["A small sample can mislead.", "छोटा नमूना भटका सकता है।", "નાનો નમૂનો ગેરમાર્ગે દોરી શકે."],
  conclude_pickD_h2: ["Which choice is a fairer sample of everyone?", "कौन-सा विकल्प सबका ज़्यादा निष्पक्ष नमूना देता है?", "કયો વિકલ્પ બધાનો વધુ નિષ્પક્ષ નમૂનો આપે છે?"],
  conclude_pickD_h3: ["Leaving people out or editing numbers spoils data.", "लोगों को छोड़ना या संख्याएँ बदलना आँकड़े बिगाड़ देता है।", "લોકોને છોડવા કે સંખ્યાઓ બદલવાથી માહિતી બગડે છે."],
  conclude_pickD_h4: ["Ask more families, for more days.", "ज़्यादा परिवारों से, ज़्यादा दिन पूछो।", "વધુ પરિવારોને, વધુ દિવસ પૂછો."],
  /* ---- the Working card (three short lines per round) */
  wk_choose_1: ["{u} = {a} h and {v} = {b} h.", "{u} = {a} घंटे और {v} = {b} घंटे।", "{u} = {a} કલાક અને {v} = {b} કલાક."],
  wk_choose_2: ["A table lists each person's sleep hours.", "सारणी में हर व्यक्ति के नींद के घंटे हैं।", "કોષ્ટકમાં દરેક વ્યક્તિના ઊંઘના કલાક છે."],
  wk_choose_3: ["Check entries against the notebook first.", "पहले प्रविष्टियाँ नोटबुक से मिलाओ।", "પહેલાં નોંધ નોટબુક સાથે મેળવો."],
  wk_group_1: ["Children (under 15): {a}", "बच्चे (15 से कम): {a}", "બાળકો (15 થી નાના): {a}"],
  wk_group_2: ["Adults (15 to 59): {b}", "वयस्क (15 से 59): {b}", "પુખ્તો (15 થી 59): {b}"],
  wk_group_3: ["Elderly (60 and over): {c}", "बुज़ुर्ग (60 और ऊपर): {c}", "વડીલો (60 અને ઉપર): {c}"],
  wk_stats_1: ["Mean = {s} ÷ {n} = {m} h.", "माध्य = {s} ÷ {n} = {m} घंटे।", "સરેરાશ = {s} ÷ {n} = {m} કલાક."],
  wk_stats_2: ["In order: {L}.", "क्रम में: {L}।", "ક્રમમાં: {L}."],
  wk_stats_3: ["Median = ({a} + {b}) ÷ 2 = {md} h.", "माध्यक = ({a} + {b}) ÷ 2 = {md} घंटे।", "મધ્યસ્થ = ({a} + {b}) ÷ 2 = {md} કલાક."],
  wk_revise_1: ["Before: mean {a1}, median {a2}.", "पहले: माध्य {a1}, माध्यक {a2}।", "પહેલાં: સરેરાશ {a1}, મધ્યસ્થ {a2}."],
  wk_revise_2: ["After {p} = {b}: mean {b1}, median {b2}.", "{p} = {b} के बाद: माध्य {b1}, माध्यक {b2}।", "{p} = {b} પછી: સરેરાશ {b1}, મધ્યસ્થ {b2}."],
  wk_revise_3: ["The median ignores how low the lowest goes.", "माध्यक यह नहीं देखता कि सबसे छोटा मान कितना घटा।", "મધ્યસ્થ એ નથી જોતું કે સૌથી નાનું મૂલ્ય કેટલું ઘટ્યું."],
  wk_avg_1: ["{n}: {a} + {b} + {c} = {t} boxes.", "{n}: {a} + {b} + {c} = {t} डिब्बे।", "{n}: {a} + {b} + {c} = {t} ખાનાં."],
  wk_avg_2: ["{t} ÷ 3 = {x} boxes = {h} hours.", "{t} ÷ 3 = {x} डिब्बे = {h} घंटे।", "{t} ÷ 3 = {x} ખાનાં = {h} કલાક."],
  wk_avg_3: ["Whole boxes for an average day add up to 48.", "औसत दिन के पूरे डिब्बे कुल 48 होते हैं।", "સરેરાશ દિવસનાં પૂરાં ખાનાં કુલ 48 થાય છે."],
  wk_school_1: ["School A: {a} to {b} = {d} hours.", "स्कूल A: {a} से {b} = {d} घंटे।", "શાળા A: {a} થી {b} = {d} કલાક."],
  wk_school_2: ["Classes = day − breaks.", "कक्षाएँ = दिन − अवकाश।", "વર્ગો = દિવસ − વિરામ."],
  wk_school_3: ["Classes: A {cA} · B {cB} · C {cC} hours.", "कक्षाएँ: A {cA} · B {cB} · C {cC} घंटे।", "વર્ગો: A {cA} · B {cB} · C {cC} કલાક."],
  wk_conclude_1: ["Means: children {a}, adults {b}, elderly {c}.", "माध्य: बच्चे {a}, वयस्क {b}, बुज़ुर्ग {c}।", "સરેરાશ: બાળકો {a}, પુખ્તો {b}, વડીલો {c}."],
  wk_conclude_2: ["Sample: 12 people, one group, one week.", "नमूना: 12 लोग, एक समूह, एक सप्ताह।", "નમૂનો: 12 લોકો, એક જૂથ, એક અઠવાડિયું."],
  wk_conclude_3: ["Say only what the data shows.", "वही कहो जो आँकड़े दिखाते हैं।", "માત્ર એટલું કહો જે માહિતી બતાવે છે."]
});

/* ---------------------------------------------------------------- the data: SAMPLE people, the textbook's three day strips, SAMPLE schools */
var PEOPLE = [   /* SAMPLE: ids carry no group letter, so grouping them is a real task */
  { id: "P1", age: 64, h: 8.5 }, { id: "P2", age: 9, h: 9.5 }, { id: "P3", age: 41, h: 7 }, { id: "P4", age: 14, h: 11.5 },
  { id: "P5", age: 75, h: 9 }, { id: "P6", age: 28, h: 5.5 }, { id: "P7", age: 7, h: 10 }, { id: "P8", age: 52, h: 8 },
  { id: "P9", age: 70, h: 7.5 }, { id: "P10", age: 12, h: 9 }, { id: "P11", age: 35, h: 6.5 }, { id: "P12", age: 47, h: 7.5 }
];
var GRP = [
  { shape: "circle", col: C.accent, pale: C.accentPale, dark: C.accentDark, nk: "gCh", lk: "gChl" },
  { shape: "square", col: C.coral, pale: "#FDE9E5", dark: C.coralDark, nk: "gAd", lk: "gAdl" },
  { shape: "diamond", col: C.purple, pale: "#E9E8FD", dark: "#3B36B0", nk: "gEl", lk: "gEll" }
];
function gOf(age) { return age < 15 ? 0 : age < 60 ? 1 : 2; }
function gname(gi) { return tr(GRP[gi].nk); }
function glow(gi) { return tr(GRP[gi].lk); }
var SLEEPC = "#9CCBEF", SLEEPE = "#6FAAD6";
var DAYS = {   /* the textbook's three example strips (chart_data.json strips A, B, C): 48 boxes of 30 minutes, midnight to midnight */
  A: "SSSSSSSSSSSSSPPPFFECCCCCCETCCCCCCTSFFECCCSSSSSSS",
  B: "SSSSSSSSSSSSSSPPETFFFFFFFECFFFFFFTCCCEFCCSSSSSSS",
  C: "SSSSSSSSSSSSSSPPETFFFFFFFCTESSCCCCCCCTEFCCCSSSSS"
};
var DK = ["A", "B", "C"];
var ACT = [{ k: "S", col: "#8EC5F0" }, { k: "P", col: "#B79AE6" }, { k: "F", col: "#F6D84A" }, { k: "E", col: "#7CC47F" }, { k: "C", col: "#F2A04A" }, { k: "T", col: "#B3B9C4" }];
function actIdx(k) { for (var i = 0; i < ACT.length; i++) if (ACT[i].k === k) return i; return -1; }
function actName(i) { return tr("a" + ACT[i].k); }
function cnt(d, k) { return DAYS[d].split("").filter(function (c) { return c === k; }).length; }
function avgBox(i) { var t = 0; DK.forEach(function (d) { t += cnt(d, ACT[i].k); }); return t / 3; }
var SCH = [{ n: "A", s: 480, e: 870, b: 60 }, { n: "B", s: 570, e: 990, b: 75 }, { n: "C", s: 510, e: 915, b: 30 }];   /* SAMPLE schools: minutes after midnight */

function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
function meanOf(a) { return sum(a) / a.length; }
function medOf(a) { var s = a.slice().sort(function (x, y) { return x - y; }), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }
function sortedOf(a) { return a.slice().sort(function (x, y) { return x - y; }); }
function fm(v) { return String(+(+v).toFixed(2)); }
function fm1(v) { return String(+(+v).toFixed(1)); }
function eq(a, b) { return Math.abs(a - b) < 1e-9; }
function members(gi) { var o = []; PEOPLE.forEach(function (p, i) { if (gOf(p.age) === gi) o.push(i); }); return o; }
function gvals(gi, h) { return members(gi).map(function (i) { return h[i]; }); }
function nameList(ix) { return ix.map(function (i) { return PEOPLE[i].id; }).join(", "); }
function fmT(m) { var h = Math.floor(m / 60) % 24, mi = m % 60; return (h % 12 || 12) + ":" + (mi < 10 ? "0" : "") + mi + " " + (h >= 12 ? "pm" : "am"); }
function place(right, wrongs, k) { var o = wrongs.slice(); o.splice(k % (wrongs.length + 1), 0, right); return o; }
function sameArr(a, b) { for (var i = 0; i < a.length; i++) if (!eq(a[i], b[i])) return false; return true; }
function wrongIdx(w) { var o = []; PEOPLE.forEach(function (p, i) { if (!eq(w.h[i], p.h)) o.push(i); }); return o; }
function schDay(i, w) { return (w.e[i] - SCH[i].s) / 60; }
function schCls(i, w) { return (w.e[i] - SCH[i].s - SCH[i].b) / 60; }
function argmax(a) { var b = 0; a.forEach(function (v, i) { if (v > a[b]) b = i; }); return b; }
function argmin(a) { var b = 0; a.forEach(function (v, i) { if (v < a[b]) b = i; }); return b; }
function K(r, id, part) { return r.k + "_" + id + "_" + part; }

var RR = [
  { k: "choose", steps: ["pickP", "act"], fix: [3, 4] },
  { k: "group", steps: ["act"] },
  { k: "stats", steps: ["pickM", "pickD"], g: 0 },
  { k: "revise", steps: ["act", "pickW"], who: 5, to: 4 },
  { k: "school", steps: ["act", "pickT"], hrs: 7 },
  { k: "conclude", steps: ["pickP", "pickC", "pickD"] }
];

/* every slot a round's strings use, recomputed from the entries each time they are asked for */
function slots(r, id, w) {
  var p = {}, i, v, s, sg, k = r.k;
  if (k === "choose") { p.u = PEOPLE[3].id; p.v = PEOPLE[4].id; p.a = fm(PEOPLE[3].h); p.b = fm(PEOPLE[4].h); p.p = nameList(wrongIdx(w)); p.x = p.u + ", " + p.v; }
  else if (k === "group") { p.a = nameList(members(0)); p.b = nameList(members(1)); p.c = nameList(members(2)); p.n = PEOPLE.length; }
  else if (k === "stats") {
    v = gvals(r.g, w.h); sg = sortedOf(v); s = sum(v); i = sg.length;
    p.s = fm(s); p.n = i; p.m = fm(s / i); p.l = v.map(fm).join(" + "); p.L = sg.map(fm).join(", ");
    p.a = fm(sg[i / 2 - 1]); p.b = fm(sg[i / 2]); p.md = fm(medOf(v));
  } else if (k === "revise") {
    var a0 = gvals(1, w.h0), a1 = gvals(1, w.h);
    p.p = PEOPLE[r.who].id; p.a = fm(w.h0[r.who]); p.b = fm(r.to); p.k = Math.round((w.h0[r.who] - r.to) / 0.5); p.v = fm(w.h[r.who]);
    p.a1 = fm(meanOf(a0)); p.b1 = fm(meanOf(a1)); p.a2 = fm(medOf(a0)); p.b2 = fm(medOf(a1)); p.m = fm(medOf(a1)); p.l = sortedOf(a1).map(fm).join(", ");
  } else if (k === "avg") {
    var tot = 0; DK.forEach(function (d) { tot += cnt(d, ACT[r.ai].k); });
    p.n = actName(r.ai); p.a = cnt("A", ACT[r.ai].k); p.b = cnt("B", ACT[r.ai].k); p.c = cnt("C", ACT[r.ai].k); p.t = tot; p.x = fm1(tot / 3); p.h = fm1(tot / 6);
    p.u = sum(w.b); p.y = Math.round(avgBox(r.ai)); p.s = Math.round(avgBox(0)); p.e = Math.round(avgBox(3));
    ACT.forEach(function (a, j) { p[a.k] = Math.round(avgBox(j)); });
    p.far = "";
    for (i = 0; i < ACT.length; i++) if (w.b[i] < Math.floor(avgBox(i)) || w.b[i] > Math.ceil(avgBox(i))) { p.far = actName(i); break; }
    if (p.far) p.n = p.far;
  } else if (k === "school") {
    p.t = r.hrs; p.a = fmT(SCH[0].s); p.b = fmT(SCH[0].s + r.hrs * 60); p.d = fm(schDay(0, w));
    var cl = [0, 1, 2].map(function (j) { return schCls(j, w); }), bi = argmax(cl);
    [0, 1, 2].forEach(function (j) { p["d" + SCH[j].n] = fm(schDay(j, w)); p["b" + SCH[j].n] = fm(SCH[j].b / 60); p["c" + SCH[j].n] = fm(cl[j]); });
    p.s = SCH[bi].n; p.c = fm(cl[bi]);
  } else if (k === "conclude") {
    var ms = [0, 1, 2].map(function (j) { return meanOf(gvals(j, w.h)); }), top = argmax(ms);
    p.a = fm(ms[0]); p.b = fm(ms[1]); p.c = fm(ms[2]); p.g = glow(top); p.m = fm(ms[top]); p.N = PEOPLE.length; p.n = 2;
  }
  return p;
}

/* ---------------------------------------------------------------- small drawing helpers */
function para(g, s, x, y, wd, sizes, o) {   /* wrapped text: the largest size that fits in o.max lines (default 2) */
  o = o || {}; var mx = o.max || 2, wt = o.weight || REG, k, ls, size;
  for (k = 0; k < sizes.length; k++) { ls = wrapLines(s, wd, T[sizes[k]], wt); if (ls.length <= mx) break; }
  size = sizes[Math.min(k, sizes.length - 1)]; ls = wrapLines(s, wd, T[size], wt);
  ls.forEach(function (ln, i) { txt(g, ln, x, y + i * T[size] * 1.2, { size: size, weight: wt, fill: o.fill || C.ink, anchor: "start" }); });
  return ls.length;
}
function sampleChip(g, x, y, key) {
  var s = tr(key || "sample"), wd = measure(s, T.micro) + 44;
  el("rect", { x: x, y: y, width: wd, height: 52, rx: 26, fill: C.warmPale, stroke: C.warm, "stroke-width": 3 }, g);
  txt(g, s, x + wd / 2, y + 26 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: C.warmDark });
  return x + wd;
}
function topText(g, s, x, bw) { txt(g, s, x, 40 + 26 + T.micro * 0.35, { size: "micro", weight: REG, fill: C.inkSoft, maxw: bw - 40 - x, sizes: ["micro", "tick"] }); }
function chipTxt(g, x, y, s, fill, stroke, ink, maxW) {
  var wd = Math.min(maxW || 600, measure(s, T.label) + 44), sz = fitSize(s, wd - 36, ["label", "micro", "tick"]);
  el("rect", { x: x, y: y, width: wd, height: 52, rx: 26, fill: fill, stroke: stroke, "stroke-width": 3 }, g);
  txt(g, s, x + wd / 2, y + 26 + T[sz] * 0.35, { size: sz, anchor: "middle", fill: ink });
  return x + wd;
}
function note(text) { if (S.pill.kind !== "hint") say(text); }
function pushHist(w) { w.hist.push(w.h.slice()); if (w.hist.length > 30) w.hist.shift(); }
function undo() { var w = S.w, h = w.hist.pop(); if (!h) return; w.h = h.slice(); sfx.tick(); }
function setH(v) {
  var w = S.w; if (w.sel < 0) return; pushHist(w); w.h[w.sel] = v; note(tr("nowH", { p: PEOPLE[w.sel].id, v: fm(v) }));
}
function pChip(g, i, x, y, cw, chh, o) {   /* a person: id + marker, and a second line */
  var G = o.gi >= 0 ? GRP[o.gi] : null, pg = grp(g);
  el("rect", { x: x, y: y, width: cw, height: chh, rx: 20, fill: G ? G.pale : "#fff", stroke: o.bad ? C.coral : G ? G.col : C.hair, "stroke-width": o.bad ? 6 : 3 }, pg);
  if (o.sel) el("rect", { x: x - 6, y: y - 6, width: cw + 12, height: chh + 12, rx: 26, fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "10 7" }, pg);
  txt(pg, PEOPLE[i].id, x + 18, y + 38, { size: "label", fill: C.ink });
  if (G) marker(pg, G.shape, x + cw - 32, y + 30, 14, G.col, "#fff");
  txt(pg, o.line2, x + 18, y + chh - 20, { size: "label", weight: REG, fill: G ? G.dark : C.ink, maxw: cw - 30, sizes: ["label", "micro", "tick"] });
  mkTap(pg, "p:" + i, PEOPLE[i].id, A(o.fn), false);
}
function sleepRow(g, x, y, i, hrs, o) {   /* one person's sleep as a strip of 24 boxes of 30 minutes; row height 56 */
  var G = GRP[gOf(PEOPLE[i].age)], bwd = 28, sx = x + 130, n = Math.max(0, Math.min(24, Math.round(hrs * 2))), rg = grp(g), k;
  el("rect", { x: x - 8, y: y, width: o.w, height: 56, rx: 16, fill: o.hl ? (o.good ? C.goodPale : C.accentPale) : "transparent", stroke: o.hl ? (o.good ? C.good : C.accent) : "none", "stroke-width": 3 }, rg);
  marker(rg, G.shape, x + 22, y + 28, 13, G.col, "#fff");
  txt(rg, PEOPLE[i].id, x + 48, y + 28 + T.label * 0.35, { size: "label", fill: C.ink });
  for (k = 0; k < 24; k++) el("rect", { x: sx + k * bwd + 1, y: y + 8, width: bwd - 2, height: 40, rx: 5, fill: k < n ? SLEEPC : "#fff", stroke: k < n ? SLEEPE : C.hair, "stroke-width": 2 }, rg);
  txt(rg, tr("h", { n: fm(hrs) }), sx + 24 * bwd + 14, y + 28 + T.label * 0.35, { size: "label", fill: C.ink, maxw: o.hw, sizes: ["label", "micro", "tick"] });
  if (o.fn) mkTap(rg, "p:" + i, PEOPLE[i].id, A(o.fn), false);
}
function stripBoxes(g, x, y, bwd, bhg, codes, hi) {   /* codes[k] = an activity letter or null ; a letter is drawn once per run that is wide enough */
  var k, i = 0, j, c;
  for (k = 0; k < 48; k++) {
    c = codes[k]; var ai = c ? actIdx(c) : -1;
    el("rect", { x: x + k * bwd + 1, y: y, width: bwd - 2, height: bhg, rx: 4, fill: ai >= 0 ? ACT[ai].col : "#fff", stroke: c && hi === c ? C.ink : ai >= 0 ? "#fff" : C.hair, "stroke-width": c && hi === c ? 3.5 : 2 }, g);
  }
  while (i < 48) {
    c = codes[i]; if (!c) { i++; continue; }
    j = i; while (j < 48 && codes[j] === c) j++;
    if ((j - i) * bwd >= 34) txt(g, c, x + (i + j) / 2 * bwd, y + bhg / 2 + T.tick * 0.35, { size: "tick", anchor: "middle", fill: C.ink });
    i = j;
  }
}
function mini(g, id, aria, x, y, s, label, fn, off) {   /* a compact stepper button (dense grid: 76 units, not 104) */
  var b = grp(g, { class: off ? "off" : "btn" });
  el("rect", { class: "face", x: x, y: y, width: s, height: s, rx: 18, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, b);
  txt(b, label, x + s / 2, y + s / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.accent });
  mkTap(b, id, aria, A(fn), off);
}

/* ---------------------------------------------------------------- the boards (all positions come from bw and bh) */
function bdChoose(g, bw, bh, r, id, w, pk) {
  var closed = S.closed, i, k;
  if (pk) {   /* the three projects as cards; the option buttons carry their names */
    var gap = 14, chh = Math.min(132, Math.floor((bh - 80 - gap * 2) / 3)), y0 = 40 + Math.floor((bh - 80 - (3 * chh + 2 * gap)) / 2);
    var nm = ["pj1", "pj2", "pj3"], pic = ["family", "daily", "school"];
    for (k = 0; k < 3; k++) {
      var y = y0 + k * (chh + gap), picked = S.chosen === k, ans = closed && k === 0;
      el("rect", { x: 40, y: y, width: bw - 80, height: chh, rx: 22, fill: ans ? C.goodPale : picked ? C.accentPale : "#fff", stroke: ans ? C.good : picked ? C.accent : C.hair, "stroke-width": picked || ans ? 5 : 3 }, g);
      el("circle", { cx: 94, cy: y + chh / 2, r: 32, fill: ans ? C.good : C.accent }, g);
      txt(g, String(k + 1), 94, y + chh / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: "#fff" });
      txt(g, tr(nm[k]), 150, y + 36, { size: "label", fill: C.ink, maxw: bw - 150 - 150, sizes: ["label", "micro", "tick"] });
      para(g, tr(nm[k] + "d"), 150, y + 72, bw - 150 - 150, ["tick"], { max: 2 });
      picture(g, pic[k], bw - 40 - 20 - 96, y + (chh - 96) / 2, 96, 96, { fit: "slice", r: 16 });
    }
    return;
  }
  /* act: the table of twelve people (hours slept per night) */
  var ex = sampleChip(g, 40, 40, "sample"); topText(g, tr("axisSleep"), ex + 24, bw);
  var cw = Math.floor((bw - 80 - 5 * 12) / 6), chh2 = 96, bad = S.tries.act > 0 ? wrongIdx(w) : [];
  PEOPLE.forEach(function (p, j) {
    pChip(g, j, 40 + (j % 6) * (cw + 12), 108 + Math.floor(j / 6) * (chh2 + 12), cw, chh2, { gi: -1, line2: tr("h", { n: fm(w.h[j]) }), sel: w.sel === j, bad: bad.indexOf(j) >= 0,
      fn: (function (q) { return function () { w.sel = q; sfx.tick(); note(tr("nowH", { p: PEOPLE[q].id, v: fm(w.h[q]) })); }; })(j) });
  });
  var cy = bh - 142;
  txt(g, w.sel >= 0 ? tr("hoursOf", { p: PEOPLE[w.sel].id }) : tr("pickPerson"), 60, cy + 64 + 11, { size: "label", fill: C.ink, maxw: 300, sizes: ["label", "micro", "tick"] });
  var sr = stepper(g, "hs", 380, cy, 150, w.sel >= 0 ? w.h[w.sel] : 0, 3, 12, 0.5, setH, { fmt: function (v) { return w.sel < 0 ? "–" : fm(v); }, disabled: closed || w.sel < 0 });
  bbtn(g, "undo", "undo", sr + 32, cy, 210, 104, tr("undo"), undo, { kind: "ghost", size: "label", disabled: closed || !w.hist.length });
}
function bdGroup(g, bw, bh, r, id, w) {
  var closed = S.closed, ex = sampleChip(g, 40, 40, "sample"); topText(g, tr("rule"), ex + 24, bw);
  var cw = Math.floor((bw - 80 - 5 * 12) / 6), chh = 96, cy = bh - 142;
  PEOPLE.forEach(function (p, j) {
    pChip(g, j, 40 + (j % 6) * (cw + 12), 108 + Math.floor(j / 6) * (chh + 12), cw, chh, { gi: w.g[j], line2: tr("age", { n: p.age }), sel: false,
      fn: (function (q) { return function () {
        w.g[q] = w.g[q] === w.brush ? -1 : w.brush; sfx.tick();
        note(w.g[q] >= 0 ? tr("nowG", { p: PEOPLE[q].id, g: gname(w.brush) }) : tr("nowU", { p: PEOPLE[q].id }));
      }; })(j) });
  });
  [0, 1, 2].forEach(function (gi) {
    var x = 60 + gi * 350, G = GRP[gi], b = bbtn(g, "br:" + gi, gname(gi), x, cy, 330, 104, "", function () { w.brush = gi; sfx.tick(); }, { kind: "ghost", selected: w.brush === gi, size: "label", disabled: closed, dim: false });
    marker(b, G.shape, x + 46, cy + 52, 18, G.col, "#fff");
    txt(b, gname(gi), x + 84, cy + 52 + T.label * 0.35, { size: "label", fill: G.dark, maxw: 330 - 100, sizes: ["label", "micro", "tick"] });
  });
  var done = w.g.filter(function (x) { return x >= 0; }).length;
  txt(g, tr("groupedN", { a: done, b: PEOPLE.length }), bw - 60, cy + 64 + 11, { size: "label", weight: REG, anchor: "end", fill: C.inkSoft, maxw: bw - 60 - 1110, sizes: ["label", "micro", "tick"] });
}
function bdStats(g, bw, bh, r, id, w, pk) {
  var ix = members(r.g), step = r.steps.indexOf(id), showMean = S.closed || step > 0, showMed = S.closed, k;
  var ex = sampleChip(g, 40, 40, "sample"), vals = ix.map(function (i) { return w.h[i]; }), mean = meanOf(vals), md = medOf(vals);
  var cx = ex + 20; if (showMean) cx = chipTxt(g, cx, 40, tr("meanV", { v: fm(mean) }), "#fff", C.purple, C.ink, 300) + 12;
  if (showMed) chipTxt(g, cx, 40, tr("medV", { v: fm(md) }), "#fff", C.good, C.ink, 330);
  var order = ix.slice(); if (id === "pickD") order.sort(function (a, b) { return w.h[a] - w.h[b] || a - b; });
  var n = order.length, hl = {};
  if (showMed) { if (n % 2) hl[(n - 1) / 2] = 1; else { hl[n / 2 - 1] = 1; hl[n / 2] = 1; } }
  order.forEach(function (i, q) { sleepRow(g, 40, 104 + q * 60, i, w.h[i], { w: bw - 80 + 8, hw: bw - 40 - 856, hl: !!hl[q] && id === "pickD", good: true }); });
  if (showMean) { var lx = 40 + 130 + mean * 2 * 28; el("line", { x1: lx, x2: lx, y1: 98, y2: 104 + n * 60 + 2, stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "12 8", "stroke-linecap": "round" }, g); }
  txt(g, tr("rowsCap", { g: gname(r.g) }), 40, bh - 52, { size: "tick", weight: REG, fill: C.inkSoft, maxw: bw - 80, sizes: ["tick"] });
}
function bdRevise(g, bw, bh, r, id, w, pk) {
  var ad = members(1), ex = sampleChip(g, 40, 40, "sample"), m0 = meanOf(gvals(1, w.h0)), m1 = meanOf(gvals(1, w.h)), d0 = medOf(gvals(1, w.h0)), d1 = medOf(gvals(1, w.h)), closed = S.closed;
  var cx = ex + 20;
  cx = chipTxt(g, cx, 40, eq(m0, m1) ? tr("meanV", { v: fm(m1) }) : tr("meanMove", { a: fm(m0), b: fm(m1) }), "#fff", C.purple, C.ink, pk ? 330 : 380) + 12;
  chipTxt(g, cx, 40, eq(d0, d1) ? tr("medV", { v: fm(d1) }) : tr("medMove", { a: fm(d0), b: fm(d1) }), "#fff", C.good, C.ink, pk ? 330 : 380);
  ad.forEach(function (i, q) {
    sleepRow(g, 40, 104 + q * 60, i, w.h[i], { w: 978, hw: 154, hl: w.sel === i, fn: pk || closed ? null : function () { w.sel = i; sfx.tick(); note(tr("nowH", { p: PEOPLE[i].id, v: fm(w.h[i]) })); } });
  });
  if (!pk) {
    stepper(g, "hs", 1070, 108, 124, w.sel >= 0 ? w.h[w.sel] : 0, 3, 12, 0.5, setH, { fmt: function (v) { return w.sel < 0 ? "–" : fm(v); }, disabled: closed || w.sel < 0 });
    bbtn(g, "undo", "undo", 1070, 228, 210, 104, tr("undo"), undo, { kind: "ghost", size: "label", disabled: closed || !w.hist.length });
  }
}
function bdAvg(g, bw, bh, r, id, w, pk) {
  var i, k, closed = S.closed;
  if (pk) {   /* the three SAMPLE days as strips, the asked activity outlined */
    var ex = sampleChip(g, 40, 40, "sampleDays"); topText(g, tr("stripCap"), ex + 24, bw);
    var sx = 150, bwd = (bw - 40 - sx) / 48;
    DK.forEach(function (d, q) {
      var y = 104 + q * 60; txt(g, tr("dayN", { d: d }), 40, y + 22 + T.label * 0.35, { size: "label", fill: C.ink, maxw: 104, sizes: ["label", "micro", "tick"] });
      stripBoxes(g, sx, y, bwd, 44, DAYS[d].split(""), ACT[r.ai].k);
    });
    var iw = (bw - 80) / 3;
    ACT.forEach(function (a, j) {
      var x = 40 + (j % 3) * iw, y = 292 + Math.floor(j / 3) * 52;
      el("rect", { x: x, y: y, width: 40, height: 40, rx: 8, fill: a.col, stroke: j === r.ai ? C.ink : "#fff", "stroke-width": j === r.ai ? 3.5 : 2 }, g);
      txt(g, a.k, x + 20, y + 20 + T.tick * 0.35, { size: "tick", anchor: "middle", fill: C.ink });
      txt(g, actName(j), x + 52, y + 20 + T.tick * 0.35, { size: "tick", weight: REG, fill: C.ink, maxw: iw - 60, sizes: ["tick"] });
    });
    return;
  }
  var ex2 = sampleChip(g, 40, 40, "sampleDays"), tot = sum(w.b), okT = tot === 48;
  topText(g, tr("avgDay"), ex2 + 24, bw - 40 - 320);
  chipTxt(g, bw - 40 - 300, 40, tr("boxesTot", { t: tot }), okT ? C.goodPale : "#fff", okT ? C.good : C.coral, okT ? C.goodDark : C.coralDark, 300);
  var codes = []; ACT.forEach(function (a, j) { for (k = 0; k < w.b[j]; k++) codes.push(a.k); });
  while (codes.length < 48) codes.push(null); codes = codes.slice(0, 48);
  stripBoxes(g, 40, 104, 29, 52, codes, null);
  var colW = 684;
  ACT.forEach(function (a, j) {
    var x = 40 + (j % 2) * (colW + 24), y = 176 + Math.floor(j / 2) * 84, ty = y + 38 + T.tick * 0.35;
    el("rect", { x: x, y: y + 10, width: 56, height: 56, rx: 12, fill: a.col, stroke: "#fff", "stroke-width": 2 }, g);
    txt(g, a.k, x + 28, y + 38 + T.label * 0.35, { size: "label", anchor: "middle", fill: C.ink });
    txt(g, actName(j), x + 68, ty, { size: "label", fill: C.ink, maxw: 224, sizes: ["label", "micro", "tick"] });
    txt(g, tr("avgN", { v: fm1(avgBox(j)) }), x + 300, ty, { size: "tick", weight: REG, fill: C.inkSoft, maxw: 112, sizes: ["tick"] });
    var off = closed || w.b[j] <= 0, offP = closed || w.b[j] >= 48;
    mini(g, "bx:" + j + "-", "less " + a.k, x + 420, y, 76, "−", (function (q) { return function () { if (w.b[q] > 0) { w.b[q]--; w.touched = true; sfx.tick(); note(tr("nowB", { n: actName(q), v: w.b[q] })); } }; })(j), off);
    el("rect", { x: x + 500, y: y, width: 90, height: 76, rx: 18, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    txt(g, String(w.b[j]), x + 545, y + 38 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink });
    mini(g, "bx:" + j + "+", "more " + a.k, x + 594, y, 76, "+", (function (q) { return function () { if (w.b[q] < 48) { w.b[q]++; w.touched = true; sfx.tick(); note(tr("nowB", { n: actName(q), v: w.b[q] })); } }; })(j), offP);
  });
}
function bdSchool(g, bw, bh, r, id, w, pk) {
  var closed = S.closed, ex = sampleChip(g, 40, 40, "sampleSch");
  var C0 = pk ? [[40, 170], [210, 170], [380, 170], [550, 190], [740, 130], [870, 140]] : [[40, 200], [240, 210], [450, 210], [660, 400], [1060, 170], [1230, 202]];
  var hd = ["hSch", "hStart", "hEnd", "hDay", "hBreak", "hClass"];
  hd.forEach(function (k, q) { txt(g, tr(k), C0[q][0] + 8, 126 + T.tick * 0.35, { size: "tick", fill: C.inkSoft, maxw: C0[q][1] - 14, sizes: ["tick"] }); });
  el("line", { x1: 40, x2: bw - 40, y1: 148, y2: 148, stroke: C.hair, "stroke-width": 3 }, g);
  SCH.forEach(function (s, i) {
    var y = 158 + i * 60, dh = schDay(i, w), ch = schCls(i, w), hot = !pk && i === 0, ty = y + 28 + T.label * 0.35;
    el("rect", { x: 40, y: y, width: bw - 80, height: 56, rx: 16, fill: hot ? C.accentPale : "#fff", stroke: hot ? C.accent : C.hair, "stroke-width": 3 }, g);
    txt(g, tr("schN", { s: s.n }), C0[0][0] + 14, ty, { size: "label", fill: C.ink, maxw: C0[0][1] - 22, sizes: ["label", "micro", "tick"] });
    txt(g, fmT(s.s), C0[1][0] + 8, ty, { size: "label", weight: REG, fill: C.ink, maxw: C0[1][1] - 14, sizes: ["label", "micro", "tick"] });
    txt(g, fmT(w.e[i]), C0[2][0] + 8, ty, { size: "label", weight: REG, fill: C.ink, maxw: C0[2][1] - 14, sizes: ["label", "micro", "tick"] });
    var bwid = Math.max(8, Math.min(1, dh / 8) * (C0[3][1] - 22));
    el("rect", { x: C0[3][0] + 8, y: y + 10, width: bwid, height: 36, rx: 10, fill: "#C9DDF0" }, g);
    txt(g, tr("h", { n: fm(dh) }), C0[3][0] + 16, ty, { size: "label", fill: C.ink, maxw: C0[3][1] - 28, sizes: ["label", "micro", "tick"] });
    txt(g, tr("min", { n: s.b }), C0[4][0] + 8, ty, { size: "label", weight: REG, fill: C.ink, maxw: C0[4][1] - 14, sizes: ["label", "micro", "tick"] });
    txt(g, tr("h", { n: fm(ch) }), C0[5][0] + 8, ty, { size: "label", fill: C.goodDark, maxw: C0[5][1] - 14, sizes: ["label", "micro", "tick"] });
  });
  if (!pk) {
    var cy = bh - 142;
    txt(g, tr("endsOf", { s: "A" }), 60, cy + 64 + 11, { size: "label", fill: C.ink, maxw: 380, sizes: ["label", "micro", "tick"] });
    stepper(g, "te", 460, cy, 260, w.e[0], 720, 1080, 15, function (v) {
      w.e[0] = v; w.changed = true; note(tr("nowS", { a: fmT(SCH[0].s), b: fmT(v), d: fm(schDay(0, w)) }));
    }, { fmt: fmT, disabled: closed });
  }
}
function bdConclude(g, bw, bh, r, id, w, pk) {
  var ms = [0, 1, 2].map(function (j) { return meanOf(gvals(j, w.h)); }), md = [0, 1, 2].map(function (j) { return medOf(gvals(j, w.h)); }), closed = S.closed, j, k;
  var ex = sampleChip(g, 40, 40, "sample");
  if (id === "pickC") {   /* three statements as cards; the option buttons are Statement 1, 2, 3 */
    topText(g, tr("meansLine", { a: fm(ms[0]), b: fm(ms[1]), c: fm(ms[2]) }), ex + 24, bw);
    var top = argmax(ms), low = argmin(ms), st = [tr("cS2"), tr("cS1", { a: glow(top), b: glow(low) }), tr("cS3")];
    var gap = 12, chh = Math.min(118, Math.floor((bh - 104 - 40 - gap * 2) / 3));
    st.forEach(function (s, q) {
      var y = 104 + q * (chh + gap), picked = S.chosen === q, ans = closed && q === 1;
      el("rect", { x: 40, y: y, width: bw - 80, height: chh, rx: 22, fill: ans ? C.goodPale : picked ? C.accentPale : "#fff", stroke: ans ? C.good : picked ? C.accent : C.hair, "stroke-width": picked || ans ? 5 : 3 }, g);
      el("circle", { cx: 40 + 46, cy: y + chh / 2, r: 28, fill: ans ? C.good : C.accent }, g);
      txt(g, String(q + 1), 86, y + chh / 2 + T.label * 0.35, { size: "label", anchor: "middle", fill: "#fff" });
      var nl = para(g, s, 140, y + chh / 2 - 8, bw - 140 - 60, ["label", "micro", "tick"], { max: 2, weight: BOLD });
      if (nl === 1) { /* a single line sits on the middle of the card */ }
    });
    return;
  }
  if (id === "pickD") topText(g, tr("facts"), ex + 24, bw);
  /* the dot plot: one row per group, the mean (triangle) and the median (bar) marked and written at the right */
  var px0 = 210, px1 = 790, lo = 4, hi = 12, X = function (v) { return px0 + (v - lo) / (hi - lo) * (px1 - px0); };
  for (k = lo; k <= hi; k++) {
    el("line", { x1: X(k), x2: X(k), y1: 100, y2: 100 + 3 * 88 + 6, stroke: "#E6E1D3", "stroke-width": 2 }, g);
    txt(g, String(k), X(k), 100 + 3 * 88 + 6 + 36, { size: "tick", weight: REG, anchor: "middle", fill: C.inkSoft });
  }
  [0, 1, 2].forEach(function (gi) {
    var y = 100 + gi * 88, base = y + 62, G = GRP[gi], vs = gvals(gi, w.h), lv = {};
    marker(g, G.shape, 54, y + 36, 14, G.col, "#fff");
    txt(g, gname(gi), 80, y + 36 + T.label * 0.35, { size: "label", fill: G.dark, maxw: 120, sizes: ["label", "micro", "tick"] });
    el("line", { x1: px0 - 10, x2: px1 + 10, y1: base, y2: base, stroke: C.ink, "stroke-width": 4, "stroke-linecap": "round" }, g);
    el("rect", { x: X(md[gi]) - 3, y: base - 56, width: 6, height: 62, rx: 3, fill: C.good }, g);
    vs.forEach(function (v) { lv[v] = (lv[v] || 0) + 1; marker(g, G.shape, X(v), base - 6 - 15 - (lv[v] - 1) * 30, 14, G.col, "#fff"); });
    marker(g, "triangle", X(ms[gi]), base + 17, 11, C.ink, "#fff", { "stroke-width": 2 });
    marker(g, "triangle", 828, y + 24, 10, C.ink, "#fff", { "stroke-width": 2 });
    txt(g, tr("meanV", { v: fm(ms[gi]) }), 846, y + 24 + T.tick * 0.35, { size: "tick", fill: C.ink, maxw: 1010 - 846, sizes: ["tick"] });
    el("rect", { x: 825, y: y + 46, width: 6, height: 24, rx: 3, fill: C.good }, g);
    txt(g, tr("medV", { v: fm(md[gi]) }), 846, y + 60 + T.tick * 0.35, { size: "tick", fill: C.ink, maxw: 1010 - 846, sizes: ["tick"] });
  });
}
var BOARD = { choose: bdChoose, group: bdGroup, stats: bdStats, revise: bdRevise, avg: bdAvg, school: bdSchool, conclude: bdConclude };

/* ---------------------------------------------------------------- the engine hooks */
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var w = { h: PEOPLE.map(function (p) { return p.h; }), sel: -1, g: PEOPLE.map(function () { return -1; }), brush: 0, hist: [], changed: false, touched: false };
    if (r.k === "choose") { w.h[3] = 10.5; w.h[4] = 8; }
    w.h0 = w.h.slice();
    if (r.k === "avg") w.b = ACT.map(function (a, i) { return Math.floor(avgBox(i)); });
    if (r.k === "school") w.e = SCH.map(function (s) { return s.e; });
    return w;
  },
  task: function (r, id, w) { return tr(K(r, id, "task"), slots(r, id, w)); },
  say: function (r, id, w) { return isPick(id) ? tr("sPick") : tr(K(r, id, "say"), slots(r, id, w)); },
  ready: function (r, id, w) {
    if (r.k === "choose" || r.k === "revise") return !sameArr(w.h, w.h0);
    if (r.k === "group") return w.g.some(function (x) { return x >= 0; });
    if (r.k === "avg") return !!w.touched;
    if (r.k === "school") return !!w.changed;
    return true;
  },
  judge: function (r, id, w) {
    var p = slots(r, id, w), mm, i;
    if (r.k === "choose") {
      mm = wrongIdx(w); if (!mm.length) return null;
      var other = mm.filter(function (q) { return r.fix.indexOf(q) < 0; });
      return other.length ? { mk: "2" } : { mk: "1" };
    }
    if (r.k === "group") {
      var un = 0, bad = -1; PEOPLE.forEach(function (q, j) { if (w.g[j] < 0) un++; else if (w.g[j] !== gOf(q.age) && bad < 0) bad = j; });
      if (!un && bad < 0) return null;
      return bad >= 0 ? { mk: "2", p: PEOPLE[bad].id } : { mk: "1", n: un };
    }
    if (r.k === "revise") {
      if (!eq(w.h[r.who], r.to)) return { mk: "1" };
      var chg = false; PEOPLE.forEach(function (q, j) { if (j !== r.who && !eq(w.h[j], w.h0[j])) chg = true; });
      return chg ? { mk: "2" } : null;
    }
    if (r.k === "avg") {
      for (i = 0; i < ACT.length; i++) if (w.b[i] < Math.floor(avgBox(i)) || w.b[i] > Math.ceil(avgBox(i))) return { mk: "2" };
      var t = sum(w.b); return t === 48 ? null : { mk: t < 48 ? "1a" : "1b" };
    }
    if (r.k === "school") return eq(schDay(0, w), r.hrs) ? null : {};
    return null;
  },
  reveal: function (r, id, w) {
    if (r.k === "choose") { w.h = PEOPLE.map(function (p) { return p.h; }); w.sel = -1; }
    else if (r.k === "group") { w.g = PEOPLE.map(function (p) { return gOf(p.age); }); }
    else if (r.k === "revise") { w.h = w.h0.slice(); w.h[r.who] = r.to; w.sel = r.who; }
    else if (r.k === "avg") { w.b = ACT.map(function (a, i) { return Math.round(avgBox(i)); }); }
    else if (r.k === "school") { w.e[0] = SCH[0].s + r.hrs * 60; }
  },
  pick: function (r, id) {
    var w = S.w, k = r.k, v, sg, o, ans;
    if (k === "choose") return { opts: [tr("pj1"), tr("pj2"), tr("pj3")], ans: tr("pj1") };
    if (k === "stats") {
      v = gvals(r.g, w.h); sg = sortedOf(v); var n = sg.length;
      if (id === "pickM") { var m = meanOf(v); ans = fm(m); return { opts: place(ans, [fm(medOf(v)), fm(sum(v)), fm(sum(v) / (n + 1))], 1), ans: ans }; }
      ans = fm(medOf(v)); return { opts: place(ans, [fm(sg[n / 2 - 1]), fm(sg[n / 2]), fm(sg[0])], 2), ans: ans };
    }
    if (k === "revise") {
      var a0 = gvals(1, w.h0), a1 = gvals(1, w.h), dm = meanOf(a1) - meanOf(a0), dd = medOf(a1) - medOf(a0);
      ans = tr(dm < -1e-9 && Math.abs(dd) < 1e-9 ? "oMeanOnly" : dm < -1e-9 ? "oBothFell" : "oMedOnly");
      o = [tr("oBothFell"), tr("oMeanOnly"), tr("oMedOnly")]; return { opts: o, ans: ans };
    }
    if (k === "avg") {
      var tot = 0; DK.forEach(function (d) { tot += cnt(d, ACT[r.ai].k); });
      ans = fm1(tot / 6); return { opts: place(ans, [fm1(tot / 3), fm1(tot / 2), fm1(cnt("A", ACT[r.ai].k) / 2)], 3), ans: ans };
    }
    if (k === "school") { var cl = [0, 1, 2].map(function (j) { return schCls(j, w); }); o = SCH.map(function (s) { return tr("schN", { s: s.n }); }); return { opts: o, ans: o[argmax(cl)] }; }
    var ms = [0, 1, 2].map(function (j) { return meanOf(gvals(j, w.h)); });
    if (id === "pickP") { o = [0, 1, 2].map(gname); return { opts: o, ans: o[argmax(ms)] }; }
    if (id === "pickC") { o = [1, 2, 3].map(function (q) { return tr("stmtN", { n: q }); }); return { opts: o, ans: o[1] }; }
    o = [tr("oSkip"), tr("oMore"), tr("oEdit")]; return { opts: o, ans: tr("oMore") };
  },
  msg: function (r, id, kind, j) {
    var p = slots(r, id, S.w), q;
    if (j) for (q in j) p[q] = j[q];
    if (r.k === "conclude" && id === "pickC") p.n = 2;
    return tr(K(r, id, kind === "right" ? "r" : kind === "ans" ? "a" : "m" + (j && j.mk ? j.mk : "")), p);
  },
  hints: function (r, id, w) {
    var p = slots(r, id, w), ks = ["h1", "h2", "h3", "h4"];
    if (r.k === "choose" && id === "act" && !wrongIdx(w).length) ks[2] = "h3ok";
    if (r.k === "conclude" && id === "pickC") p.n = 2;
    return ks.map(function (q) { return tr(K(r, id, q), p); });
  },
  working: function (r) {
    var w = ENG.reset(r); if (r.k === "revise") w.h[r.who] = r.to; if (r.k === "school") w.e[0] = SCH[0].s + r.hrs * 60;
    var p = slots(r, r.steps[0], w); if (r.k === "revise") { w.h0 = PEOPLE.map(function (q) { return q.h; }); p = slots(r, "act", w); }
    return [1, 2, 3].map(function (q) { return tr("wk_" + r.k + "_" + q, p); });
  },
  truth: function (r) {
    var w = ENG.reset(r), p;
    if (r.k === "choose") return tr("pj1");
    if (r.k === "group") return [0, 1, 2].map(function (gi) { return gname(gi) + ": " + nameList(members(gi)); }).join("; ");
    if (r.k === "stats") { p = slots(r, "pickM", w); return p.m + " / " + p.md; }
    if (r.k === "revise") { w.h[r.who] = r.to; p = slots(r, "act", w); return p.a1 + " -> " + p.b1 + " ; " + p.a2 + " -> " + p.b2; }
    if (r.k === "avg") return ACT.map(function (a, i) { return a.k + ":" + Math.round(avgBox(i)); }).join(" ");
    if (r.k === "school") { w.e[0] = SCH[0].s + r.hrs * 60; p = slots(r, "pickT", w); return "A " + p.cA + " / B " + p.cB + " / C " + p.cC; }
    p = slots(r, "pickP", w); return p.g + " " + p.m;
  },
  snap: function (r, w, id) {
    var o = { round: r.k, people: PEOPLE.map(function (p, i) { return { id: p.id, age: p.age, hours: w.h[i], group: ["children", "adults", "elderly"][gOf(p.age)] }; }), sample: true };
    o.groups = [0, 1, 2].map(function (gi) { var v = gvals(gi, w.h); return { group: ["children", "adults", "elderly"][gi], n: v.length, mean: +meanOf(v).toFixed(4), median: medOf(v) }; });
    if (r.k === "group") o.assigned = w.g.map(function (x) { return x < 0 ? null : ["children", "adults", "elderly"][x]; });
    if (r.k === "avg") { o.averageBoxes = ACT.map(function (a, i) { return { activity: a.k, average: +avgBox(i).toFixed(4), yours: w.b[i] }; }); o.boxesTotal = sum(w.b); }
    if (r.k === "school") o.schools = SCH.map(function (s, i) { return { school: s.n, start: fmT(s.s), end: fmT(w.e[i]), dayHours: schDay(i, w), breakMinutes: s.b, classHours: schCls(i, w) }; });
    o.selected = w.sel >= 0 ? PEOPLE[w.sel].id : null;
    return o;
  },
  taps: function (r, id, w) {
    if (isPick(id)) return [];
    var t = [], i, d, q;
    if (r.k === "choose") {
      r.fix.forEach(function (j) { d = Math.round((PEOPLE[j].h - w.h[j]) / 0.5); if (d) { t.push("p:" + j); for (q = 0; q < Math.abs(d); q++) t.push(d > 0 ? "hs+" : "hs-"); } });
      return t;
    }
    if (r.k === "group") {
      [0, 1, 2].forEach(function (gi) { t.push("br:" + gi); members(gi).forEach(function (j) { if (w.g[j] !== gi) t.push("p:" + j); }); });
      return t;
    }
    if (r.k === "revise") { t.push("p:" + r.who); d = Math.round((w.h[r.who] - r.to) / 0.5); for (q = 0; q < d; q++) t.push("hs-"); return t; }
    if (r.k === "avg") {
      ACT.forEach(function (a, j) { d = Math.round(avgBox(j)) - w.b[j]; for (q = 0; q < Math.abs(d); q++) t.push("bx:" + j + (d > 0 ? "+" : "-")); });
      return t;
    }
    d = Math.round((SCH[0].s + r.hrs * 60 - w.e[0]) / 15); for (q = 0; q < Math.abs(d); q++) t.push(d > 0 ? "te+" : "te-");
    return t;
  },
  hero: function (g, x, y, wd, hh) {   /* the intro example, drawn only while there is no Gemini picture: sleep strips for the three groups */
    if (IMG.hero) return;
    sampleChip(g, x + 20, y + 16, "sample");
    var bwd = (wd - 130) / 24, base = PEOPLE.map(function (p) { return p.h; });
    [0, 1, 2].forEach(function (gi) {
      var yy = y + 98 + gi * 78, n = Math.round(meanOf(gvals(gi, base)) * 2), k;
      marker(g, GRP[gi].shape, x + 44, yy + 24, 15, GRP[gi].col, "#fff");
      for (k = 0; k < 24; k++) el("rect", { x: x + 90 + k * bwd + 1, y: yy, width: bwd - 2, height: 48, rx: 5, fill: k < n ? SLEEPC : "#fff", stroke: k < n ? SLEEPE : C.hair, "stroke-width": 2 }, g);
    });
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), id = stepId(); BOARD[r.k](g, bw, bh, r, id, S.w, isPick(id));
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "data_project_workspace" });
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
