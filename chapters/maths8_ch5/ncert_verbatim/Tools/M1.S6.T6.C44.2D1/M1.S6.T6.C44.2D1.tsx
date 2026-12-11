// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch5_viral_newtools/class8_ch5_dot_grid_even_pairs.html ("Dot Grid: Pairs of Even Numbers", M1.S6.T6.C44.2D1; the HTML's own id was class8_ch5_dot_grid_even_pairs).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S6.T6.C44.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Dot Grid: Pairs of Even Numbers board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Dot Grid: Pairs of Even Numbers"></svg>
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
/* Dot Grid: Pairs of Even Numbers · M1.S6.T6.C44.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 5.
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
var TOOL_ID = "M1.S6.T6.C44.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch5:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Dot Grid: Pairs of Even Numbers
// KEY: dot_grid_even_pairs
// PICS: hero_dotgrid

/* NCERT Ganita Prakash Grade 8 ch 5 "Number Play": every even number is 4p (full rows of four) or 4p + 2 (full rows and a loose pair).
   Learning object: two stacks of dots on a grid four columns wide. Type a number into a slot, its dots fill rows of four from the top (the
   short last row is drawn in another colour), press Join: stack B slides under stack A, the dots re-pack, and two loose pairs close one new row. */
Object.assign(STR, {
  title: ["Dot Grid: Pairs of Even Numbers", "डॉट ग्रिड: सम संख्याओं के जोड़े", "ડોટ ગ્રિડ: બેકી સંખ્યાઓની જોડી"],
  blurb: ["Lay even numbers in rows of four. Then join them.", "सम संख्याओं को चार-चार की पंक्ति में रखो। फिर जोड़ो।", "બેકી સંખ્યાઓને ચાર-ચારની હરોળમાં મૂકો. પછી જોડો."],
  finishTitle: ["Even numbers in rows of four", "चार की पंक्तियों में सम संख्याएँ", "ચારની હરોળમાં બેકી સંખ્યાઓ"],
  tLay: ["Type {a} and {b} in the two slots.", "दोनों खानों में {a} और {b} लिखो।", "બંને ખાનામાં {a} અને {b} લખો."],
  tPred: ["Before you join: full rows only, or dots left?", "जोड़ने से पहले: सिर्फ़ पूरी पंक्तियाँ या कुछ बिंदु बचेंगे?", "જોડતા પહેલાં: ફક્ત પૂરી હરોળ કે થોડાં ટપકાં વધશે?"],
  tJoinRows: ["Press Join. Type how many full rows there are.", "जोड़ें दबाओ। पूरी पंक्तियों की संख्या लिखो।", "જોડો દબાવો. પૂરી હરોળની સંખ્યા લખો."],
  tJoinLeft: ["Press Join. Type how many dots are left over.", "जोड़ें दबाओ। बचे हुए बिंदुओं की संख्या लिखो।", "જોડો દબાવો. વધેલાં ટપકાંની સંખ્યા લખો."],
  tJoinRem: ["Press Join. Type the remainder on dividing by 4.", "जोड़ें दबाओ। 4 से भाग देने पर शेषफल लिखो।", "જોડો દબાવો. 4 વડે ભાગતાં શેષ લખો."],
  tSort: ["Sort each number into 4p or 4p + 2.", "हर संख्या को 4p या 4p + 2 में छाँटो।", "દરેક સંખ્યાને 4p કે 4p + 2 માં અલગ પાડો."],
  tFind: ["Type two even numbers that add to 30.", "दो सम संख्याएँ लिखो जिनका योग 30 हो।", "બે બેકી સંખ્યાઓ લખો જેનો સરવાળો 30 થાય."],
  tTypes: ["Which types are your two numbers?", "तुम्हारी दोनों संख्याएँ किस प्रकार की हैं?", "તમારી બંને સંખ્યાઓ કયા પ્રકારની છે?"],
  tRem: ["4p + 2 divided by 4 leaves what remainder?", "4p + 2 को 4 से भाग देने पर शेषफल क्या बचता है?", "4p + 2 ને 4 વડે ભાગતાં શેષ કેટલી વધે?"],
  tJoin1: ["Press Join to put {a} and {b} together.", "{a} और {b} को साथ रखने के लिए जोड़ें दबाओ।", "{a} અને {b} ને સાથે મૂકવા જોડો દબાવો."],
  tLeft: ["Next {c} joins the stack. How many dots are left over?", "अब {c} जुड़ेगा। कितने बिंदु बचेंगे?", "હવે {c} જોડાશે. કેટલાં ટપકાં વધશે?"],
  oFull: ["Full rows only", "सिर्फ़ पूरी पंक्तियाँ", "ફક્ત પૂરી હરોળ"], oLeft: ["Some dots left over", "कुछ बिंदु बचेंगे", "થોડાં ટપકાં વધશે"],
  oBoth4: ["Both 4p", "दोनों 4p", "બંને 4p"], oBoth42: ["Both 4p + 2", "दोनों 4p + 2", "બંને 4p + 2"], oOne: ["One 4p, one 4p + 2", "एक 4p, एक 4p + 2", "એક 4p, એક 4p + 2"],
  sayLay: ["Tap a slot, then type an even number.", "खाने पर दबाओ, फिर सम संख्या लिखो।", "ખાના પર ટેપ કરો, પછી બેકી સંખ્યા લખો."],
  sayFind: ["Make 30 from two even numbers.", "दो सम संख्याओं से 30 बनाओ।", "બે બેકી સંખ્યાથી 30 બનાવો."],
  sayPred: ["Think first. Then pick.", "पहले सोचो। फिर चुनो।", "પહેલાં વિચારો. પછી પસંદ કરો."],
  sayJoin: ["Press Join and watch the dots.", "जोड़ें दबाओ और बिंदु देखो।", "જોડો દબાવો અને ટપકાં જુઓ."],
  saySort: ["Tap a number, then tap its box.", "संख्या पर दबाओ, फिर उसके डिब्बे पर।", "સંખ્યા પર ટેપ કરો, પછી તેના ડબ્બા પર."],
  sayTypes: ["Read the labels under the stacks.", "ढेरों के नीचे के लेबल पढ़ो।", "ઢગલાની નીચેનાં લેબલ વાંચો."],
  sayRem: ["Look at the short last row.", "छोटी आख़िरी पंक्ति को देखो।", "ટૂંકી છેલ્લી હરોળ જુઓ."],
  mDone: ["Joined! Look at the stack.", "जुड़ गया! ढेर को देखो।", "જોડાઈ ગયું! ઢગલો જુઓ."],
  mPairs: ["Two loose pairs make one new row!", "दो अलग जोड़े मिलकर एक नई पंक्ति!", "બે છૂટી જોડી મળીને એક નવી હરોળ!"],
  mCap: ["Use numbers up to {m}.", "{m} तक की संख्याएँ लिखो।", "{m} સુધીની સંખ્યાઓ લખો."],
  mPickFirst: ["Tap a number first.", "पहले संख्या पर दबाओ।", "પહેલાં સંખ્યા પર ટેપ કરો."],
  rLay: ["Laid out: {a} and {b}.", "{a} और {b} रखे गए।", "{a} અને {b} મૂક્યા."],
  missOdd: ["Use even numbers only.", "सिर्फ़ सम संख्याएँ लिखो।", "ફક્ત બેકી સંખ્યાઓ લખો."],
  missLay: ["Put {a} and {b} in the slots.", "खानों में {a} और {b} रखो।", "ખાનામાં {a} અને {b} મૂકો."],
  ansLay: ["Here are {a} and {b}.", "ये रहे {a} और {b}।", "આ રહ્યા {a} અને {b}."],
  rFind: ["{a} + {b} = 30. Well found!", "{a} + {b} = 30। बहुत बढ़िया!", "{a} + {b} = 30. બહુ સરસ!"],
  missSum: ["{a} + {b} = {s}. We need 30.", "{a} + {b} = {s}। 30 चाहिए।", "{a} + {b} = {s}. 30 જોઈએ."],
  ansFind: ["For example 14 + 16 = 30.", "जैसे 14 + 16 = 30।", "જેમ કે 14 + 16 = 30."],
  rPred: ["Good thinking! Now join them.", "बढ़िया सोच! अब जोड़ो।", "સરસ વિચાર! હવે જોડો."],
  missPred: ["Look at the loose dots below.", "नीचे के अलग बिंदु देखो।", "નીચેનાં છૂટાં ટપકાં જુઓ."],
  ansPred: ["The joined stack is shown.", "जुड़ा हुआ ढेर दिखाया है।", "જોડાયેલો ઢગલો બતાવ્યો છે."],
  rLeft: ["Right! Dots left: {d}.", "सही! बचे बिंदु: {d}।", "સાચું! વધેલાં ટપકાં: {d}."],
  missLeft: ["Count the loose pairs again.", "अलग जोड़ों को फिर गिनो।", "છૂટી જોડી ફરી ગણો."],
  rTypes: ["Yes! One of each type.", "हाँ! हर प्रकार की एक।", "હા! દરેક પ્રકારની એક."],
  missTypes: ["Check the label under each stack.", "हर ढेर के नीचे का लेबल देखो।", "દરેક ઢગલાની નીચેનું લેબલ જુઓ."],
  ansTypes: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  rRem: ["Right! Always 2 dots left.", "सही! हमेशा 2 बिंदु बचते हैं।", "સાચું! હંમેશા 2 ટપકાં વધે છે."],
  missRem: ["Look at the short last row.", "छोटी आख़िरी पंक्ति को देखो।", "ટૂંકી છેલ્લી હરોળ જુઓ."],
  rJoin: ["Correct! You read it well.", "सही! तुमने ठीक पढ़ा।", "સાચું! તમે બરાબર વાંચ્યું."],
  missJoin: ["Not quite. Read the dots again.", "ठीक नहीं। बिंदु फिर पढ़ो।", "બરાબર નથી. ટપકાં ફરી વાંચો."],
  ansJoin: ["The answer is on the board.", "उत्तर बोर्ड पर दिखाया है।", "જવાબ બોર્ડ પર બતાવ્યો છે."],
  rSort: ["All sorted correctly!", "सब सही छँट गए!", "બધાં સાચાં અલગ પડ્યાં!"],
  missSort: ["{n} is in the wrong box.", "{n} गलत डिब्बे में है।", "{n} ખોટા ડબ્બામાં છે."],
  ansSort: ["Sorted. Read the labels.", "छाँट दिए। लेबल पढ़ो।", "અલગ પાડ્યાં. લેબલ વાંચો."],
  rJoin1: ["{a} + {b} = {s}. Full rows!", "{a} + {b} = {s}। पूरी पंक्तियाँ!", "{a} + {b} = {s}. પૂરી હરોળ!"],
  hLay1: ["Tap slot A and type the first number.", "खाना A दबाओ, पहली संख्या लिखो।", "ખાનું A દબાવો, પહેલી સંખ્યા લખો."],
  hLay2: ["Then tap slot B for the second one.", "फिर दूसरी के लिए खाना B दबाओ।", "પછી બીજી માટે ખાનું B દબાવો."],
  hLay3: ["Type {a} and {b}. Both are even.", "{a} और {b} लिखो। दोनों सम हैं।", "{a} અને {b} લખો. બંને બેકી છે."],
  hPr1: ["How many dots are left in each stack?", "हर ढेर में कितने बिंदु बचे हैं?", "દરેક ઢગલામાં કેટલાં ટપકાં વધ્યાં?"],
  hPr2: ["Do the loose rows make a whole row?", "क्या अलग पंक्तियाँ मिलकर पूरी बनेंगी?", "શું છૂટી હરોળ મળીને પૂરી થશે?"],
  hPr3: ["Two loose pairs of 2 make 4 dots.", "2-2 के दो जोड़े मिलकर 4 बिंदु बनाते हैं।", "2-2 ની બે જોડી મળીને 4 ટપકાં થાય."],
  hJn1: ["Press Join: stack B slides under A.", "जोड़ें दबाओ: ढेर B नीचे सरकेगा।", "જોડો દબાવો: ઢગલો B નીચે સરકશે."],
  hJn2: ["Count the rows of four, then the extras.", "चार की पंक्तियाँ गिनो, फिर बचे बिंदु।", "ચારની હરોળ ગણો, પછી વધેલાં ટપકાં."],
  hJn3: ["Dots in the short last row are left over.", "छोटी आख़िरी पंक्ति के बिंदु बचे हैं।", "ટૂંકી છેલ્લી હરોળનાં ટપકાં વધેલાં છે."],
  hSo1: ["Tap a number to lay out its dots.", "संख्या पर दबाओ, बिंदु दिखेंगे।", "સંખ્યા પર ટેપ કરો, ટપકાં દેખાશે."],
  hSo2: ["Is there a short last row of dots?", "क्या आख़िर में छोटी पंक्ति है?", "શું છેલ્લે ટૂંકી હરોળ છે?"],
  hSo3: ["No short row: 4p. A pair left: 4p + 2.", "छोटी पंक्ति नहीं: 4p। जोड़ा बचे: 4p + 2।", "ટૂંકી હરોળ નહીં: 4p. જોડી વધે: 4p + 2."],
  hFi1: ["Pick one even number below 30.", "30 से छोटी एक सम संख्या चुनो।", "30 થી નાની એક બેકી સંખ્યા લો."],
  hFi2: ["The other one is 30 minus the first.", "दूसरी संख्या 30 में से पहली घटाकर है।", "બીજી સંખ્યા 30 માંથી પહેલી બાદ કરતાં."],
  hFi3: ["Try 14 and 16. Do they add to 30?", "14 और 16 आज़माओ। क्या योग 30 है?", "14 અને 16 અજમાવો. સરવાળો 30 છે?"],
  hTy1: ["Read the label under each stack.", "हर ढेर के नीचे का लेबल पढ़ो।", "દરેક ઢગલાની નીચેનું લેબલ વાંચો."],
  hTy2: ["Do two of the same type add to 30?", "क्या एक प्रकार की दो संख्याओं से 30 बनता है?", "શું એક જ પ્રકારની બે સંખ્યાથી 30 બને?"],
  hTy3: ["Same types give 4p. 30 is not 4p.", "एक-सी प्रकार से 4p बनता है। 30, 4p नहीं।", "સરખા પ્રકારથી 4p બને. 30, 4p નથી."],
  hRm1: ["Look at the dots in the last row.", "आख़िरी पंक्ति के बिंदु देखो।", "છેલ્લી હરોળનાં ટપકાં જુઓ."],
  hRm2: ["How many dots does 4p + 2 leave?", "4p + 2 में कितने बिंदु बचते हैं?", "4p + 2 માં કેટલાં ટપકાં વધે?"],
  join: ["Join", "जोड़ें", "જોડો"], rowsW: ["Full rows", "पूरी पंक्तियाँ", "પૂરી હરોળ"], leftW: ["Left over", "बचे बिंदु", "વધેલાં ટપકાં"], remW: ["Remainder ÷ 4", "शेषफल ÷ 4", "શેષ ÷ 4"],
  yourAns: ["Your answer", "तुम्हारा उत्तर", "તમારો જવાબ"], notEven: ["not even", "सम नहीं", "બેકી નથી"],
  sortedN: ["Sorted: {n} of 4", "छाँटे: 4 में से {n}", "અલગ પાડ્યાં: 4 માંથી {n}"], sTap: ["Tap a number", "संख्या पर दबाओ", "સંખ્યા પર ટેપ કરો"],
  capA: ["full rows only", "सिर्फ़ पूरी पंक्तियाँ", "ફક્ત પૂરી હરોળ"], capB: ["2 dots left over", "2 बिंदु बचे", "2 ટપકાં વધે"],
  wLoose: ["Two loose pairs make one more full row.", "दो अलग जोड़े मिलकर एक और पूरी पंक्ति बनाते हैं।", "બે છૂટી જોડી મળીને એક વધુ પૂરી હરોળ બનાવે છે."],
  wLeft: ["{x} dots left over, so the remainder is {x}.", "{x} बिंदु बचे, इसलिए शेषफल {x} है।", "{x} ટપકાં વધ્યાં, તેથી શેષ {x} છે."],
  wNone: ["No dots left over, so the remainder is 0.", "कोई बिंदु नहीं बचा, इसलिए शेषफल 0 है।", "એકેય ટપકું વધ્યું નથી, તેથી શેષ 0 છે."],
  wOnly: ["Only {n} is 4p. The others are 4p + 2.", "सिर्फ़ {n}, 4p है। बाकी 4p + 2 हैं।", "ફક્ત {n}, 4p છે. બાકીની 4p + 2 છે."],
  wFind: ["30 leaves remainder 2, so one number is 4p and the other is 4p + 2.", "30 पर शेषफल 2 बचता है, इसलिए एक संख्या 4p और दूसरी 4p + 2 है।", "30 માં શેષ 2 વધે છે, તેથી એક સંખ્યા 4p અને બીજી 4p + 2 છે."],
  wRem: ["Every 4p + 2 leaves 2 dots: remainder 2.", "हर 4p + 2 में 2 बिंदु बचते हैं: शेषफल 2।", "દરેક 4p + 2 માં 2 ટપકાં વધે છે: શેષ 2."]
});

