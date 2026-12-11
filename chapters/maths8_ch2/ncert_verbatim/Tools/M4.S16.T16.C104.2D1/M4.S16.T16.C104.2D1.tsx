// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch2_viral_newtools/class8_ch2_zero_exponent_staircase.html ("Zero Exponent Staircase", M4.S16.T16.C104.2D1; the HTML's own id was class8_ch2_zero_exponent_staircase).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S16.T16.C104.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Zero Exponent Staircase board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Zero Exponent Staircase"></svg>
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
/* Zero Exponent Staircase · M4.S16.T16.C104.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 14 Area.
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
var TOOL_ID = "M4.S16.T16.C104.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch2:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Zero Exponent Staircase
// KEY: zero_exponent_staircase
// PICS: hero_stairs

/* NCERT Ganita Prakash Grade 8 ch 2 "Power Play" (plan v34, slot C82): why a power with exponent 0 is 1.
   Learning object: a STAIRCASE OF VALUE CARDS going down to the right. Every arrow between two cards says "÷ base". The child drags the next card into its
   slot (its arrow draws itself first), types the value the arrow forces, changes the base, tries base 1 (flat) and base 0 (blocked), carries the staircase
   below 1 into fractions, and finally fills, multiplies, orders and adds with it. The value at the exponent 0 is never shown before the child has typed it;
   a value that breaks the rule is refused with the arrow lit and the right number is not given. Every value is exact (BigInt). */
