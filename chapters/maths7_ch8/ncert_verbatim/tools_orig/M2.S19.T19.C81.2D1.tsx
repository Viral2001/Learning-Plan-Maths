// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch8_viral_newtools/class7_ch8_quotient_size_predictor.html ("Quotient Size Predictor", M2.S19.T19.C81.2D1; the HTML's own id was class7_ch8_quotient_size_predictor).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S19.T19.C81.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Quotient Size Predictor board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Quotient Size Predictor"></svg>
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
/* Quotient Size Predictor · M2.S19.T19.C81.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 8 Working with Fractions.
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
var TOOL_ID = "M2.S19.T19.C81.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch8:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Quotient Size Predictor
// KEY: quotient_size_predictor
// PICS: hero_quotsize

/* NCERT Ganita Prakash Grade 7 ch 8, "When the quotient is bigger than the dividend" (dividing fractions).
   Learning object: a number line zoomed to the dividend (0 to the next whole number above it, so every piece is big and numbered). Set the divisor, press Divide: pieces as long as the divisor are laid end to end from 0 along the dividend and
   counted. A divisor above 1 gives fewer pieces than the dividend (smaller quotient), a divisor between 0 and 1 gives more (greater quotient), 1 changes nothing.
   Every fraction is an exact integer pair [n, d], reduced with gcd; nothing is ever a float on screen. */
