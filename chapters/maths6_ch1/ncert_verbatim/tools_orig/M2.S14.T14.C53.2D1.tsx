// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch1_viral_newtools/class6_ch1_sequence_relations_lab.html ("Sequence Relations Lab", M2.S15.T15.C55.2D1; the HTML's own id was class6_ch1_sequence_relations_lab).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S15.T15.C55.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Sequence Relations Lab board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Sequence Relations Lab"></svg>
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
/* Sequence Relations Lab · M2.S15.T15.C55.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 1 Patterns in Mathematics.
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
var TOOL_ID = "M2.S15.T15.C55.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "ch1:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Sequence Relations Lab
// KEY: sequence_relations_lab
// PICS: hero_lab

/* NCERT Ganita Prakash Grade 6 ch 1 (Patterns in Mathematics), "More Relations Among Sequences" (plan slot M2.S15.T15.C55.2D1).
   Learning object: an operation turns a SOURCE strip into a RESULT strip. Predict, set the source and the operation, Apply (the result fills term by
   term with a bracket over the source terms that made it), then NAME the result with a Table 1 name. Every term is computed here, never typed. */
Object.assign(STR, {
  title: ["Sequence Relations Lab", "अनुक्रम संबंध प्रयोगशाला", "ક્રમ સંબંધ પ્રયોગશાળા"],
  blurb: ["Turn one sequence into another. Then name it.", "एक अनुक्रम से दूसरा बनाओ। फिर उसका नाम बताओ।", "એક ક્રમમાંથી બીજો ક્રમ બનાવો. પછી તેનું નામ આપો."],
  finishTitle: ["New sequences from old ones", "पुराने अनुक्रमों से नए अनुक्रम", "જૂના ક્રમમાંથી નવા ક્રમ"],
  lSrc: ["Source", "स्रोत", "સ્રોત"], lRes: ["Result", "परिणाम", "પરિણામ"], lOp: ["Operation", "क्रिया", "ક્રિયા"], lName: ["Name", "नाम", "નામ"],
  apply: ["Apply", "लागू करें", "લાગુ કરો"], plus1: ["+ 1 to all", "सब में + 1", "બધામાં + 1"],
  tab1: ["Table 1", "तालिका 1", "કોષ્ટક 1"], five: ["First five terms", "पहले पाँच पद", "પહેલાં પાંચ પદ"], gPlus: ["Each term + 1", "हर पद + 1", "દરેક પદ + 1"],
  s0: ["All 1s", "सभी 1", "બધા 1"], s1: ["Counting", "गिनती", "ગણતરી"], s2: ["Triangular", "त्रिकोणीय", "ત્રિકોણીય"], s3: ["Powers of 2", "2 की घातें", "2 ની ઘાત"], s4: ["Hexagonal", "षट्कोणीय", "ષટ્કોણીય"],
  o0: ["Running total", "चलता योग", "ચાલુ સરવાળો"], o1: ["Add neighbours", "पड़ोसियों का योग", "પડોશીનો સરવાળો"], o2: ["× 6 + 1", "× 6 + 1", "× 6 + 1"],
  o0p: ["Running total, then +1", "चलता योग, फिर +1", "ચાલુ સરવાળો, પછી +1"],
  n_counting: ["Counting numbers", "गिनती की संख्याएँ", "ગણતરીની સંખ્યાઓ"], n_odd: ["Odd numbers", "विषम संख्याएँ", "વિષમ સંખ્યાઓ"], n_even: ["Even numbers", "सम संख्याएँ", "સમ સંખ્યાઓ"],
  n_square: ["Square numbers", "वर्ग संख्याएँ", "ચોરસ સંખ્યાઓ"], n_cube: ["Cube numbers", "घन संख्याएँ", "ઘન સંખ્યાઓ"], n_tri: ["Triangular numbers", "त्रिकोणीय संख्याएँ", "ત્રિકોણીય સંખ્યાઓ"],
  n_pow2: ["Powers of 2", "2 की घातें", "2 ની ઘાત"], n_hex: ["Hexagonal numbers", "षट्कोणीय संख्याएँ", "ષટ્કોણીય સંખ્યાઓ"],
  tPred: ["Source: {s}. Operation: {o}. Guess the first 4 results.", "स्रोत: {s}। क्रिया: {o}। पहले 4 परिणाम का अनुमान लगाओ।", "સ્રોત: {s}. ક્રિયા: {o}. પહેલાં 4 પરિણામનું અનુમાન કરો."],
  tRun: ["Set {s} and {o}, then press Apply.", "{s} और {o} चुनो, फिर लागू करें दबाओ।", "{s} અને {o} પસંદ કરો, પછી લાગુ કરો દબાવો."],
  tName: ["What is the result sequence called?", "परिणाम वाले अनुक्रम का नाम क्या है?", "પરિણામ ક્રમનું નામ શું છે?"],
  sayPred: ["Work out the first four results.", "पहले चार परिणाम सोचो।", "પહેલાં ચાર પરિણામ વિચારો."],
  sayRun: ["Set the source and operation. Then Apply.", "स्रोत और क्रिया चुनो। फिर लागू करें।", "સ્રોત અને ક્રિયા પસંદ કરો. પછી લાગુ કરો."],
  sayName: ["Match the result with Table 1 names.", "परिणाम को तालिका 1 के नाम से मिलाओ।", "પરિણામને કોષ્ટક 1 ના નામ સાથે મેળવો."],
  mFilling: ["Filling the result, term by term.", "परिणाम पद-पद भर रहा है।", "પરિણામ પદ-પદ ભરાય છે."],
  mApplied: ["Result: {l}", "परिणाम: {l}", "પરિણામ: {l}"],
  mAskPlus: ["Now add 1 to every term.", "अब हर पद में 1 जोड़ो।", "હવે દરેક પદમાં 1 ઉમેરો."],
  mPlus: ["Each term + 1: {l}", "हर पद + 1: {l}", "દરેક પદ + 1: {l}"],
  mBoth: ["Pick a source and an operation first.", "पहले स्रोत और क्रिया चुनो।", "પહેલાં સ્રોત અને ક્રિયા પસંદ કરો."],
  rPred: ["Yes! Now build it on the bench.", "सही! अब इसे मेज़ पर बनाओ।", "સાચું! હવે તેને બેન્ચ પર બનાવો."],
  missPred: ["Try the first term, then the next one.", "पहला पद निकालो, फिर अगला।", "પહેલું પદ કાઢો, પછી આગળનું."],
  ansPred: ["The first four results: {l}", "पहले चार परिणाम: {l}", "પહેલાં ચાર પરિણામ: {l}"],
  rRun: ["Good! Result: {l}", "बढ़िया! परिणाम: {l}", "સરસ! પરિણામ: {l}"],
  missSetup: ["Use {s}, {o}.", "{s}, {o} लगाओ।", "{s}, {o} લગાવો."],
  ansRun: ["Here is the strip for this card.", "इस कार्ड की पट्टी यह रही।", "આ કાર્ડની પટ્ટી આ રહી."],
  rName: ["Right! It matches {n}.", "सही! यह {n} से मिलता है।", "સાચું! તે {n} સાથે મળે છે."],
  missName1: ["Only the first term matches. Look further.", "सिर्फ़ पहला पद मिलता है। आगे देखो।", "ફક્ત પહેલું પદ મળે છે. આગળ જુઓ."],
  missName: ["Not a match. Compare with Table 1.", "मेल नहीं खाता। तालिका 1 से मिलाओ।", "મેળ ખાતો નથી. કોષ્ટક 1 સાથે મેળવો."],
  ansName: ["The matching name is shown in green.", "मेल खाता नाम हरे रंग में है।", "મળતું નામ લીલા રંગમાં છે."],
  hOp: ["What does the operation do to each term?", "क्रिया हर पद के साथ क्या करती है?", "ક્રિયા દરેક પદ સાથે શું કરે છે?"],
  hPred2: ["Try it on the first two source terms.", "पहले दो स्रोत पदों पर आज़माओ।", "પહેલાં બે સ્રોત પદ પર અજમાવો."],
  hPred3: ["The first result is {x}. Find the next.", "पहला परिणाम {x} है। अगला निकालो।", "પહેલું પરિણામ {x} છે. આગળનું કાઢો."],
  hRun2: ["Set the source first, then the operation.", "पहले स्रोत चुनो, फिर क्रिया।", "પહેલાં સ્રોત પસંદ કરો, પછી ક્રિયા."],
  hName2: ["Match the result to a sequence in Table 1.", "परिणाम को तालिका 1 के अनुक्रम से मिलाओ।", "પરિણામને કોષ્ટક 1 ના ક્રમ સાથે મેળવો."],
  hName3: ["Check five terms against one sequence.", "पाँच पद एक अनुक्रम से मिलाकर देखो।", "પાંચ પદ એક ક્રમ સાથે મેળવી જુઓ."],
  wSrc: ["Source: {l}", "स्रोत: {l}", "સ્રોત: {l}"], wRes: ["Result: {l}", "परिणाम: {l}", "પરિણામ: {l}"],
  wName: ["It matches {n} in Table 1.", "तालिका 1 में यह {n} से मिलता है।", "કોષ્ટક 1 માં તે {n} સાથે મળે છે."]
});

