// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch4_viral_newtools/class8_ch4_sides_and_angles_lab.html ("Sides And Angles Lab", M4.S13.T13.C54.2D1; the HTML's own id was class8_ch4_sides_and_angles_lab).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S13.T13.C54.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Sides And Angles Lab board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Sides And Angles Lab"></svg>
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
/* Sides And Angles Lab · M4.S13.T13.C54.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 4 Quadrilaterals.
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
var TOOL_ID = "M4.S13.T13.C54.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch4:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Sides And Angles Lab
// KEY: sides_and_angles_lab
// PICS: hero_lab

/* NCERT Ganita Prakash Grade 8 ch 4 (Quadrilaterals), the Distinguish beat: in a parallelogram the pair of angles that is EQUAL (opposite)
   is not the pair that ADDS TO 180 (next door). Learning object: one quadrilateral that is swept inside its family, a checklist whose rows stay
   closed until the child has predicted them, equal sides drawn with colour + ticks, equal angles with same-radius arcs, supplementary pairs with
   a linking arc printing the sum. Every length and angle on the board is MEASURED from the vertices, never typed in. */
Object.assign(STR, {
  title: ["Sides And Angles Lab", "भुजा और कोण प्रयोगशाला", "બાજુ અને ખૂણા પ્રયોગશાળા"],
  blurb: ["Sweep the shape. See which marks never go out.", "आकृति को सरकाओ। देखो कौन-से निशान कभी नहीं हटते।", "આકૃતિને સરકાવો. જુઓ કયાં નિશાન કદી હટતાં નથી."],
  finishTitle: ["Equal pairs and 180° pairs, told apart", "बराबर जोड़ी और 180° वाली जोड़ी का फ़र्क़ समझा", "સરખી જોડ અને 180° વાળી જોડનો ભેદ સમજ્યા"],
  fPar: ["Parallelogram", "समांतर चतुर्भुज", "સમાંતર ચતુષ્કોણ"], fRect: ["Rectangle", "आयत", "લંબચોરસ"], fRh: ["Rhombus", "समचतुर्भुज", "સમચતુષ્કોણ"],
  fSq: ["Square", "वर्ग", "ચોરસ"], fTrap: ["Trapezium", "समलंब चतुर्भुज", "સમલંબ ચતુષ્કોણ"],
  statA: ["{f} · angle A = {v}°", "{f} · कोण A = {v}°", "{f} · ખૂણો A = {v}°"],
  statR: ["{f} · AB = {a}, AD = {b}", "{f} · AB = {a}, AD = {b}", "{f} · AB = {a}, AD = {b}"],
  statQ: ["{f} · side = {a}", "{f} · भुजा = {a}", "{f} · બાજુ = {a}"],
  tried: ["Positions tried: {n}", "आज़माए स्थान: {n}", "અજમાવેલાં સ્થાન: {n}"],
  rSides: ["Opposite sides equal", "सामने की भुजाएँ बराबर", "સામસામેની બાજુઓ સરખી"],
  rAngEq: ["Opposite angles equal", "सामने के कोण बराबर", "સામસામેના ખૂણા સરખા"],
  rSupp: ["Next door angles add to 180°", "पास-पास के कोणों का योग 180°", "પાસપાસેના ખૂણાનો સરવાળો 180°"],
  rAllS: ["All four sides equal", "चारों भुजाएँ बराबर", "ચારેય બાજુ સરખી"],
  rRight: ["All four angles 90°", "चारों कोण 90°", "ચારેય ખૂણા 90°"],
  posCap: ["at this value only", "सिर्फ़ इसी मान पर", "ફક્ત આ જ કિંમતે"],
  capGen: ["Nothing chosen yet. Tap a condition.", "अभी कुछ नहीं चुना। एक शर्त दबाओ।", "હજી કંઈ પસંદ નથી. એક શરત ટેપ કરો."],
  capCounter: ["The tool drew a figure that fits your set.", "औज़ार ने आपके समूह पर खरी आकृति बनाई।", "સાધને તમારા સમૂહને બંધબેસતી આકૃતિ દોરી."],
  capPar: ["Every figure that fits your set is a parallelogram.", "इस समूह पर खरी हर आकृति समांतर चतुर्भुज है।", "આ સમૂહને બંધબેસતી દરેક આકૃતિ સમાંતર ચતુષ્કોણ છે."],
  tg1: ["One pair of equal opposite sides", "सामने की एक जोड़ी भुजाएँ बराबर", "સામસામેની એક જોડ બાજુ સરખી"],
  tg2: ["Both pairs of opposite sides equal", "सामने की दोनों जोड़ियाँ बराबर", "સામસામેની બંને જોડ સરખી"],
  tg3: ["Both pairs of opposite sides parallel", "सामने की दोनों जोड़ियाँ समांतर", "સામસામેની બંને જોડ સમાંતર"],
  /* tasks */
  tPred: ["Predict: do next door angles add to 180° or are they equal?", "अनुमान लगाओ: पास-पास के कोणों का योग 180° होगा या वे बराबर होंगे?", "અનુમાન કરો: પાસપાસેના ખૂણાનો સરવાળો 180° થશે કે તે સરખા હશે?"],
  tTapEq: ["Tap the angle that is equal to angle A.", "वह कोण दबाओ जो कोण A के बराबर है।", "ખૂણા A જેટલો જ ખૂણો ટેપ કરો."],
  tTapSum: ["Tap an angle that adds to 180° with angle A.", "वह कोण दबाओ जो कोण A के साथ मिलकर 180° बनाता है।", "ખૂણા A સાથે મળીને 180° થાય તેવો ખૂણો ટેપ કરો."],
  tSide: ["Predict: will opposite sides stay equal as you sweep?", "अनुमान लगाओ: सरकाने पर सामने की भुजाएँ बराबर रहेंगी?", "અનુમાન કરો: સરકાવતાં સામસામેની બાજુઓ સરખી રહેશે?"],
  tSweep: ["Sweep angle A from its smallest to its largest value.", "कोण A को सबसे छोटे मान से सबसे बड़े मान तक सरकाओ।", "ખૂણા A ને સૌથી નાની કિંમતથી સૌથી મોટી કિંમત સુધી સરકાવો."],
  tGain: ["All four angles read 90° now. Is that a new family property?", "अब चारों कोण 90° हैं। क्या यह परिवार का नया गुण है?", "હવે ચારેય ખૂણા 90° છે. શું આ પરિવારનો નવો ગુણ છે?"],
  tSetA: ["Set angle A to {t}°. Use the handle, or −1° and +1°.", "कोण A को {t}° करो। हैंडल या −1° और +1° से।", "ખૂણા A ને {t}° કરો. હેન્ડલ અથવા −1° અને +1° વાપરો."],
  tKeyND: ["Angle A is {t}°. Type the next door angle B.", "कोण A {t}° है। पास वाला कोण B लिखो।", "ખૂણો A {t}° છે. પાસેનો ખૂણો B લખો."],
  tKeyPer: ["The sides at corner A are {a} and {b}. Type the perimeter.", "कोने A की भुजाएँ {a} और {b} हैं। परिमाप लिखो।", "ખૂણા A ની બાજુઓ {a} અને {b} છે. પરિમિતિ લખો."],
  tFam: ["Switch the family to the {f}. Use the < and > buttons.", "परिवार को {f} करो। < और > बटन दबाओ।", "પરિવારને {f} કરો. < અને > બટન દબાવો."],
  tSw90: ["Sweep the rhombus until all four angles read 90°.", "समचतुर्भुज को तब तक सरकाओ जब तक चारों कोण 90° न हों।", "સમચતુષ્કોણને ચારેય ખૂણા 90° થાય ત્યાં સુધી સરકાવો."],
  tPos: ["All angles read 90°. What does the tool name: the position or the family?", "सब कोण 90° हैं। औज़ार किसका नाम लेता है: स्थिति का या परिवार का?", "બધા ખૂણા 90° છે. સાધન કોનું નામ લે છે: સ્થિતિનું કે પરિવારનું?"],
  tSame: ["In a rectangle, next door angles are equal and also add to 180°. Same relation?", "आयत में पास-पास के कोण बराबर हैं और उनका योग भी 180° है। क्या दोनों एक ही संबंध हैं?", "લંબચોરસમાં પાસપાસેના ખૂણા સરખા છે અને સરવાળો પણ 180° છે. શું બંને એક જ સંબંધ છે?"],
  tProp: ["Pick the smallest set that only a parallelogram can meet. Then Check.", "सबसे छोटा ऐसा समूह चुनो जिसे सिर्फ़ समांतर चतुर्भुज पूरा करे। फिर जाँचें।", "સૌથી નાનો એવો સમૂહ પસંદ કરો જે ફક્ત સમાંતર ચતુષ્કોણ પૂરો કરે. પછી તપાસો."],
  tWeak: ["This figure has one equal pair and no parallel sides. What does it show?", "इस आकृति में एक बराबर जोड़ी है, कोई समांतर भुजा नहीं। यह क्या दिखाता है?", "આ આકૃતિમાં એક સરખી જોડ છે, કોઈ સમાંતર બાજુ નથી. તે શું બતાવે છે?"],
  tTrap: ["In a trapezium, which angle pairs carry a linking arc?", "समलंब चतुर्भुज में किन कोणों की जोड़ियों पर जोड़ने वाला चाप है?", "સમલંબ ચતુષ્કોણમાં કયા ખૂણાની જોડ પર જોડતો ચાપ છે?"],
  /* options (<= 18 characters: the answer buttons cannot wrap) */
  oSum180: ["Add to 180°", "योग 180° है", "સરવાળો 180°"], oEqual: ["Are equal", "बराबर हैं", "સરખા છે"], oSum90: ["Add to 90°", "योग 90° है", "સરવાળો 90°"],
  oYesAlways: ["Yes, always", "हाँ, हमेशा", "હા, હંમેશા"], oStartOnly: ["Only at the start", "सिर्फ़ शुरू में", "ફક્ત શરૂઆતમાં"], oNoChange: ["No, they change", "नहीं, बदलती हैं", "ના, બદલાય છે"],
  oThisOnly: ["No: this value only", "नहीं: बस इसी मान पर", "ના: બસ આ કિંમતે"], oNewProp: ["Yes, a new property", "हाँ, नया गुण", "હા, નવો ગુણ"], oAllVals: ["Yes, for all values", "हाँ, हर मान पर", "હા, દરેક કિંમતે"],
  oPosition: ["The position", "स्थिति का", "સ્થિતિનું"], oFamily: ["The family", "परिवार का", "પરિવારનું"], oNeither: ["Neither", "किसी का नहीं", "કોઈનું નહીં"],
  oNoOnly90: ["No, only at 90°", "नहीं, सिर्फ़ 90° पर", "ના, ફક્ત 90° પર"], oYesAll: ["Yes, in every shape", "हाँ, हर आकृति में", "હા, દરેક આકૃતિમાં"],
  oTooWeak: ["The set is too weak", "समूह बहुत कमज़ोर है", "સમૂહ ઘણો નબળો છે"], oEnough: ["The set is enough", "समूह काफ़ी है", "સમૂહ પૂરતો છે"], oFigWrong: ["The figure is wrong", "आकृति ग़लत है", "આકૃતિ ખોટી છે"],
  oLegs: ["Slanting sides only", "सिर्फ़ तिरछी भुजाएँ", "ફક્ત ત્રાંસી બાજુઓ"], oAllPairs: ["All four pairs", "चारों जोड़ियाँ", "ચારેય જોડ"], oNone: ["None of them", "कोई नहीं", "એકેય નહીં"],
  /* the stage line of the pill */
  sPick: ["Pick an answer. Then press Check.", "उत्तर चुनो। फिर जाँचें दबाओ।", "જવાબ પસંદ કરો. પછી તપાસો દબાવો."],
  sTap: ["Tap a corner to read its angle.", "कोने को दबाओ और उसका कोण पढ़ो।", "ખૂણાને ટેપ કરો અને તેનો ખૂણો વાંચો."],
  sSweep: ["Drag the handle, or press −1° and +1°.", "हैंडल खींचो, या −1° और +1° दबाओ।", "હેન્ડલ ખેંચો, અથવા −1° અને +1° દબાવો."],
  sType: ["Type your answer on the keys.", "कुंजियों से अपना उत्तर लिखो।", "કીથી તમારો જવાબ લખો."],
  sFam: ["Press < or > to change the family.", "परिवार बदलने के लिए < या > दबाओ।", "પરિવાર બદલવા < કે > દબાવો."],
  sProp: ["Tap a condition to test it.", "जाँचने के लिए एक शर्त दबाओ।", "ચકાસવા એક શરત ટેપ કરો."],
  /* in-play messages */
  mRead: ["That corner reads {v}°.", "इस कोने का कोण {v}° है।", "આ ખૂણો {v}° છે."],
  mIsA: ["That is angle A itself.", "यह तो कोण A ही है।", "આ તો ખૂણો A જ છે."],
  mEnd: ["Stops here: the shape would flatten.", "यहीं रुकता है: आकृति चपटी हो जाएगी।", "અહીં અટકે છે: આકૃતિ ચપટી થઈ જશે."],
  mFits: ["It fits your set but is not a parallelogram.", "समूह पर खरी, पर समांतर चतुर्भुज नहीं।", "સમૂહને બંધબેસે, પણ સમાંતર ચતુષ્કોણ નથી."],
  mOnly: ["Every figure that fits is a parallelogram.", "इस पर खरी हर आकृति समांतर चतुर्भुज है।", "આને બંધબેસતી દરેક આકૃતિ સમાંતર ચતુષ્કોણ છે."],
  mNone: ["Choose a condition to test.", "जाँचने के लिए एक शर्त चुनो।", "ચકાસવા એક શરત પસંદ કરો."],
  mFamNow: ["Now: {f}.", "अब: {f}।", "હવે: {f}."],
  rPred: ["{a}° + {b}° = 180°. They add up!", "{a}° + {b}° = 180°। योग 180° है!", "{a}° + {b}° = 180°. સરવાળો 180°!"],
  missPred: ["Think of the two parallel sides. Try again.", "दोनों समांतर भुजाओं को सोचो। फिर कोशिश करो।", "બંને સમાંતર બાજુઓ વિચારો. ફરી પ્રયત્ન કરો."],
  ansPred: ["Next door angles add to 180°.", "पास-पास के कोणों का योग 180° है।", "પાસપાસેના ખૂણાનો સરવાળો 180° છે."],
  rEq: ["A and C are both {a}°. Equal!", "A और C दोनों {a}° हैं। बराबर!", "A અને C બંને {a}° છે. સરખા!"],
  missEq: ["That corner is {v}°, not {a}°.", "इस कोने का कोण {v}° है, {a}° नहीं।", "આ ખૂણો {v}° છે, {a}° નથી."],
  ansEq: ["C is opposite A. Both read {a}°.", "C, A के सामने है। दोनों {a}° हैं।", "C, A ની સામે છે. બંને {a}° છે."],
  rSum: ["{a}° + {b}° = 180°. A pair!", "{a}° + {b}° = 180°। एक जोड़ी!", "{a}° + {b}° = 180°. એક જોડ!"],
  missSum: ["{a}° + {v}° is not 180°.", "{a}° + {v}° का योग 180° नहीं है।", "{a}° + {v}° નો સરવાળો 180° નથી."],
  ansSum: ["B and D each add to 180° with A.", "B और D, A के साथ 180° बनाते हैं।", "B અને D, A સાથે 180° બનાવે છે."],
  rSide: ["Yes! Watch them hold as you sweep.", "हाँ! सरकाते हुए देखो, वे टिकी रहती हैं।", "હા! સરકાવતાં જુઓ, તે ટકી રહે છે."],
  missSide: ["Do parallel sides change length? Think.", "क्या समांतर भुजाओं की लंबाई बदलती है?", "શું સમાંતર બાજુઓની લંબાઈ બદલાય છે?"],
  ansSide: ["Opposite sides stay equal.", "सामने की भुजाएँ बराबर रहती हैं।", "સામસામેની બાજુઓ સરખી રહે છે."],
  rSweep: ["All marks held at {n} positions!", "सभी निशान {n} स्थानों पर टिके!", "બધાં નિશાન {n} સ્થાને ટક્યાં!"],
  rGain: ["Right: a position, not a property.", "सही: यह स्थिति है, गुण नहीं।", "સાચું: આ સ્થિતિ છે, ગુણ નથી."],
  missGain: ["Sweep on: would the 90° marks stay?", "आगे सरकाओ: क्या 90° के निशान टिकेंगे?", "આગળ સરકાવો: શું 90°ના નિશાન ટકશે?"],
  ansGain: ["Sweeping on switches them off again.", "आगे सरकाने पर वे फिर बंद हो जाते हैं।", "આગળ સરકાવતાં તે ફરી બંધ થઈ જાય છે."],
  rSetA: ["Angle A reads {t}°.", "कोण A अब {t}° है।", "ખૂણો A હવે {t}° છે."],
  missSetA: ["A reads {v}°. Set it to {t}°.", "A {v}° है। इसे {t}° करो।", "A {v}° છે. તેને {t}° કરો."],
  ansSetA: ["Here is A = {t}°.", "यह रहा A = {t}°।", "આ છે A = {t}°."],
  rND: ["B = {v}°. It adds to 180° with A.", "B = {v}°। यह A के साथ 180° बनाता है।", "B = {v}°. તે A સાથે 180° બનાવે છે."],
  missND: ["{v}° and {t}° do not make 180°.", "{v}° और {t}° मिलकर 180° नहीं बनाते।", "{v}° અને {t}° મળીને 180° થતા નથી."],
  ansND: ["B = 180° − {t}° = {v}°.", "B = 180° − {t}° = {v}°।", "B = 180° − {t}° = {v}°."],
  rPer: ["Perimeter {v}. Opposite sides are equal.", "परिमाप {v}। सामने की भुजाएँ बराबर हैं।", "પરિમિતિ {v}. સામસામેની બાજુઓ સરખી છે."],
  missPer: ["Opposite sides are equal. Add all four.", "सामने की भुजाएँ बराबर हैं। चारों जोड़ो।", "સામસામેની બાજુઓ સરખી છે. ચારેય ઉમેરો."],
  ansPer: ["{a} + {b} + {a} + {b} = {v}", "{a} + {b} + {a} + {b} = {v}", "{a} + {b} + {a} + {b} = {v}"],
  rFam: ["{f}: the checklist grew.", "{f}: सूची बढ़ गई।", "{f}: યાદી વધી."],
  missFam: ["This is the {g}. Find {f}.", "यह {g} है। {f} ढूँढो।", "આ {g} છે. {f} શોધો."],
  ansFam: ["Here is the {f}.", "यह रहा {f}।", "આ છે {f}."],
  rSw90: ["All four angles read 90° here.", "यहाँ चारों कोण 90° हैं।", "અહીં ચારેય ખૂણા 90° છે."],
  missSw90: ["A reads {v}°. Sweep to 90°.", "A {v}° है। 90° तक सरकाओ।", "A {v}° છે. 90° સુધી સરકાવો."],
  rPos: ["Right: 90° here is a position.", "सही: यहाँ 90° एक स्थिति है।", "સાચું: અહીં 90° એક સ્થિતિ છે."],
  missPos: ["Sweep on: do the right angles stay?", "आगे सरकाओ: क्या समकोण टिकते हैं?", "આગળ સરકાવો: શું કાટખૂણા ટકે છે?"],
  ansPos: ["The sides stay equal; 90° is the position.", "भुजाएँ बराबर रहती हैं; 90° स्थिति है।", "બાજુઓ સરખી રહે છે; 90° સ્થિતિ છે."],
  rSame: ["Right: 90° is its own supplement.", "सही: 90° का संपूरक 90° ही है।", "સાચું: 90°નો પૂરક 90° જ છે."],
  missSame: ["At 70°, one reads 70° and one 110°.", "70° पर एक 70° और दूसरा 110° है।", "70° પર એક 70° અને બીજો 110° છે."],
  ansSame: ["They agree only because 90° + 90° = 180°.", "वे 90° + 90° = 180° होने से ही मिलते हैं।", "તે ફક્ત એટલે મળે છે કે 90° + 90° = 180° છે."],
  rProp: ["Good: only a parallelogram meets that.", "बढ़िया: सिर्फ़ समांतर चतुर्भुज इस पर खरा है।", "સરસ: આને ફક્ત સમાંતર ચતુષ્કોણ પૂરો કરે."],
  missProp: ["Too weak: other figures fit it too.", "कमज़ोर: दूसरी आकृतियाँ भी इस पर खरी हैं।", "નબળો: બીજી આકૃતિઓ પણ બંધબેસે છે."],
  missProp2: ["Smaller still works. Drop a condition.", "इससे छोटा भी चलेगा। एक शर्त हटाओ।", "નાનો પણ ચાલશે. એક શરત કાઢો."],
  ansProp: ["Both pairs of equal sides is enough.", "दोनों जोड़ियाँ बराबर हों तो काफ़ी है।", "બંને જોડ સરખી હોય તો પૂરતું છે."],
  rWeak: ["Right: another figure fits the set.", "सही: दूसरी आकृति भी इस पर खरी है।", "સાચું: બીજી આકૃતિ પણ આને બંધબેસે છે."],
  missWeak: ["Is this figure a parallelogram? Look again.", "क्या यह आकृति समांतर चतुर्भुज है? फिर देखो।", "શું આ આકૃતિ સમાંતર ચતુષ્કોણ છે? ફરી જુઓ."],
  ansWeak: ["The set is too weak.", "समूह बहुत कमज़ोर है।", "સમૂહ ઘણો નબળો છે."],
  rTrap: ["Right: arcs sit on the slanting sides.", "सही: चाप तिरछी भुजाओं पर हैं।", "સાચું: ચાપ ત્રાંસી બાજુઓ પર છે."],
  missTrap: ["Which sides run between the parallels?", "समांतर भुजाओं के बीच कौन-सी भुजाएँ हैं?", "સમાંતર બાજુઓ વચ્ચે કઈ બાજુઓ છે?"],
  ansTrap: ["Only slanting sides sit between them.", "बीच में सिर्फ़ तिरछी भुजाएँ हैं।", "વચ્ચે ફક્ત ત્રાંસી બાજુઓ છે."],
  /* hints (3 rungs: orienting, strategic, specific) */
  hPr1: ["Which angles sit between two parallel sides?", "कौन-से कोण दो समांतर भुजाओं के बीच हैं?", "કયા ખૂણા બે સમાંતર બાજુઓ વચ્ચે છે?"],
  hPr2: ["Sweep the shape. Which marks never go out?", "आकृति सरकाओ। कौन-से निशान कभी नहीं हटते?", "આકૃતિ સરકાવો. કયાં નિશાન કદી હટતાં નથી?"],
  hPr3: ["Next door angles add to 180°.", "पास-पास के कोणों का योग 180° है।", "પાસપાસેના ખૂણાનો સરવાળો 180° છે."],
  hEq1: ["Look at the corner across the figure.", "आकृति के उस पार वाला कोना देखो।", "આકૃતિની સામેનો ખૂણો જુઓ."],
  hEq2: ["Which corner shows the same number as A?", "किस कोने पर A जैसी ही संख्या है?", "કયા ખૂણે A જેટલી જ સંખ્યા છે?"],
  hEq3: ["Corner C is opposite A.", "कोना C, A के सामने है।", "ખૂણો C, A ની સામે છે."],
  hSu1: ["Next door corners share a side with A.", "पास वाले कोने A के साथ भुजा साझा करते हैं।", "પાસેના ખૂણા A સાથે બાજુ વહેંચે છે."],
  hSu2: ["Add A to each next door angle.", "A में हर पास वाले कोण को जोड़ो।", "A માં દરેક પાસેનો ખૂણો ઉમેરો."],
  hSu3: ["B and D each add to 180° with A.", "B और D, A के साथ 180° बनाते हैं।", "B અને D, A સાથે 180° બનાવે છે."],
  hSi1: ["Do the sides change length as you sweep?", "सरकाने पर क्या भुजाओं की लंबाई बदलती है?", "સરકાવતાં શું બાજુઓની લંબાઈ બદલાય છે?"],
  hSi2: ["Look at the tick marks after you sweep.", "सरकाने के बाद निशान देखो।", "સરકાવ્યા પછી નિશાન જુઓ."],
  hSi3: ["Opposite sides stay equal.", "सामने की भुजाएँ बराबर रहती हैं।", "સામસામેની બાજુઓ સરખી રહે છે."],
  hSw1: ["Drag the round handle along the track.", "गोल हैंडल को पट्टी पर खींचो।", "ગોળ હેન્ડલને પટ્ટી પર ખેંચો."],
  hSw2: ["Go to one end, then to the other end.", "एक छोर तक जाओ, फिर दूसरे छोर तक।", "એક છેડે જાઓ, પછી બીજા છેડે."],
  hSw3: ["Or press −1° and +1° many times.", "या −1° और +1° कई बार दबाओ।", "અથવા −1° અને +1° ઘણી વાર દબાવો."],
  hGa1: ["Imagine sweeping on. Would 90° stay?", "सोचो आगे सरकाएँ तो क्या 90° रहेगा?", "વિચારો, આગળ સરકાવીએ તો 90° રહેશે?"],
  hGa2: ["A mark that switches off is a position.", "जो निशान बंद हो जाए वह स्थिति है।", "જે નિશાન બંધ થાય તે સ્થિતિ છે."],
  hGa3: ["A position is not a family property.", "स्थिति परिवार का गुण नहीं होती।", "સ્થિતિ પરિવારનો ગુણ નથી."],
  hSt1: ["Use the big handle for a rough move.", "मोटे बदलाव के लिए बड़ा हैंडल चलाओ।", "મોટા ફેરફાર માટે મોટું હેન્ડલ ચલાવો."],
  hSt2: ["Use −1° and +1° for the last degrees.", "आख़िरी अंशों के लिए −1° और +1° दबाओ।", "છેલ્લા અંશ માટે −1° અને +1° દબાવો."],
  hSt3: ["Stop when A reads {t}°.", "जब A {t}° दिखे तब रुको।", "A {t}° બતાવે ત્યારે અટકો."],
  hNd1: ["Which angles sit between the same parallels?", "कौन-से कोण एक ही समांतर जोड़ी के बीच हैं?", "કયા ખૂણા એક જ સમાંતર જોડ વચ્ચે છે?"],
  hNd2: ["They add to 180°. Take away the given angle.", "उनका योग 180° है। दिया कोण घटाओ।", "તેમનો સરવાળો 180° છે. આપેલો ખૂણો બાદ કરો."],
  hNd3: ["Work out 180 − {t}.", "निकालो 180 − {t}।", "ગણો 180 − {t}."],
  hPe1: ["Opposite sides are equal.", "सामने की भुजाएँ बराबर होती हैं।", "સામસામેની બાજુઓ સરખી હોય છે."],
  hPe2: ["So all four sides are known. Add them.", "तो चारों भुजाएँ पता हैं। उन्हें जोड़ो।", "તો ચારેય બાજુ ખબર છે. તેમને ઉમેરો."],
  hPe3: ["Two sides of {a} and two sides of {b}.", "{a} की दो भुजाएँ और {b} की दो भुजाएँ।", "{a} ની બે બાજુ અને {b} ની બે બાજુ."],
  hFa1: ["Press < or > to change the family.", "परिवार बदलने के लिए < या > दबाओ।", "પરિવાર બદલવા < કે > દબાવો."],
  hFa2: ["Watch the checklist after each change.", "हर बदलाव के बाद सूची देखो।", "દરેક ફેરફાર પછી યાદી જુઓ."],
  hFa3: ["Go to the {f}.", "{f} तक जाओ।", "{f} સુધી જાઓ."],
  hS91: ["Drag A until all the angles read 90°.", "A को तब तक खींचो जब सब कोण 90° हों।", "બધા ખૂણા 90° થાય ત્યાં સુધી A ખેંચો."],
  hS92: ["Use −1° and +1° close to 90°.", "90° के पास −1° और +1° दबाओ।", "90° પાસે −1° અને +1° દબાવો."],
  hS93: ["A should read exactly 90°.", "A ठीक 90° दिखना चाहिए।", "A બરાબર 90° બતાવવો જોઈએ."],
  hPo1: ["Imagine sweeping on. Do 90° angles stay?", "सोचो आगे सरकाएँ तो क्या 90° टिकेंगे?", "વિચારો, આગળ સરકાવીએ તો 90° ટકશે?"],
  hPo2: ["Marks the family forces never switch off.", "परिवार के पक्के निशान कभी बंद नहीं होते।", "પરિવારના પાકા નિશાન કદી બંધ થતાં નથી."],
  hSa1: ["Compare the two angles. What is each?", "दोनों कोणों की तुलना करो। हर एक कितना है?", "બંને ખૂણાની સરખામણી કરો. દરેક કેટલો છે?"],
  hSa2: ["180 − 90 = 90.", "180 − 90 = 90।", "180 − 90 = 90."],
  hSa3: ["They agree only at 90°.", "वे सिर्फ़ 90° पर मिलते हैं।", "તે ફક્ત 90° પર મળે છે."],
  hPp1: ["Tap a condition. Look at the new figure.", "एक शर्त दबाओ। नई आकृति देखो।", "એક શરત ટેપ કરો. નવી આકૃતિ જુઓ."],
  hPp2: ["Not a parallelogram? The set is too weak.", "समांतर चतुर्भुज नहीं? तो समूह कमज़ोर है।", "સમાંતર ચતુષ્કોણ નથી? તો સમૂહ નબળો છે."],
  hPp3: ["Both pairs of sides equal is enough.", "दोनों जोड़ियाँ बराबर हों तो काफ़ी है।", "બંને જોડ સરખી હોય તો પૂરતું છે."],
  hWe1: ["Is this figure a parallelogram?", "क्या यह आकृति समांतर चतुर्भुज है?", "શું આ આકૃતિ સમાંતર ચતુષ્કોણ છે?"],
  hWe2: ["It still meets the set you proposed.", "यह फिर भी आपके समूह पर खरी है।", "તે છતાં તમારા સમૂહને બંધબેસે છે."],
  hWe3: ["A set a stranger meets is too weak.", "जिसे कोई और भी पूरा करे वह समूह कमज़ोर है।", "જેને બીજી આકૃતિ પણ પૂરો કરે તે સમૂહ નબળો."],
  hTr1: ["Only parallel sides force a 180° pair.", "सिर्फ़ समांतर भुजाएँ 180° जोड़ी बनाती हैं।", "ફક્ત સમાંતર બાજુઓ 180°ની જોડ બનાવે છે."],
  hTr2: ["Which sides join the two parallel sides?", "समांतर भुजाओं को कौन-सी भुजाएँ जोड़ती हैं?", "બંને સમાંતર બાજુઓને કઈ બાજુઓ જોડે છે?"],
  hTr3: ["Only the slanting sides carry arcs.", "चाप सिर्फ़ तिरछी भुजाओं पर हैं।", "ચાપ ફક્ત ત્રાંસી બાજુઓ પર છે."],
  /* the working (hint card) */
  w1a: ["Opposite angles of a parallelogram are equal.", "समांतर चतुर्भुज के सामने के कोण बराबर होते हैं।", "સમાંતર ચતુષ્કોણના સામસામેના ખૂણા સરખા હોય છે."],
  w1b: ["Next door angles add to 180°.", "पास-पास के कोणों का योग 180° होता है।", "પાસપાસેના ખૂણાનો સરવાળો 180° થાય છે."],
  w1c: ["These are two different pairs.", "ये दो अलग-अलग जोड़ियाँ हैं।", "આ બે અલગ જોડ છે."],
  w2a: ["A mark that never goes out is forced by the family.", "जो निशान कभी नहीं हटता, उसे परिवार पक्का करता है।", "જે નિશાન કદી હટતું નથી તેને પરિવાર પાકું કરે છે."],
  w2b: ["A mark that switches off names a position.", "जो निशान बंद हो जाए वह स्थिति का नाम है।", "જે નિશાન બંધ થાય તે સ્થિતિ દર્શાવે છે."],
  w3a: ["Next door angles add to 180°, so B = 180° − A.", "पास-पास के कोणों का योग 180° है, इसलिए B = 180° − A।", "પાસપાસેના ખૂણાનો સરવાળો 180° છે, તેથી B = 180° − A."],
  w3b: ["Opposite sides are equal, so add all four sides.", "सामने की भुजाएँ बराबर हैं, इसलिए चारों भुजाएँ जोड़ो।", "સામસામેની બાજુઓ સરખી છે, તેથી ચારેય બાજુ ઉમેરો."],
  w4a: ["A rhombus forces four equal sides.", "समचतुर्भुज में चारों भुजाएँ बराबर होती हैं।", "સમચતુષ્કોણમાં ચારેય બાજુ સરખી હોય છે."],
  w4b: ["90° at every angle is a position, not a family property.", "हर कोण का 90° होना स्थिति है, परिवार का गुण नहीं।", "દરેક ખૂણો 90° હોવો સ્થિતિ છે, પરિવારનો ગુણ નથી."],
  w5a: ["A rectangle adds one condition: all angles are 90°.", "आयत में एक शर्त जुड़ती है: सब कोण 90° हैं।", "લંબચોરસમાં એક શરત ઉમેરાય છે: બધા ખૂણા 90° છે."],
  w5b: ["Equal and 180° agree only because 90° + 90° = 180°.", "बराबर और 180° सिर्फ़ इसलिए मिलते हैं कि 90° + 90° = 180°।", "સરખા અને 180° ફક્ત એટલે મળે છે કે 90° + 90° = 180°."],
  w6a: ["A figure that fits the set but is not in the family shows the set is too weak.", "जो आकृति समूह पर खरी हो पर परिवार की न हो, वह दिखाती है कि समूह कमज़ोर है।", "જે આકૃતિ સમૂહને બંધબેસે પણ પરિવારની ન હોય, તે બતાવે છે કે સમૂહ નબળો છે."],
  w6b: ["A trapezium forces a 180° pair only on its slanting sides.", "समलंब चतुर्भुज में 180° की जोड़ी सिर्फ़ तिरछी भुजाओं पर पक्की है।", "સમલંબ ચતુષ્કોણમાં 180°ની જોડ ફક્ત ત્રાંસી બાજુઓ પર પાકી છે."],
  prop1: ["Check", "जाँचें", "તપાસો"]
});

