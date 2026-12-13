// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/thahimeena_new_tools/ch2/class5_fractions_equal_parts_splitter.html ("Equal Parts Splitter", M1.S9.T9.C38.2D1; the HTML's own id was class5_fractions_equal_parts_splitter).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S9.T9.C38.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Equal Parts Splitter board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Equal Parts Splitter"></svg>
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
/* Equal Parts Splitter · M1.S9.T9.C38.2D1 · CBSE Class 5 Mathematics - Fractions.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M1.S9.T9.C38.2D1", DONE_ID = TOOL_ID + ".DONE";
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
  txt(g, STR.hdr ? tr("hdr") : tr("title"), 44, 52, { size: "label", fill: C.brand, maxw: STR.hdr ? 640 : 900 });   /* a tool with a long title gives STR.hdr, a short header title that clears the language switch in the middle */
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
        { kind: isAns ? "good" : "ghost", selected: picked && !isAns, r: 26, frac: true, fsize: p.opts.length > 4 ? 44 : 52, disabled: S.closed, dim: false, size: /^[<=>]$/.test(o) ? "xl" : "prompt" });   /* a sign option (< = >) is drawn big */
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
var SAVE_KEY = "c5fr:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Equal Parts Splitter
// KEY: equal_parts_splitter
// PICS: none

/* Class 5 Fractions - "Equal Parts Splitter" (equivalent fractions), rebuilt in the Viral_V3 shell (docs/BRIEF_maths6_ch7_Viral_V3.md).
   THE SPEC = the old ch2 file (three free tabs). Same numbers, order and right answers; of the splits and tables only 1/3 is asked (max 7 questions, 2026-11-27):
     1. SPLIT   whole 1/3 then whole 2/5. The child cuts every original part into k = 1..4 equal slices (stepper "Cut Each Part" and the chain 1/3 -> 2/6 -> 3/9 -> 4/12).
                The whole never changes size; the original shaded part keeps a fixed gold outline; original lines are thick, new lines thin. Shown: a/n = (a x k)/(n x k),
                "a x k = c", "n x k = d", "Top and bottom are multiplied by the same number: k. Shaded parts: a -> c. All parts: b -> d. The shaded area is the same."
     2. TABLE   three tables, rows x1..x4 (x1 given), the child types the blank boxes with a keypad, Check marks each box, "Row xm: multiply a and b by m":
                1/3: top x2 (2), bottom x3 (9), top x4 (4), bottom x4 (12)      2/5: bottom x2 (10), top x3 (6), top x4 (8), bottom x4 (20)
                3/4: bottom x2 (8), top x3 (9), bottom x3 (12), top x4 (12)
     3. COMPARE six pairs "Are these two fractions equivalent?" Equivalent / Not Equivalent, then the two bars and the reason:
                1/3 v 2/6 = (yes)   2/5 v 3/6 (no)   9/12 v 3/4 (yes)   1/3 v 2/4 (no)   2/5 v 4/10 (yes)   3/4 v 6/9 (no)   - the bars appear only after the answer.
   Shell layout: ROUND 1 = the 2 steps split 1/3, table 1/3 (nothing there needs a board AFTER Check: the shell moves straight on after a
   non-last step); ROUNDS 2-7 = one compare pair each, because each pair's bars and reason are shown after Check, which only the last step of a round gets.
   The old file has no picture in it (no data:image), so there is no images file: every bar, slice, table box and key is drawn in code, exactly. */
