// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch6_viral_newtools/class8_ch6_pattern_regrouper.html ("Pattern Regrouper", M4.S19.T19.C165.2D1; the HTML's own id was class8_ch6_pattern_regrouper).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S19.T19.C165.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Pattern Regrouper board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Pattern Regrouper"></svg>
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
/* Pattern Regrouper · M4.S19.T19.C165.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 6 We Distribute, Yet Things Multiply.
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
var TOOL_ID = "M4.S19.T19.C165.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch6:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Pattern Regrouper
// KEY: pattern_regrouper
// PICS: hero_pattern

/* NCERT Ganita Prakash Grade 8 ch 6, "This Way or That Way": one growing pattern can be counted in several ways, each giving a different-looking
   expression, and every correct way simplifies to the same expression.
   Learning object: REGROUPING. The child drags a box (a lasso) round the pieces to make groups, reads the expression the groups give, presses Regroup
   to slide the same circles into a rectangle, types an expression and watches the step slider test it against the real count, then simplifies.
   Two patterns: circles (Step k = (k+1)x(k+1) square with one corner missing = k(k+2)) and square tiles (a frame round an empty square = 4n+4).
   Every count, expression and simplified line is COMPUTED from the round's parameters. */
Object.assign(STR, {
  title: ["Pattern Regrouper", "पैटर्न के नए समूह", "ભાતનાં નવાં જૂથ"],
  blurb: ["Circle the pattern in groups. Count it two ways.", "पैटर्न के समूह बनाओ। दो तरह से गिनो।", "ભાતનાં જૂથ બનાવો. બે રીતે ગણો."],
  finishTitle: ["One pattern, many ways to count", "एक पैटर्न, गिनने के कई तरीके", "એક ભાત, ગણવાની ઘણી રીત"],
  /* labels on the board */
  stepW: ["Step {k}", "चरण {k}", "પગલું {k}"],
  way1: ["Way 1", "तरीका 1", "રીત 1"], way2: ["Way 2", "तरीका 2", "રીત 2"],
  regroup: ["Regroup", "फिर से बाँटो", "ફરી જૂથ બનાવો"], clear: ["Clear", "साफ़ करें", "સાફ કરો"], simplify: ["Simplify", "सरल करें", "સાદું કરો"],
  groupsN: ["{n} groups = {t}", "{n} समूह = {t}", "{n} જૂથ = {t}"],
  inV: ["In {v}: {f}", "{v} में: {f}", "{v} માં: {f}"],
  realC: ["Step {k}: {n}", "चरण {k}: {n}", "પગલું {k}: {n}"], yours: ["Yours {n}", "आपका {n}", "તમારું {n}"],
  goalW: ["Go to Step {t}", "चरण {t} पर जाओ", "પગલું {t} પર જાઓ"], typeHere: ["Tap the keys", "कुंजियाँ दबाओ", "કી દબાવો"],
  lineN: ["Line {n} of {t}", "पंक्ति {n} / {t}", "લીટી {n} / {t}"], sameW: ["Same!", "एक ही!", "એક જ!"],
  /* tasks (one card line each) */
  tPred: ["Guess: how many circles in Step {k}?", "अनुमान लगाओ: चरण {k} में कितने वृत्त?", "અનુમાન કરો: પગલું {k} માં કેટલાં વર્તુળ?"],
  tPredT: ["Guess: how many tiles in Step {k}?", "अनुमान लगाओ: चरण {k} में कितनी टाइलें?", "અનુમાન કરો: પગલું {k} માં કેટલી ટાઇલ?"],
  tSq: ["Drag a box to circle Step {k} as one square.", "चरण {k} को एक वर्ग में घेरने के लिए डिब्बा खींचो।", "પગલું {k} ને એક ચોરસમાં ઘેરવા ડબ્બો ખેંચો."],
  tRect: ["Press Regroup. Circle Step {k} as a rectangle.", "फिर से बाँटो दबाओ। चरण {k} को आयत में घेरो।", "ફરી જૂથ દબાવો. પગલું {k} ને લંબચોરસમાં ઘેરો."],
  tFrame: ["Drag boxes to circle every tile of Step {k}.", "चरण {k} की हर टाइल को डिब्बों से घेरो।", "પગલું {k} ની દરેક ટાઇલને ડબ્બાથી ઘેરો."],
  tSlide: ["Slide to Step {k}. Watch it grow.", "चरण {k} तक स्लाइड करो। बढ़ता देखो।", "પગલું {k} સુધી સરકાવો. વધતું જુઓ."],
  tType1: ["Write Step {v} with {v}: a square, less 1.", "{v} से चरण {v} लिखो: एक वर्ग, घटा 1।", "{v} થી પગલું {v} લખો: એક ચોરસ, ઓછા 1."],
  tType2: ["Write Step {v} with {v}: rows times columns.", "{v} से चरण {v} लिखो: पंक्ति गुणा स्तंभ।", "{v} થી પગલું {v} લખો: હાર ગુણ સ્તંભ."],
  tType3: ["Write the tiles in Step {v} with {v}.", "{v} से चरण {v} की टाइलें लिखो।", "{v} થી પગલું {v} ની ટાઇલ લખો."],
  tSimp: ["Press Simplify. One line at a time.", "सरल करें दबाओ। एक-एक पंक्ति।", "સાદું કરો દબાવો. એક-એક લીટી."],
  tCalc: ["Put k = {k} in k² + 2k. Type the answer.", "k² + 2k में k = {k} रखो। उत्तर लिखो।", "k² + 2k માં k = {k} મૂકો. જવાબ લખો."],
  tTiles: ["How many tiles are in Step {k}?", "चरण {k} में कितनी टाइलें हैं?", "પગલું {k} માં કેટલી ટાઇલ છે?"],
  tWhy: ["Both ways give the same count. Why?", "दोनों तरीकों से गिनती एक-सी है। क्यों?", "બંને રીતે ગણતરી સરખી છે. કેમ?"],
  oSame: ["Same k² + 2k", "वही k² + 2k", "એ જ k² + 2k"], oLuck: ["Just luck", "बस संयोग", "ફક્ત સંયોગ"], oOnly: ["Only one step", "सिर्फ़ एक चरण", "ફક્ત એક પગલું"],
  /* what the pill says while the child works */
  sPred: ["Look at Steps 1, 2 and 3.", "चरण 1, 2 और 3 देखो।", "પગલાં 1, 2 અને 3 જુઓ."],
  sLasso: ["Drag a box over the pieces.", "टुकड़ों पर डिब्बा खींचो।", "ટુકડાઓ પર ડબ્બો ખેંચો."],
  sRect: ["Press Regroup. Then drag a box.", "फिर से बाँटो दबाओ, फिर डिब्बा खींचो।", "ફરી જૂથ દબાવો, પછી ડબ્બો ખેંચો."],
  sSlide: ["Drag the dot or press + and −.", "बिंदु खींचो या + और − दबाओ।", "ટપકું ખેંચો અથવા + અને − દબાવો."],
  sType: ["Tap the keys. Then press Check.", "कुंजियाँ दबाओ, फिर जाँचें दबाओ।", "કી દબાવો, પછી તપાસો દબાવો."],
  sSimp: ["Press Simplify for the next line.", "अगली पंक्ति के लिए सरल करें दबाओ।", "આગળની લીટી માટે સાદું કરો દબાવો."],
  sCalc: ["Work it out. Type the number.", "हल करो। संख्या लिखो।", "ઉકેલો. સંખ્યા લખો."],
  sPick: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  mGroup: ["Group {n}: {e}", "समूह {n}: {e}", "જૂથ {n}: {e}"],
  mBusy: ["Wait for the circles to slide.", "वृत्तों को खिसकने दो।", "વર્તુળોને સરકવા દો."],
  mDrop: ["Group removed.", "समूह हटाया।", "જૂથ દૂર કર્યું."],
  mEmpty: ["Nothing in that box.", "उस डिब्बे में कुछ नहीं।", "તે ડબ્બામાં કંઈ નથી."],
  mReg: ["The circles slide into a rectangle.", "वृत्त आयत में खिसक गए।", "વર્તુળ લંબચોરસમાં સરક્યાં."],
  mRegA: ["Back to the first picture.", "पहली आकृति पर वापस।", "પહેલી આકૃતિ પર પાછા."],
  mLine: ["Line {n} of {t}.", "पंक्ति {n} / {t}।", "લીટી {n} / {t}."],
  /* right / miss / answer */
  rPred: ["Yes! Step {k} has {a}.", "हाँ! चरण {k} में {a} हैं।", "હા! પગલું {k} માં {a} છે."],
  rSq: ["{e}. All counted once!", "{e}। सब एक बार गिने!", "{e}. બધાં એક જ વાર ગણ્યાં!"],
  rRect: ["{e}. The same {a} circles!", "{e}। वही {a} वृत्त!", "{e}. એ જ {a} વર્તુળ!"],
  missL: ["Flashing pieces: missed or counted twice.", "चमकते टुकड़े: छूटे या दो बार गिने।", "ઝબકતા ટુકડા: રહી ગયા કે બે વાર ગણ્યા."],
  ansL: ["One way: {e}", "एक तरीका: {e}", "એક રીત: {e}"],
  rSlide: ["You are at Step {k}.", "आप चरण {k} पर हैं।", "તમે પગલું {k} પર છો."],
  rSlide2: ["Step {k}: too many to count!", "चरण {k}: गिनने को बहुत सारे!", "પગલું {k}: ગણવા બહુ બધાં!"],
  rType: ["Yes! It fits every step.", "हाँ! यह हर चरण पर ठीक है।", "હા! તે દરેક પગલે બંધબેસે છે."],
  missParse: ["That is not a full expression yet.", "यह अभी पूरा व्यंजक नहीं है।", "આ હજી પૂરી પદાવલિ નથી."],
  missWrong: ["Step {s}: yours {a}, pattern {b}.", "चरण {s}: आपका {a}, पैटर्न में {b}।", "પગલું {s}: તમારું {a}, ભાતમાં {b}."],
  ansType: ["One right way: {f}", "एक सही तरीका: {f}", "એક સાચી રીત: {f}"],
  rSimp: ["Simplified: {f}", "सरल रूप: {f}", "સાદું રૂપ: {f}"],
  rSimp2: ["Both ways end at {f}!", "दोनों तरीके {f} पर पहुँचे!", "બંને રીત {f} પર પહોંચી!"],
  ansSimp: ["All the lines are shown.", "सभी पंक्तियाँ दिखा दीं।", "બધી લીટીઓ બતાવી."],
  rCalc: ["{k}² + 2 × {k} = {a}. Right!", "{k}² + 2 × {k} = {a}। सही!", "{k}² + 2 × {k} = {a}. સાચું!"],
  missCalc: ["Put {k} in place of k. Try again.", "k की जगह {k} रखो। फिर कोशिश करो।", "k ની જગ્યાએ {k} મૂકો. ફરી પ્રયત્ન કરો."],
  ansCalc: ["{k}² + 2 × {k} = {a}.", "{k}² + 2 × {k} = {a}।", "{k}² + 2 × {k} = {a}."],
  rTiles: ["Right! Step {k} has {a} tiles.", "सही! चरण {k} में {a} टाइलें हैं।", "સાચું! પગલું {k} માં {a} ટાઇલ છે."],
  rWhy: ["Right! Every way gives k² + 2k.", "सही! हर तरीका k² + 2k देता है।", "સાચું! દરેક રીત k² + 2k આપે છે."],
  missPick: ["Look at the board again.", "बोर्ड को फिर देखो।", "બોર્ડ ફરી જુઓ."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting, strategic, specific */
  hPred1: ["How much does it grow each time?", "हर बार कितना बढ़ता है?", "દર વખતે કેટલું વધે છે?"],
  hPredC2: ["The gaps are 5, then 7. Next?", "अंतर 5, फिर 7 हैं। अगला?", "તફાવત 5, પછી 7 છે. હવે?"],
  hPredC3: ["The next gap is {g}: {b} + {g}.", "अगला अंतर {g} है: {b} + {g}।", "હવે તફાવત {g} છે: {b} + {g}."],
  hPredT2: ["Each step adds the same number.", "हर चरण में उतना ही जुड़ता है।", "દરેક પગલે સરખી સંખ્યા ઉમેરાય છે."],
  hPredT3: ["It adds {g} each time: {b} + {g}.", "हर बार {g} जुड़ता है: {b} + {g}।", "દર વખતે {g} ઉમેરાય છે: {b} + {g}."],
  hSq1: ["What shape is the pattern almost?", "यह पैटर्न लगभग किस आकृति का है?", "આ ભાત લગભગ કયા આકારની છે?"],
  hSq2: ["Drag one box over the whole square.", "पूरे वर्ग पर एक डिब्बा खींचो।", "આખા ચોરસ પર એક ડબ્બો ખેંચો."],
  hSq3: ["Include the dotted spot, then take 1 away.", "बिंदीदार जगह भी लो, फिर 1 घटाओ।", "ટપકાંવાળી જગ્યા પણ લો, પછી 1 બાદ કરો."],
  hRect1: ["Can the same circles make a rectangle?", "क्या वही वृत्त आयत बना सकते हैं?", "શું એ જ વર્તુળથી લંબચોરસ બને?"],
  hRect2: ["Press Regroup. The circles slide.", "फिर से बाँटो दबाओ। वृत्त खिसकेंगे।", "ફરી જૂથ દબાવો. વર્તુળ સરકશે."],
  hRect3: ["Drag one box over every row.", "हर पंक्ति पर एक डिब्बा खींचो।", "દરેક હાર પર એક ડબ્બો ખેંચો."],
  hFr1: ["How does the frame change each step?", "हर चरण में फ्रेम कैसे बदलता है?", "દરેક પગલે ફ્રેમ કેવી બદલાય છે?"],
  hFr2: ["Group tiles: one big square, or sides.", "टाइलें समूह करो: बड़ा वर्ग या भुजाएँ।", "ટાઇલ જૂથ કરો: મોટો ચોરસ કે બાજુઓ."],
  hFr3: ["Big square, then take the hole away.", "बड़ा वर्ग लो, फिर खाली जगह घटाओ।", "મોટો ચોરસ લો, પછી ખાલી જગ્યા બાદ કરો."],
  hSl1: ["Drag the dot along the line.", "बिंदु को रेखा पर खींचो।", "ટપકાને લીટી પર ખેંચો."],
  hSl2: ["Or press + and − for one step.", "या एक चरण के लिए + और − दबाओ।", "અથવા એક પગલા માટે + અને − દબાવો."],
  hSl3: ["Stop when the chip says Step {t}.", "जब चिप चरण {t} कहे तब रुको।", "ચિપ પગલું {t} કહે ત્યારે અટકો."],
  hTy1: ["Which number changes with the step?", "चरण के साथ कौन-सी संख्या बदलती है?", "પગલા સાથે કઈ સંખ્યા બદલાય છે?"],
  hTy2: ["Write your groups using {v}.", "अपने समूह {v} से लिखो।", "તમારાં જૂથ {v} થી લખો."],
  hTy3: ["Try {f}. Test it with the slider.", "{f} आज़माओ। स्लाइडर से जाँचो।", "{f} અજમાવો. સ્લાઇડરથી ચકાસો."],
  hSi1: ["Open the bracket first.", "पहले कोष्ठक खोलो।", "પહેલાં કૌંસ ખોલો."],
  hSi2: ["Then join the like terms.", "फिर समान पद जोड़ो।", "પછી સમાન પદ ભેગાં કરો."],
  hSi3: ["Press Simplify to see the next line.", "अगली पंक्ति देखने को सरल करें दबाओ।", "આગળની લીટી જોવા સાદું કરો દબાવો."],
  hCa1: ["Put {k} in place of k.", "k की जगह {k} रखो।", "k ની જગ્યાએ {k} મૂકો."],
  hCa2: ["Work out {k}², then 2 × {k}.", "{k}² निकालो, फिर 2 × {k}।", "{k}² કાઢો, પછી 2 × {k}."],
  hCa3: ["{q} + {d}. Add them.", "{q} + {d}। जोड़ो।", "{q} + {d}. ઉમેરો."],
  hWh1: ["Look at the lines for Step {k}.", "चरण {k} की पंक्तियाँ देखो।", "પગલું {k} ની લીટીઓ જુઓ."],
  hWh2: ["Do the ways give the same number?", "क्या तरीके एक ही संख्या देते हैं?", "શું રીતો એક જ સંખ્યા આપે છે?"],
  hWh3: ["Each correct way simplifies to k² + 2k.", "हर सही तरीका k² + 2k बनता है।", "દરેક સાચી રીત k² + 2k બને છે."],
  hTL1: ["Count the tiles along one side.", "एक भुजा की टाइलें गिनो।", "એક બાજુની ટાઇલ ગણો."],
  hTL2: ["Each step adds the same tiles.", "हर चरण में उतनी ही टाइलें जुड़ती हैं।", "દરેક પગલે સરખી ટાઇલ ઉમેરાય છે."],
  hTL3: ["Start at {b}, then add {g}, {m} times.", "{b} से शुरू करो, {g} जोड़ो, {m} बार।", "{b} થી શરૂ કરો, {g} ઉમેરો, {m} વાર."],
  /* the working card */
  wTwo: ["Two ways, one count.", "दो तरीके, एक गिनती।", "બે રીત, એક ગણતરી."],
  wTile1: ["Add 4 each step: {l} …", "हर चरण में 4 जोड़ो: {l} …", "દરેક પગલે 4 ઉમેરો: {l} …"],
  wTile2: ["Step {k}: 4 × {k} + 4 = {c}", "चरण {k}: 4 × {k} + 4 = {c}", "પગલું {k}: 4 × {k} + 4 = {c}"],
  wCalc: ["Step {k}: {k}² + 2 × {k} = {q} + {d} = {c}", "चरण {k}: {k}² + 2 × {k} = {q} + {d} = {c}", "પગલું {k}: {k}² + 2 × {k} = {q} + {d} = {c}"]
});

/* ---------------------------------------------------------------- the rounds */
var RR = [
  { kind: "circ", v: "k", steps: ["pick1", "lassoA", "lassoB"], lock: { lassoA: 4, lassoB: 4 }, picks: { pick1: "pred" }, predK: 4, maxK: 4 },
  { kind: "circ", v: "k", steps: ["lassoA", "type", "simp"], lock: { lassoA: 3 }, form: "(k+1)²−1", simp: ["sq"], maxK: 6, tt: "tType1" },
  { kind: "circ", v: "k", steps: ["lassoB", "type", "simp"], lock: { lassoB: 3 }, form: "k×(k+2)", simp: ["sq", "rect"], maxK: 6, tt: "tType2" },
  { kind: "tile", v: "n", steps: ["pick1", "slide", "pick2"], picks: { pick1: "pred", pick2: "count" }, predK: 4, slideTo: 10, maxK: 10 },
  { kind: "tile", v: "n", steps: ["lassoA", "type", "simp"], lock: { lassoA: 3 }, form: "(n+2)²−n²", simp: ["frame", "sides"], maxK: 6, tt: "tType3" },
  { kind: "circ", v: "k", steps: ["slide", "calc", "pick1"], picks: { pick1: "why" }, slideTo: 15, calcK: 15, maxK: 15 }
];

var PRG = {};   /* the geometry of the last draw, for the pointer */
var PRCOL = [C.purple, C.good, C.coral, "#B8368F", "#1F9CA6", C.hem];
var PRBLUE = "#4E81B6";

/* ---------------------------------------------------------------- the patterns (computed, never typed per round) */
function prLock(r, id) { return (r.lock && r.lock[id]) || 0; }
function prDims(r, k, lay) { return r.kind === "circ" ? (lay === "B" ? [k, k + 2] : [k + 1, k + 1]) : [k + 2, k + 2]; }   /* rows, columns */
function prHas(r, k, lay, rr, cc) {   /* is there a piece in this cell? (the square of circles misses its bottom-right corner; the tile frame is empty inside) */
  if (r.kind === "circ") return lay === "B" ? true : !(rr === k && cc === k);
  return rr === 0 || cc === 0 || rr === k + 1 || cc === k + 1;
}
function prCount(r, k) { return r.kind === "circ" ? (k + 1) * (k + 1) - 1 : (k + 2) * (k + 2) - k * k; }
function prCanon(r, k, lay) { return r.kind === "circ" ? (lay === "B" ? [[0, 0, k - 1, k + 1]] : [[0, 0, k, k]]) : [[0, 0, k + 1, k + 1]]; }
function prNorm(d) { return [Math.min(d.r0, d.r1), Math.min(d.c0, d.c1), Math.max(d.r0, d.r1), Math.max(d.c0, d.c1)]; }
function prIn(g, rr, cc) { return rr >= g[0] && rr <= g[2] && cc >= g[1] && cc <= g[3]; }
function prCirc(r, k, lay, g) { var n = 0, rr, cc; for (rr = g[0]; rr <= g[2]; rr++) for (cc = g[1]; cc <= g[3]; cc++) if (prHas(r, k, lay, rr, cc)) n++; return n; }
function prCover(r, k, lay, gs) {   /* which pieces no group holds (miss) and which two groups hold (dup) */
  var d = prDims(r, k, lay), miss = [], dup = [], rr, cc, n, i;
  for (rr = 0; rr < d[0]; rr++) for (cc = 0; cc < d[1]; cc++) {
    if (!prHas(r, k, lay, rr, cc)) continue;
    n = 0; for (i = 0; i < gs.length; i++) if (prIn(gs[i], rr, cc)) n++;
    if (n === 0) miss.push([rr, cc]); else if (n > 1) dup.push([rr, cc]);
  }
  return { miss: miss, dup: dup };
}
function prTerm(r, k, lay, g) {   /* the product a box gives: rows x columns, less the empty places inside it */
  var R = g[2] - g[0] + 1, Cc = g[3] - g[1] + 1, hole = 0, a0 = 99, a1 = -1, b0 = 99, b1 = -1, rr, cc;
  for (rr = g[0]; rr <= g[2]; rr++) for (cc = g[1]; cc <= g[3]; cc++) if (!prHas(r, k, lay, rr, cc)) { hole++; a0 = Math.min(a0, rr); a1 = Math.max(a1, rr); b0 = Math.min(b0, cc); b1 = Math.max(b1, cc); }
  var base = (R === 1 || Cc === 1) && !hole ? String(R * Cc) : R + " × " + Cc;
  if (!hole) return base;
  var ha = a1 - a0 + 1, hb = b1 - b0 + 1;
  return base + " − " + (ha * hb === hole && hole > 1 ? ha + " × " + hb : String(hole));
}
function prTotal(r, k, lay, gs) { var t = 0; gs.forEach(function (g) { t += prCirc(r, k, lay, g); }); return t; }
function prExpr(r, k, lay, gs) { return gs.map(function (g) { return prTerm(r, k, lay, g); }).join(" + ") + " = " + prTotal(r, k, lay, gs); }
function prPillE(r, k, lay, gs) { var e = prExpr(r, k, lay, gs); return e.length > 20 ? tr("groupsN", { n: gs.length, t: prTotal(r, k, lay, gs) }) : e; }
function prForm(r, k, lay, gs) {   /* the same grouping written for ANY step, when the boxes make one of the known shapes */
  var v = r.v, g = gs[0], i, ok;
  if (r.kind === "circ") {
    if (gs.length !== 1) return "";
    if (lay === "A" && g[0] === 0 && g[1] === 0 && g[2] === k && g[3] === k) return "(" + v + " + 1)² − 1";
    if (lay === "B" && g[0] === 0 && g[1] === 0 && g[2] === k - 1 && g[3] === k + 1) return v + " × (" + v + " + 2)";
    return "";
  }
  if (gs.length === 1 && g[0] === 0 && g[1] === 0 && g[2] === k + 1 && g[3] === k + 1) return "(" + v + " + 2)² − " + v + "²";
  if (gs.length === 4) {
    ok = true; for (i = 0; i < 4; i++) { var h = gs[i][2] - gs[i][0] + 1, wd = gs[i][3] - gs[i][1] + 1; if (!((h === 1 && wd === k + 1) || (wd === 1 && h === k + 1))) ok = false; }
    if (ok && !prCover(r, k, lay, gs).miss.length && !prCover(r, k, lay, gs).dup.length) return "4 × (" + v + " + 1)";
  }
  return "";
}

/* ---------------------------------------------------------------- the typed expression: a tiny parser, tested against the real count at every step */
function prTok(s) { var out = [], i, ch; for (i = 0; i < s.length; i++) { ch = s.charAt(i); if (/\d/.test(ch) && out.length && /^\d+$/.test(out[out.length - 1])) out[out.length - 1] += ch; else out.push(ch); } return out; }
function prShow(tok) { var s = "", i, t; for (i = 0; i < tok.length; i++) { t = tok[i]; s += (t === "+" || t === "−" || t === "×") ? " " + t + " " : t; } return s.replace(/^\s+/, ""); }
function prParse(tok, vn, val) {   /* NaN when it is not a whole expression. + − × ( ) ² and the variable; 2k, k(k+2) and (a)(b) multiply */
  var i = 0, bad = false;
  function pk() { return tok[i]; }
  function isNum(t) { return t != null && /^\d+$/.test(t); }
  function atom() {
    var t = pk(), v;
    if (isNum(t)) { i++; return parseInt(t, 10); }
    if (t === vn) { i++; return val; }
    if (t === "(") { i++; v = expr(); if (pk() === ")") i++; else bad = true; return v; }
    bad = true; return NaN;
  }
  function pow() { var v = atom(); while (pk() === "²") { i++; v = v * v; } return v; }
  function una() { if (pk() === "−") { i++; return -una(); } return pow(); }
  function term() {
    var v = una(), t;
    for (;;) { t = pk(); if (t === "×") { i++; v = v * una(); } else if (isNum(t) || t === vn || t === "(") v = v * una(); else break; }
    return v;
  }
  function expr() { var v = term(), t; for (;;) { t = pk(); if (t === "+") { i++; v = v + term(); } else if (t === "−") { i++; v = v - term(); } else break; } return v; }
  var v = expr(); if (i < tok.length) bad = true;
  return bad || !isFinite(v) ? NaN : v;
}

/* ---------------------------------------------------------------- simplifying, line by line (computed from the pattern's own numbers) */
function prCoef(c, v) { return (c === 1 ? "" : String(c)) + v; }
function prPoly(v, a2, a1, a0) {
  var s = "", parts = [[a2, v + "²"], [a1, v], [a0, ""]];
  parts.forEach(function (p) { if (!p[0]) return; var c = Math.abs(p[0]), body = p[1] ? (c === 1 ? "" : String(c)) + p[1] : String(c); s += (s ? (p[0] < 0 ? " − " : " + ") : (p[0] < 0 ? "−" : "")) + body; });
  return s || "0";
}
function prLines(kind, v) {
  var a = 1, m = 1, b = 2, ring = 1;
  if (kind === "sq") return ["(" + v + " + " + a + ")² − " + m, v + "² + " + prCoef(2 * a, v) + " + " + a * a + " − " + m, prPoly(v, 1, 2 * a, a * a - m)];
  if (kind === "rect") return [v + " × (" + v + " + " + b + ")", v + " × " + v + " + " + v + " × " + b, prPoly(v, 1, b, 0)];
  if (kind === "frame") return ["(" + v + " + " + 2 * ring + ")² − " + v + "²", v + "² + " + prCoef(4 * ring, v) + " + " + 4 * ring * ring + " − " + v + "²", prPoly(v, 0, 4 * ring, 4 * ring * ring)];
  return ["4 × (" + v + " + " + ring + ")", "4 × " + v + " + 4 × " + ring, prPoly(v, 0, 4, 4 * ring)];
}
function prCols(r) { return r.simp.map(function (kd) { return prLines(kd, r.v); }); }
function prFinal(r) { var c = prCols(r); return c[0][c[0].length - 1]; }

/* ---------------------------------------------------------------- state hooks */
function prEnter(r, id, w) {   /* a step opens: put the slider and the shape where that step needs them */
  var lk = prLock(r, id);
  w.drag = null; w.sd = false; w.flash = null; w.tw = null;
  var k0 = w.k;
  if (lk) w.k = lk; else if (id === "type") w.k = 2; else if (id === "slide") w.k = 1; else if (id === "calc") w.k = r.calcK;
  if (w.k !== k0) { w.gA = []; w.gB = []; }   /* boxes drawn at another step mean nothing at this one */
  if (id === "lassoA" || id === "lassoB") w.lay = "A";
}
function prSetK(k) {
  var w = S.w, r = roundOf(); k = clampN(Math.round(k), 1, r.maxK); if (k === w.k) return;
  w.k = k; w.gA = []; w.gB = []; w.drag = null; w.flash = null; sfx.tick(); say(tr("stepW", { k: k }));
}
function prKFromX(x) { var s = PRG.sl; return 1 + (x - s.x0) / (s.x1 - s.x0) * (s.mx - 1); }
function prCellAt(x, y, edge) {
  var G = PRG.grid; if (!G) return null;
  var cc = Math.floor((x - G.ox) / G.cell), rr = Math.floor((y - G.oy) / G.cell), m = G.cell * 0.6;
  if (edge && (x < G.ox - m || x > G.ox + G.cols * G.cell + m || y < G.oy - m || y > G.oy + G.rows * G.cell + m)) return null;
  return [clampN(rr, 0, G.rows - 1), clampN(cc, 0, G.cols - 1)];
}
function prGroups(w, lay) { return lay === "B" ? w.gB : w.gA; }
function prEditable(id, w) { return (id === "lassoA" && w.lay === "A") || (id === "lassoB" && w.lay === "B"); }   /* a box may only be drawn on the shape the step is about */
function prRegroup() {
  var w = S.w, r = roundOf(); if (r.kind !== "circ") return; if (w.tw) { softMiss(tr("mBusy")); return; }
  w.tw = { t0: now(), from: w.lay }; w.lay = w.lay === "A" ? "B" : "A"; w.drag = null; w.flash = null; sfx.fold(); tween(820); say(tr(w.lay === "B" ? "mReg" : "mRegA"));
}
function prKey(t) {
  var w = S.w, r = roundOf(), id = stepId(), last, tok;
  if (id === "calc") {
    if (t === "←") w.ans = w.ans.slice(0, -1); else if (t === "C") w.ans = ""; else if (/^\d$/.test(t) && w.ans.length < 3) w.ans += t;
    sfx.tick(); return;
  }
  tok = w.tok; last = tok[tok.length - 1]; sfx.tick();
  if (t === "←") { if (last != null) { if (/^\d\d+$/.test(last)) tok[tok.length - 1] = last.slice(0, -1); else tok.pop(); } }
  else if (t === "C") w.tok = [];
  else if (/^\d$/.test(t)) { if (last != null && /^\d+$/.test(last)) { if (last.length < 3) tok[tok.length - 1] = last + t; } else if (tok.length < 18) tok.push(t); }
  else if (tok.length < 18) {
    if (t === "²" && !(last != null && (/^\d+$/.test(last) || last === r.v || last === ")"))) return;
    tok.push(t);
  }
}

/* ---------------------------------------------------------------- drawing: pieces, thumbnails, slider */
function prPiece(g, r, x, y, cell, fill, stroke) {
  if (r.kind === "circ") return el("circle", { cx: x, cy: y, r: cell * 0.36, fill: fill, stroke: stroke || "#fff", "stroke-width": Math.max(1.5, cell * 0.04) }, g);
  var s = cell * 0.86; return el("rect", { x: x - s / 2, y: y - s / 2, width: s, height: s, rx: Math.max(2, cell * 0.1), fill: fill, stroke: stroke || "#fff", "stroke-width": Math.max(1.5, cell * 0.04) }, g);
}
function prGhost(g, r, k, ox, oy, cell) {   /* the empty place: a dotted circle (circles) or a dotted square (tiles) */
  if (r.kind === "circ") el("circle", { cx: ox + k * cell + cell / 2, cy: oy + k * cell + cell / 2, r: cell * 0.34, fill: "none", stroke: C.inkSoft, "stroke-width": Math.max(2.5, cell * 0.05), "stroke-dasharray": "3 8", "stroke-linecap": "round" }, g);
  else el("rect", { x: ox + cell + 3, y: oy + cell + 3, width: k * cell - 6, height: k * cell - 6, rx: 8, fill: "none", stroke: C.inkSoft, "stroke-width": 3, "stroke-dasharray": "3 9", "stroke-linecap": "round" }, g);
}
function prThumb(g, r, k, cx, top, maxW, maxH, max) {   /* the pattern at step k, uncoloured, centred in a box */
  var d = prDims(r, k, "A"), cell = Math.max(6, Math.floor(Math.min(maxW / d[1], maxH / d[0], max || 64))), ox = cx - d[1] * cell / 2, oy = top + (maxH - d[0] * cell) / 2, rr, cc;
  for (rr = 0; rr < d[0]; rr++) for (cc = 0; cc < d[1]; cc++) if (prHas(r, k, "A", rr, cc)) prPiece(g, r, ox + cc * cell + cell / 2, oy + rr * cell + cell / 2, cell, PRBLUE);
  prGhost(g, r, k, ox, oy, cell); return { cell: cell, ox: ox, oy: oy, w: d[1] * cell, h: d[0] * cell };
}
function prSlider(g, x, y, wd, mx, k, tickCol, off) {   /* [-]  ---o---  [+]  : two >=104 buttons round a draggable dot with one tick per step */
  var bt = TOUCH, x0 = x + bt + 34, x1 = x + wd - bt - 34, cy = y + 52, i, hx = x0 + (x1 - x0) * (k - 1) / Math.max(1, mx - 1), tc;
  bbtn(g, "sl-", "less", x, y, bt, 104, "−", function () { prSetK(S.w.k - 1); }, { kind: "ghost", size: "xl", disabled: off || k <= 1 });
  bbtn(g, "sl+", "more", x + wd - bt, y, bt, 104, "+", function () { prSetK(S.w.k + 1); }, { kind: "ghost", size: "xl", disabled: off || k >= mx });
  el("line", { x1: x0, y1: cy, x2: x1, y2: cy, stroke: "#CFC8B4", "stroke-width": 10, "stroke-linecap": "round" }, g);
  el("line", { x1: x0, y1: cy, x2: hx, y2: cy, stroke: C.accent, "stroke-width": 10, "stroke-linecap": "round" }, g);
  for (i = 1; i <= mx; i++) { tc = tickCol ? tickCol(i) : null; el("circle", { cx: x0 + (x1 - x0) * (i - 1) / Math.max(1, mx - 1), cy: cy, r: tc ? 11 : 7, fill: tc || C.accentDark, stroke: "#fff", "stroke-width": 2 }, g); }
  PRG.sl = { x0: x0, x1: x1, y0: y, y1: y + 104, mx: mx };
  var hg = grp(g, { "data-drag": "slider" });   /* the handle goes LAST so nothing drawn later can sit on top of it */
  el("circle", { cx: hx, cy: cy, r: 44, fill: "transparent" }, hg);
  el("circle", { cx: hx, cy: cy, r: 30, fill: "url(#gAccent)", stroke: "#fff", "stroke-width": 4 }, hg);
  txt(hg, String(k), hx, cy + T.micro * 0.35, { size: "micro", anchor: "middle", fill: "#fff" }).setAttribute("pointer-events", "none");
}

/* ---------------------------------------------------------------- drawing: the grouping board (lasso steps and the slide step) */
function prGridView(g, bw, bh, r, id, w) {
  var k = w.k, sl = id === "slide", lasso = !sl, ax = 44, aw = 900, ay = 100, bot = sl ? bh - 28 - 104 - 14 : bh - 28, ah = bot - ay, i, j, t = 1;
  var dA = prDims(r, k, "A"), dB = r.kind === "circ" ? prDims(r, k, "B") : dA;
  var mr = Math.max(dA[0], dB[0]), mc = Math.max(dA[1], dB[1]), cell = Math.max(8, Math.floor(Math.min(aw / mc, ah / mr, 76)));
  var cx = ax + aw / 2, cy = ay + ah / 2;
  function org(lay) { var d = prDims(r, k, lay); return [cx - d[1] * cell / 2, cy - d[0] * cell / 2]; }
  function cellsOf(lay) {
    var d = prDims(r, k, lay), o = org(lay), out = [], rr, cc;
    for (rr = 0; rr < d[0]; rr++) for (cc = 0; cc < d[1]; cc++) if (prHas(r, k, lay, rr, cc)) out.push({ rr: rr, cc: cc, x: o[0] + cc * cell + cell / 2, y: o[1] + rr * cell + cell / 2 });
    return out;
  }
  var chipT = tr("stepW", { k: k }), cw = Math.max(180, measure(chipT, T.micro) + 34);
  chip(g, ax + cw / 2, 68, chipT, { size: "micro", minw: 180, fill: "#fff", stroke: C.accent });
  var lay = w.lay, o = org(lay), tw = w.tw;
  PRG.grid = { ox: o[0], oy: o[1], cell: cell, rows: prDims(r, k, lay)[0], cols: prDims(r, k, lay)[1], lay: lay };
  var cur = cellsOf(lay), pos = cur, colLay = lay;
  if (tw) {
    t = (now() - tw.t0) / 820; if (t >= 1) { w.tw = null; tw = null; t = 1; }
    else { t = ease(t); tween(60); var fr = cellsOf(tw.from); pos = cur.map(function (c, n) { return { rr: c.rr, cc: c.cc, x: fr[n].x + (c.x - fr[n].x) * t, y: fr[n].y + (c.y - fr[n].y) * t, from: fr[n] }; }); colLay = tw.from; }
  }
  var gs = prGroups(w, colLay), fl = w.flash && w.flash.lay === lay && now() - w.flash.t0 < 2600 ? w.flash : null, on = fl && Math.floor((now() - fl.t0) / 260) % 2 === 0;
  if (!tw && (r.kind === "tile" || lay === "A")) prGhost(g, r, k, o[0], o[1], cell);
  pos.forEach(function (c) {
    var src = tw ? c.from : c, gi = -1;
    for (i = 0; i < gs.length; i++) if (prIn(gs[i], src.rr, src.cc)) { gi = i; break; }
    var flashing = on && fl.cells.indexOf(c.rr + "," + c.cc) >= 0;
    prPiece(g, r, c.x, c.y, cell, flashing ? C.coral : gi >= 0 ? PRCOL[gi % PRCOL.length] : PRBLUE, flashing ? C.coralDark : "#fff");
    if (flashing) el("circle", { cx: c.x, cy: c.y, r: cell * 0.5, fill: "none", stroke: C.coral, "stroke-width": 5 }, g);
  });
  if (lasso && !tw) {
    var gl = prGroups(w, lay);
    gl.forEach(function (gg, n) {
      var x = o[0] + gg[1] * cell, y = o[1] + gg[0] * cell, ww = (gg[3] - gg[1] + 1) * cell, hh = (gg[2] - gg[0] + 1) * cell, col = PRCOL[n % PRCOL.length];
      el("rect", { x: x + 3, y: y + 3, width: ww - 6, height: hh - 6, rx: 14, fill: col, "fill-opacity": 0.12, stroke: col, "stroke-width": 5, "pointer-events": "none" }, g);
    });
    gl.forEach(function (gg, n) {
      var x = o[0] + gg[1] * cell, y = o[1] + gg[0] * cell, col = PRCOL[n % PRCOL.length];
      el("circle", { cx: x + 6, cy: y + 6, r: 19, fill: col, stroke: "#fff", "stroke-width": 3, "pointer-events": "none" }, g);
      txt(g, String(n + 1), x + 6, y + 6 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: "#fff" }).setAttribute("pointer-events", "none");
    });
    if (w.drag) {
      var dn = prNorm(w.drag), dx = o[0] + dn[1] * cell, dy = o[1] + dn[0] * cell;
      el("rect", { x: dx + 2, y: dy + 2, width: (dn[3] - dn[1] + 1) * cell - 4, height: (dn[2] - dn[0] + 1) * cell - 4, rx: 14, fill: C.purple, "fill-opacity": 0.1, stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "14 10", "stroke-linecap": "round", "pointer-events": "none" }, g);
    }
  }
  /* the right-hand panel */
  var px = 980, pw = 452, y2 = bh - 28 - 104, y1 = y2 - 10 - 104, hasReg = id === "lassoB", boxB = (hasReg ? y1 : y2) - 12;
  if (lasso) {
    var done = prGroups(w, lay).length === 0 || !prEditable(id, w), off = S.closed || !!w.tw;
    el("rect", { x: px, y: 44, width: pw, height: boxB - 44, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    var ys = 44 + 46, ways = [];
    if (r.steps.indexOf("lassoA") >= 0) ways.push(["way1", "A"]); if (r.steps.indexOf("lassoB") >= 0) ways.push(["way2", "B"]);
    ways.forEach(function (wy) {
      var gl2 = prGroups(w, wy[1]), s = tr(wy[0]) + ": " + (gl2.length ? prExpr(r, k, wy[1], gl2) : "–");
      if (measure(s, T.micro) > pw - 32 && gl2.length) s = tr(wy[0]) + ": " + tr("groupsN", { n: gl2.length, t: prTotal(r, k, wy[1], gl2) });
      txt(g, s, px + 16, ys, { size: "micro", fill: wy[1] === lay ? C.ink : C.inkSoft, maxw: pw - 32, sizes: ["micro"] }); ys += 44;
    });
    var fm = prGroups(w, lay).length ? prForm(r, k, lay, prGroups(w, lay)) : "";
    if (fm && ys + 20 < boxB) txt(g, tr("inV", { v: r.v, f: fm }), px + 16, ys + 6, { size: "micro", fill: C.goodDark, maxw: pw - 32, sizes: ["micro"] });
    if (hasReg) bbtn(g, "regroup", "Regroup", px, y1, pw, 104, tr("regroup"), prRegroup, { kind: "primary", size: "prompt", disabled: off });
    bbtn(g, "undo", "Undo", px, y2, (pw - 12) / 2, 104, tr("undo"), function () { var a = prGroups(S.w, S.w.lay); if (a.length) { a.pop(); sfx.tick(); say(tr("mDrop")); } }, { kind: "ghost", size: "prompt", disabled: off || done });
    bbtn(g, "clear", "Clear", px + (pw + 12) / 2, y2, (pw - 12) / 2, 104, tr("clear"), function () { var a = prGroups(S.w, S.w.lay); if (a.length) { a.length = 0; sfx.tick(); say(tr("mDrop")); } }, { kind: "ghost", size: "prompt", disabled: off || done });
  } else {
    el("rect", { x: px, y: 44, width: pw, height: bot - 44 - 0, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    txt(g, tr("stepW", { k: k }), px + pw / 2, 44 + 150, { size: "display", anchor: "middle", fill: k === r.slideTo ? C.good : C.ink, maxw: pw - 40, sizes: ["display", "xl", "prompt"] });
    txt(g, tr("goalW", { t: r.slideTo }), px + pw / 2, 44 + 230, { size: "label", anchor: "middle", fill: C.inkSoft, maxw: pw - 40, sizes: ["label", "micro"] });
    if (k === r.slideTo) { var tk = grp(g, {}); el("circle", { cx: px + pw / 2, cy: 44 + 300, r: 28, fill: C.good }, tk); tickMark(tk, px + pw / 2, 44 + 301, 30, "#fff"); }
  }
  if (sl) prSlider(g, ax, bh - 28 - 104, aw, r.maxK, k, null, S.closed);
}

/* ---------------------------------------------------------------- drawing: the typing board */
var PRKEYS1 = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
function prTypeView(g, bw, bh, r, id, w) {
  var calc = id === "calc", k = w.k, i, s = calc ? w.ans : prShow(w.tok), vn = r.v;
  /* the expression box */
  el("rect", { x: 44, y: 40, width: 560, height: 104, rx: 24, fill: "#fff", stroke: C.accent, "stroke-width": 3 }, g);
  if (s) txt(g, s, 44 + 24, 40 + 52 + T.prompt * 0.35, { size: "prompt", fill: C.ink, maxw: 512, sizes: ["prompt", "label", "micro"] });
  else txt(g, tr("typeHere"), 44 + 24, 40 + 52 + T.label * 0.35, { size: "label", weight: REG, fill: C.inkSoft, maxw: 512, sizes: ["label", "micro"] });
  /* the slider that tests it (or, for the last number, the sum being worked) */
  var val = calc ? NaN : prParse(w.tok, vn, k);
  if (!calc) prSlider(g, 630, 40, 530, r.maxK, k, w.tested ? function (n) { var q = prParse(w.tok, vn, n); return q === prCount(r, n) ? C.good : C.coral; } : null, S.closed);
  else txt(g, k + "² + 2 × " + k + " = ?", 630 + 265, 40 + 52 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: C.inkSoft, maxw: 520, sizes: ["prompt", "label", "micro"] });
  /* the keys (every one >= 104 units) */
  var kx = 44, pitch = 112, kh = clampN(Math.floor((bh - 28 - 158 - 10) / 2), 104, 140), row2 = [vn, "+", "−", "×", "(", ")", "²", "←", "C"];
  PRKEYS1.forEach(function (t, n) { bbtn(g, "key:" + t, t, kx + n * pitch, 158, 104, kh, t, function () { prKey(t); }, { kind: "ghost", size: "prompt", disabled: S.closed }); });
  row2.forEach(function (t, n) { bbtn(g, "key:" + t, t, kx + n * pitch, 168 + kh, 104, kh, t, function () { prKey(t); }, { kind: "ghost", size: "prompt", disabled: S.closed || (calc && n < 7) }); });
  /* the pattern at the slider's step, with the real count and what the typed expression gives there */
  var tx = 1186, tw2 = 246, ty = 100, th = bh - 28 - 100 - (calc ? 0 : 56);
  var ct = calc ? tr("stepW", { k: k }) : tr("realC", { k: k, n: prCount(r, k) });
  chip(g, tx + tw2 / 2, 64, ct, { size: "micro", minw: tw2, fill: "#fff", stroke: C.accent });
  prThumb(g, r, k, tx + tw2 / 2, ty, tw2, th, 40);
  if (!calc && w.tested && !isNaN(val)) { var okv = val === prCount(r, k); chip(g, tx + tw2 / 2, bh - 28 - 24, tr("yours", { n: val }), { size: "micro", minw: tw2, fill: okv ? C.goodPale : "#FDECE8", stroke: okv ? C.good : C.coral, ink: okv ? C.goodDark : C.coralDark }); }
}

/* ---------------------------------------------------------------- drawing: the simplify board */
function prSimpView(g, bw, bh, r, w) {
  var cols = prCols(r), n = cols.length, cw = n === 1 ? 880 : 430, shown = w.simp, i, j, px = 980, pw = 452, last = cols[0].length - 1;
  cols.forEach(function (ls, c) {
    var x0 = 44 + c * (cw + 20);
    if (n > 1) txt(g, tr(c ? "way2" : "way1"), x0 + 8, 76, { size: "micro", fill: C.inkSoft });
    for (j = 0; j <= shown && j <= last; j++) {
      var y = 104 + j * 112, fin = j === last && shown >= last;
      el("rect", { x: x0, y: y, width: cw, height: 96, rx: 22, fill: fin ? C.goodPale : "#fff", stroke: fin ? C.good : C.hair, "stroke-width": 3 }, g);
      txt(g, ls[j], x0 + cw / 2, y + 48 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: fin ? C.goodDark : C.ink, maxw: cw - 40, sizes: ["prompt", "label", "micro"] });
      if (j < last && j < shown) el("path", { d: "M" + (x0 + cw / 2 - 12) + " " + (y + 98) + " l12 11 l12 -11", fill: "none", stroke: C.inkSoft, "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    }
  });
  el("rect", { x: px, y: 44, width: pw, height: 280, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, tr("lineN", { n: Math.min(shown, last) + 1, t: last + 1 }), px + pw / 2, 44 + 60, { size: "label", anchor: "middle", fill: C.inkSoft, maxw: pw - 30, sizes: ["label", "micro"] });
  if (shown >= last) {
    var same = n > 1 && cols[0][last] === cols[1][last];
    txt(g, cols[0][last], px + pw / 2, 44 + 150, { size: "xl", anchor: "middle", fill: C.goodDark, maxw: pw - 30, sizes: ["xl", "speech", "prompt"] });
    if (same) txt(g, tr("sameW"), px + pw / 2, 44 + 230, { size: "prompt", anchor: "middle", fill: C.good, maxw: pw - 30, sizes: ["prompt", "label"] });
  }
  bbtn(g, "simp", "Simplify", px, bh - 28 - 104, pw, 104, tr("simplify"), function () { var q = S.w; if (q.simp < last) { q.simp++; sfx.tick(); say(tr("mLine", { n: q.simp + 1, t: last + 1 })); } }, { kind: "primary", size: "prompt", disabled: S.closed || w.simp >= last });
}

/* ---------------------------------------------------------------- drawing: the pick steps */
function prPickView(g, bw, bh, r, id) {
  var t = r.picks[id], i, cx;
  if (t === "pred") {
    var colW = (bw - 88) / 4, unit = r.kind === "circ" ? "" : "";
    for (i = 1; i <= 3; i++) {
      cx = 44 + colW * (i - 1) + colW / 2;
      txt(g, tr("stepW", { k: i }), cx, 80, { size: "micro", anchor: "middle", fill: C.inkSoft, maxw: colW - 10, sizes: ["micro"] });
      prThumb(g, r, i, cx, 100, colW - 30, bh - 100 - 100, 60);
      chip(g, cx, bh - 28 - 36, String(prCount(r, i)), { size: "label", minw: 90, fill: C.goodPale, stroke: C.good, ink: C.goodDark });
    }
    cx = 44 + colW * 3 + colW / 2;
    txt(g, tr("stepW", { k: r.predK }), cx, 80, { size: "micro", anchor: "middle", fill: C.inkSoft, maxw: colW - 10, sizes: ["micro"] });
    el("rect", { x: cx - colW / 2 + 15, y: 100, width: colW - 30, height: bh - 100 - 100, rx: 22, fill: "none", stroke: C.inkSoft, "stroke-width": 4, "stroke-dasharray": "3 12", "stroke-linecap": "round" }, g);
    txt(g, "?", cx, 100 + (bh - 200) / 2 + T.display * 0.35, { size: "display", anchor: "middle", fill: C.inkSoft });
    chip(g, cx, bh - 28 - 36, "?", { size: "label", minw: 90 });
  } else if (t === "count") {
    var chT = tr("stepW", { k: r.slideTo }), cw2 = Math.max(180, measure(chT, T.micro) + 34);
    chip(g, 44 + cw2 / 2, 68, chT, { size: "micro", minw: 180, fill: "#fff", stroke: C.accent });
    prThumb(g, r, r.slideTo, bw / 2, 96, bw - 120, bh - 96 - 36, 60);
  } else {
    var q = r.calcK, c = prCount(r, q), rows = [["k² + 2k", q + "² + 2 × " + q + " = " + q * q + " + " + 2 * q + " = " + c], ["(k + 1)² − 1", "(" + q + " + 1)² − 1 = " + (q + 1) * (q + 1) + " − 1 = " + c], ["k × (k + 2)", q + " × " + (q + 2) + " = " + c]];
    txt(g, tr("stepW", { k: q }), bw / 2, 82, { size: "label", anchor: "middle", fill: C.inkSoft });
    rows.forEach(function (rw, n) {
      var y = 108 + n * 112;
      el("rect", { x: 44, y: y, width: bw - 88, height: 96, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
      txt(g, rw[1], bw / 2, y + 48 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: C.ink, maxw: bw - 130, sizes: ["prompt", "label", "micro"] });
    });
  }
}

/* ---------------------------------------------------------------- the engine */
function prWork(r) {
  var out = [], n, a = [];
  if (r.steps.indexOf("lassoA") >= 0 && r.steps.indexOf("lassoB") >= 0) {
    var k = r.lock.lassoA; out.push(tr("way1") + ": " + prExpr(r, k, "A", prCanon(r, k, "A")), tr("way2") + ": " + prExpr(r, k, "B", prCanon(r, k, "B")), tr("wTwo"));
  } else if (r.simp) prCols(r).forEach(function (ls) { out.push(ls.join(" = ")); });
  else if (r.picks && r.picks.pick2) { for (n = 1; n <= 4; n++) a.push(prCount(r, n)); out.push(tr("wTile1", { l: a.join(", ") }), tr("wTile2", { k: r.slideTo, c: prCount(r, r.slideTo) })); }
  else out.push(tr("wCalc", { k: r.calcK, q: r.calcK * r.calcK, d: 2 * r.calcK, c: prCount(r, r.calcK) }));
  return out;
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { var w = { k: 3, lay: "A", gA: [], gB: [], drag: null, sd: false, flash: null, tw: null, tok: [], ans: "", tested: false, simp: 0 }; prEnter(r, r.steps[0], w); return w; },
  onStep: function (r, id, w) { prEnter(r, id, w); },
  task: function (r, id, w) {
    var k = w.k;
    if (isPick(id)) { var t = r.picks[id]; return t === "pred" ? tr(r.kind === "circ" ? "tPred" : "tPredT", { k: r.predK }) : t === "count" ? tr("tTiles", { k: r.slideTo }) : tr("tWhy"); }
    if (id === "lassoA") return r.kind === "circ" ? tr("tSq", { k: prLock(r, id) }) : tr("tFrame", { k: prLock(r, id) });
    if (id === "lassoB") return tr("tRect", { k: prLock(r, id) });
    if (id === "slide") return tr("tSlide", { k: r.slideTo });
    if (id === "type") return tr(r.tt, { v: r.v });
    if (id === "simp") return tr("tSimp");
    return tr("tCalc", { k: r.calcK });
  },
  say: function (r, id) {
    if (isPick(id)) return r.picks[id] === "pred" ? tr("sPred") : tr("sPick");
    return tr(id === "lassoA" ? "sLasso" : id === "lassoB" ? "sRect" : id === "slide" ? "sSlide" : id === "type" ? "sType" : id === "simp" ? "sSimp" : "sCalc");
  },
  ready: function (r, id, w) {
    if (id === "lassoA") return w.gA.length > 0;
    if (id === "lassoB") return w.gB.length > 0;
    if (id === "slide") return w.k === r.slideTo;
    if (id === "type") return w.tok.length > 0;
    if (id === "simp") return w.simp >= prLines("sq", "k").length - 1;
    if (id === "calc") return w.ans.length > 0;
    return true;
  },
  judge: function (r, id, w) {
    var k, lay, gs, cv, q, bad = null;
    if (id === "lassoA" || id === "lassoB") {
      lay = id === "lassoA" ? "A" : "B"; k = w.k; gs = prGroups(w, lay); cv = prCover(r, k, lay, gs);
      if (!cv.miss.length && !cv.dup.length) return null;
      w.flash = { lay: lay, cells: cv.miss.concat(cv.dup).map(function (c) { return c[0] + "," + c[1]; }), t0: now() };
      for (k = 1; k <= 10; k++) later(k * 260 + 15, invalidate);   /* the pieces blink about 5 times: a redraw per blink, not one per frame */
      return { kind: "cover" };
    }
    if (id === "type") {
      w.tested = true;
      for (k = 1; k <= r.maxK; k++) {
        q = prParse(w.tok, r.v, k); if (isNaN(q)) return { kind: "parse" };
        if (q !== prCount(r, k) && !bad) bad = { kind: "wrong", s: k, a: q, b: prCount(r, k) };
      }
      if (bad) w.k = bad.s;
      return bad;
    }
    if (id === "calc") return parseInt(w.ans, 10) === prCount(r, r.calcK) ? null : { kind: "calc" };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "lassoA") { w.lay = "A"; w.tw = null; w.gA = prCanon(r, w.k, "A"); }
    if (id === "lassoB") { w.lay = "B"; w.tw = null; w.gB = prCanon(r, w.k, "B"); }
    if (id === "type") w.tok = prTok(r.form);
    if (id === "simp") w.simp = prLines("sq", "k").length - 1;
    if (id === "calc") w.ans = String(prCount(r, r.calcK));
    w.flash = null;
  },
  pick: function (r, id) {
    var t = r.picks[id], c, n;
    if (t === "pred") { c = prCount(r, r.predK); return { opts: (r.kind === "circ" ? [c - 3, c, c - 1, c + 1] : [c - 2, c, c + 2, c + 4]).map(String), ans: String(c) }; }
    if (t === "count") { n = r.slideTo; c = prCount(r, n); return { opts: [c - 4, c + 4, c, n * n].map(String), ans: String(c) }; }
    return { opts: [tr("oLuck"), tr("oSame"), tr("oOnly")], ans: tr("oSame") };
  },
  truth: function (r) {
    if (r.simp) return prFinal(r);
    if (r.picks && r.picks.pick2) return String(prCount(r, r.slideTo));
    if (r.calcK) return String(prCount(r, r.calcK));
    return String(prCount(r, r.predK));
  },
  msg: function (r, id, kind, j) {
    var w = S.w, k = w.k, e;
    if (isPick(id)) {
      var t = r.picks[id];
      if (kind === "right") return t === "pred" ? tr("rPred", { k: r.predK, a: prCount(r, r.predK) }) : t === "count" ? tr("rTiles", { k: r.slideTo, a: prCount(r, r.slideTo) }) : tr("rWhy");
      return kind === "ans" ? tr("ansPick") : tr("missPick");
    }
    if (id === "lassoA" || id === "lassoB") {
      var lay = id === "lassoA" ? "A" : "B";
      if (kind === "right") { e = prPillE(r, k, lay, prGroups(w, lay)); return lay === "B" ? tr("rRect", { e: e, a: prCount(r, k) }) : tr("rSq", { e: e }); }
      if (kind === "ans") return tr("ansL", { e: prPillE(r, k, lay, prCanon(r, k, lay)) });
      return tr("missL");
    }
    if (id === "slide") return tr(r.slideTo > 12 ? "rSlide2" : "rSlide", { k: r.slideTo });
    if (id === "type") {
      if (kind === "right") return tr("rType");
      if (kind === "ans") return tr("ansType", { f: prShow(prTok(r.form)) });
      return j && j.kind === "wrong" ? tr("missWrong", { s: j.s, a: j.a, b: j.b }) : tr("missParse");
    }
    if (id === "simp") return kind === "ans" ? tr("ansSimp") : r.simp.length > 1 ? tr("rSimp2", { f: prFinal(r) }) : tr("rSimp", { f: prFinal(r) });
    var a = prCount(r, r.calcK);
    return kind === "right" ? tr("rCalc", { k: r.calcK, a: a }) : kind === "ans" ? tr("ansCalc", { k: r.calcK, a: a }) : tr("missCalc", { k: r.calcK });
  },
  hints: function (r, id, w) {
    var k, a0, g;
    if (isPick(id)) {
      var t = r.picks[id];
      if (t === "pred") {
        a0 = prCount(r, 3); g = r.kind === "circ" ? 9 : 4;
        return r.kind === "circ" ? [tr("hPred1"), tr("hPredC2"), tr("hPredC3", { g: g, b: a0 })] : [tr("hPred1"), tr("hPredT2"), tr("hPredT3", { g: g, b: a0 })];
      }
      if (t === "count") return [tr("hTL1"), tr("hTL2"), tr("hTL3", { b: prCount(r, 1), g: 4, m: r.slideTo - 1 })];
      return [tr("hWh1", { k: r.calcK }), tr("hWh2"), tr("hWh3")];
    }
    if (id === "lassoA") return r.kind === "circ" ? [tr("hSq1"), tr("hSq2"), tr("hSq3")] : [tr("hFr1"), tr("hFr2"), tr("hFr3")];
    if (id === "lassoB") return [tr("hRect1"), tr("hRect2"), tr("hRect3")];
    if (id === "slide") return [tr("hSl1"), tr("hSl2"), tr("hSl3", { t: r.slideTo })];
    if (id === "type") return [tr("hTy1"), tr("hTy2", { v: r.v }), tr("hTy3", { f: prShow(prTok(r.form)) })];
    if (id === "simp") return [tr("hSi1"), tr("hSi2"), tr("hSi3")];
    return [tr("hCa1", { k: r.calcK }), tr("hCa2", { k: r.calcK }), tr("hCa3", { q: r.calcK * r.calcK, d: 2 * r.calcK })];
  },
  working: function (r) { return prWork(r); },
  snap: function (r, w, id) {
    var o = { stepK: w.k, layout: w.lay, groupsWay1: w.gA.length, groupsWay2: w.gB.length, typed: prShow(w.tok), simplifiedLines: w.simp + 1 };
    if (w.gA.length) o.way1 = prExpr(r, w.k, "A", w.gA);
    if (w.gB.length) o.way2 = prExpr(r, w.k, "B", w.gB);
    return o;
  },
  solve: function (r, id, w) {
    if (id === "lassoA") { w.lay = "A"; w.tw = null; w.gA = prCanon(r, w.k, "A"); }
    if (id === "lassoB") { w.lay = "B"; w.tw = null; w.gB = prCanon(r, w.k, "B"); }
    if (id === "slide") w.k = r.slideTo;
    if (id === "type") w.tok = prTok(r.form);
    if (id === "simp") w.simp = prLines("sq", "k").length - 1;
    if (id === "calc") w.ans = String(prCount(r, r.calcK));
  },
  wrong: function (r, id, w) {
    if (id === "lassoA") { w.lay = "A"; w.tw = null; w.gA = [[0, 0, 0, 0]]; }
    if (id === "lassoB") { w.lay = "B"; w.tw = null; w.gB = [[0, 0, 0, 0]]; }
    if (id === "type") w.tok = prTok(r.v + "+2");
    if (id === "calc") w.ans = "256";
  },
  introArt: function (g, x, y, w, h) {
    var cell = 56, ox = x + w / 2 - cell * 2, oy = y + h / 2 - cell * 2, rr, cc;
    for (rr = 0; rr < 4; rr++) for (cc = 0; cc < 4; cc++) if (!(rr === 3 && cc === 3)) el("circle", { cx: ox + cc * cell + cell / 2, cy: oy + rr * cell + cell / 2, r: 20, fill: PRCOL[(rr + cc) % 3], stroke: "#fff", "stroke-width": 3 }, g);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, r = roundOf(), id = stepId(), c, d, gl, n, i;
    if (PRG.sl && (id === "slide" || id === "type")) {
      var inSl = x >= PRG.sl.x0 - 30 && x <= PRG.sl.x1 + 30 && y >= PRG.sl.y0 - 10 && y <= PRG.sl.y1 + 10;
      if (kind === "down" && (name === "slider" || inSl)) { w.sd = true; prSetK(prKFromX(x)); return; }
      if (w.sd) { if (kind === "move") prSetK(prKFromX(x)); else w.sd = false; return; }
    }
    if ((id === "lassoA" || id === "lassoB") && PRG.grid) {
      if (w.tw) { if (kind === "down") softMiss(tr("mBusy")); return; }
      if (kind === "down") { c = prCellAt(x, y, true); if (c && !prEditable(id, w)) { softMiss(tr("sRect")); return; } if (c) w.drag = { r0: c[0], c0: c[1], r1: c[0], c1: c[1] }; }
      else if (kind === "move" && w.drag) { c = prCellAt(x, y, false); w.drag.r1 = c[0]; w.drag.c1 = c[1]; }
      else if (kind === "cancel") w.drag = null;
      else if (kind === "up" && w.drag) {
        c = prCellAt(x, y, false); w.drag.r1 = c[0]; w.drag.c1 = c[1]; d = prNorm(w.drag); w.drag = null; gl = prGroups(w, w.lay);
        if (d[0] === d[2] && d[1] === d[3] && !moved) {   /* a tap on a boxed piece takes its box away */
          for (i = gl.length - 1; i >= 0; i--) if (prIn(gl[i], d[0], d[1])) { gl.splice(i, 1); sfx.tick(); say(tr("mDrop")); return; }
          return;
        }
        if (prCirc(r, w.k, w.lay, d) === 0) { softMiss(tr("mEmpty")); return; }
        gl.push(d); w.flash = null; sfx.pop(); say(tr("mGroup", { n: gl.length, e: prPillE(r, w.k, w.lay, gl) }), "good");
      }
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), id = stepId(), w = S.w;
    PRG = {};
    if (isPick(id)) prPickView(g, bw, bh, r, id);
    else if (id === "type" || id === "calc") prTypeView(g, bw, bh, r, id, w);
    else if (id === "simp") prSimpView(g, bw, bh, r, w);
    else prGridView(g, bw, bh, r, id, w);
  },
  geo: function () { return { grid: PRG.grid || null, sl: PRG.sl || null, k: S.w.k, lay: S.w.lay, gA: S.w.gA, gB: S.w.gB, tok: S.w.tok, ans: S.w.ans, simp: S.w.simp }; },
  pillKeys: {
    sPred: 0, sLasso: 0, sRect: 0, sSlide: 0, sType: 0, sSimp: 0, sCalc: 0, sPick: 0, mGroup: { n: 4, e: "5 × 5 − 3 × 3 = 16" }, mBusy: 0, mDrop: 0, mEmpty: 0, mReg: 0, mRegA: 0, mLine: { n: 3, t: 3 },
    stepW: { k: 10 }, rPred: { k: 4, a: 24 }, rSq: { e: "5 × 5 − 3 × 3 = 16" }, rRect: { e: "4 × 6 = 24", a: 24 }, missL: 0, ansL: { e: "5 × 5 − 3 × 3 = 16" }, rSlide: { k: 10 }, rSlide2: { k: 15 },
    rType: 0, missParse: 0, missWrong: { s: 5, a: 100, b: 143 }, ansType: { f: "(n + 2)² − n²" }, rSimp: { f: "k² + 2k" }, rSimp2: { f: "k² + 2k" }, ansSimp: 0,
    rCalc: { k: 15, a: 255 }, missCalc: { k: 15 }, ansCalc: { k: 15, a: 255 }, rTiles: { k: 10, a: 44 }, rWhy: 0, missPick: 0, ansPick: 0,
    hPred1: 0, hPredC2: 0, hPredC3: { g: 9, b: 15 }, hPredT2: 0, hPredT3: { g: 4, b: 16 }, hSq1: 0, hSq2: 0, hSq3: 0, hRect1: 0, hRect2: 0, hRect3: 0, hFr1: 0, hFr2: 0, hFr3: 0,
    hSl1: 0, hSl2: 0, hSl3: { t: 15 }, hTy1: 0, hTy2: { v: "n" }, hTy3: { f: "(n + 2)² − n²" }, hSi1: 0, hSi2: 0, hSi3: 0, hCa1: { k: 15 }, hCa2: { k: 15 }, hCa3: { q: 225, d: 30 },
    hWh1: { k: 15 }, hWh2: 0, hWh3: 0, hTL1: 0, hTL2: 0, hTL3: { b: 8, g: 4, m: 9 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "pattern_regrouper" });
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
