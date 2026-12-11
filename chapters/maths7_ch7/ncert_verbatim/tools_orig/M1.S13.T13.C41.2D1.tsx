// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch7_viral_newtools/class7_ch7_two_circles_explorer.html ("Two Circles Explorer", M1.S13.T13.C44.2D1; the HTML's own id was class7_ch7_two_circles_explorer).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S13.T13.C44.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Two Circles Explorer board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Two Circles Explorer"></svg>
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
/* Two Circles Explorer · M1.S13.T13.C44.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 7 A Tale of Three Intersecting Lines.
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
var TOOL_ID = "M1.S13.T13.C44.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch7:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Two Circles Explorer
// KEY: two_circles_explorer
// PICS: hero_circles

/* NCERT Ganita Prakash Grade 7 ch 7 "A Tale of Three Intersecting Lines": two circles on a base AB (one centred at A, one at B).
   Learning object: DRAGGING THE RADII. Each circle has a handle on its outer edge; the child pulls it along the base and watches the two circles
   miss, touch or cross. Readouts: base, sum of radii, difference of radii, number of common points (a "?" until the child has moved a handle).
   Cards 1-5: predict (pick) -> set the radii (drag) -> apply the rule to new lengths (pick). Card 6: choose radii that cross, then grow B until they first touch. */
