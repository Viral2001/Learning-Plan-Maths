// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch3_viral_newtools/class7_ch3_two_level_carry_and_break_bench.html ("Two Level Carry and Break Bench", M1.S8.T8.C60.2D1; the HTML's own id was class7_ch3_two_level_carry_and_break_bench).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S8.T8.C60.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Two Level Carry and Break Bench board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Two Level Carry and Break Bench"></svg>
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
/* Two Level Carry and Break Bench · M1.S8.T8.C60.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 3 A Peek Beyond the Point.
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
var TOOL_ID = "M1.S8.T8.C60.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch3:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Two Level Carry and Break Bench
// KEY: two_level_carry_and_break_bench
// PICS: hero_bench

/* NCERT Ganita Prakash Grade 7 ch 3, adding and subtracting tenths and hundredths (plan v38, slot M1.S8.T8.C60.2D1).
   Learning object: a BENCH with three trays (units, tenths, hundredths) of counters. Combine / take away tray by tray, carry ten up one tray,
   break one down into ten in the tray below; the written column beside the bench follows every move. Every amount is kept as three exact
   integer counts [units, tenths, hundredths]; no floating point is ever used for a value. */
Object.assign(STR, {
  title: ["Two Level Carry and Break Bench", "दो स्तर का हासिल और उधार बेंच", "બે સ્તરની હાથ અને ઉછીનું બેન્ચ"],
  blurb: ["Carry ten up. Break one down. Add and subtract exactly.", "दस को ऊपर ले जाओ। एक को तोड़ो। ठीक जोड़ो-घटाओ।", "દસને ઉપર લઈ જાઓ. એકને તોડો. બરાબર સરવાળો-બાદબાકી કરો."],
  finishTitle: ["Six sums and differences on the bench", "बेंच पर छह जोड़ और घटाव", "બેન્ચ પર છ સરવાળા અને બાદબાકી"],
  tray0: ["Units", "इकाई", "એકમ"], tray1: ["Tenths", "दसवाँ भाग", "દશાંશ"], tray2: ["Hundredths", "सौवाँ भाग", "સોમો ભાગ"],
  wp0: ["units", "इकाई", "એકમ"], wp1: ["tenths", "दसवें भाग", "દશાંશ"], wp2: ["hundredths", "सौवें भाग", "સોમા ભાગ"],
  ws0: ["unit", "इकाई", "એકમ"], ws1: ["tenth", "दसवाँ भाग", "દશાંશ"], ws2: ["hundredth", "सौवाँ भाग", "સોમો ભાગ"],
  bComb: ["Combine", "जोड़ें", "ભેગા કરો"], bTake: ["Take away", "घटाएँ", "બાદ કરો"], bCarry: ["Carry up", "हासिल ऊपर", "હાથ ઉપર"], bBreak: ["Break down", "उधार लो", "ઉછીનું લો"],
  yourAns: ["Your answer", "तुम्हारा उत्तर", "તમારો જવાબ"],
  tAdd: ["Add {a} and {b} on the bench.", "बेंच पर {a} और {b} जोड़ो।", "બેન્ચ પર {a} અને {b} ઉમેરો."],
  tSub: ["Take {b} from {a} on the bench.", "बेंच पर {a} में से {b} घटाओ।", "બેન્ચ પર {a} માંથી {b} બાદ કરો."],
  tType: ["Type the answer to {a} {s} {b}.", "{a} {s} {b} का उत्तर लिखो।", "{a} {s} {b} નો જવાબ લખો."],
  tPickAdd: ["How many carries did this sum need?", "इस जोड़ में कितनी बार हासिल लगा?", "આ સરવાળામાં કેટલી વાર હાથ લેવો પડ્યો?"],
  tPickSub: ["How many breaks did this take?", "इसमें कितनी बार उधार लेना पड़ा?", "આમાં કેટલી વાર ઉછીનું લેવું પડ્યું?"],
  sayBench: ["Pick a tray. Then press a button.", "ट्रे चुनो। फिर बटन दबाओ।", "ટ્રે પસંદ કરો. પછી બટન દબાવો."],
  sayType: ["Read the three trays. Type the answer.", "तीनों ट्रे देखो। उत्तर लिखो।", "ત્રણે ટ્રે જુઓ. જવાબ લખો."],
  sayPick: ["Look at the written column. Pick one.", "लिखा हुआ स्तंभ देखो। एक चुनो।", "લખેલો સ્તંભ જુઓ. એક પસંદ કરો."],
  mComb: ["{t}: {n} + {m} = {s}", "{t}: {n} + {m} = {s}", "{t}: {n} + {m} = {s}"],
  mTake: ["{t}: {n} − {m} = {s}", "{t}: {n} − {m} = {s}", "{t}: {n} − {m} = {s}"],
  mBlock: ["Not enough in {t}. Break from above.", "{t} में कम हैं। ऊपर से उधार लो।", "{t} માં ઓછા છે. ઉપરથી ઉછીનું લો."],
  mCarry: ["10 {a} = 1 {b}. Carried up.", "10 {a} = 1 {b}। ऊपर ले गए।", "10 {a} = 1 {b}. ઉપર લઈ ગયા."],
  mBreak: ["1 {a} = 10 {b}. Broken down.", "1 {a} = 10 {b}। तोड़ दिया।", "1 {a} = 10 {b}. તોડી નાખ્યું."],
  mNoCarry: ["Only {n} here. Need 10 to carry.", "यहाँ सिर्फ़ {n} हैं। हासिल को 10 चाहिए।", "અહીં ફક્ત {n} છે. હાથ માટે 10 જોઈએ."],
  mNoBreak: ["This tray is empty. Nothing to break.", "यह ट्रे खाली है। तोड़ने को कुछ नहीं।", "આ ટ્રે ખાલી છે. તોડવા કંઈ નથી."],
  mNoPt: ["Where does the decimal point go?", "दशमलव बिंदु कहाँ लगेगा?", "દશાંશ ચિહ્ન ક્યાં આવશે?"],
  mUnitsW: ["Check the units tray again.", "इकाई ट्रे फिर देखो।", "એકમ ટ્રે ફરી જુઓ."],
  mTenthW: ["Check the tenths digit.", "दसवें भाग का अंक देखो।", "દશાંશનો અંક જુઓ."],
  mHundW: ["Check the hundredths digit.", "सौवें भाग का अंक देखो।", "સોમા ભાગનો અંક જુઓ."],
  mTypeW: ["Not quite. Read the trays again.", "अभी नहीं। ट्रे फिर पढ़ो।", "હજી નહીં. ટ્રે ફરી વાંચો."],
  rBench: ["The bench is done. Now read the trays.", "बेंच पूरी हुई। अब ट्रे पढ़ो।", "બેન્ચ પૂરી થઈ. હવે ટ્રે વાંચો."],
  rType: ["Yes! {v} is right.", "हाँ! {v} सही है।", "હા! {v} સાચું છે."],
  rPick: ["Right! The bench showed {n}.", "सही! बेंच पर {n} बार हुआ।", "સાચું! બેન્ચ પર {n} વાર થયું."],
  missPend: ["{t} tray is not finished yet.", "{t} ट्रे अभी पूरी नहीं हुई।", "{t} ટ્રે હજી પૂરી નથી."],
  missTen: ["{t} tray still has 10 or more.", "{t} ट्रे में अब भी 10 या अधिक हैं।", "{t} ટ્રેમાં હજી 10 કે વધુ છે."],
  missPick: ["Count the small marks in the column.", "स्तंभ में छोटे निशान गिनो।", "સ્તંભમાં નાનાં નિશાન ગણો."],
  ansBench: ["Here is the finished bench.", "यह रही पूरी बेंच।", "આ રહી પૂરી બેન્ચ."],
  ansType: ["The answer is {v}.", "उत्तर {v} है।", "જવાબ {v} છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hB1: ["Which tray do you work on first?", "पहले किस ट्रे पर काम करोगे?", "પહેલાં કઈ ટ્રે પર કામ કરશો?"],
  hB2: ["Ten in one tray make one in the tray above.", "एक ट्रे की दस गोटी = ऊपर की ट्रे की एक।", "એક ટ્રેની દસ ગોટી = ઉપરની ટ્રેની એક."],
  hB3a: ["Combine first. Ten or more? Carry up.", "पहले जोड़ो। दस या अधिक? ऊपर ले जाओ।", "પહેલાં ભેગા કરો. દસ કે વધુ? ઉપર લઈ જાઓ."],
  hB3s: ["Too few? Break one from the tray above.", "कम पड़ें? ऊपर की ट्रे से एक तोड़ो।", "ઓછા પડે? ઉપરની ટ્રેમાંથી એક તોડો."],
  hT1: ["Which tray gives the whole number?", "पूरी संख्या किस ट्रे से मिलती है?", "આખી સંખ્યા કઈ ટ્રેમાંથી મળે?"],
  hT2: ["Then the point, then tenths, hundredths.", "फिर बिंदु, फिर दसवाँ, सौवाँ अंक।", "પછી ચિહ્ન, પછી દશાંશ, સોમો અંક."],
  hT3: ["Units, then the point, then the digits.", "इकाई, फिर बिंदु, फिर अंक।", "એકમ, પછી ચિહ્ન, પછી અંકો."],
  hP1: ["Look at the written column.", "लिखा हुआ स्तंभ देखो।", "લખેલો સ્તંભ જુઓ."],
  hP2: ["Look for the small marks on the digits.", "अंकों पर छोटे निशान ढूँढो।", "અંકો પર નાનાં નિશાન શોધો."],
  hP3: ["Each carry or break leaves one mark.", "हर हासिल या उधार एक निशान छोड़ता है।", "દરેક હાથ કે ઉછીનું એક નિશાન મૂકે છે."],
  wAdd: ["{t}: {e} = {s}", "{t}: {e} = {s}", "{t}: {e} = {s}"],
  wCarry: ["; carry 1, keep {k}", "; 1 हासिल, {k} रखो", "; 1 હાથ, {k} રાખો"],
  wSub: ["{t}: {a} − {b} = {r}", "{t}: {a} − {b} = {r}", "{t}: {a} − {b} = {r}"],
  wBrk: ["{t}: {a} is too few. Break 1: {c} − {b} = {r}", "{t}: {a} कम हैं। 1 उधार लो: {c} − {b} = {r}", "{t}: {a} ઓછા છે. 1 ઉછીનું લો: {c} − {b} = {r}"],
  wAns: ["Answer: {v}", "उत्तर: {v}", "જવાબ: {v}"],
  w2: ["Ten hundredths make one tenth. Ten tenths make one unit.", "दस सौवें भाग = एक दसवाँ भाग। दस दसवें भाग = एक इकाई।", "દસ સોમા ભાગ = એક દશાંશ. દસ દશાંશ = એક એકમ."]
});

/* the six cards of the plan, as [units, tenths, hundredths] counts */
var RR = [
  { op: "+", A: [15, 3, 4], B: [2, 6, 8], steps: ["bench", "type", "pickN"] },
  { op: "-", A: [25, 9, 0], B: [6, 4, 7], steps: ["bench", "type", "pickN"] },
  { op: "-", A: [15, 3, 4], B: [2, 6, 8], steps: ["bench", "type", "pickN"] },
  { op: "+", A: [9, 5, 7], B: [2, 1, 3], steps: ["bench", "type"] },
  { op: "-", A: [7, 0, 7], B: [4, 0, 4], steps: ["bench", "type"] },
  { op: "-", A: [12, 6, 2], B: [0, 9, 9], steps: ["bench", "type"] }
];
function decS(a) { var s = String(a[0]); if (a[1] || a[2]) s += "." + a[1] + (a[2] ? a[2] : ""); return s; }   /* exact integer digits to text, never toFixed */
/* the worked solution of a card, place by place from the right: the result digits, the carries/breaks it needs and its written lines */
function plan(r) {
  var A = r.A, B = r.B, res = [0, 0, 0], cin = [0, 0, 0], bo = [0, 0, 0], bi = [0, 0, 0], n = 0, L = [], p, c = 0, cur = A.slice(), q, k;
  if (r.op === "+") {
    for (p = 2; p >= 0; p--) {
      var s = A[p] + B[p] + c, co = 0;
      if (p > 0) { co = Math.floor(s / 10); res[p] = s % 10; if (co) { n++; cin[p - 1] = co; } } else res[0] = s;
      L.push({ k: "add", p: p, a: A[p], b: B[p], c: c, s: s, co: co, keep: res[p] }); c = co;
    }
  } else {
    for (p = 2; p >= 0; p--) {
      var before = cur[p], c2 = null;
      if (cur[p] < B[p]) {
        q = p - 1; while (q >= 0 && cur[q] === 0) q--;
        for (k = q; k < p; k++) { cur[k]--; cur[k + 1] += 10; bo[k]++; bi[k + 1]++; n++; }
        c2 = cur[p];
      }
      res[p] = cur[p] - B[p]; L.push({ k: "sub", p: p, a: before, b: B[p], c: c2, r: res[p] });
    }
  }
  return { res: res, cin: cin, bo: bo, bi: bi, n: n, L: L, ans: decS(res) };
}
RR.forEach(function (r) { r.P = plan(r); r.sa = decS(r.A); r.sb = decS(r.B); r.sg = r.op === "+" ? "+" : "−"; });

function trayN(p) { return tr("tray" + p); }
function sumOf(a) { return a[0] + a[1] + a[2]; }
function nowFx(w, p) { w.fx[p] = now(); }
function actMain() {
  var w = S.w, r = roundOf(), p = w.sel; if (p < 0 || !w.pend[p]) return;
  var n = w.cnt[p], m = w.pend[p];
  if (r.op === "+") { w.cnt[p] = n + m; w.pend[p] = 0; w.acts++; w.flag = -1; nowFx(w, p); sfx.pop(); say(tr("mComb", { t: trayN(p), n: n, m: m, s: n + m }), "info"); return; }
  if (n < m) { softMiss(tr("mBlock", { t: trayN(p) })); return; }   /* a tray cannot give what it does not have: blocked until a Break */
  w.cnt[p] = n - m; w.pend[p] = 0; w.acts++; w.flag = -1; nowFx(w, p); sfx.pop(); say(tr("mTake", { t: trayN(p), n: n, m: m, s: n - m }), "info");
}
function actCarry() {
  var w = S.w, p = w.sel; if (p < 1) return;
  if (w.cnt[p] < 10) { softMiss(tr("mNoCarry", { n: w.cnt[p] })); return; }
  w.cnt[p] -= 10; w.cnt[p - 1] += 1; w.cin[p - 1]++; w.acts++; w.flag = -1; nowFx(w, p); nowFx(w, p - 1); sfx.fold();
  say(tr("mCarry", { a: tr("wp" + p), b: tr("ws" + (p - 1)) }), "info");
}
function actBreak() {
  var w = S.w, p = w.sel; if (p < 0 || p > 1) return;
  if (w.cnt[p] < 1) { softMiss(tr("mNoBreak")); return; }
  w.cnt[p] -= 1; w.cnt[p + 1] += 10; w.bo[p]++; w.bi[p + 1]++; w.acts++; w.flag = -1; nowFx(w, p); nowFx(w, p + 1); sfx.fold();
  say(tr("mBreak", { a: tr("ws" + p), b: tr("wp" + (p + 1)) }), "info");
}
function selTray(p) { S.w.sel = p; sfx.tick(); }
function resetBench() { S.w = ENG.reset(roundOf()); sfx.tick(); say(stageSay()); }
function keyDigit(d) {
  var w = S.w, t = w.typ || ""; if (S.closed || t.length >= 7) return;
  if (d === ".") { if (t.indexOf(".") >= 0) return; t = t === "" ? "0." : t + "."; } else t += d;
  w.typ = t; sfx.tick();
}
function keyBack() { var w = S.w; if (S.closed || !w.typ) return; w.typ = w.typ.slice(0, -1); sfx.tick(); }
function parseDec(s) { var m = /^(\d*)(?:\.(\d*))?$/.exec(s); if (!m) return null; var f = ((m[2] || "") + "000"); return { w: m[1] === "" ? 0 : parseInt(m[1], 10), f: f.slice(0, 3), extra: (m[2] || "").slice(3) }; }
function typedWrong(r, s) {   /* null when the typed text is exactly the answer (11.7 = 11.70), else which part is off */
  var d = parseDec(s), a = r.P.res; if (!d) return { k: "x" };
  if (s.indexOf(".") < 0) return { k: "pt" };
  if (d.w !== a[0]) return { k: "u" };
  if (+d.f[0] !== a[1]) return { k: "t" };
  if (+d.f[1] !== a[2]) return { k: "h" };
  if (+d.f[2] !== 0 || /[1-9]/.test(d.extra)) return { k: "x" };
  return null;
}
function setDone(w, r) { var P = r.P; w.cnt = P.res.slice(); w.pend = [0, 0, 0]; w.cin = P.cin.slice(); w.bo = P.bo.slice(); w.bi = P.bi.slice(); w.acts = Math.max(1, w.acts); w.flag = -1; }

/* ---------------- drawing ---------------- */
function bigTxt(g, s, x, y, size, anchor, fill) { var t = txt(g, s, x, y, { anchor: anchor || "middle", fill: fill || C.ink }); t.setAttribute("font-size", size); return t; }
function mixParts(a, sz) {
  var out = []; if (a[0]) out.push({ k: "t", s: String(a[0]), w: measure(String(a[0]), sz.n) });
  if (a[1]) out.push({ k: "f", s: a[1] + "/10", w: Math.max(measure(String(a[1]), sz.f), measure("10", sz.f)) + 14 });
  if (a[2]) out.push({ k: "f", s: a[2] + "/100", w: Math.max(measure(String(a[2]), sz.f), measure("100", sz.f)) + 14 });
  return out;
}
function partsW(ps) { var t = 0; ps.forEach(function (p, i) { t += p.w + (i ? 14 : 0); }); return t; }
function sfrac(g, s, cx, cy, size, fill) {   /* a real stacked fraction with air between numerator and denominator (the shell's frac() is tighter than the overlap check allows) */
  var m = s.split("/"), lw = Math.max(measure(m[0], size), measure(m[1], size)) + 12;
  bigTxt(g, m[0], cx, cy - 0.36 * size, size, "middle", fill); gline(g, [cx - lw / 2, cy - 2], [cx + lw / 2, cy - 2], fill, 4);
  bigTxt(g, m[1], cx, cy + 0.94 * size, size, "middle", fill);
}
function drawParts(g, ps, x, cy, sz) {
  ps.forEach(function (p) { var cx = x + p.w / 2; if (p.k === "t") bigTxt(g, p.s, cx, cy + sz.n * 0.35, sz.n); else sfrac(g, p.s, cx, cy, sz.f, C.ink); x += p.w + 14; });
}
function strip(g, x, y, w, h, r) {   /* the two amounts as real mixed numbers: 15 3/10 4/100 + 2 6/10 8/100 */
  card(g, x, y, w, h, { r: 24, fill: "#fff", flat: true });
  var sizes = [{ n: 42, f: 34 }, { n: 36, f: 31 }], sz = sizes[0], pa, pb, tot, i;
  for (i = 0; i < sizes.length; i++) { sz = sizes[i]; pa = mixParts(r.A, sz); pb = mixParts(r.B, sz); tot = partsW(pa) + partsW(pb) + 136; if (tot <= w - 24) break; }
  var cy = y + h / 2, x0 = x + w / 2 - tot / 2, xa = x0 + 34, opC = xa + partsW(pa) + 40, dotB = opC + 40;
  el("circle", { cx: x0 + 12, cy: cy, r: 12, fill: C.accent, stroke: "#fff", "stroke-width": 3 }, g);
  drawParts(g, pa, xa, cy, sz);
  bigTxt(g, r.sg, opC, cy + 15, 46);
  el("circle", { cx: dotB, cy: cy, r: 12, fill: C.star, stroke: C.starEdge, "stroke-width": 3 }, g);
  drawParts(g, pb, dotB + 22, cy, sz);
}
function gridFor(N, aw, ah) {   /* columns and counter radius that fit N counters in aw x ah */
  var best = { c: 1, d: 0 }, c, rows, d;
  for (c = 1; c <= Math.max(1, N); c++) { rows = Math.ceil(N / c); d = Math.min(aw / c, ah / rows); if (d > best.d) best = { c: c, d: d }; }
  return best;
}
function counters(g, N, nCnt, pendKind, x, y, aw, ah) {
  if (N <= 0) return;
  var gr = gridFor(N, aw, ah), rad = Math.max(7, Math.min(19, gr.d / 2 - 3)), rows = Math.ceil(N / gr.c), i;
  var gw = Math.min(gr.c, N) * gr.d, gx = x + aw / 2 - gw / 2 + gr.d / 2, gy = y + ah / 2 - rows * gr.d / 2 + gr.d / 2;
  for (i = 0; i < N; i++) {
    var cx = gx + (i % gr.c) * gr.d, cy = gy + Math.floor(i / gr.c) * gr.d;
    if (i < nCnt) el("circle", { cx: cx, cy: cy, r: rad, fill: C.accent, stroke: "#fff", "stroke-width": 2.5 }, g);
    else if (pendKind === "+") el("circle", { cx: cx, cy: cy, r: rad, fill: C.star, stroke: C.starEdge, "stroke-width": 2.5 }, g);
    else el("circle", { cx: cx, cy: cy, r: rad, fill: "#fff", stroke: C.coralDark, "stroke-width": 3.5, "stroke-dasharray": "5 5" }, g);
  }
}
function trayView(g, x, y, w, h, p, r, wst, live) {
  var sel = live && wst.sel === p, flag = wst.flag === p, tg = grp(g, { class: live ? "btn" : null });
  var fxp = anim(wst.fx[p], 420);
  el("rect", { class: "face", x: x, y: y, width: w, height: h, rx: 24, fill: sel ? C.accentPale : "#fff", stroke: flag ? C.coralDark : sel ? C.accent : C.hair, "stroke-width": sel || flag ? 6 : 3 }, tg);
  txt(tg, trayN(p), x + 22, y + 42, { size: "label", fill: sel ? C.accentDark : C.ink, maxw: w - 44 });
  var N = wst.cnt[p] + wst.pend[p], ry = y + 62, rh = h - 62 - 66;
  var cg = grp(tg, fxp ? { class: "np-lay", style: fxp } : {});
  counters(cg, N, wst.cnt[p], r.op, x + 20, ry, w - 40, rh);
  var ro = wst.pend[p] ? wst.cnt[p] + " " + r.sg + " " + wst.pend[p] : String(wst.cnt[p]);
  txt(tg, ro, x + w / 2, y + h - 20, { size: "prompt", anchor: "middle", fill: flag ? C.coralDark : C.accentDark, maxw: w - 30, sizes: ["prompt", "label", "micro"] });
  if (live) mkTap(tg, "tray" + p, trayN(p), A(function () { selTray(p); }), false);
}
function readCard(g, x, y, w, h, p, v, col) {   /* a read-only tray: its name and the digit it holds */
  card(g, x, y, w, h, { r: 22, fill: "#fff", flat: true });
  txt(g, trayN(p), x + 22, y + h / 2 + 11, { size: "label", fill: C.ink, maxw: w - 120 });
  bigTxt(g, String(v), x + w - 24, y + h / 2 + 20, 56, "end", col || C.accentDark);
}
function column(g, x, y, w, h, r, wst, showAns, selP) {   /* the written column, following every move on the bench */
  card(g, x, y, w, h, { r: 26, fill: "#fff", flat: true });
  var x0 = x + (w - 282) / 2, cx = [x0 + 92, x0 + 198, x0 + 254], cw = [104, 56, 56], cl = [x0 + 40, x0 + 170, x0 + 226], px = x0 + 157;
  var k = Math.min(1, (h - 14) / 266), P = r.P, add = r.op === "+", p;
  var yN = y + 56 * k, yA = y + 114 * k, yB = y + 178 * k, yR = y + 196 * k, yS = y + 254 * k;
  if (selP != null && selP >= 0) el("rect", { x: cl[selP] - 2, y: y + 12, width: cw[selP] + 4, height: h - 24, rx: 14, fill: C.accentPale }, g);
  function faint(a, q) { return (q === 2 && a[2] === 0) || (q === 1 && a[1] === 0 && a[2] === 0); }
  for (p = 0; p < 3; p++) {
    var broke = !add && (wst.bo[p] > 0 || wst.bi[p] > 0);
    bigTxt(g, String(r.A[p]), cx[p], yA, 46, "middle", faint(r.A, p) ? "#B8C0CC" : C.ink);
    if (broke) {
      var tw = measure(String(r.A[p]), 46) / 2 + 6; gline(g, [cx[p] - tw, yA - 17], [cx[p] + tw, yA - 17], C.coralDark, 5);
      bigTxt(g, String(r.A[p] - wst.bo[p] + 10 * wst.bi[p]), cx[p], yN, 31, "middle", C.coralDark);
    }
    if (add && wst.cin[p] > 0) bigTxt(g, String(wst.cin[p]), cx[p], yN, 31, "middle", C.coralDark);
    bigTxt(g, String(r.B[p]), cx[p], yB, 46, "middle", faint(r.B, p) ? "#B8C0CC" : C.accentDark);
    if (showAns) bigTxt(g, String(P.res[p]), cx[p], yS, 46, "middle", C.goodDark);
    else el("rect", { x: cx[p] - Math.min(cw[p] - 12, 58) / 2, y: yS - 40, width: Math.min(cw[p] - 12, 58), height: 52, rx: 10, fill: "none", stroke: "#C9C2B0", "stroke-width": 3, "stroke-dasharray": "7 6" }, g);
  }
  [yA, yB, yS].forEach(function (yy) { bigTxt(g, ".", px, yy, 46, "middle", yy === yS && showAns ? C.goodDark : C.ink); });
  bigTxt(g, r.sg, x0 + 20, yB, 46, "middle", C.ink);
  gline(g, [x0 + 4, yR], [x0 + 282, yR], C.ink, 5);
}
function keypad(g, bw, bh, off, backOff) {
  var x0 = 44, tot = bw - 88, kg = 8, kw = (tot - 11 * kg) / 12, py = bh - 40 - 104, keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", ".", "back"];
  keys.forEach(function (key, n) {
    var x = x0 + n * (kw + kg);
    if (key === "back") mkIconBtn(g, "k:back", "delete", x, py, kw, 104, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
      el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
    }, null, keyBack, { kind: "ghost", disabled: off || backOff });
    else bbtn(g, "k:" + key, key === "." ? "decimal point" : key, x, py, kw, 104, key, function () { keyDigit(key); }, { kind: "ghost", size: "xl", disabled: off });
  });
}

