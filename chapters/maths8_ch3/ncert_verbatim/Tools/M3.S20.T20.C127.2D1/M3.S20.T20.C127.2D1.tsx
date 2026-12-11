// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch7_viral_newtools/class8_ch3_base_60_place_board.html ("Base 60 Place Board", M3.S20.T20.C127.2D1; the HTML's own id was class8_ch3_base_60_place_board).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S20.T20.C127.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Base 60 Place Board board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Base 60 Place Board"></svg>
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
/* Base 60 Place Board · M3.S20.T20.C127.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 3 A Story of Numbers.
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
var TOOL_ID = "M3.S20.T20.C127.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Base 60 Place Board
// KEY: base_60_place_board
// PICS: hero_base60

/* NCERT Ganita Prakash Grade 8 ch 3 "A Story of Numbers" - Place Value: the Mesopotamian system (slot M3.S20.T20.C127.2D1).
   Learning object: three place columns (3600s | 60s | 1s) with the landmark symbols hidden; only POSITION tells the landmark.
   The child predicts how many of the biggest landmark fit, types a count (1-59) in each column (an empty place stays BLANK),
   trades 60 in a column for 1 on its left, and reads the places left to right with a bar between them.
   Wedge marks (tens = left-pointing wedge, ones = down wedge) are drawn in code from each count. */
