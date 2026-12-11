// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch7_viral_newtools/class8_ch3_numeral_system_sorter.html ("Numeral System Sorter", M3.S24.T24.C148.2D1; the HTML's own id was class8_ch3_numeral_system_sorter).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S24.T24.C148.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Numeral System Sorter board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Numeral System Sorter"></svg>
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
/* Numeral System Sorter · M3.S24.T24.C148.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 3 A Story of Numbers.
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
var TOOL_ID = "M3.S24.T24.C148.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch3:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Numeral System Sorter
// KEY: numeral_system_sorter
// PICS: hero_numeral_sorter

/* NCERT Ganita Prakash Grade 8 ch 3 "A Story of Numbers": numeral systems differ in two independent ways.
   Learning object: a 2 x 2 sorting grid. Question 1: does the PLACE of a symbol decide its value? Question 2: is there a symbol that holds an EMPTY place?
   Every card writes the same quantity (125). Round 1 predicts, opens the cards and counts symbols; rounds 2-3 drag cards into the grid; rounds 4-5 run 87 + 78
   in a non-positional and in the positional card; round 6 names the property. Every written form is GENERATED from the quantity by the system's own rules. */
Object.assign(STR, {
  title: ["Numeral System Sorter", "अंक प्रणाली छँटाई", "અંક પદ્ધતિ છટણી"],
  blurb: ["One number, many ways to write it. Sort the cards.", "एक संख्या, लिखने के कई तरीके। कार्ड छाँटो।", "એક સંખ્યા, લખવાની ઘણી રીત. કાર્ડ છટણી કરો."],
  finishTitle: ["Numeral systems sorted by two questions", "दो सवालों से छाँटी गई अंक प्रणालियाँ", "બે પ્રશ્નોથી છટણી થયેલી અંક પદ્ધતિઓ"],
  sTally: ["Tally", "गिनती चिह्न", "ગણતરી ચિહ્ન"], sRoman: ["Roman", "रोमन", "રોમન"], sEgypt: ["Egyptian", "मिस्री", "ઇજિપ્તી"],
  sMeso: ["Mesopotamian", "मेसोपोटामियाई", "મેસોપોટેમિયન"], sHindu: ["Hindu", "हिंदू", "હિંદુ"], sMaya: ["Mayan", "माया", "માયા"], sChin: ["Chinese rod", "चीनी छड़", "ચીની સળી"],
  cnPnZ: ["No place value, no zero", "स्थानीय मान नहीं, शून्य नहीं", "સ્થાનકિંમત નહીં, શૂન્ય નહીં"], cPnZ: ["Place value, no zero", "स्थानीय मान है, शून्य नहीं", "સ્થાનકિંમત છે, શૂન્ય નહીં"],
  cnPZ: ["No place value, a zero", "स्थानीय मान नहीं, शून्य है", "સ્થાનકિંમત નહીં, શૂન્ય છે"], cPZ: ["Place value and a zero", "स्थानीय मान और शून्य", "સ્થાનકિંમત અને શૂન્ય"],
  aNoP: ["No place value", "स्थानीय मान नहीं", "સ્થાનકિંમત નહીં"], aP: ["Place value", "स्थानीय मान", "સ્થાનકિંમત"], aNoZ: ["No zero", "शून्य नहीं", "શૂન્ય નહીં"], aZ: ["A zero", "शून्य है", "શૂન્ય છે"],
  everyW: ["Every card writes {q}", "हर कार्ड {q} लिखता है", "દરેક કાર્ડ {q} લખે છે"], openedW: ["Opened {n} of {m}", "{m} में से {n} खुले", "{m} માંથી {n} ખૂલ્યાં"], sortedW: ["Sorted {n} of {m}", "{m} में से {n} छँटे", "{m} માંથી {n} છટાયાં"],
  symW: ["Symbols: {n}", "चिह्न: {n}", "ચિહ્ન: {n}"], valW: ["Value:", "मान:", "કિંમત:"], emptyW: ["Empty place:", "खाली स्थान:", "ખાલી સ્થાન:"],
  noSym: ["no symbol", "कोई चिह्न नहीं", "કોઈ ચિહ્ન નથી"], blankGap: ["a blank gap", "खाली जगह", "ખાલી જગ્યા"], markVal: ["Every mark is worth 1", "हर निशान का मान 1", "દરેક નિશાનની કિંમત 1"],
  tapOpen: ["Tap a card to open it.", "खोलने के लिए कार्ड दबाओ।", "ખોલવા માટે કાર્ડ ટેપ કરો."], 
  onesW: ["ones", "इकाई", "એકમ"], tensW: ["tens", "दहाई", "દશક"], hundredsW: ["hundreds", "सैकड़ा", "સેંકડા"], oneS: ["one", "इकाई", "એકમ"], tenS: ["ten", "दहाई", "દશક"], hundredS: ["hundred", "सैकड़ा", "સેંકડો"],
  tPick1: ["Predict: which system makes a long addition easiest?", "अनुमान लगाओ: किस प्रणाली में लंबा जोड़ सबसे आसान होगा?", "અનુમાન કરો: કઈ પદ્ધતિમાં લાંબો સરવાળો સૌથી સહેલો થશે?"],
  tOpen: ["Tap each card to open it. Count its symbols.", "हर कार्ड दबाकर खोलो। उसके चिह्न गिनो।", "દરેક કાર્ડ ટેપ કરીને ખોલો. તેના ચિહ્નો ગણો."],
  pA: ["Every card writes {q}. Which one shows the largest number?", "हर कार्ड {q} लिखता है। सबसे बड़ी संख्या कौन-सा दिखाता है?", "દરેક કાર્ડ {q} લખે છે. સૌથી મોટી સંખ્યા કયું બતાવે છે?"],
  tSort4: ["Drag each card into the cell that fits it.", "हर कार्ड को उसके सही खाने में खींचो।", "દરેક કાર્ડને તેના સાચા ખાનામાં ખેંચો."],
  tSort3: ["Three new cards on the shelf. Sort them too.", "अलमारी पर तीन नए कार्ड। इन्हें भी छाँटो।", "છાજલી પર ત્રણ નવાં કાર્ડ. એમને પણ છટણી કરો."],
  pB: ["Which cell holds the Mesopotamian card?", "मेसोपोटामियाई कार्ड किस खाने में है?", "મેસોપોટેમિયન કાર્ડ કયા ખાનામાં છે?"],
  pC: ["No card sits in \"{c}\". Why?", "\"{c}\" में कोई कार्ड नहीं है। क्यों?", "\"{c}\" માં કોઈ કાર્ડ નથી. કેમ?"],
  tAdd: ["In the {s} card add {w}. Swap until nothing can swap.", "{s} कार्ड में {w} जोड़ो। जब तक हो सके, बदलते जाओ।", "{s} કાર્ડમાં {w} ઉમેરો. બદલી શકાય ત્યાં સુધી બદલતા જાઓ."],
  pD: ["How many swaps did the Roman card need?", "रोमन कार्ड में कितने बदलाव लगे?", "રોમન કાર્ડમાં કેટલા બદલાવ થયા?"],
  pE: ["How many carries did the Hindu columns need?", "हिंदू स्तंभों में कितनी बार हासिल गया?", "હિંદુ સ્તંભોમાં કેટલી વાર હાથના આવ્યા?"],
  pF: ["Which makes a long addition easiest?", "लंबा जोड़ किससे सबसे आसान होता है?", "લાંબો સરવાળો શાનાથી સૌથી સહેલો થાય?"],
  pG: ["\"Easiest, because we know it.\" Which property is that?", "\"सबसे आसान, क्योंकि हम इसे जानते हैं।\" यह कौन-सा गुण है?", "\"સૌથી સહેલું, કારણ કે આપણે તે જાણીએ છીએ.\" આ કયો ગુણ છે?"],
  oNone: ["None: all are {q}", "कोई नहीं: सब {q}", "એકે નહીં: બધાં {q}"], oWhyA: ["Zero needs places", "शून्य को स्थान चाहिए", "શૂન્યને સ્થાન જોઈએ"], oWhyB: ["Zero is too hard", "शून्य बहुत कठिन है", "શૂન્ય બહુ અઘરું છે"], oWhyC: ["The cards ran out", "कार्ड कम पड़ गए", "કાર્ડ ખૂટી ગયાં"],
  oBoth: ["Place value and zero", "स्थानीय मान और शून्य", "સ્થાનકિંમત અને શૂન્ય"], oShort: ["Shortest writing", "सबसे छोटा लेखन", "સૌથી ટૂંકું લખાણ"], oOld: ["Being the oldest", "सबसे पुराना होना", "સૌથી જૂનું હોવું"],
  oPlace: ["Place value", "स्थानीय मान", "સ્થાનકિંમત"], oZero: ["The zero", "शून्य", "શૂન્ય"], oHabit: ["Neither: habit", "दोनों नहीं: आदत", "બેમાંથી નહીં: ટેવ"],
  sayOpen: ["Tap a card. Watch it write {q}.", "कार्ड दबाओ। उसे {q} लिखते देखो।", "કાર્ડ ટેપ કરો. તેને {q} લખતું જુઓ."], saySort: ["Ask two questions, then drag the card.", "दो सवाल पूछो, फिर कार्ड खींचो।", "બે પ્રશ્ન પૂછો, પછી કાર્ડ ખેંચો."],
  sayAddR: ["The letters do not line up. Pool, then swap.", "अक्षर कतार में नहीं आते। मिलाओ, फिर बदलो।", "અક્ષરો હરોળમાં નથી આવતા. ભેગા કરો, પછી બદલો."], sayAddH: ["Columns line up. Add, then carry left.", "स्तंभ कतार में हैं। जोड़ो, बाएँ ले जाओ।", "સ્તંભ હરોળમાં છે. ઉમેરો, ડાબે લઈ જાઓ."],
  sayPick: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  mOpened: ["{s}: {n} symbols for {q}.", "{s}: {q} के लिए {n} चिह्न।", "{s}: {q} માટે {n} ચિહ્ન."], mFits: ["Fits! {c}.", "सही! {c}।", "બરાબર! {c}."],
  mPlaceYes: ["In this card, place sets a symbol's value.", "इस कार्ड में स्थान से चिह्न का मान तय होता है।", "આ કાર્ડમાં સ્થાનથી ચિહ્નની કિંમત નક્કી થાય છે."],
  mPlaceNo: ["Its symbols mean the same in any place.", "इसके चिह्न हर स्थान पर एक-सा मान रखते हैं।", "તેના ચિહ્નો દરેક સ્થાને સરખી કિંમત ધરાવે છે."],
  mZeroYes: ["This card has a symbol for an empty place.", "इस कार्ड में खाली स्थान के लिए चिह्न है।", "આ કાર્ડમાં ખાલી સ્થાન માટે ચિહ્ન છે."],
  mZeroNo: ["This card has no symbol for an empty place.", "इस कार्ड में खाली स्थान का कोई चिह्न नहीं।", "આ કાર્ડમાં ખાલી સ્થાનનું કોઈ ચિહ્ન નથી."],
  mDropOut: ["Drop the card inside a cell.", "कार्ड को किसी खाने में छोड़ो।", "કાર્ડને કોઈ ખાનામાં છોડો."], mSwap: ["{n} {a} swapped for {b}.", "{n} {a} बदलकर {b} बना।", "{n} {a} બદલીને {b} બન્યું."],
  rPickP: ["We will test that guess!", "इस अनुमान को परखेंगे!", "આ અનુમાન ચકાસીશું!"], mPickP: ["Keep a guess in mind. Try again.", "एक अनुमान सोचो। फिर कोशिश करो।", "એક અનુમાન વિચારો. ફરી પ્રયત્ન કરો."], ansPickP: ["Hindu is our guess. We will test it.", "हिंदू हमारा अनुमान है। इसे परखेंगे।", "હિંદુ આપણું અનુમાન છે. તેને ચકાસીશું."],
  rOpen: ["All open. One number, different writing.", "सब खुल गए। एक संख्या, अलग लिखावट।", "બધાં ખૂલ્યાં. એક સંખ્યા, જુદું લખાણ."], rPickA: ["Right! The writing changes, not the number.", "सही! लिखावट बदलती है, संख्या नहीं।", "સાચું! લખાણ બદલાય છે, સંખ્યા નહીં."],
  rSort: ["All sorted. Two questions did it.", "सब छँट गए। दो सवालों से हुआ।", "બધાં છટાયાં. બે પ્રશ્નોથી થયું."], rSort3: ["Seven cards sorted. One cell stays empty.", "सात कार्ड छँटे। एक खाना खाली रहा।", "સાત કાર્ડ છટાયાં. એક ખાનું ખાલી રહ્યું."], missSort: ["Place every card first.", "पहले हर कार्ड रखो।", "પહેલાં દરેક કાર્ડ મૂકો."],
  rPickB: ["Right! Place value but no zero.", "सही! स्थानीय मान है, शून्य नहीं।", "સાચું! સ્થાનકિંમત છે, શૂન્ય નહીં."], rPickC: ["Right! A zero needs places to hold.", "सही! शून्य को थामने के लिए स्थान चाहिए।", "સાચું! શૂન્યને સાચવવા સ્થાન જોઈએ."],
  rAdd: ["Done: you made {w}.", "हो गया: आपने {w} बनाया।", "થઈ ગયું: તમે {w} બનાવ્યું."], chainW: ["Each arrow is one step up.", "हर तीर एक कदम ऊपर है।", "દરેક તીર એક પગથિયું ઉપર છે."], missAdd: ["Check the total again.", "कुल फिर जाँचो।", "કુલ ફરી તપાસો."], ansAdd: ["Here is the finished sum.", "यह रहा पूरा जोड़।", "આ રહ્યો પૂરો સરવાળો."],
  rPickD: ["Right! Each swap went up one size.", "सही! हर बदलाव एक आकार ऊपर गया।", "સાચું! દરેક બદલાવ એક કદ ઉપર ગયો."], rPickE: ["Right! Each carry moved one column left.", "सही! हर हासिल एक स्तंभ बाएँ गया।", "સાચું! દરેક હાથનો એક સ્તંભ ડાબે ગયો."],
  rPickF: ["Right! Columns need both.", "सही! स्तंभों को दोनों चाहिए।", "સાચું! સ્તંભોને બંને જોઈએ."], rPickG: ["Right! Habit is not a property.", "सही! आदत कोई गुण नहीं है।", "સાચું! ટેવ કોઈ ગુણ નથી."],
  rPick: ["Right! That is the idea.", "सही! यही विचार है।", "સાચું! આ જ વિચાર છે."], missPick: ["Look at the cards again.", "कार्डों को फिर देखो।", "કાર્ડ ફરી જુઓ."], ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hLook: ["Look at the cards on the board again.", "बोर्ड पर कार्ड फिर से देखो।", "બોર્ડ પરનાં કાર્ડ ફરી જુઓ."],
  hP2: ["Think how you add 87 + 78 by hand.", "सोचो 87 + 78 हाथ से कैसे जोड़ते हैं।", "વિચારો 87 + 78 હાથથી કેવી રીતે ઉમેરાય."], hP3: ["Which writing could use columns and carries?", "किस लिखावट में स्तंभ और हासिल चल सकते हैं?", "કયા લખાણમાં સ્તંભ અને હાથના ચાલી શકે?"],
  hA2: ["Read the number each card writes.", "हर कार्ड की लिखी संख्या पढ़ो।", "દરેક કાર્ડે લખેલી સંખ્યા વાંચો."], hA3: ["A longer writing is not a bigger number.", "लंबी लिखावट बड़ी संख्या नहीं होती।", "લાંબું લખાણ મોટી સંખ્યા નથી."],
  hOp1: ["Tap a card. Symbols appear one by one.", "कार्ड दबाओ। चिह्न एक-एक करके आते हैं।", "કાર્ડ ટેપ કરો. ચિહ્નો એક પછી એક આવે છે."], hOp2: ["Read the value under each symbol.", "हर चिह्न के नीचे उसका मान पढ़ो।", "દરેક ચિહ્ન નીચે તેની કિંમત વાંચો."], hOp3: ["Open every card on the table.", "मेज़ के हर कार्ड को खोलो।", "ટેબલ પરનું દરેક કાર્ડ ખોલો."],
  hSo1: ["Does a symbol's place change its value?", "क्या चिह्न के स्थान से उसका मान बदलता है?", "શું ચિહ્નના સ્થાનથી તેની કિંમત બદલાય છે?"], hSo2: ["Is there a symbol for an empty place?", "क्या खाली स्थान के लिए कोई चिह्न है?", "શું ખાલી સ્થાન માટે કોઈ ચિહ્ન છે?"], hSo3: ["Use both answers to pick the cell.", "दोनों उत्तरों से खाना चुनो।", "બંને જવાબોથી ખાનું પસંદ કરો."],
  hAd1: ["Find a column with enough symbols.", "ऐसा स्तंभ ढूँढो जिसमें काफ़ी चिह्न हों।", "પૂરતાં ચિહ્નોવાળો સ્તંભ શોધો."], hAdR2: ["Five I's make one V. Press the button.", "पाँच I मिलकर एक V बनते हैं। बटन दबाओ।", "પાંચ I મળીને એક V બને. બટન દબાવો."], hAdR3: ["Swap up from the right until none can swap.", "दाईं ओर से बदलते जाओ, जब तक रुक न जाओ।", "જમણેથી બદલતા જાઓ, અટકી ન જાઓ ત્યાં સુધી."],
  hAdH2: ["Ten ones make one ten. Press the button.", "दस इकाई मिलकर एक दहाई बनती हैं। बटन दबाओ।", "દસ એકમ મળીને એક દશક બને. બટન દબાવો."], hAdH3: ["Carry left: ones first, then tens.", "पहले इकाई, फिर दहाई, बाएँ ले जाओ।", "પહેલાં એકમ, પછી દશક, ડાબે લઈ જાઓ."],
  hB2: ["Does the card show a symbol for an empty place?", "क्या कार्ड में खाली स्थान का चिह्न है?", "શું કાર્ડમાં ખાલી સ્થાનનું ચિહ્ન છે?"], hB3: ["Find where you placed it on the grid.", "ग्रिड पर देखो उसे कहाँ रखा था।", "ગ્રિડ પર જુઓ તેને ક્યાં મૂક્યું હતું."],
  hC2: ["What does a zero hold open?", "शून्य किसे खाली थामे रखता है?", "શૂન્ય શું ખાલી સાચવે છે?"], hC3: ["With no columns, is there anything to hold?", "स्तंभ न हों तो थामने को क्या है?", "સ્તંભ ન હોય તો સાચવવા શું છે?"],
  hD2: ["Count how many swap buttons you pressed.", "गिनो कि बदलने के कितने बटन दबाए।", "ગણો કે બદલવાનાં કેટલાં બટન દબાવ્યાં."], hD3: ["I to V, V to X, X to L, L to C.", "I से V, V से X, X से L, L से C।", "I થી V, V થી X, X થી L, L થી C."],
  hE2: ["Count the times a ten moved left.", "गिनो कि कितनी बार दस बाएँ गया।", "ગણો કે કેટલી વાર દસ ડાબે ગયા."], hE3: ["Ones to tens, then tens to hundreds.", "इकाई से दहाई, फिर दहाई से सैकड़ा।", "એકમથી દશક, પછી દશકથી સેંકડા."],
  hF2: ["Which one let digits stand in columns?", "किसमें अंक स्तंभों में खड़े हो पाए?", "કોનાથી અંકો સ્તંભમાં ઊભા રહી શક્યા?"], hF3: ["Columns need a place rule and a zero.", "स्तंभों को स्थान का नियम और शून्य चाहिए।", "સ્તંભોને સ્થાનનો નિયમ અને શૂન્ય જોઈએ."],
  hG2: ["Is it about the place of a symbol?", "क्या यह चिह्न के स्थान की बात है?", "શું આ ચિહ્નના સ્થાનની વાત છે?"], hG3: ["Is it about a symbol for an empty place?", "क्या यह खाली स्थान के चिह्न की बात है?", "શું આ ખાલી સ્થાનના ચિહ્નની વાત છે?"],
  wk1a: ["Four cards write the same number, {q}.", "चार कार्ड एक ही संख्या {q} लिखते हैं।", "ચાર કાર્ડ એક જ સંખ્યા {q} લખે છે."], wk1b: ["A longer writing is not a bigger number.", "लंबी लिखावट बड़ी संख्या नहीं होती।", "લાંબું લખાણ મોટી સંખ્યા નથી."],
  wk2a: ["Ask two questions: does place set the value? Is there a zero?", "दो सवाल पूछो: क्या स्थान से मान तय होता है? क्या शून्य है?", "બે પ્રશ્ન પૂછો: શું સ્થાનથી કિંમત નક્કી થાય છે? શું શૂન્ય છે?"], wk2b: ["Those two answers name the cell.", "उन दो उत्तरों से खाने का नाम बनता है।", "એ બે જવાબોથી ખાનાનું નામ બને છે."],
  wk3a: ["The cell with no place value and a zero stays empty.", "स्थानीय मान नहीं और शून्य है, वाला खाना खाली रहता है।", "સ્થાનકિંમત નહીં અને શૂન્ય છે, એ ખાનું ખાલી રહે છે."], wk3b: ["A zero needs places to hold open.", "शून्य को थामने के लिए स्थान चाहिए।", "શૂન્યને સાચવવા સ્થાન જોઈએ."],
  wk4a: ["Roman symbols pool, then swap up a size.", "रोमन चिह्न मिलते हैं, फिर बड़े आकार में बदलते हैं।", "રોમન ચિહ્નો ભેગાં થાય છે, પછી મોટા કદમાં બદલાય છે."], wk4b: ["Nothing lines up in columns.", "कुछ भी स्तंभों में कतार में नहीं आता।", "કંઈ પણ સ્તંભમાં હરોળમાં આવતું નથી."],
  wk5a: ["Hindu digits add in columns.", "हिंदू अंक स्तंभों में जुड़ते हैं।", "હિંદુ અંકો સ્તંભમાં ઉમેરાય છે."], wk5b: ["Each carry moves one column left.", "हर हासिल एक स्तंभ बाएँ जाता है।", "દરેક હાથનો એક સ્તંભ ડાબે જાય છે."],
  wk6a: ["Columns need place value and a zero.", "स्तंभों को स्थानीय मान और शून्य चाहिए।", "સ્તંભોને સ્થાનકિંમત અને શૂન્ય જોઈએ."], wk6b: ["Habit is not a property of a system.", "आदत प्रणाली का गुण नहीं है।", "ટેવ પદ્ધતિનો ગુણ નથી."]
});

