// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch1_viral_newtools/class7_ch1_system_converter.html ("System Converter", M3.S17.T17.C61.2D1; the HTML's own id was class7_ch1_system_converter).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S17.T17.C61.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="System Converter board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="System Converter"></svg>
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
/* System Converter · M3.S17.T17.C61.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 1 Large Numbers Around Us.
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
var TOOL_ID = "M3.S17.T17.C61.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch1:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: System Converter
// KEY: system_converter
// PICS: hero_converter

/* NCERT Ganita Prakash Grade 7 ch 1 "Large Numbers Around Us" (Indian and International Systems).
   Learning object: ONE row of digits drawn twice - Indian on top, international below. The child types the number, taps the gaps for the commas
   (3-2-2 above, 3-3-3 below), names every group from the place ladder, drags a lakh / crore / arab group across the conversion strip (10 lakh = 1 million,
   100 crore = 1 billion) and, in the last rounds, turns two amounts into one unit before choosing < = >. */
Object.assign(STR, {
  title: ["System Converter", "प्रणाली बदलो", "પદ્ધતિ બદલો"],
  blurb: ["One number, two ways to write it. Group it, name it, convert it.", "एक संख्या, लिखने के दो तरीके। समूह बनाओ, नाम बताओ, बदलो।", "એક સંખ્યા, લખવાની બે રીત. જૂથ બનાવો, નામ આપો, બદલો."],
  finishTitle: ["One number, two naming systems", "एक संख्या, दो नामकरण प्रणालियाँ", "એક સંખ્યા, નામ આપવાની બે પદ્ધતિ"],
  sysIn: ["Indian system", "भारतीय प्रणाली", "ભારતીય પદ્ધતિ"], sysInt: ["International system", "अंतरराष्ट्रीय प्रणाली", "આંતરરાષ્ટ્રીય પદ્ધતિ"],
  u_thousand: ["thousand", "हज़ार", "હજાર"], u_lakh: ["lakh", "लाख", "લાખ"], u_crore: ["crore", "करोड़", "કરોડ"], u_arab: ["arab", "अरब", "અબજ"],
  u_million: ["million", "मिलियन", "મિલિયન"], u_billion: ["billion", "बिलियन", "બિલિયન"],
  rateL: ["10 lakh = 1 million", "10 लाख = 1 मिलियन", "10 લાખ = 1 મિલિયન"], rateC: ["100 crore = 1 billion", "100 करोड़ = 1 बिलियन", "100 કરોડ = 1 બિલિયન"],
  cmpSame: ["same unit", "एक ही इकाई", "એક જ એકમ"], cmpDiff: ["different units", "अलग इकाइयाँ", "જુદા એકમ"],
  toU: ["Show in {u}", "{u} में दिखाओ", "{u}માં બતાવો"],
  tTypeGaps: ["Type {n}. Then tap the gaps for commas.", "{n} लिखो। फिर कॉमा की जगहें दबाओ।", "{n} લખો. પછી કોમા માટે જગ્યાઓ ટેપ કરો."],
  tGaps: ["Tap the gaps where the commas go.", "जहाँ कॉमा लगेंगे, वे जगहें दबाओ।", "જ્યાં કોમા આવે તે જગ્યાઓ ટેપ કરો."],
  tName: ["Name each group with its place word.", "हर समूह को उसके स्थान का नाम दो।", "દરેક જૂથને તેના સ્થાનનું નામ આપો."],
  tConv: ["Drag {a} {u} onto the strip.", "{a} {u} को पट्टी पर खींचो।", "{a} {u} ને પટ્ટી પર ખેંચો."],
  tCmp: ["Compare {a} and {b}.", "{a} और {b} की तुलना करो।", "{a} અને {b} ની સરખામણી કરો."],
  sTypeGaps: ["Type the digits. Then tap the gaps.", "अंक लिखो। फिर जगहें दबाओ।", "અંક લખો. પછી જગ્યાઓ ટેપ કરો."],
  sGaps: ["Tap a gap to add or remove a comma.", "कॉमा लगाने या हटाने के लिए जगह दबाओ।", "કોમા મૂકવા કે કાઢવા જગ્યા ટેપ કરો."],
  sName: ["Tap a place word for the glowing group.", "चमकते समूह के लिए स्थान का नाम दबाओ।", "ચમકતા જૂથ માટે સ્થાનનું નામ ટેપ કરો."],
  sConv: ["Drag it across to the other system.", "इसे दूसरी प्रणाली की ओर खींचो।", "તેને બીજી પદ્ધતિ તરફ ખેંચો."],
  sCmp: ["Make both the same unit. Then pick a sign.", "दोनों को एक ही इकाई में करो। फिर चिह्न चुनो।", "બંનેને એક જ એકમમાં કરો. પછી ચિહ્ન પસંદ કરો."],
  rGaps: ["Same digits, cut two ways!", "वही अंक, दो तरह से बँटे!", "એ જ અંક, બે રીતે વહેંચાયા!"],
  rName: ["Two names for one number!", "एक संख्या, दो नाम!", "એક સંખ્યા, બે નામ!"],
  rNameZ: ["A zero group has a place, no words.", "शून्य वाले समूह का स्थान है, शब्द नहीं।", "શૂન્યવાળા જૂથનું સ્થાન છે, શબ્દ નથી."],
  rConv: ["{a} {u} = {b} {v}!", "{a} {u} = {b} {v}!", "{a} {u} = {b} {v}!"],
  rCmp: ["Right! {a} {s} {b}", "सही! {a} {s} {b}", "સાચું! {a} {s} {b}"],
  mDigits: ["Check the digits you typed.", "लिखे हुए अंक फिर जाँचो।", "લખેલા અંક ફરી તપાસો."],
  mGapsI: ["Indian: 3 digits, then 2 each time.", "भारतीय: पहले 3 अंक, फिर हर बार 2।", "ભારતીય: પહેલા 3 અંક, પછી દર વખતે 2."],
  mGapsT: ["International: 3 digits each time.", "अंतरराष्ट्रीय: हर बार 3 अंक।", "આંતરરાષ્ટ્રીય: દર વખતે 3 અંક."],
  mGapsB: ["Indian is 3-2-2, international is 3-3-3.", "भारतीय 3-2-2, अंतरराष्ट्रीय 3-3-3।", "ભારતીય 3-2-2, આંતરરાષ્ટ્રીય 3-3-3."],
  mName: ["Some place word is wrong. Check the ladder.", "कोई स्थान-नाम गलत है। सीढ़ी देखो।", "કોઈ સ્થાનનું નામ ખોટું છે. સીડી જુઓ."],
  mConv: ["Follow the join from {u} on the strip.", "पट्टी पर {u} से जुड़ी कड़ी देखो।", "પટ્ટી પર {u} થી જોડાયેલી કડી જુઓ."],
  mCmp: ["Compare the two numbers in one unit.", "दोनों संख्याओं की एक इकाई में तुलना करो।", "બંને સંખ્યાને એક એકમમાં સરખાવો."],
  mTypeFirst: ["Type all {n} digits first.", "पहले सभी {n} अंक लिखो।", "પહેલા બધા {n} અંક લખો."],
  mDrop: ["Drop it on the strip.", "इसे पट्टी पर छोड़ो।", "તેને પટ્ટી પર મૂકો."],
  mUnits: ["Same unit first. Turn one amount.", "पहले एक ही इकाई करो। एक राशि बदलो।", "પહેલા એક જ એકમ કરો. એક રકમ બદલો."],
  ansGaps: ["Here: {a} and {b}.", "यह रहा: {a} और {b}।", "આ રહ્યું: {a} અને {b}."],
  ansName: ["These are the right place words.", "ये सही स्थान-नाम हैं।", "આ સાચાં સ્થાનનાં નામ છે."],
  ansConv: ["{a} {u} = {b} {v}. Follow the join.", "{a} {u} = {b} {v}। कड़ी देखो।", "{a} {u} = {b} {v}. કડી જુઓ."],
  ansCmp: ["In one unit: {a} {s} {b}.", "एक इकाई में: {a} {s} {b}।", "એક એકમમાં: {a} {s} {b}."],
  hG1: ["How are digits grouped from the right?", "अंकों को दाईं ओर से कैसे बाँटते हैं?", "અંકોને જમણેથી કેવી રીતે વહેંચાય?"],
  hG2: ["Indian: 3, then 2s. International: 3s.", "भारतीय: 3, फिर 2-2। अंतरराष्ट्रीय: 3-3।", "ભારતીય: 3, પછી 2-2. આંતરરાષ્ટ્રીય: 3-3."],
  hG3: ["The first comma is 3 digits from the right.", "पहला कॉमा दाईं ओर से 3 अंक के बाद है।", "પહેલો કોમા જમણેથી 3 અંક પછી છે."],
  hN1: ["Every group has a place word on the strip.", "हर समूह का स्थान-नाम पट्टी पर है।", "દરેક જૂથનું સ્થાન-નામ પટ્ટી પર છે."],
  hN2: ["Going left: thousand, lakh, crore, arab.", "बाईं ओर: हज़ार, लाख, करोड़, अरब।", "ડાબી તરફ: હજાર, લાખ, કરોડ, અબજ."],
  hN3: ["International: thousand, million, billion.", "अंतरराष्ट्रीय: हज़ार, मिलियन, बिलियन।", "આંતરરાષ્ટ્રીય: હજાર, મિલિયન, બિલિયન."],
  hC1: ["Look at the lines joining the two sides.", "दोनों ओर को जोड़ने वाली रेखाएँ देखो।", "બંને બાજુને જોડતી રેખાઓ જુઓ."],
  hC2: ["10 lakh = 1 million. 100 crore = 1 billion.", "10 लाख = 1 मिलियन। 100 करोड़ = 1 बिलियन।", "10 લાખ = 1 મિલિયન. 100 કરોડ = 1 બિલિયન."],
  hC3: ["{a} {u} is {b} {v}. Drop it there.", "{a} {u} यानी {b} {v}। उसे वहाँ छोड़ो।", "{a} {u} એટલે {b} {v}. તેને ત્યાં મૂકો."],
  hP1: ["Can you compare two different units?", "क्या दो अलग इकाइयों की तुलना हो सकती है?", "શું બે જુદા એકમની સરખામણી થાય?"],
  hP2: ["One unit first: {rate}.", "पहले एक इकाई करो: {rate}।", "પહેલા એક એકમ કરો: {rate}."],
  hP3: ["{a} {u} = {b} {v}. Now compare.", "{a} {u} = {b} {v}। अब तुलना करो।", "{a} {u} = {b} {v}. હવે સરખાવો."],
  wLine: ["{s}: {a} = {w}", "{s}: {a} = {w}", "{s}: {a} = {w}"],
  wConv: ["{a} {u} = {b} {v}  ({rate})", "{a} {u} = {b} {v}  ({rate})", "{a} {u} = {b} {v}  ({rate})"],
  wCmp: ["{x} {s} {y}: compare in one unit", "{x} {s} {y}: एक इकाई में तुलना", "{x} {s} {y}: એક એકમમાં સરખામણી"],
  wZero: ["A group of zeros is not read aloud.", "शून्य वाले समूह को बोला नहीं जाता।", "શૂન્યવાળું જૂથ બોલાતું નથી."],
  wSame: ["Only the grouping and names change. The amount stays.", "बस समूह और नाम बदलते हैं। मात्रा वही रहती है।", "ફક્ત જૂથ અને નામ બદલાય છે. રકમ એ જ રહે છે."]
});

