// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch13_viral_newtools/class7_ch13_clustered_bar_graph_reader.html ("Clustered Bar Graph Reader", M3.S17.T17.C110.2D1; the HTML's own id was class7_ch13_clustered_bar_graph_reader).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S17.T17.C110.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Clustered Bar Graph Reader board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Clustered Bar Graph Reader"></svg>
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
/* Clustered Bar Graph Reader · M3.S17.T17.C110.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 13 Connecting the Dots (statistics).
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
var TOOL_ID = "M3.S17.T17.C110.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch13:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Clustered Bar Graph Reader
// KEY: clustered_bar_graph_reader
// PICS: hero_clustered

/* NCERT Ganita Prakash Grade 7 ch 13 "Connecting the Dots...", clustered bar graphs (worldwide rocket launches, 2021-2023).
   Learning object: READING a clustered bar graph in two steps - identify first (what is on each line, what the colours stand for, the scale), then infer.
   The bars run sideways, the guidelines run up the board, and a reading line slides along the bars. Every bar reading is an estimate ("about").
   The five clusters are drawn from ORG below; SpaceX, Arianespace, Roscosmos, CASC and the 2023 world total come from the plan cards, the rest (the 2021/2022 "Others" bars)
   is filled in so that the 2023 bars add to about 220. */
