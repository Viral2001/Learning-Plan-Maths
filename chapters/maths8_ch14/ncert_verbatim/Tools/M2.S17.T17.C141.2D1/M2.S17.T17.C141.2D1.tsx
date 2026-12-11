// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch14_viral_newtools/class8_ch14_rhombus_dissector.html ("Rhombus Dissector: Diagonals to Rectangle", M2.S17.T17.C141.2D1; the HTML's own id was class8_ch14_rhombus_dissector).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S17.T17.C141.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Rhombus Dissector: Diagonals to Rectangle board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Rhombus Dissector: Diagonals to Rectangle"></svg>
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
/* Rhombus Dissector: Diagonals to Rectangle · M2.S17.T17.C141.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 14 Area.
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
var TOOL_ID = "M2.S17.T17.C141.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch14:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Rhombus Dissector: Diagonals to Rectangle
// KEY: rhombus_dissector
// PICS: hero_rhombus

/* NCERT Ganita Prakash Grade 8 ch 14 (Area), the rhombus: area = 1/2 x d1 x d2.
   Learning object: a rhombus with two draggable diagonals. Cut it along both diagonals, drag the four right triangles into a rectangle d1 wide and d2/2 high,
   and switch on the rectangle drawn round the rhombus (d1 x d2), which is twice as large.
   Geometry (cm = one unit of the diagonals): the rhombus has its corners at (+-d1/2, 0) and (0, +-d2/2) round its centre C. The four pieces are the quadrant triangles;
   each is kept as the position of its RIGHT-ANGLE corner. In the rectangle (origin = its top-left corner O, size d1 x d2/2) the pieces go to
   Q1 (legs right, up) and Q2 (legs left, up) with the right angle at the middle of the bottom edge, Q3 (legs left, down) at the top-right corner, Q4 (legs right, down) at the top-left corner.
   No piece is turned or flipped: they only slide. */