Object.assign(STR, {
  title: ["Base 60 Place Board", "आधार 60 स्थान-पट", "આધાર 60 સ્થાન-પટ"],
  blurb: ["Build numbers in base 60. The place tells the landmark.", "आधार 60 में संख्याएँ बनाओ। स्थान से पड़ाव पता चलता है।", "આધાર 60 માં સંખ્યાઓ બનાવો. સ્થાન પરથી પડાવ ખબર પડે."],
  finishTitle: ["Numbers written in base 60", "आधार 60 में लिखी संख्याएँ", "આધાર 60 માં લખેલી સંખ્યાઓ"],
  cT0: ["3600s", "3600 वाले", "3600 વાળા"], cT1: ["60s", "60 वाले", "60 વાળા"], cT2: ["1s", "1 वाले", "1 વાળા"],
  trade: ["Trade", "बदलो", "બદલો"], cardL: ["Card", "कार्ड", "કાર્ડ"], keep: ["Keep the total {t}", "कुल {t} ही रखो", "કુલ {t} જ રાખો"],
  tot: ["Total: {e}", "कुल: {e}", "કુલ: {e}"], before: ["Before: {s} = {t}", "पहले: {s} = {t}", "પહેલાં: {s} = {t}"],
  closedL: ["Close the blank: {s} reads only {v}.", "खाली जगह बंद करो: {s} सिर्फ़ {v} पढ़ा जाता है।", "ખાલી જગ્યા બંધ કરો: {s} ફક્ત {v} વંચાય છે."],
  tooBig: ["60 or more: Trade it.", "60 या ज़्यादा: ‘बदलो’।", "60 કે વધુ: ‘બદલો’."],
  tPred: ["How many {u}s fit in {n}?", "{n} में कितने {u} समा सकते हैं?", "{n} માં કેટલા {u} સમાય?"],
  tBuild: ["Show {n} on the board.", "बोर्ड पर {n} दिखाओ।", "બોર્ડ પર {n} બતાવો."],
  tEmpty: ["Which place stays empty?", "कौन-सा स्थान खाली रहता है?", "કયું સ્થાન ખાલી રહે છે?"],
  tRegroup: ["Regroup {s} so that no count is 60 or more.", "{s} को बदलो ताकि कोई गिनती 60 या ज़्यादा न रहे।", "{s} ને બદલો જેથી કોઈ ગણતરી 60 કે વધુ ન રહે."],
  tSame: ["What happens to the total?", "कुल का क्या होता है?", "કુલનું શું થાય છે?"],
  oSame: ["It stays {t}", "यह {t} ही रहता है", "તે {t} જ રહે છે"], oBigger: ["It gets bigger", "यह बढ़ जाता है", "તે વધી જાય છે"], oSmaller: ["It gets smaller", "यह घट जाता है", "તે ઘટી જાય છે"],
  sayPred: ["Think first. Then pick an answer.", "पहले सोचो। फिर उत्तर चुनो।", "પહેલાં વિચારો. પછી જવાબ પસંદ કરો."],
  sayBuild: ["Tap a box. Type its count on the keys.", "एक खाना चुनो। कुंजियों से गिनती लिखो।", "એક ખાનું ટેપ કરો. કીથી સંખ્યા લખો."],
  sayRegroup: ["Press Trade on a count of 60 or more.", "60 या ज़्यादा वाली गिनती पर ‘बदलो’ दबाओ।", "60 કે વધુ ગણતરી પર ‘બદલો’ દબાવો."],
  sayEmpty: ["Look at the board. Which place is empty?", "बोर्ड देखो। कौन-सा स्थान खाली है?", "બોર્ડ જુઓ. કયું સ્થાન ખાલી છે?"],
  sayTotal: ["Look at the totals. Pick an answer.", "कुल देखो। उत्तर चुनो।", "કુલ જુઓ. જવાબ પસંદ કરો."],
  mTapBox: ["Tap a box first.", "पहले एक खाना दबाओ।", "પહેલાં એક ખાનું ટેપ કરો."],
  mZero: ["Leave an empty place blank. No 0.", "खाली स्थान खाली छोड़ो। 0 नहीं।", "ખાલી સ્થાન ખાલી રાખો. 0 નહીં."],
  mBig: ["{v} is 60 or more. Press Trade.", "{v} है 60 या ज़्यादा। ‘बदलो’ दबाओ।", "{v} 60 કે વધુ છે. ‘બદલો’ દબાવો."],
  mTrade: ["60 became 1 in the place on the left.", "60 बाईं ओर के स्थान में 1 बन गया।", "60 ડાબી બાજુના સ્થાનમાં 1 બન્યું."],
  rPred: ["Yes: {a} fit, {m} left over.", "हाँ: {a} समाते हैं, {m} बचा।", "હા: {a} સમાય, {m} વધે."],
  missPred: ["Not quite. Check with {u} ×.", "पूरी तरह नहीं। {u} × से जाँचो।", "બરાબર નથી. {u} × થી તપાસો."],
  ansPick: ["The right answer is shown in green.", "सही उत्तर हरे रंग में दिखाया है।", "સાચો જવાબ લીલા રંગમાં બતાવ્યો છે."],
  rBuild: ["{n} is {s} in base 60!", "आधार 60 में {n} है {s}!", "આધાર 60 માં {n} એટલે {s}!"],
  missBig: ["A count is 60 or more. Press Trade.", "एक गिनती 60 या ज़्यादा है। ‘बदलो’ दबाओ।", "એક ગણતરી 60 કે વધુ છે. ‘બદલો’ દબાવો."],
  missTot: ["That adds up to {t}, not {n}.", "यह जोड़ {t} है, {n} नहीं।", "આ સરવાળો {t} છે, {n} નહીં."],
  missGap: ["Position gives the landmark. Keep the blank.", "स्थान से पड़ाव पता चलता है। खाली रहने दो।", "સ્થાન પરથી પડાવ ખબર પડે. ખાલી રહેવા દો."],
  ansBuild: ["Here are the right counts: {s}.", "ये रहीं सही गिनतियाँ: {s}।", "આ રહી સાચી સંખ્યાઓ: {s}."],
  rEmpty1: ["Yes! The 1s place stays empty.", "हाँ! 1 वाला स्थान खाली रहता है।", "હા! 1 વાળું સ્થાન ખાલી રહે છે."],
  rEmpty2: ["Yes! The 60s place stays empty.", "हाँ! 60 वाला स्थान खाली रहता है।", "હા! 60 વાળું સ્થાન ખાલી રહે છે."],
  missEmpty: ["Look for the place with no count.", "वह स्थान ढूँढो जिसमें गिनती नहीं है।", "ગણતરી વગરનું સ્થાન શોધો."],
  rRegroup: ["No count is 60 or more. Total {t}.", "कोई गिनती 60 या ज़्यादा नहीं। कुल {t}।", "કોઈ ગણતરી 60 કે વધુ નથી. કુલ {t}."],
  ansRegroup: ["Regrouped: {s}. Total {t}.", "बदलकर: {s}। कुल {t}।", "બદલીને: {s}. કુલ {t}."],
  rTotal: ["Right! Trading keeps the total {t}.", "सही! बदलने से कुल {t} ही रहता है।", "સાચું! બદલવાથી કુલ {t} જ રહે છે."],
  missTotal2: ["Add the places again. Compare totals.", "स्थानों को फिर जोड़ो। कुल की तुलना करो।", "સ્થાનો ફરી ઉમેરો. કુલની સરખામણી કરો."],
  hP1: ["Landmarks are 1, 60 and 3600.", "पड़ाव हैं 1, 60 और 3600।", "પડાવ છે 1, 60 અને 3600."],
  hP2: ["Skip-count in {u}s. Do not pass {n}.", "{u} के गुणज गिनो। {n} से आगे मत जाओ।", "{u} ના ગુણકો ગણો. {n} થી આગળ ન જાઓ."],
  hP3: ["{u} × {a} = {p}. {u} × {b} = {q}. Which fits?", "{u} × {a} = {p}। {u} × {b} = {q}। कौन समाता है?", "{u} × {a} = {p}. {u} × {b} = {q}. કયું સમાય?"],
  hB1: ["Fill the biggest landmark first.", "सबसे बड़ा पड़ाव पहले भरो।", "સૌથી મોટો પડાવ પહેલાં ભરો."],
  hB2: ["Take 3600s, then 60s. The rest is 1s.", "पहले 3600, फिर 60। जो बचे वह 1 वाले।", "પહેલાં 3600, પછી 60. બાકી 1 વાળા."],
  hB3: ["Every count is under 60. Blank if none.", "हर गिनती 60 से कम। न हो तो खाली।", "દરેક ગણતરી 60 થી ઓછી. ન હોય તો ખાલી."],
  hR1: ["Which count is 60 or more?", "कौन-सी गिनती 60 या ज़्यादा है?", "કઈ ગણતરી 60 કે વધુ છે?"],
  hR2: ["60 in one place is 1 on its left.", "एक स्थान के 60 = बाईं ओर का 1।", "એક સ્થાનના 60 = ડાબી બાજુનું 1."],
  hR3: ["{x} − 60 = {y}, and {p} + 1 = {q}.", "{x} − 60 = {y}, और {p} + 1 = {q}।", "{x} − 60 = {y}, અને {p} + 1 = {q}."],
  hE1: ["Find the box with no count.", "जिस खाने में गिनती नहीं, उसे ढूँढो।", "જે ખાનામાં ગણતરી નથી તે શોધો."],
  hE2: ["Which landmark does that box belong to?", "वह खाना किस पड़ाव का है?", "તે ખાનું કયા પડાવનું છે?"],
  hE3: ["Its title tells you the place.", "उसका शीर्षक स्थान बताता है।", "તેનું શીર્ષક સ્થાન જણાવે છે."],
  hT1: ["Compare the before and after totals.", "पहले और बाद के कुल की तुलना करो।", "પહેલાં અને પછીના કુલની સરખામણી કરો."],
  hT2: ["Did anything get added or taken away?", "क्या कुछ जुड़ा या घटा?", "કંઈ ઉમેરાયું કે ઘટ્યું?"],
  hT3: ["60 became 1 on the left. Same value.", "60 बाईं ओर 1 बना। मान वही रहा।", "60 ડાબી બાજુ 1 બન્યા. કિંમત એ જ રહી."],
  w1: ["{n} = {e}", "{n} = {e}", "{n} = {e}"],
  w2: ["Each count is from 1 to 59. An empty place stays blank.", "हर गिनती 1 से 59 तक होती है। खाली स्थान खाली रहता है।", "દરેક ગણતરી 1 થી 59 સુધી હોય છે. ખાલી સ્થાન ખાલી રહે છે."],
  w3: ["The place of a count tells its landmark.", "गिनती का स्थान उसका पड़ाव बताता है।", "ગણતરીનું સ્થાન તેનો પડાવ જણાવે છે."],
  wr1: ["{s} = {e}", "{s} = {e}", "{s} = {e}"],
  wr2: ["60 of the 60s become one 3600. The total stays the same.", "60 वाले 60 मिलकर एक 3600 बनते हैं। कुल वही रहता है।", "60 વાળા 60 મળીને એક 3600 બને છે. કુલ એ જ રહે છે."]
});