/* ---------------------------------------------------------------- the model (units are the figure's own; y points UP here, the draw flips it) */
var Q_FAMS = ["par", "rect", "rh", "sq", "trap"], Q_NAME = { par: "fPar", rect: "fRect", rh: "fRh", sq: "fSq", trap: "fTrap" };
var Q_RANGE = { par: [40, 140], rh: [40, 140], trap: [45, 100] };
/* the five checklist rows: 0 opposite sides equal, 1 opposite angles equal, 2 next door angles add to 180, 3 all four sides equal, 4 all four angles 90 */
var Q_ROW = ["rSides", "rAngEq", "rSupp", "rAllS", "rRight"];
var Q_FORCE = { par: [1, 1, 1, 0, 0], rect: [1, 1, 1, 0, 1], rh: [1, 1, 1, 1, 0], sq: [1, 1, 1, 1, 1], trap: [0, 0, 0, 0, 0] };
var Q_COUNTER = (function () { var c = [7.4, 3.2]; return [[0, 0], [6, 0], c, [c[0] + 6 * Math.cos(160 * D2R), c[1] + 6 * Math.sin(160 * D2R)]]; })();   /* AB = DC = 6, no parallel pair */
var Q_GENERIC = [[0, 0], [6.2, 0.4], [5.0, 4.2], [0.6, 3.1]];
var Q_G1 = C.accent, Q_G2 = C.coral, Q_A1 = C.good, Q_A2 = C.purple, Q_LINK = C.hem, Q_INK = "#2B2F3A";
var QSL = { x0: 0, x1: 0, y: 0, lo: 40, hi: 140 }, QV = [], QK = 1;

