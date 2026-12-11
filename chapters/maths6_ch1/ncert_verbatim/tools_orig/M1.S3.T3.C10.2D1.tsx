// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch1_viral_newtools/class6_ch1_sequence_rule_finder.html ("Sequence Rule Finder", M1.S4.T4.C12.2D1; the HTML's own id was class6_ch1_sequence_rule_finder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S4.T4.C12.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Sequence Rule Finder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Sequence Rule Finder"></svg>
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
/* Sequence Rule Finder · M1.S4.T4.C12.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 1 Patterns in Mathematics.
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
var TOOL_ID = "M1.S4.T4.C12.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Sequence Rule Finder
// KEY: sequence_rule_finder
// PICS: hero_rule

/* NCERT Ganita Prakash Grade 6 ch 1 (Patterns in Mathematics), number sequences. Slot M1.S4.T4.C12.2D1.
   Learning object: a rule is right only if it fits EVERY term. Round = one plan card: pick a rule, press Test (an arc over every jump, green or red),
   then type the next three terms on an on-board keypad. Everything on the board is computed from the six terms. */
Object.assign(STR, {
  title: ["Sequence Rule Finder", "अनुक्रम का नियम खोजो", "ક્રમનો નિયમ શોધો"],
  blurb: ["Find the rule. Test it on every term.", "नियम ढूँढो। हर पद पर परखो।", "નિયમ શોધો. દરેક પદ પર ચકાસો."],
  finishTitle: ["Six sequences solved", "छह अनुक्रम हल हुए", "છ ક્રમ ઉકેલાયા"],
  tRule: ["Pick the rule, press Test, then Check.", "नियम चुनो, परखें दबाओ, फिर जाँचो।", "નિયમ પસંદ કરો, અજમાવો દબાવો, પછી તપાસો."],
  tNext: ["Type the next three terms.", "अगले तीन पद लिखो।", "આગળનાં ત્રણ પદ લખો."],
  sayRule: ["Look at the jumps. Pick a rule.", "छलाँगें देखो। एक नियम चुनो।", "કૂદકા જુઓ. એક નિયમ પસંદ કરો."],
  sayTest: ["Now press Test.", "अब परखें दबाओ।", "હવે અજમાવો દબાવો."],
  sayNext: ["Tap a box. Type the next term.", "डिब्बे पर दबाओ। अगला पद लिखो।", "ખાનામાં ટેપ કરો. આગળનું પદ લખો."],
  tPass: ["This rule fits every term!", "यह नियम हर पद पर ठीक बैठता है!", "આ નિયમ દરેક પદને બંધબેસે છે!"],
  tf0: ["Add {d} fails at {a} to {b}.", "{d} जोड़ना {a} से {b} पर चूकता है।", "{d} ઉમેરવું {a} થી {b} પર ચૂકે છે."],
  tf1: ["The jumps do not grow steadily.", "छलाँगें एक-सी दर से नहीं बढ़तीं।", "કૂદકા એકસરખા દરે વધતા નથી."],
  tf2: ["Multiply by {m} fails at {a} to {b}.", "{m} से गुणा {a} से {b} पर चूकता है।", "{m} વડે ગુણાકાર {a} થી {b} પર ચૂકે છે."],
  tf3: ["{a} + {b} is not {c}.", "{a} + {b}, {c} नहीं है।", "{a} + {b}, {c} નથી."],
  rRule: ["Yes! That rule fits every term.", "सही! यह नियम हर पद पर ठीक है।", "સાચું! આ નિયમ દરેક પદને બંધબેસે છે."],
  missRule: ["That rule does not fit. Try another.", "यह नियम ठीक नहीं। दूसरा आज़माओ।", "આ નિયમ બંધબેસતો નથી. બીજો અજમાવો."],
  ansRule: ["The rule: {r}", "नियम: {r}", "નિયમ: {r}"],
  rNext: ["All three terms are right!", "तीनों पद सही हैं!", "ત્રણેય પદ સાચાં છે!"],
  mNext: ["Look at {e}. Fix the red box.", "{e} देखो। लाल डिब्बा ठीक करो।", "{e} જુઓ. લાલ ખાનું સુધારો."],
  ansNext: ["The next terms: {l}", "अगले पद: {l}", "આગળનાં પદ: {l}"],
  hR1: ["Look at how each term changes.", "देखो हर पद कैसे बदलता है।", "જુઓ દરેક પદ કેવી રીતે બદલાય છે."],
  hR2: ["Pick each rule and press Test.", "हर नियम चुनो और परखें दबाओ।", "દરેક નિયમ પસંદ કરો અને અજમાવો."],
  hR3: ["The jumps are {j}.", "छलाँगें हैं {j}।", "કૂદકા છે {j}."],
  hN1: ["Find the jump between the last two terms.", "आख़िरी दो पदों के बीच की छलाँग ढूँढो।", "છેલ્લાં બે પદ વચ્ચેનો કૂદકો શોધો."],
  hN2: ["Apply the rule once to the last term.", "आख़िरी पद पर नियम एक बार लगाओ।", "છેલ્લા પદ પર નિયમ એક વાર લગાવો."],
  hN3: ["For the first box, work out {e}.", "पहले डिब्बे के लिए {e} निकालो।", "પહેલા ખાના માટે {e} ગણો."],
  rn0: ["Add the|same number", "समान संख्या|जोड़ो", "સરખી સંખ્યા|ઉમેરો"],
  rn1: ["Add a|growing number", "बढ़ती संख्या|जोड़ो", "વધતી સંખ્યા|ઉમેરો"],
  rn2: ["Multiply|by a number", "एक संख्या से|गुणा करो", "એક સંખ્યાથી|ગુણાકાર"],
  rn3: ["Add the|two before", "पिछले दो पद|जोड़ो", "આગળનાં બે પદ|ઉમેરો"],
  rf0: ["Add {d} each time", "हर बार {d} जोड़ो", "દર વખતે {d} ઉમેરો"],
  rf1: ["Jumps grow by {s} each time", "छलाँग हर बार {s} बढ़ती है", "કૂદકો દર વખતે {s} વધે છે"],
  rf2: ["Multiply by {m} each time", "हर बार {m} से गुणा करो", "દર વખતે {m} વડે ગુણો"],
  rf3: ["Add the two terms before", "पिछले दो पद जोड़ो", "આગળનાં બે પદ ઉમેરો"],
  test: ["Test", "परखें", "અજમાવો"], growBy: ["Grows by", "बढ़त", "વધારો"],
  wRule: ["The rule: {r}.", "नियम: {r}।", "નિયમ: {r}."], wJumps: ["The jumps: {j}.", "छलाँगें: {j}।", "કૂદકા: {j}."],
  wNext: ["The next three terms: {l}.", "अगले तीन पद: {l}।", "આગળનાં ત્રણ પદ: {l}."],
  wSq: ["Square numbers: 1×1, 2×2, 3×3 ...", "वर्ग संख्याएँ: 1×1, 2×2, 3×3 ...", "ચોરસ સંખ્યાઓ: 1×1, 2×2, 3×3 ..."]
});