var PV = [3600, 60, 1];
var RR = [
  { n: 63, steps: ["pick1", "build"], rot: 0 },
  { n: 132, steps: ["pick1", "build"], rot: 1 },
  { n: 200, steps: ["pick1", "build"], rot: 2 },
  { n: 60, steps: ["pick1", "build", "pick2"], empty: 2, rot: 1 },
  { n: 3605, steps: ["pick1", "build", "pick2"], empty: 1, rot: 0 },
  { n: 7530, steps: ["pick1", "build"], rot: 2 },
  { n: 11710, regroup: true, start: [2, 75, 10], steps: ["regroup", "pick1"] }
];
function digs(n) { return [Math.floor(n / 3600), Math.floor(n / 60) % 60, n % 60].map(function (v) { return v || null; }); }
function totalOf(cs) { return cs.reduce(function (s, v, i) { return s + (v || 0) * PV[i]; }, 0); }
function tokens(cs) { var f = 0; while (f < 3 && cs[f] == null) f++; return f >= 3 ? [] : cs.slice(f); }
function numStr(cs) { var t = tokens(cs); return t.length ? t.map(function (v) { return v == null ? "[ ]" : String(v); }).join(" | ") : "–"; }
function exprOf(cs) { var t = cs.map(function (v, i) { return v == null ? null : v + " × " + PV[i]; }).filter(Boolean).join(" + "); return t ? t + " = " + totalOf(cs) : "0"; }
function unitOf(r) { return r.n >= 3600 ? 3600 : 60; }
function ansOf(r) { return Math.floor(r.n / unitOf(r)); }
function seqOf(cs) { return cs.filter(function (v) { return v != null; }); }
function readSeq(seq) { return seq.reduce(function (a, v) { return a * 60 + v; }, 0); }
function targetOf(r) { return r.regroup ? [3, 15, 10] : digs(r.n); }

