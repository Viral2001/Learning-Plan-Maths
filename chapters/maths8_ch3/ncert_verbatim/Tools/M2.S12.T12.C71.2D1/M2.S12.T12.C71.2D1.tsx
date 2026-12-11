// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch7_viral_newtools/class8_ch3_base_grouping_builder.html ("Base Grouping Builder", M2.S12.T12.C71.2D1; the HTML's own id was class8_ch3_base_grouping_builder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S12.T12.C71.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Base Grouping Builder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Base Grouping Builder"></svg>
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
/* Base Grouping Builder · M2.S12.T12.C71.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 3 A Story of Numbers.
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
var TOOL_ID = "M2.S12.T12.C71.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Base Grouping Builder
// KEY: base_grouping_builder
// PICS: hero_base_grouping

/* NCERT Ganita Prakash Grade 8 ch 3 "A Story of Numbers": the idea of a base.
   Learning object: BINS of counters. Pick the base, pour the counters into the 1s bin, then group n at a time: every n counters in a bin
   fuse into ONE counter in the next bin. Stop when every bin holds fewer than n; the counts are the number written in that base. */
Object.assign(STR, {
  title: ["Base Grouping Builder", "आधार समूह निर्माता", "આધાર જૂથ બિલ્ડર"],
  blurb: ["Pour counters, group them, read the base.", "गोटियाँ डालो, समूह बनाओ, आधार के अंक पढ़ो।", "ગોટીઓ નાખો, જૂથ બનાવો, આધારના અંક વાંચો."],
  finishTitle: ["Numbers built in different bases", "अलग-अलग आधारों में बनी संख्याएँ", "જુદા જુદા આધારમાં બનેલી સંખ્યાઓ"],
  baseW: ["Base", "आधार", "આધાર"], valueW: ["Value {v}", "मान {v}", "કિંમત {v}"],
  pour: ["Pour {t}", "{t} डालो", "{t} નાખો"], gAll: ["Group all", "सभी समूह", "બધાં જૂથ"], grp: ["Group {n}", "{n} का समूह", "{n} નું જૂથ"],
  rule: ["{n} counters fuse into 1 in the next bin.", "{n} गोटियाँ = अगले खाने में 1।", "{n} ગોટી = આગલા ખાનામાં 1."],
  tGroup: ["In base {b}, group {t} counters and read the counts.", "आधार {b} में {t} गोटियों के समूह बनाओ और गिनती पढ़ो।", "આધાર {b} માં {t} ગોટીઓનાં જૂથ બનાવો અને ગણતરી વાંચો."],
  tShow: ["In base {b}, show {t} with counters.", "आधार {b} में {t} को गोटियों से दिखाओ।", "આધાર {b} માં {t} ને ગોટીઓથી બતાવો."],
  tTry: ["In base {b}, try to keep {b} counters in one bin.", "आधार {b} में एक खाने में {b} गोटियाँ रखकर देखो।", "આધાર {b} માં એક ખાનામાં {b} ગોટી રાખી જુઓ."],
  pRead: ["Read the counts, biggest landmark first.", "गिनती पढ़ो, सबसे बड़े पड़ाव से शुरू करो।", "ગણતરી વાંચો, સૌથી મોટા સીમાચિહ્નથી શરૂ કરો."],
  pMax: ["In base {b}, most counters a bin can keep?", "आधार {b} में एक खाने में अधिकतम कितनी गोटियाँ?", "આધાર {b} માં એક ખાનામાં વધુમાં વધુ કેટલી ગોટી?"],
  pWave: ["How many counters sit in the wave bin?", "लहर वाले खाने में कितनी गोटियाँ हैं?", "લહેર વાળા ખાનામાં કેટલી ગોટી છે?"],
  pWhy: ["What happens at {b} counters in one bin?", "एक खाने में {b} गोटियाँ होने पर क्या होता है?", "એક ખાનામાં {b} ગોટી થાય ત્યારે શું થાય?"],
  oFuse: ["They fuse into 1", "मिलकर 1 बनती हैं", "મળીને 1 બને છે"], oStay: ["They stay put", "वहीं रहती हैं", "ત્યાં જ રહે છે"], oGone: ["They vanish", "गायब हो जाती हैं", "ગાયબ થઈ જાય છે"],
  sayG: ["Set base {b}, pour, then group.", "आधार {b} चुनो, गोटियाँ डालो, फिर समूह बनाओ।", "આધાર {b} પસંદ કરો, ગોટી નાખો, પછી જૂથ બનાવો."],
  sayTry: ["Press +1 on a bin until it reaches {b}.", "किसी खाने में {b} होने तक +1 दबाओ।", "કોઈ ખાનામાં {b} થાય ત્યાં સુધી +1 દબાવો."],
  sayPick: ["Look at the bins. Pick an answer.", "खानों को देखो। उत्तर चुनो।", "ખાનાં જુઓ. જવાબ પસંદ કરો."],
  mBase: ["Base {b}: {l}", "आधार {b}: {l}", "આધાર {b}: {l}"],
  mPour: ["{t} counters in the 1s bin.", "{t} गोटियाँ 1 वाले खाने में।", "{t} ગોટી 1 વાળા ખાનામાં."],
  mSetBase: ["Set the base to {b} first.", "पहले आधार {b} चुनो।", "પહેલાં આધાર {b} પસંદ કરો."],
  mPourFirst: ["Pour the counters first.", "पहले गोटियाँ डालो।", "પહેલાં ગોટી નાખો."],
  mNone: ["No bin has {n} yet.", "किसी खाने में अभी {n} नहीं हैं।", "કોઈ ખાનામાં હજી {n} નથી."],
  mGrp: ["{n} counters of {a} fuse into one {b}.", "{a} वाली {n} गोटियाँ मिलकर एक {b} बनीं।", "{a} વાળી {n} ગોટી મળીને એક {b} બની."],
  mAdd: ["{c} of {n} in the {l} bin.", "{l} वाले खाने में {n} में से {c}।", "{l} વાળા ખાનામાં {n} માંથી {c}."],
  mFull: ["{n} in one bin! Watch what happens.", "एक खाने में {n}! देखो क्या होता है।", "એક ખાનામાં {n}! જુઓ શું થાય છે."],
  mFuse: ["{n} counters fused into one {b}!", "{n} गोटियाँ मिलकर एक {b} बनीं!", "{n} ગોટી મળીને એક {b} બની!"],
  rG: ["{t} in base {b} is {d}.", "आधार {b} में {t} = {d}।", "આધાર {b} માં {t} = {d}."],
  rTry: ["Yes! {n} counters fuse into 1.", "हाँ! {n} गोटियाँ मिलकर 1 बनीं।", "હા! {n} ગોટી મળીને 1 બની."],
  rPick: ["Right! Every bin has fewer than {n}.", "सही! हर खाने में {n} से कम गोटियाँ हैं।", "સાચું! દરેક ખાનામાં {n} થી ઓછી ગોટી છે."],
  missFull: ["The {l} bin still holds {c}. Group again.", "{l} वाले खाने में अभी {c} हैं। फिर समूह बनाओ।", "{l} વાળા ખાનામાં હજી {c} છે. ફરી જૂથ બનાવો."],
  missPour: ["Pour {t} counters first.", "पहले {t} गोटियाँ डालो।", "પહેલાં {t} ગોટી નાખો."],
  missPick: ["Look at the bins again.", "खानों को फिर देखो।", "ખાનાંને ફરી જુઓ."],
  ansG: ["Here is {t} in base {b}: {d}.", "यह रहा आधार {b} में {t}: {d}।", "આ રહ્યું આધાર {b} માં {t}: {d}."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansTry: ["{n} counters fused into one.", "{n} गोटियाँ मिलकर एक बनीं।", "{n} ગોટી મળીને એક બની."],
  hG1: ["Base {b} landmarks: {l}.", "आधार {b} के पड़ाव: {l}।", "આધાર {b} ના સીમાચિહ્ન: {l}."],
  hG2: ["{n} counters make 1 in the next bin.", "{n} गोटियाँ अगले खाने में 1 बनती हैं।", "{n} ગોટી આગલા ખાનામાં 1 બને છે."],
  hG3: ["Keep grouping until every bin is under {n}.", "हर खाने में {n} से कम होने तक समूह बनाओ।", "દરેક ખાનામાં {n} થી ઓછી થાય ત્યાં સુધી જૂથ બનાવો."],
  hP1: ["Look at the count in each bin.", "हर खाने की गिनती देखो।", "દરેક ખાનાની ગણતરી જુઓ."],
  hP2: ["Start from the biggest landmark.", "सबसे बड़े पड़ाव से शुरू करो।", "સૌથી મોટા સીમાચિહ્નથી શરૂ કરો."],
  hPread: ["The {l} bin holds {c}. Read it first.", "{l} वाले खाने में {c} हैं। इसे पहले पढ़ो।", "{l} વાળા ખાનામાં {c} છે. તેને પહેલાં વાંચો."],
  hPmax: ["A bin with {n} fuses into the next one.", "{n} होते ही खाना अगले में मिल जाता है।", "{n} થતાં જ ખાનું આગલામાં મળી જાય છે."],
  hPwave: ["The wave bin is the {l} bin. Count it.", "लहर वाला खाना {l} वाला है। गिनो।", "લહેર વાળું ખાનું {l} વાળું છે. ગણો."],
  hPwhy: ["Remember what the {n} counters did.", "याद करो {n} गोटियों ने क्या किया।", "યાદ કરો {n} ગોટીએ શું કર્યું."],
  hT1: ["Press +1 on the 1s bin.", "1 वाले खाने में +1 दबाओ।", "1 વાળા ખાનામાં +1 દબાવો."],
  hT2: ["Keep pressing until it reaches {n}.", "{n} होने तक दबाते रहो।", "{n} થાય ત્યાં સુધી દબાવતા રહો."],
  hT3: ["Watch what the {n} counters do.", "देखो {n} गोटियाँ क्या करती हैं।", "જુઓ {n} ગોટી શું કરે છે."],
  wk2: ["No bin ever keeps {n} or more.", "कोई खाना {n} या अधिक नहीं रखता।", "કોઈ ખાનું {n} કે વધુ રાખતું નથી."],
  wkT: ["{n} counters make one of the next landmark.", "{n} गोटियाँ मिलकर अगले पड़ाव की एक बनती हैं।", "{n} ગોટી મળીને આગલા સીમાચિહ્નની એક બને છે."]
});

var RR = [
  { B: 5, start: 10, steps: ["g0", "pick"], T: [89], pk: "read" },
  { B: 5, start: 2, steps: ["g0", "g1", "g2"], T: [15, 50, 137] },
  { B: 3, start: 7, steps: ["g0", "pick"], T: [50], pk: "read" },
  { B: 2, start: 10, steps: ["g0", "pick"], T: [19], pk: "max" },
  { B: 5, start: 3, steps: ["g0", "pick"], T: [651], pk: "wave" },
  { B: 5, start: 5, locked: 1, steps: ["try", "pick"], T: [0], pk: "why" }
];
var BGC = [C.accent, C.good, C.warm, C.coral, C.purple];
function bgLM(b) { var a = [], p = 1, i; for (i = 0; i < 5; i++) { a.push(p); p *= b; } return a; }
function bgVal(w) { var lm = bgLM(w.base); return w.bins.reduce(function (s, c, k) { return s + c * lm[k]; }, 0); }
function bgDigits(t, b) { var d = []; while (t > 0) { d.unshift(t % b); t = Math.floor(t / b); } return d.length ? d : [0]; }   /* high -> low, no leading zeros */
function bgBinsOf(t, b) { var d = bgDigits(t, b).reverse(); while (d.length < 5) d.push(0); return d; }                 /* low -> high, five bins */
function bgDS(t, b) { return bgDigits(t, b).join(" · "); }
function bgTarget(r, id) { return id.charAt(0) === "g" ? r.T[+id.slice(1)] : 0; }
function bgRot(a, k) { k = k % a.length; return a.slice(k).concat(a.slice(0, k)); }
function bgReadOpts(d) {
  var c = [], s = d.join(" · "), i, e;
  function add(a) { var x = a.join(" · "); if (x !== s && c.indexOf(x) < 0) c.push(x); }
  add(d.slice().reverse());
  for (i = 0; i < d.length - 1; i++) if (d[i] !== d[i + 1]) { e = d.slice(); e[i] = d[i + 1]; e[i + 1] = d[i]; add(e); break; }
  for (i = d.length - 2; i >= 0; i--) if (d[i] !== d[i + 1]) { e = d.slice(); e[i] = d[i + 1]; e[i + 1] = d[i]; add(e); break; }
  e = d.slice(); e[e.length - 1] += 1; add(e);
  return [s].concat(c.slice(0, 2));
}
function bgPick(r) {
  var b = r.B, k = ENG.rounds.indexOf(r), o;
  if (r.pk === "read") { o = bgReadOpts(bgDigits(r.T[0], b)); return { opts: bgRot(o, k), ans: o[0] }; }
  if (r.pk === "max") { o = [String(b - 1), String(b), String(b + 1)]; return { opts: bgRot(o, k), ans: o[0] }; }
  if (r.pk === "wave") { o = ["1", "0", "2"]; return { opts: bgRot(o, k), ans: o[0] }; }
  o = [tr("oFuse"), tr("oStay"), tr("oGone")]; return { opts: bgRot(o, k), ans: o[0] };
}
function bgSetBase(d) {
  var w = S.w; if (roundOf().locked) return;
  w.base = clampN(w.base + d, 2, 10); w.bins = [0, 0, 0, 0, 0]; w.poured = false; w.fx = null; w.fuse = null; sfx.tick();
  say(tr("mBase", { b: w.base, l: bgLM(w.base).join(", ") }), "info");
}
function bgPour() {
  var w = S.w, r = roundOf(), t = bgTarget(r, stepId());
  if (w.poured) return;
  if (w.base !== r.B) { softMiss(tr("mSetBase", { b: r.B })); return; }
  w.bins = [t, 0, 0, 0, 0]; w.poured = true; sfx.pop(); say(tr("mPour", { t: t }), "good");
}
function bgGroupOne(k) { var w = S.w, n = w.base; if (k >= 4 || w.bins[k] < n) return false; w.bins[k] -= n; w.bins[k + 1]++; w.fx = { k: k, t0: now() }; w.groups++; return true; }
function bgSayGrp(k) { var n = S.w.base, lm = bgLM(n); say(tr("mGrp", { n: n, a: lm[k], b: lm[k + 1] }), "good"); }
function bgGroup(k) { if (bgGroupOne(k)) { sfx.pop(); tween(520); bgSayGrp(k); } }
function bgGroupAll() {
  var w = S.w, n = w.base, k;
  if (!w.poured) { softMiss(tr("mPourFirst")); return; }
  for (k = 0; k < 4; k++) if (w.bins[k] >= n) break;
  if (k >= 4) { softMiss(tr("mNone", { n: n })); return; }
  while (bgGroupOne(k)) { } sfx.pop(); tween(520); bgSayGrp(k);
}
function bgReset() { var w = S.w; w.bins = [0, 0, 0, 0, 0]; w.poured = false; w.fx = null; w.fuse = null; sfx.tick(); }
function bgAdd(k) {
  var w = S.w, n = w.base, lm = bgLM(n); if (w.fuse || k >= 4) return;
  w.bins[k]++; sfx.tick();
  if (w.bins[k] < n) { say(tr("mAdd", { c: w.bins[k], n: n, l: lm[k] }), "info"); return; }
  w.fuse = { k: k }; say(tr("mFull", { n: n }), "info");
  later(800, function () {
    var v = S.w; if (!v.fuse) return; var kk = v.fuse.k;
    v.bins[kk] -= n; v.bins[kk + 1]++; v.fused++; v.fuse = null; v.fx = { k: kk, t0: now() };
    sfx.ok(); tween(520); say(tr("mFuse", { n: n, b: lm[kk + 1] }), "good"); invalidate();
  });
}
function bgSymbol(g, k, cx, cy, s, col) {   /* the base-5 symbols: triangle, square, hexagon, circle, wave */
  if (k === 0) el("path", { d: pathOf([[cx, cy - s], [cx + s, cy + s * 0.8], [cx - s, cy + s * 0.8]]), fill: col, "stroke-linejoin": "round" }, g);
  else if (k === 1) el("rect", { x: cx - s * 0.85, y: cy - s * 0.85, width: s * 1.7, height: s * 1.7, rx: 3, fill: col }, g);
  else if (k === 2) { var h = [], i; for (i = 0; i < 6; i++) h.push(polar([cx, cy], s, i * 60)); el("path", { d: pathOf(h), fill: col, "stroke-linejoin": "round" }, g); }
  else if (k === 3) el("circle", { cx: cx, cy: cy, r: s, fill: col }, g);
  else el("path", { d: "M" + (cx - s) + " " + cy + " q" + (s / 2) + " " + (-s * 1.2) + " " + s + " 0 t" + s + " 0", fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round" }, g);
}
function bgCounters(g, x, y, w, h, c, col) {
  if (c <= 0 || h < 8) return;
  var cell = 30, cols, rows, i;
  for (; cell > 4; cell -= 1) { cols = Math.floor(w / cell); rows = Math.floor(h / cell); if (cols * rows >= c) break; }
  cols = Math.max(1, Math.floor(w / cell)); var used = Math.min(c, cols), x0 = x + (w - used * cell) / 2;
  for (i = 0; i < c; i++) {
    el("circle", { cx: x0 + (i % cols) * cell + cell / 2, cy: y + Math.floor(i / cols) * cell + cell / 2, r: Math.max(2, cell * 0.4), fill: col, stroke: cell >= 14 ? "#fff" : null, "stroke-width": cell >= 14 ? 2 : null }, g);
  }
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { base: r.start, bins: [0, 0, 0, 0, 0], poured: false, fused: 0, groups: 0, fx: null, fuse: null }; },
  onStep: function (r, id, w) { if (id.charAt(0) === "g") { w.bins = [0, 0, 0, 0, 0]; w.poured = false; w.fx = null; } },
  task: function (r, id) {
    if (id === "try") return tr("tTry", { b: r.B });
    if (isPick(id)) return tr({ read: "pRead", max: "pMax", wave: "pWave", why: "pWhy" }[r.pk], { b: r.B });
    var t = bgTarget(r, id); return tr(r.T.length > 1 || r.pk === "wave" ? "tShow" : "tGroup", { b: r.B, t: t });
  },
  say: function (r, id) { return id === "try" ? tr("sayTry", { b: r.B }) : isPick(id) ? tr("sayPick") : tr("sayG", { b: r.B }); },
  ready: function (r, id, w) { return id === "try" ? w.fused >= 1 && !w.fuse : id.charAt(0) === "g" ? w.poured : true; },
  judge: function (r, id, w) {
    if (id === "try") return null;
    var t = bgTarget(r, id), n = w.base, k;
    if (w.base !== r.B) return { kind: "base" };
    if (!w.poured || bgVal(w) !== t) return { kind: "pour", t: t };
    for (k = 0; k < 5; k++) if (w.bins[k] >= n) return { kind: "full", l: bgLM(n)[k], c: w.bins[k] };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "try") { w.bins = [0, 1, 0, 0, 0]; w.fused = Math.max(1, w.fused); w.fuse = null; return; }
    w.base = r.B; w.bins = bgBinsOf(bgTarget(r, id), r.B); w.poured = true; w.fx = null;
  },
  pick: function (r) { return bgPick(r); },
  truth: function (r) { return r.pk ? bgPick(r).ans : r.T.map(function (t) { return bgDS(t, r.B); }).join(" | "); },
  msg: function (r, id, kind, j) {
    var t = bgTarget(r, id);
    if (id === "try") return kind === "ans" ? tr("ansTry", { n: r.B }) : tr("rTry", { n: r.B });
    if (isPick(id)) return kind === "right" ? tr("rPick", { n: r.B }) : kind === "ans" ? tr("ansPick") : tr("missPick");
    if (kind === "right") return tr("rG", { t: t, b: r.B, d: bgDS(t, r.B) });
    if (kind === "ans") return tr("ansG", { t: t, b: r.B, d: bgDS(t, r.B) });
    return j && j.kind === "full" ? tr("missFull", { l: j.l, c: j.c }) : j && j.kind === "base" ? tr("mSetBase", { b: r.B }) : tr("missPour", { t: t });
  },
  hints: function (r, id, w) {
    var n = r.B;
    if (id === "try") return [tr("hT1"), tr("hT2", { n: n }), tr("hT3", { n: n })];
    if (isPick(id)) {
      var lm = bgLM(n), top = 4, h3;
      while (top > 0 && !w.bins[top]) top--;
      h3 = r.pk === "read" ? tr("hPread", { l: lm[top], c: w.bins[top] }) : r.pk === "max" ? tr("hPmax", { n: n }) : r.pk === "wave" ? tr("hPwave", { l: lm[4] }) : tr("hPwhy", { n: n });
      return [tr("hP1"), tr("hP2"), h3];
    }
    return [tr("hG1", { b: n, l: bgLM(n).join(", ") }), tr("hG2", { n: n }), tr("hG3", { n: n })];
  },
  working: function (r) {
    var n = r.B;
    if (!r.T[0]) return [tr("wkT", { n: n }), tr("wk2", { n: n })];
    var t = r.T[r.T.length - 1], lm = bgLM(n), d = bgBinsOf(t, n), parts = [], k;
    for (k = 4; k >= 0; k--) if (d[k] || k < bgDigits(t, n).length) parts.push(d[k] + " × " + lm[k]);
    return [t + " = " + parts.join(" + "), tr("wk2", { n: n })];
  },
  snap: function (r, w, id) { return { base: w.base, landmarks: bgLM(w.base), bins: w.bins.slice(), value: bgVal(w), poured: w.poured, targetCount: bgTarget(r, id) }; },
  solve: function (r, id, w) {
    if (id === "try") { w.bins = [0, 1, 0, 0, 0]; w.fused = 1; w.fuse = null; }
    else if (id.charAt(0) === "g") this.reveal(r, id, w);
  },
  wrong: function (r, id, w) { if (id.charAt(0) === "g") { w.base = r.B; w.bins = [bgTarget(r, id), 0, 0, 0, 0]; w.poured = true; } },
  introArt: function (g, x, y, w, h) { var k; for (k = 0; k < 5; k++) { el("rect", { x: x + 40 + k * 90, y: y + 100, width: 76, height: 150, rx: 12, fill: "#fff", stroke: BGC[k], "stroke-width": 4 }, g); bgCounters(g, x + 46 + k * 90, y + 130, 64, 110, 2 + k, BGC[k]); } },
  geo: function () { return { base: S.w.base, bins: S.w.bins.slice(), landmarks: bgLM(S.w.base) }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), n = w.base, lm = bgLM(n), k, i, glowAny = false;
    var panelW = 400, ax = 44, px = bw - 40 - panelW, aw = pk ? bw - 88 : px - 24 - ax, pitch = aw / 5, bwid = pitch - 14;
    var by = bh - 40 - TOUCH, hy = 88, bodyY = 144;
    var showWork = pk && (S.closed || (S.tries[id] || 0) > 0);
    var bodyBot = pk ? bh - 40 - (showWork ? 152 : 20) : by - 10, bodyH = bodyBot - bodyY;
    txt(g, tr("rule", { n: n }), ax, 68, { size: "label", weight: REG, fill: C.inkSoft, maxw: aw, sizes: ["label", "micro"] });
    var fxAge = w.fx ? now() - w.fx.t0 : 9999;
    for (k = 0; k < 5; k++) {
      var x = ax + k * pitch + 7, cx = x + bwid / 2, c = w.bins[k] || 0, col = BGC[k], full = c >= n;
      el("rect", { x: x, y: hy, width: bwid, height: 48, rx: 24, fill: "#fff", stroke: col, "stroke-width": 3 }, g);
      var ns = String(lm[k]), sym = n === 5, nsz = fitSize(ns, bwid - 24 - (sym ? 44 : 0), ["label", "micro"]), tw = measure(ns, T[nsz]) + (sym ? 44 : 0), tx = cx - tw / 2;
      if (sym) { bgSymbol(g, k, tx + 15, hy + 24, 13, col); tx += 44; }
      txt(g, ns, tx, hy + 24 + T[nsz] * 0.35, { size: nsz, fill: col });
      el("rect", { x: x, y: bodyY, width: bwid, height: bodyH, rx: 18, fill: full ? C.warmPale : "#fff", stroke: full ? C.coral : col, "stroke-width": full ? 8 : 3 }, g);
      txt(g, String(c), cx, bodyY + 40, { size: "label", anchor: "middle", fill: c ? col : C.inkSoft, maxw: bwid - 16, sizes: ["label", "micro"] });
      bgCounters(g, x + 10, bodyY + 54, bwid - 20, bodyH - 62, c, col);
      if (!pk) {
        if (id === "try") bbtn(g, "add" + k, "add one", x, by, bwid, TOUCH, "+1", (function (kk) { return function () { bgAdd(kk); }; })(k), { kind: "ghost", size: "prompt", disabled: S.closed || k >= 4 || !!w.fuse });
        else bbtn(g, "grp" + k, "group", x, by, bwid, TOUCH, tr("grp", { n: n }), (function (kk) { return function () { bgGroup(kk); }; })(k), { kind: full ? "primary" : "ghost", size: "label", disabled: S.closed || !full || k >= 4 });
      } else if (showWork) {
        var y0 = bodyBot + 10;
        el("rect", { x: x, y: y0, width: bwid, height: 84, rx: 16, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
        txt(g, c + " × " + lm[k], cx, y0 + 34, { size: "micro", anchor: "middle", fill: C.ink, maxw: bwid - 14, sizes: ["micro"] });
        txt(g, "= " + (c * lm[k]), cx, y0 + 70, { size: "micro", anchor: "middle", fill: col, maxw: bwid - 14, sizes: ["micro"] });
      }
    }
    if (showWork) {
      var parts = [], tot = 0;
      for (k = 4; k >= 0; k--) { var v = (w.bins[k] || 0) * lm[k]; tot += v; if (v) parts.push(String(v)); }
      txt(g, parts.join(" + ") + " = " + tot, ax + aw / 2, bodyBot + 10 + 84 + 40, { size: "label", anchor: "middle", fill: C.goodDark, maxw: aw, sizes: ["label", "micro"] });
    }
    if (fxAge < 520) {   /* n counters fly from the bin they left to the one they fused into */
      var f = ease(fxAge / 520), x1 = ax + w.fx.k * pitch + 7 + bwid / 2, x2 = x1 + pitch, yy = bodyY + bodyH / 2;
      for (i = 0; i < Math.min(n, 10); i++) el("circle", { cx: x1 + (x2 - x1) * f + (i % 3 - 1) * 16, cy: yy + (Math.floor(i / 3) - 1) * 16 - Math.sin(f * Math.PI) * 30, r: 9, fill: BGC[w.fx.k], stroke: "#fff", "stroke-width": 2, "pointer-events": "none" }, g);
    }
    if (!pk) {
      txt(g, tr("baseW"), px, 54, { size: "micro", weight: REG, fill: C.inkSoft });
      txt(g, tr("valueW", { v: bgVal(w) }), px + panelW, 54, { size: "micro", weight: REG, anchor: "end", fill: C.inkSoft, maxw: 250, sizes: ["micro"] });
      stepper(g, "base", px, 70, panelW, TOUCH, tr("baseW") + " " + n, function () { bgSetBase(-1); }, function () { bgSetBase(1); }, { off: S.closed || !!r.locked, minusOff: n <= 2, plusOff: n >= 10 });
      if (id === "try") {
        bbtn(g, "reset", "Reset", px, 186, panelW, TOUCH, tr("reset"), bgReset, { kind: "ghost", size: "prompt", disabled: S.closed || (!w.bins.some(function (v) { return v; }) && !w.fuse) });
      } else {
        var t = bgTarget(r, id);
        bbtn(g, "pour", "pour", px, 186, panelW, TOUCH, tr("pour", { t: t }), bgPour, { kind: "primary", size: "prompt", disabled: S.closed || w.poured });
        bbtn(g, "gall", "group all", px, 302, 194, TOUCH, tr("gAll"), bgGroupAll, { kind: "ghost", size: "label", disabled: S.closed || !w.poured });
        bbtn(g, "reset", "Reset", px + 206, 302, 194, TOUCH, tr("reset"), bgReset, { kind: "ghost", size: "label", disabled: S.closed || !w.poured });
      }
    }
  },
  pillKeys: { sayG: { b: 5 }, sayTry: { b: 5 }, sayPick: 0, mBase: { b: 10, l: "1, 10, 100, 1000, 10000" }, mPour: { t: 651 }, mSetBase: { b: 5 }, mPourFirst: 0, mNone: { n: 5 },
    mGrp: { n: 5, a: 125, b: 625 }, mAdd: { c: 4, n: 5, l: 125 }, mFull: { n: 5 }, mFuse: { n: 5, b: 625 }, rG: { t: 137, b: 5, d: "1 · 0 · 2 · 2" }, rTry: { n: 5 }, rPick: { n: 5 },
    missFull: { l: 625, c: 12 }, missPour: { t: 651 }, missPick: 0, ansG: { t: 137, b: 5, d: "1 · 0 · 2 · 2" }, ansPick: 0, ansTry: { n: 5 },
    hG1: { b: 5, l: "1, 5, 25, 125, 625" }, hG2: { n: 5 }, hG3: { n: 5 }, hP1: 0, hP2: 0, hPread: { l: 625, c: 1 }, hPmax: { n: 5 }, hPwave: { l: 625 }, hPwhy: { n: 5 },
    hT1: 0, hT2: { n: 5 }, hT3: { n: 5 } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "base_grouping_builder" });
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
