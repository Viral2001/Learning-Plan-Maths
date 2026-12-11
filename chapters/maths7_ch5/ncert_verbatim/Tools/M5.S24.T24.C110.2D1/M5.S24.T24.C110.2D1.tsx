// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch5_viral_newtools/class7_ch5_same_side_interior_angle_lab.html ("Same Side Interior Angle Lab", M5.S24.T24.C110.2D1; the HTML's own id was class7_ch5_same_side_interior_angle_lab).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M5.S24.T24.C110.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Same Side Interior Angle Lab board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Same Side Interior Angle Lab"></svg>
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
/* Same Side Interior Angle Lab · M5.S24.T24.C110.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 5 Parallel and Intersecting Lines.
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
var TOOL_ID = "M5.S24.T24.C110.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch5:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Same Side Interior Angle Lab
// KEY: same_side_interior_angle_lab
// PICS: hero_sameside

/* NCERT Ganita Prakash Grade 7 ch 5, interior angles on the same side of a transversal (plan slot M5.S24.T24.C110.2D1).
   Learning object: two parallel lines, a transversal that TURNS (a slider), angles 1-8, the interior angles 3,6 (blue) and 4,5 (red) shaded, and a
   SUM BAR that lays the two shaded angles end to end against a straight line marked 180. The child sets an angle, predicts its same-side partner on a
   keypad, then checks the bar. Card 5 uses the four-sided mode (a parallelogram: the same two lines cut by a second, parallel transversal). */