Object.assign(STR, {
  title: ["Clustered Bar Graph Reader", "समूहित दंड आलेख पढ़ें", "જૂથબદ્ધ સ્તંભાલેખ વાંચો"],
  blurb: ["Read the scale first. Then read the bars.", "पहले पैमाना पढ़ो। फिर दंड पढ़ो।", "પહેલાં માપ વાંચો. પછી સ્તંભ વાંચો."],
  finishTitle: ["You can read a clustered bar graph", "तुम समूहित दंड आलेख पढ़ सकते हो", "તમે જૂથબદ્ધ સ્તંભાલેખ વાંચી શકો છો"],
  /* the organisations */
  oSX: ["SpaceX", "स्पेसएक्स", "સ્પેસએક્સ"], oCASC: ["CASC", "CASC", "CASC"], oROS: ["Roscosmos", "रोस्कोस्मोस", "રોસ્કોસ્મોસ"],
  oARI: ["Arianespace", "एरियनस्पेस", "એરિયનસ્પેસ"], oOTH: ["Others", "अन्य", "અન્ય"],
  /* words on the board */
  about: ["about", "लगभग", "લગભગ"], axisTitle: ["Rocket launches (number of rockets)", "रॉकेट प्रक्षेपण (रॉकेटों की संख्या)", "રૉકેટ પ્રક્ષેપણ (રૉકેટની સંખ્યા)"],
  keyHd: ["Colour = year", "रंग = वर्ष", "રંગ = વર્ષ"], unitEq: ["1 unit = {n} rockets", "1 इकाई = {n} रॉकेट", "1 એકમ = {n} રૉકેટ"],
  gapW: ["gap", "अंतर", "તફાવત"], record: ["Record", "दर्ज करें", "નોંધો"], recorded: ["Recorded: {l}", "दर्ज: {l}", "નોંધ્યું: {l}"],
  tapBar: ["Tap a bar", "दंड पर दबाओ", "સ્તંભ પર ટેપ કરો"],
  /* tasks */
  tPickLine: ["What is written beside each group of bars?", "दंडों के हर समूह के पास क्या लिखा है?", "સ્તંભોના દરેક જૂથ પાસે શું લખ્યું છે?"],
  tKey: ["Match each colour to its year.", "हर रंग को उसके वर्ष से मिलाओ।", "દરેક રંગને તેના વર્ષ સાથે મેળવો."],
  tScale: ["Look at the two marked lines. One unit = how many rockets?", "दो चिह्नित रेखाओं को देखो। 1 इकाई = कितने रॉकेट?", "બે ચિહ્નિત રેખાઓ જુઓ. 1 એકમ = કેટલાં રૉકેટ?"],
  tRead: ["Read {o} in {y}. Put the line at the end of the bar.", "{y} में {o} को पढ़ो। रेखा को दंड के सिरे पर रखो।", "{y} માં {o} વાંચો. રેખાને સ્તંભના છેડે મૂકો."],
  tCmp: ["How do the rockets of {o} in {b} compare with {a}?", "{a} की तुलना में {b} में {o} के रॉकेट कितने हैं?", "{a} ની સરખામણીમાં {b} માં {o} ના રૉકેટ કેટલાં છે?"],
  tGather: ["Read the bars this card needs. {s}", "इस कार्ड के लिए ज़रूरी दंड पढ़ो। {s}", "આ કાર્ડ માટે જરૂરી સ્તંભ વાંચો. {s}"],
  tVerdict: ["{s} Is it justified?", "{s} क्या यह सिद्ध होता है?", "{s} શું આ સાબિત થાય છે?"],
  tTotal: ["Estimate the 2023 world total. Read all {n} bars of 2023.", "2023 का विश्व कुल अनुमानित करो। 2023 के सभी {n} दंड पढ़ो।", "2023 નો વિશ્વ કુલ આંક અંદાજો. 2023 ના બધા {n} સ્તંભ વાંચો."],
  tRange: ["Which range holds the 2023 world total?", "2023 का विश्व कुल किस सीमा में है?", "2023 નો વિશ્વ કુલ આંક કઈ સીમામાં છે?"],
  s3: ["Arianespace launched fewer rockets every year.", "एरियनस्पेस ने हर साल पहले से कम रॉकेट छोड़े।", "એરિયનસ્પેસે દર વર્ષે ઓછાં રૉકેટ છોડ્યાં."],
  s4: ["Roscosmos launched more than 60 rockets in the three years.", "रोस्कोस्मोस ने तीन सालों में 60 से ज़्यादा रॉकेट छोड़े।", "રોસ્કોસ્મોસે ત્રણ વર્ષમાં 60 થી વધુ રૉકેટ છોડ્યાં."],
  s5: ["CASC launched around 40 rockets a year, on average.", "CASC ने औसतन साल में लगभग 40 रॉकेट छोड़े।", "CASC એ સરેરાશ વર્ષે લગભગ 40 રૉકેટ છોડ્યાં."],
  /* answer options */
  oYearW: ["Year", "वर्ष", "વર્ષ"], oOrg: ["Organisation", "संस्था", "સંસ્થા"], oNum: ["Number of rockets", "रॉकेटों की संख्या", "રૉકેટની સંખ્યા"],
  oHalf: ["About half as many", "लगभग आधे", "લગભગ અડધાં"], oTwice: ["About twice as many", "लगभग दो गुने", "લગભગ બમણાં"], oSame: ["About the same", "लगभग उतने ही", "લગભગ એટલાં જ"],
  oJust: ["Justified", "सिद्ध होता है", "સાબિત થાય છે"], oNot: ["Not justified", "सिद्ध नहीं होता", "સાબિત થતું નથી"],
  oR1: ["Under 100", "100 से कम", "100 થી ઓછા"], oR2: ["100 to 200", "100 से 200", "100 થી 200"], oR3: ["200 to 400", "200 से 400", "200 થી 400"],
  /* pill messages (<= 44 characters) */
  sLine: ["Look at the words beside the bars.", "दंडों के पास लिखे शब्द देखो।", "સ્તંભો પાસે લખેલા શબ્દો જુઓ."],
  rLine: ["Yes! Each group is one organisation.", "हाँ! हर समूह एक संस्था है।", "હા! દરેક જૂથ એક સંસ્થા છે."],
  mLine: ["Read the names beside the bars again.", "दंडों के पास के नाम फिर पढ़ो।", "સ્તંભો પાસેનાં નામ ફરી વાંચો."],
  aLine: ["The names are organisations.", "ये नाम संस्थाओं के हैं।", "આ નામ સંસ્થાઓનાં છે."],
  sKey: ["Tap a colour until its year shows.", "रंग पर तब तक दबाओ जब तक वर्ष दिखे।", "વર્ષ દેખાય ત્યાં સુધી રંગ પર ટેપ કરો."],
  rKey: ["Right! Each colour is one year.", "सही! हर रंग एक वर्ष है।", "સાચું! દરેક રંગ એક વર્ષ છે."],
  mKey: ["Check the key and try again.", "कुंजी देखो और फिर कोशिश करो।", "સંકેતસૂચિ જુઓ અને ફરી પ્રયત્ન કરો."],
  aKey: ["The key is filled in for you.", "कुंजी भर दी गई है।", "સંકેતસૂચિ ભરી દીધી છે."],
  sGapSel: ["Now enter the gap between {a} and {b}.", "अब {a} और {b} का अंतर लिखो।", "હવે {a} અને {b} વચ્ચેનો તફાવત લખો."],
  mGap: ["Look at {a} and {b}. What is the gap?", "{a} और {b} देखो। अंतर कितना है?", "{a} અને {b} જુઓ. તફાવત કેટલો છે?"],
  rScale: ["Yes! 1 unit stands for {n} rockets.", "हाँ! 1 इकाई = {n} रॉकेट।", "હા! 1 એકમ = {n} રૉકેટ."],
  aScale: ["1 unit = {n} rockets.", "1 इकाई = {n} रॉकेट।", "1 એકમ = {n} રૉકેટ."],
  sRead: ["Slide the line to the end of the bar.", "रेखा को दंड के सिरे तक सरकाओ।", "રેખાને સ્તંભના છેડા સુધી ખસેડો."],
  rRead: ["Good! About {v}.", "बढ़िया! लगभग {v}।", "સરસ! લગભગ {v}."],
  mRead: ["The bar end is between {lo} and {hi}.", "दंड का सिरा {lo} और {hi} के बीच है।", "સ્તંભનો છેડો {lo} અને {hi} વચ્ચે છે."],
  aRead: ["The bar ends at about {v}.", "दंड लगभग {v} पर खत्म होता है।", "સ્તંભ લગભગ {v} પર પૂરો થાય છે."],
  sCmp: ["Compare the two readings.", "दोनों मानों की तुलना करो।", "બંને મૂલ્યોની સરખામણી કરો."],
  rCmp: ["Yes! About twice as many.", "हाँ! लगभग दो गुने।", "હા! લગભગ બમણાં."],
  mCmp: ["Put the first bar twice. Compare.", "पहले दंड को दो बार रखकर देखो।", "પહેલો સ્તંભ બે વાર મૂકીને જુઓ."],
  aCmp: ["{b} is about twice {a}.", "{b}, {a} का लगभग दो गुना है।", "{b}, {a} કરતાં લગભગ બમણું છે."],
  sGather: ["Tap a bar. Set the line. Press Record.", "दंड पर दबाओ। रेखा रखो। दर्ज करें दबाओ।", "સ્તંભ પર ટેપ કરો. રેખા મૂકો. નોંધો દબાવો."],
  mWrongOrg: ["This card is about {o}.", "यह कार्ड {o} के बारे में है।", "આ કાર્ડ {o} વિશે છે."],
  mWrongYear: ["Use only the {y} bars.", "सिर्फ़ {y} के दंड लो।", "ફક્ત {y} ના સ્તંભ લો."],
  mTapFirst: ["Tap a bar first.", "पहले एक दंड पर दबाओ।", "પહેલાં એક સ્તંભ પર ટેપ કરો."],
  mRec: ["{o} {y}: about {v}.", "{o} {y}: लगभग {v}।", "{o} {y}: લગભગ {v}."],
  mAllRec: ["All read. Press Check.", "सब पढ़ लिए। जाँचें दबाओ।", "બધા વાંચ્યા. તપાસો દબાવો."],
  rGather: ["All bars read. Now decide.", "सब दंड पढ़ लिए। अब तय करो।", "બધા સ્તંભ વાંચ્યા. હવે નક્કી કરો."],
  mGather: ["{o} {y}: between {lo} and {hi}.", "{o} {y}: {lo} और {hi} के बीच।", "{o} {y}: {lo} અને {hi} વચ્ચે."],
  aGather: ["The bars are read for you.", "दंड तुम्हारे लिए पढ़ दिए गए हैं।", "સ્તંભ તમારા માટે વાંચી દીધા છે."],
  sVerd: ["Is the card justified by the bars?", "क्या दंडों से यह कार्ड सिद्ध होता है?", "શું સ્તંભો પરથી આ કાર્ડ સાબિત થાય છે?"],
  rVerdY: ["Right! The bars show it.", "सही! दंड यह दिखाते हैं।", "સાચું! સ્તંભ આ દર્શાવે છે."],
  rVerdN: ["Right! The bars do not show it.", "सही! दंड यह नहीं दिखाते।", "સાચું! સ્તંભ આ દર્શાવતા નથી."],
  mVerd: ["Look at the deciding bars again.", "निर्णायक दंडों को फिर देखो।", "નિર્ણાયક સ્તંભો ફરી જુઓ."],
  aVerd: ["The deciding bars are shown.", "निर्णायक दंड दिखाए गए हैं।", "નિર્ણાયક સ્તંભ બતાવ્યા છે."],
  sTotal: ["Read each 2023 bar. Record each one.", "2023 का हर दंड पढ़ो और दर्ज करो।", "2023 નો દરેક સ્તંભ વાંચી નોંધો."],
  sRange: ["Add the readings. Pick the range.", "मान जोड़ो। सीमा चुनो।", "મૂલ્યો ઉમેરો. સીમા પસંદ કરો."],
  rRange: ["Yes! About {t}: {lo} to {hi}.", "हाँ! लगभग {t}: {lo} से {hi}।", "હા! લગભગ {t}: {lo} થી {hi}."],
  mRange: ["Add the readings again.", "मानों को फिर जोड़ो।", "મૂલ્યો ફરી ઉમેરો."],
  aRange: ["The total is in this range.", "कुल इसी सीमा में है।", "કુલ આ સીમામાં છે."],
  /* hints */
  hL1: ["Look at the left side of the graph.", "आलेख का बायाँ भाग देखो।", "આલેખની ડાબી બાજુ જુઓ."],
  hL2: ["Each group of bars has one name.", "दंडों के हर समूह का एक नाम है।", "સ્તંભોના દરેક જૂથનું એક નામ છે."],
  hL3: ["The names are not years or numbers.", "ये नाम वर्ष या संख्या नहीं हैं।", "આ નામ વર્ષ કે સંખ્યા નથી."],
  hK1: ["What does each colour stand for?", "हर रंग किसके लिए है?", "દરેક રંગ શાના માટે છે?"],
  hK2: ["Find the key on the graph.", "आलेख में कुंजी ढूँढो।", "આલેખમાં સંકેતસૂચિ શોધો."],
  hS1: ["What does each guideline stand for?", "हर ग्रिड रेखा क्या दर्शाती है?", "દરેક ગ્રિડ રેખા શું દર્શાવે છે?"],
  hS2: ["Look at the two marked lines. Find the gap.", "दो चिह्नित रेखाओं को देखो। अंतर ढूँढो।", "બે ચિહ્નિત રેખાઓ જુઓ. તફાવત શોધો."],
  hS3: ["Gap = bigger value − smaller value.", "अंतर = बड़ा मान − छोटा मान", "તફાવત = મોટું મૂલ્ય − નાનું મૂલ્ય"],
  hR1: ["Drag the line along the bars.", "रेखा को दंडों पर सरकाओ।", "રેખાને સ્તંભો પર ખસેડો."],
  hR2: ["Stop at the very end of the bar.", "दंड के बिल्कुल सिरे पर रुको।", "સ્તંભના બરાબર છેડે અટકો."],
  hR3: ["Use + or − to nudge it by one.", "+ या − से एक-एक करके खिसकाओ।", "+ કે − થી એક-એક ખસેડો."],
  hG1: ["Which bars does this card talk about?", "यह कार्ड किन दंडों की बात करता है?", "આ કાર્ડ કયા સ્તંભની વાત કરે છે?"],
  hG2: ["Read only those bars, one at a time.", "सिर्फ़ वही दंड एक-एक करके पढ़ो।", "ફક્ત એ સ્તંભ એક-એક કરીને વાંચો."],
  hV1: ["Which readings decide the card?", "कौन-से मान कार्ड तय करते हैं?", "કયાં મૂલ્યો કાર્ડ નક્કી કરે છે?"],
  hVf2: ["Is each year lower than the one before?", "क्या हर साल पिछले से कम है?", "શું દર વર્ષે પાછલા કરતાં ઓછું છે?"],
  hVf3: ["Compare 2021 and 2022, then 2022 and 2023.", "2021 और 2022, फिर 2022 और 2023 देखो।", "2021 અને 2022, પછી 2022 અને 2023 જુઓ."],
  hAdd3: ["Add the three readings.", "तीनों मानों को जोड़ो।", "ત્રણેય મૂલ્યો ઉમેરો."],
  hOver60: ["Is the total more than 60?", "क्या कुल 60 से ज़्यादा है?", "શું કુલ 60 થી વધુ છે?"],
  hDiv3: ["Divide the total by 3. Is it near 40?", "कुल को 3 से भाग दो। क्या यह 40 के पास है?", "કુલને 3 વડે ભાગો. શું તે 40 ની નજીક છે?"],
  hT1: ["Which year does the card ask about?", "कार्ड किस वर्ष के बारे में पूछता है?", "કાર્ડ કયા વર્ષ વિશે પૂછે છે?"],
  hT2: ["Read every bar of that colour.", "उस रंग का हर दंड पढ़ो।", "એ રંગનો દરેક સ્તંભ વાંચો."],
  hRg1: ["Add up your readings.", "अपने मानों को जोड़ो।", "તમારાં મૂલ્યો ઉમેરો."],
  hRg2: ["Is the total near 100, 200 or 400?", "क्या कुल 100, 200 या 400 के पास है?", "શું કુલ 100, 200 કે 400 ની નજીક છે?"],
  hRg3: ["Compare your total with each range.", "अपने कुल को हर सीमा से मिलाओ।", "તમારા કુલને દરેક સીમા સાથે સરખાવો."],
  hC1: ["Look at your two readings.", "अपने दोनों मानों को देखो।", "તમારાં બંને મૂલ્યો જુઓ."],
  hC2: ["How many times does {a} fit in {b}?", "{b} में {a} कितनी बार आता है?", "{b} માં {a} કેટલી વાર આવે છે?"],
  hC3: ["Is {b} close to {a} + {a}?", "क्या {b}, {a} + {a} के पास है?", "શું {b}, {a} + {a} ની નજીક છે?"],
  /* the working / tape */
  vFewerN: ["Not lower every year.", "हर साल कम नहीं।", "દર વર્ષે ઓછાં નથી."],
  vFewerY: ["Lower every year: justified.", "हर साल कम: सिद्ध होता है।", "દર વર્ષે ઓછાં: સાબિત થાય છે."],
  v60N: ["{s} is not more than 60.", "{s}, 60 से ज़्यादा नहीं है।", "{s}, 60 થી વધુ નથી."],
  vAvgY: ["Close to 40: justified.", "40 के पास: सिद्ध होता है।", "40 ની નજીક: સાબિત થાય છે."],
  vTot: ["{t} is in {lo} to {hi}.", "{t}, {lo} से {hi} के बीच है।", "{t}, {lo} થી {hi} ની વચ્ચે છે."],
  vCmp: ["Twice {a} is {d}, close to {b}.", "{a} का दुगुना {d} है, {b} के पास।", "{a} નું બમણું {d} છે, {b} ની નજીક."],
  wScale1: ["Neighbouring guidelines: {a} and {b}.", "पास-पास की रेखाएँ: {a} और {b}।", "બાજુ-બાજુની રેખા: {a} અને {b}."],
  wScale2: ["{b} − {a} = {n}, so 1 unit = {n} rockets.", "{b} − {a} = {n}, इसलिए 1 इकाई = {n} रॉकेट।", "{b} − {a} = {n}, એટલે 1 એકમ = {n} રૉકેટ."],
  wRead: ["{o}: about {a} in {ya}, about {b} in {yb}.", "{o}: {ya} में लगभग {a}, {yb} में लगभग {b}।", "{o}: {ya} માં લગભગ {a}, {yb} માં લગભગ {b}."],
  wBars: ["{o}: {l}", "{o}: {l}", "{o}: {l}"]
});