Object.assign(STR, {
  title: ["Two Circles Explorer", "दो वृत्तों की खोज", "બે વર્તુળોની શોધ"],
  blurb: ["Drag the radii. Do the circles touch, miss or cross?", "त्रिज्याएँ खींचो। वृत्त स्पर्श करते हैं, नहीं मिलते या काटते हैं?", "ત્રિજ્યા ખેંચો. વર્તુળ સ્પર્શે, મળતાં નથી કે છેદે?"],
  finishTitle: ["Circles touch, miss and cross", "वृत्त स्पर्श करते, नहीं मिलते, काटते हैं", "વર્તુળ સ્પર્શે, મળતાં નથી, છેદે છે"],
  tPickP: ["Base {b} cm, radii {a} and {c} cm. Guess: what do the circles do?", "आधार {b} सेमी, त्रिज्या {a} और {c} सेमी। अनुमान लगाओ: वृत्त क्या करेंगे?", "પાયો {b} સેમી, ત્રિજ્યા {a} અને {c} સેમી. અનુમાન કરો: વર્તુળ શું કરશે?"],
  tPickS: ["New lengths: base {b} cm, radii {a} and {c} cm. What happens?", "नई लंबाइयाँ: आधार {b} सेमी, त्रिज्या {a} और {c} सेमी। क्या होगा?", "નવી લંબાઈ: પાયો {b} સેમી, ત્રિજ્યા {a} અને {c} સેમી. શું થશે?"],
  tSet: ["Drag the handles: A = {a} cm, B = {c} cm.", "हैंडल खींचो: A = {a} सेमी, B = {c} सेमी।", "હેન્ડલ ખેંચો: A = {a} સેમી, B = {c} સેમી."],
  tCross: ["Base {b} cm. Make the circles cross in 2 points.", "आधार {b} सेमी। वृत्तों को 2 बिंदुओं पर काटने दो।", "પાયો {b} સેમી. વર્તુળોને 2 બિંદુએ છેદવા દો."],
  tTouch: ["Grow circle B from small until they first touch.", "वृत्त B को छोटे से बढ़ाओ, जब तक वे पहली बार स्पर्श करें।", "વર્તુળ B ને નાનાથી વધારો, પહેલી વાર સ્પર્શ થાય ત્યાં સુધી."],
  oMiss: ["Miss: 0 points", "नहीं मिलते: 0 बिंदु", "મળતાં નથી: 0 બિંદુ"],
  oTouch: ["Touch: 1 point", "स्पर्श करते हैं: 1 बिंदु", "સ્પર્શે છે: 1 બિંદુ"],
  oCross: ["Cross: 2 points", "काटते हैं: 2 बिंदु", "છેદે છે: 2 બિંદુ"],
  sPickP: ["Guess first. Pick one answer.", "पहले अनुमान लगाओ। एक उत्तर चुनो।", "પહેલાં અનુમાન કરો. એક જવાબ પસંદ કરો."],
  sPickS: ["Use what you found. Pick an answer.", "जो पाया उसे काम में लो। उत्तर चुनो।", "જે મળ્યું તે વાપરો. જવાબ પસંદ કરો."],
  sSet: ["Drag the handles on the line.", "रेखा पर हैंडल खींचो।", "રેખા પરના હેન્ડલ ખેંચો."],
  sCross: ["Drag the handles. Look for 2 points.", "हैंडल खींचो। 2 बिंदु ढूँढो।", "હેન્ડલ ખેંચો. 2 બિંદુ શોધો."],
  sTouch: ["Grow B slowly. Stop when they touch.", "B को धीरे-धीरे बढ़ाओ। स्पर्श पर रुको।", "B ને ધીમે વધારો. સ્પર્શ થાય ત્યારે અટકો."],
  lMiss: ["They miss. The gap is {g} cm.", "वे नहीं मिलते। फ़ासला {g} सेमी है।", "તે મળતાં નથી. અંતર {g} સેમી છે."],
  lInside: ["One circle is inside the other.", "एक वृत्त दूसरे के अंदर है।", "એક વર્તુળ બીજાની અંદર છે."],
  lTouch: ["They touch in 1 point.", "वे 1 बिंदु पर स्पर्श करते हैं।", "તે 1 બિંદુએ સ્પર્શે છે."],
  lCross: ["They cross in 2 points.", "वे 2 बिंदुओं पर काटते हैं।", "તે 2 બિંદુએ છેદે છે."],
  lTri: ["A, B and {v} make a triangle.", "A, B और {v} से त्रिभुज बना।", "A, B અને {v} થી ત્રિકોણ બન્યો."],
  rPick: ["Right! {a} + {c} = {s}, base is {b}.", "सही! {a} + {c} = {s}, आधार {b} है।", "સાચું! {a} + {c} = {s}, પાયો {b} છે."],
  mPick: ["Check the sum beside the base.", "आधार के पास योग देखो।", "પાયાની બાજુમાં સરવાળો જુઓ."],
  aPick: ["The sum {s} and the base {b} decide.", "योग {s} और आधार {b} तय करते हैं।", "સરવાળો {s} અને પાયો {b} નક્કી કરે છે."],
  rSet: ["Set! Common points: {n}.", "ठीक! उभयनिष्ठ बिंदु: {n}।", "બરાબર! સામાન્ય બિંદુ: {n}."],
  mSet: ["A is {x}, B is {y}. Need {a} and {c}.", "A = {x}, B = {y}। चाहिए {a} और {c}।", "A = {x}, B = {y}. જોઈએ {a} અને {c}."],
  aSet: ["Here: A = {a} cm, B = {c} cm.", "यह रहा: A = {a} सेमी, B = {c} सेमी।", "આ રહ્યું: A = {a} સેમી, B = {c} સેમી."],
  rCross: ["They cross in 2 points!", "वे 2 बिंदुओं पर काटते हैं!", "તે 2 બિંદુએ છેદે છે!"],
  mCross: ["You have {n} common points. Need 2.", "अभी {n} उभयनिष्ठ बिंदु हैं। 2 चाहिए।", "હાલ {n} સામાન્ય બિંદુ છે. 2 જોઈએ."],
  aCross: ["Try A = 4 and B = 5: 4 + 5 is over 7.", "A = 4, B = 5 आज़माओ: 4 + 5, 7 से अधिक है।", "A = 4, B = 5 અજમાવો: 4 + 5, 7 થી વધુ છે."],
  rTouch: ["They touch! {a} + {c} = {b}.", "वे स्पर्श करते हैं! {a} + {c} = {b}।", "તે સ્પર્શે છે! {a} + {c} = {b}."],
  mTouch: ["You have {n} common points. Need 1.", "अभी {n} उभयनिष्ठ बिंदु हैं। 1 चाहिए।", "હાલ {n} સામાન્ય બિંદુ છે. 1 જોઈએ."],
  aTouch: ["A = 2 and B = 5 touch: 2 + 5 = 7.", "A = 2, B = 5 स्पर्श करते हैं: 2 + 5 = 7।", "A = 2, B = 5 સ્પર્શે છે: 2 + 5 = 7."],
  hP1: ["Where do the circles end up?", "वृत्त कहाँ पहुँचेंगे?", "વર્તુળ ક્યાં પહોંચશે?"],
  hP2: ["Compare the base with the sum of the radii.", "आधार की तुलना त्रिज्याओं के योग से करो।", "પાયાને ત્રિજ્યાઓના સરવાળા સાથે સરખાવો."],
  hP3: ["Add {a} + {c}. Is it more than {b}?", "{a} + {c} जोड़ो। क्या यह {b} से अधिक है?", "{a} + {c} ઉમેરો. શું તે {b} કરતાં વધુ છે?"],
  hS1: ["Drag the dot at each circle's edge.", "हर वृत्त के किनारे का बिंदु खींचो।", "દરેક વર્તુળની ધારનું બિંદુ ખેંચો."],
  hS2: ["Each long tick is 1 cm.", "हर लंबा निशान 1 सेमी है।", "દરેક લાંબું નિશાન 1 સેમી છે."],
  hS3: ["Put A at {a} cm and B at {c} cm.", "A को {a} सेमी और B को {c} सेमी पर रखो।", "A ને {a} સેમી અને B ને {c} સેમી પર મૂકો."],
  hC1: ["Make both circles bigger.", "दोनों वृत्तों को बड़ा करो।", "બંને વર્તુળ મોટાં કરો."],
  hC2: ["The radii must add up to more than {b}.", "त्रिज्याओं का योग {b} से अधिक हो।", "ત્રિજ્યાઓનો સરવાળો {b} કરતાં વધુ હોય."],
  hC3: ["Try radii such as 4 and 5.", "4 और 5 जैसी त्रिज्याएँ आज़माओ।", "4 અને 5 જેવી ત્રિજ્યા અજમાવો."],
  hT1: ["Start with B small, then make it grow.", "B को छोटा रखो, फिर बढ़ाओ।", "B ને નાનું રાખો, પછી વધારો."],
  hT2: ["Watch the sum of the radii in the panel.", "पैनल में त्रिज्याओं का योग देखो।", "પેનલમાં ત્રિજ્યાઓનો સરવાળો જુઓ."],
  hT3: ["Stop when the sum is equal to the base.", "जब योग आधार के बराबर हो तब रुको।", "સરવાળો પાયા જેટલો થાય ત્યારે અટકો."],
  wSum: ["Sum of radii: {a} + {c} = {s} cm. Base: {b} cm.", "त्रिज्याओं का योग: {a} + {c} = {s} सेमी। आधार: {b} सेमी।", "ત્રિજ્યાઓનો સરવાળો: {a} + {c} = {s} સેમી. પાયો: {b} સેમી."],
  wMiss: ["Sum less than the base: they miss.", "योग आधार से कम: वृत्त नहीं मिलते।", "સરવાળો પાયાથી ઓછો: વર્તુળ મળતાં નથી."],
  wTouch: ["Sum equal to the base: they touch.", "योग आधार के बराबर: वृत्त स्पर्श करते हैं।", "સરવાળો પાયા જેટલો: વર્તુળ સ્પર્શે છે."],
  wCross: ["Sum more than the base: they cross.", "योग आधार से अधिक: वृत्त काटते हैं।", "સરવાળો પાયાથી વધુ: વર્તુળ છેદે છે."],
  wDiff: ["The difference {d} is less than the base {b}.", "अंतर {d}, आधार {b} से कम है।", "તફાવત {d}, પાયા {b} કરતાં ઓછો છે."],
  pBase: ["Base AB", "आधार AB", "પાયો AB"],
  pSum: ["Sum of radii", "त्रिज्याओं का योग", "ત્રિજ્યાઓનો સરવાળો"],
  pDiff: ["Difference", "अंतर", "તફાવત"],
  pPts: ["Common points", "उभयनिष्ठ बिंदु", "સામાન્ય બિંદુ"],
  cBase: ["AB = {b} cm", "AB = {b} सेमी", "AB = {b} સેમી"],
  cSum: ["Sum: {a} + {c} = {s} cm", "योग: {a} + {c} = {s} सेमी", "સરવાળો: {a} + {c} = {s} સેમી"],
  cGap: ["Gap: {g} cm", "फ़ासला: {g} सेमी", "અંતર: {g} સેમી"],
  tapC: ["Tap C or C′ to join A and B.", "A और B से जोड़ने के लिए C या C′ दबाओ।", "A અને B સાથે જોડવા C કે C′ ટેપ કરો."]
});