Object.assign(STR, {
  title: ["Same Side Interior Angle Lab", "एक ही ओर के अंतः कोण प्रयोगशाला", "એક જ બાજુના અંતઃકોણ પ્રયોગશાળા"],
  blurb: ["Turn the lines. Find the angle that makes 180°.", "रेखाओं को घुमाओ। 180° बनाने वाला कोण खोजो।", "રેખાઓ ફેરવો. 180° બનાવતો ખૂણો શોધો."],
  finishTitle: ["Same-side interior angles add to 180°", "एक ही ओर के अंतः कोणों का योग 180° है", "એક જ બાજુના અંતઃકોણનો સરવાળો 180° છે"],
  /* ---- task card ---- */
  tTurn: ["Turn the lines until angle {n} is {v}°.", "रेखाओं को घुमाओ जब तक कोण {n} = {v}° हो जाए।", "ખૂણો {n} = {v}° થાય ત્યાં સુધી રેખાઓ ફેરવો."],
  tTurnQ: ["Press Four-sided figure. Turn angle {n} to {v}°.", "चतुर्भुज दबाओ। कोण {n} को {v}° तक घुमाओ।", "ચતુષ્કોણ દબાવો. ખૂણો {n} ને {v}° સુધી ફેરવો."],
  tTurn6: ["Turn until angle 3 is {v}°. Angle 6 shows {w}°.", "कोण 3 = {v}° करो। यहाँ कोण 6 = {w}° है।", "ખૂણો 3 = {v}° કરો. અહીં ખૂણો 6 = {w}° છે."],
  tPair: ["Which angle is the same-side partner of angle {n}?", "कोण {n} का एक ही ओर वाला साथी कौन-सा कोण है?", "ખૂણો {n} નો એક જ બાજુનો જોડીદાર કયો ખૂણો છે?"],
  tPair2: ["Which two angles are same-side interior angles?", "कौन-से दो कोण एक ही ओर के अंतः कोण हैं?", "કયા બે ખૂણા એક જ બાજુના અંતઃકોણ છે?"],
  tType: ["Angle {n} is {v}°. Type angle {m}.", "कोण {n} = {v}° है। कोण {m} लिखो।", "ખૂણો {n} = {v}° છે. ખૂણો {m} લખો."],
  tTypeP: ["Parallel lines. Angle {n} is {v}°. Type angle {m}.", "समानांतर रेखाएँ। कोण {n} = {v}° है। कोण {m} लिखो।", "સમાંતર રેખાઓ. ખૂણો {n} = {v}° છે. ખૂણો {m} લખો."],
  tSum: ["Angle 3 is {a}°, angle 6 is {b}°. Type their sum.", "कोण 3 = {a}°, कोण 6 = {b}° है। इनका योग लिखो।", "ખૂણો 3 = {a}°, ખૂણો 6 = {b}° છે. તેનો સરવાળો લખો."],
  tPar: ["Are the two lines parallel?", "क्या दोनों रेखाएँ समानांतर हैं?", "શું બંને રેખાઓ સમાંતર છે?"],
  tAll: ["The lines are parallel. How many angles are 90°?", "रेखाएँ समानांतर हैं। कितने कोण 90° के हैं?", "રેખાઓ સમાંતર છે. કેટલા ખૂણા 90° ના છે?"],
  /* ---- pick options ---- */
  oAng: ["Angle {n}", "कोण {n}", "ખૂણો {n}"], oPair: ["{a} and {b}", "{a} और {b}", "{a} અને {b}"],
  oNoMeet: ["No, they would meet", "नहीं, ये मिल जाएँगी", "ના, તે મળી જશે"], oYesPar: ["Yes, parallel", "हाँ, समानांतर", "હા, સમાંતર"],
  oAll8: ["All 8", "सभी 8", "બધા 8"], oOnly4: ["Only 4", "सिर्फ़ 4", "ફક્ત 4"], oOnly2: ["Only 2", "सिर्फ़ 2", "ફક્ત 2"],
  /* ---- board words ---- */
  sumBar: ["Sum bar", "योग पट्टी", "સરવાળા પટ્ટી"], angleW: ["Angle {n}: {v}°", "कोण {n}: {v}°", "ખૂણો {n}: {v}°"],
  quadBtn: ["Four-sided figure", "चतुर्भुज", "ચતુષ્કોણ"], boxAngle: ["Angle {n}", "कोण {n}", "ખૂણો {n}"], boxSum: ["Sum", "योग", "સરવાળો"],
  pGap: ["gap: {g}°", "खाली: {g}°", "ખાલી: {g}°"], pOver: ["{g}° too long", "{g}° ज़्यादा", "{g}° વધારે"], pFull: ["fills the line", "पूरी रेखा भरी", "આખી રેખા ભરાઈ"],
  pMeet: ["lines meet", "रेखाएँ मिलती हैं", "રેખાઓ મળે છે"],
  /* ---- the message pill (every one <= 44 characters in en, hi and gu) ---- */
  sayTurn: ["Drag the slider. Within 1° is fine.", "स्लाइडर खींचो। 1° तक का अंतर ठीक है।", "સ્લાઇડર ખેંચો. 1° સુધીનો ફરક ચાલશે."],
  sayTurnQ: ["Press the button, then drag the slider.", "बटन दबाओ, फिर स्लाइडर खींचो।", "બટન દબાવો, પછી સ્લાઇડર ખેંચો."],
  sayPair: ["Same side, between the two lines.", "एक ही ओर, दोनों रेखाओं के बीच।", "એક જ બાજુ, બંને રેખાઓ વચ્ચે."],
  sayType: ["Predict first. Then check the bar.", "पहले अनुमान लगाओ। फिर पट्टी जाँचो।", "પહેલાં અનુમાન કરો. પછી પટ્ટી તપાસો."],
  saySum: ["Add the two angles on the bar.", "पट्टी के दोनों कोण जोड़ो।", "પટ્ટીના બંને ખૂણા ઉમેરો."],
  sayPar: ["Look at the bar. Does it fill 180°?", "पट्टी देखो। क्या 180° भरा?", "પટ્ટી જુઓ. શું 180° ભરાયું?"],
  sayAll: ["Think about all eight angles.", "आठों कोणों के बारे में सोचो।", "આઠેય ખૂણા વિશે વિચારો."],
  mTurnOK: ["Angle {n} is {v}°. Press Check.", "कोण {n} = {v}° है। जाँचें दबाओ।", "ખૂણો {n} = {v}° છે. તપાસો દબાવો."],
  mNeedQuad: ["Press Four-sided figure first.", "पहले चतुर्भुज दबाओ।", "પહેલાં ચતુષ્કોણ દબાવો."],
  mQuadOn: ["Corners A, B, C, D. Turn angle A.", "कोने A, B, C, D। कोण A घुमाओ।", "ખૂણા A, B, C, D. ખૂણો A ફેરવો."],
  mQuadOff: ["Back to two lines. Press it again.", "फिर दो रेखाएँ। दोबारा दबाओ।", "ફરી બે રેખાઓ. ફરી દબાવો."],
  mOff: ["Use at most three digits.", "अधिकतम तीन अंक लिखो।", "વધુમાં વધુ ત્રણ અંક લખો."],
  rTurn: ["Good! Angle {n} is {v}°.", "बढ़िया! कोण {n} = {v}° है।", "સરસ! ખૂણો {n} = {v}° છે."],
  ansTurn: ["The lines are turned to {v}° for you.", "रेखाएँ तुम्हारे लिए {v}° पर घुमा दीं।", "રેખાઓ તમારા માટે {v}° પર ફેરવી."],
  rPartner: ["Yes! Angle {m} is its same-side partner.", "हाँ! कोण {m} उसका एक ही ओर का साथी है।", "હા! ખૂણો {m} તેનો એક જ બાજુનો જોડીદાર છે."],
  mPartner: ["Not that one. Same side, between lines.", "वह नहीं। एक ही ओर, रेखाओं के बीच।", "એ નહીં. એક જ બાજુ, રેખાઓ વચ્ચે."],
  aPartner: ["It is angle {m}: same side, between lines.", "वह कोण {m} है: एक ही ओर, रेखाओं के बीच।", "એ ખૂણો {m} છે: એક જ બાજુ, રેખાઓ વચ્ચે."],
  rPairName: ["Yes! {a} and {b} are on the same side.", "हाँ! {a} और {b} एक ही ओर हैं।", "હા! {a} અને {b} એક જ બાજુ છે."],
  mPairName: ["Look at the colours: same side, inside.", "रंग देखो: एक ही ओर, भीतर।", "રંગ જુઓ: એક જ બાજુ, અંદર."],
  aPairName: ["The pair is {a} and {b}.", "जोड़ी {a} और {b} है।", "જોડી {a} અને {b} છે."],
  rPairOk: ["{n} + {k} = 180° and {k} = {m}, so {n} + {m} = 180°", "{n} + {k} = 180° और {k} = {m}, इसलिए {n} + {m} = 180°", "{n} + {k} = 180° અને {k} = {m}, તેથી {n} + {m} = 180°"],
  rQuad: ["Right! {n} + {m} = 180° (parallel sides).", "सही! {n} + {m} = 180° (समानांतर भुजाएँ)।", "સાચું! {n} + {m} = 180° (સમાંતર બાજુઓ)."],
  rSum: ["Right: {a}° + {b}° = {s}°, not 180°.", "सही: {a}° + {b}° = {s}°, 180° नहीं।", "સાચું: {a}° + {b}° = {s}°, 180° નહીં."],
  rPar: ["Right! {s}° is not 180°: not parallel.", "सही! {s}° ≠ 180°: समानांतर नहीं।", "સાચું! {s}° ≠ 180°: સમાંતર નથી."],
  rAll: ["Yes! All eight angles are 90°.", "हाँ! आठों कोण 90° के हैं।", "હા! આઠેય ખૂણા 90° ના છે."],
  mPar: ["Look at the gap. Is the sum 180°?", "खाली जगह देखो। क्या योग 180° है?", "ખાલી જગ્યા જુઓ. શું સરવાળો 180° છે?"],
  aPar: ["The sum is {s}°, so the lines meet.", "योग {s}° है, इसलिए रेखाएँ मिलती हैं।", "સરવાળો {s}° છે, તેથી રેખાઓ મળે છે."],
  mAll: ["Count: equal pairs and straight lines.", "गिनो: बराबर जोड़ियाँ और सरल रेखाएँ।", "ગણો: સરખી જોડ અને સીધી રેખાઓ."],
  aAll: ["Every angle is 90° or 180° − 90°.", "हर कोण 90° या 180° − 90° है।", "દરેક ખૂણો 90° અથવા 180° − 90° છે."],
  mEq: ["Not equal! They are {v}° and {t}°.", "बराबर नहीं! ये {v}° और {t}° हैं।", "સરખા નથી! તે {v}° અને {t}° છે."],
  mGap: ["{a}° + {v}° = {s}°: gap of {g}°.", "{a}° + {v}° = {s}°: {g}° खाली।", "{a}° + {v}° = {s}°: {g}° ખાલી."],
  mOver: ["{a}° + {v}° = {s}°: {g}° too long.", "{a}° + {v}° = {s}°: {g}° ज़्यादा।", "{a}° + {v}° = {s}°: {g}° વધારે."],
  mSum180: ["Not 180°! Add {a}° + {b}° again.", "180° नहीं! {a}° + {b}° फिर जोड़ो।", "180° નહીં! {a}° + {b}° ફરી ઉમેરો."],
  mSumBad: ["{a}° + {b}° is not {v}°. Add again.", "{a}° + {b}° ≠ {v}°। फिर जोड़ो।", "{a}° + {b}° ≠ {v}°. ફરી ઉમેરો."],
  ansType: ["Angle {m} is {t}°. {a}° + {t}° = 180°.", "कोण {m} = {t}° है। {a}° + {t}° = 180°।", "ખૂણો {m} = {t}° છે. {a}° + {t}° = 180°."],
  ansSum: ["{a}° + {b}° = {s}°. Not 180°.", "{a}° + {b}° = {s}°। 180° नहीं।", "{a}° + {b}° = {s}°. 180° નહીં."],
  /* ---- hints: orienting, strategic, specific ---- */
  hTurn1: ["Drag the slider, or press − and +.", "स्लाइडर खींचो, या − और + दबाओ।", "સ્લાઇડર ખેંચો, અથવા − અને + દબાવો."],
  hTurn2: ["Watch angle {n} on the slider.", "स्लाइडर पर कोण {n} देखो।", "સ્લાઇડર પર ખૂણો {n} જુઓ."],
  hTurn3: ["Stop when it says {v}°. 1° off is fine.", "{v}° दिखे तो रुको। 1° का अंतर ठीक है।", "{v}° દેખાય ત્યારે અટકો. 1° ફરક ચાલશે."],
  hPair1: ["Which angles lie between the two lines?", "कौन-से कोण दोनों रेखाओं के बीच हैं?", "કયા ખૂણા બંને રેખાઓ વચ્ચે છે?"],
  hPair2: ["Of those, which are on the same side?", "उनमें से कौन-से एक ही ओर हैं?", "તેમાંથી કયા એક જ બાજુ છે?"],
  hPair3: ["Match the colours on the figure.", "आकृति के रंग मिलाओ।", "આકૃતિના રંગ મેળવો."],
  hType1: ["Same side, between the lines: which two?", "एक ही ओर, रेखाओं के बीच: कौन-से दो?", "એક જ બાજુ, રેખાઓ વચ્ચે: કયા બે?"],
  hType2: ["Same-side interior angles add up to 180°.", "एक ही ओर के अंतः कोणों का योग 180° है।", "એક જ બાજુના અંતઃકોણનો સરવાળો 180° છે."],
  hType3: ["Subtract {v}° from 180°.", "180° में से {v}° घटाओ।", "180° માંથી {v}° બાદ કરો."],
  hQ1: ["Which side is the transversal here?", "यहाँ तिर्यक रेखा कौन-सी भुजा है?", "અહીં છેદિકા કઈ બાજુ છે?"],
  hQ2: ["The other two sides are parallel.", "बाकी दो भुजाएँ समानांतर हैं।", "બાકીની બે બાજુઓ સમાંતર છે."],
  hSum1: ["Add the two shaded angles.", "दोनों रंगीन कोण जोड़ो।", "બંને રંગીન ખૂણા ઉમેરો."],
  hSum2: ["Compare the sum with 180°.", "योग की 180° से तुलना करो।", "સરવાળાની 180° સાથે સરખામણી કરો."],
  hSum3: ["{a} + {b} = ?", "{a} + {b} = ?", "{a} + {b} = ?"],
  hPar1: ["Do the two angles fill the line?", "क्या दोनों कोण रेखा भर देते हैं?", "શું બંને ખૂણા રેખા ભરે છે?"],
  hPar2: ["Parallel lines give a sum of exactly 180°.", "समानांतर रेखाओं में योग ठीक 180° होता है।", "સમાંતર રેખાઓમાં સરવાળો બરાબર 180° હોય છે."],
  hPar3: ["Here the sum is {s}°, not 180°.", "यहाँ योग {s}° है, 180° नहीं।", "અહીં સરવાળો {s}° છે, 180° નહીં."],
  hAll1: ["Look at the right-angle marks.", "समकोण के चिह्न देखो।", "કાટખૂણાનાં ચિહ્નો જુઓ."],
  hAll2: ["Vertically opposite angles are equal.", "शीर्षाभिमुख कोण बराबर होते हैं।", "અભિકોણ સરખા હોય છે."],
  hAll3: ["A straight line has 180° = 90° + 90°.", "सरल रेखा पर 180° = 90° + 90°।", "સીધી રેખા પર 180° = 90° + 90°."],
  /* ---- the worked solution (hint card) ---- */
  wk1: ["Same-side interior angles lie between the two lines, on one side of the transversal.", "एक ही ओर के अंतः कोण दोनों रेखाओं के बीच, तिर्यक रेखा की एक ही ओर होते हैं।", "એક જ બાજુના અંતઃકોણ બંને રેખાઓ વચ્ચે, છેદિકાની એક જ બાજુ હોય છે."],
  wkLP: ["Angle {n} and angle {k} are a linear pair: {n} + {k} = 180°.", "कोण {n} और कोण {k} रैखिक युग्म हैं: {n} + {k} = 180°।", "ખૂણો {n} અને ખૂણો {k} રેખીય જોડ છે: {n} + {k} = 180°."],
  wkCor: ["Angle {k} = angle {m} (corresponding angles).", "कोण {k} = कोण {m} (संगत कोण)।", "ખૂણો {k} = ખૂણો {m} (અનુરૂપ ખૂણા)."],
  wkSum: ["So angle {n} + angle {m} = 180°: {a}° + {t}° = 180°.", "इसलिए कोण {n} + कोण {m} = 180°: {a}° + {t}° = 180°।", "તેથી ખૂણો {n} + ખૂણો {m} = 180°: {a}° + {t}° = 180°."],
  wkQ1: ["Sides {x} and {y} are parallel, and {z} crosses them as the transversal.", "भुजाएँ {x} और {y} समानांतर हैं, और {z} उन्हें काटने वाली तिर्यक रेखा है।", "બાજુઓ {x} અને {y} સમાંતર છે, અને {z} તેમને છેદતી છેદિકા છે."],
  wkQ2: ["So {n} + {m} = 180°: {a}° + {t}° = 180°.", "इसलिए {n} + {m} = 180°: {a}° + {t}° = 180°।", "તેથી {n} + {m} = 180°: {a}° + {t}° = 180°."],
  wkS1: ["With parallel lines the two angles would add to exactly 180°.", "समानांतर रेखाओं में दोनों कोणों का योग ठीक 180° होता।", "સમાંતર રેખાઓમાં બંને ખૂણાનો સરવાળો બરાબર 180° થાય."],
  wkS2: ["Here {a}° + {b}° = {s}°, which is not 180°.", "यहाँ {a}° + {b}° = {s}° है, जो 180° नहीं है।", "અહીં {a}° + {b}° = {s}° છે, જે 180° નથી."],
  wkS3: ["The gap means the lines lean together and will meet. They are not parallel.", "खाली जगह का मतलब है कि रेखाएँ झुककर मिल जाएँगी। वे समानांतर नहीं हैं।", "ખાલી જગ્યાનો અર્થ છે કે રેખાઓ નમીને મળી જશે. તે સમાંતર નથી."],
  wkR1: ["Angle 3 is 90°, so angle 6 = 180° − 90° = 90°.", "कोण 3 = 90° है, इसलिए कोण 6 = 180° − 90° = 90°।", "ખૂણો 3 = 90° છે, તેથી ખૂણો 6 = 180° − 90° = 90°."],
  wkR2: ["Linear pairs and vertically opposite angles make all eight angles 90°.", "रैखिक युग्म और शीर्षाभिमुख कोण आठों कोणों को 90° बना देते हैं।", "રેખીય જોડ અને અભિકોણ આઠેય ખૂણાને 90° બનાવે છે."],
  wkEnd: ["The two angles lie end to end on a straight line.", "दोनों कोण सरल रेखा पर एक के बाद एक आते हैं।", "બંને ખૂણા સીધી રેખા પર એક પછી એક આવે છે."]
});