/* t = the six terms shown, nx = the next three, rule = 0 add the same number, 1 add a growing number, 2 multiply, 3 add the two before */
var RR = [
  { steps: ["rule", "next3"], t: [1, 3, 5, 7, 9, 11], rule: 0, nx: [13, 15, 17] },
  { steps: ["rule", "next3"], t: [1, 3, 6, 10, 15, 21], rule: 1, nx: [28, 36, 45] },
  { steps: ["rule", "next3"], t: [1, 4, 9, 16, 25, 36], rule: 1, nx: [49, 64, 81], sq: true },
  { steps: ["rule", "next3"], t: [1, 2, 3, 5, 8, 13], rule: 3, nx: [21, 34, 55] },
  { steps: ["rule", "next3"], t: [1, 2, 4, 8, 16, 32], rule: 2, nx: [64, 128, 256] },
  { steps: ["rule", "next3"], t: [1, 3, 9, 27, 81, 243], rule: 2, nx: [729, 2187, 6561] }
];
var SG = {};   /* board geometry of the last draw, for the gesture test */
function seqOf(r) { return r.t.concat(r.nx); }
function jumpsOf(a) { var j = [], k; for (k = 0; k + 1 < a.length; k++) j.push(a[k + 1] - a[k]); return j; }
/* try rule `rule` on the six shown terms: for every jump, does it fit? ok[k] = true | false | null (no test for that jump), lab[k] = the result written on the arc,
   bad = the first term where it fails (or -1), par = the numbers for the message */