var RR = [
  { steps: ["pickP", "set", "pickS"], base: 8, a: 3, c: 5, Q: { b: 10, a: 4, c: 7 } },
  { steps: ["pickP", "set", "pickS"], base: 8, a: 2, c: 5, Q: { b: 9, a: 3, c: 4 } },
  { steps: ["pickP", "set", "pickS"], base: 8, a: 5, c: 6, Q: { b: 12, a: 5, c: 7 } },
  { steps: ["pickP", "set", "pickS"], base: 9, a: 3.5, c: 6, Q: { b: 10, a: 3.5, c: 6 } }
];
var RMAX = 7, EPS = 1e-9, OUT = ["oMiss", "oTouch", "oCross"], COL = { A: C.accent, B: C.coral }, TC_OFF = 0;
var CG = { Ax: 0, Bx: 0, by: 0, k: 40, pts: null, rA: 1, rB: 1 };
function tcCase(b, a, c) {   /* how two circles (radii a, c) centred on the ends of a base b meet: from the numbers alone */
  var s = a + c, d = Math.abs(a - c);
  if (s < b - EPS || d > b + EPS) return "miss";
  if (Math.abs(s - b) < EPS || Math.abs(d - b) < EPS) return "touch";
  return "cross";
}
function tcN(cs) { return cs === "touch" ? 1 : cs === "cross" ? 2 : 0; }
function tcSpec(r, id) { return id === "pickP" ? { b: r.base, a: r.a, c: r.c } : r.Q; }
function tcNums(sp) { return { a: fmt(sp.a), c: fmt(sp.c), s: fmt(sp.a + sp.c), b: fmt(sp.b), d: fmt(Math.abs(sp.a - sp.c)) }; }
function tcHalo(t) { t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t; }
function tcLive(r) {   /* the pill after a drag: what the two circles do now */
  var w = S.w, cs = tcCase(r.base, w.rA, w.rB);
  if (cs === "touch") say(tr("lTouch"));
  else if (cs === "cross") say(tr("lCross"));
  else if (w.rA + w.rB < r.base - EPS) say(tr("lMiss", { g: fmt(r.base - w.rA - w.rB) }));
  else say(tr("lInside"));
}
function tcRod(g, x0, y, len, k, col, label, lx, ly) {   /* a rod of len cm drawn as 1 cm blocks, so it can be counted */
  var n = Math.ceil(len - 1e-9), i;
  for (i = 0; i < n; i++) el("rect", { x: x0 + i * k, y: y - 22, width: Math.min(1, len - i) * k, height: 44, fill: col, "fill-opacity": i % 2 ? 0.28 : 0.48, stroke: col, "stroke-width": 3 }, g);
  txt(g, label, lx, ly, { size: "micro", fill: col === COL.A ? C.accentDark : C.coralDark });
}
function tcHandle(g, name, x, y, col) {   /* the grab target: drawn LAST so nothing sits on top of it */
  var h = grp(g, { "data-drag": name });
  el("circle", { cx: x, cy: y, r: 52, fill: "transparent" }, h);
  el("circle", { cx: x, cy: y, r: 27, fill: col, stroke: "#fff", "stroke-width": 5 }, h);
  el("path", { d: "M" + (x - 16) + " " + y + "l10 -9v18z M" + (x + 16) + " " + y + "l-10 -9v18z", fill: "#fff" }, h);
  return h;
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { rA: 1, rB: 1, touched: false, tri: 0, join: false, drag: "" }; },
  onStep: function (r, id, w) { w.join = false; w.tri = 0; w.drag = ""; if (id === "touch") { w.rA = 2; w.rB = 0.5; w.touched = false; } },
  onHint: function (r, id, w, rung) { if (isPick(id) && rung >= 1) w.join = true; },
  task: function (r, id) {
    if (isPick(id)) return tr(id === "pickP" ? "tPickP" : "tPickS", tcNums(tcSpec(r, id)));
    if (id === "set") return tr("tSet", { a: fmt(r.a), c: fmt(r.c) });
    return tr(id === "cross" ? "tCross" : "tTouch", { b: r.base });
  },
  say: function (r, id) { return tr(id === "pickP" ? "sPickP" : id === "pickS" ? "sPickS" : id === "set" ? "sSet" : id === "cross" ? "sCross" : "sTouch"); },
  ready: function (r, id, w) { return !!w.touched; },
  judge: function (r, id, w) {
    var cs = tcCase(r.base, w.rA, w.rB);
    if (id === "set") return Math.abs(w.rA - r.a) < EPS && Math.abs(w.rB - r.c) < EPS ? null : { x: fmt(w.rA), y: fmt(w.rB) };
    if (id === "cross") return cs === "cross" ? null : { n: tcN(cs) };
    return cs === "touch" ? null : { n: tcN(cs) };
  },
  reveal: function (r, id, w) {
    if (id === "set") { w.rA = r.a; w.rB = r.c; } else if (id === "cross") { w.rA = 4; w.rB = 5; } else { w.rA = 2; w.rB = 5; }
    w.touched = true;
  },
  pick: function (r, id) { var sp = tcSpec(r, id); return { opts: OUT.map(function (k) { return tr(k); }), ans: tr(OUT[tcN(tcCase(sp.b, sp.a, sp.c))]) }; },
  truth: function (r) { return tr(OUT[tcN(tcCase(r.Q.b, r.Q.a, r.Q.c))]); },
  msg: function (r, id, kind, j) {
    var w = S.w, n;
    if (isPick(id)) { var p = tcNums(tcSpec(r, id)); return kind === "right" ? tr("rPick", p) : kind === "ans" ? tr("aPick", p) : tr("mPick"); }
    if (id === "set") return kind === "right" ? tr("rSet", { n: tcN(tcCase(r.base, w.rA, w.rB)) }) : kind === "ans" ? tr("aSet", { a: fmt(r.a), c: fmt(r.c) }) : tr("mSet", { x: j.x, y: j.y, a: fmt(r.a), c: fmt(r.c) });
    if (id === "cross") return kind === "right" ? tr("rCross") : kind === "ans" ? tr("aCross") : tr("mCross", { n: j.n });
    return kind === "right" ? tr("rTouch", { a: fmt(w.rA), c: fmt(w.rB), b: fmt(r.base) }) : kind === "ans" ? tr("aTouch") : tr("mTouch", { n: j.n });
  },
  hints: function (r, id) {
    if (isPick(id)) { var p = tcNums(tcSpec(r, id)); return [tr("hP1"), tr("hP2"), tr("hP3", p)]; }
    if (id === "set") return [tr("hS1"), tr("hS2"), tr("hS3", { a: fmt(r.a), c: fmt(r.c) })];
    if (id === "cross") return [tr("hC1"), tr("hC2", { b: r.base }), tr("hC3")];
    return [tr("hT1"), tr("hT2"), tr("hT3")];
  },
  working: function (r) {
    var id = stepId(), sp = isPick(id) ? tcSpec(r, id) : r.Q, cs = tcCase(sp.b, sp.a, sp.c), p = tcNums(sp);
    if (!isPick(id) && r.free) return [tr("wMiss"), tr("wTouch"), tr("wCross")];
    return [tr("wSum", p), tr(cs === "miss" ? "wMiss" : cs === "touch" ? "wTouch" : "wCross")].concat(cs === "cross" ? [tr("wDiff", p)] : []);
  },
  snap: function (r, w, id) {
    var pk = isPick(id), sp = pk ? tcSpec(r, id) : { b: r.base, a: w.rA, c: w.rB };
    return { baseLen: sp.b, radiusA: sp.a, radiusB: sp.c, sumOfRadii: sp.a + sp.c, differenceOfRadii: Math.abs(sp.a - sp.c),
      points: pk ? (S.closed ? tcN(tcCase(sp.b, sp.a, sp.c)) : null) : (w.touched ? tcN(tcCase(sp.b, sp.a, sp.c)) : null), cardIndex: S.i };
  },
  solve: function (r, id, w) { if (isPick(id)) return; if (id === "set") { w.rA = r.a; w.rB = r.c; } else if (id === "cross") { w.rA = 4; w.rB = 5; } else { w.rA = 2; w.rB = 5; } w.touched = true; },
  wrong: function (r, id, w) { if (isPick(id)) return; w.rA = 1; w.rB = 1; w.touched = true; },
  introArt: function (g, x, y, w, h) {
    var cy = y + h / 2, k = 36; el("circle", { cx: x + w / 2 - 70, cy: cy, r: 3 * k, fill: COL.A, "fill-opacity": 0.12, stroke: COL.A, "stroke-width": 6 }, g);
    el("circle", { cx: x + w / 2 + 70, cy: cy, r: 3.5 * k, fill: COL.B, "fill-opacity": 0.12, stroke: COL.B, "stroke-width": 6 }, g);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), r = roundOf(); if (isPick(id)) return;
    if (kind === "down") { if (name === "A" || name === "B") { w.drag = name; TC_OFF = (name === "A" ? CG.Ax - CG.rA * CG.k : CG.Bx + CG.rB * CG.k) - x; } return; }
    if (kind === "move") {
      if (!w.drag) return;
      var xx = x + TC_OFF, v = w.drag === "A" ? (CG.Ax - xx) / CG.k : (xx - CG.Bx) / CG.k, key = w.drag === "A" ? "rA" : "rB";
      v = clampN(Math.round(v * 2) / 2, 0.5, RMAX);
      if (v !== w[key]) { w[key] = v; w.touched = true; sfx.tick(); }
      return;
    }
    if (w.drag) { w.drag = ""; tcLive(r); return; }
    if (kind === "up" && !moved && name === "" && CG.pts) {   /* a tap on a crossing point joins it to A and B */
      var i;
      for (i = 0; i < CG.pts.length; i++) if (dist([x, y], CG.pts[i]) < 58) {
        w.tri = w.tri === i + 1 ? 0 : i + 1; sfx.pop(); if (w.tri) say(tr("lTri", { v: i ? "C′" : "C" })); return;
      }
    }
  },
  geo: function () {
    var w = S.w;
    return { Ax: CG.Ax, Bx: CG.Bx, by: CG.by, k: CG.k, rA: w.rA, rB: w.rB, hA: [CG.Ax - w.rA * CG.k, CG.by], hB: [CG.Bx + w.rB * CG.k, CG.by], pts: CG.pts, tri: w.tri };
  },
  draw: function (g, bw, bh, sd) {
    var r = roundOf(), w = S.w, id = stepId(), pick = isPick(id), i;
    var sx = 44, sy = 68, PW = 360, px = bw - 40 - PW, sw = (pick ? bw - 40 : px - 24) - sx, sh = bh - sy - 28;
    var base, a, c, show;
    if (pick) { var sp = tcSpec(r, id); base = sp.b; a = sp.a; c = sp.c; show = (S.tries[id] || 0) > 0 || S.closed; }
    else { base = r.base; a = w.rA; c = w.rB; show = true; }
    var k, Ax, left = -a, right = Math.max(base + c, a + c);
    if (pick) { k = Math.min(46, (sw - 90) / (right - left)); Ax = sx + (sw - (right - left) * k) / 2 - left * k; }
    else { k = Math.min(46, (sw - 90) / (base + 2 * RMAX)); Ax = sx + sw / 2 - base * k / 2; }
    var by = pick && !show ? sy + sh * 0.68 : sy + sh / 2, Bx = Ax + base * k, PA = [Ax, by], PB = [Bx, by];
    CG.Ax = Ax; CG.Bx = Bx; CG.by = by; CG.k = k; CG.pts = null; CG.rA = a; CG.rB = c;
    var cs = tcCase(base, a, c), s = a + c, xp = [];
    paperSheet(g, sx, sy, sw, sh);
    /* the two circles, clipped to the sheet */
    if (show) {
      var cp = el("clipPath", { id: "tcClip" }, sd); el("rect", { x: sx, y: sy, width: sw, height: sh, rx: 12 }, cp);
      var cg = grp(g, { "clip-path": "url(#tcClip)" });
      el("circle", { cx: Ax, cy: by, r: a * k, fill: COL.A, "fill-opacity": 0.10, stroke: COL.A, "stroke-width": 6 }, cg);
      el("circle", { cx: Bx, cy: by, r: c * k, fill: COL.B, "fill-opacity": 0.10, stroke: COL.B, "stroke-width": 6 }, cg);
    }
    /* the base line with its centimetre ticks (the long ones are whole cm) */
    var t0 = pick ? left : -RMAX, t1 = pick ? right : base + RMAX, t, d = "";
    for (t = t0; t <= t1 + 1e-9; t += 0.5) { var X = Ax + t * k, whole = Math.abs(t - Math.round(t)) < 1e-9; d += "M" + X.toFixed(1) + " " + (by - (whole ? 15 : 8)) + "V" + (by + (whole ? 15 : 8)); }
    gline(g, [Ax + t0 * k, by], [Ax + t1 * k, by], "#9AA7B8", 3);
    el("path", { d: d, stroke: C.inkSoft, "stroke-width": 3, fill: "none" }, g);
    gline(g, PA, PB, C.ink, 8);
    if (show) {
      if (!pick) { gline(g, PA, [Ax - a * k, by], COL.A, 8); gline(g, PB, [Bx + c * k, by], COL.B, 8); }
      gline(g, [Ax, by - 10], [Ax + a * k, by - 10], COL.A, 6).setAttribute("opacity", 0.9);
      gline(g, [Bx, by + 10], [Bx - c * k, by + 10], COL.B, 6).setAttribute("opacity", 0.9);
      el("circle", { cx: Ax + a * k, cy: by - 10, r: 10, fill: "#fff", stroke: COL.A, "stroke-width": 4 }, g);
      el("circle", { cx: Bx - c * k, cy: by + 10, r: 10, fill: "#fff", stroke: COL.B, "stroke-width": 4 }, g);
      /* what the two circles do on the base line itself */
      if (cs === "miss" && s < base - EPS) {
        var g0 = Ax + a * k, g1 = Bx - c * k;
        el("rect", { x: g0, y: by - 17, width: g1 - g0, height: 34, rx: 8, fill: C.warm, "fill-opacity": 0.35, stroke: C.warm, "stroke-width": 3, "stroke-dasharray": "6 6" }, g);
        chip(g, (g0 + g1) / 2, by - 66, tr("cGap", { g: fmt(base - s) }), { size: "micro", fill: C.warmPale, stroke: C.warm, ink: C.warmDark });
      } else if (cs === "touch") {
        var tx = Math.abs(s - base) < EPS || a >= c ? Ax + a * k : Bx - c * k;
        pointDot(g, [tx, by], "T", { r: 15, fill: C.good, dx: 0, dy: -34, anchor: "middle", ink: C.goodDark });
      } else if (cs === "cross") {
        xp = circleCircle(PA, a * k, PB, c * k); CG.pts = pick ? null : xp;
        if (!pick && w.tri && xp.length) {
          var Cp = xp[w.tri - 1], cen = [(Ax + Bx + Cp[0]) / 3, (by * 2 + Cp[1]) / 3];
          el("path", { d: pathOf([PA, PB, Cp]), fill: C.goodPale, "fill-opacity": 0.85, stroke: C.ink, "stroke-width": 6, "stroke-linejoin": "round" }, g);
          [[PA, PB, base], [PA, Cp, a], [PB, Cp, c]].forEach(function (sd3) {
            var m = midP(sd3[0], sd3[1]), nv = unitP(subP(m, cen)), q = addP(m, mulP(nv, 40));
            tcHalo(txt(g, fmt(sd3[2]) + " " + tr("cm"), q[0], q[1] + 11, { size: "micro", anchor: "middle", fill: C.ink }));
          });
        }
        xp.forEach(function (p, j) {
          if (!pick) el("circle", { cx: p[0], cy: p[1], r: 30, fill: "none", stroke: C.good, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, g);
          pointDot(g, p, j ? "C′" : "C", { r: 14, fill: C.good, dx: 24, dy: j ? 46 : -20, ink: C.goodDark });
        });
      }
    }
    pointDot(g, PA, "A", { r: 13, fill: COL.A, dx: 0, dy: 64, anchor: "middle", ink: C.accentDark });
    pointDot(g, PB, "B", { r: 13, fill: COL.B, dx: 0, dy: 64, anchor: "middle", ink: C.coralDark });
    /* predict view: the two radii laid out as unit-block rods, with no circles yet */
    if (pick && !show) {
      var y1 = sy + sh * 0.2, y2 = sy + sh * 0.4, rbx = w.join ? Ax + a * k : Ax, rby = w.join ? y1 : y2;
      tcRod(g, Ax, y1, a, k, COL.A, "A: " + cmS(a), Ax, y1 - 30);
      tcRod(g, rbx, rby, c, k, COL.B, "B: " + cmS(c), rbx, w.join ? rby + 70 : rby - 30);
      if (w.join) gline(g, [Bx, by], [Bx, y1 - 26], C.ink, 4, "3 11");
    }
    /* the strip above the sheet */
    var bt = tr("cBase", { b: fmt(base) }), bwid = measure(bt, T.micro) + 34; chip(g, sx + bwid / 2, 40, bt, { size: "micro", minw: 0 });
    if (pick && show) { var st = tr("cSum", { a: fmt(a), c: fmt(c), s: fmt(s) }), sww = measure(st, T.micro) + 34; chip(g, sx + sw - sww / 2, 40, st, { size: "micro", fill: C.accentPale, stroke: C.accent, ink: C.accentDark }); }
    if (!pick) {
      var tip = cs === "cross" ? tr("tapC") : cs === "miss" && s >= base - EPS ? tr("lInside") : "";
      if (tip) txt(g, tip, sx + sw - 12, 50, { size: "micro", anchor: "end", weight: REG, fill: C.inkSoft, maxw: sw - bwid - 60 });
      /* the readouts */
      var rows = [[tr("pBase"), fmt(base) + " " + tr("cm")], [tr("pSum"), fmt(a) + " + " + fmt(c) + " = " + fmt(s) + " " + tr("cm")],
        [tr("pDiff"), fmt(Math.max(a, c)) + " − " + fmt(Math.min(a, c)) + " = " + fmt(Math.abs(a - c)) + " " + tr("cm")], [tr("pPts"), w.touched ? String(tcN(cs)) : "?"]];
      var rh = (sh - 30) / 4;
      rows.forEach(function (row, q) {
        var y = sy + q * (rh + 10), hot = q === 3;
        el("rect", { x: px, y: y, width: PW, height: rh, rx: 22, fill: hot ? C.accentPale : "#fff", stroke: hot ? C.accent : C.hair, "stroke-width": 3 }, g);
        txt(g, row[0], px + 20, y + 36, { size: "micro", weight: REG, fill: C.inkSoft, maxw: PW - 40 });
        txt(g, row[1], px + 20, y + rh - 18, { size: "prompt", fill: hot ? C.accentDark : C.ink, maxw: PW - 40, sizes: ["prompt", "label", "micro"] });
      });
      /* the two handles go LAST so nothing drawn later can sit on top of them */
      [["A", Ax - a * k, COL.A, a], ["B", Bx + c * k, COL.B, c]].forEach(function (h) {
        chip(g, clampN(h[1], sx + 90, sx + sw - 90), by - 114, h[0] + ": " + cmS(h[3]), { size: "micro", minw: 150 });
      });
      tcHandle(g, "A", Ax - a * k, by, COL.A); tcHandle(g, "B", Bx + c * k, by, COL.B);
    }
  },
  pillKeys: { sPickP: 0, sPickS: 0, sSet: 0, sCross: 0, sTouch: 0, lMiss: { g: 3.5 }, lInside: 0, lTouch: 0, lCross: 0, lTri: { v: "C′" },
    rPick: { a: 3.5, c: 6, s: 9.5, b: 9 }, mPick: 0, aPick: { s: 9.5, b: 11 }, rSet: { n: 2 }, mSet: { x: 3.5, y: 5.5, a: 3.5, c: 5.5 }, aSet: { a: 3.5, c: 5.5 },
    rCross: 0, mCross: { n: 1 }, aCross: 0, rTouch: { a: 3.5, c: 3.5, b: 7 }, mTouch: { n: 2 }, aTouch: 0,
    hP1: 0, hP2: 0, hP3: { a: 3.5, c: 5.5, b: 11 }, hS1: 0, hS2: 0, hS3: { a: 3.5, c: 5.5 }, hC1: 0, hC2: { b: 7 }, hC3: 0, hT1: 0, hT2: 0, hT3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "two_circles_explorer" });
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
