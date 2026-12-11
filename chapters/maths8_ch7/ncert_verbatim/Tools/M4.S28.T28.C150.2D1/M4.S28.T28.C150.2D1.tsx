// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch7_viral_newtools/class8_ch7_unit_bridge.html ("Unit Bridge", M4.S28.T28.C150.2D1; the HTML's own id was class8_ch7_unit_bridge).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S28.T28.C150.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Unit Bridge board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Unit Bridge"></svg>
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
/* Unit Bridge · M4.S28.T28.C150.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 7 Proportional Reasoning.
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
var TOOL_ID = "M4.S28.T28.C150.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch7:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Unit Bridge
// KEY: unit_bridge
// PICS: hero_bridge

/* NCERT Ganita Prakash Grade 8 ch 7 (Proportional Reasoning), "Converting Units": a unit conversion is a proportion.
   Learning object: the BRIDGE. Pick the reference line that links the two units, put it on the bridge, press x or / and drag the amount across.
   A conversion used the wrong way round lands far from the expected size. The Rule of Three bridge opens only when both ratios use one unit. */
Object.assign(STR, {
  title: ["Unit Bridge", "इकाई सेतु", "એકમ સેતુ"],
  blurb: ["Cross the bridge. Change units. Keep the ratio.", "पुल पार करो। इकाई बदलो। अनुपात वही रखो।", "પુલ પાર કરો. એકમ બદલો. ગુણોત્તર એ જ રાખો."],
  finishTitle: ["Units converted, proportions solved", "इकाइयाँ बदलीं, समानुपात हल हुए", "એકમ બદલ્યા, સમપ્રમાણ ઉકેલ્યા"],
  /* units: symbol, singular, full name */
  u_ha: ["ha", "हे.", "હે."], u_ac: ["acres", "एकड़", "એકર"], u_ac1: ["acre", "एकड़", "એકર"], u_m2: ["m²", "मी²", "મી²"], u_ft2: ["ft²", "फुट²", "ફૂટ²"],
  u_m: ["m", "मी", "મી"], u_ft: ["ft", "फुट", "ફૂટ"], u_t: ["t", "टन", "ટન"],
  n_ha: ["hectares", "हेक्टेयर", "હેક્ટર"], n_ha1: ["hectare", "हेक्टेयर", "હેક્ટર"], n_ac: ["acres", "एकड़", "એકર"], n_ac1: ["acre", "एकड़", "એકર"],
  n_m2: ["square metres", "वर्ग मीटर", "ચોરસ મીટર"], n_ft2: ["square feet", "वर्ग फुट", "ચોરસ ફૂટ"], n_t: ["tonnes", "टन", "ટન"], n_inr: ["rupees", "रुपये", "રૂપિયા"],
  /* the reference card */
  hLen: ["Length", "लंबाई", "લંબાઈ"], hArea: ["Area", "क्षेत्रफल", "ક્ષેત્રફળ"], hVol: ["Volume", "आयतन", "ઘનફળ"],
  ln0: ["1 m = 3.281 ft", "1 मी = 3.281 फुट", "1 મી = 3.281 ફૂટ"],
  ln1: ["1 m² = 10.764 ft²", "1 मी² = 10.764 फुट²", "1 મી² = 10.764 ફૂટ²"],
  ln2: ["1 acre = 43,560 ft²", "1 एकड़ = 43,560 फुट²", "1 એકર = 43,560 ફૂટ²"],
  ln3: ["1 ha = 10,000 m²", "1 हे. = 10,000 मी²", "1 હે. = 10,000 મી²"],
  ln4: ["1 ha = 2.471 acres", "1 हे. = 2.471 एकड़", "1 હે. = 2.471 એકર"],
  ln5: ["1 mL = 1 cc", "1 मिली = 1 cc", "1 મિલી = 1 cc"],
  ln6: ["1 L = 1,000 mL", "1 ली = 1,000 मिली", "1 લિ = 1,000 મિલી"],
  /* the six cards */
  q1: ["Convert 2 hectares to acres.", "2 हेक्टेयर को एकड़ में बदलो।", "2 હેક્ટરને એકરમાં ફેરવો."],
  q2: ["Convert 5 acres to square feet.", "5 एकड़ को वर्ग फुट में बदलो।", "5 એકરને ચોરસ ફૂટમાં ફેરવો."],
  q3: ["Convert a 100 m by 50 m plot to hectares.", "100 मी × 50 मी के भूखंड को हेक्टेयर में बदलो।", "100 મી × 50 મીના પ્લોટને હેક્ટરમાં ફેરવો."],
  q4: ["Find the area of a 200 ft by 500 ft plot in acres.", "200 फुट × 500 फुट के भूखंड का क्षेत्रफल एकड़ में निकालो।", "200 ફૂટ × 500 ફૂટના પ્લોટનું ક્ષેત્રફળ એકરમાં શોધો."],
  q5: ["Find the manure for that plot if 1 acre needs 10 tonnes.", "उस भूखंड के लिए खाद निकालो, यदि 1 एकड़ को 10 टन चाहिए।", "1 એકરને 10 ટન જોઈએ, તો તે પ્લોટ માટે ખાતર શોધો."],
  q6: ["Find the cost of 2400 square feet if 1 acre costs ₹1,500,000.", "2400 वर्ग फुट की कीमत निकालो, यदि 1 एकड़ ₹1,500,000 का है।", "1 એકર ₹1,500,000નો હોય, તો 2400 ચોરસ ફૂટની કિંમત શોધો."],
  tPickS: ["Pick the line that links them.", "उन्हें जोड़ने वाली पंक्ति चुनो।", "તેમને જોડતી લીટી પસંદ કરો."],
  tAreaS: ["First find the plot area.", "पहले भूखंड का क्षेत्रफल निकालो।", "પહેલાં પ્લોટનું ક્ષેત્રફળ શોધો."],
  tLine: ["Which line links the two units?", "कौन-सी पंक्ति दोनों इकाइयों को जोड़ती है?", "કઈ લીટી બંને એકમોને જોડે છે?"],
  tCross: ["Drag {a} across the bridge to get {n}.", "{a} को पुल पार खींचो और {n} पाओ।", "{a} ને પુલ પાર ખેંચો અને {n} મેળવો."],
  tRule: ["Rule of Three: find the missing number.", "त्रैराशिक: लुप्त संख्या निकालो।", "ત્રિરાશિ: ખૂટતી સંખ્યા શોધો."],
  tWhy1: ["Why is the number of acres more than 2?", "एकड़ की संख्या 2 से अधिक क्यों है?", "એકરની સંખ્યા 2 કરતાં વધુ કેમ છે?"],
  tWhy2: ["Why is the number of ft² so big?", "फुट² की संख्या इतनी बड़ी क्यों है?", "ફૂટ²ની સંખ્યા આટલી મોટી કેમ છે?"],
  oHaBig: ["Ha is bigger", "हे. बड़ा है", "હે. મોટો છે"], oAcBig: ["Acre is bigger", "एकड़ बड़ा है", "એકર મોટો છે"], oSame: ["Both same size", "दोनों बराबर", "બંને સરખા"],
  oFtSmall: ["ft² is far smaller", "फुट² बहुत छोटा है", "ફૂટ² બહુ નાનો છે"], oFtBig: ["ft² is bigger", "फुट² बड़ा है", "ફૂટ² મોટો છે"],
  /* the pill */
  sLine: ["Read the card. Pick the line you need.", "कार्ड पढ़ो। ज़रूरी पंक्ति चुनो।", "કાર્ડ વાંચો. જોઈતી લીટી પસંદ કરો."],
  sCross: ["Press × or ÷, then drag across.", "× या ÷ दबाओ, फिर खींचकर पार करो।", "× કે ÷ દબાવો, પછી ખેંચીને પાર કરો."],
  sArea: ["Type the area with the keypad.", "कीपैड से क्षेत्रफल लिखो।", "કીપેડથી ક્ષેત્રફળ લખો."],
  sRule: ["Same unit in both rows. Find the ?.", "दोनों में एक-सी इकाई। ? निकालो।", "બંનેમાં સરખો એકમ. ? શોધો."],
  sWhy: ["Think about the size of each unit.", "हर इकाई के आकार के बारे में सोचो।", "દરેક એકમના માપ વિશે વિચારો."],
  rLine: ["Yes! That line links the units.", "हाँ! यह पंक्ति इकाइयों को जोड़ती है।", "હા! આ લીટી એકમોને જોડે છે."],
  mLine: ["That line does not link these units.", "यह पंक्ति इन इकाइयों को नहीं जोड़ती।", "આ લીટી આ એકમોને જોડતી નથી."],
  aLine: ["The right line is shown in green.", "सही पंक्ति हरे रंग में दिखाई है।", "સાચી લીટી લીલા રંગમાં બતાવી છે."],
  mOp: ["Press × or ÷ first.", "पहले × या ÷ दबाओ।", "પહેલાં × કે ÷ દબાવો."],
  mLand: ["{a} → {b}. Press Check.", "{a} → {b}। जाँचें दबाओ।", "{a} → {b}. તપાસો દબાવો."],
  rCross: ["{a} = {b}. Well crossed!", "{a} = {b}। पुल पार हो गया!", "{a} = {b}. પુલ પાર થઈ ગયો!"],
  aCross: ["{a} {op} {r} = {b}", "{a} {op} {r} = {b}", "{a} {op} {r} = {b}"],
  mMore: ["1 {big} is bigger than 1 {small}. Expect more.", "1 {big} 1 {small} से बड़ा है। संख्या बढ़ेगी।", "1 {big}, 1 {small} કરતાં મોટો. સંખ્યા વધશે."],
  mLess: ["1 {big} is bigger than 1 {small}. Expect less.", "1 {big} 1 {small} से बड़ा है। संख्या घटेगी।", "1 {big}, 1 {small} કરતાં મોટો. સંખ્યા ઘટશે."],
  rArea: ["Area = {a} {u}. Now cross the bridge.", "क्षेत्रफल = {a} {u}। अब पुल पार करो।", "ક્ષેત્રફળ = {a} {u}. હવે પુલ પાર કરો."],
  mAdd: ["Area is length × width, not a sum.", "क्षेत्रफल = लंबाई × चौड़ाई, जोड़ नहीं।", "ક્ષેત્રફળ = લંબાઈ × પહોળાઈ, સરવાળો નહીં."],
  mArea: ["Not yet. Multiply length by width.", "अभी नहीं। लंबाई × चौड़ाई करो।", "હજી નહીં. લંબાઈ × પહોળાઈ કરો."],
  aArea: ["{l} × {w} = {a} {u}", "{l} × {w} = {a} {u}", "{l} × {w} = {a} {u}"],
  rRule: ["Right! About {x}. Proportion solved!", "सही! लगभग {x}। समानुपात हल हुआ!", "સાચું! લગભગ {x}. સમપ્રમાણ ઉકેલાયું!"],
  mMix: ["Too big. Both ratios need one unit.", "बहुत बड़ा। एक ही इकाई में लाओ।", "બહુ મોટું. એક જ એકમમાં લાવો."],
  mSmall: ["Too small. Check the ratio again.", "बहुत छोटा। अनुपात फिर देखो।", "બહુ નાનું. ગુણોત્તર ફરી જુઓ."],
  mNear: ["Not within 1% yet. Recheck the sum.", "अभी 1% के भीतर नहीं। फिर जाँचो।", "હજી 1% ની અંદર નથી. ફરી તપાસો."],
  aRule: ["{b} × {c} ÷ {a} = {x}", "{b} × {c} ÷ {a} = {x}", "{b} × {c} ÷ {a} = {x}"],
  rWhy: ["Yes! Unit size and number go opposite.", "हाँ! इकाई का आकार और संख्या उलटे चलते हैं।", "હા! એકમનું માપ અને સંખ્યા ઉલટાં ચાલે છે."],
  mWhy: ["Compare the sizes of the two units.", "दोनों इकाइयों के आकार की तुलना करो।", "બંને એકમોના માપની સરખામણી કરો."],
  aWhy: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: three rungs per step */
  hL1: ["Which two units does this card connect?", "यह कार्ड कौन-सी दो इकाइयाँ जोड़ता है?", "આ કાર્ડ કયા બે એકમોને જોડે છે?"],
  hL2: ["Find the line that has both units.", "वह पंक्ति ढूँढो जिसमें दोनों इकाइयाँ हैं।", "બંને એકમો હોય તે લીટી શોધો."],
  hL3: ["Look for the line with {a} and {b}.", "{a} और {b} वाली पंक्ति देखो।", "{a} અને {b} વાળી લીટી જુઓ."],
  hC1: ["Is the new unit bigger or smaller?", "नई इकाई बड़ी है या छोटी?", "નવો એકમ મોટો છે કે નાનો?"],
  hC2: ["Smaller unit, bigger number.", "छोटी इकाई, बड़ी संख्या।", "નાનો એકમ, મોટી સંખ્યા."],
  hC3: ["Press {op} {r}, then drag across.", "{op} {r} दबाओ, फिर खींचकर पार करो।", "{op} {r} દબાવો, પછી ખેંચીને પાર કરો."],
  hA1: ["What shape is the plot? Find its area.", "भूखंड किस आकार का है? क्षेत्रफल निकालो।", "પ્લોટ કેવો આકાર છે? ક્ષેત્રફળ શોધો."],
  hA2: ["Area is length × width.", "क्षेत्रफल = लंबाई × चौड़ाई।", "ક્ષેત્રફળ = લંબાઈ × પહોળાઈ."],
  hA3: ["Multiply {l} × {w} and type it.", "{l} × {w} करके लिखो।", "{l} × {w} કરીને લખો."],
  hR1: ["Do both ratios use the same unit now?", "क्या दोनों अनुपातों में अब एक ही इकाई है?", "શું હવે બંને ગુણોત્તરમાં એક જ એકમ છે?"],
  hR2: ["Scale the top row to match the bottom.", "ऊपर की पंक्ति को नीचे की जैसी बनाओ।", "ઉપરની હરોળને નીચેની જેવી બનાવો."],
  hR3: ["Work out {b} × {c} ÷ {a}.", "{b} × {c} ÷ {a} निकालो।", "{b} × {c} ÷ {a} શોધો."],
  hW1: ["Compare the two unit sizes.", "दोनों इकाइयों के आकार की तुलना करो।", "બંને એકમોનાં માપની સરખામણી કરો."],
  hW2: ["Which unit is bigger: {a} or {b}?", "कौन-सी इकाई बड़ी है: {a} या {b}?", "કયો એકમ મોટો છે: {a} કે {b}?"],
  hW3: ["A smaller unit needs a bigger number.", "छोटी इकाई के लिए बड़ी संख्या चाहिए।", "નાના એકમ માટે મોટી સંખ્યા જોઈએ."],
  /* the hint card (working) */
  wLine: ["Pick the line that links the units: {l}.", "इकाइयों को जोड़ने वाली पंक्ति चुनो: {l}।", "એકમોને જોડતી લીટી પસંદ કરો: {l}."],
  wCross: ["Multiply or divide by it: {a} {op} {r} = {b}.", "उससे गुणा या भाग करो: {a} {op} {r} = {b}।", "તેનાથી ગુણો કે ભાગો: {a} {op} {r} = {b}."],
  wArea: ["Area = {l} × {w} = {a} {u}.", "क्षेत्रफल = {l} × {w} = {a} {u}।", "ક્ષેત્રફળ = {l} × {w} = {a} {u}."],
  wRule: ["Now both ratios use one unit, so the Rule of Three works: {x}.", "अब दोनों अनुपातों में एक इकाई है, इसलिए त्रैराशिक लगता है: {x}।", "હવે બંને ગુણોત્તરમાં એક એકમ છે, તેથી ત્રિરાશિ લાગે: {x}."],
  wSize: ["A bigger unit needs fewer of itself; a smaller unit needs more.", "बड़ी इकाई कम गिनती में, छोटी इकाई ज़्यादा गिनती में।", "મોટો એકમ ઓછી સંખ્યામાં, નાનો એકમ વધુ સંખ્યામાં."],
  /* board words */
  areaEq: ["Area =", "क्षेत्रफल =", "ક્ષેત્રફળ ="], ruleW: ["Rule of Three", "त्रैराशिक", "ત્રિરાશિ"], tol: ["Within 1% is fine.", "1% के भीतर ठीक है।", "1% ની અંદર ચાલે."]
});

