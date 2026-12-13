// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/thahimeena_new_tools/ch2/class5_fractions_grid_shader.html ("Grid Shader", M1.S4.T4.C11.2D1; the HTML's own id was class5_fractions_grid_shader).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S4.T4.C11.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Grid Shader board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Grid Shader"></svg>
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
/* Grid Shader · M1.S4.T4.C11.2D1 · CBSE Class 5 Mathematics - Fractions.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"knife":"data:image/webp;base64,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"};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M1.S4.T4.C11.2D1", DONE_ID = TOOL_ID + ".DONE";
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
  txt(g, STR.hdr ? tr("hdr") : tr("title"), 44, 52, { size: "label", fill: C.brand, maxw: STR.hdr ? 640 : 900 });   /* a tool with a long title gives STR.hdr, a short header title that clears the language switch in the middle */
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
        { kind: isAns ? "good" : "ghost", selected: picked && !isAns, r: 26, frac: true, fsize: p.opts.length > 4 ? 44 : 52, disabled: S.closed, dim: false, size: /^[<=>]$/.test(o) ? "xl" : "prompt" });   /* a sign option (< = >) is drawn big */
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
var SAVE_KEY = "c5fr:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Grid Shader
// KEY: grid_shader
// PICS: knife

/* Class 5 Fractions - "Grid Shader", rebuilt in the Viral_V3 shell (docs/BRIEF_maths6_ch7_Viral_V3.md). The learning content is the current ch2 page, unchanged.
   SPEC (old tool, what the child plays): three 8 x 6 grids A, B, C (48 equal squares each) = three phases, FOUR questions, in this order and with these numbers:
     1  Grid A  "Find 1/8 of Grid A."   (phase 1, question 1 of 2)
     2  Grid A  "Find 1/3 of Grid A."   (phase 1, question 2 of 2)
     3  Grid B  "Find 1/6 of Grid B."   (phase 2)
     4  Grid C  "Find 1/12 of Grid C."  (phase 3)
   Every question has TWO STEPS and the tool shows nothing for the child:
     step 1  CUT    drag a line along a square edge across the grid (a drag of >= 40% of the grid cuts or un-cuts it; a tap near a line cuts it or takes the cut back);
                    Undo takes back the LAST cut. Check grades the child's OWN cuts: exactly d parts AND all parts the same size
                    (cuts run edge to edge, so the parts are columns x rows blocks and are equal iff every column band has the same width and every row band the same height).
                    Valid plans on 8 x 6: 1/8 -> 8x1 or 4x2 | 1/3 -> rows only (3 does not divide 8) | 1/6 -> 1x6 or 2x3 | 1/12 -> 2x6 or 4x3.
                    Wrong count: "you made n parts, does that match 1/d?"  Unequal: "one part has lo squares, another hi".
     step 2  SHADE  tap a part (or drag across parts; the first part decides shade / unshade); Check wants EXACTLY ONE whole part shaded. More than one: "you shaded c/d, compare with 1/d".
   Board read-outs of the old tool: Total squares 48 | Parts (the child's live count) | In each part ("?" until the cut is right, then 48/d).
   Hints (old): cut = look at the bottom number -> d equal parts, 48/d squares each (d = 3: 8 columns cannot be shared by 3, think of the rows) -> the cuts you need (SOL counts);
                shade = look at the top number -> 1/d means 1 part out of d equal parts, shade just 1 part. Languages en / hi / gu, source wording reused wherever it fits the 44-character pill.
   SHELL DIFFERENCES (reported to the lead): two misses on a step reveal the answer; hints are always open (-50 pts once a round, 3 rungs; the shade step gains a 3rd rung);
   no "Re-cut" button (the shell's steps only go forward); a step dot restarts that round; no keyboard cutting; phase chips = the Grid label on the board + 4 dots.
   Everything the child counts or touches is drawn in code; the only picture is the shared real knife (images.json: knife) that sweeps along each new cut. */
