// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch14_viral_newtools/class7_ch14_angle_halver.html ("Angle Halver", M2.S11.T11.C48.2D1; the HTML's own id was class7_ch14_angle_halver).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S11.T11.C48.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Angle Halver board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Angle Halver"></svg>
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
/* Angle Halver · M2.S11.T11.C48.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 14 Constructions and Tilings.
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
var TOOL_ID = "M2.S11.T11.C48.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Angle Halver
// KEY: angle_halver
// PICS: hero_halver

/* NCERT Ganita Prakash Grade 7 ch 14, "Constructions and Tilings" (slot M2.S11.T11.C48.2D1): bisecting an angle with a compass and an unmarked ruler.
   Learning object: three construction steps (arc from the vertex O cutting the arms at A and B; equal arcs from A and B crossing at C; join O to C).
   The child taps the compass centre, sets the radius, and the tool draws the true arc. The two halves are COMPUTED from the geometry, so unequal radii
   from A and B give a wrong C and red, unequal halves. Rounds follow the six plan cards; the size slider became one angle per round; the petal canvas
   is the last round.  Tolerances: a centre tap is accepted within 1 cm (60 board units at least) of O, A or B; radii move in 0.5 cm steps;
   two halves count as equal within 0.5 degrees. */
Object.assign(STR, {
  title: ["Angle Halver", "कोण समद्विभाजक", "ખૂણા દ્વિભાજક"],
  blurb: ["Draw arcs. Split an angle into equal halves.", "चाप खींचो। कोण के बराबर भाग करो।", "ચાપ દોરો. ખૂણાના સરખા ભાગ કરો."],
  finishTitle: ["Angles split into equal halves", "कोण के बराबर भाग किए", "ખૂણાના સરખા ભાગ કર્યા"],
  tBuild: ["Bisect the {t}° angle with a compass and ruler.", "{t}° के कोण को परकार और पटरी से समद्विभाजित करो।", "{t}° ના ખૂણાને પરકાર અને પટ્ટીથી દ્વિભાજિત કરો."],
  tTwice1: ["Make {f}°: first bisect the {t}° angle.", "{f}° बनाओ: पहले {t}° के कोण को समद्विभाजित करो।", "{f}° બનાવો: પહેલા {t}° ના ખૂણાને દ્વિભાજિત કરો."],
  tBuild2: ["Halve the {t}° angle again.", "{t}° के कोण को फिर आधा करो।", "{t}° ના ખૂણાને ફરી અડધો કરો."],
  tPet1: ["The lines meet at 90°. Bisect this right angle.", "रेखाएँ 90° पर मिलती हैं। इस समकोण को समद्विभाजित करो।", "રેખાઓ 90° પર મળે છે. આ કાટખૂણાને દ્વિભાજિત કરો."],
  tPet2: ["Now bisect the next right angle.", "अब अगले समकोण को समद्विभाजित करो।", "હવે પછીના કાટખૂણાને દ્વિભાજિત કરો."],
  pHalf: ["Each half is how many degrees?", "हर भाग कितने अंश का है?", "દરેક ભાગ કેટલા અંશનો છે?"],
  pWhy: ["Why are the two halves equal?", "दोनों भाग बराबर क्यों हैं?", "બંને ભાગ સરખા કેમ છે?"],
  pTwice: ["Halving {a}° twice gives which angle?", "{a}° को दो बार आधा करने पर कौन-सा कोण मिलता है?", "{a}° ને બે વાર અડધો કરતાં કયો ખૂણો મળે?"],
  pCan: ["Can halving 90° and 60° make {x}°?", "90° और 60° को आधा करके {x}° बन सकता है?", "90° અને 60° ને અડધા કરીને {x}° બની શકે?"],
  pNear: ["Which listed angle is nearest to {x}°?", "सूची में {x}° के सबसे पास कौन-सा कोण है?", "યાદીમાં {x}° ની સૌથી નજીકનો ખૂણો કયો?"],
  pFull: ["How many {a}° angles fill a full turn?", "{a}° के कितने कोण पूरा चक्कर भरते हैं?", "{a}° ના કેટલા ખૂણા પૂરું ચક્કર ભરે?"],
  oSSS: ["SSS: sides match", "SSS: भुजाएँ बराबर", "SSS: બાજુ સરખી"], oOne: ["Only one side", "सिर्फ़ एक भुजा", "ફક્ત એક બાજુ"], oLooks: ["Only looks equal", "सिर्फ़ दिखने में", "ફક્ત દેખાવમાં"],
  oYes: ["Yes, it can", "हाँ, बन सकता है", "હા, બની શકે"], oNo: ["No, it cannot", "नहीं बन सकता", "ના, ન બની શકે"],
  sList1: ["Arc from O", "O से चाप", "O થી ચાપ"], sList2: ["Arcs from A and B", "A और B से चाप", "A અને B થી ચાપ"], sList3: ["Join O to C", "O को C से जोड़ो", "O ને C સાથે જોડો"],
  drawArc: ["Draw arc", "चाप खींचो", "ચાપ દોરો"], joinW: ["Join", "जोड़ो", "જોડો"],
  angleW: ["Angle: {t}°", "कोण: {t}°", "ખૂણો: {t}°"], halvesW: ["Halves: {a}° and {b}°", "भाग: {a}° और {b}°", "ભાગ: {a}° અને {b}°"], halvesBlank: ["Halves: – and –", "भाग: – और –", "ભાગ: – અને –"],
  sO1: ["Tap the vertex O to place the compass.", "परकार रखने के लिए शीर्ष O दबाओ।", "પરકાર મૂકવા શિરોબિંદુ O ટેપ કરો."],
  sO2: ["Set a radius, then draw the arc.", "त्रिज्या चुनो, फिर चाप खींचो।", "ત્રિજ્યા પસંદ કરો, પછી ચાપ દોરો."],
  sAB: ["Tap A, then draw an arc from it.", "A दबाओ, फिर उससे चाप खींचो।", "A ટેપ કરો, પછી તેનાથી ચાપ દોરો."],
  sCentre: ["Compass on {c}. Set radius, draw arc.", "परकार {c} पर है। त्रिज्या चुनो, चाप खींचो।", "પરકાર {c} પર છે. ત્રિજ્યા પસંદ કરો, ચાપ દોરો."],
  mArcO: ["Arc cuts the arms at A and B. Tap A.", "चाप भुजाओं को A, B पर काटता है। A दबाओ।", "ચાપ ભુજાઓને A, B પર છેદે છે. A ટેપ કરો."],
  mArc: ["Arc from {c} drawn. Now tap {d}.", "{c} से चाप बना। अब {d} दबाओ।", "{c} થી ચાપ બન્યો. હવે {d} ટેપ કરો."],
  mCross: ["Arcs cross at C. Join O to C.", "चाप C पर मिलते हैं। O को C से जोड़ो।", "ચાપ C પર મળે છે. O ને C સાથે જોડો."],
  mNoCross: ["The arcs do not meet. Use a bigger radius.", "चाप नहीं मिलते। बड़ी त्रिज्या लो।", "ચાપ મળતા નથી. મોટી ત્રિજ્યા લો."],
  mOff: ["Crossing is off the paper. Undo it.", "कटान बिंदु कागज़ से बाहर है। वापस करो।", "છેદબિંદુ કાગળ બહાર છે. પાછું કરો."],
  mTapO: ["Tap the vertex O.", "शीर्ष O दबाओ।", "શિરોબિંદુ O ટેપ કરો."],
  mTapAB: ["Tap A or B, within 1 cm.", "A या B के 1 सेमी के भीतर दबाओ।", "A કે B ની 1 સેમી અંદર ટેપ કરો."],
  mJoinOK: ["Halves {a}° and {b}°. Press Check.", "भाग {a}° और {b}° हैं। जाँचें दबाओ।", "ભાગ {a}° અને {b}° છે. તપાસો દબાવો."],
  mUneq: ["Halves {a}° and {b}° differ. Check radii.", "भाग {a}° और {b}° अलग हैं। त्रिज्याएँ देखो।", "ભાગ {a}° અને {b}° અલગ છે. ત્રિજ્યા જુઓ."],
  mNone: ["Draw the arcs and join O to C first.", "पहले चाप खींचो और O को C से जोड़ो।", "પહેલા ચાપ દોરો અને O ને C સાથે જોડો."],
  rBuild: ["Bisector done! Both halves are {h}°.", "समद्विभाजक बन गया! दोनों भाग {h}° हैं।", "દ્વિભાજક બન્યો! બંને ભાગ {h}° છે."],
  ansBuild: ["The bisector gives two halves of {h}°.", "समद्विभाजक से दो भाग {h}° के बनते हैं।", "દ્વિભાજકથી બે ભાગ {h}° ના બને છે."],
  rHalf: ["Yes! Each half is {h}°.", "हाँ! हर भाग {h}° का है।", "હા! દરેક ભાગ {h}° નો છે."],
  rWhy: ["Yes! Three pairs of sides match: SSS.", "हाँ! भुजाओं के तीनों जोड़े बराबर: SSS।", "હા! બાજુની ત્રણે જોડ સરખી: SSS."],
  rTwice: ["Yes! Halving twice gives {x}°.", "हाँ! दो बार आधा करने पर {x}° मिला।", "હા! બે વાર અડધું કરતાં {x}° મળ્યો."],
  rCan: ["No. {x}° is not on the list.", "नहीं। {x}° सूची में नहीं है।", "ના. {x}° યાદીમાં નથી."],
  rNear: ["Yes! {x}° is nearest on the list.", "हाँ! सूची में {x}° सबसे पास है।", "હા! યાદીમાં {x}° સૌથી નજીક છે."],
  rTurn: ["Yes! {n} angles of {a}° fill 360°.", "हाँ! {a}° के {n} कोण 360° भरते हैं।", "હા! {a}° ના {n} ખૂણા 360° ભરે છે."],
  missPick: ["Look at your drawing again.", "अपनी आकृति फिर देखो।", "તમારી આકૃતિ ફરી જુઓ."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  sayPick: ["Look at the drawing. Pick an answer.", "आकृति देखो। उत्तर चुनो।", "આકૃતિ જુઓ. જવાબ પસંદ કરો."],
  hO1: ["Where does the first arc start?", "पहला चाप कहाँ से शुरू होता है?", "પહેલો ચાપ ક્યાંથી શરૂ થાય?"],
  hO2: ["Put the needle on the vertex O.", "सुई शीर्ष O पर रखो।", "સોય શિરોબિંદુ O પર મૂકો."],
  hO3: ["The arc must cut both arms, at A and B.", "चाप दोनों भुजाओं को A, B पर काटे।", "ચાપ બંને ભુજાને A, B પર છેદે."],
  hA1: ["Which two points start the second arcs?", "दूसरे चाप किन दो बिंदुओं से बनते हैं?", "બીજા ચાપ કયા બે બિંદુથી બને?"],
  hA2: ["Use one radius from both arm points.", "दोनों बिंदुओं से एक ही त्रिज्या लो।", "બંને બિંદુથી એક જ ત્રિજ્યા લો."],
  hA3: ["For {t}°, the line makes {h}° with each arm.", "{t}° में रेखा हर भुजा से {h}° बनाती है।", "{t}° માં રેખા દરેક ભુજા સાથે {h}° બનાવે."],
  hU1: ["Compare the two halves.", "दोनों भागों की तुलना करो।", "બંને ભાગની સરખામણી કરો."],
  hU2: ["Were the radii from A and B equal?", "क्या A और B की त्रिज्याएँ बराबर थीं?", "શું A અને B ની ત્રિજ્યા સરખી હતી?"],
  hU3: ["Undo the arcs and use one radius.", "चाप वापस करो और एक त्रिज्या लो।", "ચાપ પાછા કરો અને એક ત્રિજ્યા લો."],
  hP1: ["Look at the drawing you made.", "अपनी बनाई आकृति देखो।", "તમે બનાવેલી આકૃતિ જુઓ."],
  hP2: ["Compare the two halves.", "दोनों भागों की तुलना करो।", "બંને ભાગની સરખામણી કરો."],
  hP3: ["Half of {t}° is {h}°.", "{t}° का आधा {h}° है।", "{t}° નો અડધો {h}° છે."],
  hW1: ["Look at triangles OAC and OBC.", "त्रिभुज OAC और OBC देखो।", "ત્રિકોણ OAC અને OBC જુઓ."],
  hW2: ["Compare their sides one by one.", "उनकी भुजाओं की एक-एक करके तुलना करो।", "તેમની બાજુઓની એક-એક સરખામણી કરો."],
  hW3: ["OA = OB, AC = BC, OC is common.", "OA = OB, AC = BC, OC उभयनिष्ठ है।", "OA = OB, AC = BC, OC સામાન્ય છે."],
  hT1: ["Halve the first half again.", "पहले आधे को फिर आधा करो।", "પહેલા અડધાને ફરી અડધો કરો."],
  hT2: ["What is half of {a}°?", "{a}° का आधा कितना है?", "{a}° નો અડધો કેટલો?"],
  hT3: ["{t}° → {a}° → {x}°", "{t}° → {a}° → {x}°", "{t}° → {a}° → {x}°"],
  hR1: ["Look at the list of angles.", "कोणों की सूची देखो।", "ખૂણાઓની યાદી જુઓ."],
  hR2: ["Is {x}° on the list?", "क्या {x}° सूची में है?", "શું {x}° યાદીમાં છે?"],
  hR3: ["Halving reaches only some angles.", "आधा करने से कुछ ही कोण मिलते हैं।", "અડધું કરવાથી અમુક જ ખૂણા મળે."],
  hN1: ["Compare each angle with {x}°.", "हर कोण की {x}° से तुलना करो।", "દરેક ખૂણાની {x}° સાથે સરખામણી કરો."],
  hN2: ["Find the smallest difference.", "सबसे कम अंतर ढूँढो।", "સૌથી ઓછો તફાવત શોધો."],
  hN3: ["{n}° is only {d}° away.", "{n}° सिर्फ़ {d}° दूर है।", "{n}° ફક્ત {d}° દૂર છે."],
  hF1: ["How many degrees in a full turn?", "पूरे चक्कर में कितने अंश हैं?", "પૂરા ચક્કરમાં કેટલા અંશ છે?"],
  hF2: ["Divide 360° by {a}°.", "360° को {a}° से भाग दो।", "360° ને {a}° વડે ભાગો."],
  hF3: ["360 ÷ {a} = {n}", "360 ÷ {a} = {n}", "360 ÷ {a} = {n}"],
  wk1: ["The arc from O makes OA equal to OB.", "O से बने चाप से OA = OB होता है।", "O થી બનેલા ચાપથી OA = OB થાય છે."],
  wk2: ["Equal arcs from A and B make AC equal to BC.", "A और B से बराबर चाप लेने पर AC = BC होता है।", "A અને B થી સરખા ચાપ લેતાં AC = BC થાય છે."],
  wk3: ["OC is shared, so triangles OAC and OBC have three equal sides: SSS.", "OC उभयनिष्ठ है, इसलिए त्रिभुज OAC और OBC की तीनों भुजाएँ बराबर हैं: SSS।", "OC સામાન્ય છે, તેથી ત્રિકોણ OAC અને OBC ની ત્રણે બાજુ સરખી છે: SSS."],
  wk4: ["So the line OC splits the angle into equal halves.", "इसलिए रेखा OC कोण को बराबर भागों में बाँटती है।", "તેથી રેખા OC ખૂણાને સરખા ભાગમાં વહેંચે છે."],
  wkR1: ["Halving 90° and 60° again and again gives only some angles: 45°, 22.5°, 30°, 15° and 67.5°.", "90° और 60° को बार-बार आधा करने से कुछ ही कोण मिलते हैं: 45°, 22.5°, 30°, 15° और 67.5°।", "90° અને 60° ને વારંવાર અડધા કરતાં અમુક જ ખૂણા મળે છે: 45°, 22.5°, 30°, 15° અને 67.5°."],
  wkR2: ["{x}° is not one of them.", "{x}° उनमें नहीं है।", "{x}° તેમાં નથી."],
  wkP1: ["Eight equal angles share the full turn of 360°.", "आठ बराबर कोण 360° के पूरे चक्कर को बाँटते हैं।", "આઠ સરખા ખૂણા 360° ના પૂરા ચક્કરને વહેંચે છે."],
  wkP2: ["360° ÷ 8 = 45° each.", "360° ÷ 8 = हर कोण 45°।", "360° ÷ 8 = દરેક ખૂણો 45°."]
});

var RR = [
  { steps: ["build", "pick"], q: "half", th: 90, rmax: 5, r0: 2.5 },
  { steps: ["build", "pick"], q: "why", th: 120, rmax: 5, r0: 2.5 },
  { steps: ["build", "pick"], q: "half", th: 70, flip: true, rmax: 5, r0: 2.5 },
  { steps: ["build", "build2", "pick"], q: "twice", th: 90, rmax: 5, r0: 2.5 },
  { steps: ["pick", "pick2"], q: "reach", target: 65.5 },
  { steps: ["build", "build2", "pick"], q: "turn", th: 90, petal: true, rmax: 3, r0: 2 }
];
var LAY = { sx: 44, sy: 44, sw: 900, sh: 420, O: [264, 374], k: 50, L: 6, tol: 60, px: 1052 };
var LIST_REACH = [90, 60, 45, 30, 22.5, 15, 67.5];
function dg(x) { return fmt(x, 2) + "°"; }
function canMake(x) { var n, v; for (n = 0; n <= 8; n++) { v = x / 30 * Math.pow(2, n); if (v > 0.5 && Math.abs(v - Math.round(v)) < 1e-6) return true; } return false; }
function nearestListed(x) { return LIST_REACH.slice().sort(function (a, b) { return Math.abs(a - x) - Math.abs(b - x); }); }
function bcfg(r, id) {   /* the angle each build step bisects: arm 1 at a1, arm 2 at a1 - th (degrees, clockwise positive on screen) */
  if (r.petal) return { a1: id === "build2" ? -90 : 0, th: 90 };
  return { a1: 0, th: id === "build2" ? r.th / 2 : r.th };
}
function layout(r, bw, bh, panel) {
  var px = bw - 40 - 380, sx = 44, sy = 44, sw = (panel ? px - 30 : bw - 40) - sx, sh = bh - sy - 28, L = r.petal ? 4 : 6, k, O;
  if (r.petal) { k = (sh / 2 - 36) / 4.2; O = [sx + sw / 2, sy + sh / 2]; }
  else { k = (sh - 126) / L; O = [sx + 220, sy + sh - 90]; }
  LAY = { sx: sx, sy: sy, sw: sw, sh: sh, O: O, k: k, L: L, tol: Math.max(60, k), px: px }; return LAY;
}
function geom(w) {   /* everything the board shows, computed from the state: A, B, the crossing C and the two halves */
  var g = { O: LAY.O }, k = LAY.k, a2 = w.a1 - w.th, xs, far;
  if (w.arcO != null) { g.A = polar(g.O, w.arcO * k, w.a1); g.B = polar(g.O, w.arcO * k, a2); }
  if (g.A && w.rA != null && w.rB != null) {
    xs = circleCircle(g.A, w.rA * k, g.B, w.rB * k);
    if (!xs.length) g.nocross = true;
    else {
      far = dist(g.O, xs[0]) >= dist(g.O, xs[1]) ? xs[0] : xs[1];   /* the other crossing lies on the O side of AB */
      g.C = far; g.off = far[0] < LAY.sx + 10 || far[0] > LAY.sx + LAY.sw - 10 || far[1] < LAY.sy + 10 || far[1] > LAY.sy + LAY.sh - 10;
      if (!g.off) {
        g.dirC = w.a1 + angDiff(angOf(g.O, far), w.a1);
        g.h1 = Math.abs(g.dirC - w.a1); g.h2 = Math.abs(a2 - g.dirC);
      }
    }
  }
  return g;
}
function okC(g) { return !!(g.C && !g.off); }
function eqHalves(g) { return okC(g) && Math.abs(g.h1 - g.h2) < 0.5; }
function stageOf(w) { var g = geom(w); return w.arcO == null ? 0 : !okC(g) ? 1 : !w.joined ? 2 : 3; }
function nextSay(w) {
  var st = stageOf(w), g = geom(w);
  if (st === 0) return w.c === "O" ? tr("sO2") : tr("sO1");
  if (st === 1) {
    if (w.c) return tr("sCentre", { c: w.c });
    if (w.rA == null && w.rB == null) return tr("sAB");
    if (w.rA == null || w.rB == null) return tr("mArc", { c: w.rA == null ? "B" : "A", d: w.rA == null ? "A" : "B" });
    return g.off ? tr("mOff") : tr("mNoCross");
  }
  if (st === 2) return tr("mCross");
  return eqHalves(g) ? tr("mJoinOK", { a: fmt(g.h1, 1), b: fmt(g.h2, 1) }) : tr("mUneq", { a: fmt(g.h1, 1), b: fmt(g.h2, 1) });
}
function newBuild(w, c) { w.a1 = c.a1; w.th = c.th; w.arcO = null; w.rA = null; w.rB = null; w.c = null; w.joined = false; w.log = []; w.t = {}; }
function setRadius(d) { var w = S.w, r = roundOf(); w.r = clampN(w.r + 0.5 * d, 0.5, r.rmax); sfx.tick(); }
function tapAt(x, y) {
  var w = S.w, g = geom(w), st = stageOf(w), p = [x, y], best = null, bd = LAY.tol;
  if (st >= 3) return;
  (st === 0 ? [["O", g.O]] : [["A", g.A], ["B", g.B]]).forEach(function (c) { var dd = dist(p, c[1]); if (dd <= bd) { bd = dd; best = c[0]; } });
  if (!best) { softMiss(st === 0 ? tr("mTapO") : tr("mTapAB")); return; }
  w.c = best; sfx.pop(); say(nextSay(w), "info");
}
function pushLog(w, k) { if (w.log.indexOf(k) < 0) w.log.push(k); }
function drawArc() {
  var w = S.w, st = stageOf(w), c = w.c;
  if (!c || st >= 3) return;
  if (c === "O") { w.arcO = w.r; pushLog(w, "arcO"); w.t.arcO = now(); }
  else { w[c === "A" ? "rA" : "rB"] = w.r; pushLog(w, c === "A" ? "rA" : "rB"); w.t[c === "A" ? "rA" : "rB"] = now(); }
  w.c = null; sfx.fold();
  if (c === "O") say(tr("mArcO"), "good");
  else if (w.rA == null || w.rB == null) say(tr("mArc", { c: c, d: c === "A" ? "B" : "A" }), "good");
  else { var g = geom(w); if (okC(g)) say(tr("mCross"), "good"); else say(g.off ? tr("mOff") : tr("mNoCross"), "miss"); }
}
function doJoin() {
  var w = S.w, g = geom(w); if (stageOf(w) !== 2) return;
  w.joined = true; w.log.push("join"); w.t.join = now(); tween(900); sfx.fold();
  say(nextSay(w), eqHalves(g) ? "good" : "miss");
}
function doUndo() {
  var w = S.w, k = w.log.pop();
  if (k === "join") w.joined = false; else if (k) { w[k] = null; w.t[k] = 0; }
  w.c = null; sfx.tick(); say(nextSay(w), "info");
}
function petals(g, O, k, Lp) {
  var i, a, pa, c1, c2, tip;
  for (i = 0; i < 8; i++) {
    a = 22.5 + 45 * i; tip = polar(O, Lp, a); c1 = polar(O, Lp * 1.02, a - 24); c2 = polar(O, Lp * 1.02, a + 24);
    el("path", { d: "M" + O[0].toFixed(1) + " " + O[1].toFixed(1) + " Q" + c1[0].toFixed(1) + " " + c1[1].toFixed(1) + " " + tip[0].toFixed(1) + " " + tip[1].toFixed(1) + " Q" + c2[0].toFixed(1) + " " + c2[1].toFixed(1) + " " + O[0].toFixed(1) + " " + O[1].toFixed(1) + "Z",
      fill: i % 2 ? "#CFE0F5" : "#CBEBD1", "fill-opacity": 0.8, stroke: i % 2 ? C.accentLight : C.good, "stroke-width": 3, "stroke-linejoin": "round" }, g);
  }
}
function lab(g, s, p, col) {
  var t = txt(g, s, p[0], p[1] + 11, { size: "label", anchor: "middle", fill: col || C.brand });
  t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t;
}
function arcEl(g, c, rr, a0, a1, col, t0) {
  var an = anim(t0, 500), o = { d: arcXY(c, rr, a0, a1), fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round" };
  if (an) { o.class = "np-crease"; o.pathLength = 1; o["stroke-dasharray"] = 1; o.style = "--L:1;" + an; }
  return el("path", o, g);
}
function drawReach(g, bw, bh, r, id) {
  var sx = 44, sy = 44, sw = bw - 40 - sx, sh = bh - sy - 28, y0 = sy + sh * 0.2, dy = Math.min(118, sh * 0.27), rows = [[90, 45, 22.5], [60, 30, 15]], x;
  paperSheet(g, sx, sy, sw, sh);
  function cw(v) { return Math.max(130, measure(dg(v), T.label) + 34); }
  rows.forEach(function (row, ri) {
    var y = y0 + ri * dy; x = sx + 90;
    row.forEach(function (v, j) {
      var w1 = cw(v), cx = x + w1 / 2;
      chip(g, cx, y, dg(v), { size: "label", minw: 130, fill: C.accentPale, stroke: C.accent, ink: C.accentDark });
      x += w1;
      if (j < row.length - 1) {
        gline(g, [x + 10, y], [x + 92, y], C.accent, 5); el("path", { d: "M" + (x + 78) + " " + (y - 12) + " L" + (x + 94) + " " + y + " L" + (x + 78) + " " + (y + 12), fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
        txt(g, "÷ 2", x + 51, y - 18, { size: "micro", anchor: "middle", fill: C.inkSoft, weight: REG }); x += 102;
      }
    });
  });
  var y3 = y0 + 2 * dy, sum = 45 + 22.5, sumTxt = dg(45) + " + " + dg(22.5) + " = " + dg(sum), w3 = Math.max(130, measure(sumTxt, T.label) + 34);
  chip(g, sx + 90 + w3 / 2, y3, sumTxt, { size: "label", minw: 130, fill: C.goodPale, stroke: C.good, ink: C.goodDark });
  var tg = dg(r.target) + " ?", wt = Math.max(130, measure(tg, T.label) + 34);
  chip(g, sx + sw - 60 - wt / 2, y3, tg, { size: "label", minw: 130, fill: "#FBE3DE", stroke: C.coral, ink: C.coralDark });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var c = r.steps[0] === "build" ? bcfg(r, "build") : { a1: 0, th: null };
    return { a1: c.a1, th: c.th, arcO: null, rA: null, rB: null, c: null, r: r.r0 || 2.5, joined: false, log: [], t: {}, done: [] };
  },
  onStep: function (r, id, w) {
    if (id !== "build2") return;
    var g = geom(w); w.done.push({ a1: w.a1, th: w.th, len: g.C ? dist(g.O, g.C) / LAY.k : 0 });
    newBuild(w, bcfg(r, "build2"));
  },
  task: function (r, id, w) {
    if (id === "build") return r.petal ? tr("tPet1") : r.q === "twice" ? tr("tTwice1", { t: fmt(r.th), f: fmt(r.th / 4, 2) }) : tr("tBuild", { t: fmt(r.th) });
    if (id === "build2") return r.petal ? tr("tPet2") : tr("tBuild2", { t: fmt(r.th / 2, 2) });
    return pickOf(r, id).q;
  },
  say: function (r, id, w) { return id.indexOf("pick") === 0 ? tr("sayPick") : nextSay(w); },
  ready: function (r, id, w) { return !!(w.joined && okC(geom(w))); },
  judge: function (r, id, w) {
    var g = geom(w); if (!okC(g)) return { kind: "none", a: 0, b: 0 };
    return Math.abs(g.h1 - g.h2) < 0.5 && Math.abs(g.h1 + g.h2 - w.th) < 1 ? null : { kind: "uneq", a: g.h1, b: g.h2 };
  },
  reveal: function (r, id, w) {   /* the correct construction: one radius from A and from B */
    if (id.indexOf("build") !== 0) return;
    var rr = w.arcO != null ? w.arcO : (r.petal ? 2 : 3);
    w.arcO = rr; w.rA = rr; w.rB = rr; w.c = null; w.joined = true; w.log = ["arcO", "rA", "rB", "join"]; w.t = {};
  },
  pick: function (r, id) { var p = pickOf(r, id); return { opts: p.opts, ans: p.ans }; },
  truth: function (r) { return pickOf(r, r.steps[r.steps.length - 1]).ans; },
  msg: function (r, id, kind, j) {
    if (id.indexOf("build") === 0) {
      var h = fmt(bcfgTh(r, id) / 2, 2);
      if (kind === "right") return tr("rBuild", { h: h });
      if (kind === "ans") return tr("ansBuild", { h: h });
      return j && j.kind === "uneq" ? tr("mUneq", { a: fmt(j.a, 1), b: fmt(j.b, 1) }) : tr("mNone");
    }
    var p = pickOf(r, id);
    return kind === "right" ? tr(p.rk, p.rp) : kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id, w) {
    if (id.indexOf("build") === 0) {
      var st = stageOf(w), th = w.th;
      if (st === 0) return [tr("hO1"), tr("hO2"), tr("hO3")];
      if (st === 3 && !eqHalves(geom(w))) return [tr("hU1"), tr("hU2"), tr("hU3")];
      return [tr("hA1"), tr("hA2"), tr("hA3", { t: fmt(th, 2), h: fmt(th / 2, 2) })];
    }
    var th2 = r.th;
    if (r.q === "half") return [tr("hP1"), tr("hP2"), tr("hP3", { t: fmt(th2), h: fmt(th2 / 2, 2) })];
    if (r.q === "why") return [tr("hW1"), tr("hW2"), tr("hW3")];
    if (r.q === "twice") return [tr("hT1"), tr("hT2", { a: fmt(th2 / 2, 2) }), tr("hT3", { t: fmt(th2), a: fmt(th2 / 2, 2), x: fmt(th2 / 4, 2) })];
    if (r.q === "turn") return [tr("hF1"), tr("hF2", { a: fmt(th2 / 2, 2) }), tr("hF3", { a: fmt(th2 / 2, 2), n: fmt(360 / (th2 / 2), 2) })];
    if (id === "pick") return [tr("hR1"), tr("hR2", { x: fmt(r.target, 2) }), tr("hR3")];
    var nr = nearestListed(r.target)[0];
    return [tr("hN1", { x: fmt(r.target, 2) }), tr("hN2"), tr("hN3", { n: fmt(nr, 2), d: fmt(Math.abs(nr - r.target), 2) })];
  },
  working: function (r) {
    if (r.q === "reach") return [tr("wkR1"), tr("wkR2", { x: fmt(r.target, 2) })];
    if (r.petal) return [tr("wk1"), tr("wk2"), tr("wk3"), tr("wkP1"), tr("wkP2")];
    return [tr("wk1"), tr("wk2"), tr("wk3"), tr("wk4")];
  },
  snap: function (r, w, id) {
    if (r.q === "reach") return { question: r.target };
    var g = geom(w), o = { angleDeg: w.th, radiusCm: w.r, arcFromVertexCm: w.arcO, arcFromACm: w.rA, arcFromBCm: w.rB, joined: !!w.joined, bisectorsDone: w.done.length + (w.joined ? 1 : 0) };
    if (w.joined && okC(g)) { o.halvesDeg = [+fmt(g.h1, 2), +fmt(g.h2, 2)]; o.halvesEqual = eqHalves(g); }
    return o;
  },
  solve: function (r, id, w) { if (id.indexOf("build") === 0) { w.arcO = null; this.reveal(r, id, w); } },
  wrong: function (r, id, w) {
    if (id.indexOf("build") !== 0) return;
    var rr = r.petal ? 2 : 3; w.arcO = rr; w.rA = rr; w.rB = rr + 0.5; w.c = null; w.joined = true; w.log = ["arcO", "rA", "rB", "join"]; w.t = {};
  },
  introArt: function (g, x, y, w, h) {
    var O = [x + w * 0.3, y + h * 0.75];
    gline(g, O, polar(O, 240, 0), "#2B2F3A", 7); gline(g, O, polar(O, 240, -90), "#2B2F3A", 7); gline(g, O, polar(O, 240, -45), C.good, 7); pointDot(g, O, "O", { dx: -44, dy: 40 });
  },
  pointer: function (kind, x, y, name, moved) {
    var id = stepId(); if (id.indexOf("build") !== 0) return;
    if (kind === "up" && !moved && name === "") tapAt(x, y);
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = id.indexOf("pick") === 0, i;
    if (r.q === "reach") { drawReach(g, bw, bh, r, id); return; }
    var Y = layout(r, bw, bh, !pk), O = Y.O, k = Y.k, gm = geom(w), a1 = w.a1, a2 = w.a1 - w.th, eq = eqHalves(gm), st = stageOf(w), La = (Y.L + 0.4) * k;
    paperSheet(g, Y.sx, Y.sy, Y.sw, Y.sh);
    var cp = el("clipPath", { id: "ahclip" }, g); el("rect", { x: Y.sx, y: Y.sy, width: Y.sw, height: Y.sh, rx: 12 }, cp);
    var ag = grp(g, { "clip-path": "url(#ahclip)" });
    if (r.petal && pk) petals(ag, O, k, 3.3 * k);
    if (w.joined && eq) {   /* the SSS triangles OAC and OBC */
      el("path", { d: pathOf([O, gm.A, gm.C]), fill: "#9CC0EA", "fill-opacity": 0.45 }, ag);
      el("path", { d: pathOf([O, gm.B, gm.C]), fill: "#8FD19B", "fill-opacity": 0.45 }, ag);
    }
    /* arms: earlier angles are ghosts; the angle being bisected is solid. The petal round draws the two given perpendicular lines whole. */
    if (r.petal) { [0, 90, 180, 270].forEach(function (a) { gline(ag, O, polar(O, La, a), "#2B2F3A", 7); }); }
    else {
      w.done.forEach(function (d) { gline(ag, O, polar(O, Y.L * k, d.a1), "#9AA7B8", 5, "4 10"); gline(ag, O, polar(O, Y.L * k, d.a1 - d.th), "#9AA7B8", 5, "4 10"); });
      gline(ag, O, polar(O, Y.L * k, a1), "#2B2F3A", 7); gline(ag, O, polar(O, Y.L * k, a2), "#2B2F3A", 7);
    }
    w.done.forEach(function (d) {   /* bisectors already made */
      var b = d.a1 - d.th / 2;
      gline(ag, O, polar(O, r.petal ? La : d.len * k, b), C.good, 6);
      if (r.petal) gline(ag, O, polar(O, La, b + 180), C.good, 6);
    });
    if (w.arcO != null) arcEl(ag, O, w.arcO * k, a2 - 9, a1 + 9, "#2B2F3A", w.t.arcO);
    if (gm.A) {
      var T0 = T0b(gm, O, k);
      [["A", w.rA, gm.A, w.t.rA], ["B", w.rB, gm.B, w.t.rB]].forEach(function (q) {
        if (q[1] == null) return; var dir = angOf(q[2], gm.C || T0);
        arcEl(ag, q[2], q[1] * k, dir - 36, dir + 36, C.accent, q[3]);
      });
    }
    if (w.joined && gm.C) {
      var jc = eq ? C.good : C.coralDark, an = anim(w.t.join, 500), lo = { x1: O[0], y1: O[1], x2: gm.C[0], y2: gm.C[1], stroke: jc, "stroke-width": 7, "stroke-linecap": "round" };
      if (an) { lo.class = "np-crease"; lo.pathLength = 1; lo["stroke-dasharray"] = 1; lo.style = "--L:1;" + an; }
      el("line", lo, ag);
      if (r.petal) { var bd = gm.dirC; gline(ag, O, polar(O, La, bd), jc, 6); gline(ag, O, polar(O, La, bd + 180), jc, 6); }
      var rr = Math.min(96, 1.8 * k), ca = eq ? [C.accentLight, C.good] : [C.coral, C.coral];
      el("path", { d: arcXY(O, rr, gm.dirC, a1), fill: "none", stroke: ca[0], "stroke-width": 7, "stroke-linecap": "round" }, ag);
      el("path", { d: arcXY(O, rr + 14, a2, gm.dirC), fill: "none", stroke: ca[1], "stroke-width": 7, "stroke-linecap": "round" }, ag);
      if (w.t.join && now() - w.t.join < 900) {   /* the unmarked ruler lays itself along OC for a moment */
        var rg = grp(ag, { transform: "translate(" + O[0].toFixed(1) + "," + O[1].toFixed(1) + ") rotate(" + gm.dirC.toFixed(2) + ")", "pointer-events": "none", opacity: 0.7 });
        el("rect", { x: -34, y: 0, width: dist(O, gm.C) + 90, height: 64, rx: 8, fill: tex("ruler_tex"), "fill-opacity": 0.7, stroke: "#4E81B6", "stroke-width": 2.5 }, rg);
        el("line", { x1: -34, y1: 0, x2: dist(O, gm.C) + 56, y2: 0, stroke: "#1B3A5A", "stroke-width": 3 }, rg);
      }
    }
    /* tappable points are ringed (still, not pulsing) */
    if (!pk && !S.closed && st < 3 && !w.c) (st === 0 ? [O] : [gm.A, gm.B]).forEach(function (p) { if (p) el("circle", { cx: p[0], cy: p[1], r: 30, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, g); });
    /* the compass, once its centre is chosen */
    if (!pk && !S.closed && w.c) {
      var P = w.c === "O" ? O : w.c === "A" ? gm.A : gm.B, tgt = w.c === "O" ? polar(O, 100, a1 - w.th / 2) : (gm.C || T0b(gm, O, k)), Q = polar(P, w.r * k, angOf(P, tgt));
      gline(g, P, Q, C.purple, 5, "3 9");
      compassDraw(g, P, Q, { leg: Math.max(w.r * k * 1.1, 230), view: 0.5 });
    }
    /* points and their letters, on top */
    var sideOf = function (p, ang) { return polar(p, 44, ang); };
    if (gm.A) { pointDot(g, gm.A, "", { r: 12, fill: C.accent }); lab(g, "A", sideOf(gm.A, a1 + 90), C.accent); pointDot(g, gm.B, "", { r: 12, fill: C.accent }); lab(g, "B", sideOf(gm.B, a2 - 90), C.accent); }
    if (okC(gm)) { pointDot(g, gm.C, "", { r: 12, fill: C.coral }); lab(g, "C", polar(gm.C, 44, angOf(O, gm.C)), C.coralDark); }
    pointDot(g, O, "", { r: 13, fill: C.brand }); lab(g, "O", polar(O, 50, a1 - w.th / 2 + 180), C.brand);
    /* readouts */
    chip(g, Y.sx + Y.sw - 120, Y.sy + 34, tr("angleW", { t: fmt(w.th, 2) }), { size: "micro", minw: 200 });
    var hs = w.joined && okC(gm);
    chip(g, Y.sx + Y.sw - 210, Y.sy + Y.sh - 34, hs ? tr("halvesW", { a: fmt(gm.h1, 1), b: fmt(gm.h2, 1) }) : tr("halvesBlank"), { size: "micro", minw: 380, fill: hs ? (eq ? C.goodPale : "#FBE3DE") : "#fff", stroke: hs ? (eq ? C.good : C.coral) : C.hair, ink: hs ? (eq ? C.goodDark : C.coralDark) : C.inkSoft });
    if (pk) return;
    /* the panel: the step list, the radius, draw, join, undo */
    var px = Y.px, tk = [w.arcO != null, st >= 2, !!w.joined], cur = Math.min(2, Math.max(0, st === 0 ? 0 : st === 1 ? 1 : 2));
    ["sList1", "sList2", "sList3"].forEach(function (key, n) {
      var cy = 50 + n * 38;
      el("circle", { cx: px + 20, cy: cy, r: 15, fill: tk[n] ? C.good : (n === cur && !tk[n] ? C.accent : "#fff"), stroke: tk[n] ? "none" : n === cur ? "none" : C.hair, "stroke-width": 3 }, g);
      if (tk[n]) tickMark(g, px + 20, cy + 1, 13, "#fff");
      txt(g, tr(key), px + 48, cy + 11, { size: "micro", weight: n === cur && !tk[n] ? BOLD : REG, fill: tk[n] ? C.goodDark : C.ink, maxw: 330 });
    });
    stepper(g, "rad", px, 152, 380, 104, cmS(w.r), function () { setRadius(-1); }, function () { setRadius(1); }, { off: S.closed, minusOff: w.r <= 0.5, plusOff: w.r >= r.rmax });
    bbtn(g, "arc", "Draw arc", px, 266, 380, 104, tr("drawArc"), drawArc, { kind: "primary", size: "prompt", disabled: S.closed || !w.c || st >= 3 });
    bbtn(g, "join", "Join", px, 380, 266, 104, tr("joinW"), doJoin, { kind: "primary", size: "prompt", disabled: S.closed || st !== 2 });
    mkIconBtn(g, "undo", "Undo", px + 276, 380, 104, 104, function (gg, x0, y0, col) { turnIcon(gg, x0, y0, col, false, 0.95); }, null, doUndo, { kind: "ghost", size: "prompt", disabled: S.closed || (!w.log.length && !w.c) });
  },
  geo: function () {
    var w = S.w, g = w.th ? geom(w) : {};
    return { O: LAY.O, k: LAY.k, tol: LAY.tol, A: g.A || null, B: g.B || null, C: g.C || null, th: w.th, a1: w.a1, r: w.r, c: w.c, h: g.h1 == null ? null : [g.h1, g.h2], stage: w.th ? stageOf(w) : null };
  },
  pillKeys: {}
};
function bcfgTh(r, id) { return bcfg(r, id).th; }
function T0b(gm, O, k) { var M = midP(gm.A, gm.B); return addP(M, mulP(unitP(subP(M, O)), k * 1.5)); }
function pickOf(r, id) {
  var th = r.th, h = th / 2, x, n, a;
  if (r.q === "half") return { q: tr("pHalf"), ans: dg(h), opts: r.flip ? [dg(h), dg(th), dg(h + 10)] : [dg(th), dg(h), dg(th / 3)], rk: "rHalf", rp: { h: fmt(h, 2) } };
  if (r.q === "why") return { q: tr("pWhy"), ans: tr("oSSS"), opts: [tr("oSSS"), tr("oOne"), tr("oLooks")], rk: "rWhy", rp: {} };
  if (r.q === "twice") { x = th / 4; return { q: tr("pTwice", { a: fmt(th) }), ans: dg(x), opts: [dg(th / 2), dg(x / 2), dg(x)], rk: "rTwice", rp: { x: fmt(x, 2) } }; }
  if (r.q === "turn") { a = th / 2; n = 360 / a; return { q: tr("pFull", { a: fmt(a, 2) }), ans: String(n), opts: [String(n / 2), String(n), String(n - 2)], rk: "rTurn", rp: { n: n, a: fmt(a, 2) } }; }
  if (id === "pick") return { q: tr("pCan", { x: fmt(r.target, 2) }), ans: canMake(r.target) ? tr("oYes") : tr("oNo"), opts: [tr("oYes"), tr("oNo")], rk: "rCan", rp: { x: fmt(r.target, 2) } };
  var nr = nearestListed(r.target);
  return { q: tr("pNear", { x: fmt(r.target, 2) }), ans: dg(nr[0]), opts: [dg(nr[1]), dg(nr[0]), dg(nr[2])], rk: "rNear", rp: { x: fmt(nr[0], 2) } };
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "angle_halver" });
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