Object.assign(STR, {
  title: ["Equal Parts Splitter", "बराबर भाग बाँटो", "સમાન ભાગ પાડો"],
  blurb: ["Cut every part into more equal parts.", "हर भाग को और बराबर भागों में काटो।", "દરેક ભાગને વધુ સમાન ભાગમાં કાપો."],
  finishTitle: ["You made equivalent fractions!", "तुमने समतुल्य भिन्न बनाए!", "તમે સમતુલ્ય અપૂર્ણાંક બનાવ્યા!"],
  /* tasks */
  tSplit: ["Cut each part into 2, 3, then 4 equal parts.", "हर भाग को 2, 3, फिर 4 बराबर भागों में काटो।", "દરેક ભાગને 2, 3, પછી 4 સમાન ભાગમાં કાપો."],
  tTable: ["Complete the table", "सारणी पूरी करें", "કોષ્ટક પૂરું કરો"],
  tCmp: ["Are these two fractions equivalent?", "क्या ये दोनों भिन्न समतुल्य हैं?", "શું આ બંને અપૂર્ણાંક સમતુલ્ય છે?"],
  /* options */
  eqYes: ["Equivalent", "समतुल्य", "સમતુલ્ય"], eqNo: ["Not Equivalent", "समतुल्य नहीं", "સમતુલ્ય નથી"],
  /* pill: what to do / right / miss / answer */
  sSplit: ["Tap + to cut every part.", "हर भाग को काटने के लिए + दबाओ।", "દરેક ભાગ કાપવા + દબાવો."],
  cutInto: ["Every part is cut into {k} equal parts.", "हर भाग को {k} बराबर भागों में काटा गया।", "દરેક ભાગને {k} સમાન ભાગમાં કાપ્યો."],
  mSplit1: ["Every part is whole again.", "हर भाग फिर पूरा हो गया।", "દરેક ભાગ ફરી આખો થયો."],
  rSplit: ["The shaded area never changed!", "रंगा क्षेत्र वही रहा!", "રંગેલું ક્ષેત્ર એ જ રહ્યું!"],
  sTable: ["Tap an empty box, then type the number.", "खाली खाने को छुएँ, फिर संख्या लिखें।", "ખાલી ખાનું અડો, પછી સંખ્યા લખો."],
  rTable: ["All correct! Same number, top and bottom.", "सब सही! ऊपर-नीचे एक ही संख्या।", "બધું સાચું! ઉપર-નીચે એ જ સંખ્યા."],
  mTable: ["Not yet. Row ×{m}: multiply {a} and {b} by {m}.", "अभी नहीं। पंक्ति ×{m}: {a}, {b} को {m} से गुणा करो।", "હજી નહીં. હરોળ ×{m}: {a}, {b} ને {m} થી ગુણો."],
  aTable: ["Each row: {c}", "हर पंक्ति: {c}", "દરેક હરોળ: {c}"],
  sCmp: ["Decide: equivalent or not?", "तय करो: समतुल्य या नहीं?", "નક્કી કરો: સમતુલ્ય કે નહીં?"],
  rCmpE: ["Yes! Same amount, so equivalent.", "हाँ! रंगा भाग बराबर है, समतुल्य।", "હા! રંગેલો ભાગ સરખો છે, સમતુલ્ય."],
  rCmpN: ["Yes! Different amounts, not equivalent.", "हाँ! अलग मात्रा, समतुल्य नहीं।", "હા! જુદી માત્રા, સમતુલ્ય નથી."],
  mCmp: ["Not quite. Look at top and bottom.", "बिलकुल नहीं। ऊपर और नीचे देखो।", "બરાબર નથી. ઉપર અને નીચે જુઓ."],
  aCmpE: ["They are equivalent: same amount.", "ये समतुल्य हैं: एक-सी मात्रा।", "આ સમતુલ્ય છે: સરખી માત્રા."],
  aCmpN: ["Not equivalent: different amounts.", "समतुल्य नहीं: अलग मात्रा।", "સમતુલ્ય નથી: જુદી માત્રા."],
  /* hints: orienting -> strategic -> specific */
  hSplit1: ["Look at the Cut Each Part box.", "हर भाग को काटें वाला खाना देखो।", "દરેક ભાગને કાપો વાળું ખાનું જુઓ."],
  hSplit2: ["Press + to cut every part again.", "हर भाग को फिर काटने के लिए + दबाओ।", "દરેક ભાગને ફરી કાપવા + દબાવો."],
  hSplit3: ["Press + until each part is cut in 4.", "हर भाग के 4 टुकड़े होने तक + दबाओ।", "દરેક ભાગના 4 ટુકડા થાય ત્યાં સુધી + દબાવો."],
  hTable1: ["Compare row ×1 with row ×2.", "पंक्ति ×1 को पंक्ति ×2 से मिलाओ।", "હરોળ ×1 ને હરોળ ×2 સાથે સરખાવો."],
  hTable2: ["Multiply top and bottom by one number.", "ऊपर और नीचे को एक ही संख्या से गुणा करो।", "ઉપર અને નીચેને એ જ સંખ્યાથી ગુણો."],
  hTable3: ["Row ×{m}: multiply {a} and {b} by {m}.", "पंक्ति ×{m}: {a}, {b} को {m} से गुणा करो।", "હરોળ ×{m}: {a}, {b} ને {m} થી ગુણો."],
  hCmp1: ["Look at both fractions.", "दोनों भिन्न देखो।", "બંને અપૂર્ણાંક જુઓ."],
  hCmp2: ["Find what the top is multiplied by.", "ऊपर की संख्या किससे गुणा हुई, ढूँढो।", "ઉપરની સંખ્યા કોનાથી ગુણાઈ, શોધો."],
  hCmp3a: ["{x} × {m} = {X}. Does {y} × {m} = {Y}?", "{x} × {m} = {X}। क्या {y} × {m} = {Y}?", "{x} × {m} = {X}. શું {y} × {m} = {Y}?"],
  hCmp3b: ["No whole number takes {x} to {X}.", "कोई पूर्ण संख्या {x} को {X} नहीं बनाती।", "કોઈ પૂર્ણ સંખ્યા {x} ને {X} બનાવતી નથી."],
  /* board words (the old tool's own strings, kept) */
  cut: ["Cut Each Part", "हर भाग को काटें", "દરેક ભાગને કાપો"],
  cutNone: ["Each part is whole. Tap + to cut every part.", "हर भाग अभी पूरा है। हर भाग को काटने के लिए + दबाएँ।", "દરેક ભાગ હજી આખો છે. દરેક ભાગ કાપવા + દબાવો."],
  mulNote: ["Top and bottom are multiplied by the same number: {k}.", "ऊपर और नीचे की संख्या को एक ही संख्या {k} से गुणा किया।", "ઉપર અને નીચેની સંખ્યાને એ જ સંખ્યા {k} થી ગુણી."],
  counts: ["Shaded parts: {a} → {c}. All parts: {b} → {d}. The shaded area is the same.", "रंगे भाग: {a} → {c}। कुल भाग: {b} → {d}। रंगा क्षेत्र वही है।", "રંગેલા ભાગ: {a} → {c}. કુલ ભાગ: {b} → {d}. રંગેલું ક્ષેત્ર એ જ છે."],
  legend: ["Fixed outline = the original shaded part", "स्थिर रेखा = मूल रंगा भाग", "સ્થિર રેખા = મૂળ રંગેલો ભાગ"],
  cMul: ["Multiply by", "गुणा करें", "ગુણો"], cNum: ["Numerator", "अंश", "અંશ"], cDen: ["Denominator", "हर", "છેદ"],
  tOk: ["All correct! Every row multiplies the top and the bottom by the same number.", "सब सही! हर पंक्ति में ऊपर और नीचे को एक ही संख्या से गुणा किया गया है।", "બધું સાચું! દરેક હરોળમાં ઉપર અને નીચેને એ જ સંખ્યાથી ગુણ્યા છે."],
  wMul: ["Top and bottom are multiplied by the same number.", "ऊपर और नीचे की संख्या को एक ही संख्या से गुणा किया जाता है।", "ઉપર અને નીચેની સંખ્યાને એ જ સંખ્યાથી ગુણવામાં આવે છે."],
  pairN: ["Pair {i} of {n}", "जोड़ी {i} / {n}", "જોડી {i} / {n}"],
  barsWait: ["The two bars appear after you answer.", "उत्तर देने के बाद दोनों पट्टियाँ दिखेंगी।", "જવાબ આપ્યા પછી બંને પટ્ટીઓ દેખાશે."],
  eqExp: ["{a} × {m} = {c} and {b} × {m} = {d}. The same number multiplies the top and the bottom, so the shaded amount is equal.", "{a} × {m} = {c} और {b} × {m} = {d}। ऊपर और नीचे को एक ही संख्या से गुणा किया, इसलिए रंगा भाग बराबर है।", "{a} × {m} = {c} અને {b} × {m} = {d}. ઉપર અને નીચેને એ જ સંખ્યાથી ગુણ્યા, તેથી રંગેલો ભાગ સરખો છે."],
  neExp: ["{a} × {m} = {c}, but {b} × {m} = {e}, not {d}. The multiplier is not the same, and the bars show different amounts.", "{a} × {m} = {c}, पर {b} × {m} = {e}, {d} नहीं। गुणक एक जैसा नहीं है, और पट्टियाँ अलग मात्रा दिखाती हैं।", "{a} × {m} = {c}, પણ {b} × {m} = {e}, {d} નહીં. ગુણક સરખો નથી, અને પટ્ટીઓ જુદી માત્રા બતાવે છે."],
  neGen: ["The top and the bottom are not multiplied by the same number, and the bars show different amounts.", "ऊपर और नीचे को एक ही संख्या से गुणा नहीं किया गया, और पट्टियाँ अलग मात्रा दिखाती हैं।", "ઉપર અને નીચેને એ જ સંખ્યાથી ગુણ્યા નથી, અને પટ્ટીઓ જુદી માત્રા બતાવે છે."]
});

