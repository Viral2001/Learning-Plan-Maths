// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch5_viral_newtools/class7_ch5_eight_angle_transversal_board.html ("Eight Angle Transversal Board", M3.S12.T12.C47.2D1; the HTML's own id was class7_ch5_eight_angle_transversal_board).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S12.T12.C47.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Eight Angle Transversal Board board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Eight Angle Transversal Board"></svg>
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
/* Eight Angle Transversal Board · M3.S12.T12.C47.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 5 Parallel and Intersecting Lines.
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
var TOOL_ID = "M3.S12.T12.C47.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Eight Angle Transversal Board
// KEY: eight_angle_transversal_board
// PICS: hero_eight

/* NCERT Ganita Prakash Grade 7 ch 5 (Parallel and Intersecting Lines): a transversal t across lines l and m makes eight angles.
   Angles 1-4 at l, 5-8 at m, numbered clockwise from the top left (1 and 5 share the top-left corner).
   Learning object: tap an angle -> its vertically opposite and corresponding partners light up; turn t and watch how many DIFFERENT
   measures there are (never above 4); switch l and m to parallel (2); make t perpendicular too (1). Every degree is computed. */
Object.assign(STR, {
  title: ["Eight Angle Transversal Board", "आठ कोणों वाला तिर्यक रेखा बोर्ड", "આઠ ખૂણાવાળું છેદિકા બોર્ડ"],
  blurb: ["Turn the line t. Tap an angle. Find its partners.", "रेखा t को घुमाओ। कोण दबाओ। उसके साथी ढूँढो।", "રેખા t ને ફેરવો. ખૂણો ટેપ કરો. તેના સાથી શોધો."],
  finishTitle: ["Eight angles of a transversal", "तिर्यक रेखा के आठ कोण", "છેદિકાના આઠ ખૂણા"],
  tExplore: ["Tap any 3 angles. Watch their partners.", "कोई 3 कोण दबाओ। उनके साथी देखो।", "કોઈ 3 ખૂણા ટેપ કરો. તેમના સાથી જુઓ."],
  tName: ["Tap the corresponding angle of angle {g}.", "कोण {g} का संगत कोण दबाओ।", "ખૂણા {g} નો અનુરૂપ ખૂણો ટેપ કરો."],
  tTurn: ["Turn t. The lines are not parallel. Watch the count.", "t को घुमाओ। रेखाएँ समानांतर नहीं हैं। गिनती देखो।", "t ને ફેરવો. રેખાઓ સમાંતર નથી. ગણતરી જુઓ."],
  tPar: ["Make l and m parallel. Watch the count.", "l और m को समानांतर करो। गिनती देखो।", "l અને m ને સમાંતર કરો. ગણતરી જુઓ."],
  tPerp: ["Make l and m parallel and t perpendicular.", "l और m को समानांतर और t को लंबवत करो।", "l અને m ને સમાંતર અને t ને લંબ કરો."],
  pC5: ["Lines not parallel: at most how many different measures?", "रेखाएँ समानांतर नहीं: अधिकतम कितने अलग माप?", "રેખાઓ સમાંતર નથી: વધુમાં વધુ કેટલાં જુદાં માપ?"],
  pC6: ["Lines parallel now: how many different measures?", "अब रेखाएँ समानांतर हैं: कितने अलग माप?", "હવે રેખાઓ સમાંતર છે: કેટલાં જુદાં માપ?"],
  pC7: ["Parallel lines and t at 90°: how many different measures?", "समानांतर रेखाएँ और t 90° पर: कितने अलग माप?", "સમાંતર રેખાઓ અને t 90° પર: કેટલાં જુદાં માપ?"],
  cTL: ["top left", "ऊपर-बाएँ", "ઉપર-ડાબે"], cTR: ["top right", "ऊपर-दाएँ", "ઉપર-જમણે"],
  cBR: ["bottom right", "नीचे-दाएँ", "નીચે-જમણે"], cBL: ["bottom left", "नीचे-बाएँ", "નીચે-ડાબે"],
  cnt: ["Different measures", "अलग माप", "જુદાં માપ"],
  swPar: ["Parallel", "समानांतर", "સમાંતર"], swOn: ["ON", "चालू", "ચાલુ"], swOff: ["OFF", "बंद", "બંધ"],
  roGiven: ["Given", "दिया हुआ", "આપેલો"], roYours: ["Your pick", "तुम्हारा चुना", "તમારો પસંદ"], roAns: ["Answer", "उत्तर", "જવાબ"],
  roTap: ["Tapped", "दबाया", "ટેપ કરેલો"], roOpp: ["Opposite", "शीर्षाभिमुख", "અભિકોણ"], roCorr: ["Corresponding", "संगत", "અનુરૂપ"],
  tapOne: ["Tap an angle", "कोई कोण दबाओ", "કોઈ ખૂણો ટેપ કરો"],
  sayExplore: ["Tap an angle at either crossing.", "किसी भी कटान पर कोण दबाओ।", "કોઈ પણ છેદનબિંદુ પર ખૂણો ટેપ કરો."],
  sayName: ["Find the same corner at the other crossing.", "दूसरे कटान पर वही कोना ढूँढो।", "બીજા છેદનબિંદુ પર એ જ ખૂણો શોધો."],
  sayTurn: ["Drag the dot or use the turn buttons.", "बिंदु खींचो या घुमाने वाले बटन दबाओ।", "બિંદુ ખેંચો અથવા ફેરવવાનાં બટન દબાવો."],
  saySwitch: ["Press the switch to make l and m parallel.", "l और m को समानांतर करने के लिए स्विच दबाओ।", "l અને m ને સમાંતર કરવા સ્વિચ દબાવો."],
  sayPerp: ["Switch on parallel, then turn t to 90°.", "समानांतर चालू करो, फिर t को 90° पर लाओ।", "સમાંતર ચાલુ કરો, પછી t ને 90° પર લાવો."],
  sayPick: ["Look at the counter. Pick an answer.", "गिनती देखो। उत्तर चुनो।", "ગણતરી જુઓ. જવાબ પસંદ કરો."],
  mTap: ["Angle {n}: opposite {o}, corresponding {c}.", "कोण {n}: शीर्षाभिमुख {o}, संगत {c}।", "ખૂણો {n}: અભિકોણ {o}, અનુરૂપ {c}."],
  mSel: ["You chose angle {n}. Press Check.", "तुमने कोण {n} चुना। जाँचें दबाओ।", "તમે ખૂણો {n} પસંદ કર્યો. તપાસો દબાવો."],
  mCount: ["Count now: {n} different measures.", "अब गिनती: {n} अलग माप।", "હવે ગણતરી: {n} જુદાં માપ."],
  mParOn: ["Parallel! Count now: {n}.", "समानांतर! अब गिनती: {n}।", "સમાંતર! હવે ગણતરી: {n}."],
  mParOff: ["Not parallel. Count now: {n}.", "समानांतर नहीं। अब गिनती: {n}।", "સમાંતર નથી. હવે ગણતરી: {n}."],
  mWrongSame: ["Angle {s} is at the same crossing.", "कोण {s} उसी कटान पर है।", "ખૂણો {s} એ જ છેદનબિંદુ પર છે."],
  mWrongC: ["Angle {s}: {c1}, not {c2}.", "कोण {s}: {c1}, न कि {c2}।", "ખૂણો {s}: {c1}, {c2} નહીં."],
  mFew: ["Tap {n} more angles first.", "पहले {n} और कोण दबाओ।", "પહેલાં {n} વધુ ખૂણા ટેપ કરો."],
  mBoth: ["Tap an angle at each crossing.", "हर कटान पर एक कोण दबाओ।", "દરેક છેદનબિંદુ પર એક ખૂણો ટેપ કરો."],
  mTurnMiss: ["Turn t more first. Watch the count.", "पहले t को और घुमाओ। गिनती देखो।", "પહેલાં t ને વધુ ફેરવો. ગણતરી જુઓ."],
  mNotPar: ["l and m are not parallel yet.", "l और m अभी समानांतर नहीं हैं।", "l અને m હજી સમાંતર નથી."],
  mNotPerp: ["Turn t until it is at 90°.", "t को तब तक घुमाओ जब तक 90° न हो।", "t ને 90° થાય ત્યાં સુધી ફેરવો."],
  rExplore: ["Not parallel, so corresponding differ.", "समानांतर नहीं, इसलिए संगत कोण अलग हैं।", "સમાંતર નથી, એટલે અનુરૂપ ખૂણા જુદા છે."],
  rExploreP: ["Parallel: corresponding angles are equal.", "समानांतर: संगत कोण बराबर हैं।", "સમાંતર: અનુરૂપ ખૂણા સરખા છે."],
  rName: ["Yes! Angle {a} is in the same corner.", "सही! कोण {a} उसी कोने में है।", "સાચું! ખૂણો {a} એ જ ખૂણામાં છે."],
  rTurn: ["The count never goes above 4.", "गिनती 4 से ऊपर नहीं जाती।", "ગણતરી 4 થી વધુ થતી નથી."],
  rPar: ["Parallel! Now the count is {n}.", "समानांतर! अब गिनती {n} है।", "સમાંતર! હવે ગણતરી {n} છે."],
  rPerp: ["Parallel and 90°: every angle is 90°.", "समानांतर और 90°: हर कोण 90° है।", "સમાંતર અને 90°: દરેક ખૂણો 90° છે."],
  rPick5: ["Right! Four pairs, so at most 4.", "सही! चार जोड़ियाँ, इसलिए अधिकतम 4।", "સાચું! ચાર જોડ, એટલે વધુમાં વધુ 4."],
  rPick6: ["Right! Now 2: corresponding are equal.", "सही! अब 2: संगत कोण बराबर हैं।", "સાચું! હવે 2: અનુરૂપ ખૂણા સરખા છે."],
  rPick7: ["Right! All eight are 90°, so just 1.", "सही! आठों 90° हैं, इसलिए सिर्फ़ 1।", "સાચું! આઠેય 90° છે, એટલે ફક્ત 1."],
  missPick: ["Same colour, same size. Count the colours.", "एक रंग, एक माप। रंग गिनो।", "એક રંગ, એક માપ. રંગ ગણો."],
  ansExplore: ["These are the partners of three angles.", "ये तीन कोणों के साथी हैं।", "આ ત્રણ ખૂણાના સાથી છે."],
  ansName: ["Angle {a}: {c}, other crossing.", "कोण {a}: {c}, दूसरा कटान।", "ખૂણો {a}: {c}, બીજું છેદનબિંદુ."],
  ansTurn: ["Turning t, the count stays 4 or less.", "t घुमाने पर गिनती 4 या कम रहती है।", "t ફેરવતાં ગણતરી 4 કે ઓછી રહે છે."],
  ansPar: ["Now l and m are parallel.", "अब l और m समानांतर हैं।", "હવે l અને m સમાંતર છે."],
  ansPerp: ["Parallel and t at 90° are set.", "समानांतर और t 90° पर लगा दिए।", "સમાંતર અને t 90° પર ગોઠવ્યાં."],
  ansPick5: ["At most 4: opposite angles are equal.", "अधिकतम 4: शीर्षाभिमुख कोण बराबर हैं।", "વધુમાં વધુ 4: અભિકોણ સરખા છે."],
  ansPick6: ["Parallel: corresponding equal, so 2.", "समानांतर: संगत कोण बराबर, इसलिए 2।", "સમાંતર: અનુરૂપ ખૂણા સરખા, એટલે 2."],
  ansPick7: ["Parallel and 90°: all are 90°, so 1.", "समानांतर और 90°: सब 90° हैं, इसलिए 1।", "સમાંતર અને 90°: બધા 90° છે, એટલે 1."],
  hE1: ["Tap any angle at the top crossing.", "ऊपर वाले कटान पर कोई कोण दबाओ।", "ઉપરના છેદનબિંદુ પર કોઈ ખૂણો ટેપ કરો."],
  hE2: ["Now tap one at the lower crossing.", "अब नीचे वाले कटान पर एक कोण दबाओ।", "હવે નીચેના છેદનબિંદુ પર એક ખૂણો ટેપ કરો."],
  hE3: ["Each angle gets two coloured partners.", "हर कोण के दो रंगीन साथी होते हैं।", "દરેક ખૂણાના બે રંગીન સાથી હોય છે."],
  hN1: ["Which crossing and corner is angle {g}?", "कोण {g} किस कटान और कोने में है?", "ખૂણો {g} કયા છેદનબિંદુ અને ખૂણામાં છે?"],
  hN2: ["Same corner, but at the other crossing.", "वही कोना, पर दूसरे कटान पर।", "એ જ ખૂણો, પણ બીજા છેદનબિંદુ પર."],
  hN3: ["Other crossing, same corner: {c}.", "दूसरा कटान, वही कोना: {c}।", "બીજું છેદનબિંદુ, એ જ ખૂણો: {c}."],
  hT1: ["Drag the dot on t to turn it.", "t पर बिंदु खींचकर घुमाओ।", "t પરનું બિંદુ ખેંચીને ફેરવો."],
  hT2: ["Watch the number in the counter.", "गिनती का अंक देखो।", "ગણતરીનો અંક જુઓ."],
  hT3: ["Try many turns. Does it pass 4?", "कई बार घुमाओ। क्या 4 से ऊपर जाता है?", "ઘણી વાર ફેરવો. શું 4 થી ઉપર જાય છે?"],
  hP1: ["Find the Parallel switch on the right.", "दाईं ओर समानांतर का स्विच ढूँढो।", "જમણી બાજુ સમાંતરનું સ્વિચ શોધો."],
  hP2: ["Press it. Then read the counter.", "उसे दबाओ। फिर गिनती पढ़ो।", "તેને દબાવો. પછી ગણતરી વાંચો."],
  hP3: ["Corresponding angles now match: 2 sizes.", "संगत कोण अब मेल खाते हैं: 2 माप।", "અનુરૂપ ખૂણા હવે મળે છે: 2 માપ."],
  hQ1: ["First switch the lines to parallel.", "पहले रेखाओं को समानांतर करो।", "પહેલાં રેખાઓને સમાંતર કરો."],
  hQ2: ["Then turn t until it stops at 90°.", "फिर t को 90° पर रुकने तक घुमाओ।", "પછી t ને 90° પર અટકે ત્યાં સુધી ફેરવો."],
  hQ3: ["A little square marks the right angle.", "छोटा वर्ग समकोण दिखाता है।", "નાનો ચોરસ કાટખૂણો બતાવે છે."],
  hK1: ["Look at the counter on the board.", "बोर्ड पर गिनती देखो।", "બોર્ડ પરની ગણતરી જુઓ."],
  hK2: ["Opposite angles are always equal.", "शीर्षाभिमुख कोण हमेशा बराबर होते हैं।", "અભિકોણ હંમેશા સરખા હોય છે."],
  hK35: ["Four opposite pairs: at most 4 sizes.", "चार शीर्षाभिमुख जोड़ियाँ: अधिकतम 4 माप।", "ચાર અભિકોણ જોડ: વધુમાં વધુ 4 માપ."],
  hK36: ["Parallel: corresponding angles equal too.", "समानांतर: संगत कोण भी बराबर होते हैं।", "સમાંતર: અનુરૂપ ખૂણા પણ સરખા હોય છે."],
  hK37: ["At 90° every angle is a right angle.", "90° पर हर कोण समकोण होता है।", "90° પર દરેક ખૂણો કાટખૂણો હોય છે."],
  wN1: ["Corresponding angles: same corner, other crossing.", "संगत कोण: वही कोना, दूसरा कटान।", "અનુરૂપ ખૂણા: એ જ ખૂણો, બીજું છેદનબિંદુ."],
  wN2: ["Angle {g} is {c} at its crossing.", "कोण {g} अपने कटान पर {c} है।", "ખૂણો {g} પોતાના છેદનબિંદુ પર {c} છે."],
  wN3: ["So its corresponding angle is angle {a}.", "इसलिए इसका संगत कोण, कोण {a} है।", "એટલે તેનો અનુરૂપ ખૂણો, ખૂણો {a} છે."],
  wE1: ["Each angle has one vertically opposite partner.", "हर कोण का एक शीर्षाभिमुख साथी होता है।", "દરેક ખૂણાનો એક અભિકોણ સાથી હોય છે."],
  wE2: ["And one corresponding partner at the other crossing.", "और दूसरे कटान पर एक संगत साथी।", "અને બીજા છેદનબિંદુ પર એક અનુરૂપ સાથી."],
  wC1: ["Four pairs of opposite angles are always equal.", "शीर्षाभिमुख कोणों की चार जोड़ियाँ हमेशा बराबर।", "અભિકોણની ચાર જોડ હંમેશા સરખી."],
  wC5: ["So there are at most 4 different measures.", "इसलिए अधिकतम 4 अलग माप होते हैं।", "એટલે વધુમાં વધુ 4 જુદાં માપ હોય છે."],
  wC6: ["Parallel: corresponding angles are equal too, so 2.", "समानांतर: संगत कोण भी बराबर, इसलिए 2।", "સમાંતર: અનુરૂપ ખૂણા પણ સરખા, એટલે 2."],
  wC7: ["Parallel and 90°: all eight angles are 90°, so 1.", "समानांतर और 90°: आठों कोण 90° हैं, इसलिए 1।", "સમાંતર અને 90°: આઠેય ખૂણા 90° છે, એટલે 1."]
});