var SMIN = 35, SMAX = 145, SL = null;
var SD = { r1: "#2F5D8A", r2: "#7FA6D4", l1: "#B5402F", l2: "#F0A89B" };   /* right pair (3,6): blues. left pair (4,5): reds. 1 = the given angle, 2 = the asked one */

var RR = [
  { mode: "lines", start: 110, th0: 50, given: 3, steps: ["turn", "pickPair", "type"], explore: true,
    asks: { type: { pn: 3, an: 6, lp: 2, s: "r" } },
    picks: { pickPair: { t: ["tPair", { n: 3 }], o: [["oAng", { n: 5 }], ["oAng", { n: 6 }], ["oAng", { n: 7 }]], a: 1, r: ["rPartner", { m: 6 }], m: "mPartner", n: ["aPartner", { m: 6 }] } } },
  { mode: "lines", start: 120, th0: 72, given: 3, steps: ["turn", "pickPair", "type"],
    asks: { type: { pn: 3, an: 6, lp: 2, s: "r" } },
    picks: { pickPair: { t: ["tPair2", {}], o: [["oPair", { a: 3, b: 5 }], ["oPair", { a: 2, b: 6 }], ["oPair", { a: 3, b: 6 }]], a: 2, r: ["rPairName", { a: 3, b: 6 }], m: "mPairName", n: ["aPairName", { a: 3, b: 6 }] } } },
  { mode: "lines", start: 100, th0: 70, given: 4, steps: ["turn", "pickPair", "type"],
    asks: { type: { pn: 4, an: 5, lp: 1, s: "l" } },
    picks: { pickPair: { t: ["tPair", { n: 4 }], o: [["oAng", { n: 5 }], ["oAng", { n: 3 }], ["oAng", { n: 6 }]], a: 0, r: ["rPartner", { m: 5 }], m: "mPartner", n: ["aPartner", { m: 5 }] } } },
  { mode: "lines", start: 90, th0: 50, given: 3, steps: ["turn", "type", "type2"],
    asks: { type: { pn: 3, an: 6, lp: 2, s: "r" }, type2: { pn: 4, an: 5, lp: 1, s: "l" } }, picks: {} },
  { mode: "quad", toggle: true, start: 100, th0: 60, given: "A", steps: ["turn", "type", "type2"],
    asks: { type: { pn: "A", an: "B", s1: "r", s2: "l", tr: "AB", par: "AD // BC" }, type2: { pn: "A", an: "D", s1: "r", s2: "l", tr: "AD", par: "AB // DC" } }, picks: {} },
  { mode: "lines", start: 100, th0: 70, given: 3, phi: -10, Dmax: 100, qx: 108, cut: 450, smin: 50, noMarks: true, steps: ["turn", "type", "pickPar"],
    asks: { type: { kind: "sum", parts: [3, 6], s: "r" } },
    picks: { pickPar: { t: ["tPar", {}], o: [["oNoMeet", {}], ["oYesPar", {}]], a: 0, r: ["rPar", "S"], m: "mPar", n: ["aPar", "S"] } } },
  { mode: "lines", start: 60, th0: 90, given: 3, paral: true, steps: ["turn", "type", "pickAll"],
    asks: { type: { pn: 3, an: 6, lp: 2, s: "r" } },
    picks: { pickAll: { t: ["tAll", {}], o: [["oOnly2", {}], ["oAll8", {}], ["oOnly4", {}]], a: 1, r: ["rAll", {}], m: "mAll", n: ["aAll", {}] } } }
];