/* the reference card: 1 a = r b */
var LN = [
  { a: "m", b: "ft", r: 3.281 }, { a: "m2", b: "ft2", r: 10.764 }, { a: "ac", b: "ft2", r: 43560 }, { a: "ha", b: "m2", r: 10000 },
  { a: "ha", b: "ac", r: 2.471 }, { a: "ml", b: "cc", r: 1 }, { a: "l", b: "ml", r: 1000 }
];
var CARD = [["hLen", [0]], ["hArea", [1, 2, 3, 4]], ["hVol", [5, 6]]];
var USZ = { ha: 107639.1, ac: 43560, m2: 10.7639, ft2: 1 };   /* how big one unit is, in ft², for the size check */
/* the six cards of the plan. from -> to is crossed with line `line`; d = the two wrong lines on offer; rot turns the order of the three lines */
var RR = [
  { q: "q1", amt: 2, from: "ha", to: "ac", line: 4, dp: 3, d: [3, 2], rot: 0, steps: ["pickline", "cross", "pickwhy"], why: { t: "tWhy1", o: ["oHaBig", "oAcBig", "oSame"], a: 0 } },
  { q: "q2", amt: 5, from: "ac", to: "ft2", line: 2, dp: 0, d: [4, 1], rot: 1, steps: ["pickline", "cross", "pickwhy"], why: { t: "tWhy2", o: ["oFtSmall", "oFtBig", "oSame"], a: 0 } },
  { q: "q3", plot: [100, 50, "m"], cell: 10, area: 5000, amt: 5000, from: "m2", to: "ha", line: 3, dp: 1, d: [4, 1], rot: 2, steps: ["area", "pickline", "cross"] },
  { q: "q4", plot: [500, 200, "ft"], cell: 100, area: 100000, amt: 100000, from: "ft2", to: "ac", line: 2, dp: 2, d: [0, 1], rot: 0, steps: ["area", "pickline", "cross"] },
  { q: "q5", amt: 100000, from: "ft2", to: "ac", line: 2, dp: 2, d: [3, 4], rot: 1, steps: ["pickline", "cross", "rule"], rule: { a1: 1, u1: "ac", b1: 10, bu: "t", a2: 100000, u2: "ft2", cross: 2 } },
  { q: "q6", amt: 1, from: "ac", to: "ft2", line: 2, dp: 0, d: [0, 4], rot: 2, steps: ["pickline", "cross", "rule"], rule: { a1: 1, u1: "ac", b1: 1500000, bu: "inr", a2: 2400, u2: "ft2", cross: 1 } }
];
RR.forEach(function (r) { r.op = LN[r.line].a === r.from ? "x" : "d"; });
var BG = { x: 0, y: 0 }, G = { lc: 0, rc: 0, ty: 0, rbx: 0 };