var BETA0 = 12, PW = 440, A_MIN = 40, A_MAX = 140, GT = { lab: [] };
var CORNKEYS = ["cTL", "cTR", "cBR", "cBL"];
var RR = [
  { n: 0, steps: ["explore", "name"], given: 1, ans: 5, alpha: 62 },
  { n: 0, steps: ["name"], given: 4, ans: 8, alpha: 112 },
  { n: 0, steps: ["name"], given: 7, ans: 3, alpha: 58 },
  { n: 0, steps: ["name"], given: 6, ans: 2, alpha: 124 },
  { n: 5, steps: ["turn", "pick"], alpha: 70, lockOff: true, ans: 4, opts: [2, 4, 8] },
  { n: 6, steps: ["par", "pick"], alpha: 64, noPerp: true, ans: 2, opts: [1, 2, 4] },
  { n: 7, steps: ["perp", "pick"], alpha: 118, ans: 1, opts: [1, 2, 4] }
];
function cornerOf(n) { return CORNKEYS[(n - 1) % 4]; }
function opp(n) { var c = n > 4 ? 4 : 0; return c + ((n - 1) % 4 + 2) % 4 + 1; }
function corr(n) { return n > 4 ? n - 4 : n + 4; }
function betaT(w) { return w.par ? 0 : BETA0; }
function betaNow(w) {
  var tg = betaT(w); if (!w.bt) return tg; var t = (now() - w.bt) / 280; if (t >= 1) return tg;
  return w.bfrom + (tg - w.bfrom) * ease(t);
}
function setPar(w, on) { on = !!on; if (!!w.par === on) return; w.bfrom = betaNow(w); w.par = on; w.bt = now(); tween(300); }
function parNow(w, on) { w.par = !!on; w.bt = 0; }   /* the final state with no animation (reveal and the check scripts) */
function mAt(al, be, n) {   /* the measure of angle n in whole degrees; the two angles of a pair always add to 180 */
  var th = Math.round(al - (n > 4 ? be : 0)), k = (n - 1) % 4; return k === 0 || k === 2 ? th : 180 - th;
}
function vals(w, be) { var o = [], n; for (n = 1; n <= 8; n++) o.push(mAt(w.alpha, be, n)); return o; }
function countOf(w, be) { var s = {}, c = 0; vals(w, be).forEach(function (v) { if (!s[v]) { s[v] = 1; c++; } }); return c; }
function setAlpha(w, a, from) {
  a = clampN(Math.round(a), A_MIN, A_MAX);
  if (w.noPerp) { if (Math.abs(a - 90) < 8) a = a > from ? 98 : 82; }
  else if (Math.abs(a - 90) <= 3) a = 90;
  w.turned += Math.abs(a - w.alpha); w.alpha = a;
}
function turnBy(d) { var w = S.w; if (S.closed) return; setAlpha(w, w.alpha + d, w.alpha); sfx.tick(); say(tr("mCount", { n: countOf(w, betaT(w)) })); }
function togglePar() {
  var w = S.w; if (S.closed || roundOf().lockOff) return; setPar(w, !w.par); sfx.fold();
  say(tr(w.par ? "mParOn" : "mParOff", { n: countOf(w, betaT(w)) }));
}