/* ---- the board's moves ---- */
function pickBox(i) { var w = S.w; w.sel = i; sfx.tick(); }
function typeDigit(d) {
  var w = S.w, i = w.sel, v;
  if (i == null) { say(tr("mTapBox"), "info"); return; }
  v = w.c[i];
  if (v == null) { if (d === 0) { say(tr("mZero"), "info"); return; } w.c[i] = d; }
  else { var nv = v * 10 + d; w.c[i] = nv <= 99 ? nv : d; }
  w.edits++; sfx.tick();
  if (w.c[i] >= 60) say(tr("mBig", { v: w.c[i] }), "info"); else say(stageSay(), "info");
}
function backspace() {
  var w = S.w, i = w.sel; if (i == null) { say(tr("mTapBox"), "info"); return; }
  var v = w.c[i]; if (v == null) return;
  w.c[i] = v < 10 ? null : Math.floor(v / 10); w.edits++; sfx.tick(); say(stageSay(), "info");
}
function resetBoard() { var r = roundOf(), w = S.w; w.c = r.start ? r.start.slice() : [null, null, null]; w.sel = null; w.edits = 0; w.fx = null; sfx.tick(); say(stageSay(), "info"); }
function tradeAt(i) {
  var w = S.w; if (i < 1 || w.c[i] == null || w.c[i] < 60) return;
  w.c[i] -= 60; if (w.c[i] === 0) w.c[i] = null;
  w.c[i - 1] = (w.c[i - 1] || 0) + 1; w.edits++; w.fx = { a: i, t0: now() }; tween(520); sfx.pop(); say(tr("mTrade"), "good");
}