/* ---- numbers and words ---- */
function numf(n, dp) {   /* a fixed number of decimals with thousands commas; a tiny non-zero value keeps two significant digits instead of rounding to 0 */
  var v = +n, s;
  if (v >= 1e9) return (v / 1e9).toFixed(1) + " bn";
  s = v.toFixed(dp);
  if (v !== 0 && +s === 0) s = v.toPrecision(2);
  var p = s.split("."); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ","); return p.join(".");
}
function groupTyped(s) { var p = s.split("."); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ","); return p.join("."); }
function unitS(u, n) { return tr("u_" + u + (n === 1 && STR["u_" + u + "1"] ? "1" : "")); }
function nameS(u, n) { return tr("n_" + u + (n === 1 && STR["n_" + u + "1"] ? "1" : "")); }
function amtS(n, u, dp) { return numf(n, dp || 0) + " " + unitS(u, n); }
function lineS(i) { return tr("ln" + i); }
function ratioOf(r) { return LN[r.line].r; }
function crossVal(r, op) { return op === "x" ? r.amt * ratioOf(r) : r.amt / ratioOf(r); }
function landedS(r, w) { return amtS(crossVal(r, w.op), r.to, r.dp); }
function opSym(op) { return op === "x" ? "×" : "÷"; }
function ordLines(r) { var b = [r.line, r.d[0], r.d[1]], o = [], i; for (i = 0; i < 3; i++) o.push(b[(i + r.rot) % 3]); return o; }
function ruleAns(r) {   /* b1 : a1 :: x : a2, with the crossing term converted */
  var R1 = r.rule, cv = crossVal(r, r.op), a1 = R1.cross === 1 ? cv : R1.a1, a2 = R1.cross === 2 ? cv : R1.a2;
  return R1.b1 * a2 / a1;
}
function ruleX(r, x) { return r.rule.bu === "inr" ? "₹" + numf(x, 0) : numf(x, 0) + " " + unitS(r.rule.bu, x); }
function finalS(r) {
  if (r.rule) return ruleX(r, ruleAns(r));
  return amtS(crossVal(r, r.op), r.to, r.dp);
}
function bigSmall(r) { return USZ[r.from] > USZ[r.to] ? { more: true, big: r.from, small: r.to } : { more: false, big: r.to, small: r.from }; }

