// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch9_viral_newtools/class6_ch9_punch_and_unfold.html ("Punch and Unfold", M1.S8.T8.C28.2D1; the HTML's own id was class6_ch9_punch_and_unfold).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S8.T8.C28.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Punch and Unfold board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Punch and Unfold"></svg>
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
/* Punch and Unfold · M1.S8.T8.C28.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 9 Symmetry.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper) are generated images (OpenAI gpt-image-2) embedded as WebP; the board's geometry, labels and controls are drawn exactly (a generated picture cannot be exactly symmetric).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M1.S8.T8.C28.2D1", DONE_ID = TOOL_ID + ".DONE";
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
  clearTimers(); animUntil = 0;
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
  if (!S || S.screen !== "walk" || S.closed || !ENG || !ENG.pointer || hitOf(e)) return;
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
  var hasBtn = !S.closed, cw = 1472 - 40 - (hasBtn ? 250 : 0);
  var lay = layoutData(task, cw, ["prompt", "label", "micro"]), th = cardH(lay.lines.length);
  card(g, 64, 108, 1472, th);
  var lh = T[lay.size] * 1.25, ty = 108 + th / 2 - (lay.lines.length - 1) * lh / 2 + T[lay.size] * 0.35;
  lay.lines.forEach(function (ln, i) { txt(g, ln, 92, ty + i * lh, { size: lay.size, fill: C.ink }); });
  if (hasBtn) button(g, "core:check", "Check", 1536 - 24 - 220, 108 + th / 2 - 32, 220, 64, tr("check"), check, { kind: "primary", size: "prompt", disabled: !ready() });
  var wy = 108 + th + 12, hh = 816 - wy, pk = isPick(id), bw = pk ? 1050 : 1472, bh = hh - 28;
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
var SAVE_KEY = "ch9:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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


/* ---------------------------------------------------------------- symmetry kit (shared geometry) */
var D2R = Math.PI / 180;
function nrm(a) { a = a % 360; if (a < 0) a += 360; return a; }
function rotP(p, a) { var c = Math.cos(a * D2R), s = Math.sin(a * D2R); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }   /* y points down, so a positive angle turns CLOCKWISE */
function addP(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
function subP(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
function dotP(a, b) { return a[0] * b[0] + a[1] * b[1]; }
function clampN(v, a, b) { return v < a ? a : v > b ? b : v; }
function ease(t) { t = clampN(t, 0, 1); return t * t * (3 - 2 * t); }
function dirOf(ang) { return [Math.cos(ang * D2R), Math.sin(ang * D2R)]; }                 /* a fold line's direction; 0 = horizontal, 90 = vertical */
function normOf(ang) { return [-Math.sin(ang * D2R), Math.cos(ang * D2R)]; }
function reflectP(p, m, ang) { var u = dirOf(ang), v = subP(p, m), k = 2 * dotP(v, u); return [m[0] + k * u[0] - v[0], m[1] + k * u[1] - v[1]]; }
function pathOf(pts, open) { return pts.map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" ") + (open ? "" : " Z"); }
function pathD(pts) { return pathOf(pts, true); }
function tfm(p, c, a, s) { var q = rotP([p[0] * (s || 1), p[1] * (s || 1)], a || 0); return [c[0] + q[0], c[1] + q[1]]; }
function clipHalf(poly, m, n, sign) {   /* the part of a polygon with sign * (p - m).n >= 0  (Sutherland-Hodgman against one half-plane) */
  var out = [], i, a, b, da, db, t;
  for (i = 0; i < poly.length; i++) {
    a = poly[i]; b = poly[(i + 1) % poly.length];
    da = sign * dotP(subP(a, m), n); db = sign * dotP(subP(b, m), n);
    if (da >= -1e-9) out.push(a);
    if ((da > 1e-9 && db < -1e-9) || (da < -1e-9 && db > 1e-9)) { t = da / (da - db); out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]); }
  }
  return out;
}
function polyArea(pts) { var s = 0, i; for (i = 0; i < pts.length; i++) { var a = pts[i], b = pts[(i + 1) % pts.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; }
function polyCentroid(pts) {
  var A = polyArea(pts), cx = 0, cy = 0, i; if (Math.abs(A) < 1e-9) return [0, 0];
  for (i = 0; i < pts.length; i++) { var a = pts[i], b = pts[(i + 1) % pts.length], k = a[0] * b[1] - b[0] * a[1]; cx += (a[0] + b[0]) * k; cy += (a[1] + b[1]) * k; }
  return [cx / (6 * A), cy / (6 * A)];
}
function samePoly(A, B, tol) {   /* the same outline: every vertex of A lands on a vertex of B and every edge of A on an edge of B */
  tol = tol || 0.7; var n = A.length, i, j, map = [], used = {};
  if (B.length !== n) return false;
  for (i = 0; i < n; i++) {
    var hit = -1; for (j = 0; j < n; j++) if (Math.hypot(A[i][0] - B[j][0], A[i][1] - B[j][1]) < tol) { hit = j; break; }
    if (hit < 0 || used[hit]) return false; used[hit] = 1; map.push(hit);
  }
  for (i = 0; i < n; i++) { var d = Math.abs(map[i] - map[(i + 1) % n]); if (d !== 1 && d !== n - 1) return false; }
  return true;
}

/* the shapes: centred on their own centre of turning (x right, y down), about 190 units from the centre to the farthest corner */
function regular(n, R, start) { var o = [], i; for (i = 0; i < n; i++) o.push(rotP([R, 0], start + i * 360 / n)); return o; }
function pinwheel(k, R, rr, off) { var o = [], i; for (i = 0; i < k; i++) { o.push(rotP([R, 0], i * 360 / k)); o.push(rotP([rr, 0], i * 360 / k + off)); } return o; }
function recentre(pts) { var c = polyCentroid(pts); return pts.map(function (p) { return [p[0] - c[0], p[1] - c[1]]; }); }
var SHAPE = {
  square: { pts: [[-130, -130], [130, -130], [130, 130], [-130, 130]], word: "shSquare", lines: 4, order: 4 },
  rect: { pts: [[-168, -100], [168, -100], [168, 100], [-168, 100]], word: "shRect", lines: 2, order: 2 },
  eqtri: { pts: regular(3, 190, -90), word: "shEqTri", lines: 3, order: 3 },
  isos: { pts: [[0, -170], [125, 85], [-125, 85]], word: "shIsos", lines: 1, order: 1 },
  para: { pts: [[-170, -80], [90, -80], [170, 80], [-90, 80]], word: "shPara", lines: 0, order: 2 },
  hex: { pts: regular(6, 180, 0), word: "shHex", lines: 6, order: 6 },
  circle: { circle: 170, pts: regular(48, 170, 0), word: "shCircle", lines: 99, order: 99 },
  irreg: { pts: recentre([[190, -30], [70, -170], [-110, -130], [-170, 20], [-40, 150], [120, 110]]), word: "shIrreg", lines: 0, order: 1 },
  irreg2: { pts: recentre([[170, -60], [30, -160], [-120, -90], [-150, 70], [-20, 160], [110, 90]]), word: "shIrreg", lines: 0, order: 1 },
  wind4: { pts: pinwheel(4, 190, 62, 55), word: "shWind4", lines: 0, order: 4 },
  wind3: { pts: pinwheel(3, 190, 62, 75), word: "shWind3", lines: 0, order: 3 },
  cross4: { pts: [[-34, -190], [34, -190], [34, -34], [190, -34], [190, 34], [34, 34], [34, 190], [-34, 190], [-34, 34], [-190, 34], [-190, -34], [-34, -34]], word: "shCross", lines: 4, order: 4 }
};
function scaled(sh, k) { return sh.circle ? { circle: sh.circle * k, pts: sh.pts.map(function (p) { return [p[0] * k, p[1] * k]; }) } : { pts: sh.pts.map(function (p) { return [p[0] * k, p[1] * k]; }) }; }
function turnFits(sh, a) {   /* does the shape land on itself when turned by a degrees about its centre? */
  if (sh.circle) return true; var t = nrm(a); if (t < 0.01 || t > 359.99) return true;
  return samePoly(sh.pts.map(function (p) { return rotP(p, a); }), sh.pts, 0.7);
}
function foldFits(sh, m, ang) {   /* does folding along the line through m at angle ang make the two halves match exactly? */
  if (sh.circle) return Math.hypot(m[0], m[1]) < 1;
  return samePoly(sh.pts.map(function (p) { return reflectP(p, m, ang); }), sh.pts, 0.7);
}
function fitAngles(sh, step) { var o = [], a; for (a = step; a <= 360; a += step) if (turnFits(sh, a)) o.push(a); return o; }
function foldAxes(sh, step) { var o = [], a; for (a = 0; a < 180; a += step) if (foldFits(sh, [0, 0], a)) o.push(a); return o; }

/* drawing: a paper shape at (cx, cy), turned a degrees, scaled k */
function paperShape(g, sh, cx, cy, a, k, o) {
  o = o || {}; var grp2 = grp(g, { transform: "translate(" + cx.toFixed(1) + "," + cy.toFixed(1) + ") rotate(" + (a || 0).toFixed(2) + ") scale(" + (k || 1) + ")", opacity: o.op == null ? null : o.op });
  var at = { fill: o.fill || tex(o.tex || "pap_blue"), stroke: o.stroke || C.accentDark, "stroke-width": (o.sw || 4) / (k || 1), "stroke-linejoin": "round", "stroke-dasharray": o.dash || null };
  if (sh.circle) { at.cx = 0; at.cy = 0; at.r = sh.circle; el("circle", at, grp2); } else { at.d = pathOf(sh.pts); el("path", at, grp2); }
  return grp2;
}
function ghostShape(g, sh, cx, cy, k, o) {   /* the dotted outline of where the shape started */
  o = o || {}; var grp2 = grp(g, { transform: "translate(" + cx.toFixed(1) + "," + cy.toFixed(1) + ") scale(" + (k || 1) + ")", "pointer-events": "none" });
  var at = { fill: o.fill || "none", stroke: o.stroke || "#3B2A1E", "stroke-width": (o.sw || 3.5) / (k || 1), "stroke-dasharray": (o.dash || "3 11"), "stroke-linecap": "round", "stroke-linejoin": "round" };
  if (sh.circle) { at.cx = 0; at.cy = 0; at.r = sh.circle; el("circle", at, grp2); } else { at.d = pathOf(sh.pts); el("path", at, grp2); }
  return grp2;
}
function diffMask(g, sd, id, whites, blacks, box, fill, op) {   /* paint fill where a white polygon is and no black one is (SVG mask) */
  var mk = el("mask", { id: id, maskUnits: "userSpaceOnUse", x: box[0], y: box[1], width: box[2], height: box[3] }, sd);
  whites.forEach(function (p) { el("path", { d: pathOf(p), fill: "#fff" }, mk); });
  blacks.forEach(function (p) { el("path", { d: pathOf(p), fill: "#000", stroke: "#000", "stroke-width": 3, "stroke-linejoin": "round" }, mk); });
  el("rect", { x: box[0], y: box[1], width: box[2], height: box[3], fill: fill, "fill-opacity": op, mask: "url(#" + id + ")", "pointer-events": "none" }, g);
}
function centrePin(g, cx, cy, r) {   /* the fixed centre of rotation */
  el("circle", { cx: cx, cy: cy, r: (r || 13) + 5, fill: "#fff", "fill-opacity": 0.9 }, g);
  el("circle", { cx: cx, cy: cy, r: r || 13, fill: C.brand, stroke: "#fff", "stroke-width": 3 }, g);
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
  if (o.disabled) ink = o.kind === "ghost" ? C.accent : "#fff";
  var lw = label ? measure(label, T[o.size || "prompt"]) : 0, gap = label ? 10 : 0, iw = 40, x0 = x + w / 2 - (iw + gap + lw) / 2;
  icon(b, x0 + iw / 2, y + h / 2, ink);
  if (label) txt(b, label, x0 + iw + gap, y + h / 2 + T[o.size || "prompt"] * 0.35, { size: o.size || "prompt", fill: ink });
  return b;
}
function pill2(g, x, y, w, h, text, o) {   /* a rounded readout chip */
  o = o || {}; el("rect", { x: x, y: y, width: w, height: h, rx: h / 2, fill: o.fill || "#fff", stroke: o.stroke || C.hair, "stroke-width": 3 }, g);
  txt(g, text, x + w / 2, y + h / 2 + T[o.size || "label"] * 0.35, { size: o.size || "label", anchor: "middle", fill: o.ink || C.ink, maxw: w - 28, sizes: [o.size || "label", "micro"] });
}
function dLabel(n) { return n + "°"; }
function hole(g, cx, cy, r) {   /* a punched hole: the cloth shows through, with a dark rim and a little shadow */
  el("circle", { cx: cx, cy: cy, r: r + 3, fill: C.edge, "fill-opacity": 0.22 }, g);
  el("circle", { cx: cx, cy: cy, r: r, fill: C.cloth, stroke: C.edge, "stroke-width": 3 }, g);
  el("path", { d: arcPath(cx, cy, r - 3, 200, 340), fill: "none", stroke: C.edge, "stroke-opacity": 0.35, "stroke-width": 3, "stroke-linecap": "round" }, g);
}

/* the fold, drawn: shape sh centred at (cx, cy); the fold line passes through board point m at angle ang; phi 0..PI is how far the flap has swung over */
var FLIP = -1;
function foldDraw(g, sd, uid, sh, cx, cy, m, ang, phi, o) {
  o = o || {}; var u = dirOf(ang), n = normOf(ang), mm = [m[0] - cx, m[1] - cy];   /* work in shape coordinates */
  var pts = sh.pts, stat = clipHalf(pts, mm, n, 1), flap = clipHalf(pts, mm, n, -1), match = o.match, k = Math.cos(phi);
  function board(p) { return [cx + p[0], cy + p[1]]; }
  var statB = stat.map(board), flapB = flap.map(board), refB = flap.map(function (p) { return board(reflectP(p, mm, ang)); });
  var paperFront = tex(o.tex || "pap_blue"), paperBack = tex("pap_n");
  if (phi < 0.001) { el("path", { d: pathOf(pts.map(board)), fill: paperFront, stroke: C.accentDark, "stroke-width": 4, "stroke-linejoin": "round" }, g); return; }   /* not folded: one piece, no seam */
  if (stat.length > 2) el("path", { d: pathOf(statB), fill: paperFront, stroke: C.accentDark, "stroke-width": 4, "stroke-linejoin": "round" }, g);
  if (flap.length > 2) {
    if (phi < 0.001) el("path", { d: pathOf(flapB), fill: paperFront, stroke: C.accentDark, "stroke-width": 4, "stroke-linejoin": "round" }, g);
    else {
      var L00 = u[0] * u[0] + k * n[0] * n[0], L01 = u[0] * u[1] + k * n[0] * n[1], L11 = u[1] * u[1] + k * n[1] * n[1];
      var mb = board(mm), tx = mb[0] - (L00 * mb[0] + L01 * mb[1]), ty = mb[1] - (L01 * mb[0] + L11 * mb[1]);
      var fg = grp(g, { transform: "matrix(" + [L00, L01, L01, L11, tx, ty].map(function (v) { return v.toFixed(5); }).join(" ") + ")" });
      var back = phi > Math.PI / 2, flat = phi >= Math.PI - 0.001;
      el("path", { d: pathOf(flapB), fill: back ? paperBack : paperFront, stroke: C.accentDark, "stroke-width": 4, "stroke-linejoin": "round" }, fg);
      el("path", { d: pathOf(flapB), fill: "#1D2330", "fill-opacity": 0.16 * Math.sin(phi), stroke: "none" }, fg);
    }
  }
  if (flat2(phi) && match === false && stat.length > 2 && flap.length > 2) {
    var box = [cx - 300, cy - 300, 600, 600];
    diffMask(g, sd, uid + "a", [refB], [statB], box, C.coral, 0.9);    /* the flap sticks out past the other half; the blue still showing is the half it does not cover */
  }
  if (flat2(phi) && match === true && stat.length > 2) el("path", { d: pathOf(statB), fill: "none", stroke: C.good, "stroke-width": 8, "stroke-linejoin": "round", "pointer-events": "none" }, g);
}
function flat2(phi) { return phi >= Math.PI - 0.001; }
Object.assign(STR, {   /* shape names every symmetry tool uses */
  shSquare: ["Square", "वर्ग", "ચોરસ"], shRect: ["Rectangle", "आयत", "લંબચોરસ"], shEqTri: ["Equilateral triangle", "समबाहु त्रिभुज", "સમબાજુ ત્રિકોણ"],
  shIsos: ["Isosceles triangle", "समद्विबाहु त्रिभुज", "સમદ્વિબાજુ ત્રિકોણ"], shPara: ["Parallelogram", "समांतर चतुर्भुज", "સમાંતર ચતુષ્કોણ"],
  shHex: ["Regular hexagon", "सम षट्भुज", "સમષટ્કોણ"], shCircle: ["Circle", "वृत्त", "વર્તુળ"], shIrreg: ["Irregular shape", "अनियमित आकृति", "અનિયમિત આકૃતિ"],
  shWind4: ["Windmill", "पवनचक्की", "પવનચક્કી"], shWind3: ["Three-blade windmill", "तीन पंखों की पवनचक्की", "ત્રણ પાંખની પવનચક્કી"], shCross: ["Four-arm figure", "चार भुजाओं की आकृति", "ચાર હાથની આકૃતિ"]
});
Object.assign(STR, { centre: ["Centre", "केंद्र", "કેન્દ્ર"] });
function wrapTxt(g, s, x, y, w, o) {   /* a readout that wraps instead of running off the panel; returns the y after the last line */
  o = o || {}; var size = o.size || "micro", ls = wrapLines(s, w, T[size], REG), lh = (o.lh || 38), i;
  for (i = 0; i < ls.length && i < (o.max || 4); i++) txt(g, ls[i], x, y + i * lh, { size: size, weight: REG, fill: o.fill || C.inkSoft });
  return y + Math.min(ls.length, o.max || 4) * lh;
}
function clipShape(sd, id, sh, cx, cy) {   /* a clip path of the shape, so a fold line is drawn only across the paper */
  var cp = el("clipPath", { id: id }, sd); el("path", { d: pathOf(sh.pts.map(function (p) { return [cx + p[0], cy + p[1]]; })) }, cp); return "url(#" + id + ")";
}
// TITLE: Punch and Unfold
// KEY: punch_and_unfold
// PICS: hero_punch,pap_blue,pap_n

/* ---------------------------------------------------------------- Punch and Unfold: words */
Object.assign(STR, {
  title: ["Punch and Unfold", "छेद करो और खोलो", "કાણું પાડો અને ખોલો"],
  blurb: ["Fold, punch a hole, and predict the pattern.", "मोड़ो, छेद करो और पैटर्न का अनुमान लगाओ।", "વાળો, કાણું પાડો અને પેટર્નનું અનુમાન કરો."],
  finishTitle: ["Folds make mirror patterns", "मोड़ से दर्पण पैटर्न बनते हैं", "વાળાથી અરીસા જેવી પેટર્ન બને છે"],
  tPunch1: ["Fold the sheet vertically, then punch one hole.", "कागज़ को ऊर्ध्वाधर मोड़ो, फिर एक छेद करो।", "કાગળને ઊભો વાળો, પછી એક કાણું પાડો."],
  tPunch2: ["Fold the sheet horizontally, then punch one hole.", "कागज़ को क्षैतिज मोड़ो, फिर एक छेद करो।", "કાગળને આડો વાળો, પછી એક કાણું પાડો."],
  tPunch3: ["Fold the sheet along a diagonal, then punch one hole.", "कागज़ को विकर्ण पर मोड़ो, फिर एक छेद करो।", "કાગળને કર્ણ પર વાળો, પછી એક કાણું પાડો."],
  tPunch4: ["Fold vertically, then horizontally. Punch one hole.", "ऊर्ध्वाधर, फिर क्षैतिज मोड़ो। एक छेद करो।", "ઊભો, પછી આડો વાળો. એક કાણું પાડો."],
  tPred: ["Predict the new holes: tap the dots.", "नए छेदों का अनुमान लगाओ: बिंदु दबाओ।", "નવાં કાણાંનું અનુમાન કરો: બિંદુ દબાવો."],
  tWhich1: ["One punch made these holes. Which fold was used?", "एक छेद से ये छेद बने। कौन-सा मोड़ था?", "એક કાણાંથી આ કાણાં બન્યાં. કયો વાળો હતો?"],
  tWhich2: ["One punch made all four holes. Which folds?", "एक छेद से चारों छेद बने। कौन-से मोड़?", "એક કાણાંથી ચારેય કાણાં બન્યાં. કયા વાળા?"],
  sayFold: ["Choose a fold.", "मोड़ चुनो।", "વાળો પસંદ કરો."],
  sayPunch: ["Tap the paper to punch a hole.", "छेद करने के लिए कागज़ दबाओ।", "કાણું પાડવા કાગળ દબાવો."],
  sayPred: ["Tap the dots where holes will appear.", "जहाँ छेद दिखेंगे वहाँ बिंदु दबाओ।", "જ્યાં કાણાં દેખાશે ત્યાં બિંદુ દબાવો."],
  sayWhich: ["Pick the fold that fits the holes.", "छेदों से मेल खाता मोड़ चुनो।", "કાણાંને બંધબેસતો વાળો પસંદ કરો."],
  mFoldFirst: ["Fold the paper first.", "पहले कागज़ मोड़ो।", "પહેલાં કાગળ વાળો."],
  mWrongFold: ["This task needs another fold. Press Reset.", "इस काम में दूसरा मोड़ चाहिए। रीसेट दबाओ।", "આ કામમાં બીજો વાળો જોઈએ. રીસેટ દબાવો."],
  mPunched: ["Punched through every layer!", "सभी परतों में छेद हो गया!", "બધાં પડમાં કાણું પડી ગયું!"],
  mOutside: ["Punch on the folded paper.", "मुड़े कागज़ पर छेद करो।", "વાળેલા કાગળ પર કાણું પાડો."],
  mCrease: ["Punch away from the fold line.", "मोड़ की रेखा से दूर छेद करो।", "વાળાની રેખાથી દૂર કાણું પાડો."],
  mGhost: ["Tap a dot in the dotted area.", "बिंदीदार क्षेत्र में बिंदु दबाओ।", "ટપકાંવાળા ભાગમાં બિંદુ દબાવો."],
  mFullP: ["Remove one prediction first.", "पहले एक अनुमान हटाओ।", "પહેલાં એક અનુમાન કાઢો."],
  mPred: ["Prediction marked: {a} of {b}.", "अनुमान: {b} में से {a}।", "અનુમાન: {b} માંથી {a}."],
  rightPunch: ["Hole punched. Now predict!", "छेद हो गया। अब अनुमान लगाओ!", "કાણું પડ્યું. હવે અનુમાન કરો!"],
  rightPred: ["Yes! The fold mirrored the hole.", "हाँ! मोड़ ने छेद को दर्पण की तरह दोहराया।", "હા! વાળાએ કાણાંને અરીસાની જેમ ફરી બતાવ્યું."],
  missPred: ["Not quite: check the red rings.", "पूरी तरह नहीं: लाल घेरे देखो।", "બરાબર નહીં: લાલ વર્તુળ જુઓ."],
  missPredFew: ["Not quite: some holes are missing.", "पूरी तरह नहीं: कुछ छेद बाकी हैं।", "બરાબર નહીં: કેટલાંક કાણાં બાકી છે."],
  ansPred: ["The holes sit where the fold mirrors it.", "छेद वहाँ हैं जहाँ मोड़ दर्पण बनाता है।", "કાણાં ત્યાં છે જ્યાં વાળો અરીસો બને છે."],
  rightWhich: ["Yes! That fold mirrors the holes.", "हाँ! वह मोड़ छेदों को दर्पण बनाता है।", "હા! તે વાળો કાણાંને અરીસો બનાવે છે."],
  missWhich: ["Try another fold. Watch the links.", "दूसरा मोड़ आज़माओ। कड़ियाँ देखो।", "બીજો વાળો અજમાવો. કડીઓ જુઓ."],
  ansWhich: ["That fold pairs up every hole.", "वह मोड़ हर छेद की जोड़ी बनाता है।", "તે વાળો દરેક કાણાંની જોડી બનાવે છે."],
  hP1: ["Tap a dot on the folded paper.", "मुड़े कागज़ पर बिंदु दबाओ।", "વાળેલા કાગળ પર બિંદુ દબાવો."],
  hP2: ["Every layer gets the hole.", "हर परत में छेद होता है।", "દરેક પડમાં કાણું પડે છે."],
  hP3: ["Wrong fold? Press Reset and try again.", "ग़लत मोड़? रीसेट दबाकर फिर करो।", "ખોટો વાળો? રીસેટ દબાવી ફરી કરો."],
  hQ1: ["Open it in your mind: the fold is a mirror.", "मन में खोलो: मोड़ एक दर्पण है।", "મનમાં ખોલો: વાળો એક અરીસો છે."],
  hQ2: ["The new hole is as far from the fold.", "नया छेद मोड़ से उतना ही दूर है।", "નવું કાણું વાળાથી એટલું જ દૂર છે."],
  hQ3: ["Tap the gold ring.", "सुनहरे घेरे को दबाओ।", "સોનેરી વર્તુળ દબાવો."],
  hQ4: ["Tap every gold ring, then Check.", "हर सुनहरा घेरा दबाओ, फिर जाँचें।", "દરેક સોનેરી વર્તુળ દબાવો, પછી તપાસો."],
  hW1: ["A fold line is a mirror between holes.", "मोड़ की रेखा छेदों के बीच दर्पण है।", "વાળાની રેખા કાણાં વચ્ચે અરીસો છે."],
  hW2: ["Pick a fold and watch the dashed links.", "कोई मोड़ चुनो और बिंदीदार कड़ियाँ देखो।", "કોઈ વાળો પસંદ કરો અને ટપકાંવાળી કડીઓ જુઓ."],
  w1: ["The folded layers all get the hole.", "मुड़ी सभी परतों में छेद होता है।", "વાળેલાં બધાં પડમાં કાણું પડે છે."],
  w2: ["Unfolded, each hole has a mirror partner.", "खोलने पर हर छेद का दर्पण साथी होता है।", "ખોલતાં દરેક કાણાંનો અરીસા જેવો સાથી હોય છે."],
  oV: ["Vertical", "ऊर्ध्वाधर", "ઊભો"], oH: ["Horizontal", "क्षैतिज", "આડો"], oD1: ["Diagonal 1", "विकर्ण 1", "કર્ણ 1"], oD2: ["Diagonal 2", "विकर्ण 2", "કર્ણ 2"],
  oBoth: ["Both folds", "दोनों मोड़", "બંને વાળા"], oD: ["Diagonal", "विकर्ण", "કર્ણ"],
  reset: ["Reset", "रीसेट", "રીસેટ"], rdHoles: ["Holes now: {n}", "अभी छेद: {n}", "હાલ કાણાં: {n}"], rdPred: ["Predicted {a} of {b}", "{b} में से {a} अनुमान", "{b} માંથી {a} અનુમાન"]
});

/* ---------------------------------------------------------------- the geometry: a unit square sheet, folds through its centre */
var DUR = 850, SZ = 380, GB2 = 572;
var ANG = { V: 90, H: 0, D1: 45, D2: 135 }, FLAP = { V: [-1, 0], H: [0, -1], D1: [1, -1], D2: [-1, -1] };
var PREV = { oV: ["V"], oH: ["H"], oD1: ["D1"], oD2: ["D2"], oBoth: ["V", "H"], oD: ["D1"] };
var RR = [
  { kind: "punch", task: "tPunch1", req: ["V"] }, { kind: "punch", task: "tPunch2", req: ["H"] }, { kind: "punch", task: "tPunch3", req: ["D"] },
  { kind: "punch", task: "tPunch4", req: ["V", "H"] },
  { kind: "pick", task: "tWhich1", holes: [[1, 3], [3, 1]], opts: ["oV", "oH", "oD1", "oD2"], ans: "oD1" },
  { kind: "pick", task: "tWhich2", holes: [[1, 1], [6, 1], [1, 6], [6, 6]], opts: ["oV", "oH", "oBoth", "oD"], ans: "oBoth" }
];
function gc(i) { return (i + 0.5) / 8 - 0.5; }
function inPoly(p, poly) { var c = false, i, j; for (i = 0, j = poly.length - 1; i < poly.length; j = i++) { var a = poly[i], b = poly[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
function cellsOf(folds) {   /* the pieces of the sheet that move together; the one that never moves is the folded paper you see */
  var cells = [{ poly: [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]], moves: [] }];
  folds.forEach(function (f) {
    var next = [];
    cells.forEach(function (c) {
      var ang = ANG[f.type], fp = FLAP[f.type], j;
      for (j = c.moves.length - 1; j >= 0; j--) if (c.moves[j]) { var bj = ANG[folds[j].type]; ang = 2 * bj - ang; fp = reflectP(fp, [0, 0], bj); }
      var n = normOf(ang), sg = dotP(fp, n) >= 0 ? 1 : -1, fl = clipHalf(c.poly, [0, 0], n, sg), st = clipHalf(c.poly, [0, 0], n, -sg);
      if (Math.abs(polyArea(st)) > 1e-4) next.push({ poly: st, moves: c.moves.concat([false]) });
      if (Math.abs(polyArea(fl)) > 1e-4) next.push({ poly: fl, moves: c.moves.concat([true]) });
    });
    cells = next;
  });
  return cells;
}
function staticCell(cells) { return cells.filter(function (c) { return !c.moves.some(Boolean); })[0] || cells[0]; }
function holeIn(c, folds, h) { var p = h.slice(), k; for (k = folds.length - 1; k >= 0; k--) if (c.moves[k]) p = reflectP(p, [0, 0], ANG[folds[k].type]); return p; }
function onCrease(folds, p) { return folds.some(function (f) { return Math.abs(dotP(p, normOf(ANG[f.type]))) < 0.003; }); }
function busy(w) { return w.folds.some(function (f) { return f.t0 && now() - f.t0 < DUR + 60; }); }   /* a fold is still swinging */
function foldPhi(f) { if (!f.t0) return Math.PI; return Math.PI * ease((now() - f.t0) / DUR); }
function fam(t) { return t === "D1" || t === "D2" ? "D" : t; }
function complete(w, r) {
  if (w.folds.length !== r.req.length) return false;
  var a = w.folds.map(function (f) { return fam(f.type); }).sort().join(), b = r.req.slice().sort().join(); return a === b;
}
function images(w) { var cs = cellsOf(w.folds); return cs.map(function (c) { return holeIn(c, w.folds, w.hole); }); }
function targets(w) {   /* the holes the fold makes beyond the one punched: unit-square coordinates */
  var cs = cellsOf(w.folds), sc = staticCell(cs);
  return cs.filter(function (c) { return c !== sc; }).map(function (c) { return holeIn(c, w.folds, w.hole); });
}
function sameU(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.01; }
function gridPts() { var o = [], i, j; for (i = 0; i < 8; i++) for (j = 0; j < 8; j++) o.push([gc(i), gc(j)]); return o; }
function matrixOf(type, phi) {
  var a = ANG[type], u = dirOf(a), n = normOf(a), k = Math.cos(phi);
  return "matrix(" + [u[0] * u[0] + k * n[0] * n[0], u[0] * u[1] + k * n[0] * n[1], u[0] * u[1] + k * n[0] * n[1], u[1] * u[1] + k * n[1] * n[1], 0, 0].map(function (v) { return v.toFixed(5); }).join(" ") + ")";
}
function foldIcon(g, cx, cy, type, col) {
  var s = 22, u = dirOf(ANG[type]), L = type.charAt(0) === "D" ? s * 1.41 : s;
  el("rect", { x: cx - s, y: cy - s, width: 2 * s, height: 2 * s, rx: 4, fill: "none", stroke: col, "stroke-width": 4 }, g);
  el("line", { x1: cx - u[0] * L, y1: cy - u[1] * L, x2: cx + u[0] * L, y2: cy + u[1] * L, stroke: col, "stroke-width": 4, "stroke-dasharray": "5 5" }, g);
}
function addFold(w, r, type) {
  if (busy(w) || w.folds.length >= r.req.length) return;
  if (w.folds.some(function (f) { return f.type === type; })) return;
  if (r.req.length === 2 && type.charAt(0) === "D") return;
  w.folds.push({ type: type, t0: now() }); w.hole = null; w.pred = []; sfx.fold(); tween(DUR);
  later(DUR + 60, function () {
    if (S.pill.kind === "hint") return;
    if (complete(w, r)) say(tr("sayPunch")); else if (w.folds.length >= r.req.length) say(tr("mWrongFold"), "info"); else say(tr("sayFold"));
    invalidate();
  });
}
function nearest(pts, p, maxd) { var best = null, bd = maxd, i; for (i = 0; i < pts.length; i++) { var d = Math.hypot(pts[i][0] - p[0], pts[i][1] - p[1]); if (d < bd) { bd = d; best = pts[i]; } } return best; }

ENG = {
  rounds: RR,
  steps: function (r) { return r.kind === "pick" ? ["pick"] : ["punch", "predict"]; },
  reset: function () { return { folds: [], hole: null, pred: [], flag: false, unfoldAt: 0, ring: 0 }; },
  task: function (r, id) { return tr(id === "predict" ? "tPred" : r.task); },
  say: function (r, id, w) { return tr(id === "pick" ? "sayWhich" : id === "predict" ? "sayPred" : complete(w, r) ? "sayPunch" : "sayFold"); },
  pts: function (id) { return id === "punch" ? [10, 10] : id === "predict" ? [60, 30] : [40, 20]; },
  ready: function (r, id, w) {
    if (id === "punch") return complete(w, r) && !!w.hole && !busy(w);
    return w.pred.length === targets(w).length;
  },
  judge: function (r, id, w) {
    if (id === "punch") return null;
    var ex = targets(w), wrong = w.pred.filter(function (p) { return !ex.some(function (q) { return sameU(p, q); }); }).length;
    var miss = ex.filter(function (q) { return !w.pred.some(function (p) { return sameU(p, q); }); }).length;
    if (!wrong && !miss) return null; w.flag = true; return { wrong: wrong, miss: miss };
  },
  reveal: function () {},
  pick: function (r) { return { opts: r.opts.map(function (k) { return tr(k); }), ans: tr(r.ans) }; },
  truth: function (r, w) { return r.kind === "pick" ? tr(r.ans) : ""; },
  msg: function (r, id, kind, j) {
    if (id === "punch") return tr("rightPunch");
    if (id === "pick") return tr(kind === "right" ? "rightWhich" : kind === "ans" ? "ansWhich" : "missWhich");
    if (kind === "right") return tr("rightPred"); if (kind === "ans") return tr("ansPred");
    return tr(j && j.wrong ? "missPred" : "missPredFew");
  },
  hints: function (r, id) {
    if (id === "pick") return [tr("hW1"), tr("hW2")];
    if (id === "predict") return [tr("hQ1"), tr("hQ2"), tr("hQ3"), tr("hQ4")];
    return [tr("hP1"), tr("hP2"), tr("hP3")];
  },
  onHint: function (r, id, w, rung) { if (id === "predict") { if (rung === 2) w.ring = 1; if (rung === 3) w.ring = 9; } },
  working: function () { return [tr("w1"), tr("w2")]; },
  snap: function (r, w) { return { folds: w.folds.map(function (f) { return f.type; }), hole: w.hole, predicted: w.pred.length }; },
  solve: function (r, id, w) {
    if (id === "punch") {
      w.folds = r.req.map(function (t) { return { type: t === "D" ? "D2" : t, t0: 0 }; });
      var sc = staticCell(cellsOf(w.folds)); w.hole = gridPts().filter(function (p) { return inPoly(p, sc.poly) && !onCrease(w.folds, p); })[2];
    } else if (id === "predict") w.pred = targets(w);
  },
  wrong: function (r, id, w) { if (id === "predict") { var t = targets(w)[0]; w.pred = [[-t[0], t[1] === 0 ? 0.1 : -t[1] * 0.5]]; if (sameU(w.pred[0], t)) w.pred = [[0.4375, 0.4375]]; } },
  introArt: function (g, x, y, w, h) {
    var cx = x + w / 2, cy = y + h / 2; paperShape(g, SHAPE.square, cx, cy, 0, 0.7);
    [[-70, -60], [70, -60], [-70, 60], [70, 60]].forEach(function (p) { hole(g, cx + p[0], cy + p[1], 20); });
  },
  pointer: function (kind, x, y, name, moved) {
    if (kind !== "up" || moved || busy(S.w)) return;
    var r = roundOf(), w = S.w, id = stepId(); if (r.kind === "pick") return;
    var p = [(x - LG3.cx) / SZ, (y - LG3.cy) / SZ], cs = cellsOf(w.folds), sc = staticCell(cs);
    if (id === "punch") {
      if (!complete(w, r)) { sfx.miss(); say(tr(w.folds.length >= r.req.length ? "mWrongFold" : "mFoldFirst"), "info"); return; }
      var c = nearest(gridPts(), p, 0.08);
      if (!c || !inPoly(c, sc.poly)) { sfx.miss(); say(tr("mOutside"), "info"); return; }
      if (onCrease(w.folds, c)) { sfx.miss(); say(tr("mCrease"), "info"); return; }
      w.hole = c; sfx.pop(); say(tr("mPunched"), "good"); return;
    }
    var q = nearest(gridPts().filter(function (u) { return !inPoly(u, sc.poly) && !onCrease(w.folds, u); }), p, 0.08), i;
    if (!q) { sfx.miss(); say(tr("mGhost"), "info"); return; }
    for (i = 0; i < w.pred.length; i++) if (sameU(w.pred[i], q)) { w.pred.splice(i, 1); w.flag = false; sfx.tick(); return; }
    if (w.pred.length >= targets(w).length) { sfx.miss(); say(tr("mFullP"), "info"); return; }
    w.pred.push(q); w.flag = false; sfx.pop(); say(tr("mPred", { a: w.pred.length, b: targets(w).length }), "info");
  },
  draw: function (g, bw, bh, sd) {
    var r = roundOf(), w = S.w, id = stepId(), closed = S.closed, isPick = r.kind === "pick";
    SZ = Math.min(380, bh - 104); GB2 = bh;
    var cx = isPick ? bw / 2 : (bw - 330) / 2, cy = bh / 2, px = bw - 330, hr = SZ * 0.043, i, K = w.folds.length;
    LG3.cx = cx; LG3.cy = cy;
    function P(p) { return [cx + p[0] * SZ, cy + p[1] * SZ]; }
    if (isPick) {   /* an opened sheet with holes; the chosen fold is drawn over it, with a link between each pair it explains */
      var sq = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].map(P);
      el("path", { d: pathOf(sq), fill: tex("pap_blue"), stroke: C.accentDark, "stroke-width": 4, "stroke-linejoin": "round" }, g);
      var hs = r.holes.map(function (c) { return [gc(c[0]), gc(c[1])]; });
      var key = closed ? r.ans : S.chosen != null ? r.opts[S.chosen] : null;
      if (key) PREV[key].forEach(function (t) {
        var u = dirOf(ANG[t]), a = ANG[t];
        el("line", { x1: cx - u[0] * SZ * 0.64, y1: cy - u[1] * SZ * 0.64, x2: cx + u[0] * SZ * 0.64, y2: cy + u[1] * SZ * 0.64, stroke: "#fff", "stroke-width": 5, "stroke-dasharray": "4 12", "stroke-linecap": "round" }, g);
        hs.forEach(function (p) {
          var q = reflectP(p, [0, 0], a), ok = hs.some(function (o) { return sameU(o, q); });
          if (ok && (p[0] < q[0] || (p[0] === q[0] && p[1] < q[1]))) { var A = P(p), B = P(q); el("line", { x1: A[0], y1: A[1], x2: B[0], y2: B[1], stroke: C.good, "stroke-width": 5, "stroke-dasharray": "10 8", "stroke-linecap": "round" }, g); }
          if (!ok) { var Z = P(p); el("circle", { cx: Z[0], cy: Z[1], r: hr + 12, fill: "none", stroke: C.coral, "stroke-width": 5, "stroke-dasharray": "4 6" }, g); }
        });
      });
      hs.forEach(function (p) { var Z = P(p); hole(g, Z[0], Z[1], hr); });
      return;
    }
    var cells = cellsOf(w.folds), sc = staticCell(cells), phis = [];
    if (closed && K && !w.unfoldAt) { w.unfoldAt = now() + 450; tween(K * DUR + 900); }
    for (i = 0; i < K; i++) {
      if (closed) { var off = (K - 1 - i) * DUR, e = w.unfoldAt ? clampN((now() - w.unfoldAt - off) / DUR, 0, 1) : 0; phis.push(Math.PI * (1 - ease(e))); }
      else phis.push(foldPhi(w.folds[i]));
    }
    var shown = id === "predict" && !closed, flat = phis.every(function (p) { return p < 0.001; });
    if (shown) {   /* the sheet's full outline, where the folded-over parts used to be */
      el("path", { d: pathOf([[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].map(P)), fill: "#FFFDF4", "fill-opacity": 0.6, stroke: "#3B2A1E", "stroke-width": 3.5, "stroke-dasharray": "3 11", "stroke-linecap": "round" }, g);
      gridPts().forEach(function (u) { if (!inPoly(u, sc.poly) && !onCrease(w.folds, u)) { var Z = P(u); el("circle", { cx: Z[0], cy: Z[1], r: 5, fill: "#CDBE96" }, g); } });
    }
    if (flat && (K === 0 || closed)) {   /* an opened sheet: one piece, with its fold lines faint */
      el("path", { d: pathOf([[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].map(P)), fill: tex("pap_blue"), stroke: C.accentDark, "stroke-width": 4, "stroke-linejoin": "round" }, g);
      w.folds.forEach(function (f) { var u = dirOf(ANG[f.type]); el("line", { x1: cx - u[0] * SZ * (f.type.charAt(0) === "D" ? 0.707 : 0.5), y1: cy - u[1] * SZ * (f.type.charAt(0) === "D" ? 0.707 : 0.5), x2: cx + u[0] * SZ * (f.type.charAt(0) === "D" ? 0.707 : 0.5), y2: cy + u[1] * SZ * (f.type.charAt(0) === "D" ? 0.707 : 0.5), stroke: "#fff", "stroke-opacity": 0.55, "stroke-width": 3, "stroke-dasharray": "4 10" }, g); });
      if (w.hole) images(w).forEach(function (h) { var Z = P(h); hole(g, Z[0], Z[1], hr); });
    } else {
      var order = cells.map(function (c) { return { c: c, rank: c.moves.reduce(function (a, m, k) { return a + (m && phis[k] > 0.001 ? 1 : 0); }, 0) * 10 + c.moves.filter(Boolean).length }; });
      order.sort(function (a, b) { return a.rank - b.rank; });
      order.forEach(function (o) {
        var c = o.c, ms = [], flips = 0, shade = 0, k;
        for (k = 0; k < K; k++) if (c.moves[k]) { ms.push(matrixOf(w.folds[k].type, phis[k])); if (phis[k] > Math.PI / 2) flips++; shade += 0.14 * Math.sin(phis[k]); }
        var cg = grp(g, { transform: "translate(" + cx.toFixed(1) + "," + cy.toFixed(1) + ") " + ms.reverse().join(" ") });
        var poly = c.poly.map(function (p) { return [p[0] * SZ, p[1] * SZ]; });
        el("path", { d: pathOf(poly), fill: flips % 2 ? tex("pap_n") : tex("pap_blue"), stroke: C.accentDark, "stroke-width": 4, "stroke-linejoin": "round" }, cg);
        if (shade > 0.005) el("path", { d: pathOf(poly), fill: "#1D2330", "fill-opacity": shade, stroke: "none" }, cg);
        if (w.hole) { var h = holeIn(c, w.folds, w.hole); hole(cg, h[0] * SZ, h[1] * SZ, hr); }
      });
    }
    if (id === "punch" && !closed && complete(w, r) && !w.hole && !busy(w)) {   /* where a hole can go */
      gridPts().forEach(function (u) { if (inPoly(u, sc.poly) && !onCrease(w.folds, u)) { var Z = P(u); el("circle", { cx: Z[0], cy: Z[1], r: 5.5, fill: C.accentDark, "fill-opacity": 0.45 }, g); } });
    }
    /* predictions, and how they came out */
    var ex = w.hole ? targets(w) : [];
    w.pred.forEach(function (p) {
      var Z = P(p), good = ex.some(function (q) { return sameU(p, q); }), show = closed || w.flag;
      if (show) el("circle", { cx: Z[0], cy: Z[1], r: hr + 11, fill: "none", stroke: good ? C.good : C.coralDark, "stroke-width": 6, "stroke-dasharray": good ? null : "5 7" }, g);
      else { el("circle", { cx: Z[0], cy: Z[1], r: hr, fill: "#fff", "fill-opacity": 0.7, stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "5 6" }, g); txt(g, "?", Z[0], Z[1] + 11, { size: "micro", anchor: "middle", fill: C.purple }); }
    });
    if (w.ring && !closed && id === "predict") ex.filter(function (q) { return !w.pred.some(function (p) { return sameU(p, q); }); }).slice(0, w.ring).forEach(function (q) { var Z = P(q); el("circle", { cx: Z[0], cy: Z[1], r: hr + 14, fill: "none", stroke: "#F2B632", "stroke-width": 6, "stroke-dasharray": "3 8", "stroke-linecap": "round" }, g); });
    /* the panel: four folds, reset, a count */
    var locked = closed || id !== "punch", types = ["V", "H", "D1", "D2"];
    types.forEach(function (t, k) {
      var used = w.folds.some(function (f) { return f.type === t; }), off = locked || (r.req.length === 2 && t.charAt(0) === "D") || used || w.folds.length >= r.req.length;
      var b = bbtn(g, "fold" + t, "Fold " + t, px + (k % 2) * 160, 40 + Math.floor(k / 2) * 116, 140, 104, null, function () { addFold(w, r, t); }, { kind: "ghost", selected: used, disabled: off && !used, size: "label" });
      foldIcon(b, px + (k % 2) * 160 + 70, 40 + Math.floor(k / 2) * 116 + 52, t, used ? C.accentDark : C.accent);
    });
    bbtn(g, "reset", "Reset", px, 272, 300, 104, tr("reset"), function () { w.folds = []; w.hole = null; w.pred = []; w.flag = false; w.ring = 0; sfx.tick(); say(tr("sayFold"), "info"); }, { kind: "ghost", size: "prompt", disabled: locked || !w.folds.length });
    if (w.hole && id === "punch" && !closed) txt(g, tr("rdHoles", { n: 1 }), px, 420, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 300 });
    if (w.hole && closed) txt(g, tr("rdHoles", { n: images(w).length }), px, 420, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 300 });
    if (id === "predict" && w.hole && !closed) txt(g, tr("rdPred", { a: w.pred.length, b: targets(w).length }), px, 420, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 300 });
  },
  pillKeys: { sayFold: 0, sayPunch: 0, sayPred: 0, sayWhich: 0, mFoldFirst: 0, mWrongFold: 0, mPunched: 0, mOutside: 0, mCrease: 0, mGhost: 0, mFullP: 0, mPred: { a: 3, b: 3 },
    rightPunch: 0, rightPred: 0, missPred: 0, missPredFew: 0, ansPred: 0, rightWhich: 0, missWhich: 0, ansWhich: 0, hP1: 0, hP2: 0, hP3: 0, hQ1: 0, hQ2: 0, hQ3: 0, hQ4: 0, hW1: 0, hW2: 0 }
};
var LG3 = { cx: 0, cy: 0 };

SESSION = ENG.rounds.length;
if (qs.get("test") === "1") window.__test = {   /* for the check scripts only */
  steps: function () { return stepsOf(); }, step: function () { return stepId(); }, rounds: function () { return SESSION; },
  answer: function () { return ENG.pick(roundOf(), stepId()).ans; },
  solve: function () { if (ENG.solve) ENG.solve(roundOf(), stepId(), S.w); invalidate(); },   /* put the board in a right state for this step */
  wrong: function () { if (ENG.wrong) ENG.wrong(roundOf(), stepId(), S.w); invalidate(); },
  S: function () { return S; }, snap: snapshot, str: STR, pillMsgs: function () { return ENG.pillKeys || []; }, measure: measure, layoutData: layoutData, T: T, tr: tr, setLang: setLang
};
S = freshState(false);
resumeProgress();
render();
/* the start page is shown; the Start button (or the host's start()) begins */
post({ type: "ready", toolId: TOOL_ID, toolKey: "punch_and_unfold" });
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