Object.assign(STR, {
  title: ["Quotient Size Predictor", "भागफल का आकार अनुमान", "ભાગફળનું કદ અનુમાન"],
  blurb: ["Predict, then divide. Count the pieces that fit.", "अनुमान लगाओ, फिर भाग दो। समाने वाले टुकड़े गिनो।", "અનુમાન કરો, પછી ભાગાકાર કરો. સમાતા ટુકડા ગણો."],
  finishTitle: ["Greater or smaller quotients", "बड़े और छोटे भागफल", "મોટા અને નાના ભાગફળ"],
  dvd: ["Dividend", "भाज्य", "ભાજ્ય"], dvs: ["Divisor", "भाजक", "ભાજક"], quot: ["Quotient", "भागफल", "ભાગફળ"],
  divide: ["Divide", "भाग दें", "ભાગો"], again: ["Again", "फिर से", "ફરી"],
  cnt: ["Pieces: {n}", "टुकड़े: {n}", "ટુકડા: {n}"], dChip: ["Dividend {a}", "भाज्य {a}", "ભાજ્ય {a}"],
  qG: ["Quotient {q}: greater", "भागफल {q}: बड़ा", "ભાગફળ {q}: મોટું"], qS: ["Quotient {q}: smaller", "भागफल {q}: छोटा", "ભાગફળ {q}: નાનું"], qE: ["Quotient {q}: the same", "भागफल {q}: बराबर", "ભાગફળ {q}: સરખું"],
  tPred: ["Will {a} ÷ {b} be greater or smaller than {a}?", "क्या {a} ÷ {b} का भागफल {a} से बड़ा होगा या छोटा?", "{a} ÷ {b} નું ભાગફળ {a} થી મોટું થશે કે નાનું?"],
  tSet: ["Set the divisor to {b}. Then press Divide.", "भाजक {b} चुनो। फिर भाग दें दबाओ।", "ભાજક {b} પસંદ કરો. પછી ભાગો દબાવો."],
  tType: ["{a} ÷ {b}: count the pieces. Type the quotient.", "{a} ÷ {b}: टुकड़े गिनो। भागफल लिखो।", "{a} ÷ {b}: ટુકડા ગણો. ભાગફળ લખો."],
  tReg: ["Where is the divisor {b}?", "भाजक {b} कहाँ है?", "ભાજક {b} ક્યાં છે?"],
  tFind: ["Find a divisor that keeps the dividend the same.", "ऐसा भाजक खोजो जिससे भाज्य न बदले।", "એવો ભાજક શોધો જેથી ભાજ્ય ન બદલાય."],
  tUni: ["Dividing by 1 gives a quotient that is…", "1 से भाग देने पर भागफल होता है…", "1 થી ભાગતાં ભાગફળ થાય છે…"],
  oG: ["Greater", "बड़ा", "મોટું"], oS: ["Smaller", "छोटा", "નાનું"], oE: ["The same", "बराबर", "સરખું"],
  oAb: ["Above 1", "1 से बड़ा", "1 થી મોટો"], oBt: ["Between 0 and 1", "0 और 1 के बीच", "0 અને 1 ની વચ્ચે"], oOne: ["Exactly 1", "ठीक 1", "બરાબર 1"],
  sayPred: ["Look at the divisor. Make a guess.", "भाजक देखो। अनुमान लगाओ।", "ભાજક જુઓ. અનુમાન કરો."],
  saySet: ["Press − or + to set the divisor.", "भाजक चुनने के लिए − या + दबाओ।", "ભાજક પસંદ કરવા − કે + દબાવો."],
  sayType: ["Count the pieces. Type the quotient.", "टुकड़े गिनो। भागफल लिखो।", "ટુકડા ગણો. ભાગફળ લખો."],
  sayReg: ["Compare the divisor with 1.", "भाजक की 1 से तुलना करो।", "ભાજકની 1 સાથે સરખામણી કરો."],
  sayFind: ["Set a divisor and press Divide.", "भाजक चुनो और भाग दें दबाओ।", "ભાજક પસંદ કરો અને ભાગો દબાવો."],
  sayUni: ["Think: pieces of length 1.", "सोचो: 1 लंबाई के टुकड़े।", "વિચારો: 1 લંબાઈના ટુકડા."],
  mSetFirst: ["Set the divisor to {b} first.", "पहले भाजक {b} चुनो।", "પહેલાં ભાજક {b} પસંદ કરો."],
  mFits: ["{n} pieces of {b} fit in {a}.", "{a} में {b} के {n} टुकड़े समाते हैं।", "{a} માં {b} ના {n} ટુકડા સમાય છે."],
  mPart: ["Only part of a piece fits: {n}.", "टुकड़े का सिर्फ़ भाग समाता है: {n}।", "ટુકડાનો માત્ર ભાગ સમાય છે: {n}."],
  mFindG: ["Quotient is greater. Try a bigger divisor.", "भागफल बड़ा है। बड़ा भाजक आज़माओ।", "ભાગફળ મોટું છે. મોટો ભાજક અજમાવો."],
  mFindS: ["Quotient is smaller. Try a smaller divisor.", "भागफल छोटा है। छोटा भाजक आज़माओ।", "ભાગફળ નાનું છે. નાનો ભાજક અજમાવો."],
  mFindE: ["The quotient equals {a}! Press Check.", "भागफल {a} के बराबर है! जाँचें दबाओ।", "ભાગફળ {a} બરાબર છે! તપાસો દબાવો."],
  rPred: ["Good guess! Now divide to check.", "अच्छा अनुमान! अब भाग देकर जाँचो।", "સરસ અનુમાન! હવે ભાગીને તપાસો."],
  missPred: ["Is the divisor above 1 or below 1?", "भाजक 1 से बड़ा है या छोटा?", "ભાજક 1 થી મોટો છે કે નાનો?"],
  ansPred: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  rRun: ["Right! The quotient is {q}.", "सही! भागफल {q} है।", "સાચું! ભાગફળ {q} છે."],
  missRun: ["Count the pieces on the line again.", "रेखा पर टुकड़े फिर से गिनो।", "રેખા પર ટુકડા ફરી ગણો."],
  missMul: ["That is {a} × {b}. Count the pieces.", "यह {a} × {b} है। टुकड़े गिनो।", "આ {a} × {b} છે. ટુકડા ગણો."],
  ansRun: ["The quotient is {q}.", "भागफल {q} है।", "ભાગફળ {q} છે."],
  rFind: ["Yes! {a} ÷ 1 = {a}. Nothing changes.", "हाँ! {a} ÷ 1 = {a}। कुछ नहीं बदला।", "હા! {a} ÷ 1 = {a}. કંઈ બદલાયું નહીં."],
  ansFind: ["Divisor 1 keeps {a} the same.", "भाजक 1 से {a} नहीं बदलता।", "ભાજક 1 થી {a} બદલાતું નથી."],
  rAb: ["Above 1: the quotient is smaller.", "1 से बड़ा: भागफल छोटा होता है।", "1 થી મોટો: ભાગફળ નાનું થાય."],
  rBt: ["Below 1: the quotient is greater.", "1 से छोटा: भागफल बड़ा होता है।", "1 થી નાનો: ભાગફળ મોટું થાય."],
  rOne: ["Exactly 1: the quotient is the same.", "ठीक 1: भागफल वही रहता है।", "બરાબર 1: ભાગફળ સરખું રહે."],
  missReg: ["Compare the divisor with 1 again.", "भाजक की 1 से फिर तुलना करो।", "ભાજકની 1 સાથે ફરી સરખામણી કરો."],
  ansReg: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  rUni: ["Yes! Dividing by 1 changes nothing.", "हाँ! 1 से भाग देने पर कुछ नहीं बदलता।", "હા! 1 થી ભાગવાથી કંઈ બદલાતું નથી."],
  missUni: ["How many pieces of length 1 fit?", "1 लंबाई के कितने टुकड़े समाते हैं?", "1 લંબાઈના કેટલા ટુકડા સમાય?"],
  hP1: ["Is the divisor above 1 or between 0 and 1?", "भाजक 1 से बड़ा है या 0 और 1 के बीच?", "ભાજક 1 થી મોટો છે કે 0 અને 1 ની વચ્ચે?"],
  hP2: ["Above 1: fewer pieces. Below 1: more.", "1 से बड़ा: कम टुकड़े। 1 से छोटा: ज़्यादा।", "1 થી મોટો: ઓછા ટુકડા. 1 થી નાનો: વધુ."],
  hP3: ["How many pieces of {b} fit in {a}?", "{a} में {b} के कितने टुकड़े समाएँगे?", "{a} માં {b} ના કેટલા ટુકડા સમાશે?"],
  hS1: ["Press − or + until the divisor is {b}.", "जब तक भाजक {b} न हो − या + दबाओ।", "ભાજક {b} થાય ત્યાં સુધી − કે + દબાવો."],
  hS2: ["Then press Divide to lay the pieces.", "फिर टुकड़े बिछाने के लिए भाग दें दबाओ।", "પછી ટુકડા ગોઠવવા ભાગો દબાવો."],
  hS3: ["Each piece is {b} long. Watch them fit.", "हर टुकड़ा {b} लंबा है। उन्हें समाते देखो।", "દરેક ટુકડો {b} લાંબો છે. તેમને સમાતા જુઓ."],
  hT1: ["How many pieces did the counter reach?", "गिनती कितने टुकड़ों तक पहुँची?", "ગણતરી કેટલા ટુકડા સુધી પહોંચી?"],
  hT2: ["Count whole pieces, then the part left.", "पूरे टुकड़े गिनो, फिर बचा भाग।", "આખા ટુકડા ગણો, પછી બાકીનો ભાગ."],
  hT3: ["Use the / key to type a fraction.", "भिन्न लिखने के लिए / कुंजी दबाओ।", "અપૂર્ણાંક લખવા / કી દબાવો."],
  hR1: ["Compare the divisor {b} with 1.", "भाजक {b} की 1 से तुलना करो।", "ભાજક {b} ની 1 સાથે સરખામણી કરો."],
  hR2: ["Is {b} more than 1, less than 1, or 1?", "{b}, 1 से ज़्यादा है, कम है, या 1 है?", "{b} 1 થી વધુ છે, ઓછો છે કે 1 છે?"],
  hR3a: ["A piece longer than 1: fewer fit.", "1 से लंबा टुकड़ा: कम समाते हैं।", "1 થી લાંબો ટુકડો: ઓછા સમાય."],
  hR3b: ["A piece shorter than 1: more fit.", "1 से छोटा टुकड़ा: ज़्यादा समाते हैं।", "1 થી ટૂંકો ટુકડો: વધુ સમાય."],
  hF1: ["Try divisors above 1, then below 1.", "पहले 1 से बड़े, फिर 1 से छोटे भाजक आज़माओ।", "પહેલાં 1 થી મોટા, પછી નાના ભાજક અજમાવો."],
  hF2: ["Above 1 shrinks it. Below 1 grows it.", "1 से बड़ा घटाता है। 1 से छोटा बढ़ाता है।", "1 થી મોટો ઘટાડે. 1 થી નાનો વધારે."],
  hF3: ["Look for the one in between: pieces of 1.", "बीच वाला खोजो: 1 लंबाई के टुकड़े।", "વચ્ચેનો શોધો: 1 લંબાઈના ટુકડા."],
  hU1: ["Think of pieces that are 1 long.", "1 लंबाई के टुकड़ों के बारे में सोचो।", "1 લંબાઈના ટુકડા વિશે વિચારો."],
  hU2: ["How many such pieces fit in a number?", "ऐसे कितने टुकड़े एक संख्या में समाते हैं?", "આવા કેટલા ટુકડા એક સંખ્યામાં સમાય?"],
  hU3: ["As many as the number itself.", "जितनी वह संख्या खुद है।", "સંખ્યા જેટલા જ."],
  wAb: ["A divisor above 1 gives a smaller quotient.", "1 से बड़े भाजक से भागफल छोटा मिलता है।", "1 થી મોટા ભાજકથી ભાગફળ નાનું મળે છે."],
  wBt: ["A divisor between 0 and 1 gives a greater quotient.", "0 और 1 के बीच के भाजक से भागफल बड़ा मिलता है।", "0 અને 1 ની વચ્ચેના ભાજકથી ભાગફળ મોટું મળે છે."],
  wOne: ["Dividing by 1 leaves the number unchanged.", "1 से भाग देने पर संख्या नहीं बदलती।", "1 થી ભાગવાથી સંખ્યા બદલાતી નથી."],
  wFind: ["Pieces of length 1 fit exactly as many times as the dividend.", "1 लंबाई के टुकड़े भाज्य जितनी बार ही समाते हैं।", "1 લંબાઈના ટુકડા ભાજ્ય જેટલી વાર જ સમાય છે."],
  pieceOf: ["Each piece is {b} long.", "हर टुकड़ा {b} लंबा है।", "દરેક ટુકડો {b} લાંબો છે."]
});