function qPara(a, b, th) { var t = th * D2R, B = [a, 0], D = [b * Math.cos(t), b * Math.sin(t)]; return [[0, 0], B, [B[0] + D[0], B[1] + D[1]], D]; }
function qV(w, th) {
  var t = th == null ? w.th : th;
  if (w.view === "counter") return Q_COUNTER;
  if (w.view === "gen") return Q_GENERIC;
  if (w.fam === "rh") return qPara(w.s, w.s, t);
  if (w.fam === "rect") return qPara(w.ra, w.h, 90);
  if (w.fam === "sq") return qPara(w.s0, w.s0, 90);
  if (w.fam === "trap") { var h = 3.5, wd = 7; return [[0, 0], [wd, 0], [wd - h / Math.tan(70 * D2R), h], [h / Math.tan(t * D2R), h]]; }
  return qPara(w.a, w.b, t);
}
function qMeas(V) {   /* side i runs V[i] -> V[i+1]; angle i is at V[i] */
  var s = [], ang = [], i;
  for (i = 0; i < 4; i++) {
    var p = V[i], n = V[(i + 1) % 4], q = V[(i + 3) % 4]; s.push(dist(p, n));
    ang.push(Math.acos(clampN(dotP(unitP(subP(q, p)), unitP(subP(n, p))), -1, 1)) / D2R);
  }
  return { s: s, ang: ang };
}
function qNear(x, y, t) { return Math.abs(x - y) <= t; }
function qRel(V) {
  var m = qMeas(V), s = m.s, a = m.ang;
  function par(i) { var d1 = subP(V[(i + 1) % 4], V[i]), d2 = subP(V[(i + 3) % 4], V[(i + 2) % 4]); return Math.abs(d1[0] * d2[1] - d1[1] * d2[0]) / (Math.hypot(d1[0], d1[1]) * Math.hypot(d2[0], d2[1])) < 0.0087; }
  return { m: m, eq02: qNear(s[0], s[2], 0.01), eq13: qNear(s[1], s[3], 0.01), oppA: qNear(a[0], a[2], 0.5) && qNear(a[1], a[3], 0.5),
    supp: [0, 1, 2, 3].map(function (i) { return qNear(a[i] + a[(i + 1) % 4], 180, 0.5); }),
    allS: s.every(function (x) { return qNear(x, s[0], 0.01); }), right: a.every(function (x) { return qNear(x, 90, 0.5); }), par: [par(0), par(1)] };
}
function qHolds(Rl, k) { return k === 0 ? Rl.eq02 && Rl.eq13 : k === 1 ? Rl.oppA : k === 2 ? Rl.supp.every(function (x) { return x; }) : k === 3 ? Rl.allS : Rl.right; }
function qFigMode(w) { return w.view === "counter" || w.view === "gen"; }
function qState(w, Rl, k) { return qFigMode(w) ? (qHolds(Rl, k) ? "F" : "N") : Q_FORCE[w.fam][k] ? "F" : qHolds(Rl, k) ? "P" : "N"; }   /* F forced, P holds at this value only, N no */
function qOpen(k) {
  var r = roundOf(), i; if (r.open0.indexOf(k) >= 0) return true;
  for (i in r.openAt) if (r.openAt[i].indexOf(k) >= 0 && (S.closed || S.si > +i)) return true;
  return false;
}
function qUnk(kind, i) {
  var u = roundOf().unk || [], j; for (j = 0; j < u.length; j++) { var e = u[j]; if (e[kind] && e[kind].indexOf(i) >= 0 && S.si >= e.from && !(S.closed || S.si > e.to)) return true; }
  return false;
}
function qR(x) { return Math.round(x + 1e-9); }
function qSlider(id) { return id === "sweepEnds" || id === "setA" || id === "sweep90"; }
function qKey(id) { return id.indexOf("key") === 0; }
function qFamStep(id) { return id.indexOf("fam") === 0; }
function qExp(r, id, w) {   /* the expected typed answer, measured from the figure itself */
  if (id === "keyND") return qR(qMeas(qPara(w.a, w.b, r.target)).ang[1]);
  var m = qMeas(qV(w)); return qR(m.s[0] + m.s[1] + m.s[2] + m.s[3]);
}
function qSetTh(v) {
  var w = S.w, lim = Q_RANGE[w.fam] || [40, 140]; v = clampN(Math.round(v), lim[0], lim[1]);
  if (v !== w.th) { w.th = v; sfx.tick(); }
  w.seen[v] = 1; w.tmin = Math.min(w.tmin, v); w.tmax = Math.max(w.tmax, v);
  if (v === lim[0] || v === lim[1]) say(tr("mEnd"), "info");
}
function qSetFam(f) {
  var w = S.w, r = roundOf(); w.fam = f; w.sel = -1;
  if (f === "trap") w.th = clampN(w.th, 45, 100);
  sfx.tick(); say(tr("mFamNow", { f: tr(Q_NAME[f]) }), "info");
}
function qCycle(d) { var w = S.w; qSetFam(Q_FAMS[(Q_FAMS.indexOf(w.fam) + d + Q_FAMS.length) % Q_FAMS.length]); }
function qTouchVertex(i) {
  var w = S.w, V = qV(w), m = qMeas(V);
  if (i === 0) { softMiss(tr("mIsA")); return; }
  w.sel = w.sel === i ? -1 : i; sfx.pop();
  if (w.sel >= 0) say(tr("mRead", { v: qR(m.ang[i]) }), "info");
}
function qToggle(t) {
  var w = S.w, i = w.set.indexOf(t); if (i >= 0) w.set.splice(i, 1); else w.set.push(t);
  qView(w); sfx.tick();
  say(!w.set.length ? tr("mNone") : w.view === "counter" ? tr("mFits") : tr("mOnly"), "info");
}
function qView(w) {   /* the tool draws a figure that meets the proposed set and is as far outside the family as it can be */
  if (w.set.indexOf("tg2") >= 0 || w.set.indexOf("tg3") >= 0) { w.view = ""; w.fam = "par"; w.th = 75; }
  else if (w.set.indexOf("tg1") >= 0) w.view = "counter"; else w.view = "gen";
}
function qBox(w, sweep) {
  var vs = [], lim = Q_RANGE[w.fam], t;
  if (sweep && lim) for (t = lim[0]; t <= lim[1]; t += 5) vs.push(qV(w, t)); else vs.push(qV(w));
  vs.push(qV(w));
  var b = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 }; vs.forEach(function (V) { V.forEach(function (p) { b.x0 = Math.min(b.x0, p[0]); b.x1 = Math.max(b.x1, p[0]); b.y0 = Math.min(b.y0, p[1]); b.y1 = Math.max(b.y1, p[1]); }); });
  return b;
}