/* ---- drawing helpers ---- */
function cardDraw(g, x, y, w, h, sel, ok) {   /* the reference card: three groups of lines. sel = a line to mark (blue), ok = a line to mark green */
  card(g, x, y, w, h, { fill: "#fff", r: 22 });
  var hdr = 38, pitch = Math.min(48, (h - 16 - 3 * hdr) / 7), yy = y + 8, i, k;
  CARD.forEach(function (grpc) {
    txt(g, tr(grpc[0]), x + 22, yy + 29, { size: "micro", fill: C.inkSoft, maxw: w - 44 }); yy += hdr;
    grpc[1].forEach(function (li) {
      var hot = li === sel, good = li === ok;
      if (hot || good) el("rect", { x: x + 10, y: yy + 2, width: w - 20, height: pitch - 4, rx: 12, fill: good ? C.goodPale : C.accentPale, stroke: good ? C.good : C.accent, "stroke-width": 3 }, g);
      txt(g, lineS(li), x + 22, yy + pitch / 2 + 11, { size: "micro", weight: hot || good ? BOLD : REG, fill: good ? C.goodDark : hot ? C.accentDark : C.ink, maxw: w - 44 });
      yy += pitch;
    });
  });
}
function padlock(g, cx, cy, open, col) {
  el("path", { d: "M" + (cx - 9) + " " + (cy - 4) + " v-10 a9 9 0 0 1 18 0" + (open ? "" : " v10"), fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, g);
  el("rect", { x: cx - 16, y: cy - 4, width: 32, height: 26, rx: 6, fill: col }, g);
}
function chipSeq(g, x, cy, items) {   /* chips laid left to right from x; returns the x after the last */
  var gap = 12, i, ws = items.map(function (it) { return it.gap != null ? it.gap : Math.max(it.minw || 0, measure(it.t, T.micro) + 34); });
  for (i = 0; i < items.length; i++) {
    var it = items[i];
    if (it.gap != null) { if (it.t) txt(g, it.t, x + it.gap / 2, cy + 11, { size: "label", anchor: "middle", fill: C.ink }); }
    else chip(g, x + ws[i] / 2, cy, it.t, it.o || {});
    x += ws[i] + gap;
  }
  return x;
}
function amountChip(g, cx, cy, tw, th, num, unit, o) {   /* the amount that travels: the number big, the unit under it */
  o = o || {};
  el("rect", { x: cx - tw / 2 + 3, y: cy - th / 2 + 6, width: tw, height: th, rx: 20, fill: "#1D2330", "fill-opacity": 0.13 }, g);
  el("rect", { x: cx - tw / 2, y: cy - th / 2, width: tw, height: th, rx: 20, fill: o.fill || "#fff", stroke: o.stroke || C.accent, "stroke-width": 4 }, g);
  txt(g, num, cx, cy - 10, { size: "prompt", anchor: "middle", fill: o.ink || C.accentDark, maxw: tw - 26, sizes: ["prompt", "label", "micro"] });
  txt(g, unit, cx, cy + 40, { size: "micro", anchor: "middle", fill: o.ink || C.accentDark, weight: REG, maxw: tw - 20 });
}
function bridgeDraw(g, x, y, w, bankH, r, wst, id) {   /* labels at y..y+44, banks below; returns nothing, fills G */
  var bankW = clampN(w * 0.27, 180, 250), top = y + 44, lx = x, rx = x + w - bankW, tokW = bankW - 16, tokH = 104;
  var lc = lx + bankW / 2, rc = rx + bankW / 2, ty = top + 56, t = wst.t || 0, cx, placed = id !== "pickline" || S.closed;
  G.lc = lc; G.rc = rc; G.ty = ty; G.rbx = rx; G.tokW = tokW; G.tokH = tokH;
  txt(g, nameS(r.from, 2), lc, y + 30, { size: "label", anchor: "middle", fill: C.accentDark, maxw: bankW });
  txt(g, nameS(r.to, 2), rc, y + 30, { size: "label", anchor: "middle", fill: C.accentDark, maxw: bankW });
  el("rect", { x: lx + bankW - 4, y: top + 124, width: rx - lx - bankW + 8, height: bankH - 124, fill: "#CFE6F7" }, g);   /* the river */
  [lx, rx].forEach(function (bx) { el("rect", { x: bx, y: top, width: bankW, height: bankH, rx: 18, fill: "#E7F3E4", stroke: "#A5CDA0", "stroke-width": 3 }, g); });
  var dx0 = lx + bankW - 10, dx1 = rx + 10, i;   /* the deck */
  el("rect", { x: dx0, y: top + 112, width: dx1 - dx0, height: 22, rx: 8, fill: "#fff", stroke: C.accentDark, "stroke-width": 3 }, g);
  for (i = 1; dx0 + i * 34 < dx1 - 8; i++) el("line", { x1: dx0 + i * 34, y1: top + 116, x2: dx0 + i * 34, y2: top + 130, stroke: C.hair, "stroke-width": 3 }, g);
  /* the ratio placed on the bridge */
  if (placed) chip(g, x + w / 2, top + 158, lineS(r.line), { size: "micro", fill: C.accentPale, stroke: C.accent, ink: C.accentDark });
  else { el("rect", { x: x + w / 2 - 78, y: top + 134, width: 156, height: 48, rx: 24, fill: "none", stroke: C.accentLight, "stroke-width": 3, "stroke-dasharray": "3 9", "stroke-linecap": "round" }, g); txt(g, "?", x + w / 2, top + 168, { size: "label", anchor: "middle", fill: C.accentLight }); }
  /* empty slots, then the amount */
  var landed = wst.landed && t >= 0.999;
  [[lc, t > 0.02], [rc, !landed]].forEach(function (s) { if (s[1]) el("rect", { x: s[0] - tokW / 2, y: ty - tokH / 2, width: tokW, height: tokH, rx: 20, fill: "none", stroke: C.accentLight, "stroke-width": 3, "stroke-dasharray": "3 9", "stroke-linecap": "round" }, g); });
  cx = lerpP([lc, ty], [rc, ty], t)[0];
  var num, unit, st = {};
  if (wst.op && wst.landed && t > 0.5) {
    var ok = wst.op === r.op;
    num = numf(crossVal(r, wst.op), r.dp); unit = unitS(r.to, crossVal(r, wst.op));
    if (S.closed && ok) st = { fill: C.goodPale, stroke: C.good, ink: C.goodDark }; else if (!ok) st = { fill: "#FDECE8", stroke: C.coral, ink: C.coralDark };
  } else { num = numf(r.amt, 0); unit = unitS(r.from, r.amt); }
  BG.x = cx;
  return function () { amountChip(g, cx, ty, tokW, tokH, num, unit, st); };   /* the caller draws it when it wants it on top */
}
function lockStrip(g, x, y, w, r, wst) {
  var R1 = r.rule, open = !!wst.landed, cv = crossVal(r, wst.op || r.op), cx = y + 41, cvS = wst.landed ? numf(cv, r.dp) : null, items = [];
  function side(which) {   /* the crossing term shows its converted value once it has landed */
    var isCross = R1.cross === which, u = which === 1 ? R1.u1 : R1.u2, n = which === 1 ? R1.a1 : R1.a2;
    if (isCross && wst.landed) return { t: cvS + " " + unitS(r.to, cv), o: { stroke: C.good, fill: C.goodPale, ink: C.goodDark } };
    return { t: numf(n, 0) + " " + unitS(u, n), o: isCross ? { stroke: C.coral, fill: "#FDECE8", ink: C.coralDark } : {} };
  }
  items.push(side(1)); items.push({ t: (R1.bu === "inr" ? "₹" + numf(R1.b1, 0) : numf(R1.b1, 0) + " " + unitS(R1.bu, R1.b1)) });
  items.push({ t: "::", gap: 44 }); items.push(side(2)); items.push({ t: "?", minw: 56, o: { stroke: C.accentLight } });
  el("rect", { x: x, y: y, width: w, height: 82, rx: 20, fill: "#fff", stroke: open ? C.good : C.hair, "stroke-width": 3, "stroke-dasharray": open ? null : "4 9" }, g);
  padlock(g, x + 44, y + 38, open, open ? C.good : C.coral);
  chipSeq(g, x + 90, cx, items);
}
function ansBox(g, x, y, w, h, text, unit, o) {   /* the box the child types into */
  o = o || {};
  el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: o.fill || "#fff", stroke: o.stroke || C.accent, "stroke-width": 5 }, g);
  var s = text ? (o.pre || "") + groupTyped(text) : "?";
  txt(g, s, x + w / 2 - (unit && text ? measure(unit, T.micro, REG) / 2 + 6 : 0), y + h / 2 + 14, { size: "prompt", anchor: "middle", fill: text ? (o.ink || C.accentDark) : C.inkSoft, maxw: w - 40 - (unit ? measure(unit, T.micro, REG) : 0), sizes: ["prompt", "label", "micro"] });
  if (unit && text) txt(g, unit, x + w / 2 + measure(s, T.prompt) / 2 + 12, y + h / 2 + 12, { size: "micro", weight: REG, fill: C.inkSoft });
}
function keypad(g, x, y) {   /* 12 keys, each 104 x 104 */
  var keys = [["7", "8", "9", "←"], ["4", "5", "6", "."], ["1", "2", "3", "0"]], i, j;
  for (i = 0; i < 3; i++) for (j = 0; j < 4; j++) (function (k) {
    bbtn(g, "key" + (k === "←" ? "back" : k === "." ? "dot" : k), k === "←" ? "delete" : k, x + j * 112, y + i * 112, 104, 104, k, function () { tapKey(k); }, { kind: k === "←" ? "warm" : "ghost", size: "prompt", disabled: S.closed, dim: false, r: 24 });
  })(keys[i][j]);
}
function tapKey(k) {
  var w = S.w, t = w.typed || "";
  if (k === "←") t = t.slice(0, -1);
  else if (k === ".") { if (t.indexOf(".") < 0) t = (t || "0") + "."; }
  else if (t.replace(".", "").length < 8) t = t === "0" ? k : t + k;
  w.typed = t; sfx.tick();
}
function typedOk(w) { var v = parseFloat(w.typed); return !!w.typed && isFinite(v) && w.typed !== "."; }