var DIVS = [[1, 4], [1, 2], [2, 3], [1, 1], [3, 2], [2, 1], [3, 1]], DVDS = [[2, 1], [3, 1], [4, 1], [5, 1], [6, 1]];
var RR = [
  { D: [6, 1], d: [3, 1], steps: ["pickP", "run", "pickR"], po: ["oG", "oS", "oE"], ro: ["oAb", "oBt", "oOne"] },
  { D: [6, 1], d: [1, 4], steps: ["pickP", "run", "pickR"], po: ["oS", "oE", "oG"], ro: ["oBt", "oOne", "oAb"] },
  { D: [1, 8], d: [1, 4], zoom: true, steps: ["pickP", "run", "pickR"], po: ["oE", "oG", "oS"], ro: ["oAb", "oOne", "oBt"] },
  { D: [9, 1], d: [3, 2], steps: ["pickP", "run", "pickR"], po: ["oS", "oG", "oE"], ro: ["oOne", "oBt", "oAb"] },
  { D: [9, 1], d: [2, 3], steps: ["pickP", "run", "pickR"], po: ["oG", "oE", "oS"], ro: ["oBt", "oAb", "oOne"] },
  { find: true, steps: ["run", "pickU"], uo: ["oS", "oE", "oG"] }
];
var QX0 = 70, QY = 140;