/* ---------------------------------------------------------------- the rounds */
var RR = [
  { fam: "par", a: 6, b: 4, th: 70, steps: ["pickPred", "tapEq", "tapSum"], open0: [], openAt: { 1: [1], 2: [2] },
    unk: [{ from: 0, to: 0, ang: [1, 2, 3] }], pick: { pickPred: ["tPred", "oSum180", ["oEqual", "oSum180", "oSum90"]] }, work: ["w1a", "w1b", "w1c"] },
  { fam: "par", a: 6, b: 4, th: 70, steps: ["pickSide", "sweepEnds", "pickGain"], open0: [1, 2], openAt: { 0: [0], 1: [4] },
    pick: { pickSide: ["tSide", "oYesAlways", ["oStartOnly", "oNoChange", "oYesAlways"]], pickGain: ["tGain", "oThisOnly", ["oThisOnly", "oNewProp", "oAllVals"]] }, work: ["w2a", "w2b"] },
  { fam: "par", a: 13, b: 9, th: 100, steps: ["setA", "keyND", "keyPer"], open0: [], openAt: {}, panel: false, target: 62,
    unk: [{ from: 0, to: 1, ang: [1, 2, 3] }, { from: 0, to: 2, side: [1, 2] }], work: ["w3a", "w3b"] },
  { fam: "par", a: 6, b: 4, th: 70, s: 5, steps: ["famRh", "sweep90", "pickPos"], open0: [0, 1, 2], openAt: { 0: [3], 1: [4] }, target: "rh",
    pick: { pickPos: ["tPos", "oPosition", ["oFamily", "oPosition", "oNeither"]] }, work: ["w4a", "w4b"] },
  { fam: "par", a: 15, b: 8, th: 70, ra: 15, h0: 8, s: 8, s0: 8, steps: ["famRect", "pickSame", "keyPer"], open0: [0, 1, 2], openAt: { 0: [4] }, target: "rect",
    unk: [{ from: 0, to: 2, side: [1, 2] }], pick: { pickSame: ["tSame", "oNoOnly90", ["oYesAlways", "oYesAll", "oNoOnly90"]] }, work: ["w5a", "w5b"] },
  { fam: "par", a: 6, b: 4, th: 75, view: "gen", steps: ["propose", "pickWeak", "pickTrap"], open0: [0, 1, 2, 3, 4], openAt: {}, noPanel: ["propose", "pickWeak"],
    pick: { pickWeak: ["tWeak", "oTooWeak", ["oEnough", "oTooWeak", "oFigWrong"]], pickTrap: ["tTrap", "oLegs", ["oAllPairs", "oNone", "oLegs"]] }, work: ["w6a", "w6b"] }
];
RR.forEach(function (r) { r.ra = r.ra || r.a; r.h0 = r.h0 || r.b; r.s = r.s || r.b + 1; r.s0 = r.s0 || r.b; });

