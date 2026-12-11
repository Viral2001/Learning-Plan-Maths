// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch6_viral_newtools/class8_ch6_square_of_difference_carver.html ("Square Of Difference Carver", M3.S12.T12.C57.2D1; the HTML's own id was class8_ch6_square_of_difference_carver).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S12.T12.C57.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Square Of Difference Carver board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Square Of Difference Carver"></svg>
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
/* Square Of Difference Carver · M3.S12.T12.C57.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 6 We Distribute, Yet Things Multiply.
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
var TOOL_ID = "M3.S12.T12.C57.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch6:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Square Of Difference Carver
// KEY: square_of_difference_carver
// PICS: hero_squarediff

/* NCERT Class 8 ch 6: (a - b)^2 = a^2 - 2ab + b^2.
   Learning object: CARVING. A big square of side a; drag the two a x b strips off it into a tray; the b x b corner was cut twice, so add it back once.
   Verbs: drag a strip, add the corner back, set a and b, type the area, switch on the wrong picture a^2 - b^2. */
Object.assign(STR, {
  title: ["Square Of Difference Carver", "अंतर के वर्ग की कटाई", "તફાવતના ચોરસની કાપણી"],
  blurb: ["Cut two strips off a square. Add back what was cut twice.", "वर्ग से दो पट्टियाँ काटो। जो दो बार कटा, उसे जोड़ो।", "ચોરસમાંથી બે પટ્ટી કાપો. જે બે વાર કપાયું તે ઉમેરો."],
  finishTitle: ["Squares of differences, carved", "अंतर के वर्ग, काटकर बनाए", "તફાવતના ચોરસ, કાપીને બનાવ્યા"],
  /* task cards */
  tCarve: ["Carve ({a} − {b})². Drag both {a} × {b} strips into the tray.", "({a} − {b})² काटो। दोनों {a} × {b} पट्टियों को ट्रे में खींचो।", "({a} − {b})² કાપો. બંને {a} × {b} પટ્ટીને ટ્રેમાં ખેંચો."],
  tCarveB: ["Carve ({a} − {b})². Take both strips off, then add the corner back.", "({a} − {b})² काटो। दोनों पट्टियाँ हटाओ, फिर कोना जोड़ो।", "({a} − {b})² કાપો. બંને પટ્ટી હટાવો, પછી ખૂણો ઉમેરો."],
  tBack: ["The corner was cut twice. Add it back once.", "कोना दो बार कट गया। उसे एक बार जोड़ो।", "ખૂણો બે વાર કપાઈ ગયો. તેને એક વાર ઉમેરો."],
  tKey: ["Type the area of the {s} × {s} square left.", "बचे {s} × {s} वर्ग का क्षेत्रफल लिखो।", "બાકી રહેલા {s} × {s} ચોરસનું ક્ષેત્રફળ લખો."],
  tSet: ["Set a = {a} and b = {b}.", "a = {a} और b = {b} चुनो।", "a = {a} અને b = {b} પસંદ કરો."],
  tDiff: ["How much less is {s}² than {a}²? Type it.", "{s}², {a}² से कितना कम है? लिखो।", "{s}², {a}² કરતાં કેટલો ઓછો છે? લખો."],
  tShow: ["Turn on the wrong picture a² − b².", "गलत चित्र a² − b² चालू करो।", "ખોટું ચિત્ર a² − b² ચાલુ કરો."],
  pDiff: ["The part cut away is…", "कटा हुआ भाग है…", "કપાયેલો ભાગ છે…"],
  pStrip: ["How big is each strip?", "हर पट्टी का क्षेत्रफल कितना है?", "દરેક પટ્ટીનું ક્ષેત્રફળ કેટલું છે?"],
  pRes: ["({a} − {b})² equals…", "({a} − {b})² बराबर है…", "({a} − {b})² બરાબર છે…"],
  pWhy: ["Why is the L not the square left?", "L आकार बचा हुआ वर्ग क्यों नहीं है?", "L આકાર બાકી રહેલો ચોરસ કેમ નથી?"],
  /* options */
  oStrips: ["L has 2 extra strips", "L में 2 फालतू पट्टियाँ", "L માં 2 વધારાની પટ્ટી"], oEq: ["They are equal", "दोनों बराबर हैं", "બંને સરખા છે"], oSmall: ["The L is smaller", "L छोटा है", "L નાનો છે"],
  /* board labels and buttons */
  trayW: ["Tray", "ट्रे", "ટ્રે"], bAdd: ["Add corner back", "कोना जोड़ो", "ખૂણો ઉમેરો"], bWrong: ["Wrong picture", "गलत चित्र", "ખોટું ચિત્ર"],
  cutTwice: ["Cut twice", "दो बार कटा", "બે વાર કપાયો"], addedOnce: ["Added once", "एक बार जुड़ा", "એક વાર ઉમેર્યો"],
  /* what to do now */
  sayCarve: ["Drag a strip into the tray.", "पट्टी को ट्रे में खींचो।", "પટ્ટીને ટ્રેમાં ખેંચો."],
  sayBack: ["Press Add corner back.", "कोना जोड़ो दबाओ।", "ખૂણો ઉમેરો દબાવો."],
  sayKey: ["Use the rows. Type the area left.", "पंक्तियाँ देखो। बचा क्षेत्रफल लिखो।", "હરોળ જુઓ. બાકી ક્ષેત્રફળ લખો."],
  saySet: ["Press + and − to set a and b.", "a और b चुनने को + और − दबाओ।", "a અને b પસંદ કરવા + અને − દબાવો."],
  sayDiff: ["Compare the two squares. Type it.", "दोनों वर्ग मिलाओ। उत्तर लिखो।", "બંને ચોરસ સરખાવો. જવાબ લખો."],
  sayPick: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  sayShow: ["Press the button to show the L shape.", "L आकार दिखाने को बटन दबाओ।", "L આકાર બતાવવા બટન દબાવો."],
  /* feedback while acting */
  mCut: ["Strip away: area {n}.", "पट्टी हटी: क्षेत्रफल {n}।", "પટ્ટી દૂર: ક્ષેત્રફળ {n}."],
  mBoth: ["Both strips are off. Look at the corner.", "दोनों पट्टियाँ हटीं। कोना देखो।", "બંને પટ્ટી દૂર. ખૂણો જુઓ."],
  mPut: ["Put back. Try again.", "वापस रखी। फिर कोशिश करो।", "પાછી મૂકી. ફરી પ્રયત્ન કરો."],
  mDrop: ["Drop the strip inside the tray.", "पट्टी को ट्रे के अंदर छोड़ो।", "પટ્ટીને ટ્રેની અંદર છોડો."],
  mAdd: ["The corner is back, once: +{n}.", "कोना एक बार जुड़ा: +{n}।", "ખૂણો એક વાર ઉમેર્યો: +{n}."],
  mUndo: ["Corner taken out again.", "कोना फिर हटाया।", "ખૂણો ફરી કાઢ્યો."],
  mSet: ["Now a = {a} and b = {b}.", "अब a = {a} और b = {b}।", "હવે a = {a} અને b = {b}."],
  /* right / miss / answer */
  rCarve: ["Both strips are in the tray.", "दोनों पट्टियाँ ट्रे में हैं।", "બંને પટ્ટી ટ્રેમાં છે."],
  rBack: ["Good! The corner is counted once.", "बढ़िया! कोना एक बार गिना।", "સરસ! ખૂણો એક વાર ગણ્યો."],
  rKey: ["Right! {s} × {s} = {n}.", "सही! {s} × {s} = {n}।", "સાચું! {s} × {s} = {n}."],
  rSet: ["a and b are set.", "a और b चुने गए।", "a અને b પસંદ થયા."],
  rDiff: ["{n} less: {x} − {y}.", "{n} कम: {x} − {y}।", "{n} ઓછું: {x} − {y}."],
  rPickDiff: ["Both strips, but the corner only once.", "दोनों पट्टियाँ, पर कोना बस एक बार।", "બંને પટ્ટી, પણ ખૂણો ફક્ત એક વાર."],
  rStrip: ["Each strip: {a} × {b} = {n}.", "हर पट्टी: {a} × {b} = {n}।", "દરેક પટ્ટી: {a} × {b} = {n}."],
  rRes: ["Yes! (a − b)² = a² − 2ab + b²", "हाँ! (a − b)² = a² − 2ab + b²", "હા! (a − b)² = a² − 2ab + b²"],
  rShow: ["The L is {n}. The square is {m}.", "L है {n}। वर्ग है {m}।", "L છે {n}. ચોરસ છે {m}."],
  rWhy: ["Right! The L still holds two strips.", "सही! L में अब भी दो पट्टियाँ हैं।", "સાચું! L માં હજી બે પટ્ટી છે."],
  missLeft: ["You left out the corner: +{n}.", "आपने कोना छोड़ दिया: +{n}।", "તમે ખૂણો છોડી દીધો: +{n}."],
  mBothAdd: ["Both strips off. Now add the corner back.", "दोनों पट्टियाँ हटीं। अब कोना जोड़ो।", "બંને પટ્ટી દૂર. હવે ખૂણો ઉમેરો."],
  missKey: ["Not yet. Check the rows, then add up.", "अभी नहीं। पंक्तियाँ देखो, जोड़ो।", "હજી નહીં. હરોળ જુઓ, સરવાળો કરો."],
  missTwice: ["Cut twice! Add the corner back once.", "दो बार कटा! कोना एक बार जोड़ो।", "બે વાર કપાયો! ખૂણો એક વાર ઉમેરો."],
  missDiff: ["Not yet. Subtract the two squares.", "अभी नहीं। दोनों वर्गों का अंतर लो।", "હજી નહીં. બંને ચોરસનો તફાવત લો."],
  missDiff2: ["That counts the corner twice.", "इसमें कोना दो बार गिना है।", "આમાં ખૂણો બે વાર ગણ્યો છે."],
  missPick: ["Look at the board again.", "बोर्ड फिर देखो।", "બોર્ડ ફરી જુઓ."],
  ansCarve: ["Both strips are now in the tray.", "दोनों पट्टियाँ अब ट्रे में हैं।", "બંને પટ્ટી હવે ટ્રેમાં છે."],
  ansKey: ["The square left is {n}.", "बचा वर्ग {n} है।", "બાકી ચોરસ {n} છે."],
  ansDiff: ["It is {n} less.", "यह {n} कम है।", "આ {n} ઓછું છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting, strategic, specific */
  hCa1: ["Which big square does the small one sit in?", "छोटा वर्ग किस बड़े वर्ग के अंदर है?", "નાનો ચોરસ કયા મોટા ચોરસમાં છે?"],
  hCa2: ["Take both strips off the big square.", "बड़े वर्ग से दोनों पट्टियाँ हटाओ।", "મોટા ચોરસમાંથી બંને પટ્ટી હટાવો."],
  hCa3: ["Drag the right strip, then the top strip.", "पहले दाईं, फिर ऊपर की पट्टी खींचो।", "પહેલાં જમણી, પછી ઉપરની પટ્ટી ખેંચો."],
  hBk1: ["Look at the purple corner.", "बैंगनी कोने को देखो।", "જાંબલી ખૂણો જુઓ."],
  hBk2: ["Both strips hold it: it was cut twice.", "दोनों में है: यह दो बार कटा।", "બંનેમાં છે: તે બે વાર કપાયો."],
  hBk3: ["Press Add corner back to count it once.", "एक बार गिनने को कोना जोड़ो दबाओ।", "એક વાર ગણવા ખૂણો ઉમેરો દબાવો."],
  hKy1: ["Which strips were cut? What was cut twice?", "कौन-सी पट्टियाँ कटीं? क्या दो बार कटा?", "કઈ પટ્ટી કપાઈ? શું બે વાર કપાયું?"],
  hKy2: ["Left = square − strip − strip + corner.", "बचा = वर्ग − पट्टी − पट्टी + कोना", "બાકી = ચોરસ − પટ્ટી − પટ્ટી + ખૂણો"],
  hKy3: ["{x} − {y} − {y} + {z} = ?", "{x} − {y} − {y} + {z} = ?", "{x} − {y} − {y} + {z} = ?"],
  hSt1: ["Use + and − on a first, then on b.", "पहले a पर, फिर b पर + और − दबाओ।", "પહેલાં a પર, પછી b પર + અને − દબાવો."],
  hSt2: ["a must be {a}.", "a का मान {a} होना चाहिए।", "a ની કિંમત {a} હોવી જોઈએ."],
  hSt3: ["b must be {b}.", "b का मान {b} होना चाहिए।", "b ની કિંમત {b} હોવી જોઈએ."],
  hDf1: ["Compare the big square and the one left.", "बड़े वर्ग और बचे वर्ग को मिलाओ।", "મોટા ચોરસ અને બાકી ચોરસને સરખાવો."],
  hDf2: ["Take the square left from the big one.", "बड़े वर्ग में से बचा वर्ग घटाओ।", "મોટા ચોરસમાંથી બાકી ચોરસ બાદ કરો."],
  hDf3: ["{x} − {y} = ?", "{x} − {y} = ?", "{x} − {y} = ?"],
  hPd1: ["How many strips are cut away?", "कितनी पट्टियाँ कटी हैं?", "કેટલી પટ્ટી કપાઈ છે?"],
  hPd2: ["The corner sits in both strips.", "कोना दोनों पट्टियों में है।", "ખૂણો બંને પટ્ટીમાં છે."],
  hPd3: ["So take both strips, the corner once.", "तो दोनों पट्टियाँ लो, कोना एक बार।", "તો બંને પટ્ટી લો, ખૂણો એક વાર."],
  hPs1: ["Area of a rectangle = length × breadth.", "आयत का क्षेत्रफल = लंबाई × चौड़ाई", "લંબચોરસનું ક્ષેત્રફળ = લંબાઈ × પહોળાઈ"],
  hPs2: ["Each strip is {a} long and {b} wide.", "हर पट्टी {a} लंबी और {b} चौड़ी है।", "દરેક પટ્ટી {a} લાંબી અને {b} પહોળી છે."],
  hPs3: ["Multiply {a} by {b}.", "{a} को {b} से गुणा करो।", "{a} ને {b} વડે ગુણો."],
  hPr1: ["Add up the rows. Two strips come off.", "पंक्तियाँ जोड़ो। दो पट्टियाँ हटती हैं।", "હરોળ ઉમેરો. બે પટ્ટી દૂર થાય છે."],
  hPr2: ["The corner comes back once.", "कोना एक बार वापस आता है।", "ખૂણો એક વાર પાછો આવે છે."],
  hPr3: ["Middle term: 2 × {a} × {b}.", "बीच का पद: 2 × {a} × {b}।", "વચ્ચેનું પદ: 2 × {a} × {b}."],
  hSw1: ["Press the button to show the L shape.", "L आकार दिखाने को बटन दबाओ।", "L આકાર બતાવવા બટન દબાવો."],
  hSw2: ["The L is the big square minus b × b.", "L = बड़ा वर्ग − b × b", "L = મોટો ચોરસ − b × b"],
  hSw3: ["Compare the L with the square left.", "L को बचे वर्ग से मिलाओ।", "L ને બાકી ચોરસ સાથે સરખાવો."],
  hPw1: ["Compare the two areas: {m} and {n}.", "दोनों क्षेत्रफल मिलाओ: {m} और {n}।", "બંને ક્ષેત્રફળ સરખાવો: {m} અને {n}."],
  hPw2: ["What is in the L but not the square?", "L में क्या है जो वर्ग में नहीं?", "L માં શું છે જે ચોરસમાં નથી?"],
  hPw3: ["The L still has two strips inside it.", "L के अंदर अब भी दो पट्टियाँ हैं।", "L ની અંદર હજી બે પટ્ટી છે."],
  /* working */
  wCorner: ["The corner was cut twice, so add it once.", "कोना दो बार कटा, इसलिए उसे एक बार जोड़ो।", "ખૂણો બે વાર કપાયો, તેથી તેને એક વાર ઉમેરો."],
  wIdent: ["(a − b)² = a² − 2ab + b²", "(a − b)² = a² − 2ab + b²", "(a − b)² = a² − 2ab + b²"],
  wDiff: ["Two strips come off, the corner only once.", "दो पट्टियाँ हटीं, कोना बस एक बार।", "બે પટ્ટી દૂર થઈ, ખૂણો ફક્ત એક વાર."],
  wWhy: ["The L is the square plus two strips.", "L = वर्ग + दो पट्टियाँ", "L = ચોરસ + બે પટ્ટી"],
  wNot: ["So (a − b)² is not a² − b².", "इसलिए (a − b)², a² − b² नहीं है।", "તેથી (a − b)², a² − b² નથી."],
  rowLeft: ["Left", "बचा", "બાકી"]
});

var RR = [
  { a: 60, b: 5, steps: ["carve", "back", "key"] },
  { a: 60, b: 5, start: { a: 40, b: 2 }, steps: ["setab", "keyDiff", "pickDiff"] },
  { a: 100, b: 1, steps: ["carve", "key"] },
  { a: 60, b: 2, a2: 200, b2: 3, steps: ["carve", "key", "key2"] },
  { cx: 5, b: 2, carveBack: true, steps: ["carve", "pickStrip", "pickRes"] },
  { a: 10, b: 3, carveBack: true, steps: ["carve", "showWrong", "pickWhy"] }
];

/* ---- algebra, all computed from the round's numbers (a, b) or, for the letters round, (cx x, b) ---- */
var GG = {}, PRESS = "";
function isLt(r) { return !!r.cx; }
function isKeyed(id) { return id.indexOf("key") === 0; }
function aS(r, w) { return isLt(r) ? r.cx + "x" : String(w.a); }
function a2S(r, w) { return isLt(r) ? (r.cx * r.cx) + "x²" : String(w.a * w.a); }
function abS(r, w) { return isLt(r) ? (r.cx * w.b) + "x" : String(w.a * w.b); }
function b2S(w) { return String(w.b * w.b); }
function noCornerS(r, w) { return isLt(r) ? (r.cx * r.cx) + "x² − " + (2 * r.cx * w.b) + "x" : String(w.a * w.a - 2 * w.a * w.b); }
function resS(r, w) { return isLt(r) ? noCornerS(r, w) + " + " + b2S(w) : String((w.a - w.b) * (w.a - w.b)); }
function keyAns(w) { return (w.a - w.b) * (w.a - w.b); }
function diffAns(w) { return w.a * w.a - keyAns(w); }
function thick(r, w, s) { return isLt(r) ? Math.round(s * 0.2) : clampN(Math.round(s * w.b / w.a), 26, Math.round(s * 0.45)); }

/* ---- actions ---- */
function takeStrip(n) {
  var w = S.w, r = roundOf(); if (w[n]) return; w[n] = 1; sfx.fold();
  say(w.rs && w.ts ? tr(r.carveBack ? "mBothAdd" : "mBoth") : tr("mCut", { n: abS(r, w) }), "good");
}
function putBack(n) { var w = S.w; if (!w[n]) return; w[n] = 0; w.added = false; w.lit = false; sfx.tick(); say(tr("mPut"), "info"); }
function toggleAdd() {
  var w = S.w; if (!(w.rs && w.ts) || S.closed) return;
  if (!w.added) { w.added = true; w.lit = false; sfx.pop(); say(tr("mAdd", { n: b2S(w) }), "good"); }
  else { w.added = false; sfx.tick(); say(tr("mUndo"), "info"); }
}
function typeDigit(d) { var w = S.w; if (S.closed || w.typed.length >= 6 || (!w.typed && d === "0")) return; w.typed += d; sfx.tick(); }
function backspace() { var w = S.w; if (S.closed) return; w.typed = w.typed.slice(0, -1); sfx.tick(); }
function stepAB(which, d) {
  var w = S.w; if (which === "a") w.a = clampN(w.a + d * 10, 10, 200); else w.b = clampN(w.b + d, 1, 9);
  sfx.tick(); say(tr("mSet", { a: w.a, b: w.b }), "info");
}
function inTray(x, y) { var T = GG.tray; return !!T && x >= T.x - 10 && x <= T.x + T.w + 10 && y >= T.y - 10 && y <= T.y + T.h + 10; }

/* ---- drawing ---- */
var SCOL = { rs: { fill: "#F9D5CC", stroke: "#D9604C", ink: "#A63E2E" }, ts: { fill: "#CFE0F3", stroke: "#4E81B6", ink: "#1B3A5A" } };
var PUR = { pale: "#DAD8FB", mid: "#B9B5F7" };
function rowsOf(r, w, id) {
  var o = [], A = aS(r, w), fin = S.closed || id === "showWrong" || id === "pickWhy";
  o.push({ t: (isLt(r) ? "(" + A + ")² = " : A + "² = ") + a2S(r, w), c: C.ink });
  if (w.rs) o.push({ t: "− " + A + " × " + w.b + " = " + abS(r, w), c: C.coralDark });
  if (w.ts) o.push({ t: "− " + A + " × " + w.b + " = " + abS(r, w), c: C.accentDark });
  if (w.rs && w.ts) o.push({ t: "= " + noCornerS(r, w), c: C.ink });
  if (w.added) { o.push({ t: "+ " + w.b + " × " + w.b + " = " + b2S(w), c: C.purple }); o.push({ t: "= " + (fin ? resS(r, w) : "?"), c: fin ? C.goodDark : C.ink }); }
  return o;
}
function rowsDiff(w, fin) {
  return [{ t: w.a + "² = " + (w.a * w.a), c: C.ink }, { t: (w.a - w.b) + "² = " + keyAns(w), c: C.goodDark }, { t: (w.a * w.a) + " − " + keyAns(w) + " = " + (fin ? diffAns(w) : "?"), c: fin ? C.goodDark : C.ink }];
}
function drawRows(g, x, rows, wid) {
  rows.forEach(function (rw, i) { txt(g, rw.t, x, 62 + i * 42, { size: "micro", fill: rw.c, maxw: wid, sizes: ["micro"] }); });
}
function infoChip(g, G, r, w) {
  var s = "a = " + aS(r, w) + "  ·  b = " + w.b; chip(g, G.x + (measure(s, T.micro) + 34) / 2, 56, s, { size: "micro", fill: "#fff", stroke: C.hair });
}
function leftLabel(g, G, r, w, id) {
  var n = isLt(r) ? "(" + aS(r, w) + " − " + w.b + ")²" : (w.a - w.b) + " × " + (w.a - w.b);
  var val = !isLt(r) && (S.closed || id === "keyDiff" || id === "pickDiff" || id === "showWrong" || id === "pickWhy");
  txt(g, n + (val ? " = " + keyAns(w) : ""), G.x + (G.s - G.t) / 2, G.y + G.t + (G.s - G.t) / 2 + 11, { size: "micro", anchor: "middle", fill: C.goodDark, maxw: G.s - G.t - 20, sizes: ["micro"] });
}
function drawBig(g, G, r, w, id, handles) {
  var x = G.x, y = G.y, s = G.s, t = G.t, cx = x + s - t, both = w.rs && w.ts, d = w.drag, i;
  el("rect", { x: x, y: y, width: s, height: s, rx: 6, fill: "#fff", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "10 8" }, g);
  el("rect", { x: x, y: y + t, width: s - t, height: s - t, fill: C.goodPale, stroke: C.good, "stroke-width": 4 }, g);
  leftLabel(g, G, r, w, id);
  if (both) {   /* the corner where the two strips overlapped: dashed when it is just cut, lit when the child got it wrong, solid once it is added back */
    el("rect", { x: cx, y: y, width: t, height: t, fill: w.added ? PUR.pale : w.lit ? PUR.mid : "#fff", stroke: C.purple, "stroke-width": w.lit ? 8 : 4, "stroke-dasharray": w.added ? null : "9 6" }, g);
  }
  function strip(n, dx, dy, op) {
    var c = SCOL[n], sg = grp(g, { transform: "translate(" + dx.toFixed(1) + "," + dy.toFixed(1) + ")", opacity: op });
    if (n === "rs") el("rect", { x: cx, y: y, width: t, height: s, fill: c.fill, stroke: c.stroke, "stroke-width": 4 }, sg);
    else el("rect", { x: x, y: y, width: s, height: t, fill: c.fill, stroke: c.stroke, "stroke-width": 4 }, sg);
    el("rect", { x: cx, y: y, width: t, height: t, fill: PUR.pale, stroke: C.purple, "stroke-width": 4 }, sg);
  }
  ["rs", "ts"].forEach(function (n) { if (!w[n] && !(d && d.n === n)) strip(n, 0, 0, 1); });
  if (d && !w[d.n]) strip(d.n, d.x - d.x0, d.y - d.y0, 0.92);
  /* the callout beside the corner */
  if (both) {
    var cap = w.added ? tr("addedOnce") : tr("cutTwice"), cw = measure(cap, T.micro) + 34;
    chip(g, G.x + s + 14 + cw / 2, y + Math.max(t / 2, 24), cap, { size: "micro", fill: w.added ? C.goodPale : "#fff", stroke: w.added ? C.good : C.purple, ink: w.added ? C.goodDark : C.purple });
  }
  /* drag handles are drawn LAST so nothing swallows the press */
  GG.hs = {};
  if (handles) ["rs", "ts"].forEach(function (n) {
    if (w[n]) return;
    var px = n === "rs" ? cx + t / 2 : x + (s - t) * 0.3, py = n === "rs" ? y + t + (s - t) * 0.7 : y + t / 2;
    if (d && d.n === n) { px += d.x - d.x0; py += d.y - d.y0; }
    GG.hs[n] = [px, py];
    var h = grp(g, { "data-drag": n }); el("circle", { cx: px, cy: py, r: 52, fill: "transparent" }, h);
    el("circle", { cx: px, cy: py, r: 22, fill: "#fff", "fill-opacity": 0.7, stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, h);
  });
}
function drawTray(g, G, T0, r, w, canBack) {
  var over = !!w.drag && inTray(w.drag.x, w.drag.y), Lb = T0.w - 50, tb = clampN(Math.round(G.t * Lb / G.s), 22, 56), ys = { rs: T0.y + 130, ts: T0.y + 280 }, i;
  el("rect", { x: T0.x, y: T0.y, width: T0.w, height: T0.h, rx: 18, fill: over ? C.accentPale : "#fff", "fill-opacity": over ? 1 : 0.6, stroke: over ? C.accent : C.hair, "stroke-width": over ? 5 : 3, "stroke-dasharray": "12 9" }, g);
  txt(g, tr("trayW"), T0.x + 22, T0.y + 38, { size: "micro", weight: REG, fill: C.inkSoft });
  ["rs", "ts"].forEach(function (n) {
    if (!w[n]) return;
    var c = SCOL[n], bx = T0.x + 25, by = ys[n] - tb / 2;
    el("rect", { x: bx, y: by, width: Lb, height: tb, fill: c.fill, stroke: c.stroke, "stroke-width": 4 }, g);
    el("rect", { x: bx + Lb - tb, y: by, width: tb, height: tb, fill: PUR.pale, stroke: C.purple, "stroke-width": 4 }, g);
    chip(g, T0.x + T0.w / 2, by - 34, aS(r, w) + " × " + w.b + " = " + abS(r, w), { size: "micro", fill: "#fff", stroke: c.stroke, ink: c.ink });
    if (canBack) { var h = grp(g, { "data-drag": "t" + n }); el("circle", { cx: bx + Lb / 2, cy: ys[n], r: 52, fill: "transparent" }, h); }
  });
}
function numPad(g, x, y) {
  var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "back"], sz = 104, gap = 10;
  keys.forEach(function (key, n) {
    var kx = x + (n % 4) * (sz + gap), ky = y + Math.floor(n / 4) * (sz + gap);
    if (key === "back") mkIconBtn(g, "k:back", "delete", kx, ky, 2 * sz + gap, sz, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
      el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
    }, null, backspace, { kind: "ghost", disabled: S.closed });
    else bbtn(g, "k:" + key, key, kx, ky, sz, sz, key, function () { typeDigit(key); }, { kind: "ghost", size: "xl", disabled: S.closed });
  });
}
function addBtn(g, r, w, x, y, wid) {
  bbtn(g, "addback", "Add corner back", x, y, wid, TOUCH, w.added ? tr("undo") : tr("bAdd"), toggleAdd, { kind: w.added ? "ghost" : "primary", size: "prompt", disabled: S.closed || !(w.rs && w.ts) });
}
function lPoly(x, y, m, c) { return pathOf([[x, y], [x + m - c, y], [x + m - c, y + c], [x + m, y + c], [x + m, y + m], [x, y + m]]); }
function drawPics(g, x0, y0, wd, ht, r, w, showL) {   /* the real square left, beside the wrong L shape a² - b² */
  var m = Math.floor(Math.min(210, (wd - 84) / 2, ht - 100)), c = Math.round(m * w.b / w.a), q = Math.round(m * (w.a - w.b) / w.a), xa = x0, xb = x0 + wd - m, ym = y0 + 52;
  txt(g, "(" + w.a + " − " + w.b + ")²", xa + m / 2, y0 + 30, { size: "micro", anchor: "middle", fill: C.goodDark, maxw: m + 30, sizes: ["micro"] });
  el("rect", { x: xa, y: ym, width: m, height: m, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "8 7" }, g);
  el("rect", { x: xa, y: ym + m - q, width: q, height: q, fill: C.goodPale, stroke: C.good, "stroke-width": 4 }, g);
  txt(g, "= " + keyAns(w), xa + m / 2, ym + m + 38, { size: "micro", anchor: "middle", fill: C.goodDark });
  el("rect", { x: xb, y: ym, width: m, height: m, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "8 7" }, g);
  if (showL) {
    txt(g, w.a + "² − " + w.b + "²", xb + m / 2, y0 + 30, { size: "micro", anchor: "middle", fill: C.coralDark, maxw: m + 30, sizes: ["micro"] });
    el("path", { d: lPoly(xb, ym, m, c), fill: "#FBE3DE", stroke: C.coralDark, "stroke-width": 4, "stroke-linejoin": "round" }, g);
    txt(g, "= " + (w.a * w.a - w.b * w.b), xb + m / 2, ym + m + 38, { size: "micro", anchor: "middle", fill: C.coralDark });
    var nx = x0 + wd / 2, ny = ym + m / 2; el("path", { d: "M" + (nx - 18) + " " + (ny - 9) + " h36 M" + (nx - 18) + " " + (ny + 9) + " h36 M" + (nx + 12) + " " + (ny - 28) + " l-24 56", stroke: C.ink, "stroke-width": 6, "stroke-linecap": "round", fill: "none" }, g);
  }
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var st = r.start || r;
    return { a: isLt(r) ? r.cx : st.a, b: st.b, rs: 0, ts: 0, added: false, typed: "", lit: false, drag: null, wrongOn: false };
  },
  onStep: function (r, id, w) {
    w.typed = ""; w.lit = false; w.drag = null;
    if (id === "keyDiff") { w.rs = 1; w.ts = 1; w.added = true; }
    if (id === "key2") { w.a = r.a2; w.b = r.b2; w.rs = 1; w.ts = 1; w.added = false; }
  },
  task: function (r, id, w) {
    if (id === "carve") return tr(r.carveBack ? "tCarveB" : "tCarve", { a: aS(r, w), b: w.b });
    if (id === "back") return tr("tBack");
    if (isKeyed(id) && id !== "keyDiff") return tr("tKey", { s: w.a - w.b });
    if (id === "setab") return tr("tSet", { a: r.a, b: r.b });
    if (id === "keyDiff") return tr("tDiff", { s: w.a - w.b, a: w.a });
    if (id === "showWrong") return tr("tShow");
    if (id === "pickDiff") return tr("pDiff");
    if (id === "pickStrip") return tr("pStrip");
    if (id === "pickRes") return tr("pRes", { a: aS(r, w), b: w.b });
    return tr("pWhy");
  },
  say: function (r, id) {
    return id === "carve" ? tr("sayCarve") : id === "back" ? tr("sayBack") : id === "keyDiff" ? tr("sayDiff") : isKeyed(id) ? tr("sayKey") : id === "setab" ? tr("saySet") : id === "showWrong" ? tr("sayShow") : tr("sayPick");
  },
  ready: function (r, id, w) {
    if (id === "carve") return !!(w.rs && w.ts && (!r.carveBack || w.added));
    if (id === "back") return !!w.added;
    if (isKeyed(id)) return w.typed.length > 0;
    if (id === "setab") return w.a === r.a && w.b === r.b;
    if (id === "showWrong") return !!w.wrongOn;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "keyDiff") { var v = +w.typed; if (v === diffAns(w)) return null; w.typed = ""; return { kind: v === 2 * w.a * w.b ? "twice" : "other", v: v }; }
    if (isKeyed(id)) {
      var u = +w.typed; if (u === keyAns(w)) { w.added = true; return null; }
      var nc = u === w.a * w.a - 2 * w.a * w.b; if (nc) w.lit = true; w.typed = ""; return { kind: nc ? "twice" : "other", v: u };
    }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "carve") { w.rs = 1; w.ts = 1; if (r.carveBack) w.added = true; }
    if (id === "back") { w.rs = 1; w.ts = 1; w.added = true; }
    if (id === "keyDiff") w.typed = String(diffAns(w));
    else if (isKeyed(id)) { w.typed = String(keyAns(w)); w.added = true; w.lit = false; }
    if (id === "setab") { w.a = r.a; w.b = r.b; }
    if (id === "showWrong") w.wrongOn = true;
  },
  pick: function (r, id) {
    var w = S.w, o, ab2;
    if (id === "pickDiff") { ab2 = 2 * w.a * w.b; o = [ab2 + " + " + w.b * w.b, ab2 + " − " + w.b * w.b, (ab2 / 2) + " + " + (ab2 / 2)]; return { opts: o, ans: o[1] }; }
    if (id === "pickStrip") { o = [(r.cx + w.b) + "x", (r.cx * w.b) + "x", (r.cx * w.b) + "x²"]; return { opts: o, ans: o[1] }; }
    if (id === "pickRes") { o = [(r.cx * r.cx) + "x² − " + (w.b * w.b), (r.cx * r.cx) + "x² − " + (r.cx * w.b) + "x + " + (w.b * w.b), (r.cx * r.cx) + "x² − " + (2 * r.cx * w.b) + "x + " + (w.b * w.b)]; return { opts: o, ans: o[2] }; }
    o = [tr("oStrips"), tr("oEq"), tr("oSmall")]; return { opts: o, ans: o[0] };
  },
  truth: function (r) {
    var id = r.steps[r.steps.length - 1], w = S.w;
    if (isKeyed(id)) return String(keyAns(w));
    return ENG.pick(r, id).ans;
  },
  msg: function (r, id, kind, j) {
    var w = S.w;
    if (id === "carve") return kind === "ans" ? tr("ansCarve") : tr("rCarve");
    if (id === "back") return tr("rBack");
    if (id === "setab") return tr("rSet");
    if (id === "showWrong") return tr("rShow", { n: w.a * w.a - w.b * w.b, m: keyAns(w) });
    if (id === "keyDiff") return kind === "right" ? tr("rDiff", { n: diffAns(w), x: w.a * w.a, y: keyAns(w) }) : kind === "ans" ? tr("ansDiff", { n: diffAns(w) }) : tr(j && j.kind === "twice" ? "missDiff2" : "missDiff");
    if (isKeyed(id)) return kind === "right" ? tr("rKey", { s: w.a - w.b, n: keyAns(w) }) : kind === "ans" ? tr("ansKey", { n: keyAns(w) }) : j && j.kind === "twice" ? tr(w.added ? "missLeft" : "missTwice", { n: b2S(w) }) : tr("missKey");
    if (kind === "ans") return tr("ansPick");
    if (kind === "miss") return tr("missPick");
    return id === "pickDiff" ? tr("rPickDiff") : id === "pickStrip" ? tr("rStrip", { a: aS(r, w), b: w.b, n: abS(r, w) }) : id === "pickRes" ? tr("rRes") : tr("rWhy");
  },
  hints: function (r, id) {
    var w = S.w, A = aS(r, w);
    if (id === "carve") return [tr("hCa1"), tr("hCa2"), tr("hCa3")];
    if (id === "back") return [tr("hBk1"), tr("hBk2"), tr("hBk3")];
    if (id === "keyDiff") return [tr("hDf1"), tr("hDf2"), tr("hDf3", { x: w.a * w.a, y: keyAns(w) })];
    if (isKeyed(id)) return [tr("hKy1"), tr("hKy2"), tr("hKy3", { x: w.a * w.a, y: w.a * w.b, z: w.b * w.b })];
    if (id === "setab") return [tr("hSt1"), tr("hSt2", { a: r.a }), tr("hSt3", { b: r.b })];
    if (id === "showWrong") return [tr("hSw1"), tr("hSw2"), tr("hSw3")];
    if (id === "pickDiff") return [tr("hPd1"), tr("hPd2"), tr("hPd3")];
    if (id === "pickStrip") return [tr("hPs1"), tr("hPs2", { a: A, b: w.b }), tr("hPs3", { a: A, b: w.b })];
    if (id === "pickRes") return [tr("hPr1"), tr("hPr2"), tr("hPr3", { a: A, b: w.b })];
    return [tr("hPw1", { m: w.a * w.a - w.b * w.b, n: keyAns(w) }), tr("hPw2"), tr("hPw3")];
  },
  working: function (r) {
    var w = S.w, A = aS(r, w), last = r.steps[r.steps.length - 1];
    if (last === "pickDiff") return [w.a + "² − " + (w.a - w.b) + "² = " + (w.a * w.a) + " − " + keyAns(w) + " = " + diffAns(w), tr("wDiff"), tr("wIdent")];
    if (last === "pickWhy") return ["(" + w.a + " − " + w.b + ")² = " + keyAns(w), w.a + "² − " + w.b + "² = " + (w.a * w.a - w.b * w.b), (w.a * w.a - w.b * w.b) + " = " + keyAns(w) + " + 2 × " + (w.a - w.b) + " × " + w.b, tr("wWhy"), tr("wNot")];
    if (isLt(r)) return [a2S(r, w) + " − " + abS(r, w) + " − " + abS(r, w) + " + " + b2S(w) + " = " + resS(r, w), tr("wCorner"), tr("wIdent")];
    return [(w.a * w.a) + " − " + (w.a * w.b) + " − " + (w.a * w.b) + " + " + (w.b * w.b) + " = " + keyAns(w), tr("wCorner"), tr("wIdent")];
  },
  snap: function (r, w, id) {
    return { a: isLt(r) ? aS(r, w) : w.a, b: w.b, rightStripOff: !!w.rs, topStripOff: !!w.ts, cornerAddedBack: !!w.added, typed: w.typed, wrongPictureOn: !!w.wrongOn };
  },
  solve: function (r, id, w) {
    if (id === "carve" || id === "back") this.reveal(r, id, w);
    else if (id === "setab" || id === "showWrong") this.reveal(r, id, w);
    else if (id === "keyDiff") w.typed = String(diffAns(w));
    else if (isKeyed(id)) w.typed = String(keyAns(w));
  },
  wrong: function (r, id, w) {
    if (id === "keyDiff") w.typed = String(2 * w.a * w.b);
    else if (isKeyed(id)) w.typed = String(w.a * w.a - 2 * w.a * w.b);
  },
  introArt: function (g, x, y, w, h) { var s = 220, X = x + (w - s) / 2, Y = y + (h - s) / 2; el("rect", { x: X, y: Y, width: s, height: s, fill: C.goodPale, stroke: C.good, "stroke-width": 5 }, g); el("rect", { x: X + s - 40, y: Y, width: 40, height: s, fill: SCOL.rs.fill, stroke: SCOL.rs.stroke, "stroke-width": 5 }, g); el("rect", { x: X, y: Y, width: s, height: 40, fill: SCOL.ts.fill, stroke: SCOL.ts.stroke, "stroke-width": 5 }, g); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w; if (stepId() !== "carve") return;
    if (kind === "down") {
      if (name === "rs" || name === "ts") w.drag = { n: name, x0: x, y0: y, x: x, y: y };
      else PRESS = name === "trs" || name === "tts" ? name : "";
    } else if (kind === "move") { if (w.drag) { w.drag.x = x; w.drag.y = y; } }
    else {
      var d = w.drag; w.drag = null;
      if (d && kind === "up") { if (inTray(x, y) || !moved) takeStrip(d.n); else say(tr("mDrop"), "info"); }
      if (PRESS && kind === "up" && !moved && name === PRESS) putBack(PRESS.slice(1));
      PRESS = "";
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), s = Math.min(400, bh - 88 - 40), G = { x: 60, y: 88, s: s, t: thick(r, w, s) }, x0 = G.x + s + 234, i;
    GG = { G: G, hs: {} };
    var pk = isPick(id), carve = id === "carve" || id === "back", ky = isKeyed(id), diff = id === "pickDiff";
    drawBig(g, G, r, w, id, id === "carve" && !S.closed);
    infoChip(g, G, r, w);
    if (carve) {
      var T0 = { x: x0, y: G.y, w: 324, h: s }, px = T0.x + T0.w + 20; GG.tray = T0;
      drawTray(g, G, T0, r, w, id === "carve");
      drawRows(g, px, rowsOf(r, w, id), bw - 44 - px);
      if (id === "back" || r.carveBack) addBtn(g, r, w, px, 302, 360);
    } else if (id === "setab") {
      var sx = bw - 44 - 380;
      drawRows(g, x0, rowsOf(r, w, id), sx - 24 - x0);
      stepper(g, "sa", sx, 90, 380, TOUCH, "a = " + w.a, function () { stepAB("a", -1); }, function () { stepAB("a", 1); }, { off: S.closed, minusOff: w.a <= 10, plusOff: w.a >= 200 });
      stepper(g, "sb", sx, 218, 380, TOUCH, "b = " + w.b, function () { stepAB("b", -1); }, function () { stepAB("b", 1); }, { off: S.closed, minusOff: w.b <= 1, plusOff: w.b >= 9 });
    } else if (id === "showWrong") {
      addBtnWrong(g, w, x0, 60);
      drawPics(g, x0, 190, bw - 44 - x0, bh - 190 - 40, r, w, w.wrongOn);
    } else if (id === "pickWhy") {
      drawPics(g, x0, 56, bw - 30 - x0, bh - 56 - 40, r, w, true);
    } else if (diff) {
      drawRows(g, x0, rowsDiff(w, true), bw - 30 - x0);
    } else if (ky) {
      var kx = bw - 44 - 446, kyy = Math.max(40, (bh - 342) / 2), cw = kx - 24 - x0;
      drawRows(g, x0, id === "keyDiff" ? rowsDiff(w, S.closed) : rowsOf(r, w, id), cw);
      if (!w.added && id !== "keyDiff") addBtn(g, r, w, x0, 210, cw);
      var by = Math.min(330, bh - 44 - 84);
      el("rect", { x: x0, y: by, width: cw, height: 84, rx: 20, fill: S.closed ? C.goodPale : "#fff", stroke: S.closed ? C.good : w.typed ? C.accent : C.hair, "stroke-width": 4, "stroke-dasharray": w.typed || S.closed ? null : "10 8" }, g);
      if (w.typed || S.closed) txt(g, w.typed, x0 + cw - 24, by + 62, { size: "xl", anchor: "end", fill: S.closed ? C.goodDark : C.ink });
      numPad(g, kx, kyy);
    } else {
      drawRows(g, x0, rowsOf(r, w, id), bw - 30 - x0);
    }
    GG.bw = bw; GG.bh = bh;
  },
  geo: function () { return { G: GG.G, tray: GG.tray, hs: GG.hs, w: S.w }; },
  pillKeys: {
    sayCarve: 0, sayBack: 0, sayKey: 0, saySet: 0, sayDiff: 0, sayPick: 0, sayShow: 0,
    mCut: { n: "200 × 3 = 600" }, mBoth: 0, mPut: 0, mDrop: 0, mAdd: { n: 25 }, mUndo: 0, mSet: { a: 200, b: 9 },
    rCarve: 0, rBack: 0, rKey: { s: 197, n: 38809 }, rSet: 0, rDiff: { n: 575, x: 3600, y: 3025 }, rPickDiff: 0, rStrip: { a: "5x", b: 2, n: "10x" }, rRes: 0, rShow: { n: 91, m: 49 }, rWhy: 0,
    missKey: 0, missTwice: 0, missDiff: 0, missDiff2: 0, missPick: 0, ansCarve: 0, ansKey: { n: 38809 }, ansDiff: { n: 575 }, ansPick: 0,
    hCa1: 0, hCa2: 0, hCa3: 0, hBk1: 0, hBk2: 0, hBk3: 0, hKy1: 0, hKy2: 0, hKy3: { x: 40000, y: 600, z: 9 }, hSt1: 0, hSt2: { a: 200 }, hSt3: { b: 9 },
    hDf1: 0, hDf2: 0, hDf3: { x: 40000, y: 38809 }, hPd1: 0, hPd2: 0, hPd3: 0, hPs1: 0, hPs2: { a: "5x", b: 2 }, hPs3: { a: "5x", b: 2 }, hPr1: 0, hPr2: 0, hPr3: { a: "5x", b: 2 },
    hSw1: 0, missLeft: { n: 9 }, mBothAdd: 0, hSw2: 0, hSw3: 0, hPw1: { m: 91, n: 49 }, hPw2: 0, hPw3: 0
  }
};
function addBtnWrong(g, w, x, y) {
  bbtn(g, "wrongpic", "Wrong picture", x, y, 360, TOUCH, tr("bWrong"), function () { w.wrongOn = !w.wrongOn; sfx.tick(); }, { kind: w.wrongOn ? "selected" : "ghost", selected: !!w.wrongOn, size: "prompt", disabled: S.closed });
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "square_of_difference_carver" });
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