Object.assign(STR, {
  title: ["Zero Exponent Staircase", "शून्य घातांक की सीढ़ी", "શૂન્ય ઘાતાંકની સીડી"],
  blurb: ["Divide step by step. See where the staircase lands.", "हर पायदान पर भाग दो। देखो सीढ़ी कहाँ उतरती है।", "દરેક પગથિયે ભાગો. જુઓ સીડી ક્યાં ઊતરે છે."],
  finishTitle: ["Staircases that land on 1", "1 पर उतरने वाली सीढ़ियाँ", "1 પર ઊતરતી સીડીઓ"],
  baseW: ["Base {b}", "आधार {b}", "આધાર {b}"], blockedW: ["blocked", "रुका", "અટક્યો"], goLower: ["Go lower", "नीचे चलो", "નીચે ચાલો"],
  totalW: ["Total", "योग", "સરવાળો"], smallW: ["Smallest", "सबसे छोटा", "સૌથી નાનું"], bigW: ["Largest", "सबसे बड़ा", "સૌથી મોટું"],
  oTrue: ["True", "सही", "સાચું"], oFalse: ["False", "गलत", "ખોટું"], oSmall: ["Too small", "बहुत छोटा", "બહુ નાનો"], oDiv0: ["÷ 0 has no value", "÷ 0 का मान नहीं", "÷ 0 નું મૂલ્ય નથી"],
  oLands0: ["It lands on 0", "यह 0 पर उतरता है", "તે 0 પર ઊતરે છે"], oNone: ["Nothing", "कुछ नहीं", "કંઈ નહીં"],
  bk1: ["Dividing by 0 has no value.", "0 से भाग देने का कोई मान नहीं होता।", "0 વડે ભાગવાનું કોઈ મૂલ્ય નથી."],
  bk2: ["So there is no next step.", "इसलिए अगला पायदान नहीं बनता।", "એટલે આગળનું પગથિયું બનતું નથી."],
  bk3: ["0 to the power 0 is not defined here.", "यहाँ 0 की घात 0 परिभाषित नहीं है।", "અહીં 0 નો ઘાત 0 વ્યાખ્યાયિત નથી."],
  clCap: ["A zero exponent takes the number away.", "शून्य घातांक संख्या को हटा देता है।", "શૂન્ય ઘાતાંક સંખ્યાને હટાવી દે છે."],
  /* the task card */
  tDrop: ["Drag the next step into its slot.", "अगला पायदान उसके खाने में खींचो।", "આગળનું પગથિયું તેના ખાનામાં ખેંચો."],
  tType: ["Type the value of the new step.", "नए पायदान का मान लिखो।", "નવા પગથિયાનું મૂલ્ય લખો."],
  tPickA: ["What does the step at exponent 0 read?", "घातांक 0 वाला पायदान क्या दिखाता है?", "ઘાતાંક 0 વાળું પગથિયું શું બતાવે છે?"],
  tBase: ["Try base {a}, then base {c}. Watch the end.", "आधार {a} आज़माओ, फिर आधार {c}। अंत देखो।", "આધાર {a} અજમાવો, પછી આધાર {c}. અંત જુઓ."],
  tPickPred: ["Base {b} is next. Where will it land?", "अब आधार {b} है। यह कहाँ उतरेगा?", "હવે આધાર {b} છે. તે ક્યાં ઊતરશે?"],
  tEdge: ["Try base 1, then base 0.", "आधार 1 आज़माओ, फिर आधार 0।", "આધાર 1 અજમાવો, પછી આધાર 0."],
  tPickFlat: ["This staircase is flat, so it is broken.", "यह सीढ़ी सपाट है, इसलिए टूटी है।", "આ સીડી સપાટ છે, એટલે તૂટેલી છે."],
  tPickZero: ["Why is base 0 blocked?", "आधार 0 क्यों रोका गया है?", "આધાર 0 કેમ અટકાવ્યો છે?"],
  tExtend: ["Go below 1. Press Go lower twice.", "1 के नीचे चलो। 'नीचे चलो' दो बार दबाओ।", "1 ની નીચે જાઓ. 'નીચે ચાલો' બે વાર દબાવો."],
  tPickNext: ["A student says it stops at 1. What is next?", "एक छात्र कहता है 1 पर रुक जाती है। आगे क्या?", "એક વિદ્યાર્થી કહે છે 1 પર અટકે છે. આગળ શું?"],
  tFill: ["Fill the stairs. Type each empty box.", "सीढ़ी भरो। हर खाली खाना भरो।", "સીડી ભરો. દરેક ખાલી ખાનું ભરો."],
  tProd: ["Work out the product on the board.", "बोर्ड पर दिया गुणनफल निकालो।", "બોર્ડ પરનો ગુણાકાર શોધો."],
  tOrder: ["Tap the powers from smallest to largest.", "घातों को छोटे से बड़े क्रम में दबाओ।", "ઘાતને નાનાથી મોટા ક્રમમાં ટેપ કરો."],
  tSum: ["Add all the steps. Type the total.", "सभी पायदान जोड़ो। योग लिखो।", "બધાં પગથિયાં ઉમેરો. સરવાળો લખો."],
  tPickClaim: ["True or false? Test this claim.", "सही या गलत? इस दावे को जाँचो।", "સાચું કે ખોટું? આ દાવો ચકાસો."],
  /* the message pill: say (s), soft messages (m), right (r), miss (x), answer (a). Every one stays under 45 characters in every language. */
  sDrop: ["Grab the card. Drop it in the slot.", "कार्ड पकड़ो। उसे खाने में छोड़ो।", "કાર્ડ પકડો. તેને ખાનામાં મૂકો."],
  mDock: ["The ÷ {b} arrow drew itself.", "÷ {b} का तीर अपने आप बन गया।", "÷ {b} નું તીર જાતે દોરાયું."],
  mFar: ["Drop it in the empty slot.", "इसे खाली खाने में छोड़ो।", "તેને ખાલી ખાનામાં મૂકો."],
  rDrop: ["Card placed. Now give it a value.", "कार्ड रखा गया। अब इसे मान दो।", "કાર્ડ મૂકાયું. હવે તેને મૂલ્ય આપો."],
  sType: ["Follow the ÷ {b} arrow. Type the value.", "÷ {b} का तीर देखो। मान लिखो।", "÷ {b} નું તીર જુઓ. મૂલ્ય લખો."],
  rType: ["Yes! {p} ÷ {b} = {v}.", "हाँ! {p} ÷ {b} = {v}।", "હા! {p} ÷ {b} = {v}."],
  xType: ["That breaks the rule. Check the arrow.", "यह नियम तोड़ता है। तीर देखो।", "આ નિયમ તોડે છે. તીર જુઓ."],
  aType: ["The arrow says {p} ÷ {b} = {v}.", "तीर कहता है {p} ÷ {b} = {v}।", "તીર કહે છે {p} ÷ {b} = {v}."],
  sPickA: ["Look at the landing. Pick its value.", "उतरने की जगह देखो। मान चुनो।", "ઊતરવાની જગ્યા જુઓ. મૂલ્ય પસંદ કરો."],
  rPickA: ["Yes! {b} ÷ {b} = 1, whatever {b} is.", "हाँ! {b} ÷ {b} = 1, चाहे {b} कुछ भी हो।", "હા! {b} ÷ {b} = 1, {b} ગમે તે હોય."],
  xPickA: ["Follow the last arrow once more.", "आख़िरी तीर को एक बार और देखो।", "છેલ્લું તીર ફરી જુઓ."],
  xPickA0: ["A zero exponent does not remove it.", "शून्य घातांक संख्या को नहीं हटाता।", "શૂન્ય ઘાતાંક સંખ્યાને હટાવતો નથી."],
  xPickAb: ["Not {b}: the arrow still divides by {b}.", "{b} नहीं: तीर अब भी {b} से भाग देता है।", "{b} નહીં: તીર હજી {b} વડે ભાગે છે."],
  aPickA: ["The landing is {b} ÷ {b} = 1.", "उतरने का मान {b} ÷ {b} = 1 है।", "ઊતરવાનું મૂલ્ય {b} ÷ {b} = 1 છે."],
  sBase: ["Tap a base. Watch the bottom card.", "एक आधार दबाओ। नीचे का कार्ड देखो।", "એક આધાર દબાવો. નીચેનું કાર્ડ જુઓ."],
  mBase: ["Base {b}: it lands on {v}.", "आधार {b}: यह {v} पर उतरता है।", "આધાર {b}: તે {v} પર ઊતરે છે."],
  rBase: ["Every base landed on 1!", "हर आधार 1 पर उतरा!", "દરેક આધાર 1 પર ઊતર્યો!"],
  sPickPred: ["Think first. Then pick where it lands.", "पहले सोचो। फिर चुनो कहाँ उतरेगा।", "પહેલાં વિચારો. પછી પસંદ કરો ક્યાં ઊતરશે."],
  rPickPred: ["Yes! Base {b} lands on 1 too.", "हाँ! आधार {b} भी 1 पर उतरता है।", "હા! આધાર {b} પણ 1 પર ઊતરે છે."],
  xPickPred: ["Look at the bases you tried.", "आज़माए हुए आधार फिर देखो।", "અજમાવેલા આધાર ફરી જુઓ."],
  xPickPredB: ["The base is not the landing.", "आधार ही उतरने का मान नहीं है।", "આધાર એ ઊતરવાનું મૂલ્ય નથી."],
  xPickPred0: ["No step divides down to 0.", "कोई पायदान भाग देकर 0 नहीं बनता।", "કોઈ પગથિયું ભાગીને 0 બનતું નથી."],
  aPickPred: ["Base {b} lands on {b} ÷ {b} = 1.", "आधार {b} पर {b} ÷ {b} = 1 मिलता है।", "આધાર {b} પર {b} ÷ {b} = 1 મળે છે."],
  sEdge: ["Tap base 1, then base 0.", "आधार 1 दबाओ, फिर आधार 0।", "આધાર 1 દબાવો, પછી આધાર 0."],
  mOne: ["Flat, but it still lands on 1.", "सपाट है, फिर भी 1 पर उतरती है।", "સપાટ છે, છતાં 1 પર ઊતરે છે."],
  mZero: ["Blocked: ÷ 0 has no value.", "रुका: ÷ 0 का कोई मान नहीं।", "અટક્યું: ÷ 0 નું કોઈ મૂલ્ય નથી."],
  rEdge: ["Base 1 is flat. Base 0 is blocked.", "आधार 1 सपाट है। आधार 0 रुका है।", "આધાર 1 સપાટ છે. આધાર 0 અટક્યો છે."],
  sPickFlat: ["Is dividing by 1 a broken rule?", "क्या 1 से भाग देना नियम तोड़ना है?", "શું 1 વડે ભાગવું નિયમ તોડવો છે?"],
  rPickFlat: ["False: 1 ÷ 1 = 1, so it stays flat.", "गलत: 1 ÷ 1 = 1, इसलिए सपाट रहती है।", "ખોટું: 1 ÷ 1 = 1, એટલે સપાટ રહે છે."],
  xPickFlat: ["÷ 1 changes nothing. The rule holds.", "÷ 1 कुछ नहीं बदलता। नियम सही है।", "÷ 1 કંઈ બદલતું નથી. નિયમ સાચો છે."],
  sPickZero: ["Think about the ÷ 0 arrow.", "÷ 0 वाले तीर के बारे में सोचो।", "÷ 0 વાળા તીર વિશે વિચારો."],
  rPickZero: ["Yes: no value, so no next step.", "हाँ: मान नहीं, तो अगला पायदान नहीं।", "હા: મૂલ્ય નથી, એટલે આગળ પગથિયું નથી."],
  xPickZero: ["Look at what each step needs.", "देखो हर पायदान को क्या चाहिए।", "જુઓ દરેક પગથિયાને શું જોઈએ."],
  xPickZeroS: ["It is not about size. Think ÷.", "बात आकार की नहीं है। भाग सोचो।", "વાત કદની નથી. ભાગાકાર વિચારો."],
  xPickZero0: ["No step gets built, so none lands.", "कोई पायदान बनता ही नहीं, तो उतरेगा कैसे?", "કોઈ પગથિયું બનતું જ નથી, તો ઊતરે કેમ?"],
  sExtend: ["Press Go lower. The rule still works.", "नीचे चलो दबाओ। नियम अब भी चलता है।", "નીચે ચાલો દબાવો. નિયમ હજી ચાલે છે."],
  mExtend: ["÷ {b} again: {v}.", "फिर ÷ {b}: {v}।", "ફરી ÷ {b}: {v}."],
  rExtend: ["The stairs go on below 1!", "सीढ़ी 1 के नीचे भी चलती है!", "સીડી 1 ની નીચે પણ ચાલે છે!"],
  sPickNext: ["Use the same ÷ {b} rule once more.", "वही ÷ {b} नियम एक बार और लगाओ।", "એ જ ÷ {b} નિયમ ફરી લગાવો."],
  rPickNext: ["1 ÷ {b} = 1/{b}. It goes on!", "1 ÷ {b} = 1/{b}। यह आगे भी चलती है!", "1 ÷ {b} = 1/{b}. તે આગળ ચાલે છે!"],
  xPickNext: ["Dividing 1 by {b} still has a value.", "1 को {b} से भाग देने का मान होता है।", "1 ને {b} વડે ભાગવાનું મૂલ્ય હોય છે."],
  xPickNext0: ["1 ÷ {b} is not 0.", "1 ÷ {b} शून्य नहीं है।", "1 ÷ {b} શૂન્ય નથી."],
  sFill: ["Type each box. Use the arrow key.", "हर खाना भरो। तीर-कुंजी से आगे जाओ।", "દરેક ખાનું ભરો. તીર-કી વડે આગળ વધો."],
  rFill: ["All steps follow the rule!", "सारे पायदान नियम मानते हैं!", "બધાં પગથિયાં નિયમ પાળે છે!"],
  xFill: ["Box {n} breaks the rule. Check its arrow.", "खाना {n} नियम तोड़ता है। उसका तीर देखो।", "ખાનું {n} નિયમ તોડે છે. તેનું તીર જુઓ."],
  aFill: ["Each step is ÷ {b}: {l}.", "हर पायदान ÷ {b} है: {l}।", "દરેક પગથિયું ÷ {b} છે: {l}."],
  sProd: ["Find the first factor. Then multiply.", "पहला गुणक निकालो। फिर गुणा करो।", "પહેલો અવયવ શોધો. પછી ગુણાકાર કરો."],
  rProd: ["Yes! The first factor is 1, so {v}.", "हाँ! पहला गुणक 1 है, इसलिए {v}।", "હા! પહેલો અવયવ 1 છે, એટલે {v}."],
  xProd: ["Work out the first factor first.", "पहले पहला गुणक निकालो।", "પહેલાં પહેલો અવયવ શોધો."],
  xProd0: ["A zero exponent does not make 0.", "शून्य घातांक से 0 नहीं बनता।", "શૂન્ય ઘાતાંકથી 0 બનતો નથી."],
  xProdB: ["It does not leave {pb} standing.", "इससे {pb} बचा नहीं रहता।", "તેનાથી {pb} રહી જતો નથી."],
  aProd: ["First factor 1, so 1 × {v} = {v}.", "पहला गुणक 1, इसलिए 1 × {v} = {v}।", "પહેલો અવયવ 1, એટલે 1 × {v} = {v}."],
  sOrder: ["Find each value first. Then tap.", "पहले हर मान निकालो। फिर दबाओ।", "પહેલાં દરેક મૂલ્ય શોધો. પછી ટેપ કરો."],
  rOrder: ["Right order! 1 is the smallest here.", "सही क्रम! यहाँ 1 सबसे छोटा है।", "સાચો ક્રમ! અહીં 1 સૌથી નાનો છે."],
  xOrder: ["Not in order yet. Work out each value.", "अभी क्रम सही नहीं। हर मान निकालो।", "હજી ક્રમ સાચો નથી. દરેક મૂલ્ય શોધો."],
  aOrder: ["The values in order: {l}.", "मान क्रम से: {l}।", "મૂલ્યો ક્રમમાં: {l}."],
  sSum: ["Add the five cards. Type the total.", "पाँचों कार्ड जोड़ो। योग लिखो।", "પાંચેય કાર્ડ ઉમેરો. સરવાળો લખો."],
  rSum: ["{l} = {v}!", "{l} = {v}!", "{l} = {v}!"],
  xSum: ["Add every card, the bottom one too.", "हर कार्ड जोड़ो, सबसे नीचे वाला भी।", "દરેક કાર્ડ ઉમેરો, સૌથી નીચેનું પણ."],
  xSumM: ["The bottom card is 1, not 0.", "सबसे नीचे का कार्ड 1 है, 0 नहीं।", "સૌથી નીચેનું કાર્ડ 1 છે, 0 નહીં."],
  sPickClaim: ["Use the staircase to test it.", "सीढ़ी से इसे जाँचो।", "સીડીથી તેને ચકાસો."],
  rPickClaim: ["False: the last step is {b} ÷ {b} = 1.", "गलत: आख़िरी पायदान {b} ÷ {b} = 1 है।", "ખોટું: છેલ્લું પગથિયું {b} ÷ {b} = 1 છે."],
  xPickClaim: ["The staircase lands on 1, not 0.", "सीढ़ी 0 पर नहीं, 1 पर उतरती है।", "સીડી 0 પર નહીં, 1 પર ઊતરે છે."],
  /* hints: three rungs (orient, strategy, specific) */
  hDrop1: ["Look at the arrows between the cards.", "कार्डों के बीच के तीर देखो।", "કાર્ડની વચ્ચેનાં તીર જુઓ."],
  hDrop2: ["The new card goes after the last one.", "नया कार्ड आख़िरी कार्ड के बाद आता है।", "નવું કાર્ડ છેલ્લા કાર્ડ પછી આવે છે."],
  hDrop3: ["Drag the card to the empty slot.", "कार्ड को खाली खाने तक खींचो।", "કાર્ડને ખાલી ખાના સુધી ખેંચો."],
  hType1: ["What does each arrow tell you to do?", "हर तीर क्या करने को कहता है?", "દરેક તીર શું કરવા કહે છે?"],
  hType2: ["Take the last value. Divide it by {b}.", "आख़िरी मान लो। उसे {b} से भाग दो।", "છેલ્લું મૂલ્ય લો. તેને {b} વડે ભાગો."],
  hType3: ["{p} ÷ {b}: how many {b}s are in {p}?", "{p} ÷ {b}: {p} में {b} कितनी बार?", "{p} ÷ {b}: {p} માં {b} કેટલી વાર?"],
  hPickA1: ["Where does the last arrow take you?", "आख़िरी तीर तुम्हें कहाँ ले जाता है?", "છેલ્લું તીર તમને ક્યાં લઈ જાય છે?"],
  hPickA2: ["The step above is {p}. Divide by {b}.", "ऊपर का पायदान {p} है। {b} से भाग दो।", "ઉપરનું પગથિયું {p} છે. {b} વડે ભાગો."],
  hPickA3: ["A number divided by itself.", "एक संख्या को खुद से भाग देना।", "એક સંખ્યાને પોતાના વડે ભાગવી."],
  hBase1: ["Press the base buttons below.", "नीचे के आधार बटन दबाओ।", "નીચેનાં આધાર બટન દબાવો."],
  hBase2: ["Try base {a}, then base {c}.", "आधार {a} आज़माओ, फिर आधार {c}।", "આધાર {a} અજમાવો, પછી આધાર {c}."],
  hBase3: ["Look at the card at exponent 0.", "घातांक 0 वाला कार्ड देखो।", "ઘાતાંક 0 વાળું કાર્ડ જુઓ."],
  hPickPred1: ["Where did each base you tried land?", "आज़माया हर आधार कहाँ उतरा?", "અજમાવેલો દરેક આધાર ક્યાં ઊતર્યો?"],
  hPickPred2: ["The last step is base ÷ base.", "आख़िरी पायदान आधार ÷ आधार है।", "છેલ્લું પગથિયું આધાર ÷ આધાર છે."],
  hPickPred3: ["{b} ÷ {b} works like 5 ÷ 5.", "{b} ÷ {b} भी 5 ÷ 5 जैसा है।", "{b} ÷ {b} પણ 5 ÷ 5 જેવું છે."],
  hEdge1: ["Two bases to test: 1 and 0.", "दो आधार जाँचने हैं: 1 और 0।", "બે આધાર ચકાસવાના છે: 1 અને 0."],
  hEdge2: ["Watch the cards after each tap.", "हर बार दबाने के बाद कार्ड देखो।", "દરેક ટેપ પછી કાર્ડ જુઓ."],
  hEdge3: ["Tap 1 first. Then tap 0.", "पहले 1 दबाओ। फिर 0 दबाओ।", "પહેલાં 1 દબાવો. પછી 0 દબાવો."],
  hPickFlat1: ["Check each arrow on the flat stairs.", "सपाट सीढ़ी का हर तीर देखो।", "સપાટ સીડીનું દરેક તીર જુઓ."],
  hPickFlat2: ["Each step is the one above ÷ 1.", "हर पायदान = ऊपर वाला ÷ 1।", "દરેક પગથિયું = ઉપરનું ÷ 1."],
  hPickFlat3: ["It follows the rule exactly.", "यह नियम का ठीक पालन करती है।", "તે નિયમનું બરાબર પાલન કરે છે."],
  hPickZero1: ["Each step needs a division.", "हर पायदान को भाग चाहिए।", "દરેક પગથિયાને ભાગાકાર જોઈએ."],
  hPickZero2: ["Here the divider would be 0.", "यहाँ भाजक 0 होगा।", "અહીં ભાજક 0 હશે."],
  hPickZero3: ["Can you share into 0 groups?", "क्या 0 समूहों में बाँट सकते हैं?", "શું 0 જૂથમાં વહેંચી શકાય?"],
  hExtend1: ["The staircase has more steps below.", "सीढ़ी में नीचे और पायदान हैं।", "સીડીમાં નીચે વધુ પગથિયાં છે."],
  hExtend2: ["Each new step is the one above ÷ {b}.", "हर नया पायदान = ऊपर वाला ÷ {b}।", "દરેક નવું પગથિયું = ઉપરનું ÷ {b}."],
  hExtend3: ["Press Go lower two times.", "नीचे चलो दो बार दबाओ।", "નીચે ચાલો બે વાર દબાવો."],
  hPickNext1: ["Does the ÷ {b} rule ever stop?", "क्या ÷ {b} का नियम कभी रुकता है?", "શું ÷ {b} નો નિયમ ક્યારેય અટકે છે?"],
  hPickNext2: ["Divide the last card, 1, by {b}.", "आख़िरी कार्ड 1 को {b} से भाग दो।", "છેલ્લું કાર્ડ 1 ને {b} વડે ભાગો."],
  hPickNext3: ["1 ÷ {b} is one part out of {b}.", "1 ÷ {b} यानी {b} में से एक भाग।", "1 ÷ {b} એટલે {b} માંથી એક ભાગ."],
  hFill1: ["Start at the first empty box.", "पहले खाली खाने से शुरू करो।", "પહેલા ખાલી ખાનાથી શરૂ કરો."],
  hFill2: ["Each box is the one before ÷ {b}.", "हर खाना = पिछला खाना ÷ {b}।", "દરેક ખાનું = પાછલું ખાનું ÷ {b}."],
  hFill3: ["{p} ÷ {b} is the first box.", "{p} ÷ {b} पहला खाना है।", "{p} ÷ {b} પહેલું ખાનું છે."],
  hProd1: ["Look at the first factor's exponent.", "पहले गुणक का घातांक देखो।", "પહેલા અવયવનો ઘાતાંક જુઓ."],
  hProd2: ["It is a zero exponent. What is that?", "यह शून्य घातांक है। इसका मान?", "આ શૂન્ય ઘાતાંક છે. તેનું મૂલ્ય?"],
  hProd3: ["Put 1 there. Then work out the rest.", "वहाँ 1 रखो। फिर बाक़ी निकालो।", "ત્યાં 1 મૂકો. પછી બાકીનું શોધો."],
  hOrder1: ["Turn every power into a number.", "हर घात को संख्या बनाओ।", "દરેક ઘાતને સંખ્યા બનાવો."],
  hOrder2: ["A power with exponent 0 is 1.", "घातांक 0 वाली घात 1 होती है।", "ઘાતાંક 0 વાળો ઘાત 1 હોય છે."],
  hOrder3: ["The values are 16, 1, 9 and 4.", "मान 16, 1, 9 और 4 हैं।", "મૂલ્યો 16, 1, 9 અને 4 છે."],
  hSum1: ["List the five values first.", "पहले पाँचों मान लिखो।", "પહેલાં પાંચેય મૂલ્ય લખો."],
  hSum2: ["Add from the top, two at a time.", "ऊपर से दो-दो करके जोड़ो।", "ઉપરથી બે-બે કરીને ઉમેરો."],
  hSum3: ["Do not forget the bottom card: 1.", "सबसे नीचे का कार्ड 1 मत भूलो।", "સૌથી નીચેનું કાર્ડ 1 ભૂલશો નહીં."],
  hPickClaim1: ["Think of the base {b} staircase.", "आधार {b} की सीढ़ी के बारे में सोचो।", "આધાર {b} ની સીડી વિશે વિચારો."],
  hPickClaim2: ["The step above it is {b} itself.", "इसके ऊपर का पायदान {b} ही है।", "તેની ઉપરનું પગથિયું {b} જ છે."],
  hPickClaim3: ["What is {b} ÷ {b}?", "{b} ÷ {b} कितना होता है?", "{b} ÷ {b} કેટલું થાય?"],
  /* the working card */
  wRule: ["Each step down divides by {b}.", "हर पायदान नीचे आने पर {b} से भाग देता है।", "દરેક પગથિયું નીચે આવતાં {b} વડે ભાગે છે."],
  wLand: ["The last step is {b} ÷ {b} = 1.", "आख़िरी पायदान {b} ÷ {b} = 1 है।", "છેલ્લું પગથિયું {b} ÷ {b} = 1 છે."],
  wAny: ["The same argument works for every base.", "यही तर्क हर आधार पर चलता है।", "આ જ તર્ક દરેક આધાર પર ચાલે છે."],
  wFlat: ["Dividing by 1 changes nothing.", "1 से भाग देने पर कुछ नहीं बदलता।", "1 વડે ભાગવાથી કંઈ બદલાતું નથી."],
  wZero: ["Dividing by 0 has no value.", "0 से भाग देने का कोई मान नहीं।", "0 વડે ભાગવાનું કોઈ મૂલ્ય નથી."],
  wMore: ["The pattern goes on into fractions.", "यह क्रम भिन्नों में भी चलता है।", "આ ક્રમ અપૂર્ણાંકોમાં પણ ચાલે છે."],
  wOrd: ["A power with exponent 0 is 1.", "घातांक 0 वाली घात 1 होती है।", "ઘાતાંક 0 વાળો ઘાત 1 હોય છે."]
});