Object.assign(STR, {
  title: ["Rhombus Dissector: Diagonals to Rectangle", "समचतुर्भुज विच्छेदक: विकर्ण से आयत", "સમબાજુ ચતુષ્કોણ વિચ્છેદક: વિકર્ણથી લંબચોરસ"],
  blurb: ["Cut a rhombus along its diagonals and build a rectangle.", "समचतुर्भुज को विकर्णों पर काटो और आयत बनाओ।", "સમબાજુ ચતુષ્કોણને વિકર્ણ પર કાપો અને લંબચોરસ બનાવો."],
  finishTitle: ["Rhombus area = 1/2 × d1 × d2", "समचतुर्भुज का क्षेत्रफल = 1/2 × d1 × d2", "સમબાજુ ચતુષ્કોણનું ક્ષેત્રફળ = 1/2 × d1 × d2"],
  /* words on the board */
  areaW: ["Area", "क्षेत्रफल", "ક્ષેત્રફળ"], sideW: ["Side", "भुजा", "બાજુ"], sqU: ["sq units", "वर्ग इकाई", "ચોરસ એકમ"],
  cutW: ["Cut", "काटें", "કાપો"], fitW: ["Fit", "जोड़ें", "જોડો"], outerW: ["Outer rectangle", "बाहरी आयत", "બહારનો લંબચોરસ"],
  /* task cards */
  tPred: ["Cut along both diagonals. What will the 4 pieces make?", "दोनों विकर्णों पर काटो। 4 टुकड़े क्या बनाएँगे?", "બંને વિકર્ણ પર કાપો. 4 ટુકડા શું બનાવશે?"],
  tBuild1: ["Press Cut. Drag the 4 triangles into the rectangle.", "काटें दबाओ। 4 त्रिभुज आयत में खींचो।", "કાપો દબાવો. 4 ત્રિકોણ લંબચોરસમાં ખેંચો."],
  tBuildN: ["Make diagonals {a} and {b}. Cut and fit the pieces.", "विकर्ण {a} और {b} बनाओ। काटकर टुकड़े जोड़ो।", "વિકર્ણ {a} અને {b} બનાવો. કાપીને ટુકડા જોડો."],
  tOuter: ["Switch on the rectangle round the rhombus. Compare.", "समचतुर्भुज के बाहर का आयत चालू करो। तुलना करो।", "સમબાજુ ચતુષ્કોણની બહારનો લંબચોરસ ચાલુ કરો. સરખાવો."],
  tArea: ["Diagonals {a} and {b}: what is the area?", "विकर्ण {a} और {b}: क्षेत्रफल क्या है?", "વિકર્ણ {a} અને {b}: ક્ષેત્રફળ કેટલું?"],
  tMatch: ["One diagonal is {a}. Drag the other handle until the area is {A}.", "एक विकर्ण {a} है। दूसरा हैंडल खींचो जब तक क्षेत्रफल {A} न हो।", "એક વિકર્ણ {a} છે. બીજું હેન્ડલ ખેંચો, ક્ષેત્રફળ {A} થાય ત્યાં સુધી."],
  tRect: ["The pieces make a rectangle. One side is {a}. The other side?", "टुकड़े आयत बनाते हैं। एक भुजा {a} है। दूसरी भुजा?", "ટુકડા લંબચોરસ બનાવે છે. એક બાજુ {a} છે. બીજી બાજુ?"],
  tSide: ["The right angle has sides {p} and {q}. How long is the rhombus side?", "समकोण की भुजाएँ {p} और {q} हैं। समचतुर्भुज की भुजा कितनी?", "કાટખૂણાની બાજુઓ {p} અને {q} છે. સમબાજુ ચતુષ્કોણની બાજુ કેટલી?"],
  tMake: ["Make a different rhombus with area {A}. Drag both handles.", "क्षेत्रफल {A} वाला दूसरा समचतुर्भुज बनाओ। दोनों हैंडल खींचो।", "ક્ષેત્રફળ {A} વાળો બીજો સમબાજુ ચતુષ્કોણ બનાવો. બંને હેન્ડલ ખેંચો."],
  tProd: ["For your rhombus, what is d1 × d2?", "आपके समचतुर्भुज के लिए d1 × d2 क्या है?", "તમારા સમબાજુ ચતુષ્કોણ માટે d1 × d2 કેટલું?"],
  /* answer buttons */
  oRect: ["A rectangle", "आयत", "લંબચોરસ"], oCircle: ["A circle", "वृत्त", "વર્તુળ"], oPent: ["A pentagon", "पंचभुज", "પંચકોણ"],
  /* the line under the board */
  sPred: ["Predict first. Pick what the 4 pieces make.", "पहले अनुमान लगाओ। 4 टुकड़े क्या बनाएँगे?", "પહેલાં અનુમાન કરો. 4 ટુકડા શું બનાવશે?"],
  sBuild1: ["Press Cut. Then drag each triangle in.", "काटें दबाओ। फिर हर त्रिभुज खींचो।", "કાપો દબાવો. પછી દરેક ત્રિકોણ ખેંચો."],
  sBuildN: ["Drag the handles, press Cut, then fit.", "हैंडल खींचो, काटें दबाओ, फिर जोड़ो।", "હેન્ડલ ખેંચો, કાપો દબાવો, પછી જોડો."],
  sOuter: ["Press the Outer rectangle switch.", "बाहरी आयत का स्विच दबाओ।", "બહારના લંબચોરસનું સ્વિચ દબાવો."],
  sPick: ["Look at the board. Pick an answer.", "बोर्ड को देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  sMatch: ["Drag the d2 handle. Watch the area.", "d2 का हैंडल खींचो। क्षेत्रफल देखो।", "d2 નું હેન્ડલ ખેંચો. ક્ષેત્રફળ જુઓ."],
  sMake: ["Drag the handles. Watch the area.", "हैंडल खींचो। क्षेत्रफल देखो।", "હેન્ડલ ખેંચો. ક્ષેત્રફળ જુઓ."],
  mCut: ["Four triangles! Drag them into the outline.", "चार त्रिभुज! उन्हें खाके में खींचो।", "ચાર ત્રિકોણ! તેમને રૂપરેખામાં ખેંચો."],
  mFit1: ["Good! Piece {n} of 4 is in.", "बढ़िया! 4 में से {n} टुकड़े लग गए।", "સરસ! 4 માંથી {n} ટુકડા ગોઠવાયા."],
  mFits: ["It fits! Rectangle {a} × {b}.", "ठीक बैठा! आयत {a} × {b}।", "બરાબર બેઠું! લંબચોરસ {a} × {b}."],
  mNoFit: ["That piece does not fit there. Try again.", "वह टुकड़ा वहाँ नहीं बैठता। फिर कोशिश करो।", "તે ટુકડો ત્યાં બેસતો નથી. ફરી પ્રયત્ન કરો."],
  mAuto: ["The pieces slide into place.", "टुकड़े अपनी जगह पर खिसकते हैं।", "ટુકડા પોતાની જગ્યાએ સરકે છે."],
  mOuter: ["Outer rectangle: {a} × {b} = {P}.", "बाहरी आयत: {a} × {b} = {P}।", "બહારનો લંબચોરસ: {a} × {b} = {P}."],
  mArea: ["Area is {A} square units.", "क्षेत्रफल {A} वर्ग इकाई है।", "ક્ષેત્રફળ {A} ચોરસ એકમ છે."],
  mDiag: ["Now {x} and {y}. Need {a} and {b}.", "अभी {x} और {y}। चाहिए {a} और {b}।", "હાલ {x} અને {y}. જોઈએ {a} અને {b}."],
  rPred: ["Yes! The 4 triangles make a rectangle.", "हाँ! 4 त्रिभुज आयत बनाते हैं।", "હા! 4 ત્રિકોણ લંબચોરસ બનાવે છે."],
  rBuild: ["Rectangle {w} × {h}. Area {A}.", "आयत {w} × {h}। क्षेत्रफल {A}।", "લંબચોરસ {w} × {h}. ક્ષેત્રફળ {A}."],
  rOuter: ["Outer {P} is twice the rhombus {A}.", "बाहरी {P}, समचतुर्भुज {A} का दुगना।", "બહારનો {P}, સમબાજુ {A} કરતાં બમણો."],
  rArea: ["Right! {w} × {h} = {A}.", "सही! {w} × {h} = {A}।", "સાચું! {w} × {h} = {A}."],
  rMatch: ["Yes! d2 = {b} gives area {A}.", "हाँ! d2 = {b} पर क्षेत्रफल {A}।", "હા! d2 = {b} પર ક્ષેત્રફળ {A}."],
  rRect: ["Right! Half of {b} is {h}.", "सही! {b} का आधा {h} है।", "સાચું! {b} નું અડધું {h} છે."],
  rSide: ["Right! The side is {s}.", "सही! भुजा {s} है।", "સાચું! બાજુ {s} છે."],
  rMake: ["A new rhombus with area {A}!", "क्षेत्रफल {A} वाला नया समचतुर्भुज!", "ક્ષેત્રફળ {A} વાળો નવો ચતુષ્કોણ!"],
  rProd: ["Yes! {P} is twice the area {A}.", "हाँ! {P}, क्षेत्रफल {A} का दुगना है।", "હા! {P}, ક્ષેત્રફળ {A} કરતાં બમણું છે."],
  missPred: ["Think about the 4 pieces. Pick again.", "4 टुकड़ों के बारे में सोचो। फिर चुनो।", "4 ટુકડા વિશે વિચારો. ફરી પસંદ કરો."],
  missFull: ["That is the outer rectangle. Take half.", "यह बाहरी आयत है। इसका आधा लो।", "આ બહારનો લંબચોરસ છે. તેનું અડધું લો."],
  missArea: ["Check the rectangle's two sides again.", "आयत की दोनों भुजाएँ फिर देखो।", "લંબચોરસની બંને બાજુ ફરી જુઓ."],
  missMatch: ["Area is {A}. Need {T}.", "क्षेत्रफल {A} है। चाहिए {T}।", "ક્ષેત્રફળ {A} છે. જોઈએ {T}."],
  missSame: ["That is the first rhombus. Make another.", "यह पहला समचतुर्भुज है। दूसरा बनाओ।", "આ પહેલો ચતુષ્કોણ છે. બીજો બનાવો."],
  missRect: ["Half of the other diagonal. Try again.", "दूसरे विकर्ण का आधा। फिर सोचो।", "બીજા વિકર્ણનું અડધું. ફરી વિચારો."],
  missSide: ["Look at one triangle. Which edge is it?", "एक त्रिभुज देखो। यह कौन-सा किनारा है?", "એક ત્રિકોણ જુઓ. આ કઈ ધાર છે?"],
  missProd: ["Multiply the two diagonals.", "दोनों विकर्णों का गुणा करो।", "બંને વિકર્ણનો ગુણાકાર કરો."],
  ansPred: ["The 4 triangles make a rectangle.", "4 त्रिभुज आयत बनाते हैं।", "4 ત્રિકોણ લંબચોરસ બનાવે છે."],
  ansBuild: ["Here is the rectangle {w} × {h}.", "यह रहा आयत {w} × {h}।", "આ રહ્યો લંબચોરસ {w} × {h}."],
  ansOuter: ["The outer rectangle is on.", "बाहरी आयत चालू है।", "બહારનો લંબચોરસ ચાલુ છે."],
  ansArea: ["Area = {w} × {h} = {A}.", "क्षेत्रफल = {w} × {h} = {A}।", "ક્ષેત્રફળ = {w} × {h} = {A}."],
  ansMatch: ["d2 = {b} gives area {A}.", "d2 = {b} पर क्षेत्रफल {A}।", "d2 = {b} પર ક્ષેત્રફળ {A}."],
  ansRect: ["Half of {b} is {h}.", "{b} का आधा {h} है।", "{b} નું અડધું {h} છે."],
  ansSide: ["The side is {s}.", "भुजा {s} है।", "બાજુ {s} છે."],
  ansMake: ["Here is one: {a} and {b}.", "यह रहा एक: {a} और {b}।", "આ રહ્યો એક: {a} અને {b}."],
  ansProd: ["d1 × d2 = {P}.", "d1 × d2 = {P}।", "d1 × d2 = {P}."],
  /* hints: orienting, strategic, specific */
  hP1: ["What shapes do the diagonals cut out?", "विकर्ण किन आकृतियों में काटते हैं?", "વિકર્ણ કઈ આકૃતિઓમાં કાપે છે?"],
  hP2: ["The 4 pieces are right triangles.", "4 टुकड़े समकोण त्रिभुज हैं।", "4 ટુકડા કાટકોણ ત્રિકોણ છે."],
  hP3: ["Join their slanted sides together.", "उनकी तिरछी भुजाएँ जोड़ो।", "તેમની ત્રાંસી બાજુઓ જોડો."],
  hB1: ["Each piece has a square corner. Match them.", "हर टुकड़े में एक समकोण है। मिलाओ।", "દરેક ટુકડામાં એક કાટખૂણો છે. મેળવો."],
  hB2: ["One side is a whole diagonal, one is half.", "एक भुजा पूरा विकर्ण, एक आधा विकर्ण है।", "એક બાજુ આખો વિકર્ણ, એક અડધો વિકર્ણ છે."],
  hB3: ["The outline is {w} × {h}. Fit them in.", "खाका {w} × {h} है। त्रिभुज बैठाओ।", "રૂપરેખા {w} × {h} છે. ત્રિકોણ બેસાડો."],
  hO1: ["Compare the two rectangles.", "दोनों आयतों की तुलना करो।", "બંને લંબચોરસ સરખાવો."],
  hO2: ["The outer rectangle has area d1 × d2.", "बाहरी आयत का क्षेत्रफल d1 × d2 है।", "બહારના લંબચોરસનું ક્ષેત્રફળ d1 × d2 છે."],
  hO3: ["The rhombus is half of the outer one.", "समचतुर्भुज बाहरी आयत का आधा है।", "સમબાજુ ચતુષ્કોણ બહારના લંબચોરસનો અડધો છે."],
  hA1: ["Think of the rectangle the pieces make.", "सोचो: टुकड़ों ने कौन-सा आयत बनाया?", "વિચારો: ટુકડાઓએ કયો લંબચોરસ બનાવ્યો?"],
  hA2: ["Its sides are {w} and {h}.", "इसकी भुजाएँ {w} और {h} हैं।", "તેની બાજુઓ {w} અને {h} છે."],
  hA3: ["Area = {w} × {h}. Work it out.", "क्षेत्रफल = {w} × {h}। निकालो।", "ક્ષેત્રફળ = {w} × {h}. ગણો."],
  hM1: ["Area of a rhombus is half of d1 × d2.", "समचतुर्भुज का क्षेत्रफल d1 × d2 का आधा है।", "ચતુષ્કોણનું ક્ષેત્રફળ d1 × d2 નું અડધું."],
  hM2: ["So d1 × d2 must be {P}.", "इसलिए d1 × d2 = {P} होना चाहिए।", "તેથી d1 × d2 = {P} હોવું જોઈએ."],
  hM3: ["{a} × d2 = {P}. What is d2?", "{a} × d2 = {P}। d2 कितना है?", "{a} × d2 = {P}. d2 કેટલું?"],
  hK3: ["Find two numbers that multiply to {P}.", "दो संख्याएँ ढूँढो जिनका गुणनफल {P} हो।", "બે સંખ્યા શોધો જેનો ગુણાકાર {P} થાય."],
  hR1: ["One side of the rectangle is d1 = {a}.", "आयत की एक भुजा d1 = {a} है।", "લંબચોરસની એક બાજુ d1 = {a} છે."],
  hR2: ["The other side is half of d2.", "दूसरी भुजा d2 की आधी है।", "બીજી બાજુ d2 ની અડધી છે."],
  hR3: ["d2 is {b}. What is half of it?", "d2 = {b} है। उसका आधा क्या है?", "d2 = {b} છે. તેનું અડધું કેટલું?"],
  hS1: ["Look at one small triangle.", "एक छोटा त्रिभुज देखो।", "એક નાનો ત્રિકોણ જુઓ."],
  hS2: ["Its sides at the right angle: {p} and {q}.", "समकोण की भुजाएँ: {p} और {q}।", "કાટખૂણાની બાજુઓ: {p} અને {q}."],
  hS3: ["{p} × {p} + {q} × {q} = side × side", "{p} × {p} + {q} × {q} = भुजा × भुजा", "{p} × {p} + {q} × {q} = બાજુ × બાજુ"],
  hD1: ["Multiply d1 by d2.", "d1 को d2 से गुणा करो।", "d1 ને d2 વડે ગુણો."],
  hD2: ["Read d1 and d2 from the top strip.", "d1 और d2 ऊपर की पट्टी से पढ़ो।", "d1 અને d2 ઉપરની પટ્ટીમાંથી વાંચો."],
  hD3: ["Compare it with the area {A}.", "इसे क्षेत्रफल {A} से मिलाओ।", "તેને ક્ષેત્રફળ {A} સાથે સરખાવો."],
  /* the working shown after two misses */
  w1: ["Cut along both diagonals: 4 right triangles.", "दोनों विकर्णों पर काटो: 4 समकोण त्रिभुज।", "બંને વિકર્ણ પર કાપો: 4 કાટકોણ ત્રિકોણ."],
  w2: ["They fit a rectangle: d1 by half of d2.", "वे आयत में बैठते हैं: d1 और d2 का आधा।", "તે લંબચોરસમાં બેસે છે: d1 અને d2 નું અડધું."],
  w3: ["Area = d1 × d2 ÷ 2. The outer box is twice that.", "क्षेत्रफल = d1 × d2 ÷ 2। बाहरी आयत इसका दुगना है।", "ક્ષેત્રફળ = d1 × d2 ÷ 2. બહારનો લંબચોરસ તેનાથી બમણો છે."]
});

/* d: the diagonals the card is about (d1 is the horizontal one); say: the order they are named in the task; dm: how far each handle may go; init: where they start; ord: the order of the 3 answer buttons */
var RR = [
  { steps: ["pickPred", "build", "outer"], d: [12, 8], say: [12, 8], lock: true, guided: true, dm: [14, 10], init: [12, 8] },
  { steps: ["build", "pickArea"], d: [10, 6], say: [10, 6], dm: [14, 10], init: [6, 4], ord: [2, 0, 1] },
  { steps: ["build", "pickArea"], d: [30, 16], say: [16, 30], dm: [32, 20], init: [20, 8], ord: [0, 2, 1] },
  { steps: ["match", "pickRect"], fix: 12, A: 60, dm: [14, 14], init: [12, 6], ord: [1, 0, 2] },
  { steps: ["build", "pickArea", "pickSide"], d: [6, 8], say: [6, 8], hideSide: true, dm: [14, 10], init: [4, 4], ord: [1, 2, 0], ord2: [2, 0, 1] },
  { steps: ["make", "pickProd"], A: 48, first: [12, 8], dm: [20, 16], init: [8, 6], ord: [1, 0, 2] }
];
var SX = [1, -1, -1, 1], SY = [-1, -1, 1, 1];
var PCOL = [["#CFE0F3", "#4E81B6"], ["#FBD5CD", "#D9604C"], ["#D3EBD8", "#2E8540"], ["#FFE6B0", "#C4841D"]];
var GM = null;   /* the board geometry of the last draw (the pointer handler reads it) */

function areaOf(w) { return w.d1 * w.d2 / 2; }
function sideOf(w) { return Math.hypot(w.d1 / 2, w.d2 / 2); }
function allOn(w) { return w.pc.length === 4 && w.pc.every(function (p) { return p.on; }); }
function nOn(w) { return w.pc.filter(function (p) { return p.on; }).length; }
function matchD(r, w) { return !r.d || (w.d1 === r.d[0] && w.d2 === r.d[1]); }
function targetD2(r) { return 2 * r.A / r.fix; }
function sideTxt(r) { return fmt(Math.hypot(r.d[0] / 2, r.d[1] / 2), 1); }
function pickOrder(arr, ord) { return ord.map(function (i) { return arr[i]; }); }
function freeH(r, id, w) {   /* which handles may be dragged now */
  if (w.cut || S.closed) return [false, false];
  if (id === "build") return r.lock ? [false, false] : [true, true];
  if (id === "match") return [false, true];
  if (id === "make") return [true, true];
  return [false, false];
}
function areaShown(r, id, w) {   /* the area readout never gives away what the card is asking for */
  if (id === "match" || id === "make" || id === "pickRect" || id === "pickProd") return true;
  if (r.guided) return id === "outer" || S.closed || (w.cut && allOn(w));
  var ia = r.steps.indexOf("pickArea"); return S.closed || r.steps.indexOf(id) > ia;
}
function geom(bw, bh, r, id, w) {
  var action = !isPick(id), ZW = 430, topY = 104, Zh = bh - 200, k = Math.min(ZW / r.dm[0], Zh / r.dm[1]), C = [44 + ZW / 2, topY + Zh / 2];
  var rx0 = 530, rx1 = bw - 44 - (action ? 380 : 0), a = w.d1 / 2, b = w.d2 / 2, boxW = w.d1 * k, boxH = b * k;
  var ox = rx0 + (rx1 - rx0 - boxW) / 2, oy = Math.max(topY + 50, C[1] - boxH / 2 - 50);
  return { bw: bw, bh: bh, C: C, k: k, a: a, b: b, ox: ox, oy: oy, boxW: boxW, boxH: boxH, px: bw - 40 - 360, tol: clampN(0.4 * Math.min(a * k, b * k), 24, 46),
    slot: [[ox + a * k, oy + boxH], [ox + a * k, oy + boxH], [ox + boxW, oy], [ox, oy]] };
}
function pcPos(w, i, G) {
  var p = w.pc[i], sl = G.slot[i];
  if (w.anim && !p.on) { var t = ease((now() - w.anim.t0) / w.anim.ms); return lerpP(w.anim.from[i], sl, t); }
  if (p.on) return sl.slice();
  return [G.C[0] + p.p[0] * G.k, G.C[1] + p.p[1] * G.k];
}
function tickAnim(w, G) {
  if (!w.anim) return; if (now() - w.anim.t0 < w.anim.ms) { tween(120); return; }
  w.anim = null; w.pc.forEach(function (p) { p.on = true; }); sfx.ok(); say(tr("mFits", { a: w.d1, b: w.d2 / 2 }), "good"); R.lastAct = now();
}
function mkPieces() { return [0, 1, 2, 3].map(function (i) { return { p: [SX[i] * 0.6, SY[i] * 0.6], on: false }; }); }
function pressCut() {
  var w = S.w, r = roundOf(), G = GM;
  if (!w.cut) {
    if (!matchD(r, w)) { sfx.miss(); say(tr("mDiag", { x: w.d1, y: w.d2, a: r.say[0], b: r.say[1] }), "miss"); return; }
    w.cut = true; w.pc = mkPieces(); w.z = [0, 1, 2, 3]; sfx.fold(); say(tr("mCut")); return;
  }
  if (r.guided || w.anim || !G) return;
  w.anim = { t0: now(), ms: 900, from: w.pc.map(function (p, i) { return pcPos(w, i, G).slice(); }) }; sfx.fold(); tween(1000); say(tr("mAuto"));
}
function pressOuter() { var w = S.w; w.outer = !w.outer; sfx.tick(); if (w.outer) say(tr("mOuter", { a: w.d1, b: w.d2, P: w.d1 * w.d2 })); }
function pressReset() {
  var w = S.w, r = roundOf(), id = stepId();
  w.cut = false; w.pc = []; w.z = [0, 1, 2, 3]; w.anim = null; w.drag = -1; w.outer = false;
  if (id === "match" || id === "make") { w.d1 = r.init[0]; w.d2 = r.init[1]; w.moved = false; }
  sfx.tick(); say(stageSay());
}
function setDiag(which, x, y) {
  var w = S.w, r = roundOf(), G = GM, id = stepId(), fr = freeH(r, id, w); if (!G) return;
  if (which === "h1" && fr[0]) { var v1 = clampN(Math.round(2 * Math.abs(x - G.C[0]) / G.k), 2, r.dm[0]); if (v1 !== w.d1) { w.d1 = v1; w.moved = true; sfx.tick(); } }
  if (which === "h2" && fr[1]) { var v2 = clampN(Math.round(2 * Math.abs(G.C[1] - y) / G.k), 2, r.dm[1]); if (v2 !== w.d2) { w.d2 = v2; w.moved = true; sfx.tick(); } }
}
function inBox(p, G) { return p[0] > G.ox - 8 && p[0] < G.ox + G.boxW + 8 && p[1] > G.oy - 8 && p[1] < G.oy + G.boxH + 8; }
function dropPiece(w, G) {
  var i = w.drag, P = pcPos(w, i, G), a = G.a * G.k, b = G.b * G.k, ce = [P[0] + SX[i] * a / 3, P[1] + SY[i] * b / 3];
  if (dist(P, G.slot[i]) < G.tol) {
    w.pc[i].on = true; var n = nOn(w);
    if (n === 4) { sfx.ok(); say(tr("mFits", { a: w.d1, b: w.d2 / 2 }), "good"); } else { sfx.pop(); say(tr("mFit1", { n: n }), "good"); }
  } else if (inBox(ce, G) || inBox(P, G)) { sfx.miss(); say(tr("mNoFit"), "miss"); }
}
function lab(g, s, x, y, anchor, col) {   /* a number on the figure, with a white halo */
  var t = txt(g, s, x, y, { size: "label", anchor: anchor || "middle", fill: col || C.ink });
  t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 8); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t;
}
function drawPiece(g, i, P, A, B, o) {
  var pts = [P, [P[0] + SX[i] * A, P[1]], [P[0], P[1] + SY[i] * B]], pg = grp(g, o.name ? { "data-drag": o.name } : { "pointer-events": "none" });
  if (o.lift) el("path", { d: pathOf(pts.map(function (p) { return [p[0] + 8, p[1] + 10]; })), fill: "#1D2330", "fill-opacity": 0.2 }, pg);
  el("path", { d: pathOf(pts), fill: PCOL[i][0], stroke: PCOL[i][1], "stroke-width": 4, "stroke-linejoin": "round", style: o.name ? "cursor:grab" : null }, pg);
  rightAngleMark(pg, P, [P[0] + SX[i], P[1]], [P[0], P[1] + SY[i]], Math.max(10, Math.min(18, Math.min(A, B) * 0.28)), PCOL[i][1]);
  return pg;
}
function handle(g, p, name, on) {   /* drawn LAST so nothing sits on top of it */
  if (!on) { el("circle", { cx: p[0], cy: p[1], r: 9, fill: "#8794A6", stroke: "#fff", "stroke-width": 3, "pointer-events": "none" }, g); return; }
  var h = grp(g, { "data-drag": name }); el("circle", { cx: p[0], cy: p[1], r: 42, fill: "transparent" }, h);
  el("circle", { cx: p[0], cy: p[1], r: 33, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, h);
  el("circle", { cx: p[0], cy: p[1], r: 21, fill: C.purple, stroke: "#fff", "stroke-width": 4 }, h);
}
function cutIcon(g, cx, cy, col) {   /* a small rhombus cut by its two diagonals */
  el("path", { d: pathOf([[cx + 20, cy], [cx, cy + 15], [cx - 20, cy], [cx, cy - 15]]), fill: "none", stroke: col, "stroke-width": 4, "stroke-linejoin": "round" }, g);
  el("path", { d: "M" + (cx - 20) + " " + cy + " H" + (cx + 20) + " M" + cx + " " + (cy - 15) + " V" + (cy + 15), stroke: col, "stroke-width": 3.5, "stroke-linecap": "round" }, g);
}
function fitIcon(g, cx, cy, col) {   /* a rectangle with an arrow into it */
  el("rect", { x: cx - 8, y: cy - 12, width: 28, height: 24, rx: 3, fill: "none", stroke: col, "stroke-width": 4 }, g);
  el("path", { d: "M" + (cx - 22) + " " + cy + " H" + (cx - 4) + " M" + (cx - 11) + " " + (cy - 7) + " L" + (cx - 3) + " " + cy + " L" + (cx - 11) + " " + (cy + 7), fill: "none", stroke: col, "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { d1: r.init[0], d2: r.init[1], cut: false, pc: [], z: [0, 1, 2, 3], outer: false, moved: false, drag: -1, off: [0, 0], hd: "", anim: null }; },
  task: function (r, id) {
    if (id === "pickPred") return tr("tPred");
    if (id === "build") return r.lock ? tr("tBuild1") : tr("tBuildN", { a: r.say[0], b: r.say[1] });
    if (id === "outer") return tr("tOuter");
    if (id === "pickArea") return tr("tArea", { a: r.say[0], b: r.say[1] });
    if (id === "match") return tr("tMatch", { a: r.fix, A: r.A });
    if (id === "pickRect") return tr("tRect", { a: r.fix });
    if (id === "pickSide") return tr("tSide", { p: r.d[0] / 2, q: r.d[1] / 2 });
    if (id === "make") return tr("tMake", { A: r.A });
    return tr("tProd");
  },
  say: function (r, id) {
    if (id === "pickPred") return tr("sPred");
    if (id === "build") return r.lock ? tr("sBuild1") : tr("sBuildN");
    if (id === "outer") return tr("sOuter");
    if (id === "match") return tr("sMatch");
    if (id === "make") return tr("sMake");
    return tr("sPick");
  },
  ready: function (r, id, w) {
    if (id === "build") return w.cut && allOn(w) && !w.anim;
    if (id === "outer") return !!w.outer;
    if (id === "match" || id === "make") return !!w.moved;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "build") return matchD(r, w) ? null : { kind: "diag" };
    if (id === "match") return w.d2 === targetD2(r) ? null : { kind: "area", A: areaOf(w) };
    if (id === "make") {
      var A = areaOf(w), same = (w.d1 === r.first[0] && w.d2 === r.first[1]) || (w.d1 === r.first[1] && w.d2 === r.first[0]);
      if (A !== r.A) return { kind: "area", A: A }; return same ? { kind: "same" } : null;
    }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "build") { w.d1 = r.d[0]; w.d2 = r.d[1]; w.cut = true; w.pc = mkPieces(); w.pc.forEach(function (p) { p.on = true; }); w.anim = null; }
    if (id === "outer") w.outer = true;
    if (id === "match") w.d2 = targetD2(r);
    if (id === "make") { w.d1 = 16; w.d2 = 6; }
  },
  pick: function (r, id) {
    var A, P, h, s, p, q, base, opts;
    if (id === "pickPred") return { opts: [tr("oPent"), tr("oCircle"), tr("oRect")], ans: tr("oRect") };
    if (id === "pickArea") { P = r.d[0] * r.d[1]; A = P / 2; base = [String(A), String(P), fmt(P / 4)]; opts = pickOrder(base, r.ord); return { opts: opts, ans: base[0] }; }
    if (id === "pickRect") { h = targetD2(r) / 2; base = [String(h), String(targetD2(r)), String(r.fix / 2)]; opts = pickOrder(base, r.ord); return { opts: opts, ans: base[0] }; }
    if (id === "pickSide") { p = r.d[0] / 2; q = r.d[1] / 2; s = sideTxt(r); base = [s, fmt(p + q), fmt(p * q)]; opts = pickOrder(base, r.ord2); return { opts: opts, ans: base[0] }; }
    P = S.w.d1 * S.w.d2; base = [String(P), String(P / 2), String(P * 2)]; opts = pickOrder(base, r.ord); return { opts: opts, ans: base[0] };
  },
  truth: function (r) {
    if (r.steps.indexOf("pickSide") >= 0) return String(r.d[0] * r.d[1] / 2) + " / " + sideTxt(r);
    if (r.steps.indexOf("pickArea") >= 0) return String(r.d[0] * r.d[1] / 2);
    if (r.steps.indexOf("match") >= 0) return String(targetD2(r));
    if (r.steps.indexOf("make") >= 0) return String(S.w.d1 * S.w.d2);
    return String(r.d[0] * r.d[1] / 2);
  },
  msg: function (r, id, kind, j) {
    var w = S.w, wd = r.d ? r.d[0] : w.d1, hd = r.d ? r.d[1] / 2 : w.d2 / 2, A = r.d ? r.d[0] * r.d[1] / 2 : areaOf(w);
    if (id === "pickPred") return kind === "right" ? tr("rPred") : kind === "ans" ? tr("ansPred") : tr("missPred");
    if (id === "build") return kind === "right" ? tr("rBuild", { w: wd, h: hd, A: A }) : kind === "ans" ? tr("ansBuild", { w: wd, h: hd }) : tr("mDiag", { x: w.d1, y: w.d2, a: r.say[0], b: r.say[1] });
    if (id === "outer") return kind === "right" ? tr("rOuter", { P: r.d[0] * r.d[1], A: A }) : tr("ansOuter");
    if (id === "pickArea") {
      if (kind === "right") return tr("rArea", { w: wd, h: hd, A: A });
      if (kind === "ans") return tr("ansArea", { w: wd, h: hd, A: A });
      return S.chosen != null && ENG.pick(r, id).opts[S.chosen] === String(r.d[0] * r.d[1]) ? tr("missFull") : tr("missArea");
    }
    if (id === "match") return kind === "right" ? tr("rMatch", { b: targetD2(r), A: r.A }) : kind === "ans" ? tr("ansMatch", { b: targetD2(r), A: r.A }) : tr("missMatch", { A: fmt(j ? j.A : areaOf(w)), T: r.A });
    if (id === "pickRect") return kind === "right" ? tr("rRect", { b: targetD2(r), h: targetD2(r) / 2 }) : kind === "ans" ? tr("ansRect", { b: targetD2(r), h: targetD2(r) / 2 }) : tr("missRect");
    if (id === "pickSide") return kind === "right" ? tr("rSide", { s: sideTxt(r) }) : kind === "ans" ? tr("ansSide", { s: sideTxt(r) }) : tr("missSide");
    if (id === "make") return kind === "right" ? tr("rMake", { A: r.A }) : kind === "ans" ? tr("ansMake", { a: 16, b: 6 }) : j && j.kind === "same" ? tr("missSame") : tr("missMatch", { A: fmt(j ? j.A : areaOf(w)), T: r.A });
    return kind === "right" ? tr("rProd", { P: w.d1 * w.d2, A: r.A }) : kind === "ans" ? tr("ansProd", { P: w.d1 * w.d2 }) : tr("missProd");
  },
  hints: function (r, id, w) {
    var wd = r.d ? r.d[0] : w.d1, hd = r.d ? r.d[1] / 2 : w.d2 / 2;
    if (id === "pickPred") return [tr("hP1"), tr("hP2"), tr("hP3")];
    if (id === "build") return [tr("hB1"), tr("hB2"), tr("hB3", { w: wd, h: hd })];
    if (id === "outer") return [tr("hO1"), tr("hO2"), tr("hO3")];
    if (id === "pickArea") return [tr("hA1"), tr("hA2", { w: wd, h: hd }), tr("hA3", { w: wd, h: hd })];
    if (id === "match") return [tr("hM1"), tr("hM2", { P: 2 * r.A }), tr("hM3", { a: r.fix, P: 2 * r.A })];
    if (id === "pickRect") return [tr("hR1", { a: r.fix }), tr("hR2"), tr("hR3", { b: targetD2(r) })];
    if (id === "pickSide") return [tr("hS1"), tr("hS2", { p: r.d[0] / 2, q: r.d[1] / 2 }), tr("hS3", { p: r.d[0] / 2, q: r.d[1] / 2 })];
    if (id === "make") return [tr("hM1"), tr("hM2", { P: 2 * r.A }), tr("hK3", { P: 2 * r.A })];
    return [tr("hD1"), tr("hD2"), tr("hD3", { A: r.A })];
  },
  working: function () { return [tr("w1"), tr("w2"), tr("w3")]; },
  snap: function (r, w, id) {
    var G = GM;
    return { d1: w.d1, d2: w.d2, cut: w.cut, piecePositions: w.pc.map(function (p, i) { var q = G && !(G.bw === 0) ? pcPos(w, i, G) : [0, 0]; return { piece: i, placed: p.on, x: Math.round(q[0]), y: Math.round(q[1]) }; }),
      showOuterRectangle: w.outer, area: areaShown(r, id, w) ? areaOf(w) : null, cardIndex: S.i };
  },
  solve: function (r, id, w) {
    if (id === "build") { this.reveal(r, id, w); }
    if (id === "outer") w.outer = true;
    if (id === "match") { w.d2 = targetD2(r); w.moved = true; }
    if (id === "make") { w.d1 = 16; w.d2 = 6; w.moved = true; }
  },
  wrong: function (r, id, w) {
    if (id === "match") { w.d2 = targetD2(r) - 2; w.moved = true; }
    if (id === "make") { w.d1 = 8; w.d2 = 12; w.moved = true; }
  },
  introArt: function (g, x, y, w, h) {
    var c = [x + w / 2, y + h / 2], a = 120, b = 70; el("path", { d: pathOf([[c[0] + a, c[1]], [c[0], c[1] + b], [c[0] - a, c[1]], [c[0], c[1] - b]]), fill: "#DCE8F7", stroke: C.accent, "stroke-width": 6, "stroke-linejoin": "round" }, g);
    gline(g, [c[0] - a, c[1]], [c[0] + a, c[1]], C.ink, 4, "10 10"); gline(g, [c[0], c[1] - b], [c[0], c[1] + b], C.ink, 4, "10 10");
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, G = GM, i; if (!G) return;
    if (kind === "down") {
      if (name.indexOf("pc") === 0 && w.cut && !w.anim) {
        i = +name.slice(2); var P = pcPos(w, i, G);
        w.drag = i; w.off = [x - P[0], y - P[1]]; w.pc[i].on = false; w.pc[i].p = [(P[0] - G.C[0]) / G.k, (P[1] - G.C[1]) / G.k];
        w.z = w.z.filter(function (v) { return v !== i; }).concat(i);
      } else if (name === "h1" || name === "h2") w.hd = name;
    } else if (kind === "move") {
      if (w.drag >= 0) {
        var X = clampN(x - w.off[0], 40, G.bw - 40), Y = clampN(y - w.off[1], 90, G.bh - 40);
        w.pc[w.drag].p = [(X - G.C[0]) / G.k, (Y - G.C[1]) / G.k];
      } else if (w.hd) setDiag(w.hd, x, y);
    } else {
      if (w.drag >= 0) dropPiece(w, G);
      if (w.hd) { w.hd = ""; var id = stepId(); if (id === "match" || id === "make") say(tr("mArea", { A: fmt(areaOf(w)) })); }
      w.drag = -1;
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), i, G = geom(bw, bh, r, id, w); GM = G;
    tickAnim(w, G);
    var Ct = G.C, k = G.k, a = G.a, b = G.b, A = a * k, B = b * k, closed = S.closed;
    var Rv = [Ct[0] + A, Ct[1]], Lv = [Ct[0] - A, Ct[1]], Tv = [Ct[0], Ct[1] - B], Bv = [Ct[0], Ct[1] + B];
    var fitted = w.cut && allOn(w), illus = id === "pickRect", showArea = areaShown(r, id, w);
    /* the rectangle drawn round the rhombus */
    if (w.outer) {
      el("rect", { x: Lv[0], y: Tv[1], width: 2 * A, height: 2 * B, fill: C.warmPale, "fill-opacity": 0.8, stroke: C.warm, "stroke-width": 5, "stroke-dasharray": "14 9", rx: 4 }, g);
    }
    /* the rhombus: whole, or the ghost it leaves behind once cut */
    var rh = pathOf([Rv, Bv, Lv, Tv]);
    if (!w.cut || id === "pickSide") {
      el("path", { d: rh, fill: "#DCE8F7", stroke: C.accent, "stroke-width": 5, "stroke-linejoin": "round" }, g);
      if (id === "pickSide") {
        var q0 = [Ct, [Ct[0] + A, Ct[1]], [Ct[0], Ct[1] - B]]; el("path", { d: pathOf(q0), fill: PCOL[0][0], stroke: PCOL[0][1], "stroke-width": 5, "stroke-linejoin": "round" }, g);
      }
      gline(g, Lv, Rv, C.ink, 3.5, "10 9"); gline(g, Tv, Bv, C.ink, 3.5, "10 9");
      equalTicks(g, Lv, Ct, 1, C.accentDark, 14); equalTicks(g, Ct, Rv, 1, C.accentDark, 14); equalTicks(g, Tv, Ct, 2, C.accentDark, 14); equalTicks(g, Ct, Bv, 2, C.accentDark, 14);
      rightAngleMark(g, Ct, [Ct[0] + 1, Ct[1]], [Ct[0], Ct[1] - 1], Math.min(22, A * 0.3, B * 0.3), C.good);
    } else {
      el("path", { d: rh, fill: fitted ? "#DCE8F7" : "none", "fill-opacity": 0.55, stroke: C.accentLight, "stroke-width": 3.5, "stroke-dasharray": "4 9", "stroke-linecap": "round" }, g);
    }
    if (id === "pickSide") {   /* one small triangle, its two legs and the side to find */
      var mid = midP(Rv, Tv), nv = unitP([B, -A]), sp = addP(mid, mulP(nv, 38));
      lab(g, fmt(r.d[0] / 2), Ct[0] + A / 2, Ct[1] + 40, "middle", PCOL[0][1]); lab(g, fmt(r.d[1] / 2), Ct[0] - 42, Ct[1] - B / 2 + 11, "end", PCOL[0][1]);
      lab(g, closed ? sideTxt(r) : "?", sp[0] + 8, sp[1] + 11, "start", C.brand);
    }
    /* the outline the pieces go into (empty = shaded gap), the pieces, and the marks on a finished rectangle */
    if (w.cut || illus) {
      var done = fitted || illus;
      el("rect", { x: G.ox, y: G.oy, width: G.boxW, height: G.boxH, fill: done ? "#E2F3E5" : "#FBE3DE", stroke: done ? C.good : C.coral, "stroke-width": done ? 6 : 4, "stroke-dasharray": done ? null : "14 9" }, g);
      if (illus) { for (i = 0; i < 4; i++) drawPiece(g, i, G.slot[i], A, B, {}); }
    }
    if (w.cut && !illus) {
      var order = w.z.slice(); if (w.drag >= 0) order = order.filter(function (v) { return v !== w.drag; }).concat(w.drag);
      order.forEach(function (j) { drawPiece(g, j, pcPos(w, j, G), A, B, { name: "pc" + j, lift: w.drag === j }); });
    }
    if (w.cut || illus) {
      var done2 = fitted || illus, topT = "d1 = " + w.d1, sideT = "d2 ÷ 2 = " + (illus && !closed ? "?" : fmt(w.d2 / 2));
      if (done2) {
        chip(g, G.ox + G.boxW / 2, G.oy - 34, topT, { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
        chip(g, G.ox + G.boxW / 2, G.oy + G.boxH + 34, sideT, { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
        if (showArea && (fitted || closed)) chip(g, G.ox + G.boxW / 2, G.oy + G.boxH + 90, w.d1 + " × " + fmt(w.d2 / 2) + " = " + fmt(areaOf(w)) + " " + tr("sqU"), { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
      }
    }
    if (w.outer) chip(g, Ct[0], clampN(Ct[1] + B + 38, 130, G.bh - 48), w.d1 + " × " + w.d2 + " = " + w.d1 * w.d2, { size: "micro", fill: C.warmPale, stroke: C.warm, ink: C.warmDark });
    /* readouts along the top */
    var chips = [["d1 = " + w.d1, {}], ["d2 = " + w.d2, {}], [tr("areaW") + " " + (showArea ? fmt(areaOf(w)) : "?"), showArea ? { fill: C.goodPale, stroke: C.good, ink: C.goodDark } : { fill: "#fff" }],
      [tr("sideW") + " " + ((r.hideSide && !closed && id !== "pickSide") || id === "pickSide" && !closed ? "?" : fmt(sideOf(w))), {}]], cx = 60;
    chips.forEach(function (c) { var cw = measure(c[0], T.micro) + 34; chip(g, cx + cw / 2, 58, c[0], Object.assign({ size: "micro" }, c[1])); cx += cw + 14; });
    /* the control panel (action steps) */
    if (!pk) {
      var y = 56, bx = G.px, bwid = 360;
      if (id === "build") {
        var hasCut = !w.cut, off = closed || !!w.anim || (w.cut && (r.guided || fitted));
        mkIconBtn(g, "cut", "Cut", bx, y, bwid, 104, hasCut || r.guided ? cutIcon : fitIcon, hasCut || r.guided ? tr("cutW") : tr("fitW"), pressCut, { kind: "primary", size: "prompt", disabled: off }); y += 116;
      }
      var ob = bbtn(g, "outer", "Outer rectangle", bx, y, bwid, 104, null, pressOuter, { kind: w.outer ? "good" : "ghost" });
      el("rect", { x: bx + 18, y: y + 38, width: 56, height: 28, rx: 14, fill: w.outer ? C.good : "#C7CEDA", "pointer-events": "none" }, ob);
      el("circle", { cx: bx + (w.outer ? 60 : 32), cy: y + 52, r: 11, fill: "#fff", "pointer-events": "none" }, ob);
      txt(ob, tr("outerW"), bx + 92 + 126, y + 52 + T.label * 0.35, { size: "label", anchor: "middle", fill: w.outer ? C.goodDark : C.accent, maxw: 252, sizes: ["label", "micro"] }); y += 116;
      bbtn(g, "reset", "Reset", bx, y, bwid, 104, tr("reset"), pressReset, { kind: "ghost", size: "prompt", disabled: closed || (!w.cut && !w.outer && !w.moved) });
    }
    /* the handles go last */
    var fr = freeH(r, id, w), hp1 = [Ct[0] + A, Ct[1]], hp2 = [Ct[0], Ct[1] - B];
    if (!(id === "pickSide" || illus || w.cut)) { handle(g, hp1, "h1", fr[0]); handle(g, hp2, "h2", fr[1]); }
  },
  geo: function () { var G = GM, w = S.w; return { C: G.C, k: G.k, slot: G.slot, tol: G.tol, box: [G.ox, G.oy, G.boxW, G.boxH], px: G.px, d: [w.d1, w.d2], pcs: w.pc.map(function (p, i) { return { on: p.on, pos: pcPos(w, i, G) }; }), h1: [G.C[0] + G.a * G.k, G.C[1]], h2: [G.C[0], G.C[1] - G.b * G.k] }; },
  pillKeys: { sPred: 0, sBuild1: 0, sBuildN: 0, sOuter: 0, sPick: 0, sMatch: 0, sMake: 0, mCut: 0, mFit1: { n: 3 }, mFits: { a: 12, b: 4 }, mNoFit: 0, mAuto: 0, mOuter: { a: 30, b: 16, P: 480 }, mArea: { A: 240 }, mDiag: { x: 20, y: 16, a: 16, b: 30 },
    rPred: 0, rBuild: { w: 30, h: 8, A: 240 }, rOuter: { P: 480, A: 240 }, rArea: { w: 30, h: 8, A: 240 }, rMatch: { b: 10, A: 60 }, rRect: { b: 10, h: 5 }, rSide: { s: 5 }, rMake: { A: 48 }, rProd: { P: 96, A: 48 },
    missPred: 0, missFull: 0, missArea: 0, missMatch: { A: 36, T: 60 }, missSame: 0, missRect: 0, missSide: 0, missProd: 0,
    ansPred: 0, ansBuild: { w: 30, h: 8 }, ansOuter: 0, ansArea: { w: 30, h: 8, A: 240 }, ansMatch: { b: 10, A: 60 }, ansRect: { b: 10, h: 5 }, ansSide: { s: 5 }, ansMake: { a: 16, b: 6 }, ansProd: { P: 96 },
    hP1: 0, hP2: 0, hP3: 0, hB1: 0, hB2: 0, hB3: { w: 30, h: 8 }, hO1: 0, hO2: 0, hO3: 0, hA1: 0, hA2: { w: 30, h: 8 }, hA3: { w: 30, h: 8 }, hM1: 0, hM2: { P: 120 }, hM3: { a: 12, P: 120 }, hK3: { P: 96 },
    hR1: { a: 12 }, hR2: 0, hR3: { b: 10 }, hS1: 0, hS2: { p: 3, q: 4 }, hS3: { p: 3, q: 4 }, hD1: 0, hD2: 0, hD3: { A: 48 } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "rhombus_dissector" });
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