/* ---------------- the engine ---------------- */
function nPick(r) { return String(r.P.n); }
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps.map(function (s) { return s === "pickN" ? "pick" : s; }); },
  reset: function (r) { return { cnt: r.A.slice(), pend: r.B.slice(), sel: -1, cin: [0, 0, 0], bo: [0, 0, 0], bi: [0, 0, 0], acts: 0, fx: [0, 0, 0], flag: -1, typ: "" }; },
  task: function (r, id) {
    if (id === "bench") return tr(r.op === "+" ? "tAdd" : "tSub", { a: r.sa, b: r.sb });
    if (id === "type") return tr("tType", { a: r.sa, s: r.sg, b: r.sb });
    return tr(r.op === "+" ? "tPickAdd" : "tPickSub");
  },
  say: function (r, id) { return id === "bench" ? tr("sayBench") : id === "type" ? tr("sayType") : tr("sayPick"); },
  ready: function (r, id, w) { return id === "bench" ? w.acts > 0 : /\d/.test(w.typ || ""); },
  judge: function (r, id, w) {
    var p;
    if (id === "bench") {
      for (p = 2; p >= 0; p--) if (w.pend[p]) { w.flag = p; return { k: "pend", p: p }; }
      for (p = 2; p >= 1; p--) if (w.cnt[p] >= 10) { w.flag = p; return { k: "ten", p: p }; }
      return null;
    }
    return typedWrong(r, w.typ);
  },
  reveal: function (r, id, w) { if (id === "bench") setDone(w, r); if (id === "type") w.typ = r.P.ans; },
  pick: function (r) { return { opts: ["0", "1", "2", "3"], ans: nPick(r) }; },
  truth: function (r) { return r.P.ans; },
  msg: function (r, id, kind, j) {
    if (id === "bench") {
      if (kind === "right") return tr("rBench");
      if (kind === "ans") return tr("ansBench");
      return tr(j && j.k === "ten" ? "missTen" : "missPend", { t: trayN(j ? j.p : 2) });
    }
    if (id === "type") {
      if (kind === "right") return tr("rType", { v: r.P.ans });
      if (kind === "ans") return tr("ansType", { v: r.P.ans });
      return tr(j && j.k === "pt" ? "mNoPt" : j && j.k === "u" ? "mUnitsW" : j && j.k === "t" ? "mTenthW" : j && j.k === "h" ? "mHundW" : "mTypeW");
    }
    return kind === "right" ? tr("rPick", { n: r.P.n }) : kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id) {
    if (id === "bench") return [tr("hB1"), tr("hB2"), tr(r.op === "+" ? "hB3a" : "hB3s")];
    if (id === "type") return [tr("hT1"), tr("hT2"), tr("hT3")];
    return [tr("hP1"), tr("hP2"), tr("hP3")];
  },
  working: function (r) {
    var out = r.P.L.map(function (l) {
      if (l.k === "add") {
        var e = l.a + " + " + l.b + (l.p < 2 && l.c ? " + " + l.c : ""), line = tr("wAdd", { t: trayN(l.p), e: e, s: l.s });
        return line + (l.co ? tr("wCarry", { k: l.keep }) : "");
      }
      return l.c != null ? tr("wBrk", { t: trayN(l.p), a: l.a, c: l.c, b: l.b, r: l.r }) : tr("wSub", { t: trayN(l.p), a: l.a, b: l.b, r: l.r });
    });
    out.push(tr("wAns", { v: r.P.ans })); return out;
  },
  snap: function (r, w, id) {
    return { amountA: r.sa, amountB: r.sb, operation: r.op === "+" ? "add" : "subtract", unitsTray: w.cnt[0], tenthsTray: w.cnt[1], hundredthsTray: w.cnt[2],
      pendingUnits: w.pend[0], pendingTenths: w.pend[1], pendingHundredths: w.pend[2], carries: sumOf(w.cin), breaks: sumOf(w.bo), cardIndex: S.i, typed: w.typ || "" };
  },
  solve: function (r, id, w) { if (id === "bench") setDone(w, r); if (id === "type") w.typ = r.P.ans; },
  wrong: function (r, id, w) { if (id === "bench") w.acts = Math.max(1, w.acts); if (id === "type") w.typ = r.P.ans.indexOf(".") >= 0 ? r.P.ans.replace(".", "") : "99"; },
  introArt: function (g, x, y, w, h) {
    var i, tw = (w - 80) / 3; for (i = 0; i < 3; i++) { el("rect", { x: x + 20 + i * (tw + 20), y: y + 60, width: tw, height: h - 120, rx: 18, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g); counters(g, [5, 7, 3][i], [5, 7, 3][i], "+", x + 30 + i * (tw + 20), y + 70, tw - 20, h - 140); }
  },
  geo: function () { var w = S.w; return { sel: w.sel, cnt: w.cnt.slice(), pend: w.pend.slice(), typ: w.typ, step: stepId() }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), ty = id === "type", bn = id === "bench", i;
    var colW = 340, cx = bw - 44 - colW, ax = 44, aw = cx - 24 - ax, SH = 84, y0 = 36 + SH + 10;
    var py = bh - 40 - 104, showAns = (ty && S.closed) || pk, ch = pk ? bh - 76 : py - 12 - 36;
    strip(g, ax, 36, aw, SH, r);
    column(g, cx, 36, colW, bn ? py - 14 - 36 : ch, r, w, showAns, bn ? w.sel : -1);
    var cg = grp(g, {});
    if (bn) {
      var tw = (aw - 36) / 3, th = py - 14 - y0;
      for (i = 0; i < 3; i++) trayView(cg, ax + i * (tw + 18), y0, tw, th, i, r, w, !S.closed);
      var off = S.closed || w.sel < 0, bW = (aw - 36) / 3;
      bbtn(cg, "bMain", r.op === "+" ? "Combine" : "Take away", ax, py, bW, 104, tr(r.op === "+" ? "bComb" : "bTake"), actMain, { kind: "primary", size: "label", disabled: off || !w.pend[w.sel] });
      bbtn(cg, "bCarry", "Carry up", ax + bW + 18, py, bW, 104, tr("bCarry"), actCarry, { kind: "primary", size: "label", disabled: off || w.sel < 1 });
      bbtn(cg, "bBreak", "Break down", ax + 2 * (bW + 18), py, bW, 104, tr("bBreak"), actBreak, { kind: "primary", size: "label", disabled: off || w.sel > 1 });
      bbtn(cg, "bReset", "Reset", cx, py, colW, 104, tr("reset"), resetBench, { kind: "ghost", size: "label", disabled: S.closed || !w.acts });
    } else if (ty) {
      var bh2 = 80, tby = py - 12 - bh2, rh = Math.max(80, tby - 12 - y0), rw = (aw - 36) / 3;
      for (i = 0; i < 3; i++) readCard(cg, ax + i * (rw + 18), y0, rw, rh, i, w.cnt[i]);
      card(cg, ax, tby, aw, bh2, { r: 22, fill: S.closed ? C.goodPale : "#fff", stroke: S.closed ? C.good : C.accent, flat: true });
      txt(cg, tr("yourAns"), ax + 22, tby + bh2 / 2 + 11, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 230 });
      if (w.typ) bigTxt(cg, w.typ, ax + aw / 2 + 60, tby + bh2 / 2 + 20, 56, "middle", S.closed ? C.goodDark : C.ink);
      keypad(cg, bw, bh, S.closed, !w.typ);
    } else {
      var rh2 = Math.min(96, Math.floor((bh - 40 - y0 - 24) / 3));
      for (i = 0; i < 3; i++) readCard(cg, ax, y0 + i * (rh2 + 12), aw, rh2, i, w.cnt[i], C.goodDark);
    }
  },
  pillKeys: { sayBench: 0, sayType: 0, sayPick: 0, mComb: { t: "Hundredths", n: 14, m: 8, s: 22 }, mTake: { t: "Hundredths", n: 14, m: 8, s: 6 }, mBlock: { t: "Hundredths" }, mCarry: { a: "hundredths", b: "tenth" },
    mBreak: { a: "tenth", b: "hundredths" }, mNoCarry: { n: 9 }, mNoBreak: 0, mNoPt: 0, mUnitsW: 0, mTenthW: 0, mHundW: 0, mTypeW: 0, rBench: 0, rType: { v: "12.66" }, rPick: { n: 2 },
    missPend: { t: "Hundredths" }, missTen: { t: "Hundredths" }, missPick: 0, ansBench: 0, ansType: { v: "12.66" }, ansPick: 0, hB1: 0, hB2: 0, hB3a: 0, hB3s: 0, hT1: 0, hT2: 0, hT3: 0, hP1: 0, hP2: 0, hP3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "two_level_carry_and_break_bench" });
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
