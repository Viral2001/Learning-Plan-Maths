// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch11_viral_newtools/class8_ch11_ant_path_unfolder.html ("Ant Path Unfolder", M2.S18.T18.C118.2D1; the HTML's own id was class8_ch11_ant_path_unfolder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S18.T18.C118.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Ant Path Unfolder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Ant Path Unfolder"></svg>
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
/* Ant Path Unfolder · M2.S18.T18.C118.2D1 · CBSE Class 8 maths ch 11 Exploring Some Geometric Themes.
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
var TOOL_ID = "M2.S18.T18.C118.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch11:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Ant Path Unfolder
// KEY: ant_path_unfolder
// PICS: hero_ant

/* NCERT Ganita Prakash Grade 8 ch 11 (Exploring Some Geometric Themes), "Shortest Paths on a Cuboid".
   Learning object: a path on a box becomes a path of the SAME length on a net, so the shortest path is a straight line on a suitable net,
   and every unfolding must be compared. The box is drawn as a "glass" box (hidden edges dashed) in an oblique view; the nets are
   UNFOLDED BY THE ENGINE below from the real 3D faces, so the line, its length, whether it stays inside the net and the folded-back path
   all come from the geometry, never from typed numbers. */
Object.assign(STR, {
  title: ["Ant Path Unfolder", "चींटी का रास्ता खोलो", "કીડીનો રસ્તો ખોલો"],
  blurb: ["Unfold the box. Find the ant's shortest path.", "डिब्बा खोलो। चींटी का सबसे छोटा रास्ता ढूँढो।", "ડબ્બો ખોલો. કીડીનો સૌથી ટૂંકો રસ્તો શોધો."],
  finishTitle: ["Shortest paths on a box", "डिब्बे पर सबसे छोटे रास्ते", "ડબ્બા પર સૌથી ટૂંકા રસ્તા"],
  /* task cards */
  tFind: ["Try the unfoldings. Keep the shortest line inside the net.", "जाल खोलकर देखो। जाल के अंदर की सबसे छोटी रेखा रखो।", "નેટ ખોલી જુઓ. નેટની અંદરની સૌથી ટૂંકી રેખા રાખો."],
  tReal: ["Find the unfolding with a real path. Read its length.", "ऐसा जाल खोलो जिसमें असली रास्ता बने। लंबाई पढ़ो।", "એવી નેટ ખોલો જેમાં સાચો રસ્તો બને. લંબાઈ વાંચો."],
  tLeave: ["Find an unfolding where the line leaves the net.", "ऐसा जाल खोलो जिसमें रेखा जाल से बाहर चली जाए।", "એવી નેટ ખોલો જેમાં રેખા નેટની બહાર જાય."],
  tFold: ["Pick the shortest line. Then press Fold back.", "सबसे छोटी रेखा चुनो। फिर वापस मोड़ें दबाओ।", "સૌથી ટૂંકી રેખા પસંદ કરો. પછી પાછું વાળો દબાવો."],
  pFar: ["The cube side is {a} cm. How far is the ant's shortest walk?", "घन की भुजा {a} सेमी है। चींटी का सबसे छोटा रास्ता कितना है?", "સમઘનની બાજુ {a} સેમી છે. કીડીનો સૌથી ટૂંકો રસ્તો કેટલો છે?"],
  pSame: ["Fold back. How long is the path on the box?", "वापस मोड़ो। डिब्बे पर रास्ता कितना लंबा है?", "પાછું વાળો. ડબ્બા પર રસ્તો કેટલો લાંબો છે?"],
  pCompare: ["Up and across is {m} cm. Is a diagonal shorter?", "ऊपर और आड़ा चलने पर {m} सेमी। क्या तिरछा छोटा है?", "ઉપર અને આડું ચાલતાં {m} સેમી. શું ત્રાંસું ટૂંકું છે?"],
  pWhy: ["Why is the diagonal shorter?", "तिरछा रास्ता छोटा क्यों है?", "ત્રાંસો રસ્તો ટૂંકો કેમ છે?"],
  pRed: ["Why can the ant not walk the red line?", "चींटी लाल रेखा पर क्यों नहीं चल सकती?", "કીડી લાલ રેખા પર કેમ ચાલી ન શકે?"],
  pRead: ["Box {a} × {b} × {c} cm. How long is the ant's shortest real walk?", "डिब्बा {a} × {b} × {c} सेमी। चींटी का सबसे छोटा असली रास्ता कितना है?", "ડબ્બો {a} × {b} × {c} સેમી. કીડીનો સૌથી ટૂંકો સાચો રસ્તો કેટલો છે?"],
  pIs42: ["Is the {n} cm walk (down, along, up) the shortest?", "क्या {n} सेमी का रास्ता (नीचे, आगे, ऊपर) सबसे छोटा है?", "શું {n} સેમીનો રસ્તો (નીચે, આગળ, ઉપર) સૌથી ટૂંકો છે?"],
  pDiff: ["How much shorter is the best walk than {n} cm?", "सबसे अच्छा रास्ता {n} सेमी से कितना छोटा है?", "સૌથી સારો રસ્તો {n} સેમી કરતાં કેટલો ટૂંકો છે?"],
  pCount: ["How many faces does the shortest walk cross?", "सबसे छोटा रास्ता कितने फलकों को पार करता है?", "સૌથી ટૂંકો રસ્તો કેટલી સપાટીઓ પાર કરે છે?"],
  pMid: ["Which face is in the middle of the walk?", "रास्ते के बीच में कौन-सा फलक है?", "રસ્તાની વચ્ચે કઈ સપાટી છે?"],
  /* answer options */
  oCm: ["{n} cm", "{n} सेमी", "{n} સેમી"], oFaces: ["{n} faces", "{n} फलक", "{n} સપાટી"],
  oSameLen: ["The same: {n} cm", "उतना ही: {n} सेमी", "એટલો જ: {n} સેમી"], oShorter: ["Shorter: {n} cm", "छोटा: {n} सेमी", "ટૂંકો: {n} સેમી"], oLonger: ["Longer: {n} cm", "लंबा: {n} सेमी", "લાંબો: {n} સેમી"],
  oYesShorter: ["Yes, shorter", "हाँ, छोटा", "હા, ટૂંકું"], oNoSame: ["No, the same", "नहीं, उतना ही", "ના, એટલું જ"], oNoLonger: ["No, longer", "नहीं, लंबा", "ના, લાંબું"],
  oWhyStraight: ["Straight is shortest", "सीधी रेखा सबसे छोटी", "સીધી રેખા સૌથી ટૂંકી"], oWhyFaces: ["More faces to cross", "ज़्यादा फलक पार करने", "વધુ સપાટી પાર કરવી"], oWhyEqual: ["Both are equal", "दोनों बराबर हैं", "બંને સરખા છે"],
  oGap: ["It crosses a gap", "यह खाली जगह से जाती है", "તે ખાલી જગ્યાએથી જાય છે"], oTooLong: ["It is too long", "यह बहुत लंबी है", "તે બહુ લાંબી છે"], oTooShort: ["It is too short", "यह बहुत छोटी है", "તે બહુ ટૂંકી છે"],
  fTop: ["Top", "ऊपर", "ઉપર"], fBottom: ["Bottom", "नीचे", "નીચે"], fFront: ["Front", "सामने", "આગળ"], fBack: ["Back", "पीछे", "પાછળ"], fLeft: ["Left", "बायाँ", "ડાબી"], fRight: ["Right", "दायाँ", "જમણી"],
  /* the board */
  netW: ["Net {n}", "जाल {n}", "નેટ {n}"], foldB: ["Fold back", "वापस मोड़ें", "પાછું વાળો"], unfoldB: ["Unfold again", "फिर खोलें", "ફરી ખોલો"],
  lineW: ["Line: {l} cm", "रेखा: {l} सेमी", "રેખા: {l} સેમી"], bestW: ["Best: {l} cm", "सबसे छोटी: {l} सेमी", "સૌથી ટૂંકી: {l} સેમી"],
  outW: ["Leaves the net!", "जाल से बाहर!", "નેટની બહાર!"], onBox: ["On the box: {l} cm", "डिब्बे पर: {l} सेमी", "ડબ્બા પર: {l} સેમી"],
  /* the message pill (44 characters or fewer in every language) */
  sayPred: ["Look at the box. Pick your guess.", "डिब्बे को देखो। अपना अनुमान चुनो।", "ડબ્બાને જુઓ. તમારું અનુમાન પસંદ કરો."],
  sayUnfold: ["Press a net to unfold the box.", "जाल दबाकर डिब्बा खोलो।", "નેટ દબાવીને ડબ્બો ખોલો."],
  sayLeave: ["Press nets until the line turns red.", "जब तक रेखा लाल न हो, जाल दबाओ।", "રેખા લાલ ન થાય ત્યાં સુધી નેટ દબાવો."],
  sayFold: ["Pick a net, then press Fold back.", "जाल चुनो, फिर वापस मोड़ें दबाओ।", "નેટ પસંદ કરો, પછી પાછું વાળો દબાવો."],
  sayThink: ["Think about it. Pick an answer.", "सोचो। उत्तर चुनो।", "વિચારો. જવાબ પસંદ કરો."],
  mIn: ["Inside the net. Line {l} cm.", "जाल के अंदर। रेखा {l} सेमी।", "નેટની અંદર. રેખા {l} સેમી."],
  mIn1: ["Inside. Line {l} cm. Try another net.", "अंदर। रेखा {l} सेमी। दूसरा जाल देखो।", "અંદર. રેખા {l} સેમી. બીજી નેટ જુઓ."],
  mInLeave: ["Inside. Find a net where it leaves.", "अंदर है। ऐसा जाल ढूँढो जहाँ बाहर जाए।", "અંદર છે. એવી નેટ શોધો જ્યાં બહાર જાય."],
  mInFold: ["Inside. Line {l} cm. Now fold it back.", "अंदर। रेखा {l} सेमी। अब वापस मोड़ो।", "અંદર. રેખા {l} સેમી. હવે પાછું વાળો."],
  mOut: ["The line leaves the net!", "रेखा जाल से बाहर जाती है!", "રેખા નેટની બહાર જાય છે!"],
  mOut1: ["Leaves the net! Try another net.", "जाल से बाहर! दूसरा जाल देखो।", "નેટની બહાર! બીજી નેટ જુઓ."],
  mFoldOK: ["Folded back: {l} cm on the box.", "वापस मुड़ा: डिब्बे पर {l} सेमी।", "પાછું વળ્યું: ડબ્બા પર {l} સેમી."],
  mFoldNo: ["Cannot fold: the line leaves the net.", "मोड़ नहीं सकते: रेखा जाल से बाहर है।", "વાળી ન શકાય: રેખા નેટની બહાર છે."],
  rShort: ["Shortest line: {l} cm!", "सबसे छोटी रेखा: {l} सेमी!", "સૌથી ટૂંકી રેખા: {l} સેમી!"],
  rReal: ["Real path: {l} cm!", "असली रास्ता: {l} सेमी!", "સાચો રસ્તો: {l} સેમી!"],
  rLeave: ["Yes! The line leaves the net.", "हाँ! रेखा जाल से बाहर है।", "હા! રેખા નેટની બહાર છે."],
  rFold: ["Folded: the same {l} cm on the box.", "मुड़ गया: डिब्बे पर वही {l} सेमी।", "વળી ગયું: ડબ્બા પર એ જ {l} સેમી."],
  rPick: ["Right! Well thought.", "सही! अच्छा सोचा।", "સાચું! સરસ વિચાર્યું."],
  missLong: ["A shorter line exists. Try others.", "इससे छोटी रेखा है। और देखो।", "આનાથી ટૂંકી રેખા છે. બીજી જુઓ."],
  missOut: ["That line leaves the net.", "वह रेखा जाल से बाहर जाती है।", "તે રેખા નેટની બહાર જાય છે."],
  missInside: ["This line stays inside the net.", "यह रेखा जाल के अंदर है।", "આ રેખા નેટની અંદર છે."],
  missFold: ["Pick the shortest line, then fold it.", "सबसे छोटी रेखा चुनो, फिर मोड़ो।", "સૌથી ટૂંકી રેખા પસંદ કરો, પછી વાળો."],
  missPick: ["Not quite. Look at the box again.", "ठीक नहीं। डिब्बे को फिर देखो।", "બરાબર નથી. ડબ્બાને ફરી જુઓ."],
  ansShort: ["The shortest line is {l} cm.", "सबसे छोटी रेखा {l} सेमी है।", "સૌથી ટૂંકી રેખા {l} સેમી છે."],
  ansLeave: ["Here the line leaves the net.", "यहाँ रेखा जाल से बाहर जाती है।", "અહીં રેખા નેટની બહાર જાય છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting, strategic, specific */
  hA1: ["Which faces must the ant walk across?", "चींटी को किन फलकों पर चलना होगा?", "કીડીને કઈ સપાટીઓ પર ચાલવું પડશે?"],
  hA2: ["Lay them flat so both are on one piece.", "उन फलकों को बिछाओ: दोनों एक टुकड़े पर हों।", "તે સપાટીઓ સપાટ મૂકો: બંને એક ટુકડા પર હોય."],
  hA3: ["Use a right triangle to find its length.", "रेखा की लंबाई के लिए समकोण त्रिभुज लो।", "રેખાની લંબાઈ માટે કાટકોણ ત્રિકોણ લો."],
  hL1: ["Where does the line cross empty paper?", "रेखा कहाँ खाली कागज़ से गुज़रती है?", "રેખા ક્યાં ખાલી કાગળમાંથી પસાર થાય છે?"],
  hL2: ["Some unfoldings leave a gap on the way.", "कुछ जालों में रास्ते में खाली जगह रहती है।", "કેટલીક નેટમાં રસ્તામાં ખાલી જગ્યા રહે છે."],
  hL3: ["Press the other nets. Watch for red.", "दूसरे जाल दबाओ। लाल रंग देखो।", "બીજી નેટ દબાવો. લાલ રંગ જુઓ."],
  hF1: ["First find the net with the shortest line.", "पहले सबसे छोटी रेखा वाला जाल ढूँढो।", "પહેલાં સૌથી ટૂંકી રેખાવાળી નેટ શોધો."],
  hF2: ["Compare the Best chip with each net.", "हर जाल की तुलना \"सबसे छोटी\" से करो।", "દરેક નેટની સરખામણી \"સૌથી ટૂંકી\" સાથે કરો."],
  hF3: ["Then press Fold back.", "फिर वापस मोड़ें दबाओ।", "પછી પાછું વાળો દબાવો."],
  hPk1: ["Look at the box and the lengths again.", "डिब्बे और लंबाइयों को फिर देखो।", "ડબ્બો અને લંબાઈ ફરી જુઓ."],
  hPkSame: ["Folding a path does not stretch it.", "मोड़ने से रास्ता लंबा-छोटा नहीं होता।", "વાળવાથી રસ્તો લાંબો-ટૂંકો થતો નથી."],
  hPkStraight: ["A straight line is the shortest way.", "सीधी रेखा सबसे छोटा रास्ता है।", "સીધી રેખા સૌથી ટૂંકો રસ્તો છે."],
  hPkDiag: ["Cutting across a corner saves steps.", "कोने से तिरछा काटने पर कम चलना पड़ता है।", "ખૂણેથી ત્રાંસું કાપતાં ઓછું ચાલવું પડે છે."],
  hPkGap: ["The ant cannot walk on empty paper.", "चींटी खाली कागज़ पर नहीं चल सकती।", "કીડી ખાલી કાગળ પર ચાલી શકતી નથી."],
  hPkRead: ["Read the number on the best net.", "सबसे अच्छे जाल पर संख्या पढ़ो।", "શ્રેષ્ઠ નેટ પરની સંખ્યા વાંચો."],
  hPkCount: ["Count the faces the path touches.", "गिनो: रास्ता कितने फलकों को छूता है।", "ગણો: રસ્તો કેટલી સપાટીઓને અડે છે."],
  hPkMid: ["Count along to the third face.", "तीसरे फलक तक गिनते जाओ।", "ત્રીજી સપાટી સુધી ગણતા જાઓ."],
  hPkTry: ["Make a guess, then unfold to test it.", "अनुमान लगाओ, फिर खोलकर जाँचो।", "અનુમાન લગાવો, પછી ખોલીને ચકાસો."],
  /* the working card */
  w1: ["Lay the faces flat: {dx} cm across and {dy} cm up.", "फलक बिछाने पर: {dx} सेमी आड़ा, {dy} सेमी ऊपर।", "સપાટીઓ પાથરતાં: {dx} સેમી આડું, {dy} સેમી ઊભું."],
  w2: ["The line is the long side of a right triangle: {l} cm.", "रेखा समकोण त्रिभुज की सबसे लंबी भुजा है: {l} सेमी।", "રેખા કાટકોણ ત્રિકોણની સૌથી લાંબી બાજુ છે: {l} સેમી."],
  w2s: ["The line is straight: {l} cm.", "रेखा सीधी है: {l} सेमी।", "રેખા સીધી છે: {l} સેમી."],
  w3: ["A path keeps its length when the box is folded.", "डिब्बा मोड़ने पर रास्ते की लंबाई वही रहती है।", "ડબ્બો વાળતાં રસ્તાની લંબાઈ એટલી જ રહે છે."],
  wLeave: ["A line over empty paper is not a walk.", "खाली कागज़ पर की रेखा चलने का रास्ता नहीं है।", "ખાલી કાગળ પરની રેખા ચાલવાનો રસ્તો નથી."],
  /* the measures drawn on the figure: who, which face, where on it */
  wAnt: ["Ant", "चींटी", "કીડી"], wLad: ["Laddu", "लड्डू", "લાડુ"],
  gTop: ["Top face", "ऊपर फलक", "ઉપરની સપાટી"], gBottom: ["Bottom face", "नीचे फलक", "નીચેની સપાટી"], gFront: ["Front face", "सामने फलक", "આગળની સપાટી"],
  gBack: ["Back face", "पीछे फलक", "પાછળની સપાટી"], gLeft: ["Left face", "बायाँ फलक", "ડાબી સપાટી"], gRight: ["Right face", "दायाँ फलक", "જમણી સપાટી"],
  hTop: ["from the top", "ऊपर से", "ઉપરથી"], hBottom: ["from the bottom", "नीचे से", "નીચેથી"], hFront: ["from the front", "सामने से", "આગળથી"],
  hBack: ["from the back", "पीछे से", "પાછળથી"], hLeft: ["from the left", "बाएँ से", "ડાબેથી"], hRight: ["from the right", "दाएँ से", "જમણેથી"],
  lCtr: ["{w}: centre of the {f}", "{w}: {f} का केंद्र", "{w}: {f}નું કેન્દ્ર"],
  lMid: ["{w}: middle of the {f}–{g} edge", "{w}: {f}–{g} कोर का मध्य", "{w}: {f}–{g} ધારનો મધ્ય"],
  lEdge: ["{w}: {f}–{g} edge, {d} cm {h}", "{w}: {f}–{g} कोर, {h} {d} सेमी", "{w}: {f}–{g} ધાર, {h} {d} સેમી"],
  lOff: ["{w}: {f}, {d} cm {h}, centred", "{w}: {f}, {h} {d} सेमी, बीच में", "{w}: {f}, {h} {d} સેમી, વચ્ચે"],
  chBox: ["Box: {a} × {b} × {c} cm", "डिब्बा: {a} × {b} × {c} सेमी", "ડબ્બો: {a} × {b} × {c} સેમી"]
});

/* ---- the box engine: faces, unfolding, the straight line on a net, the same path folded back ---- */
var APX = ["x", "y", "z"];
function fAx(f) { return f.charCodeAt(0) - 120; }
function fSd(f) { return +f.charAt(1); }
function v3s(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
function v3a(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
function v3m(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
function v3d(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function v3l(a) { return Math.sqrt(v3d(a, a)); }
function v3u(a) { return v3m(a, 1 / (v3l(a) || 1)); }
function fCorners(B, f) {
  var ax = fAx(f), o1 = (ax + 1) % 3, o2 = (ax + 2) % 3;
  return [[0, 0], [1, 0], [1, 1], [0, 1]].map(function (uv) { var p = [0, 0, 0]; p[ax] = fSd(f) * B[ax]; p[o1] = uv[0] * B[o1]; p[o2] = uv[1] * B[o2]; return p; });
}
function fCentre(B, f) { var c = fCorners(B, f); return v3m(v3a(v3a(c[0], c[1]), v3a(c[2], c[3])), 0.25); }
function sharedEdge(B, f, g) {
  var af = fAx(f), ag = fAx(g); if (af === ag) return null;
  var t = 3 - af - ag, P = [0, 0, 0], Q = [0, 0, 0];
  P[af] = Q[af] = fSd(f) * B[af]; P[ag] = Q[ag] = fSd(g) * B[ag]; P[t] = 0; Q[t] = B[t]; return [P, Q];
}
function rootEdge(B, f) {   /* the edge a root face stands on, so the net reads upright */
  var ax = fAx(f), v = fSd(f) * B[ax];
  if (ax === 2) return [[0, 0, v], [B[0], 0, v]];
  if (ax === 1) return [[0, v, 0], [B[0], v, 0]];
  return [[v, 0, 0], [v, B[1], 0]];
}
function map2(F, X) {
  var e = v3s(F.Q, F.P), t = v3d(v3s(X, F.P), e) / v3d(e, e), foot = v3a(F.P, v3m(e, t)), d = v3d(v3s(X, foot), F.in3);
  return [F.p[0] + t * (F.q[0] - F.p[0]) + d * F.n2[0], F.p[1] + t * (F.q[1] - F.p[1]) + d * F.n2[1]];
}
function unmap2(F, y) {
  var dp = [y[0] - F.p[0], y[1] - F.p[1]], qp = [F.q[0] - F.p[0], F.q[1] - F.p[1]], t = (dp[0] * qp[0] + dp[1] * qp[1]) / (qp[0] * qp[0] + qp[1] * qp[1]), d = dp[0] * F.n2[0] + dp[1] * F.n2[1];
  return v3a(v3a(F.P, v3m(v3s(F.Q, F.P), t)), v3m(F.in3, d));
}
function unfoldNet(B, tree) {   /* tree = [[face, parentFace|null], ...] parents first -> {face: placement} */
  var pl = {};
  tree.forEach(function (e) {
    var f = e[0], par = e[1], P, Q, p, q, n2;
    if (par == null) { var re = rootEdge(B, f); P = re[0]; Q = re[1]; p = [0, 0]; q = [v3l(v3s(Q, P)), 0]; n2 = [0, -1]; }
    else {
      var se = sharedEdge(B, f, par); P = se[0]; Q = se[1]; p = map2(pl[par], P); q = map2(pl[par], Q);
      var ux = q[0] - p[0], uy = q[1] - p[1], ul = Math.hypot(ux, uy), nn = [-uy / ul, ux / ul], c2 = map2(pl[par], fCentre(B, par));
      if (nn[0] * (c2[0] - p[0]) + nn[1] * (c2[1] - p[1]) > 0) nn = [-nn[0], -nn[1]]; n2 = nn;
    }
    var e3 = v3u(v3s(Q, P)), r = v3s(fCentre(B, f), P);
    pl[f] = { f: f, P: P, Q: Q, p: p, q: q, n2: n2, in3: v3u(v3s(r, v3m(e3, v3d(r, e3)))), par: par };
  });
  return pl;
}
function faceRect(B, pl, f) {
  var xs = [], ys = []; fCorners(B, f).forEach(function (c) { var m = map2(pl[f], c); xs.push(m[0]); ys.push(m[1]); });
  return [Math.min.apply(null, xs), Math.min.apply(null, ys), Math.max.apply(null, xs), Math.max.apply(null, ys)];
}
function clipRect(pa, pe, r) {
  var t0 = 0, t1 = 1, dx = pe[0] - pa[0], dy = pe[1] - pa[1], ps = [-dx, dx, -dy, dy], qs = [pa[0] - r[0], r[2] - pa[0], pa[1] - r[1], r[3] - pa[1]], i;
  for (i = 0; i < 4; i++) {
    if (Math.abs(ps[i]) < 1e-12) { if (qs[i] < -1e-9) return null; }
    else { var tt = qs[i] / ps[i]; if (ps[i] < 0) { if (tt > t1) return null; if (tt > t0) t0 = tt; } else { if (tt < t0) return null; if (tt < t1) t1 = tt; } }
  }
  return t1 - t0 > 1e-9 ? [t0, t1] : null;
}
function adjOf(pl) { var a = {}; for (var f in pl) { a[f] = a[f] || {}; var p = pl[f].par; if (p) { a[f][p] = 1; (a[p] = a[p] || {})[f] = 1; } } return a; }
function walkLine(B, pl, pa, pe, aFace) {   /* the straight line A -> E on the net: the faces it crosses (only through joined edges) and the gaps where it leaves the paper */
  var iv = [], f, adj = adjOf(pl), E1 = 1e-7;
  for (f in pl) { var c = clipRect(pa, pe, faceRect(B, pl, f)); if (c) iv.push({ f: f, t0: c[0], t1: c[1] }); }
  var faces = [], gaps = [], cur = null, tc = 0;
  iv.forEach(function (i) { if (i.t0 <= E1 && (!cur || i.f === aFace || (cur.f !== aFace && i.t1 > cur.t1))) cur = i; });
  if (!cur) { var first = iv.slice().sort(function (a, b) { return a.t0 - b.t0; })[0]; if (!first) return { faces: [], gaps: [[0, 1]], inside: false }; gaps.push([0, first.t0]); cur = first; faces.push({ f: cur.f, t0: cur.t0, t1: cur.t1 }); tc = cur.t1; }
  else { faces.push({ f: cur.f, t0: 0, t1: cur.t1 }); tc = cur.t1; }
  var guard = 0;
  while (tc < 1 - E1 && guard++ < 30) {
    var cand = iv.filter(function (i) { return adj[cur.f] && adj[cur.f][i.f] && i.t0 <= tc + E1 && i.t1 > tc + E1; }).sort(function (a, b) { return b.t1 - a.t1; })[0];
    if (cand) { faces.push({ f: cand.f, t0: tc, t1: cand.t1 }); cur = cand; tc = cand.t1; continue; }
    var nx = iv.filter(function (i) { return i.t1 > tc + E1; }).map(function (i) { return { f: i.f, s: Math.max(tc, i.t0), t1: i.t1 }; }).sort(function (a, b) { return a.s - b.s || b.t1 - a.t1; })[0];
    if (!nx) { gaps.push([tc, 1]); break; }
    gaps.push([tc, nx.s]); cur = { f: nx.f, t0: nx.s, t1: nx.t1 }; faces.push({ f: nx.f, t0: nx.s, t1: nx.t1 }); tc = nx.t1;
  }
  return { faces: faces, gaps: gaps, inside: gaps.length === 0 };
}
function netInfo(rd, net) {   /* everything one unfolding says about one card, from the geometry alone */
  var B = rd.box, pl = unfoldNet(B, net.tree), pa = map2(pl[rd.ant.f], rd.ant.p), pe = map2(pl[rd.lad.f], rd.lad.p), wk = walkLine(B, pl, pa, pe, rd.ant.f);
  var len = Math.hypot(pe[0] - pa[0], pe[1] - pa[1]), fs = Object.keys(pl), x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  fs.forEach(function (f) { var r = faceRect(B, pl, f); x0 = Math.min(x0, r[0]); y0 = Math.min(y0, r[1]); x1 = Math.max(x1, r[2]); y1 = Math.max(y1, r[3]); });
  return { pl: pl, A: pa, E: pe, len: len, inside: wk.inside, gaps: wk.gaps, faces: wk.faces, bbox: [x0, y0, x1, y1], dx: Math.abs(pe[0] - pa[0]), dy: Math.abs(pe[1] - pa[1]) };
}
function pathOn3D(B, pl, aFace, pts) {   /* a polyline drawn on the net (2D points) -> the same path on the box: pieces {f, a, b} in 3D */
  var out = [], i, face = aFace;
  for (i = 0; i + 1 < pts.length; i++) {
    var pa = pts[i], pe = pts[i + 1], wk = walkLine(B, pl, pa, pe, face);
    wk.faces.forEach(function (w) {
      var a = [pa[0] + (pe[0] - pa[0]) * w.t0, pa[1] + (pe[1] - pa[1]) * w.t0], b = [pa[0] + (pe[0] - pa[0]) * w.t1, pa[1] + (pe[1] - pa[1]) * w.t1];
      out.push({ f: w.f, a: unmap2(pl[w.f], a), b: unmap2(pl[w.f], b) }); face = w.f;
    });
  }
  return out;
}
function pathLen3D(pcs) { return pcs.reduce(function (s, p) { return s + v3l(v3s(p.b, p.a)); }, 0); }
var FACES = ["x0", "x1", "y0", "y1", "z0", "z1"];
function trueShortest(rd) {   /* the shortest walk of ALL: a straight line, inside the net, on some chain of faces from the ant's face to the laddu's (every simple chain tried) */
  var best = 1e9, bestChain = null, out = [];
  (function walk(path) {
    var last = path[path.length - 1];
    if (last === rd.lad.f) { out.push(path.slice()); return; }
    FACES.forEach(function (f) { if (path.indexOf(f) < 0 && fAx(f) !== fAx(last)) { path.push(f); walk(path); path.pop(); } });
  })([rd.ant.f]);
  out.forEach(function (ch) {
    var I = netInfo(rd, { tree: ch.map(function (f, i) { return [f, i ? ch[i - 1] : null]; }) });
    if (I.inside && I.len < best - 1e-9) { best = I.len; bestChain = ch; }
  });
  return { len: best, chain: bestChain };
}

/* ---- the cards: six boxes, each with the unfoldings the child may press (trees of [face, parent]) ---- */
var FN = { z1: "fTop", z0: "fBottom", y0: "fFront", y1: "fBack", x0: "fLeft", x1: "fRight" };
var FT = { z1: "#DCE9F7", z0: "#FFF0CF", y0: "#FFFFFF", y1: "#ECE6FA", x0: "#DDF1E1", x1: "#FBE3DC" };
var NT = {
  c1a: [["y0", null], ["x1", "y0"], ["z1", "x1"], ["x0", "y0"], ["z0", "y0"], ["y1", "z1"]],
  c1b: [["y0", null], ["z0", "y0"], ["y1", "z0"], ["z1", "y1"], ["x0", "y0"], ["x1", "y0"]],
  c1c: [["y0", null], ["z1", "y0"], ["x0", "y0"], ["x1", "y0"], ["z0", "y0"], ["y1", "z1"]],
  c2a: [["y0", null], ["x0", "y0"], ["y1", "x0"], ["z0", "x0"], ["z1", "y0"], ["x1", "y1"]],
  c2b: [["y0", null], ["x1", "y0"], ["z1", "y0"], ["x0", "y0"], ["z0", "y0"], ["y1", "x1"]],
  c2c: [["y0", null], ["z0", "y0"], ["x1", "z0"], ["x0", "y0"], ["z1", "y0"], ["y1", "z0"]],
  c3a: [["y0", null], ["x0", "y0"], ["z1", "y0"], ["z0", "y0"], ["x1", "y0"], ["y1", "z1"]],
  c3b: [["y0", null], ["z0", "y0"], ["y1", "z0"], ["x0", "y1"], ["z1", "y1"], ["x1", "y0"]],
  c3c: [["y0", null], ["z1", "y0"], ["y1", "z1"], ["z0", "y1"], ["x0", "y1"], ["x1", "y0"]],
  c4b: [["z0", null], ["x1", "z0"], ["y1", "z0"], ["y0", "z0"], ["z1", "x1"], ["x0", "z1"]],
  c4c: [["x0", null], ["y1", "x0"], ["y0", "x0"], ["z1", "y0"], ["z0", "x0"], ["x1", "y1"]],
  c5a: [["z0", null], ["x0", "z0"], ["x1", "z0"], ["y0", "z0"], ["y1", "z0"], ["z1", "y0"]],
  c5b: [["y0", null], ["x0", "y0"], ["z0", "y0"], ["x1", "z0"], ["z1", "y0"], ["y1", "z0"]],
  c5c: [["y0", null], ["z1", "y0"], ["x0", "z1"], ["z0", "y0"], ["x1", "z0"], ["y1", "z0"]]
};
function nets() { return Array.prototype.map.call(arguments, function (k) { return { tree: NT[k] }; }); }
var RR = [
  { id: 1, box: [4, 4, 4], mx: false, ant: { f: "y0", p: [2, 0, 2] }, lad: { f: "z1", p: [2, 2, 4] }, steps: ["pickP", "unfold", "pickT"], mode: "short", need: 2, nets: nets("c1a", "c1b", "c1c") },
  { id: 2, box: [6, 6, 6], mx: false, ant: { f: "y0", p: [3, 0, 3] }, lad: { f: "x1", p: [6, 3, 6] }, steps: ["pickP", "unfold", "pickT"], mode: "short", need: 2, route: "L", nets: nets("c2a", "c2b", "c2c") },
  { id: 3, box: [8, 4, 4], mx: true, ant: { f: "x0", p: [0, 2, 2] }, lad: { f: "y0", p: [2, 0, 0] }, steps: ["unfold", "pickT"], mode: "leave", need: 1, nets: nets("c3a", "c3b", "c3c") },
  { id: 4, box: [8, 4, 4], mx: true, ant: { f: "x0", p: [0, 2, 2] }, lad: { f: "y0", p: [2, 0, 0] }, steps: ["unfold", "pickT"], mode: "short", real: true, need: 2, nets: nets("c3b", "c4b", "c4c") },
  { id: 5, box: [30, 12, 12], mx: true, ant: { f: "x0", p: [0, 6, 11] }, lad: { f: "x1", p: [30, 6, 1] }, steps: ["pickP", "unfold", "pickT"], mode: "short", need: 2, route: "ref", ref: 0, nets: nets("c5a", "c5b", "c5c") },
  { id: 6, box: [30, 12, 12], mx: true, ant: { f: "x0", p: [0, 6, 11] }, lad: { f: "x1", p: [30, 6, 1] }, steps: ["unfold", "pickF", "pickG"], mode: "fold", need: 1, nets: nets("c5b", "c5c", "c5a") }
];
function CA(r) {   /* the geometry of every unfolding of this card (computed once) */
  if (!r._c) {
    var infos = r.nets.map(function (n) { return netInfo(r, n); }), best = -1;
    infos.forEach(function (I, k) { if (I.inside && (best < 0 || I.len < infos[best].len - 1e-9)) best = k; });
    r._c = { infos: infos, best: best };
  }
  return r._c;
}
function boxPath(r, i) { var I = CA(r).infos[i]; return pathOn3D(r.box, I.pl, r.ant.f, [I.A, I.E]); }
function seenBest(r, w) { var m = null; w.seen.forEach(function (i) { var I = CA(r).infos[i]; if (I.inside && (m == null || I.len < m)) m = I.len; }); return m; }
function firstOf(r, inside) { var k = -1; CA(r).infos.forEach(function (I, i) { if (k < 0 && I.inside === inside) k = i; }); return k; }
function addSeen(w, i) { if (w.seen.indexOf(i) < 0) w.seen.push(i); }
function L1(x) { return fmt(x, 1); }

/* ---- what the buttons do ---- */
function pickNet(i) {
  var r = roundOf(), w = S.w, I = CA(r).infos[i]; if (S.closed) return;
  w.net = i; addSeen(w, i); w.folded = false; w.at = now(); sfx.pop();
  var enough = w.seen.length >= r.need, key;
  if (r.mode === "leave") key = I.inside ? "mInLeave" : "mOut";
  else if (r.mode === "fold") key = I.inside ? "mInFold" : "mOut1";
  else key = I.inside ? (enough ? "mIn" : "mIn1") : (enough ? "mOut" : "mOut1");
  say(tr(key, { l: L1(I.len) }), "info");
}
function foldToggle() {
  var r = roundOf(), w = S.w; if (S.closed || w.net < 0) return;
  var I = CA(r).infos[w.net];
  if (w.folded) { w.folded = false; w.at = now(); sfx.tick(); return; }
  if (!I.inside) { softMiss(tr("mFoldNo")); return; }
  w.folded = true; w.at = now(); sfx.fold(); say(tr("mFoldOK", { l: L1(pathLen3D(boxPath(r, w.net))) }), "info");
}

/* ---- drawing ---- */
var FNF = { z1: "gTop", z0: "gBottom", y0: "gFront", y1: "gBack", x0: "gLeft", x1: "gRight" }, FRM = { z1: "hTop", z0: "hBottom", y0: "hFront", y1: "hBack", x0: "hLeft", x1: "hRight" }, AXL = ["x", "y", "z"];
function nm(rd, f, tbl) { var k = tbl[f]; if (rd.mx && (f === "x0" || f === "x1")) k = tbl[f === "x0" ? "x1" : "x0"]; return tr(k); }   /* a mirrored box view shows x0 on the right, so the names swap with it */
function fname(rd, f) { return nm(rd, f, FN); }
function spotInfo(rd, sp, who) {   /* where the ant / laddu is, in words, and the distances that place it (all read off the geometry) */
  var B = rd.box, ax = fAx(sp.f), Cn = [], E = [], O = [], a, res = { text: "", calls: [] };
  for (a = 0; a < 3; a++) if (a !== ax) {
    var v = sp.p[a], ln = B[a], side = v <= ln / 2 ? 0 : 1, d = side ? ln - v : v, kind = Math.abs(v - ln / 2) < 1e-9 ? "C" : d < 1e-9 ? "E" : "O", k = { a: a, side: side, d: d };
    (kind === "C" ? Cn : kind === "E" ? E : O).push(k);
  }
  var F = nm(rd, sp.f, FNF), fs = nm(rd, sp.f, FN), g = function (k) { return nm(rd, AXL[k.a] + k.side, FN); }, h = function (k) { return nm(rd, AXL[k.a] + k.side, FRM); };
  if (Cn.length === 2) res.text = tr("lCtr", { w: who, f: F });
  else if (Cn.length === 1 && E.length === 1) res.text = tr("lMid", { w: who, f: fs, g: g(E[0]) });
  else if (E.length === 1 && O.length === 1) res.text = tr("lEdge", { w: who, f: fs, g: g(E[0]), d: L1(O[0].d), h: h(O[0]) });
  else if (Cn.length === 1 && O.length === 1) res.text = tr("lOff", { w: who, f: F, d: L1(O[0].d), h: h(O[0]) });
  else res.text = who + ": " + F;
  O.forEach(function (k) { var q = sp.p.slice(); q[k.a] = k.side ? B[k.a] : 0; res.calls.push({ a: q, b: sp.p, d: k.d, f: sp.f }); });
  return res;
}
function inPoly(p, poly) {
  var c = false, i, j;
  for (i = 0, j = poly.length - 1; i < poly.length; j = i++) if (((poly[i][1] > p[1]) !== (poly[j][1] > p[1])) && (p[0] < (poly[j][0] - poly[i][0]) * (p[1] - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0])) c = !c;
  return c;
}
function labelSpot(name, cx, cy, w0, h0, marks, order, poly) {   /* where a face name fits without touching the ant / laddu / a measure; null = nowhere, so it is left off */
  var tw = measure(name, T.micro, REG), cands = { c: cy + 11, t: cy - h0 / 2 + 36, b: cy + h0 / 2 - 14 }, dxs = [0, -0.27, 0.27, -0.4, 0.4], i, j, k;
  if (tw + 14 > w0) return null;
  for (k = 0; k < dxs.length; k++) for (i = 0; i < order.length; i++) {
    var x = cx + dxs[k] * w0, y = cands[order.charAt(i)], bx0 = x - tw / 2, bx1 = x + tw / 2, by0 = y - 24, by1 = y + 9;
    var ok = y - 24 > cy - h0 / 2 - 2 && y + 9 < cy + h0 / 2 + 2 && bx0 > cx - w0 / 2 && bx1 < cx + w0 / 2;
    if (ok && poly) ok = inPoly([bx0, by0], poly) && inPoly([bx1, by0], poly) && inPoly([bx0, by1], poly) && inPoly([bx1, by1], poly);
    for (j = 0; j < marks.length && ok; j++) { var dx = Math.max(bx0 - marks[j][0], 0, marks[j][0] - bx1), dy = Math.max(by0 - marks[j][1], 0, marks[j][1] - by1); if (Math.hypot(dx, dy) < (marks[j][2] || 34)) ok = false; }
    if (ok) return [x, y];
  }
  return null;
}
function placeLbl(cands, tw, marks, bnd, strict) {   /* the first spot (a label centre) where a label of width tw touches no mark and stays on the board */
  var i, j;
  for (i = 0; i < cands.length; i++) {
    var c = cands[i], x0 = c[0] - tw / 2, x1 = c[0] + tw / 2, y0 = c[1] - 13, y1 = c[1] + 20, ok = x0 > bnd.x0 && x1 < bnd.x1 && y0 > bnd.y0 && y1 < bnd.y1;
    for (j = 0; j < marks.length && ok; j++) { var dx = Math.max(x0 - marks[j][0], 0, marks[j][0] - x1), dy = Math.max(y0 - marks[j][1], 0, marks[j][1] - y1); if (Math.hypot(dx, dy) < (marks[j][2] || 34)) ok = false; }
    if (ok) return c;
  }
  return strict ? null : cands[0];
}
function lblMarks(tw, cx, cy) { return [[cx - tw / 2, cy + 3, 16], [cx, cy + 3, 16], [cx + tw / 2, cy + 3, 16]]; }
function halo(t) { t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 8); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t; }
function dimLabel(g, s, x, y, anchor, fill) { return halo(txt(g, s, x, y, { size: "micro", anchor: anchor || "middle", fill: fill || C.accentDark })); }
function dimSeg(g, a, b, col, dash) {   /* a measured length: a thin line with a cross-tick at each end */
  var u = unitP(subP(b, a)), n = [-u[1] * 11, u[0] * 11];
  gline(g, a, b, col, 3, dash || null); gline(g, addP(a, n), subP(a, n), col, 3); gline(g, addP(b, n), subP(b, n), col, 3);
}
function lineMarks(a, b) { var out = [], n = Math.max(2, Math.round(dist(a, b) / 16)), i; for (i = 0; i <= n; i++) { var q = lerpP(a, b, i / n); out.push([q[0], q[1], 12]); } return out; }
function antMark(g, x, y, hid) {
  var m = grp(g, { "pointer-events": "none", opacity: hid ? 0.7 : 1 });
  el("circle", { cx: x, cy: y, r: 27, fill: "#fff", "fill-opacity": 0.88, stroke: hid ? C.inkSoft : null, "stroke-width": hid ? 3 : null, "stroke-dasharray": hid ? "4 8" : null }, m);
  [[-13, 8], [0, 6.5], [13, 8.5]].forEach(function (s) { el("ellipse", { cx: x + s[0], cy: y, rx: s[1], ry: 7, fill: "#2B2F3A" }, m); });
  [-13, 0, 13].forEach(function (dx) { gline(m, [x + dx, y], [x + dx - 5, y - 15], "#2B2F3A", 2.5); gline(m, [x + dx, y], [x + dx - 5, y + 15], "#2B2F3A", 2.5); });
  gline(m, [x + 19, y - 3], [x + 27, y - 12], "#2B2F3A", 2.5);
}
function ladduMark(g, x, y, hid) {
  var m = grp(g, { "pointer-events": "none", opacity: hid ? 0.7 : 1 });
  el("circle", { cx: x, cy: y, r: 27, fill: "#fff", "fill-opacity": 0.88, stroke: hid ? C.inkSoft : null, "stroke-width": hid ? 3 : null, "stroke-dasharray": hid ? "4 8" : null }, m);
  el("circle", { cx: x, cy: y, r: 17, fill: "#F6B544", stroke: C.warm, "stroke-width": 3 }, m);
  [[-6, -5], [6, -4], [0, 6], [-7, 5], [7, 6]].forEach(function (d) { el("circle", { cx: x + d[0], cy: y + d[1], r: 2.6, fill: C.hem }, m); });
}
function boxView(rd, area) {   /* the glass box: oblique projection, hidden edges dashed */
  var B = rd.box, a = B[0], b = B[1], c = B[2], DX = 0.41, DY = 0.29, bw0 = a + b * DX, bh0 = c + b * DY;
  var k = Math.min((area.x1 - area.x0) / bw0, (area.y1 - area.y0) / bh0, 80), ox = (area.x0 + area.x1) / 2 - bw0 * k / 2, oy = (area.y0 + area.y1) / 2 + bh0 * k / 2;
  var vis = { y0: 1, z1: 1 }; vis[rd.mx ? "x0" : "x1"] = 1;
  return { k: k, vis: vis, xs: rd.mx ? 0 : a, P: function (p) { var x = rd.mx ? a - p[0] : p[0]; return [ox + (x + p[1] * DX) * k, oy - (p[2] + p[1] * DY) * k]; } };
}
function drawBox(g, rd, area, pieces, bnd) {
  var B = rd.box, V = boxView(rd, area), P = V.P, hc = [B[0] - V.xs, B[1], 0], gb = grp(g, { "pointer-events": "none" }), col = C.accentDark;
  bnd = bnd || { x0: -1e4, y0: -1e4, x1: 1e4, y1: 1e4 };
  Object.keys(V.vis).forEach(function (f) {
    var pts = fCorners(B, f).map(P);
    el("path", { d: pathOf(pts), fill: FT[f], "fill-opacity": 0.92, stroke: "#4A5A70", "stroke-width": 4, "stroke-linejoin": "round" }, gb);
  });
  var dashM = [];
  [[hc, [V.xs, B[1], 0]], [hc, [B[0] - V.xs, 0, 0]], [hc, [B[0] - V.xs, B[1], B[2]]]].forEach(function (e) {
    var p = P(e[0]), q = P(e[1]); gline(gb, p, q, "#4A5A70", 3, "9 9").setAttribute("opacity", 0.7); dashM = dashM.concat(lineMarks(p, q));
  });
  var ap = P(rd.ant.p), lp = P(rd.lad.p), mk = [[ap[0], ap[1], 31], [lp[0], lp[1], 31]], xl = rd.mx ? B[0] : 0, xr = rd.mx ? 0 : B[0];
  mk = mk.concat(dashM);
  (pieces || []).forEach(function (pc) { pc.pcs.forEach(function (s) { mk = mk.concat(lineMarks(P(s.a), P(s.b))); }); });
  /* the three edge lengths, drawn as measures outside the box */
  var FBL = P([xl, 0, 0]), FBR = P([xr, 0, 0]), FTL = P([xl, 0, B[2]]), BBR = P([xr, B[1], 0]);
  var d1a = [FBL[0], FBL[1] + 36], d1b = [FBR[0], FBR[1] + 36], d2a = [FBL[0] - 40, FBL[1]], d2b = [FTL[0] - 40, FTL[1]];
  var u3 = unitP(subP(BBR, FBR)), n3 = [-u3[1], u3[0]], d3a = addP(FBR, mulP(n3, 38)), d3b = addP(BBR, mulP(n3, 38)), m3 = midP(d3a, d3b);
  dimSeg(gb, d1a, d1b, col); dimLabel(gb, cmS(B[0]), (d1a[0] + d1b[0]) / 2, d1a[1] + 38, "middle");
  dimSeg(gb, d2a, d2b, col); dimLabel(gb, cmS(B[2]), d2a[0] - 14, (d2a[1] + d2b[1]) / 2 + 11, "end");
  dimSeg(gb, d3a, d3b, col); dimLabel(gb, cmS(B[1]), m3[0] + 18, m3[1] + 25, "start");
  /* the distances that place the ant and the laddu */
  var spots = [rd.ant, rd.lad].map(function (sp, i) { return { sp: sp, info: spotInfo(rd, sp, tr(i ? "wLad" : "wAnt")) }; });
  spots.forEach(function (si) {
    var vis = !!V.vis[si.sp.f];
    si.info.calls.forEach(function (c) {
      var A = P(c.a), Bq = P(c.b), u = unitP(subP(Bq, A)), nn = [-u[1], u[0]], m = midP(A, Bq), s = cmS(c.d), tw = measure(s, T.micro), cands = [];
      [34, 54, 76].forEach(function (dd) { [1, -1].forEach(function (sg) { cands.push([m[0] + sg * nn[0] * (dd + Math.abs(nn[0]) * tw / 2), m[1] + sg * nn[1] * (dd + Math.abs(nn[1]) * 10)]); }); });
      var cc = placeLbl(cands, tw, mk, bnd);
      dimSeg(gb, A, Bq, col, vis ? null : "6 8"); dimLabel(gb, s, cc[0], cc[1] + 11, "middle");
      mk = mk.concat(lblMarks(tw, cc[0], cc[1]), lineMarks(A, Bq));
    });
  });
  spots.forEach(function (si) {   /* a spot on a face the box hides: its face is named beside it */
    if (V.vis[si.sp.f]) return;
    var nz = fname(rd, si.sp.f), tw = measure(nz, T.micro, REG), m = P(si.sp.p), cc = placeLbl([[m[0] + 50 + tw / 2, m[1] - 6], [m[0] - 50 - tw / 2, m[1] - 6], [m[0], m[1] - 56], [m[0], m[1] + 62]], tw, mk, bnd);
    halo(txt(gb, nz, cc[0], cc[1] + 11, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft })); mk = mk.concat(lblMarks(tw, cc[0], cc[1]));
  });
  Object.keys(V.vis).forEach(function (f) {
    var pts = fCorners(B, f).map(P), xs = pts.map(function (q) { return q[0]; }), ys = pts.map(function (q) { return q[1]; }), name = fname(rd, f);
    var w0 = Math.max.apply(null, xs) - Math.min.apply(null, xs), h0 = Math.max.apply(null, ys) - Math.min.apply(null, ys), cx = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2, cy = (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2;
    var sp = labelSpot(name, cx, cy, w0 - 16, h0, mk, f === "y0" ? "tbc" : "ctb", pts);
    if (sp) { txt(gb, name, sp[0], sp[1], { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft }); mk = mk.concat(lblMarks(measure(name, T.micro, REG), sp[0], sp[1] - 11)); }
    else {   /* a face too narrow or too busy for its name: the name stands just outside it */
      var tw2 = measure(name, T.micro, REG), x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
      var c2 = placeLbl([[x1 + 16 + tw2 / 2, cy], [cx, y0 - 22], [x0 - 16 - tw2 / 2, cy], [cx, y1 + 34]], tw2, mk, bnd);
      halo(txt(gb, name, c2[0], c2[1] + 11, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft })); mk = mk.concat(lblMarks(tw2, c2[0], c2[1]));
    }
  });
  (pieces || []).forEach(function (pc) {
    pc.pcs.forEach(function (s) {
      var l = gline(gb, P(s.a), P(s.b), pc.col, 9, V.vis[s.f] ? (pc.dash ? "2 16" : null) : "12 14"); if (pc.dash && V.vis[s.f]) l.setAttribute("stroke-width", 10);
    });
  });
  ladduMark(g, lp[0], lp[1], !V.vis[rd.lad.f]); antMark(g, ap[0], ap[1], !V.vis[rd.ant.f]);
}
function drawNet(g, rd, I, area, bnd) {
  var B = rd.box, bb = I.bbox, k = Math.min((area.x1 - area.x0) / (bb[2] - bb[0]), (area.y1 - area.y0) / (bb[3] - bb[1]), 64);
  var ox = (area.x0 + area.x1) / 2 - (bb[0] + bb[2]) / 2 * k, oy = (area.y0 + area.y1) / 2 - (bb[1] + bb[3]) / 2 * k;
  function Q(p) { return [ox + p[0] * k, oy + p[1] * k]; }
  var gn = grp(g, { "pointer-events": "none" }), f, pa = Q(I.A), pe = Q(I.E), mk = [[pa[0], pa[1], 31], [pe[0], pe[1], 31]].concat(lineMarks(pa, pe)), legs = [], fl = [];
  for (f in I.pl) { var r = faceRect(B, I.pl, f); fl.push({ f: f, x: ox + r[0] * k, y: oy + r[1] * k, w: (r[2] - r[0]) * k, h: (r[3] - r[1]) * k, name: fname(rd, f), at: null }); }
  fl.forEach(function (F) {   /* the face names first (they must be there); the leg labels then find the gaps between them */
    var tw = measure(F.name, T.micro, REG), sp = labelSpot(F.name, F.x + F.w / 2, F.y + F.h / 2, F.w - 8, F.h, mk, "btc");
    if (!sp) { var pc = placeLbl([[F.x + 8 + tw / 2, F.y + 17], [F.x + F.w - 8 - tw / 2, F.y + 17], [F.x + 8 + tw / 2, F.y + F.h - 24], [F.x + F.w - 8 - tw / 2, F.y + F.h - 24]], tw, mk, { x0: F.x, y0: F.y, x1: F.x + F.w, y1: F.y + F.h }, true); sp = pc ? [pc[0], pc[1] + 11] : null; }
    if (sp) { F.at = sp; mk = mk.concat(lblMarks(tw, sp[0], sp[1] - 11)); }
  });
  if (I.dx > 0.01 && I.dy > 0.01) {   /* the two legs of the right triangle, measured */
    var cn = [pe[0], pa[1]], s1 = cmS(I.dx), s2 = cmS(I.dy), t1 = measure(s1, T.micro), t2 = measure(s2, T.micro), m1 = midP(pa, cn), m2 = midP(cn, pe), cs1 = [], cs2 = [];
    [38, 56, 76, 100].forEach(function (dd) { cs1.push([m1[0], pa[1] + dd], [m1[0], pa[1] - dd]); });
    [14, 34, 54, 80].forEach(function (dd) { cs2.push([cn[0] + dd + t2 / 2, m2[1]], [cn[0] - dd - t2 / 2, m2[1]]); });
    cs1.push([m1[0], pa[1]]); cs2.push([cn[0], m2[1]]);
    var c1 = placeLbl(cs1, t1, mk, bnd), c2 = placeLbl(cs2, t2, mk.concat(lblMarks(t1, c1[0], c1[1])), bnd);
    legs = [{ s: s1, c: c1 }, { s: s2, c: c2 }];
  }
  fl.forEach(function (F) {
    el("rect", { x: F.x, y: F.y, width: F.w, height: F.h, fill: FT[F.f], stroke: "#4A5A70", "stroke-width": 3.5 }, gn);
    if (F.at) txt(gn, F.name, F.at[0], F.at[1], { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft });
  });
  for (f in I.pl) if (I.pl[f].par) gline(gn, Q(I.pl[f].p), Q(I.pl[f].q), "#8794A6", 3, "6 8");   /* the fold lines */
  var col = I.inside ? C.purple : C.coral;
  if (legs.length) { var cn2 = [pe[0], pa[1]]; gline(gn, pa, cn2, C.inkSoft, 3, "3 9"); gline(gn, cn2, pe, C.inkSoft, 3, "3 9"); }
  I.gaps.forEach(function (gp) {
    var a0 = lerpP(pa, pe, gp[0]), b0 = lerpP(pa, pe, gp[1]);
    if (dist(a0, b0) < 8) { var m = midP(a0, b0); el("circle", { cx: m[0], cy: m[1], r: 24, fill: "#F9C9C0", "fill-opacity": 0.8, stroke: C.coral, "stroke-width": 4 }, gn); }
    else { var gl = gline(gn, a0, b0, "#F9C9C0", 30); gl.setAttribute("stroke-opacity", 0.9); gline(gn, a0, b0, C.coralDark, 4, "3 8"); }
  });
  gline(gn, pa, pe, col, 8);
  ladduMark(gn, pe[0], pe[1], false); antMark(gn, pa[0], pa[1], false);
  legs.forEach(function (l) { dimLabel(gn, l.s, l.c[0], l.c[1] + 11, "middle", C.inkSoft); });
}
function miniNet(g, rd, I, x, y, w, h) {
  var bb = I.bbox, k = Math.min(w / (bb[2] - bb[0]), h / (bb[3] - bb[1])), ox = x + w / 2 - (bb[0] + bb[2]) / 2 * k, oy = y + h / 2 - (bb[1] + bb[3]) / 2 * k, f;
  for (f in I.pl) { var r = faceRect(rd.box, I.pl, f); el("rect", { x: ox + r[0] * k, y: oy + r[1] * k, width: (r[2] - r[0]) * k, height: (r[3] - r[1]) * k, fill: FT[f], stroke: "#4A5A70", "stroke-width": 2.5, "pointer-events": "none" }, g); }
}
function chipRow(g, items, x0, y) { var x = x0; items.forEach(function (it) { var w = measure(it.t, T.micro) + 34; chip(g, x + w / 2, y, it.t, it.o); x += w + 14; }); }
function legend(g, rd, x0, y0, wmax) {   /* who is where, as words, under the figure (two rows) */
  [[rd.ant, "wAnt", antMark], [rd.lad, "wLad", ladduMark]].forEach(function (e, i) {
    var cy = y0 + 22 + i * 44, ix = x0 + 22, ig = grp(g, { transform: "translate(" + ix + " " + cy + ") scale(0.72) translate(" + (-ix) + " " + (-cy) + ")" });
    e[2](ig, ix, cy, false);
    txt(g, spotInfo(rd, e[0], tr(e[1])).text, x0 + 58, cy + 11, { size: "micro", fill: C.ink, maxw: wmax - 58, sizes: ["micro"] });
  });
}
var CHIP_GOOD = { fill: C.goodPale, stroke: C.good, ink: C.goodDark }, CHIP_BAD = { fill: "#FBE3DC", stroke: C.coral, ink: C.coralDark };
function U(opts, ans) { var seen = {}, out = []; opts.forEach(function (o) { if (!seen[o]) { seen[o] = 1; out.push(o); } }); return { opts: out, ans: ans }; }   /* the answer buttons: no label twice */

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function () { return { net: -1, seen: [], folded: false, at: 0 }; },
  onStep: function (r, id, w) { if (r.id === 1 && id === "pickT" && w.net >= 0 && CA(r).infos[w.net].inside) { w.folded = true; w.at = now(); } },
  task: function (r, id) {
    var C0 = CA(r), bi = C0.infos[C0.best];
    if (id === "unfold") return tr(r.mode === "leave" ? "tLeave" : r.mode === "fold" ? "tFold" : r.real ? "tReal" : "tFind");
    if (id === "pickP") return r.id === 1 ? tr("pFar", { a: L1(r.box[0]) }) : r.id === 2 ? tr("pCompare", { m: L1(bi.dx + bi.dy) }) : tr("pIs42", { n: L1(C0.infos[r.ref].len) });
    if (id === "pickT") return r.id === 5 ? tr("pDiff", { n: L1(C0.infos[r.ref].len) }) : r.id === 4 ? tr("pRead", { a: L1(r.box[0]), b: L1(r.box[1]), c: L1(r.box[2]) }) : tr(["", "pSame", "pWhy", "pRed"][r.id]);
    return tr(id === "pickF" ? "pCount" : "pMid");
  },
  say: function (r, id) { return isPick(id) ? tr(id === "pickP" ? "sayPred" : "sayThink") : tr(r.mode === "leave" ? "sayLeave" : r.mode === "fold" ? "sayFold" : "sayUnfold"); },
  ready: function (r, id, w) {
    if (w.net < 0) return false;
    if (r.mode === "fold") return w.folded;
    if (r.mode === "leave") return true;
    return w.seen.length >= r.need;
  },
  judge: function (r, id, w) {
    var C0 = CA(r), I = C0.infos[w.net];
    if (r.mode === "leave") return I.inside ? { kind: "in" } : null;
    if (r.mode === "fold") return I.inside && Math.abs(I.len - C0.infos[C0.best].len) < 1e-6 && w.folded ? null : { kind: "fold" };
    if (!I.inside) return { kind: "out" };
    return I.len > C0.infos[C0.best].len + 1e-6 ? { kind: "long" } : null;
  },
  reveal: function (r, id, w) {
    var C0 = CA(r); w.net = r.mode === "leave" ? firstOf(r, false) : C0.best; addSeen(w, w.net); w.folded = r.mode === "fold"; w.at = now();
  },
  pick: function (r, id) {
    var C0 = CA(r), bi = C0.infos[C0.best], s = bi.len, o, cm = function (x) { return tr("oCm", { n: L1(x) }); };
    if (id === "pickP") {
      if (r.id === 1) return U([s / 2, s, s * 2].map(cm), cm(s));
      if (r.id === 2) return { opts: [tr("oYesShorter"), tr("oNoSame"), tr("oNoLonger")], ans: tr(bi.dx + bi.dy > s + 1e-6 ? "oYesShorter" : "oNoSame") };
      return { opts: [tr("yes"), tr("no")], ans: tr(C0.infos[r.ref].len > s + 1e-6 ? "no" : "yes") };
    }
    if (id === "pickT") {
      if (r.id === 1) return { opts: [tr("oSameLen", { n: L1(s) }), tr("oShorter", { n: L1(s * 0.75) }), tr("oLonger", { n: L1(s * 1.5) })], ans: tr("oSameLen", { n: L1(s) }) };
      if (r.id === 2) return { opts: [tr("oWhyEqual"), tr("oWhyStraight"), tr("oWhyFaces")], ans: tr("oWhyStraight") };
      if (r.id === 3) return { opts: [tr("oTooLong"), tr("oGap"), tr("oTooShort")], ans: tr("oGap") };
      if (r.id === 4) { o = C0.infos.map(function (I) { return I.len; }).sort(function (a, b) { return a - b; }); return U(o.map(cm), cm(s)); }
      var d = C0.infos[r.ref].len - s; return U([Math.max(1, d - 1), d, d + 2].map(cm), cm(d));
    }
    if (id === "pickF") { o = C0.infos.filter(function (I) { return I.inside; }).map(function (I) { return I.faces.length; }).sort(function (a, b) { return a - b; }); return U(o.map(function (n) { return tr("oFaces", { n: n }); }), tr("oFaces", { n: bi.faces.length })); }
    var mid = FN[bi.faces[Math.floor(bi.faces.length / 2)].f], pool = ["fTop", "fBack", "fFront"]; if (pool.indexOf(mid) < 0) pool[2] = mid;
    return { opts: pool.map(function (k) { return tr(k); }), ans: tr(mid) };
  },
  truth: function (r) { return r.mode === "leave" ? tr("ansLeave") : L1(CA(r).infos[CA(r).best].len) + " cm"; },
  msg: function (r, id, kind) {
    if (isPick(id)) return kind === "right" ? tr("rPick") : kind === "ans" ? tr("ansPick") : tr("missPick");
    var C0 = CA(r), l = L1(C0.infos[C0.best].len), w = S.w, I = w.net >= 0 ? C0.infos[w.net] : null;
    if (kind === "right") return r.mode === "leave" ? tr("rLeave") : r.mode === "fold" ? tr("rFold", { l: l }) : tr(r.real ? "rReal" : "rShort", { l: l });
    if (kind === "ans") return r.mode === "leave" ? tr("ansLeave") : tr("ansShort", { l: l });
    return r.mode === "leave" ? tr("missInside") : r.mode === "fold" ? tr("missFold") : I && !I.inside ? tr("missOut") : tr("missLong");
  },
  hints: function (r, id) {
    if (isPick(id)) {
      var k2 = { pickP: r.id === 2 ? "hPkDiag" : "hPkTry", pickT: ["", "hPkSame", "hPkStraight", "hPkGap", "hPkRead", "hPkRead"][r.id], pickF: "hPkCount", pickG: "hPkMid" }[id];
      return [tr("hPk1"), tr(k2)];
    }
    return r.mode === "leave" ? [tr("hL1"), tr("hL2"), tr("hL3")] : r.mode === "fold" ? [tr("hF1"), tr("hF2"), tr("hF3")] : [tr("hA1"), tr("hA2"), tr("hA3")];
  },
  working: function (r) {
    if (r.mode === "leave") return [tr("wLeave")];
    var bi = CA(r).infos[CA(r).best], l = L1(bi.len), out = bi.dx > 0.005 && bi.dy > 0.005 ? [tr("w1", { dx: L1(bi.dx), dy: L1(bi.dy) }), tr("w2", { l: l })] : [tr("w2s", { l: l })];
    if (r.id === 1 || r.id === 6) out.push(tr("w3")); return out;
  },
  snap: function (r, w) {
    var C0 = CA(r), I = w.net >= 0 ? C0.infos[w.net] : null, sb = seenBest(r, w);
    return { boxCm: r.box.slice(), antOn: r.ant.f, antAtCm: r.ant.p.slice(), ladduOn: r.lad.f, ladduAtCm: r.lad.p.slice(), unfolding: w.net + 1, unfoldingsTried: w.seen.length, lineCm: I ? +I.len.toFixed(2) : null, insideNet: I ? I.inside : null, foldedBack: !!w.folded,
      shortestFoundCm: sb == null ? null : +sb.toFixed(2), pathOnBoxCm: w.folded && I && I.inside ? +pathLen3D(boxPath(r, w.net)).toFixed(2) : null };
  },
  solve: function (r, id, w) {
    var C0 = CA(r), i; this.reveal(r, id, w);
    if (r.mode === "short") for (i = 0; i < C0.infos.length && w.seen.length < r.need; i++) addSeen(w, i);
  },
  wrong: function (r, id, w) {
    var C0 = CA(r), j = -1, i; if (r.mode === "leave") j = firstOf(r, true);
    else for (i = 0; i < C0.infos.length; i++) if (i !== C0.best && (j < 0 || (C0.infos[i].inside && !C0.infos[j].inside))) j = i;
    if (r.mode === "short") for (i = 0; i < C0.infos.length && w.seen.length < r.need - 1; i++) if (i !== j) addSeen(w, i);
    w.net = j; addSeen(w, j); w.folded = r.mode === "fold" && C0.infos[j].inside; if (r.mode === "fold" && !w.folded) w.net = -1;
  },
  introArt: function (g, x, y, w, h) { var rd = RR[0]; drawBox(g, rd, { x0: x + 150, y0: y + 30, x1: x + w - 170, y1: y + h - 100 }, []); },
  geo: function () {
    var C0 = CA(roundOf());
    return { best: C0.best, nets: C0.infos.map(function (I) { return { len: +I.len.toFixed(3), inside: I.inside, faces: I.faces.length }; }), w: S.w,
      audit: RR.map(function (rd) {   /* every card: the answer is the TRUE shortest walk, the options are distinct, the spots are described */
        var c = CA(rd), t = trueShortest(rd), ps = rd.steps.filter(isPick).map(function (id) { var p = ENG.pick(rd, id); return { id: id, opts: p.opts, ans: p.ans, ok: p.opts.indexOf(p.ans) >= 0 && p.opts.length >= 2 && p.opts.filter(function (o, i) { return p.opts.indexOf(o) !== i; }).length === 0 }; });
        return { id: rd.id, best: +c.infos[c.best].len.toFixed(4), trueMin: +t.len.toFixed(4), chain: t.chain, picks: ps, ant: spotInfo(rd, rd.ant, tr("wAnt")).text, lad: spotInfo(rd, rd.lad, tr("wLad")).text, lens: c.infos.map(function (I) { return +I.len.toFixed(3); }) };
      }) };
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), C0 = CA(r), ni = w.net >= 0 ? C0.infos[w.net] : null, sb = seenBest(r, w), chips = [], i;
    var routeBox = pk && id === "pickP", netView = !routeBox && ni && !(w.folded && ni.inside);
    if (netView) {
      chips.push({ t: tr("chBox", { a: L1(r.box[0]), b: L1(r.box[1]), c: L1(r.box[2]) }), o: { fill: "#fff" } });
      chips.push(ni.inside ? { t: tr("lineW", { l: L1(ni.len) }), o: CHIP_GOOD } : { t: tr("outW"), o: CHIP_BAD });
      if (r.mode !== "leave" && sb != null) chips.push({ t: tr("bestW", { l: L1(sb) }), o: { fill: "#fff" } });
    } else if (ni && !routeBox && !(r.id === 1 && id === "pickT")) chips.push({ t: tr("onBox", { l: L1(pathLen3D(boxPath(r, w.net))) }), o: CHIP_GOOD });
    var legTop = bh - 34 - 88, cy = legTop - 14 - 24, bnd = { x0: 30, y0: 30, x1: bw - 30, y1: bh - 30 };
    var area = { x0: 44, y0: 42, x1: pk ? bw - 44 : bw - 40 - 330 - 30, y1: legTop - 10 - (chips.length ? 56 : 0) };
    if (netView) {
      var an = anim(w.at, 350), gn = grp(g, an ? { class: "np-lay", style: an } : {});
      drawNet(gn, r, ni, area, bnd);
    } else {
      var an2 = anim(w.at, 350), gb = grp(g, an2 ? { class: "np-lay", style: an2 } : {}), ba = { x0: area.x0 + 150, y0: area.y0, x1: area.x1 - 170, y1: area.y1 - 76 };
      if (routeBox) {
        var pieces = [];
        if (r.route) { var I0 = C0.infos[r.route === "L" ? C0.best : r.ref]; pieces.push({ pcs: pathOn3D(r.box, I0.pl, r.ant.f, r.route === "L" ? [I0.A, [I0.E[0], I0.A[1]], I0.E] : [I0.A, I0.E]), col: C.warm, dash: true }); }
        drawBox(gb, r, ba, pieces, bnd);
      } else if (!ni) drawBox(gb, r, ba, [], bnd);   /* nothing unfolded yet: the plain box, never the answer */
      else drawBox(gb, r, ba, [{ pcs: boxPath(r, w.net), col: C.purple }], bnd);
    }
    chipRow(g, chips, 60, cy);
    legend(g, r, 44, legTop, area.x1 - 44);
    if (!pk) {
      var px = bw - 40 - 330, bh0 = TOUCH, gp = clampN((bh - 72 - 4 * bh0) / 3, 6, 14), off = S.closed;
      r.nets.forEach(function (n, k) {
        var y = 36 + k * (bh0 + gp), b = bbtn(g, "net:" + k, "Unfolding " + (k + 1), px, y, 330, bh0, null, function () { pickNet(k); }, { kind: "ghost", selected: w.net === k, disabled: off, dim: false });
        miniNet(b, r, C0.infos[k], px + 22, y + 14, 150, bh0 - 28);
        txt(b, tr("netW", { n: k + 1 }), px + 330 - 22, y + bh0 / 2 + 14, { size: "prompt", anchor: "end", fill: C.ink, maxw: 120, sizes: ["prompt", "label", "micro"] });
      });
      bbtn(g, "fold", "Fold back", px, 36 + 3 * (bh0 + gp), 330, bh0, tr(w.folded ? "unfoldB" : "foldB"), foldToggle, { kind: "primary", size: "prompt", disabled: off || w.net < 0 });
    }
  },
  pillKeys: { sayPred: 0, sayUnfold: 0, sayLeave: 0, sayFold: 0, sayThink: 0, mIn: { l: 40.7 }, mIn1: { l: 40.7 }, mInLeave: { l: 40.7 }, mInFold: { l: 40.7 }, mOut: 0, mOut1: 0, mFoldOK: { l: 40.7 }, mFoldNo: 0,
    rShort: { l: 40.7 }, rReal: { l: 40.7 }, rLeave: 0, rFold: { l: 40.7 }, rPick: 0, missLong: 0, missOut: 0, missInside: 0, missFold: 0, missPick: 0, ansShort: { l: 40.7 }, ansLeave: 0, ansPick: 0,
    hA1: 0, hA2: 0, hA3: 0, hL1: 0, hL2: 0, hL3: 0, hF1: 0, hF2: 0, hF3: 0, hPk1: 0, hPkSame: 0, hPkStraight: 0, hPkDiag: 0, hPkGap: 0, hPkRead: 0, hPkCount: 0, hPkMid: 0, hPkTry: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "ant_path_unfolder" });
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