Object.assign(STR, {
  title: ["Grid Shader", "Grid Shader", "Grid Shader"],
  blurb: ["Cut a grid into equal parts and shade a fraction.", "ग्रिड को बराबर भागों में काटें और भिन्न रंगें।", "ગ્રિડને સમાન ભાગમાં કાપો અને અપૂર્ણાંક રંગો."],
  finishTitle: ["All three phases done.", "तीनों चरण पूरे हुए।", "ત્રણેય તબક્કા પૂરા થયા."],
  /* tasks (the old "Find {f} of Grid {g}." plus the step) */
  tCut: ["Find {f} of Grid {g}. First, cut the grid.", "ग्रिड {g} का {f} ज्ञात करें। पहले ग्रिड को काटें।", "ગ્રિડ {g} નો {f} શોધો. પહેલાં ગ્રિડને કાપો."],
  tShade: ["Find {f} of Grid {g}. Now show it by shading.", "ग्रिड {g} का {f} ज्ञात करें। अब रंगकर दिखाएँ।", "ગ્રિડ {g} નો {f} શોધો. હવે રંગીને બતાવો."],
  /* pill: what to do */
  sCut: ["Drag a line along the square edges to cut.", "वर्गों के किनारे पर रेखा खींचकर काटें।", "ચોરસની કિનારી પર રેખા દોરીને કાપો."],
  sShade: ["Tap parts of the grid to shade {f}.", "ग्रिड के भागों को छूकर {f} रंगें।", "ગ્રિડના ભાગ અડીને {f} રંગો."],
  mCut: ["Now {n} parts. Tap a cut to remove it.", "अब {n} भाग। कट हटाने के लिए उस पर छुएँ।", "હવે {n} ભાગ. કાપ હટાવવા તેને અડો."],
  /* pill: right / miss / answer */
  rCut: ["{d} equal parts. {g} squares in each part.", "{d} बराबर भाग। हर भाग में {g} वर्ग।", "{d} સમાન ભાગ. દરેક ભાગમાં {g} ચોરસ."],
  mCutN: ["You made {n} parts. Does that match {f}?", "आपने {n} भाग बनाए। क्या {f} से मेल खाता है?", "તમે {n} ભાગ બનાવ્યા. શું તે {f} સાથે મળે છે?"],
  mCutU: ["One part has {lo} squares, another has {hi}.", "एक भाग में {lo} वर्ग, दूसरे में {hi}।", "એક ભાગમાં {lo} ચોરસ, બીજામાં {hi}."],
  aCut: ["One way: {d} equal parts of {g} squares.", "एक तरीका: {d} बराबर भाग, हर में {g} वर्ग।", "એક રીત: {d} સમાન ભાગ, દરેકમાં {g} ચોરસ."],
  rShade: ["Yes! 1 part out of {d} equal parts is {f}.", "सही! {d} बराबर भागों में से 1 भाग = {f}।", "સાચું! {d} સમાન ભાગમાંથી 1 ભાગ = {f}."],
  mShade: ["You shaded {cf}. Compare it with {f}.", "आपने {cf} रंगा। इसे {f} से मिलाइए।", "તમે {cf} રંગ્યું. તેને {f} સાથે સરખાવો."],
  aShade: ["Shade just 1 part. That is {f}.", "सिर्फ़ 1 भाग रंगें। वही {f} है।", "ફક્ત 1 ભાગ રંગો. તે {f} છે."],
  /* hints: orienting -> strategic -> specific */
  hCut1: ["Look at the bottom number of {f}.", "{f} की नीचे की संख्या देखिए।", "{f} નો નીચેનો અંક જુઓ."],
  hCut2: ["{d} equal parts: 48 ÷ {d} = {g} squares each.", "{d} बराबर भाग: 48 ÷ {d} = {g} वर्ग हर भाग में।", "{d} સમાન ભાગ: 48 ÷ {d} = {g} ચોરસ દરેક ભાગમાં."],
  hCut2r: ["Columns cannot make {d} parts. Try rows.", "स्तंभों से {d} भाग नहीं बनते। पंक्तियाँ सोचिए।", "સ્તંભથી {d} સમાન ભાગ ન બને. હરોળ વિચારો."],
  hCut3: ["Cuts: up-and-down {v}, side-to-side {h}.", "ज़रूरी कट - ऊपर-नीचे: {v}, दाएँ-बाएँ: {h}।", "જરૂરી કાપ - ઉપર-નીચે: {v}, ડાબે-જમણે: {h}."],
  hShade1: ["Look at the top number of {f}.", "{f} की ऊपर की संख्या देखिए।", "{f} નો ઉપરનો અંક જુઓ."],
  hShade2: ["{f} means 1 part out of {d} equal parts.", "{f} यानी {d} बराबर भागों में से 1 भाग।", "{f} એટલે {d} સમાન ભાગમાંથી 1 ભાગ."],
  hShade3: ["Shade just 1 part.", "सिर्फ़ 1 भाग रंगें।", "ફક્ત 1 ભાગ રંગો."],
  /* the Working card (the old "Yes!" feedback, split into lines) */
  wa: ["48 ÷ {d} = {g}, so each part has {g} squares.", "48 ÷ {d} = {g}, इसलिए हर भाग में {g} वर्ग हैं।", "48 ÷ {d} = {g}, એટલે દરેક ભાગમાં {g} ચોરસ છે."],
  wb: ["1 part = {g} of 48 squares = {f}.", "1 भाग = 48 में से {g} वर्ग = {f}।", "1 ભાગ = 48 માંથી {g} ચોરસ = {f}."],
  wc: ["The bottom number {d} tells how many equal parts.", "नीचे की संख्या {d} बताती है कि कितने बराबर भाग हैं।", "નીચેનો અંક {d} જણાવે છે કે કેટલા સમાન ભાગ છે."],
  wd: ["The top number 1 tells how many parts are selected.", "ऊपर की संख्या 1 बताती है कि कितने भाग चुने गए हैं।", "ઉપરનો અંક 1 જણાવે છે કે કેટલા ભાગ પસંદ કર્યા છે."],
  /* board words */
  bUndo: ["Undo", "कट हटाएँ", "કાપ હટાવો"],
  lGrid: ["Grid {g}", "ग्रिड {g}", "ગ્રિડ {g}"], lPhase: ["Phase {i} of 3", "चरण {i} / 3", "તબક્કો {i} / 3"], lQ: ["Question {i} of {n}", "प्रश्न {i} / {n}", "પ્રશ્ન {i} / {n}"],
  lTotal: ["Total squares", "कुल वर्ग", "કુલ ચોરસ"], lParts: ["Parts", "भाग", "ભાગ"], lPer: ["In each part", "हर भाग में", "દરેક ભાગમાં"]
});