/* ---- data (the old tool's own numbers) ---- */
var EX = [{ a: 1, n: 3 }], KMAX = 4;
var TB = [{ a: 1, n: 3, blank: ["2n", "3d", "4n", "4d"] }];
var PR = [[1, 3, 2, 6], [2, 5, 3, 6], [9, 12, 3, 4], [1, 3, 2, 4], [2, 5, 4, 10], [3, 4, 6, 9]];   /* a/b against c/d; the truth is worked out by cross-multiplying, never stored */
function eqv(p) { return p[0] * p[3] === p[1] * p[2]; }
var RR = [
  { k: "main", steps: ["split0", "table0"] },
  { k: "cmp", steps: ["pickP0"] }, { k: "cmp", steps: ["pickP1"] }, { k: "cmp", steps: ["pickP2"] }, { k: "cmp", steps: ["pickP3"] }, { k: "cmp", steps: ["pickP4"] }, { k: "cmp", steps: ["pickP5"] }
];
var COL_S = "#2F9E8F", COL_A = "#E8743B", GLOW = "#F2B632", TEAL_PALE = "#E3F4F0", TEAL_INK = "#1D6275", TEAL_EDGE = "#9AD3CB";
function epKind(id) { return id.indexOf("split") === 0 ? "split" : id.indexOf("table") === 0 ? "table" : "cmp"; }
function epIx(id) { return +id.slice(5); }
function epExpect(ti, key) { var T_ = TB[ti], m = +key[0]; return key[1] === "n" ? T_.a * m : T_.n * m; }
function epChain(a, n) { var o = [], q; for (q = 1; q <= KMAX; q++) o.push(a * q + "/" + n * q); return o.join(" = "); }
function epRel(p) { var a = p[0], b = p[1], c = p[2], d = p[3]; if (c % a === 0) return { x: a, y: b, X: c, Y: d, m: c / a }; if (a % c === 0) return { x: c, y: d, X: a, Y: b, m: a / c }; return null; }
function epExplain(p) {
  var a = p[0], b = p[1], c = p[2], d = p[3], E = eqv(p);
  function fwd(a, b, c, d, ok) { var m = c / a; return ok ? tr("eqExp", { a: a, b: b, c: c, d: d, m: m }) : tr("neExp", { a: a, b: b, c: c, d: d, m: m, e: b * m }); }
  if (c % a === 0 && (!E || d === b * (c / a))) return fwd(a, b, c, d, E);
  if (a % c === 0 && (!E || b === d * (a / c))) return fwd(c, d, a, b, E);
  return E ? "" : tr("neGen");
}
function epOpenRow(ti, t) { var T_ = TB[ti], i; for (i = 0; i < T_.blank.length; i++) if (!t.lk[T_.blank[i]]) return +T_.blank[i][0]; return 2; }