function evalRule(t, rule) {
  var j = jumpsOf(t), ok = [], lab = [], bad = -1, par = {}, k, s, m;
  function note(k, good, p) { ok[k] = good; if (!good && bad < 0) { bad = k + 1; par = p; } }
  if (rule === 0) for (k = 0; k < 5; k++) { lab[k] = "+" + j[k]; note(k, j[k] === j[0], { d: j[0], a: t[k], b: t[k + 1] }); }
  if (rule === 1) { s = j[1] - j[0]; for (k = 0; k < 5; k++) { lab[k] = "+" + j[k]; note(k, k === 0 || (s !== 0 && j[k] - j[k - 1] === s), {}); } }
  if (rule === 2) { m = t[1] / t[0]; for (k = 0; k < 5; k++) { lab[k] = "×" + fmt(t[k + 1] / t[k], 1); note(k, t[k + 1] === t[k] * m, { m: m, a: t[k], b: t[k + 1] }); } }
  if (rule === 3) for (k = 0; k < 5; k++) { if (k === 0) { ok[0] = null; lab[0] = ""; continue; } lab[k] = t[k - 1] + "+" + t[k]; note(k, t[k + 1] === t[k] + t[k - 1], { a: t[k - 1], b: t[k], c: t[k + 1] }); }
  return { ok: ok, lab: lab, bad: bad, par: par };
}
function ruleSlots(r) { var j = jumpsOf(r.t); return r.rule === 0 ? { d: j[0] } : r.rule === 1 ? { s: j[1] - j[0] } : r.rule === 2 ? { m: r.t[1] / r.t[0] } : {}; }
function ruleFull(r) { return tr("rf" + r.rule, ruleSlots(r)); }
function jumpLabel(r, n) {   /* the rule written under jump n of the full 9-term sequence */
  var a = seqOf(r), j = a[n + 1] - a[n];
  return r.rule === 0 || r.rule === 1 ? "+" + j : r.rule === 2 ? "×" + (a[n + 1] / a[n]) : n === 0 ? "" : a[n - 1] + "+" + a[n];
}
function exprFor(r, i) {   /* the rule applied ONCE to the term before next-term i */
  var a = seqOf(r), n = 6 + i, j = jumpsOf(r.t), prev = a[n - 1];
  if (r.rule === 0) return prev + " + " + j[0];
  if (r.rule === 1) return prev + " + " + (prev - a[n - 2] + j[1] - j[0]);
  if (r.rule === 2) return prev + " × " + r.t[1] / r.t[0];
  return a[n - 2] + " + " + prev;
}
function failMsg(rule, e) {
  var p = e.par; return rule === 0 ? tr("tf0", p) : rule === 1 ? tr("tf1") : rule === 2 ? tr("tf2", p) : tr("tf3", p);
}
function pickRule(i) { var w = S.w; if (S.closed) return; w.rule = i; w.tested = -1; sfx.tick(); say(tr("sayTest")); }
function doTest() {
  var w = S.w, r = roundOf(); if (w.rule < 0 || S.closed) return;
  w.tested = w.rule; w.testAt = now(); tween(1700);
  var e = evalRule(r.t, w.rule);
  if (e.bad < 0) { sfx.ok(); say(tr("tPass"), "good"); } else { sfx.miss(); say(failMsg(w.rule, e), "miss"); }
}
function selBox(i) { if (S.closed) return; S.w.sel = i; sfx.tick(); }
function editBox(f) { var w = S.w; if (S.closed) return; f(w); w.chk[w.sel] = null; if (w.ex === w.sel) w.ex = -1; sfx.tick(); }
function typeDigit(d) { editBox(function (w) { var v = w.vals[w.sel]; if (v.length < 4) w.vals[w.sel] = v === "0" ? d : v + d; }); }
function backspace() { editBox(function (w) { w.vals[w.sel] = w.vals[w.sel].slice(0, -1); }); }
function nextBox() { var w = S.w; if (S.closed) return; w.sel = (w.sel + 1) % 3; sfx.tick(); }