var RR = [
  { steps: ["lay", "pickPred", "join"], a: 12, b: 16, ask: "rows", rows: 7 },
  { steps: ["lay", "pickPred", "join"], a: 6, b: 10, ask: "rows", swap: true, rows: 5 },
  { steps: ["lay", "pickPred", "join"], a: 4, b: 6, ask: "left", rows: 4 },
  { steps: ["sort", "pickRem"], sort: [18, 22, 36, 42], show: [36, 22], rows: 9 },
  { steps: ["find", "pickTypes", "join"], sum: 30, ask: "rem", rows: 8 },
  { steps: ["join1", "pickLeft", "join2"], a: 6, b: 10, c: 14, ask: "rem", rows: 8 }
];

var DG_M = 44, DG_ZW = 190, DG_JW = 120, DG_GAP = 10, DG_SW = 2 * DG_ZW + DG_JW + 2 * DG_GAP, DG_CARDW = 370, DG_JOIN_MS = 1900;
var DG_COL = { A: "#4E81B6", B: "#1F9E9E", loose: "#D9604C", band: "#EAF1FA", bandLoose: "#FBE3DE" };
var DG = { zA: null, zB: null, join: null, tiles: [] };

function dgV(s) { var n = parseInt(s, 10); return isNaN(n) ? null : n; }
function dgEven(n) { return n != null && n >= 2 && n % 2 === 0; }
function dgKind(n) { return n % 4 === 0 ? "4p" : "4p + 2"; }
function dgForm(n) { return n + " = 4 × " + Math.floor(n / 4) + (n % 4 ? " + " + (n % 4) : ""); }
function dgIsJoin(id) { return id.indexOf("join") === 0; }
function dgIsAns(id) { return id === "join" || id === "join2"; }
function dgTarget(r) {   /* the number the join step asks for, from the card's own numbers (or the child's pair for the sum card) */
  var n = r.sum ? r.sum : r.c ? r.a + r.b + r.c : r.a + r.b;
  return r.ask === "rows" ? Math.floor(n / 4) : n % 4;
}
function dgT(w) {   /* 0..1 progress of the join animation; -1 while the stacks are apart */
  var t0 = w.joined ? w.joinAt : w.peek ? w.peekAt : 0;
  return t0 ? clampN((now() - t0) / DG_JOIN_MS, 0, 1) : -1;
}
function dgJoin() {
  var w = S.w, r = roundOf(), a = dgV(w.sa), b = dgV(w.sb);
  if (w.joined || !dgEven(a) || !dgEven(b)) return;
  w.joined = true; w.joinAt = now(); tween(DG_JOIN_MS + 80); sfx.fold();
  say(r.ask === "rows" && a % 4 + b % 4 === 4 ? tr("mPairs") : tr("mDone"), "info");
}
function dgKey(d) {
  var w = S.w, id = stepId(), k;
  if (dgIsAns(id)) {
    if (d === "back") w.ans = w.ans.slice(0, -1);
    else if (w.ans.length < 2) w.ans += d;
    sfx.tick(); return;
  }
  k = w.focus === "b" ? "sb" : "sa";
  if (d === "back") { w[k] = w[k].slice(0, -1); sfx.tick(); return; }
  var cap = id === "find" ? 28 : 48, nv = w[k] + d;
  if (w[k] === "" && d === "0") return;
  if (w[k].length >= 2) { softMiss(tr("mCap", { m: cap })); return; }
  if (+nv > cap) { softMiss(tr("mCap", { m: cap })); return; }
  w[k] = nv; sfx.tick();
  if (k === "sa" && (nv.length === 2 || +nv * 10 > cap) && w.sb === "") w.focus = "b";
}