/* ---- small drawings (no glyph-dependent symbols near digits: = and the arrow are paths) ---- */
function epSign(g, cx, cy, s, ne, col) {
  var h = s * 0.42;
  el("line", { x1: cx - s, x2: cx + s, y1: cy - h, y2: cy - h, stroke: col, "stroke-width": 8, "stroke-linecap": "round" }, g);
  el("line", { x1: cx - s, x2: cx + s, y1: cy + h, y2: cy + h, stroke: col, "stroke-width": 8, "stroke-linecap": "round" }, g);
  if (ne) el("line", { x1: cx + s * 0.55, y1: cy - s * 1.05, x2: cx - s * 0.55, y2: cy + s * 1.05, stroke: col, "stroke-width": 8, "stroke-linecap": "round" }, g);
}
function epArrow(g, cx, cy, col) {
  el("path", { d: "M" + (cx - 9) + " " + cy + " h18 M" + (cx + 2) + " " + (cy - 8) + " l8 8 l-8 8", fill: "none", stroke: col, "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round", "pointer-events": "none" }, g);
}
function epBack(g, cx, cy, col) {
  el("path", { d: "M" + (cx - 28) + " " + cy + " l16 -20 h40 v40 h-40 z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round", "pointer-events": "none" }, g);
  el("path", { d: "M" + (cx - 4) + " " + (cy - 8) + " l16 16 M" + (cx + 12) + " " + (cy - 8) + " l-16 16", fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round", "pointer-events": "none" }, g);
}
function epBar(g, x, y, W, H, a, n, k, fresh) {   /* the whole: n original parts, a shaded, each part cut into k equal slices; the original lines are thick, the new ones thin */
  var T_ = n * k, sw = W / T_, shW = W * a / n, i, orig, fr;
  el("rect", { x: x, y: y, width: W, height: H, fill: "#fff" }, g);
  el("rect", { x: x, y: y, width: shW, height: H, fill: COL_S }, g);
  for (i = 1; i < T_; i++) {
    orig = i % k === 0; fr = !orig && fresh && now() - fresh < 420;
    el("line", { x1: x + i * sw, x2: x + i * sw, y1: y, y2: y + H, stroke: C.ink, "stroke-opacity": orig ? 1 : 0.6, "stroke-width": orig ? 5 : 3, class: fr ? "np-fade" : null, style: fr ? anim(fresh, 420) : null }, g);
  }
  el("rect", { x: x, y: y, width: W, height: H, fill: "none", stroke: C.ink, "stroke-width": 6 }, g);
  el("rect", { x: x + 9, y: y + 9, width: shW - 18, height: H - 18, fill: "none", stroke: GLOW, "stroke-width": 7 }, g);   /* the fixed outline of the ORIGINAL shaded part */
}
function epPips(g, bw, cur) {   /* where the child is inside round 1: 1 split, 1 table */
  var n = 2, i, gap = 22, pitch = 34, x0 = bw / 2 - (pitch + gap) / 2;
  for (i = 0; i < n; i++) {
    var cx = x0 + i * pitch + (i >= 1 ? gap : 0), cy = 40;
    if (i === cur) el("circle", { cx: cx, cy: cy, r: 11, fill: C.accent }, g);
    else if (i < cur) el("circle", { cx: cx, cy: cy, r: 9, fill: "#8FB0D3" }, g);
    else el("circle", { cx: cx, cy: cy, r: 9, fill: "#fff", stroke: "#B8C4D4", "stroke-width": 2.5 }, g);
  }
}
function epFit(g, s, x, y, w, hMax, fill, sizes) {   /* paragraph text at the biggest size (>= 31 units) whose wrapped lines fit hMax; draws it and returns the y after the last line */
  var i, sz, lh, ls = [""];
  for (i = 0; i < sizes.length; i++) { sz = sizes[i]; lh = Math.round(sz * 1.2); ls = wrapLines(s, w, sz, REG); if (ls.length * lh <= hMax) break; }
  ls.forEach(function (ln, j) { txt(g, ln, x, y + sz * 0.8 + j * lh, { size: "micro", weight: REG, fill: fill }).setAttribute("font-size", sz); });
  return y + ls.length * lh;
}
function epRing(g, x, y, w, h) { el("rect", { x: x, y: y, width: w, height: h, rx: 30, fill: "none", stroke: GLOW, "stroke-width": 7, "pointer-events": "none" }, g); }

/* ---- SPLIT ---- */
function epSetK(e, nk) {
  var s = S.w.s[e]; nk = clampN(nk, 1, KMAX); if (nk === s.k) return;
  var up = nk > s.k; s.k = nk; s.f[nk - 1] = 1; if (up) { s.t = now(); sfx.fold(); tween(460); } else sfx.tick();
  say(nk === 1 ? tr("mSplit1") : tr("cutInto", { k: nk }), "info");
}
function splitDraw(g, bw, bh, e) {
  var ex = EX[e], s = S.w.s[e], k = s.k, a = ex.a, n = ex.n, c = a * k, d = n * k, off = S.closed, hl = S.w.hl || 0;
  var X0 = 52, WW = bw - 104, barY = 66, rB = 258, Hb = Math.max(60, bh - barY - 50 - rB - 66), yLeg = barY + Hb + 14, yB = yLeg + 38 + 14;
  epBar(g, X0, barY, WW, Hb, a, n, k, s.t);
  if (s.t && now() - s.t < 480) tween(60);
  /* legend: the fixed gold outline */
  el("rect", { x: X0 + 4, y: yLeg + 6, width: 52, height: 26, rx: 4, fill: COL_S, stroke: GLOW, "stroke-width": 6 }, g);
  txt(g, tr("legend"), X0 + 74, yLeg + 29, { size: "micro", weight: REG, fill: C.inkSoft, maxw: WW - 90, sizes: ["micro"] });
  /* column 1: the stepper */
  var x1 = 52, w1 = 340, sy = yB + 38;
  txt(g, tr("cut"), x1, yB + 26, { size: "label", fill: C.brand, maxw: w1 });
  if (hl === 1 && !off) epRing(g, x1 - 10, yB - 10, w1 + 20, 162);
  if (hl >= 2 && !off && k < KMAX) epRing(g, x1 + w1 - 104 - 8, sy - 8, 120, 120);
  bbtn(g, "ks-", "fewer parts", x1, sy, 104, 104, "−", function () { epSetK(e, k - 1); }, { kind: "ghost", size: "xl", disabled: off || k <= 1 });
  txt(g, String(k), x1 + w1 / 2, sy + 52 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink });
  bbtn(g, "ks+", "more parts", x1 + w1 - 104, sy, 104, 104, "+", function () { epSetK(e, k + 1); }, { kind: "ghost", size: "xl", disabled: off || k >= KMAX });
  pill2(g, x1, sy + 114, w1, 46, a + " × " + k + " = " + c, { size: "micro", fill: TEAL_PALE, stroke: TEAL_EDGE, ink: TEAL_INK });
  pill2(g, x1, sy + 168, w1, 46, n + " × " + k + " = " + d, { size: "micro", fill: C.accentPale, stroke: "#B8C9DE", ink: C.accentDark });
  /* column 2: the equation and the chain */
  var x2 = 432, cyE = yB + 70;
  frac(g, a + "/" + n, x2 + 90, cyE, 72, C.ink); epSign(g, x2 + 220, cyE, 30, false, C.inkSoft); frac(g, c + "/" + d, x2 + 350, cyE, 72, TEAL_INK);
  var q, cyC = yB + 154 + 50;
  for (q = 1; q <= KMAX; q++) {
    var cx = x2 + 46 + (q - 1) * 116, cur = q === k, past = q < k, gq = grp(g, { opacity: !cur && !past ? 0.6 : null });
    el("rect", { x: cx - 46, y: cyC - 50, width: 92, height: 100, rx: 22, fill: cur ? C.warmPale : past ? TEAL_PALE : "#fff", stroke: cur ? GLOW : past ? TEAL_EDGE : C.hair, "stroke-width": cur ? 5 : 3 }, gq);
    frac(gq, a * q + "/" + n * q, cx, cyC, 40, C.ink);
    el("rect", { x: cx - 52, y: cyC - 52, width: 104, height: 104, fill: "transparent", style: off ? null : "cursor:pointer" }, gq);
    mkTap(gq, "ch" + q, "fraction " + a * q + " over " + n * q, A((function (qq) { return function () { epSetK(e, qq); }; })(q)), off);
    if (q < KMAX) epArrow(g, cx + 58, cyC, C.inkSoft);
  }
  /* column 3: the note */
  var x3 = 908, w3 = bw - 52 - 908, note = k === 1 ? tr("cutNone") : tr("mulNote", { k: k }) + " " + tr("counts", { a: a, b: n, c: c, d: d });
  card(g, x3, yB, w3, rB, { fill: "#fff", flat: true });
  epFit(g, note, x3 + 24, yB + 24, w3 - 48, rB - 48, C.ink, [40, 38, 36, 34, 32, 31]);
}

/* ---- TABLE ---- */
function epType(ch) {
  var t = S.w.t[epIx(stepId())]; if (!t || !t.sel || t.lk[t.sel]) return;
  var s = t.v[t.sel] || "";
  if (ch === "del") s = s.slice(0, -1); else if (s.length < 2) s = (s === "0" ? "" : s) + ch; else return;
  t.v[t.sel] = s; delete t.bad[t.sel]; sfx.tick();
}
__dl("keydown", function (e) {
  if (e.ctrlKey || e.metaKey || e.altKey || !S || S.screen !== "walk" || S.closed || S.guide || epKind(stepId()) !== "table") return;
  if (/^[0-9]$/.test(e.key)) epType(e.key); else if (e.key === "Backspace") epType("del"); else return;
  R.lastAct = now(); invalidate();
});
function judgeTable(ti, w) {
  var T_ = TB[ti], t = w.t[ti], firstBad = null;
  T_.blank.forEach(function (key) {
    if (t.lk[key]) return;
    if (+t.v[key] === epExpect(ti, key) && t.v[key] !== "") t.lk[key] = true; else { t.bad[key] = true; if (firstBad == null) firstBad = +key[0]; }
  });
  if (firstBad == null) { t.sel = null; t.done = 1; return null; }
  t.sel = T_.blank.filter(function (k) { return t.bad[k]; })[0];
  return { m: firstBad, a: T_.a, b: T_.n };
}
function tableDraw(g, bw, bh, ti) {
  var T_ = TB[ti], t = S.w.t[ti], X = 163, cw = [200, 240, 240], gp = 24, rowP = 104, rowH = 92, y0 = 100, hl = S.w.hl || 0, m, f, k0;
  var colX = [X, X + cw[0] + gp, X + cw[0] + cw[1] + 2 * gp];
  [["cMul", 0], ["cNum", 1], ["cDen", 2]].forEach(function (h) { txt(g, tr(h[0]), colX[h[1]] + cw[h[1]] / 2, 82, { size: "micro", anchor: "middle", fill: C.inkSoft, maxw: cw[h[1]] + 20, sizes: ["micro"] }); });
  for (m = 1; m <= KMAX; m++) {
    var yr = y0 + (m - 1) * rowP;
    el("rect", { x: colX[0], y: yr, width: cw[0], height: rowH, rx: 26, fill: TEAL_PALE, stroke: hl === m && !S.closed ? GLOW : TEAL_EDGE, "stroke-width": hl === m && !S.closed ? 7 : 3 }, g);
    txt(g, "× " + m, colX[0] + cw[0] / 2, yr + rowH / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: TEAL_INK });
    ["n", "d"].forEach(function (fk, fi) {
      var key = m + fk, val = fk === "n" ? T_.a * m : T_.n * m, cx0 = colX[fi + 1], isBlank = T_.blank.indexOf(key) >= 0, cg = grp(g, {});
      if (!isBlank) {
        el("rect", { x: cx0, y: yr, width: cw[fi + 1], height: rowH, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, cg);
        txt(cg, String(val), cx0 + cw[fi + 1] / 2, yr + rowH / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink });
        return;
      }
      var ok = !!t.lk[key], shown = ok && !!t.rv[key], bad = !!t.bad[key], sel = t.sel === key && !ok, typed = t.v[key] || "";
      el("rect", { x: cx0, y: yr, width: cw[fi + 1], height: rowH, rx: 22, fill: shown ? C.accentPale : ok ? C.goodPale : bad ? "#FBE9E5" : "#fff", stroke: shown ? C.accent : ok ? C.good : bad ? C.coral : sel ? C.purple : "#9AA7B8", "stroke-width": sel ? 7 : 4, "stroke-dasharray": !ok && !bad && !sel ? "12 9" : null }, cg);
      txt(cg, ok ? String(val) : (typed || "?"), cx0 + cw[fi + 1] / 2, yr + rowH / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: shown ? C.accentDark : ok ? C.goodDark : typed ? C.ink : "#B8C4D4" });
      if (ok && !shown) { el("circle", { cx: cx0 + cw[fi + 1] - 26, cy: yr + 26, r: 18, fill: C.good, "pointer-events": "none" }, cg); tickMark(cg, cx0 + cw[fi + 1] - 26, yr + 27, 16, "#fff"); }
      else if (bad && !ok) { el("circle", { cx: cx0 + cw[fi + 1] - 26, cy: yr + 26, r: 18, fill: C.coral, "pointer-events": "none" }, cg); txt(cg, "!", cx0 + cw[fi + 1] - 26, yr + 38, { size: "micro", anchor: "middle", fill: "#fff" }).setAttribute("pointer-events", "none"); }
      el("rect", { x: cx0 - 4, y: yr - 6, width: cw[fi + 1] + 8, height: rowH + 12, fill: "transparent", style: ok || S.closed ? null : "cursor:pointer" }, cg);
      mkTap(cg, "c" + key, (fk === "n" ? "numerator" : "denominator") + " ×" + m, A(function () { if (t.lk[key]) return; t.sel = key; sfx.tick(); }), ok || S.closed);
    });
  }
  /* the keypad (replaced by the result once the round is checked) */
  var kx = X + cw[0] + cw[1] + cw[2] + 2 * gp + 90, ky = 62;
  if (!S.closed) {
    [["1", "2", "3"], ["4", "5", "6"], ["7", "8", "9"], ["del", "0", ""]].forEach(function (row, r) {
      row.forEach(function (d, c) {
        if (!d) return;
        var bx = kx + c * 112, by = ky + r * 104;
        if (d === "del") { var b = bbtn(g, "kdel", "delete", bx, by, 104, 96, null, function () { epType("del"); }, { kind: "ghost", disabled: !t.sel }); epBack(b, bx + 52, by + 48, C.accent); }
        else bbtn(g, "k" + d, "digit " + d, bx, by, 104, 96, d, function () { epType(d); }, { kind: "ghost", size: "xl", disabled: !t.sel });
      });
    });
  } else {
    var kw = 328, kh = 408;
    var rv = !!t.rev;   /* a table the child did not get right shows the rule, never "All correct!" */
    el("rect", { x: kx, y: ky, width: kw, height: kh, rx: 26, fill: rv ? C.accentPale : C.goodPale, stroke: rv ? C.accent : C.good, "stroke-width": 3 }, g);
    el("circle", { cx: kx + 50, cy: ky + 56, r: 30, fill: rv ? C.accent : C.good }, g);
    if (rv) txt(g, "i", kx + 50, ky + 56 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: "#fff" }); else tickMark(g, kx + 50, ky + 58, 28, "#fff");
    epFit(g, tr(rv ? "wMul" : "tOk"), kx + 24, ky + 104, kw - 48, kh - 104 - 24, C.ink, [36, 34, 32, 31]);
  }
}