/* ---- the numbers: every sequence is computed from its formula (n counts from 0) ---- */
var NB_MAX = 8, STEP_MS = 420;
var SQ = [
  function (n) { return 1; }, function (n) { return n + 1; }, function (n) { return (n + 1) * (n + 2) / 2; },
  function (n) { return Math.pow(2, n); }, function (n) { return 3 * n * (n + 1) + 1; }
];   /* all 1s, counting, triangular, powers of 2, hexagonal */
var TAB = {   /* Table 1 */
  counting: function (n) { return n + 1; }, odd: function (n) { return 2 * n + 1; }, even: function (n) { return 2 * n + 2; }, square: function (n) { return (n + 1) * (n + 1); },
  cube: function (n) { return (n + 1) * (n + 1) * (n + 1); }, tri: function (n) { return (n + 1) * (n + 2) / 2; }, pow2: function (n) { return Math.pow(2, n); }, hex: function (n) { return 3 * n * (n + 1) + 1; }
};
function seqOf(f, N) { var a = [], i; for (i = 0; i < N; i++) a.push(f(i)); return a; }
function applyOp(op, a) {
  var out = [], i, s = 0;
  if (op === 0) for (i = 0; i < a.length; i++) { s += a[i]; out.push(s); }
  else if (op === 1) for (i = 0; i + 1 < a.length; i++) out.push(a[i] + a[i + 1]);
  else for (i = 0; i < a.length; i++) out.push(6 * a[i] + 1);
  return out;
}
function plusOne(a) { return a.map(function (v) { return v + 1; }); }
function finalVals(r, N) { var a = applyOp(r.op, seqOf(SQ[r.src], N)); return r.plus ? plusOne(a) : a; }
function lst(a, n) { return a.slice(0, n).join(", "); }
function bestMatch(res, seq) {   /* the longest prefix of res found in seq, starting at term 1, 2 or 3 of seq */
  var best = { o: 0, m: 0 }, o, m;
  for (o = 0; o < 3; o++) { m = 0; while (m < res.length && m + o < seq.length && res[m] === seq[m + o]) m++; if (m > best.m) best = { o: o, m: m }; }
  return best;
}

