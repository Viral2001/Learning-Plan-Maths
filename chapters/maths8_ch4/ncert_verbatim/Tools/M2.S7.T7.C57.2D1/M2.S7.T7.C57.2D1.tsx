// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch4_viral_newtools/class8_ch4_square_in_a_square.html ("Square in a Square", M2.S7.T7.C57.2D1; the HTML's own id was class8_ch4_square_in_a_square).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S7.T7.C57.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Square in a Square board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Square in a Square"></svg>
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
/* Square in a Square · M2.S7.T7.C57.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 4 Quadrilaterals.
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
var TOOL_ID = "M2.S7.T7.C57.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch4:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Square in a Square
// KEY: square_in_a_square
// PICS: hero_squaresq

/* NCERT Ganita Prakash Grade 8 ch 4 (Quadrilaterals): a square case of side 8 cm, one point on each side, all the same distance d from their corner and all
   measured the same way round (A->B, B->C, C->D, D->A). Joining P, Q, R, S always gives a square: the four corner triangles are equal right triangles.
   Learning object: slide d (or drag a point alone) and watch the inner figure; the read-outs (sides, angles, area) are computed from the points, never typed. */
Object.assign(STR, {
  title: ["Square in a Square", "वर्ग के अंदर वर्ग", "ચોરસની અંદર ચોરસ"],
  blurb: ["Mark the same distance from each corner. Join the points.", "हर कोने से एक-सी दूरी पर बिंदु लगाओ। उन्हें जोड़ो।", "દરેક ખૂણાથી સરખા અંતરે બિંદુ મૂકો. તેમને જોડો."],
  finishTitle: ["Equal triangles make the inner square", "बराबर त्रिभुज अंदर का वर्ग बनाते हैं", "સરખા ત્રિકોણ અંદરનો ચોરસ બનાવે છે"],
  /* task cards */
  tGuess: ["Four points are the same distance from their corners. Join them. What shape will it be?", "चारों बिंदु अपने कोनों से एक-सी दूरी पर हैं। उन्हें जोड़ो। कौन-सी आकृति बनेगी?", "ચારેય બિંદુ પોતાના ખૂણાથી સરખા અંતરે છે. તેમને જોડો. કઈ આકૃતિ બનશે?"],
  tSnap: ["Press Midpoints to put each point halfway along its side.", "हर बिंदु को भुजा के बीच में रखने के लिए मध्य बिंदु दबाओ।", "દરેક બિંદુને બાજુની વચ્ચે મૂકવા મધ્યબિંદુ દબાવો."],
  tName: ["Each side is {s} and each angle is 90°. Name the inner figure.", "हर भुजा {s} और हर कोण 90° है। अंदर की आकृति का नाम बताओ।", "દરેક બાજુ {s} અને દરેક ખૂણો 90° છે. અંદરની આકૃતિનું નામ આપો."],
  tSet: ["Set the distance to {d} cm with the slider.", "स्लाइडर से दूरी {d} सेमी करो।", "સ્લાઇડરથી અંતર {d} સેમી કરો."],
  tSide: ["At {d} cm, how long is each side of the inner square?", "{d} सेमी पर अंदर के वर्ग की हर भुजा कितनी लंबी है?", "{d} સેમી પર અંદરના ચોરસની દરેક બાજુ કેટલી લાંબી છે?"],
  tArea: ["What is the area of the inner square at {d} cm?", "{d} सेमी पर अंदर के वर्ग का क्षेत्रफल क्या है?", "{d} સેમી પર અંદરના ચોરસનું ક્ષેત્રફળ કેટલું છે?"],
  tFind: ["Slide the points until the area reads exactly {a}.", "बिंदु तब तक खिसकाओ जब तक क्षेत्रफल ठीक {a} न हो।", "ક્ષેત્રફળ બરાબર {a} થાય ત્યાં સુધી બિંદુ ખસેડો."],
  tMore: ["Move the points away from the midpoints. What happens to the area?", "बिंदुओं को मध्य बिंदु से दूर ले जाओ। क्षेत्रफल का क्या होता है?", "બિંદુઓને મધ્યબિંદુથી દૂર લઈ જાઓ. ક્ષેત્રફળનું શું થાય છે?"],
  tSame: ["Find another distance that gives the same inner square as {d} cm.", "{d} सेमी जैसा ही अंदर का वर्ग देने वाली दूसरी दूरी ढूँढो।", "{d} સેમી જેવો જ અંદરનો ચોરસ આપતું બીજું અંતર શોધો."],
  tTilt: ["Compare it with the dotted {d} cm square. What is different?", "इसे बिंदुओं वाले {d} सेमी के वर्ग से मिलाओ। क्या अलग है?", "તેને ટપકાંવાળા {d} સેમીના ચોરસ સાથે સરખાવો. શું અલગ છે?"],
  tAcute: ["At the midpoints, what are the two acute angles of a corner triangle?", "मध्य बिंदुओं पर कोने के त्रिभुज के दो न्यून कोण क्या हैं?", "મધ્યબિંદુઓ પર ખૂણાના ત્રિકોણના બે લઘુકોણ કયા છે?"],
  tInner: ["At {d} cm the acute angles are {a}° and {b}°. What is each inner angle?", "{d} सेमी पर न्यून कोण {a}° और {b}° हैं। अंदर का हर कोण कितना है?", "{d} સેમી પર લઘુકોણ {a}° અને {b}° છે. અંદરનો દરેક ખૂણો કેટલો છે?"],
  tDrag: ["Drag one point along its side, away from the others.", "एक बिंदु को उसकी भुजा पर बाकी बिंदुओं से दूर खिसकाओ।", "એક બિંદુને તેની બાજુ પર બાકીનાથી દૂર ખસેડો."],
  tStill: ["Is the inner figure still a square?", "क्या अंदर की आकृति अब भी वर्ग है?", "શું અંદરની આકૃતિ હજી ચોરસ છે?"],
  tWhy: ["Look at the four corner triangles. What is true now?", "कोने के चारों त्रिभुज देखो। अब क्या सही है?", "ખૂણાના ચારેય ત્રિકોણ જુઓ. હવે શું સાચું છે?"],
  /* options */
  oSquare: ["Square", "वर्ग", "ચોરસ"], oKite: ["Kite", "पतंग", "પતંગ"], oTrap: ["Trapezium", "समलंब चतुर्भुज", "સમલંબ ચતુષ્કોણ"],
  oRhoNot: ["Rhombus, not square", "समचतुर्भुज, वर्ग नहीं", "સમચતુષ્કોણ, ચોરસ નહીં"], oRectNot: ["Rectangle, not square", "आयत, वर्ग नहीं", "લંબચોરસ, ચોરસ નહીં"],
  oBigger: ["It gets bigger", "यह बढ़ता है", "તે વધે છે"], oSmaller: ["It gets smaller", "यह घटता है", "તે ઘટે છે"], oStays: ["It stays the same", "यह वही रहता है", "તે એટલું જ રહે છે"],
  oTilt: ["Tilted the other way", "दूसरी ओर झुका है", "બીજી તરફ નમેલો છે"], oSmallSq: ["A smaller square", "छोटा वर्ग", "નાનો ચોરસ"], oBigSq: ["A bigger square", "बड़ा वर्ग", "મોટો ચોરસ"],
  oYes: ["Yes, still a square", "हाँ, अब भी वर्ग", "હા, હજી ચોરસ"], oNoUn: ["No, sides unequal", "नहीं, भुजाएँ असमान", "ના, બાજુઓ અસમાન"], oNoRect: ["No, a rectangle", "नहीं, आयत है", "ના, લંબચોરસ છે"],
  oAllEq: ["All equal", "सब बराबर", "બધા સરખા"], oNotEq: ["Not all equal", "सब बराबर नहीं", "બધા સરખા નથી"], oNoRight: ["No right angle", "समकोण नहीं", "કાટખૂણો નથી"],
  and: ["and", "और", "અને"],
  /* panel words */
  lDist: ["Distance from each corner", "हर कोने से दूरी", "દરેક ખૂણાથી અંતર"], mid: ["Midpoints", "मध्य बिंदु", "મધ્યબિંદુ"],
  area: ["Area", "क्षेत्रफल", "ક્ષેત્રફળ"], lTri: ["Corner triangle", "कोने का त्रिभुज", "ખૂણાનો ત્રિકોણ"],
  legs: ["Legs {a} and {b} cm", "भुजाएँ {a} और {b} सेमी", "બાજુઓ {a} અને {b} સેમી"], angs: ["Angles {a}° and {b}°", "कोण {a}° और {b}°", "ખૂણા {a}° અને {b}°"],
  triDiff: ["Not all equal", "सब बराबर नहीं", "બધા સરખા નથી"], lMade: ["Distances tried: {n}", "आज़माई दूरियाँ: {n}", "અજમાવેલાં અંતર: {n}"],
  lGhost: ["Dotted: the {d} cm square", "बिंदुओं वाला: {d} सेमी का वर्ग", "ટપકાંવાળો: {d} સેમીનો ચોરસ"], lStripT: ["The 4 corner triangles", "कोने के 4 त्रिभुज", "ખૂણાના 4 ત્રિકોણ"],
  /* stage prompts */
  sayGuess: ["Think first. Then pick an answer.", "पहले सोचो। फिर उत्तर चुनो।", "પહેલાં વિચારો. પછી જવાબ પસંદ કરો."],
  saySnap: ["Press Midpoints, then Check.", "मध्य बिंदु दबाओ, फिर जाँचो।", "મધ્યબિંદુ દબાવો, પછી તપાસો."],
  saySet: ["Slide to {d} cm, then press Check.", "{d} सेमी तक खिसकाओ, फिर जाँचो।", "{d} સેમી સુધી ખસેડો, પછી તપાસો."],
  sayFind: ["Slide until the area is {a}.", "क्षेत्रफल {a} होने तक खिसकाओ।", "ક્ષેત્રફળ {a} થાય ત્યાં સુધી ખસેડો."],
  saySame: ["Find a different distance. Same square.", "अलग दूरी ढूँढो। वही वर्ग।", "અલગ અંતર શોધો. એ જ ચોરસ."],
  sayDrag: ["Drag one point off its place.", "एक बिंदु को उसकी जगह से हटाओ।", "એક બિંદુને તેની જગ્યાએથી હટાવો."],
  sayPick: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  /* live pills */
  mDist: ["{d} cm from each corner. Area {a}.", "हर कोने से {d} सेमी। क्षेत्रफल {a}।", "દરેક ખૂણાથી {d} સેમી. ક્ષેત્રફળ {a}."],
  mUn: ["Sides differ now. Not a square.", "भुजाएँ अब असमान हैं। वर्ग नहीं।", "બાજુઓ હવે અસમાન છે. ચોરસ નથી."],
  /* results */
  rPick: ["Right! That is the idea.", "सही! यही विचार है।", "સાચું! આ જ વિચાર છે."], missPick: ["Look at the board again.", "बोर्ड को फिर देखो।", "બોર્ડ ફરી જુઓ."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  rSnap: ["Midpoints! Each side is {s} cm.", "मध्य बिंदु! हर भुजा {s} सेमी है।", "મધ્યબિંદુ! દરેક બાજુ {s} સેમી છે."],
  rSet: ["Set to {d} cm. Now read the figure.", "{d} सेमी हो गया। अब आकृति पढ़ो।", "{d} સેમી થયું. હવે આકૃતિ વાંચો."],
  missSet: ["That is {d} cm. Need {t} cm.", "यह {d} सेमी है। {t} सेमी चाहिए।", "આ {d} સેમી છે. {t} સેમી જોઈએ."],
  missUneven: ["Move all four points the same way.", "चारों बिंदु एक-से खिसकाओ।", "ચારેય બિંદુ સરખા ખસેડો."],
  ansSet: ["The points now sit at {t} cm.", "बिंदु अब {t} सेमी पर हैं।", "બિંદુ હવે {t} સેમી પર છે."],
  rFind: ["Area {a}. That is the midpoints!", "क्षेत्रफल {a}। यही मध्य बिंदु हैं!", "ક્ષેત્રફળ {a}. આ જ મધ્યબિંદુ છે!"],
  missFind: ["The area is {a}. Need {t}.", "क्षेत्रफल {a} है। {t} चाहिए।", "ક્ષેત્રફળ {a} છે. {t} જોઈએ."],
  ansFind: ["The area is {t} at the midpoints.", "मध्य बिंदुओं पर क्षेत्रफल {t} है।", "મધ્યબિંદુએ ક્ષેત્રફળ {t} છે."],
  rSame: ["Yes! The area is {a} again.", "हाँ! क्षेत्रफल फिर {a} है।", "હા! ક્ષેત્રફળ ફરી {a} છે."],
  missSame: ["The area is {a}. Need {t}.", "क्षेत्रफल {a} है। {t} चाहिए।", "ક્ષેત્રફળ {a} છે. {t} જોઈએ."],
  missSame2: ["That is the same {d} cm. Find another.", "यह वही {d} सेमी है। दूसरा ढूँढो।", "આ એ જ {d} સેમી છે. બીજું શોધો."],
  ansSame: ["{t} cm gives the same square.", "{t} सेमी से वही वर्ग बनता है।", "{t} સેમીથી એ જ ચોરસ બને છે."],
  rDrag: ["One point moved. Not a square now!", "एक बिंदु हटा। अब वर्ग नहीं!", "એક બિંદુ ખસ્યું. હવે ચોરસ નથી!"],
  missDrag: ["Drag a point further away.", "बिंदु को और दूर खिसकाओ।", "બિંદુને વધુ દૂર ખસેડો."],
  ansDrag: ["Here one point is moved away.", "यहाँ एक बिंदु हटाया गया है।", "અહીં એક બિંદુ હટાવ્યું છે."],
  /* hints: orienting -> strategic -> specific */
  hL1: ["How far is each point from its corner?", "हर बिंदु अपने कोने से कितना दूर है?", "દરેક બિંદુ પોતાના ખૂણાથી કેટલું દૂર છે?"],
  hL2: ["Are the four corner triangles equal?", "क्या कोने के चारों त्रिभुज बराबर हैं?", "શું ખૂણાના ચારેય ત્રિકોણ સરખા છે?"],
  hL3: ["Acute angles add to 90°: 180° − 90° = 90°.", "न्यून कोणों का योग 90°: 180° − 90° = 90°।", "લઘુકોણનો સરવાળો 90°: 180° − 90° = 90°."],
  hPk: ["Read the numbers on the board again.", "बोर्ड की संख्याएँ फिर पढ़ो।", "બોર્ડ પરની સંખ્યાઓ ફરી વાંચો."],
  hSnap: ["Press Midpoints, then Check.", "मध्य बिंदु दबाओ, फिर जाँचो।", "મધ્યબિંદુ દબાવો, પછી તપાસો."],
  hSet: ["Use + and − until it shows {d} cm.", "+ और − से {d} सेमी तक लाओ।", "+ અને − થી {d} સેમી સુધી લાવો."],
  hArea: ["Watch the Area box as you slide.", "खिसकाते समय क्षेत्रफल का खाना देखो।", "ખસેડતી વખતે ક્ષેત્રફળનું ખાનું જુઓ."],
  hSame: ["Swap the two parts the side is split into.", "भुजा के दोनों टुकड़ों की अदला-बदली करो।", "બાજુના બંને ટુકડાની અદલાબદલી કરો."],
  hDrag: ["Drag one dot far along its side.", "एक बिंदु को उसकी भुजा पर दूर खिसकाओ।", "એક બિંદુને તેની બાજુ પર દૂર ખસેડો."],
  /* working card */
  wTri: ["Each corner triangle has legs {a} cm and {b} cm.", "कोने के हर त्रिभुज की भुजाएँ {a} सेमी और {b} सेमी हैं।", "ખૂણાના દરેક ત્રિકોણની બાજુઓ {a} સેમી અને {b} સેમી છે."],
  wEq: ["All four triangles are equal, so the inner figure has four equal sides.", "चारों त्रिभुज बराबर हैं, इसलिए अंदर की आकृति की चारों भुजाएँ बराबर हैं।", "ચારેય ત્રિકોણ સરખા છે, તેથી અંદરની આકૃતિની ચારેય બાજુ સરખી છે."],
  wAng: ["The acute angles add to 90°, so each inner angle is 180° − 90° = 90°.", "न्यून कोणों का योग 90° है, इसलिए अंदर का हर कोण 180° − 90° = 90° है।", "લઘુકોણનો સરવાળો 90° છે, તેથી અંદરનો દરેક ખૂણો 180° − 90° = 90° છે."]
});

var SIDE = 8, LO = 0.5, HI = 7.5, STEP = 0.5, EPS = 1e-6;
var RR = [
  { steps: ["pickGuess", "snap", "pickName"], init: 2, wd: 4, acts: { snap: { k: "set", d: 4 } } },
  { steps: ["set", "pickSide", "pickArea"], init: 4, wd: 2, acts: { set: { k: "set", d: 2 } } },
  { steps: ["find", "pickMore"], init: 1, wd: 4, acts: { find: { k: "area", d: 4 } } },
  { steps: ["same", "pickTilt"], init: 2, wd: 2, ghost: 2, acts: { same: { k: "same", d: 2 } } },
  { steps: ["pickAcute", "set", "pickInner"], init: 4, wd: 2, acts: { set: { k: "set", d: 2 } } },
  { steps: ["drag", "pickStill", "pickWhy"], init: 4, wd: 4, acts: { drag: { k: "drag" } } }
];
var MADE = [], G = { x0: 0, y0: 0, k: 1, s: 0, tx1: 0, tx2: 0, ty: 0 };

/* ---- the model (cm): A(0,0) B(8,0) C(8,8) D(0,8); P on AB, Q on BC, R on CD, S on DA, each t[i] from its own corner going the same way round ---- */
function pts4(t) { return [[t[0], 0], [SIDE, t[1]], [SIDE - t[2], SIDE], [0, SIDE - t[3]]]; }
function areaOf(p) { var a = 0, i; for (i = 0; i < 4; i++) { var q = p[(i + 1) % 4]; a += p[i][0] * q[1] - q[0] * p[i][1]; } return Math.abs(a) / 2; }
function angAtV(p, i) { var v = p[i], u1 = subP(p[(i + 3) % 4], v), u2 = subP(p[(i + 1) % 4], v); return Math.acos(clampN(dotP(u1, u2) / (Math.hypot(u1[0], u1[1]) * Math.hypot(u2[0], u2[1])), -1, 1)) / D2R; }
function sideOf(p, i) { return dist(p[i], p[(i + 1) % 4]); }
function allEq(t) { return Math.max.apply(null, t) - Math.min.apply(null, t) < EPS; }
function areaEq(d) { return d * d + (SIDE - d) * (SIDE - d); }          /* the inner area when all four points are d from their corner */
function sideEq(d) { return Math.sqrt(areaEq(d)); }
function acuteLo(d) { return Math.atan2(Math.min(d, SIDE - d), Math.max(d, SIDE - d)) / D2R; }   /* the smaller acute angle of the corner triangle, degrees */
function areaS(n) { return fmt(n, 1) + " " + tr("cm") + "²"; }
function dOf(w) { return allEq(w.t) ? w.t[0] : null; }
function noteMade(d) { if (MADE.indexOf(d) < 0) MADE.push(d); }
function setAll(w, d, quiet) {
  d = clampN(Math.round(d / STEP) * STEP, LO, HI);
  if (allEq(w.t) && w.t[0] === d) return;
  w.t = [d, d, d, d]; w.moved = true; noteMade(d); if (!quiet) { sfx.tick(); say(tr("mDist", { d: fmt(d), a: areaS(areaEq(d)) }), "info"); }
}
function setPt(w, i, t) {
  t = clampN(Math.round(t / STEP) * STEP, LO, HI); if (w.t[i] === t) return;
  w.t[i] = t; w.moved = true; sfx.tick();
  if (!allEq(w.t)) say(tr("mUn"), "info"); else { noteMade(t); say(tr("mDist", { d: fmt(t), a: areaS(areaEq(t)) }), "info"); }
}
function pickOf(r, id) {   /* {q, opts, ans (index)}: every number is computed */
  var d2 = 2, s4 = sideEq(4), s2 = sideEq(d2), lo = acuteLo(d2);
  function pair(a) { return fmt(a, 0) + "° " + tr("and") + " " + fmt(90 - a, 0) + "°"; }
  if (id === "pickGuess") return { opts: [tr("oTrap"), tr("oKite"), tr("oSquare")], ans: 2 };
  if (id === "pickName") return { opts: [tr("oRhoNot"), tr("oSquare"), tr("oRectNot")], ans: 1 };
  if (id === "pickSide") return { opts: [cmS(s4), cmS(s2), cmS(SIDE)], ans: 1 };
  if (id === "pickArea") return { opts: [areaS(areaEq(d2)), areaS(areaEq(4)), areaS(SIDE * SIDE)], ans: 0 };
  if (id === "pickMore") return { opts: [tr("oSmaller"), tr("oBigger"), tr("oStays")], ans: 1 };
  if (id === "pickTilt") return { opts: [tr("oSmallSq"), tr("oBigSq"), tr("oTilt")], ans: 2 };
  if (id === "pickAcute") return { opts: [pair(30), pair(acuteLo(4)), pair(lo)], ans: 1 };
  if (id === "pickInner") return { opts: [fmt(90 - lo, 0) + "°", fmt(180 - (90 - lo), 0) + "°", "90°"], ans: 2 };
  if (id === "pickStill") return { opts: [tr("oYes"), tr("oNoUn"), tr("oNoRect")], ans: 1 };
  return { opts: [tr("oNoRight"), tr("oAllEq"), tr("oNotEq")], ans: 2 };   /* pickWhy */
}
function actOf(r, id) { return r.acts[id]; }
function putT(w, t) { w.t = t.slice(); w.moved = true; if (allEq(w.t)) noteMade(w.t[0]); }
function reveal(r, id, w) {
  var a = actOf(r, id); if (!a) return;
  if (a.k === "set" || a.k === "area") putT(w, [a.d, a.d, a.d, a.d]);
  else if (a.k === "same") { var o = SIDE - a.d; putT(w, [o, o, o, o]); }
  else putT(w, [4, 4, 4, 6]);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { if (r === RR[0]) MADE = []; return { t: [r.init, r.init, r.init, r.init], moved: false, drag: null }; },
  task: function (r, id) {
    var a = actOf(r, id), d = a ? a.d : 2;
    if (id === "pickGuess") return tr("tGuess");
    if (id === "snap") return tr("tSnap");
    if (id === "pickName") return tr("tName", { s: cmS(sideEq(4)) });
    if (id === "set") return tr("tSet", { d: fmt(d) });
    if (id === "pickSide") return tr("tSide", { d: 2 });
    if (id === "pickArea") return tr("tArea", { d: 2 });
    if (id === "find") return tr("tFind", { a: areaS(areaEq(4)) });
    if (id === "pickMore") return tr("tMore");
    if (id === "same") return tr("tSame", { d: fmt(d) });
    if (id === "pickTilt") return tr("tTilt", { d: 2 });
    if (id === "pickAcute") return tr("tAcute");
    if (id === "pickInner") return tr("tInner", { d: 2, a: fmt(acuteLo(2), 0), b: fmt(90 - acuteLo(2), 0) });
    if (id === "drag") return tr("tDrag");
    if (id === "pickStill") return tr("tStill");
    return tr("tWhy");
  },
  say: function (r, id) {
    var a = actOf(r, id);
    if (id === "pickGuess") return tr("sayGuess");
    if (id === "snap") return tr("saySnap");
    if (id === "set") return tr("saySet", { d: fmt(a.d) });
    if (id === "find") return tr("sayFind", { a: areaS(areaEq(4)) });
    if (id === "same") return tr("saySame");
    if (id === "drag") return tr("sayDrag");
    return tr("sayPick");
  },
  ready: function (r, id, w) {
    if (id === "drag") return Math.max.apply(null, w.t) - Math.min.apply(null, w.t) >= 1;
    return !!w.moved;
  },
  judge: function (r, id, w) {
    var a = actOf(r, id), d = dOf(w);
    if (a.k === "drag") return null;
    if (d == null) return { kind: "uneven" };
    if (a.k === "set") return Math.abs(d - a.d) < EPS ? null : { kind: "off", d: d };
    if (a.k === "area") return Math.abs(areaEq(d) - areaEq(a.d)) < EPS ? null : { kind: "area", a: areaEq(d) };
    if (Math.abs(d - a.d) < EPS) return { kind: "same2" };
    return Math.abs(areaEq(d) - areaEq(a.d)) < EPS ? null : { kind: "area", a: areaEq(d) };
  },
  reveal: reveal,
  pick: function (r, id) { var p = pickOf(r, id); return { opts: p.opts, ans: p.opts[p.ans] }; },
  truth: function (r) { var id = r.steps[r.steps.length - 1]; if (isPick(id)) { var p = pickOf(r, id); return p.opts[p.ans]; } return ""; },
  msg: function (r, id, kind, j) {
    if (isPick(id)) return kind === "right" ? tr("rPick") : kind === "ans" ? tr("ansPick") : tr("missPick");
    var a = actOf(r, id), tgt = a.k === "same" ? SIDE - a.d : a.d;
    if (kind === "right") {
      if (id === "snap") return tr("rSnap", { s: fmt(sideEq(4), 1) });
      if (a.k === "set") return tr("rSet", { d: fmt(a.d) });
      if (a.k === "area") return tr("rFind", { a: areaS(areaEq(a.d)) });
      if (a.k === "same") return tr("rSame", { a: areaS(areaEq(a.d)) });
      return tr("rDrag");
    }
    if (kind === "ans") {
      if (a.k === "set") return tr("ansSet", { t: fmt(a.d) });
      if (a.k === "area") return tr("ansFind", { t: areaS(areaEq(a.d)) });
      if (a.k === "same") return tr("ansSame", { t: fmt(tgt) });
      return tr("ansDrag");
    }
    if (a.k === "drag") return tr("missDrag");
    if (j && j.kind === "uneven") return tr("missUneven");
    if (a.k === "set") return tr("missSet", { d: fmt(j.d), t: fmt(a.d) });
    if (a.k === "area") return tr("missFind", { a: areaS(j.a), t: areaS(areaEq(a.d)) });
    return j.kind === "same2" ? tr("missSame2", { d: fmt(a.d) }) : tr("missSame", { a: areaS(j.a), t: areaS(areaEq(a.d)) });
  },
  hints: function (r, id) {
    var a = actOf(r, id);
    if (!isPick(id)) {
      var third = id === "snap" ? tr("hSnap") : a.k === "set" ? tr("hSet", { d: fmt(a.d) }) : a.k === "area" ? tr("hArea") : a.k === "same" ? tr("hSame") : tr("hDrag");
      return [tr("hL1"), tr("hL2"), third];
    }
    return [tr("hL1"), tr("hL2"), id === "pickInner" || id === "pickAcute" ? tr("hL3") : tr("hPk")];
  },
  working: function (r) {
    var d = r.wd;
    return [tr("wTri", { a: fmt(d), b: fmt(SIDE - d) }), tr("wEq"), tr("wAng")];
  },
  snap: function (r, w, id) {
    var p = pts4(w.t), eq = allEq(w.t);
    return { distance: eq ? w.t[0] : null, points: w.t.slice(), innerSide: eq ? +sideEq(w.t[0]).toFixed(2) : [0, 1, 2, 3].map(function (i) { return +sideOf(p, i).toFixed(2); }),
      innerArea: +areaOf(p).toFixed(2), isSquare: eq, cardIndex: S.i };
  },
  solve: function (r, id, w) { reveal(r, id, w); },
  wrong: function (r, id, w) {
    var a = actOf(r, id); if (!a) return;
    if (a.k === "set") putT(w, [a.d + 1, a.d + 1, a.d + 1, a.d + 1]);
    else if (a.k === "area") putT(w, [2, 2, 2, 2]);
    else if (a.k === "same") putT(w, [a.d, a.d, a.d, a.d]);
    else putT(w, [4, 4, 4, 4]);
  },
  introArt: function (g, x, y, w, h) {
    var s = Math.min(w, h) - 80, x0 = x + (w - s) / 2, y0 = y + (h - s) / 2, p = [[x0 + s * 0.3, y0], [x0 + s, y0 + s * 0.3], [x0 + s * 0.7, y0 + s], [x0, y0 + s * 0.7]];
    el("rect", { x: x0, y: y0, width: s, height: s, fill: "#fff", stroke: C.accentDark, "stroke-width": 6 }, g); el("path", { d: pathOf(p), fill: C.goodPale, stroke: C.good, "stroke-width": 6 }, g);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(); if (isPick(id)) return;
    function follow() {
      if (name === "slider") setAll(w, LO + (clampN(x, G.tx1, G.tx2) - G.tx1) / (G.tx2 - G.tx1) * (HI - LO));
      else if (/^p[0-3]$/.test(name)) {
        var i = +name.charAt(1), u = (x - G.x0) / G.k, v = (y - G.y0) / G.k;
        setPt(w, i, i === 0 ? u : i === 1 ? v : i === 2 ? SIDE - u : SIDE - v);
      }
    }
    if (kind === "down") w.drag = name || null;
    else if (kind === "move") { if (w.drag) follow(); }
    else {
      if (kind === "up" && !moved && name === "" && Math.abs(y - G.ty) < 52 && x > G.tx1 - 52 && x < G.tx2 + 52) { name = "slider"; follow(); }
      w.drag = null;
    }
  },
  geo: function () {
    var w = S.w, p = pts4(w.t);
    return { x0: G.x0, y0: G.y0, k: G.k, t: w.t.slice(), moved: w.moved, track: { x1: G.tx1, x2: G.tx2, y: G.ty }, knob: [G.tx1 + ((w.t[0] - LO) / (HI - LO)) * (G.tx2 - G.tx1), G.ty],
      pts: p.map(function (q) { return [G.x0 + q[0] * G.k, G.y0 + q[1] * G.k]; }) };
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pick = isPick(id), act = !pick && !S.closed, i;
    var s = Math.min(bh - 170, 400), x0 = 100, y0 = Math.round((bh - s) / 2), k = s / SIDE;
    G.x0 = x0; G.y0 = y0; G.k = k; G.s = s;
    function X(u) { return x0 + u * k; } function Y(v) { return y0 + v * k; } function XY(q) { return [X(q[0]), Y(q[1])]; }
    var hide = id === "pickGuess" && !S.closed, p = pts4(w.t), eq = allEq(w.t), P = p.map(XY);
    var corners = [[0, 0], [SIDE, 0], [SIDE, SIDE], [0, SIDE]].map(XY);
    var px = x0 + s + 110, wide = !pick, rx = wide ? px + 434 : px, rw = Math.min(420, bw - 44 - rx);
    var strip = pick && (((S.tries[id] || 0) > 0) || id === "pickWhy");
    /* the case, then the four corner triangles */
    el("rect", { x: x0, y: y0, width: s, height: s, fill: "#fff", stroke: C.accentDark, "stroke-width": 7, "stroke-linejoin": "round" }, g);
    for (i = 0; i < 4; i++) el("path", { d: pathOf([corners[i], P[i], P[(i + 3) % 4]]), fill: C.warmPale, stroke: C.warm, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    if (r.ghost) { var gp = pts4([r.ghost, r.ghost, r.ghost, r.ghost]).map(XY); el("path", { d: pathOf(gp), fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "4 11", "stroke-linecap": "round" }, g); }
    /* the inner figure */
    if (!hide) {
      el("path", { d: pathOf(P), fill: eq ? C.goodPale : "#FBE3DE", "fill-opacity": 0.92, stroke: eq ? C.good : C.coral, "stroke-width": 6, "stroke-linejoin": "round" }, g);
      for (i = 0; i < 4; i++) if (Math.abs(angAtV(p, i) - 90) < 0.3) { var sz = Math.min(24, sideOf(p, i) * k * 0.3); rightAngleMark(g, P[i], P[(i + 3) % 4], P[(i + 1) % 4], sz, C.goodDark); }
    }
    /* right angles of the corner triangles and equal marks: one tick = the short piece of a side, two = the long piece */
    for (i = 0; i < 4; i++) {
      var la = w.t[i], lb = SIDE - w.t[(i + 3) % 4], ms = Math.min(22, Math.min(la, lb) * k * 0.4);
      rightAngleMark(g, corners[i], P[i], P[(i + 3) % 4], ms, C.warmDark);
    }
    if (eq) for (i = 0; i < 4; i++) {
      var t = w.t[i], n1 = t <= SIDE - t ? 1 : 2, n2 = t <= SIDE - t ? 2 : 1;
      equalTicks(g, corners[i], P[i], n1, C.warmDark, 12); equalTicks(g, P[i], corners[(i + 1) % 4], n2, C.warmDark, 12);
    }
    /* corner letters and point letters */
    [["A", -16, -16, "end"], ["B", 16, -16, "start"], ["C", 16, 38, "start"], ["D", -16, 38, "end"]].forEach(function (c, j) { txt(g, c[0], corners[j][0] + c[1], corners[j][1] + c[2], { size: "label", anchor: c[3], fill: C.ink }); });
    /* side read-outs on the inner figure */
    if (!hide) for (i = 0; i < 4; i++) { var m = midP(P[i], P[(i + 1) % 4]); chip(g, m[0], m[1], fmt(sideOf(p, i), 1) + " " + tr("cm"), { size: "micro", stroke: eq ? C.good : C.coral, ink: eq ? C.goodDark : C.coralDark }); }
    /* the panel: read-outs */
    var yy = 48;
    if (strip) stripDraw(g, rx, yy, rw, bh - 48 - 40, w);
    else if (hide) {
      txt(g, tr("lDist"), rx, yy + 30, { size: "micro", weight: REG, fill: C.inkSoft, maxw: rw }); pill2(g, rx, yy + 46, rw, 56, cmS(w.t[0]), { size: "label" });
    } else {
      pill2(g, rx, yy, rw, 56, tr("area") + "  " + areaS(areaOf(p)), { size: "label", ink: eq ? C.goodDark : C.coralDark, stroke: eq ? C.good : C.coral });
      for (i = 0; i < 4; i++) pill2(g, rx + (i % 2) * (rw / 2 + 6), 118 + Math.floor(i / 2) * 56, rw / 2 - 6, 48, "PQRS".charAt(i) + " " + fmt(angAtV(p, i), 0) + "°", { size: "micro", fill: "#fff", stroke: C.hair });
      txt(g, tr("lTri"), rx, 256, { size: "micro", weight: REG, fill: C.inkSoft, maxw: rw });
      if (eq) {
        var d = w.t[0], lo = acuteLo(d);
        txt(g, tr("legs", { a: fmt(Math.min(d, SIDE - d)), b: fmt(Math.max(d, SIDE - d)) }), rx, 296, { size: "micro", weight: REG, fill: C.ink, maxw: rw });
        txt(g, tr("angs", { a: fmt(lo, 0), b: fmt(90 - lo, 0) }), rx, 336, { size: "micro", weight: REG, fill: C.ink, maxw: rw });
      } else txt(g, tr("triDiff"), rx, 296, { size: "micro", weight: BOLD, fill: C.coralDark, maxw: rw });
    }
    if (!strip && !hide) {
      if (r.ghost) txt(g, tr("lGhost", { d: r.ghost }), rx, 392, { size: "micro", weight: REG, fill: C.purple, maxw: rw });
      else if (MADE.length) txt(g, tr("lMade", { n: MADE.length }), rx, 392, { size: "micro", weight: BOLD, fill: MADE.length >= 3 ? C.goodDark : C.inkSoft, maxw: rw });
    }
    /* the controls */
    if (wide) {
      var cx = px, cw = 410, d4 = dOf(w), off = S.closed;
      txt(g, tr("lDist"), cx, 58, { size: "micro", weight: REG, fill: C.inkSoft, maxw: cw });
      stepper(g, "dist", cx, 72, cw, 104, d4 == null ? "–" : cmS(d4), function () { setAll(w, (d4 == null ? 4 : d4) - STEP); }, function () { setAll(w, (d4 == null ? 4 : d4) + STEP); }, { off: off, minusOff: d4 != null && d4 <= LO, plusOff: d4 != null && d4 >= HI });
      G.tx1 = cx + 56; G.tx2 = cx + cw - 56; G.ty = 242;
      el("rect", { x: G.tx1 - 10, y: G.ty - 8, width: G.tx2 - G.tx1 + 20, height: 16, rx: 8, fill: C.hair }, g);
      for (i = 0; i <= 14; i++) { var tx = G.tx1 + i * (G.tx2 - G.tx1) / 14; el("line", { x1: tx, y1: G.ty + 14, x2: tx, y2: G.ty + (i % 2 ? 22 : 30), stroke: i === 7 ? C.good : C.inkSoft, "stroke-width": i === 7 ? 5 : 3, "stroke-linecap": "round" }, g); }
      bbtn(g, "snap", "Midpoints", cx, 308, 262, 104, tr("mid"), function () { setAll(w, 4); }, { kind: "warm", size: "prompt", disabled: off });
      bbtn(g, "reset", "Reset", cx + 274, 308, 136, 104, tr("reset"), function () { w.t = [r.init, r.init, r.init, r.init]; w.moved = false; sfx.tick(); }, { kind: "ghost", size: "label", disabled: off || !w.moved });
    }
    /* handles LAST so nothing sits on top of them */
    for (i = 0; i < 4; i++) {
      var lab = [["P", 0, -36, "middle"], ["Q", 36, 11, "start"], ["R", 0, 56, "middle"], ["S", -36, 11, "end"]][i];
      pointDot(g, P[i], lab[0], { r: 14, fill: C.coral, ink: C.coralDark, dx: lab[1], dy: lab[2], anchor: lab[3] });
    }
    if (act) {
      for (i = 0; i < 4; i++) {
        var hg = grp(g, { "data-drag": "p" + i }); el("circle", { cx: P[i][0], cy: P[i][1], r: 52, fill: "transparent" }, hg);
        el("circle", { cx: P[i][0], cy: P[i][1], r: 26, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, hg);
      }
      var kx = G.tx1 + (((d4 == null ? 4 : d4) - LO) / (HI - LO)) * (G.tx2 - G.tx1), kg = grp(g, { "data-drag": "slider" });
      el("circle", { cx: kx, cy: G.ty, r: 30, fill: C.accent, stroke: "#fff", "stroke-width": 5 }, kg); el("circle", { cx: kx, cy: G.ty, r: 52, fill: "transparent" }, kg);
    }
  },
  pillKeys: { sayGuess: 0, saySnap: 0, saySet: { d: 7.5 }, sayFind: { a: "32 cm²" }, saySame: 0, sayDrag: 0, sayPick: 0, mDist: { d: 7.5, a: "56.5 cm²" }, mUn: 0, rPick: 0, missPick: 0, ansPick: 0,
    rSnap: { s: 5.7 }, rSet: { d: 7.5 }, missSet: { d: 7.5, t: 2 }, missUneven: 0, ansSet: { t: 2 }, rFind: { a: "32 cm²" }, missFind: { a: "56.5 cm²", t: "32 cm²" }, ansFind: { t: "32 cm²" },
    rSame: { a: "56.5 cm²" }, missSame: { a: "56.5 cm²", t: "40 cm²" }, missSame2: { d: 2 }, ansSame: { t: 6 }, rDrag: 0, missDrag: 0, ansDrag: 0,
    hL1: 0, hL2: 0, hL3: 0, hPk: 0, hSnap: 0, hSet: { d: 2 }, hArea: 0, hSame: 0, hDrag: 0 }
};

/* the four corner triangles side by side, all drawn the same way up, so equal triangles look equal; legs are read off each corner */
function stripDraw(g, rx, ry, rw, rh, w) {
  var i, cw = (rw - 12) / 2, ch = (rh - 50) / 2, lg = [], mx = 0;
  txt(g, tr("lStripT"), rx, ry + 30, { size: "micro", fill: C.inkSoft, maxw: rw });
  for (i = 0; i < 4; i++) { var a = w.t[i], b = SIDE - w.t[(i + 3) % 4]; lg.push([a, b]); mx = Math.max(mx, a, b); }
  var sc = Math.min((cw - 90) / mx, (ch - 84) / mx);
  for (i = 0; i < 4; i++) {
    var cx0 = rx + (i % 2) * (cw + 12), cy0 = ry + 50 + Math.floor(i / 2) * ch, a2 = lg[i][0] * sc, b2 = lg[i][1] * sc, bx = cx0 + 56, by = cy0 + ch - 44;
    el("rect", { x: cx0, y: cy0, width: cw, height: ch - 8, rx: 18, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    el("path", { d: pathOf([[bx, by], [bx + a2, by], [bx, by - b2]]), fill: C.warmPale, stroke: C.warm, "stroke-width": 4, "stroke-linejoin": "round" }, g);
    rightAngleMark(g, [bx, by], [bx + a2, by], [bx, by - b2], Math.min(18, a2 * 0.4, b2 * 0.4), C.warmDark);
    txt(g, fmt(lg[i][0]), bx + a2 / 2, by + 32, { size: "micro", anchor: "middle", fill: C.ink });
    txt(g, fmt(lg[i][1]), bx - 10, by - b2 / 2 + 11, { size: "micro", anchor: "end", fill: C.ink });
  }
}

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
post({ type: "ready", toolId: TOOL_ID, toolKey: "square_in_a_square" });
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
