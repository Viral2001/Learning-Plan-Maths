// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch7_viral_newtools/class8_ch3_zero_placeholder_breaker.html ("Zero Placeholder Breaker", M3.S22.T22.C140.2D1; the HTML's own id was class8_ch3_zero_placeholder_breaker).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S22.T22.C140.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Zero Placeholder Breaker board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Zero Placeholder Breaker"></svg>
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
/* Zero Placeholder Breaker · M3.S22.T22.C140.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 3 A Story of Numbers.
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
var TOOL_ID = "M3.S22.T22.C140.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Zero Placeholder Breaker
// KEY: zero_placeholder_breaker
// PICS: hero_zero_gap

/* NCERT Ganita Prakash Grade 8 ch 3 "A Story of Numbers": why a place value system needs a placeholder.
   Learning object: a row of place columns. Leave a column empty and it VANISHES - every digit to its left slides one place right and is worth a tenth.
   The child predicts what the board reads, sees the board disagree with the meant number (and the size of the error on a number line),
   then switches the zero tiles on and seats a 0 in each gap. The tool never seats a zero for the child (except the shell's own reveal after two misses). */
Object.assign(STR, {
  title: ["Zero Placeholder Breaker", "शून्य स्थानधारक की परख", "શૂન્ય સ્થાનધારકની પરખ"],
  blurb: ["Leave a gap and the number collapses. Fix it with a zero.", "खाली जगह छोड़ो तो संख्या सिकुड़ जाती है। शून्य से ठीक करो।", "ખાલી જગ્યા રાખો તો સંખ્યા સંકોચાય છે. શૂન્યથી સુધારો."],
  finishTitle: ["The zero that holds an empty place", "खाली जगह को थामने वाला शून्य", "ખાલી જગ્યાને પકડી રાખતો શૂન્ય"],
  /* task cards */
  tPickP: ["You meant {m}, but one place is empty. What will the board read?", "आप {m} चाहते हैं, पर एक स्थान खाली है। बोर्ड क्या पढ़ेगा?", "તમે {m} ધાર્યું, પણ એક સ્થાન ખાલી છે. બોર્ડ શું વાંચશે?"],
  tPickP2: ["You meant {m}, but two places are empty. What will the board read?", "आप {m} चाहते हैं, पर दो स्थान खाली हैं। बोर्ड क्या पढ़ेगा?", "તમે {m} ધાર્યું, પણ બે સ્થાન ખાલી છે. બોર્ડ શું વાંચશે?"],
  tFix: ["Switch the zero tiles on. Seat a 0 in every gap so the board reads {m}.", "शून्य टाइल चालू करो। हर खाली जगह में 0 रखो ताकि बोर्ड {m} पढ़े।", "શૂન્ય ટાઇલ ચાલુ કરો. દરેક ખાલી જગ્યામાં 0 મૂકો, જેથી બોર્ડ {m} વાંચે."],
  tPickS: ["The board first read {r}. How far short of {m} was that?", "बोर्ड ने पहले {r} पढ़ा। यह {m} से कितना कम था?", "બોર્ડે પહેલાં {r} વાંચ્યું. તે {m} થી કેટલું ઓછું હતું?"],
  tPickV: ["Without the zero, what was the {d} worth on the board?", "शून्य के बिना बोर्ड पर {d} का मान क्या था?", "શૂન્ય વગર બોર્ડ પર {d} ની કિંમત કેટલી હતી?"],
  tPickZ: ["How many zeros must be seated to make the board read {m}?", "बोर्ड को {m} पढ़वाने के लिए कितने शून्य रखने होंगे?", "બોર્ડ {m} વાંચે તે માટે કેટલા શૂન્ય મૂકવા પડે?"],
  tBuild: ["Build {m} on the board. Switch the zero tiles on.", "बोर्ड पर {m} बनाओ। शून्य टाइल चालू करो।", "બોર્ડ પર {m} બનાવો. શૂન્ય ટાઇલ ચાલુ કરો."],
  tPickT: ["Take one zero away from {m}. What does the board read?", "{m} से एक शून्य हटाओ। बोर्ड क्या पढ़ेगा?", "{m} માંથી એક શૂન્ય હટાવો. બોર્ડ શું વાંચશે?"],
  tPickL: ["The board shows {s}. Does its zero hold a place open?", "बोर्ड पर {s} है। क्या इसका शून्य कोई स्थान थामता है?", "બોર્ડ પર {s} છે. શું તેનો શૂન્ય કોઈ સ્થાન પકડી રાખે છે?"],
  tRule: ["Choose a rule for when a zero is needed. Run the test on {a} and {b}.", "शून्य कब चाहिए, इसका नियम चुनो। {a} और {b} पर परीक्षण चलाओ।", "શૂન્ય ક્યારે જોઈએ તેનો નિયમ પસંદ કરો. {a} અને {b} પર કસોટી ચલાવો."],
  tPickD: ["The board shows {n}. Does it need a zero?", "बोर्ड पर {n} है। क्या इसमें शून्य चाहिए?", "બોર્ડ પર {n} છે. શું તેમાં શૂન્ય જોઈએ?"],
  /* options */
  oHolds: ["Yes, it holds a place open", "हाँ, यह स्थान थामता है", "હા, તે સ્થાન પકડે છે"], oDropped: ["No, it is dropped", "नहीं, यह छूट जाता है", "ના, તે છૂટી જાય છે"],
  /* places and board words */
  pTh: ["Thousands", "हज़ार", "હજાર"], pH: ["Hundreds", "सैकड़ा", "સેંકડા"], pT: ["Tens", "दहाई", "દશક"], pO: ["Ones", "इकाई", "એકમ"],
  reads: ["Board reads", "बोर्ड पढ़ता है", "બોર્ડ વાંચે છે"], meant: ["Meant", "आशय", "ધારેલું"], aim: ["Aim", "लक्ष्य", "લક્ષ્ય"],
  noNum: ["No number yet", "अभी कोई संख्या नहीं", "હજી કોઈ સંખ્યા નથી"], hid: ["Predict first, then look.", "पहले अनुमान, फिर देखो।", "પહેલાં અનુમાન, પછી જુઓ."],
  shortBy: ["{s} short", "{s} कम", "{s} ઓછા"], same: ["Same number", "वही संख्या", "એ જ સંખ્યા"],
  zOff: ["Zeros: OFF", "शून्य: बंद", "શૂન્ય: બંધ"], zOn: ["Zeros: ON", "शून्य: चालू", "શૂન્ય: ચાલુ"], clear: ["Clear", "साफ़", "સાફ"], runTest: ["Run test", "परीक्षण", "કસોટી"],
  ruleA: ["Zeros matter only in the middle", "शून्य सिर्फ़ बीच में मायने रखते हैं", "શૂન્ય ફક્ત વચ્ચે મહત્ત્વનાં છે"],
  ruleB: ["Every number needs a zero", "हर संख्या में शून्य चाहिए", "દરેક સંખ્યામાં શૂન્ય જોઈએ"],
  ruleC: ["Every place from the first digit to the ones holds a digit", "पहले अंक से इकाई तक हर स्थान पर अंक होता है", "પહેલા અંકથી એકમ સુધી દરેક સ્થાને અંક હોય છે"],
  /* pill: say */
  sayPick: ["Think. Pick what the board will read.", "सोचो। चुनो कि बोर्ड क्या पढ़ेगा।", "વિચારો. બોર્ડ શું વાંચશે તે પસંદ કરો."],
  sayFix: ["Zeros on. Then fill each gap.", "शून्य चालू करो। फिर हर खाली जगह भरो।", "શૂન્ય ચાલુ કરો. પછી ખાલી જગ્યા ભરો."],
  sayBuild: ["Pick a tile, then tap a column.", "टाइल चुनो, फिर स्तंभ पर दबाओ।", "ટાઇલ પસંદ કરો, પછી સ્તંભ પર ટેપ કરો."],
  sayRule: ["Pick a rule. Run the test.", "नियम चुनो। परीक्षण चलाओ।", "નિયમ પસંદ કરો. કસોટી ચલાવો."],
  sayQ: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  /* pill: actions */
  mSeat: ["Seated. The board reads {n}.", "रख दिया। बोर्ड {n} पढ़ता है।", "મૂક્યું. બોર્ડ {n} વાંચે છે."],
  mNeedOn: ["Switch the zero tiles on first.", "पहले शून्य टाइल चालू करो।", "પહેલાં શૂન્ય ટાઇલ ચાલુ કરો."],
  mZeroOn: ["Zero tiles are on.", "शून्य टाइल चालू हैं।", "શૂન્ય ટાઇલ ચાલુ છે."],
  mPickTile: ["Tile chosen. Now tap a column.", "टाइल चुनी। अब स्तंभ पर दबाओ।", "ટાઇલ પસંદ કરી. હવે સ્તંભ પર ટેપ કરો."],
  mTapTile: ["Choose a tile first.", "पहले टाइल चुनो।", "પહેલાં ટાઇલ પસંદ કરો."],
  mLocked: ["That column already has a digit.", "इस स्तंभ में अंक पहले से है।", "આ સ્તંભમાં અંક પહેલેથી છે."],
  mRuleRun: ["Rule tested on {a} and {b}.", "{a} और {b} पर नियम परखा।", "{a} અને {b} પર નિયમ ચકાસ્યો."],
  mChooseRule: ["Choose a rule first.", "पहले नियम चुनो।", "પહેલાં નિયમ પસંદ કરો."],
  /* pill: results */
  rPickP: ["Right! The gap just vanishes.", "सही! खाली जगह गायब हो जाती है।", "સાચું! ખાલી જગ્યા ગાયબ થઈ જાય છે."],
  rFix: ["The zero holds the place. It reads {m}.", "शून्य ने जगह थामी। यह {m} पढ़ता है।", "શૂન્યે જગ્યા પકડી. તે {m} વાંચે છે."],
  rPickS: ["Yes! It fell short by {s}.", "हाँ! यह {s} कम पड़ा।", "હા! તે {s} ઓછું પડ્યું."],
  rPickV: ["Right! The digit lost a place.", "सही! अंक एक स्थान खिसक गया।", "સાચું! અંક એક સ્થાન ખસી ગયો."],
  rPickZ: ["Right! Every gap needs its own zero.", "सही! हर खाली जगह को अपना शून्य चाहिए।", "સાચું! દરેક ખાલી જગ્યાને પોતાનો શૂન્ય જોઈએ."],
  rBuild: ["Built! Every zero holds a place.", "बन गया! हर शून्य एक जगह थामता है।", "બન્યું! દરેક શૂન્ય એક જગ્યા પકડે છે."],
  rPickT: ["Right! One zero less, a tenth of it.", "सही! एक शून्य कम, दसवाँ हिस्सा।", "સાચું! એક શૂન્ય ઓછો, દસમો ભાગ."],
  rPickL: ["Right! A leading zero holds nothing.", "सही! शुरू का शून्य कुछ नहीं थामता।", "સાચું! શરૂઆતનો શૂન્ય કંઈ પકડતો નથી."],
  rRule: ["That rule survives 5000 and 5!", "यह नियम 5000 और 5 पर टिकता है!", "આ નિયમ 5000 અને 5 પર ટકે છે!"],
  rPickD: ["Right! One digit, nothing to hold.", "सही! एक अंक, थामने को कुछ नहीं।", "સાચું! એક અંક, પકડવા કંઈ નથી."],
  missPickP: ["Close up the gap and read again.", "खाली जगह मिटाकर फिर पढ़ो।", "ખાલી જગ્યા બંધ કરીને ફરી વાંચો."],
  missPick: ["Look at the board again.", "बोर्ड को फिर देखो।", "બોર્ડને ફરી જુઓ."],
  missFix: ["Still reads {n}. Fill every gap.", "अब भी {n} पढ़ता है। हर जगह भरो।", "હજી {n} વાંચે છે. દરેક જગ્યા ભરો."],
  missBuild: ["The board reads {n}. Need {m}.", "बोर्ड {n} पढ़ता है। {m} चाहिए।", "બોર્ડ {n} વાંચે છે. {m} જોઈએ."],
  missRule: ["That rule breaks on {x}. Try another.", "यह नियम {x} पर टूटता है। दूसरा आज़माओ।", "આ નિયમ {x} પર તૂટે છે. બીજો અજમાવો."],
  ansPickP: ["The board reads {r}, not {m}.", "बोर्ड {r} पढ़ता है, {m} नहीं।", "બોર્ડ {r} વાંચે છે, {m} નહીં."],
  ansFix: ["Zeros seated. It now reads {m}.", "शून्य रख दिए। अब {m} पढ़ता है।", "શૂન્ય મૂક્યા. હવે {m} વાંચે છે."],
  ansBuild: ["Here is {m} with every zero seated.", "यह रहा {m}, हर शून्य के साथ।", "આ રહ્યું {m}, દરેક શૂન્ય સાથે."],
  ansRule: ["This rule works on both numbers.", "यह नियम दोनों संख्याओं पर चलता है।", "આ નિયમ બંને સંખ્યાઓ પર ચાલે છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints */
  hP1: ["Which columns are empty?", "कौन-से स्तंभ खाली हैं?", "કયા સ્તંભ ખાલી છે?"],
  hP2: ["Slide the digits together to close the gap.", "अंकों को पास खिसकाकर जगह बंद करो।", "અંકોને પાસે ખસેડી જગ્યા બંધ કરો."],
  hP3: ["Read the digits left as one number.", "बचे अंकों को एक संख्या की तरह पढ़ो।", "બાકીના અંકોને એક સંખ્યા તરીકે વાંચો."],
  hF1: ["Which columns are empty?", "कौन-से स्तंभ खाली हैं?", "કયા સ્તંભ ખાલી છે?"],
  hF2: ["Close up the gaps. Read the digits as one.", "जगह बंद करो। अंकों को एक पढ़ो।", "જગ્યા બંધ કરો. અંકોને એક વાંચો."],
  hF3: ["A 0 tile holds a place, adds nothing.", "0 टाइल जगह थामती है, जोड़ती कुछ नहीं।", "0 ટાઇલ જગ્યા પકડે છે, ઉમેરતી કંઈ નથી."],
  hS1: ["Compare the meant number and the reading.", "चाहा हुआ अंक और पढ़ा हुआ मिलाओ।", "ધારેલી અને વંચાયેલી સંખ્યા સરખાવો."],
  hS2: ["Subtract: meant number minus the reading.", "घटाओ: चाही संख्या में से पढ़ी संख्या।", "બાદ કરો: ધારેલી સંખ્યા માઇનસ વંચાયેલી."],
  hS3: ["On the number line, how long is the span?", "संख्या रेखा पर दूरी कितनी है?", "સંખ્યારેખા પર અંતર કેટલું છે?"],
  hV1: ["Which column does the digit land in now?", "अब अंक किस स्तंभ में आ गया?", "હવે અંક કયા સ્તંભમાં આવ્યો?"],
  hV2: ["Each column to the right is a tenth.", "दाईं ओर हर स्तंभ दसवाँ हिस्सा है।", "જમણી તરફ દરેક સ્તંભ દસમો ભાગ છે."],
  hV3: ["So the digit is worth a tenth of before.", "तो अंक का मान पहले का दसवाँ हिस्सा है।", "તો અંકની કિંમત પહેલાંની દસમા ભાગની છે."],
  hZ1: ["Count the empty columns.", "खाली स्तंभ गिनो।", "ખાલી સ્તંભ ગણો."],
  hZ2: ["Each empty column needs its own zero.", "हर खाली स्तंभ को अपना शून्य चाहिए।", "દરેક ખાલી સ્તંભને પોતાનો શૂન્ય જોઈએ."],
  hZ3: ["Count the gaps between first and last digit.", "पहले और अंतिम अंक के बीच की जगहें गिनो।", "પહેલા અને છેલ્લા અંક વચ્ચેની જગ્યા ગણો."],
  hB1: ["First switch the zero tiles on.", "पहले शून्य टाइल चालू करो।", "પહેલાં શૂન્ય ટાઇલ ચાલુ કરો."],
  hB2: ["Choose a tile, then tap its column.", "टाइल चुनो, फिर उसका स्तंभ दबाओ।", "ટાઇલ પસંદ કરો, પછી તેનો સ્તંભ ટેપ કરો."],
  hB3: ["The {d} goes first. Zeros fill the rest.", "पहले {d} रखो। बाकी में शून्य भरो।", "પહેલાં {d} મૂકો. બાકીમાં શૂન્ય ભરો."],
  hT1: ["Remove one zero. The {d} slides right.", "एक शून्य हटाओ। {d} दाईं ओर खिसकता है।", "એક શૂન્ય હટાવો. {d} જમણે ખસે છે."],
  hT2: ["Each place right is a tenth of the last.", "हर दाएँ स्थान का मान पिछले का दसवाँ है।", "જમણી તરફ દરેક સ્થાન પાછલાનો દસમો ભાગ છે."],
  hT3: ["The number becomes a tenth: divide by 10.", "संख्या दसवाँ हिस्सा रह जाती है: 10 से भाग।", "સંખ્યા દસમો ભાગ રહે છે: 10 વડે ભાગો."],
  hL1: ["Is there a digit on its left?", "क्या इसके बाईं ओर कोई अंक है?", "શું તેની ડાબી બાજુ કોઈ અંક છે?"],
  hL2: ["A zero holds a place between two digits.", "शून्य दो अंकों के बीच जगह थामता है।", "શૂન્ય બે અંક વચ્ચે જગ્યા પકડે છે."],
  hL3: ["With nothing on its left, it holds nothing.", "बाईं ओर कुछ न हो तो यह कुछ नहीं थामता।", "ડાબી બાજુ કંઈ ન હોય તો તે કંઈ પકડતો નથી."],
  hD1: ["How many places does the number have?", "संख्या में कितने स्थान हैं?", "સંખ્યામાં કેટલાં સ્થાન છે?"],
  hD2: ["A zero holds a place between digits.", "शून्य अंकों के बीच जगह थामता है।", "શૂન્ય અંકો વચ્ચે જગ્યા પકડે છે."],
  hD3: ["One digit has nothing in between.", "एक अंक में बीच में कुछ नहीं होता।", "એક અંકમાં વચ્ચે કંઈ હોતું નથી."],
  hR1: ["Test each rule on 5000 first.", "हर नियम को पहले 5000 पर परखो।", "દરેક નિયમ પહેલાં 5000 પર ચકાસો."],
  hR2: ["Which rule keeps all three zeros of 5000?", "कौन-सा नियम 5000 के तीनों शून्य रखता है?", "કયો નિયમ 5000 ના ત્રણેય શૂન્ય રાખે છે?"],
  hR3: ["Then check it on 5: it must stay 5.", "फिर 5 पर देखो: वह 5 ही रहे।", "પછી 5 પર જુઓ: તે 5 જ રહેવો જોઈએ."],
  /* working lines (the hint card) */
  w1a: ["An empty column is not read, so the digits close up.", "खाली स्तंभ पढ़ा नहीं जाता, इसलिए अंक पास आ जाते हैं।", "ખાલી સ્તંભ વંચાતો નથી, તેથી અંકો પાસે આવી જાય છે."],
  w1b: ["The board reads {r}. The meant number is {m}.", "बोर्ड {r} पढ़ता है। चाही संख्या {m} है।", "બોર્ડ {r} વાંચે છે. ધારેલી સંખ્યા {m} છે."],
  w1c: ["Mesopotamia: 2 | 5 with a hidden gap could mean {a} or {b}.", "मेसोपोटामिया: छिपी खाली जगह के साथ 2 | 5 का अर्थ {a} या {b} हो सकता है।", "મેસોપોટેમિયા: છુપાયેલી ખાલી જગ્યા સાથે 2 | 5 નો અર્થ {a} અથવા {b} થઈ શકે."],
  w2a: ["The empty column drops out. Every digit left of it falls one place.", "खाली स्तंभ हट जाता है। उसके बाईं ओर हर अंक एक स्थान नीचे आ जाता है।", "ખાલી સ્તંભ નીકળી જાય છે. તેની ડાબી બાજુનો દરેક અંક એક સ્થાન નીચે આવે છે."],
  w2b: ["{m} became {r}: short by {s}.", "{m} बन गया {r}: {s} कम।", "{m} બની ગયું {r}: {s} ઓછું."],
  w3a: ["Chinese rod numerals left a blank: 5 _ 7 2.", "चीनी छड़ अंकों में खाली जगह छोड़ी जाती थी: 5 _ 7 2।", "ચીની સળિયાના અંકોમાં ખાલી જગ્યા છોડાતી: 5 _ 7 2."],
  w3b: ["A blank is easy to miss. A 0 holds the place for sure.", "खाली जगह आसानी से छूट जाती है। 0 जगह पक्की थामता है।", "ખાલી જગ્યા સહેલાઈથી ચૂકી જવાય. 0 જગ્યા પાક્કી પકડે છે."],
  w4a: ["Two gaps need two zeros.", "दो खाली जगहों के लिए दो शून्य चाहिए।", "બે ખાલી જગ્યા માટે બે શૂન્ય જોઈએ."],
  w4b: ["One zero still reads {p}, not {m}.", "एक शून्य से भी {p} पढ़ा जाता है, {m} नहीं।", "એક શૂન્યથી પણ {p} વંચાય છે, {m} નહીં."],
  w5a: ["Mayan 100: a bar (5) over a shell (0) is 5 x 20 + 0 = {n}.", "माया 100: पट्टी (5) के नीचे सीप (0) यानी 5 x 20 + 0 = {n}।", "માયા 100: પટ્ટી (5) નીચે છીપ (0) એટલે 5 x 20 + 0 = {n}."],
  w5b: ["A trailing zero holds a place just like a middle one.", "अंत का शून्य भी बीच वाले की तरह जगह थामता है।", "છેલ્લો શૂન્ય પણ વચ્ચેના જેમ જગ્યા પકડે છે."],
  w6a: ["A zero is needed in every empty place between the first digit and the ones.", "पहले अंक से इकाई तक हर खाली स्थान में शून्य चाहिए।", "પહેલા અંકથી એકમ સુધી દરેક ખાલી સ્થાનમાં શૂન્ય જોઈએ."],
  w6b: ["It is about places, not about numbers.", "यह स्थानों की बात है, संख्याओं की नहीं।", "આ સ્થાનોની વાત છે, સંખ્યાઓની નહીં."]
});

/* ---- the numbers: every reading, shortfall and option below is computed from the cells ---- */
function pv(i, n) { return Math.pow(10, n - 1 - i); }
function readOf(cells) {   /* drop every empty column, read what is left as one number; null when nothing is seated */
  var s = "", i; for (i = 0; i < cells.length; i++) if (cells[i] != null) s += cells[i];
  return s === "" ? null : parseInt(s, 10);
}
function meantOf(cells) { var t = 0, n = cells.length, i; for (i = 0; i < n; i++) t += (cells[i] == null ? 0 : cells[i]) * pv(i, n); return t; }
function gapsOf(cells) { var k = 0, i; for (i = 0; i < cells.length; i++) if (cells[i] == null) k++; return k; }
function partialOf(cells) {   /* repair only the first gap with a 0 */
  var c = cells.slice(), i; for (i = 0; i < c.length; i++) if (c[i] == null) { c[i] = 0; break; } return readOf(c);
}
function digitsOf(n) { return String(n).split("").map(function (d) { return +d; }); }
function rot(a, k) { k = k % a.length; return a.slice(k).concat(a.slice(0, k)); }
function uniq(a) { var o = [], i; for (i = 0; i < a.length; i++) if (o.indexOf(a[i]) < 0) o.push(a[i]); return o; }
var RULE_FN = {
  A: function (s) { return s.replace(/0+$/, "") || s; },
  B: function (s) { return s.indexOf("0") < 0 ? s + "0" : s; },
  C: function (s) { return s; }
};
function ruleOk(k, n) { return parseInt(RULE_FN[k](String(n)), 10) === n; }
function ruleWrote(k, n) { return RULE_FN[k](String(n)); }

var RR = [
  { steps: ["pickP", "fix", "pickS"], cells: [3, null, 5], rot: 0 },
  { steps: ["pickP", "fix", "pickS"], cells: [4, null, 6, 2], rot: 1 },
  { steps: ["pickP", "fix", "pickV"], cells: [5, null, 7, 2], rot: 2 },
  { steps: ["pickP", "fix", "pickZ"], cells: [3, null, null, 5], rot: 3 },
  { steps: ["build", "pickT", "pickL"], target: 5000, lead: [0, 9], rot: 1 },
  { steps: ["rule", "pickD"], tests: [5000, 5], rules: ["A", "C", "B"], one: [6], rot: 0 }
];
RR.forEach(function (r) { if (r.cells) { r.m = meantOf(r.cells); r.read = readOf(r.cells); } else if (r.target) { r.m = r.target; } });

var CG = { cols: [], tiles: {}, zon: null };
function wantCells(r) { return r.cells ? r.cells : digitsOf(r.target); }
function lockedAt(r, i) { return !!(r.cells && r.cells[i] != null); }
function viewCells(r, id, w) { return id === "pickL" ? r.lead : id === "pickD" ? r.one : w.cells; }
function placeName(v) { return v === 1000 ? "pTh" : v === 100 ? "pH" : v === 10 ? "pT" : "pO"; }
function leadDigit(r) { return r.cells ? r.cells[0] : digitsOf(r.target)[0]; }

function seat(i, d) {
  var w = S.w, r = roundOf();
  if (lockedAt(r, i)) { softMiss(tr("mLocked")); return; }
  w.cells[i] = d; w.placed = (w.placed || 0) + 1; w.sel = null; sfx.pop(); say(tr("mSeat", { n: readOf(w.cells) == null ? 0 : readOf(w.cells) }), "good"); R.lastAct = now();
}
function colAt(x, y) {
  var i; for (i = 0; i < CG.cols.length; i++) { var c = CG.cols[i]; if (x >= c.x - 10 && x <= c.x + c.w + 10 && y >= c.y - 10 && y <= c.y + c.h + 10) return i; }
  return -1;
}
function toggleZero() { var w = S.w; w.zeroOn = !w.zeroOn; sfx.tick(); if (w.zeroOn) say(tr("mZeroOn"), "info"); }
function clearBoard() { var w = S.w, r = roundOf(); w.cells = r.cells ? r.cells.slice() : digitsOf(r.target).map(function () { return null; }); w.sel = null; w.placed = 0; sfx.tick(); }

function tile(g, d, x, y, s, o) {   /* a digit tile (>= 104 for the tray) */
  o = o || {}; var gg = grp(g, o.dim ? { opacity: 0.42, "pointer-events": "none" } : {});
  el("rect", { x: x + 4, y: y + 6, width: s, height: s, rx: 20, fill: "#1D2330", "fill-opacity": 0.14 }, gg);
  el("rect", { x: x, y: y, width: s, height: s, rx: 20, fill: o.fill || "#fff", stroke: o.stroke || C.accent, "stroke-width": o.sw || 4 }, gg);
  txt(gg, String(d), x + s / 2, y + s / 2 + T.display * 0.35, { size: "display", anchor: "middle", fill: o.ink || C.accentDark });
  return gg;
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { cells: r.cells ? r.cells.slice() : r.target ? digitsOf(r.target).map(function () { return null; }) : [], zeroOn: false, sel: null, drag: null, placed: 0, rule: null, tested: false }; },
  task: function (r, id) {
    if (id === "pickP") return tr(gapsOf(r.cells) > 1 ? "tPickP2" : "tPickP", { m: r.m });
    if (id === "fix") return tr("tFix", { m: r.m });
    if (id === "pickS") return tr("tPickS", { r: r.read, m: r.m });
    if (id === "pickV") return tr("tPickV", { d: leadDigit(r) });
    if (id === "pickZ") return tr("tPickZ", { m: r.m });
    if (id === "build") return tr("tBuild", { m: r.m });
    if (id === "pickT") return tr("tPickT", { m: r.m });
    if (id === "pickL") return tr("tPickL", { s: "0" + r.lead[1] });
    if (id === "rule") return tr("tRule", { a: r.tests[0], b: r.tests[1] });
    return tr("tPickD", { n: r.one[0] });
  },
  say: function (r, id) { return id === "fix" ? tr("sayFix") : id === "build" ? tr("sayBuild") : id === "rule" ? tr("sayRule") : id === "pickP" ? tr("sayPick") : tr("sayQ"); },
  ready: function (r, id, w) {
    if (id === "fix") return w.zeroOn || w.placed > 0;
    if (id === "build") return w.cells.some(function (c) { return c != null; });
    if (id === "rule") return w.tested;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "fix" || id === "build") { var rd = readOf(w.cells); return rd === r.m ? null : { n: rd == null ? 0 : rd }; }
    if (id === "rule") { var k = r.rules[w.rule], bad = r.tests.filter(function (n) { return !ruleOk(k, n); }); return bad.length ? { x: bad[0] } : null; }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "fix") { w.cells = w.cells.map(function (c) { return c == null ? 0 : c; }); w.zeroOn = true; }
    if (id === "build") { w.cells = digitsOf(r.target); w.zeroOn = true; }
    if (id === "rule") { w.rule = r.rules.indexOf("C"); w.tested = true; }
  },
  pick: function (r, id) {
    var c = r.cells, v, o, ans;
    if (id === "pickP") { o = uniq([r.read, r.m, r.read * 10, gapsOf(c) > 1 ? partialOf(c) : r.m * 10]); ans = r.read; }
    else if (id === "pickS") { var sh = r.m - r.read; o = [sh, r.read, r.m, sh / 10]; ans = sh; }
    else if (id === "pickV") { v = leadDigit(r) * Math.pow(10, String(r.read).length - 1); o = [v, v * 10, v / 10, leadDigit(r)]; ans = v; }
    else if (id === "pickZ") { var g = gapsOf(c); o = [g, g - 1, g + 1, g + 2]; ans = g; }
    else if (id === "pickT") { v = Math.floor(r.target / 10); o = [v, r.target, v / 10, leadDigit(r)]; ans = v; }
    else if (id === "pickL") return { opts: [tr("oHolds"), tr("oDropped")], ans: tr("oDropped") };
    else return { opts: [tr("no"), tr("yes")], ans: tr("no") };
    o = rot(o, r.rot).map(String);
    return { opts: o, ans: String(ans) };
  },
  truth: function (r) { var id = r.steps[r.steps.length - 1]; return id === "rule" ? tr("ruleC") : ENG.pick(r, id).ans; },
  msg: function (r, id, kind, j) {
    var rd = r.read, sh = r.cells ? r.m - r.read : 0;
    if (id === "pickP") return kind === "right" ? tr("rPickP") : kind === "ans" ? tr("ansPickP", { r: rd, m: r.m }) : tr("missPickP");
    if (id === "fix") return kind === "right" ? tr("rFix", { m: r.m }) : kind === "ans" ? tr("ansFix", { m: r.m }) : tr("missFix", { n: j ? j.n : 0 });
    if (id === "build") return kind === "right" ? tr("rBuild") : kind === "ans" ? tr("ansBuild", { m: r.m }) : tr("missBuild", { n: j ? j.n : 0, m: r.m });
    if (id === "rule") return kind === "right" ? tr("rRule") : kind === "ans" ? tr("ansRule") : tr("missRule", { x: j ? j.x : 5000 });
    if (kind === "ans") return tr("ansPick");
    if (kind === "miss") return tr("missPick");
    return id === "pickS" ? tr("rPickS", { s: sh }) : id === "pickV" ? tr("rPickV") : id === "pickZ" ? tr("rPickZ") : id === "pickT" ? tr("rPickT") : id === "pickL" ? tr("rPickL") : tr("rPickD");
  },
  hints: function (r, id) {
    if (id === "pickP") return [tr("hP1"), tr("hP2"), tr("hP3")];
    if (id === "fix") return [tr("hF1"), tr("hF2"), tr("hF3")];
    if (id === "pickS") return [tr("hS1"), tr("hS2"), tr("hS3")];
    if (id === "pickV") return [tr("hV1"), tr("hV2"), tr("hV3")];
    if (id === "pickZ") return [tr("hZ1"), tr("hZ2"), tr("hZ3")];
    if (id === "build") return [tr("hB1"), tr("hB2"), tr("hB3", { d: leadDigit(r) })];
    if (id === "pickT") return [tr("hT1", { d: leadDigit(r) }), tr("hT2"), tr("hT3")];
    if (id === "pickL") return [tr("hL1"), tr("hL2"), tr("hL3")];
    if (id === "pickD") return [tr("hD1"), tr("hD2"), tr("hD3")];
    return [tr("hR1"), tr("hR2"), tr("hR3")];
  },
  working: function (r) {
    var i = RR.indexOf(r);
    if (i === 0) return [tr("w1a"), tr("w1b", { r: r.read, m: r.m }), tr("w1c", { a: 2 * 60 + 5, b: 2 * 3600 + 5 })];
    if (i === 1) return [tr("w2a"), tr("w2b", { m: r.m, r: r.read, s: r.m - r.read })];
    if (i === 2) return [tr("w3a"), tr("w3b")];
    if (i === 3) return [tr("w4a"), tr("w4b", { p: partialOf(r.cells), m: r.m })];
    if (i === 4) return [tr("w5a", { n: 5 * 20 + 0 }), tr("w5b")];
    return [tr("w6a"), tr("w6b")];
  },
  snap: function (r, w, id) {
    var hide = id === "pickP", o = { cells: w.cells.map(function (c) { return c == null ? "empty" : c; }), zeroTilesOn: w.zeroOn, seated: w.placed || 0, selectedTile: w.sel };
    if (!hide) o.boardReads = readOf(w.cells);
    if (id === "rule") { o.rule = w.rule == null ? null : r.rules[w.rule]; o.ruleTested = w.tested; }
    return o;
  },
  solve: function (r, id, w) {
    if (id === "fix" || id === "build" || id === "rule") this.reveal(r, id, w);
  },
  wrong: function (r, id, w) {
    if (id === "fix") { w.zeroOn = true; if (gapsOf(w.cells) > 1) { var i = w.cells.indexOf(null); w.cells[i] = 0; w.placed = 1; } }
    if (id === "build") { w.zeroOn = true; w.cells[0] = digitsOf(r.target)[0]; w.placed = 1; }
    if (id === "rule") { w.rule = r.rules.indexOf("A"); w.tested = true; }
  },
  introArt: function (g, x, y, w, h) {
    var i, cw = 96; for (i = 0; i < 3; i++) el("rect", { x: x + w / 2 - 162 + i * 112, y: y + h / 2 - 48, width: cw, height: cw, rx: 18, fill: "#fff", stroke: i === 1 ? C.coral : C.accent, "stroke-width": 5, "stroke-dasharray": i === 1 ? "10 10" : null }, g);
    txt(g, "3", x + w / 2 - 114, y + h / 2 + 24, { size: "display", anchor: "middle", fill: C.accentDark }); txt(g, "5", x + w / 2 + 110, y + h / 2 + 24, { size: "display", anchor: "middle", fill: C.accentDark });
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId();
    if (id !== "fix" && id !== "build") return;
    if (kind === "down") {
      if (name.charAt(0) === "t") {
        var d = +name.slice(1);
        if (d === 0 && !w.zeroOn) { softMiss(tr("mNeedOn")); return; }
        w.drag = { d: d, x: x, y: y };
      }
    } else if (kind === "move") { if (w.drag) { w.drag.x = x; w.drag.y = y; } }
    else if (kind === "up") {
      if (w.drag) {
        var dd = w.drag.d; w.drag = null;
        if (moved) { var ci = colAt(x, y); if (ci >= 0) seat(ci, dd); }
        else { w.sel = w.sel === dd ? null : dd; sfx.tick(); if (w.sel != null) say(tr("mPickTile"), "info"); }
      } else if (name.charAt(0) === "c" && !moved) {
        var i = +name.slice(1);
        if (w.sel != null) seat(i, w.sel);
        else if (w.cells[i] != null && !lockedAt(roundOf(), i)) { w.cells[i] = null; sfx.tick(); }
        else softMiss(tr(lockedAt(roundOf(), i) ? "mLocked" : "mTapTile"));
      }
    } else if (kind === "cancel") w.drag = null;
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pick = isPick(id), hasPanel = id === "fix" || id === "build" || id === "rule";
    var x0 = 44, x1 = hasPanel ? bw - 40 - 330 - 30 : bw - 44, leftW = x1 - x0, px = bw - 40 - 330, i;
    CG.cols = []; CG.tiles = {};
    if (id === "rule") { ruleBoard(g, bw, bh, x0, leftW, px, r, w); return; }
    var cells = viewCells(r, id, w), n = cells.length, cw = Math.min(250, Math.floor((leftW - (n - 1) * 16) / n)), tot = n * cw + (n - 1) * 16, cx0 = x0 + (leftW - tot) / 2;
    var hideRead = id === "pickP", rd = readOf(cells), meant = meantOf(cells), lead0 = id === "pickL";
    var sy = 128, sh = 104;
    for (i = 0; i < n; i++) {
      var cx = cx0 + i * (cw + 16), v = pv(i, n), c = cells[i], lk = lead0 || id === "pickD" || lockedAt(r, i) || pick;
      txt(g, String(v), cx + cw / 2, 70, { size: "label", anchor: "middle", fill: C.accentDark });
      txt(g, tr(placeName(v)), cx + cw / 2, 116, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: cw - 8, sizes: ["micro"] });
      CG.cols.push({ x: cx, y: sy, w: cw, h: sh });
      if (c == null) {
        el("rect", { x: cx, y: sy, width: cw, height: sh, rx: 22, fill: "#fff", "fill-opacity": 0.6, stroke: C.coral, "stroke-width": 5, "stroke-dasharray": "12 10" }, g);
      } else {
        var isZ = c === 0 && !lockedAt(r, i) && !lead0, lz = lead0 && i === 0;
        el("rect", { x: cx, y: sy, width: cw, height: sh, rx: 22, fill: lz ? "#F0EEE6" : isZ ? C.goodPale : C.accentPale, stroke: lz ? C.hair : isZ ? C.good : C.accent, "stroke-width": 4, "stroke-dasharray": lz ? "8 8" : null }, g);
        txt(g, String(c), cx + cw / 2, sy + sh / 2 + T.display * 0.35, { size: "display", anchor: "middle", fill: lz ? C.inkSoft : isZ ? C.goodDark : C.accentDark });
      }
    }
    /* the reading strip */
    var ty = 244, th = 132;
    el("rect", { x: x0, y: ty, width: leftW, height: th, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    var lab = tr("reads"), lw = measure(lab, T.label, REG);
    txt(g, lab, x0 + 26, ty + 58, { size: "label", weight: REG, fill: C.inkSoft });
    if (hideRead) { txt(g, "?", x0 + 26 + lw + 24, ty + 62, { size: "xl", fill: C.purple }); txt(g, tr("hid"), x0 + leftW - 24, ty + 112, { size: "micro", anchor: "end", weight: REG, fill: C.inkSoft, maxw: leftW - 100, sizes: ["micro"] }); }
    else if (rd == null) txt(g, tr("noNum"), x0 + 26 + lw + 24, ty + 58, { size: "label", fill: C.inkSoft });
    else {
      var off = id === "fix" && rd !== meant;
      txt(g, String(rd), x0 + 26 + lw + 24, ty + 62, { size: "xl", fill: off ? C.coralDark : C.goodDark });
      var terms = cells.map(function (c, k) { return (c == null ? 0 : c) + "×" + pv(k, n); }).join(" + ") + " = " + meant;
      if (id === "build") txt(g, tr("aim") + ": " + r.m, x0 + 26, ty + 116, { size: "micro", weight: REG, fill: C.inkSoft, maxw: leftW - 52, sizes: ["micro"] });
      else txt(g, tr("meant") + ": " + terms, x0 + 26, ty + 116, { size: "micro", weight: REG, fill: C.inkSoft, maxw: leftW - 52, sizes: ["micro"] });
    }
    /* the number line: current reading against the meant number, from the same origin */
    var mode = id === "fix" ? "full" : (id === "pickS" || id === "pickV" || id === "pickZ") ? "dots" : "none";
    if (mode !== "none" && rd != null) {
      var rr = mode === "dots" ? r.read : rd, mm = r.m, mx = Math.max(rr, mm), nx0 = x0 + 40, nw = leftW - 80, nly = bh - 70;
      var X = function (val) { return nx0 + val / mx * nw; };
      gline(g, [nx0 - 14, nly], [nx0 + nw + 14, nly], C.inkSoft, 6);
      el("circle", { cx: nx0, cy: nly, r: 8, fill: C.inkSoft }, g);
      if (rr < mm) {
        if (mode === "full") {
          var bx0 = X(rr), bx1 = X(mm), by = nly - 28; gline(g, [bx0, by], [bx1, by], C.coral, 6);
          gline(g, [bx0, by - 12], [bx0, by + 12], C.coral, 6); gline(g, [bx1, by - 12], [bx1, by + 12], C.coral, 6);
          var st = tr("shortBy", { s: mm - rr }), sw2 = measure(st, T.label) / 2 + 6;
          txt(g, st, clampN((bx0 + bx1) / 2, nx0 + sw2, nx0 + nw - sw2), by - 20, { size: "label", anchor: "middle", fill: C.coralDark });
        }
        el("circle", { cx: X(rr), cy: nly, r: 15, fill: C.coral, stroke: "#fff", "stroke-width": 4 }, g);
        txt(g, String(rr), X(rr), nly + 42, { size: "label", anchor: "middle", fill: C.coralDark });
        if (X(rr) - nx0 > 110) txt(g, "0", nx0, nly + 42, { size: "label", anchor: "middle", fill: C.inkSoft });
      }
      el("circle", { cx: X(mm), cy: nly, r: 17, fill: C.good, stroke: "#fff", "stroke-width": 4 }, g);
      var ml = String(mm), mlw = measure(ml, T.label) / 2 + 4;
      txt(g, ml, clampN(X(mm), nx0 + mlw, nx0 + nw + 10 - mlw + 20), nly + 42, { size: "label", anchor: "middle", fill: C.goodDark });
      if (rr >= mm && mode === "full") txt(g, tr("same"), nx0 + nw, nly - 28, { size: "label", anchor: "end", fill: C.goodDark });
    }
    /* the panel: zero supply, tray, clear */
    if (hasPanel) {
      bbtn(g, "zon", "zero tiles", px, 46, 330, 104, tr(w.zeroOn ? "zOn" : "zOff"), toggleZero, { kind: w.zeroOn ? "good" : "ghost", size: "prompt", disabled: S.closed, dim: false });
      var ds = id === "build" ? uniq(digitsOf(r.target).filter(function (d) { return d !== 0; })).concat([0]) : [0], k;
      for (k = 0; k < ds.length; k++) {
        var tx = px + k * 114, ty2 = 170, dim = ds[k] === 0 && !w.zeroOn;
        tile(g, ds[k], tx, ty2, 104, { dim: dim, stroke: w.sel === ds[k] ? C.purple : C.accent, sw: w.sel === ds[k] ? 8 : 4 });
        CG.tiles[ds[k]] = { x: tx + 52, y: ty2 + 52 };
      }
      bbtn(g, "clear", "clear", px, 294, 330, 104, tr("clear"), clearBoard, { kind: "ghost", size: "prompt", disabled: S.closed || !(w.placed > 0) });
    }
    /* handles LAST: column taps, tray tiles, the tile being dragged */
    for (i = 0; i < n && hasPanel; i++) { var cc = CG.cols[i]; el("rect", { x: cc.x, y: 48, width: cc.w, height: cc.y + cc.h - 48, fill: "transparent", "data-drag": "c" + i }, g); }
    if (hasPanel) Object.keys(CG.tiles).forEach(function (d) { var t = CG.tiles[d]; el("rect", { x: t.x - 52, y: t.y - 52, width: 104, height: 104, fill: "transparent", "data-drag": "t" + d }, g); });
    if (w.drag) tile(g, w.drag.d, w.drag.x - 52, w.drag.y - 52, 104, { stroke: C.purple, sw: 8 }).setAttribute("pointer-events", "none");
  },
  geo: function () { return { cols: CG.cols, tiles: CG.tiles, zeroOn: S.w.zeroOn, cells: S.w.cells }; },
  pillKeys: {
    sayPick: 0, sayFix: 0, sayBuild: 0, sayRule: 0, sayQ: 0, mSeat: { n: 5000 }, mNeedOn: 0, mZeroOn: 0, mPickTile: 0, mTapTile: 0, mLocked: 0, mRuleRun: { a: 5000, b: 5 }, mChooseRule: 0,
    rPickP: 0, rFix: { m: 4062 }, rPickS: { s: 3600 }, rPickV: 0, rPickZ: 0, rBuild: 0, rPickT: 0, rPickL: 0, rRule: 0, rPickD: 0, missPickP: 0, missPick: 0, missFix: { n: 4620 }, missBuild: { n: 5000, m: 5000 },
    missRule: { x: 5000 }, ansPickP: { r: 462, m: 4062 }, ansFix: { m: 4062 }, ansBuild: { m: 5000 }, ansRule: 0, ansPick: 0,
    hP1: 0, hP2: 0, hP3: 0, hF1: 0, hF2: 0, hF3: 0, hS1: 0, hS2: 0, hS3: 0, hV1: 0, hV2: 0, hV3: 0, hZ1: 0, hZ2: 0, hZ3: 0, hB1: 0, hB2: 0, hB3: { d: 5 }, hT1: { d: 5 }, hT2: 0, hT3: 0,
    hL1: 0, hL2: 0, hL3: 0, hD1: 0, hD2: 0, hD3: 0, hR1: 0, hR2: 0, hR3: 0
  }
};

