// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch2_viral_newtools/class7_ch2_gap_comparer.html ("Gap Comparer", M1.S5.T5.C15.2D1; the HTML's own id was class7_ch2_gap_comparer).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S5.T5.C15.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Gap Comparer board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Gap Comparer"></svg>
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
/* Gap Comparer · M1.S5.T5.C15.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 2 Arithmetic Expressions.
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
var TOOL_ID = "M1.S5.T5.C15.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch2:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Gap Comparer
// KEY: gap_comparer
// PICS: hero_gap

/* NCERT Ganita Prakash Grade 7 ch 2 "Arithmetic Expressions", "Comparing without working out".
   Learning object: TWO EXPRESSIONS RIDING ON A BALANCE BEAM. The numbers that differ are marked (arrow = went up / down compared with its partner);
   the child reads what changed, commits < = >, predicts how far apart the sides are, and only THEN flips "Check by working out" - which
   shows both values and tips the beam. The values are a check, never the way in. Every number on the board is computed from the two token lists. */
Object.assign(STR, {
  title: ["Gap Comparer", "अंतर से तुलना", "તફાવતથી સરખામણી"],
  blurb: ["Spot what changed. Predict which side is greater. Then check.", "देखो क्या बदला। बताओ कौन-सा पक्ष बड़ा है। फिर जाँचो।", "શું બદલાયું તે જુઓ. કઈ બાજુ મોટી છે તે કહો. પછી તપાસો."],
  finishTitle: ["Compared by looking at the changes", "बदलाव देखकर तुलना की", "ફેરફાર જોઈને સરખામણી કરી"],
  tCmp: ["Is the left side <, = or > the right side?", "क्या बायाँ पक्ष दाएँ पक्ष से <, = या > है?", "શું ડાબી બાજુ જમણી બાજુ કરતાં <, = કે > છે?"],
  tPick: ["Compared with the left side, the right side is…", "बाएँ पक्ष की तुलना में दायाँ पक्ष…", "ડાબી બાજુની સરખામણીમાં જમણી બાજુ…"],
  tPickNo: ["Which number changed, and by how much? Then: the right side is…", "कौन-सी संख्या कितनी बदली? फिर: दायाँ पक्ष…", "કઈ સંખ્યા કેટલી બદલાઈ? પછી: જમણી બાજુ…"],
  tWork: ["Flip Check by working out. Was your sign right?", "“गणना करके जाँचें” चालू करो। क्या चिह्न सही था?", "“ગણતરી કરીને તપાસો” ચાલુ કરો. ચિહ્ન સાચું હતું?"],
  sgLt: ["< less", "< छोटा", "< નાનું"], sgEq: ["= equal", "= बराबर", "= સમાન"], sgGt: ["> greater", "> बड़ा", "> મોટું"],
  sw: ["Check by working out", "गणना करके जाँचें", "ગણતરી કરીને તપાસો"],
  wMore: ["more", "ज़्यादा", "વધુ"], wLess: ["less", "कम", "ઓછું"], oSame: ["the same", "बराबर", "સરખું"],
  sayCmp: ["Look at what changed. Do not add yet.", "देखो क्या बदला। अभी जोड़ना नहीं।", "શું બદલાયું તે જુઓ. હજી સરવાળો નહીં."],
  sayPick: ["Think: what do the changes do?", "सोचो: बदलाव क्या असर डालते हैं?", "વિચારો: ફેરફારની શી અસર થાય?"],
  sayWork: ["Flip the switch to see both values.", "दोनों मान देखने के लिए स्विच चालू करो।", "બંને કિંમત જોવા સ્વિચ ચાલુ કરો."],
  mPress: ["Chosen: left {s} right. Press Check.", "चुना: बायाँ {s} दायाँ। जाँचें दबाओ।", "પસંદ: ડાબું {s} જમણું. તપાસો દબાવો."],
  mTap: ["{b} is {d} {w} than {a}.", "{b}, {a} से {d} {w} है।", "{b}, {a} કરતાં {d} {w} છે."],
  mLock: ["The switch opens after your answer.", "जवाब देने के बाद स्विच खुलेगा।", "જવાબ પછી સ્વિચ ખૂલશે."],
  mLockPick: ["Finish this question first.", "पहले यह प्रश्न पूरा करो।", "પહેલાં આ પ્રશ્ન પૂરો કરો."],
  rCmp: ["Yes! Your sign fits the changes.", "हाँ! चिह्न बदलाव से मेल खाता है।", "હા! ચિહ્ન ફેરફાર સાથે મેળ ખાય છે."],
  rCmpNo: ["Accepted. Which number changed? How much?", "ठीक। कौन-सी संख्या कितनी बदली?", "બરાબર. કઈ સંખ્યા કેટલી બદલાઈ?"],
  missCmp: ["Not yet. Look at each change again.", "अभी नहीं। हर बदलाव फिर देखो।", "હજી નહીં. દરેક ફેરફાર ફરી જુઓ."],
  ansCmp: ["Here is the right sign. See the changes.", "सही चिह्न यह है। बदलाव देखो।", "સાચું ચિહ્ન આ છે. ફેરફાર જુઓ."],
  rPick: ["Right! The changes decide it.", "सही! बदलाव ही तय करते हैं।", "સાચું! ફેરફાર જ નક્કી કરે છે."],
  missPick: ["Not quite. Think about each change.", "ठीक नहीं। हर बदलाव पर सोचो।", "બરાબર નહીં. દરેક ફેરફાર વિશે વિચારો."],
  ansPick: ["Answer: {a}. Now check it.", "उत्तर: {a}। अब जाँचो।", "જવાબ: {a}. હવે તપાસો."],
  rWork: ["{a} {s} {b}. The values agree.", "{a} {s} {b}। मान मेल खाते हैं।", "{a} {s} {b}. કિંમતો મેળ ખાય છે."],
  hCmp1: ["Which numbers differ on the two sides?", "दोनों पक्षों में कौन-सी संख्याएँ अलग हैं?", "બંને બાજુ કઈ સંખ્યાઓ અલગ છે?"],
  hCmp2: ["Added or taken away? Up or down?", "जोड़ा या घटाया? बढ़ी या घटी?", "ઉમેર્યું કે બાદ કર્યું? વધ્યું કે ઘટ્યું?"],
  hCmp3: ["How much bigger or smaller is each side?", "हर पक्ष कितना बड़ा या छोटा हुआ?", "દરેક બાજુ કેટલી મોટી કે નાની થઈ?"],
  hWk1: ["Press the Check by working out switch.", "“गणना करके जाँचें” स्विच दबाओ।", "“ગણતરી કરીને તપાસો” સ્વિચ દબાવો."],
  hWk2: ["Compare the two values with your sign.", "दोनों मानों की तुलना चिह्न से करो।", "બંને કિંમતને ચિહ્ન સાથે સરખાવો."],
  wAdd: ["{b} is {d} {w} than {a}, and it is added: the right side is {e} {w2}.", "{b}, {a} से {d} {w} है, और इसे जोड़ा गया है: दायाँ पक्ष {e} {w2} है।", "{b}, {a} કરતાં {d} {w} છે, અને તે ઉમેરાય છે: જમણી બાજુ {e} {w2} છે."],
  wSub: ["{b} is {d} {w} than {a}, and it is taken away: the right side is {e} {w2}.", "{b}, {a} से {d} {w} है, और इसे घटाया गया है: दायाँ पक्ष {e} {w2} है।", "{b}, {a} કરતાં {d} {w} છે, અને તે બાદ થાય છે: જમણી બાજુ {e} {w2} છે."],
  wMul: ["The lots go from {a} to {b}: {d} {w} lot of {k}, so the right side is {g} {w}.", "समूह {a} से {b} हुए: {k} का {d} {w} समूह, इसलिए दायाँ पक्ष {g} {w} है।", "સમૂહ {a} થી {b} થયા: {k} નો {d} {w} સમૂહ, તેથી જમણી બાજુ {g} {w} છે."],
  wNet: ["So the right side is {g} {w} than the left.", "इसलिए दायाँ पक्ष बाएँ से {g} {w} है।", "તેથી જમણી બાજુ ડાબી કરતાં {g} {w} છે."],
  wZero: ["The changes cancel out. The sides are equal.", "बदलाव एक-दूसरे को काट देते हैं। दोनों पक्ष बराबर हैं।", "ફેરફાર એકબીજાને રદ કરે છે. બંને બાજુ સમાન છે."],
  wVals: ["Working out: {x} and {y}.", "हल करने पर: {x} और {y}।", "ગણતાં: {x} અને {y}."]
});