/* ---- the drag across ---- */
function slideTo(w, to) { w.slide = { t0: now(), from: w.t, to: to }; tween(420); }
function tickSlide(w) {
  if (!w.slide) return; var p = (now() - w.slide.t0) / 380;
  if (p >= 1) { w.t = w.slide.to; w.slide = null; return; }
  w.t = w.slide.from + (w.slide.to - w.slide.from) * ease(p);
}
function landNow(w) {
  var r = roundOf(); w.drag = false; w.landed = true; slideTo(w, 1); sfx.pop();
  say(tr("mLand", { a: amtS(r.amt, r.from), b: landedS(r, w) }), "info");
}
function pickOp(op) {
  var w = S.w, r = roundOf(); if (w.drag) return; w.op = op; sfx.tick();
  if (w.landed) say(tr("mLand", { a: amtS(r.amt, r.from), b: landedS(r, w) }), "info"); else say(tr("sCross"), "info");
}
function resetCross() { var w = S.w; w.op = null; w.landed = false; w.drag = false; w.slide = null; w.t = 0; sfx.tick(); say(tr("sCross"), "info"); }

/* ---- the three scenes ---- */
function drawConv(g, bw, bh, r, w, id) {
  var pick = isPick(id), top = 40, bot = bh - 34, noCard = id === "pickwhy", cardW = 392, bx = noCard ? 44 : 44 + cardW + (pick ? 20 : 24), bwid = bw - 44 - bx;
  var hasStrip = !!r.rule && id === "cross", bankH = pick ? 192 : clampN((bot - top) - 44 - 12 - 104 - (hasStrip ? 94 : 0), 188, 204);
  var sel = -1, ok = -1;
  if (id === "pickline") { if (S.closed) ok = r.line; else if (S.chosen != null) sel = ordLines(r)[S.chosen]; } else ok = r.line;
  if (!noCard) cardDraw(g, 44, top, cardW, bot - top, sel, ok);
  var yy = pick ? top + (bot - top - 44 - bankH) / 2 : top;
  var tok = bridgeDraw(g, bx, yy, bwid, bankH, r, w, id);
  if (id === "cross") {
    var by = yy + 44 + bankH + 12, bwA = 300, gap = 16, bx0 = bx + (bwid - (2 * bwA + 240 + 2 * gap)) / 2, off = S.closed;
    bbtn(g, "op:x", "multiply", bx0, by, bwA, 104, "× " + numf(ratioOf(r), ratioOf(r) % 1 ? 3 : 0), function () { pickOp("x"); }, { kind: "ghost", selected: w.op === "x", size: "prompt", disabled: off, dim: false });
    bbtn(g, "op:d", "divide", bx0 + bwA + gap, by, bwA, 104, "÷ " + numf(ratioOf(r), ratioOf(r) % 1 ? 3 : 0), function () { pickOp("d"); }, { kind: "ghost", selected: w.op === "d", size: "prompt", disabled: off, dim: false });
    bbtn(g, "reset", "Reset", bx0 + 2 * (bwA + gap), by, 240, 104, tr("reset"), resetCross, { kind: "ghost", size: "prompt", disabled: off || (!w.op && !w.landed && !w.t) });
    if (hasStrip) lockStrip(g, bx, by + 104 + 12, bwid, r, w);
    G.btnY = by;
  }
  tok();
  if (id === "cross" && !S.closed) {   /* the grab target goes LAST so nothing drawn later can sit on top of it */
    var hnd = grp(g, { "data-drag": "amt" }); el("rect", { x: BG.x - G.tokW / 2 - 6, y: G.ty - G.tokH / 2 - 6, width: G.tokW + 12, height: G.tokH + 12, rx: 22, fill: "transparent" }, hnd);
  }
}
function drawArea(g, bw, bh, r, w) {
  var kx = bw - 40 - 440, top = 40, bot = bh - 34, rx0 = 44, rw = kx - 30 - rx0, pl = r.plot, PL = pl[0], PW = pl[1], un = tr("u_" + pl[2]);
  var ansH = 84, ansY = bot - ansH, py0 = top + 50, pyMax = ansY - 22;
  var s = Math.min((rw - 190) / PL, (pyMax - py0) / PW), pw = PL * s, ph = PW * s, px = rx0 + 150 + (rw - 150 - pw) / 2, py = py0 + (pyMax - py0 - ph) / 2, i;
  el("rect", { x: px, y: py, width: pw, height: ph, fill: C.goodPale, stroke: C.good, "stroke-width": 5 }, g);
  for (i = 1; i * r.cell < PL; i++) el("line", { x1: px + i * r.cell * s, y1: py, x2: px + i * r.cell * s, y2: py + ph, stroke: "#A9D6B2", "stroke-width": 2 }, g);
  for (i = 1; i * r.cell < PW; i++) el("line", { x1: px, y1: py + i * r.cell * s, x2: px + pw, y2: py + i * r.cell * s, stroke: "#A9D6B2", "stroke-width": 2 }, g);
  txt(g, numf(PL, 0) + " " + un, px + pw / 2, py - 14, { size: "label", anchor: "middle", fill: C.ink });
  txt(g, numf(PW, 0) + " " + un, px - 16, py + ph / 2 + 11, { size: "label", anchor: "end", fill: C.ink, maxw: 140 });
  var lab = tr("areaEq"), lw = measure(lab, T.label) + 16;
  txt(g, lab, rx0, ansY + ansH / 2 + 11, { size: "label", fill: C.ink });
  ansBox(g, rx0 + lw, ansY, Math.min(440, rw - lw), ansH, w.typed, tr("u_" + r.from), S.closed ? { fill: C.goodPale, stroke: C.good, ink: C.goodDark } : null);
  keypad(g, kx, (top + bot) / 2 - 164);
}
function drawRule(g, bw, bh, r, w) {
  var kx = bw - 40 - 440, rx0 = 44, rx1 = kx - 30, rw = rx1 - rx0, R1 = r.rule, cv = crossVal(r, r.op), bwd = 250, bhd = 124, lx = rx0 + 10, rxb = rx1 - 10 - bwd, y1 = 96, y2 = 268, midx = (lx + bwd + rxb) / 2;
  padlock(g, rx0 + 36, 66, true, C.good); txt(g, tr("ruleW"), rx0 + 76, 78, { size: "label", fill: C.good, maxw: rw - 80 });
  function bx(x, y, val, cap, o) {
    o = o || {}; el("rect", { x: x, y: y, width: bwd, height: bhd, rx: 22, fill: o.fill || "#fff", stroke: o.stroke || C.accent, "stroke-width": o.sw || 4 }, g);
    txt(g, val, x + bwd / 2, y + 62, { size: "prompt", anchor: "middle", fill: o.ink || C.accentDark, maxw: bwd - 24, sizes: ["prompt", "label", "micro"] });
    txt(g, cap, x + bwd / 2, y + 106, { size: "micro", anchor: "middle", fill: C.inkSoft, weight: REG, maxw: bwd - 24 });
  }
  [y1, y2].forEach(function (y) {   /* a plank between the two boxes of a ratio */
    el("rect", { x: lx + bwd - 6, y: y + bhd / 2 - 11, width: rxb - lx - bwd + 12, height: 22, rx: 8, fill: "#fff", stroke: C.accentDark, "stroke-width": 3 }, g);
    el("circle", { cx: midx, cy: y + bhd / 2, r: 24, fill: C.accentPale, stroke: C.accent, "stroke-width": 3 }, g); txt(g, ":", midx, y + bhd / 2 + 13, { size: "prompt", anchor: "middle", fill: C.accentDark });
  });
  txt(g, "::", midx, (y1 + bhd + y2) / 2 + 14, { size: "prompt", anchor: "middle", fill: C.accentDark });
  var a1 = R1.cross === 1 ? cv : R1.a1, a2 = R1.cross === 2 ? cv : R1.a2, u1 = R1.cross === 1 ? r.to : R1.u1, u2 = R1.cross === 2 ? r.to : R1.u2, dp1 = R1.cross === 1 ? r.dp : 0, dp2 = R1.cross === 2 ? r.dp : 0;
  var gd = { stroke: C.good, fill: C.goodPale, ink: C.goodDark };
  bx(lx, y1, numf(a1, dp1), nameS(u1, a1), R1.cross === 1 ? gd : {}); bx(lx, y2, numf(a2, dp2), nameS(u2, a2), R1.cross === 2 ? gd : {});
  var inr = R1.bu === "inr";
  bx(rxb, y1, (inr ? "₹" : "") + numf(R1.b1, 0), nameS(R1.bu, R1.b1), {});
  var shown = w.typed ? (inr ? "₹" : "") + groupTyped(w.typed) : "?", okc = S.closed && !S.revealed;
  bx(rxb, y2, shown, nameS(R1.bu, 2), { stroke: okc ? C.good : C.accent, fill: okc ? C.goodPale : "#fff", ink: w.typed ? (okc ? C.goodDark : C.accentDark) : C.inkSoft, sw: 6 });
  txt(g, tr("tol"), midx, 452, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: rw - 20 });
  keypad(g, kx, (40 + bh - 34) / 2 - 164);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function () { return { op: null, t: 0, landed: false, drag: false, slide: null, typed: "" }; },
  task: function (r, id) {
    if (id === "pickline") return r.steps[0] === "pickline" ? tr(r.q) + " " + tr("tPickS") : tr("tLine");
    if (id === "area") return tr(r.q) + " " + tr("tAreaS");
    if (id === "cross") return tr("tCross", { a: amtS(r.amt, r.from), n: nameS(r.to, 2) });
    if (id === "rule") return tr("tRule");
    return tr(r.why.t);
  },
  say: function (r, id) { return tr(id === "pickline" ? "sLine" : id === "cross" ? "sCross" : id === "area" ? "sArea" : id === "rule" ? "sRule" : "sWhy"); },
  ready: function (r, id, w) { return id === "cross" ? !!(w.op && w.landed) : typedOk(w); },
  judge: function (r, id, w) {
    if (id === "cross") return w.op === r.op ? null : { k: "op" };
    var v = parseFloat(w.typed);
    if (id === "area") return v === r.area ? null : { k: v === r.plot[0] + r.plot[1] || v === 2 * (r.plot[0] + r.plot[1]) ? "add" : "other" };
    var x = ruleAns(r); if (Math.abs(v - x) <= 0.01 * x) return null; return { k: v > 5 * x ? "mix" : v < x / 5 ? "small" : "near" };
  },
  reveal: function (r, id, w) {
    if (id === "cross") { w.op = r.op; w.landed = true; w.t = 1; w.slide = null; w.drag = false; }
    if (id === "area") w.typed = String(r.area);
    if (id === "rule") w.typed = String(Math.round(ruleAns(r)));
  },
  pick: function (r, id) {
    if (id === "pickline") { var o = ordLines(r); return { opts: o.map(lineS), ans: lineS(r.line) }; }
    return { opts: r.why.o.map(function (k) { return tr(k); }), ans: tr(r.why.o[r.why.a]) };
  },
  truth: function (r) { return finalS(r); },
  msg: function (r, id, kind, j) {
    if (id === "pickline") return tr(kind === "right" ? "rLine" : kind === "ans" ? "aLine" : "mLine");
    if (id === "pickwhy") return tr(kind === "right" ? "rWhy" : kind === "ans" ? "aWhy" : "mWhy");
    if (id === "cross") {
      if (kind === "right") return tr("rCross", { a: amtS(r.amt, r.from), b: amtS(crossVal(r, r.op), r.to, r.dp) });
      if (kind === "ans") return tr("aCross", { a: numf(r.amt, 0), op: opSym(r.op), r: numf(ratioOf(r), ratioOf(r) % 1 ? 3 : 0), b: amtS(crossVal(r, r.op), r.to, r.dp) });
      var bs = bigSmall(r); return tr(bs.more ? "mMore" : "mLess", { big: unitS(bs.big, 1), small: unitS(bs.small, 1) });
    }
    if (id === "area") {
      var u = tr("u_" + r.from);
      if (kind === "right") return tr("rArea", { a: numf(r.area, 0), u: u });
      if (kind === "ans") return tr("aArea", { l: numf(r.plot[0], 0), w: numf(r.plot[1], 0), a: numf(r.area, 0), u: u });
      return tr(j && j.k === "add" ? "mAdd" : "mArea");
    }
    if (kind === "right") return tr("rRule", { x: ruleX(r, ruleAns(r)) });
    if (kind === "ans") { var R1 = r.rule, cv = crossVal(r, r.op); return tr("aRule", { b: numf(R1.b1, 0), c: numf(R1.cross === 2 ? cv : R1.a2, R1.cross === 2 ? r.dp : 0), a: numf(R1.cross === 1 ? cv : R1.a1, R1.cross === 1 ? r.dp : 0), x: ruleX(r, ruleAns(r)) }); }
    return tr(j && j.k === "mix" ? "mMix" : j && j.k === "small" ? "mSmall" : "mNear");
  },
  hints: function (r, id) {
    var bs = bigSmall(r);
    if (id === "pickline") return [tr("hL1"), tr("hL2"), tr("hL3", { a: unitS(r.from, 1), b: unitS(r.to, 1) })];
    if (id === "cross") return [tr("hC1"), tr("hC2"), tr("hC3", { op: opSym(r.op), r: numf(ratioOf(r), ratioOf(r) % 1 ? 3 : 0) })];
    if (id === "area") return [tr("hA1"), tr("hA2"), tr("hA3", { l: numf(r.plot[0], 0), w: numf(r.plot[1], 0) })];
    if (id === "rule") { var R1 = r.rule, cv = crossVal(r, r.op); return [tr("hR1"), tr("hR2"), tr("hR3", { b: numf(R1.b1, 0), c: numf(R1.cross === 2 ? cv : R1.a2, R1.cross === 2 ? r.dp : 0), a: numf(R1.cross === 1 ? cv : R1.a1, R1.cross === 1 ? r.dp : 0) })]; }
    return [tr("hW1"), tr("hW2", { a: unitS(r.from, 1), b: unitS(r.to, 1) }), tr("hW3")];
  },
  working: function (r) {
    var out = [], cv = crossVal(r, r.op);
    if (r.plot) out.push(tr("wArea", { l: numf(r.plot[0], 0), w: numf(r.plot[1], 0), a: numf(r.area, 0), u: tr("u_" + r.from) }));
    out.push(tr("wLine", { l: lineS(r.line) }));
    out.push(tr("wCross", { a: amtS(r.amt, r.from), op: opSym(r.op), r: numf(ratioOf(r), ratioOf(r) % 1 ? 3 : 0), b: amtS(cv, r.to, r.dp) }));
    if (r.rule) out.push(tr("wRule", { x: ruleX(r, ruleAns(r)) })); else if (r.why) out.push(tr("wSize"));
    return out;
  },
  snap: function (r, w, id) { return { cardIndex: S.i + 1, amount: r.amt, fromUnit: r.from, toUnit: r.to, conversion: lineS(r.line), operation: w.op, crossed: !!w.landed, typed: w.typed }; },
  solve: function (r, id, w) {
    if (id === "cross") { w.op = r.op; w.landed = true; w.t = 1; w.slide = null; }
    if (id === "area") w.typed = String(r.area);
    if (id === "rule") w.typed = String(Math.round(ruleAns(r)));
  },
  wrong: function (r, id, w) {
    if (id === "cross") { w.op = r.op === "x" ? "d" : "x"; w.landed = true; w.t = 1; w.slide = null; }
    if (id === "area" || id === "rule") w.typed = "7";
  },
  introArt: function (g, x, y, w, h) { el("rect", { x: x + w / 2 - 150, y: y + h / 2 - 20, width: 300, height: 30, rx: 10, fill: "#fff", stroke: C.accentDark, "stroke-width": 4 }, g); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(); if (id !== "cross") return;
    if (kind === "down" && name === "amt") {
      if (!w.op) { softMiss(tr("mOp")); return; }
      w.drag = true; w.slide = null; w.landed = false;
    } else if (kind === "move" && w.drag) { w.t = clampN((x - G.lc) / (G.rc - G.lc), 0, 1); }
    else if (kind === "up" || kind === "cancel") {
      if (w.drag) { if (w.t > 0.5 && kind === "up") landNow(w); else { w.drag = false; slideTo(w, 0); } }
      else if (kind === "up" && !moved && name === "" && x > G.rbx - 20) { if (!w.op) softMiss(tr("mOp")); else if (!w.landed) landNow(w); }
    }
  },
  geo: function () { var w = S.w; return { lc: G.lc, rc: G.rc, ty: G.ty, rbx: G.rbx, btnY: G.btnY, t: w.t, op: w.op, landed: w.landed }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId();
    tickSlide(w);
    if (id === "area") drawArea(g, bw, bh, r, w);
    else if (id === "rule") drawRule(g, bw, bh, r, w);
    else drawConv(g, bw, bh, r, w, id);
  },
  pillKeys: {
    sLine: 0, sCross: 0, sArea: 0, sRule: 0, sWhy: 0, rLine: 0, mLine: 0, aLine: 0, mOp: 0,
    mLand: { a: "100,000 ft²", b: "2.30 acres" }, rCross: { a: "100,000 ft²", b: "2.30 acres" }, aCross: { a: "100,000", op: "÷", r: "43,560", b: "2.30 acres" },
    mMore: { big: "acre", small: "ft²" }, mLess: { big: "acre", small: "ft²" }, rArea: { a: "100,000", u: "ft²" }, mAdd: 0, mArea: 0, aArea: { l: "500", w: "200", a: "100,000", u: "ft²" },
    rRule: { x: "₹82,645" }, mMix: 0, mSmall: 0, mNear: 0, aRule: { b: "1,500,000", c: "2,400", a: "43,560", x: "₹82,645" }, rWhy: 0, mWhy: 0, aWhy: 0,
    hL1: 0, hL2: 0, hL3: { a: "acre", b: "ft²" }, hC1: 0, hC2: 0, hC3: { op: "÷", r: "43,560" }, hA1: 0, hA2: 0, hA3: { l: "500", w: "200" }, hR1: 0, hR2: 0, hR3: { b: "1,500,000", c: "2,400", a: "43,560" },
    hW1: 0, hW2: { a: "acre", b: "ft²" }, hW3: 0
  }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "unit_bridge" });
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