/* number words, 1-99 in English / Hindi / Gujarati (the Indian and international rows are read aloud from these) */
var EN1 = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
var EN10 = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
var HIW = ["", "एक", "दो", "तीन", "चार", "पाँच", "छह", "सात", "आठ", "नौ", "दस", "ग्यारह", "बारह", "तेरह", "चौदह", "पंद्रह", "सोलह", "सत्रह", "अठारह", "उन्नीस", "बीस",
  "इक्कीस", "बाईस", "तेईस", "चौबीस", "पच्चीस", "छब्बीस", "सत्ताईस", "अट्ठाईस", "उनतीस", "तीस", "इकतीस", "बत्तीस", "तैंतीस", "चौंतीस", "पैंतीस", "छत्तीस", "सैंतीस", "अड़तीस", "उनतालीस", "चालीस",
  "इकतालीस", "बयालीस", "तैंतालीस", "चवालीस", "पैंतालीस", "छियालीस", "सैंतालीस", "अड़तालीस", "उनचास", "पचास", "इक्यावन", "बावन", "तिरपन", "चौवन", "पचपन", "छप्पन", "सत्तावन", "अट्ठावन", "उनसठ", "साठ",
  "इकसठ", "बासठ", "तिरसठ", "चौंसठ", "पैंसठ", "छियासठ", "सड़सठ", "अड़सठ", "उनहत्तर", "सत्तर", "इकहत्तर", "बहत्तर", "तिहत्तर", "चौहत्तर", "पचहत्तर", "छिहत्तर", "सतहत्तर", "अठहत्तर", "उन्यासी", "अस्सी",
  "इक्यासी", "बयासी", "तिरासी", "चौरासी", "पचासी", "छियासी", "सत्तासी", "अट्ठासी", "नवासी", "नब्बे", "इक्यानवे", "बानवे", "तिरानवे", "चौरानवे", "पंचानवे", "छियानवे", "सत्तानवे", "अट्ठानवे", "निन्यानवे"];