/* six cards, exactly as in the plan. src 0..4, op 0 running total / 1 add neighbours / 2 x6+1, plus = then +1 on every term.
   nameOpts = the three Table 1 names offered (the first-term traps are in there on purpose); pos = where the right prediction sits. */
var RR = [
  { src: 0, op: 0, plus: 0, name: "counting", nameOpts: ["odd", "counting", "pow2"], pos: 0, alt: [[], [1]] },
  { src: 1, op: 0, plus: 0, name: "tri", nameOpts: ["square", "odd", "tri"], pos: 2, alt: [[], [2]] },
  { src: 2, op: 1, plus: 0, name: "square", nameOpts: ["tri", "square", "pow2"], pos: 1, alt: [[], [0]] },
  { src: 3, op: 0, plus: 1, name: "pow2", nameOpts: ["even", "pow2", "square"], pos: 0, alt: [[0], []] },
  { src: 2, op: 2, plus: 0, name: "hex", nameOpts: ["tri", "hex", "square"], pos: 2, alt: [[], [0]] },
  { src: 4, op: 0, plus: 0, name: "cube", nameOpts: ["square", "cube", "pow2"], pos: 1, alt: [[], [1]] }
];
function srcName(r) { return tr("s" + r.src); }
function opName(r) { return tr(r.plus ? "o0p" : "o" + r.op); }
function predOpts(r) {   /* the right first four results, plus two plausible wrong ones (the source unchanged, or another operation) */
  var base = seqOf(SQ[r.src], NB_MAX), right = lst(finalVals(r, NB_MAX), 4);
  var wrongs = r.alt.map(function (ops) { var a = base; ops.forEach(function (o) { a = applyOp(o, a); }); return lst(a, 4); });
  wrongs.splice(r.pos, 0, right); return { opts: wrongs, ans: right };
}
function geoS(bw) { var nb = bw > 1200 ? 7 : 6, lc = bw > 1200 ? 150 : 140, x0 = 44 + lc, pitch = (bw - 44 - x0 - 56) / nb; return { nb: nb, x0: x0, pitch: pitch, bwid: pitch - 10 }; }
function rlOf(G, op) { return G.nb - (op === 1 ? 1 : 0); }

