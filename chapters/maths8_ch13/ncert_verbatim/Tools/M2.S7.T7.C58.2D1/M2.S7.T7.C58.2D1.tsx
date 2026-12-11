// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch13_viral_newtools/class8_ch13_calendar_frame.html ("Calendar Frame: Blocks and Sums", M2.S7.T7.C58.2D1; the HTML's own id was class8_ch13_calendar_frame).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S7.T7.C58.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Calendar Frame: Blocks and Sums board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Calendar Frame: Blocks and Sums"></svg>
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

/* Calendar Frame: Blocks and Sums · M2.S7.T7.C58.2D1 · CBSE Class 8 maths ch 13 "Algebra Play" (plan cbse_eng_maths8_ch13; the HTML's own id was class8_ch13_calendar_frame).
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures are Gemini images embedded as WebP (no remote fetch); the board's axes, marks, labels and controls are drawn from the data. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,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"};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M2.S7.T7.C58.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var T = { hero: 112, display: 72, xl: 56, speech: 44, prompt: 40, label: 32, micro: 31, tick: 28 };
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
function A(fn) { return function (e) { if (S.screen !== "walk" || S.closed) return; R.lastAct = now(); fn(e); invalidate(); }; }   /* an action on the board */

/* ------------------------------------------------------------ state ---- */
var S = null, R = { timers: [], sound: true, starsIn: 0, starAt: [], doneAt: 0, finishedFired: false, lastAct: 0, fx: {} };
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
  clearTimers();
  i = Math.max(0, Math.min(SESSION - 1, i | 0));
  S.i = i; S.si = 0; S.tries = {}; S.chosen = null; S.w = ENG.reset(ENG.rounds[i]); S.hintRung = 0; S.hintCard = false;
  S.closed = false; S.missed = false; S.revealed = false; S.visited[i] = true; S.screen = "walk"; R.fx = {};
  say(stageSay()); R.lastAct = now(); invalidate();
}
function startTool() { if (S.screen !== "intro") return; enterRound(0); }
function restartSession() { clearTimers(); R.starsIn = 0; R.starAt = []; S = freshState(true); enterRound(0); }
function goHome() { clearTimers(); R.starsIn = 0; R.starAt = []; S = freshState(false); invalidate(); }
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
  if (S.tries[id] < 2) { sfx.miss(); say(why, "miss"); return; }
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
  if (S.screen !== "walk" || S.closed || !ready()) return;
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
  if (S.screen !== "walk" || S.closed) return;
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
  if (S && S.screen === "walk" && !S.closed && S.pill.kind !== "hint" && now() - R.lastAct > STUCK_MS) askHint(true);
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
  txt(g, tr("pts", { n: Math.max(0, S.points) }), 1326, 52, { size: "label", anchor: "end", fill: C.ink, maxw: 220 });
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
  var x1 = 1560, pitch = Math.min(66, Math.floor((x1 - (L.bubble.x + L.bubble.w) - 24) / SESSION)), nav = grp(g, { "data-nav": "1" });   /* the dots share the strip right of the message pill: the pitch shrinks with the round count so the first dot never reaches the pill (7 rounds: 55) */
  for (var i = 0; i < SESSION; i++) {
    var cx = x1 - pitch * (SESSION - i) + pitch / 2, cy = L.bar.y + L.bar.h / 2, here = i === S.i, doneP = S.results[i] != null || (S.visited[i] && i < S.i);
    var dg = grp(nav, { class: "btn" });
    if (here) el("circle", { cx: cx, cy: cy, r: 12, fill: C.accent }, dg);
    else el("circle", { cx: cx, cy: cy, r: 9, fill: doneP ? "#8FB0D3" : "#fff", stroke: doneP ? "none" : "#B8C4D4", "stroke-width": doneP ? 0 : 2.5 }, dg);
    el("rect", { x: cx - pitch / 2, y: 822, width: pitch, height: 66, fill: "transparent" }, dg);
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
function tex(key) {   /* a Gemini texture as a fill for any shape: "url(#tx_key)"; a picture that is not there is plain cloth */
  if (!IMG[key]) return C.cloth;
  var id = "tx_" + key; if (!PATS[id]) {
    PATS[id] = 1; var p = el("pattern", { id: id, patternContentUnits: "objectBoundingBox", width: 1, height: 1 }, PATS.sd);
    el("image", { href: IMG[key], x: 0, y: 0, width: 1, height: 1, preserveAspectRatio: "none" }, p);
  }
  return "url(#" + id + ")";
}
function texAt(id, key, x, y, w, h) {   /* a texture pinned to a fixed box (for wedges cut from one picture) */
  if (!IMG[key]) return C.cloth;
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
var PICN = 0;
function picture(parent, key, x, y, w, h, o) {   /* a Gemini picture in a rounded frame; "slice" fills the box, "meet" shows all of it. Nothing is drawn when the picture is missing */
  if (!IMG[key]) return null; o = o || {};
  var root = parent.ownerSVGElement || parent, id = "pc" + (PICN++), d0 = root.querySelector("defs") || el("defs", null, root);
  var cp = el("clipPath", { id: id }, d0); el("rect", { x: x, y: y, width: w, height: h, rx: o.r != null ? o.r : 18 }, cp);
  var g = grp(parent, o.cls ? { class: o.cls } : {});
  if (o.frame !== false) el("rect", { x: x - 4, y: y - 4, width: w + 8, height: h + 8, rx: (o.r != null ? o.r : 18) + 4, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  el("image", { href: IMG[key], x: x, y: y, width: w, height: h, preserveAspectRatio: o.fit === "meet" ? "xMidYMid meet" : "xMidYMid slice", "clip-path": "url(#" + id + ")" }, g);
  return g;
}

/* ------------------------------------------------------------ helpers for the data tools ---- */
function scenePt(e) {   /* a pointer event -> board units */
  var p = scene.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; var m = scene.getScreenCTM();
  return m ? p.matrixTransform(m.inverse()) : { x: 0, y: 0 };
}
/* Drags: draw a node with data-drag="id". The engine gets ENG.onDrag(id, "start" | "move" | "end", pt, moved) with pt in board units.
   The board is redrawn on every change, so keep the dragged state in the engine's own `w`, never in a node. A press that does not move is still a tap. */
var DRG = null;
scene.addEventListener("pointerdown", function (e) {
  if (!S || S.screen !== "walk" || S.closed || !ENG || !ENG.onDrag) return;
  var n = e.target; while (n && n !== scene) { if (n.getAttribute && n.getAttribute("data-drag")) break; n = n.parentNode; }
  if (!n || n === scene) return;
  DRG = { id: n.getAttribute("data-drag"), pid: e.pointerId, moved: false, x0: e.clientX, y0: e.clientY, hit: hitOf(e) };
  try { scene.setPointerCapture(e.pointerId); } catch (x) {}
  R.lastAct = now(); ENG.onDrag(DRG.id, "start", scenePt(e), false); invalidate();
});
scene.addEventListener("pointermove", function (e) {
  if (!DRG || e.pointerId !== DRG.pid) return;
  if (Math.abs(e.clientX - DRG.x0) + Math.abs(e.clientY - DRG.y0) > 6) DRG.moved = true;
  if (!DRG.moved) return; R.lastAct = now(); ENG.onDrag(DRG.id, "move", scenePt(e), true); invalidate();
});
function endDrag(e) {   /* pointer capture sends the release to the board, so a press that never moved is turned back into its tap here */
  if (!DRG || e.pointerId !== DRG.pid) return; var d = DRG; DRG = null;
  if (S.screen !== "walk" || S.closed) return;
  ENG.onDrag(d.id, "end", scenePt(e), d.moved);
  if (!d.moved && d.hit) { FIRED = now(); fire(d.hit, e); }
  invalidate();
}
scene.addEventListener("pointerup", endDrag); scene.addEventListener("pointercancel", endDrag);

function stepper(g, idp, x, y, valueW, val, min, max, stp, onSet, o) {   /* [-] value [+] ; 104-unit buttons ; o.fmt formats the value ; returns the right edge */
  o = o || {}; var b = TOUCH, fmt = o.fmt || String, off = !!o.disabled;
  bbtn(g, idp + "-", "decrease", x, y, b, b, "−", function () { var v = Math.max(min, +(val - stp).toFixed(6)); if (v !== val) { onSet(v); sfx.tick(); } }, { kind: "ghost", size: "xl", disabled: off || val <= min });
  el("rect", { x: x + b + 10, y: y, width: valueW, height: b, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, fmt(val), x + b + 10 + valueW / 2, y + b / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink, maxw: valueW - 16, sizes: ["xl", "prompt", "label"] });
  bbtn(g, idp + "+", "increase", x + b + valueW + 20, y, b, b, "+", function () { var v = Math.min(max, +(val + stp).toFixed(6)); if (v !== val) { onSet(v); sfx.tick(); } }, { kind: "ghost", size: "xl", disabled: off || val >= max });
  return x + 2 * b + valueW + 20;
}
function marker(g, kind, cx, cy, r, fill, stroke, a) {   /* circle | square | triangle | diamond : the shape tells two series apart in black and white */
  a = a || {}; var at = { fill: fill, stroke: stroke || "#fff", "stroke-width": a["stroke-width"] || 3, "stroke-linejoin": "round", class: a.class, style: a.style };
  if (kind === "square") { at.x = cx - r * 0.9; at.y = cy - r * 0.9; at.width = r * 1.8; at.height = r * 1.8; return el("rect", at, g); }
  if (kind === "triangle") { at.d = "M" + cx + " " + (cy - r * 1.15) + " L" + (cx + r * 1.1) + " " + (cy + r * 0.85) + " L" + (cx - r * 1.1) + " " + (cy + r * 0.85) + " Z"; return el("path", at, g); }
  if (kind === "diamond") { at.d = "M" + cx + " " + (cy - r * 1.2) + " L" + (cx + r * 1.2) + " " + cy + " L" + cx + " " + (cy + r * 1.2) + " L" + (cx - r * 1.2) + " " + cy + " Z"; return el("path", at, g); }
  at.cx = cx; at.cy = cy; at.r = r; return el("circle", at, g);
}
function polyline(g, pts, col, wd, dash) {   /* pts = [[x, y], ...] ; fewer than two points draws nothing */
  if (!pts || pts.length < 2) return null;
  return el("path", { d: "M" + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L"), fill: "none", stroke: col, "stroke-width": wd || 6, "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": dash || null }, g);
}
/* plotFrame: axes, grid and tick labels inside the box (x, y, w, h).
   o = { cats:[labels] | xMin, xMax, xStep ; yMin, yMax, yStep ; yFmt, xFmt, xTitle, yTitle, left, bottom, top, right }
   returns { x0, x1, y0, y1, X(i or x-value), Y(value), valueAt(py), catAt(px) }. The grid is light, the axes are ink, tick labels are 28 units and never smaller. */
function plotFrame(g, x, y, w, h, o) {
  var lp = o.left != null ? o.left : 96, bp = o.bottom != null ? o.bottom : 70, tp = o.top != null ? o.top : 18, rp = o.right != null ? o.right : 28;
  var x0 = x + lp, x1 = x + w - rp, y0 = y + tp, y1 = y + h - bp, yf = o.yFmt || String;
  function Y(v) { return y1 - (v - o.yMin) / (o.yMax - o.yMin) * (y1 - y0); }
  function X(i2) { return o.cats ? x0 + (x1 - x0) * (i2 + 0.5) / o.cats.length : x0 + (i2 - o.xMin) / (o.xMax - o.xMin) * (x1 - x0); }
  for (var v = o.yMin; v <= o.yMax + 1e-9; v += o.yStep) {
    el("line", { x1: x0, x2: x1, y1: Y(v), y2: Y(v), stroke: v === o.yMin ? C.ink : "#C9D2DE", "stroke-width": v === o.yMin ? 4 : 2 }, g);
    txt(g, yf(+v.toFixed(6)), x0 - 12, Y(v) + T.tick * 0.35, { size: "tick", weight: REG, anchor: "end", fill: C.inkSoft });
  }
  el("line", { x1: x0, x2: x0, y1: y0, y2: y1, stroke: C.ink, "stroke-width": 4 }, g);
  if (o.cats) {
    var slot = (x1 - x0) / o.cats.length;
    o.cats.forEach(function (c, k) { el("line", { x1: X(k), x2: X(k), y1: y1, y2: y1 + 10, stroke: C.ink, "stroke-width": 3 }, g); txt(g, c, X(k), y1 + 10 + T.tick * 1.15, { size: "tick", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: slot - 4, sizes: ["tick"] }); });
  } else {
    var xf = o.xFmt || String; for (var xv = o.xMin; xv <= o.xMax + 1e-9; xv += o.xStep) { el("line", { x1: X(xv), x2: X(xv), y1: y1, y2: y1 + 10, stroke: C.ink, "stroke-width": 3 }, g); txt(g, xf(+xv.toFixed(6)), X(xv), y1 + 10 + T.tick * 1.15, { size: "tick", weight: REG, anchor: "middle", fill: C.inkSoft }); }
  }
  if (o.yTitle) { var yt = txt(g, o.yTitle, x + 28, (y0 + y1) / 2, { size: "tick", anchor: "middle", fill: C.inkSoft, maxw: (y1 - y0) - 10, sizes: ["tick"] }); yt.setAttribute("transform", "rotate(-90 " + (x + 28) + " " + ((y0 + y1) / 2) + ")"); }
  if (o.xTitle) txt(g, o.xTitle, (x0 + x1) / 2, y + h - 6, { size: "tick", anchor: "middle", fill: C.inkSoft, maxw: x1 - x0, sizes: ["tick"] });
  return { x0: x0, x1: x1, y0: y0, y1: y1, X: X, Y: Y,
    valueAt: function (py) { return o.yMin + (y1 - py) / (y1 - y0) * (o.yMax - o.yMin); },
    catAt: function (px) { return o.cats ? Math.max(0, Math.min(o.cats.length - 1, Math.floor((px - x0) / (x1 - x0) * o.cats.length))) : null; } };
}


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
  var hasBtn = !S.closed, cw = 1472 - 40 - (hasBtn ? 250 : 0);
  var lay = layoutData(task, cw, ["prompt", "label", "micro"]), th = cardH(lay.lines.length);
  card(g, 64, 108, 1472, th);
  var lh = T[lay.size] * 1.25, ty = 108 + th / 2 - (lay.lines.length - 1) * lh / 2 + T[lay.size] * 0.35;
  lay.lines.forEach(function (ln, i) { txt(g, ln, 92, ty + i * lh, { size: lay.size, fill: C.ink }); });
  if (hasBtn) button(g, "core:check", "Check", 1536 - 24 - 220, 108 + th / 2 - 32, 220, 64, tr(ENG.checkKey ? ENG.checkKey(id) : "check"), check, { kind: "primary", size: "prompt", disabled: !ready() });
  var wy = 108 + th + 12, hh = 816 - wy, pk = isPick(id), bw = pk ? 1050 : 1472, bh = hh - 28;
  placeEngine(64, wy, bw, bh); drawScene(bw, bh);
  if (pk) {
    var p = ENG.pick(r, id), lay2 = pickLayout(p.opts.length, 1134, wy + 6), grpS = grp(g, { "data-band": "surface" });
    var osz = ["prompt", "label", "micro"].filter(function (z) { return p.opts.every(function (o) { return FRACRE.test(o) || measure(o, T[z]) <= lay2[0].w - 24; }); })[0] || "micro";   /* one type size for the whole set: the biggest that fits every option */
    p.opts.forEach(function (o, i) {
      var b = lay2[i], isAns = S.closed && o === p.ans, picked = S.chosen === i;
      button(grpS, "opt:" + o, o, b.x, b.y, b.w, b.h, o, (function (v) { return function () { choose(v); }; })(i),
        { kind: isAns ? "good" : "ghost", selected: picked && !isAns, r: 26, frac: true, fsize: p.opts.length > 4 ? 44 : 52, disabled: S.closed, dim: false, size: osz, sizes: [osz] });
    });
  }
  if (S.hintCard) hintCard(g, 64, wy);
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
  el("rect", { x: hx - 6, y: hy - 6, width: hw + 12, height: hh + 12, rx: 34, fill: IMG.hero ? "#fff" : C.cloth, stroke: IMG.hero ? C.hair : C.frame, "stroke-width": 3, filter: "url(#fCard)" }, g);
  if (IMG.hero) el("image", { href: IMG.hero, x: hx, y: hy, width: hw, height: hh, preserveAspectRatio: "xMidYMid slice", "clip-path": "url(#heroClip)" }, g);
  if (ENG.hero) ENG.hero(g, hx, hy, hw, hh);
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
function render() {
  while (main.firstChild) main.removeChild(main.firstChild);
  if (S.screen === "intro" || S.screen === "finish") engEl.style.visibility = "hidden";
  if (S.screen === "intro") introView(main);
  else { header(main); if (S.screen === "finish") finishView(main); else stepView(main); footer(main); }
  document.documentElement.lang = lang === "hi" ? "hi" : lang === "gu" ? "gu" : "en";
  Array.prototype.forEach.call(document.querySelectorAll("#lang button"), function (b) { b.classList.toggle("on", b.getAttribute("data-l") === lang); });
  post({ type: "state", state: snapshot() }); saveProgress();
}
/* a page reload (an auto-reloading preview, F5) must not throw the child back to the start: progress is kept per tab and resumed on a reload only */
var SAVE_KEY = "c8ch12:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
    phaseDone: S.closed, done: S.finished,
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


/* Calendar Frame: Blocks and Sums - engine for the Viral_V3 shell (ops/drivers/class8_ch12_viral_kit/shell, read-only).
   Class 8 ch 13 (plan cbse_eng_maths8_ch13_v26): NCERT Ganita Prakash Grade 8 Part 2 "Algebra Play".
   Six rounds: 2 by 2 frame with sum 64 (find the dates) / column of three with sum 45 / write the 3 by 3 sum in a /
   3 by 3 frame with sum 117 (find the middle date) / an L of four dates (write its sum, test it) / ten columns (the 2 by 2 sum changes).
   The calendar is 7 columns wide: the date below a is a + 7. Every shape's sum p.a + q is DERIVED from its cells and the number
   of columns; every answer (the block for a sum, the distractors) is searched or computed in code - nothing is typed. */

/*STR*/
var ENG_STR = {
  title: ["Calendar Frame: Blocks and Sums", "कैलेंडर फ्रेम: ब्लॉक और योग", "કૅલેન્ડર ફ્રેમ: બ્લૉક અને સરવાળો"],
  blurb: ["Slide a frame over a calendar and find a block from its sum.", "कैलेंडर पर फ्रेम खिसकाओ और योग से ब्लॉक ढूँढो।", "કૅલેન્ડર પર ફ્રેમ સરકાવો અને સરવાળા પરથી બ્લૉક શોધો."],
  finishTitle: ["One expression fits every block!", "एक व्यंजक हर ब्लॉक पर चलता है!", "એક પદાવલિ દરેક બ્લૉક પર ચાલે છે!"],
  d0: ["Sun", "रवि", "રવિ"], d1: ["Mon", "सोम", "સોમ"], d2: ["Tue", "मंगल", "મંગળ"], d3: ["Wed", "बुध", "બુધ"],
  d4: ["Thu", "गुरु", "ગુરુ"], d5: ["Fri", "शुक्र", "શુક્ર"], d6: ["Sat", "शनि", "શનિ"],
  mDates: ["Dates", "तारीखें", "તારીખો"], mExpr: ["In a", "a में", "a માં"],
  rA: ["Top-left a", "ऊपर-बाईं a", "ઉપર-ડાબી a"], rTarget: ["Target sum", "लक्ष्य योग", "લક્ષ્ય સરવાળો"],
  rEq: ["Equation", "समीकरण", "સમીકરણ"], rSum: ["Sum", "योग", "સરવાળો"], rExpr: ["Sum in a", "a में योग", "a માં સરવાળો"],
  rForm: ["Formula", "सूत्र", "સૂત્ર"], rCols: ["Columns", "स्तंभ", "સ્તંભ"], colsCap: ["columns", "स्तंभ", "સ્તંભ"],
  t_solve2: ["A 2 by 2 frame adds up to {t}. Place it on its four dates.", "2 × 2 के फ्रेम की तारीखों का योग {t} है। उसे उसकी चार तारीखों पर रखो।", "2 × 2 ની ફ્રેમની તારીખોનો સરવાળો {t} છે. તેને તેની ચાર તારીખો પર મૂકો."],
  t_solve1: ["A column of three dates adds up to {t}. Place the frame on those dates.", "तीन तारीखों के स्तंभ का योग {t} है। फ्रेम को उन तारीखों पर रखो।", "ત્રણ તારીખોના સ્તંભનો સરવાળો {t} છે. ફ્રેમને એ તારીખો પર મૂકો."],
  t_wr_act: ["Slide the 3 by 3 frame to two different places. Watch the sum.", "3 × 3 के फ्रेम को दो अलग जगह खिसकाओ। योग देखो।", "3 × 3 ની ફ્રેમને બે અલગ જગ્યાએ સરકાવો. સરવાળો જુઓ."],
  t_wr_pick: ["What is the sum of a 3 by 3 frame in terms of its top-left date a?", "3 × 3 फ्रेम का योग उसकी ऊपर-बाईं तारीख a में क्या है?", "3 × 3 ફ્રેમનો સરવાળો તેની ઉપર-ડાબી તારીખ a માં શું છે?"],
  t_mid_pick: ["A 3 by 3 frame adds up to {t}. What is its middle date?", "3 × 3 फ्रेम की तारीखों का योग {t} है। उसकी बीच की तारीख क्या है?", "3 × 3 ફ્રેમની તારીખોનો સરવાળો {t} છે. તેની વચ્ચેની તારીખ કઈ છે?"],
  t_mid_act: ["Place the frame so that its middle date is {m}.", "फ्रेम को ऐसे रखो कि उसकी बीच की तारीख {m} हो।", "ફ્રેમને એવી રીતે મૂકો કે તેની વચ્ચેની તારીખ {m} હોય."],
  t_L_pick: ["An L of four dates: what is its sum in terms of the top-left date a?", "चार तारीखों का L: ऊपर-बाईं तारीख a में उसका योग क्या है?", "ચાર તારીખોનો L: ઉપર-ડાબી તારીખ a માં તેનો સરવાળો શું છે?"],
  t_L_act: ["Test it: put the L's top-left date on {a}. Does the sum match?", "जाँचो: L की ऊपर-बाईं तारीख {a} पर रखो। क्या योग मेल खाता है?", "તપાસો: L ની ઉપર-ડાબી તારીખ {a} પર મૂકો. શું સરવાળો મેળ ખાય છે?"],
  t_ten_act: ["Press + until the calendar has 10 columns. Then slide the frame.", "कैलेंडर में 10 स्तंभ होने तक + दबाओ। फिर फ्रेम खिसकाओ।", "કૅલેન્ડરમાં 10 સ્તંભ થાય ત્યાં સુધી + દબાવો. પછી ફ્રેમ સરકાવો."],
  t_ten_pick: ["With 10 columns, what is the 2 by 2 sum in terms of a?", "10 स्तंभों पर 2 × 2 का योग a में क्या है?", "10 સ્તંભ હોય ત્યારે 2 × 2 નો સરવાળો a માં શું છે?"],
  s_place: ["Drag the frame, or tap a date, to place it.", "फ्रेम खींचो, या तारीख दबाकर उसे रखो।", "ફ્રેમ ખેંચો, અથવા તારીખ દબાવીને તેને મૂકો."],
  s_explore: ["Drag the frame to two places and watch the sum.", "फ्रेम को दो जगह खींचो और योग देखो।", "ફ્રેમને બે જગ્યાએ ખેંચો અને સરવાળો જુઓ."],
  s_pickS: ["Switch to In a, then choose the sum.", "'a में' पर जाओ, फिर योग चुनो।", "'a માં' પર જાઓ, પછી સરવાળો પસંદ કરો."],
  s_pickM: ["Nine dates, one sum. Which date is in the middle?", "नौ तारीखें, एक योग। बीच की तारीख कौन-सी है?", "નવ તારીખો, એક સરવાળો. વચ્ચેની તારીખ કઈ છે?"],
  s_mid: ["Drag the frame, or tap the middle date.", "फ्रेम खींचो, या बीच की तारीख दबाओ।", "ફ્રેમ ખેંચો, અથવા વચ્ચેની તારીખ દબાવો."],
  s_test: ["Drag the L, or tap {a}, then Check.", "L को खींचो, या {a} दबाओ, फिर जाँचें।", "L ને ખેંચો, અથવા {a} દબાવો, પછી તપાસો."],
  s_cols: ["Press + to add columns, then drag the frame.", "स्तंभ बढ़ाने के लिए + दबाओ, फिर फ्रेम खींचो।", "સ્તંભ વધારવા + દબાવો, પછી ફ્રેમ ખેંચો."],
  s_ten_pick: ["Look at the date below a, then choose the sum.", "a के नीचे की तारीख देखो, फिर योग चुनो।", "a ની નીચેની તારીખ જુઓ, પછી સરવાળો પસંદ કરો."],
  f_at: ["Top-left date is now {a}.", "ऊपर-बाईं तारीख अब {a} है।", "ઉપર-ડાબી તારીખ હવે {a} છે."],
  f_sum: ["Top-left {a}: the sum is {s}.", "ऊपर-बाईं {a}: योग {s} है।", "ઉપર-ડાબી {a}: સરવાળો {s} છે."],
  f_week: ["The frame would run off the week.", "फ्रेम सप्ताह से बाहर चला जाएगा।", "ફ્રેમ અઠવાડિયાની બહાર જશે."],
  f_row: ["The frame would run off the end of the row.", "फ्रेम पंक्ति के अंत से बाहर चला जाएगा।", "ફ્રેમ હરોળના છેડાની બહાર જશે."],
  f_end: ["The frame would run past the last date.", "फ्रेम आख़िरी तारीख़ से आगे चला जाएगा।", "ફ્રેમ છેલ્લી તારીખથી આગળ જશે."],
  f_start: ["The frame would start before the first date.", "फ्रेम पहली तारीख़ से पहले शुरू होगा।", "ફ્રેમ પહેલી તારીખ પહેલાં શરૂ થશે."],
  f_dates: ["Showing the dates.", "तारीखें दिख रही हैं।", "તારીખો દેખાય છે."],
  f_expr: ["Showing each date in a.", "हर तारीख a में दिख रही है।", "દરેક તારીખ a માં દેખાય છે."],
  f_cols: ["Now the calendar has {c} columns.", "अब कैलेंडर में {c} स्तंभ हैं।", "હવે કૅલેન્ડરમાં {c} સ્તંભ છે."],
  m_solve: ["Right! The block starts on {a}: {d}.", "सही! ब्लॉक {a} से शुरू होता है: {d}।", "સાચું! બ્લૉક {a} થી શરૂ થાય છે: {d}."],
  x_solve: ["That block adds to {s}, not {t}. Check a.", "इस ब्लॉक का योग {s} है, {t} नहीं। a जाँचो।", "આ બ્લૉકનો સરવાળો {s} છે, {t} નહીં. a તપાસો."],
  a_solve: ["The block starts on {a}: {d}.", "ब्लॉक {a} से शुरू होता है: {d}।", "બ્લૉક {a} થી શરૂ થાય છે: {d}."],
  m_explore: ["Good. Now write the sum with a.", "बढ़िया। अब a में योग लिखो।", "સરસ. હવે a માં સરવાળો લખો."],
  m_sum: ["Right! The sum is {e}.", "सही! योग {e} है।", "સાચું! સરવાળો {e} છે."],
  m_sum3: ["Right! {e} is {n} times the middle date.", "सही! {e} बीच की तारीख का {n} गुना है।", "સાચું! {e} વચ્ચેની તારીખના {n} ગણા છે."],
  x_sum: ["Not that one. Write each date with a, then add.", "वह नहीं। हर तारीख a से लिखो, फिर जोड़ो।", "એ નહીં. દરેક તારીખ a થી લખો, પછી ઉમેરો."],
  a_sum: ["The sum is {e}.", "योग {e} है।", "સરવાળો {e} છે."],
  m_mid: ["Right! The middle date is {m}.", "सही! बीच की तारीख {m} है।", "સાચું! વચ્ચેની તારીખ {m} છે."],
  x_mid: ["Not that one. Write the nine dates using the middle one.", "वह नहीं। नौ तारीखें बीच वाली से लिखो।", "એ નહીં. નવ તારીખો વચ્ચેની પરથી લખો."],
  a_mid: ["The middle date is {m}: {t} divided by 9.", "बीच की तारीख {m} है: {t} को 9 से भाग।", "વચ્ચેની તારીખ {m} છે: {t} ને 9 વડે ભાગતાં."],
  m_mid2: ["Right! Middle date {m}, top-left date {a}.", "सही! बीच की तारीख {m}, ऊपर-बाईं तारीख {a}।", "સાચું! વચ્ચેની તારીખ {m}, ઉપર-ડાબી તારીખ {a}."],
  a_mid2: ["The top-left date is {a}, so the middle is {m}.", "ऊपर-बाईं तारीख {a} है, इसलिए बीच की {m}।", "ઉપર-ડાબી તારીખ {a} છે, તેથી વચ્ચેની {m}."],
  m_test: ["It matches: the formula and the calendar both give {s}.", "मेल खाता है: सूत्र और कैलेंडर दोनों {s} देते हैं।", "મેળ ખાય છે: સૂત્ર અને કૅલેન્ડર બંને {s} આપે છે."],
  x_test: ["Put the L's top-left date on {a}, then Check.", "L की ऊपर-बाईं तारीख {a} पर रखो, फिर जाँचें।", "L ની ઉપર-ડાબી તારીખ {a} પર મૂકો, પછી તપાસો."],
  a_test: ["Top-left {a}: the sum is {s} both ways.", "ऊपर-बाईं {a}: दोनों तरह योग {s} है।", "ઉપર-ડાબી {a}: બંને રીતે સરવાળો {s} છે."],
  m_cols: ["Right! 10 columns. Now slide the frame.", "सही! 10 स्तंभ। अब फ्रेम खिसकाओ।", "સાચું! 10 સ્તંભ. હવે ફ્રેમ સરકાવો."],
  x_cols: ["The calendar has {c} columns, not 10.", "कैलेंडर में {c} स्तंभ हैं, 10 नहीं।", "કૅલેન્ડરમાં {c} સ્તંભ છે, 10 નહીં."],
  a_cols: ["The calendar is set to 10 columns.", "कैलेंडर 10 स्तंभों पर कर दिया गया।", "કૅલેન્ડર 10 સ્તંભ પર કરી દીધું."],
  m_ten: ["Right! The date below is a + {c}: {e}.", "सही! नीचे की तारीख a + {c} है: {e}।", "સાચું! નીચેની તારીખ a + {c} છે: {e}."],
  x_ten: ["Not that one. The date below is now a + {c}.", "वह नहीं। नीचे की तारीख अब a + {c} है।", "એ નહીં. નીચેની તારીખ હવે a + {c} છે."],
  a_ten: ["The sum is {e}: the date below is a + {c}.", "योग {e} है: नीचे की तारीख a + {c} है।", "સરવાળો {e} છે: નીચેની તારીખ a + {c} છે."],
  h_below: ["What is the date directly below any date in a calendar?", "कैलेंडर में किसी भी तारीख़ के ठीक नीचे कौन-सी तारीख़ होती है?", "કૅલેન્ડરમાં કોઈ પણ તારીખની બરાબર નીચે કઈ તારીખ હોય છે?"],
  h_write: ["Write every date in the frame in terms of the top-left date a.", "फ्रेम की हर तारीख ऊपर-बाईं तारीख a में लिखो।", "ફ્રેમની દરેક તારીખ ઉપર-ડાબી તારીખ a માં લખો."],
  h_solve3: ["{e} = {t}: take {q} away, then divide by {p}.", "{e} = {t}: {q} घटाओ, फिर {p} से भाग दो।", "{e} = {t}: {q} બાદ કરો, પછી {p} વડે ભાગો."],
  h_solve4: ["Put the frame on a = {a}: the dates are {d}.", "फ्रेम को a = {a} पर रखो: तारीखें {d}।", "ફ્રેમને a = {a} પર મૂકો: તારીખો {d}."],
  h_ex1: ["Where does the frame sit now? Drag it somewhere else.", "फ्रेम अभी कहाँ है? उसे कहीं और खींचो।", "ફ્રેમ હમણાં ક્યાં છે? તેને બીજે ખેંચો."],
  h_ex2: ["Switch to In a: the dates keep the same pattern everywhere.", "'a में' पर जाओ: हर जगह तारीखों का ढर्रा एक-सा रहता है।", "'a માં' પર જાઓ: દરેક જગ્યાએ તારીખોની રીત સરખી રહે છે."],
  h_ex3: ["The sum changes, but the pattern in a stays the same.", "योग बदलता है, पर a वाला ढर्रा वही रहता है।", "સરવાળો બદલાય છે, પણ a વાળી રીત એ જ રહે છે."],
  h_ex4: ["Put the frame on two different places, then press Check.", "फ्रेम को दो अलग जगह रखो, फिर जाँचें दबाओ।", "ફ્રેમને બે અલગ જગ્યાએ મૂકો, પછી તપાસો દબાવો."],
  h_ps3: ["Count the a's, one for each date. Then add the plain numbers.", "हर तारीख़ से एक a गिनो। फिर सादी संख्याएँ जोड़ो।", "દરેક તારીખ દીઠ એક a ગણો. પછી સાદી સંખ્યાઓ ઉમેરો."],
  h_ps4: ["The plain numbers add to {q}, so the sum is {e}.", "सादी संख्याओं का योग {q} है, इसलिए योग {e} है।", "સાદી સંખ્યાઓનો સરવાળો {q} છે, તેથી સરવાળો {e} છે."],
  h_m1: ["How many dates are in a 3 by 3 frame?", "3 × 3 फ्रेम में कितनी तारीखें होती हैं?", "3 × 3 ફ્રેમમાં કેટલી તારીખો હોય છે?"],
  h_m2: ["Write the nine dates using the middle date m, like m − 1 and m + 1.", "नौ तारीखें बीच की तारीख m से लिखो, जैसे m − 1 और m + 1।", "નવ તારીખો વચ્ચેની તારીખ m થી લખો, જેમ કે m − 1 અને m + 1."],
  h_m3: ["Pluses and minuses cancel in pairs, so the sum is 9 times m.", "जोड़ और घटाव जोड़ियों में कट जाते हैं, इसलिए योग m का 9 गुना है।", "સરવાળા અને બાદબાકી જોડીમાં કપાય છે, તેથી સરવાળો m ના 9 ગણા છે."],
  h_m4: ["{t} divided by 9 is {m}.", "{t} को 9 से भाग देने पर {m} मिलता है।", "{t} ને 9 વડે ભાગતાં {m} મળે છે."],
  h_ma1: ["Where is the middle date inside the frame?", "फ्रेम के अंदर बीच की तारीख़ कहाँ है?", "ફ્રેમની અંદર વચ્ચેની તારીખ ક્યાં છે?"],
  h_ma2: ["The middle date is a + {k}, where a is the top-left date.", "बीच की तारीख a + {k} है, जहाँ a ऊपर-बाईं तारीख है।", "વચ્ચેની તારીખ a + {k} છે, જ્યાં a ઉપર-ડાબી તારીખ છે."],
  h_ma3: ["So the top-left date is {k} less than the middle date.", "इसलिए ऊपर-बाईं तारीख़ बीच की तारीख़ से {k} कम है।", "તેથી ઉપર-ડાબી તારીખ વચ્ચેની તારીખ કરતાં {k} ઓછી છે."],
  h_ma4: ["Put the top-left date on {a}: the middle date is {m}.", "ऊपर-बाईं तारीख़ {a} पर रखो: बीच की तारीख़ {m} है।", "ઉપર-ડાબી તારીખ {a} પર મૂકો: વચ્ચેની તારીખ {m} છે."],
  h_t1: ["Which date is the top-left date of the L?", "L की ऊपर-बाईं तारीख़ कौन-सी है?", "L ની ઉપર-ડાબી તારીખ કઈ છે?"],
  h_t2: ["Find {a} on the calendar.", "कैलेंडर में {a} ढूँढो।", "કૅલેન્ડરમાં {a} શોધો."],
  h_t3: ["Drag the L there, or tap {a}.", "L को वहाँ खींचो, या {a} दबाओ।", "L ને ત્યાં ખેંચો, અથવા {a} દબાવો."],
  h_t4: ["Top-left date {a}: the sum is {s}. Press Check.", "ऊपर-बाईं तारीख़ {a}: योग {s} है। जाँचें दबाओ।", "ઉપર-ડાબી તારીખ {a}: સરવાળો {s} છે. તપાસો દબાવો."],
  h_c1: ["How many dates are in one row of the calendar now?", "अब कैलेंडर की एक पंक्ति में कितनी तारीखें हैं?", "હવે કૅલેન્ડરની એક હરોળમાં કેટલી તારીખો છે?"],
  h_c2: ["Use + to change the number of columns.", "स्तंभों की संख्या बदलने के लिए + दबाओ।", "સ્તંભની સંખ્યા બદલવા + દબાવો."],
  h_c3: ["Press + until the box shows 10.", "डिब्बे में 10 दिखने तक + दबाओ।", "ખાનામાં 10 દેખાય ત્યાં સુધી + દબાવો."],
  h_c4: ["Set the columns to 10, then press Check.", "स्तंभ 10 करो, फिर जाँचें दबाओ।", "સ્તંભ 10 કરો, પછી તપાસો દબાવો."],
  h_c5: ["What is the date directly below a now?", "अब a के ठीक नीचे कौन-सी तारीख़ है?", "હવે a ની બરાબર નીચે કઈ તારીખ છે?"],
  h_c7: ["Below a is a + {c}, the one diagonal is a + {d}. Add the four dates.", "a के नीचे a + {c} है, तिरछी वाली a + {d}। चारों तारीखें जोड़ो।", "a ની નીચે a + {c} છે, ત્રાંસી a + {d}. ચારેય તારીખો ઉમેરો."],
  wk_dates: ["Each date in a: {l}", "हर तारीख़ a में: {l}", "દરેક તારીખ a માં: {l}"],
  wk_solve: ["{e}: take away {q}, divide by {p}. a = {a}.", "{e}: {q} घटाओ, {p} से भाग दो। a = {a}।", "{e}: {q} બાદ કરો, {p} વડે ભાગો. a = {a}."],
  wk_blk: ["So the dates are {d}.", "इसलिए तारीखें {d} हैं।", "તેથી તારીખો {d} છે."],
  wk_sumq: ["Add them: {n} a's and {q} on their own: {e}.", "जोड़ने पर: {n} a और {q}: {e}।", "ઉમેરતાં: {n} a અને {q}: {e}."],
  wk_mid9: ["The middle date is a + {k}, so the sum is {n} times the middle date.", "बीच की तारीख a + {k} है, इसलिए योग बीच की तारीख का {n} गुना है।", "વચ્ચેની તારીખ a + {k} છે, તેથી સરવાળો વચ્ચેની તારીખના {n} ગણો છે."],
  wk_mid3: ["The middle date is a + {k} = {m}, and 9 × {m} = {t}.", "बीच की तारीख a + {k} = {m} है, और 9 × {m} = {t}।", "વચ્ચેની તારીખ a + {k} = {m} છે, અને 9 × {m} = {t}."],
  wk_test: ["Test: a = {a} gives {e} = {s}, and the calendar agrees.", "जाँच: a = {a} से {e} = {s} मिलता है, कैलेंडर भी यही कहता है।", "ચકાસણી: a = {a} થી {e} = {s} મળે છે, કૅલેન્ડર પણ એ જ કહે છે."],
  wk_ten: ["With 7 columns the sum was {e7}; with {c} columns it is {e}.", "7 स्तंभों पर योग {e7} था; {c} स्तंभों पर {e} है।", "7 સ્તંભ પર સરવાળો {e7} હતો; {c} સ્તંભ પર {e} છે."]
};
/*ENDSTR*/
Object.assign(STR, ENG_STR);

/* ------------------------------------------------------------ the calendar and the shapes: all derived ---- */
var SHP = {   /* [row offset, column offset] of every cell, from the top-left cell */
  sq2: [[0, 0], [0, 1], [1, 0], [1, 1]], col3: [[0, 0], [1, 0], [2, 0]],
  sq3: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]], L4: [[0, 0], [1, 0], [2, 0], [2, 1]]
};
var MONTH_N = 31;   /* a 31-day month whose 1st falls on the first column: date = row * columns + column + 1 */
function Nof(r, cols) { return r.grid === "grid" ? 4 * cols : MONTH_N; }
function dateAt(pos, cols) { return pos.r * cols + pos.c + 1; }
function posOf(d, cols) { return { r: Math.floor((d - 1) / cols), c: (d - 1) % cols }; }
function koff(shape, cols) { return SHP[shape].map(function (c) { return c[0] * cols + c[1]; }); }   /* each cell's date is a + this */
function pqOf(shape, cols) { var ks = koff(shape, cols); return { p: ks.length, q: ks.reduce(function (s, k) { return s + k; }, 0) }; }
function sumAt(shape, cols, a) { var pq = pqOf(shape, cols); return pq.p * a + pq.q; }
function listDates(shape, cols, a) { return koff(shape, cols).map(function (k) { return a + k; }); }
function exprStr(p, q) { return (p === 1 ? "" : p) + "a" + (q ? " + " + q : ""); }
function flagOf(r, cols, pos) {   /* null when the frame fits, else why it does not: start | week | end */
  if (pos.r < 0) return "start";
  var N = Nof(r, cols), cells = SHP[r.shape], i;
  for (i = 0; i < cells.length; i++) if (pos.c + cells[i][1] < 0 || pos.c + cells[i][1] >= cols) return "week";
  for (i = 0; i < cells.length; i++) if ((pos.r + cells[i][0]) * cols + pos.c + cells[i][1] + 1 > N) return "end";
  return null;
}
function covers(r, cols, pos, d) {   /* does the frame at pos sit on date d? */
  var p = posOf(d, cols), cells = SHP[r.shape];
  return cells.some(function (c) { return pos.r + c[0] === p.r && pos.c + c[1] === p.c; });
}
function findAnchors(r, cols, target) {   /* every legal top-left date whose block adds to target */
  var out = [], d, N = Nof(r, cols);
  for (d = 1; d <= N; d++) if (!flagOf(r, cols, posOf(d, cols)) && sumAt(r.shape, cols, d) === target) out.push(d);
  return out;
}

/* ------------------------------------------------------------ the rounds ---- */
var RR = [
  { kind: "solve", shape: "sq2", target: 64, cols: 7, grid: "month", start: 1, steps: ["act"] },
  { kind: "solve", shape: "col3", target: 45, cols: 7, grid: "month", start: 3, steps: ["act"] },
  { kind: "write", shape: "sq3", cols: 7, grid: "month", start: 1, steps: ["act", "pickS"], rot: 1 },
  { kind: "mid", shape: "sq3", target: 117, cols: 7, grid: "month", start: 15, steps: ["pickM", "act"], rot: 2 },
  { kind: "L", shape: "L4", cols: 7, grid: "month", start: 1, test: 9, steps: ["pickS", "act"], rot: 3 },
  { kind: "ten", shape: "sq2", cols: 7, grid: "grid", start: 1, want: 10, steps: ["act", "pickC"], rot: 1 }
];
RR.forEach(function (r) {   /* the answers are SEARCHED, so a card with no valid block (or two) fails loudly while building, never on the child's screen */
  if (r.target) {
    var f = findAnchors(r, r.cols, r.target);
    if (f.length !== 1) throw new Error("card needs exactly one block for sum " + r.target + ": " + f.length);
    r.ans = f[0];
  }
  if (r.kind === "mid") r.mid = r.ans + r.cols + 1;
  if (r.test && flagOf(r, r.cols, posOf(r.test, r.cols))) throw new Error("test date does not fit");
});
function stepMode(r, id) { return (r.kind === "write" && id === "act") || (r.kind === "L" && id === "act") || (r.kind === "ten" && id === "act") ? "dates" : "expr"; }
function sumShown(r, id) { return !(r.kind === "solve" || (r.kind === "mid" && id === "act")); }   /* the dates are hidden while the child hunts for a block */
function pivotOf(r, id) { return r.kind === "mid" && id === "act" ? [1, 1] : [0, 0]; }   /* a tapped date becomes this cell of the frame */
var GEO = null;

function optsFor(r, id) {   /* the choices of a pick step, all computed */
  var rot = r.rot || 0, c;
  if (id === "pickM") { c = [r.mid, r.mid - (r.cols + 1), r.mid + (r.cols + 1), 9]; }
  else {
    var cols = r.kind === "ten" ? r.want : r.cols, pq = pqOf(r.shape, cols), dc = 0, dr = 0;
    SHP[r.shape].forEach(function (x) { dc += x[1]; dr += x[0] * cols; });
    var cand = r.kind === "ten" ? [pqOf(r.shape, 7).q, dr, 2 * pq.q] : [dc, dr, Math.round(pq.q / 2)], qs = [pq.q];
    cand.forEach(function (v) { if (v > 0 && qs.indexOf(v) < 0) qs.push(v); });
    var extra = 1; while (qs.length < 4) { if (qs.indexOf(pq.q + extra) < 0) qs.push(pq.q + extra); extra++; }
    c = qs.slice(0, 4).map(function (q) { return exprStr(pq.p, q); });
  }
  c = c.map(String);
  return { opts: c.map(function (v, i) { return c[(i + rot) % 4]; }), ans: c[0] };
}

/* ------------------------------------------------------------ actions ---- */
function place(r, w, pos) {   /* a legal spot moves the frame; an illegal one is flagged and the frame stays */
  var f = flagOf(r, w.cols, pos), id = stepId();
  if (f) { sfx.miss(); say(tr(f === "week" ? (r.grid === "grid" ? "f_row" : "f_week") : f === "end" ? "f_end" : "f_start"), "miss"); return false; }
  var a = dateAt(pos, w.cols); w.pos = { r: pos.r, c: pos.c }; w.hl = false;
  if (w.moves.indexOf(a) < 0) w.moves.push(a);
  sfx.tick(); say(sumShown(r, id) ? tr("f_sum", { a: a, s: sumAt(r.shape, w.cols, a) }) : tr("f_at", { a: a }), "info");
  return true;
}
function setCols(r, w, v) { w.cols = v; w.pos = { r: 0, c: 0 }; w.moves = []; w.hl = false; sfx.tick(); say(tr("f_cols", { c: v }), "info"); }
function tapDate(r, w, d) {
  var piv = pivotOf(r, stepId()), p = posOf(d, w.cols);
  place(r, w, { r: p.r - piv[0], c: p.c - piv[1] });
}
function exprLabel(g, cx, cy, k, cwid, chgt, fill) {   /* a + k in a cell: one line, else compact, else two lines */
  if (k === 0) { txt(g, "a", cx, cy + T.label * 0.35, { size: "label", anchor: "middle", fill: fill }); return; }
  var full = "a + " + k, comp = "a+" + k, i, sz = ["label", "tick"];
  for (i = 0; i < 2; i++) if (measure(full, T[sz[i]]) <= cwid - 12) { txt(g, full, cx, cy + T[sz[i]] * 0.35, { size: sz[i], anchor: "middle", fill: fill }); return; }
  for (i = 0; i < 2; i++) if (measure(comp, T[sz[i]]) <= cwid - 10) { txt(g, comp, cx, cy + T[sz[i]] * 0.35, { size: sz[i], anchor: "middle", fill: fill }); return; }
  txt(g, "a", cx, cy - 10, { size: "tick", anchor: "middle", fill: fill }); txt(g, "+" + k, cx, cy + 24, { size: "tick", anchor: "middle", fill: fill });
}
function freeAnchors(r, w) {   /* two legal spots the QA robot can tap one after the other (never under the frame) */
  var N = Nof(r, w.cols), cur = w.pos, out = [], d, a1 = 0;
  for (d = 1; d <= N && !a1; d++) if (!flagOf(r, w.cols, posOf(d, w.cols)) && d !== dateAt(cur, w.cols) && !covers(r, w.cols, cur, d)) a1 = d;
  var p1 = posOf(a1, w.cols), a2 = 0;
  for (d = 1; d <= N && !a2; d++) if (!flagOf(r, w.cols, posOf(d, w.cols)) && d !== a1 && !covers(r, w.cols, p1, d)) a2 = d;
  return [a1, a2];
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { pos: posOf(r.start, r.cols), cols: r.cols, mode: stepMode(r, r.steps[0]), drag: null, moves: [], hl: false, show: false }; },
  onStep: function (r, id, w) { w.mode = stepMode(r, id); w.hl = false; w.drag = null; },
  task: function (r, id, w) {
    var k = r.kind;
    if (k === "solve") return r.shape === "sq2" ? tr("t_solve2", { t: r.target }) : tr("t_solve1", { t: r.target });
    if (k === "write") return id === "act" ? tr("t_wr_act") : tr("t_wr_pick");
    if (k === "mid") return id === "pickM" ? tr("t_mid_pick", { t: r.target }) : tr("t_mid_act", { m: r.mid });
    if (k === "L") return id === "pickS" ? tr("t_L_pick") : tr("t_L_act", { a: r.test });
    return id === "act" ? tr("t_ten_act") : tr("t_ten_pick");
  },
  say: function (r, id, w) {
    var k = r.kind;
    if (k === "solve") return tr("s_place");
    if (k === "write") return id === "act" ? tr("s_explore") : tr("s_pickS");
    if (k === "mid") return id === "pickM" ? tr("s_pickM") : tr("s_mid");
    if (k === "L") return id === "pickS" ? tr("s_pickS") : tr("s_test", { a: r.test });
    return id === "act" ? tr("s_cols") : tr("s_ten_pick");
  },
  ready: function (r, id, w) { return r.kind === "write" && id === "act" ? w.moves.length >= 2 : true; },
  judge: function (r, id, w) {
    var a = dateAt(w.pos, w.cols);
    if (r.kind === "solve" || (r.kind === "mid" && id === "act")) { var s = sumAt(r.shape, w.cols, a); if (s === r.target) return null; w.hl = true; return { s: s }; }
    if (r.kind === "L" && id === "act") return a === r.test ? null : { a: a };
    if (r.kind === "ten" && id === "act") return w.cols === r.want ? null : { c: w.cols };
    return null;
  },
  reveal: function (r, id, w) {
    w.hl = false;
    if (r.kind === "solve" || r.kind === "mid") w.pos = posOf(r.ans, w.cols);
    else if (r.kind === "L") w.pos = posOf(r.test, w.cols);
    else if (r.kind === "ten") { w.cols = r.want; w.pos = { r: 0, c: 0 }; }
  },
  pick: function (r, id) { return optsFor(r, id); },
  msg: function (r, id, kind, j) {
    var k = r.kind, cols = k === "ten" ? r.want : r.cols, pq = pqOf(r.shape, cols), e = exprStr(pq.p, pq.q), d, a;
    if (k === "solve") {
      a = r.ans; d = listDates(r.shape, r.cols, a).join(", ");
      return kind === "right" ? tr("m_solve", { a: a, d: d }) : kind === "miss" ? tr("x_solve", { s: j.s, t: r.target }) : tr("a_solve", { a: a, d: d });
    }
    if (k === "write") {
      if (id === "act") return tr("m_explore");
      return kind === "right" ? tr("m_sum3", { e: e, n: pq.p }) : kind === "miss" ? tr("x_sum") : tr("a_sum", { e: e });
    }
    if (k === "mid") {
      if (id === "pickM") return kind === "right" ? tr("m_mid", { m: r.mid }) : kind === "miss" ? tr("x_mid") : tr("a_mid", { m: r.mid, t: r.target });
      return kind === "right" ? tr("m_mid2", { m: r.mid, a: r.ans }) : kind === "miss" ? tr("x_solve", { s: j.s, t: r.target }) : tr("a_mid2", { m: r.mid, a: r.ans });
    }
    if (k === "L") {
      if (id === "pickS") return kind === "right" ? tr("m_sum", { e: e }) : kind === "miss" ? tr("x_sum") : tr("a_sum", { e: e });
      var s2 = sumAt(r.shape, r.cols, r.test);
      return kind === "right" ? tr("m_test", { s: s2 }) : kind === "miss" ? tr("x_test", { a: r.test }) : tr("a_test", { a: r.test, s: s2 });
    }
    if (id === "act") return kind === "right" ? tr("m_cols") : kind === "miss" ? tr("x_cols", { c: j.c }) : tr("a_cols");
    return kind === "right" ? tr("m_ten", { c: r.want, e: e }) : kind === "miss" ? tr("x_ten", { c: r.want }) : tr("a_ten", { c: r.want, e: e });
  },
  hints: function (r, id, w) {
    var k = r.kind, cols = k === "ten" ? r.want : r.cols, pq = pqOf(r.shape, cols), e = exprStr(pq.p, pq.q);
    if (k === "solve") {
      var d = listDates(r.shape, r.cols, r.ans).join(", ");
      return [tr("h_below"), tr("h_write"), tr("h_solve3", { e: e, t: r.target, q: pq.q, p: pq.p }), tr("h_solve4", { a: r.ans, d: d })];
    }
    if (k === "write" && id === "act") return [tr("h_ex1"), tr("h_ex2"), tr("h_ex3"), tr("h_ex4")];
    if (k === "mid") {
      if (id === "pickM") return [tr("h_m1"), tr("h_m2"), tr("h_m3"), tr("h_m4", { t: r.target, m: r.mid })];
      return [tr("h_ma1"), tr("h_ma2", { k: r.cols + 1 }), tr("h_ma3", { k: r.cols + 1 }), tr("h_ma4", { a: r.ans, m: r.mid })];
    }
    if (k === "L" && id === "act") return [tr("h_t1"), tr("h_t2", { a: r.test }), tr("h_t3", { a: r.test }), tr("h_t4", { a: r.test, s: sumAt(r.shape, r.cols, r.test) })];
    if (k === "ten") {
      if (id === "act") return [tr("h_c1"), tr("h_c2"), tr("h_c3"), tr("h_c4")];
      return [tr("h_c5"), tr("h_write"), tr("h_c7", { c: r.want, d: r.want + 1 }), tr("h_ps4", { q: pq.q, e: e })];
    }
    return [tr("h_below"), tr("h_write"), tr("h_ps3"), tr("h_ps4", { q: pq.q, e: e })];
  },
  onHint: function (r, id, w, rung) { if (rung === 3 && (r.target || (r.kind === "L" && id === "act"))) w.show = true; },   /* the bottom-out rung marks the block on the calendar */
  working: function (r) {
    var k = r.kind, cols = k === "ten" ? r.want : r.cols, pq = pqOf(r.shape, cols), e = exprStr(pq.p, pq.q);
    var lst = koff(r.shape, cols).map(function (v) { return v ? "a + " + v : "a"; }).join(", ");
    if (k === "solve" || k === "mid") {
      var d = listDates(r.shape, r.cols, r.ans).join(", ");
      return [tr("wk_dates", { l: lst }), tr("wk_solve", { e: e + " = " + r.target, q: pq.q, p: pq.p, a: r.ans }), k === "solve" ? tr("wk_blk", { d: d }) : tr("wk_mid3", { k: r.cols + 1, m: r.mid, t: r.target })];
    }
    var l2 = tr("wk_sumq", { n: pq.p, q: pq.q, e: e });
    if (k === "write") return [tr("wk_dates", { l: lst }), l2, tr("wk_mid9", { k: r.cols + 1, n: pq.p })];
    if (k === "L") return [tr("wk_dates", { l: lst }), l2, tr("wk_test", { a: r.test, e: e, s: sumAt(r.shape, r.cols, r.test) })];
    var p7 = pqOf(r.shape, 7);
    return [tr("wk_dates", { l: lst }), l2, tr("wk_ten", { e7: exprStr(p7.p, p7.q), c: r.want, e: e })];
  },
  truth: function (r) {
    var cols = r.kind === "ten" ? r.want : r.cols, pq = pqOf(r.shape, cols);
    return r.kind === "solve" ? String(r.ans) : r.kind === "mid" ? String(r.mid) : exprStr(pq.p, pq.q);
  },
  snap: function (r, w, id) {   /* only what the child can see: the sum is withheld while the dates are hidden */
    var a = dateAt(w.pos, w.cols), o = { shape: r.shape, framePosition: a, showExpressions: w.mode === "expr", columns: w.cols, step: id };
    if (r.target) o.targetSum = r.target;
    if (sumShown(r, id) || S.closed) o.sum = sumAt(r.shape, w.cols, a);
    return o;
  },
  taps: function (r, id, w) {
    var t = [], i;
    if (id !== "act") return t;
    if (r.kind === "solve") return ["cell:" + r.ans];
    if (r.kind === "mid") return ["cell:" + r.mid];
    if (r.kind === "L") return ["cell:" + r.test];
    if (r.kind === "write") return freeAnchors(r, w).map(function (d) { return "cell:" + d; });
    for (i = w.cols; i < r.want; i++) t.push("cols+");
    return t;
  },
  hero: function (g, x, y, w, h) {   /* no picture: a small measured calendar with a 2 by 2 frame (UI, not artwork) */
    if (IMG.hero) return;
    var cs = 62, cx0 = x + (w - 7 * cs) / 2, cy0 = y + (h - 4 * cs) / 2, i, j;
    for (i = 0; i < 4; i++) for (j = 0; j < 7; j++) {
      var inF = i >= 1 && i <= 2 && j >= 3 && j <= 4;
      el("rect", { x: cx0 + j * cs, y: cy0 + i * cs, width: cs, height: cs, fill: inF ? C.accentPale : "#fff", stroke: inF ? C.accent : C.hair, "stroke-width": inF ? 5 : 2 }, g);
      txt(g, String(i * 7 + j + 1), cx0 + j * cs + cs / 2, cy0 + i * cs + cs / 2 + 11, { size: "label", anchor: "middle", fill: inF ? C.accentDark : C.inkSoft });
    }
  },
  onDrag: function (id, phase, pt, moved) {
    var r = roundOf(), w = S.w; if (!GEO || id !== "frame") return;
    var cr = Math.floor((pt.y - GEO.y0) / GEO.chh), cc = Math.floor((pt.x - GEO.x0) / GEO.cw);
    if (phase === "start") { w.drag = { dr: cr - w.pos.r, dc: cc - w.pos.c, cand: { r: w.pos.r, c: w.pos.c }, moved: false }; return; }
    if (!w.drag) return;
    var cand = { r: Math.max(0, Math.min(GEO.rows - 1, cr - w.drag.dr)), c: Math.max(0, Math.min(GEO.cols - 1, cc - w.drag.dc)) };
    if (phase === "move") { w.drag.cand = cand; w.drag.moved = true; return; }
    w.drag = null; if (!moved) return;
    place(r, w, cand);
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), off = S.closed, cols = w.cols, N = Nof(r, cols), rows = Math.ceil(N / cols);
    var panelW = pk ? (cols > 7 ? 270 : 300) : 520, zoneW = bw - 80 - panelW - 28, cw = Math.min(124, Math.floor(zoneW / cols)), calW = cw * cols;
    var hdr = r.grid === "month" ? 44 : 0, chh = Math.min(84, Math.floor((bh - 80 - hdr) / rows)), calH = hdr + chh * rows;
    var x0 = 40 + Math.floor((zoneW - calW) / 2), y0 = 40 + hdr + Math.floor((bh - 80 - calH) / 2);
    GEO = { x0: x0, y0: y0, cw: cw, chh: chh, cols: cols, rows: rows };
    var cells = SHP[r.shape], ks = koff(r.shape, cols), pos = w.drag && w.drag.moved ? w.drag.cand : w.pos, bad = flagOf(r, cols, pos), a = dateAt(w.pos, cols);
    /* the weekday header and the dates */
    if (hdr) for (var c0 = 0; c0 < cols; c0++) txt(g, tr("d" + c0), x0 + c0 * cw + cw / 2, y0 - 12, { size: "tick", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: cw - 6, sizes: ["tick"] });
    for (var d = 1; d <= N; d++) {
      var p = posOf(d, cols), cg = grp(g, {}), cx = x0 + p.c * cw, cy = y0 + p.r * chh;
      el("rect", { x: cx, y: cy, width: cw, height: chh, fill: "#fff", stroke: C.hair, "stroke-width": 2 }, cg);
      if (!covers(r, cols, pos, d)) txt(cg, String(d), cx + cw / 2, cy + chh / 2 + T.label * 0.35, { size: "label", anchor: "middle", fill: C.ink, weight: REG });
      mkTap(cg, "cell:" + d, "date " + d, A((function (dd) { return function () { tapDate(r, w, dd); }; })(d)), off);
    }
    /* the frame: cells keep their size, the labels switch between dates and expressions in a */
    var fg = grp(g, { "data-drag": "frame" });
    cells.forEach(function (cell, i) {
      var fr = pos.r + cell[0], fc = pos.c + cell[1], fx = x0 + fc * cw, fy = y0 + fr * chh, dd = fr * cols + fc + 1, anchor = i === 0;
      var hl = w.hl && anchor && !bad;
      el("rect", { x: fx + 2, y: fy + 2, width: cw - 4, height: chh - 4, rx: 10, fill: bad ? "#F6D9D3" : hl ? "#F6D9D3" : C.accentPale, stroke: bad || hl ? C.coralDark : C.accent, "stroke-width": hl ? 8 : 5 }, fg);
      var ink = bad || hl ? C.coralDark : C.accentDark;
      if (w.mode === "expr") exprLabel(fg, fx + cw / 2, fy + chh / 2, ks[i], cw, chh, ink);
      else if (dd >= 1 && dd <= N && fc >= 0 && fc < cols) txt(fg, String(dd), fx + cw / 2, fy + chh / 2 + T.label * 0.35, { size: "label", anchor: "middle", fill: ink });
    });
    if (w.show) {   /* hint 4: the block is marked on the calendar */
      var tgt = r.target ? posOf(r.ans, cols) : posOf(r.test, cols), sg = grp(g, { "pointer-events": "none" });
      cells.forEach(function (cell) { el("rect", { x: x0 + (tgt.c + cell[1]) * cw + 8, y: y0 + (tgt.r + cell[0]) * chh + 8, width: cw - 16, height: chh - 16, rx: 8, fill: "none", stroke: C.good, "stroke-width": 5, "stroke-dasharray": "10 8" }, sg); });
    }
    /* the panel */
    var px = bw - 40 - panelW, py = 40, tw = Math.floor((panelW - 12) / 2);
    bbtn(g, "mode:dates", "Dates", px, py, tw, 64, tr("mDates"), function () { w.mode = "dates"; sfx.tick(); say(tr("f_dates"), "info"); }, { kind: "ghost", selected: w.mode === "dates", size: "label", disabled: off, dim: false });
    bbtn(g, "mode:expr", "In a", px + panelW - tw, py, tw, 64, tr("mExpr"), function () { w.mode = "expr"; sfx.tick(); say(tr("f_expr"), "info"); }, { kind: "ghost", selected: w.mode === "expr", size: "label", disabled: off, dim: false });
    var pq = pqOf(r.shape, cols), s = sumAt(r.shape, cols, a), rowsP = [{ l: "rA", v: String(a) }];
    if (r.kind === "solve") { rowsP.push({ l: "rTarget", v: String(r.target) }); rowsP.push({ l: "rEq", v: exprStr(pq.p, pq.q) + " = " + r.target }); }
    else if (r.kind === "mid") { rowsP.push({ l: "rTarget", v: String(r.target) }); if (id === "act") rowsP.push({ l: "rEq", v: exprStr(pq.p, pq.q) + " = " + r.target }); }
    else if (r.kind === "L" && id === "act") {
      var fv = pq.p * a + pq.q; rowsP.push({ l: "rForm", v: exprStr(pq.p, pq.q) + " = " + fv }); rowsP.push({ l: "rSum", v: String(s), good: fv === s });
    } else {
      rowsP.push({ l: "rSum", v: String(s) });
      if (r.kind === "ten" && pk) rowsP.push({ l: "rCols", v: String(cols) });
      else if (S.closed && pk) rowsP.push({ l: "rExpr", v: exprStr(pq.p, pq.q) });
    }
    rowsP.forEach(function (row, i) {
      var ry = py + 64 + 10 + i * 98, rc = grp(g, {});
      el("rect", { x: px, y: ry, width: panelW, height: 90, rx: 18, fill: row.good ? C.goodPale : "#fff", stroke: row.good ? C.good : C.hair, "stroke-width": 3 }, rc);
      txt(rc, tr(row.l), px + 18, ry + 27, { size: "tick", weight: REG, fill: C.inkSoft, maxw: panelW - 36, sizes: ["tick"] });
      txt(rc, row.v, px + 18, ry + 72, { size: "prompt", fill: row.good ? C.goodDark : C.ink, maxw: panelW - 36, sizes: ["prompt", "label", "micro"] });
    });
    if (r.kind === "ten" && !pk) {
      var sy = bh - 40 - TOUCH, right = stepper(g, "cols", px, sy, 100, w.cols, 7, 12, 1, function (v) { setCols(r, w, v); }, { disabled: off });
      txt(g, tr("colsCap"), right + 16, sy + TOUCH / 2 + 10, { size: "tick", weight: REG, fill: C.inkSoft, maxw: px + panelW - right - 16, sizes: ["tick"] });
    }
  }
};


SESSION = ENG.rounds.length;
if (qs.get("test") === "1") window.__test = {   /* for the check scripts only: the taps that solve the current step, and the right option */
  taps: function () { return ENG.taps(roundOf(), stepId(), S.w); },
  answer: function () { return ENG.pick(roundOf(), stepId()).ans; }, step: function () { return stepId(); }, steps: function () { return stepsOf(); }, rounds: function () { return SESSION; }
};
S = freshState(false);
resumeProgress();
render();
/* the start page is shown; the Start button (or the host's start()) begins */
post({ type: "ready", toolId: TOOL_ID, toolKey: "calendar_frame" });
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