/* ---- the dots ---- */
function dgPlan(a, b) {   /* where each dot ends up: full-row dots first (A then B), then A's loose pair, then B's loose pair */
  var la = a % 4, lb = b % 4, fa = a - la, fb = b - lb;
  return { la: la, lb: lb, fa: fa, fb: fb,
    kA: function (i) { return i < fa ? i : fa + fb + (i - fa); },
    kB: function (j) { return j < fb ? fa + j : fa + fb + la + (j - fb); } };
}
function dgGridPos(G, k) { return [G.ax + (k % 4) * G.p, G.y0 + Math.floor(k / 4) * G.p]; }
function dgDot(g, p, rd, col, ring) {
  if (ring) el("circle", { cx: p[0], cy: p[1], r: rd + 4, fill: "none", stroke: C.good, "stroke-width": 3 }, g);
  el("circle", { cx: p[0], cy: p[1], r: rd, fill: col, stroke: "#fff", "stroke-width": 1.5 }, g);
}
function dgBands(g, n, ax, y0, p, hiRow) {   /* a tinted band per full row, a dashed coral band for the short last row */
  var q = Math.floor(n / 4), i;
  for (i = 0; i < q; i++) el("rect", { x: ax - p / 2 + 2, y: y0 + i * p - p / 2 + 2, width: 4 * p - 4, height: p - 4, rx: p * 0.3, fill: i === hiRow ? C.goodPale : DG_COL.band, stroke: i === hiRow ? C.good : "none", "stroke-width": 3 }, g);
  if (n % 4) el("rect", { x: ax - p / 2 + 2, y: y0 + q * p - p / 2 + 2, width: (n % 4) * p - 4, height: p - 4, rx: p * 0.3, fill: DG_COL.bandLoose, stroke: DG_COL.loose, "stroke-width": 2.5, "stroke-dasharray": "7 6" }, g);
}
function dgOneStack(g, n, ax, y0, p, col) {   /* a still stack: bands, then dots (loose ones coral) */
  var q = Math.floor(n / 4) * 4, i; dgBands(g, n, ax, y0, p, -1);
  for (i = 0; i < n; i++) dgDot(g, [ax + (i % 4) * p, y0 + Math.floor(i / 4) * p], p * 0.36, i >= q ? DG_COL.loose : col, false);
}
function dgLabel(g, cx, bh, n, G) {   /* the form of a stack, right under its last row */
  if (!dgEven(n)) return;
  var ly = Math.min(bh - 88, G.y0 + Math.ceil(n / 4) * G.p - G.p / 2 + 46);
  txt(g, dgKind(n), cx, ly, { size: "label", anchor: "middle", fill: n % 4 ? C.coralDark : C.accentDark });
  txt(g, "p = " + Math.floor(n / 4), cx, ly + 40, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft });
}
function dgSlot(g, z, letter, s, tap, key, w, bad) {
  var foc = tap && w.focus === key, b;
  if (tap) b = bbtn(g, "slot:" + key, "number " + letter, z.x, z.y, DG_ZW, 104, null, function () { S.w.focus = key; sfx.tick(); }, { kind: "ghost", selected: foc, dim: false });
  else { b = grp(g, {}); el("rect", { x: z.x, y: z.y, width: DG_ZW, height: 104, rx: 26, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, b); }
  if (foc) el("rect", { x: z.x + 3, y: z.y + 3, width: DG_ZW - 6, height: 98, rx: 24, fill: "none", stroke: C.purple, "stroke-width": 5, "pointer-events": "none" }, b);
  if (bad) el("rect", { x: z.x + 3, y: z.y + 3, width: DG_ZW - 6, height: 98, rx: 24, fill: "none", stroke: C.coral, "stroke-width": 5, "pointer-events": "none" }, b);
  txt(b, letter, z.x + 24, z.y + 40, { size: "micro", weight: REG, fill: C.inkSoft });
  txt(b, s === "" ? "?" : s, z.x + DG_ZW / 2 + 14, z.y + 72, { size: "xl", anchor: "middle", fill: s === "" ? "#9AA7B8" : C.ink, maxw: 110, sizes: ["xl", "prompt"] });
}
function dgStage(g, bw, bh, x0, r, w, id, o) {
  var va = dgV(w.sa), vb = dgV(w.sb), a = dgEven(va) ? va : 0, b = dgEven(vb) ? vb : 0, t = dgT(w), i, j;
  var rows = o.noJoin ? Math.max(r.rows || 4, Math.ceil(a / 4), Math.ceil(b / 4)) : Math.max(r.rows || 4, Math.ceil(a / 4) + Math.ceil(b / 4), Math.ceil((a + b) / 4)), top = DG_M + 104 + 22;
  var p = clampN(Math.floor((bh - 120 - top) / rows), 14, 44), rd = p * 0.36;
  var zA = { x: x0, y: DG_M }, zB = { x: x0 + DG_ZW + 2 * DG_GAP + DG_JW, y: DG_M }, cA = zA.x + DG_ZW / 2, cB = zB.x + DG_ZW / 2;
  var G = { p: p, y0: top + p / 2, ax: cA - 1.5 * p, bx: cB - 1.5 * p }, both = a > 0 && b > 0 && t >= 0, done = both && t >= 1;
  DG.zA = zA; DG.zB = zB; DG.G = G;
  /* bands (only while still: apart, or finished) */
  if (!both) { if (a) dgBands(g, a, G.ax, G.y0, p, -1); if (b) dgBands(g, b, G.bx, G.y0, p, -1); }
  else if (done) dgBands(g, a + b, G.ax, G.y0, p, a % 4 + b % 4 === 4 ? Math.floor((a + b) / 4) - 1 : -1);
  /* dots */
  if (!both) {
    for (i = 0; i < a; i++) dgDot(g, [G.ax + (i % 4) * p, G.y0 + Math.floor(i / 4) * p], rd, i >= a - a % 4 ? DG_COL.loose : DG_COL.A, false);
    for (j = 0; j < b; j++) dgDot(g, [G.bx + (j % 4) * p, G.y0 + Math.floor(j / 4) * p], rd, j >= b - b % 4 ? DG_COL.loose : DG_COL.B, false);
  } else {
    var pl = dgPlan(a, b), s1 = ease(t / 0.45), s2 = ease((t - 0.55) / 0.4), ra = Math.ceil(a / 4), formed = pl.la + pl.lb === 4, n = a + b;
    for (i = 0; i < a; i++) {
      var st = [G.ax + (i % 4) * p, G.y0 + Math.floor(i / 4) * p], k = pl.kA(i);
      dgDot(g, lerpP(st, dgGridPos(G, k), s2), rd, i >= pl.fa ? DG_COL.loose : DG_COL.A, done && formed && k >= n - 4);
    }
    for (j = 0; j < b; j++) {
      var sb = [G.bx + (j % 4) * p, G.y0 + Math.floor(j / 4) * p], mb = [G.ax + (j % 4) * p, G.y0 + (ra + Math.floor(j / 4)) * p], kb = pl.kB(j);
      dgDot(g, lerpP(lerpP(sb, mb, s1), dgGridPos(G, kb), s2), rd, j >= pl.fb ? DG_COL.loose : DG_COL.B, done && formed && kb >= n - 4);
    }
    if (t >= 0.9) {   /* where stack B stood: the sum */
      var my = G.y0 + (rows * p) / 2 - p / 2;
      txt(g, a + " + " + b, cB, my - 6, { size: "prompt", anchor: "middle", fill: C.inkSoft, weight: REG });
      txt(g, "= " + (a + b), cB, my + 56, { size: "xl", anchor: "middle", fill: C.accentDark });
    }
  }
  /* labels */
  if (!both) { dgLabel(g, cA, bh, a, G); dgLabel(g, cB, bh, b, G); }   /* no labels while the dots are moving */
  else if (t >= 0.9) dgLabel(g, cA, bh, a + b, G);
  /* slots */
  var tap = !!o.tap;
  dgSlot(g, zA, "A", w.sa, tap, "a", w, tap && w.sa !== "" && !dgEven(va));
  dgSlot(g, zB, "B", w.sb, tap, "b", w, tap && w.sb !== "" && !dgEven(vb));
  if (tap) { if (w.sa !== "" && !dgEven(va)) txt(g, tr("notEven"), cA, top + 18, { size: "micro", anchor: "middle", weight: REG, fill: C.coralDark }); if (w.sb !== "" && !dgEven(vb)) txt(g, tr("notEven"), cB, top + 18, { size: "micro", anchor: "middle", weight: REG, fill: C.coralDark }); }
  /* the Join button waits between the stacks */
  if (!o.noJoin) {
    var jx = x0 + DG_ZW + DG_GAP, jy = Math.round(top + Math.max(0, (bh - 120 - top - 104) / 2));
    DG.join = [jx + DG_JW / 2, jy + 52];
    bbtn(g, "join", "Join", jx, jy, DG_JW, 104, tr("join"), dgJoin, { kind: "primary", size: "label", disabled: !(o.joinOn && !w.joined && a > 0 && b > 0) });
  }
}
function dgKeypad(g, x, y, off) {
  var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "back"], s = 104, gap = 10;
  keys.forEach(function (key, n) {
    var kx = x + (n % 4) * (s + gap), ky = y + Math.floor(n / 4) * (s + gap);
    if (key === "back") mkIconBtn(g, "k:back", "delete", kx, ky, 2 * s + gap, s, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
      el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
    }, null, function () { dgKey("back"); }, { kind: "ghost", disabled: off, dim: false });
    else bbtn(g, "k:" + key, key, kx, ky, s, s, key, (function (kk) { return function () { dgKey(kk); }; })(key), { kind: "ghost", size: "xl", disabled: off, dim: false });
  });
}
function dgReadout(g, x, y, vals) {
  var labs = [tr("rowsW"), tr("leftW"), tr("remW")], i;
  el("rect", { x: x, y: y, width: DG_CARDW, height: 184, rx: 26, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  for (i = 0; i < 3; i++) {
    txt(g, labs[i], x + 24, y + 60 + i * 54, { size: "micro", weight: REG, fill: C.inkSoft, maxw: DG_CARDW - 130, sizes: ["micro"] });
    txt(g, vals[i], x + DG_CARDW - 28, y + 62 + i * 54, { size: "prompt", anchor: "end", fill: vals[i] === "?" ? C.purple : C.ink });
  }
}
function dgVals(r, w, id) {
  var a = dgV(w.sa), b = dgV(w.sb), t = dgT(w), n, v;
  if (t < 0.95 || !dgEven(a) || !dgEven(b)) return ["–", "–", "–"];
  n = a + b; v = [String(Math.floor(n / 4)), String(n % 4), String(n % 4)];
  if (!S.closed && dgIsAns(id) && r.ask) { if (r.ask === "rows") v[0] = "?"; else { v[1] = "?"; v[2] = "?"; } }
  return v;
}
function dgMain(g, bw, bh, r, w, id) {
  var pickS = id.indexOf("pick") === 0, joinS = dgIsJoin(id), ansS = dgIsAns(id), keysOn = id === "lay" || id === "find" || ansS, cardOn = joinS || (pickS && id !== "pickRem");
  var x0 = keysOn ? DG_M : Math.round((bw - (DG_SW + (cardOn ? 24 + DG_CARDW : 0))) / 2), ky = DG_M + Math.max(0, Math.floor((bh - 88 - 332) / 2));
  dgStage(g, bw, bh, x0, r, w, id, { tap: (id === "lay" || id === "find") && !S.closed, joinOn: joinS && !S.closed, noJoin: id === "pickRem" });
  if (keysOn) {
    var kx = ansS ? x0 + DG_SW + 24 : Math.round((x0 + DG_SW + 24 + bw - DG_M - 446) / 2);
    dgKeypad(g, kx, ky, S.closed);
  }
  if (cardOn) {
    var cx = keysOn ? bw - DG_M - DG_CARDW : x0 + DG_SW + 24, cy = keysOn ? DG_M : DG_M + 20;
    dgReadout(g, cx, cy, dgVals(r, w, id));
    if (ansS) {
      var ay = cy + 184 + 14;
      el("rect", { x: cx, y: ay, width: DG_CARDW, height: 104, rx: 26, fill: C.accentPale, stroke: C.accent, "stroke-width": 3 }, g);
      txt(g, tr("yourAns"), cx + 24, ay + 62, { size: "micro", weight: REG, fill: C.accentDark, maxw: 190, sizes: ["micro"] });
      txt(g, w.ans === "" ? "?" : w.ans, cx + DG_CARDW - 30, ay + 74, { size: "xl", anchor: "end", fill: w.ans === "" ? "#9AA7B8" : C.ink });
    }
  }
}

/* ---- the sorting card (18, 22, 36, 42 into 4p / 4p + 2) ---- */
function dgRm(w, n) { w.binA = w.binA.filter(function (x) { return x !== n; }); w.binB = w.binB.filter(function (x) { return x !== n; }); }
function dgSortTile(n) { var w = S.w; dgRm(w, n); w.sel = n; sfx.tick(); }
function dgSortBin(key) {
  var w = S.w; if (w.sel == null) { softMiss(tr("mPickFirst")); return; }
  dgRm(w, w.sel); (key === "A" ? w.binA : w.binB).push(w.sel); sfx.pop();
}
function dgSort(g, bw, bh, r, w) {
  var px = 300, i, py = DG_M, byY = DG_M + 104 + 36, bhh = Math.min(210, bh - byY - 34), placed = w.binA.length + w.binB.length;
  /* the viewer: the dots of the chosen number, no label until the round is closed */
  var vx = 164, p = clampN(Math.floor((bh - 44 - 30 - (DG_M + 96)) / 11), 14, 34);
  if (w.sel == null) txt(g, tr("sTap"), vx, DG_M + 130, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: 232, sizes: ["micro"] });
  else {
    txt(g, String(w.sel), vx, DG_M + 56, { size: "xl", anchor: "middle", fill: C.ink });
    dgOneStack(g, w.sel, vx - 1.5 * p, DG_M + 96 + p / 2, p, DG_COL.A);
    if (S.closed) { txt(g, dgKind(w.sel), vx, bh - 88, { size: "label", anchor: "middle", fill: C.accentDark }); }
  }
  DG.tiles = [];
  r.sort.forEach(function (n, k) {
    var x = px + k * 134, inBin = w.binA.indexOf(n) >= 0 || w.binB.indexOf(n) >= 0;
    if (inBin) { el("rect", { x: x + 3, y: py + 3, width: 114, height: 98, rx: 24, fill: "none", stroke: "#B8C4D4", "stroke-width": 3, "stroke-dasharray": "8 8" }, g); return; }
    bbtn(g, "tile:" + n, "number " + n, x, py, 120, 104, String(n), function () { dgSortTile(n); }, { kind: "ghost", size: "xl", selected: w.sel === n, disabled: S.closed, dim: false });
    DG.tiles.push([x + 60, py + 52, n]);
  });
  chip(g, 856 + (bw - DG_M - 856) / 2 - 20, py + 52, tr("sortedN", { n: placed }), { size: "micro", minw: 240, h: 56 });
  [["A", px, w.binA, tr("capA")], ["B", px + 520 + 24, w.binB, tr("capB")]].forEach(function (bn) {
    var key = bn[0], bx = bn[1], list = bn[2], b;
    b = bbtn(g, "bin:" + key, "box " + (key === "A" ? "4p" : "4p + 2"), bx, byY, 520, bhh, null, function () { dgSortBin(key); }, { kind: "ghost", disabled: S.closed, dim: false, r: 26 });
    txt(b, key === "A" ? "4p" : "4p + 2", bx + 28, byY + 58, { size: "xl", fill: C.accentDark });
    txt(b, bn[3], bx + 520 - 24, byY + 52, { size: "micro", anchor: "end", weight: REG, fill: C.inkSoft, maxw: 250, sizes: ["micro"] });
    list.forEach(function (n, k) {
      var ok = S.closed && ((n % 4 === 0) === (key === "A"));
      bbtn(g, "chip:" + n, "number " + n + " (take back)", bx + 16 + k * 124, byY + bhh - 104 - 14, 118, 104, String(n), function () { dgSortTile(n); }, { kind: ok ? "good" : "ghost", size: "xl", selected: w.sel === n && !ok, disabled: S.closed, dim: false });
    });
  });
}

function dgWorking(r) {
  var ls = [], n, q;
  if (r.sort) {
    ls.push(r.sort.slice(0, 2).map(dgForm).join("     ")); ls.push(r.sort.slice(2).map(dgForm).join("     "));
    ls.push(tr("wOnly", { n: r.sort.filter(function (x) { return x % 4 === 0; })[0] }));
  } else if (r.sum) {
    ls.push(dgForm(r.sum)); ls.push(tr("wFind"));
  } else if (r.c) {
    ls.push(r.a + " + " + r.b + " = " + (r.a + r.b) + " = 4 × " + (r.a + r.b) / 4);
    n = r.a + r.b + r.c; ls.push((r.a + r.b) + " + " + r.c + " = " + dgForm(n)); ls.push(tr("wLeft", { x: n % 4 }));
  } else {
    n = r.a + r.b; q = n % 4;
    ls.push(dgForm(r.a) + "     " + dgForm(r.b)); ls.push(r.a + " + " + r.b + " → " + dgForm(n));
    if (r.a % 4 + r.b % 4 === 4) ls.push(tr("wLoose"));
    ls.push(q ? tr("wLeft", { x: q }) : tr("wNone"));
  }
  return ls;
}
function dgOk(r, w) { return r.sort ? w.binA.length + w.binB.length === 4 : true; }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var pre = r.steps[0] === "join1";
    return { sa: pre ? String(r.a) : "", sb: pre ? String(r.b) : "", focus: "a", ans: "", joined: false, joinAt: 0, peek: false, peekAt: 0, sel: null, binA: [], binB: [] };
  },
  onStep: function (r, id, w) {
    w.peek = false; w.peekAt = 0; w.focus = "a";
    if (id === "pickLeft") { w.sa = String(r.a + r.b); w.sb = String(r.c); w.joined = false; w.joinAt = 0; w.ans = ""; }
    if (id === "pickRem" && r.show) { w.sa = String(r.show[0]); w.sb = String(r.show[1]); }
  },
  task: function (r, id) {
    if (id === "lay") return tr("tLay", { a: r.a, b: r.b });
    if (id === "pickPred") return tr("tPred");
    if (id === "join" || id === "join2") return tr(r.ask === "rows" ? "tJoinRows" : r.ask === "left" ? "tJoinLeft" : "tJoinRem");
    if (id === "join1") return tr("tJoin1", { a: r.a, b: r.b });
    if (id === "pickLeft") return tr("tLeft", { c: r.c });
    if (id === "sort") return tr("tSort");
    if (id === "find") return tr("tFind");
    if (id === "pickTypes") return tr("tTypes");
    return tr("tRem");
  },
  say: function (r, id) {
    if (id === "lay") return tr("sayLay"); if (id === "find") return tr("sayFind"); if (id === "sort") return tr("saySort");
    if (id === "pickPred" || id === "pickLeft") return tr("sayPred"); if (id === "pickTypes") return tr("sayTypes"); if (id === "pickRem") return tr("sayRem");
    return tr("sayJoin");
  },
  ready: function (r, id, w) {
    if (id === "lay" || id === "find") return w.sa !== "" && w.sb !== "";
    if (id === "sort") return dgOk(r, w);
    if (id === "join1") return w.joined;
    if (dgIsAns(id)) return w.joined && w.ans !== "";
    return true;
  },
  judge: function (r, id, w) {
    var a = dgV(w.sa), b = dgV(w.sb);
    if (id === "lay" || id === "find") {
      if (!dgEven(a) || !dgEven(b)) return { kind: "odd" };
      if (id === "lay") return (a === r.a && b === r.b) || (a === r.b && b === r.a) ? null : { kind: "num" };
      return a + b === r.sum ? null : { kind: "sum", a: a, b: b };
    }
    if (id === "sort") {
      var bad = null; w.binA.forEach(function (n) { if (n % 4 !== 0 && bad == null) bad = n; }); w.binB.forEach(function (n) { if (n % 4 !== 2 && bad == null) bad = n; });
      return bad == null ? null : { kind: "sort", n: bad };
    }
    if (dgIsAns(id)) return dgV(w.ans) === dgTarget(r) ? null : { kind: "ans" };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "lay") { w.sa = String(r.a); w.sb = String(r.b); }
    if (id === "find") { w.sa = "14"; w.sb = "16"; }
    if (id === "sort") { w.binA = r.sort.filter(function (n) { return n % 4 === 0; }); w.binB = r.sort.filter(function (n) { return n % 4 === 2; }); w.sel = w.binB[0]; }
    if (id === "join1" || dgIsAns(id)) { w.joined = true; if (!w.joinAt) w.joinAt = now() - DG_JOIN_MS - 100; }
    if (dgIsAns(id)) w.ans = String(dgTarget(r));
  },
  pick: function (r, id) {
    if (id === "pickPred") { var f = tr("oFull"), l = tr("oLeft"); return { opts: r.swap ? [l, f] : [f, l], ans: (r.a + r.b) % 4 === 0 ? f : l }; }
    if (id === "pickLeft") return { opts: ["0", "2", "4"], ans: String((r.a + r.b + r.c) % 4) };
    if (id === "pickTypes") { var o = [tr("oBoth4"), tr("oBoth42"), tr("oOne")]; return { opts: o, ans: o[2] }; }
    return { opts: ["0", "1", "2"], ans: "2" };
  },
  truth: function (r) {
    if (r.sort) return "2";
    if (r.sum) return tr("oOne");
    return String(dgTarget(r));
  },
  msg: function (r, id, kind, j) {
    var w = S.w, n = (r.a || 0) + (r.b || 0);
    if (id === "lay") return kind === "right" ? tr("rLay", { a: w.sa, b: w.sb }) : kind === "ans" ? tr("ansLay", { a: r.a, b: r.b }) : j && j.kind === "odd" ? tr("missOdd") : tr("missLay", { a: r.a, b: r.b });
    if (id === "find") return kind === "right" ? tr("rFind", { a: w.sa, b: w.sb }) : kind === "ans" ? tr("ansFind") : j && j.kind === "odd" ? tr("missOdd") : tr("missSum", { a: j.a, b: j.b, s: j.a + j.b });
    if (id === "pickPred" || id === "pickLeft") {
      if (kind === "miss" || kind === "ans") { if (!w.peek) { w.peek = true; w.peekAt = now() - DG_JOIN_MS - 100; } }
      return kind === "right" ? (id === "pickLeft" ? tr("rLeft", { d: (r.a + r.b + r.c) % 4 }) : tr("rPred")) : kind === "ans" ? tr("ansPred") : id === "pickLeft" ? tr("missLeft") : tr("missPred");
    }
    if (id === "pickTypes") return kind === "right" ? tr("rTypes") : kind === "ans" ? tr("ansTypes") : tr("missTypes");
    if (id === "pickRem") return kind === "right" ? tr("rRem") : kind === "ans" ? tr("ansTypes") : tr("missRem");
    if (id === "sort") return kind === "right" ? tr("rSort") : kind === "ans" ? tr("ansSort") : tr("missSort", { n: j ? j.n : "" });
    if (id === "join1") return tr("rJoin1", { a: r.a, b: r.b, s: r.a + r.b });
    return kind === "right" ? tr("rJoin") : kind === "ans" ? tr("ansJoin") : tr("missJoin");
  },
  hints: function (r, id) {
    if (id === "lay") return [tr("hLay1"), tr("hLay2"), tr("hLay3", { a: r.a, b: r.b })];
    if (id === "pickPred" || id === "pickLeft") return [tr("hPr1"), tr("hPr2"), tr("hPr3")];
    if (id === "sort") return [tr("hSo1"), tr("hSo2"), tr("hSo3")];
    if (id === "find") return [tr("hFi1"), tr("hFi2"), tr("hFi3")];
    if (id === "pickTypes") return [tr("hTy1"), tr("hTy2"), tr("hTy3")];
    if (id === "pickRem") return [tr("hRm1"), tr("hRm2")];
    return [tr("hJn1"), tr("hJn2"), tr("hJn3")];
  },
  onHint: function (r, id, w, rung) {   /* the last rung of a prediction hint shows the joined stack */
    if ((id === "pickPred" || id === "pickLeft") && rung >= 2 && !w.peek) { w.peek = true; w.peekAt = now() - DG_JOIN_MS - 100; }
  },
  working: function (r) { return dgWorking(r); },
  snap: function (r, w, id) {
    var a = dgV(w.sa), b = dgV(w.sb), t = dgT(w), n = (dgEven(a) ? a : 0) + (dgEven(b) ? b : 0);
    return { firstNumber: a, secondNumber: b, leftoverDots: w.joined && t >= 0.95 && !r.ask ? n % 4 : null, joined: !!w.joined, prediction: S.chosen, typedAnswer: w.ans, cardIndex: S.i };
  },
  solve: function (r, id, w) { this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id === "lay") { w.sa = String(r.a + 2); w.sb = String(r.b); }
    if (id === "find") { w.sa = "10"; w.sb = "10"; }
    if (id === "sort") { w.binA = r.sort.slice(); w.binB = []; w.sel = r.sort[0]; }
    if (dgIsAns(id)) { w.joined = true; w.joinAt = now() - DG_JOIN_MS - 100; w.ans = String((dgTarget(r) + 1) % 10); }
  },
  introArt: function (g, x, y, w, h) { dgOneStack(g, 10, x + w / 2 - 54, y + 60, 36, DG_COL.A); },
  pointer: function (kind, x, y, name, moved) {   /* a tap on a stack picks that slot for typing */
    var id = stepId(), w = S.w;
    if (kind === "up" && !moved && name === "" && (id === "lay" || id === "find") && DG.zA) {
      if (x >= DG.zA.x && x <= DG.zA.x + DG_ZW) { w.focus = "a"; sfx.tick(); }
      else if (x >= DG.zB.x && x <= DG.zB.x + DG_ZW) { w.focus = "b"; sfx.tick(); }
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId();
    if (id === "sort") dgSort(g, bw, bh, r, w); else dgMain(g, bw, bh, r, w, id);
  },
  geo: function () {
    var G = DG.G || {}, w = S.w;
    return { zA: DG.zA, zB: DG.zB, join: DG.join, dot0: G.ax != null ? [G.ax, G.y0] : null, p: G.p, tiles: DG.tiles, sa: w.sa, sb: w.sb, ans: w.ans, joined: w.joined, sel: w.sel, binA: w.binA, binB: w.binB };
  },
  pillKeys: { sayLay: 0, sayFind: 0, sayPred: 0, sayJoin: 0, saySort: 0, sayTypes: 0, sayRem: 0, mDone: 0, mPairs: 0, mCap: { m: 48 }, mPickFirst: 0,
    rLay: { a: 12, b: 16 }, missOdd: 0, missLay: { a: 12, b: 16 }, ansLay: { a: 12, b: 16 }, rFind: { a: 14, b: 16 }, missSum: { a: 14, b: 18, s: 32 }, ansFind: 0,
    rPred: 0, missPred: 0, ansPred: 0, rLeft: { d: 2 }, missLeft: 0, rTypes: 0, missTypes: 0, ansTypes: 0, rRem: 0, missRem: 0, rJoin: 0, missJoin: 0, ansJoin: 0,
    rSort: 0, missSort: { n: 42 }, ansSort: 0, rJoin1: { a: 6, b: 10, s: 16 },
    hLay1: 0, hLay2: 0, hLay3: { a: 12, b: 16 }, hPr1: 0, hPr2: 0, hPr3: 0, hJn1: 0, hJn2: 0, hJn3: 0, hSo1: 0, hSo2: 0, hSo3: 0, hFi1: 0, hFi2: 0, hFi3: 0, hTy1: 0, hTy2: 0, hTy3: 0, hRm1: 0, hRm2: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "dot_grid_even_pairs" });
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