var GUW = ["", "એક", "બે", "ત્રણ", "ચાર", "પાંચ", "છ", "સાત", "આઠ", "નવ", "દસ", "અગિયાર", "બાર", "તેર", "ચૌદ", "પંદર", "સોળ", "સત્તર", "અઢાર", "ઓગણીસ", "વીસ",
  "એકવીસ", "બાવીસ", "તેવીસ", "ચોવીસ", "પચ્ચીસ", "છવ્વીસ", "સત્તાવીસ", "અઠ્ઠાવીસ", "ઓગણત્રીસ", "ત્રીસ", "એકત્રીસ", "બત્રીસ", "તેત્રીસ", "ચોત્રીસ", "પાંત્રીસ", "છત્રીસ", "સાડત્રીસ", "આડત્રીસ", "ઓગણચાલીસ", "ચાલીસ",
  "એકતાલીસ", "બેતાલીસ", "ત્રેતાલીસ", "ચુમ્માલીસ", "પિસ્તાલીસ", "છેતાલીસ", "સુડતાલીસ", "અડતાલીસ", "ઓગણપચાસ", "પચાસ", "એકાવન", "બાવન", "ત્રેપન", "ચોપન", "પંચાવન", "છપ્પન", "સત્તાવન", "અઠ્ઠાવન", "ઓગણસાઠ", "સાઠ",
  "એકસઠ", "બાસઠ", "ત્રેસઠ", "ચોસઠ", "પાંસઠ", "છાસઠ", "સડસઠ", "અડસઠ", "અગણોસિત્તેર", "સિત્તેર", "એકોતેર", "બોતેર", "તોતેર", "ચુમોતેર", "પંચોતેર", "છોતેર", "સિત્યોતેર", "ઇઠ્યોતેર", "ઓગણએંસી", "એંસી",
  "એક્યાસી", "બ્યાસી", "ત્રાસી", "ચોર્યાસી", "પંચાસી", "છ્યાસી", "સત્યાસી", "અઠ્યાસી", "નેવ્યાસી", "નેવું", "એકાણું", "બાણું", "ત્રાણું", "ચોરાણું", "પંચાણું", "છન્નું", "સત્તાણું", "અઠ્ઠાણું", "નવ્વાણું"];
var GUH = ["", "સો", "બસો", "ત્રણસો", "ચારસો", "પાંચસો", "છસો", "સાતસો", "આઠસો", "નવસો"];
function numWords(v, L) {   /* 1..999 in language index L (0 en, 1 hi, 2 gu) */
  var h = Math.floor(v / 100), t = v % 100, out = [];
  if (L === 1) { if (h) out.push(HIW[h] + " सौ"); if (t) out.push(HIW[t]); }
  else if (L === 2) { if (h) out.push(h === 1 ? (t ? "એકસો" : "સો") : GUH[h]); if (t) out.push(GUW[t]); }
  else { if (h) out.push(EN1[h] + " hundred"); if (t) out.push(t < 20 ? EN1[t] : EN10[Math.floor(t / 10)] + (t % 10 ? " " + EN1[t % 10] : "")); }
  return out.join(" ");
}

/* the model: place values, places of each group, the unit pairs that the strip joins */
var UV = { thousand: 1e3, lakh: 1e5, million: 1e6, crore: 1e7, billion: 1e9, arab: 1e9 };
var PL = { i: ["ones", "thousand", "lakh", "crore", "arab"], t: ["ones", "thousand", "million", "billion"] };
var PAIR = { lakh: "million", million: "lakh", crore: "billion", billion: "crore" };
var TINT = [{ f: "#E3ECF6", s: "#4E81B6" }, { f: "#FFF3DA", s: "#C4841D" }, { f: "#E2F3E5", s: "#2E8540" }];
var CORALPALE = "#FCE4E0";
function uName(u) { return tr("u_" + u); }
function grpsOf(s, row) {   /* the groups of a digit string, left to right: Indian 3 then 2s, international 3s. a,b = digit range, j = place from the right */
  var pos = s.length, out = [], step = 3, j = 0, a;
  while (pos > 0) { a = Math.max(0, pos - step); out.unshift({ a: a, b: pos, str: s.slice(a, pos), j: j }); pos = a; j++; step = row === "i" ? 2 : 3; }
  return out;
}
function cutsOf(s, row) { return grpsOf(s, row).slice(1).map(function (x) { return x.a; }); }
function grpStr(s, row) { return grpsOf(s, row).map(function (x) { return x.str; }).join(","); }
function fmtAmt(n, u) {
  var p = fmt(n, 4).split("."), ip = p[0], row = (u === "lakh" || u === "crore" || u === "arab") ? "i" : "t";
  return (ip.length > 3 ? grpStr(ip, row) : ip) + (p[1] ? "." + p[1] : "");
}
function childGroups(w, row, N) {   /* the groups the child's own commas make (null while the number is not typed) */
  if (w.typed.length < N) return null;
  var cuts = (row === "i" ? w.ci : w.ct).slice().sort(function (x, y) { return x - y; }), b = [0].concat(cuts, [N]), out = [], i;
  for (i = 0; i < b.length - 1; i++) out.push({ a: b[i], b: b[i + 1], str: "", j: b.length - 2 - i });
  return out;
}
function sameSet(a, b) { return a.length === b.length && a.slice().sort(function (x, y) { return x - y; }).join() === b.slice().sort(function (x, y) { return x - y; }).join(); }
function rowOk(w, r, row) { return sameSet(row === "i" ? w.ci : w.ct, cutsOf(r.n, row)); }
function chunkOf(gp, row, u) {
  var v = parseInt(gp.str, 10); if (!v) return "";
  return numWords(v, LI[lang]) + (gp.j > 0 && u ? " " + uName(u) : "");
}
function fullWords(n, row) { return grpsOf(n, row).map(function (gp) { return chunkOf(gp, row, PL[row][gp.j]); }).filter(Boolean).join(" "); }
function hasZeroGroup(n) { return grpsOf(n, "i").concat(grpsOf(n, "t")).some(function (gp) { return gp.j > 0 && !parseInt(gp.str, 10); }); }
function selList(r) { var out = []; ["i", "t"].forEach(function (row) { grpsOf(r.n, row).forEach(function (gp) { if (gp.j > 0) out.push({ r: row, j: gp.j }); }); }); return out; }
function nextSel(r, w, afterKey) {
  var l = selList(r), at = -1, i;
  l.forEach(function (s, q) { if (s.r + s.j === afterKey) at = q; });
  for (i = at + 1; i < l.length; i++) if (!w.pl[l[i].r + l[i].j]) return l[i];
  for (i = 0; i < l.length; i++) if (!w.pl[l[i].r + l[i].j]) return l[i];
  return null;
}
function convTarget(r) { var u = PL.i[r.cv.j]; return { u: u, rung: UV[u] >= 1e9 ? "billion" : "million" }; }
function convInfo(r) {   /* the group to drag, and what it turns into */
  var gp = grpsOf(r.n, "i").filter(function (x) { return x.j === r.cv.j; })[0], T0 = convTarget(r), a = parseInt(gp.str, 10);
  return { gp: gp, a: a, u: T0.u, rung: T0.rung, cx: gp.a };
}
function convAmt(a, u, v) { return Math.round(a * UV[u] / UV[v] * 1e6) / 1e6; }
function signOf(x, y) { return x > y ? ">" : x < y ? "<" : "="; }
function cmpSignOf(r) { var c = r.cmp; return signOf(c.a.n * UV[c.a.u], c.b.n * UV[c.b.u]); }
function amtTxt(c) { return fmtAmt(c.n, c.u) + " " + uName(c.u); }
function rateOf(u) { return tr(UV[u] >= 1e9 || u === "crore" || u === "billion" ? "rateC" : "rateL"); }