/* a side is a token list: numbers and the operators + − × (read left to right; the only × here stands alone). */
function gcRound(L, R, extra) { var r = { steps: ["cmp", "pick1", "work"], L: L, R: R }, k; for (k in extra) r[k] = extra[k]; return r; }
var RR = [
  gcRound([57, "+", 30], [56, "+", 31], { ord: [1, 0, 2] }),
  gcRound([200, "−", 45], [200, "−", 47], { ord: [2, 1, 0] }),
  gcRound([18, "×", 6], [18, "×", 7], { ord: [0, 1, 2], third: ["m", 1] }),
  gcRound([91, "−", 35, "+", 12], [91, "−", 35, "+", 14], { ord: [1, 0, 2] }),
  gcRound([40, "+", 25], [41, "+", 24], { ord: [2, 1, 0] })
];
var GCG = null;   /* the geometry of the last draw (for geo()) */
function gcVal(t) { var s = t[0], i; for (i = 1; i < t.length; i += 2) s = t[i] === "+" ? s + t[i + 1] : t[i] === "−" ? s - t[i + 1] : s * t[i + 1]; return s; }
function gcSign(r) { var a = gcVal(r.L), b = gcVal(r.R); return a < b ? "<" : a > b ? ">" : "="; }
function gcDiffs(r) { var o = [], i; for (i = 0; i < r.L.length; i += 2) if (r.L[i] !== r.R[i]) o.push(i); return o; }
function gcGap(r) { return gcVal(r.R) - gcVal(r.L); }   /* right minus left */
function gcStr(t) { return t.join(" "); }
function gcWd(up) { return tr(up ? "wMore" : "wLess"); }
function gcOpt(o) { return o[0] === "s" ? tr("oSame") : o[1] + " " + tr(o[0] === "m" ? "wMore" : "wLess"); }
function gcBase(r) {   /* [correct, flipped, third] for the "how does the right side compare" question */
  var g = gcGap(r), a = Math.abs(g);
  return g === 0 ? [["s", 0], ["m", 1], ["l", 1]] : [[g > 0 ? "m" : "l", a], [g > 0 ? "l" : "m", a], r.third || ["s", 0]];
}
function gcGeo(bw, bh) {
  var bt = bh - 140, beamY = bt - 86, cardH = clampN(beamY - 8 - 34 - 40 - 4, 168, 236), cw = (bw - 88 - 150) / 2;
  return { bt: bt, beamY: beamY, cardH: cardH, cw: cw, lx: 44 + cw / 2, rx: bw - 44 - cw / 2, mid: bw / 2, top: beamY - 7 - cardH };
}
function gcTilt(r, w) {   /* signed shift of the LEFT card: down (+) when the left value is bigger; 0 until the switch has been flipped */
  if (!w.sw) return 0;
  var a = gcVal(r.L), b = gcVal(r.R); if (a === b) return 0;
  var s = clampN(14 + Math.abs(a - b) / Math.max(a, b) * 120, 14, 32);
  return (a > b ? 1 : -1) * s * ease((now() - w.swAt) / 700);
}
function gcCard(g, r, w, side, G, dy, id) {
  var t = side === "L" ? r.L : r.R, o = side === "L" ? r.R : r.L, cx = side === "L" ? G.lx : G.rx, cg = grp(g, { transform: "translate(0," + dy.toFixed(1) + ")" });
  var free = G.cardH - 16 - 28 - 84 - 44, gp = Math.max(2, free / 3), chH = free < 0 ? 84 + free : 84;
  var arrowCy = G.top + 22, chipCy = G.top + 8 + 28 + gp + chH / 2, tagCy = G.top + 8 + 28 + gp + chH + gp + 22, size = 56, lay;
  el("rect", { x: cx - G.cw / 2, y: G.top, width: G.cw, height: G.cardH, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, cg);
  function layout(sz) {
    var xs = [], tot = 0;
    t.forEach(function (v, i) { var num = i % 2 === 0, ch = num && v !== o[i], ww = num ? measure(String(v), sz) + (ch ? 36 : 0) : measure(v, sz) + 4; xs.push({ w: ww, ch: ch }); tot += ww; });
    return { xs: xs, tot: tot + 16 * (t.length - 1) };
  }
  lay = layout(56); if (lay.tot > G.cw - 28) { size = 44; lay = layout(44); } if (lay.tot > G.cw - 28) { size = 40; lay = layout(40); }
  var x = cx - lay.tot / 2;
  t.forEach(function (v, i) {
    var q = lay.xs[i], mx = x + q.w / 2, key = side + i;
    if (i % 2 === 1) { txt(cg, v, mx, chipCy + size * 0.35, { anchor: "middle", fill: C.ink }).setAttribute("font-size", size); }
    else if (!q.ch) { txt(cg, String(v), mx, chipCy + size * 0.35, { anchor: "middle", fill: C.ink }).setAttribute("font-size", size); }
    else {
      var up = v > o[i], col = up ? C.accent : C.warm, hit = grp(cg, { class: "btn" });
      el("rect", { x: mx - q.w / 2, y: chipCy - chH / 2, width: q.w, height: chH, rx: 18, fill: up ? C.accentPale : C.warmPale, stroke: col, "stroke-width": 4 }, hit);
      txt(hit, String(v), mx, chipCy + size * 0.35, { anchor: "middle", fill: C.ink }).setAttribute("font-size", size);
      el("path", { d: up ? "M" + (mx - 18) + " " + (arrowCy + 12) + " L" + (mx + 18) + " " + (arrowCy + 12) + " L" + mx + " " + (arrowCy - 12) + " Z" : "M" + (mx - 18) + " " + (arrowCy - 12) + " L" + (mx + 18) + " " + (arrowCy - 12) + " L" + mx + " " + (arrowCy + 12) + " Z", fill: col, "stroke-linejoin": "round" }, hit);
      if (!w.sw && (w.showAll || w.tap[key])) chip(hit, mx, tagCy, Math.abs(v - o[i]) + " " + gcWd(up), { size: "micro", h: 44, fill: up ? C.accentPale : C.warmPale, stroke: col });
      var hw = Math.max(q.w, TOUCH);
      el("rect", { x: mx - hw / 2, y: chipCy - 52, width: hw, height: 104, fill: "transparent" }, hit);
      mkTap(hit, "chg:" + key, "changed number " + v, A((function (ii, vv, oo, kk, uu) { return function () {
        w.tap[kk] = true; sfx.tick(); say(tr("mTap", { a: oo, b: vv, d: Math.abs(vv - oo), w: gcWd(uu) }), "info");
      }; })(i, v, o[i], key, up)), false);
    }
    x += q.w + 16;
  });
  if (w.sw) {   /* the value, only after the switch */
    var vp = anim(w.swAt, 600), vg = grp(cg, vp ? { class: "np-pop", style: vp } : {});
    chip(vg, cx, tagCy, "= " + gcVal(t), { size: "prompt", h: 52, fill: C.goodPale, stroke: C.good });
  }
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function () { return { ch: null, tap: {}, showAll: false, noTouch: false, sw: false, swAt: 0 }; },
  task: function (r, id, w) { return id === "cmp" ? tr("tCmp") : id === "work" ? tr("tWork") : tr(w.noTouch ? "tPickNo" : "tPick"); },
  say: function (r, id) { return id === "cmp" ? tr("sayCmp") : id === "work" ? tr("sayWork") : tr("sayPick"); },
  ready: function (r, id, w) { return id === "cmp" ? !!w.ch : id === "work" ? !!w.sw : true; },
  judge: function (r, id, w) {
    if (id !== "cmp") return null;
    if (w.ch === gcSign(r)) { w.noTouch = !w.showAll && !Object.keys(w.tap).length; return null; }
    w.showAll = true; w.ch = null;   /* a wrong choice: no values - the changes and arrows come back and the child tries again */
    return { kind: "sign" };
  },
  reveal: function (r, id, w) { if (id === "cmp") { w.ch = gcSign(r); w.showAll = true; } if (id === "work") { w.sw = true; w.swAt = now(); } },
  pick: function (r) { var b = gcBase(r), opts = r.ord.map(function (i) { return gcOpt(b[i]); }); return { opts: opts, ans: gcOpt(b[0]) }; },
  truth: function (r) { return gcStr(r.L) + " " + gcSign(r) + " " + gcStr(r.R); },
  msg: function (r, id, kind) {
    var w = S.w;
    if (id === "cmp") return kind === "right" ? tr(w.noTouch ? "rCmpNo" : "rCmp") : kind === "ans" ? tr("ansCmp") : tr("missCmp");
    if (id === "work") return tr("rWork", { a: gcVal(r.L), s: gcSign(r), b: gcVal(r.R) });
    if (kind === "right") return tr("rPick");
    if (kind === "ans") return tr("ansPick", { a: gcOpt(gcBase(r)[0]) });
    w.showAll = true;   /* a missed prediction brings the changes back on screen */
    return tr("missPick");
  },
  hints: function (r, id) { return id === "work" ? [tr("hWk1"), tr("hWk2")] : [tr("hCmp1"), tr("hCmp2"), tr("hCmp3")]; },
  onHint: function (r, id, w, rung) { if (rung >= 1 && id !== "work") w.showAll = true; },
  working: function (r) {
    var out = [], ds = gcDiffs(r), g = gcGap(r), a = Math.abs(g);
    if (r.L[1] === "×") {
      var i = ds[0], k = i === 0 ? r.L[2] : r.L[0], d = r.R[i] - r.L[i];
      out.push(tr("wMul", { a: r.L[i], b: r.R[i], d: Math.abs(d), k: k, w: gcWd(d > 0), g: Math.abs(k * d) }));
    } else ds.forEach(function (i) {
      var op = i === 0 ? "+" : r.L[i - 1], d = r.R[i] - r.L[i], e = op === "+" ? d : -d;
      out.push(tr(op === "+" ? "wAdd" : "wSub", { a: r.L[i], b: r.R[i], d: Math.abs(d), w: gcWd(d > 0), e: Math.abs(e), w2: gcWd(e > 0) }));
    });
    out.push(g === 0 ? tr("wZero") : tr("wNet", { g: a, w: gcWd(g > 0) }));
    out.push(tr("wVals", { x: gcStr(r.L) + " = " + gcVal(r.L), y: gcStr(r.R) + " = " + gcVal(r.R) }));
    return out;
  },
  snap: function (r, w) {
    var ds = gcDiffs(r);
    return { pairIndex: S.i, changedNumbers: ds.map(function (i) { return [r.L[i], r.R[i]]; }), directions: ds.map(function (i) { return r.L[i] > r.R[i] ? "left-up" : "left-down"; }),
      choice: w.ch, checkOn: !!w.sw };
  },
  solve: function (r, id, w) {
    if (id === "cmp") w.ch = gcSign(r);
    if (id === "work") { w.sw = true; w.swAt = 0; }
  },
  wrong: function (r, id, w) { if (id === "cmp") w.ch = ["<", "=", ">"].filter(function (s) { return s !== gcSign(r); })[0]; },
  introArt: function (g, x, y, w, h) { var c = x + w / 2, by = y + h / 2; gline(g, [c - 150, by], [c + 150, by], C.pill, 14); el("path", { d: "M" + c + " " + by + " L" + (c - 50) + " " + (by + 90) + " L" + (c + 50) + " " + (by + 90) + " Z", fill: C.accent }, g); },
  pointer: null,
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), G = gcGeo(bw, bh), i, dyL;
    GCG = G;
    dyL = gcTilt(r, w);
    /* fulcrum, base, beam */
    el("path", { d: "M" + G.mid + " " + G.beamY + " L" + (G.mid - 52) + " " + (G.beamY + 56) + " L" + (G.mid + 52) + " " + (G.beamY + 56) + " Z", fill: C.accent, "stroke-linejoin": "round" }, g);
    el("rect", { x: G.mid - 130, y: G.beamY + 56, width: 260, height: 14, rx: 7, fill: C.accentDark }, g);
    var xa = 60, xb = bw - 60, span = G.mid - G.lx;
    function yAt(x) { return G.beamY + dyL * (G.mid - x) / span; }
    gline(g, [xa, yAt(xa)], [xb, yAt(xb)], C.pill, 14);
    gcCard(g, r, w, "L", G, dyL, id); gcCard(g, r, w, "R", G, -dyL, id);
    el("circle", { cx: G.mid, cy: G.beamY, r: 18, fill: w.sw && gcGap(r) === 0 ? C.good : C.accentDark, stroke: "#fff", "stroke-width": 4 }, g);
    /* the sign slot between the two cards */
    var sy = G.top + G.cardH / 2;
    if (w.ch) { el("circle", { cx: G.mid, cy: sy, r: 46, fill: C.accentPale, stroke: C.accent, "stroke-width": 4 }, g); txt(g, w.ch, G.mid, sy + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.accentDark }); }
    else { el("circle", { cx: G.mid, cy: sy, r: 46, fill: "none", stroke: C.inkSoft, "stroke-width": 4, "stroke-dasharray": "6 10" }, g); txt(g, "?", G.mid, sy + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.inkSoft }); }
    /* controls: the three signs (not on the question step) and the switch */
    var inCmp = id === "cmp" && !S.closed, locked = id !== "work";
    if (!pk) ["<", "=", ">"].forEach(function (s, k) {
      var chosen = w.ch === s, done = chosen && id !== "cmp";
      bbtn(g, "sg" + k, "sign " + s, 44 + k * 270, G.bt, 250, 104, tr(["sgLt", "sgEq", "sgGt"][k]), function () {
        if (id !== "cmp") return; w.ch = s; sfx.tick(); say(tr("mPress", { s: s }), "info");
      }, { kind: done ? "good" : "ghost", selected: chosen && !done, disabled: !inCmp, dim: chosen ? false : true, size: "prompt" });
    });
    var sx = pk ? 44 : 44 + 3 * 270, sw = pk ? Math.min(574, bw - 88) : bw - 44 - sx, on = !!w.sw, tx = sx + 24, ty = G.bt + 52 - 28;
    var gs = bbtn(g, "sw", "Check by working out", sx, G.bt, sw, 104, null, function () {
      if (locked) { sfx.tick(); say(tr(id === "cmp" ? "mLock" : "mLockPick"), "info"); return; }
      w.sw = !w.sw; w.swAt = now(); sfx.tick(); if (w.sw) tween(780);
    }, { kind: on ? "selected" : "ghost", dim: false, size: "label" });
    var cs = grp(gs, { opacity: locked ? 0.5 : null });
    el("rect", { x: tx, y: ty, width: 112, height: 56, rx: 28, fill: locked ? "#DCE2EA" : on ? C.accent : "#B8C4D4" }, cs);
    var kx = on ? tx + 112 - 28 : tx + 28;
    el("circle", { cx: kx, cy: ty + 28, r: 22, fill: "#fff" }, cs);
    if (locked) {
      el("rect", { x: kx - 9, y: ty + 25, width: 18, height: 14, rx: 3, fill: C.inkSoft }, cs);
      el("path", { d: "M" + (kx - 6) + " " + (ty + 25) + " v-5 a6 6 0 0 1 12 0 v5", fill: "none", stroke: C.inkSoft, "stroke-width": 3.5, "stroke-linecap": "round" }, cs);
    }
    txt(cs, tr("sw"), tx + 112 + 22, G.bt + 52 + T.micro * 0.35, { size: "micro", fill: locked ? C.inkSoft : on ? C.accentDark : C.ink, maxw: sx + sw - (tx + 134) - 14 });
  },
  geo: function () { return GCG; },
  pillKeys: { sayCmp: 0, sayPick: 0, sayWork: 0, mPress: { s: ">" }, mTap: { a: 56, b: 57, d: 1, w: "ज़्यादा" }, mLock: 0, mLockPick: 0, rCmp: 0, rCmpNo: 0, missCmp: 0, ansCmp: 0, rPick: 0, missPick: 0,
    ansPick: { a: "18 ज़्यादा" }, rWork: { a: 155, s: "<", b: 153 }, hCmp1: 0, hCmp2: 0, hCmp3: 0, hWk1: 0, hWk2: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "gap_comparer" });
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