/* ---- COMPARE ---- */
function barRow(g, x, y, W, H, a, b, col) {
  var i;
  el("rect", { x: x, y: y, width: W, height: H, fill: "#fff" }, g);
  el("rect", { x: x, y: y, width: W * a / b, height: H, fill: col }, g);
  for (i = 1; i < b; i++) el("line", { x1: x + i * W / b, x2: x + i * W / b, y1: y, y2: y + H, stroke: C.ink, "stroke-opacity": 0.55, "stroke-width": 3 }, g);
  el("rect", { x: x, y: y, width: W, height: H, fill: "none", stroke: C.ink, "stroke-width": 6 }, g);
}
function cmpDraw(g, bw, bh, pi) {
  var p = PR[pi], E = eqv(p), done = S.closed, X0 = 70, cx = bw / 2, cyH = 108, y1 = 196, H = 50, y2 = 276;
  txt(g, tr("pairN", { i: pi + 1, n: PR.length }), X0, 80, { size: "micro", weight: REG, fill: C.inkSoft });
  frac(g, p[0] + "/" + p[1], cx - 200, cyH, 68, TEAL_INK); frac(g, p[2] + "/" + p[3], cx + 200, cyH, 68, "#B8481E");
  if (done) epSign(g, cx, cyH, 34, !E, E ? C.goodDark : C.coralDark); else txt(g, "?", cx, cyH + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.inkSoft });
  if (!done) {
    el("rect", { x: X0, y: y1 - 6, width: bw - 2 * X0, height: y2 + H - y1 + 12, rx: 24, fill: "none", stroke: "#D8CDB4", "stroke-width": 4, "stroke-dasharray": "14 10" }, g);
    txt(g, tr("barsWait"), cx, (y1 + y2 + H) / 2 + T.label * 0.35, { size: "label", anchor: "middle", fill: C.inkSoft, weight: REG, maxw: bw - 2 * X0 - 40, sizes: ["label", "micro"] });
    return;
  }
  var BX = X0 + 120, BW = bw - X0 - BX, ex = epExplain(p), i, uniq = E ? [p[0] / p[1]] : [p[0] / p[1], p[2] / p[3]];
  frac(g, p[0] + "/" + p[1], X0 + 46, y1 + H / 2, 36, TEAL_INK); frac(g, p[2] + "/" + p[3], X0 + 46, y2 + H / 2, 36, "#B8481E");
  barRow(g, BX, y1, BW, H, p[0], p[1], COL_S); barRow(g, BX, y2, BW, H, p[2], p[3], COL_A);
  for (i = 0; i < uniq.length; i++) el("line", { x1: BX + BW * uniq[i], x2: BX + BW * uniq[i], y1: y1 - 14, y2: y2 + H + 14, stroke: C.ink, "stroke-width": 4, "stroke-dasharray": "9 8" }, g);
  if (ex) {
    var cy0 = y2 + H + 28, ch = bh - 36 - cy0;
    el("rect", { x: X0, y: cy0, width: bw - 2 * X0, height: ch, rx: 22, fill: E ? C.goodPale : "#FFF1EC", stroke: E ? C.good : C.coral, "stroke-width": 3 }, g);
    epFit(g, ex, X0 + 28, cy0 + 14, bw - 2 * X0 - 56, ch - 28, C.ink, [38, 36, 34, 32, 31]);
  }
}