var RR = [
  { n: "4050678", type: true, steps: ["gaps", "name", "convert"], cv: { j: 2 } },
  { n: "48121620", steps: ["gaps", "name", "convert"], cv: { j: 3 } },
  { n: "20022002", steps: ["gaps", "name", "convert"], cv: { j: 3 } },
  { n: "246813579", steps: ["gaps", "name", "compare"], cmp: { a: { n: 500, u: "lakh" }, b: { n: 5, u: "million" } } },
  { n: "345000543", steps: ["gaps", "name", "compare"], cmp: { a: { n: 3450, u: "lakh" }, b: { n: 345, u: "million" } } },
  { n: "1020304050", type: true, steps: ["gaps", "name", "compare"], cmp: { a: { n: 640, u: "crore" }, b: { n: 60, u: "billion" } } }
];
var G = {};   /* geometry of the last draw, for the pointer and for geo() */

/* ---- verbs ---- */
function typeDigit(d) { var w = S.w, r = roundOf(); if (!r.type || S.closed || w.typed.length >= r.n.length || (!w.typed && d === "0")) return; w.typed += d; sfx.tick(); }
function backspace() { var w = S.w; if (w.typed.length && !S.closed) { w.typed = w.typed.slice(0, -1); sfx.tick(); } }
function clearKp() { if (!S.closed) { S.w.typed = ""; sfx.tick(); } }
function toggleGap(row, k) {
  var w = S.w, r = roundOf(), a = row === "i" ? w.ci : w.ct, ix;
  if (w.typed.length < r.n.length) { say(tr("mTypeFirst", { n: r.n.length }), "miss"); return; }
  ix = a.indexOf(k); if (ix >= 0) a.splice(ix, 1); else { a.push(k); a.sort(function (x, y) { return x - y; }); }
  sfx.pop();
}
function selectGroup(row, j) { S.w.sel = { r: row, j: j }; sfx.tick(); }
function assignPlace(row, u) {
  var w = S.w, s = w.sel; if (!s || s.r !== row) return;
  w.pl[row + s.j] = u; delete w.bad[row + s.j]; sfx.tick(); w.sel = nextSel(roundOf(), w, row + s.j);
}
function setRung(u) { var w = S.w; w.cv.bad = null; w.cv.rung = u; w.cv.hold = false; w.cv.drag = false; sfx.pop(); }
function cmpConv(which) {
  var w = S.w, c = which === "a" ? w.ca : w.cb, nc = { n: convAmt(c.n, c.u, PAIR[c.u]), u: PAIR[c.u] };
  if (which === "a") w.ca = nc; else w.cb = nc;
  sfx.fold(); if (w.ca.u !== w.cb.u) w.sg = null;
}
function pickSign(s) { var w = S.w; if (w.ca.u !== w.cb.u) { softMiss(tr("mUnits")); return; } w.sg = s; sfx.tick(); }
function dropAt(x, y) {   /* a dragged group lands: on a rung of the international side, or back where it came from */
  var w = S.w, best = null, bd = 1e9;
  if (x < G.intlX - 40) { say(tr("mDrop"), "miss"); return; }
  ["billion", "million", "thousand"].forEach(function (u) { var d = Math.abs(y - G.rung.t[u][1]); if (d < bd) { bd = d; best = u; } });
  setRung(best);
}