/* ---- the bench state: w = { src, op (-1 = none picked), ap (applied), t0, plus, sel, missKey } ---- */
function runVals(w) {   /* the result strip as the child's own settings make it */
  if (!w.ap || w.src < 0 || w.op < 0) return [];
  var a = applyOp(w.op, seqOf(SQ[w.src], NB_MAX)); return w.plus ? plusOne(a) : a;
}
function fillN(w, rl) { if (!w.ap) return 0; return Math.min(rl, Math.floor((now() - w.t0) / STEP_MS) + 1); }
function filling(w, rl) { return w.ap && fillN(w, rl) < rl; }
function setupOk(r, w) { return w.src === r.src && w.op === r.op && (!r.plus || w.plus === 1); }
function doApply(r, w) {
  if (w.src < 0 || w.op < 0) { softMiss(tr("mBoth")); return; }
  var G = geoS(1472), rl = rlOf(G, w.op), t0;
  if (filling(w, rl)) return;
  w.ap = true; w.plus = 0; w.sel = -1; w.t0 = t0 = now(); tween(rl * STEP_MS + 100); sfx.fold(); say(tr("mFilling"));
  later(rl * STEP_MS + 60, function () {
    if (S.screen !== "walk" || S.closed || stepId() !== "run" || S.w.t0 !== t0) return;
    var v = runVals(S.w); say(r.plus && setupOk({ src: r.src, op: r.op, plus: 0 }, S.w) ? tr("mAskPlus") : tr("mApplied", { l: lst(v, 5) }), "good"); sfx.ok(); invalidate();
  });
}
function cyc(w, key, n) { w[key] = (w[key] + 1) % n; w.ap = false; w.plus = 0; w.sel = -1; sfx.tick(); }