function haloTxt(g, s, x, y, col, size) {
  var t = txt(g, s, x, y, { size: size || "micro", anchor: "middle", fill: col });
  t.setAttribute("stroke", C.cloth); t.setAttribute("stroke-width", 8); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t;
}
function arcOver(g, xa, xb, y, col, dash, label, ink, sty) {
  var gg = grp(g, sty ? { class: "np-lay", style: sty } : {});
  el("path", { d: "M" + xa.toFixed(1) + " " + y + " Q" + ((xa + xb) / 2).toFixed(1) + " " + (y - 78) + " " + xb.toFixed(1) + " " + y, fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round", "stroke-dasharray": dash || null }, gg);
  if (label) haloTxt(gg, label, (xa + xb) / 2, y - 52, ink);
}
function ruleLines(k) { return tr("rn" + k).split("|"); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function () { return { rule: -1, tested: -1, testAt: 0, vals: ["", "", ""], sel: 0, chk: [null, null, null], ex: -1 }; },
  task: function (r, id) { return id === "rule" ? tr("tRule") : tr("tNext"); },
  say: function (r, id) { return id === "rule" ? tr("sayRule") : tr("sayNext"); },
  ready: function (r, id, w) { return id === "rule" ? w.tested >= 0 && w.tested === w.rule : w.vals.every(function (v) { return v !== ""; }); },
  judge: function (r, id, w) {
    if (id === "rule") return w.tested === r.rule ? null : { kind: "rule" };
    var bad = -1;
    w.chk = r.nx.map(function (n, i) { var ok = w.vals[i] !== "" && Number(w.vals[i]) === n; if (!ok && bad < 0) bad = i; return ok; });
    w.ex = bad; return bad < 0 ? null : { i: bad };
  },
  reveal: function (r, id, w) {
    if (id === "rule") { w.rule = w.tested = r.rule; w.testAt = 0; }
    else { w.vals = r.nx.map(String); w.chk = [true, true, true]; w.ex = -1; }
  },
  pick: function () { return { opts: [], ans: "" }; },
  truth: function (r) { return ruleFull(r) + "; " + r.nx.join(", "); },
  msg: function (r, id, kind, j) {
    if (id === "rule") return kind === "right" ? tr("rRule") : kind === "ans" ? tr("ansRule", { r: ruleFull(r) }) : tr("missRule");
    return kind === "right" ? tr("rNext") : kind === "ans" ? tr("ansNext", { l: r.nx.join(", ") }) : tr("mNext", { e: exprFor(r, j ? j.i : 0) });
  },
  hints: function (r, id, w) {
    if (id === "rule") return [tr("hR1"), tr("hR2"), tr("hR3", { j: jumpsOf(r.t).join(", ") })];
    var f = w.chk.findIndex(function (c) { return c !== true; }); if (f < 0) f = 0;
    return [tr("hN1"), tr("hN2"), tr("hN3", { e: exprFor(r, f) })];
  },
  working: function (r) {
    var l = [tr("wRule", { r: ruleFull(r) }), tr("wJumps", { j: jumpsOf(seqOf(r)).join(", ") }), tr("wNext", { l: r.nx.join(", ") })];
    if (r.sq) l.push(tr("wSq")); return l;
  },
  snap: function (r, w, id) { return { card: S.i + 1, terms: r.t.slice(), ruleChosen: w.rule, ruleTested: w.tested, enteredTerms: w.vals.slice(), selectedBox: w.sel }; },
  solve: function (r, id, w) {
    if (id === "rule") { w.rule = w.tested = r.rule; w.testAt = 0; }
    else { w.vals = r.nx.map(String); }
  },
  wrong: function (r, id, w) {
    if (id === "rule") { w.rule = w.tested = (r.rule + 1) % 4; w.testAt = 0; }
    else w.vals = r.nx.map(function (n) { return String(n + 1); });
  },
  introArt: null,
  geo: function () { return SG; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), a = seqOf(r), j = jumpsOf(a), pitch = (bw - 88) / 9, boxW = pitch - 26, boxH = 96, i, k;
    var yB = 124 + Math.max(0, bh - 518) * 0.25, yA = yB - 6, accepted = id === "next3", ev = id === "rule" && w.tested >= 0 ? evalRule(r.t, w.tested) : null;
    var cxs = []; for (i = 0; i < 9; i++) cxs.push(44 + pitch * (i + 0.5));
    SG = { cx: cxs, yB: yB, boxW: boxW, boxH: boxH, picker: bh - 152 };
    /* the nine boxes */
    for (i = 0; i < 9; i++) {
      var x = cxs[i] - boxW / 2, given = i < 6, st = given ? null : w.chk[i - 6], fill = "#fff", stroke = C.hair, sw = 3, dash = null, label = given ? String(a[i]) : w.vals[i - 6];
      if (given) {
        if (ev) { if (ev.bad === i) { fill = "#FBE3DE"; stroke = C.coralDark; sw = 6; } else if (i > 0 && ev.ok[i - 1] === true) { stroke = C.good; sw = 5; } }
        else if (accepted) { stroke = C.good; sw = 4; }
      } else if (id === "rule") { fill = "#FFFDF4"; dash = "10 10"; stroke = "#B8C4D4"; label = ""; }
      else if (st === true) { fill = C.goodPale; stroke = C.good; sw = 5; }
      else if (st === false) { fill = "#FBE3DE"; stroke = C.coralDark; sw = 6; }
      else { fill = "#FFFDF4"; if (w.sel === i - 6 && !S.closed) { stroke = C.purple; sw = 6; } else { stroke = "#B8C4D4"; dash = "10 10"; } }
      var bg = given || id === "rule" || S.closed ? grp(g, {}) : grp(g, { class: "btn" });
      el("rect", { x: x, y: yB, width: boxW, height: boxH, rx: 20, fill: fill, stroke: stroke, "stroke-width": sw, "stroke-dasharray": dash }, bg);
      if (label) txt(bg, label, cxs[i], yB + boxH / 2 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: C.ink, maxw: boxW - 14, sizes: ["prompt", "label", "micro"] });
      else if (!given && id === "rule") txt(bg, "?", cxs[i], yB + boxH / 2 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: "#B8C4D4" });
      else if (!given && w.sel === i - 6 && !S.closed) el("line", { x1: cxs[i], x2: cxs[i], y1: yB + 22, y2: yB + boxH - 22, stroke: C.purple, "stroke-width": 4, "stroke-linecap": "round" }, bg);
      if (!given && id === "next3") {
        el("rect", { x: x, y: yB - 4, width: boxW, height: Math.max(boxH, TOUCH) + 4, fill: "transparent" }, bg);
        mkTap(bg, "box:" + (i - 6), "term", (function (q) { return A(function () { selBox(q); }); })(i - 6), S.closed);
      }
    }
    /* arcs over the jumps: faint question marks before the test, then the result of the test on EVERY jump */
    for (k = 0; k < 5; k++) {
      if (id === "rule") {
        if (!ev) arcOver(g, cxs[k], cxs[k + 1], yA, "#B8C4D4", "2 12", "?", C.inkSoft);
        else {
          var okk = ev.ok[k], sty = w.testAt ? animD(w.testAt, 160 * k, 380) : null;
          arcOver(g, cxs[k], cxs[k + 1], yA, okk === null ? C.hair : okk ? C.good : C.coralDark, okk === false ? "14 10" : null, ev.lab[k], okk === false ? C.coralDark : C.goodDark, sty);
        }
      } else arcOver(g, cxs[k], cxs[k + 1], yA, C.good, null, "", C.goodDark);
    }
    if (id === "next3") for (k = 0; k < 3; k++) {
      var sh = w.chk[k] === true; if (sh) arcOver(g, cxs[5 + k], cxs[6 + k], yA, C.good, null, "", C.goodDark);
      else if (w.ex === k && w.chk[k] === false) arcOver(g, cxs[5 + k], cxs[6 + k], yA, C.warm, "14 10", exprFor(r, k), C.warmDark);
    }
    /* the rule written under each jump (once the rule is accepted), and what the jumps themselves grow by */
    var yJ = yB + boxH + 40, yD = yJ + 58;
    if (accepted) for (k = 0; k < 8; k++) {
      var done = k < 5 || w.chk[k - 5] === true, lb = jumpLabel(r, k);
      if (done && lb) chip(g, (cxs[k] + cxs[k + 1]) / 2, yJ, lb, { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
    }
    if ((accepted && r.rule === 1) || (ev && w.tested === 1)) {
      txt(g, tr("growBy"), 52, yD + T.micro * 0.35, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 190 });
      for (k = 1; k < (accepted ? 8 : 5); k++) {
        if (accepted && k >= 5 && w.chk[k - 5] !== true) continue;
        var good = accepted || ev.ok[k], dl = (j[k] - j[k - 1]);
        chip(g, cxs[k], yD, (dl >= 0 ? "+" : "") + dl, { size: "micro", fill: good ? C.goodPale : "#FBE3DE", stroke: good ? C.good : C.coralDark, ink: good ? C.goodDark : C.coralDark, minw: 90 });
      }
    }
    if (S.closed && r.sq) for (i = 0; i < 9; i++) chip(g, cxs[i], yD + 70, (i + 1) + "×" + (i + 1), { size: "micro", fill: C.accentPale, stroke: C.accent, ink: C.accentDark, minw: 100 });
    /* the control row, drawn last: four rules and Test, or the keypad */
    var py = bh - 152, x0 = 44, tot = bw - 88;
    if (S.closed) return;
    if (id === "rule") {
      var tw = 230, gap = 12, cw = (tot - tw - 16 - 3 * gap) / 4;
      for (k = 0; k < 4; k++) (function (q) {
        var sel = w.rule === q, x = x0 + q * (cw + gap), ls = ruleLines(q), ink = sel ? C.accentDark : C.accent;
        var b = bbtn(g, "rule:" + q, ls.join(" "), x, py, cw, 104, null, function () { pickRule(q); }, { kind: "ghost", selected: sel, r: 22, dim: false });
        ls.forEach(function (ln, n) { txt(b, ln, x + cw / 2, py + 104 / 2 + (n ? 34 : -4), { size: "label", anchor: "middle", fill: ink, maxw: cw - 22, sizes: ["label", "micro"] }); });
      })(k);
      bbtn(g, "test", "Test", x0 + tot - tw, py, tw, 104, tr("test"), doTest, { kind: "primary", size: "prompt", disabled: w.rule < 0 });
    } else {
      var kg = 8, kw = (tot - 11 * kg) / 12, keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "back", "next"];
      keys.forEach(function (key, n) {
        var x = x0 + n * (kw + kg);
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
  },
  pillKeys: { sayRule: 0, sayTest: 0, sayNext: 0, tPass: 0, tf0: { d: 2, a: 3, b: 6 }, tf1: 0, tf2: { m: 3, a: 9, b: 27 }, tf3: { a: 13, b: 21, c: 55 }, rRule: 0, missRule: 0,
    ansRule: { r: "Jumps grow by 1 each time" }, rNext: 0, mNext: { e: "729 × 3" }, ansNext: { l: "729, 2187, 6561" }, hR1: 0, hR2: 0, hR3: { j: "2, 6, 18, 54, 162" }, hN1: 0, hN2: 0, hN3: { e: "243 × 3" } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "sequence_rule_finder" });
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