/* ---------------------------------------------------------------- drawing helpers */
function qHalo(t) { t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t; }
function qArrow(g, a, b, t, n, col) {   /* n arrowheads pointing along the side: the mark of a parallel pair */
  var c = lerpP(a, b, t), u = unitP(subP(b, a)), nv = [-u[1], u[0]], j;
  for (j = 0; j < n; j++) { var tip = addP(c, mulP(u, (j - (n - 1) / 2) * 16)); el("path", { d: pathOf([addP(addP(tip, mulP(u, -13)), mulP(nv, 11)), tip, addP(addP(tip, mulP(u, -13)), mulP(nv, -11))], true), fill: "none", stroke: col, "stroke-width": 4.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); }
}
function qWedge(g, p, a0, d, r, col, dash) {
  var p0 = polar(p, r, a0), p1 = polar(p, r, a0 + d);
  el("path", { d: "M" + p[0].toFixed(1) + " " + p[1].toFixed(1) + " L" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + r + " " + r + " 0 0 " + (d >= 0 ? 1 : 0) + " " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " Z", fill: col, "fill-opacity": 0.18 }, g);
  el("path", { d: arcXY(p, r, a0, a0 + d), fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round", "stroke-dasharray": dash ? "9 8" : null }, g);
}
function qSquare(g, p, nx, pv, size, col, dash) {
  var u = mulP(unitP(subP(nx, p)), size), v = mulP(unitP(subP(pv, p)), size);
  el("path", { d: pathOf([addP(p, u), addP(addP(p, u), v), addP(p, v)], true), fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "miter", "stroke-dasharray": dash ? "7 6" : null }, g);
}
function qBtnText(g, s, x, y, wd, h) {   /* up to two centred lines inside a button */
  var ls = wrapLines(s, wd - 28, T.micro), n = Math.min(2, ls.length), i;
  for (i = 0; i < n; i++) txt(g, ls[i], x + wd / 2, y + h / 2 + (i - (n - 1) / 2) * 38 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: C.ink });
}

/* the checklist: a row stays closed (a question mark) until the child has predicted it */
function qPanel(g, x, y, pw, ph, w, Rl, head) {
  var rows = [], tot = 0, k, pad = 22, cap = 0;
  if (head) { head(x + 4, y + 28); y += 46; ph -= 46; }
  for (k = 0; k < 5; k++) {
    var ls = wrapLines(tr(Q_ROW[k]), pw - 90, T.micro, REG), st = qOpen(k) ? qState(w, Rl, k) : "?", n = Math.min(3, ls.length) + (st === "P" ? 1 : 0);
    rows.push({ ls: ls.slice(0, 3), st: st, n: n }); tot += n * 38 + pad;
  }
  if (tot + 4 * 8 > ph) pad = Math.max(8, pad - Math.ceil((tot + 32 - ph) / 5));
  var yy = y;
  rows.forEach(function (rw, k2) {
    var h = rw.n * 38 + pad, cy = yy + h / 2, col = rw.st === "F" ? C.good : rw.st === "P" ? C.warm : C.hair;
    el("rect", { x: x, y: yy, width: pw, height: h, rx: 22, fill: rw.st === "F" ? C.goodPale : rw.st === "P" ? C.warmPale : "#fff", stroke: col, "stroke-width": 3, "stroke-dasharray": rw.st === "P" ? "10 7" : null }, g);
    var ix = x + 40;
    if (rw.st === "F") { el("circle", { cx: ix, cy: cy, r: 22, fill: C.good }, g); tickMark(g, ix, cy + 1, 22, "#fff"); }
    else if (rw.st === "N") { el("circle", { cx: ix, cy: cy, r: 22, fill: "#fff", stroke: C.inkSoft, "stroke-width": 3 }, g); el("path", { d: "M" + (ix - 9) + " " + (cy - 9) + " L" + (ix + 9) + " " + (cy + 9) + " M" + (ix + 9) + " " + (cy - 9) + " L" + (ix - 9) + " " + (cy + 9), stroke: C.inkSoft, "stroke-width": 4, "stroke-linecap": "round" }, g); }
    else if (rw.st === "P") { el("circle", { cx: ix, cy: cy, r: 22, fill: "#fff", stroke: C.warm, "stroke-width": 3, "stroke-dasharray": "6 5" }, g); el("circle", { cx: ix, cy: cy, r: 6, fill: C.warm }, g); }
    else { el("circle", { cx: ix, cy: cy, r: 22, fill: "#fff", stroke: "#B8C4D4", "stroke-width": 3 }, g); txt(g, "?", ix, cy + 11, { size: "label", anchor: "middle", fill: C.inkSoft }); }
    var base = yy + pad / 2 + 27;
    rw.ls.forEach(function (ln, i) { txt(g, ln, x + 76, base + i * 38, { size: "micro", weight: REG, fill: rw.st === "?" ? C.inkSoft : C.ink }); });
    if (rw.st === "P") txt(g, tr("posCap"), x + 76, base + rw.ls.length * 38, { size: "micro", weight: REG, fill: C.warmDark });
    yy += h + 8;
  });
}
/* the number keys: every key 104 x 104 */
function qKeypad(g, x, y, w) {
  var rows = [["1", "2", "3", "4", "5", "6"], ["7", "8", "9", "0", "<", "C"]], r0, c0, tp = w.typed;
  el("rect", { x: x, y: y, width: 664, height: 88, rx: 26, fill: "#fff", stroke: C.accent, "stroke-width": 3 }, g);
  txt(g, (tp || "–") , x + 332, y + 62, { size: "xl", anchor: "middle", fill: tp ? C.ink : C.inkSoft });
  for (r0 = 0; r0 < 2; r0++) for (c0 = 0; c0 < 6; c0++) (function (ch, kx, ky) {
    var back = ch === "<", clr = ch === "C";
    var b = bbtn(g, "key:" + (back ? "back" : clr ? "clear" : ch), back ? "backspace" : clr ? "clear" : ch, kx, ky, 104, 104, back ? null : ch, function () {
      var q = S.w; if (S.closed) return; if (back) q.typed = q.typed.slice(0, -1); else if (clr) q.typed = ""; else if (q.typed.length < 3) q.typed += ch; sfx.tick();
    }, { kind: back || clr ? "warm" : "ghost", size: "xl", disabled: S.closed });
    if (back) el("path", { d: "M" + (kx + 30) + " " + (ky + 52) + " L" + (kx + 56) + " " + (ky + 30) + " L" + (kx + 80) + " " + (ky + 30) + " L" + (kx + 80) + " " + (ky + 74) + " L" + (kx + 56) + " " + (ky + 74) + " Z", fill: "none", stroke: C.warmDark, "stroke-width": 5, "stroke-linejoin": "round" }, b);
  })(rows[r0][c0], x + c0 * 112, y + 100 + r0 * 112);
}
function qSliderRow(g, x, y, wd, w) {
  var lim = Q_RANGE[w.fam] || [40, 140], tx0 = x + 104 + 44, tx1 = x + wd - 104 - 44, ty = y + 44, kx = tx0 + (w.th - lim[0]) / (lim[1] - lim[0]) * (tx1 - tx0);
  QSL = { x0: tx0, x1: tx1, y: y, lo: lim[0], hi: lim[1] };
  bbtn(g, "less", "less", x, y, 104, 104, "−1°", function () { qSetTh(S.w.th - 1); }, { kind: "ghost", size: "prompt", disabled: S.closed || w.th <= lim[0] });
  bbtn(g, "more", "more", x + wd - 104, y, 104, 104, "+1°", function () { qSetTh(S.w.th + 1); }, { kind: "ghost", size: "prompt", disabled: S.closed || w.th >= lim[1] });
  el("rect", { x: tx0 - 10, y: ty - 8, width: tx1 - tx0 + 20, height: 16, rx: 8, fill: "#E7DFC9" }, g);
  el("rect", { x: tx0 - 10, y: ty - 8, width: kx - tx0 + 10, height: 16, rx: 8, fill: C.accent }, g);
  txt(g, lim[0] + "°", tx0, y + 100, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft });
  txt(g, lim[1] + "°", tx1, y + 100, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft });
  txt(g, w.th + "°", kx, y + 100, { size: "micro", anchor: "middle", fill: C.accentDark });
  return kx;
}
function qFamRow(g, x, y, wd, w) {
  el("rect", { x: x + 104 + 8, y: y + 8, width: wd - 2 * 104 - 16, height: 88, rx: 44, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, tr(Q_NAME[w.fam]), x + wd / 2, y + 52 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: C.accentDark, maxw: wd - 2 * 104 - 50, sizes: ["prompt", "label", "micro"] });
  bbtn(g, "fam<", "previous family", x, y, 104, 104, "<", function () { qCycle(-1); }, { kind: "ghost", size: "xl", disabled: S.closed });
  bbtn(g, "fam>", "next family", x + wd - 104, y, 104, 104, ">", function () { qCycle(1); }, { kind: "ghost", size: "xl", disabled: S.closed });
}