var YRS = [2021, 2022, 2023], YCOL = ["#4E81B6", "#E8806D", "#F2B705"], YEDGE = ["#2F5D8A", "#A63E2E", "#C48A00"];
/* the clusters: name key and the three bars (2021, 2022, 2023), read in the rocket units of the axis */
var ORG = [{ n: "oSX", v: [31, 61, 129] }, { n: "oCASC", v: [48, 35, 45] }, { n: "oROS", v: [16, 21, 18] }, { n: "oARI", v: [15, 6, 3] }, { n: "oOTH", v: [30, 28, 25] }];
var NB = ORG.length * 3, AXMAX = 140, GAP = 20, TOL = 4;
var RR = [
  { steps: ["pickLine", "key", "scale"], pl: ["oOrg", ["oYearW", "oOrg", "oNum"]] },
  { steps: ["readA", "readB", "pickCmp"], org: 0, a: 0, b: 1 },
  { steps: ["gather", "pickVerdict"], org: 3, kind: "fewer", stmt: "s3" },
  { steps: ["gather", "pickVerdict"], org: 2, kind: "over60", stmt: "s4" },
  { steps: ["gather", "pickVerdict"], org: 1, kind: "avg40", stmt: "s5" },
  { steps: ["total", "pickRange"], yr: 2 }
];
var GM = { x0: 282, x1: 900, ux: 4, yT: 96, yB: 380, ch: 57, bt: 14, gp: 2 };