var RR = [
  { b: 2, top: 4, steps: ["drop", "type", "pickA"], pk: { pickA: { o: ["0", "1", "2"], a: "1" } }, wk: ["wRule", "wLand"] },
  { b: 2, top: 4, need: [5, 10], keys: [2, 3, 4, 5, 6, 8, 9, 10], pb: 7, steps: ["base", "pickPred"], pk: { pickPred: { o: ["7", "0", "1"], a: "1" } }, wk: ["wAny", "wLand"] },
  { b: 2, top: 4, steps: ["edge", "pickFlat", "pickZero"], pk: { pickFlat: { o: ["oTrue", "oFalse"], a: "oFalse" }, pickZero: { o: ["oSmall", "oDiv0", "oLands0"], a: "oDiv0" } }, wk: ["wFlat", "wZero"] },
  { b: 3, top: 3, steps: ["extend", "pickNext"], pk: { pickNext: { o: ["0", "oNone", "\u2153"], a: "\u2153" } }, wk: ["wRule", "wMore"] },
  { b: 5, top: 4, shown: 2, pb: 6, pc: 5, pe: 2, steps: ["fill", "prod"], wk: ["wRule", "wLand"] },
  { b: 2, top: 4, pw: [[2, 4], [7, 0], [3, 2], [2, 2]], pb: 7, steps: ["order", "sum", "pickClaim"], pk: { pickClaim: { o: ["oFalse", "oTrue"], a: "oFalse" } }, wk: ["wOrd", "wAny"] }
];
var GEO = { tray: [0, 0], slot: [0, 0], cw: 0, ch: 0 };
var CSTYLE = {
  solid: { fill: "#fff", stroke: C.accentLight, sw: 4, lab: C.accentDark, ink: C.ink },
  good: { fill: C.goodPale, stroke: C.good, sw: 5, lab: C.goodDark, ink: C.goodDark },
  "new": { fill: "#F1F0FD", stroke: C.purple, sw: 4, lab: C.purple, ink: C.ink },
  slot: { fill: "#fff", stroke: C.accentLight, sw: 4, dash: "12 9", lab: C.inkSoft, ink: C.inkSoft, op: 0.6 },
  hid: { fill: "#fff", stroke: C.accentLight, sw: 4, lab: C.accentDark, ink: C.inkSoft },
  typed: { fill: "#fff", stroke: C.purple, sw: 6, lab: C.purple, ink: C.ink }
};