/* ---------------------------------------------------------------- the engine */
function qTarget(r, id) { return id === "setA" ? r.target : id === "sweep90" ? 90 : 0; }
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    return { fam: r.fam, a: r.a, b: r.b, th: r.th, s: r.s, ra: r.ra, h: r.h0, s0: r.s0, sel: -1, tmin: r.th, tmax: r.th, seen: (function () { var o = {}; o[r.th] = 1; return o; })(),
      typed: "", set: [], drag: false, view: r.view || "" };
  },
  onStep: function (r, id, w) {
    w.typed = ""; w.sel = -1;
    if (id === "pickGain") w.th = 90;
    if (id === "pickWeak") { w.view = "counter"; }
    if (id === "pickTrap") { w.view = ""; w.fam = "trap"; w.th = 70; }
  },
  task: function (r, id, w) {
    if (isPick(id)) return tr(r.pick[id][0]);
    if (id === "tapEq") return tr("tTapEq");
    if (id === "tapSum") return tr("tTapSum");
    if (id === "sweepEnds") return tr("tSweep");
    if (id === "setA") return tr("tSetA", { t: r.target });
    if (id === "keyND") return tr("tKeyND", { t: r.target });
    if (id === "keyPer") return tr("tKeyPer", { a: fmt(w.fam === "par" ? w.a : w.ra, 1), b: fmt(w.fam === "par" ? w.b : w.h, 1) });
    if (id === "famRh" || id === "famRect") return tr("tFam", { f: tr(Q_NAME[r.target]) });
    if (id === "sweep90") return tr("tSw90");
    return tr("tProp");
  },
  say: function (r, id) {
    if (isPick(id)) return tr("sPick");
    if (id === "tapEq" || id === "tapSum") return tr("sTap");
    if (qSlider(id)) return tr("sSweep");
    if (qKey(id)) return tr("sType");
    if (qFamStep(id)) return tr("sFam");
    return tr("sProp");
  },
  ready: function (r, id, w) {
    if (id === "tapEq" || id === "tapSum") return w.sel >= 0;
    if (id === "sweepEnds") return w.tmin <= 45 && w.tmax >= 135;
    if (qKey(id)) return w.typed.length > 0;
    if (id === "propose") return w.set.length > 0;
    if (qFamStep(id)) return w.fam !== r.fam;
    return true;
  },
  judge: function (r, id, w) {
    var m = qMeas(qV(w));
    if (id === "tapEq") return w.sel === 2 ? null : { v: qR(m.ang[w.sel]), a: qR(m.ang[0]) };
    if (id === "tapSum") return w.sel === 1 || w.sel === 3 ? null : { v: qR(m.ang[w.sel]), a: qR(m.ang[0]) };
    if (id === "setA") return w.th === r.target ? null : { v: w.th };
    if (id === "sweep90") return w.th === 90 && w.fam === "rh" ? null : { v: w.th };
    if (id === "keyND") return +w.typed === qExp(r, id, w) ? null : { v: w.typed };
    if (id === "keyPer") return +w.typed === qExp(r, id, w) ? null : { v: w.typed };
    if (id === "famRh" || id === "famRect") return w.fam === r.target ? null : { g: tr(Q_NAME[w.fam]) };
    if (id === "propose") { var weak = w.set.indexOf("tg2") < 0 && w.set.indexOf("tg3") < 0; return weak ? { kind: "weak" } : w.set.length > 1 ? { kind: "big" } : null; }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "tapEq") w.sel = 2;
    if (id === "tapSum") w.sel = 1;
    if (id === "sweepEnds") { w.tmin = 40; w.tmax = 140; }
    if (id === "setA") w.th = r.target;
    if (id === "sweep90") { w.fam = "rh"; w.th = 90; }
    if (id === "keyND" || id === "keyPer") w.typed = String(qExp(r, id, w));
    if (id === "famRh" || id === "famRect") w.fam = r.target;
    if (id === "propose") { w.set = ["tg2"]; qView(w); }
  },
  pick: function (r, id) { var p = r.pick[id]; return { opts: p[2].map(function (k) { return tr(k); }), ans: tr(p[1]) }; },
  truth: function (r) {
    var id = r.steps[r.steps.length - 1];
    if (isPick(id)) return tr(r.pick[id][1]);
    if (qKey(id)) return String(qExp(r, id, S.w));
    return id === "propose" ? tr("tg2") : id === "famRect" ? tr("fRect") : tr("rSw90");
  },
  msg: function (r, id, kind, j) {
    var w = S.w, m = qMeas(qV(w)), ok = kind === "right", an = kind === "ans", t = r.target;
    if (id === "pickPred") return ok ? tr("rPred", { a: qR(m.ang[0]), b: qR(m.ang[1]) }) : an ? tr("ansPred") : tr("missPred");
    if (id === "tapEq") return ok ? tr("rEq", { a: qR(m.ang[0]) }) : an ? tr("ansEq", { a: qR(m.ang[0]) }) : tr("missEq", { v: j.v, a: j.a });
    if (id === "tapSum") return ok ? tr("rSum", { a: qR(m.ang[0]), b: qR(m.ang[w.sel]) }) : an ? tr("ansSum") : tr("missSum", { v: j.v, a: j.a });
    if (id === "pickSide") return ok ? tr("rSide") : an ? tr("ansSide") : tr("missSide");
    if (id === "sweepEnds") return tr("rSweep", { n: Object.keys(w.seen).length });
    if (id === "pickGain") return ok ? tr("rGain") : an ? tr("ansGain") : tr("missGain");
    if (id === "setA") return ok ? tr("rSetA", { t: t }) : an ? tr("ansSetA", { t: t }) : tr("missSetA", { v: j.v, t: t });
    if (id === "keyND") return ok ? tr("rND", { v: qExp(r, id, w) }) : an ? tr("ansND", { t: t, v: qExp(r, id, w) }) : tr("missND", { v: j.v, t: t });
    if (id === "keyPer") { var a = fmt(w.fam === "par" ? w.a : w.ra, 1), b = fmt(w.fam === "par" ? w.b : w.h, 1), pe = qExp(r, id, w); return ok ? tr("rPer", { v: pe }) : an ? tr("ansPer", { a: a, b: b, v: pe }) : tr("missPer"); }
    if (id === "famRh" || id === "famRect") return ok ? tr("rFam", { f: tr(Q_NAME[t]) }) : an ? tr("ansFam", { f: tr(Q_NAME[t]) }) : tr("missFam", { g: j.g, f: tr(Q_NAME[t]) });
    if (id === "sweep90") return ok || an ? tr("rSw90") : tr("missSw90", { v: j.v });
    if (id === "pickPos") return ok ? tr("rPos") : an ? tr("ansPos") : tr("missPos");
    if (id === "pickSame") return ok ? tr("rSame") : an ? tr("ansSame") : tr("missSame");
    if (id === "propose") return ok ? tr("rProp") : an ? tr("ansProp") : j.kind === "big" ? tr("missProp2") : tr("missProp");
    if (id === "pickWeak") return ok ? tr("rWeak") : an ? tr("ansWeak") : tr("missWeak");
    return ok ? tr("rTrap") : an ? tr("ansTrap") : tr("missTrap");
  },
  hints: function (r, id, w) {
    var a = fmt(w.fam === "par" ? w.a : w.ra, 1), b = fmt(w.fam === "par" ? w.b : w.h, 1), t = r.target, f = tr(Q_NAME[t] || "fPar");
    var H = { pickPred: ["hPr1", "hPr2", "hPr3"], pickSide: ["hSi1", "hSi2", "hSi3"], tapEq: ["hEq1", "hEq2", "hEq3"], tapSum: ["hSu1", "hSu2", "hSu3"], sweepEnds: ["hSw1", "hSw2", "hSw3"],
      pickGain: ["hGa1", "hGa2", "hGa3"], setA: ["hSt1", "hSt2", "hSt3"], keyND: ["hNd1", "hNd2", "hNd3"], keyPer: ["hPe1", "hPe2", "hPe3"], famRh: ["hFa1", "hFa2", "hFa3"], famRect: ["hFa1", "hFa2", "hFa3"],
      sweep90: ["hS91", "hS92", "hS93"], pickPos: ["hPo1", "hPo2", "hGa2"], pickSame: ["hSa1", "hSa2", "hSa3"], propose: ["hPp1", "hPp2", "hPp3"], pickWeak: ["hWe1", "hWe2", "hWe3"], pickTrap: ["hTr1", "hTr2", "hTr3"] }[id];
    return H.map(function (k) { return tr(k, { t: t, a: a, b: b, f: f }); });
  },
  working: function (r) { return r.work.map(function (k) { return tr(k); }); },
  snap: function (r, w, id) {
    var m = qMeas(qV(w)), o = { family: w.fam, angleA: qR(m.ang[0]), rowsOpen: [0, 1, 2, 3, 4].filter(qOpen) };
    if (!qUnk("ang", 1)) o.angleB = qR(m.ang[1]);
    if (id === "propose") o.set = w.set.slice();
    return o;
  },
  solve: function (r, id, w) {
    if (id === "tapEq" || id === "tapSum" || id === "sweepEnds" || id === "setA" || id === "sweep90" || id === "keyND" || id === "keyPer" || id === "famRh" || id === "famRect" || id === "propose") this.reveal(r, id, w);
  },
  wrong: function (r, id, w) {
    if (id === "tapEq") w.sel = 1;
    if (id === "tapSum") w.sel = 2;
    if (id === "setA") w.th = r.target + 3;
    if (id === "sweep90") { w.fam = "rh"; w.th = 80; }
    if (id === "keyND" || id === "keyPer") w.typed = "7";
    if (id === "famRh" || id === "famRect") w.fam = "sq";
    if (id === "propose") { w.set = ["tg1"]; qView(w); }
  },
  introArt: function (g, x, y, w, h) { var P = qPara(5, 3, 70).map(function (p) { return [x + w / 2 - 110 + p[0] * 44, y + h / 2 + 70 - p[1] * 44]; }); el("path", { d: pathOf(P), fill: "#fff", stroke: Q_G1, "stroke-width": 7, "stroke-linejoin": "round" }, g); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId();
    if (qSlider(id)) {
      if (kind === "down" && name === "slider") w.drag = true;
      else if (kind === "move" && w.drag) qSetTh(QSL.lo + (x - QSL.x0) / (QSL.x1 - QSL.x0) * (QSL.hi - QSL.lo));
      else if (kind === "up" || kind === "cancel") {
        if (w.drag) { w.drag = false; if (kind === "up") qSetTh(QSL.lo + (x - QSL.x0) / (QSL.x1 - QSL.x0) * (QSL.hi - QSL.lo)); }
        else if (kind === "up" && !moved && name === "" && Math.abs(y - (QSL.y + 44)) < 60 && x >= QSL.x0 - 30 && x <= QSL.x1 + 30) qSetTh(QSL.lo + (x - QSL.x0) / (QSL.x1 - QSL.x0) * (QSL.hi - QSL.lo));
      }
    } else if (id === "tapEq" || id === "tapSum") {
      if (kind === "up" && !moved && /^v\d$/.test(name)) qTouchVertex(+name.slice(1));
    }
  },
  geo: function () { return { k: QK, V: QV, sl: QSL, th: S.w.th, sel: S.w.sel, fam: S.w.fam, set: S.w.set }; },
  pts: function (id) { return isPick(id) ? [40, 20] : qKey(id) ? [70, 35] : [60, 30]; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), key = qKey(id), sl = qSlider(id), fm = qFamStep(id), pr = id === "propose";
    var top = 44, bottom = bh - 34, ctrl = sl || fm || pr ? 104 : 0, panel = !key && r.panel !== false && !(r.noPanel && r.noPanel.indexOf(id) >= 0);
    var pw = panel ? (pk ? 420 : 500) : 0, kpW = key ? 664 : 0;
    var sidesLine = !fm && !pr && (key || qOpen(0)), sidesFig = sidesLine && !panel;
    var fx0 = 44, fx1 = bw - 44 - (panel ? pw + 24 : 0) - (key ? kpW + 24 : 0), fy0 = top + 40 + (sidesFig ? 40 : 0), fy1 = bottom - (ctrl ? ctrl + 10 : 0);
    var V = qV(w), Rl = qRel(V), M = Rl.m, bb = qBox(w, sl), W_ = fx1 - fx0, H_ = fy1 - fy0;
    var chipsOn = qOpen(2) && !pr, full = W_ >= 800, mx = chipsOn ? (full ? 140 : 100) : 56, my = chipsOn ? 76 : 52;
    var k = clampN(Math.min((W_ - 2 * mx) / Math.max(0.5, bb.x1 - bb.x0), (H_ - 2 * my) / Math.max(0.5, bb.y1 - bb.y0)), 14, 80);
    var ox = fx0 + W_ / 2 - k * (bb.x0 + bb.x1) / 2, oy = fy0 + H_ / 2 + k * (bb.y0 + bb.y1) / 2;
    var P = V.map(function (p) { return [ox + p[0] * k, oy - p[1] * k]; }), cen = P.reduce(function (a, p) { return addP(a, mulP(p, 0.25)); }, [0, 0]);
    QV = P; QK = k;
    var fmode = qFigMode(w), i;
    /* the status line: family and the current value, always on screen */
    var stat = pr ? tr(w.view === "gen" ? "capGen" : w.view === "counter" ? "capCounter" : "capPar")
      : fmode ? "" : w.fam === "rect" ? tr("statR", { f: tr(Q_NAME[w.fam]), a: fmt(M.s[0], 1), b: fmt(M.s[3], 1) }) : w.fam === "sq" ? tr("statQ", { f: tr(Q_NAME[w.fam]), a: fmt(M.s[0], 1) }) : tr("statA", { f: tr(Q_NAME[w.fam]), v: qR(M.ang[0]) });
    var trD = id === "sweepEnds" ? tr("tried", { n: Object.keys(w.seen).length }) : "";
    if (stat) txt(g, stat, fx0, top + 22, { size: "label", fill: C.accentDark, maxw: W_ - (trD ? measure(trD, T.micro) + 30 : 0), sizes: ["label", "micro"] });
    if (trD) txt(g, trD, fx1, top + 22, { size: "micro", anchor: "end", weight: REG, fill: C.inkSoft });
    /* the figure */
    el("path", { d: pathOf(P), fill: "#fff", "fill-opacity": 0.75, stroke: "none" }, g);
    var sideCol = [Q_INK, Q_INK, Q_INK, Q_INK], ticks = [0, 0, 0, 0], dashAll = false, o0 = qOpen(0), o3 = qOpen(3), s0 = qState(w, Rl, 0), s3 = qState(w, Rl, 3);
    if (o0) { if (Rl.eq02 && (fmode || s0 === "F")) { sideCol[0] = sideCol[2] = Q_G1; ticks[0] = ticks[2] = 1; } if (Rl.eq13 && (fmode || s0 === "F")) { sideCol[1] = sideCol[3] = Q_G2; ticks[1] = ticks[3] = 2; } }
    if (o3 && Rl.allS) { if (s3 === "F") { sideCol = [Q_G1, Q_G1, Q_G1, Q_G1]; ticks = [1, 1, 1, 1]; } else if (s3 === "P") dashAll = true; }
    var pos = false;
    for (i = 0; i < 4; i++) { var a = P[i], b = P[(i + 1) % 4]; gline(g, a, b, sideCol[i], 9); if (dashAll) gline(g, a, b, C.warm, 5, "3 11"); }
    if (dashAll) pos = true;
    for (i = 0; i < 4; i++) if (ticks[i]) { var tm = lerpP(P[i], P[(i + 1) % 4], 0.5), tu = unitP(subP(P[(i + 1) % 4], P[i])), tn = [-tu[1], tu[0]], tj; for (tj = 0; tj < ticks[i]; tj++) { var tc = addP(tm, mulP(tu, (tj - (ticks[i] - 1) / 2) * 13)); el("line", { x1: tc[0] + tn[0] * 17, y1: tc[1] + tn[1] * 17, x2: tc[0] - tn[0] * 17, y2: tc[1] - tn[1] * 17, stroke: sideCol[i], "stroke-width": 5, "stroke-linecap": "round" }, g); } }
    for (i = 0; i < 2; i++) if (Rl.par[i]) { var col = sideCol[i] === Q_INK ? C.inkSoft : sideCol[i]; qArrow(g, P[i], P[(i + 1) % 4], 0.24, i + 1, col); qArrow(g, P[i + 2], P[(i + 3) % 4], 0.24, i + 1, col); }
    /* the angles: arcs (same radius = equal), or square corners when all are right angles */
    var o1 = qOpen(1) && !pr, o4 = qOpen(4), s4 = qState(w, Rl, 4), s1 = qState(w, Rl, 1), square = o4 && Rl.right && s4 !== "N", arcs = o1 && Rl.oppA && (s1 === "F" || fmode) && !square;
    for (i = 0; i < 4; i++) {
      var p = P[i], nx = P[(i + 1) % 4], pv = P[(i + 3) % 4], a0 = angOf(p, nx), d = angDiff(angOf(p, pv), a0), mid = a0 + d / 2, big = i % 2 === 1 && !Rl.right, ar = big ? 52 : 34;
      if (square) { qSquare(g, p, nx, pv, 32, C.good, s4 === "P"); if (s4 === "P") pos = true; }
      else if (arcs) qWedge(g, p, a0, d, ar, big ? Q_A2 : Q_A1);
      var rv = (arcs ? ar : square ? 32 : 30) + 38, vt = qUnk("ang", i) ? "?" : qR(M.ang[i]) + "°";
      var vp = polar(p, Math.min(rv, Math.max(50, Math.min(dist(p, nx), dist(p, pv)) * 0.55)), mid);
      qHalo(txt(g, vt, vp[0], vp[1] + 11, { size: "micro", anchor: "middle", fill: C.ink }));
      var lp = polar(p, 38, mid + 180);
      qHalo(txt(g, "ABCD".charAt(i), lp[0], lp[1] + 11, { size: "label", anchor: "middle", fill: C.brand }));
    }
    /* the side lengths: one readout line, coloured like the sides */
    function sidesRow(sx, sy) {
      var nm = ["AB", "BC", "CD", "DA"], ii;
      for (ii = 0; ii < 4; ii++) {
        var st = nm[ii] + " " + (qUnk("side", ii) ? "?" : fmt(M.s[ii], 1)), tw = measure(st, T.micro);
        txt(g, st, sx, sy, { size: "micro", fill: sideCol[ii] === Q_INK ? C.inkSoft : sideCol[ii] }); sx += tw + 22;
        if (ii < 3) txt(g, "·", sx - 12, sy, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft });
      }
    }
    if (sidesFig) sidesRow(fx0, top + 66);
    /* the linking arcs: a pair of next door angles that must add to 180 */
    if (chipsOn) for (i = 0; i < 4; i++) {
      var j = (i + 1) % 4, legs = w.fam === "trap" && !fmode && (i === 1 || i === 3);
      if (!(Rl.supp[i] && (qState(w, Rl, 2) === "F" || legs || fmode))) continue;
      var c0 = P[i], c1 = P[j], mm = midP(c0, c1), ee = unitP(subP(c1, c0)), nn = [ee[1], -ee[0]]; if (dotP(nn, subP(mm, cen)) < 0) nn = mulP(nn, -1);
      var s1p = addP(lerpP(c0, c1, 0.14), mulP(nn, 14)), s2p = addP(lerpP(c0, c1, 0.86), mulP(nn, 14)), cp = addP(mm, mulP(nn, 38));
      el("path", { d: "M" + s1p[0].toFixed(1) + " " + s1p[1].toFixed(1) + " Q" + cp[0].toFixed(1) + " " + cp[1].toFixed(1) + " " + s2p[0].toFixed(1) + " " + s2p[1].toFixed(1), fill: "none", stroke: Q_LINK, "stroke-width": 5, "stroke-linecap": "round" }, g);
      var hid = qUnk("ang", i) || qUnk("ang", j), tx = full ? (qUnk("ang", i) ? "?" : qR(M.ang[i])) + "+" + (qUnk("ang", j) ? "?" : qR(M.ang[j])) + "=" + (hid ? "?" : qR(M.ang[i] + M.ang[j])) : (hid ? "?" : qR(M.ang[i] + M.ang[j])) + "°", cw = measure(tx, T.micro) + 34;
      var cc = addP(mm, mulP(nn, 34 + Math.abs(nn[0]) * cw / 2 + Math.abs(nn[1]) * 24));
      cc = [clampN(cc[0], 40 + cw / 2, bw - 40 - cw / 2), clampN(cc[1], 60, bh - 60)];
      chip(g, cc[0], cc[1], tx, { size: "micro", fill: "#fff", stroke: Q_LINK });
    }
    /* the sweep stops before the figure flattens, with the reason on screen at the ends */
    /* the panel */
    if (panel) qPanel(g, bw - 44 - pw, top, pw, bottom - top, w, Rl, sidesLine ? function (hx, hy) { sidesRow(hx, hy); } : null);
    /* controls */
    var cy = bottom - 104;
    if (key) {
      qKeypad(g, bw - 44 - kpW, top, w);
    }
    if (sl) var knobX = qSliderRow(g, fx0 + 20, cy, Math.min(W_ - 40, 820), w);
    if (fm) qFamRow(g, fx0 + Math.max(0, (W_ - 640) / 2), cy, 640, w);
    if (pr) {
      var wd = (bw - 88 - 28) / 3;
      ["tg1", "tg2", "tg3"].forEach(function (t, ix) {
        var on = w.set.indexOf(t) >= 0, bx = 44 + ix * (wd + 14), bb2 = bbtn(g, "tg:" + t, tr(t), bx, cy, wd, 104, null, function () { qToggle(t); }, { kind: on ? "selected" : "ghost", size: "micro", disabled: S.closed, dim: false });
        qBtnText(bb2, tr(t), bx, cy, wd, 104);
        if (on) { el("circle", { cx: bx + wd - 26, cy: cy + 26, r: 15, fill: C.good }, bb2); tickMark(bb2, bx + wd - 26, cy + 27, 14, "#fff"); }
      });
    }
    /* the handles go LAST so nothing drawn later can sit on top of them */
    if (id === "tapEq" || id === "tapSum") for (i = 0; i < 4; i++) {
      var hg = grp(g, { "data-drag": "v" + i }); el("circle", { cx: P[i][0], cy: P[i][1], r: 52, fill: "transparent" }, hg);
      if (w.sel === i) el("circle", { cx: P[i][0], cy: P[i][1], r: 30, fill: "none", stroke: C.purple, "stroke-width": 6 }, hg);
      else if (i > 0 && !S.closed) el("circle", { cx: P[i][0], cy: P[i][1], r: 30, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, hg);
    }
    if (sl) {
      var kg = grp(g, { "data-drag": "slider" }); el("circle", { cx: knobX, cy: cy + 44, r: 52, fill: "transparent" }, kg);
      el("circle", { cx: knobX, cy: cy + 44, r: 28, fill: C.purple, stroke: "#fff", "stroke-width": 5 }, kg);
    }
    /* (the "at this value only" cue is the dashed marks plus the amber row) */
  },
  pillKeys: { sPick: 0, sTap: 0, sSweep: 0, sType: 0, sFam: 0, sProp: 0, mRead: { v: 110 }, mIsA: 0, mEnd: 0, mFits: 0, mOnly: 0, mNone: 0, mFamNow: { f: tr("fPar") },
    rPred: { a: 70, b: 110 }, missPred: 0, ansPred: 0, rEq: { a: 70 }, missEq: { v: 110, a: 70 }, ansEq: { a: 70 }, rSum: { a: 70, b: 110 }, missSum: { a: 70, v: 70 }, ansSum: 0,
    rSide: 0, missSide: 0, ansSide: 0, rSweep: { n: 101 }, rGain: 0, missGain: 0, ansGain: 0, rSetA: { t: 62 }, missSetA: { v: 100, t: 62 }, ansSetA: { t: 62 },
    rND: { v: 118 }, missND: { v: 118, t: 62 }, ansND: { t: 62, v: 118 }, rPer: { v: 44 }, missPer: 0, ansPer: { a: 13, b: 9, v: 44 },
    rFam: { f: tr("fPar") }, missFam: { g: tr("fPar"), f: tr("fRect") }, ansFam: { f: tr("fRh") }, rSw90: 0, missSw90: { v: 100 }, rPos: 0, missPos: 0, ansPos: 0, rSame: 0, missSame: 0, ansSame: 0,
    rProp: 0, missProp: 0, missProp2: 0, ansProp: 0, rWeak: 0, missWeak: 0, ansWeak: 0, rTrap: 0, missTrap: 0, ansTrap: 0,
    hPr1: 0, hPr2: 0, hPr3: 0, hEq1: 0, hEq2: 0, hEq3: 0, hSu1: 0, hSu2: 0, hSu3: 0, hSi1: 0, hSi2: 0, hSi3: 0, hSw1: 0, hSw2: 0, hSw3: 0, hGa1: 0, hGa2: 0, hGa3: 0,
    hSt1: 0, hSt2: 0, hSt3: { t: 62 }, hNd1: 0, hNd2: 0, hNd3: { t: 62 }, hPe1: 0, hPe2: 0, hPe3: { a: 13, b: 9 }, hFa1: 0, hFa2: 0, hFa3: { f: tr("fRh") },
    hS91: 0, hS92: 0, hS93: 0, hPo1: 0, hPo2: 0, hSa1: 0, hSa2: 0, hSa3: 0, hPp1: 0, hPp2: 0, hPp3: 0, hWe1: 0, hWe2: 0, hWe3: 0, hTr1: 0, hTr2: 0, hTr3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "sides_and_angles_lab" });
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