var GS_COLS = 8, GS_ROWS = 6, GS_N = 48;
var GS_RR = [
  { k: 1, d: 8, g: "A", ph: 1, q: 1, nq: 2, steps: ["cut", "shade"] },
  { k: 2, d: 3, g: "A", ph: 1, q: 2, nq: 2, steps: ["cut", "shade"] },
  { k: 3, d: 6, g: "B", ph: 2, q: 1, nq: 1, steps: ["cut", "shade"] },
  { k: 4, d: 12, g: "C", ph: 3, q: 1, nq: 1, steps: ["cut", "shade"] }
];
/* one valid plan per question (the old SOL counts [up-and-down, side-to-side] = [3,1] [0,2] [1,2] [3,2]); v[i] / h[i] = the grid line i squares from the left / top */
var GS_PLAN = { 8: { v: [2, 4, 6], h: [3] }, 3: { v: [], h: [2, 4] }, 6: { v: [4], h: [2, 4] }, 12: { v: [2, 4, 6], h: [2, 4] } };
var GS_TINT = ["#EEF3FB", "#F4EEFA"], GS_SHADE = "#F2A71B", GS_EDGE = "#8E99AD", GS_CUTW = 8;
var GSG = { gx: 0, gy: 0, s: 60, px: 0, pw: 600 };   /* where the grid and the side panel sit on the board; set by draw, read by the pointer */