function bigPow(b, e) { return BigInt(b) ** BigInt(e); }
function valStr(b, e) { if (e >= 0) return String(bigPow(b, e)); return b === 1 ? "1" : "1/" + String(bigPow(b, -e)); }
function kn(p, id) { return p + id.charAt(0).toUpperCase() + id.slice(1); }
function mk(e, kind, o) { var c = { e: e, kind: kind, arrow: true }, k; if (o) for (k in o) c[k] = o[k]; return c; }
function solidRun(b, hi, lo, lastGood) { var a = [], e; for (e = hi; e >= lo; e--) a.push(mk(e, "solid", { v: valStr(b, e) })); if (lastGood && a.length) a[a.length - 1].kind = "good"; return a; }
function expectedType(r) { return bigPow(r.b, 1) / BigInt(r.b); }
function fillExp(r) { var out = [], j, e0 = r.top - r.shown; for (j = 0; j < 3; j++) out.push(valStr(r.b, e0 - j)); return out; }
function prodAns(r) { return String(bigPow(r.pc, r.pe)); }
function sumAns(r) { var s = 0n, e; for (e = 0; e <= r.top; e++) s += bigPow(r.b, e); return s; }
function ordExp(r) { var idx = [0, 1, 2, 3]; idx.sort(function (x, y) { var a = bigPow(r.pw[x][0], r.pw[x][1]), b2 = bigPow(r.pw[y][0], r.pw[y][1]); return a < b2 ? -1 : a > b2 ? 1 : 0; }); return idx; }
function prm(r, id) {
  var b = r.b, o = { b: b, p: valStr(b, 1), v: "1" }, a;
  if (id === "base") { o.a = r.need[0]; o.c = r.need[1]; }
  if (id === "pickPred" || id === "pickClaim") { o.b = r.pb; o.p = r.pb; }
  if (id === "fill") { var e0 = r.top - r.shown; o.p = valStr(b, e0 + 1); o.v = valStr(b, e0); o.l = fillExp(r).join(", "); }
  if (id === "prod") { o.v = prodAns(r); o.pb = r.pb; }
  if (id === "sum") { a = []; for (var e = r.top; e >= 0; e--) a.push(valStr(b, e)); o.l = a.join(" + "); o.v = String(sumAns(r)); }
  if (id === "order") o.l = ordExp(r).map(function (i) { return bigPow(r.pw[i][0], r.pw[i][1]); }).join(", ");
  if (id === "extend" || id === "pickNext") o.v = "1/" + b;
  return o;
}
function powLabel(g, b, e, cx, by, size, fill, ss) {   /* b with a raised exponent: "3" and a smaller raised "5" */
  ss = ss || Math.max(28, Math.round(size * 0.72)); var bs = String(b), es = e < 0 ? "−" + (-e) : String(e), wb = measure(bs, size), we = measure(es, ss), x0 = cx - (wb + 3 + we) / 2;
  txt(g, bs, x0, by, { fill: fill }).setAttribute("font-size", size);
  txt(g, es, x0 + wb + 3, by - size * 0.42, { fill: fill }).setAttribute("font-size", ss);
  return wb + 3 + we;
}
function chipAt(g, x, y, text, o) { var w = measure(text, T.micro) + 34; chip(g, x + w / 2, y, text, o); return w; }