var NQ = 125, NA = 87, NB = 78, CHT = 104;
var SYS = {
  tally: { nm: "sTally", pos: 0, zero: 0, zg: "none" }, roman: { nm: "sRoman", pos: 0, zero: 0, zg: "none" }, egypt: { nm: "sEgypt", pos: 0, zero: 0, zg: "none" },
  meso: { nm: "sMeso", pos: 1, zero: 0, zg: "gap" }, chin: { nm: "sChin", pos: 1, zero: 0, zg: "gap" }, maya: { nm: "sMaya", pos: 1, zero: 1, zg: "shell" }, hindu: { nm: "sHindu", pos: 1, zero: 1, zg: "zero" }
};
var CELLS = ["cnPnZ", "cPnZ", "cnPZ", "cPZ"];   /* cell index = zero * 2 + place value */
var ADDC = {
  roman: [{ g: "C", v: 100, n: 0 }, { g: "L", v: 50, n: 2 }, { g: "X", v: 10, n: 5 }, { g: "V", v: 5, n: 2 }, { g: "I", v: 1, n: 5 }],
  hindu: [{ g: "hundredsW", s: "hundredS", v: 100, n: 0 }, { g: "tensW", s: "tenS", v: 10, n: 10 }, { g: "onesW", s: "oneS", v: 1, n: 10 }]
};
var CG = { slots: {}, cells: [] };
function cellOf(k) { return SYS[k].pos + 2 * SYS[k].zero; }