/* the rule tester board: three rule cards on the left, the test button and its results in the panel */
function ruleBoard(g, bw, bh, x0, leftW, px, r, w) {
  var i, names = r.rules.map(function (k) { return "rule" + k; });
  for (i = 0; i < 3; i++) {
    var y = 50 + i * 120, sel = w.rule === i, lines = wrapLines(tr(names[i]), leftW - 60, T.label), one = lines.length === 1;
    var bg = (function (k) {
      return bbtn(g, "rule" + k, "rule", x0, y, leftW, 104, null, function () { w.rule = k; w.tested = false; sfx.tick(); }, { kind: sel ? "selected" : "ghost", r: 26, disabled: S.closed, dim: false });
    })(i);
    lines.slice(0, 2).forEach(function (ln, j) { txt(bg, ln, x0 + 30, y + (one ? 66 : 44 + j * 38), { size: "label", fill: sel ? C.accentDark : C.ink, weight: REG }); });
  }
  bbtn(g, "test", "run test", px, 50, 330, 104, tr("runTest"), function () { if (w.rule == null) { softMiss(tr("mChooseRule")); return; } w.tested = true; sfx.pop(); say(tr("mRuleRun", { a: r.tests[0], b: r.tests[1] }), "info"); }, { kind: "primary", size: "prompt", disabled: S.closed });
  if (w.tested && w.rule != null) {
    var k = r.rules[w.rule];
    r.tests.forEach(function (n, j) {
      var y = 176 + j * 96, ok = ruleOk(k, n), wrote = ruleWrote(k, n), shown = parseInt(wrote, 10);
      el("rect", { x: px, y: y, width: 330, height: 80, rx: 40, fill: ok ? C.goodPale : "#fff", stroke: ok ? C.good : C.coral, "stroke-width": 4 }, g);
      txt(g, n + " → " + shown, px + 28, y + 52, { size: "label", fill: ok ? C.goodDark : C.coralDark, maxw: 200, sizes: ["label", "micro"] });
      el("circle", { cx: px + 330 - 44, cy: y + 40, r: 22, fill: ok ? C.good : C.coral }, g);
      if (ok) tickMark(g, px + 330 - 44, y + 42, 18, "#fff");
      else el("path", { d: "M" + (px + 330 - 52) + " " + (y + 32) + " l16 16 M" + (px + 330 - 36) + " " + (y + 32) + " l-16 16", stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round" }, g);
    });
  }
}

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
post({ type: "ready", toolId: TOOL_ID, toolKey: "zero_placeholder_breaker" });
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