/* ---- the engine ---- */
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    if (r.k === "main") return { s: EX.map(function () { return { k: 1, f: [1, 0, 0, 0], t: 0 }; }), t: TB.map(function (T_) { return { v: {}, lk: {}, bad: {}, sel: T_.blank[0], done: 0, rv: {}, rev: 0 }; }), hl: 0 };
    return {};
  },
  task: function (r, id) { var k = epKind(id); return tr(k === "split" ? "tSplit" : k === "table" ? "tTable" : "tCmp"); },
  say: function (r, id) { var k = epKind(id); return tr(k === "split" ? "sSplit" : k === "table" ? "sTable" : "sCmp"); },
  ready: function (r, id, w) {
    var k = epKind(id);
    if (k === "split") { var f = w.s[epIx(id)].f; return !!(f[1] && f[2] && f[3]); }
    var ti = epIx(id), t = w.t[ti];
    return TB[ti].blank.every(function (key) { return t.lk[key] || (t.v[key] != null && t.v[key] !== ""); });
  },
  judge: function (r, id, w) { return epKind(id) === "table" ? judgeTable(epIx(id), w) : null; },
  reveal: function (r, id, w) {   /* two misses: the boxes are filled in for the child and marked as SHOWN, never as right */
    if (epKind(id) === "table") { var t = w.t[epIx(id)]; TB[epIx(id)].blank.forEach(function (key) { if (!t.lk[key]) t.rv[key] = 1; }); t.rev = 1; }
    this.solve(r, id, w);
  },
  pick: function (r, id) { var o = [tr("eqYes"), tr("eqNo")]; return { opts: o, ans: eqv(PR[epIx(id)]) ? o[0] : o[1] }; },
  truth: function (r) {
    if (r.k === "main") return EX.map(function (e) { return epChain(e.a, e.n); }).concat(TB.map(function (T_) { return epChain(T_.a, T_.n); })).join("; ");
    var p = PR[epIx(r.steps[0])]; return p[0] + "/" + p[1] + (eqv(p) ? " = " : " ≠ ") + p[2] + "/" + p[3];
  },
  msg: function (r, id, kind, j) {
    var k = epKind(id);
    if (k === "split") return tr("rSplit");
    if (k === "table") return kind === "right" ? tr("rTable") : kind === "ans" ? tr("aTable", { c: epChain(TB[epIx(id)].a, TB[epIx(id)].n) }) : tr("mTable", j || { m: 2, a: 1, b: 3 });
    var E = eqv(PR[epIx(id)]);
    return kind === "right" ? tr(E ? "rCmpE" : "rCmpN") : kind === "ans" ? tr(E ? "aCmpE" : "aCmpN") : tr("mCmp");
  },
  hints: function (r, id, w) {
    var k = epKind(id), i = epIx(id);
    if (k === "split") return [tr("hSplit1"), tr("hSplit2"), tr("hSplit3")];
    if (k === "table") return [tr("hTable1"), tr("hTable2"), tr("hTable3", { m: epOpenRow(i, w.t[i]), a: TB[i].a, b: TB[i].n })];
    var rel = epRel(PR[i]);
    return [tr("hCmp1"), tr("hCmp2"), rel ? tr("hCmp3a", rel) : tr("hCmp3b", { x: PR[i][0], X: PR[i][2] })];
  },
  working: function (r) {
    if (r.k === "main") return [epChain(1, 3), tr("wMul")];
    var p = PR[epIx(r.steps[0])], ex = epExplain(p);
    return [p[0] + "/" + p[1] + (eqv(p) ? " = " : " ≠ ") + p[2] + "/" + p[3]].concat(ex ? [ex] : []);
  },
  snap: function (r, w, id) {
    var k = epKind(id), i = epIx(id);
    if (k === "split") return { whole: EX[i].a + "/" + EX[i].n, cutInto: w.s[i].k, found: w.s[i].f.slice() };
    if (k === "table") return { tableOf: TB[i].a + "/" + TB[i].n, entered: JSON.parse(JSON.stringify(w.t[i].v)), locked: Object.keys(w.t[i].lk) };
    return { pair: PR[i].slice() };
  },
  solve: function (r, id, w) {
    var k = epKind(id), i = epIx(id);
    if (k === "split") { w.s[i].k = KMAX; w.s[i].f = [1, 1, 1, 1]; w.s[i].t = 1; }
    if (k === "table") { var t = w.t[i]; TB[i].blank.forEach(function (key) { t.v[key] = String(epExpect(i, key)); t.lk[key] = true; }); t.bad = {}; t.sel = null; t.done = 1; }
  },
  wrong: function (r, id, w) {
    if (epKind(id) !== "table") return;
    var i = epIx(id), t = w.t[i]; TB[i].blank.forEach(function (key) { if (!t.lk[key]) { t.v[key] = String(epExpect(i, key) + 1); delete t.bad[key]; } });
  },
  onStep: function (r, id, w) {   /* the pill keeps the "right" message for a moment, then shows what to do in the new step */
    w.hl = 0; var at = S.pill.at, ms = S.pill.kind === "good" ? 1800 : 6000;   /* a "right" message goes after a moment; a revealed answer stays longer */
    later(ms, function () { if (S.screen === "walk" && !S.closed && S.pill.at === at) { say(stageSay()); invalidate(); } });
  },
  onHint: function (r, id, w, rung) {
    var k = epKind(id);
    if (k === "split") w.hl = rung + 1;
    if (k === "table") w.hl = rung >= 2 ? epOpenRow(epIx(id), w.t[epIx(id)]) : 0;
  },
  introArt: function (g, x, y, w, h) {   /* the idea, with no numbers: a whole in 3 parts (1 shaded), then every part cut in two; the shaded part keeps its outline */
    var bx = x + 50, bwd = w - 100, hh = 84;
    epBar(g, bx, y + 56, bwd, hh, 1, 3, 1, 0);
    epArrow(g, x + w / 2, y + 180, C.inkSoft);
    epBar(g, bx, y + 220, bwd, hh, 1, 3, 2, 0);
  },
  geo: function () { return { step: stepId() }; },
  draw: function (g, bw, bh) {
    var id = stepId(), k = epKind(id);
    if (RR[S.i].k === "main") epPips(g, bw, S.closed ? 2 : S.si);
    if (k === "split") return splitDraw(g, bw, bh, epIx(id));
    if (k === "table") return tableDraw(g, bw, bh, epIx(id));
    return cmpDraw(g, bw, bh, epIx(id));
  },
  pillKeys: { sSplit: 0, cutInto: { k: 4 }, mSplit1: 0, rSplit: 0, sTable: 0, rTable: 0, mTable: { m: 4, a: 2, b: 5 }, aTable: { c: "2/5 = 4/10 = 6/15 = 8/20" }, sCmp: 0, rCmpE: 0, rCmpN: 0, mCmp: 0, aCmpE: 0, aCmpN: 0,
    hSplit1: 0, hSplit2: 0, hSplit3: 0, hTable1: 0, hTable2: 0, hTable3: { m: 4, a: 2, b: 5 }, hCmp1: 0, hCmp2: 0, hCmp3a: { x: 3, m: 3, X: 9, y: 4, Y: 12 }, hCmp3b: { x: 2, X: 3 } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "equal_parts_splitter" });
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
