// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch2_viral_newtools/class7_ch2_array_sharer.html ("Array Sharer", M3.S21.T21.C129.2D1; the HTML's own id was class7_ch2_array_sharer).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S21.T21.C129.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Array Sharer board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Array Sharer"></svg>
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
/* Array Sharer · M3.S21.T21.C129.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 2 Arithmetic Expressions.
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
var TOOL_ID = "M3.S21.T21.C129.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Array Sharer
// KEY: array_sharer
// PICS: hero_array

/* NCERT Ganita Prakash Grade 7 ch 2 "Arithmetic Expressions", "Removing Brackets: Multiplying a Sum" (plan v39, slot M3.S21.T21.C129.2D1).
   Learning object: a block of equal rows of dots. A divider cuts it into two coloured parts, each with its OWN times term, and the multiplier outside the
   bracket reaches BOTH parts: m x (p + q) = m x p + m x q. Difference mode shades a part to take away; the last card gathers the multiplier back.
   Round = one of the plan's six cards, in the plan's order. Steps: split | take | join | gather (the action), share (give each part the multiplier),
   pickBr (the bracket form that gathers it), pickTot (the total). Every helper here is prefixed as_ so it cannot shadow a shell or lib name. */
Object.assign(STR, {
  title: ["Array Sharer", "ऐरे शेयरर", "એરે શેરર"],
  blurb: ["Slide a divider through a block of dots. Share the multiplier.", "बिंदुओं के ब्लॉक में विभाजक सरकाओ। गुणक बाँटो।", "ટપકાંના બ્લૉકમાં વિભાજક સરકાવો. ગુણક વહેંચો."],
  finishTitle: ["Brackets shared and gathered", "कोष्ठक बाँटे और समेटे", "કૌંસ વહેંચ્યા અને સમેટ્યા"],
  /* task cards */
  tJoinR: ["Join {p} rows of {m} with {q} rows of {m}.", "{m} वाली {p} पंक्तियों को {m} वाली {q} पंक्तियों से जोड़ो।", "{m} વાળી {p} હરોળને {m} વાળી {q} હરોળ સાથે જોડો."],
  tJoinC: ["Gather {m} × {p} + {m} × {q} into one block.", "{m} × {p} + {m} × {q} को एक ब्लॉक में समेटो।", "{m} × {p} + {m} × {q} ને એક બ્લૉકમાં સમેટો."],
  tMoney: ["{m} friends each buy a {p} rupee cutlet and a {q} rupee rasgulla.", "{m} दोस्त हर एक {p} रुपये का कटलेट और {q} रुपये का रसगुल्ला लेते हैं।", "{m} મિત્રો દરેક {p} રૂપિયાનું કટલેટ અને {q} રૂપિયાનો રસગુલ્લો લે છે."],
  tCols: ["Split {T} columns of {m} into {p} and {q} columns.", "{m} वाले {T} स्तंभों को {p} और {q} स्तंभों में बाँटो।", "{m} વાળા {T} સ્તંભને {p} અને {q} સ્તંભમાં વહેંચો."],
  tTake: ["{T} rows of {m}. Take away {t} rows.", "{m} वाली {T} पंक्तियाँ। {t} पंक्तियाँ हटाओ।", "{m} વાળી {T} હરોળ. {t} હરોળ કાઢી નાખો."],
  tTake97: ["Use {T} − {t} to find {a} × {m}. Take away {t} rows.", "{a} × {m} के लिए {T} − {t} लो। {t} पंक्तियाँ हटाओ।", "{a} × {m} માટે {T} − {t} લો. {t} હરોળ કાઢો."],
  tShare: ["Give each part the multiplier {m}. Tap a part.", "हर भाग को गुणक {m} दो। भाग को दबाओ।", "દરેક ભાગને ગુણક {m} આપો. ભાગને ટેપ કરો."],
  tPickBr: ["Which bracket form gathers {e}?", "{e} को किस कोष्ठक रूप में समेट सकते हैं?", "{e} ને કયા કૌંસ સ્વરૂપમાં સમેટી શકાય?"],
  tTotal: ["What is the total? Pick the number.", "कुल कितना है? संख्या चुनो।", "કુલ કેટલું છે? સંખ્યા પસંદ કરો."],
  /* stage prompts (pill) */
  sJoinR: ["Drag the lower block up to join them.", "नीचे वाले ब्लॉक को ऊपर खींचकर जोड़ो।", "નીચેના બ્લૉકને ઉપર ખેંચીને જોડો."],
  sJoinC: ["Drag the right block to join them.", "दाएँ ब्लॉक को खींचकर जोड़ो।", "જમણા બ્લૉકને ખેંચીને જોડો."],
  sSplit: ["Slide the divider to cut the block.", "विभाजक सरकाकर ब्लॉक को काटो।", "વિભાજક સરકાવી બ્લૉક કાપો."],
  sTake: ["Choose Take away. Slide the divider.", "घटाओ चुनो। विभाजक सरकाओ।", "બાદ કરો પસંદ કરો. વિભાજક સરકાવો."],
  sShare: ["Tap each part to give it the multiplier.", "हर भाग को दबाकर गुणक दो।", "દરેક ભાગને ટેપ કરી ગુણક આપો."],
  sPickBr: ["Think. Which bracket form gathers them?", "सोचो। कौन-सा कोष्ठक रूप सही है?", "વિચારો. કયું કૌંસ સ્વરૂપ સાચું છે?"],
  sPickTot: ["Work out the total. Pick it.", "कुल निकालो। उसे चुनो।", "કુલ શોધો. તે પસંદ કરો."],
  /* live and result messages */
  mParts: ["Parts are {a} and {b}.", "भाग {a} और {b} हैं।", "ભાગ {a} અને {b} છે."],
  mKeep: ["Keep {a}, take away {b}.", "{a} रखो, {b} हटाओ।", "{a} રાખો, {b} કાઢો."],
  mJoined: ["Joined! One block now.", "जुड़ गया! अब एक ब्लॉक है।", "જોડાઈ ગયા! હવે એક બ્લૉક છે."],
  mSum: ["Join mode: the parts add.", "जोड़ो मोड: भाग जुड़ते हैं।", "જોડો મોડ: ભાગ ઉમેરાય છે."],
  mDiff: ["Take away mode: the part is shaded.", "घटाओ मोड: भाग छायांकित है।", "બાદ કરો મોડ: ભાગ છાયાંકિત છે."],
  mPush: ["Pushed closer. Once more.", "थोड़ा पास आया। एक बार और।", "થોડું નજીક આવ્યું. ફરી એક વાર."],
  mApplied: ["Multiplier {m} given to {t}.", "{t} को गुणक {m} मिला।", "{t} ને ગુણક {m} મળ્યો."],
  mUndone: ["{t} is plain again.", "{t} फिर सादा है।", "{t} ફરી સાદું છે."],
  rSplit: ["Cut into {a} and {b}. That is the split!", "{a} और {b} में कटा। यही बँटवारा है!", "{a} અને {b} માં કપાયું. બરાબર!"],
  rTake: ["Keep {a}, take away {b}. Well done!", "{a} रखे, {b} हटाए। बहुत बढ़िया!", "{a} રાખ્યા, {b} કાઢ્યા. સરસ!"],
  rJoin: ["All joined into one block!", "सब जुड़कर एक ब्लॉक बन गया!", "બધું જોડાઈને એક બ્લૉક બન્યો!"],
  rShare: ["Both parts get the multiplier {m}.", "दोनों भागों को गुणक {m} मिला।", "બંને ભાગને ગુણક {m} મળ્યો."],
  rPickBr: ["Yes! The multiplier gathers both parts.", "हाँ! गुणक दोनों भागों को समेटता है।", "હા! ગુણક બંને ભાગને સમેટે છે."],
  rPickTot: ["Right! Both forms give {v}.", "सही! दोनों रूप {v} देते हैं।", "સાચું! બંને સ્વરૂપ {v} આપે છે."],
  missSplit: ["Parts are {a} and {b}. Need {c} and {d}.", "भाग {a} और {b} हैं। चाहिए {c} और {d}।", "ભાગ {a} અને {b} છે. જોઈએ {c} અને {d}."],
  missTake: ["You take away {a}. Need {b}.", "तुमने {a} हटाए। {b} हटाने हैं।", "તમે {a} કાઢ્યા. {b} કાઢવાના છે."],
  missMode: ["Choose Take away mode first.", "पहले घटाओ मोड चुनो।", "પહેલાં બાદ કરો મોડ પસંદ કરો."],
  missShare: ["{n} dots go missing. Multiply {t} too.", "{n} बिंदु छूट गए। {t} को भी गुणा करो।", "{n} ટપકાં રહી ગયા. {t} ને પણ ગુણો."],
  missOne: ["One part only: {n} dots go missing.", "सिर्फ़ एक भाग: {n} बिंदु छूट गए।", "ફક્ત એક ભાગ: {n} ટપકાં રહી ગયા."],
  missSum: ["{a} + {b} makes {c}, not {T}.", "{a} + {b} = {c}, {T} नहीं।", "{a} + {b} = {c}, {T} નહીં."],
  missAdd: ["Not quite. Add the two part totals.", "ठीक नहीं। दोनों भागों के कुल जोड़ो।", "બરાબર નથી. બંને ભાગના કુલ ઉમેરો."],
  missSub: ["Not quite. Take the part total away.", "ठीक नहीं। भाग का कुल घटाओ।", "બરાબર નથી. ભાગનો કુલ બાદ કરો."],
  missOneT: ["Only one part was multiplied.", "सिर्फ़ एक भाग को गुणा किया गया।", "ફક્ત એક ભાગને ગુણ્યો."],
  ansCut: ["The block is cut as the card says.", "ब्लॉक कार्ड के अनुसार कटा है।", "બ્લૉક કાર્ડ પ્રમાણે કપાયો છે."],
  ansShare: ["Both parts now have the multiplier.", "अब दोनों भागों में गुणक है।", "હવે બંને ભાગમાં ગુણક છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting -> strategic -> specific (the plan's ladder, shortened for the pill) */
  hRows: ["Count the equal rows. Where is the divider?", "बराबर पंक्तियाँ गिनो। विभाजक कहाँ है?", "સરખી હરોળ ગણો. વિભાજક ક્યાં છે?"],
  hCols: ["Count equal columns. Where is the divider?", "बराबर स्तंभ गिनो। विभाजक कहाँ है?", "સરખા સ્તંભ ગણો. વિભાજક ક્યાં છે?"],
  hJoin1: ["Look at both blocks. How many in each?", "दोनों ब्लॉक देखो। हर एक में कितने हैं?", "બંને બ્લૉક જુઓ. દરેકમાં કેટલા છે?"],
  hJoin2: ["Same multiplier on both. Push them together.", "दोनों पर एक ही गुणक। उन्हें पास लाओ।", "બંને પર એક જ ગુણક. તેમને નજીક લાવો."],
  hJoin3: ["Join them. The parts add to the whole.", "उन्हें जोड़ो। भाग मिलकर पूरा बनते हैं।", "તેમને જોડો. ભાગ મળીને આખું બને છે."],
  hEach: ["Each part gets a × term. Same multiplier.", "हर भाग का अपना × पद। गुणक वही।", "દરેક ભાગનું પોતાનું × પદ. ગુણક એ જ."],
  hAdd: ["Add the two parts. Match the bracket form.", "दोनों भाग जोड़ो। कोष्ठक रूप से मिलाओ।", "બંને ભાગ ઉમેરો. કૌંસ સ્વરૂપ સાથે મેળવો."],
  hSub: ["Take the part away. Match the bracket.", "भाग हटाओ। कोष्ठक रूप से मिलाओ।", "ભાગ કાઢો. કૌંસ સ્વરૂપ સાથે મેળવો."],
  hSh1: ["Which parts have the multiplier already?", "किन भागों में गुणक पहले से है?", "કયા ભાગમાં ગુણક પહેલેથી છે?"],
  hSh2: ["Both parts need the same multiplier.", "दोनों भागों को वही गुणक चाहिए।", "બંને ભાગને એ જ ગુણક જોઈએ."],
  hSh3: ["Tap the part that is still plain.", "जो भाग अभी सादा है उसे दबाओ।", "જે ભાગ હજી સાદો છે તેને ટેપ કરો."],
  hBr1: ["Which number is common to both blocks?", "दोनों ब्लॉक में कौन-सी संख्या एक-सी है?", "બંને બ્લૉકમાં કઈ સંખ્યા સરખી છે?"],
  hBr2: ["The common number goes outside the bracket.", "समान संख्या कोष्ठक के बाहर जाती है।", "સમાન સંખ્યા કૌંસની બહાર જાય છે."],
  hBr3: ["Inside the bracket: add the two counts.", "कोष्ठक के अंदर दोनों गिनतियाँ जोड़ो।", "કૌંસની અંદર બંને ગણતરી ઉમેરો."],
  hTo1: ["Work out each part's total first.", "पहले हर भाग का कुल निकालो।", "પહેલાં દરેક ભાગનો કુલ શોધો."],
  hToA: ["Then add the two totals.", "फिर दोनों कुल जोड़ो।", "પછી બંને કુલ ઉમેરો."],
  hToS: ["Then take the part total away.", "फिर भाग का कुल घटाओ।", "પછી ભાગનો કુલ બાદ કરો."],
  hTo3: ["Check it with the bracket form total.", "कोष्ठक रूप के कुल से जाँचो।", "કૌંસ સ્વરૂપના કુલથી તપાસો."],
  /* working card */
  wEq: ["Both forms give the same total.", "दोनों रूप एक ही कुल देते हैं।", "બંને સ્વરૂપ એક જ કુલ આપે છે."],
  wRule: ["The number outside multiplies every term inside.", "बाहर की संख्या अंदर के हर पद को गुणा करती है।", "બહારની સંખ્યા અંદરના દરેક પદને ગુણે છે."],
  /* board words */
  bBr: ["Bracket:", "कोष्ठक:", "કૌંસ:"], bOp: ["Opened:", "खुला:", "ખુલ્લું:"],
  bBand: ["{n} rows", "{n} पंक्तियाँ", "{n} હરોળ"],
  bSum: ["Join", "जोड़ो", "જોડો"], bDiff: ["Take away", "घटाओ", "બાદ કરો"], bPush: ["Push", "धकेलो", "ધકેલો"]
});

/* The six cards. kind = steps[0]; T = the whole in the split direction (rows when axis "rows"), m = the multiplier (the other side), order bm = (p+q) x m, mb = m x (p+q). */
var RR = [
  { steps: ["join", "pickBr", "pickTot"], axis: "rows", parts: [4, 3], m: 5, order: "bm" },
  { steps: ["split", "share", "pickTot"], axis: "cols", parts: [43, 24], m: 2, order: "mb", init: 30, money: true },
  { steps: ["split", "share", "pickTot"], axis: "cols", parts: [4, 2], m: 8, order: "bm", init: 3 },
  { steps: ["take", "share", "pickTot"], axis: "rows", T: 14, t: 6, m: 10, order: "bm", init: 7 },
  { steps: ["take", "share", "pickTot"], axis: "rows", T: 100, t: 3, m: 25, order: "bm", init: 94, brk: 10 },
  { steps: ["gather", "pickBr", "pickTot"], axis: "cols", parts: [12, 8], m: 9, order: "mb" }
];
var AS_G = 110, AG = { ok: false };
var AS = { a: "#2F5D8A", aDot: "#3B6FA3", aPale: "#E3ECF6", b: "#E8743B", bInk: "#C2410C", bPale: "#FDE9DB", gDot: "#8E97A6", gInk: "#5B6475", gPale: "#EEF0F4", hatch: "#C3C9D4" };

function as_T(r) { return r.parts ? r.parts[0] + r.parts[1] : r.T; }
function as_kind(r) { return r.steps[0]; }
function as_isJoin(r) { return as_kind(r) === "join" || as_kind(r) === "gather"; }
function as_term(r, x) { return r.order === "bm" ? x + " × " + r.m : r.m + " × " + x; }
function as_calc(r, w) {   /* the parts as the child has made them right now */
  var diff = as_kind(r) === "take" && w.mode === "diff", A, B;
  if (as_isJoin(r)) { A = r.parts[0]; B = r.parts[1]; } else { A = w.k; B = as_T(r) - w.k; }
  var T = A + B;
  return { A: A, B: B, T: T, m: r.m, diff: diff, total: (diff ? A : T) * r.m };
}
function as_strs(r, c) {   /* the written forms, as text (for the working card and the pick options) */
  var m = r.m, inner = c.diff ? c.T + " − " + c.B : c.A + " + " + c.B, o = {};
  o.br = r.order === "bm" ? "(" + inner + ") × " + m : m + " × (" + inner + ")";
  o.brT = o.br + " = " + as_term(r, c.diff ? c.A : c.T) + " = " + c.total;
  o.op = c.diff ? as_term(r, c.T) + " − " + as_term(r, c.B) : as_term(r, c.A) + " + " + as_term(r, c.B);
  o.opT = o.op + " = " + (c.diff ? c.T * m + " − " + c.B * m : c.A * m + " + " + c.B * m) + " = " + c.total;
  return o;
}
function as_final(r) {   /* the card's own answer, from the plan, never from the child's board */
  var k = as_kind(r), A = k === "take" ? r.T - r.t : r.parts[0];
  return as_calc(r, { mode: k === "take" ? "diff" : "sum", k: A });
}
function as_cB(c) { return c.diff ? AS.gInk : AS.bInk; }
function as_toksBr(r, c, o) {   /* o.tot: "no" | "mid" | "full" */
  var ink = C.ink, cA = AS.a, cB = as_cB(c), m = String(r.m), inner = c.diff ? [["(" + c.T, ink], ["−", ink], [c.B + ")", cB]] : [["(" + c.A, cA], ["+", ink], [c.B + ")", cB]], t;
  if (r.order === "bm") t = inner.concat([["×", ink], [m, ink]]);
  else { inner[0] = [inner[0][0], inner[0][1]]; t = [[m, ink], ["×", ink]].concat(inner); }
  if (o.tot !== "no") { t.push(["=", ink]); t.push([as_term(r, c.diff ? c.A : c.T), ink]); t.push(["=", ink]); t.push(o.tot === "full" ? [String(c.total), C.goodDark] : ["?", C.inkSoft]); }
  return t;
}
function as_toksOp(r, c, o) {
  var ink = C.ink, cA = AS.a, cB = as_cB(c), m = r.m, t = c.diff ? [[as_term(r, c.T), ink], ["−", ink], [as_term(r, c.B), cB]] : [[as_term(r, c.A), cA], ["+", ink], [as_term(r, c.B), cB]];
  if (o.tot !== "no") {
    t.push(["=", ink]);
    if (o.tot === "full") { t.push([String(c.diff ? c.T * m : c.A * m), ink]); t.push([c.diff ? "−" : "+", ink]); t.push([String(c.B * m), ink]); t.push(["=", ink]); t.push([String(c.total), C.goodDark]); }
    else t.push(["?", C.inkSoft]);
  }
  return t;
}
function as_line(g, toks, x, y, maxw) {   /* coloured tokens left to right, the type stepping down until the line fits */
  var sizes = [38, 36, 34, 32, 31], sz = 31, i, tw;
  for (i = 0; i < sizes.length; i++) {
    tw = toks.reduce(function (a, t) { return a + measure(t[0], sizes[i]); }, 0) + sizes[i] * 0.3 * (toks.length - 1);
    if (tw <= maxw) { sz = sizes[i]; break; }
  }
  var cx = x; toks.forEach(function (t) { txt(g, t[0], cx, y, { size: "label", fill: t[1] }).setAttribute("font-size", sz); cx += measure(t[0], sz) + sz * 0.3; });
}
function as_tag(g, cx, cy, text, col, pale) {   /* a part label: a rounded tag centred on (cx, cy) */
  var wd = measure(text, T.micro) + 34, h = 50;
  el("rect", { x: cx - wd / 2, y: cy - h / 2, width: wd, height: h, rx: h / 2, fill: pale, stroke: col, "stroke-width": 3 }, g);
  txt(g, text, cx, cy + T.micro * 0.35, { size: "micro", anchor: "middle", fill: col });
  return wd;
}
function as_dots(g, pts, r, col, op) {
  if (!pts.length) return;
  var d = ""; pts.forEach(function (p) { d += "M" + p[0].toFixed(1) + " " + p[1].toFixed(1) + "h0.01"; });
  el("path", { d: d, stroke: col, "stroke-width": r * 2, "stroke-linecap": "round", fill: "none", opacity: op == null ? null : op, "pointer-events": "none" }, g);
}
function as_chev(g, cx, cy, dir, col) {   /* a small arrowhead: dir 0 up, 1 down, 2 left, 3 right */
  var s = 9, p = dir === 0 ? [[-s, 4], [0, -5], [s, 4]] : dir === 1 ? [[-s, -4], [0, 5], [s, -4]] : dir === 2 ? [[4, -s], [-5, 0], [4, s]] : [[-4, -s], [5, 0], [-4, s]];
  el("path", { d: "M" + (cx + p[0][0]) + " " + (cy + p[0][1]) + " L" + (cx + p[1][0]) + " " + (cy + p[1][1]) + " L" + (cx + p[2][0]) + " " + (cy + p[2][1]), fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
}
function as_handle(g, cx, cy, rowsAx, name, strip) {   /* the grab handle: the hit area is drawn LAST so nothing sits on top of it */
  var h = grp(g, { "data-drag": name });
  if (strip) el("rect", { x: strip[0], y: strip[1], width: strip[2], height: strip[3], fill: "transparent" }, h);
  el("circle", { cx: cx, cy: cy, r: 48, fill: "transparent" }, h);
  el("circle", { cx: cx, cy: cy, r: 28, fill: "#fff", stroke: AS.a, "stroke-width": 5, "pointer-events": "none" }, h);
  if (rowsAx) { as_chev(h, cx, cy - 10, 0, AS.a); as_chev(h, cx, cy + 10, 1, AS.a); } else { as_chev(h, cx - 10, cy, 2, AS.a); as_chev(h, cx + 10, cy, 3, AS.a); }
  return h;
}

/* ---- the geometry, worked out from the measured board every frame ---- */
function as_layout(r, w, id, bw, bh) {
  var rowsAx = r.axis === "rows", join = as_isJoin(r), act = id === "split" || id === "take" || id === "join" || id === "gather", sh = id === "share";
  var T = as_T(r), m = r.m, V = r.brk || 0, G = join ? AS_G : 0, LH = 54, zoneH = sh ? 162 : 2 * LH + 8, yF = bh - 40 - zoneH;
  var leftCol = (as_kind(r) === "take" && bw > 1200) ? 250 : 0, rightW = rowsAx ? 250 : 0, hdl = rowsAx ? 70 : 0;
  var ax0 = 56 + leftCol + (leftCol ? 24 : 0) + hdl, ax1 = bw - 56 - rightW;
  var ay0 = 44 + (rowsAx ? 0 : 56), ay1 = yF - 14 - ((!rowsAx && act) ? 56 : 0);
  var Wd = ax1 - ax0, Hd = ay1 - ay0, px, py, bandH = 0, blkW, blkH, bx0, by0, visRows;
  if (rowsAx) {
    visRows = V ? V + 2.8 : T; py = Math.min((Hd - G) / visRows, 62); px = Math.min(py * 1.6, Wd / m); bandH = V ? 2.8 * py : 0;
    blkW = m * px; blkH = visRows * py + G;
  } else {
    var px0 = (Wd - G) / T; py = Math.min(px0 * 1.6, Hd / m, 62); px = Math.min(px0, py * 1.6);
    blkW = T * px + G; blkH = m * py;
  }
  bx0 = ax0 + (Wd - blkW) / 2; by0 = ay0 + (Hd - blkH) / 2;
  var L = { rowsAx: rowsAx, join: join, act: act, sh: sh, T: T, m: m, V: V, G: G, px: px, py: py, bandH: bandH, bx0: bx0, by0: by0, blkW: blkW, blkH: blkH, ax0: ax0, ax1: ax1, ay0: ay0, ay1: ay1, yF: yF, zoneH: zoneH, leftCol: leftCol, LH: LH, bw: bw, bh: bh };
  L.dr = clampN(0.36 * Math.min(px, py), 4.5, 16);
  L.cut = function (k) {   /* the board coordinate of the cut after k groups (no gap) */
    return rowsAx ? (V ? by0 + bandH + (k - (T - V)) * py : by0 + k * py) : bx0 + k * px;
  };
  AG = L; AG.ok = true; return L;
}
function as_kFrom(r, x, y) {   /* the cut position nearest a board point */
  var L = AG, T = L.T, raw, lo = 1, hi = T - 1;
  if (L.rowsAx) raw = L.V ? (T - L.V) + (y - L.by0 - L.bandH) / L.py : (y - L.by0) / L.py; else raw = (x - L.bx0) / L.px;
  if (L.V) lo = T - L.V;
  return clampN(Math.round(raw), lo, hi);
}
function as_setK(r, w, x, y) {
  var k = as_kFrom(r, x, y); if (k !== w.k) { w.k = k; sfx.tick(); }
  w.moved = true; var c = as_calc(r, w);
  say(c.diff ? tr("mKeep", { a: c.A, b: c.B }) : tr("mParts", { a: c.A, b: c.B }));
}
function as_nudge(d) {
  var r = roundOf(), w = S.w; if (S.closed) return;
  var L = AG, lo = L.V ? L.T - L.V : 1, nk = clampN(w.k + d, lo, as_T(r) - 1); if (nk === w.k) return;
  w.k = nk; w.moved = true; sfx.tick(); var c = as_calc(r, w);
  say(c.diff ? tr("mKeep", { a: c.A, b: c.B }) : tr("mParts", { a: c.A, b: c.B }));
}
function as_join() { var w = S.w; w.g = 0; w.joined = true; w.drag = false; sfx.ok(); say(tr("mJoined"), "good"); }
function as_setMode(md) {
  var w = S.w; if (S.closed || w.mode === md) return; w.mode = md; w.moved = true; sfx.fold();
  say(tr(md === "diff" ? "mDiff" : "mSum"));
}
function as_tile(r, c, i) {   /* the term a share tile stands for, and the count behind it */
  var cnt = i === 0 ? (c.diff ? c.T : c.A) : c.B; return { cnt: cnt, term: as_term(r, cnt) };
}

/* ---- the pick options (deterministic: the same on every redraw) ---- */
function as_pick(r, id) {
  var w = S.w, c = as_calc(r, w), m = r.m, A = c.A, B = c.B, pos = id === "pickBr" ? S.i % 3 : (S.i + 1) % 3, ord = [[0, 1, 2], [1, 0, 2], [2, 1, 0]][pos], list, ans;
  if (id === "pickBr") {
    var good = as_strs(r, c).br, one = r.order === "bm" ? A + " × " + m + " + " + B : m + " × " + A + " + " + B, bad = r.order === "bm" ? "(" + A + " + " + (B + 1) + ") × " + m : m + " × (" + A + " + " + (B + 1) + ")";
    list = [{ s: good, f: "ok" }, { s: one, f: "one", n: B * (m - 1) }, { s: bad, f: "sum", a: A, b: B + 1, c: A + B + 1 }];
  } else {
    var tot = c.total, o1 = c.diff ? c.T * m - c.B : c.A * m + c.B, o2 = c.diff ? c.T * m + c.B * m : tot + m;
    if (o1 === tot) o1 = tot + 1; if (o2 === tot || o2 === o1) o2 = tot + 2 * m + 1;
    list = [{ s: String(tot), f: "ok" }, { s: String(o1), f: "one" }, { s: String(o2), f: c.diff ? "sub" : "add" }];
  }
  var out = ord.map(function (i) { return list[i]; });
  return { items: out, opts: out.map(function (x) { return x.s; }), ans: list[0].s };
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { k: r.init || (r.parts ? r.parts[0] : 1), mode: "sum", moved: false, g: as_isJoin(r) ? AS_G : 0, joined: false, sh: [false, false], drag: false, p0: 0, g0: 0 }; },
  task: function (r, id, w) {
    var k = as_kind(r), T = as_T(r);
    if (id === "join") return tr("tJoinR", { p: r.parts[0], q: r.parts[1], m: r.m });
    if (id === "gather") return tr("tJoinC", { p: r.parts[0], q: r.parts[1], m: r.m });
    if (id === "split") return r.money ? tr("tMoney", { m: r.m, p: r.parts[0], q: r.parts[1] }) : tr("tCols", { T: T, m: r.m, p: r.parts[0], q: r.parts[1] });
    if (id === "take") return r.brk ? tr("tTake97", { T: r.T, t: r.t, a: r.T - r.t, m: r.m }) : tr("tTake", { T: r.T, m: r.m, t: r.t });
    if (id === "share") return tr("tShare", { m: r.m });
    if (id === "pickBr") return tr("tPickBr", { e: as_strs(r, as_final(r)).op });
    return tr("tTotal");
  },
  say: function (r, id) {
    return id === "join" ? tr("sJoinR") : id === "gather" ? tr("sJoinC") : id === "split" ? tr("sSplit") : id === "take" ? tr("sTake") : id === "share" ? tr("sShare") : id === "pickBr" ? tr("sPickBr") : tr("sPickTot");
  },
  ready: function (r, id, w) {
    if (id === "split" || id === "take") return !!w.moved;
    if (id === "join" || id === "gather") return !!w.joined;
    if (id === "share") return !!(w.sh[0] || w.sh[1]);
    return true;
  },
  judge: function (r, id, w) {
    var c = as_calc(r, w);
    if (id === "split") return (w.k === r.parts[0] || w.k === r.parts[1]) ? null : { kind: "split" };
    if (id === "take") { if (w.mode !== "diff") return { kind: "mode" }; return w.k === r.T - r.t ? null : { kind: "take", a: c.B }; }
    if (id === "share") {
      var miss = w.sh[0] ? (w.sh[1] ? -1 : 1) : 0; if (miss < 0) return null;
      var tl = as_tile(r, c, miss); return { kind: "share", n: tl.cnt * (r.m - 1), t: tl.cnt };
    }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "split") { w.k = r.parts[0]; w.moved = true; }
    if (id === "take") { w.mode = "diff"; w.k = r.T - r.t; w.moved = true; }
    if (id === "join" || id === "gather") { w.g = 0; w.joined = true; }
    if (id === "share") w.sh = [true, true];
    w.drag = false;
  },
  pick: function (r, id) { var p = as_pick(r, id); return { opts: p.opts, ans: p.ans }; },
  truth: function (r) { return String(as_final(r).total); },
  msg: function (r, id, kind, j) {
    var w = S.w, c = as_calc(r, w);
    if (id === "split") return kind === "right" ? tr("rSplit", { a: c.A, b: c.B }) : kind === "ans" ? tr("ansCut") : tr("missSplit", { a: c.A, b: c.B, c: r.parts[0], d: r.parts[1] });
    if (id === "take") {
      if (kind === "right") return tr("rTake", { a: c.A, b: c.B });
      if (kind === "ans") return tr("ansCut");
      return j && j.kind === "mode" ? tr("missMode") : tr("missTake", { a: c.B, b: r.t });
    }
    if (id === "join" || id === "gather") return kind === "right" ? tr("rJoin") : tr("ansCut");
    if (id === "share") {
      if (kind === "right") return tr("rShare", { m: r.m });
      if (kind === "ans") return tr("ansShare");
      return tr("missShare", { n: j.n, t: j.t });
    }
    var p = as_pick(r, id);
    if (kind === "right") return id === "pickBr" ? tr("rPickBr") : tr("rPickTot", { v: c.total });
    if (kind === "ans") return tr("ansPick");
    var it = S.chosen != null ? p.items[S.chosen] : null;
    if (it && it.f === "one") return id === "pickBr" ? tr("missOne", { n: it.n }) : tr("missOneT");
    if (it && it.f === "sum") return tr("missSum", { a: it.a, b: it.b, c: it.c, T: c.T });
    if (it && it.f === "add") return tr("missAdd");
    if (it && it.f === "sub") return tr("missSub");
    return tr("missAdd");
  },
  hints: function (r, id, w) {
    var diff = as_kind(r) === "take";
    if (id === "split" || id === "take") return [tr(r.axis === "rows" ? "hRows" : "hCols"), tr("hEach"), tr(diff ? "hSub" : "hAdd")];
    if (id === "join" || id === "gather") return [tr("hJoin1"), tr("hJoin2"), tr("hJoin3")];
    if (id === "share") return [tr("hSh1"), tr("hSh2"), tr("hSh3")];
    if (id === "pickBr") return [tr("hBr1"), tr("hBr2"), tr("hBr3")];
    return [tr("hTo1"), tr(diff ? "hToS" : "hToA"), tr("hTo3")];
  },
  working: function (r) { var f = as_final(r), s = as_strs(r, f); return [s.brT, s.opT, tr("wEq"), tr("wRule")]; },
  snap: function (r, w, id) {
    var c = as_calc(r, w), s = as_strs(r, c), rows = r.axis === "rows" ? c.T : r.m, cols = r.axis === "rows" ? r.m : c.T;
    return { rows: rows, columns: cols, dividerPosition: as_isJoin(r) ? (w.joined ? c.A : null) : w.k, terms: [as_term(r, c.A), as_term(r, c.B)], bracketForm: s.br, mode: w.mode };
  },
  solve: function (r, id, w) {
    if (id === "split" || id === "take" || id === "join" || id === "gather" || id === "share") this.reveal(r, id, w);
  },
  wrong: function (r, id, w) {
    if (id === "split") { w.k = r.parts[0] === 1 ? 2 : (r.parts[0] + 1 === r.parts[1] ? r.parts[0] + 2 : r.parts[0] + 1); w.moved = true; }
    if (id === "take") { w.mode = "diff"; w.k = r.T - r.t - 1; w.moved = true; }
    if (id === "share") { w.sh = [true, false]; }
  },
  introArt: function (g, x, y, w, h) {
    var i, j, n = 0, pts = [], pts2 = []; for (i = 0; i < 5; i++) for (j = 0; j < 5; j++) (i < 3 ? pts : pts2).push([x + w / 2 - 100 + j * 50, y + h / 2 - 100 + i * 50]);
    as_dots(g, pts, 14, AS.aDot); as_dots(g, pts2, 14, AS.b);
  },
  pointer: function (kind, x, y, name, moved) {
    var r = roundOf(), w = S.w, id = stepId(), L = AG; if (!L.ok) return;
    if (id === "split" || id === "take") {
      if (kind === "down" && name === "div") { w.drag = true; as_setK(r, w, x, y); }
      else if (kind === "move" && w.drag) as_setK(r, w, x, y);
      else if (kind === "up" || kind === "cancel") {
        if (kind === "up" && !w.drag && name === "" && !moved && x >= L.ax0 - 90 && x <= L.ax1 + 60 && y >= L.ay0 - 20 && y <= L.ay1 + 20) as_setK(r, w, x, y);
        w.drag = false;
      }
    } else if (id === "join" || id === "gather") {
      var pos = L.rowsAx ? y : x;
      if (kind === "down" && name === "join" && !w.joined) { w.drag = true; w.p0 = pos; w.g0 = w.g; }
      else if (kind === "move" && w.drag && !w.joined) { w.g = clampN(w.g0 + (pos - w.p0), 0, AS_G); if (w.g <= 16) as_join(); }
      else if (kind === "up" || kind === "cancel") w.drag = false;
    }
  },
  draw: function (g, bw, bh, sd) {
    var r = roundOf(), w = S.w, id = stepId(), c = as_calc(r, w), L = as_layout(r, w, id, bw, bh), i, j;
    var rowsAx = L.rowsAx, TT = L.T, m = L.m, V = L.V, join = L.join, px = L.px, py = L.py, A = c.A, B = c.B, gp = join ? w.g : 0;
    var hatch = el("pattern", { id: "as_hatch", patternUnits: "userSpaceOnUse", width: 16, height: 16, patternTransform: "rotate(45)" }, sd);
    el("line", { x1: 0, y1: 0, x2: 0, y2: 16, stroke: AS.hatch, "stroke-width": 5 }, hatch);
    var bx1 = L.bx0 + (rowsAx ? m * px : L.blkW), by1 = L.by0 + L.blkH;
    var cA = AS.a, cB = c.diff ? AS.gInk : AS.bInk, dB = c.diff ? AS.gDot : AS.b;
    /* the regions behind the dots */
    var aEnd = join ? (rowsAx ? L.by0 + A * py : L.bx0 + A * px) : L.cut(A), bStart = join ? aEnd + gp : aEnd;
    if (rowsAx) {
      var xs = L.bx0 - 8, ww = m * px + 16;
      el("rect", { x: xs, y: L.by0 - 8, width: ww, height: aEnd - L.by0 + 8, rx: 10, fill: AS.aPale }, g);
      el("rect", { x: xs, y: bStart, width: ww, height: (L.by0 + (V ? L.bandH + V * py : TT * py) + (join ? gp : 0)) - bStart + 8, rx: 10, fill: c.diff ? AS.gPale : AS.bPale }, g);
      if (c.diff) el("rect", { x: xs, y: bStart, width: ww, height: (L.by0 + (V ? L.bandH + V * py : TT * py)) - bStart + 8, rx: 10, fill: "url(#as_hatch)", opacity: 0.8 }, g);
    } else {
      var ys = L.by0 - 8, hh = m * py + 16, xB1 = L.bx0 + TT * px + (join ? gp : 0);
      el("rect", { x: L.bx0 - 8, y: ys, width: aEnd - L.bx0 + 8, height: hh, rx: 10, fill: AS.aPale }, g);
      el("rect", { x: bStart, y: ys, width: xB1 - bStart + 8, height: hh, rx: 10, fill: c.diff ? AS.gPale : AS.bPale }, g);
      if (c.diff) el("rect", { x: bStart, y: ys, width: xB1 - bStart + 8, height: hh, rx: 10, fill: "url(#as_hatch)", opacity: 0.8 }, g);
    }
    /* the dots (a broken block draws only the last V rows in full) */
    var pa = [], pb = [];
    for (i = 0; i < TT; i++) {
      if (V && i < TT - V) continue;
      for (j = 0; j < m; j++) {
        var x, y;
        if (rowsAx) { x = L.bx0 + (j + 0.5) * px; y = L.by0 + (V ? L.bandH + (i - (TT - V) + 0.5) * py : (i + 0.5) * py) + (join && i >= A ? gp : 0); }
        else { x = L.bx0 + (i + 0.5) * px + (join && i >= A ? gp : 0); y = L.by0 + (j + 0.5) * py; }
        (i < A ? pa : pb).push([x, y]);
      }
    }
    as_dots(g, pa, L.dr, AS.aDot); as_dots(g, pb, L.dr, dB, c.diff ? 0.75 : null);
    if (V) {   /* the folded top of the 100-row block */
      var bH = L.bandH - 8;
      el("rect", { x: L.bx0, y: L.by0, width: m * px, height: bH, rx: 10, fill: "#fff", stroke: AS.aDot, "stroke-width": 3, "stroke-dasharray": "10 8" }, g);
      txt(g, tr("bBand", { n: TT - V }), L.bx0 + m * px / 2, L.by0 + bH / 2 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: AS.a });
    }
    /* the written forms under the block */
    var stepper_ = L.act && !join && (id === "split" || id === "take"), push_ = L.act && join, xL = 56, xT = 206, maxw = bw - xT - 56 - ((stepper_ || push_) ? 354 : 0), yF = L.yF, closed = S.closed && lastStep();
    var brTot = closed || id === "pickTot" ? (closed ? "full" : "mid") : "no", opTot = closed ? "full" : (id === "pickTot" ? "mid" : "no");
    if (id === "pickTot" && !closed) opTot = "mid";
    var brToks, opToks;
    if (id === "join" || id === "gather") {
      brToks = w.joined ? as_toksBr(r, c, { tot: "no" }) : [["?", C.inkSoft]];
      opToks = as_toksOp(r, c, { tot: "no" });
    } else if (id === "split" || id === "take") {
      brToks = as_toksBr(r, c, { tot: "no" }); opToks = [["?", C.inkSoft], [c.diff ? "−" : "+", C.inkSoft], ["?", C.inkSoft]];
    } else if (id === "share") { brToks = as_toksBr(r, c, { tot: "no" }); opToks = null; }
    else if (id === "pickBr") { brToks = [["?", C.inkSoft]]; opToks = as_toksOp(r, c, { tot: "no" }); }
    else { brToks = as_toksBr(r, c, { tot: closed ? "full" : "mid" }); opToks = as_toksOp(r, c, { tot: closed ? "full" : "mid" }); }
    txt(g, tr("bBr"), xL, yF + 38, { size: "micro", weight: REG, fill: C.inkSoft });
    as_line(g, brToks, xT, yF + 38, maxw);
    if (opToks) { txt(g, tr("bOp"), xL, yF + 38 + L.LH, { size: "micro", weight: REG, fill: C.inkSoft }); as_line(g, opToks, xT, yF + 38 + L.LH, maxw); }
    if (id === "share") {   /* the opened form is built from two tiles; each part must be tapped to receive the multiplier */
      var ty = yF + 58, tw = 230, t0 = as_tile(r, c, 0), t1 = as_tile(r, c, 1);
      txt(g, tr("bOp"), xL, ty + 62, { size: "micro", weight: REG, fill: C.inkSoft });
      [t0, t1].forEach(function (tl, q) {
        var on = w.sh[q], tx = xT + q * (tw + 60);
        bbtn(g, "tile" + q, "multiply", tx, ty, tw, 104, on ? tl.term : String(tl.cnt), (function (qq, tt) { return function () { w.sh[qq] = !w.sh[qq]; sfx.pop(); say(w.sh[qq] ? tr("mApplied", { m: r.m, t: tt.cnt }) : tr("mUndone", { t: tt.cnt })); }; })(q, tl),
          { kind: on ? "good" : "ghost", size: "prompt", sizes: ["prompt", "label", "micro"], disabled: S.closed, dim: false });
      });
      txt(g, c.diff ? "−" : "+", xT + tw + 30, ty + 70, { size: "prompt", anchor: "middle", fill: C.ink });
    }
    /* part tags: the times term of each part */
    var tA, tB, plain = id === "share";
    if (plain) { tA = String(A); tB = c.diff ? "− " + B : String(B); } else { tA = as_term(r, A); tB = (c.diff ? "− " : "") + as_term(r, B); }
    var cxA, cyA, cxB, cyB, aLo, aHi, bLo, bHi;
    if (rowsAx) {
      aLo = L.by0; aHi = aEnd; bLo = bStart; bHi = L.by0 + (V ? L.bandH + V * py : TT * py) + (join ? gp : 0);
      var tx0 = bx1 + 24, wA = measure(tA, T.micro) + 34, wB = measure(tB, T.micro) + 34;
      as_tag(g, tx0 + wA / 2, clampN((aLo + aHi) / 2, L.ay0 + 25, L.ay1 - 25), tA, cA, AS.aPale);
      as_tag(g, tx0 + wB / 2, clampN((bLo + bHi) / 2, L.ay0 + 25, L.ay1 - 25), tB, cB, c.diff ? AS.gPale : AS.bPale);
    } else {
      aLo = L.bx0; aHi = aEnd; bLo = bStart; bHi = L.bx0 + TT * px + (join ? gp : 0);
      var wA2 = measure(tA, T.micro) + 34, wB2 = measure(tB, T.micro) + 34, ty0 = L.ay0 - 30;
      as_tag(g, clampN((aLo + aHi) / 2, 40 + wA2 / 2, bw - 40 - wA2 / 2), ty0, tA, cA, AS.aPale);
      as_tag(g, clampN((bLo + bHi) / 2, 40 + wB2 / 2, bw - 40 - wB2 / 2), ty0, tB, cB, c.diff ? AS.gPale : AS.bPale);
    }
    /* the divider (split / take) or the dashed seam (joined) and the grab handles, drawn last */
    if (id === "split" || id === "take") {
      var ck = L.cut(w.k);
      if (rowsAx) {
        el("line", { x1: L.bx0 - 16, y1: ck, x2: bx1 + 16, y2: ck, stroke: C.ink, "stroke-width": 6, "stroke-linecap": "round", "pointer-events": "none" }, g);
        AG.hx = L.bx0 - 44; AG.hy = ck;
        as_handle(g, AG.hx, AG.hy, true, "div", [L.bx0 - 96, ck - 52, m * px + 150, 104]);
      } else {
        el("line", { x1: ck, y1: L.by0 - 16, x2: ck, y2: by1 + 16, stroke: C.ink, "stroke-width": 6, "stroke-linecap": "round", "pointer-events": "none" }, g);
        AG.hx = ck; AG.hy = by1 + 44;
        as_handle(g, AG.hx, AG.hy, false, "div", [ck - 52, L.by0 - 20, 104, L.blkH + 120]);
      }
    } else if (join && w.joined) {
      if (rowsAx) gline(g, [L.bx0 - 12, aEnd], [bx1 + 12, aEnd], C.ink, 4, "10 9"); else gline(g, [aEnd, L.by0 - 12], [aEnd, by1 + 12], C.ink, 4, "10 9");
    } else if (join) {
      if (rowsAx) { AG.hx = L.bx0 - 44; AG.hy = bStart + Math.min(60, B * py / 2); as_handle(g, AG.hx, AG.hy, true, "join", [L.bx0 - 96, bStart, m * px + 150, B * py + 8]); }
      else { AG.hx = bStart + Math.min(60, B * px / 2); AG.hy = by1 + 44; as_handle(g, AG.hx, AG.hy, false, "join", [bStart, L.by0 - 8, B * px + 8, L.blkH + 116]); }
    }
    /* controls: the nudge stepper or the push button, and the mode switch */
    var bxC = bw - 56 - 330, byC = bh - 40 - 104;
    if (stepper_) {
      var rd = String(w.k);
      stepper(g, "nudge", bxC, byC, 330, 104, rd, function () { as_nudge(-1); }, function () { as_nudge(1); }, { off: S.closed });
    } else if (push_) {
      bbtn(g, "push", "push", bxC, byC, 330, 104, tr("bPush"), function () { if (w.joined) return; w.g = Math.max(0, w.g - 40); if (w.g <= 16) as_join(); else { sfx.tick(); say(tr("mPush")); } }, { kind: "ghost", size: "prompt", disabled: S.closed || w.joined });
    }
    if (L.leftCol && L.act) {
      var my = L.ay0 + Math.max(0, (L.ay1 - L.ay0 - 220) / 2);
      bbtn(g, "mSum", "join mode", 56, my, 250, 104, tr("bSum"), function () { as_setMode("sum"); }, { kind: "ghost", size: "prompt", selected: w.mode === "sum", disabled: S.closed, dim: false });
      bbtn(g, "mDiff", "take away mode", 56, my + 116, 250, 104, tr("bDiff"), function () { as_setMode("diff"); }, { kind: "ghost", size: "prompt", selected: w.mode === "diff", disabled: S.closed, dim: false });
    }
  },
  geo: function () {
    var L = AG, r = roundOf(), w = S.w, o = { rowsAx: L.rowsAx, px: L.px, py: L.py, bx0: L.bx0, by0: L.by0, k: w.k, g: w.g, joined: w.joined, handle: [L.hx, L.hy], T: L.T, mode: w.mode, tiles: [] };
    o.cuts = {}; if (L.cut) for (var k = 1; k < L.T; k++) o.cuts[k] = L.cut(k);
    o.blkW = L.blkW; o.blkH = L.blkH; o.G = L.G;
    return o;
  },
  pillKeys: {
    sJoinR: 0, sJoinC: 0, sSplit: 0, sTake: 0, sShare: 0, sPickBr: 0, sPickTot: 0,
    mParts: { a: 100, b: 100 }, mKeep: { a: 100, b: 100 }, mJoined: 0, mSum: 0, mDiff: 0, mPush: 0, mApplied: { m: 25, t: 100 }, mUndone: { t: 100 },
    rSplit: { a: 43, b: 24 }, rTake: { a: 97, b: 3 }, rJoin: 0, rShare: { m: 25 }, rPickBr: 0, rPickTot: { v: 2425 },
    missSplit: { a: 33, b: 34, c: 43, d: 24 }, missTake: { a: 10, b: 3 }, missMode: 0, missShare: { n: 2400, t: 100 }, missOne: { n: 72 }, missSum: { a: 100, b: 100, c: 200, T: 199 },
    missAdd: 0, missSub: 0, missOneT: 0, ansCut: 0, ansShare: 0, ansPick: 0,
    hRows: 0, hCols: 0, hJoin1: 0, hJoin2: 0, hJoin3: 0, hEach: 0, hAdd: 0, hSub: 0, hSh1: 0, hSh2: 0, hSh3: 0, hBr1: 0, hBr2: 0, hBr3: 0, hTo1: 0, hToA: 0, hToS: 0, hTo3: 0
  }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "array_sharer" });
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