/* ---- drawing ---- */
function boxes(g, G, y, h, vals, len, o) {   /* a strip of boxes: vals shown so far (o.count of them), len boxes in all, dashed when empty; o.hi = lit indexes; o.tap = fn(i) */
  var i, cnt = o.count == null ? vals.length : o.count;
  for (i = 0; i < len; i++) {
    var x = G.x0 + i * G.pitch + 5, has = i < vals.length && i < cnt, lit = o.hi && o.hi[i], bg = has ? grp(g, {}) : g;
    if (has) {
      var fresh = o.fresh === i ? anim(o.freshAt, 420) : null;
      el("rect", { x: x, y: y, width: G.bwid, height: h, rx: 14, fill: lit ? C.warmPale : o.fill, stroke: lit ? C.warm : o.stroke, "stroke-width": lit ? 5 : 3, class: fresh ? "np-pop" : null, style: fresh }, bg);
      txt(bg, String(vals[i]), x + G.bwid / 2, y + h / 2 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: lit ? C.warmDark : C.ink, maxw: G.bwid - 14, sizes: ["prompt", "label", "micro"] });
      if (o.tap) {
        el("rect", { x: x - Math.max(0, (TOUCH - G.bwid) / 2), y: y - (TOUCH - h) / 2, width: Math.max(G.bwid, TOUCH), height: TOUCH, fill: "transparent" }, bg);
        bg.setAttribute("class", "btn"); mkTap(bg, "res:" + i, "term " + (i + 1), o.tap(i), false);
      }
    } else el("rect", { x: x, y: y, width: G.bwid, height: h, rx: 14, fill: "#fff", "fill-opacity": 0.6, stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "10 8" }, g);
  }
  var dx = G.x0 + G.nb * G.pitch + 12, k; for (k = 0; k < 3; k++) el("circle", { cx: dx + k * 15, cy: y + h / 2, r: 5, fill: C.inkSoft }, g);   /* the strip goes on */
}
function stripLabel(g, s, y, h) { txt(g, s, 48, y + h / 2 + 11, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 128, sizes: ["micro"] }); }
function arrowHead(g, x, y, col) { el("path", { d: "M" + (x - 14) + " " + (y - 18) + " L" + x + " " + y + " L" + (x + 14) + " " + (y - 18), fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); }

function bracket(g, G, bw, sb, rt, op, k, sv, rv) {   /* the source terms that made result k, joined and pointed at result box k */
  var cx = function (i) { return G.x0 + i * G.pitch + G.pitch / 2; }, mid = sb + 24, col = C.warm, idx = [], i, expr, rx = cx(k), xm, xl, xr;
  if (op === 0) for (i = 0; i <= k; i++) idx.push(i); else if (op === 1) idx = [k, k + 1]; else idx = [k];
  idx.forEach(function (j) { gline(g, [cx(j), sb + 6], [cx(j), mid], col, 5); });
  if (idx.length > 1) gline(g, [cx(idx[0]), mid], [cx(idx[idx.length - 1]), mid], col, 5);
  xm = op === 1 ? (cx(k) + cx(k + 1)) / 2 : rx; gline(g, [xm, mid], [rx, rt - 6], col, 5); arrowHead(g, rx, rt - 4, col);
  expr = op === 0 ? idx.map(function (j) { return sv[j]; }).join(" + ") + " = " + rv[k] : op === 1 ? sv[k] + " + " + sv[k + 1] + " = " + rv[k] : "6 × " + sv[k] + " + 1 = " + rv[k];
  xl = rx - 22; xr = xm + 22;
  var wTxt = measure(expr, T.micro), right = bw - 48 - xr >= wTxt;
  txt(g, expr, right ? xr : xl, mid + 38, { size: "micro", anchor: right ? "start" : "end", fill: C.warmDark, maxw: right ? bw - 48 - xr : xl - 48, sizes: ["micro"] });
}

function selBtn(g, id, aria, x, y, w, h, label, value, n, idx, fn) {   /* tap to step through the choices; dots show how many there are */
  var b = bbtn(g, id, aria, x, y, w, h, null, fn, { kind: idx >= 0 ? "selected" : "ghost", r: 26, dim: false }), i;
  txt(b, label, x + 26, y + 36, { size: "micro", weight: REG, fill: C.inkSoft, maxw: w - 190, sizes: ["micro"] });
  txt(b, value, x + 26, y + 88, { size: "prompt", fill: idx >= 0 ? C.accentDark : C.inkSoft, maxw: w - 100, sizes: ["prompt", "label", "micro"] });
  for (i = 0; i < n; i++) el("circle", { cx: x + w - 34 - (n - 1 - i) * 20, cy: y + 26, r: 6, fill: i === idx ? C.accent : "#fff", stroke: i === idx ? C.accent : "#B8C4D4", "stroke-width": 2 }, b);
  el("path", { d: "M" + (x + w - 48) + " " + (y + h / 2 + 8) + " l14 14 l-14 14", fill: "none", stroke: C.accent, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round", transform: "translate(0,-8)" }, b);
  return b;
}

function rowCells(g, x0, y, vals, lo, hiN, n) {   /* n term cells; hiN of them from index lo are green (they match the result) */
  var j; for (j = 0; j < n; j++) {
    var ok = j >= lo && j < lo + hiN;
    el("rect", { x: x0 + j * 88, y: y + 4, width: 80, height: 36, rx: 10, fill: ok ? C.goodPale : "#fff", stroke: ok ? C.good : C.hair, "stroke-width": 3 }, g);
    txt(g, String(vals[j]), x0 + j * 88 + 40, y + 31, { size: "micro", anchor: "middle", fill: ok ? C.goodDark : C.ink, maxw: 72, sizes: ["micro"] });
  }
}
function tableRows(g, bw, r, w, y0, solved) {   /* Table 1 beside the result (after a wrong name), or the solved card with the first five terms of both strips */
  var cx0 = bw - 44 - 6 * 88 - 8, fin = finalVals(r, NB_MAX), src = seqOf(SQ[r.src], NB_MAX);
  txt(g, tr(solved ? "five" : "tab1"), 60, y0 - 14, { size: "micro", weight: BOLD, fill: solved ? C.goodDark : C.brand, maxw: 600, sizes: ["micro"] });
  function row(i, name, ink, stroke) {
    var y = y0 + i * 52; el("rect", { x: 44, y: y, width: bw - 88, height: 44, rx: 14, fill: "#fff", stroke: stroke || C.hair, "stroke-width": stroke ? 4 : 3 }, g);
    txt(g, name, 62, y + 31, { size: "micro", fill: ink || C.ink, maxw: cx0 - 80, sizes: ["micro"] }); return y;
  }
  if (solved) {
    rowCells(g, bw - 44 - 5 * 88 - 8, row(0, tr("lSrc"), C.inkSoft), src, 0, 0, 5);
    rowCells(g, bw - 44 - 5 * 88 - 8, row(1, tr("lRes"), C.inkSoft, C.good), fin, 0, 5, 5);
    var y2 = row(2, tr("lName"), C.inkSoft); txt(g, tr("n_" + r.name), bw - 62, y2 + 31, { size: "micro", anchor: "end", fill: C.goodDark, maxw: bw - 400, sizes: ["micro"] });
  } else r.nameOpts.forEach(function (k, i) {
    var seq = seqOf(TAB[k], NB_MAX), bm = bestMatch(fin.slice(0, 6), seq), y = row(i, tr("n_" + k), C.ink, w.missKey === k ? C.coralDark : null);
    rowCells(g, cx0, y, seq, bm.o, bm.m, 6);
  });
}

function drawPick(g, bw, bh, r, w, id) {
  var G = geoS(bw), miss = (S.tries[id] || 0) > 0 || S.closed, table = id === "pickName" && miss, sh = 68, gp = table ? 28 : 70, rl = rlOf(G, r.op);
  var y0 = table ? 48 : Math.max(48, (bh - (2 * sh + gp)) / 2 - 10), y1 = y0 + sh + gp;
  var src = seqOf(SQ[r.src], NB_MAX).slice(0, G.nb), res = id === "pickName" ? finalVals(r, NB_MAX).slice(0, rl) : [];
  stripLabel(g, tr("lSrc"), y0, sh); boxes(g, G, y0, sh, src, G.nb, { fill: C.accentPale, stroke: C.accent });
  stripLabel(g, tr("lRes"), y1, sh); boxes(g, G, y1, sh, res, rl, { fill: C.goodPale, stroke: C.good });
  if (!table) {   /* the operation between the strips */
    var cxm = G.x0 + (G.nb * G.pitch) / 2, ty = y0 + sh + gp / 2, lab = opName(r), lw = measure(lab, T.micro);
    txt(g, lab, cxm + 18, ty + 11, { size: "micro", anchor: "middle", fill: C.warmDark, maxw: G.nb * G.pitch - 80, sizes: ["micro"] });
    var ax = cxm - lw / 2 - 18; ax = Math.max(G.x0 + 24, ax);
    gline(g, [ax, ty - 18], [ax, ty + 14], C.warm, 5); arrowHead(g, ax, ty + 18, C.warm);
  }
  if (id === "pickName" && table) tableRows(g, bw, r, w, 270, S.closed);
}

function drawRun(g, bw, bh, r, w) {
  var G = geoS(bw), plus = !!r.plus, i, dy = clampN((bh - 430) / 3, 0, 46);
  var pw = plus ? 400 : 536, aw = plus ? 250 : 260, gx = plus ? 28 : 24, x = 44, py = 48 + dy / 2;
  var rl = rlOf(G, w.op < 0 ? r.op : w.op), full = runVals(w), cnt = fillN(w, rl), busy = filling(w, rl), done = w.ap && !busy;
  var sv = w.src >= 0 ? seqOf(SQ[w.src], NB_MAX) : [], rv = full.slice(0, rl);
  var SY = 176 + dy, SH = 76, RY = SY + SH + 72;
  selBtn(g, "pick-src", "Source", x, py, pw, 104, tr("lSrc"), w.src >= 0 ? tr("s" + w.src) : "–", 5, w.src, A(function () { cyc(w, "src", 5); })); x += pw + gx;
  selBtn(g, "pick-op", "Operation", x, py, pw, 104, tr("lOp"), w.op >= 0 ? tr("o" + w.op) : "–", 3, w.op, A(function () { cyc(w, "op", 3); })); x += pw + gx;
  if (plus) { bbtn(g, "plus1", "Add 1 to all", x, py, 210, 104, tr("plus1"), function () { w.plus = 1; w.sel = -1; sfx.pop(); say(tr("mPlus", { l: lst(plusOne(applyOp(w.op, seqOf(SQ[w.src], NB_MAX))), 5) }), "good"); }, { kind: "warm", size: "prompt", disabled: !(done && !w.plus) }); x += 210 + gx; }
  bbtn(g, "apply", "Apply", x, py, aw, 104, tr("apply"), function () { doApply(r, w); }, { kind: "primary", size: "prompt", disabled: busy });
  var sel = busy ? cnt - 1 : (w.sel >= 0 && w.sel < rv.length ? w.sel : rv.length - 1), showB = w.ap && !w.plus && w.op >= 0 && sel >= 0 && sel < rv.length;
  var hiS = {}, hiR = {};
  if (showB) { hiR[sel] = true; if (w.op === 0) for (i = 0; i <= sel; i++) hiS[i] = true; else if (w.op === 1) { hiS[sel] = true; hiS[sel + 1] = true; } else hiS[sel] = true; }
  stripLabel(g, tr("lSrc"), SY, SH); boxes(g, G, SY, SH, sv.slice(0, G.nb), G.nb, { fill: C.accentPale, stroke: C.accent, hi: hiS });
  stripLabel(g, tr("lRes"), RY, SH);
  boxes(g, G, RY, SH, rv, rl, { fill: C.goodPale, stroke: C.good, hi: hiR, count: busy ? cnt : null, fresh: busy ? cnt - 1 : -1, freshAt: w.t0 + (cnt - 1) * STEP_MS, tap: done ? function (k) { return A(function () { w.sel = k; sfx.tick(); }); } : null });
  if (showB) bracket(g, G, bw, SY + SH, RY, w.op, sel, sv, rv);
  else if (w.ap && w.plus) txt(g, tr("gPlus"), G.x0 + (G.nb * G.pitch) / 2, SY + SH + 24 + 38, { size: "micro", anchor: "middle", fill: C.warmDark, maxw: 500, sizes: ["micro"] });
}

ENG = {
  rounds: RR,
  steps: function () { return ["pickPred", "run", "pickName"]; },
  reset: function () { return { src: -1, op: -1, ap: false, t0: 0, plus: 0, sel: -1, missKey: "" }; },
  task: function (r, id) {
    if (id === "pickPred") return tr("tPred", { s: srcName(r), o: opName(r) });
    if (id === "run") return tr("tRun", { s: srcName(r), o: opName(r) });
    return tr("tName");
  },
  say: function (r, id) { return id === "pickPred" ? tr("sayPred") : id === "run" ? tr("sayRun") : tr("sayName"); },
  ready: function (r, id, w) { return id === "run" && w.ap && !filling(w, rlOf(geoS(1472), w.op)) && (!r.plus || w.plus === 1); },
  judge: function (r, id, w) { return setupOk(r, w) ? null : { kind: "setup" }; },
  reveal: function (r, id, w) { w.src = r.src; w.op = r.op; w.ap = true; w.t0 = 1; w.plus = r.plus ? 1 : 0; w.sel = -1; },
  pick: function (r, id) {
    if (id === "pickPred") return predOpts(r);
    return { opts: r.nameOpts.map(function (k) { return tr("n_" + k); }), ans: tr("n_" + r.name) };
  },
  truth: function (r) { return tr("n_" + r.name); },
  msg: function (r, id, kind) {
    if (id === "pickPred") return kind === "right" ? tr("rPred") : kind === "ans" ? tr("ansPred", { l: lst(finalVals(r, NB_MAX), 4) }) : tr("missPred");
    if (id === "run") return kind === "right" ? tr("rRun", { l: lst(finalVals(r, NB_MAX), 5) }) : kind === "ans" ? tr("ansRun") : tr("missSetup", { s: srcName(r), o: opName(r) });
    if (kind === "right") return tr("rName", { n: tr("n_" + r.name) });
    if (kind === "ans") return tr("ansName");
    var key = S.chosen != null ? r.nameOpts[S.chosen] : null;
    if (key) { S.w.missKey = key; if (bestMatch(finalVals(r, NB_MAX).slice(0, 6), seqOf(TAB[key], NB_MAX)).m === 1) return tr("missName1"); }
    return tr("missName");
  },
  hints: function (r, id) {
    var f = finalVals(r, NB_MAX);
    if (id === "pickPred") return [tr("hOp"), tr("hPred2"), tr("hPred3", { x: f[0] })];
    if (id === "run") return [tr("hOp"), tr("hRun2"), tr("missSetup", { s: srcName(r), o: opName(r) })];
    return [tr("hOp"), tr("hName2"), tr("hName3")];
  },
  working: function (r) {
    return [tr("wSrc", { l: lst(seqOf(SQ[r.src], NB_MAX), 5) }), tr("wRes", { l: lst(finalVals(r, NB_MAX), 5) }), tr("wName", { n: tr("n_" + r.name) })];
  },
  snap: function (r, w, id) {
    return { source: w.src >= 0 ? tr("s" + w.src) : "", operation: w.op >= 0 ? tr("o" + w.op) : "", result: runVals(w).slice(0, 5), answer: S.closed ? tr("n_" + r.name) : null, cardIndex: S.i };
  },
  solve: function (r, id, w) { if (id === "run") this.reveal(r, id, w); },
  wrong: function (r, id, w) { if (id === "run") { this.reveal(r, id, w); w.src = (r.src + 1) % 5; } },
  geo: function () { var w = S.w; return { nb: geoS(1472).nb, src: w.src, op: w.op, ap: w.ap, plus: w.plus }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId();
    if (id === "run") drawRun(g, bw, bh, r, w); else drawPick(g, bw, bh, r, w, id);
  },
  pillKeys: { sayPred: 0, sayRun: 0, sayName: 0, mFilling: 0, mApplied: { l: "1, 8, 27, 64, 125" }, mAskPlus: 0, mPlus: { l: "2, 4, 8, 16, 32" }, mBoth: 0, rPred: 0, missPred: 0, ansPred: { l: "7, 19, 37, 61" },
    rRun: { l: "1, 8, 27, 64, 125" }, missSetup: { s: "Powers of 2", o: "Running total, then +1" }, ansRun: 0, rName: { n: "Triangular numbers" }, missName1: 0, missName: 0, ansName: 0,
    hOp: 0, hPred2: 0, hPred3: { x: 61 }, hRun2: 0, hName2: 0, hName3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "sequence_relations_lab" });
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