function barVal(b) { return ORG[Math.floor(b / 3)].v[b % 3]; }
function barName(b) { return tr(ORG[Math.floor(b / 3)].n); }
function sumOf(a) { var s = 0, i; for (i = 0; i < a.length; i++) s += a[i]; return s; }
function isRead(id) { return id === "readA" || id === "readB" || id === "gather" || id === "total"; }
function tgtOf(r, id) { return id === "readA" ? r.org * 3 + r.a : r.org * 3 + r.b; }
function need(r, id) {   /* the bars this step asks the child to read */
  var o = [], i;
  if (id === "readA" || id === "readB") return [tgtOf(r, id)];
  if (id === "gather") { for (i = 0; i < 3; i++) o.push(r.org * 3 + i); return o; }
  for (i = 0; i < ORG.length; i++) o.push(i * 3 + r.yr); return o;
}
function verdictOf(r) {   /* computed from the card's data, never typed in */
  var v = ORG[r.org].v, s = sumOf(v);
  if (r.kind === "fewer") return v[0] > v[1] && v[1] > v[2];
  if (r.kind === "over60") return s > 60;
  return Math.abs(s / 3 - 40) <= 5;
}
function totalOf(r) { return sumOf(ORG.map(function (o) { return o.v[r.yr]; })); }
function rangeOf(t) { return t < 100 ? ["oR1", 0, 100] : t < 200 ? ["oR2", 100, 200] : ["oR3", 200, 400]; }
function cmpKey(a, b) { var q = b / a; return q >= 1.8 && q <= 2.2 ? "oTwice" : q <= 0.55 ? "oHalf" : "oSame"; }
function barRect(b) { var ci = Math.floor(b / 3), top = GM.yT + ci * GM.ch + (GM.ch - (3 * GM.bt + 2 * GM.gp)) / 2; return { y: top + (b % 3) * (GM.bt + GM.gp), h: GM.bt }; }
function valX(v) { return GM.x0 + v * GM.ux; }
function valAt(x) { return clampN(Math.round((x - GM.x0) / GM.ux), 0, AXMAX); }
function nearBar(y) {
  var best = -1, bd = 1e9, b, rc, d; if (y < GM.yT - 6 || y > GM.yB + 6) return -1;
  for (b = 0; b < NB; b++) { rc = barRect(b); d = Math.abs(y - (rc.y + rc.h / 2)); if (d < bd) { bd = d; best = b; } }
  return best;
}
function setV(w, v) { w.v = v; w.flash = null; }
function nudge(d) { var w = S.w; setV(w, clampN(w.v + d, 0, AXMAX)); sfx.tick(); }
function typeKey(k) {
  var w = S.w; if (S.closed) return; w.flash = null;
  if (k === "c") w.typed = ""; else if (k === "b") w.typed = w.typed.slice(0, -1); else if (w.typed.length < 3) w.typed = w.typed === "0" ? k : w.typed + k;
  sfx.tick();
}
function doRecord() {
  var w = S.w, r = roundOf(), id = stepId(), ns = need(r, id), all;
  if (w.sel < 0) { softMiss(tr("mTapFirst")); return; }
  if (w.v <= 0) { softMiss(tr("sRead")); return; }
  w.rec[w.sel] = w.v; w.flash = null; sfx.pop();
  all = ns.every(function (b) { return w.rec[b] != null; });
  say(all ? tr("mAllRec") : tr("mRec", { o: barName(w.sel), y: YRS[w.sel % 3], v: w.v }), "good");
}
function tapeOf(r) {   /* the working, computed from the card's data */
  var v, s, rg;
  if (r.kind) {
    v = ORG[r.org].v; s = sumOf(v);
    if (r.kind === "fewer") return [v.join(" → "), tr(verdictOf(r) ? "vFewerY" : "vFewerN")];
    if (r.kind === "over60") return [v.join(" + ") + " = " + s, tr("v60N", { s: s })];
    return [v.join(" + ") + " = " + s, s + " ÷ 3 = " + tr("about") + " " + fmt(s / 3, 2), tr("vAvgY")];
  }
  if (r.yr != null) { v = ORG.map(function (o) { return o.v[r.yr]; }); s = sumOf(v); rg = rangeOf(s); return [v.join(" + ") + " = " + s, tr("vTot", { t: s, lo: rg[1], hi: rg[2] })]; }
  if (r.a != null) { v = ORG[r.org].v; return [tr("vCmp", { a: v[r.a], b: v[r.b], d: 2 * v[r.a] })]; }
  return [];
}
function readLine(r) {   /* after a wrong answer: the deciding readings only, not the conclusion */
  if (r.kind) return [ORG[r.org].v.join(" · ")];
  if (r.yr != null) return [ORG.map(function (o) { return o.v[r.yr]; }).join(" · ")];
  return null;
}
function showTape(r, id) { return (isPick(id) && id !== "pickLine") && (S.closed || (S.tries[id] || 0) > 0); }