/* ---- the staircase ---- */
function fracCard(g, s, cx, cy, col) {   /* a stacked fraction with room between the two numerals (the shell's frac() lets their boxes touch at this size) */
  var m = s.split("/"), tw = Math.max(measure(m[0], 32), measure(m[1], 32)) + 14;
  txt(g, m[0], cx, cy - 6, { anchor: "middle", fill: col });
  el("line", { x1: cx - tw / 2, x2: cx + tw / 2, y1: cy + 3, y2: cy + 3, stroke: col, "stroke-width": 3, "stroke-linecap": "round" }, g);
  txt(g, m[1], cx, cy + 34, { anchor: "middle", fill: col });
}
function drawCard(g, p, c, b) {
  var st = CSTYLE[c.kind] || CSTYLE.solid, cx = p.x + p.w / 2, an = c.t0 ? anim(c.t0, 550) : null, gg = grp(g, an ? { class: "np-cardin", style: an } : {}), fr = c.v && c.v.indexOf("/") > 0;
  el("rect", { x: p.x, y: p.y, width: p.w, height: p.h, rx: 20, fill: st.fill, "fill-opacity": st.op || null, stroke: st.stroke, "stroke-width": st.sw, "stroke-dasharray": st.dash || null }, gg);
  powLabel(gg, b, c.e, cx, p.y + 40, 32, st.lab);
  var vy = p.y + p.h - 22;
  if (c.kind === "slot" || c.kind === "hid" || (c.kind === "typed" && !c.txt)) txt(gg, "?", cx, vy, { size: "prompt", anchor: "middle", fill: C.inkSoft });
  else if (c.kind === "typed") {
    var tw = measure(c.txt, T.prompt); txt(gg, c.txt, cx - 6, vy, { size: "prompt", anchor: "middle", fill: C.ink, maxw: p.w - 28, sizes: ["prompt", "label", "micro"] });
    if (c.act) el("rect", { x: cx - 6 + Math.min(tw, p.w - 28) / 2 + 5, y: vy - 36, width: 4, height: 42, rx: 2, fill: C.purple }, gg);
  } else if (fr) fracCard(gg, c.v, cx, p.y + p.h - 46, st.ink);
  else txt(gg, c.v, cx, vy, { size: "prompt", anchor: "middle", fill: st.ink, maxw: p.w - 20, sizes: ["prompt", "label", "micro"] });
}
function drawArrow(g, p0, p1, c, b) {
  var a = [p0.x + p0.w + 2, p0.y + p0.h / 2], z = [p1.x - 8, p1.y + p1.h / 2], bad = !!c.bad, col = bad ? C.coralDark : C.accent, len = dist(a, z), an = c.t0a ? anim(c.t0a, 600) : null;
  var u = unitP(subP(z, a)), nv = [-u[1], u[0]], hd = animD(c.t0a, 300, 400), ag = grp(g, {});
  el("line", { x1: a[0], y1: a[1], x2: z[0] - u[0] * 14, y2: z[1] - u[1] * 14, stroke: col, "stroke-width": bad ? 9 : 6, "stroke-linecap": "round", "stroke-dasharray": an ? len : null, class: an ? "np-crease" : null, style: an ? an + ";--L:" + len : null }, ag);
  el("path", { d: pathOf([z, [z[0] - u[0] * 22 + nv[0] * 11, z[1] - u[1] * 22 + nv[1] * 11], [z[0] - u[0] * 22 - nv[0] * 11, z[1] - u[1] * 22 - nv[1] * 11]]), fill: col, class: hd ? "np-fade" : null, style: hd }, ag);
  var m = midP(a, z), t = "÷" + b, cwid = Math.min(p1.x - p0.x - p0.w - 4, measure(t, T.micro) + 18);
  el("rect", { x: m[0] - cwid / 2, y: m[1] - 58, width: cwid, height: 42, rx: 21, fill: bad ? C.coral : "#fff", stroke: bad ? C.coralDark : C.accent, "stroke-width": 3 }, ag);
  txt(ag, t, m[0], m[1] - 27, { size: "micro", anchor: "middle", fill: bad ? "#fff" : C.accentDark });
}
function stairs(g, list, o) {   /* the cards step down to the right; arrows between them; returns each card's box */
  var n = list.length, gap = o.gap, i, fr = list.some(function (c) { return c.v && c.v.indexOf("/") > 0; });
  var cw = Math.min(o.maxw || 260, (o.x1 - o.x0 - (n - 1) * gap) / n), ch = Math.min(fr ? 128 : 108, o.y1 - o.y0), dy = n > 1 ? clampN((o.y1 - o.y0 - ch) / (n - 1), 10, 50) : 0;
  var tot = n * cw + (n - 1) * gap, xs = o.x0 + (o.x1 - o.x0 - tot) / 2, pos = [], d;
  for (i = 0; i < n; i++) pos.push({ x: xs + i * (cw + gap), y: o.y0 + i * dy, w: cw, h: ch });
  d = "M" + (pos[0].x - 12) + " " + (pos[0].y + ch + 10);
  for (i = 0; i < n; i++) { d += " H" + (i < n - 1 ? pos[i].x + cw + gap / 2 : pos[i].x + cw + 12); if (i < n - 1) d += " V" + (pos[i + 1].y + ch + 10); }
  el("path", { d: d, fill: "none", stroke: "#C9D5E6", "stroke-width": 8, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
  for (i = 0; i < n; i++) drawCard(g, pos[i], list[i], o.b);
  for (i = 1; i < n; i++) if (list[i].arrow) drawArrow(g, pos[i - 1], pos[i], list[i], o.b);
  return pos;
}
function blockPanel(g, x, y, w, h) {
  el("rect", { x: x, y: y, width: w, height: h, rx: 26, fill: C.warmPale, stroke: C.warm, "stroke-width": 4 }, g);
  var ww = powLabel(g, 0, 0, x + 130, y + h / 2 + 24, 72, C.warmDark, 48), tx = x + 280, tw = w - 320, yy = y + 56;
  txt(g, "=  ?", x + 130 + ww / 2 + 24, y + h / 2 + 24, { size: "xl", fill: C.warmDark });
  yy = wrapTxt(g, tr("bk1"), tx, yy, tw, { size: "label", fill: C.ink, lh: 42, max: 2 });
  yy = wrapTxt(g, tr("bk2"), tx, yy + 6, tw, { size: "label", fill: C.ink, lh: 42, max: 2 });
  wrapTxt(g, tr("bk3"), tx, yy + 6, tw, { size: "label", fill: C.warmDark, lh: 42, max: 2 });
}
function typeDigit(d) {
  var w = S.w, id = stepId(), arr = id === "fill" ? w.vals : w, k = id === "fill" ? w.act : id === "type" ? "val" : id, v = arr[k]; sfx.tick();
  if (v.length < 5) arr[k] = v === "0" ? d : v + d; w.hl = -1;
}
function backspace() { var w = S.w, id = stepId(), arr = id === "fill" ? w.vals : w, k = id === "fill" ? w.act : id === "type" ? "val" : id; sfx.tick(); arr[k] = arr[k].slice(0, -1); w.hl = -1; }
function nextBox() { var w = S.w; w.act = (w.act + 1) % 3; sfx.tick(); }
function keypad(g, bw, py, withNext) {
  var x0 = 44, tot = bw - 88, kg = 8, n = withNext ? 12 : 11, kw = (tot - (n - 1) * kg) / n, keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "back"];
  if (withNext) keys.push("next");
  keys.forEach(function (key, i) {
    var x = x0 + i * (kw + kg);
    if (key === "back") mkIconBtn(g, "k:back", "delete", x, py, kw, 104, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
      el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
    }, null, backspace, { kind: "ghost" });
    else if (key === "next") mkIconBtn(g, "k:next", "next box", x, py, kw, 104, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 20) + " " + cy + " H" + (cx + 18) + " M" + (cx + 4) + " " + (cy - 15) + " L" + (cx + 20) + " " + cy + " L" + (cx + 4) + " " + (cy + 15), fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, gg);
    }, null, nextBox, { kind: "primary" });
    else bbtn(g, "k:" + key, key, x, py, kw, 104, key, function () { typeDigit(key); }, { kind: "ghost", size: "xl" });
  });
}
function pickBase(k) {
  var w = S.w; if (w.base === k && w.seen.indexOf(k) >= 0) return;
  w.base = k; w.t0 = now(); if (w.seen.indexOf(k) < 0) w.seen.push(k); tween(700); sfx.tick();
  say(k === 0 ? tr("mZero") : k === 1 && roundOf().keys == null ? tr("mOne") : tr("mBase", { b: k, v: 1 }), "info");
}
function dock(w) { w.dock = true; w.drag = null; w.t0 = now(); tween(900); sfx.pop(); say(tr("mDock", { b: roundOf().b }), "good"); }
function recChips(g, bw, list) {   /* the record of bases tried and where each landed, right-aligned in the top row */
  var x = bw - 44, i;
  for (i = list.length - 1; i >= 0; i--) {
    var b = list[i], t = b === 0 ? "0 → " + tr("blockedW") : b + " → 1", w2 = measure(t, T.micro) + 34, blk = b === 0;
    x -= w2; chip(g, x + w2 / 2, 68, t, { size: "micro", fill: blk ? C.warmPale : C.goodPale, stroke: blk ? C.warm : C.good, ink: blk ? C.warmDark : C.goodDark }); x -= 12;
  }
}
function orderBoard(g, bw, bh, r, w) {
  var gp = 16, cw = (bw - 88 - 3 * gp) / 4, y0 = 122, ch = 104, i, ycp = y0 + ch + 84;
  for (i = 0; i < 4; i++) {
    var x = 44 + i * (cw + gp), idx = w.ord[i], full = idx != null;
    var b = bbtn(g, "rk:" + i, "rank " + (i + 1), x, y0, cw, ch, null, (function (k) { return function () { w.ord = w.ord.slice(0, k); sfx.tick(); }; })(i), { kind: full ? "selected" : "ghost", disabled: !full || S.closed, dim: false, r: 22 });
    if (full) powLabel(b, r.pw[idx][0], r.pw[idx][1], x + cw / 2, y0 + ch / 2 + 16, 48, C.accentDark, 34);
    else txt(b, String(i + 1), x + cw / 2, y0 + ch / 2 + 14, { size: "prompt", anchor: "middle", fill: "#B8C4D4" });
  }
  gline(g, [44, y0 + ch + 30], [bw - 66, y0 + ch + 30], C.accentLight, 5);
  el("path", { d: pathOf([[bw - 44, y0 + ch + 30], [bw - 66, y0 + ch + 19], [bw - 66, y0 + ch + 41]]), fill: C.accentLight }, g);
  txt(g, tr("smallW"), 44, y0 + ch + 66, { size: "micro", weight: REG, fill: C.inkSoft });
  txt(g, tr("bigW"), bw - 44, y0 + ch + 66, { size: "micro", weight: REG, anchor: "end", fill: C.inkSoft });
  for (i = 0; i < 4; i++) {
    var x2 = 44 + i * (cw + gp), placed = w.ord.indexOf(i) >= 0;
    var c2 = bbtn(g, "o:" + i, "power " + (i + 1), x2, ycp, cw, ch, null, (function (k) { return function () { if (w.ord.indexOf(k) < 0 && w.ord.length < 4) { w.ord.push(k); sfx.tick(); } }; })(i), { kind: "ghost", disabled: placed || S.closed, dim: placed, r: 22 });
    powLabel(c2, r.pw[i][0], r.pw[i][1], x2 + cw / 2, ycp + ch / 2 + 16, 48, C.ink, 34);
  }
  if (!S.closed) bbtn(g, "undo", "Undo", bw - 44 - 200, 34, 200, 64, tr("undo"), function () { w.ord.pop(); sfx.tick(); }, { kind: "ghost", size: "label", disabled: !w.ord.length });
}
function claimBoard(g, bw, y0, y1, r) {   /* the claim card on top, the base-7 steps under it to test it against */
  el("rect", { x: 44, y: y0, width: bw - 88, height: 164, rx: 26, fill: C.warmPale, stroke: C.warm, "stroke-width": 4 }, g);
  var s1 = 80, s2 = 54, wp = measure(String(r.pb), s1) + 3 + measure("0", s2), eq = measure("=  0", s1), x = 44 + (bw - 88 - (wp + 24 + eq)) / 2;
  powLabel(g, r.pb, 0, x + wp / 2, y0 + 80, s1, C.warmDark, s2);
  txt(g, "=  0", x + wp + 24, y0 + 80, { fill: C.warmDark }).setAttribute("font-size", s1);
  wrapTxt(g, tr("clCap"), 72, y0 + 144, bw - 144, { size: "micro", fill: C.inkSoft, lh: 36, max: 1 });
  var list = [mk(2, "solid", { v: valStr(r.pb, 2) }), mk(1, "solid", { v: valStr(r.pb, 1) }), S.closed ? mk(0, "good", { v: "1" }) : mk(0, "slot")];
  stairs(g, list, { x0: 44, x1: bw - 44, y0: y0 + 184, y1: y1, gap: 76, b: r.pb });
}
function prodBoard(g, bw, y0, y1, r, w) {
  var list = [mk(2, "solid", { v: valStr(r.pb, 2) }), mk(1, "solid", { v: valStr(r.pb, 1) }), mk(0, "slot")];
  stairs(g, list, { x0: 44, x1: 720, y0: y0, y1: y1, gap: 84, b: r.pb, maxw: 180 });
  var px = 770, pw = bw - 44 - px, py = y0, ph = Math.min(y1 - y0, 250), s1 = 64, s2 = 40;
  el("rect", { x: px, y: py, width: pw, height: ph, rx: 26, fill: "#fff", stroke: C.hair, "stroke-width": 3, filter: "url(#fCard)" }, g);
  var w1 = measure(String(r.pb), s1) + 3 + measure("0", s2), w2 = measure(String(r.pc), s1) + 3 + measure(String(r.pe), s2), xm = measure("×", s1) + 36, x = px + (pw - (w1 + xm + w2)) / 2;
  powLabel(g, r.pb, 0, x + w1 / 2, py + 84, s1, C.ink, s2);
  txt(g, "×", x + w1 + xm / 2, py + 84, { anchor: "middle", fill: C.inkSoft }).setAttribute("font-size", s1);
  powLabel(g, r.pc, r.pe, x + w1 + xm + w2 / 2, py + 84, s1, C.ink, s2);
  var bx = px + 120, by = py + 118;
  txt(g, "=", px + 70, by + 56, { size: "xl", anchor: "middle", fill: C.inkSoft });
  el("rect", { x: bx, y: by, width: pw - 190, height: 84, rx: 20, fill: "url(#gPale)", stroke: C.purple, "stroke-width": 5 }, g);
  var v = w.prod; txt(g, v, bx + 28, by + 58, { size: "xl", fill: C.ink });
  if (!S.closed) el("rect", { x: bx + 34 + measure(v, T.xl), y: by + 16, width: 4, height: 52, rx: 2, fill: C.purple }, g);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { base: r.b, dock: false, drag: null, t0: 0, val: "", vals: ["", "", ""], act: 0, hl: -1, seen: r.keys ? [r.b] : [], ext: 0, ord: [], prod: "", sum: "" }; },
  task: function (r, id) { return tr(kn("t", id), prm(r, id)); },
  say: function (r, id) { return tr(kn("s", id), prm(r, id)); },
  ready: function (r, id, w) {
    if (id === "drop") return w.dock;
    if (id === "type") return w.val !== "";
    if (id === "base") return r.need.every(function (n) { return w.seen.indexOf(n) >= 0; });
    if (id === "edge") return w.seen.indexOf(1) >= 0 && w.seen.indexOf(0) >= 0;
    if (id === "extend") return w.ext >= 2;
    if (id === "fill") return w.vals.every(function (v) { return v !== ""; });
    if (id === "prod") return w.prod !== "";
    if (id === "sum") return w.sum !== "";
    if (id === "order") return w.ord.length === 4;
    return true;
  },
  judge: function (r, id, w) {
    var j;
    if (id === "type") { if (BigInt(w.val) === expectedType(r)) return null; w.hl = r.top; return { kind: "x" }; }
    if (id === "fill") { var ex = fillExp(r); for (j = 0; j < 3; j++) if (w.vals[j] !== ex[j]) { w.hl = r.shown + j; return { n: j + 1 }; } return null; }
    if (id === "prod") { var t = w.prod; if (t === prodAns(r)) return null; return { kind: t === "0" ? "0" : t === String(BigInt(r.pb) * bigPow(r.pc, r.pe)) ? "b" : "x" }; }
    if (id === "sum") { var s = sumAns(r); if (BigInt(w.sum) === s) return null; return { kind: BigInt(w.sum) === s - 1n ? "m" : "x" }; }
    if (id === "order") return ordExp(r).join() === w.ord.join() ? null : { kind: "x" };
    return null;
  },
  reveal: function (r, id, w) {
    w.hl = -1;
    if (id === "drop") { w.dock = true; w.t0 = now(); }
    if (id === "type") w.val = String(expectedType(r));
    if (id === "fill") w.vals = fillExp(r);
    if (id === "prod") w.prod = prodAns(r);
    if (id === "sum") w.sum = String(sumAns(r));
    if (id === "order") w.ord = ordExp(r);
  },
  pick: function (r, id) { var p = r.pk[id]; return { opts: p.o.map(function (k) { return tr(k); }), ans: tr(p.a) }; },
  truth: function (r) { return tr("wLand", { b: r.b }); },
  msg: function (r, id, kind, j) {
    var P = prm(r, id), k;
    if (kind === "right") return tr(kn("r", id), P);
    if (kind === "ans") return STR[kn("a", id)] ? tr(kn("a", id), P) : tr(kn("r", id), P);
    if (isPick(id)) {
      k = r.pk[id].o[S.chosen];
      if (id === "pickA") return tr(k === "0" ? "xPickA0" : k === String(r.b) ? "xPickAb" : "xPickA", P);
      if (id === "pickPred") return tr(k === "0" ? "xPickPred0" : k === String(r.pb) ? "xPickPredB" : "xPickPred", P);
      if (id === "pickZero") return tr(k === "oSmall" ? "xPickZeroS" : k === "oLands0" ? "xPickZero0" : "xPickZero", P);
      if (id === "pickNext") return tr(k === "0" ? "xPickNext0" : "xPickNext", P);
    } else {
      if (id === "fill") P.n = j.n;
      if (id === "prod") return tr(j.kind === "0" ? "xProd0" : j.kind === "b" ? "xProdB" : "xProd", P);
      if (id === "sum") return tr(j.kind === "m" ? "xSumM" : "xSum", P);
    }
    return tr(kn("x", id), P);
  },
  hints: function (r, id) { var P = prm(r, id); return [1, 2, 3].map(function (n) { return tr(kn("h", id) + n, P); }); },
  working: function (r) { var P = prm(r, "type"); return r.wk.map(function (k) { return tr(k, P); }); },
  snap: function (r, w, id) {
    return { base: id === "pickPred" || id === "pickClaim" || id === "prod" ? r.pb : w.base, exponentShown: r.top, cardDocked: !!w.dock, typedValue: id === "fill" ? w.vals.join(",") : w.val || w.prod || w.sum, basesTried: w.seen.slice(), belowOneSteps: w.ext, rank: w.ord.slice(),
      truthLanding: 1 };
  },
  solve: function (r, id, w) {
    if (id === "base") { w.seen = [r.b].concat(r.need); w.base = r.need[1]; }
    else if (id === "edge") { w.seen = [1, 0]; w.base = 1; }
    else if (id === "extend") w.ext = 2;
    else this.reveal(r, id, w);
  },
  wrong: function (r, id, w) {
    if (id === "type") w.val = "7";
    if (id === "fill") w.vals = ["1", "1", "1"];
    if (id === "prod") w.prod = "7";
    if (id === "sum") w.sum = "30";
    if (id === "order") w.ord = ordExp(r).slice().reverse();
  },
  introArt: function (g, x, y, w, h) { stairs(g, [mk(2, "solid", { v: "4" }), mk(1, "solid", { v: "2" }), mk(0, "good", { v: "1" })], { x0: x + 20, x1: x + w - 20, y0: y + 40, y1: y + h - 30, gap: 70, b: 2 }); },
  pointer: function (kind, x, y, name) {
    var w = S.w; if (stepId() !== "drop" || w.dock) return;
    if (kind === "down" && name === "card") w.drag = [x, y, 0];
    else if (kind === "move" && w.drag) { w.drag = [x, y, 1]; }
    else if ((kind === "up" || kind === "cancel") && w.drag) {
      var moved = w.drag[2], near = dist([x, y], GEO.slot) < 140; w.drag = null;
      if (kind === "up" && (near || !moved)) dock(w); else if (kind === "up") softMiss(tr("mFar"));
    }
  },
  geo: function () { return { tray: GEO.tray, slot: GEO.slot, cw: GEO.cw, ch: GEO.ch, docked: S.w.dock }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), i;
    var kpd = !S.closed && (id === "type" || id === "fill" || id === "prod" || id === "sum"), ctl = !S.closed && (kpd || id === "base" || id === "edge" || id === "extend");
    var cyk = bh - 40 - 104, y0 = 112, y1 = ctl ? cyk - 16 : bh - 34, gap = bw > 1200 ? 84 : 76, o = { x0: 44, x1: bw - 44, y0: y0, y1: y1, gap: gap, b: r.b };
    if (id === "order") { orderBoard(g, bw, bh, r, w); return; }
    var curB = id === "base" || id === "edge" ? w.base : id === "pickFlat" ? 1 : id === "pickZero" ? 0 : (id === "pickPred" || id === "prod" || id === "pickClaim") ? r.pb : r.b;
    if (id !== "order") chipAt(g, 44, 68, tr("baseW", { b: curB }), { size: "micro" });
    var list = null, pos = null;
    if (id === "drop" || id === "type" || id === "pickA") {
      list = solidRun(r.b, r.top, 1);
      list.push(id === "pickA" ? mk(0, "good", { v: "1", t0a: w.t0 }) : id === "type" ? mk(0, "typed", { txt: w.val, act: !S.closed, bad: w.hl >= 0, t0a: w.t0 }) : mk(0, w.dock ? "typed" : "slot", { arrow: w.dock, t0a: w.t0, t0: w.dock ? w.t0 : 0 }));
    } else if (id === "base") { list = solidRun(w.base, r.top, 0, true); o.b = w.base; }
    else if (id === "pickPred") {
      if (S.closed) list = solidRun(r.pb, r.top, 0, true);
      else { list = []; for (i = r.top; i >= 1; i--) list.push(mk(i, "hid")); list.push(mk(0, "slot")); }
      o.b = r.pb;
    } else if (id === "edge") { if (w.base === 0) blockPanel(g, 44, y0, bw - 88, Math.min(250, y1 - y0)); else list = solidRun(w.base, r.top, 0, true); o.b = w.base; }
    else if (id === "pickFlat") { list = solidRun(1, r.top, 0, true); o.b = 1; }
    else if (id === "pickZero") blockPanel(g, 44, y0, bw - 88, Math.min(y1 - y0, 300));
    else if (id === "extend") {
      list = solidRun(r.b, r.top, 0, true);
      for (i = 1; i <= w.ext; i++) list.push(mk(-i, "new", { v: valStr(r.b, -i), t0a: i === w.ext ? w.t0 : 0, t0: i === w.ext ? w.t0 : 0 }));
    } else if (id === "pickNext") { list = solidRun(r.b, r.top, 0, true); list.push(S.closed ? mk(-1, "new", { v: valStr(r.b, -1) }) : mk(-1, "slot")); }
    else if (id === "fill") {
      list = solidRun(r.b, r.top, r.top - r.shown + 1);
      for (i = 0; i < 3; i++) list.push(mk(r.top - r.shown - i, "typed", { txt: w.vals[i], act: !S.closed && w.act === i, bad: w.hl === r.shown + i }));
    } else if (id === "sum") list = solidRun(r.b, r.top, 0, true);
    else if (id === "prod") prodBoard(g, bw, y0, y1, r, w);
    else if (id === "pickClaim") claimBoard(g, bw, y0, y1, r);
    if (list) pos = stairs(g, list, o);
    /* the record of bases tried */
    if (id === "base" || id === "edge" || id === "pickPred" || id === "pickFlat" || id === "pickZero") {
      var rec = w.seen.slice(); if (id === "pickPred" && S.closed && rec.indexOf(r.pb) < 0) rec.push(r.pb); recChips(g, bw, rec);
    }
    if (id === "sum") {
      var bx = bw - 44 - 230; txt(g, tr("totalW"), bx - 16, 88, { size: "micro", anchor: "end", fill: C.inkSoft });
      el("rect", { x: bx, y: 40, width: 230, height: 64, rx: 18, fill: "url(#gPale)", stroke: C.purple, "stroke-width": 5 }, g);
      txt(g, w.sum, bx + 20, 86, { size: "prompt", fill: C.ink }); if (!S.closed) el("rect", { x: bx + 26 + measure(w.sum, T.prompt), y: 52, width: 4, height: 40, rx: 2, fill: C.purple }, g);
    }
    /* controls */
    if (kpd) keypad(g, bw, cyk, id === "fill");
    if (id === "base" || id === "edge") {
      var ks = id === "edge" ? [1, 0] : r.keys, kw = id === "edge" ? 300 : (bw - 88 - (ks.length - 1) * 10) / ks.length, x0 = id === "edge" ? (bw - 2 * 300 - 24) / 2 : 44;
      if (ctl) ks.forEach(function (k, n) { bbtn(g, "b:" + k, "base " + k, x0 + n * (kw + (id === "edge" ? 24 : 10)), cyk, kw, 104, String(k), function () { pickBase(k); }, { kind: "ghost", selected: w.base === k && w.seen.indexOf(k) >= 0, dim: false, size: "xl" }); });
    }
    if (id === "extend" && ctl) {
      bbtn(g, "ext", "Go lower", 44, cyk, 520, 104, tr("goLower"), function () { if (w.ext >= 3) return; w.ext++; w.t0 = now(); tween(800); sfx.fold(); say(tr("mExtend", { b: r.b, v: valStr(r.b, -w.ext) }), "info"); }, { kind: "primary", size: "prompt", disabled: w.ext >= 3 });
      bbtn(g, "undo", "Undo", 44 + 520 + 24, cyk, 260, 104, tr("undo"), function () { w.ext = Math.max(0, w.ext - 1); sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: w.ext < 1 });
    }
    /* the card to drag, drawn LAST so the handle is on top */
    if (id === "drop" && !w.dock && pos) {
      var sp = pos[pos.length - 1], tp = { x: pos[0].x, y: bh - 36 - sp.h, w: sp.w, h: sp.h }, cur = w.drag ? { x: w.drag[0] - sp.w / 2, y: w.drag[1] - sp.h / 2, w: sp.w, h: sp.h } : tp;
      GEO.slot = [sp.x + sp.w / 2, sp.y + sp.h / 2]; GEO.tray = [tp.x + tp.w / 2, tp.y + tp.h / 2]; GEO.cw = sp.w; GEO.ch = sp.h;
      if (w.drag) drawCard(g, tp, mk(0, "slot"), r.b);
      el("rect", { x: tp.x - 8, y: tp.y - 8, width: tp.w + 16, height: tp.h + 16, rx: 26, fill: "none", stroke: C.purple, "stroke-width": 3, "stroke-dasharray": "3 10", "stroke-linecap": "round", opacity: w.drag ? 0 : 1 }, g);
      drawCard(g, cur, mk(0, "typed", {}), r.b);
      var h = grp(g, { "data-drag": "card" }); el("circle", { cx: cur.x + cur.w / 2, cy: cur.y + cur.h / 2, r: 70, fill: "transparent" }, h);
    }
  },
  pillKeys: (function () {
    var o = {}, smp = { b: 10, p: "1000", v: "10000", n: 3, a: 5, c: 10, pb: 7, l: "25, 5, 1" };
    Object.keys(STR).filter(function (k) { return /^(s|m|r|x|a|h)[A-Z]/.test(k); }).forEach(function (k) { o[k] = smp; });
    o.rSum = { l: "16 + 8 + 4 + 2 + 1", v: "31" }; return o;
  })()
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "zero_exponent_staircase" });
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