function gsZeros(n) { var a = [], i; for (i = 0; i < n; i++) a.push(0); return a; }
function gsPr(t, ms) { return clampN((now() - t) / ms, 0, 1); }
function gsBands(c, n) { var b = 0, out = [], i; for (i = 0; i < n; i++) { if (i > 0 && c[i]) b++; out.push(b); } return out; }
function gsRegions(w) {   /* the parts the child's cuts make */
  var cb = gsBands(w.v, GS_COLS), rb = gsBands(w.h, GS_ROWS), nc = cb[GS_COLS - 1] + 1, nr = rb[GS_ROWS - 1] + 1, wd = gsZeros(nc), ht = gsZeros(nr), sz = [], gid = [], i;
  cb.forEach(function (b) { wd[b]++; }); rb.forEach(function (b) { ht[b]++; });
  wd.forEach(function (a) { ht.forEach(function (b) { sz.push(a * b); }); });
  var lo = Math.min.apply(null, sz), hi = Math.max.apply(null, sz);
  for (i = 0; i < GS_N; i++) gid.push(rb[Math.floor(i / GS_COLS)] * nc + cb[i % GS_COLS]);
  return { cb: cb, rb: rb, nc: nc, nr: nr, n: nc * nr, lo: lo, hi: hi, eq: lo === hi, gid: gid };
}
function gsUnit(R, cell) { var g = R.gid[cell], out = [], i; for (i = 0; i < GS_N; i++) if (R.gid[i] === g) out.push(i); return out; }
function gsPartOn(w, cell) { return gsUnit(gsRegions(w), cell).every(function (c) { return w.sh[c]; }); }
function gsSetPart(w, cell, val) { var ch = false; gsUnit(gsRegions(w), cell).forEach(function (c) { if (!!w.sh[c] !== !!val) { w.sh[c] = val ? 1 : 0; ch = true; } }); return ch; }
function gsFull(w) {   /* how many whole parts are fully shaded */
  var R = gsRegions(w), tot = {}, shd = {};
  R.gid.forEach(function (g, c) { tot[g] = (tot[g] || 0) + 1; if (w.sh[c]) shd[g] = (shd[g] || 0) + 1; });
  return Object.keys(tot).filter(function (g) { return shd[g] === tot[g]; }).length;
}
function gsBox(R, g) {   /* the bounding box (in squares) of part g */
  var x0 = GS_COLS, y0 = GS_ROWS, x1 = -1, y1 = -1;
  R.gid.forEach(function (q, i) { if (q !== g) return; var c = i % GS_COLS, r = Math.floor(i / GS_COLS); x0 = Math.min(x0, c); x1 = Math.max(x1, c); y0 = Math.min(y0, r); y1 = Math.max(y1, r); });
  return { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
}
function gsShadedPart(w) {   /* the id of the one fully shaded part, or -1 */
  var R = gsRegions(w), tot = {}, shd = {}, f;
  R.gid.forEach(function (g, c) { tot[g] = (tot[g] || 0) + 1; if (w.sh[c]) shd[g] = (shd[g] || 0) + 1; });
  f = Object.keys(tot).filter(function (g) { return shd[g] === tot[g]; });
  return f.length === 1 ? +f[0] : -1;
}
function gsGeo(bw, bh) {
  var s = Math.min(84, Math.floor((bh - 92) / GS_ROWS)), pw = 600, gap = 56, gx = Math.round((bw - (GS_COLS * s + gap + pw)) / 2);
  GSG = { gx: gx, gy: Math.round((bh - GS_ROWS * s) / 2), s: s, px: gx + GS_COLS * s + gap, pw: pw };
}
function gsCellAt(x, y) { var c = Math.floor((x - GSG.gx) / GSG.s), r = Math.floor((y - GSG.gy) / GSG.s); return c < 0 || c >= GS_COLS || r < 0 || r >= GS_ROWS ? -1 : r * GS_COLS + c; }
function gsLineAt(x, y) {   /* a tap: the grid line it is nearest to, if it is close enough to mean it */
  var G = GSG, s = G.s, thr = 0.4 * s;
  if (x < G.gx - thr || x > G.gx + GS_COLS * s + thr || y < G.gy - thr || y > G.gy + GS_ROWS * s + thr) return null;
  var vi = Math.round((x - G.gx) / s), hi = Math.round((y - G.gy) / s);
  var dv = vi >= 1 && vi < GS_COLS ? Math.abs(x - G.gx - vi * s) : 1e9, dh = hi >= 1 && hi < GS_ROWS ? Math.abs(y - G.gy - hi * s) : 1e9;
  if (Math.min(dv, dh) > thr) return null;
  return dv <= dh ? { a: "v", i: vi } : { a: "h", i: hi };
}
function gsStroke(d) {   /* a drag: the line it runs along, and whether it is long enough (>= 40% of the grid) to count as a cut */
  var G = GSG, dx = d.x - d.x0, dy = d.y - d.y0, a, i, n, span;
  if (Math.hypot(dx, dy) < 8) return null;
  a = Math.abs(dx) > Math.abs(dy) ? "h" : "v";
  if (a === "h") { i = Math.round(((d.y0 + d.y) / 2 - G.gy) / G.s); n = GS_ROWS; span = Math.abs(dx); }
  else { i = Math.round(((d.x0 + d.x) / 2 - G.gx) / G.s); n = GS_COLS; span = Math.abs(dy); }
  if (i < 1 || i >= n) return null;
  return { a: a, i: i, dir: (a === "h" ? dx : dy) < 0 ? -1 : 1, long: span >= (a === "h" ? GS_COLS : GS_ROWS) * G.s * 0.4 };
}
function gsEnds(a, i, dir) {   /* the two ends of grid line (a, i), the sweep running from the first to the second */
  var G = GSG, p = a === "v" ? [[G.gx + i * G.s, G.gy], [G.gx + i * G.s, G.gy + GS_ROWS * G.s]] : [[G.gx, G.gy + i * G.s], [G.gx + GS_COLS * G.s, G.gy + i * G.s]];
  return dir < 0 ? [p[1], p[0]] : p;
}
function gsSay() { var n = gsRegions(S.w).n; say(n > 1 ? tr("mCut", { n: n }) : tr("sCut"), "info"); }
function gsToggle(a, i, dir) {   /* cut line (a, i), or take the cut back */
  var w = S.w, key = a + i;
  if (w[a][i]) { w[a][i] = 0; w.hist = w.hist.filter(function (x) { return x !== key; }); w.gone = { a: a, i: i, t: now() }; w.sw = null; sfx.tick(); tween(300); }
  else { w[a][i] = 1; w.hist.push(key); w.sw = { a: a, i: i, dir: dir || 1, t: now() }; w.gone = null; sfx.fold(); tween(620); }
  gsSay();
}
function gsUndo() {   /* takes back the LAST cut only */
  var w = S.w, k = w.hist.pop(); if (!k) return;
  w[k.charAt(0)][+k.slice(1)] = 0; w.gone = { a: k.charAt(0), i: +k.slice(1), t: now() }; w.sw = null; sfx.tick(); tween(300); gsSay();
}
function gsEdited() { if (S.pill.kind === "miss") say(stageSay(), "info"); }
function gsKnife(g, x, y, ux, uy, kh, op) {   /* the shared real knife, blade pointing along (ux, uy), its tip at (x, y); never takes a press */
  if (!IMG.knife) return;
  var kw = kh * 52 / 560, ang = Math.atan2(-ux, uy) / D2R;
  el("image", { href: IMG.knife, x: -kw / 2, y: -kh, width: kw, height: kh, preserveAspectRatio: "xMidYMid meet", opacity: op == null ? null : op, transform: "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + ang.toFixed(1) + ")", "pointer-events": "none" }, g);
}
function gsStat(g, x, y, w, h, val, cap) {
  el("rect", { x: x, y: y, width: w, height: h, rx: 18, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, val, x + 62, y + h / 2 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: C.accentDark });
  el("line", { x1: x + 116, x2: x + 116, y1: y + 12, y2: y + h - 12, stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, cap, x + 138, y + h / 2 + T.micro * 0.35, { size: "micro", weight: REG, fill: C.inkSoft, maxw: w - 154, sizes: ["micro"] });
}
function gsWorking(r) {   /* the Working card: on a step it shows only what that step needs, so the cut step never spells out the shading; once the round is closed it shows all four lines */
  var g = GS_N / r.d, f = "1/" + r.d, a = tr("wa", { d: r.d, g: g }), b = tr("wb", { g: g, f: f }), c = tr("wc", { d: r.d }), d = tr("wd");
  return S.closed ? [a, b, c, d] : stepId() === "cut" ? [c, a] : [d, b];
}

ENG = {
  rounds: GS_RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { v: gsZeros(GS_COLS), h: gsZeros(GS_ROWS), hist: [], sh: gsZeros(GS_N), drag: null, sw: null, gone: null }; },
  task: function (r, id) { return tr(id === "cut" ? "tCut" : "tShade", { f: "1/" + r.d, g: r.g }); },
  say: function (r, id) { return id === "cut" ? tr("sCut") : tr("sShade", { f: "1/" + r.d }); },
  ready: function (r, id, w) { return id === "cut" ? gsRegions(w).n > 1 : w.sh.some(function (x) { return x; }); },
  judge: function (r, id, w) {
    var RG = gsRegions(w), full;
    if (id === "cut") {
      if (RG.n !== r.d) return { kind: "count", n: RG.n };
      if (!RG.eq) return { kind: "unequal", n: RG.n, lo: RG.lo, hi: RG.hi };
      return null;
    }
    full = gsFull(w); return full === 1 ? null : { kind: "multi", c: full };
  },
  reveal: function (r, id, w) { this.solve(r, id, w); },
  pick: function () { return { opts: [], ans: "" }; },   /* this tool has no multiple-choice step */
  truth: function (r) { return r.d + " equal parts; 1 part = 1/" + r.d; },
  msg: function (r, id, kind, j) {
    var f = "1/" + r.d, g = GS_N / r.d;
    if (id === "cut") {
      if (kind === "right") return tr("rCut", { d: r.d, g: g });
      if (kind === "ans") return tr("aCut", { d: r.d, g: g });
      return j && j.kind === "unequal" ? tr("mCutU", { lo: j.lo, hi: j.hi }) : tr("mCutN", { n: j ? j.n : 1, f: f });
    }
    if (kind === "right") return tr("rShade", { d: r.d, f: f });
    if (kind === "ans") return tr("aShade", { f: f });
    return tr("mShade", { cf: (j ? j.c : 2) + "/" + r.d, f: f });
  },
  hints: function (r, id) {
    var f = "1/" + r.d, g = GS_N / r.d, p = GS_PLAN[r.d];
    if (id === "cut") return [tr("hCut1", { f: f }), tr(r.d === 3 ? "hCut2r" : "hCut2", { d: r.d, g: g }), tr("hCut3", { v: p.v.length, h: p.h.length })];
    return [tr("hShade1", { f: f }), tr("hShade2", { d: r.d, f: f }), tr("hShade3")];
  },
  working: function (r) { return gsWorking(r); },
  snap: function (r, w, id) {   /* the child's own construction only: no verdict, no per-part size, no answer before Check */
    var up = [], side = [], i;
    for (i = 1; i < GS_COLS; i++) if (w.v[i]) up.push(i);
    for (i = 1; i < GS_ROWS; i++) if (w.h[i]) side.push(i);
    return { step: id, grid: r.g, fraction: "1/" + r.d, totalSquares: GS_N, parts: gsRegions(w).n, upAndDownCutsAt: up, sideToSideCutsAt: side,
      shadedSquares: w.sh.reduce(function (a, x) { return a + (x ? 1 : 0); }, 0), squaresInEachPart: id === "shade" || S.closed ? GS_N / r.d : null };
  },
  solve: function (r, id, w) {   /* REPLACES whatever is there with a right state for this step */
    var p;
    w.drag = null; w.sw = null; w.gone = null;
    if (id === "cut") {
      p = GS_PLAN[r.d]; w.v = gsZeros(GS_COLS); w.h = gsZeros(GS_ROWS); w.hist = [];
      p.v.forEach(function (i) { w.v[i] = 1; w.hist.push("v" + i); }); p.h.forEach(function (i) { w.h[i] = 1; w.hist.push("h" + i); });
    } else { w.sh = gsZeros(GS_N); gsSetPart(w, 0, 1); }
  },
  wrong: function (r, id, w) {   /* a complete but wrong state: 2 parts is never right for 1/3, 1/6, 1/8 or 1/12; two shaded parts is never 1 part */
    w.drag = null; w.sw = null; w.gone = null;
    if (id === "cut") { w.v = gsZeros(GS_COLS); w.h = gsZeros(GS_ROWS); w.v[4] = 1; w.hist = ["v4"]; }
    else { w.sh = gsZeros(GS_N); gsSetPart(w, 0, 1); gsSetPart(w, GS_N - 1, 1); }
  },
  onStep: function (r, id, w) { w.drag = null; w.sw = null; w.gone = null; },
  introArt: function (g, x, y, w, h) {   /* an uncut grid and the knife starting its first cut: no fraction, no answer */
    var s = 40, gx = x + (w - GS_COLS * s) / 2, gy = y + 92, i, ux = gx + 4 * s;
    el("rect", { x: gx + 5, y: gy + 8, width: GS_COLS * s, height: GS_ROWS * s, rx: 8, fill: "#1D2330", "fill-opacity": 0.13 }, g);
    for (i = 0; i < GS_N; i++) el("rect", { x: gx + (i % GS_COLS) * s, y: gy + Math.floor(i / GS_COLS) * s, width: s, height: s, fill: "#fff", stroke: GS_EDGE, "stroke-width": 2 }, g);
    el("line", { x1: ux, y1: gy, x2: ux, y2: gy + 2.4 * s, stroke: C.accentDark, "stroke-width": 7, "stroke-linecap": "round" }, g);
    el("rect", { x: gx, y: gy, width: GS_COLS * s, height: GS_ROWS * s, rx: 4, fill: "none", stroke: C.accentDark, "stroke-width": 7 }, g);
    gsKnife(g, ux, gy + 2.4 * s, 0, 1, 170);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), d, l, t, c, val;
    if (S.closed) return;
    if (kind === "cancel") { w.drag = null; return; }
    if (id === "cut") {
      if (kind === "down") w.drag = { x0: x, y0: y, x: x, y: y, moved: false };
      else if (kind === "move" && w.drag) { w.drag.x = x; w.drag.y = y; w.drag.moved = moved; }
      else if (kind === "up" && w.drag) {
        d = w.drag; w.drag = null; d.x = x; d.y = y;
        if (!moved) { t = gsLineAt(d.x0, d.y0); if (t) gsToggle(t.a, t.i, 1); }
        else { l = gsStroke(d); if (l && l.long) gsToggle(l.a, l.i, l.dir); }
      }
      return;
    }
    if (kind === "down") {   /* shade: the first part pressed decides shade or unshade for the whole drag */
      c = gsCellAt(x, y); if (c < 0) { w.drag = null; return; }
      val = gsPartOn(w, c) ? 0 : 1; w.drag = { val: val };
      if (gsSetPart(w, c, val)) { sfx.pop(); gsEdited(); }
    } else if (kind === "move" && w.drag) { c = gsCellAt(x, y); if (c >= 0 && gsSetPart(w, c, w.drag.val)) gsEdited(); }
    else if (kind === "up") w.drag = null;
  },
  geo: function () { return { step: stepId(), gx: GSG.gx, gy: GSG.gy, s: GSG.s, cols: GS_COLS, rows: GS_ROWS, plan: GS_PLAN }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), id = stepId(), w = S.w, RG = gsRegions(w), cutting = id === "cut", s, gx, gy, i, a, n, e, q, k, gsMoving = false;
    gsGeo(bw, bh); s = GSG.s; gx = GSG.gx; gy = GSG.gy;
    /* the grid: white squares, the child's parts tinted in turn, the shaded part orange */
    el("rect", { x: gx + 5, y: gy + 8, width: GS_COLS * s, height: GS_ROWS * s, rx: 10, fill: "#1D2330", "fill-opacity": 0.13 }, g);
    for (i = 0; i < GS_N; i++) {
      var fill = w.sh[i] ? GS_SHADE : RG.n > 1 ? GS_TINT[(RG.cb[i % GS_COLS] + RG.rb[Math.floor(i / GS_COLS)]) % 2] : "#fff";
      el("rect", { x: gx + (i % GS_COLS) * s, y: gy + Math.floor(i / GS_COLS) * s, width: s, height: s, fill: fill, stroke: GS_EDGE, "stroke-width": 2 }, g);
    }
    /* the cuts; a new one is drawn behind the knife as it sweeps, a taken-back one fades out */
    [["v", GS_COLS], ["h", GS_ROWS]].forEach(function (pr2) {
      a = pr2[0]; n = pr2[1];
      for (k = 1; k < n; k++) if (w[a][k]) {
        var isNew = w.sw && w.sw.a === a && w.sw.i === k, p = gsEnds(a, k, isNew ? w.sw.dir : 1), qq = isNew ? gsPr(w.sw.t, 620) : 1, te = isNew ? ease(clampN(qq / 0.8, 0, 1)) : 1;
        el("line", { x1: p[0][0], y1: p[0][1], x2: p[0][0] + (p[1][0] - p[0][0]) * te, y2: p[0][1] + (p[1][1] - p[0][1]) * te, stroke: C.accentDark, "stroke-width": GS_CUTW, "stroke-linecap": "round" }, g);
        if (isNew && qq < 1) gsMoving = true;
      }
    });
    if (w.gone && gsPr(w.gone.t, 300) < 1) {
      e = gsEnds(w.gone.a, w.gone.i, 1); q = gsPr(w.gone.t, 300); gsMoving = true;
      el("line", { x1: e[0][0], y1: e[0][1], x2: e[1][0], y2: e[1][1], stroke: C.accentDark, "stroke-width": GS_CUTW, "stroke-linecap": "round", opacity: 1 - q }, g);
    }
    el("rect", { x: gx, y: gy, width: GS_COLS * s, height: GS_ROWS * s, rx: 4, fill: "none", stroke: C.accentDark, "stroke-width": GS_CUTW }, g);
    if (S.closed) {   /* the part that was shaded gets a ring: green when the child found it, gold when it was shown after two misses */
      var sp = gsShadedPart(w);
      if (sp >= 0) { var b = gsBox(RG, sp); el("rect", { x: gx + b.x * s + 5, y: gy + b.y * s + 5, width: b.w * s - 10, height: b.h * s - 10, rx: 6, fill: "none", stroke: S.results[S.i] ? C.good : "#F2B632", "stroke-width": 8 }, g); }
    }
    /* the drag preview: the line a swipe would cut (solid and thick once it is long enough) */
    if (cutting && w.drag && w.drag.moved && !S.closed) {
      var l = gsStroke(w.drag);
      if (l) { var pe = gsEnds(l.a, l.i, 1); el("line", { x1: pe[0][0], y1: pe[0][1], x2: pe[1][0], y2: pe[1][1], stroke: C.purple, "stroke-width": l.long ? 10 : 6, "stroke-dasharray": l.long ? null : "3 12", "stroke-linecap": "round", opacity: l.long ? 0.95 : 0.8 }, g); }
    }
    /* the knife sweeps along the new cut */
    if (w.sw && gsPr(w.sw.t, 620) < 1) {
      var sq = gsPr(w.sw.t, 620), kp = gsEnds(w.sw.a, w.sw.i, w.sw.dir), kt = ease(clampN(sq / 0.8, 0, 1)), kx = kp[0][0] + (kp[1][0] - kp[0][0]) * kt, ky = kp[0][1] + (kp[1][1] - kp[0][1]) * kt;
      var ux = kp[1][0] - kp[0][0], uy = kp[1][1] - kp[0][1], ul = Math.hypot(ux, uy) || 1;
      gsKnife(g, kx, ky, ux / ul, uy / ul, clampN(s * 4, 220, 320), sq < 0.8 ? 1 : 1 - (sq - 0.8) / 0.2);
    }
    if (gsMoving) tween(60);
    /* the side panel: the fraction asked for, where we are, the three counts, Undo */
    var px = GSG.px, pw = GSG.pw, y0 = Math.max(30, Math.round((bh - 420) / 2)), f = "1/" + r.d, rows = 56, ry = y0 + 116, known = !cutting || S.closed;
    frac(g, f, px + 52, y0 + 48, 52, C.brand);
    txt(g, tr("lPhase", { i: r.ph }) + " · " + tr("lGrid", { g: r.g }), px + 124, y0 + 42, { size: "label", fill: C.brand, maxw: pw - 130, sizes: ["label", "micro"] });
    if (r.nq > 1) txt(g, tr("lQ", { i: r.q, n: r.nq }), px + 124, y0 + 86, { size: "micro", weight: REG, fill: C.inkSoft, maxw: pw - 130, sizes: ["micro"] });
    gsStat(g, px, ry, pw, rows, String(GS_N), tr("lTotal"));
    gsStat(g, px, ry + rows + 8, pw, rows, String(RG.n), tr("lParts"));
    gsStat(g, px, ry + 2 * (rows + 8), pw, rows, known ? String(GS_N / r.d) : "?", tr("lPer"));
    if (cutting) mkIconBtn(g, "undo", "undo", px, ry + 3 * (rows + 8) + 4, 300, 104, function (gg, cx, cy, col) { turnIcon(gg, cx, cy, col, false, 1.1); }, tr("bUndo"), gsUndo, { kind: "ghost", size: "prompt", disabled: S.closed || !w.hist.length });
  },
  pillKeys: { sCut: 0, sShade: { f: "1/12" }, mCut: { n: 12 }, rCut: { d: 12, g: 4 }, mCutN: { n: 12, f: "1/12" }, mCutU: { lo: 12, hi: 24 }, aCut: { d: 12, g: 4 }, rShade: { d: 12, f: "1/12" }, mShade: { cf: "12/12", f: "1/12" }, aShade: { f: "1/12" },
    hCut1: { f: "1/12" }, hCut2: { d: 12, g: 4 }, hCut2r: { d: 3 }, hCut3: { v: 3, h: 2 }, hShade1: { f: "1/12" }, hShade2: { d: 12, f: "1/12" }, hShade3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "grid_shader" });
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