/* ---- geometry ---- */
function ssAng(view, nm, th, phi) {   /* every angle of the figure, from the turn th and the lower line's tilt phi (0 = parallel) */
  phi = phi || 0;
  if (view === "quad") return ({ A: th, B: 180 - th, C: th, D: 180 - th })[nm];
  return ({ 1: th, 2: 180 - th, 3: th, 4: 180 - th, 5: th - phi, 6: 180 + phi - th, 7: th - phi, 8: 180 - th + phi })[nm];
}
function ssCtx(r, w, id) {   /* which pair the sum bar and the keypad are about at this step */
  var ids = ["type", "type2"].filter(function (k) { return r.asks[k]; }), key = r.asks[id] ? id : null;
  if (!key) { ids.forEach(function (k) { if (w.done[k]) key = k; }); if (!key) key = ids[0]; }
  var a = r.asks[key], th = w.th, phi = r.phi || 0, o = { key: key, ask: a, view: r.mode, done: !!w.done[key], phi: phi };
  if (a.kind === "sum") { o.sum = true; o.pn = a.parts[0]; o.an = a.parts[1]; } else { o.pn = a.pn; o.an = a.an; o.lp = a.lp; }
  o.va = ssAng(r.mode, o.pn, th, phi); o.vb = ssAng(r.mode, o.an, th, phi); o.t = o.sum ? o.va + o.vb : o.vb;
  o.c1 = SD[(a.s1 || a.s) + "1"]; o.c2 = SD[(a.s2 || a.s) + "2"]; return o;
}
function ssTurnOK(r, w) { return Math.abs(w.th - r.th0) <= 1 && (!r.toggle || w.mode === "quad"); }
function ssSetTh(v, snap) {
  var w = S.w, r = roundOf(), was = ssTurnOK(r, w); w.th = clampN(Math.round(v), r.smin || SMIN, SMAX);
  if (!was && ssTurnOK(r, w) && stepId() === "turn") { sfx.tick(); say(tr("mTurnOK", { n: ssGivenName(r, w), v: ssGivenVal(r, w) }), "info"); }
}
function ssGivenName(r, w) { return w.mode === "quad" ? "A" : r.given === "A" ? 3 : r.given; }
function ssGivenVal(r, w) { return w.mode === "quad" ? r.th0 : ssAng("lines", r.given === "A" ? 3 : r.given, r.th0, r.phi || 0); }