/* ---- drawing: wedge marks, numeral, small parts ---- */
function wedgeOne(g, cx, y, h, col) { el("path", { d: "M" + (cx - 10) + " " + y + " L" + (cx + 10) + " " + y + " L" + (cx + 2) + " " + (y + h * 0.55) + " L" + (cx + 2) + " " + (y + h) + " L" + (cx - 2) + " " + (y + h) + " L" + (cx - 2) + " " + (y + h * 0.55) + " Z", fill: col }, g); }
function wedgeTen(g, cx, cy, col) { el("path", { d: "M" + (cx - 15) + " " + cy + " L" + (cx + 11) + " " + (cy - 15) + " L" + (cx + 11) + " " + (cy + 15) + " Z", fill: col }, g); }
function wedgeNum(g, x, y, w, h, v) {   /* the count v (1..59) as Babylonian wedges: tens (left wedges) then ones (down wedges, three to a row) */
  var t = Math.floor(v / 10), u = v % 10, rows = Math.ceil(u / 3), uCols = u ? Math.min(3, u) : 0;
  var tw = t ? t * 36 : 0, uw = uCols ? uCols * 26 : 0, need = tw + uw + (t && u ? 14 : 0), needH = Math.max(rows * 36, t ? 32 : 0), s = Math.min(1.7, (w - 16) / need, (h - 16) / needH);
  var gx = x + w / 2 - need * s / 2, cy = y + h / 2, i, col = C.accentDark, grp0 = grp(g, { transform: "translate(" + gx.toFixed(1) + "," + cy.toFixed(1) + ") scale(" + s.toFixed(3) + ")" });
  for (i = 0; i < t; i++) wedgeTen(grp0, 18 + i * 36, 0, col);
  for (i = 0; i < u; i++) wedgeOne(grp0, tw + (t ? 14 : 0) + 13 + (i % 3) * 26, -((rows * 36) / 2) + Math.floor(i / 3) * 36 + 2, 30, col);
}
function numeralDraw(g, cx, cy, toks) {   /* the places left to right with a bar between them; a blank place is a dashed empty box */
  var pad = 22, ws = toks.map(function (v) { return v == null ? 56 : measure(String(v), T.xl) + 8; }), tot = 0, i, x;
  if (!toks.length) { el("rect", { x: cx - 28, y: cy - 28, width: 56, height: 56, rx: 12, fill: "none", stroke: C.inkSoft, "stroke-width": 4, "stroke-dasharray": "8 8" }, g); return; }
  ws.forEach(function (a) { tot += a; }); tot += (toks.length - 1) * (4 + 2 * pad); x = cx - tot / 2;
  for (i = 0; i < toks.length; i++) {
    if (toks[i] == null) el("rect", { x: x + 2, y: cy - 26, width: 52, height: 52, rx: 12, fill: "none", stroke: C.inkSoft, "stroke-width": 4, "stroke-dasharray": "8 8" }, g);
    else txt(g, String(toks[i]), x + ws[i] / 2, cy + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink });
    x += ws[i];
    if (i < toks.length - 1) { x += pad + 2; el("line", { x1: x, y1: cy - 30, x2: x, y2: cy + 30, stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round" }, g); x += 2 + pad; }
  }
}
function arrowLeft(gg, cx, cy, col, s) { s = s || 1; el("path", { d: "M" + (cx + 18 * s) + " " + cy + " L" + (cx - 18 * s) + " " + cy + " M" + (cx - 18 * s) + " " + cy + " l" + 13 * s + " " + -13 * s + " M" + (cx - 18 * s) + " " + cy + " l" + 13 * s + " " + 13 * s, fill: "none", stroke: col, "stroke-width": 6 * s, "stroke-linecap": "round", "stroke-linejoin": "round" }, gg); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { c: r.start ? r.start.slice() : [null, null, null], sel: null, edits: 0, fx: null }; },
  task: function (r, id) {
    if (id === "build") return tr("tBuild", { n: r.n });
    if (id === "regroup") return tr("tRegroup", { s: r.start.join(" | ") });
    if (id === "pick2") return tr("tEmpty");
    return r.regroup ? tr("tSame") : tr("tPred", { u: unitOf(r), n: r.n });
  },
  say: function (r, id) { return id === "build" ? tr("sayBuild") : id === "regroup" ? tr("sayRegroup") : id === "pick2" ? tr("sayEmpty") : r.regroup ? tr("sayTotal") : tr("sayPred"); },
  ready: function (r, id, w) { return id === "regroup" ? w.edits > 0 : w.c.some(function (v) { return v != null; }); },
  judge: function (r, id, w) {
    var cs = w.c, t = totalOf(cs), tg = targetOf(r);
    if (cs.some(function (v) { return v != null && v >= 60; })) return { kind: "big" };
    if (id === "regroup") return t === r.n ? null : { kind: "total", t: t };
    if (t === r.n) return null;
    if (seqOf(cs).join() === seqOf(tg).join()) return { kind: "gap", t: t };
    return { kind: "total", t: t };
  },
  reveal: function (r, id, w) { w.c = targetOf(r); w.sel = null; w.fx = null; },
  pick: function (r, id) {
    if (id === "pick2") return { opts: [tr("cT0"), tr("cT1"), tr("cT2")], ans: tr("cT" + r.empty) };
    if (r.regroup) return { opts: [tr("oBigger"), tr("oSame", { t: r.n }), tr("oSmaller")], ans: tr("oSame", { t: r.n }) };
    var a = ansOf(r), b = [a - 1, a, a + 1], k = r.rot % 3, o = b.slice(k).concat(b.slice(0, k));
    return { opts: o.map(String), ans: String(a) };
  },
  truth: function (r) { var id = stepId(); return isPick(id) ? this.pick(r, id).ans : numStr(targetOf(r)); },
  msg: function (r, id, kind, j) {
    var u = unitOf(r), a = ansOf(r), tg = targetOf(r);
    if (id === "pick1" && !r.regroup) return kind === "right" ? tr("rPred", { a: a, m: r.n - a * u }) : kind === "ans" ? tr("ansPick") : tr("missPred", { u: u });
    if (id === "pick1") return kind === "right" ? tr("rTotal", { t: r.n }) : kind === "ans" ? tr("ansPick") : tr("missTotal2");
    if (id === "pick2") return kind === "right" ? tr("rEmpty" + (r.empty === 2 ? 1 : 2)) : kind === "ans" ? tr("ansPick") : tr("missEmpty");
    if (id === "regroup") {
      if (kind === "right") return tr("rRegroup", { t: r.n });
      if (kind === "ans") return tr("ansRegroup", { s: numStr(tg), t: r.n });
      return j && j.kind === "big" ? tr("missBig") : tr("missTot", { t: j ? j.t : 0, n: r.n });
    }
    if (kind === "right") return tr("rBuild", { n: r.n, s: numStr(tg) });
    if (kind === "ans") return tr("ansBuild", { s: numStr(tg) });
    return j.kind === "big" ? tr("missBig") : j.kind === "gap" ? tr("missGap") : tr("missTot", { t: j.t, n: r.n });
  },
  hints: function (r, id) {
    var u = unitOf(r), a = ansOf(r);
    if (id === "pick1" && !r.regroup) return [tr("hP1"), tr("hP2", { u: u, n: r.n }), tr("hP3", { u: u, a: a, p: u * a, b: a + 1, q: u * (a + 1) })];
    if (id === "pick1") return [tr("hT1"), tr("hT2"), tr("hT3")];
    if (id === "build") return [tr("hB1"), tr("hB2"), tr("hB3")];
    if (id === "regroup") return [tr("hR1"), tr("hR2"), tr("hR3", { x: r.start[1], y: r.start[1] - 60, p: r.start[0], q: r.start[0] + 1 })];
    return [tr("hE1"), tr("hE2"), tr("hE3")];
  },
  working: function (r) {
    if (r.regroup) return [tr("wr1", { s: r.start.join(" | "), e: exprOf(r.start) }), tr("wr1", { s: numStr(targetOf(r)), e: exprOf(targetOf(r)) }), tr("wr2")];
    return [tr("w1", { n: r.n, e: exprOf(digs(r.n)).split(" = ")[0] }), tr("w2"), tr("w3")];
  },
  snap: function (r, w, id) { return { counts: w.c.map(function (v) { return v == null ? "" : v; }), selectedPlace: w.sel, total: totalOf(w.c), numeral: numStr(w.c), cardNumber: r.n }; },
  solve: function (r, id, w) { if (id === "build" || id === "regroup") { w.c = targetOf(r); w.edits = Math.max(1, w.edits); w.sel = null; w.fx = null; } },
  wrong: function (r, id, w) {
    if (id === "regroup") { w.c = r.start.slice(); w.edits = 1; return; }
    if (id !== "build") return;
    var c = digs(r.n), k = 2; while (k > 0 && c[k] == null) k--; c[k] = (c[k] || 0) + 1; w.c = c; w.edits = 1;
  },
  introArt: function (g, x, y, w, h) { var cx = x + w / 2, cy = y + h / 2, i; for (i = 0; i < 3; i++) { el("rect", { x: cx - 210 + i * 150, y: cy - 90, width: 130, height: 180, rx: 18, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g); wedgeNum(g, cx - 210 + i * 150, cy - 90, 130, 180, [3, 15, 10][i]); } },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), build = id === "build" || id === "regroup", cs = w.c, off = S.closed, i;
    var kpW = 446, aw = build ? bw - 88 - kpW - 38 : bw - 88, gap = 28, cw = (aw - 2 * gap) / 3;
    var wedgeH = clampN(bh - 384, 70, 150), cardH = 180 + wedgeH, top = 40 + cardH + 12, cx = 44 + aw / 2;
    var tradeW = 150, boxW = build ? cw - 24 - tradeW - 6 : cw - 24;
    for (i = 0; i < 3; i++) (function (i) {
      var x = 44 + i * (cw + gap), v = cs[i], big = v != null && v >= 60, sel = build && w.sel === i, bx = x + 12;
      if (big) el("rect", { x: x - 7, y: 33, width: cw + 14, height: cardH + 14, rx: 28, fill: "none", stroke: C.coral, "stroke-width": 8, opacity: 0.3 }, g);   /* the glow of a count of 60 or more */
      el("rect", { x: x, y: 40, width: cw, height: cardH, rx: 22, fill: "#fff", stroke: big ? C.coral : C.hair, "stroke-width": big ? 6 : 3 }, g);
      txt(g, tr("cT" + i), x + cw / 2, 78, { size: "label", anchor: "middle", fill: C.accentDark, maxw: cw - 24, sizes: ["label", "micro"] });
      if (build) {
        if (sel) el("rect", { x: bx - 4, y: 88, width: boxW + 8, height: 112, rx: 26, fill: "none", stroke: C.purple, "stroke-width": 5 }, g);
        bbtn(g, "col:" + i, "count box " + (i + 1), bx, 92, boxW, 104, v == null ? null : String(v), function () { pickBox(i); }, { kind: "ghost", selected: sel, size: "xl", r: 22, dim: false, disabled: off });
        if (i > 0) mkIconBtn(g, "trade:" + i, "Trade 60 for 1 on the left", bx + boxW + 6, 92, tradeW, 104, function (gg, x0, y0, col) { arrowLeft(gg, x0, y0, col, 0.95); }, tr("trade"), function () { tradeAt(i); }, { kind: big ? "primary" : "ghost", size: "label", disabled: off || !big });
      } else {
        el("rect", { x: bx, y: 92, width: boxW, height: 104, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
        if (v != null) txt(g, String(v), bx + boxW / 2, 92 + 52 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink });
      }
      el("rect", { x: bx, y: 208, width: cw - 24, height: wedgeH, rx: 16, fill: "#EEF3F9" }, g);
      if (big) wrapTxt(g, tr("tooBig"), bx + 14, 208 + 38, cw - 52, { size: "micro", fill: C.coralDark, max: 3 });
      else if (v != null) wedgeNum(g, bx, 208, cw - 24, wedgeH, v);
    })(i);
    /* readout: the places left to right with a bar between them, then each count times its place value */
    if (id === "pick1" && !r.regroup) {
      var cwid = 440; el("rect", { x: cx - cwid / 2, y: top + 2, width: cwid, height: 74, rx: 37, fill: "#fff", stroke: C.accent, "stroke-width": 3 }, g);
      txt(g, tr("cardL"), cx - cwid / 2 + 34, top + 2 + 37 + T.micro * 0.35, { size: "micro", weight: REG, fill: C.inkSoft });
      txt(g, String(r.n), cx + cwid / 2 - 34, top + 2 + 37 + T.display * 0.35, { size: "display", anchor: "end", fill: C.brand });
    } else {
      numeralDraw(g, cx, top + 30, tokens(cs));
      txt(g, tr("tot", { e: exprOf(cs) }), cx, top + 96, { size: "label", weight: REG, anchor: "middle", fill: C.ink, maxw: aw, sizes: ["label", "micro"] });
      if (top + 142 < bh - 30) {
        if (r.regroup && id === "pick1") txt(g, tr("before", { s: r.start.join(" | "), t: totalOf(r.start) }), cx, top + 140, { size: "label", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: aw, sizes: ["label", "micro"] });
        if (r.empty != null && S.closed) { var sq = seqOf(cs); txt(g, tr("closedL", { s: sq.join(" | "), v: readSeq(sq) }), cx, top + 140, { size: "label", weight: REG, anchor: "middle", fill: C.coralDark, maxw: aw, sizes: ["label", "micro"] }); }
      }
    }
    /* the keypad (type a count into the chosen box) and the card */
    if (build) {
      var kx = bw - 44 - kpW, keys = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0, "bs", "rs"];
      keys.forEach(function (k, n) {
        var x = kx + (n % 4) * 114, y = 40 + Math.floor(n / 4) * 114;
        if (k === "bs") mkIconBtn(g, "key:bs", "backspace", x, y, 104, 104, function (gg, x0, y0, col) { arrowLeft(gg, x0, y0, col, 1); }, null, backspace, { kind: "ghost", size: "label", disabled: off });
        else if (k === "rs") mkIconBtn(g, "key:rs", "reset", x, y, 104, 104, function (gg, x0, y0, col) { turnIcon(gg, x0, y0, col, false, 1.2); }, null, resetBoard, { kind: "ghost", size: "label", disabled: off });
        else bbtn(g, "key:" + k, "digit " + k, x, y, 104, 104, String(k), function () { typeDigit(k); }, { kind: "ghost", size: "xl", r: 24, disabled: off });
      });
      if (bh >= 500) {
        var cy0 = 40 + 3 * 114 + 14;
        el("rect", { x: kx, y: cy0, width: kpW, height: 80, rx: 40, fill: "#fff", stroke: C.accent, "stroke-width": 3 }, g);
        if (r.regroup) txt(g, tr("keep", { t: r.n }), kx + kpW / 2, cy0 + 40 + T.label * 0.35, { size: "label", anchor: "middle", fill: C.brand, maxw: kpW - 40, sizes: ["label", "micro"] });
        else { txt(g, tr("cardL"), kx + 34, cy0 + 40 + T.micro * 0.35, { size: "micro", weight: REG, fill: C.inkSoft }); txt(g, String(r.n), kx + kpW - 34, cy0 + 40 + T.xl * 0.35, { size: "xl", anchor: "end", fill: C.brand }); }
      }
    }
    /* the traded 1 hops to the place on the left */
    if (w.fx && now() - w.fx.t0 < 520) {
      var t = ease((now() - w.fx.t0) / 520), fa = w.fx.a, bxC = function (k) { return 44 + k * (cw + gap) + 12 + boxW / 2; };
      var px = bxC(fa) + (bxC(fa - 1) - bxC(fa)) * t, py = 144 - Math.sin(t * Math.PI) * 40;
      el("circle", { cx: px, cy: py, r: 32, fill: C.accent, "fill-opacity": 0.92 }, g); txt(g, "+1", px, py + T.micro * 0.35, { size: "micro", anchor: "middle", fill: "#fff" });
    }
  },
  geo: function () { var w = S.w; return { c: w.c, sel: w.sel, edits: w.edits, n: roundOf().n }; },
  pillKeys: { sayPred: 0, sayBuild: 0, sayRegroup: 0, sayEmpty: 0, sayTotal: 0, mTapBox: 0, mZero: 0, mBig: { v: 75 }, mTrade: 0, rPred: { a: 2, m: 12 }, missPred: { u: 3600 }, ansPick: 0,
    rBuild: { n: 3605, s: "1 | [ ] | 5" }, missBig: 0, missTot: { t: 216059, n: 11710 }, missGap: 0, ansBuild: { s: "2 | 5 | 30" }, rEmpty1: 0, rEmpty2: 0, missEmpty: 0,
    rRegroup: { t: 11710 }, ansRegroup: { s: "3 | 15 | 10", t: 11710 }, rTotal: { t: 11710 }, missTotal2: 0,
    hP1: 0, hP2: { u: 3600, n: 7530 }, hP3: { u: 3600, a: 2, p: 7200, b: 3, q: 10800 }, hB1: 0, hB2: 0, hB3: 0, hR1: 0, hR2: 0, hR3: { x: 75, y: 15, p: 2, q: 3 }, hE1: 0, hE2: 0, hE3: 0, hT1: 0, hT2: 0, hT3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "base_60_place_board" });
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