/* ---- drawing ---- */
function layout(bw, bh, r) {
  var ZW = 440, X0 = 44, rowW = bw - 88 - ZW - 20, N = r.n.length, p = Math.min(112, rowW / N), blockH = (bh - 68 - 12) / 2;
  return { ZW: ZW, X0: X0, rowW: rowW, N: N, p: p, bW: Math.min(76, p - 34), bx: X0 + (rowW - N * p) / 2, blockH: blockH, off: Math.max(0, (blockH - 219) / 2),
    sx: bw - 44 - ZW, y0: [34, 34 + blockH + 12] };
}
function tagChip(g, cx, base, label, st) {
  var tw = Math.max(100, measure(label, T.micro) + 40), y = base - 36;
  el("rect", { x: cx - tw / 2, y: y, width: tw, height: 46, rx: 23, fill: st.f, stroke: st.s, "stroke-width": st.sw || 3, "stroke-dasharray": st.dash || null }, g);
  txt(g, label, cx, y + 23 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: st.ink || C.ink });
}
function drawRow(g, L, row, ri, r, w, id) {
  var N = L.N, p = L.p, bW = L.bW, y0 = L.y0[ri] + L.off, boxY = y0 + 44, cy = boxY + 30, tagBase = boxY + 60 + 43, wordBase = tagBase + 40;
  var named = id !== "gaps", gps = named ? grpsOf(r.n, row) : childGroups(w, row, N), cuts = named ? cutsOf(r.n, row) : (row === "i" ? w.ci : w.ct);
  var cap = tr(row === "i" ? "sysIn" : "sysInt"), col = row === "i" ? C.accentDark : C.warmDark, i, k;
  txt(g, cap, L.bx, y0 + 28, { size: "micro", fill: col });
  if (w.pat[row] && !rowOk(w, r, row)) txt(g, " · " + (row === "i" ? "3-2-2" : "3-3-3"), L.bx + measure(cap, T.micro) + 8, y0 + 28, { size: "micro", fill: C.coralDark });
  G.gaps = G.gaps || {}; G.gaps[row] = {}; G.grp = G.grp || {}; G.grp[row] = {}; G.tag = G.tag || {}; G.tag[row] = {}; G.boxY = cy;
  /* the tinted bands, one per group (group j from the right keeps one of three tints) */
  if (gps) gps.forEach(function (gp) {
    var sel = id === "name" && w.sel && w.sel.r === row && w.sel.j === gp.j, t = TINT[gp.j % 3], x1 = L.bx + gp.a * p + (p - bW) / 2 - 7, x2 = L.bx + gp.b * p - (p - bW) / 2 + 7;
    el("rect", { x: x1, y: boxY - 8, width: x2 - x1, height: 76, rx: 18, fill: sel ? C.warmPale : t.f, stroke: sel ? C.warm : t.s, "stroke-width": sel ? 6 : 2.5 }, g);
  });
  for (i = 0; i < N; i++) {
    var bx = L.bx + i * p + (p - bW) / 2;
    if (i < w.typed.length) {
      el("rect", { x: bx, y: boxY, width: bW, height: 60, rx: 14, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
      txt(g, w.typed.charAt(i), bx + bW / 2, cy + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink });
    } else el("rect", { x: bx, y: boxY, width: bW, height: 60, rx: 14, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "6 8" }, g);
  }
  cuts.forEach(function (c) { var cx0 = L.bx + c * p; el("circle", { cx: cx0, cy: cy + 16, r: 8, fill: C.brand }, g); el("path", { d: "M" + (cx0 + 5) + " " + (cy + 20) + " q2 12 -9 22", fill: "none", stroke: C.brand, "stroke-width": 6, "stroke-linecap": "round" }, g); });   /* the comma is drawn, not typed: it must never read as text colliding with a place word */
  if (id === "gaps") {
    for (k = 1; k < N; k++) (function (kk) {
      var x = L.bx + kk * p, has = cuts.indexOf(kk) >= 0, hz = grp(g, {});
      if (!has) el("line", { x1: x, y1: boxY + 6, x2: x, y2: boxY + 54, stroke: "#C9C2B0", "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, hz);
      el("rect", { x: x - 52, y: cy - 52, width: 104, height: 104, fill: "transparent" }, hz);
      mkTap(hz, "gap:" + row + ":" + kk, "gap " + kk, A(function () { toggleGap(row, kk); }), S.closed);
      G.gaps[row][kk] = [x, cy];
    })(k);
    el("line", { x1: L.bx, y1: wordBase - 12, x2: L.bx + N * p, y2: wordBase - 12, stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "3 10", "stroke-linecap": "round" }, g);
    return;
  }
  /* tags and group zones */
  var tok = id === "convert" && row === "i" && !S.closed ? convInfo(r) : null;
  gps.forEach(function (gp) {
    var cx = L.bx + (gp.a + gp.b) / 2 * p, key = row + gp.j, u = w.pl[key], isSel = id === "name" && w.sel && w.sel.r === row && w.sel.j === gp.j, bad = w.bad[key];
    G.grp[row][gp.j] = [cx, cy]; G.tag[row][gp.j] = [cx, tagBase - 13];
    if (gp.j === 0) return;
    var hiddenTag = tok && tok.gp.j === gp.j;
    if (hiddenTag) { el("rect", { x: cx - 60, y: tagBase - 36, width: 120, height: 46, rx: 23, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "5 8" }, g); }
    else {
      var t = TINT[gp.j % 3], st = bad ? { f: CORALPALE, s: C.coralDark, sw: 5 } : isSel ? { f: C.warmPale, s: C.warm, sw: 5 } : u ? { f: t.f, s: t.s } : { f: "#fff", s: C.accentLight, dash: "5 8", sw: 3 };
      tagChip(g, cx, tagBase, u ? uName(u) : "?", st);
    }
    if (id === "name" && !S.closed) {
      var zw = Math.max(TOUCH, (gp.b - gp.a) * p), zx1 = cx - zw / 2, zx2 = cx + zw / 2, zg = grp(g, {});
      el("rect", { x: zx1, y: boxY - 10, width: zx2 - zx1, height: tagBase + 14 - boxY + 10, fill: "transparent" }, zg);
      mkTap(zg, "grp:" + row + ":" + gp.j, "group " + gp.str, A(function () { selectGroup(row, gp.j); }), false);
    }
  });
  /* the words line fills from the named groups */
  var chunks = [], x = L.bx, ln = 0, lim = L.bx + N * p, allNamed = gps.every(function (gp) { return gp.j === 0 || !!w.pl[row + gp.j]; });
  gps.forEach(function (gp) {
    var key = row + gp.j, u = w.pl[key], t = gp.j === 0 ? (allNamed ? chunkOf(gp, row, null) : "") : (u ? chunkOf(gp, row, u) : "");
    if (t) chunks.push({ t: t, bad: !!w.bad[key] });
  });
  chunks.forEach(function (c) {
    var tw = measure(c.t, T.micro, REG);
    if (x > L.bx && x + tw > lim) { ln++; x = L.bx; }
    txt(g, c.t, x, wordBase + ln * 36, { size: "micro", weight: REG, fill: c.bad ? C.coralDark : C.ink });
    x += tw + measure(" ", T.micro, REG) + 2;
  });
}
function rungBox(g, x, cyy, wd, h, label, row, st, fn, dis) {
  var rg = grp(g, { class: dis ? "off" : (fn ? "btn" : null) }), col = row === "i" ? C.accent : C.warm, ink = row === "i" ? C.accentDark : C.warmDark;
  var fill = st === "bad" ? CORALPALE : st === "sel" ? (row === "i" ? C.accentPale : C.warmPale) : st === "good" ? C.goodPale : "#fff";
  el("rect", { class: "face", x: x, y: cyy - h / 2, width: wd, height: h, rx: 24, fill: fill, stroke: st === "bad" ? C.coralDark : st === "good" ? C.good : col, "stroke-width": st === "sel" || st === "bad" || st === "good" ? 6 : 3 }, rg);
  txt(rg, label, x + wd / 2, cyy + T.label * 0.35, { size: "label", anchor: "middle", fill: st === "good" ? C.goodDark : ink, maxw: wd - 20, sizes: ["label", "micro"] });
  if (fn || dis) { el("rect", { x: x, y: cyy - Math.max(h, TOUCH) / 2, width: wd, height: Math.max(h, TOUCH), fill: "transparent" }, rg); mkTap(rg, fn ? fn.id : "", label, fn ? A(fn.f) : null, dis); }
  return rg;
}
function stripDraw(g, bw, bh, r, w, id, L) {
  var sx = L.sx, ZW = L.ZW, hasRate = id !== "name", topH = hasRate ? 84 : 0, availH = bh - 68 - topH, pitch = Math.min(116, (availH + 12) / 4), rh = pitch - 12, cw = 176;
  var top = 34 + topH + (availH - (4 * pitch - 12)) / 2, cyy = [0, 1, 2, 3].map(function (q) { return top + rh / 2 + q * pitch; });
  var inX = sx, tX = sx + ZW - cw, pos = { i: { arab: cyy[0], crore: cyy[1], lakh: cyy[2], thousand: cyy[3] }, t: { billion: cyy[0], million: (cyy[1] + cyy[2]) / 2, thousand: cyy[3] } };
  G.rung = { i: {}, t: {} }; G.intlX = tX;
  [["arab", "billion", 0], ["crore", "million", 1], ["lakh", "million", 1], ["thousand", "thousand", 2]].forEach(function (j) {
    gline(g, [inX + cw, pos.i[j[0]]], [tX, pos.t[j[1]]], j[2] === 2 ? "#C9C2B0" : C.accentLight, 6);
  });
  /* the top of the strip: the two fixed rates, or the result of the drag */
  var cvOn = id === "convert" && w.cv.rung != null, hov = null;
  if (id === "convert" && w.cv.drag && G.L) { var best = 1e9; ["billion", "million", "thousand"].forEach(function (u) { var d = Math.abs(w.cv.y - pos.t[u]); if (w.cv.x >= tX - 40 && d < best && d < pitch / 2 + 6) { best = d; hov = u; } }); }
  if (hasRate && cvOn) {
    var ci = convInfo(r), okc = w.cv.rung === ci.rung, res = fmtAmt(ci.a, ci.u) + " " + uName(ci.u) + " = " + fmtAmt(convAmt(ci.a, ci.u, w.cv.rung), w.cv.rung) + " " + uName(w.cv.rung);
    pill2(g, sx, 40, ZW, 56, res, { size: "label", fill: okc && S.closed ? C.goodPale : C.warmPale, stroke: okc && S.closed ? C.good : C.warm, ink: okc && S.closed ? C.goodDark : C.warmDark });
  } else if (hasRate) {
    txt(g, tr("rateL"), sx + ZW / 2, 62, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: ZW, sizes: ["micro"] });
    txt(g, tr("rateC"), sx + ZW / 2, 100, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: ZW, sizes: ["micro"] });
  }
  var badU = { i: {}, t: {} };
  Object.keys(w.bad).forEach(function (key) { if (w.pl[key]) badU[key.charAt(0)][w.pl[key]] = true; });
  var used = id === "compare" ? [w.ca.u, w.cb.u] : [];
  ["arab", "crore", "lakh", "thousand"].forEach(function (u) {
    var y = pos.i[u], st = badU.i[u] ? "bad" : used.indexOf(u) >= 0 ? "sel" : "idle", fn = null, dis = false;
    if (id === "name") { dis = !(w.sel && w.sel.r === "i") || S.closed; if (!dis) fn = { id: "rung:i:" + u, f: function () { assignPlace("i", u); } }; }
    rungBox(g, inX, y, cw, rh, uName(u), "i", st, fn, id === "name" && dis);
    G.rung.i[u] = [inX + cw / 2, y];
  });
  ["billion", "million", "thousand"].forEach(function (u) {
    var y = pos.t[u], st = (badU.t[u] || (id === "convert" && w.cv.bad === u && w.cv.rung == null)) ? "bad" : (cvOn && w.cv.rung === u) ? (w.cv.rung === convInfo(r).rung && S.closed ? "good" : "sel") : (hov === u || used.indexOf(u) >= 0) ? "sel" : "idle", fn = null, dis = false;
    if (id === "name") { dis = !(w.sel && w.sel.r === "t") || S.closed; if (!dis) fn = { id: "rung:t:" + u, f: function () { assignPlace("t", u); } }; }
    if (id === "convert" && !S.closed) fn = { id: "rung:t:" + u, f: function () { if (w.cv.hold) setRung(u); else say(tr("sConv"), "info"); } };
    rungBox(g, tX, y, cw, rh, uName(u), "t", st, fn, id === "name" && dis);
    G.rung.t[u] = [tX + cw / 2, y];
  });
}
function keypadDraw(g, bw, bh, r, w) {
  var kx0 = bw - 44 - 440, ky0 = (bh - 328) / 2, keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "back", "clr"];
  G.keys = {};
  keys.forEach(function (key, q) {
    var kx = kx0 + (q % 4) * 112, ky = ky0 + Math.floor(q / 4) * 112; G.keys[key] = [kx + 52, ky + 52];
    if (key === "back") mkIconBtn(g, "k:back", "delete", kx, ky, 104, 104, function (gg, cx, cy, col) { el("path", { d: "M" + (cx + 20) + " " + (cy - 14) + " h-26 l-16 14 l16 14 h26 z M" + (cx - 2) + " " + (cy - 7) + " l14 14 M" + (cx + 12) + " " + (cy - 7) + " l-14 14", fill: "none", stroke: col, "stroke-width": 4.5, "stroke-linejoin": "round", "stroke-linecap": "round" }, gg); }, null, backspace, { kind: "ghost", disabled: S.closed });
    else if (key === "clr") mkIconBtn(g, "k:clr", "clear", kx, ky, 104, 104, function (gg, cx, cy, col) { el("path", { d: "M" + (cx - 14) + " " + (cy - 14) + " l28 28 M" + (cx + 14) + " " + (cy - 14) + " l-28 28", fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round" }, gg); }, null, clearKp, { kind: "ghost", disabled: S.closed });
    else bbtn(g, "k:" + key, key, kx, ky, 104, 104, key, function () { typeDigit(key); }, { kind: "ghost", size: "xl", disabled: S.closed });
  });
}
function amountCard(g, x, y, cardW, c, st) {
  var ink = (c.u === "lakh" || c.u === "crore") ? C.accentDark : C.warmDark, col = (c.u === "lakh" || c.u === "crore") ? C.accent : C.warm;
  el("rect", { x: x, y: y, width: cardW, height: 140, rx: 26, fill: "#fff", stroke: st === "good" ? C.good : col, "stroke-width": 5, filter: "url(#fCard)" }, g);
  txt(g, fmtAmt(c.n, c.u), x + cardW / 2, y + 62, { size: "xl", anchor: "middle", fill: C.ink, maxw: cardW - 30, sizes: ["xl", "prompt", "label"] });
  txt(g, uName(c.u), x + cardW / 2, y + 122, { size: "prompt", anchor: "middle", fill: ink, maxw: cardW - 30, sizes: ["prompt", "label"] });
}
function compareDraw(g, bw, bh, r, w, L) {
  var X0 = L.X0, mw = L.rowW, cardW = 320, y0 = Math.max(36, (bh - 376) / 2), same = w.ca.u === w.cb.u, midX = X0 + mw / 2, i;
  amountCard(g, X0, y0, cardW, w.ca); amountCard(g, X0 + mw - cardW, y0, cardW, w.cb);
  G.cv = {}; G.sign = {};
  [["a", X0], ["b", X0 + mw - cardW]].forEach(function (q) {
    var c = q[0] === "a" ? w.ca : w.cb;
    bbtn(g, "cv:" + q[0], "convert", q[1], y0 + 152, cardW, 104, tr("toU", { u: uName(PAIR[c.u]) }), function () { cmpConv(q[0]); }, { kind: "ghost", size: "prompt", disabled: S.closed });
    G.cv[q[0]] = [q[1] + cardW / 2, y0 + 152 + 52];
  });
  var sgn = w.sg, circ = grp(g, {});
  el("circle", { cx: midX, cy: y0 + 70, r: 62, fill: "#fff", stroke: sgn && S.closed ? C.good : same ? C.good : C.hair, "stroke-width": 5, "stroke-dasharray": same ? null : "6 9" }, circ);
  txt(circ, sgn || "?", midX, y0 + 70 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: sgn ? C.brand : C.hair });
  txt(g, tr(same ? "cmpSame" : "cmpDiff"), midX, y0 + 70 + 62 + 40, { size: "micro", weight: REG, anchor: "middle", fill: same ? C.goodDark : C.inkSoft, maxw: mw - 2 * cardW - 24, sizes: ["micro"] });
  var by = y0 + 152 + 104 + 16, sw = 150, sx0 = midX - (3 * sw + 28) / 2, truth = cmpSignOf(r);
  ["<", "=", ">"].forEach(function (s, q) {
    var isAns = S.closed && s === truth;
    bbtn(g, "sg:" + s, "sign " + s, sx0 + q * (sw + 14), by, sw, 104, s, function () { pickSign(s); }, { kind: isAns ? "good" : "ghost", selected: sgn === s && !isAns, size: "xl", disabled: S.closed, dim: false });
    G.sign[s] = [sx0 + q * (sw + 14) + sw / 2, by + 52];
  });
}
function tokenDraw(g, r, w, L) {
  if (S.closed || w.cv.rung != null) return;
  var ci = convInfo(r), pos = G.tag.i[ci.gp.j], label = ci.a + " " + uName(ci.u), tw = Math.max(150, measure(label, T.label) + 44);
  var cx = w.cv.drag ? w.cv.x : pos[0], cyy = w.cv.drag ? w.cv.y : pos[1], hh = grp(g, { "data-drag": "tok" });
  el("rect", { x: cx - tw / 2, y: cyy - 26, width: tw, height: 52, rx: 26, fill: w.cv.hold || w.cv.drag ? C.warmPale : C.accentPale, stroke: w.cv.hold || w.cv.drag ? C.warm : C.accent, "stroke-width": 5, filter: "url(#fCard)" }, hh);
  txt(hh, label, cx, cyy + T.label * 0.35, { size: "label", anchor: "middle", fill: C.accentDark });
  el("circle", { cx: cx, cy: cyy, r: 52, fill: "transparent" }, hh);
  G.tok = [cx, cyy];
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var w = { typed: r.type ? "" : r.n, ci: [], ct: [], pat: { i: false, t: false }, pl: {}, bad: {}, sel: null, cv: { rung: null, drag: false, hold: false, x: 0, y: 0 }, sg: null };
    if (r.cmp) { w.ca = { n: r.cmp.a.n, u: r.cmp.a.u }; w.cb = { n: r.cmp.b.n, u: r.cmp.b.u }; } else { w.ca = { n: 0, u: "lakh" }; w.cb = { n: 0, u: "lakh" }; }
    return w;
  },
  onStep: function (r, id, w) {
    if (id === "name" && !w.sel) w.sel = selList(r)[0] || null;
    later(2400, function () { if (S.screen === "walk" && !S.closed && stepId() === id && S.pill.kind === "good") { say(ENG.say(r, id, w)); invalidate(); } });   /* the praise stays a moment, then the step's own cue */
  },
  task: function (r, id) {
    if (id === "gaps") return r.type ? tr("tTypeGaps", { n: r.n }) : tr("tGaps");
    if (id === "name") return tr("tName");
    if (id === "convert") { var c = convInfo(r); return tr("tConv", { a: c.a, u: uName(c.u) }); }
    return tr("tCmp", { a: amtTxt(r.cmp.a), b: amtTxt(r.cmp.b) });
  },
  say: function (r, id) { return id === "gaps" ? tr(r.type ? "sTypeGaps" : "sGaps") : id === "name" ? tr("sName") : id === "convert" ? tr("sConv") : tr("sCmp"); },
  ready: function (r, id, w) {
    if (id === "gaps") return w.typed.length === r.n.length && w.ci.length > 0 && w.ct.length > 0;
    if (id === "name") return selList(r).every(function (s) { return !!w.pl[s.r + s.j]; });
    if (id === "convert") return w.cv.rung != null;
    return w.sg != null && w.ca.u === w.cb.u;
  },
  judge: function (r, id, w) {
    if (id === "gaps") {
      if (w.typed.replace(/^0+/, "") !== r.n) return { kind: "digits" };
      var oi = rowOk(w, r, "i"), ot = rowOk(w, r, "t");
      w.pat.i = !oi; w.pat.t = !ot;
      return oi && ot ? null : { kind: "rows", i: !oi, t: !ot };
    }
    if (id === "name") {
      var any = false; w.bad = {};
      selList(r).forEach(function (s) { if (w.pl[s.r + s.j] !== PL[s.r][s.j]) { w.bad[s.r + s.j] = true; any = true; } });
      return any ? { kind: "place" } : null;
    }
    if (id === "convert") { var ci = convInfo(r); if (w.cv.rung === ci.rung) return null; var bad = w.cv.rung; w.cv.rung = null; w.cv.bad = bad; return { kind: "rung", u: ci.u, bad: bad }; }
    return w.sg === cmpSignOf(r) ? null : { kind: "sign" };
  },
  reveal: function (r, id, w) {
    if (id === "gaps") { w.typed = r.n; w.ci = cutsOf(r.n, "i"); w.ct = cutsOf(r.n, "t"); w.pat = { i: false, t: false }; }
    if (id === "name") { selList(r).forEach(function (s) { w.pl[s.r + s.j] = PL[s.r][s.j]; }); w.bad = {}; w.sel = null; }
    if (id === "convert") { w.cv.rung = convInfo(r).rung; w.cv.drag = false; w.cv.hold = false; }
    if (id === "compare") { if (w.ca.u !== w.cb.u) { var c = w.ca; w.ca = { n: convAmt(c.n, c.u, PAIR[c.u]), u: PAIR[c.u] }; } w.sg = cmpSignOf(r); }
  },
  msg: function (r, id, kind, j) {
    if (id === "gaps") {
      if (kind === "right") return tr("rGaps");
      if (kind === "ans") return tr("ansGaps", { a: grpStr(r.n, "i"), b: grpStr(r.n, "t") });
      return j && j.kind === "digits" ? tr("mDigits") : j && j.i && j.t ? tr("mGapsB") : j && j.i ? tr("mGapsI") : tr("mGapsT");
    }
    if (id === "name") return kind === "right" ? tr(hasZeroGroup(r.n) ? "rNameZ" : "rName") : kind === "ans" ? tr("ansName") : tr("mName");
    if (id === "convert") {
      var c = convInfo(r), b = fmtAmt(convAmt(c.a, c.u, c.rung), c.rung);
      if (kind === "right") return tr("rConv", { a: c.a, u: uName(c.u), b: b, v: uName(c.rung) });
      if (kind === "ans") return tr("ansConv", { a: c.a, u: uName(c.u), b: b, v: uName(c.rung) });
      return tr("mConv", { u: uName(c.u) });
    }
    var cs = cmpSignOf(r), A0 = r.cmp.a, B0 = r.cmp.b, same = A0.u === B0.u, to = same ? A0 : { n: convAmt(A0.n, A0.u, B0.u), u: B0.u };
    if (kind === "right" || kind === "ans") return tr(kind === "right" ? "rCmp" : "ansCmp", { a: amtTxt(to), s: cs, b: amtTxt(B0) });
    return tr("mCmp");
  },
  hints: function (r, id) {
    if (id === "gaps") return [tr("hG1"), tr("hG2"), tr("hG3")];
    if (id === "name") return [tr("hN1"), tr("hN2"), tr("hN3")];
    if (id === "convert") { var c = convInfo(r); return [tr("hC1"), tr("hC2"), tr("hC3", { a: c.a, u: uName(c.u), b: fmtAmt(convAmt(c.a, c.u, c.rung), c.rung), v: uName(c.rung) })]; }
    var A0 = r.cmp.a, v = PAIR[A0.u];
    return [tr("hP1"), tr("hP2", { rate: rateOf(A0.u) }), tr("hP3", { a: fmtAmt(A0.n, A0.u), u: uName(A0.u), b: fmtAmt(convAmt(A0.n, A0.u, v), v), v: uName(v) })];
  },
  working: function (r) {
    var ls = [tr("wLine", { s: tr("sysIn"), a: grpStr(r.n, "i"), w: fullWords(r.n, "i") }), tr("wLine", { s: tr("sysInt"), a: grpStr(r.n, "t"), w: fullWords(r.n, "t") })];
    if (hasZeroGroup(r.n)) ls.push(tr("wZero"));
    if (r.cv) { var c = convInfo(r); ls.push(tr("wConv", { a: c.a, u: uName(c.u), b: fmtAmt(convAmt(c.a, c.u, c.rung), c.rung), v: uName(c.rung), rate: rateOf(c.u) })); }
    if (r.cmp) { var B0 = r.cmp.b, A0 = r.cmp.a, to = A0.u === B0.u ? A0 : { n: convAmt(A0.n, A0.u, B0.u), u: B0.u }; ls.push(tr("wCmp", { x: amtTxt(to), s: cmpSignOf(r), y: amtTxt(B0) })); }
    ls.push(tr("wSame")); return ls;
  },
  truth: function (r) { return grpStr(r.n, "i") + " | " + grpStr(r.n, "t"); },
  snap: function (r, w, id) {
    var wd = function (row) { return grpsOf(r.n, row).map(function (gp) { var u = w.pl[row + gp.j]; return gp.j === 0 ? chunkOf(gp, row, null) : (u ? chunkOf(gp, row, u) : ""); }).filter(Boolean).join(" "); };
    return { digits: w.typed, indianCommas: w.ci.slice(), internationalCommas: w.ct.slice(), indianWords: wd("i"), internationalWords: wd("t"), compareSign: w.sg, cardIndex: S.i };
  },
  solve: function (r, id, w) {
    if (id === "gaps") this.reveal(r, id, w);
    if (id === "name") this.reveal(r, id, w);
    if (id === "convert") w.cv.rung = convInfo(r).rung;
    if (id === "compare") this.reveal(r, id, w);
  },
  wrong: function (r, id, w) {
    if (id === "gaps") { w.typed = r.n; w.ci = cutsOf(r.n, "t"); w.ct = cutsOf(r.n, "i"); }
    if (id === "name") { selList(r).forEach(function (s) { w.pl[s.r + s.j] = PL[s.r][s.j === 1 ? 2 : 1]; }); w.sel = null; }
    if (id === "convert") w.cv.rung = "thousand";
    if (id === "compare") {
      if (w.ca.u !== w.cb.u) { var c = w.ca; w.ca = { n: convAmt(c.n, c.u, PAIR[c.u]), u: PAIR[c.u] }; }
      w.sg = cmpSignOf(r) === ">" ? "<" : ">";
    }
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w; if (stepId() !== "convert" || S.closed || w.cv.rung != null) return;
    if (kind === "down" && name === "tok") { w.cv.drag = true; w.cv.x = x; w.cv.y = y; }
    else if (kind === "move" && w.cv.drag) { w.cv.x = x; w.cv.y = y; }
    else if ((kind === "up" || kind === "cancel") && w.cv.drag) {
      w.cv.drag = false;
      if (kind === "up") { if (!moved) { w.cv.hold = !w.cv.hold; sfx.tick(); } else dropAt(x, y); }
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), L = layout(bw, bh, r);
    G.L = L; G.bw = bw; G.bh = bh; G.gaps = {}; G.grp = {}; G.tag = {}; G.keys = null; G.tok = null;
    if (id === "compare") compareDraw(g, bw, bh, r, w, L);
    else { drawRow(g, L, "i", 0, r, w, id); drawRow(g, L, "t", 1, r, w, id); }
    if (id === "gaps" && r.type) { G.rung = null; keypadDraw(g, bw, bh, r, w); } else stripDraw(g, bw, bh, r, w, id, L);
    if (id === "convert") tokenDraw(g, r, w, L);
  },
  geo: function () { var r = roundOf(), id = stepId(); return { id: id, n: r.n, gaps: G.gaps, grp: G.grp, tag: G.tag, rung: G.rung, keys: G.keys, tok: G.tok, cv: G.cv, sign: G.sign, intlX: G.intlX }; },
  pillKeys: { sTypeGaps: 0, sGaps: 0, sName: 0, sConv: 0, sCmp: 0, rGaps: 0, rName: 0, rNameZ: 0, rConv: { a: 40, u: "u_lakh", b: 4, v: "u_million" }, rCmp: { a: "50 million", s: ">", b: "5 million" },
    mDigits: 0, mGapsI: 0, mGapsT: 0, mGapsB: 0, mName: 0, mConv: { u: "u_lakh" }, mCmp: 0, mTypeFirst: { n: 10 }, mDrop: 0, mUnits: 0,
    ansGaps: { a: "1,02,03,04,050", b: "1,020,304,050" }, ansName: 0, ansConv: { a: 40, u: "u_lakh", b: 4, v: "u_million" }, ansCmp: { a: "50 million", s: ">", b: "5 million" },
    hG1: 0, hG2: 0, hG3: 0, hN1: 0, hN2: 0, hN3: 0, hC1: 0, hC2: 0, hC3: { a: 640, u: "u_crore", b: "6.4", v: "u_billion" }, hP1: 0, hP2: { rate: "rateC" }, hP3: { a: "3,450", u: "u_lakh", b: "345", v: "u_million" } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "system_converter" });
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