/* ---- geometry: l is horizontal, m is tilted by BETA0 (0 when parallel) about the centre, t turns about the centre ---- */
function geom(w, bw, bh, pick) {
  var G = {}, fx0 = 44, fx1 = pick ? bw - 44 : bw - 44 - PW - 20, fy0 = 44, fy1 = bh - 44 - (pick ? 100 : 0), H = fy1 - fy0;
  G.fx0 = fx0; G.fx1 = fx1; G.fy0 = fy0; G.fy1 = fy1;
  G.cx = (fx0 + fx1) / 2; G.ly = fy0 + H * 0.30; G.my = fy0 + H * 0.76; G.cy = (G.ly + G.my) / 2; G.L = Math.min(360, (fx1 - fx0) / 2 - 20);
  G.al = w.alpha; G.be = betaNow(w); G.R = clampN((G.my - G.ly) * 0.42, 56, 84);
  var d = [Math.cos(G.al * D2R), Math.sin(G.al * D2R)], e = [Math.cos(G.be * D2R), Math.sin(G.be * D2R)], C = [G.cx, G.cy], M0 = [G.cx, G.my];
  G.C = C; G.d = d;
  var s1 = (G.ly - G.cy) / d[1], cr = function (a, b) { return a[0] * b[1] - a[1] * b[0]; }, s2 = cr(subP(M0, C), e) / cr(d, e);
  G.P = [[C[0] + s1 * d[0], G.ly], [C[0] + s2 * d[0], C[1] + s2 * d[1]]];
  G.tTop = (fy0 + 30 - G.cy) / d[1]; G.tBot = (fy1 - 8 - G.cy) / d[1];
  return G;
}
function sec(G, n) {   /* the sector of angle n: a0 -> a1 clockwise on screen */
  var c = n > 4 ? 1 : 0, k = (n - 1) % 4, b = c ? G.be : 0, al = G.al, a0, a1;
  if (k === 0) { a0 = b + 180; a1 = al + 180; } else if (k === 1) { a0 = al + 180; a1 = b + 360; } else if (k === 2) { a0 = b; a1 = al; } else { a0 = al; a1 = b + 180; }
  return { P: G.P[c], a0: a0, a1: a1, phi: a1 - a0, c: c, k: k, b: b };
}
function labelPos(G, n) { var s = sec(G, n), mid = (s.a0 + s.a1) / 2, rl = clampN(28 / Math.sin(Math.max(15, s.phi / 2) * D2R), 52, G.R - 12); return polar(s.P, rl, mid); }
function sectorD(P, R, a0, a1) { var p0 = polar(P, R, a0), p1 = polar(P, R, a1); return "M" + P[0].toFixed(1) + " " + P[1].toFixed(1) + " L" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + R + " " + R + " 0 0 1 " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " Z"; }
function hitAngle(x, y) {
  var G = GT; if (!G.P) return 0; var q = [x, y], c = dist(q, G.P[0]) <= dist(q, G.P[1]) ? 0 : 1, P = G.P[c];
  if (dist(q, P) > 150) return 0;
  var b = c ? G.be : 0, d = nrm360(angOf(P, q) - b), th = G.al - b, k = d < th ? 2 : d < 180 ? 3 : d < 180 + th ? 0 : 1;
  return c * 4 + k + 1;
}
var ROLEC = { sel: C.accent, opp: C.coral, corr: C.good, pick: C.warm };
var GROUPC = [C.accent, C.coral, C.good, C.warm];
function hlMap(w, r, id) {
  var h = {};
  if (id === "name") {
    h[r.given] = "sel";
    if (w.sel && w.sel !== r.given) h[w.sel] = "pick";
    if (w.lit) h[r.ans] = "sel";
    if (w.show === "ans" || (S.closed && w.sel === r.ans)) h[r.ans] = "corr";
  } else if (w.sel) { h[w.sel] = "sel"; h[opp(w.sel)] = "opp"; h[corr(w.sel)] = "corr"; }
  return h;
}
function armsOf(g, G, n, col) {
  var s = sec(G, n); [s.a0, s.a1].forEach(function (a) { var q = polar(s.P, G.R + 36, a); gline(g, s.P, q, col, 9).setAttribute("opacity", 0.9); });
}
function counterBox(g, x, y, w, h, n) {
  el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, tr("cnt"), x + 22, y + h / 2 + 11, { size: "label", fill: C.ink, maxw: w - 120, sizes: ["label", "micro"] });
  txt(g, String(n), x + w - 24, y + h / 2 + 20, { size: "xl", anchor: "end", fill: C.accent });
}
function rowsOf(w, r, id, be) {
  var o = [], m = function (n) { return mAt(w.alpha, be, n) + "°"; };
  if (id === "name") {
    o.push({ ro: "roGiven", n: r.given, col: C.accent });
    if (w.sel && w.sel !== r.given && !(w.sel === r.ans)) o.push({ ro: "roYours", n: w.sel, col: C.warm });
    if (w.sel === r.ans || w.show === "ans") o.push({ ro: "roAns", n: r.ans, col: C.good });
  } else if (w.sel) {
    o.push({ ro: "roTap", n: w.sel, col: C.accent }, { ro: "roOpp", n: opp(w.sel), col: C.coral }, { ro: "roCorr", n: corr(w.sel), col: C.good });
  } else return [{ text: tr("tapOne") }];
  o.forEach(function (x) { x.d = x.n + ": " + m(x.n); });
  return o;
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { alpha: r.alpha, par: false, bfrom: BETA0, bt: 0, sel: 0, taps: [], turned: 0, show: null, lit: false, cols: false, drag: false, noPerp: !!r.noPerp }; },
  task: function (r, id) {
    if (id === "explore") return tr("tExplore");
    if (id === "name") return tr("tName", { g: r.given });
    if (id === "turn") return tr("tTurn");
    if (id === "par") return tr("tPar");
    if (id === "perp") return tr("tPerp");
    return tr("pC" + r.n);
  },
  say: function (r, id) { return id === "explore" ? tr("sayExplore") : id === "name" ? tr("sayName") : id === "turn" ? tr("sayTurn") : id === "par" ? tr("saySwitch") : id === "perp" ? tr("sayPerp") : tr("sayPick"); },
  ready: function (r, id, w) { return id === "explore" ? w.taps.length > 0 : id === "name" ? w.sel > 0 : id === "turn" ? w.turned > 0 : true; },
  judge: function (r, id, w) {
    if (id === "explore") {
      if (w.taps.length < 3) return { kind: "few", n: 3 - w.taps.length };
      return w.taps.some(function (n) { return n <= 4; }) && w.taps.some(function (n) { return n > 4; }) ? null : { kind: "both" };
    }
    if (id === "name") return w.sel === r.ans ? null : { sel: w.sel };
    if (id === "turn") return w.turned >= 25 ? null : { kind: "turn" };
    if (id === "par") return w.par ? null : { kind: "par" };
    if (id === "perp") return !w.par ? { kind: "par" } : w.alpha === 90 ? null : { kind: "perp" };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "explore") { w.taps = [1, 3, 5, 7]; w.sel = 3; }
    if (id === "name") { w.sel = r.ans; w.show = "ans"; w.lit = true; }
    if (id === "turn") w.turned = Math.max(w.turned, 30);
    if (id === "par") parNow(w, true);
    if (id === "perp") { parNow(w, true); w.alpha = 90; }
  },
  pick: function (r) { return { opts: r.opts.map(String), ans: String(r.ans) }; },
  truth: function (r) { return r.given ? String(r.ans) : String(r.ans); },
  msg: function (r, id, kind, j) {
    var w = S.w;
    if (id === "pick") { w.cols = true; return kind === "right" ? tr("rPick" + r.n) : kind === "ans" ? tr("ansPick" + r.n) : tr("missPick"); }
    if (id === "explore") {
      if (kind === "right") return tr(w.par ? "rExploreP" : "rExplore");
      if (kind === "ans") return tr("ansExplore");
      return j.kind === "few" ? tr("mFew", { n: j.n }) : tr("mBoth");
    }
    if (id === "name") {
      if (kind === "right") return tr("rName", { a: r.ans });
      if (kind === "ans") return tr("ansName", { a: r.ans, c: tr(cornerOf(r.ans)) });
      w.show = "arms";
      if ((j.sel > 4) === (r.given > 4)) return tr("mWrongSame", { s: j.sel });
      return tr("mWrongC", { s: j.sel, c1: tr(cornerOf(j.sel)), c2: tr(cornerOf(r.given)) });
    }
    if (id === "turn") return kind === "right" ? tr("rTurn") : kind === "ans" ? tr("ansTurn") : tr("mTurnMiss");
    if (id === "par") return kind === "right" ? tr("rPar", { n: countOf(w, betaT(w)) }) : kind === "ans" ? tr("ansPar") : tr("mNotPar");
    return kind === "right" ? tr("rPerp") : kind === "ans" ? tr("ansPerp") : (j && j.kind === "par" ? tr("mNotPar") : tr("mNotPerp"));
  },
  hints: function (r, id) {
    var c = r.given ? tr(cornerOf(r.given)) : "";
    if (id === "explore") return [tr("hE1"), tr("hE2"), tr("hE3")];
    if (id === "name") return [tr("hN1", { g: r.given }), tr("hN2"), tr("hN3", { c: tr(cornerOf(r.ans)) })];
    if (id === "turn") return [tr("hT1"), tr("hT2"), tr("hT3")];
    if (id === "par") return [tr("hP1"), tr("hP2"), tr("hP3")];
    if (id === "perp") return [tr("hQ1"), tr("hQ2"), tr("hQ3")];
    return [tr("hK1"), tr("hK2"), tr("hK3" + r.n)];
  },
  onHint: function (r, id, w, rung) { if (id === "name" && rung >= 2) w.lit = true; },
  working: function (r) {
    if (r.given) return r.steps[0] === "explore" ? [tr("wE1"), tr("wE2"), tr("wN1")] : [tr("wN1"), tr("wN2", { g: r.given, c: tr(cornerOf(r.given)) }), tr("wN3", { a: r.ans })];
    return [tr("wC1"), tr("wC" + r.n)];
  },
  snap: function (r, w, id) { return { alpha: w.alpha, transversalAngle: w.alpha, lineLAngle: 0, lineMAngle: betaT(w), parallelSwitch: !!w.par, selectedAngle: w.sel, differentMeasures: countOf(w, betaT(w)), cardIndex: S.i }; },
  solve: function (r, id, w) {
    if (id === "explore") { w.taps = [1, 3, 5, 7]; w.sel = 3; }
    if (id === "name") { w.sel = r.ans; w.show = null; }
    if (id === "turn") w.turned = Math.max(w.turned, 40);
    if (id === "par") parNow(w, true);
    if (id === "perp") { parNow(w, true); w.alpha = 90; }
  },
  wrong: function (r, id, w) {
    if (id === "explore") w.taps = [1];
    if (id === "name") w.sel = corr(opp(r.given));
    if (id === "turn") w.turned = 0;
    if (id === "par") parNow(w, false);
    if (id === "perp") { parNow(w, true); w.alpha = 70; }
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId();
    if (name === "t") {
      if (kind === "down") w.drag = true;
      else if (kind === "move" && w.drag) {
        var v = [x - GT.C[0], y - GT.C[1]]; if (v[1] < 0) v = [-v[0], -v[1]];
        setAlpha(w, Math.atan2(v[1], v[0]) / D2R, w.alpha);
      } else if (kind === "up" || kind === "cancel") {
        if (w.drag && moved) { say(tr("mCount", { n: countOf(w, betaT(w)) })); sfx.tick(); }
        w.drag = false;
      }
      return;
    }
    if (kind === "up" && !moved && name === "") {
      var n = hitAngle(x, y); if (!n) return;
      w.sel = n; w.show = null; sfx.pop();
      if (id === "name") say(tr("mSel", { n: n }));
      else { if (w.taps.indexOf(n) < 0) w.taps.push(n); say(tr("mTap", { n: n, o: opp(n), c: corr(n) })); }
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pick = id === "pick", G = geom(w, bw, bh, pick), hl = hlMap(w, r, id), n, k;
    GT = G; GT.lab = [];
    var gv = vals(w, G.be), groups = {}, ds = [];
    gv.forEach(function (v) { if (ds.indexOf(v) < 0) ds.push(v); }); ds.sort(function (a, b) { return a - b; });
    /* lines l, m and the transversal t */
    var lc = "#2B2F3A", L = G.L, e = [Math.cos(G.be * D2R), Math.sin(G.be * D2R)];
    gline(g, [G.cx - L, G.ly], [G.cx + L, G.ly], lc, 6);
    gline(g, [G.cx - L * e[0], G.my - L * e[1]], [G.cx + L * e[0], G.my + L * e[1]], lc, 6);
    var tT = addP(G.C, mulP(G.d, G.tTop)), tB = addP(G.C, mulP(G.d, G.tBot));
    gline(g, tT, tB, C.purple, 6);
    if (G.be < 0.5) [[G.cx, G.ly, 0], [G.cx, G.my, 0]].forEach(function (p) {   /* parallel arrows */
      [L - 70, L - 46].forEach(function (s) { el("path", { d: "M" + (p[0] + s - 8) + " " + (p[1] - 13) + " L" + (p[0] + s + 4) + " " + p[1] + " L" + (p[0] + s - 8) + " " + (p[1] + 13), fill: "none", stroke: lc, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); });
    });
    /* the eight sectors */
    for (n = 1; n <= 8; n++) {
      var s = sec(G, n), col = null, op = 0.5;
      if (w.cols) col = GROUPC[ds.indexOf(gv[n - 1]) % 4]; else if (hl[n]) col = ROLEC[hl[n]];
      if (col) el("path", { d: sectorD(s.P, G.R, s.a0, s.a1), fill: col, "fill-opacity": op, stroke: "none" }, g);
    }
    for (n = 1; n <= 8; n++) { var s2 = sec(G, n); el("path", { d: arcXY(s2.P, G.R, s2.a0, s2.a1), fill: "none", stroke: hl[n] || w.cols ? "#5B6475" : "#8A94A6", "stroke-width": hl[n] ? 5 : 3 }, g); }
    if (w.show === "arms" || w.show === "ans") Object.keys(hl).forEach(function (m) { armsOf(g, G, +m, ROLEC[hl[m]]); });
    /* right angles */
    [0, 1].forEach(function (c) {
      if (mAt(w.alpha, G.be, c * 4 + 1) === 90) for (k = 1; k <= 4; k++) { var sr = sec(G, c * 4 + k); rightAngleMark(g, sr.P, polar(sr.P, 30, sr.a0), polar(sr.P, 30, sr.a1), 22, C.goodDark); }
    });
    /* the number chips */
    for (n = 1; n <= 8; n++) {
      var p = labelPos(G, n), rc = w.cols ? GROUPC[ds.indexOf(gv[n - 1]) % 4] : hl[n] ? ROLEC[hl[n]] : null;
      GT.lab[n] = p;
      el("circle", { cx: p[0], cy: p[1], r: 21, fill: "#fff", "fill-opacity": 0.94, stroke: rc || C.hair, "stroke-width": rc ? 5 : 3 }, g);
      txt(g, String(n), p[0], p[1] + 11, { size: "label", anchor: "middle", fill: rc ? C.ink : C.inkSoft });
    }
    /* line names */
    var hl2 = function (s, x, y, anc) { var t = txt(g, s, x, y, { size: "label", anchor: anc || "end", fill: C.ink }); t.setAttribute("stroke", C.cloth); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); };
    hl2("l", G.cx - L - 16, G.ly - 14); hl2("m", G.cx - L * e[0] - 16, G.my - L * e[1] - 14); hl2("t", tT[0] + 44, tT[1] + 11, "start");
    /* the panel (action steps) or the counter box (question steps) */
    var x0 = bw - 44 - PW, cnt = countOf(w, G.be);
    if (!pick) {
      counterBox(g, x0, 44, PW, 80, cnt);
      var sw = bbtn(g, "sw", "Parallel switch", x0, 132, PW, 104, null, togglePar, { kind: w.par ? "selected" : "ghost", disabled: !!r.lockOff || S.closed }), tx = x0 + PW - 24 - 92, ink = w.par ? C.accentDark : C.accent;
      txt(sw, tr("swPar") + ": " + tr(w.par ? "swOn" : "swOff"), x0 + 26, 132 + 52 + 11, { size: "prompt", fill: ink, maxw: PW - 150, sizes: ["prompt", "label", "micro"] });
      el("rect", { x: tx, y: 132 + 52 - 23, width: 92, height: 46, rx: 23, fill: w.par ? C.good : "#C9D1DE" }, sw);
      el("circle", { cx: w.par ? tx + 92 - 23 : tx + 23, cy: 132 + 52, r: 19, fill: "#fff" }, sw);
      var hw = (PW - 12) / 2, off = S.closed;
      mkIconBtn(g, "ccw", "turn t anticlockwise", x0, 244, hw, 104, function (gg, cx, cy, c2) { turnIcon(gg, cx, cy, c2, false, 1.2); }, "5°", function () { turnBy(-5); }, { kind: "ghost", size: "prompt", disabled: off || w.alpha <= A_MIN });
      mkIconBtn(g, "cw", "turn t clockwise", x0 + hw + 12, 244, hw, 104, function (gg, cx, cy, c2) { turnIcon(gg, cx, cy, c2, true, 1.2); }, "5°", function () { turnBy(5); }, { kind: "ghost", size: "prompt", disabled: off || w.alpha >= A_MAX });
      var rows = rowsOf(w, r, id, G.be), ry = 356, rh = Math.min(40, (bh - 30 - ry) / 3);
      rows.forEach(function (x, i) {
        var yy = ry + i * rh;
        if (x.text) { txt(g, x.text, x0 + 18, yy + 30, { size: "micro", weight: REG, fill: C.inkSoft, maxw: PW - 24 }); return; }
        el("circle", { cx: x0 + 18, cy: yy + 20, r: 11, fill: x.col }, g);
        var dw = measure(x.d, T.micro) + 8;
        txt(g, tr(x.ro), x0 + 44, yy + 31, { size: "micro", weight: REG, fill: C.ink, maxw: PW - 44 - dw - 24 });
        txt(g, x.d, x0 + PW - 12, yy + 31, { size: "micro", anchor: "end", fill: x.col === C.warm ? C.warmDark : x.col });
      });
    } else counterBox(g, 44, bh - 30 - 84, PW, 84, cnt);
    /* the grab handle for t goes LAST so nothing drawn later can sit on top of it */
    var hd = grp(g, { "data-drag": "t" }); el("circle", { cx: tT[0], cy: tT[1], r: 44, fill: "transparent" }, hd);
    el("circle", { cx: tT[0], cy: tT[1], r: 27, fill: "#fff", stroke: C.purple, "stroke-width": 5 }, hd);
    turnIcon(hd, tT[0], tT[1], C.purple, true, 0.9);
  },
  geo: function () { return { lab: GT.lab, hnd: addP(GT.C, mulP(GT.d, GT.tTop)), C: GT.C, alpha: S.w.alpha, par: S.w.par, sel: S.w.sel, count: countOf(S.w, betaT(S.w)) }; },
  pillKeys: { sayExplore: 0, sayName: 0, sayTurn: 0, saySwitch: 0, sayPerp: 0, sayPick: 0, mTap: { n: 6, o: 8, c: 2 }, mSel: { n: 6 }, mCount: { n: 4 }, mParOn: { n: 2 }, mParOff: { n: 4 }, mWrongSame: { s: 3 }, mWrongC: { s: 7, c1: "cBR", c2: "cTL" }, mFew: { n: 3 }, mBoth: 0, mTurnMiss: 0, mNotPar: 0, mNotPerp: 0, rExplore: 0, rExploreP: 0, rName: { a: 8 }, rTurn: 0, rPar: { n: 2 }, rPerp: 0, rPick5: 0, rPick6: 0, rPick7: 0, missPick: 0, ansExplore: 0, ansName: { a: 8, c: "cBL" }, ansTurn: 0, ansPar: 0, ansPerp: 0, ansPick5: 0, ansPick6: 0, ansPick7: 0, hE1: 0, hE2: 0, hE3: 0, hN1: { g: 4 }, hN2: 0, hN3: { c: "cBL" }, hT1: 0, hT2: 0, hT3: 0, hP1: 0, hP2: 0, hP3: 0, hQ1: 0, hQ2: 0, hQ3: 0, hK1: 0, hK2: 0, hK35: 0, hK36: 0, hK37: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "eight_angle_transversal_board" });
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