/* ---- the systems' own rules: a quantity -> groups of symbols ---- */
function digs(q, b) { var d = []; while (q > 0) { d.unshift(q % b); q = Math.floor(q / b); } return d.length ? d : [0]; }
function rep(k, n) { var a = [], i; for (i = 0; i < n; i++) a.push(k); return a; }
function nsWrite(sys, q) {   /* -> [{ t: [symbol kinds], v: the value this group stands for, o: rod direction, blank: an empty place }] */
  var gs = [], d = digs(q, sys === "meso" ? 60 : sys === "maya" ? 20 : 10), n = d.length;
  if (sys === "roman") { [[1000, "M"], [500, "D"], [100, "C"], [50, "L"], [10, "X"], [5, "V"], [1, "I"]].forEach(function (u) { while (q >= u[0]) { gs.push({ t: [u[1]], v: u[0] }); q -= u[0]; } }); return gs; }
  if (sys === "egypt") { [[100, "coil"], [10, "heel"], [1, "stroke"]].forEach(function (u) { var c = Math.floor(q / u[0]) % 10; if (c) gs.push({ t: rep(u[1], c), v: c * u[0] }); }); return gs; }
  d.forEach(function (x, i) {
    var p = n - 1 - i, base = sys === "meso" ? 60 : sys === "maya" ? 20 : 10, v = x * Math.pow(base, p);
    if (sys === "hindu") gs.push({ t: [String(x)], v: v });
    else if (sys === "meso") gs.push(x ? { t: rep("wT", Math.floor(x / 10)).concat(rep("wV", x % 10)), v: v } : { t: [], v: 0, blank: 1 });
    else if (sys === "maya") gs.push(x ? { t: rep("dot", x % 5).concat(rep("bar", Math.floor(x / 5))), v: v } : { t: ["shell"], v: 0 });
    else gs.push(x ? { t: (x > 5 ? ["x"] : []).concat(rep("r", x > 5 ? x - 5 : x)), v: v, o: p % 2 ? "H" : "V" } : { t: [], v: 0, blank: 1, o: p % 2 ? "H" : "V" });
  });
  return gs;
}
function nsCount(sys) { return sys === "tally" ? NQ : nsWrite(sys, NQ).reduce(function (a, gr) { return a + gr.t.length; }, 0); }
function nsGroup(g, sys, gr, x, cy, h, k0, ks, ink) {   /* draws one group, left edge x, centred on cy; symbols with global index >= ks are not drawn yet; returns the width */
  var t = gr.t, n = t.length, i, cx, sw = Math.max(2.5, h * 0.11);
  function on(j) { return k0 + j < ks; }
  if (sys === "roman" || sys === "hindu") {
    var fs = Math.max(40, h * 0.95), tw = measure(t[0], fs) + 6;
    if (on(0)) txt(g, t[0], x + tw / 2, cy + fs * 0.35, { anchor: "middle", fill: ink }).setAttribute("font-size", fs);
    return tw;
  }
  if (sys === "egypt") {
    var u = t[0] === "coil" ? h * 0.9 : t[0] === "heel" ? h * 0.72 : h * 0.3;
    for (i = 0; i < n; i++) if (on(i)) {
      cx = x + u * i + u / 2;
      if (t[0] === "stroke") gline(g, [cx, cy - h * 0.42], [cx, cy + h * 0.42], ink, sw);
      else if (t[0] === "heel") el("path", { d: "M" + (cx - h * 0.26) + " " + (cy + h * 0.42) + " V" + (cy - h * 0.06) + " Q" + (cx - h * 0.26) + " " + (cy - h * 0.42) + " " + cx + " " + (cy - h * 0.42) + " Q" + (cx + h * 0.26) + " " + (cy - h * 0.42) + " " + (cx + h * 0.26) + " " + (cy - h * 0.06) + " V" + (cy + h * 0.42), fill: "none", stroke: ink, "stroke-width": sw, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      else { var sp = [], a; for (a = 0; a <= 18; a += 0.6) sp.push([cx + (h * 0.04 + h * 0.4 * a / 18) * Math.cos(a), cy + (h * 0.04 + h * 0.4 * a / 18) * Math.sin(a)]); el("path", { d: pathOf(sp, true), fill: "none", stroke: ink, "stroke-width": sw, "stroke-linecap": "round" }, g); }
    }
    return u * n;
  }
  if (sys === "meso") {
    var xx = x;
    for (i = 0; i < n; i++) {
      var wt = t[i] === "wT" ? h * 0.62 : h * 0.4; cx = xx + wt / 2;
      if (on(i)) el("path", { d: pathOf(t[i] === "wT" ? [[cx + h * 0.26, cy - h * 0.26], [cx - h * 0.26, cy], [cx + h * 0.26, cy + h * 0.26]] : [[cx - h * 0.15, cy - h * 0.4], [cx + h * 0.15, cy - h * 0.4], [cx, cy + h * 0.4]]), fill: ink, stroke: ink, "stroke-width": 2, "stroke-linejoin": "round" }, g);
      xx += wt;
    }
    return n ? xx - x : h * 0.5;
  }
  if (sys === "maya") {
    var wd = h * 0.9;
    if (t[0] === "shell") { if (on(0)) { el("ellipse", { cx: x + wd / 2, cy: cy, rx: h * 0.36, ry: h * 0.22, fill: "none", stroke: ink, "stroke-width": sw }, g); gline(g, [x + wd / 2 - h * 0.3, cy], [x + wd / 2 + h * 0.3, cy], ink, sw * 0.7); } return wd; }
    var nd = t.filter(function (q) { return q === "dot"; }).length, nb = t.filter(function (q) { return q === "bar"; }).length, rh = h * 0.27, y0 = cy - ((nd ? 1 : 0) + nb) * rh / 2, j = 0;
    if (nd) { for (i = 0; i < nd; i++) { if (on(j)) el("circle", { cx: x + wd / 2 + (i - (nd - 1) / 2) * h * 0.26, cy: y0 + rh / 2, r: h * 0.09, fill: ink }, g); j++; } y0 += rh; }
    for (i = 0; i < nb; i++) { if (on(j)) el("rect", { x: x + wd * 0.06, y: y0 + i * rh + rh * 0.12, width: wd * 0.88, height: rh * 0.7, rx: rh * 0.2, fill: ink }, g); j++; }
    return wd;
  }
  /* Chinese rods: units are upright rods, tens are lying rods, and so on; a crossbar means 5 */
  var vert = gr.o === "V", wd2 = vert ? Math.max(h * 0.5, n * h * 0.2 + h * 0.12) : h * 0.9, cross = t[0] === "x";
  if (!n) return h * 0.5;
  t.forEach(function (q, idx) {
    if (!on(idx)) return;
    if (q === "x") { if (vert) gline(g, [x + h * 0.06, cy - h * 0.42], [x + wd2 - h * 0.06, cy - h * 0.42], ink, sw); else gline(g, [x + h * 0.06, cy - h * 0.42], [x + h * 0.06, cy + h * 0.42], ink, sw); }
    else {
      var m = idx - (cross ? 1 : 0), c = n - (cross ? 1 : 0);
      if (vert) { var rx = x + wd2 / 2 + (m - (c - 1) / 2) * h * 0.2; gline(g, [rx, cy - (cross ? 0.3 : 0.42) * h], [rx, cy + h * 0.42], ink, sw); }
      else { var ry = cy + (m - (c - 1) / 2) * h * 0.2; gline(g, [x + (cross ? 0.18 : 0.06) * h, ry], [x + wd2 - h * 0.06, ry], ink, sw); }
    }
  });
  return wd2;
}
function nsLine(g, sys, q, cx, cy, h, o) {   /* the quantity written in a system, centred on (cx, cy); o.ks = how many symbols are drawn so far */
  o = o || {}; var gs = nsWrite(sys, q), gap = h * 0.32, tmp = el("g"), k = 0, out = [];
  var ws = gs.map(function (gr) { return nsGroup(tmp, sys, gr, 0, 0, h, 0, -1, "#000"); });
  var tot = ws.reduce(function (a, b) { return a + b; }, 0) + gap * (gs.length - 1), x = cx - tot / 2;
  gs.forEach(function (gr, i) { nsGroup(g, sys, gr, x, cy, h, k, o.ks == null ? 1e9 : o.ks, o.ink || C.ink); out.push({ cx: x + ws[i] / 2, v: gr.v, blank: gr.blank }); x += ws[i] + gap; k += gr.t.length; });
  return { tot: tot, gs: out };
}
function nsTally(g, n, x, y, w, h, ks, ink) {   /* n marks in bunches of five (four uprights and a slash), in two rows */
  var nb = Math.ceil(n / 5), rows = h >= 36 ? 2 : 1, per = Math.ceil(nb / rows), pitch = Math.min(w / per, 70), bw2 = pitch * 0.78, rh = h / rows, sw = clampN(rh * 0.1, 2.5, 6), b, j, bx, by, m;
  x += (w - pitch * per) / 2;
  for (b = 0; b < nb; b++) {
    bx = x + (b % per) * pitch; by = y + Math.floor(b / per) * rh; m = Math.min(5, n - b * 5);
    for (j = 0; j < m; j++) if (b * 5 + j < ks) {
      if (j < 4) gline(g, [bx + (j + 0.5) * bw2 / 4.4, by + rh * 0.1], [bx + (j + 0.5) * bw2 / 4.4, by + rh * 0.9], ink, sw);
      else gline(g, [bx - bw2 * 0.04, by + rh * 0.78], [bx + bw2 * 1.02, by + rh * 0.22], ink, sw);
    }
  }
}
function nsMini(g, key, cx, cy, maxW) {   /* the quantity written small, for a card face (at most 40 units tall) */
  if (key === "tally") { var tw = Math.min(maxW, 270); nsTally(g, NQ, cx - tw / 2, cy - 20, tw, 40, 1e9, C.ink); return; }
  nsLine(g, key, NQ, cx, cy, 36, { ink: C.ink });
}
function nsCard(g, key, x, y, w, o) {   /* a card: the system's name and the quantity written in that system */
  o = o || {};
  el("rect", { x: x + 4, y: y + 6, width: w, height: CHT, rx: 22, fill: "#1D2330", "fill-opacity": 0.1 }, g);
  el("rect", { x: x, y: y, width: w, height: CHT, rx: 22, fill: o.fill || "#fff", stroke: o.stroke || C.hair, "stroke-width": o.sw || 3 }, g);
  txt(g, tr(SYS[key].nm), x + w / 2, y + 38, { anchor: "middle", fill: C.accentDark, maxw: w - 24, sizes: ["label", "micro"] });
  nsMini(g, key, x + w / 2, y + 76, w - 36);
}

/* ---- the add machine: pool the symbols of two numerals, swap a full set for one of the next size ---- */
function addStr(sys, q) { return sys === "roman" ? nsWrite("roman", q).map(function (gr) { return gr.t[0]; }).join("") : String(q); }
function poolOf(sys) {
  var cols = ADDC[sys], cnt = cols.map(function () { return 0; });
  [NA, NB].forEach(function (q) { nsWrite(sys, q).forEach(function (gr) { cols.forEach(function (c, i) { if (sys === "roman") { if (gr.t[0] === c.g) cnt[i]++; } else { var d = +gr.t[0]; if (d && c.v * d === gr.v) cnt[i] += d; } }); }); });
  return cnt;
}
function swapsNeeded(sys) {
  var cols = ADDC[sys], c = poolOf(sys), tot = 0, k, m;
  for (k = cols.length - 1; k > 0; k--) { m = Math.floor(c[k] / cols[k].n); c[k] -= m * cols[k].n; c[k - 1] += m; tot += m; }
  return { n: tot, cnt: c };
}
function addDone(sys, cnt) { return cnt.every(function (c, k) { return k === 0 || c < ADDC[sys][k].n; }); }
function addTotal(sys, cnt) { return cnt.reduce(function (a, c, k) { return a + c * ADDC[sys][k].v; }, 0); }
function addWritten(sys, cnt) { return sys === "roman" ? cnt.map(function (c, k) { return rep(ADDC.roman[k].g, c).join(""); }).join("") : cnt.join("").replace(/^0+/, ""); }
function swapCol(k) {
  var w = S.w, sys = roundOf().sys, c = ADDC[sys][k], up = ADDC[sys][k - 1];
  if (S.closed || !k || w.cnt[k] < c.n) return;
  w.cnt[k] -= c.n; w.cnt[k - 1]++; w.moves++; w.last = { k: k - 1, t: now() }; sfx.pop(); tween(560);
  say(tr("mSwap", { n: c.n, a: sys === "roman" ? c.g : tr(c.g), b: sys === "roman" ? up.g : "1 " + tr(up.s) }), "info");
}

/* ---- the rounds ---- */
var ST4 = ["tally", "roman", "meso", "hindu"], ST3 = ["egypt", "maya", "chin"], ST7 = ST4.concat(ST3);
var SWR = swapsNeeded("roman").n, SWH = swapsNeeded("hindu").n;
var RR = [
  { steps: ["pick1", "open", "pick2"], cards: ST4, pre: [], hk: ["hOp1", "hOp2", "hOp3"], wk: ["wk1a", "wk1b"],
    P: { pick1: { q: "tPick1", a: "sHindu", o: ["sTally", "sRoman", "sHindu"], h: ["hP2", "hP3"], ok: "rPickP", no: "mPickP", an: "ansPickP", b: "cards" },
         pick2: { q: "pA", a: "oNone", o: ["sTally", "sHindu", "oNone"], h: ["hA2", "hA3"], ok: "rPickA", b: "cards" } } },
  { steps: ["sort", "pick1"], cards: ST4, pre: [], hk: ["hSo1", "hSo2", "hSo3"], wk: ["wk2a", "wk2b"],
    P: { pick1: { q: "pB", a: "cPnZ", o: ["cnPnZ", "cPnZ", "cPZ"], h: ["hB2", "hB3"], ok: "rPickB", b: "grid" } } },
  { steps: ["open", "sort", "pick1"], cards: ST3, pre: ST4, hk: ["hOp1", "hOp2", "hOp3"], wk: ["wk3a", "wk3b"],
    P: { pick1: { q: "pC", a: "oWhyA", o: ["oWhyA", "oWhyB", "oWhyC"], h: ["hC2", "hC3"], ok: "rPickC", b: "grid" } } },
  { steps: ["add", "pick1"], sys: "roman", wk: ["wk4a", "wk4b"],
    P: { pick1: { q: "pD", a: String(SWR), o: [String(SWR), String(SWR + 2), String(SWR - 1)], h: ["hD2", "hD3"], ok: "rPickD", b: "sum" } } },
  { steps: ["add", "pick1"], sys: "hindu", wk: ["wk5a", "wk5b"],
    P: { pick1: { q: "pE", a: String(SWH), o: [String(SWH - 1), String(SWH + 1), String(SWH)], h: ["hE2", "hE3"], ok: "rPickE", b: "sum" } } },
  { steps: ["pick1", "pick2"], cards: [], pre: ST7, wk: ["wk6a", "wk6b"],
    P: { pick1: { q: "pF", a: "oBoth", o: ["oShort", "oBoth", "oOld"], h: ["hF2", "hF3"], ok: "rPickF", b: "grid" },
         pick2: { q: "pG", a: "oHabit", o: ["oPlace", "oZero", "oHabit"], h: ["hG2", "hG3"], ok: "rPickG", b: "grid" } } }
];
function emptyCell(w) { var c, n = [0, 0, 0, 0]; Object.keys(w.placed).forEach(function (k) { n[w.placed[k]]++; }); for (c = 0; c < 4; c++) if (!n[c]) return c; return -1; }
function sorted(r, w) { return r.cards.every(function (k) { return w.placed[k] != null; }); }
function openCard(k) {
  var w = S.w; if (w.opened.indexOf(k) < 0) w.opened.push(k);
  w.sel = k; w.t0 = now(); tween(1700); sfx.pop(); say(tr("mOpened", { s: tr(SYS[k].nm), n: nsCount(k), q: NQ }), "info");
}
function dropCard(pt, moved) {
  var w = S.w, d = w.drag, k = d.key, c = -1, i; w.drag = null;
  if (pt && moved) for (i = 0; i < 4; i++) { var b = CG.cells[i]; if (b && pt[0] >= b.x && pt[0] <= b.x + b.w && pt[1] >= b.y && pt[1] <= b.y + b.h) c = i; }
  if (c === cellOf(k)) { w.placed[k] = c; w.lastCell = c; w.lastKey = k; w.lockAt = now(); sfx.pop(); say(tr("mFits", { c: tr(CELLS[c]) }), "good"); tween(500); later(1700, invalidate); return; }
  w.back = { key: k, x0: d.x, y0: d.y, t0: now() }; tween(300);
  if (c < 0) { if (moved) say(tr("mDropOut"), "info"); return; }
  var s = SYS[k]; softMiss(tr(s.pos !== c % 2 ? (s.pos ? "mPlaceYes" : "mPlaceNo") : (s.zero ? "mZeroYes" : "mZeroNo")));
}

/* ---- drawing ---- */
function nsLay(bw, bh, table) {
  var gx = 44 + 176, cw = (bw - 44 - gx) / 2, top = 124, tab = bh - 40 - CHT, ch = table ? (tab - 12 - top) / 2 : Math.min(150, (bh - 40 - top) / 2), cells = [], c;
  for (c = 0; c < 4; c++) cells.push({ x: gx + (c % 2) * cw + 4, y: top + Math.floor(c / 2) * ch + 4, w: cw - 8, h: ch - 8 });
  return { gx: gx, cw: cw, top: top, ch: ch, tab: tab, cells: cells };
}
function nsTop(g, bw, right) {
  var t = tr("everyW", { q: NQ }), cw = measure(t, T.micro) + 34;
  chip(g, 44 + cw / 2, 58, t, { size: "micro", fill: C.accentPale, stroke: C.accent, ink: C.accentDark });
  if (right) txt(g, right, bw - 44, 68, { size: "micro", weight: REG, anchor: "end", fill: C.inkSoft, maxw: bw / 2 - 40 });
}
function nsTable(g, bw, bh, keys, mode) {   /* the cards on the table; each is a drag handle, drawn last so nothing sits on top of it */
  var w = S.w, tab = bh - 40 - CHT, list = keys.filter(function (k) { return mode === "open" || w.placed[k] == null; }), n = list.length, cw = n > 2 ? 300 : 340, gap = 18, x0 = (bw - (n * cw + (n - 1) * gap)) / 2;
  CG.slots = {}; list.forEach(function (k, i) { CG.slots[k] = [x0 + i * (cw + gap), tab]; });
  if (w.back && now() - w.back.t0 > 300) w.back = null;
  function put(k) {
    var p = CG.slots[k], hg = grp(g, { "data-drag": "card:" + k, style: "cursor:grab" }), sel = mode === "open" && w.sel === k;
    if (w.drag && w.drag.key === k) p = [w.drag.x, w.drag.y];
    else if (w.back && w.back.key === k) { var e = ease((now() - w.back.t0) / 260); p = [w.back.x0 + (p[0] - w.back.x0) * e, w.back.y0 + (p[1] - w.back.y0) * e]; }
    nsCard(hg, k, p[0], p[1], cw, sel ? { fill: C.accentPale, stroke: C.accent, sw: 6 } : null);
    if (mode === "open" && w.opened.indexOf(k) >= 0) { el("circle", { cx: p[0] + cw - 4, cy: p[1] + 4, r: 17, fill: C.good, stroke: "#fff", "stroke-width": 3 }, hg); tickMark(hg, p[0] + cw - 4, p[1] + 5, 17, "#fff"); }
  }
  list.forEach(function (k) { if (!(w.drag && w.drag.key === k)) put(k); });
  if (w.drag) put(w.drag.key);
}
function drawGrid(g, bw, bh, table) {
  var w = S.w, r = roundOf(), Ly = nsLay(bw, bh, table), c, over = -1, full = r.cards.length ? sorted(r, w) : true;
  CG.cells = Ly.cells;
  if (w.drag && w.drag.px != null) Ly.cells.forEach(function (b, k) { if (w.drag.px >= b.x && w.drag.px <= b.x + b.w && w.drag.py >= b.y && w.drag.py <= b.y + b.h) over = k; });
  var hot = w.lastCell >= 0 && now() - w.lockAt < 1650 ? w.lastCell : -1;
  [0, 1].forEach(function (col) { txt(g, tr(col ? "aP" : "aNoP"), Ly.gx + Ly.cw * (col + 0.5), Ly.top - 10, { anchor: "middle", fill: hot >= 0 && hot % 2 === col ? C.goodDark : C.accentDark, maxw: Ly.cw - 20, sizes: ["label", "micro"] }); });
  [0, 1].forEach(function (row) { txt(g, tr(row ? "aZ" : "aNoZ"), 44, Ly.top + Ly.ch * (row + 0.5) + 11, { fill: hot >= 0 && Math.floor(hot / 2) === row ? C.goodDark : C.accentDark, maxw: 170, sizes: ["label", "micro"] }); });
  for (c = 0; c < 4; c++) {
    var b = Ly.cells[c], keys = Object.keys(SYS).filter(function (k) { return w.placed[k] === c; });
    el("rect", { x: b.x, y: b.y, width: b.w, height: b.h, rx: 20, fill: over === c ? C.accentPale : "#fff", stroke: over === c ? C.accent : (!keys.length && full ? C.warm : C.hair), "stroke-width": over === c ? 6 : 3, "stroke-dasharray": !keys.length && full ? "10 10" : null }, g);
    var x = b.x + 14, y = b.y + 8;
    keys.forEach(function (k) {
      var nm = tr(SYS[k].nm), cwid = measure(nm, T.micro) + 34;
      if (x + cwid > b.x + b.w - 70 && x > b.x + 14) { x = b.x + 14; y += 46; }
      var la = k === w.lastKey ? anim(w.lockAt, 400) : null, cg = grp(g, la ? { class: "np-lay", style: la } : {});
      el("rect", { x: x, y: y, width: cwid, height: 40, rx: 20, fill: C.goodPale, stroke: C.good, "stroke-width": 3 }, cg);
      txt(cg, nm, x + cwid / 2, y + 28, { size: "micro", anchor: "middle", fill: C.goodDark }); x += cwid + 8;
    });
    el("circle", { cx: b.x + b.w - 32, cy: b.y + 32, r: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    txt(g, String(keys.length), b.x + b.w - 32, b.y + 43, { size: "micro", anchor: "middle", fill: C.inkSoft });
  }
}
function drawOpen(g, bw, bh) {
  var w = S.w, r = roundOf(), Ly = nsLay(bw, bh, true), px = 44, pw = bw - 88, py = 92, ph = Ly.tab - 14 - py, sel = w.sel;
  nsTop(g, bw, tr("openedW", { n: w.opened.length, m: r.cards.length }));
  el("rect", { x: px, y: py, width: pw, height: ph, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  if (!sel) txt(g, tr("tapOpen"), px + pw / 2, py + ph / 2 + 12, { anchor: "middle", weight: REG, fill: C.inkSoft, maxw: pw - 60 });
  else {
    var total = nsCount(sel), per = Math.max(10, Math.min(220, 1500 / total)), ks = w.t0 ? Math.floor((now() - w.t0) / per) : 1e9, shown = Math.min(total, ks);
    var gh = sel === "tally" ? clampN(ph - 156, 64, 106) : clampN(ph - 178, 64, 84), gy = py + 52 + gh / 2, ly = py + 52 + gh + 38, ey = ly + 46;
    txt(g, tr(SYS[sel].nm), px + 28, py + 42, { fill: C.brand, maxw: pw / 2 });
    txt(g, tr("symW", { n: shown }), px + pw - 28, py + 42, { anchor: "end", fill: C.ink });
    if (sel === "tally") { nsTally(g, NQ, px + 70, py + 52, pw - 140, gh, ks, C.ink); txt(g, tr("markVal"), px + pw / 2, ly, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft }); }
    else {
      var ln = nsLine(g, sel, NQ, px + pw / 2, gy, gh, { ks: ks });
      txt(g, tr("valW"), px + 28, ly, { size: "micro", weight: REG, fill: C.inkSoft });
      ln.gs.forEach(function (q) { if (!q.blank) txt(g, String(q.v), q.cx, ly, { size: "micro", weight: REG, anchor: "middle", fill: C.accent }); });
    }
    var em = tr("emptyW"), ex = px + 28 + measure(em, T.micro, REG) + 22, zg = SYS[sel].zg;
    txt(g, em, px + 28, ey, { size: "micro", weight: REG, fill: C.inkSoft });
    if (zg === "none") txt(g, tr("noSym"), ex, ey, { size: "micro", fill: C.ink });
    else if (zg === "gap") { el("rect", { x: ex, y: ey - 30, width: 44, height: 40, rx: 8, fill: "none", stroke: C.inkSoft, "stroke-width": 3, "stroke-dasharray": "6 6" }, g); txt(g, tr("blankGap"), ex + 60, ey, { size: "micro", fill: C.ink }); }
    else if (zg === "shell") nsGroup(g, "maya", { t: ["shell"] }, ex, ey - 8, 48, 0, 1e9, C.ink);
    else txt(g, "0", ex, ey + 4, { size: "xl", fill: C.ink });
  }
  nsTable(g, bw, bh, r.cards, "open");
}
function drawSort(g, bw, bh) {
  var w = S.w, r = roundOf();
  nsTop(g, bw, tr("sortedW", { n: r.cards.filter(function (k) { return w.placed[k] != null; }).length, m: r.cards.length }));
  drawGrid(g, bw, bh, true); nsTable(g, bw, bh, r.cards, "sort");
}
function drawAdd(g, bw, bh) {
  var w = S.w, r = roundOf(), sys = r.sys, cols = ADDC[sys], n = cols.length, done = addDone(sys, w.cnt), y0 = 96, yb = bh - 40, gap = 14, cw = (bw - 88 - (n - 1) * gap) / n, k, i;
  txt(g, addStr(sys, NA) + " + " + addStr(sys, NB) + " = " + (done ? addWritten(sys, w.cnt) : "?"), 44, 66, { size: "prompt", fill: C.ink, maxw: bw - 380 });
  for (k = 0; k < n; k++) {
    var c = cols[k], x = 44 + k * (cw + gap), cnt = w.cnt[k], per = Math.max(3, Math.floor((cw - 36) / 36)), bt = yb - CHT;
    el("rect", { x: x, y: y0, width: cw, height: yb - y0, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    txt(g, sys === "roman" ? c.g + " = " + c.v : tr(c.g), x + cw / 2, y0 + 50, { size: sys === "roman" ? "prompt" : "label", anchor: "middle", fill: C.brand, maxw: cw - 20, sizes: [sys === "roman" ? "prompt" : "label", "micro"] });
    for (i = 0; i < cnt; i++) {
      var fresh = w.last && w.last.k === k && i === cnt - 1 ? anim(w.last.t, 500) : null;
      el("circle", { cx: x + 30 + (i % per) * 36, cy: y0 + 90 + Math.floor(i / per) * 36, r: 14, fill: k && cnt >= c.n ? C.good : C.accentLight, class: fresh ? "np-pop" : null, style: fresh }, g);
    }
    txt(g, "× " + cnt, x + cw / 2, bt - 14, { size: "micro", anchor: "middle", fill: C.ink });
    if (k) bbtn(g, "swap:" + k, "swap", x + 14, bt, cw - 28, CHT, sys === "roman" ? c.n + " " + c.g + " → " + cols[k - 1].g : c.n + " " + tr(c.g) + " → 1 " + tr(cols[k - 1].s), (function (kk) { return function () { swapCol(kk); }; })(k), { kind: "primary", size: "prompt", disabled: S.closed || cnt < c.n });
  }
}
function drawBoard(g, bw, bh, p) {
  var r = roundOf(), w = S.w, i;
  if (p.b === "cards") { nsTop(g, bw, ""); r.cards.forEach(function (k, j) { nsCard(g, k, 44 + (j % 2) * ((bw - 88 + 24) / 2), 112 + Math.floor(j / 2) * (CHT + 22), (bw - 88 - 24) / 2); }); }
  else if (p.b === "grid") { nsTop(g, bw, ""); drawGrid(g, bw, bh, false); }
  else {
    var sys = r.sys, cnt = w.cnt, cols = ADDC[sys];
    txt(g, tr(SYS[sys].nm), bw / 2, 100, { size: "label", anchor: "middle", fill: C.brand });
    txt(g, addStr(sys, NA) + " + " + addStr(sys, NB), bw / 2, 190, { size: "xl", anchor: "middle", fill: C.ink, maxw: bw - 100, sizes: ["xl", "speech", "prompt"] });
    txt(g, "= " + addWritten(sys, cnt), bw / 2, 290, { size: "display", anchor: "middle", fill: C.goodDark, maxw: bw - 100, sizes: ["display", "xl", "speech"] });
    txt(g, cols.map(function (c) { return sys === "roman" ? c.g : tr(c.g); }).reverse().join(" → "), bw / 2, 372, { size: "prompt", anchor: "middle", fill: C.accentDark, maxw: bw - 100, sizes: ["prompt", "label", "micro"] });
    txt(g, tr("chainW"), bw / 2, 424, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft });
  }
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var w = { placed: {}, drag: null, back: null, opened: [], sel: null, t0: 0, lastCell: -1, lastKey: "", lockAt: 0, cnt: r.sys ? poolOf(r.sys) : [], moves: 0, last: null };
    (r.pre || []).forEach(function (k) { w.placed[k] = cellOf(k); }); return w;
  },
  task: function (r, id) {
    if (id === "open") return tr("tOpen");
    if (id === "sort") return tr(r.pre.length ? "tSort3" : "tSort4");
    if (id === "add") return tr("tAdd", { s: tr(SYS[r.sys].nm), w: addStr(r.sys, NA) + " + " + addStr(r.sys, NB) });
    return tr(r.P[id].q, { q: NQ, c: tr(CELLS[Math.max(0, emptyCell(S.w))]) });
  },
  say: function (r, id) { return id === "open" ? tr("sayOpen", { q: NQ }) : id === "sort" ? tr("saySort") : id === "add" ? tr(r.sys === "roman" ? "sayAddR" : "sayAddH") : tr("sayPick"); },
  ready: function (r, id, w) { return id === "open" ? w.opened.length >= r.cards.length : id === "sort" ? sorted(r, w) : id === "add" ? addDone(r.sys, w.cnt) : true; },
  judge: function (r, id, w) { if (id === "add") return addTotal(r.sys, w.cnt) === NA + NB ? null : { kind: "sum" }; return null; },
  reveal: function (r, id, w) {
    if (id === "open") w.opened = r.cards.slice();
    if (id === "sort") r.cards.forEach(function (k) { w.placed[k] = cellOf(k); });
    if (id === "add") w.cnt = swapsNeeded(r.sys).cnt;
  },
  pick: function (r, id) { var p = r.P[id]; return { opts: p.o.map(function (k) { return tr(k, { q: NQ }); }), ans: tr(p.a, { q: NQ }) }; },
  truth: function (r) {
    var id = r.steps[r.steps.length - 1];
    if (isPick(id)) return tr(r.P[id].a, { q: NQ });
    return r.sys ? addWritten(r.sys, swapsNeeded(r.sys).cnt) : String(NQ);
  },
  msg: function (r, id, kind) {
    if (isPick(id)) { var p = r.P[id]; return tr(kind === "right" ? p.ok || "rPick" : kind === "ans" ? p.an || "ansPick" : p.no || "missPick"); }
    if (id === "open") return tr("rOpen");
    if (id === "sort") return tr(kind === "miss" ? "missSort" : r.pre.length ? "rSort3" : "rSort");
    if (kind === "miss") return tr("missAdd");
    if (kind === "ans") return tr("ansAdd");
    return tr("rAdd", { w: addWritten(r.sys, swapsNeeded(r.sys).cnt) });
  },
  hints: function (r, id) {
    if (id === "open" || id === "sort") return (id === "open" ? RR[0].hk : RR[1].hk).map(function (k) { return tr(k); });
    if (id === "add") return [tr("hAd1"), tr(r.sys === "roman" ? "hAdR2" : "hAdH2"), tr(r.sys === "roman" ? "hAdR3" : "hAdH3")];
    return [tr("hLook"), tr(r.P[id].h[0]), tr(r.P[id].h[1])];
  },
  working: function (r) { return r.wk.map(function (k) { return tr(k, { q: NQ }); }); },
  snap: function (r, w, id) {
    var cc = [0, 0, 0, 0]; Object.keys(w.placed).forEach(function (k) { cc[w.placed[k]]++; });
    return { quantity: NQ, placed: w.placed, cellCounts: cc, opened: w.opened, expandedCard: w.sel, columns: w.cnt, swaps: w.moves };
  },
  solve: function (r, id, w) { this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id === "open") w.opened = [];
    if (id === "sort") delete w.placed[r.cards[r.cards.length - 1]];
    if (id === "add") w.cnt = poolOf(r.sys);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), key = name.indexOf("card:") === 0 ? name.slice(5) : "";
    if (id === "open") { if (kind === "up" && !moved && key) openCard(key); return; }
    if (id !== "sort") return;
    if (kind === "down" && key && w.placed[key] == null && CG.slots[key]) { var s = CG.slots[key]; w.drag = { key: key, ox: x - s[0], oy: y - s[1], x: s[0], y: s[1], px: x, py: y }; }
    else if (kind === "move" && w.drag) { w.drag.x = x - w.drag.ox; w.drag.y = y - w.drag.oy; w.drag.px = x; w.drag.py = y; }
    else if ((kind === "up" || kind === "cancel") && w.drag) dropCard(kind === "up" ? [x, y] : null, moved);
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), id = stepId();
    if (id === "open") drawOpen(g, bw, bh); else if (id === "sort") drawSort(g, bw, bh); else if (id === "add") drawAdd(g, bw, bh); else drawBoard(g, bw, bh, r.P[id]);
  },
  geo: function () { return { cells: CG.cells, slots: CG.slots, cnt: S.w.cnt, placed: S.w.placed, opened: S.w.opened }; },
  pts: function (id) { return id === "sort" ? [80, 40] : id === "add" ? [60, 30] : isPick(id) ? [40, 20] : [30, 30]; },
  pillKeys: { sayOpen: { q: 125 }, saySort: 0, sayAddR: 0, sayAddH: 0, sayPick: 0, mOpened: { s: "Mesopotamian", n: 7, q: 125 }, mFits: { c: "No place value, no zero" }, mPlaceYes: 0, mPlaceNo: 0, mZeroYes: 0, mZeroNo: 0, mDropOut: 0,
    mSwap: { n: 10, a: "ones", b: "1 ten" }, rPickP: 0, mPickP: 0, ansPickP: 0, rOpen: 0, rPickA: 0, rSort: 0, rSort3: 0, missSort: 0, rPickB: 0, rPickC: 0, rAdd: { w: "CLXV" }, missAdd: 0, ansAdd: 0, rPickD: 0, rPickE: 0, rPickF: 0, rPickG: 0, rPick: 0, missPick: 0, ansPick: 0,
    hLook: 0, hP2: 0, hP3: 0, hA2: 0, hA3: 0, hOp1: 0, hOp2: 0, hOp3: 0, hSo1: 0, hSo2: 0, hSo3: 0, hAd1: 0, hAdR2: 0, hAdR3: 0, hAdH2: 0, hAdH3: 0, hB2: 0, hB3: 0, hC2: 0, hC3: 0, hD2: 0, hD3: 0, hE2: 0, hE3: 0, hF2: 0, hF3: 0, hG2: 0, hG3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "numeral_system_sorter" });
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