/* ---- drawing ---- */
function ssLab(g, s, x, y, col, size) {
  var t = txt(g, s, x, y + T[size || "label"] * 0.35, { size: size || "label", anchor: "middle", fill: col || C.ink });
  t.setAttribute("stroke", "#FFF8E8"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t;
}
function ssWedge(g, V, rad, a0, a1, fill, op, stroke, sw, dash) {
  var p0 = polar(V, rad, a0), p1 = polar(V, rad, a1);
  el("path", { d: "M" + V[0].toFixed(1) + " " + V[1].toFixed(1) + " L" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + rad + " " + rad + " 0 " + (a1 - a0 > 180 ? 1 : 0) + " 1 " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " Z",
    fill: fill || "none", "fill-opacity": op == null ? 1 : op, stroke: stroke || "none", "stroke-width": sw || 0, "stroke-linejoin": "round", "stroke-dasharray": dash || null }, g);
}
function ssLabPos(V, a0, a1, box, minr) {
  var half = Math.max(10, (a1 - a0) / 2), rl = clampN(27 / Math.sin(half * D2R), minr || 40, 92), p = polar(V, rl, (a0 + a1) / 2);
  return [clampN(p[0], box[0] + 26, box[0] + box[2] - 26), clampN(p[1], box[1] + 20, box[1] + box[3] - 20)];
}
function ssChev(g, x, y, ang, col) {   /* a parallel mark: a small ">" pointing along ang */
  var a = polar([x, y], 14, ang + 140), b = polar([x, y], 14, ang - 140);
  el("path", { d: "M" + a[0].toFixed(1) + " " + a[1].toFixed(1) + " L" + x.toFixed(1) + " " + y.toFixed(1) + " L" + b[0].toFixed(1) + " " + b[1].toFixed(1), fill: "none", stroke: col || C.ink, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
}
function ssFigure(g, r, w, id, o, fx, fy, fw, fh) {
  var th = w.th, phi = r.phi || 0, view = w.mode, box = [fx, fy, fw, fh], i;
  var D = clampN(fh - 120, 88, 168); if (r.Dmax) D = Math.min(D, r.Dmax);
  var y1 = fy + (fh - D) / 2, y2 = y1 + D, cot = Math.cos(th * D2R) / Math.sin(th * D2R), off = D * cot;
  var active = {}; active[o.pn] = 1; active[o.an] = 1;
  var closed = S.closed || !!w.done[o.key], ext = !!r.phi && (S.closed || (id === "pickPar" && (S.tries.pickPar || 0) > 0));
  el("rect", { x: fx, y: fy, width: fw, height: fh, rx: 22, fill: "#fff", "fill-opacity": 0.55, stroke: C.hair, "stroke-width": 3 }, g);
  if (view === "quad") return ssQuad(g, r, w, id, o, fx, fy, fw, fh, y1, y2, D, off, closed);
  var Q, P, xa = fx + 14, xb = fx + fw - 14, xr = r.cut ? fx + r.cut : xb;
  if (r.qx) { Q = [fx + r.qx, y2]; P = [Q[0] - off, y1]; } else { P = [fx + fw / 2 - off / 2, y1]; Q = [fx + fw / 2 + off / 2, y2]; }
  var tp = Math.tan(phi * D2R), yAt = function (x) { return y2 + tp * (x - Q[0]); };
  var W = { 1: [P, 180, 180 + th], 2: [P, 180 + th, 360], 3: [P, 0, th], 4: [P, th, 180],
    5: [Q, phi + 180, th + 180], 6: [Q, th + 180, phi + 360], 7: [Q, phi, th], 8: [Q, th, phi + 180] };
  var fillOf = { 3: "r", 6: "r", 4: "l", 5: "l" }, rf = Math.min(56, D * 0.46), k;
  for (k = 1; k <= 8; k++) {   /* wedges first, so every line and label sits on top of them */
    var wd = W[k], sd = fillOf[k], on = active[k];
    if (sd) ssWedge(g, wd[0], rf, wd[1], wd[2], SD[sd + "1"], on ? 0.5 : 0.22, on ? SD[sd + "1"] : "none", on ? 4 : 0);
    else ssWedge(g, wd[0], 24, wd[1], wd[2], "none", 1, "#8B95A6", 3);
  }
  if (closed && o.lp && !o.sum) {   /* the explanation: the linear pair partner and the corresponding angle, outlined */
    var lw = W[o.lp]; ssWedge(g, lw[0], rf + 10, lw[1], lw[2], C.good, 0.18, C.good, 5, "10 8");
    var cw = W[o.an]; ssWedge(g, cw[0], rf + 10, cw[1], cw[2], "none", 1, C.good, 5, "10 8");
  }
  /* the two parallel lines (solid up to the cut), then the dashed extension that makes them meet */
  gline(g, [xa, y1], [xr, y1], C.ink, 6); gline(g, [xa, yAt(xa)], [xr, yAt(xr)], C.ink, 6);
  if (ext) {
    var xm = Q[0] - D / tp;
    if (xm > xr && xm < xb) { gline(g, [xr, y1], [xm, y1], C.inkSoft, 5, "4 12"); gline(g, [xr, yAt(xr)], [xm, y1], C.inkSoft, 5, "4 12"); el("circle", { cx: xm, cy: y1, r: 14, fill: C.coral, stroke: "#fff", "stroke-width": 4 }, g); }
  }
  if (!r.noMarks) { ssChev(g, xb - 22, y1, 0, C.ink); ssChev(g, xb - 22, y2, 0, C.ink); }
  var u = [Math.cos(th * D2R), Math.sin(th * D2R)], sn = Math.sin(th * D2R), tU = (P[1] - (fy + 8)) / sn, tD = ((fy + fh - 8) - Q[1]) / sn;
  gline(g, addP(P, mulP(u, -tU)), addP(Q, mulP(u, tD)), C.purple, 7);
  if (Math.abs(th - 90) < 0.6 && !phi) {   /* right-angle squares at all eight corners */
    [P, Q].forEach(function (V) { [[0, 90], [90, 180], [180, 270], [270, 360]].forEach(function (q) { rightAngleMark(g, V, polar(V, 40, q[0]), polar(V, 40, q[1]), 17, C.good); }); });
  }
  for (k = 1; k <= 8; k++) {
    var wp = W[k], lp = ssLabPos(wp[0], wp[1], wp[2], box, phi ? 38 : 46), col = active[k] ? (fillOf[k] ? SD[fillOf[k] + "1"] : C.ink) : fillOf[k] ? SD[fillOf[k] + "1"] : C.inkSoft;
    ssLab(g, String(k), lp[0], lp[1], col, "label");
  }
}
function ssQuad(g, r, w, id, o, fx, fy, fw, fh, y1, y2, D, off, closed) {
  var th = w.th, L = Math.min(300, fw - Math.abs(off) - 150), width = L + Math.abs(off), Ax = fx + fw / 2 - width / 2 - Math.min(0, off), box = [fx, fy, fw, fh];
  var A = [Ax, y1], B = [Ax + L, y1], Cc = [Ax + off + L, y2], Dd = [Ax + off, y2];
  var Wq = { A: [A, 0, th], B: [B, th, 180], C: [Cc, 180, 180 + th], D: [Dd, 180 + th, 360] }, rf = Math.min(56, D * 0.46), nm;
  el("path", { d: pathOf([A, B, Cc, Dd]), fill: C.accentPale, "fill-opacity": 0.5 }, g);
  var shown = { A: 1 }; shown[o.an] = 1;
  ["A", "B", "C", "D"].forEach(function (n) {
    var wd = Wq[n];
    if (shown[n]) ssWedge(g, wd[0], rf, wd[1], wd[2], n === "A" ? SD.r1 : SD.l1, 0.5, n === "A" ? SD.r1 : SD.l1, 4);
    else ssWedge(g, wd[0], 24, wd[1], wd[2], "none", 1, "#8B95A6", 3);
  });
  var pa = o.ask.par ? o.ask.tr : "";
  el("path", { d: pathOf([A, B, Cc, Dd]), fill: "none", stroke: C.ink, "stroke-width": 6, "stroke-linejoin": "round" }, g);
  if (pa) { var tA = pa === "AB" ? A : A, tB = pa === "AB" ? B : Dd; gline(g, tA, tB, C.purple, 10); }
  ssChev(g, (A[0] + B[0]) / 2 + 6, y1, 0, C.ink); ssChev(g, (Dd[0] + Cc[0]) / 2 + 6, y2, 0, C.ink);
  var dA = angOf(A, Dd), dB = angOf(B, Cc), mA = midP(A, Dd), mB = midP(B, Cc);
  ssChev(g, mA[0] - 5, mA[1], dA, C.ink); ssChev(g, mA[0] + 7, mA[1], dA, C.ink); ssChev(g, mB[0] - 5, mB[1], dB, C.ink); ssChev(g, mB[0] + 7, mB[1], dB, C.ink);
  var dots = { A: [A[0] - 34, y1 - 26], B: [B[0] + 34, y1 - 26], C: [Cc[0] + 34, y2 + 34], D: [Dd[0] - 34, y2 + 34] };
  ["A", "B", "C", "D"].forEach(function (n) { ssLab(g, n, clampN(dots[n][0], fx + 24, fx + fw - 24), clampN(dots[n][1], fy + 20, fy + fh - 18), C.brand, "label"); });
  var vals = { A: th + "°", B: w.done[o.key] || S.closed || (id === "type2" && w.done.type) ? "" : "", C: "", D: "" };
  ["A", "B", "C", "D"].forEach(function (n) {
    var txtv = null;
    if (n === "A") txtv = th + "°";
    else if (n === o.an) txtv = (w.done[o.key] || (S.closed && w.done[o.key])) ? ssAng("quad", n, th) + "°" : "?";
    else if (n === "B" && w.done.type) txtv = ssAng("quad", "B", th) + "°";
    else if (n === "D" && w.done.type2) txtv = ssAng("quad", "D", th) + "°";
    if (txtv == null) return;
    var wd = Wq[n], lp = ssLabPos(wd[0], wd[1], wd[2], box, 64); ssLab(g, txtv, lp[0], lp[1], n === "A" ? SD.r1 : SD.l1, "micro");
  });
}
function ssBar(g, r, w, id, o, x, y, wd) {
  var Wb = wd - 110, un = Wb / 180, by = y + 36, bh = 52, quadWait = r.mode === "quad" && w.mode !== "quad";
  var show = false, vb = o.vb, miss = false;
  if (!quadWait) {
    if (o.sum || o.done || (r.explore && id === "turn")) show = true;
    if (w.show) { show = true; vb = w.show.val; miss = true; }
  }
  var cap = quadWait ? tr("sumBar") : tr("sumBar") + ": " + o.pn + " + " + o.an;
  txt(g, cap, x + 6, y + 26, { size: "micro", weight: REG, fill: C.inkSoft, maxw: wd - 20, sizes: ["micro"] });
  el("rect", { x: x, y: by, width: Wb, height: bh, rx: 10, fill: "#fff", stroke: "#B8C4D4", "stroke-width": 3 }, g);
  if (!quadWait) {
    var wa = o.va * un;
    function seg(x0, wv, col, nm, v, ink) {
      el("rect", { x: x0, y: by, width: wv, height: bh, rx: 8, fill: col, stroke: "#fff", "stroke-width": 3 }, g);
      var c = [nm + " · " + v + "°", v + "°"], k = 0; while (k < c.length - 1 && measure(c[k], T.micro) > wv - 14) k++;
      if (measure(c[k], T.micro) <= wv - 6) txt(g, c[k], x0 + wv / 2, by + bh / 2 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: ink });
    }
    seg(x, wa, o.c1, o.pn, o.va, "#fff");
    if (show) {
      var bv = vb * un, s = o.va + vb;
      seg(x + wa, bv, o.c2, o.an, vb, SD.r1 === o.c1 || SD.l1 === o.c1 ? C.ink : C.ink);
      if (s < 180) el("rect", { x: x + s * un + 2, y: by + 4, width: (180 - s) * un - 4, height: bh - 8, rx: 6, fill: C.warmPale, stroke: C.coralDark, "stroke-width": 3, "stroke-dasharray": "8 7" }, g);
    }
  }
  el("line", { x1: x + Wb, y1: by - 12, x2: x + Wb, y2: by + bh + 12, stroke: C.ink, "stroke-width": 6, "stroke-linecap": "round" }, g);
  txt(g, "180°", x + Wb + 16, by + bh / 2 + T.label * 0.35, { size: "label", fill: C.ink });
}
function ssPanel(g, x, y, wd, h, l1, l2, col) {
  el("rect", { x: x, y: y, width: wd, height: h, rx: 26, fill: "#fff", stroke: col || C.hair, "stroke-width": 3 }, g);
  if (l1) txt(g, l1, x + 22, y + (l2 ? 43 : 62), { size: "micro", fill: C.ink, maxw: wd - 40, sizes: ["micro"] });
  if (l2) txt(g, l2, x + 22, y + 85, { size: "micro", fill: col === C.good ? C.goodDark : C.inkSoft, weight: REG, maxw: wd - 40, sizes: ["micro"] });
}
function ssPanelText(r, w, id, o) {
  var quadWait = r.mode === "quad" && w.mode !== "quad";
  if (quadWait) return { l1: "? + ? = 180°", l2: null };
  var show = o.sum || o.done || (r.explore && id === "turn") || !!w.show, vb = w.show ? w.show.val : o.vb;
  if (!show) return { l1: o.va + "° + ? = 180°", l2: null };
  var s = o.va + vb, l1 = o.va + "° + " + vb + "° = " + s + "°";
  if (s < 180) return { l1: l1, l2: tr("pGap", { g: 180 - s }) + (r.phi && (S.closed || (S.tries.pickPar || 0) > 0) ? "  ·  " + tr("pMeet") : ""), col: C.coral };
  if (s > 180) return { l1: l1, l2: tr("pOver", { g: s - 180 }), col: C.coral };
  if (o.lp && !o.sum && !w.show && (o.done || S.closed)) return { l1: l1, l2: o.pn + " + " + o.lp + " = 180°, " + o.lp + " = " + o.an, col: C.good };
  if (o.ask.par && !w.show && (o.done || S.closed)) return { l1: l1, l2: o.ask.par, col: C.good };
  return { l1: l1, l2: tr("pFull"), col: C.good };
}
function ssBackIcon(g, cx, cy, col) { el("path", { d: "M" + (cx + 18) + " " + cy + " H" + (cx - 14) + " M" + (cx - 14) + " " + cy + " l14 -14 M" + (cx - 14) + " " + cy + " l14 14", fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); }
function ssKey(d) {
  var w = S.w; if (w.typ.length >= 3) { softMiss(tr("mOff")); return; }
  w.typ += d; w.show = null; sfx.tick();
}
function ssRight(g, r, w, id, o, rx, ry, bw) {
  var turn = id === "turn", off = S.closed, th = w.th, typ = !turn, i;
  /* ---- the number box ---- */
  var ny = ry + 112, lab = o.sum ? tr("boxSum") : tr("boxAngle", { n: o.an });
  el("rect", { x: rx, y: ny, width: 664, height: 104, rx: 26, fill: "#fff", stroke: w.show ? C.coral : S.closed ? C.good : turn ? C.hair : C.accentLight, "stroke-width": 4 }, g);
  txt(g, lab, rx + 26, ny + 52 + T.label * 0.35, { size: "label", fill: turn ? C.inkSoft : C.ink, weight: REG, maxw: 280, sizes: ["label", "micro"] });
  if (w.typ) txt(g, w.typ + "°", rx + 640, ny + 52 + T.xl * 0.35, { size: "xl", anchor: "end", fill: w.show ? C.coralDark : S.closed ? C.goodDark : C.ink });
  else txt(g, "?", rx + 640, ny + 52 + T.xl * 0.35, { size: "xl", anchor: "end", fill: "#B8C4D4" });
  /* ---- the keypad: 6 x 2 keys of 104 ---- */
  var ks = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "bk", "c"];
  ks.forEach(function (d, k) {
    var kx = rx + (k % 6) * 112, ky = ry + 224 + Math.floor(k / 6) * 112, dis = off || turn;
    if (d === "bk") mkIconBtn(g, "key:bk", "delete", kx, ky, 104, 104, ssBackIcon, null, function () { w.typ = w.typ.slice(0, -1); w.show = null; sfx.tick(); }, { kind: "ghost", disabled: dis || !w.typ });
    else if (d === "c") bbtn(g, "key:c", "clear", kx, ky, 104, 104, "C", function () { w.typ = ""; w.show = null; sfx.tick(); }, { kind: "ghost", size: "xl", disabled: dis || !w.typ });
    else bbtn(g, "key:" + d, d, kx, ky, 104, 104, d, function () { ssKey(d); }, { kind: "ghost", size: "xl", disabled: dis });
  });
  /* ---- the slider (drawn last: the handle must be on top of everything) ---- */
  var sy = ry, tx0 = rx + 112 + 44, tx1 = rx + 552 - 44, ty = sy + 80, can = turn && !S.closed;
  bbtn(g, "sl-", "less", rx, sy, 104, 104, "−", function () { ssSetTh(w.th - 1); }, { kind: "ghost", size: "xl", disabled: !can || w.th <= (r.smin || SMIN) });
  bbtn(g, "sl+", "more", rx + 560, sy, 104, 104, "+", function () { ssSetTh(w.th + 1); }, { kind: "ghost", size: "xl", disabled: !can || w.th >= SMAX });
  el("rect", { x: rx + 112, y: sy, width: 440, height: 104, rx: 26, fill: "#fff", stroke: can ? C.accentLight : C.hair, "stroke-width": 4 }, g);
  var gv = w.mode === "quad" ? th : ssAng("lines", r.given === "A" ? 3 : r.given, th, r.phi || 0), gn = ssGivenName(r, w);
  txt(g, tr("angleW", { n: gn, v: gv }), rx + 332, sy + 40, { size: "label", anchor: "middle", fill: can ? C.accentDark : C.inkSoft, maxw: 410, sizes: ["label", "micro"] });
  var sm = r.smin || SMIN, tx = tx0 + (th - sm) / (SMAX - sm) * (tx1 - tx0);
  gline(g, [tx0, ty], [tx1, ty], C.hair, 12); gline(g, [tx0, ty], [tx, ty], can ? C.accentLight : "#B8C4D4", 12);
  SL = { smin: sm, left: rx + 112, right: rx + 552, top: sy, bottom: sy + 104, x0: tx0, x1: tx1, y: ty };
  var h = grp(g, can ? { "data-drag": "slider" } : {});
  if (can) el("circle", { cx: tx, cy: ty - 4, r: 52, fill: "transparent" }, h);
  el("circle", { cx: tx, cy: ty, r: 24, fill: can ? C.accent : "#B8C4D4", stroke: "#fff", "stroke-width": 5 }, h);
}
function ssBottom(g, r, w, id, o, fx, y, colW) {
  var tg = r.toggle && id !== "pickX", px = fx, pw = colW;
  if (tg) {
    px = fx + 332; pw = colW - 332;
    bbtn(g, "quad", "four-sided figure", fx, y, 320, 104, tr("quadBtn"), function () {
      w.mode = w.mode === "quad" ? "lines" : "quad"; sfx.tick(); say(tr(w.mode === "quad" ? "mQuadOn" : "mQuadOff"), "info");
    }, { kind: "ghost", selected: w.mode === "quad", size: "prompt", disabled: S.closed, dim: true });
  }
  var pt = ssPanelText(r, w, id, o); ssPanel(g, px, y, pw, 104, pt.l1, pt.l2, pt.col);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { th: r.start, mode: r.toggle ? "lines" : r.mode, typ: "", done: {}, show: null, drag: false }; },
  onStep: function (r, id, w) { w.typ = ""; w.show = null; w.drag = false; },
  task: function (r, id, w) {
    var o = ssCtx(r, w, id), gn = ssGivenName(r, w);
    if (id === "turn") return r.toggle ? tr("tTurnQ", { n: "A", v: r.th0 }) : r.phi ? tr("tTurn6", { v: r.th0, w: ssAng("lines", 6, r.th0, r.phi) }) : tr("tTurn", { n: r.given, v: ssAng("lines", r.given, r.th0, 0) });
    if (isPick(id)) return tr(r.picks[id].t[0], r.picks[id].t[1]);
    if (o.sum) return tr("tSum", { a: o.va, b: o.vb });
    return tr(r.paral ? "tTypeP" : "tType", { n: o.pn, v: o.va, m: o.an });
  },
  say: function (r, id, w) {
    if (id === "turn") return tr(r.toggle ? "sayTurnQ" : "sayTurn");
    if (id === "pickPair") return tr("sayPair"); if (id === "pickPar") return tr("sayPar"); if (id === "pickAll") return tr("sayAll");
    return tr(ssCtx(r, w, id).sum ? "saySum" : "sayType");
  },
  ready: function (r, id, w) {
    if (id === "turn") return ssTurnOK(r, w);
    if (r.toggle && w.mode !== "quad") return false;
    return w.typ !== "";
  },
  judge: function (r, id, w) {
    if (id === "turn") { w.th = r.th0; return null; }
    var o = ssCtx(r, w, id), v = parseInt(w.typ, 10);
    if (v === o.t) { w.done[id] = true; w.show = null; return null; }
    var j = { kind: "gap", v: v };
    if (o.sum) j.kind = v === 180 ? "sum180" : "sumbad";
    else if (v === o.va && o.va !== o.t) j.kind = "eq";
    else { var s = o.va + v; j.kind = s < 180 ? "gap" : "over"; }
    if (!o.sum) w.show = { val: v };
    return j;
  },
  reveal: function (r, id, w) {
    if (id === "turn") { w.th = r.th0; if (r.toggle) w.mode = "quad"; return; }
    var o = ssCtx(r, w, id); w.typ = String(o.t); w.done[id] = true; w.show = null;
  },
  pick: function (r, id) { var p = r.picks[id], opts = p.o.map(function (k) { return tr(k[0], k[1]); }); return { opts: opts, ans: opts[p.a] }; },
  truth: function (r) {
    var last = r.steps[r.steps.length - 1];
    if (isPick(last)) { var p = ENG.pick(r, last); return p.ans; }
    return String(ssCtx(r, S.w, last).t);
  },
  msg: function (r, id, kind, j) {
    var w = S.w, o = ssCtx(r, w, id);
    if (id === "turn") return kind === "right" ? tr("rTurn", { n: ssGivenName(r, w), v: ssGivenVal(r, w) }) : tr("ansTurn", { v: ssGivenVal(r, w) });
    if (isPick(id)) {
      var p = r.picks[id], sl = function (s) { return s === "S" ? { s: o.t } : s; };
      return kind === "right" ? tr(p.r[0], sl(p.r[1])) : kind === "ans" ? tr(p.n[0], sl(p.n[1])) : tr(p.m);
    }
    if (kind === "right") {
      if (o.sum) return tr("rSum", { a: o.va, b: o.vb, s: o.t });
      return r.mode === "quad" ? tr("rQuad", { n: o.pn, m: o.an }) : tr("rPairOk", { n: o.pn, k: o.lp, m: o.an });
    }
    if (kind === "ans") return o.sum ? tr("ansSum", { a: o.va, b: o.vb, s: o.t }) : tr("ansType", { m: o.an, t: o.t, a: o.va });
    var v = j ? j.v : 0, s = o.va + v;
    if (j && j.kind === "eq") return tr("mEq", { v: v, t: o.t });
    if (j && j.kind === "sum180") return tr("mSum180", { a: o.va, b: o.vb });
    if (j && j.kind === "sumbad") return tr("mSumBad", { a: o.va, b: o.vb, v: v });
    return s < 180 ? tr("mGap", { a: o.va, v: v, s: s, g: 180 - s }) : tr("mOver", { a: o.va, v: v, s: s, g: s - 180 });
  },
  hints: function (r, id, w) {
    var o = ssCtx(r, w, id);
    if (id === "turn") return [tr("hTurn1"), tr("hTurn2", { n: ssGivenName(r, w) }), tr("hTurn3", { v: ssGivenVal(r, w) })];
    if (id === "pickPair") return [tr("hPair1"), tr("hPair2"), tr("hPair3")];
    if (id === "pickPar") return [tr("hPar1"), tr("hPar2"), tr("hPar3", { s: o.t })];
    if (id === "pickAll") return [tr("hAll1"), tr("hAll2"), tr("hAll3")];
    if (o.sum) return [tr("hSum1"), tr("hSum2"), tr("hSum3", { a: o.va, b: o.vb })];
    if (r.mode === "quad") return [tr("hQ1"), tr("hQ2"), tr("hType3", { v: o.va })];
    return [tr("hType1"), tr("hType2"), tr("hType3", { v: o.va })];
  },
  working: function (r) {
    var w = { th: r.th0, done: {} }, out = [], keys = ["type", "type2"].filter(function (k) { return r.asks[k]; });
    keys.forEach(function (k) {
      var o = ssCtx(r, w, k);
      if (o.sum) { out.push(tr("wkS1"), tr("wkS2", { a: o.va, b: o.vb, s: o.t }), tr("wkS3")); return; }
      if (r.mode === "quad") {
        out.push(tr("wkQ1", { x: o.ask.par.split(" // ")[0], y: o.ask.par.split(" // ")[1], z: o.ask.tr }), tr("wkQ2", { n: o.pn, m: o.an, a: o.va, t: o.t })); return;
      }
      if (k === "type") out.push(tr("wk1"));
      out.push(tr("wkLP", { n: o.pn, k: o.lp }), tr("wkCor", { k: o.lp, m: o.an }), tr("wkSum", { n: o.pn, m: o.an, a: o.va, t: o.t }));
    });
    if (r.paral) out.push(tr("wkR1"), tr("wkR2")); else out.push(tr("wkEnd"));
    return out;
  },
  snap: function (r, w, id) {
    var o = ssCtx(r, w, id);
    return { transversalAngle: w.th, angleThree: ssAng("lines", 3, w.th, r.phi || 0), shadedSide: (o.ask.s || o.ask.s1) === "l" ? "left" : "right", shapeMode: w.mode, cardIndex: S.i,
      typed: w.typ === "" ? null : +w.typ, sumBarShown: !!(o.sum || w.done[o.key] || w.show) };
  },
  solve: function (r, id, w) {
    if (id === "turn") { w.th = r.th0; if (r.toggle) w.mode = "quad"; return; }
    if (isPick(id)) return;
    w.typ = String(ssCtx(r, w, id).t); w.show = null;
  },
  wrong: function (r, id, w) {
    if (id === "turn") { w.th = clampN(r.th0 + 9, SMIN, SMAX); return; }
    if (isPick(id)) return;
    var o = ssCtx(r, w, id); w.typ = String(o.t > 60 ? o.t - 20 : o.t + 20);
  },
  introArt: function (g, x, y, wd, h) {
    var cx = x + wd / 2, y1 = y + h / 2 - 50, y2 = y + h / 2 + 50;
    gline(g, [x + 60, y1], [x + wd - 60, y1], C.ink, 6); gline(g, [x + 60, y2], [x + wd - 60, y2], C.ink, 6); gline(g, [cx - 60, y2 + 60], [cx + 60, y1 - 60], C.purple, 7);
  },
  pointer: function (kind, x, y, name) {
    var w = S.w; if (stepId() !== "turn" || !SL) return;
    var inTrack = x >= SL.left && x <= SL.right && y >= SL.top && y <= SL.bottom;
    if (kind === "down") { if (name === "slider" || inTrack) { w.drag = true; ssSetTh(SL.smin + (x - SL.x0) / (SL.x1 - SL.x0) * (SMAX - SL.smin)); } }
    else if (kind === "move") { if (w.drag) ssSetTh(SL.smin + (x - SL.x0) / (SL.x1 - SL.x0) * (SMAX - SL.smin)); }
    else w.drag = false;
  },
  geo: function () {
    var r = roundOf(), w = S.w, o = ssCtx(r, w, stepId()), tx = SL ? SL.x0 + (w.th - SL.smin) / (SMAX - SL.smin) * (SL.x1 - SL.x0) : 0;
    return { sl: SL, thumb: SL ? [tx, SL.y] : null, th: w.th, th0: r.th0, mode: w.mode, target: o.t, xOf: SL ? [SL.x0, SL.x1, SL.smin, SMAX] : null };
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), M = 36, rowH = 104;
    var fx = 44, colW = pk ? bw - 88 : 696, bottomY = bh - M - rowH, barY = bottomY - 8 - 88, fy = M, fh = barY - 8 - fy, o = ssCtx(r, w, id);
    ssFigure(g, r, w, id, o, fx, fy, colW, fh); ssBar(g, r, w, id, o, fx, barY, colW); ssBottom(g, r, w, id, o, fx, bottomY, colW);
    if (!pk) ssRight(g, r, w, id, o, bw - 44 - 664, Math.max(M, Math.round((bh - 440) / 2)), bw);
  },
  pillKeys: {}
};
(function () {
  var slots = { n: 3, m: 6, k: 2, v: 50, a: 50, t: 130, b: 100, s: 170, g: 10, x: "AD", y: "BC", z: "AB", w: 100 }, ks = Object.keys(STR);
  ks.forEach(function (k) { if (/^(say|m[A-Z]|r[A-Z]|ans|a[A-Z]|h[A-Z])/.test(k)) ENG.pillKeys[k] = slots; });
})();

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
post({ type: "ready", toolId: TOOL_ID, toolKey: "same_side_interior_angle_lab" });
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