function legend(g, x, y) {
  var i; el("rect", { x: x, y: y, width: 340, height: 50, rx: 14, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  for (i = 0; i < 3; i++) {
    el("rect", { x: x + 16 + i * 108, y: y + 12, width: 26, height: 26, rx: 6, fill: YCOL[i], stroke: YEDGE[i], "stroke-width": 2 }, g);
    txt(g, String(YRS[i]), x + 50 + i * 108, y + 36, { size: "micro", weight: REG, fill: C.ink });
  }
}
function tapeCard(g, lines, top, bot) {   /* returns the bottom of the card */
  var cx0 = valX(56), cw = GM.x1 - cx0 - 6, ls = [], i, h;
  lines.forEach(function (s, k) { wrapLines(s, cw - 28, T.micro).forEach(function (ln) { ls.push({ t: ln, b: k === lines.length - 1 }); }); });
  h = ls.length * 40 + 24;
  el("rect", { x: cx0, y: top, width: cw, height: h, rx: 16, fill: C.warmPale, stroke: C.warm, "stroke-width": 3 }, g);
  for (i = 0; i < ls.length; i++) txt(g, ls[i].t, cx0 + 16, top + 42 + i * 40, { size: "micro", weight: ls[i].b ? BOLD : REG, fill: C.ink });
  return top + h;
}
function drawGuides(g, marks) {
  var gi, v, x, m, kind;
  for (gi = 0; gi <= AXMAX / GAP; gi++) {
    v = gi * GAP; x = valX(v); m = marks[v];
    el("line", { x1: x, y1: m ? 58 : GM.yT, x2: x, y2: GM.yB, stroke: m ? (m === "miss" ? C.coral : C.purple) : (v === 0 ? C.pill : C.hair), "stroke-width": m ? 6 : v === 0 ? 4 : 3, "stroke-linecap": "round" }, g);
  }
  for (gi = 0; gi <= AXMAX / GAP; gi++) {
    v = gi * GAP; x = valX(v); m = marks[v];
    if (m) chip(g, x, GM.yB + 28, String(v), { size: "micro", minw: 70, fill: m === "miss" ? "#FDECE8" : C.accentPale, stroke: m === "miss" ? C.coral : C.purple, ink: m === "miss" ? C.coralDark : C.accentDark });
    else txt(g, String(v), x, GM.yB + 39, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft });
  }
}
function drawLine(g, w) {
  var lx = valX(w.v), label = tr("about") + " " + w.v, cw = Math.max(170, measure(label, T.label) + 44), cx = clampN(lx, GM.x0 - 20 + cw / 2, GM.x1 + 20 - cw / 2), hg;
  gline(g, [lx, 84], [lx, GM.yB], C.purple, 6);
  el("circle", { cx: lx, cy: GM.yB, r: 9, fill: C.purple, stroke: "#fff", "stroke-width": 3 }, g);
  hg = grp(g, { "data-drag": "line" });
  el("rect", { x: cx - cw / 2 - 8, y: 20, width: cw + 16, height: 80, rx: 20, fill: "transparent" }, hg);
  el("rect", { x: cx - cw / 2, y: 38, width: cw, height: 48, rx: 24, fill: C.purple, stroke: "#fff", "stroke-width": 3 }, hg);
  el("path", { d: "M" + (lx - 10) + " 84 L" + lx + " 98 L" + (lx + 10) + " 84 Z", fill: C.purple }, hg);
  txt(hg, label, cx, 72, { size: "label", anchor: "middle", fill: "#fff", maxw: cw - 16, sizes: ["label", "micro"] });
}
function panelRead(g, px, r, id, w) {
  var gather = id === "gather" || id === "total", sel = w.sel, y0 = 40, ns = need(r, id), rec = [], t1, k;
  el("rect", { x: px, y: y0, width: 434, height: 100, rx: 20, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  t1 = sel >= 0 ? barName(sel) + " · " + YRS[sel % 3] : tr("tapBar");
  txt(g, t1, px + 20, y0 + 38, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 394, sizes: ["micro"] });
  txt(g, sel >= 0 ? tr("about") + " " + w.v : "–", px + 20, y0 + 82, { size: "prompt", fill: C.ink, maxw: 394, sizes: ["prompt", "label", "micro"] });
  stepper(g, "nud", px, y0 + 112, 434, 104, String(w.v), function () { nudge(-1); }, function () { nudge(1); }, { off: S.closed || (gather && sel < 0), minusOff: w.v <= 0, plusOff: w.v >= AXMAX });
  if (gather) {
    bbtn(g, "rec", "Record", px, y0 + 228, 434, 104, tr("record"), doRecord, { kind: "primary", size: "prompt", disabled: S.closed, dim: false });
    for (k = 0; k < ns.length; k++) if (w.rec[ns[k]] != null) rec.push(w.rec[ns[k]]);
    txt(g, tr("recorded", { l: rec.length ? rec.join(" · ") : "–" }), px + 4, y0 + 228 + 104 + 40, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 430, sizes: ["micro"] });
  }
}
function panelKey(g, px, w) {
  var i; txt(g, tr("keyHd"), px + 4, 62, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 430, sizes: ["micro"] });
  for (i = 0; i < 3; i++) (function (k) {
    var y = 80 + k * 116, b = bbtn(g, "key" + k, "colour " + (k + 1), px, y, 434, 104, null, function () { w.key[k] = (w.key[k] + 1) % 4; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: S.closed, dim: false });
    el("rect", { x: px + 28, y: y + 26, width: 72, height: 52, rx: 12, fill: YCOL[k], stroke: YEDGE[k], "stroke-width": 3 }, b);
    txt(b, w.key[k] ? String(YRS[w.key[k] - 1]) : "?", px + 140, y + 66, { size: "xl", fill: w.key[k] ? C.ink : C.inkSoft });
  })(i);
}
function panelScale(g, px, w) {
  var ks = ["7", "8", "9", "b", "4", "5", "6", "c", "1", "2", "3", "0"], i, c, rw, x, y, b;
  el("rect", { x: px, y: 38, width: 434, height: 58, rx: 18, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, tr("unitEq", { n: w.typed || "?" }), px + 217, 38 + 29 + 11, { size: "label", anchor: "middle", fill: C.ink, maxw: 410, sizes: ["label", "micro"] });
  for (i = 0; i < ks.length; i++) {
    c = i % 4; rw = Math.floor(i / 4); x = px + c * 110; y = 106 + rw * 110;
    (function (k) {
      var bt = bbtn(g, "k" + (k === "b" ? "bk" : k === "c" ? "clr" : k), k === "b" ? "back" : k === "c" ? "clear" : k, x, y, 104, 104, k === "b" ? null : (k === "c" ? "C" : k), function () { typeKey(k); }, { kind: k === "b" || k === "c" ? "warm" : "ghost", size: "xl", disabled: S.closed, dim: false });
      if (k === "b") {
        el("path", { d: "M" + (x + 30) + " " + (y + 52) + " h44 M" + (x + 48) + " " + (y + 36) + " l-18 16 l18 16", fill: "none", stroke: C.warmDark, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, bt);
      }
    })(ks[i]);
  }
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var w = { v: 0, sel: -1, rec: {}, drag: false, flash: null, g: r.steps.indexOf("scale") >= 0 ? [40, 60] : [], typed: "", key: [0, 0, 0] };   /* the neighbouring pair is marked for the child: nothing to find or tap, only the gap to type */
    if (r.steps[0] === "readA") w.sel = tgtOf(r, "readA");
    return w;
  },
  onStep: function (r, id, w) {
    w.flash = null; w.drag = false;
    if (id === "readB") { w.sel = tgtOf(r, "readB"); w.v = 0; }
    if (id === "gather" || id === "total") { w.sel = -1; w.v = 0; }
  },
  task: function (r, id) {
    if (id === "pickLine") return tr("tPickLine");
    if (id === "key") return tr("tKey");
    if (id === "scale") return tr("tScale");
    if (id === "readA" || id === "readB") { var b = tgtOf(r, id); return tr("tRead", { o: barName(b), y: YRS[b % 3] }); }
    if (id === "pickCmp") return tr("tCmp", { o: tr(ORG[r.org].n), a: YRS[r.a], b: YRS[r.b] });
    if (id === "gather") return tr("tGather", { s: tr(r.stmt) });
    if (id === "pickVerdict") return tr("tVerdict", { s: tr(r.stmt) });
    if (id === "total") return tr("tTotal", { n: ORG.length });
    return tr("tRange");
  },
  say: function (r, id) {
    return { pickLine: tr("sLine"), key: tr("sKey"), scale: tr("sGapSel", { a: 40, b: 60 }), readA: tr("sRead"), readB: tr("sRead"), pickCmp: tr("sCmp"), gather: tr("sGather"), pickVerdict: tr("sVerd"), total: tr("sTotal"), pickRange: tr("sRange") }[id];
  },
  ready: function (r, id, w) {
    if (id === "key") return w.key.every(function (k) { return k > 0; });
    if (id === "scale") return w.g.length === 2 && w.typed !== "";
    if (id === "readA" || id === "readB") return w.v > 0;
    if (id === "gather" || id === "total") return need(r, id).every(function (b) { return w.rec[b] != null; });
    return true;
  },
  judge: function (r, id, w) {
    var b, tv, lo, bad = [];
    if (id === "key") return w.key.every(function (k, i) { return k === i + 1; }) ? null : { kind: "key" };
    if (id === "scale") {
      if (parseInt(w.typed, 10) === w.g[1] - w.g[0]) return null;
      w.flash = { s: 1 }; return { kind: "gap", a: w.g[0], b: w.g[1] };
    }
    if (id === "readA" || id === "readB") {
      b = tgtOf(r, id); tv = barVal(b);
      if (Math.abs(w.v - tv) <= TOL) { w.rec[b] = tv; return null; }
      w.flash = { b: b }; lo = Math.floor(tv / GAP) * GAP; return { kind: "far", b: b, lo: lo, hi: lo + GAP };
    }
    if (id === "gather" || id === "total") {
      need(r, id).forEach(function (q) { if (Math.abs(w.rec[q] - barVal(q)) > TOL) bad.push(q); });
      if (!bad.length) { need(r, id).forEach(function (q) { w.rec[q] = barVal(q); }); return null; }
      b = bad[0]; tv = barVal(b); lo = Math.floor(tv / GAP) * GAP;
      w.sel = b; w.v = w.rec[b]; bad.forEach(function (q) { delete w.rec[q]; }); w.flash = { b: b };
      return { kind: "far", b: b, o: barName(b), y: YRS[b % 3], lo: lo, hi: lo + GAP };
    }
    return null;
  },
  reveal: function (r, id, w) {
    w.flash = null;
    if (id === "key") w.key = [1, 2, 3];
    if (id === "scale") { w.g = [40, 60]; w.typed = String(GAP); }
    if (id === "readA" || id === "readB") { w.v = barVal(tgtOf(r, id)); w.rec[tgtOf(r, id)] = w.v; }
    if (id === "gather" || id === "total") need(r, id).forEach(function (q) { w.rec[q] = barVal(q); });
  },
  pick: function (r, id) {
    var o, a;
    if (id === "pickLine") { o = r.pl[1]; a = r.pl[0]; }
    else if (id === "pickCmp") { o = ["oHalf", "oTwice", "oSame"]; a = cmpKey(ORG[r.org].v[r.a], ORG[r.org].v[r.b]); }
    else if (id === "pickVerdict") { o = ["oJust", "oNot"]; a = verdictOf(r) ? "oJust" : "oNot"; }
    else { o = ["oR1", "oR2", "oR3"]; a = rangeOf(totalOf(r))[0]; }
    return { opts: o.map(function (k) { return tr(k); }), ans: tr(a) };
  },
  truth: function (r) {
    var id = r.steps[r.steps.length - 1];
    if (id === "scale") return tr("unitEq", { n: GAP });
    return this.pick(r, id).ans;
  },
  msg: function (r, id, kind, j) {
    var b, v;
    if (id === "pickLine") return kind === "right" ? tr("rLine") : kind === "ans" ? tr("aLine") : tr("mLine");
    if (id === "key") return kind === "right" ? tr("rKey") : kind === "ans" ? tr("aKey") : tr("mKey");
    if (id === "scale") return kind === "right" ? tr("rScale", { n: GAP }) : kind === "ans" ? tr("aScale", { n: GAP }) : tr("mGap", { a: j ? j.a : 40, b: j ? j.b : 60 });
    if (id === "readA" || id === "readB") {
      b = tgtOf(r, id); v = barVal(b);
      return kind === "right" ? tr("rRead", { v: v }) : kind === "ans" ? tr("aRead", { v: v }) : tr("mRead", { lo: j.lo, hi: j.hi });
    }
    if (id === "gather" || id === "total") return kind === "right" ? tr("rGather") : kind === "ans" ? tr("aGather") : tr("mGather", { o: j.o, y: j.y, lo: j.lo, hi: j.hi });
    if (id === "pickCmp") return kind === "right" ? tr("rCmp") : kind === "ans" ? tr("aCmp", { a: ORG[r.org].v[r.a], b: ORG[r.org].v[r.b] }) : tr("mCmp");
    if (id === "pickVerdict") return kind === "right" ? tr(verdictOf(r) ? "rVerdY" : "rVerdN") : kind === "ans" ? tr("aVerd") : tr("mVerd");
    if (kind === "right") { var t = totalOf(r), rg = rangeOf(t); return tr("rRange", { t: t, lo: rg[1], hi: rg[2] }); }
    return kind === "ans" ? tr("aRange") : tr("mRange");
  },
  hints: function (r, id) {
    var a, b;
    if (id === "pickLine") return [tr("hL1"), tr("hL2"), tr("hL3")];
    if (id === "key") return [tr("hK1"), tr("hK2"), tr("sKey")];
    if (id === "scale") return [tr("hS1"), tr("hS2"), tr("hS3")];
    if (id === "readA" || id === "readB") return [tr("hR1"), tr("hR2"), tr("hR3")];
    if (id === "pickCmp") { a = ORG[r.org].v[r.a]; b = ORG[r.org].v[r.b]; return [tr("hC1"), tr("hC2", { a: a, b: b }), tr("hC3", { a: a, b: b })]; }
    if (id === "gather") return [tr("hG1"), tr("hG2"), tr("sGather")];
    if (id === "pickVerdict") return r.kind === "fewer" ? [tr("hV1"), tr("hVf2"), tr("hVf3")] : r.kind === "over60" ? [tr("hV1"), tr("hAdd3"), tr("hOver60")] : [tr("hV1"), tr("hAdd3"), tr("hDiv3")];
    if (id === "total") return [tr("hT1"), tr("hT2"), tr("sGather")];
    return [tr("hRg1"), tr("hRg2"), tr("hRg3")];
  },
  working: function (r) {
    var v, l = [];
    if (r.kind) { v = ORG[r.org].v; l.push(tr("wBars", { o: tr(ORG[r.org].n), l: v.join(", ") })); return l.concat(tapeOf(r)); }
    if (r.yr != null) { v = ORG.map(function (o) { return o.v[r.yr]; }); l.push(tr("wBars", { o: "2023", l: v.join(", ") })); return l.concat(tapeOf(r)); }
    if (r.a != null) { v = ORG[r.org].v; return [tr("wRead", { o: tr(ORG[r.org].n), a: v[r.a], b: v[r.b], ya: YRS[r.a], yb: YRS[r.b] })].concat(tapeOf(r)); }
    return [tr("wScale1", { a: 40, b: 60 }), tr("wScale2", { a: 40, b: 60, n: GAP })];
  },
  snap: function (r, w, id) {
    var o = { readingValue: w.v, selectedBar: w.sel >= 0 ? barName(w.sel) + " " + YRS[w.sel % 3] : "", recordedReadings: need(r, id).filter(function (b) { return w.rec[b] != null; }).map(function (b) { return w.rec[b]; }) };
    if (id === "scale") { o.markedGuidelines = w.g.slice(); o.typedScale = w.typed; }
    if (id === "key") o.colourYears = w.key.map(function (k) { return k ? YRS[k - 1] : 0; });
    return o;
  },
  solve: function (r, id, w) { this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id === "key") w.key = [2, 3, 1];
    if (id === "scale") { w.g = [40, 60]; w.typed = "40"; }
    if (id === "readA" || id === "readB") { var tv = barVal(tgtOf(r, id)); w.sel = tgtOf(r, id); w.v = tv + (tv > 100 ? -30 : 30); }
    if (id === "gather" || id === "total") need(r, id).forEach(function (q) { var tv2 = barVal(q); w.rec[q] = tv2 + (tv2 > 100 ? -30 : 30); });
  },
  introArt: function (g, x, y, w, h) {
    var i, ys = [YCOL[0], YCOL[1], YCOL[2]], lens = [0.5, 0.8, 0.95];
    for (i = 0; i < 3; i++) el("rect", { x: x + 60, y: y + 80 + i * 66, width: (w - 140) * lens[i], height: 48, rx: 8, fill: ys[i] }, g);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), r = roundOf(), b;
    if (isRead(id)) {
      if (kind === "down") {
        if (name !== "line") {
          if (y < GM.yT - 6 || y > GM.yB + 20 || x < GM.x0 - 30 || x > GM.x1 + 30) return;
          if (id === "gather" || id === "total") {
            b = nearBar(y);
            if (need(r, id).indexOf(b) < 0) { softMiss(id === "gather" ? tr("mWrongOrg", { o: tr(ORG[r.org].n) }) : tr("mWrongYear", { y: YRS[r.yr] })); return; }
            w.sel = b;
          }
          setV(w, valAt(x));
        }
        w.drag = true;
      } else if (kind === "move") { if (w.drag) setV(w, valAt(x)); }
      else w.drag = false;
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), rd = isRead(id), px = bw - 40 - 434, i, b, rc, ci, tp = showTape(r, id), marks = {}, tv, lo, legendOk = true, tb = 0, o;
    GM.x0 = 282; GM.x1 = pk ? bw - 56 : px - 44; GM.yT = 96; GM.yB = bh - 82;
    GM.ux = (GM.x1 - GM.x0) / AXMAX; GM.ch = (GM.yB - GM.yT) / ORG.length;
    o = Math.floor((GM.ch - 8) / 3); GM.bt = Math.min(24, o - 2); GM.gp = 2;
    /* the white plot and its guidelines */
    el("rect", { x: GM.x0 - 6, y: GM.yT - 6, width: GM.x1 - GM.x0 + 12, height: GM.yB - GM.yT + 12, rx: 10, fill: "#fff", stroke: C.hair, "stroke-width": 2 }, g);
    if (id === "scale") w.g.forEach(function (v) { marks[v] = w.flash ? "miss" : "sel"; });
    if (w.flash && w.flash.b != null) { tv = barVal(w.flash.b); lo = Math.floor(tv / GAP) * GAP; marks[lo] = "miss"; marks[lo + GAP] = "miss"; }
    drawGuides(g, marks);
    if (!rd && id !== "scale") txt(g, tr("axisTitle"), GM.x0, 72, { size: "micro", weight: REG, fill: C.inkSoft, maxw: GM.x1 - GM.x0, sizes: ["micro"] });
    /* the deciding bars, after a wrong verdict / total */
    if (tp && (id === "pickVerdict" || id === "pickRange")) {
      if (id === "pickVerdict") { ci = r.org; el("rect", { x: GM.x0 - 4, y: GM.yT + ci * GM.ch + 2, width: GM.x1 - GM.x0 + 8, height: GM.ch - 4, rx: 10, fill: C.warmPale, "fill-opacity": 0.9 }, g); }
    }
    for (ci = 0; ci < ORG.length; ci++) txt(g, tr(ORG[ci].n), GM.x0 - 18, GM.yT + ci * GM.ch + GM.ch / 2 + 11, { size: "micro", anchor: "end", fill: C.ink, maxw: 224, sizes: ["micro"] });
    for (b = 0; b < NB; b++) {
      rc = barRect(b);
      el("rect", { x: GM.x0, y: rc.y, width: barVal(b) * GM.ux, height: rc.h, rx: 3, fill: YCOL[b % 3], stroke: YEDGE[b % 3], "stroke-width": 1.5 }, g);
    }
    /* the two-times ghost on the comparison card */
    if (id === "pickCmp") {
      b = r.org * 3 + r.a; rc = barRect(b);
      el("rect", { x: valX(barVal(b)), y: rc.y, width: barVal(b) * GM.ux, height: rc.h, rx: 3, fill: "none", stroke: YEDGE[b % 3], "stroke-width": 3, "stroke-dasharray": "9 7" }, g);
    }
    if (rd && w.sel >= 0) { rc = barRect(w.sel); el("rect", { x: GM.x0 - 4, y: rc.y - 4, width: barVal(w.sel) * GM.ux + 8, height: rc.h + 8, rx: 6, fill: "none", stroke: C.ink, "stroke-width": 4 }, g); }
    if (tp && (id === "pickVerdict" || id === "pickRange")) {
      need(r, id === "pickVerdict" ? "gather" : "total").forEach(function (q) { var qr = barRect(q); el("rect", { x: GM.x0 - 4, y: qr.y - 4, width: barVal(q) * GM.ux + 8, height: qr.h + 8, rx: 6, fill: "none", stroke: C.coral, "stroke-width": 4 }, g); });
    }
    need(r, id === "pickVerdict" ? "gather" : id === "pickRange" ? "total" : id).forEach(function (q) {
      if (w.rec[q] == null || !(rd || id === "pickVerdict" || id === "pickRange")) return;
      var qr = barRect(q); el("circle", { cx: valX(w.rec[q]), cy: qr.y + qr.h / 2, r: 8, fill: C.good, stroke: "#fff", "stroke-width": 3 }, g);
    });
    /* tape and legend */
    if (tp) { var tl = S.closed ? tapeOf(r) : readLine(r); if (tl) { tb = tapeCard(g, tl, GM.yT + GM.ch + 4); if (tb > GM.yB - 62) legendOk = false; } }
    if (legendOk) legend(g, GM.x1 - 346, GM.yB - 58);
    /* the scale step: the bracket between the two chosen guidelines */
    if (id === "scale" && w.g.length === 2) {
      var xa = valX(w.g[0]), xb = valX(w.g[1]), gp = w.g[1] - w.g[0], lab = tr("gapW") + " = " + (S.closed ? gp : "?"), left = w.g[1] > 100;
      gline(g, [xa, 76], [xb, 76], C.purple, 5); gline(g, [xa, 64], [xa, 88], C.purple, 5); gline(g, [xb, 64], [xb, 88], C.purple, 5);
      txt(g, lab, left ? xa - 16 : xb + 16, 87, { size: "micro", anchor: left ? "end" : "start", fill: C.accentDark });
    }
    /* the panel, then the handle last */
    if (!pk) {
      if (id === "key") panelKey(g, px, w);
      else if (id === "scale") panelScale(g, px, w);
      else panelRead(g, px, r, id, w);
    }
    if (rd) drawLine(g, w);
  },
  geo: function () {
    var w = S.w, bars = [], b;
    for (b = 0; b < NB; b++) { var rc = barRect(b); bars.push(rc.y + rc.h / 2); }
    return { x0: GM.x0, ux: GM.ux, yT: GM.yT, yB: GM.yB, bars: bars, v: w.v, sel: w.sel, chipX: valX(w.v), chipY: 62, rec: w.rec, g: w.g, typed: w.typed };
  },
  pillKeys: { sLine: 0, rLine: 0, mLine: 0, aLine: 0, sKey: 0, rKey: 0, mKey: 0, aKey: 0, sGapSel: { a: 120, b: 140 }, mGap: { a: 120, b: 140 }, rScale: { n: 20 }, aScale: { n: 20 },
    sRead: 0, rRead: { v: 129 }, mRead: { lo: 120, hi: 140 }, aRead: { v: 129 }, sCmp: 0, rCmp: 0, mCmp: 0, aCmp: { a: 31, b: 61 }, sGather: 0, mWrongOrg: { o: "Arianespace" }, mWrongYear: { y: 2023 },
    mTapFirst: 0, mRec: { o: "Arianespace", y: 2021, v: 129 }, mAllRec: 0, rGather: 0, mGather: { o: "Arianespace", y: 2021, lo: 120, hi: 140 }, aGather: 0, sVerd: 0, rVerdY: 0, rVerdN: 0, mVerd: 0, aVerd: 0,
    sTotal: 0, sRange: 0, rRange: { t: 220, lo: 200, hi: 400 }, mRange: 0, aRange: 0, hL1: 0, hL2: 0, hL3: 0, hK1: 0, hK2: 0, hS1: 0, hS2: 0, hS3: 0, hR1: 0, hR2: 0, hR3: 0, hG1: 0, hG2: 0,
    hV1: 0, hVf2: 0, hVf3: 0, hAdd3: 0, hOver60: 0, hDiv3: 0, hT1: 0, hT2: 0, hRg1: 0, hRg2: 0, hRg3: 0, hC1: 0, hC2: { a: 129, b: 129 }, hC3: { a: 129, b: 129 } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "clustered_bar_graph_reader" });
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
