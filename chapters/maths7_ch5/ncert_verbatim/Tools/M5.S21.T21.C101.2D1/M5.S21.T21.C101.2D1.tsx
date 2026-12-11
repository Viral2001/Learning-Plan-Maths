// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch5_viral_newtools/class7_ch5_alternate_angle_chaser.html ("Alternate Angle Chaser", M5.S21.T21.C101.2D1; the HTML's own id was class7_ch5_alternate_angle_chaser).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M5.S21.T21.C101.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Alternate Angle Chaser board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Alternate Angle Chaser"></svg>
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
/* Alternate Angle Chaser · M5.S21.T21.C101.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 5 Parallel and Intersecting Lines.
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
var TOOL_ID = "M5.S21.T21.C101.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch5:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Alternate Angle Chaser
// KEY: alternate_angle_chaser
// PICS: hero_alternate

/* NCERT Ganita Prakash Grade 7 ch 5 (alternate angles). Learning object: an alternate angle is reached in TWO MOVES - to the corresponding angle, then to its
   vertically opposite angle - and both moves keep the size. Two parallel lines are cut by a transversal; the angles are a-d (upper crossing) and e-h (lower).
   The child taps an angle and types its size, then presses the move buttons; a readout chain carries the value. A switch un-parallels the lines and the chain
   breaks at the corresponding step. The last two cards are tests: the chain breaks, so the lines are not parallel. */
