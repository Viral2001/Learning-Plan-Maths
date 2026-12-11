// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch14_viral_newtools/class7_ch14_domino_grid.html ("Domino Grid", M4.S34.T34.C154.2D1; the HTML's own id was class7_ch14_domino_grid).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S34.T34.C154.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Domino Grid board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Domino Grid"></svg>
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
/* Domino Grid · M4.S34.T34.C154.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 14 Constructions and Tilings.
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
var TOOL_ID = "M4.S34.T34.C154.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch14:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Domino Grid
// KEY: domino_grid
// PICS: hero_domino

/* NCERT Ganita Prakash Grade 7 ch 14, "Constructions and Tilings" (slot M4.S34.T34.C154.2D1): tiling a grid of unit squares with 2 x 1 tiles.
   Learning object: a tile covers 2 squares, so an odd number of squares can never be tiled; an even side lets columns (or rows) fill completely.
   The child picks a tile (vertical or horizontal) in the tray and taps a square, or drags the tile onto the grid; the square tapped is the tile's
   top-left square. A tile that overlaps another or runs off the grid is refused (shake + message, no try used). The counter shows squares left.
   Possible vs Impossible is decided by an EXACT search on the actual grid (broken-profile search over the squares, dgInfo): the most tiles that fit
   and one tiling that reaches it. Impossible on a grid that CAN be tiled shows one tiling for 4 seconds; on one that cannot, it is the claim the
   child then Checks, and the next steps ask the number of squares and the reason as picks.
   Rounds follow the plan's six cards: (1) predict, then tile 4 x 6 -> 12 tiles; (2) tile 4 x 7 -> 14 tiles; (3) tile 3 x 4 with horizontal tiles only
   (2 a row); (4) 5 x 7: try, Impossible, 35 squares, why; (5) 3 x 5: decide, how many stay empty; (6) the strategy for even rows (steppers set
   the grid): vertical tiles in each column, then odd rows and even columns with horizontal tiles in each row.
   Tolerance: none needed, a tile snaps to the square tapped; a dragged tile snaps to the nearest square to its top-left corner.
   The plan's "type 35" became a pick of the number of squares (the brief: no typed answers where a pick will do). Nothing sits behind a toggle. */