/* ---- exact fractions [n, d] ---- */
function qfr(n, d) { var g = gcd(n, d) || 1; return [n / g, d / g]; }
function qdiv(a, b) { return qfr(a[0] * b[1], a[1] * b[0]); }
function qeq(a, b) { return a[0] * b[1] === b[0] * a[1]; }
function qnum(a) { return a[0] / a[1]; }
function qtxt(a) { return a[1] === 1 ? String(a[0]) : a[0] + "/" + a[1]; }
function qmix(a) { var wh = Math.floor(a[0] / a[1]), rm = a[0] - wh * a[1]; return !rm ? String(wh) : wh ? wh + " " + rm + "/" + a[1] : rm + "/" + a[1]; }
function qIdx(f) { for (var i = 0; i < DIVS.length; i++) if (qeq(DIVS[i], f)) return i; return 3; }
function qparse(s) {
  var m = /^(\d+)(?:\/(\d+))?$/.exec(s || ""); if (!m) return null;
  var n = +m[1], d = m[2] == null ? 1 : +m[2]; return d > 0 ? qfr(n, d) : null;
}
/* ---- the state of the board ---- */
function qD(r, w) { return r.find ? DVDS[w.Di] : r.D; }
function qd(r, w, id) { return (r.find || id === "run") ? DIVS[w.di] : r.d; }
function qq(r, w, id) { return qdiv(qD(r, w), qd(r, w, id)); }
function qdur(q) { return clampN(900 + 110 * Math.ceil(qnum(q)), 1500, 3300); }
function qprog(w, q) { return !w.ran ? 0 : !w.t0 ? 1 : clampN((now() - w.t0) / qdur(q), 0, 1); }
function qdone(r, w) { return !!w.ran && qprog(w, qq(r, w, "run")) >= 1; }
function qM(D) { return Math.floor(qnum(D)) + 1; }   /* the line runs 0..qM: the dividend plus a little room, never a fixed 30 */
function qglyph(a) { var t = qtxt(a); return t === "1/2" ? "\u00BD" : t === "1/3" ? "\u2153" : t === "2/3" ? "\u2154" : t; }   /* the part of a piece, one short glyph that fits a 44-unit piece */
function qreg(d) { return qnum(d) > 1 ? 0 : qnum(d) < 1 ? 1 : 2; }
var QREG = ["oAb", "oBt", "oOne"], QRIGHT = ["rAb", "rBt", "rOne"], QWHY = ["wAb", "wBt", "wOne"];
function qFits(r, w) {   /* "24 pieces of 1/4 fit in 6." from the state */
  var D = qD(r, w), d = qd(r, w, "run"), q = qdiv(D, d);
  return q[0] >= q[1] ? tr("mFits", { n: qmix(q), b: qtxt(d), a: qtxt(D) }) : tr("mPart", { n: qtxt(q) });
}
function qSet(w, i, find) { w.di = clampN(i, 0, DIVS.length - 1); if (find) { w.ran = false; w.t0 = 0; w.said = false; } sfx.tick(); }
function qSetD(w, i) { w.Di = clampN(i, 0, DVDS.length - 1); w.ran = false; w.t0 = 0; w.said = false; sfx.tick(); }
function qDivide() {
  var r = roundOf(), w = S.w; if (stepId() !== "run" || (w.ran && !qdone(r, w))) return;
  if (!r.find && w.di !== qIdx(r.d)) { softMiss(tr("mSetFirst", { b: qtxt(r.d) })); return; }
  w.ran = true; w.t0 = now(); w.said = false; w.typed = ""; tween(qdur(qq(r, w, "run")) + 80); sfx.fold();
}
function qKey(k) {
  var w = S.w; if (!qdone(roundOf(), w)) return; sfx.tick();
  if (k === "bk") w.typed = w.typed.slice(0, -1);
  else if (k === "/") { if (w.typed && w.typed.indexOf("/") < 0) w.typed += "/"; }
  else if (w.typed.length < 5) w.typed += k;
}
/* ---- drawing helpers (kept inside this file) ---- */
function qfrac(g, ns, ds, cx, cy, size, fill) {   /* a stacked fraction (ds = null: plain text); numerator and denominator are clear of the bar by ~0.3 em */
  if (ds == null) { txt(g, ns, cx, cy + size * 0.35, { anchor: "middle", fill: fill }).setAttribute("font-size", size); return; }
  var tw = Math.max(measure(ns, size), measure(ds, size)) + 16;
  txt(g, ns, cx, cy - size * 0.3, { anchor: "middle", fill: fill }).setAttribute("font-size", size);
  el("line", { x1: cx - tw / 2, x2: cx + tw / 2, y1: cy, y2: cy, stroke: fill || C.ink, "stroke-width": Math.max(3, size * 0.07), "stroke-linecap": "round" }, g);
  txt(g, ds, cx, cy + size * 1.0, { anchor: "middle", fill: fill }).setAttribute("font-size", size);
}
function qexpr(g, toks, cx, cy, size, fill, maxw) {   /* strings are text, [n, d] arrays are stacked fractions (d = 1 is a plain number) */
  var sz = size, gap, tot;
  function wOf(t, s) { return typeof t === "string" ? measure(t, s) : t[1] === 1 ? measure(String(t[0]), s) : Math.max(measure(String(t[0]), s), measure(String(t[1]), s)) + 16; }
  for (;;) { gap = sz * 0.4; tot = 0; toks.forEach(function (t, i) { tot += wOf(t, sz) + (i ? gap : 0); }); if (tot <= maxw || sz <= 31) break; sz -= 4; }
  var x = cx - tot / 2;
  toks.forEach(function (t) {
    var wd = wOf(t, sz), mid = x + wd / 2;
    if (typeof t === "string") txt(g, t, mid, cy + sz * 0.35, { anchor: "middle", fill: fill }).setAttribute("font-size", sz);
    else qfrac(g, String(t[0]), t[1] === 1 ? null : String(t[1]), mid, cy, sz, fill);
    x += wd + gap;
  });
}
function qstep(g, idm, idp, x, y, w, f, canDec, canInc, onDec, onInc, off) {   /* [ - ] stacked-fraction readout [ + ] */
  bbtn(g, idm, "less", x, y, TOUCH, TOUCH, "−", onDec, { kind: "ghost", size: "xl", disabled: off || !canDec });
  el("rect", { x: x + TOUCH + 6, y: y, width: w - 2 * TOUCH - 12, height: TOUCH, rx: 20, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  qfrac(g, String(f[0]), f[1] === 1 ? null : String(f[1]), x + w / 2, y + TOUCH / 2, f[1] === 1 ? 52 : 44, C.ink);
  bbtn(g, idp, "more", x + w - TOUCH, y, TOUCH, TOUCH, "+", onInc, { kind: "ghost", size: "xl", disabled: off || !canInc });
}
function qchip(g, cx, y, text, stroke, lo, hi) {   /* a readout chip, centred on cx but kept inside [lo, hi] */
  var wc = measure(text, T.micro) + 34, x = clampN(cx, lo + wc / 2, hi - wc / 2); chip(g, x, y, text, { size: "micro", stroke: stroke }); return { x: x, w: wc };
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { di: r.find ? 5 : 3, Di: 1, ran: false, t0: 0, said: false, typed: "" }; },
  task: function (r, id, w) {
    var a = qtxt(qD(r, w)), b = qtxt(qd(r, w, id));
    if (id === "pickP") return tr("tPred", { a: a, b: b });
    if (id === "pickR") return tr("tReg", { b: b });
    if (id === "pickU") return tr("tUni");
    return r.find ? tr("tFind") : qdone(r, w) ? tr("tType", { a: a, b: b }) : tr("tSet", { b: qtxt(r.d) });
  },
  say: function (r, id, w) {
    return id === "pickP" ? tr("sayPred") : id === "pickR" ? tr("sayReg") : id === "pickU" ? tr("sayUni") : r.find ? tr("sayFind") : w.ran ? tr("sayType") : tr("saySet");
  },
  ready: function (r, id, w) {
    if (!qdone(r, w)) return false;
    return r.find ? qeq(DIVS[w.di], [1, 1]) : !!qparse(w.typed);
  },
  judge: function (r, id, w) {
    var D = qD(r, w), d = qd(r, w, id);
    if (r.find) return qeq(d, [1, 1]) ? null : { kind: qnum(d) > 1 ? "above" : "below" };
    var p = qparse(w.typed), q = qdiv(D, d);
    if (p && qeq(p, q)) return null;
    return p && qeq(p, qfr(D[0] * d[0], D[1] * d[1])) ? { kind: "mul" } : { kind: "val" };
  },
  reveal: function (r, id, w) {
    if (id !== "run") return;
    w.said = true; w.ran = true; w.t0 = 0;
    if (r.find) w.di = 3; else { w.di = qIdx(r.d); w.typed = qtxt(qdiv(r.D, r.d)); }
  },
  pick: function (r, id) {
    var ks = id === "pickP" ? r.po : id === "pickR" ? r.ro : r.uo, ans = id === "pickP" ? (qnum(r.d) > 1 ? "oS" : qnum(r.d) < 1 ? "oG" : "oE") : id === "pickR" ? QREG[qreg(r.d)] : "oE";
    return { opts: ks.map(function (k) { return tr(k); }), ans: tr(ans) };
  },
  truth: function (r) { return r.find ? "1" : qtxt(qdiv(r.D, r.d)); },
  msg: function (r, id, kind, j) {
    var w = S.w, D = qD(r, w), d = qd(r, w, id), q = qdiv(D, d);
    if (id === "pickP") return kind === "right" ? tr("rPred") : kind === "ans" ? tr("ansPred") : tr("missPred");
    if (id === "pickR") return kind === "right" ? tr(QRIGHT[qreg(r.d)]) : kind === "ans" ? tr("ansReg") : tr("missReg");
    if (id === "pickU") return kind === "right" ? tr("rUni") : kind === "ans" ? tr("ansPred") : tr("missUni");
    if (r.find) return kind === "right" ? tr("rFind", { a: qtxt(D) }) : kind === "ans" ? tr("ansFind", { a: qtxt(D) }) : tr(j && j.kind === "above" ? "mFindS" : "mFindG");
    return kind === "right" ? tr("rRun", { q: qtxt(q) }) : kind === "ans" ? tr("ansRun", { q: qtxt(q) }) : j && j.kind === "mul" ? tr("missMul", { a: qtxt(D), b: qtxt(d) }) : tr("missRun");
  },
  hints: function (r, id, w) {
    var b = qtxt(qd(r, w, id));
    if (id === "pickP") return [tr("hP1"), tr("hP2"), tr("hP3", { a: qtxt(r.D), b: b })];
    if (id === "pickR") return [tr("hR1", { b: b }), tr("hR2", { b: b }), tr(qreg(r.d) === 0 ? "hR3a" : "hR3b")];
    if (id === "pickU") return [tr("hU1"), tr("hU2"), tr("hU3")];
    if (r.find) return [tr("hF1"), tr("hF2"), tr("hF3")];
    if (w.ran) return [tr("hT1"), tr("hT2"), tr("hT3")];
    return [tr("hS1", { b: qtxt(r.d) }), tr("hS2"), tr("hS3", { b: qtxt(r.d) })];
  },
  working: function (r) {
    if (r.find) return [tr("wFind"), tr("wOne")];
    var q = qdiv(r.D, r.d), rd = [r.d[1], r.d[0]];
    return [qtxt(r.D) + " ÷ " + qtxt(r.d) + " = " + qtxt(r.D) + " × " + qtxt(rd) + " = " + qtxt(q), tr(QWHY[qreg(r.d)])];
  },
  snap: function (r, w, id) {
    var D = qD(r, w), d = qd(r, w, id), dn = qdone(r, w);
    return { dividend: qtxt(D), divisor: qtxt(d), piecesThatFit: dn ? qmix(qdiv(D, d)) : null, comparison: dn ? (qnum(d) > 1 ? "smaller" : qnum(d) < 1 ? "greater" : "equal") : null, typed: w.typed || "", cardIndex: S.i };
  },
  solve: function (r, id, w) { this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id !== "run") return;
    w.said = true; w.ran = true; w.t0 = 0;
    if (r.find) w.di = 5; else { w.di = qIdx(r.d); w.typed = "99"; }
  },
  introArt: function (g, x, y, w, h) {
    var cy = y + h / 2, i; gline(g, [x + 40, cy], [x + w - 40, cy], C.ink, 6);
    for (i = 0; i < 4; i++) el("rect", { x: x + 40 + i * 110, y: cy - 60, width: 110, height: 54, fill: i % 2 ? "#9FC0E3" : "#BCD3EC", stroke: "#fff", "stroke-width": 3 }, g);
  },
  geo: function () { var r = roundOf(); return { di: S.w.di, d: qtxt(qd(r, S.w, stepId())), D: qtxt(qD(r, S.w)), ran: S.w.ran, typed: S.w.typed }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pick = isPick(id), find = !!r.find, i;
    var Dv = qD(r, w), dv = qd(r, w, id), q = qdiv(Dv, dv), prog = qprog(w, q), done = !!w.ran && prog >= 1;
    var XW = bw - 140, mx = r.zoom ? 1 : qM(Dv), k = XW / mx, zoneTop = 262, zoneBot = bh - 40, Z = zoneBot - zoneTop;
    function xv(v) { return QX0 + v * k; }
    var xD = xv(qnum(Dv)), xq = xv(qnum(q)), dn = qnum(dv), off = qnum(q) > mx, xm = off ? xv(mx) : xq;   /* a quotient past the end of the zoomed line points off it */
    if (done && !w.said) {   /* the pieces have all been laid: say what the count was, once */
      w.said = true; sfx.pop();
      if (find) say(qeq(dv, [1, 1]) ? tr("mFindE", { a: qtxt(Dv) }) : tr(qnum(dv) > 1 ? "mFindS" : "mFindG"), "info"); else say(qFits(r, w), "info");
    }
    /* the number line */
    el("line", { x1: QX0 - 14, y1: QY, x2: QX0 + XW + 14, y2: QY, stroke: C.ink, "stroke-width": 6, "stroke-linecap": "round" }, g);
    var N = r.zoom ? 8 : mx, major = r.zoom ? 4 : 1;
    for (i = 0; i <= N; i++) {
      var xx = QX0 + XW * i / N, big = i % major === 0;
      el("line", { x1: xx, y1: QY, x2: xx, y2: QY + (big ? 22 : 12), stroke: C.ink, "stroke-width": big ? 4 : 3 }, g);
      if (big && !(done && Math.abs(xx - xm) < 52)) txt(g, r.zoom ? ["0", "1/2", "1"][i / 4] : String(i), xx, QY + 56, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft });
    }
    /* the pieces, laid end to end from 0 along the dividend */
    var sy = QY - 46, sh = 40, whole, part;
    if (!w.ran) {
      el("rect", { x: xv(0), y: sy, width: Math.max(8, k * dn), height: sh, rx: 4, fill: "none", stroke: C.accent, "stroke-width": 4, "stroke-dasharray": "10 8" }, g);
    } else {
      if (done) { whole = Math.floor(q[0] / q[1]); part = (q[0] - whole * q[1]) / q[1]; }
      else { var tot = prog * qnum(q); whole = Math.floor(tot + 1e-9); part = tot - whole; if (part < 1e-6) part = 0; }
      for (i = 0; i < whole; i++) {
        el("rect", { x: xv(i * dn), y: sy, width: k * dn, height: sh, fill: i % 2 ? "#9FC0E3" : "#BCD3EC", stroke: "#fff", "stroke-width": 2 }, g);
        if (measure(String(i + 1), T.micro) + 8 <= k * dn) txt(g, String(i + 1), xv(i * dn) + k * dn / 2, sy + sh / 2 + 11, { size: "micro", anchor: "middle", fill: C.accentDark });
      }
      if (part > 0) {
        el("rect", { x: xv(whole * dn), y: sy, width: k * dn * part, height: sh, fill: C.warmPale, stroke: C.warm, "stroke-width": 2 }, g);
        el("rect", { x: xv(whole * dn), y: sy, width: k * dn, height: sh, rx: 4, fill: "none", stroke: C.warm, "stroke-width": 4, "stroke-dasharray": "10 8" }, g);
        if (done) { var pg = qglyph(qfr(q[0] - whole * q[1], q[1])); if (measure(pg, T.micro) + 8 <= k * dn * part) txt(g, pg, xv(whole * dn) + k * dn * part / 2, sy + sh / 2 + 11, { size: "micro", anchor: "middle", fill: C.warmDark }); }
      }
    }
    /* the dividend marker (above the line) */
    var dc = qchip(g, xD, 64, tr("dChip", { a: qtxt(Dv) }), C.purple, 30, bw - 30);
    gline(g, [xD, 88], [xD, QY], C.purple, 5);
    el("circle", { cx: xD, cy: QY, r: 14, fill: C.purple, stroke: "#fff", "stroke-width": 3 }, g);
    /* the pieces counter */
    if (w.ran) { var ct = tr("cnt", { n: done ? qmix(q) : String(whole) }), cw = measure(ct, T.micro) + 34; chip(g, xD > bw / 2 ? 60 + cw / 2 : bw - 60 - cw / 2, 64, ct, { size: "micro", stroke: C.accent }); }
    /* the quotient marker (below the line) once every piece is down */
    if (done) {
      var cmp = qnum(q) > qnum(Dv) ? "qG" : qnum(q) < qnum(Dv) ? "qS" : "qE", qc = qchip(g, xm, QY + 90, tr(cmp, { q: qtxt(q) }), C.warm, 30, bw - 30);
      gline(g, [xm, QY], [xm, QY + 66], C.warm, 4, "3 9");
      if (off) el("path", { d: "M" + (xm - 8) + " " + (QY - 18) + " L" + (xm + 20) + " " + QY + " L" + (xm - 8) + " " + (QY + 18) + " Z", fill: C.warm, stroke: "#fff", "stroke-width": 3, "stroke-linejoin": "round" }, g);
      else el("circle", { cx: xm, cy: QY, r: xm === xD ? 8 : 14, fill: C.warm, stroke: "#fff", "stroke-width": 3 }, g);
    }
    /* below the line: what is being asked */
    if (pick) {
      var cy = zoneTop + Z * 0.42, toks = id === "pickP" ? [Dv, "÷", dv, "=", "?"] : [Dv, "÷", dv, "="], rd = [dv[1], dv[0]], pu = [Dv[0] * rd[0], Dv[1] * rd[1]];
      if (id !== "pickP") {
        if (find) toks.push(Dv);
        else { toks.push(Dv, "×", rd, "="); if (pu[1] !== 1 && !(pu[0] === q[0] && pu[1] === q[1])) toks.push(pu, "="); toks.push(q); }
      }
      qexpr(g, toks, bw / 2, cy, 56, C.ink, bw - 100);
      var cap = id === "pickP" ? tr("pieceOf", { b: qtxt(dv) }) : S.closed ? tr(find ? "wOne" : QWHY[qreg(r.d)]) : qFits(r, w);
      txt(g, cap, bw / 2, cy + 106, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: bw - 100 });
      return;
    }
    var keys = !find && w.ran, ctrlY = zoneTop + Math.round((Z - TOUCH) / 2) + 14, running = !!w.ran && !done;
    if (!keys) {
      var pw = Math.floor((bw - 120 - 60) / 3), x1 = 60 + pw + 30, x2 = 60 + 2 * (pw + 30);
      txt(g, tr("dvd"), 60, ctrlY - 16, { size: "micro", weight: REG, fill: C.inkSoft });
      txt(g, tr("dvs"), x1, ctrlY - 16, { size: "micro", weight: REG, fill: C.inkSoft });
      if (find) qstep(g, "dv-", "dv+", 60, ctrlY, pw, Dv, w.Di > 0, w.Di < DVDS.length - 1, function () { qSetD(w, w.Di - 1); }, function () { qSetD(w, w.Di + 1); }, running);
      else {
        el("rect", { x: 60, y: ctrlY, width: pw, height: TOUCH, rx: 20, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
        qfrac(g, String(Dv[0]), Dv[1] === 1 ? null : String(Dv[1]), 60 + pw / 2, ctrlY + TOUCH / 2, Dv[1] === 1 ? 52 : 44, C.ink);
      }
      qstep(g, "ds-", "ds+", x1, ctrlY, pw, dv, w.di > 0, w.di < DIVS.length - 1, function () { qSet(w, w.di - 1, find); }, function () { qSet(w, w.di + 1, find); }, running);
      bbtn(g, "divide", "Divide", x2, ctrlY, pw, TOUCH, tr("divide"), qDivide, { kind: "primary", size: "prompt", disabled: running });
    } else {
      var kx = bw - 60 - (6 * TOUCH + 5 * 8), ky = zoneTop + Math.round((Z - (2 * TOUCH + 8)) / 2), ks = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "/", "bk"];
      txt(g, tr("quot"), 60, ctrlY - 16, { size: "micro", weight: REG, fill: C.inkSoft });
      el("rect", { x: 60, y: ctrlY, width: 380, height: TOUCH, rx: 20, fill: "#fff", stroke: C.accent, "stroke-width": 3 }, g);
      var ty = w.typed || "", sl = ty.indexOf("/");
      if (!ty) txt(g, "?", 250, ctrlY + TOUCH / 2 + 18, { size: "xl", anchor: "middle", fill: C.inkSoft });
      else if (sl < 0) txt(g, ty, 250, ctrlY + TOUCH / 2 + 18, { size: "xl", anchor: "middle", fill: C.ink });
      else qfrac(g, ty.slice(0, sl), ty.slice(sl + 1) || "?", 250, ctrlY + TOUCH / 2, 44, C.ink);
      bbtn(g, "again", "Again", 454, ctrlY, 250, TOUCH, tr("again"), function () { var w2 = S.w; if (qdone(roundOf(), w2)) { w2.t0 = now(); tween(qdur(qq(roundOf(), w2, "run")) + 80); sfx.fold(); } }, { kind: "ghost", size: "prompt", disabled: running });
      ks.forEach(function (key, n) {
        var bx = kx + (n % 6) * (TOUCH + 8), by = ky + Math.floor(n / 6) * (TOUCH + 8);
        var b = bbtn(g, "key:" + key, key === "bk" ? "delete" : key, bx, by, TOUCH, TOUCH, key === "bk" ? null : key, function () { qKey(key); }, { kind: "ghost", size: "xl", disabled: !done });
        if (key === "bk") {
          var mx0 = bx + TOUCH / 2, my = by + TOUCH / 2, ic = done ? C.accent : C.inkSoft;
          el("path", { d: "M" + (mx0 - 30) + " " + my + " L" + (mx0 - 12) + " " + (my - 20) + " H" + (mx0 + 30) + " V" + (my + 20) + " H" + (mx0 - 12) + " Z", fill: "none", stroke: ic, "stroke-width": 4, "stroke-linejoin": "round" }, b);
          el("path", { d: "M" + (mx0 - 2) + " " + (my - 9) + " l14 18 M" + (mx0 + 12) + " " + (my - 9) + " l-14 18", stroke: ic, "stroke-width": 4, "stroke-linecap": "round" }, b);
        }
      });
    }
  },
  pillKeys: {
    sayPred: 0, saySet: 0, sayType: 0, sayReg: 0, sayFind: 0, sayUni: 0, mSetFirst: { b: "2/3" }, mFits: { n: "13 1/2", b: "2/3", a: "9" }, mPart: { n: "1/2" },
    mFindG: 0, mFindS: 0, mFindE: { a: "6" }, rPred: 0, missPred: 0, ansPred: 0, rRun: { q: "27/2" }, missRun: 0, missMul: { a: "1/8", b: "1/4" }, ansRun: { q: "27/2" },
    rFind: { a: "6" }, ansFind: { a: "6" }, rAb: 0, rBt: 0, rOne: 0, missReg: 0, ansReg: 0, rUni: 0, missUni: 0,
    hP1: 0, hP2: 0, hP3: { a: "1/8", b: "1/4" }, hS1: { b: "2/3" }, hS2: 0, hS3: { b: "2/3" }, hT1: 0, hT2: 0, hT3: 0, hR1: { b: "3/2" }, hR2: { b: "3/2" }, hR3a: 0, hR3b: 0,
    hF1: 0, hF2: 0, hF3: 0, hU1: 0, hU2: 0, hU3: 0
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "quotient_size_predictor" });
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