Object.assign(STR, {
  title: ["Alternate Angle Chaser", "एकांतर कोण का पीछा", "એકાંતર ખૂણાનો પીછો"],
  blurb: ["Chase an angle in two moves. Find its alternate partner.", "दो चालों में कोण का पीछा करो। उसका एकांतर साथी ढूँढो।", "બે ચાલમાં ખૂણાનો પીછો કરો. તેનો એકાંતર સાથી શોધો."],
  finishTitle: ["Alternate angles chased", "एकांतर कोणों का पीछा पूरा", "એકાંતર ખૂણાનો પીછો પૂરો"],
  /* task cards */
  tSet1: ["Tap angle {a}. Type {v}°.", "कोण {a} दबाओ। {v}° लिखो।", "ખૂણો {a} ટેપ કરો. {v}° લખો."],
  tSet2: ["Tap {a}, type {u}°. Tap {b}, type {v}°.", "{a} दबाओ, {u}° लिखो। {b} दबाओ, {v}° लिखो।", "{a} ટેપ કરો, {u}° લખો. {b} ટેપ કરો, {v}° લખો."],
  tSet5: ["Angle 6 is {v}°. That is f. Tap f, type {v}°.", "कोण 6 = {v}° है। यह f है। f दबाओ, {v}° लिखो।", "ખૂણો 6 = {v}° છે. તે f છે. f ટેપ કરો, {v}° લખો."],
  tChase: ["{s} is {v}°. Chase to the alternate angle {t}.", "{s} = {v}° है। एकांतर कोण {t} तक पहुँचो।", "{s} = {v}° છે. એકાંતર ખૂણો {t} સુધી પહોંચો."],
  tFill: ["Find all eight angles with the moves.", "चालों से आठों कोण ढूँढो।", "ચાલથી આઠેય ખૂણા શોધો."],
  tCh6: ["a is {u}°, f is {v}°. Find b, then reach f.", "a = {u}°, f = {v}°। b ढूँढो, फिर f तक पहुँचो।", "a = {u}°, f = {v}°. b શોધો, પછી f સુધી પહોંચો."],
  tCh7: ["c is {u}°, e is {v}°. Chase from c to e.", "c = {u}°, e = {v}°। c से e तक पहुँचो।", "c = {u}°, e = {v}°. c થી e સુધી પહોંચો."],
  pWhy: ["Why did the value not change?", "मान क्यों नहीं बदला?", "કિંમત કેમ ન બદલાઈ?"],
  pSum: ["Do alternate angles {a} and {b} add up to 180°?", "क्या एकांतर कोण {a} और {b} का योग 180° है?", "શું એકાંતર ખૂણા {a} અને {b} નો સરવાળો 180° છે?"],
  pPair: ["Which two angles are an alternate pair?", "कौन-से दो कोण एकांतर जोड़ी हैं?", "કયા બે ખૂણા એકાંતર જોડ છે?"],
  pCount: ["How many of the eight angles are {v}°?", "आठ कोणों में कितने {v}° के हैं?", "આઠ ખૂણામાંથી કેટલા {v}° ના છે?"],
  pPar6: ["b is {b}° and f is {f}°. Are the lines parallel?", "b = {b}° और f = {f}° है। क्या रेखाएँ समानांतर हैं?", "b = {b}° અને f = {f}° છે. શું રેખાઓ સમાંતર છે?"],
  pPar7: ["Alternate angles are {u}° and {v}°. Parallel?", "एकांतर कोण {u}° और {v}° हैं। समानांतर?", "એકાંતર ખૂણા {u}° અને {v}° છે. સમાંતર?"],
  /* answer options (short: they sit on one line in a 396-unit button) */
  oSame: ["The size is kept", "माप वही रहता है", "માપ એ જ રહે છે"],
  oAdd180: ["180° is added", "180° जुड़ जाता है", "180° ઉમેરાય છે"],
  oLook: ["Only looks equal", "बस बराबर दिखता है", "ફક્ત સરખું લાગે છે"],
  oEqual: ["No, they are equal", "नहीं, वे बराबर हैं", "ના, તે સરખા છે"],
  oYes180: ["Yes, the sum is 180°", "हाँ, योग 180° है", "હા, સરવાળો 180° છે"],
  oOnly: ["Only on this card", "सिर्फ़ इसी कार्ड में", "ફક્ત આ કાર્ડમાં"],
  oAnd: ["{x} and {y}", "{x} और {y}", "{x} અને {y}"],
  oPar: ["Yes, parallel", "हाँ, समानांतर", "હા, સમાંતર"],
  oNotPar: ["No, not parallel", "नहीं, समानांतर नहीं", "ના, સમાંતર નથી"],
  oLooks: ["Yes, they look it", "हाँ, दिखती हैं", "હા, લાગે છે"],
  oCant: ["Cannot tell", "कह नहीं सकते", "કહી શકાય નહીં"],
  oSum180: ["Yes: {u}° + {v}° = 180°", "हाँ: {u}° + {v}° = 180°", "હા: {u}° + {v}° = 180°"],
  /* controls */
  corr: ["Corresponding", "संगत कोण", "અનુરૂપ ખૂણો"],
  opp: ["Vertically opposite", "शीर्षाभिमुख कोण", "અભિકોણ"],
  lp: ["Linear pair", "रैखिक युग्म", "રેખીય જોડ"],
  swOn: ["Un-parallel", "असमानांतर करो", "અસમાંતર કરો"],
  swOff: ["Make parallel", "समानांतर करो", "સમાંતર કરો"],
  known: ["Known: {n} of 8", "ज्ञात: 8 में से {n}", "જાણીતા: 8 માંથી {n}"],
  numPh: ["Tap an angle", "कोई कोण दबाओ", "કોઈ ખૂણો ટેપ કરો"],
  /* messages in the pill (44 characters or fewer in every language) */
  sSet: ["Tap the angle, then type its size.", "कोण दबाओ, फिर उसका माप लिखो।", "ખૂણો ટેપ કરો, પછી માપ લખો."],
  sChase: ["Press the moves to chase the angle.", "चालें दबाकर कोण का पीछा करो।", "ચાલ દબાવી ખૂણાનો પીછો કરો."],
  sFill: ["Tap a known angle. Press a move.", "ज्ञात कोण दबाओ। चाल दबाओ।", "જાણીતો ખૂણો ટેપ કરો. ચાલ દબાવો."],
  sPick: ["Look at the chain. Pick an answer.", "शृंखला देखो। उत्तर चुनो।", "શૃંખલા જુઓ. જવાબ પસંદ કરો."],
  mTapSet: ["Tap {a} first. It is in the task.", "पहले {a} दबाओ। यह कार्य में है।", "પહેલાં {a} ટેપ કરો. તે કાર્યમાં છે."],
  mTapFirst: ["Tap an angle first.", "पहले कोई कोण दबाओ।", "પહેલાં કોઈ ખૂણો ટેપ કરો."],
  mLong: ["Three digits at most.", "अधिकतम तीन अंक।", "વધુમાં વધુ ત્રણ અંક."],
  mKeep: ["Now at {a}: still {v}°.", "अब {a} पर: अब भी {v}°।", "હવે {a} પર: હજી {v}°."],
  mLP: ["Straight line: {a} is {v}°.", "सरल रेखा: {a} = {v}°।", "સીધી રેખા: {a} = {v}°."],
  mBreak: ["Chain broken: {a} is {v}°, not {u}°.", "शृंखला टूटी: {a} = {v}°, {u}° नहीं।", "શૃંખલા તૂટી: {a} = {v}°, {u}° નહીં."],
  mNoVal: ["That angle has no value yet.", "इस कोण का मान अभी नहीं है।", "આ ખૂણાની કિંમત હજી નથી."],
  mJump: ["You jumped. No value travelled.", "आप कूद गए। मान साथ नहीं गया।", "તમે કૂદી ગયા. કિંમત સાથે ન આવી."],
  mSwOn: ["Lines tilted. Make parallel to check.", "रेखाएँ तिरछी। जाँच से पहले समानांतर करो।", "રેખાઓ ત્રાંસી છે. તપાસ પહેલાં સમાંતર કરો."],
  mSwOff: ["The lines are parallel again.", "रेखाएँ फिर समानांतर हैं।", "રેખાઓ ફરી સમાંતર છે."],
  rSet: ["Angle set. Now chase it.", "कोण तय हुआ। अब पीछा करो।", "ખૂણો નક્કી. હવે પીછો કરો."],
  rChase: ["Yes! {t} is {v}°, the same as {s}.", "हाँ! {t} = {v}°, {s} के बराबर।", "હા! {t} = {v}°, {s} જેટલો."],
  rBreak: ["The chain breaks: {t} is {v}°, not {u}°.", "शृंखला टूटी: {t} = {v}°, {u}° नहीं।", "શૃંખલા તૂટી: {t} = {v}°, {u}° નહીં."],
  rFill: ["All eight angles found!", "आठों कोण मिल गए!", "આઠેય ખૂણા મળી ગયા!"],
  xSet: ["Type {v}° for angle {a}.", "कोण {a} के लिए {v}° लिखो।", "ખૂણો {a} માટે {v}° લખો."],
  xSkip: ["A move is missing. See the ringed angle.", "एक चाल छूटी। घेरा हुआ कोण देखो।", "એક ચાલ રહી ગઈ. ગોળ કરેલો ખૂણો જુઓ."],
  xSw: ["The lines are tilted. Make them parallel.", "रेखाएँ तिरछी हैं। समानांतर करो।", "રેખાઓ ત્રાંસી છે. સમાંતર કરો."],
  xFill: ["Find all eight angles first.", "पहले आठों कोण ढूँढो।", "પહેલાં આઠેય ખૂણા શોધો."],
  aSet: ["Here is the angle from the task.", "कार्य वाला कोण यह रहा।", "કાર્યવાળો ખૂણો આ રહ્યો."],
  aChase: ["The chain is shown with each value.", "शृंखला हर मान के साथ दिखाई है।", "શૃંખલા દરેક કિંમત સાથે બતાવી છે."],
  aFill: ["All eight angles are shown.", "आठों कोण दिखाए गए हैं।", "આઠેય ખૂણા બતાવ્યા છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  rP_why: ["Right! Each move keeps the size.", "सही! हर चाल माप वही रखती है।", "સાચું! દરેક ચાલ માપ એ જ રાખે છે."],
  rP_sum: ["Right! Alternate angles are equal.", "सही! एकांतर कोण बराबर होते हैं।", "સાચું! એકાંતર ખૂણા સરખા હોય છે."],
  rP_pair: ["Right! {x} and {y} are alternate.", "सही! {x} और {y} एकांतर हैं।", "સાચું! {x} અને {y} એકાંતર છે."],
  rP_count: ["Right! Four are {v}°, four are {w}°.", "सही! चार {v}° और चार {w}° हैं।", "સાચું! ચાર {v}° અને ચાર {w}° છે."],
  rP_par6: ["Right! b is {u}° but f is {v}°.", "सही! b = {u}° पर f = {v}° है।", "સાચું! b = {u}° પણ f = {v}° છે."],
  rP_par7: ["Right! Alternate angles must be equal.", "सही! एकांतर कोण बराबर होने चाहिए।", "સાચું! એકાંતર ખૂણા સરખા હોવા જોઈએ."],
  xWhy: ["Read the chain: no value changed.", "शृंखला पढ़ो: कोई मान नहीं बदला।", "શૃંખલા વાંચો: કોઈ કિંમત બદલાઈ નથી."],
  xSum: ["Measured: {a} and {b} are both {v}°.", "नापा: {a} और {b} दोनों {v}° हैं।", "માપ્યું: {a} અને {b} બંને {v}° છે."],
  xCorr: ["{x} and {y} are corresponding.", "{x} और {y} संगत कोण हैं।", "{x} અને {y} અનુરૂપ ખૂણા છે."],
  xSide: ["{x} and {y} are on the same side.", "{x} और {y} एक ही ओर हैं।", "{x} અને {y} એક જ બાજુ છે."],
  xCount: ["Count again. A straight line is 180°.", "फिर गिनो। सरल रेखा 180° होती है।", "ફરી ગણો. સીધી રેખા 180° હોય છે."],
  xPar6: ["Corresponding b and f must be equal.", "संगत कोण b और f बराबर होने चाहिए।", "અનુરૂપ b અને f સરખા હોવા જોઈએ."],
  xPar7: ["Alternate angles must be equal.", "एकांतर कोण बराबर होने चाहिए।", "એકાંતર ખૂણા સરખા હોવા જોઈએ."],
  xSum180: ["They must be equal, not add to 180°.", "वे बराबर हों, 180° न बनें।", "તે સરખા હોય, 180° નહીં."],
  /* hints */
  hSet1: ["Find the angle named in the task.", "कार्य में बताया कोण ढूँढो।", "કાર્યમાં કહેલો ખૂણો શોધો."],
  hSet2: ["Tap it on the figure. Use the keys.", "आकृति में उसे दबाओ। कुंजियाँ दबाओ।", "આકૃતિમાં તેને ટેપ કરો. કીઓ દબાવો."],
  hSet3: ["Tap {a}. Type {v}.", "{a} दबाओ। {v} लिखो।", "{a} ટેપ કરો. {v} લખો."],
  hCh1: ["Start at {s}. You must reach {t}.", "{s} से शुरू करो। {t} तक पहुँचना है।", "{s} થી શરૂ કરો. {t} સુધી પહોંચવું છે."],
  hCh2: ["First Corresponding, then Opposite.", "पहले संगत, फिर शीर्षाभिमुख।", "પહેલાં અનુરૂપ, પછી અભિકોણ."],
  hCh2b: ["First Linear pair, then Corresponding.", "पहले रैखिक युग्म, फिर संगत।", "પહેલાં રેખીય જોડ, પછી અનુરૂપ."],
  hCh3: ["Each move copies the size across.", "हर चाल माप को आगे ले जाती है।", "દરેક ચાલ માપને આગળ લઈ જાય છે."],
  hCh3b: ["Straight line: 180° minus {u}°.", "सरल रेखा: 180° में से {u}° घटाओ।", "સીધી રેખા: 180° માંથી {u}° બાદ કરો."],
  hFl1: ["Start from {s}. Press a move.", "{s} से शुरू करो। चाल दबाओ।", "{s} થી શરૂ કરો. ચાલ દબાવો."],
  hFl2: ["Opposite and corresponding keep the size.", "शीर्षाभिमुख और संगत माप रखते हैं।", "અભિકોણ અને અનુરૂપ માપ રાખે છે."],
  hFl3: ["A straight line adds up to 180°.", "सरल रेखा का योग 180° होता है।", "સીધી રેખાનો સરવાળો 180° થાય છે."],
  hWhy1: ["Look at the values along the chain.", "शृंखला के मान देखो।", "શૃંખલાની કિંમતો જુઓ."],
  hWhy2: ["Did any value change on the way?", "क्या रास्ते में कोई मान बदला?", "શું રસ્તામાં કોઈ કિંમત બદલાઈ?"],
  hSum1: ["Look at the two values on the chain.", "शृंखला के दोनों मान देखो।", "શૃંખલાની બંને કિંમતો જુઓ."],
  hSum2: ["Are they equal, or do they add up?", "क्या वे बराबर हैं या जुड़कर बनते हैं?", "શું તે સરખા છે કે સરવાળો બને છે?"],
  hPair1: ["Alternate: between the lines.", "एकांतर: रेखाओं के बीच में।", "એકાંતર: રેખાઓની વચ્ચે."],
  hPair2: ["They lie on opposite sides.", "वे उलटी ओर होते हैं।", "તે સામસામી બાજુએ હોય છે."],
  hCnt1: ["Count the angles equal to {v}°.", "{v}° के बराबर कोण गिनो।", "{v}° જેટલા ખૂણા ગણો."],
  hCnt2: ["The other angles are 180° minus {v}°.", "बाकी कोण 180° − {v}° हैं।", "બાકીના ખૂણા 180° − {v}° છે."],
  hWhy3: ["Both moves keep the size: nothing is added.", "दोनों चालें माप रखती हैं: कुछ जुड़ता नहीं।", "બંને ચાલ માપ રાખે છે: કશું ઉમેરાતું નથી."],
  hSum3: ["Parallel lines: alternate angles are equal.", "समानांतर रेखाओं में एकांतर कोण बराबर।", "સમાંતર રેખાઓમાં એકાંતર ખૂણા સરખા હોય છે."],
  hPair3: ["Chase from c: the chain ends at e.", "c से चलो: शृंखला e पर रुकती है।", "c થી ચાલો: શૃંખલા e પર અટકે છે."],
  hCnt3: ["Four are {v}°. Each other one makes 180°.", "चार {v}° के हैं। बाकी हर एक से 180° बनता है।", "ચાર {v}° ના છે. બાકીના દરેકથી 180° બને છે."],
  hPar3: ["Equal would mean parallel. Are they equal?", "बराबर हों तो समानांतर। क्या वे बराबर हैं?", "સરખા હોય તો સમાંતર. શું તે સરખા છે?"],
  hPar1: ["Corresponding angles must be equal.", "संगत कोण बराबर होने चाहिए।", "અનુરૂપ ખૂણા સરખા હોવા જોઈએ."],
  hPar2: ["Compare the two values on the chain.", "शृंखला के दोनों मान मिलाओ।", "શૃંખલાની બંને કિંમતો સરખાવો."],
  /* the working card */
  wS: ["Start: {s} = {v}°.", "शुरुआत: {s} = {v}°।", "શરૂઆત: {s} = {v}°."],
  wC: ["Corresponding move: {a} = {v}°, same size.", "संगत चाल: {a} = {v}°, वही माप।", "અનુરૂપ ચાલ: {a} = {v}°, એ જ માપ."],
  wO: ["Vertically opposite move: {a} = {v}°.", "शीर्षाभिमुख चाल: {a} = {v}°।", "અભિકોણ ચાલ: {a} = {v}°."],
  wA: ["So alternate angles {s} and {t} are equal.", "इसलिए एकांतर कोण {s} और {t} बराबर हैं।", "તેથી એકાંતર ખૂણા {s} અને {t} સરખા છે."],
  wF1: ["{s} = {v}°.", "{s} = {v}°।", "{s} = {v}°."],
  wF2: ["b, d and h are {v}° too (corresponding, opposite).", "b, d और h भी {v}° हैं (संगत, शीर्षाभिमुख)।", "b, d અને h પણ {v}° છે (અનુરૂપ, અભિકોણ)."],
  wF3: ["a, c, e and g are 180° − {v}° = {w}°.", "a, c, e और g = 180° − {v}° = {w}° हैं।", "a, c, e અને g = 180° − {v}° = {w}° છે."],
  wT1: ["a = {u}°, so b = 180° − {u}° = {b}°.", "a = {u}°, इसलिए b = 180° − {u}° = {b}°।", "a = {u}°, તેથી b = 180° − {u}° = {b}°."],
  wT2: ["b and f are corresponding: {b}° and {f}° differ.", "b और f संगत हैं: {b}° और {f}° अलग हैं।", "b અને f અનુરૂપ છે: {b}° અને {f}° જુદા છે."],
  wT3: ["So the lines are not parallel.", "इसलिए रेखाएँ समानांतर नहीं हैं।", "તેથી રેખાઓ સમાંતર નથી."],
  wU1: ["c = {u}°, so e should be {u}° if parallel.", "c = {u}°, समानांतर हों तो e = {u}° होता।", "c = {u}°, સમાંતર હોય તો e = {u}° થાય."],
  wU2: ["But e = {v}°: the alternate angles differ.", "पर e = {v}° है: एकांतर कोण अलग हैं।", "પણ e = {v}° છે: એકાંતર ખૂણા જુદા છે."],
  wU3: ["So the lines are not parallel.", "इसलिए रेखाएँ समानांतर नहीं हैं।", "તેથી રેખાઓ સમાંતર નથી."]
});

/* ---------------------------------------------------------------- the figure's maths ----
   Angles a b c d at the UPPER crossing and e f g h at the LOWER one: a top-left, b top-right, c bottom-right, d bottom-left (e f g h in the same order).
   Let th = the size of the top-right angle (b or f). Then top-right = bottom-left = th and top-left = bottom-right = 180 - th. */
var CORN = { U: { tl: "a", tr: "b", br: "c", bl: "d" }, L: { tl: "e", tr: "f", br: "g", bl: "h" } };
var CORR = { a: "e", b: "f", c: "g", d: "h", e: "a", f: "b", g: "c", h: "d" };
var OPP = { a: "c", b: "d", c: "a", d: "b", e: "g", f: "h", g: "e", h: "f" };
var LPR = { a: "b", b: "a", c: "d", d: "c", e: "f", f: "e", g: "h", h: "g" };
var MV = { corr: CORR, opp: OPP, lp: LPR };
var TILT = 16, G = { cr: { U: { C: [0, 0], ld: 0, th: 90 }, L: { C: [0, 0], ld: 0, th: 90 } }, lab: {} };

var RR = [
  { steps: ["set", "chase", "pickA"], sets: [["f", 120]], start: "f", tgt: "d", chain: ["corr", "opp"], sw: true, pk: "why", ans: 120 },
  { steps: ["set", "chase", "pickA"], sets: [["e", 65]], start: "e", tgt: "c", chain: ["corr", "opp"], sw: true, pk: "sum", ans: 65 },
  { steps: ["set", "chase"], sets: [["f", 70]], start: "f", tgt: "d", chain: ["corr", "opp"], sw: true, ans: 70 },
  { steps: ["set", "chase", "pickA"], sets: [["c", 100]], start: "c", tgt: "e", chain: ["corr", "opp"], sw: true, pk: "pair", ans: 100 },
  { steps: ["set", "fill", "pickA"], sets: [["f", 135]], start: "f", fill: true, lp: true, pk: "count", ans: 135,
    fl: [["f", "corr"], ["f", "opp"], ["b", "opp"], ["f", "lp"], ["e", "opp"], ["e", "corr"], ["a", "opp"]] },
  { steps: ["set", "chase", "pickA"], sets: [["a", 120], ["f", 70]], start: "a", tgt: "f", chain: ["lp", "corr"], lp: true, test: true, pk: "par6", ans: 70 },
  { steps: ["set", "chase", "pickA"], sets: [["c", 80], ["e", 100]], start: "c", tgt: "e", chain: ["corr", "opp"], test: true, pk: "par7", ans: 100 }
];

function crossOf(X) { return X < "e" ? "U" : "L"; }
function isTh(X) { return "bdfh".indexOf(X) >= 0; }
function thetas(r, w) {
  if (r.test) return w.th;
  var o = w.thk <= 100 ? w.thk + TILT : w.thk - TILT, t = {};
  t[w.k] = w.thk; t[w.k === "U" ? "L" : "U"] = w.sw ? o : w.thk; return t;
}
function actual(r, w, X) { var t = thetas(r, w)[crossOf(X)]; return isTh(X) ? t : 180 - t; }
function applySet(r, w, X, v) {
  var th = isTh(X) ? v : 180 - v; if (th < 30 || th > 150) return;
  if (r.test) w.th[crossOf(X)] = th; else { w.k = crossOf(X); w.thk = th; }
}
function replay(r, w) {   /* every angle whose value the child holds: typed ones, then each move applied in order (a corresponding move can BREAK) */
  var vals = {}, k, i, m, s, to, v;
  for (k in w.known) if (w.known[k] != null) vals[k] = { v: w.known[k], br: false };
  for (i = 0; i < w.moves.length; i++) {
    m = w.moves[i]; if (m.t === "tap") continue; s = vals[m.f]; if (!s) continue;
    to = MV[m.t][m.f]; v = actual(r, w, to); vals[to] = { v: v, br: m.t === "corr" && s.v !== v };
  }
  return vals;
}
function moveTo(m) { return m.t === "tap" ? m.to : MV[m.t][m.f]; }
function reachedSet(r, w) { var o = {}, i; o[r.start] = 1; for (i = 0; i < w.moves.length; i++) if (w.moves[i].t !== "tap") o[moveTo(w.moves[i])] = 1; return o; }
function chainOf(r) { var cur = r.start, out = []; (r.chain || []).forEach(function (t) { out.push({ f: cur, t: t }); cur = MV[t][cur]; }); return out; }
function fillOf(r) { return r.fl.map(function (p) { return { f: p[0], t: p[1] }; }); }
function traceOf(w) {   /* the nodes from the start to the selected angle, following the moves back */
  var out = [], cur = w.sel, i, m;
  for (i = w.moves.length - 1; i >= 0; i--) { m = w.moves[i]; if (moveTo(m) === cur) { out.unshift({ a: cur, t: m.t }); cur = m.f; } }
  out.unshift({ a: cur, t: null }); return out;
}
function nKnown(vals) { return Object.keys(vals).length; }

/* ---------------------------------------------------------------- the pick questions ---- */
function pickSpec(r) {
  var v = r.sets[0][1], two = r.sets[1] ? r.sets[1][1] : 0;
  switch (r.pk) {
    case "why": return { q: ["pWhy"], o: [["oAdd180"], ["oSame"], ["oLook"]], a: 1, x: ["xWhy", "", "xWhy"] };
    case "sum": return { q: ["pSum", { a: r.start, b: r.tgt }], o: [["oEqual"], ["oYes180"], ["oOnly"]], a: 0, x: ["", "xSum", "xSum"] };
    case "pair": return { q: ["pPair"], o: [["oAnd", { x: "c", y: "g" }], ["oAnd", { x: "c", y: "e" }], ["oAnd", { x: "c", y: "f" }]], a: 1, x: ["xCorr", "", "xSide"], pr: [["c", "g"], ["c", "e"], ["c", "f"]] };
    case "count": return { q: ["pCount", { v: v }], o: [["=8"], ["=4"], ["=2"]], a: 1, x: ["xCount", "", "xCount"] };
    case "par6": return { q: ["pPar6", { b: 180 - v, f: two }], o: [["oLooks"], ["oNotPar"], ["oCant"]], a: 1, x: ["xPar6", "", "xPar6"] };
    default: return { q: ["pPar7", { u: v, v: two }], o: [["oPar"], ["oSum180", { u: v, v: two }], ["oNotPar"]], a: 2, x: ["xPar7", "xSum180", ""] };
  }
}
function trS(p) { return p[0].charAt(0) === "=" ? p[0].slice(1) : tr(p[0], p[1]); }

/* ---------------------------------------------------------------- actions ---- */
function selectAng(X) { var w = S.w; w.sel = X; w.typ = w.known[X] != null ? String(w.known[X]) : ""; }
function commitTyp() {
  var r = roundOf(), w = S.w, v = parseInt(w.typ, 10);
  if (isNaN(v)) delete w.known[w.sel]; else { w.known[w.sel] = v; applySet(r, w, w.sel, v); }
}
function keyDigit(d) {
  var w = S.w; if (!w.sel) { say(tr("mTapFirst"), "info"); return; }
  if (w.typ.length >= 3) { say(tr("mLong"), "info"); return; }
  w.typ += d; commitTyp(); sfx.tick();
}
function keyBack() { var w = S.w; w.typ = w.typ.slice(0, -1); if (w.sel) commitTyp(); sfx.tick(); }
function doMove(t) {
  var r = roundOf(), w = S.w, s = replay(r, w)[w.sel];
  if (!s) { say(tr("mNoVal"), "info"); return; }
  var to = MV[t][w.sel]; w.moves.push({ f: w.sel, t: t }); w.hl = []; w.sel = to;
  var n = replay(r, w)[to];
  if (n.br) { sfx.miss(); say(tr("mBreak", { a: to, v: n.v, u: s.v }), "info"); }
  else { sfx.pop(); say(tr(t === "lp" ? "mLP" : "mKeep", { a: to, v: n.v }), "good"); }
}
function doUndo() { var w = S.w, m = w.moves.pop(); if (m) { w.sel = m.f; w.hl = []; sfx.tick(); } }
function doSwitch() { var w = S.w; w.sw = !w.sw; w.hl = []; sfx.fold(); say(tr(w.sw ? "mSwOn" : "mSwOff"), "info"); }
function wedgeAt(x, y) {
  var best = null;
  ["U", "L"].forEach(function (K) { var c = G.cr[K], d = dist([x, y], c.C); if (d <= 200 && (!best || d < best.d)) best = { K: K, d: d, c: c }; });
  if (!best) return null;
  var a = nrm360(-angOf(best.c.C, [x, y]) - best.c.ld), th = best.c.th;
  return CORN[best.K][a < th ? "tr" : a < 180 ? "tl" : a < 180 + th ? "bl" : "br"];
}
function tapAt(x, y) {
  var r = roundOf(), w = S.w, id = stepId(), X = wedgeAt(x, y); if (!X) return;
  if (id === "set") {
    if (!r.sets.some(function (s) { return s[0] === X; })) {
      var need = r.sets.filter(function (s) { return w.known[s[0]] == null; })[0] || r.sets[0];
      say(tr("mTapSet", { a: need[0] }), "info"); return;
    }
    selectAng(X); sfx.tick(); return;
  }
  if (id !== "chase" && id !== "fill") return;
  if (X === w.sel) return;
  if (replay(r, w)[X]) { w.sel = X; w.hl = []; sfx.tick(); return; }
  if (id === "fill") { say(tr("mNoVal"), "info"); return; }
  w.moves.push({ f: w.sel, t: "tap", to: X }); w.sel = X; w.hl = []; sfx.pop(); say(tr("mJump"), "info");
}

/* ---------------------------------------------------------------- drawing ---- */
function wedgeSpan(k, th) { return k === "tr" ? [0, th] : k === "tl" ? [th, 180] : k === "bl" ? [180, 180 + th] : [180 + th, 360]; }
function wedgePath(C, ld, sp, r0) {
  var p0 = polar(C, r0, -(ld + sp[0])), p1 = polar(C, r0, -(ld + sp[1]));
  return "M" + C[0].toFixed(1) + " " + C[1].toFixed(1) + " L" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + r0 + " " + r0 + " 0 0 0 " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " Z";
}
function arcOnly(C, ld, sp, r0) {
  var p0 = polar(C, r0, -(ld + sp[0])), p1 = polar(C, r0, -(ld + sp[1]));
  return "M" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + r0 + " " + r0 + " 0 0 0 " + p1[0].toFixed(1) + " " + p1[1].toFixed(1);
}
function bkIcon(g, cx, cy, col) { el("path", { d: "M" + (cx + 18) + " " + cy + " H" + (cx - 14) + " M" + (cx - 14) + " " + cy + " l14 -14 M" + (cx - 14) + " " + cy + " l14 14", fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); }
function arrowTo(g, x0, y, x1, col) {
  el("path", { d: "M" + x0 + " " + y + " H" + x1 + " M" + (x1 - 12) + " " + (y - 11) + " L" + x1 + " " + y + " L" + (x1 - 12) + " " + (y + 11), fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
}
function arrowDown(g, x, y0, y1, col) {
  el("path", { d: "M" + x + " " + y0 + " V" + y1 + " M" + (x - 11) + " " + (y1 - 12) + " L" + x + " " + y1 + " L" + (x + 11) + " " + (y1 - 12), fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
}
function nodeText(n, vals) { var s = vals[n.a]; return n.a + " " + (s ? s.v + "°" : "?"); }

function drawFig(g, r, w, vals, bw, bh, fx0, fx1, id) {
  var th = thetas(r, w), psi = th.U, sep = Math.min(270, bh - 304), Uy = 146, Ly = Uy + sep, cx = (fx0 + fx1) / 2;
  var cot = Math.cos(psi * D2R) / Math.sin(psi * D2R), dx = sep * cot, U = [cx + dx / 2, Uy], Lc = [cx - dx / 2, Ly], eps = th.U - th.L;
  G.cr = { U: { C: U, ld: 0, th: th.U }, L: { C: Lc, ld: eps, th: th.L } };
  var reached = reachedSet(r, w), pairSet = {}, ink = "#2B2F3A", K, k, X, ccr, sp, bis, t;
  if (w.pair) w.pair.forEach(function (a) { pairSet[a] = 1; });
  var hl = {}; (w.hl || []).forEach(function (a) { hl[a] = 1; });
  var okPair = S.closed && r.pk === "pair" ? { c: 1, e: 1 } : {};
  /* wedge fills */
  ["U", "L"].forEach(function (KK) {
    ccr = G.cr[KK];
    for (k in CORN[KK]) {
      X = CORN[KK][k]; sp = wedgeSpan(k, ccr.th); var fill = null, st = null, dash = null;
      if (vals[X]) fill = vals[X].br ? "#FBE3DD" : C.goodPale;
      if (X === w.sel) fill = "#CFE0F4";
      if (okPair[X]) { fill = C.goodPale; st = C.good; }
      if (pairSet[X]) { fill = "#FBE3DD"; st = C.coral; }
      if (hl[X]) { fill = "#FFE9B8"; st = C.warm; dash = "10 8"; }
      if (fill) el("path", { d: wedgePath(ccr.C, ccr.ld, sp, 120), fill: fill, "fill-opacity": 0.95, stroke: st, "stroke-width": st ? 4 : null, "stroke-dasharray": dash }, g);
      if (id === "chase" && X === r.tgt && !reached[X] && !S.closed) el("path", { d: arcOnly(ccr.C, ccr.ld, sp, 132), fill: "none", stroke: C.purple, "stroke-width": 6, "stroke-dasharray": "4 12", "stroke-linecap": "round" }, g);
    }
  });
  /* the lines */
  gline(g, [fx0, Uy], [fx1, Uy], ink, 7);
  var tn = Math.tan(eps * D2R), yAt = function (x) { return Lc[1] - (x - Lc[0]) * tn; };
  gline(g, [fx0, yAt(fx0)], [fx1, yAt(fx1)], ink, 7);
  var yt = Uy - 100, yb = Math.min(bh - 36, Ly + 100);
  gline(g, [U[0] + (Uy - yt) * cot, yt], [U[0] + (Uy - yb) * cot, yb], C.accent, 7);
  if (!r.test && !w.sw) [[fx1 - 50, Uy], [fx1 - 50, yAt(fx1 - 50)]].forEach(function (p) {   /* the arrow marks: these two lines are parallel */
    el("path", { d: "M" + (p[0] - 12) + " " + (p[1] - 14) + " L" + (p[0] + 8) + " " + p[1] + " L" + (p[0] - 12) + " " + (p[1] + 14), fill: "none", stroke: C.brand, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
  });
  /* angle arcs, the equal marks, the labels */
  ["U", "L"].forEach(function (KK) {
    ccr = G.cr[KK];
    for (k in CORN[KK]) {
      X = CORN[KK][k]; sp = wedgeSpan(k, ccr.th); bis = -(ccr.ld + (sp[0] + sp[1]) / 2);
      el("path", { d: arcOnly(ccr.C, ccr.ld, sp, 40), fill: "none", stroke: X === w.sel ? C.accent : "#5B6475", "stroke-width": X === w.sel ? 8 : 4, "stroke-linecap": "round" }, g);
      if (w.alt && (X === r.start || X === r.tgt)) [-5, 5].forEach(function (o) {
        var p0 = polar(ccr.C, 28, bis + o), p1 = polar(ccr.C, 54, bis + o); gline(g, p0, p1, C.good, 5);
      });
      var vv = vals[X], lp = polar(ccr.C, vv ? 100 : 80, bis);
      G.lab[X] = polar(ccr.C, 70, bis);
      t = txt(g, vv ? X + " " + vv.v + "°" : X, lp[0], lp[1] + T.label * 0.35, { size: "label", anchor: "middle", fill: X === w.sel ? C.accentDark : vv ? (vv.br ? C.coralDark : C.goodDark) : ink });
      t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 8); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round");
    }
    el("circle", { cx: ccr.C[0], cy: ccr.C[1], r: 9, fill: ink, stroke: "#fff", "stroke-width": 3 }, g);
  });
}

function drawChips(g, nodes, vals, x, y, maxw) {   /* the chain as chips, left to right */
  var ns = nodes.slice(-3), i, xs = [], tot = 0, gap = 46, ws = ns.map(function (n) { return measure(nodeText(n, vals), T.micro) + 34; });
  if (nodes.length > 3) tot += 30;
  ws.forEach(function (wd) { tot += wd; }); tot += gap * (ns.length - 1);
  var cx = x; if (nodes.length > 3) { txt(g, "…", cx + 8, y + 12, { size: "label", fill: C.inkSoft }); cx += 30; }
  ns.forEach(function (n, j) {
    var s = vals[n.a], broken = s && s.br, col = broken ? C.coralDark : C.ink;
    if (j) arrowTo(g, cx - gap + 8, y, cx - 6, broken ? C.coral : C.inkSoft);
    chip(g, cx + ws[j] / 2, y, nodeText(n, vals), { size: "micro", fill: broken ? "#FBE3DD" : (s ? C.goodPale : "#fff"), stroke: broken ? C.coral : (s ? C.good : C.hair), ink: broken ? C.coralDark : (s ? C.goodDark : col), h: 56 });
    cx += ws[j] + gap;
  });
}

function drawKeypad(g, r, w, px) {
  var off = S.closed, ks = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
  el("rect", { x: px, y: 44, width: 436, height: 104, rx: 26, fill: "#fff", stroke: S.closed ? C.good : C.accentLight, "stroke-width": 4 }, g);
  if (w.sel) {
    txt(g, w.sel + " =", px + 26, 44 + 52 + T.xl * 0.35, { size: "xl", fill: C.inkSoft });
    if (w.typ) txt(g, w.typ + "°", px + 412, 44 + 52 + T.xl * 0.35, { size: "xl", anchor: "end", fill: C.ink });
  } else txt(g, tr("numPh"), px + 218, 44 + 52 + T.label * 0.35, { size: "label", anchor: "middle", fill: C.inkSoft, weight: REG, maxw: 400 });
  mkIconBtn(g, "key:bk", "delete", px + 444, 44, 116, 104, bkIcon, null, keyBack, { kind: "ghost", disabled: off || !w.typ });
  ks.forEach(function (d, j) {
    bbtn(g, "key:" + d, String(d), px + (j % 5) * 114, 156 + Math.floor(j / 5) * 112, 104, 104, String(d), function () { keyDigit(d); }, { kind: "ghost", size: "xl", disabled: off });
  });
  if (r.sets.length > 1) r.sets.forEach(function (s, j) {   /* which of the two angles are done */
    var done = w.known[s[0]] != null, y = 384 + j * 48;
    pill2(g, px, y, 436, 46, s[0] + " = " + (done ? w.known[s[0]] + "°" : "?"), { size: "micro", fill: done ? C.goodPale : "#fff", stroke: done ? C.good : C.hair, ink: done ? C.goodDark : C.inkSoft });
  });
}

function drawMoves(g, r, w, vals, px, id) {
  var off = S.closed, sv = vals[w.sel], bt = { kind: "primary", size: "prompt" }, y;
  if (id === "chase") drawChips(g, traceOf(w), vals, px, 74, 700);
  else {
    pill2(g, px, 44, 340, 60, w.sel + " = " + (sv ? sv.v + "°" : "?"), { size: "label", fill: sv ? C.goodPale : "#fff", stroke: sv ? C.good : C.hair, ink: sv ? C.goodDark : C.inkSoft });
    pill2(g, px + 352, 44, 348, 60, tr("known", { n: nKnown(vals) }), { size: "micro", fill: "#fff", stroke: C.hair, ink: C.inkSoft });
  }
  bbtn(g, "mv:corr", "corresponding", px, 116, 380, 104, tr("corr"), function () { doMove("corr"); }, { kind: "primary", size: "prompt", disabled: off || !sv });
  bbtn(g, "mv:opp", "vertically opposite", px, 232, 380, 104, tr("opp"), function () { doMove("opp"); }, { kind: "primary", size: "prompt", disabled: off || !sv });
  if (r.lp) bbtn(g, "mv:lp", "linear pair", px, 348, 380, 104, tr("lp"), function () { doMove("lp"); }, { kind: "primary", size: "prompt", disabled: off || !sv });
  bbtn(g, "mv:undo", "undo", px + 392, 116, 308, 104, tr("undo"), doUndo, { kind: "ghost", size: "prompt", disabled: off || !w.moves.length });
  if (r.sw && id === "chase") bbtn(g, "mv:sw", "switch", px + 392, 232, 308, 104, tr(w.sw ? "swOff" : "swOn"), doSwitch, { kind: w.sw ? "warm" : "ghost", size: "prompt", disabled: off });
}

function drawStack(g, r, w, vals, sx) {   /* the evidence column on a question step: the chain, top to bottom */
  var ns = traceOf(w).slice(-4), y = 54, j;
  ns.forEach(function (n, i) {
    var s = vals[n.a], br = s && s.br;
    if (i) arrowDown(g, sx + 103, y - 26, y - 4, br ? C.coral : C.inkSoft);
    pill2(g, sx, y, 206, 60, nodeText(n, vals), { size: "label", fill: br ? "#FBE3DD" : s ? C.goodPale : "#fff", stroke: br ? C.coral : s ? C.good : C.hair, ink: br ? C.coralDark : s ? C.goodDark : C.ink });
    y += 90;
  });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { th: { U: 75, L: 75 }, k: "L", thk: 75, known: {}, sel: null, typ: "", moves: [], sw: false, hl: [], alt: false, pair: null }; },
  onStep: function (r, id, w) { if (id === "chase" || id === "fill") { w.sel = r.start; w.typ = ""; w.moves = []; w.hl = []; } },
  task: function (r, id) {
    var s = r.sets, v = s[0][1];
    if (id === "set") return s.length > 1 ? tr("tSet2", { a: s[0][0], u: s[0][1], b: s[1][0], v: s[1][1] }) : r.fill ? tr("tSet5", { v: v }) : tr("tSet1", { a: s[0][0], v: v });
    if (id === "chase") return r.test ? tr(r.pk === "par6" ? "tCh6" : "tCh7", { u: s[0][1], v: s[1][1] }) : tr("tChase", { s: r.start, v: v, t: r.tgt });
    if (id === "fill") return tr("tFill");
    var q = pickSpec(r).q; return tr(q[0], q[1]);
  },
  say: function (r, id) { return id === "set" ? tr("sSet") : id === "chase" ? tr("sChase") : id === "fill" ? tr("sFill") : tr("sPick"); },
  ready: function (r, id, w) {
    if (id === "set") return r.sets.every(function (s) { return w.known[s[0]] != null; });
    if (id === "chase") return w.moves.length > 0 && (r.test || !w.sw);   /* trying the switch is exploring, never graded: Check waits until the lines are parallel again */
    if (id === "fill") return nKnown(replay(r, w)) >= 8;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "set") { var bad = r.sets.filter(function (s) { return w.known[s[0]] !== s[1]; })[0]; return bad ? { kind: "set", a: bad[0], v: bad[1] } : null; }
    if (id === "fill") return nKnown(replay(r, w)) >= 8 ? null : { kind: "fill" };
    var vals = replay(r, w), reached = reachedSet(r, w), anyBr = Object.keys(vals).some(function (a) { return vals[a].br; });
    if (!reached[r.tgt]) {   /* a move was skipped: ring the angle(s) between the start and the end that have not been visited */
      var cn = [r.start], cur = r.start; (r.chain || []).forEach(function (t) { cur = MV[t][cur]; cn.push(cur); });
      w.hl = cn.filter(function (a) { return !reached[a] && !(a === r.tgt && w.sel === r.tgt); });   /* a jump straight onto the end must not ring the end itself */
      if (!w.hl.length) w.hl = [r.tgt]; return { kind: "skip" };
    }
    if (!r.test && anyBr) return { kind: "sw" };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "set") { r.sets.forEach(function (s) { w.known[s[0]] = s[1]; applySet(r, w, s[0], s[1]); }); w.sel = r.sets[r.sets.length - 1][0]; w.typ = String(r.sets[r.sets.length - 1][1]); }
    if (id === "chase") { w.sw = false; w.hl = []; w.moves = chainOf(r); w.sel = r.tgt; }
    if (id === "fill") { w.moves = fillOf(r); w.sel = r.start; w.hl = []; }
  },
  pick: function (r) { var p = pickSpec(r), o = p.o.map(trS); return { opts: o, ans: o[p.a] }; },
  truth: function (r) { return r.pk ? trS(pickSpec(r).o[pickSpec(r).a]) : r.tgt + " = " + r.ans + "°"; },
  msg: function (r, id, kind, j) {
    var w = S.w, v = r.sets[0][1], two = r.sets[1] ? r.sets[1][1] : 0, p;
    if (id === "set") return kind === "right" ? tr("rSet") : kind === "ans" ? tr("aSet") : tr("xSet", { a: j.a, v: j.v });
    if (id === "chase") {
      if (kind === "right") return r.test ? tr("rBreak", { t: r.tgt, v: r.ans, u: r.pk === "par6" ? 180 - v : v }) : tr("rChase", { t: r.tgt, s: r.start, v: v });
      if (kind === "ans") return tr("aChase");
      return tr(j && j.kind === "sw" ? "xSw" : "xSkip");
    }
    if (id === "fill") return kind === "right" ? tr("rFill") : kind === "ans" ? tr("aFill") : tr("xFill");
    p = pickSpec(r);
    if (kind === "right") { w.pair = null; w.alt = r.pk === "sum"; return tr("rP_" + r.pk, r.pk === "par6" ? { u: 180 - v, v: two } : { x: "c", y: "e", v: v, w: 180 - v }); }
    if (kind === "ans") { w.pair = null; w.alt = r.pk === "sum"; return tr("ansPick"); }
    var k = p.x[S.chosen] || "xWhy";
    if (r.pk === "sum") w.alt = true;
    if (r.pk === "pair" && p.pr[S.chosen]) w.pair = p.pr[S.chosen];
    return tr(k, { a: r.start, b: r.tgt, v: v, x: w.pair ? w.pair[0] : "", y: w.pair ? w.pair[1] : "" });
  },
  hints: function (r, id) {
    var v = r.sets[0][1], t = r.pk;
    if (id === "set") return [tr("hSet1"), tr("hSet2"), tr("hSet3", { a: r.sets[0][0], v: v })];
    if (id === "chase") return [tr("hCh1", { s: r.start, t: r.tgt }), tr(r.pk === "par6" ? "hCh2b" : "hCh2"), tr(r.pk === "par6" ? "hCh3b" : "hCh3", { u: v })];
    if (id === "fill") return [tr("hFl1", { s: r.start }), tr("hFl2"), tr("hFl3")];
    return t === "why" ? [tr("hWhy1"), tr("hWhy2"), tr("hWhy3")] : t === "sum" ? [tr("hSum1"), tr("hSum2"), tr("hSum3")] : t === "pair" ? [tr("hPair1"), tr("hPair2"), tr("hPair3")] : t === "count" ? [tr("hCnt1", { v: v }), tr("hCnt2", { v: v }), tr("hCnt3", { v: v })] : [tr("hPar1"), tr("hPar2"), tr("hPar3")];
  },
  working: function (r) {
    var v = r.sets[0][1];
    if (r.fill) return [tr("wF1", { s: r.start, v: v }), tr("wF2", { v: v }), tr("wF3", { v: v, w: 180 - v })];
    if (r.pk === "par6") return [tr("wT1", { u: v, b: 180 - v }), tr("wT2", { b: 180 - v, f: r.sets[1][1] }), tr("wT3")];
    if (r.pk === "par7") return [tr("wU1", { u: v }), tr("wU2", { v: r.sets[1][1] }), tr("wU3")];
    return [tr("wS", { s: r.start, v: v }), tr("wC", { a: CORR[r.start], v: v }), tr("wO", { a: r.tgt, v: v }), tr("wA", { s: r.start, t: r.tgt })];
  },
  snap: function (r, w, id) {
    var vals = replay(r, w);
    return { angleF: vals.f ? vals.f.v : null, chainStep: w.moves.length, currentAngle: w.sel, parallelSwitch: w.sw ? "unparallel" : "parallel", cardIndex: S.i,
      known: Object.keys(vals).sort().map(function (a) { return a + "=" + vals[a].v; }).join(",") };
  },
  solve: function (r, id, w) {
    if (id === "set") this.reveal(r, id, w);
    if (id === "chase" || id === "fill") this.reveal(r, id, w);
  },
  wrong: function (r, id, w) {
    if (id === "set") { var s = r.sets[0]; w.known[s[0]] = s[1] + 10; applySet(r, w, s[0], s[1] + 10); w.sel = s[0]; w.typ = String(s[1] + 10); }
    if (id === "chase") { w.moves = [{ f: r.start, t: "tap", to: r.tgt }]; w.sel = r.tgt; }
  },
  introArt: function (g, x, y, w, h) {
    var cx = x + w / 2, a = y + h * 0.34, b = y + h * 0.72;
    gline(g, [x + 40, a], [x + w - 40, a], "#2B2F3A", 7); gline(g, [x + 40, b], [x + w - 40, b], "#2B2F3A", 7); gline(g, [cx + 80, y + 24], [cx - 80, y + h - 24], C.accent, 7);
  },
  pointer: function (kind, x, y, name, moved) { if (kind === "up" && !moved && name === "") tapAt(x, y); },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pick = isPick(id), vals = replay(r, w);
    var pw = pick ? 230 : id === "set" ? 560 : 700, px = bw - 44 - pw, fx1 = px - 24;
    drawFig(g, r, w, vals, bw, bh, 56, fx1, id);
    if (id === "set") drawKeypad(g, r, w, px);
    else if (id === "chase" || id === "fill") drawMoves(g, r, w, vals, px, id);
    else if (r.pk !== "count") drawStack(g, r, w, vals, bw - 44 - 206);
  },
  geo: function () { return { U: G.cr.U.C, L: G.cr.L.C, lab: G.lab, sel: S.w.sel, moves: S.w.moves.length }; },
  pillKeys: { sSet: 0, sChase: 0, sFill: 0, sPick: 0, mTapSet: { a: "f" }, mTapFirst: 0, mLong: 0, mKeep: { a: "d", v: 120 }, mLP: { a: "b", v: 60 }, mBreak: { a: "b", v: 104, u: 120 }, mNoVal: 0, mJump: 0, mSwOn: 0, mSwOff: 0,
    rSet: 0, rChase: { t: "d", s: "f", v: 120 }, rBreak: { t: "f", v: 100, u: 80 }, rFill: 0, xSet: { a: "f", v: 120 }, xSkip: 0, xSw: 0, xFill: 0, aSet: 0, aChase: 0, aFill: 0, ansPick: 0,
    rP_why: 0, rP_sum: 0, rP_pair: { x: "c", y: "e" }, rP_count: { v: 135, w: 45 }, rP_par6: { u: 60, v: 70 }, rP_par7: 0, xWhy: 0, xSum: { a: "e", b: "c", v: 65 }, xCorr: { x: "c", y: "g" }, xSide: { x: "c", y: "f" },
    xCount: 0, xPar6: 0, xPar7: 0, xSum180: 0, hSet1: 0, hSet2: 0, hSet3: { a: "f", v: 120 }, hCh1: { s: "f", t: "d" }, hCh2: 0, hCh2b: 0, hCh3: 0, hCh3b: { u: 120 }, hFl1: { s: "f" }, hFl2: 0, hFl3: 0,
    hWhy1: 0, hWhy2: 0, hSum1: 0, hSum2: 0, hPair1: 0, hPair2: 0, hCnt1: { v: 135 }, hCnt2: { v: 135 }, hPar1: 0, hPar2: 0, hWhy3: 0, hSum3: 0, hPair3: 0, hCnt3: { v: 135 }, hPar3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "alternate_angle_chaser" });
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