Object.assign(STR, {
  title: ["Domino Grid", "डोमिनो ग्रिड", "ડોમિનો ગ્રિડ"],
  blurb: ["Cover the grid with tiles. Or prove it cannot be done.", "टाइल से ग्रिड ढको। या सिद्ध करो कि नहीं ढकेगा।", "ટાઇલથી ગ્રિડ ઢાંકો. અથવા સાબિત કરો કે નહીં ઢંકાય."],
  finishTitle: ["Grids tiled, and proved impossible", "ग्रिड ढके, और असंभव सिद्ध किए", "ગ્રિડ ઢાંક્યા, અને અશક્ય સાબિત કર્યા"],
  gridW: ["Grid: {r} × {c}", "ग्रिड: {r} × {c}", "ગ્રિડ: {r} × {c}"],
  leftW: ["Squares left: {n}", "बचे वर्ग: {n}", "બાકી ચોરસ: {n}"],
  tilesW: ["Tiles: {n}", "टाइल: {n}", "ટાઇલ: {n}"],
  rowsW: ["Rows", "पंक्तियाँ", "હરોળ"], colsW: ["Columns", "स्तंभ", "સ્તંભ"],
  impW: ["Impossible", "असंभव", "અશક્ય"],
  tPickN: ["A {r} × {c} grid. Predict how many tiles cover it.", "{r} × {c} का ग्रिड। अनुमान लगाओ, कितनी टाइल लगेंगी?", "{r} × {c} ની ગ્રિડ. અંદાજ લગાવો, કેટલી ટાઇલ લાગશે?"],
  tTile: ["Tile the {r} × {c} grid. No gaps, no overlaps.", "{r} × {c} का ग्रिड ढको। न खाली जगह, न टाइल पर टाइल।", "{r} × {c} ની ગ્રિડ ઢાંકો. ન ખાલી જગ્યા, ન ટાઇલ પર ટાઇલ."],
  tTileH: ["Tile the {r} × {c} grid with horizontal tiles only.", "{r} × {c} का ग्रिड सिर्फ़ आड़ी टाइल से ढको।", "{r} × {c} ની ગ્રિડ ફક્ત આડી ટાઇલથી ઢાંકો."],
  tPickT: ["How many tiles did the {r} × {c} grid take?", "{r} × {c} के ग्रिड में कितनी टाइल लगीं?", "{r} × {c} ની ગ્રિડમાં કેટલી ટાઇલ લાગી?"],
  tPickRow: ["How many tiles are in each row?", "हर पंक्ति में कितनी टाइल हैं?", "દરેક હરોળમાં કેટલી ટાઇલ છે?"],
  tTry: ["Tile the {r} × {c} grid. If you cannot, press Impossible.", "{r} × {c} का ग्रिड ढको। न ढके तो असंभव दबाओ।", "{r} × {c} ની ગ્રિડ ઢાંકો. ન ઢંકાય તો અશક્ય દબાવો."],
  tDecide: ["Can the {r} × {c} grid be tiled? Tile it or press Impossible.", "क्या {r} × {c} का ग्रिड ढक सकता है? ढको या असंभव दबाओ।", "શું {r} × {c} ની ગ્રિડ ઢંકાય? ઢાંકો અથવા અશક્ય દબાવો."],
  tPickSq: ["How many squares are in the {r} × {c} grid?", "{r} × {c} के ग्रिड में कितने वर्ग हैं?", "{r} × {c} ની ગ્રિડમાં કેટલા ચોરસ છે?"],
  tPickWhy: ["Why can this grid not be tiled?", "यह ग्रिड क्यों नहीं ढक सकता?", "આ ગ્રિડ કેમ ઢંકાતી નથી?"],
  tPickLeft: ["With the most tiles, how many squares stay empty?", "सबसे ज़्यादा टाइल लगाने पर कितने वर्ग खाली रहते हैं?", "સૌથી વધુ ટાઇલ મૂકતાં કેટલા ચોરસ ખાલી રહે છે?"],
  tPickPlan: ["The rows are even. Which plan tiles every such grid?", "पंक्तियाँ सम हैं। कौन-सी योजना हर ऐसे ग्रिड को ढकती है?", "હરોળ બેકી છે. કઈ યોજના આવી દરેક ગ્રિડને ઢાંકે?"],
  tBuild: ["Set an even number of rows. Fill each column with vertical tiles.", "पंक्तियाँ सम रखो। हर स्तंभ खड़ी टाइल से भरो।", "હરોળ બેકી રાખો. દરેક સ્તંભ ઊભી ટાઇલથી ભરો."],
  tBuild2: ["Now odd rows, even columns. Fill each row with horizontal tiles.", "अब पंक्तियाँ विषम, स्तंभ सम। हर पंक्ति आड़ी टाइल से भरो।", "હવે હરોળ એકી, સ્તંભ બેકી. દરેક હરોળ આડી ટાઇલથી ભરો."],
  oOdd: ["{n} is odd", "{n} विषम है", "{n} એકી છે"], oEven: ["{n} is even", "{n} सम है", "{n} બેકી છે"], oFew: ["Too few tiles", "टाइल कम हैं", "ટાઇલ ઓછી છે"],
  oColV: ["Vertical in columns", "खड़ी, स्तंभ में", "ઊભી, સ્તંભમાં"], oRowH: ["Horizontal in rows", "आड़ी, पंक्ति में", "આડી, હરોળમાં"], oNone: ["No plan works", "कोई योजना नहीं", "કોઈ યોજના નથી"],
  sayN: ["Each tile covers 2 squares. Think!", "हर टाइल 2 वर्ग ढकती है। सोचो!", "દરેક ટાઇલ 2 ચોરસ ઢાંકે છે. વિચારો!"],
  sayTile: ["Pick a tile. Tap a square or drag it.", "टाइल चुनो। वर्ग दबाओ या खींचो।", "ટાઇલ પસંદ કરો. ચોરસ ટેપ કરો કે ખેંચો."],
  sayTry: ["Try it. Press Impossible if it fails.", "कोशिश करो। न बने तो असंभव दबाओ।", "પ્રયત્ન કરો. ન બને તો અશક્ય દબાવો."],
  sayBuild: ["Set the grid, then place the tiles.", "ग्रिड चुनो, फिर टाइल रखो।", "ગ્રિડ પસંદ કરો, પછી ટાઇલ મૂકો."],
  sayPick: ["Look at the grid. Pick an answer.", "ग्रिड देखो। उत्तर चुनो।", "ગ્રિડ જુઓ. જવાબ પસંદ કરો."],
  mPlaced: ["Placed. Squares left: {n}", "रख दी। बचे वर्ग: {n}", "મૂકી. બાકી ચોરસ: {n}"],
  mAll: ["All covered! Press Check.", "सब ढक गया! जाँचें दबाओ।", "બધું ઢંકાયું! તપાસો દબાવો."],
  mOff: ["That tile runs off the grid.", "यह टाइल ग्रिड से बाहर जाती है।", "આ ટાઇલ ગ્રિડની બહાર જાય છે."],
  mOver: ["Tiles cannot overlap.", "टाइल एक-दूसरे पर नहीं चढ़ सकतीं।", "ટાઇલ એકબીજી પર ચઢી શકે નહીં."],
  mCan: ["This can be tiled! One way is shown.", "यह ढक सकता है! एक तरीका दिखाया है।", "આ ઢંકાય છે! એક રીત બતાવી છે."],
  mClaim: ["You say it cannot be tiled. Press Check.", "तुम कहते हो नहीं ढकेगा। जाँचें दबाओ।", "તમે કહો છો ઢંકાશે નહીં. તપાસો દબાવો."],
  mCanB: ["That grid cannot be tiled. Change it.", "यह ग्रिड नहीं ढकेगा। इसे बदलो।", "આ ગ્રિડ ઢંકાશે નહીં. તેને બદલો."],
  mGrid: ["Grid is now {r} × {c}.", "ग्रिड अब {r} × {c} है।", "ગ્રિડ હવે {r} × {c} છે."],
  rPickN: ["Yes! {t} tiles cover {n} squares.", "सही! {t} टाइल {n} वर्ग ढकती हैं।", "સાચું! {t} ટાઇલ {n} ચોરસ ઢાંકે છે."],
  rTile: ["No gaps, no overlaps. {t} tiles!", "न खाली जगह, न टाइल पर टाइल। {t} टाइल!", "ન ખાલી જગ્યા, ન ટાઇલ પર ટાઇલ. {t} ટાઇલ!"],
  rTileH: ["Each row holds {k} horizontal tiles.", "हर पंक्ति में {k} आड़ी टाइल आती हैं।", "દરેક હરોળમાં {k} આડી ટાઇલ આવે છે."],
  rPickT: ["Yes! {n} squares ÷ 2 = {t} tiles.", "सही! {n} वर्ग ÷ 2 = {t} टाइल।", "સાચું! {n} ચોરસ ÷ 2 = {t} ટાઇલ."],
  rPickRow: ["Yes! {c} squares ÷ 2 = {k} tiles.", "सही! {c} वर्ग ÷ 2 = {k} टाइल।", "સાચું! {c} ચોરસ ÷ 2 = {k} ટાઇલ."],
  rTry: ["Right! It cannot be tiled.", "सही! यह नहीं ढक सकता।", "સાચું! આ ઢંકાતી નથી."],
  rPickSq: ["Yes! {r} × {c} = {n} squares.", "सही! {r} × {c} = {n} वर्ग।", "સાચું! {r} × {c} = {n} ચોરસ."],
  rPickWhy: ["Tiles cover 2 each. {n} is odd. Never!", "टाइल 2-2 ढकती हैं। {n} विषम है। कभी नहीं!", "ટાઇલ 2-2 ઢાંકે છે. {n} એકી છે. ક્યારેય નહીં!"],
  rPickLeft: ["Yes! {k} square is always left over.", "सही! {k} वर्ग हमेशा बच जाता है।", "સાચું! {k} ચોરસ હંમેશા બચે છે."],
  rPickPlan: ["Yes! Vertical tiles fill each column.", "सही! खड़ी टाइल हर स्तंभ भरती हैं।", "સાચું! ઊભી ટાઇલ દરેક સ્તંભ ભરે છે."],
  rBuild: ["It works! {k} vertical tiles per column.", "चल गया! हर स्तंभ में {k} खड़ी टाइल।", "ચાલ્યું! દરેક સ્તંભમાં {k} ઊભી ટાઇલ."],
  rBuild2: ["It works! {k} horizontal tiles per row.", "चल गया! हर पंक्ति में {k} आड़ी टाइल।", "ચાલ્યું! દરેક હરોળમાં {k} આડી ટાઇલ."],
  missPick: ["Not yet. A tile covers 2 squares.", "अभी नहीं। टाइल 2 वर्ग ढकती है।", "હજી નહીં. ટાઇલ 2 ચોરસ ઢાંકે છે."],
  missClaim: ["Not yet. Tile it, or press Impossible.", "अभी नहीं। ढको, या असंभव दबाओ।", "હજી નહીં. ઢાંકો, અથવા અશક્ય દબાવો."],
  missLeft: ["Some squares are still empty.", "कुछ वर्ग अभी खाली हैं।", "કેટલાક ચોરસ હજી ખાલી છે."],
  missDirH: ["Use only horizontal tiles here.", "यहाँ सिर्फ़ आड़ी टाइल लगाओ।", "અહીં ફક્ત આડી ટાઇલ મૂકો."],
  mRowsB: ["The number of rows must be even.", "पंक्तियों की संख्या सम होनी चाहिए।", "હરોળની સંખ્યા બેકી હોવી જોઈએ."],
  mDirB: ["Use vertical tiles in each column.", "हर स्तंभ में खड़ी टाइल लगाओ।", "દરેક સ્તંભમાં ઊભી ટાઇલ મૂકો."],
  mRows2: ["Use an odd number of rows.", "पंक्तियों की संख्या विषम रखो।", "હરોળની સંખ્યા એકી રાખો."],
  mCols2: ["Use an even number of columns.", "स्तंभों की संख्या सम रखो।", "સ્તંભની સંખ્યા બેકી રાખો."],
  mDir2: ["Use horizontal tiles in each row.", "हर पंक्ति में आड़ी टाइल लगाओ।", "દરેક હરોળમાં આડી ટાઇલ મૂકો."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansBuild: ["Here is a tiling that works.", "यह रहा एक काम करने वाला ढकना।", "આ રહી કામ કરતી એક રીત."],
  ansTry: ["It cannot be tiled: odd squares.", "यह नहीं ढकेगा: वर्ग विषम हैं।", "ઢંકાશે નહીં: ચોરસ એકી છે."],
  ansTile: ["Here is one way to tile it.", "यह रहा ढकने का एक तरीका।", "આ રહી ઢાંકવાની એક રીત."],
  hW1: ["How many squares does one tile cover?", "एक टाइल कितने वर्ग ढकती है?", "એક ટાઇલ કેટલા ચોરસ ઢાંકે છે?"],
  hW2: ["Count the squares. Odd or even?", "वर्ग गिनो। विषम या सम?", "ચોરસ ગણો. એકી કે બેકી?"],
  hW3: ["Even rows? Fill columns with vertical tiles.", "पंक्तियाँ सम? स्तंभ खड़ी टाइल से भरो।", "હરોળ બેકી? સ્તંભ ઊભી ટાઇલથી ભરો."],
  hW4: ["Odd count never works. An even side does.", "विषम संख्या कभी नहीं। सम भुजा हमेशा चलती है।", "એકી સંખ્યા કદી નહીં. બેકી બાજુ હંમેશા ચાલે."],
  w1: ["Each tile covers 2 squares.", "हर टाइल 2 वर्ग ढकती है।", "દરેક ટાઇલ 2 ચોરસ ઢાંકે છે."],
  wEven: ["{n} squares ÷ 2 = {t} tiles.", "{n} वर्ग ÷ 2 = {t} टाइल।", "{n} ચોરસ ÷ 2 = {t} ટાઇલ."],
  wOdd: ["{n} is odd, so it can never be tiled.", "{n} विषम है, इसलिए यह कभी नहीं ढकेगा।", "{n} એકી છે, તેથી તે ક્યારેય ઢંકાશે નહીં."],
  wPlan: ["Even rows: fill each column with vertical tiles.", "पंक्तियाँ सम हों: हर स्तंभ खड़ी टाइल से भरो।", "હરોળ બેકી હોય: દરેક સ્તંભ ઊભી ટાઇલથી ભરો."],
  wPlan2: ["Even columns: fill each row with horizontal tiles.", "स्तंभ सम हों: हर पंक्ति आड़ी टाइल से भरो।", "સ્તંભ બેકી હોય: દરેક હરોળ આડી ટાઇલથી ભરો."]
});

var RR = [
  { steps: ["pickN", "tile"], rows: 4, cols: 6 },
  { steps: ["tile", "pickT"], rows: 4, cols: 7 },
  { steps: ["tile", "pickRow"], rows: 3, cols: 4, dir: "h" },
  { steps: ["try", "pickSq", "pickWhy"], rows: 5, cols: 7 },
  { steps: ["decide", "pickLeft"], rows: 3, cols: 5 },
  { steps: ["pickPlan", "build", "build2"], rows: 4, cols: 5, steppers: true }
];
var DG = { gx: 0, gy: 0, s: 80, tv: [0, 0], th: [0, 0], imp: [0, 0] }, DG_MEMO = {};
function dgInfo(rows, cols, pref) {   /* the exact search: the most tiles that fit on the grid, and one tiling that reaches it (pref = "v" or "h" tried first) */
  var key = rows + "x" + cols + pref; if (DG_MEMO[key]) return DG_MEMO[key];
  var N = rows * cols, memo = {}, order = pref === "h" ? ["h", "v", "s"] : ["v", "h", "s"], tiles = [], i = 0, mask = 0, k;
  function f(i, mask) {   /* mask bit k = square i+k is already covered; bit `cols` is the square under i */
    if (i >= N) return 0; var mk = i * 256 + mask; if (memo[mk] != null) return memo[mk];
    var best;
    if (mask & 1) best = f(i + 1, mask >> 1);
    else {
      best = f(i + 1, mask >> 1);
      if (i % cols < cols - 1 && !(mask & 2)) best = Math.max(best, 1 + f(i + 1, (mask | 2) >> 1));
      if (i + cols < N) best = Math.max(best, 1 + f(i + 1, (mask | (1 << cols)) >> 1));
    }
    memo[mk] = best; return best;
  }
  var max = f(0, 0);
  while (i < N) {
    if (mask & 1) { mask >>= 1; i++; continue; }
    var cur = f(i, mask), rr = Math.floor(i / cols), cc = i % cols;
    for (k = 0; k < 3; k++) {
      var o = order[k];
      if (o === "h" && cc < cols - 1 && !(mask & 2) && 1 + f(i + 1, (mask | 2) >> 1) === cur) { tiles.push([rr, cc, "h"]); mask = (mask | 2) >> 1; break; }
      if (o === "v" && i + cols < N && 1 + f(i + 1, (mask | (1 << cols)) >> 1) === cur) { tiles.push([rr, cc, "v"]); mask = (mask | (1 << cols)) >> 1; break; }
      if (o === "s" && f(i + 1, mask >> 1) === cur) { mask >>= 1; break; }
    }
    i++;
  }
  return (DG_MEMO[key] = { max: max, N: N, left: N - 2 * max, tileable: N === 2 * max, tiles: tiles });
}
function dgPref(w) { return w.rows % 2 === 0 ? "v" : "h"; }
function dgOcc(w) {
  var occ = [], r, c; for (r = 0; r < w.rows; r++) { occ.push([]); for (c = 0; c < w.cols; c++) occ[r].push(-1); }
  w.tiles.forEach(function (t, i) { occ[t[0]][t[1]] = i; if (t[2] === "v") occ[t[0] + 1][t[1]] = i; else occ[t[0]][t[1] + 1] = i; });
  return occ;
}
function dgLeft(w) { return w.rows * w.cols - 2 * w.tiles.length; }
function dgCells(o, r, c) { return o === "v" ? [[r, c], [r + 1, c]] : [[r, c], [r, c + 1]]; }
function dgFits(w, o, r, c) {   /* 0 = fits, 1 = off the grid, 2 = overlaps a tile */
  var cells = dgCells(o, r, c), occ;
  if (cells.some(function (p) { return p[0] < 0 || p[1] < 0 || p[0] >= w.rows || p[1] >= w.cols; })) return 1;
  occ = dgOcc(w); return cells.some(function (p) { return occ[p[0]][p[1]] >= 0; }) ? 2 : 0;
}
function dgPlace(o, r, c) {
  var w = S.w, bad = dgFits(w, o, r, c); w.demoAt = 0;
  if (bad) { w.bad = { r: r, c: c, o: o, at: now() }; tween(700); softMiss(tr(bad === 1 ? "mOff" : "mOver")); return; }
  w.tiles.push([r, c, o]); w.lastIdx = w.tiles.length - 1; w.lastAt = now(); sfx.pop();
  var left = dgLeft(w); say(left === 0 ? tr("mAll") : tr("mPlaced", { n: left }), "good");
}
function dgCellAt(x, y) {
  var w = S.w, c = Math.floor((x - DG.gx) / DG.s), r = Math.floor((y - DG.gy) / DG.s);
  return r >= 0 && c >= 0 && r < w.rows && c < w.cols ? [r, c] : null;
}
function dgDrop(o, x, y) {   /* a dragged tile: its top-left corner snaps to the nearest square */
  var w = S.w, s = DG.s, tw = (o === "h" ? 2 : 1) * s, th = (o === "v" ? 2 : 1) * s;
  if (x < DG.gx - s || y < DG.gy - s || x > DG.gx + w.cols * s + s || y > DG.gy + w.rows * s + s) return;   /* let go away from the grid: nothing happens */
  dgPlace(o, Math.round((y - th / 2 - DG.gy) / s), Math.round((x - tw / 2 - DG.gx) / s));
}
function dgSetGrid(dr, dc) {
  var w = S.w; w.rows = clampN(w.rows + dr, 2, 5); w.cols = clampN(w.cols + dc, 2, 7);
  w.tiles = []; w.claim = false; w.demoAt = 0; w.proof = false; sfx.tick(); say(tr("mGrid", { r: w.rows, c: w.cols }));
}
function dgImpossible() {
  var w = S.w, id = stepId(), info = dgInfo(w.rows, w.cols, dgPref(w)), build = id === "build" || id === "build2";
  if (info.tileable) { w.demo = info.tiles; w.demoAt = now(); tween(4200); softMiss(tr("mCan")); return; }
  if (build) { softMiss(tr("mCanB")); return; }
  w.claim = true; sfx.tick(); say(tr("mClaim"), "info");
}
function dgTile(g, x, y, o, s, op) {   /* one 2 x 1 tile, top-left corner at (x, y): a pale rounded rectangle, a divider and a dot on each half */
  var tw = (o === "h" ? 2 : 1) * s, th = (o === "v" ? 2 : 1) * s, col = o === "v" ? C.accent : C.warm, tg = grp(g, { opacity: op == null ? null : op, "pointer-events": "none" });
  el("rect", { x: x + 4, y: y + 4, width: tw - 8, height: th - 8, rx: Math.max(6, s * 0.14), fill: o === "v" ? C.accentPale : C.warmPale, stroke: col, "stroke-width": 4 }, tg);
  if (o === "v") { gline(tg, [x + 14, y + s], [x + tw - 14, y + s], col, 3).setAttribute("opacity", 0.6); pointDot(tg, [x + tw / 2, y + s / 2], "", { r: Math.max(5, s * 0.08), fill: col }); pointDot(tg, [x + tw / 2, y + s * 1.5], "", { r: Math.max(5, s * 0.08), fill: col }); }
  else { gline(tg, [x + s, y + 14], [x + s, y + th - 14], col, 3).setAttribute("opacity", 0.6); pointDot(tg, [x + s / 2, y + th / 2], "", { r: Math.max(5, s * 0.08), fill: col }); pointDot(tg, [x + s * 1.5, y + th / 2], "", { r: Math.max(5, s * 0.08), fill: col }); }
  return tg;
}
function dgTray(g, name, o, x, y, w, h, on, enabled) {   /* a tray button: a tile you can tap to choose it, or drag from */
  var tg = grp(g, enabled ? { "data-drag": name } : { class: "off" }), ts = 38;
  el("rect", { x: x, y: y, width: w, height: h, rx: 26, fill: on ? C.accentPale : "#fff", stroke: on ? C.accent : C.hair, "stroke-width": on ? 5 : 3 }, tg);
  var tw = (o === "h" ? 2 : 1) * ts, th = (o === "v" ? 2 : 1) * ts; dgTile(tg, x + w / 2 - tw / 2, y + h / 2 - th / 2, o, ts);
  if (enabled) el("rect", { x: x, y: y, width: w, height: h, rx: 26, fill: "transparent" }, tg);
  return tg;
}
function dgRot(list, k) { return list.slice(k).concat(list.slice(0, k)); }
function dgIdx(r) { return ENG.rounds.indexOf(r); }
function dgNum(a) { return a.map(String); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { rows: r.rows, cols: r.cols, tiles: [], sel: r.dir === "h" ? "h" : "v", only: r.dir || (r.steppers ? "v" : null), claim: false, proof: false, demo: null, demoAt: 0, bad: null, lastIdx: -1, lastAt: 0, drag: null }; },
  onStep: function (r, id, w) {
    if (id === "build2") { w.rows = 3; w.cols = 4; w.tiles = []; w.only = "h"; w.sel = "h"; w.claim = false; w.demoAt = 0; }
    if (isPick(id) && w.claim) { w.tiles = dgInfo(w.rows, w.cols, dgPref(w)).tiles; w.proof = true; w.demoAt = 0; }
  },
  task: function (r, id, w) {
    var p = { r: w.rows, c: w.cols };
    if (id === "tile") return tr(r.dir === "h" ? "tTileH" : "tTile", p);
    if (id === "pickN") return tr("tPickN", p);
    if (id === "pickT") return tr("tPickT", p);
    if (id === "pickSq") return tr("tPickSq", p);
    if (id === "try") return tr("tTry", p);
    if (id === "decide") return tr("tDecide", p);
    return tr({ pickRow: "tPickRow", pickWhy: "tPickWhy", pickLeft: "tPickLeft", pickPlan: "tPickPlan", build: "tBuild", build2: "tBuild2" }[id], p);
  },
  say: function (r, id) { return id === "pickN" ? tr("sayN") : id === "tile" ? tr("sayTile") : id === "try" || id === "decide" ? tr("sayTry") : id === "build" || id === "build2" ? tr("sayBuild") : tr("sayPick"); },
  ready: function (r, id, w) {
    var info = dgInfo(w.rows, w.cols, dgPref(w));
    if (id === "try" || id === "decide") return info.tileable ? dgLeft(w) === 0 : !!w.claim;
    return dgLeft(w) === 0 && w.tiles.length > 0;
  },
  judge: function (r, id, w) {
    var info = dgInfo(w.rows, w.cols, dgPref(w)), left = dgLeft(w);
    if (id === "tile") { if (r.dir && w.tiles.some(function (t) { return t[2] !== r.dir; })) return { kind: "dirH" }; return left === 0 ? null : { kind: "left" }; }
    if (id === "try" || id === "decide") return info.tileable ? (left === 0 ? null : { kind: "claim" }) : (w.claim ? null : { kind: "claim" });
    if (id === "build") {
      if (w.rows % 2) return { kind: "rows" };
      if (w.tiles.some(function (t) { return t[2] !== "v"; })) return { kind: "dir" };
      return left === 0 ? null : { kind: "left" };
    }
    if (w.rows % 2 === 0) return { kind: "rows2" };
    if (w.cols % 2) return { kind: "cols2" };
    if (w.tiles.some(function (t) { return t[2] !== "h"; })) return { kind: "dir2" };
    return left === 0 ? null : { kind: "left" };
  },
  reveal: function (r, id, w) {
    if (id === "tile") w.tiles = dgInfo(w.rows, w.cols, r.dir || dgPref(w)).tiles;
    if (id === "try" || id === "decide") { w.claim = true; w.tiles = dgInfo(w.rows, w.cols, dgPref(w)).tiles; w.proof = true; }
    if (id === "build") { w.rows = 4; w.cols = 5; w.tiles = dgInfo(4, 5, "v").tiles; }
    if (id === "build2") { w.rows = 3; w.cols = 4; w.tiles = dgInfo(3, 4, "h").tiles; }
    w.demoAt = 0;
  },
  pick: function (r, id) {
    var w = S.w, n = w.rows * w.cols, info = dgInfo(w.rows, w.cols, "v"), t = info.max, k = dgIdx(r) % 3, o, a;
    if (id === "pickN" || id === "pickT") { o = dgNum([t - 2, t, 2 * t]); a = String(t); }
    else if (id === "pickRow") { var q = w.cols / 2; o = dgNum([q - 1, q, q + 1]); a = String(q); }
    else if (id === "pickSq") { o = dgNum([w.rows + w.cols, n, Math.floor(n / 2)]); a = String(n); }
    else if (id === "pickLeft") { o = dgNum([info.left - 1, info.left, info.left + 2]); a = String(info.left); }
    else if (id === "pickWhy") { k = (k + 1) % 3; o = [tr("oOdd", { n: n }), tr("oEven", { n: n }), tr("oFew")]; a = o[0]; }
    else { o = [tr("oColV"), tr("oRowH"), tr("oNone")]; a = o[0]; }
    return { opts: dgRot(o, k), ans: a };
  },
  truth: function () { var w = S.w, info = dgInfo(w.rows, w.cols, "v"); return info.tileable ? String(info.max) : tr("impW"); },
  msg: function (r, id, kind, j) {
    var w = S.w, n = w.rows * w.cols, info = dgInfo(w.rows, w.cols, "v"), p = { r: w.rows, c: w.cols, n: n, t: info.max, k: w.rows % 2 ? w.cols / 2 : w.rows / 2 };
    if (kind === "ans") return id === "tile" ? tr("ansTile") : id === "try" || id === "decide" ? tr("ansTry") : id === "build" || id === "build2" ? tr("ansBuild") : tr("ansPick");
    if (kind === "miss") {
      var jk = j && j.kind;
      if (id === "build" || id === "build2") return tr({ rows: "mRowsB", dir: "mDirB", rows2: "mRows2", cols2: "mCols2", dir2: "mDir2", left: "missLeft" }[jk] || "missLeft");
      if (id === "tile") return tr(jk === "dirH" ? "missDirH" : "missLeft");
      if (id === "try" || id === "decide") return tr("missClaim");
      return tr("missPick");
    }
    if (id === "tile") return r.dir ? tr("rTileH", { k: w.cols / 2 }) : tr("rTile", p);
    if (id === "try" || id === "decide") return tr("rTry");
    if (id === "build") return tr("rBuild", { k: w.rows / 2 });
    if (id === "build2") return tr("rBuild2", { k: w.cols / 2 });
    if (id === "pickRow") return tr("rPickRow", { c: w.cols, k: w.cols / 2 });
    if (id === "pickLeft") return tr("rPickLeft", { k: info.left });
    return tr({ pickN: "rPickN", pickT: "rPickT", pickSq: "rPickSq", pickWhy: "rPickWhy", pickPlan: "rPickPlan" }[id], p);
  },
  hints: function (r, id) {
    if (id === "pickWhy" || id === "pickLeft") return [tr("hW1"), tr("hW2"), tr("hW4")];
    if (id === "pickPlan") return [tr("hW2"), tr("hW3"), tr("hW4")];
    if (isPick(id)) return [tr("hW1"), tr("hW2")];
    return [tr("hW1"), tr("hW2"), tr("hW3"), tr("hW4")];
  },
  working: function (r) {
    var w = S.w, n = w.rows * w.cols, info = dgInfo(w.rows, w.cols, "v");
    if (r.steppers) return [tr("w1"), tr("wPlan"), tr("wPlan2")];
    return [tr("w1"), info.tileable ? tr("wEven", { n: n, t: info.max }) : tr("wOdd", { n: n })];
  },
  snap: function (r, w, id) {
    var o = { rows: w.rows, cols: w.cols, tiles: w.tiles.length, squaresLeft: dgLeft(w), claimImpossible: !!w.claim, challengeIndex: S.i + 1, reason: "" };
    if (id === "pickWhy" && typeof S.chosen === "number") o.reason = ENG.pick(r, id).opts[S.chosen] || "";
    return o;
  },
  solve: function (r, id, w) {
    if (id === "tile") w.tiles = dgInfo(w.rows, w.cols, r.dir || dgPref(w)).tiles;
    if (id === "try" || id === "decide") w.claim = true;
    if (id === "build") { w.rows = 4; w.cols = 5; w.tiles = dgInfo(4, 5, "v").tiles; }
    if (id === "build2") { w.rows = 3; w.cols = 4; w.tiles = dgInfo(3, 4, "h").tiles; }
  },
  wrong: function (r, id, w) {   /* a full, valid tiling that breaks this step's rule */
    if (id === "build") { w.rows = 3; w.cols = 4; w.tiles = dgInfo(3, 4, "h").tiles; }
    if (id === "build2") { w.rows = 4; w.cols = 4; w.tiles = dgInfo(4, 4, "v").tiles; }
  },
  introArt: function (g, x, y, w, h) {
    var s = 84, gx = x + w / 2 - 2 * s, gy = y + h / 2 - 1.5 * s, i, j;
    for (i = 0; i < 3; i++) for (j = 0; j < 4; j++) el("rect", { x: gx + j * s, y: gy + i * s, width: s, height: s, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    dgTile(g, gx, gy, "h", s); dgTile(g, gx + 2 * s, gy, "v", s); dgTile(g, gx + 3 * s, gy, "v", s);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(); if (isPick(id)) return;
    if (kind === "down") { if (name === "tv" || name === "th") { w.sel = name === "tv" ? "v" : "h"; w.drag = { o: w.sel, x: x, y: y, m: false }; sfx.tick(); } }
    else if (kind === "move") { if (w.drag) { w.drag.x = x; w.drag.y = y; w.drag.m = !!moved; } }
    else if (w.drag) { var d = w.drag; w.drag = null; if (kind === "up" && moved) dgDrop(d.o, x, y); }
    else if (kind === "up" && !moved && name === "") { var c = dgCellAt(x, y); if (c) dgPlace(w.sel, c[0], c[1]); }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), stp = !pk && !!r.steppers, i, j;
    var px = bw - 40 - 330, px2 = px - 30 - 330, ax0 = 44, ax1 = pk ? bw - 44 - 320 : stp ? px2 - 30 : px - 30, ay0 = 44, ay1 = bh - 34;
    var s = Math.floor(Math.min(96, (ax1 - ax0) / w.cols, (ay1 - ay0) / w.rows)), gx = ax0 + ((ax1 - ax0) - w.cols * s) / 2, gy = ay0 + ((ay1 - ay0) - w.rows * s) / 2;
    DG.gx = gx; DG.gy = gy; DG.s = s;
    var occ = dgOcc(w), left = dgLeft(w), demo = w.demoAt && now() - w.demoAt < 4000 && w.demo;
    el("rect", { x: gx - 6, y: gy - 6, width: w.cols * s + 12, height: w.rows * s + 12, rx: 10, fill: "#fff", stroke: C.accentLight, "stroke-width": 4 }, g);
    for (i = 0; i < w.rows; i++) for (j = 0; j < w.cols; j++) {
      var lone = w.proof && occ[i][j] < 0;
      el("rect", { x: gx + j * s, y: gy + i * s, width: s, height: s, fill: lone ? "#FBE3DE" : "#fff", stroke: lone ? C.coral : C.hair, "stroke-width": lone ? 4 : 3, "stroke-dasharray": lone ? "10 8" : null }, g);
    }
    w.tiles.forEach(function (t, k) {
      var tg = dgTile(g, gx + t[1] * s, gy + t[0] * s, t[2], s), an = k === w.lastIdx ? anim(w.lastAt, 350) : null;
      if (an) { tg.setAttribute("class", "np-lay"); tg.setAttribute("style", an); }
    });
    if (demo) w.demo.forEach(function (t) { dgTile(g, gx + t[1] * s, gy + t[0] * s, t[2], s, 1); });
    if (w.bad && now() - w.bad.at < 600) {   /* a refused tile shakes where it was put */
      var b = w.bad, bx = gx + b.c * s, by = gy + b.r * s, bt = grp(g, { class: "np-shake", style: anim(w.bad.at, 500), "pointer-events": "none" });
      el("rect", { x: bx + 4, y: by + 4, width: (b.o === "h" ? 2 : 1) * s - 8, height: (b.o === "v" ? 2 : 1) * s - 8, rx: 10, fill: "#FBE3DE", "fill-opacity": 0.85, stroke: C.coral, "stroke-width": 5, "stroke-dasharray": "10 8" }, bt);
    }
    if (w.drag && w.drag.m) {   /* the tile being dragged, and where it would land */
      var dd = w.drag, tw = (dd.o === "h" ? 2 : 1) * s, th = (dd.o === "v" ? 2 : 1) * s, ar = Math.round((dd.y - th / 2 - gy) / s), ac = Math.round((dd.x - tw / 2 - gx) / s), ok = dgFits(w, dd.o, ar, ac) === 0;
      el("rect", { x: gx + ac * s + 4, y: gy + ar * s + 4, width: tw - 8, height: th - 8, rx: 10, fill: "none", stroke: ok ? C.good : C.coral, "stroke-width": 6, "stroke-dasharray": "10 8", "pointer-events": "none" }, g);
      dgTile(g, dd.x - tw / 2, dd.y - th / 2, dd.o, s, 0.8);
    }
    /* the readouts */
    var tx = pk ? ax1 + 30 : px, tyy = pk ? 70 : 56, mw = pk ? bw - 44 - tx : 330;
    if (pk) txt(g, tr("gridW", { r: w.rows, c: w.cols }), tx, tyy, { size: "micro", fill: C.ink, maxw: mw, sizes: ["micro"] });
    txt(g, tr("leftW", { n: left }), tx, pk ? tyy + 44 : tyy, { size: "micro", fill: left === 0 ? C.goodDark : C.ink, maxw: mw, sizes: ["micro"] });
    txt(g, tr("tilesW", { n: w.tiles.length }), tx, pk ? tyy + 88 : tyy + 38, { size: "micro", fill: C.inkSoft, weight: REG, maxw: mw, sizes: ["micro"] });
    if (pk) return;
    /* the control panel */
    var gap = Math.min(12, (bh - 34 - 102 - 312) / 2), y1 = 102, y2 = y1 + 104 + gap, y3 = y2 + 104 + gap, off = S.closed;
    bbtn(g, "undo", "Undo", px, y2, 160, 104, tr("undo"), function () { w.tiles.pop(); w.demoAt = 0; sfx.tick(); }, { kind: "ghost", size: "label", disabled: off || !w.tiles.length });
    bbtn(g, "reset", "Reset", px + 170, y2, 160, 104, tr("reset"), function () { w.tiles = []; w.claim = false; w.proof = false; w.demoAt = 0; sfx.tick(); }, { kind: "ghost", size: "label", disabled: off || (!w.tiles.length && !w.claim) });
    bbtn(g, "imp", "Impossible", px, y3, 330, 104, tr("impW"), dgImpossible, { kind: w.claim ? "selected" : "warm", size: "prompt", disabled: off || (w.claim && id !== "build" && id !== "build2") });
    if (stp) {
      txt(g, tr("rowsW"), px2, 56, { size: "micro", fill: C.inkSoft, weight: REG, maxw: 330, sizes: ["micro"] });
      stepper(g, "rows", px2, 72, 330, 104, String(w.rows), function () { dgSetGrid(-1, 0); }, function () { dgSetGrid(1, 0); }, { off: off, minusOff: w.rows <= 2, plusOff: w.rows >= 5 });
      txt(g, tr("colsW"), px2, 232, { size: "micro", fill: C.inkSoft, weight: REG, maxw: 330, sizes: ["micro"] });
      stepper(g, "cols", px2, 248, 330, 104, String(w.cols), function () { dgSetGrid(0, -1); }, function () { dgSetGrid(0, 1); }, { off: off, minusOff: w.cols <= 2, plusOff: w.cols >= 7 });
    }
    var vOk = !off && (!w.only || w.only === "v"), hOk = !off && (!w.only || w.only === "h");
    DG.tv = [px + 80, y1 + 52]; DG.th = [px + 250, y1 + 52]; DG.imp = [px + 165, y3 + 52]; DG.undo = [px + 80, y2 + 52];
    dgTray(g, "tv", "v", px, y1, 160, 104, w.sel === "v", vOk);   /* the tray tiles are the drag handles: drawn LAST so nothing sits on top of them */
    dgTray(g, "th", "h", px + 170, y1, 160, 104, w.sel === "h", hOk);
  },
  geo: function () { var w = S.w; return { gx: DG.gx, gy: DG.gy, s: DG.s, rows: w.rows, cols: w.cols, tiles: w.tiles.length, tv: DG.tv, th: DG.th, imp: DG.imp, claim: w.claim, sel: w.sel }; },
  pillKeys: { sayN: 0, sayTile: 0, sayTry: 0, sayBuild: 0, sayPick: 0, mPlaced: { n: 34 }, mAll: 0, mOff: 0, mOver: 0, mCan: 0, mClaim: 0, mCanB: 0, mGrid: { r: 5, c: 7 },
    rPickN: { t: 12, n: 24 }, rTile: { t: 14 }, rTileH: { k: 2 }, rPickT: { n: 28, t: 14 }, rPickRow: { c: 4, k: 2 }, rTry: 0, rPickSq: { r: 5, c: 7, n: 35 }, rPickWhy: { n: 35 }, rPickLeft: { k: 1 },
    rPickPlan: 0, rBuild: { k: 2 }, rBuild2: { k: 2 }, missPick: 0, missClaim: 0, missLeft: 0, missDirH: 0, mRowsB: 0, mDirB: 0, mRows2: 0, mCols2: 0, mDir2: 0,
    ansPick: 0, ansBuild: 0, ansTry: 0, ansTile: 0, hW1: 0, hW2: 0, hW3: 0, hW4: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "domino_grid" });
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
