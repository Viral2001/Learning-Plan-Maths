// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch12_viral_newtools/class7_ch12_factor_size_product_predictor.html ("Factor Size Product Predictor", M1.S12.T12.C52.2D1; the HTML's own id was class7_ch12_factor_size_product_predictor).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S12.T12.C52.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Factor Size Product Predictor board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Factor Size Product Predictor"></svg>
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
/* Factor Size Product Predictor · M1.S12.T12.C52.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 12 Another Peek Beyond the Point.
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
var TOOL_ID = "M1.S12.T12.C52.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch12:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Factor Size Product Predictor
// KEY: factor_size_product_predictor
// PICS: hero_predictor

/* NCERT Ganita Prakash Grade 7 ch 12, "Is the product always greater?": multiplying by a number above 1 enlarges, by a number between 0 and 1 shrinks.
   Learning object: a NUMBER LINE (with a zoomed strip) on which the two factors are pinned; the child predicts the size of the product
   (less than 1? greater than both / between / less than both) BEFORE the marker drops. Every decimal is an exact integer pair {n, d} = n / 10^d. */
Object.assign(STR, {
  title: ["Factor Size Product Predictor", "गुणनखंड के आकार से गुणनफल का अनुमान", "અવયવના કદ પરથી ગુણાકારનું અનુમાન"],
  blurb: ["Guess how big the product will be before you multiply.", "गुणा करने से पहले अंदाज़ा लगाओ कि गुणनफल कितना बड़ा होगा।", "ગુણાકાર કરતાં પહેલાં અંદાજ લગાવો કે ગુણાકાર કેટલો મોટો હશે."],
  finishTitle: ["Predicting how big a product is", "गुणनफल कितना बड़ा है, इसका अनुमान", "ગુણાકાર કેટલો મોટો છે તેનું અનુમાન"],
  tPick: ["Will {a} × {b} be less than 1?", "क्या {a} × {b} का गुणनफल 1 से छोटा होगा?", "શું {a} × {b} નો ગુણાકાર 1 થી નાનો હશે?"],
  tBin: ["Put {a} × {b} in a bin, then Check.", "{a} × {b} को एक डिब्बे में रखो, फिर जाँचें दबाओ।", "{a} × {b} ને એક ખાનામાં મૂકો, પછી તપાસો દબાવો."],
  tSlide: ["Hold 5. Slide the other number below 1.", "5 को स्थिर रखो। दूसरी संख्या को 1 से नीचे खिसकाओ।", "5 ને સ્થિર રાખો. બીજી સંખ્યાને 1 થી નીચે સરકાવો."],
  oYes: ["Yes, less than 1", "हाँ, 1 से छोटा", "હા, 1 થી નાનો"], oNo: ["No, 1 or more", "नहीं, 1 या अधिक", "ના, 1 કે વધુ"],
  bGt: ["Greater than both", "दोनों से बड़ा", "બંનેથી મોટો"], bBt: ["Between the two", "दोनों के बीच", "બંનેની વચ્ચે"], bLt: ["Less than both", "दोनों से छोटा", "બંનેથી નાનો"],
  held: ["Held: {x}", "स्थिर: {x}", "સ્થિર: {x}"], tOf: ["{f} of {g}", "{g} का {f}", "{g} નો {f}"],
  sayPick: ["Think first: less than 1, or not?", "पहले सोचो: 1 से छोटा या नहीं?", "પહેલાં વિચારો: 1 થી નાનો કે નહીં?"],
  sayBin: ["Drag the card into a bin.", "कार्ड को डिब्बे में खींचो।", "કાર્ડને ખાનામાં ખેંચો."],
  saySlide: ["Slide the number down past 1.", "संख्या को 1 के नीचे तक खिसकाओ।", "સંખ્યાને 1 થી નીચે સુધી સરકાવો."],
  mPut: ["Card is in. Now press Check.", "कार्ड रख दिया। अब जाँचें दबाओ।", "કાર્ડ મૂક્યું. હવે તપાસો દબાવો."],
  mCross: ["Crossed 1! The bin changed.", "1 पार किया! डिब्बा बदल गया।", "1 પાર કર્યું! ખાનું બદલાયું."],
  mOne: ["At 1, the product is {x} itself.", "1 पर गुणनफल {x} ही रहता है।", "1 પર ગુણાકાર {x} જ રહે છે."],
  rPickYes: ["Right! It will be less than 1.", "सही! यह 1 से छोटा होगा।", "સાચું! તે 1 થી નાનો હશે."],
  rPickNo: ["Right! It will be 1 or more.", "सही! यह 1 या अधिक होगा।", "સાચું! તે 1 કે વધુ હશે."],
  missPick: ["Look: both numbers against 1.", "देखो: दोनों संख्याएँ 1 के साथ।", "જુઓ: બંને સંખ્યાઓ 1 સાથે."],
  aPick: ["Answer: {t}.", "उत्तर: {t}।", "જવાબ: {t}."],
  rGt: ["{p} is greater than {a} and {b}.", "{p}, {a} और {b} दोनों से बड़ा है।", "{p}, {a} અને {b} બંનેથી મોટો છે."],
  rBt: ["{p} is between {a} and {b}.", "{p}, {a} और {b} के बीच है।", "{p}, {a} અને {b} ની વચ્ચે છે."],
  rLt: ["{p} is less than {a} and {b}.", "{p}, {a} और {b} दोनों से छोटा है।", "{p}, {a} અને {b} બંનેથી નાનો છે."],
  mPart: ["{f} of {g} is less than {g}.", "{g} का {f} हिस्सा, {g} से छोटा है।", "{g} નો {f} ભાગ, {g} થી નાનો છે."],
  mMore: ["{g} times {f} is more than {f}.", "{f} का {g} गुना, {f} से बड़ा है।", "{f} ના {g} ગણા, {f} થી મોટા છે."],
  mAllPart: ["{f} of {g} is smaller than both.", "{g} का {f} हिस्सा दोनों से छोटा है।", "{g} નો {f} ભાગ બંનેથી નાનો છે."],
  mBig: ["Both are above 1: it grows bigger.", "दोनों 1 से बड़ी हैं: गुणनफल बड़ा होता है।", "બંને 1 થી મોટી છે: ગુણાકાર મોટો થાય."],
  aBin: ["The marker shows it: {p}.", "निशान दिखाता है: {p}।", "નિશાન બતાવે છે: {p}."],
  rSlide: ["Below 1 the product changes bin.", "1 से नीचे गुणनफल का डिब्बा बदलता है।", "1 થી નીચે ગુણાકારનું ખાનું બદલાય છે."],
  aSlide: ["Slide below 1, like 0.4, to see.", "देखने के लिए 0.4 जैसा 1 से नीचे ले जाओ।", "જોવા માટે 0.4 જેવું 1 થી નીચે લઈ જાઓ."],
  hOrient: ["Is each number above 1, or between 0 and 1?", "हर संख्या 1 से बड़ी है या 0 और 1 के बीच?", "દરેક સંખ્યા 1 થી મોટી કે 0 અને 1 ની વચ્ચે?"],
  hStrat: ["Both above 1: bigger. Both below: smaller.", "दोनों 1 से बड़ी: बड़ा। दोनों छोटी: छोटा।", "બંને 1 થી મોટી: મોટો. બંને નાની: નાનો."],
  hSpec: ["One of each: the product is between.", "एक बड़ी, एक छोटी: गुणनफल बीच में।", "એક મોટી, એક નાની: ગુણાકાર વચ્ચે."],
  hBottom: ["The line shows the product. Try the next.", "रेखा पर गुणनफल दिखा है। अगला आज़माओ।", "રેખા પર ગુણાકાર દેખાય છે. આગળનું અજમાવો."],
  hS1: ["Slide down from 2. Watch the marker.", "2 से नीचे खिसकाओ। निशान देखो।", "2 થી નીચે સરકાવો. નિશાન જુઓ."],
  hS2: ["What happens at exactly 1?", "ठीक 1 पर क्या होता है?", "બરાબર 1 પર શું થાય છે?"],
  hS3: ["Go below 1. Watch the bin change.", "1 से नीचे जाओ। डिब्बा बदलता देखो।", "1 થી નીચે જાઓ. ખાનું બદલાતું જુઓ."],
  wGt: ["Both above 1 makes the product bigger than both.", "दोनों संख्याएँ 1 से बड़ी हों तो गुणनफल दोनों से बड़ा होता है।", "બંને સંખ્યાઓ 1 થી મોટી હોય તો ગુણાકાર બંનેથી મોટો થાય છે."],
  wBt: ["One above 1 and one below 1 puts the product between the two numbers.", "एक संख्या 1 से बड़ी और एक छोटी हो तो गुणनफल दोनों संख्याओं के बीच होता है।", "એક સંખ્યા 1 થી મોટી અને એક નાની હોય તો ગુણાકાર બંને સંખ્યાઓની વચ્ચે હોય છે."],
  wLt: ["Both below 1 makes the product smaller than both.", "दोनों संख्याएँ 1 से छोटी हों तो गुणनफल दोनों से छोटा होता है।", "બંને સંખ્યાઓ 1 થી નાની હોય તો ગુણાકાર બંનેથી નાનો થાય છે."],
  wEq: ["{a} × {b} = {p}", "{a} × {b} = {p}", "{a} × {b} = {p}"],
  wSlide: ["Above 1 the product grows; below 1 it shrinks.", "1 से ऊपर गुणनफल बढ़ता है; 1 से नीचे घटता है।", "1 થી ઉપર ગુણાકાર વધે છે; 1 થી નીચે ઘટે છે."]
});

/* ---- exact decimals: {n, d} = n / 10^d. Display strings come from the integers, never from a float. ---- */
function dMk(n, d) { return { n: n, d: d }; }
function dP10(d) { return Math.pow(10, d); }
function dVal(x) { return x.n / dP10(x.d); }                       /* a float, only ever used to place something on the screen */
function dCmp(x, y) { var a = x.n * dP10(y.d), b = y.n * dP10(x.d); return a < b ? -1 : a > b ? 1 : 0; }
function dMul(x, y) { return dMk(x.n * y.n, x.d + y.d); }
function dStr(x) {
  var s = String(x.n);
  if (x.d > 0) { while (s.length <= x.d) s = "0" + s; s = s.slice(0, s.length - x.d) + "." + s.slice(s.length - x.d); s = s.replace(/0+$/, "").replace(/\.$/, ""); }
  return s;
}
var D_ONE = dMk(1, 0);
function relOf(a, b) {   /* where a x b sits against its two factors: gt / bt / lt, or eq when it equals one of them */
  var p = dMul(a, b), hi = dCmp(a, b) >= 0 ? a : b, lo = hi === a ? b : a, c1 = dCmp(p, hi), c0 = dCmp(p, lo);
  return c1 > 0 ? "gt" : c0 < 0 ? "lt" : (c1 === 0 || c0 === 0) ? "eq" : "bt";
}

/* ---- number-line scales: hi = the right end, div = divisions, every = a number under every n-th tick ---- */
var SC10 = { hi: dMk(10, 0), div: 10, every: 5 }, SC1 = { hi: dMk(1, 0), div: 10, every: 5 }, SC01 = { hi: dMk(1, 1), div: 10, every: 5 },
    SC25 = { hi: dMk(25, 0), div: 5, every: 1 }, SC20 = { hi: dMk(20, 0), div: 4, every: 1 };
var CARDS = [
  { a: dMk(7, 0), b: dMk(6, 1), st: [SC10, SC1] },      /* 7 x 0.6   = 4.2    between */
  { a: dMk(7, 1), b: dMk(6, 1), st: [SC10, SC1] },      /* 0.7 x 0.6 = 0.42   less than both (zoomed strip) */
  { a: dMk(7, 1), b: dMk(6, 0), st: [SC10, SC1] },      /* 0.7 x 6   = 4.2    between */
  { a: dMk(7, 2), b: dMk(6, 2), st: [SC1, SC01] },      /* 0.07 x 0.06 = 0.0042  less than both (zoomed twice: 0 to 1, then 0 to 0.1) */
  { a: dMk(34, 1), b: dMk(65, 1), st: [SC25] },         /* 3.4 x 6.5 = 22.1   greater than both (line stretched to 25) */
  { a: dMk(75, 2), b: dMk(5, 0), st: [SC10, SC1] }      /* 0.75 x 5  = 3.75   between */
];
var HELD = dMk(5, 0);   /* the slider experiment holds one number at 5; the other slides 0.1 .. 3 (tenths 1 .. 30), starting at 2 */
var RR = [
  { steps: ["pick", "bin"], c: 0 }, { steps: ["pick", "bin"], c: 1 }, { steps: ["pick", "bin", "slide"], c: 2 },
  { steps: ["pick", "bin"], c: 3 }, { steps: ["pick", "bin"], c: 4 }, { steps: ["pick", "bin"], c: 5 }
];
var BN = ["gt", "bt", "lt"], BKEY = { gt: "bGt", bt: "bBt", lt: "bLt" }, RKEY = { gt: "rGt", bt: "rBt", lt: "rLt" }, WKEY = { gt: "wGt", bt: "wBt", lt: "wLt" };
var BG = [], FG = {};

function cdOf(r) { return CARDS[r.c]; }
function prodOf(c) { return dMul(c.a, c.b); }
function ltOne(c) { return dCmp(prodOf(c), D_ONE) < 0; }
function slots(c) { return { a: dStr(c.a), b: dStr(c.b), p: dStr(prodOf(c)) }; }
function ownerOf(x, st) { var k = 0, i; for (i = 0; i < st.length; i++) if (dCmp(x, st[i].hi) <= 0) k = i; return k; }
function smallOne(c) { return dCmp(c.a, D_ONE) < 0 ? c.a : c.b; }   /* the factor below 1 (the cards of "between" type have exactly one) */
function bigOne(c) { return dCmp(c.a, D_ONE) < 0 ? c.b : c.a; }
function partCase(c, chosen) {   /* "part of a number" replay: {f of g} when the child's bin is beaten by it, else null */
  var act = relOf(c.a, c.b);
  if (act === "bt" && chosen === "gt") return { f: smallOne(c), g: bigOne(c) };
  if (act === "lt" && (chosen === "gt" || chosen === "bt")) return { f: c.a, g: c.b };
  return null;
}

/* ---- drawing: number lines ---- */
function haloTxt(g, s, x, y, fill) {
  var t = txt(g, s, x, y, { size: "micro", anchor: "middle", fill: fill });
  t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t;
}
function xOn(sc, x0, len, v) { return x0 + len * dVal(v) / dVal(sc.hi); }
function drawLine(g, x0, len, y0, sc, strip) {
  var i, tx;
  el("line", { x1: x0, y1: y0, x2: x0 + len, y2: y0, stroke: strip ? C.accent : C.ink, "stroke-width": 6, "stroke-linecap": "round" }, g);
  for (i = 0; i <= sc.div; i++) {
    tx = x0 + len * i / sc.div; var major = i % sc.every === 0;
    el("line", { x1: tx, y1: y0, x2: tx, y2: y0 + (major ? 15 : 9), stroke: C.ink, "stroke-width": 3 }, g);
    if (major) { var tl = txt(g, dStr(dMk(sc.hi.n * i * (100 / sc.div), sc.hi.d + 2)), tx, y0 + 46, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft }); tl.setAttribute("stroke", "#FFF8E8"); tl.setAttribute("stroke-width", 7); tl.setAttribute("paint-order", "stroke"); tl.setAttribute("stroke-linejoin", "round"); }   /* a cloth-coloured halo keeps the zoom funnel's edge from striking the number */
  }
}
function drawOne(g, x0, len, y0, sc) {   /* the reference "1": a dashed upright through the line, labelled unless the line already numbers its 1 */
  if (dCmp(D_ONE, sc.hi) > 0) return;
  var x = xOn(sc, x0, len, D_ONE);
  el("line", { x1: x, y1: y0 - 30, x2: x, y2: y0 + 15, stroke: C.coral, "stroke-width": 5, "stroke-dasharray": "5 7", "stroke-linecap": "round" }, g);
  if (dCmp(D_ONE, sc.hi) < 0) haloTxt(g, "1", x, y0 + 46, C.coralDark);
}
function drawBand(g, x0, len, y0, sc, rel, c) {   /* the chosen region, painted on the line: the marker must land inside it */
  var hi = dCmp(c.a, c.b) >= 0 ? c.a : c.b, lo = hi === c.a ? c.b : c.a, hv = dVal(sc.hi), l, r;
  if (rel === "gt") { l = dVal(hi); r = hv; } else if (rel === "bt") { l = dVal(lo); r = dVal(hi); } else { l = 0; r = dVal(lo); }
  l = Math.min(l, hv); r = Math.min(r, hv); if (r - l <= 0) return;
  el("rect", { x: x0 + len * l / hv, y: y0 - 8, width: Math.max(8, len * (r - l) / hv), height: 16, rx: 8, fill: C.good, "fill-opacity": 0.38 }, g);
}
function drawMarks(g, x0, len, y0, sc, items, dropAt) {
  var hv = dVal(sc.hi), placed = [[], [], []];
  items.forEach(function (it) {
    it.x = x0 + len * dVal(it.v) / hv; it.s = dStr(it.v); it.hw = measure(it.s, T.micro) / 2 + 8;
    var lane = it.lane;
    if (lane == null) { lane = 0; while (lane < 2 && placed[lane].some(function (q) { return Math.abs(q.x - it.x) < q.hw + it.hw; })) lane++; }
    it.lane = lane; placed[lane].push(it);
  });
  items.forEach(function (it) {
    var p = it.kind === "p", col = p ? C.good : C.purple, ly = y0 - 26 - 52 * it.lane, an = p ? anim(dropAt, 450) : null;
    var mg = grp(g, an ? { class: "np-drop", style: an } : {});
    if (it.lane > 0) el("line", { x1: it.x, y1: y0 - 18, x2: it.x, y2: ly + 10, stroke: col, "stroke-width": 3, "stroke-dasharray": "3 8", "stroke-linecap": "round" }, mg);
    else el("line", { x1: it.x, y1: y0, x2: it.x, y2: y0 - 18, stroke: col, "stroke-width": 4, "stroke-linecap": "round" }, mg);
    if (p) el("path", { d: "M" + it.x + " " + (y0 - 15) + " L" + (it.x + 15) + " " + y0 + " L" + it.x + " " + (y0 + 15) + " L" + (it.x - 15) + " " + y0 + " Z", fill: col, stroke: "#fff", "stroke-width": 3, "stroke-linejoin": "round" }, mg);
    else el("circle", { cx: it.x, cy: y0, r: 10, fill: col, stroke: "#fff", "stroke-width": 3 }, mg);
    haloTxt(mg, it.s, clampN(it.x, 64, 1408), ly, p ? C.goodDark : C.purple);
  });
}
function cardChip(g, cx, cy, text, o) {
  o = o || {}; var size = o.size || "label", wd = Math.max(o.minw || 0, measure(text, T[size]) + (o.compact ? 44 : 60)), h = o.h || 76;
  var cg = grp(g, o.handle ? { "data-drag": "card" } : { "pointer-events": "none" });
  if (o.lift) el("rect", { x: cx - wd / 2 + 4, y: cy - h / 2 + 9, width: wd, height: h, rx: 22, fill: "#1D2330", "fill-opacity": 0.18 }, cg);
  el("rect", { x: cx - wd / 2, y: cy - h / 2, width: wd, height: h, rx: 22, fill: "#fff", stroke: C.purple, "stroke-width": o.lift ? 6 : 4 }, cg);
  txt(cg, text, cx, cy + T[size] * 0.35, { size: size, anchor: "middle", fill: C.ink });
  if (o.handle) el("rect", { x: cx - wd / 2 - 8, y: cy - h / 2 - 8, width: wd + 16, height: h + 16, fill: "transparent" }, cg);
  return wd;
}
function binRects(bw, bh, h) {
  var gap = 24, m = 60, wd = (bw - 2 * m - 2 * gap) / 3, y = bh - 30 - h, out = [], i;
  for (i = 0; i < 3; i++) out.push({ x: m + i * (wd + gap), y: y, w: wd, h: h });
  return out;
}
function binAt(x, y) { var i; for (i = 0; i < BG.length; i++) { var b = BG[i]; if (x >= b.x && x <= b.x + b.w && y >= b.y - 10 && y <= b.y + b.h + 20) return i; } return -1; }
function putBin(i) { var w = S.w; if (w.bin !== i) { w.bin = i; sfx.pop(); } say(tr("mPut"), "info"); }
function drawReplay(g, bw, ty, cw, rp) {
  var f = rp.f, gs = rp.g, rx = 60 + cw + 50, txtOf = tr("tOf", { f: f, g: gs }), chw = measure(txtOf, T.micro) + 40, bx = rx + chw + 24, gw = measure(gs, T.micro);
  var barW = Math.max(200, Math.min(560, bw - 70 - gw - 14 - bx)), shade = barW * Math.min(1, rp.fr);
  chip(g, rx + chw / 2, ty, txtOf, { size: "micro", fill: C.warmPale, stroke: C.warm, ink: C.warmDark, minw: chw });
  el("rect", { x: bx, y: ty - 19, width: barW, height: 38, rx: 8, fill: "#fff", stroke: C.ink, "stroke-width": 3 }, g);
  el("rect", { x: bx, y: ty - 19, width: shade, height: 38, rx: 8, fill: C.coralLight, "fill-opacity": 0.65 }, g);
  txt(g, gs, bx + barW + 14, ty + 11, { size: "micro", fill: C.ink });
}

function drawSlide(g, bw, bh, w) {
  var x0 = 100, len = bw - 200, y0 = 142, sc = SC20, mv = dMk(w.v, 1), p = dMul(HELD, mv), rel = w.v > 10 ? "gt" : w.v === 10 ? "eq" : "bt", i;
  drawLine(g, x0, len, y0, sc, false);
  drawMarks(g, x0, len, y0, sc, [{ v: mv, kind: "f", lane: 0 }, { v: HELD, kind: "f", lane: 0 }, { v: p, kind: "p", lane: 1 }], 0);
  var ry = 206, rh = 104, cy = ry + rh / 2, tx0 = 400, tx1 = 1030, hx = tx0 + (w.v - 1) / 29 * (tx1 - tx0), off = S.closed;
  pill2(g, 60, ry, 250, rh, tr("held", { x: dStr(HELD) }), { size: "prompt" });
  txt(g, "×", 346, cy + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: C.ink });
  el("rect", { x: tx0, y: cy - 8, width: tx1 - tx0, height: 16, rx: 8, fill: C.hair }, g);
  el("rect", { x: tx0, y: cy - 8, width: Math.max(0, hx - tx0), height: 16, rx: 8, fill: C.accentLight }, g);
  [[1, "0.1"], [10, "1"], [30, "3"]].forEach(function (m) {
    var mx = tx0 + (m[0] - 1) / 29 * (tx1 - tx0);
    el("line", { x1: mx, y1: cy - 18, x2: mx, y2: cy + 18, stroke: m[0] === 10 ? C.coral : C.inkSoft, "stroke-width": m[0] === 10 ? 5 : 3, "stroke-linecap": "round" }, g);
    txt(g, m[1], mx, cy + 62, { size: "micro", anchor: "middle", weight: REG, fill: m[0] === 10 ? C.coralDark : C.inkSoft });
  });
  stepper(g, "mv", bw - 60 - 330, ry, 330, rh, dStr(mv), function () { setV(S.w.v - 1); }, function () { setV(S.w.v + 1); }, { off: off, minusOff: w.v <= 1, plusOff: w.v >= 30 });
  chip(g, bw / 2, 348, dStr(mv) + " × " + dStr(HELD) + " = " + dStr(p), { size: "label", minw: 420, h: 50, fill: C.accentPale, stroke: C.accent });
  var bs = binRects(bw, bh, 110);
  BN.forEach(function (k, j) {
    var b = bs[j], lit = k === rel;
    el("rect", { x: b.x, y: b.y, width: b.w, height: b.h, rx: 26, fill: lit ? C.goodPale : "#fff", stroke: lit ? C.good : C.hair, "stroke-width": lit ? 6 : 3 }, g);
    txt(g, tr(BKEY[k]), b.x + b.w / 2, b.y + b.h / 2 + T.label * 0.35, { size: "label", anchor: "middle", fill: lit ? C.goodDark : C.inkSoft, maxw: b.w - 28, sizes: ["label", "micro"] });
  });
  if (!off) { var hg = grp(g, { "data-drag": "slide" }); el("rect", { x: tx0 - 44, y: cy - 52, width: tx1 - tx0 + 88, height: 104, fill: "transparent" }, hg); el("circle", { cx: hx, cy: cy, r: 30, fill: C.purple, stroke: "#fff", "stroke-width": 5 }, hg); el("circle", { cx: hx, cy: cy, r: 9, fill: "#fff" }, hg); }
  else { el("circle", { cx: hx, cy: cy, r: 30, fill: C.purple, stroke: "#fff", "stroke-width": 5 }, g); }
  FG.track = { x0: tx0, x1: tx1, y: cy }; FG.handle = [hx, cy];
}
function setV(nv) {
  var w = S.w; nv = clampN(Math.round(nv), 1, 30); if (nv === w.v || S.closed) return;
  var prev = w.bucket, b = nv > 10 ? "gt" : nv === 10 ? "eq" : "bt"; w.v = nv; w.minV = Math.min(w.minV, nv); w.bucket = b; sfx.tick();
  if (b !== prev) { if (b === "eq") say(tr("mOne", { x: dStr(HELD) }), "good"); else if (b === "bt") say(tr("mCross"), "good"); else say(tr("saySlide"), "info"); }
}
function fromX(x) { var t = FG.track; if (t) setV(1 + (x - t.x0) / (t.x1 - t.x0) * 29); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { bin: null, drag: null, shown: false, shownAt: 0, band: null, showOne: false, replay: null, v: 20, minV: 20, bucket: "gt" }; },
  task: function (r, id) {
    var c = cdOf(r);
    if (id === "pick") return tr("tPick", { a: dStr(c.a), b: dStr(c.b) });
    if (id === "bin") return tr("tBin", { a: dStr(c.a), b: dStr(c.b) });
    return tr("tSlide");
  },
  say: function (r, id) { return id === "pick" ? tr("sayPick") : id === "bin" ? tr("sayBin") : tr("saySlide"); },
  ready: function (r, id, w) { return id === "bin" ? w.bin != null : id === "slide" ? w.v < 10 : true; },
  judge: function (r, id, w) {
    if (id !== "bin") return null;
    var c = cdOf(r), want = BN.indexOf(relOf(c.a, c.b));
    if (w.bin === want) { w.shown = true; w.shownAt = now(); w.band = want; w.replay = null; return null; }
    var chosen = BN[w.bin], pc = partCase(c, chosen);
    w.replay = pc ? { f: dStr(pc.f), g: dStr(pc.g), fr: dVal(pc.f) } : null; w.bin = null;   /* the card goes back to the tray: the child must place it again */
    return { chosen: chosen };
  },
  reveal: function (r, id, w) {
    if (id === "bin") { var want = BN.indexOf(relOf(cdOf(r).a, cdOf(r).b)); w.bin = want; w.shown = true; w.shownAt = now(); w.band = want; w.replay = null; }
    if (id === "slide") { w.v = 4; w.minV = 4; w.bucket = "bt"; }
  },
  pick: function (r) { var c = cdOf(r); return { opts: [tr("oYes"), tr("oNo")], ans: ltOne(c) ? tr("oYes") : tr("oNo") }; },
  truth: function (r) { var c = cdOf(r); return dStr(prodOf(c)) + " (" + tr(BKEY[relOf(c.a, c.b)]) + ")"; },
  msg: function (r, id, kind, j) {
    var c = cdOf(r), s = slots(c), w = S.w;
    if (id === "pick") {
      if (kind === "right") return tr(ltOne(c) ? "rPickYes" : "rPickNo");
      w.showOne = true;
      return kind === "ans" ? tr("aPick", { t: tr(ltOne(c) ? "oYes" : "oNo") }) : tr("missPick");
    }
    if (id === "bin") {
      var act = relOf(c.a, c.b);
      if (kind === "right") return tr(RKEY[act], s);
      if (kind === "ans") return tr("aBin", s);
      var ch = j && j.chosen;
      if (act === "bt") return ch === "gt" ? tr("mPart", { f: dStr(smallOne(c)), g: dStr(bigOne(c)) }) : tr("mMore", { f: dStr(smallOne(c)), g: dStr(bigOne(c)) });
      if (act === "lt") return ch === "gt" ? tr("mPart", { f: s.a, g: s.b }) : tr("mAllPart", { f: s.a, g: s.b });
      return tr("mBig");
    }
    return kind === "ans" ? tr("aSlide") : tr("rSlide");
  },
  hints: function (r, id) {
    if (id === "slide") return [tr("hS1"), tr("hS2"), tr("hS3")];
    return [tr("hOrient"), tr("hStrat"), tr("hSpec"), tr("hBottom")];
  },
  onHint: function (r, id, w, rung) { if (rung === 3 && id !== "slide" && !w.shown) { w.shown = true; w.shownAt = now(); } },   /* the bottom-out rung puts the product on the line */
  working: function (r) {
    var c = cdOf(r), act = relOf(c.a, c.b), out = [tr(WKEY[act]), tr("wEq", slots(c)), tr(RKEY[act], slots(c))];
    if (r.steps.indexOf("slide") >= 0) out.push(tr("wSlide"));
    return out;
  },
  snap: function (r, w, id) {
    var c = cdOf(r), pi = r.steps.indexOf("pick"), pickDone = S.si > pi || S.closed;
    var o = { cardIndex: r.c, numA: dStr(c.a), numB: dStr(c.b), chosenBin: w.bin == null ? null : BN[w.bin],
      lessThanOne: pickDone ? ltOne(c) : (S.chosen == null ? null : S.chosen === 0), product: (w.shown || S.closed) ? dStr(prodOf(c)) : null };
    if (id === "slide") { o.heldNumber = dStr(HELD); o.movingNumber = dStr(dMk(w.v, 1)); o.product = dStr(dMul(HELD, dMk(w.v, 1))); }
    return o;
  },
  solve: function (r, id, w) {
    if (id === "bin") w.bin = BN.indexOf(relOf(cdOf(r).a, cdOf(r).b));
    if (id === "slide") { w.v = 4; w.minV = 4; w.bucket = "bt"; }
  },
  wrong: function (r, id, w) { if (id === "bin") w.bin = (BN.indexOf(relOf(cdOf(r).a, cdOf(r).b)) + 1) % 3; },
  introArt: function (g, x, y, w, h) {
    var y0 = y + h / 2 + 20, x0 = x + 50, len = w - 100, i;
    el("line", { x1: x0, y1: y0, x2: x0 + len, y2: y0, stroke: C.ink, "stroke-width": 6, "stroke-linecap": "round" }, g);
    for (i = 0; i <= 10; i++) el("line", { x1: x0 + len * i / 10, y1: y0, x2: x0 + len * i / 10, y2: y0 + 14, stroke: C.ink, "stroke-width": 3 }, g);
    pointDot(g, [x0 + len * 0.06, y0], "", { fill: C.purple }); pointDot(g, [x0 + len * 0.7, y0], "", { fill: C.purple }); pointDot(g, [x0 + len * 0.42, y0], "", { fill: C.good });
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId();
    if (id === "bin" && name === "card") {
      if (kind === "down" || kind === "move") w.drag = { x: x, y: y };
      else if (kind === "cancel") w.drag = null;
      else if (kind === "up") { var b = binAt(x, y); w.drag = null; if (moved) { if (b >= 0) putBin(b); else w.bin = null; } }
    } else if (id === "slide" && name === "slide" && (kind === "down" || kind === "move" || kind === "up")) fromX(x);
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId();
    BG = []; FG = { id: id, bw: bw, bh: bh };
    if (id === "slide") { drawSlide(g, bw, bh, w); return; }
    var c = cdOf(r), st = c.st, n = st.length, pk = id === "pick", x0 = 100, len = bw - 200, binH = 124, binTop = bh - 30 - binH, i;
    var area = pk ? bh - 60 - 110 : binTop - 14 - 84 - 14 - 30, pitch = clampN(area / n, 100, 150), y0s = [], prod = prodOf(c), rel = relOf(c.a, c.b);
    for (i = 0; i < n; i++) y0s.push(30 + 52 + i * pitch + (n === 1 ? (pitch - 106) / 2 : 0));
    /* the zoom: a pale funnel from the left end of the line above to the whole strip below */
    for (i = 1; i < n; i++) {
      var xr = xOn(st[i - 1], x0, len, st[i].hi), ya = y0s[i - 1], yb = y0s[i] - 52;
      el("path", { d: "M" + x0 + " " + ya + " L" + xr + " " + ya + " L" + (x0 + len) + " " + yb + " L" + x0 + " " + yb + " Z", fill: C.accentPale, "fill-opacity": 0.75 }, g);
      gline(g, [xr, ya], [x0 + len, yb], C.accentLight, 3, "6 8"); gline(g, [x0, ya], [x0, yb], C.accentLight, 3, "6 8");
    }
    /* each value is drawn on the finest line that holds it */
    var items = [];
    [c.a, c.b].forEach(function (v) { items.push({ v: v, kind: "f", k: ownerOf(v, st) }); });
    if (w.shown) items.push({ v: prod, kind: "p", k: ownerOf(prod, st) });
    for (i = 0; i < n; i++) {
      drawLine(g, x0, len, y0s[i], st[i], i > 0);
      if (w.shown && w.band != null) drawBand(g, x0, len, y0s[i], st[i], BN[w.band], c);
      if (w.showOne) drawOne(g, x0, len, y0s[i], st[i]);
      drawMarks(g, x0, len, y0s[i], st[i], items.filter(function (it) { return it.k === i; }), w.shownAt);
    }
    var text = dStr(c.a) + " × " + dStr(c.b), trayY = (30 + n * pitch + binTop - 14) / 2;
    if (pk) { cardChip(g, bw / 2, (30 + n * pitch + bh - 30) / 2, text + " = ?", { size: "prompt", h: 84, minw: 360 }); return; }
    /* the bins, then the card (drawn last: it is the drag handle) */
    BG = binRects(bw, bh, binH);
    var correct = BN.indexOf(rel);
    BN.forEach(function (k, j) {
      var b = BG[j], isAns = S.closed && j === correct, sel = w.bin === j && !isAns, ink = isAns ? C.goodDark : sel ? C.accentDark : C.accent;
      var bg = bbtn(g, "bin:" + k, tr(BKEY[k]), b.x, b.y, b.w, b.h, null, function () { putBin(j); }, { kind: isAns ? "good" : "ghost", selected: sel, r: 26, disabled: S.closed, dim: false });
      txt(bg, tr(BKEY[k]), b.x + b.w / 2, b.y + 40, { size: "label", anchor: "middle", fill: ink, maxw: b.w - 28, sizes: ["label", "micro"] });
    });
    var cw = measure(text, T.label) + 60, cx = w.replay ? 60 + cw / 2 : bw / 2;
    el("rect", { x: cx - cw / 2 - 6, y: trayY - 44, width: cw + 12, height: 88, rx: 26, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "8 10" }, g);
    FG.tray = [cx, trayY]; FG.bins = BG;
    if (w.replay && w.bin == null && !w.drag) drawReplay(g, bw, trayY, cw, w.replay);
    var live = !S.closed;
    if (w.drag && live) { cardChip(g, w.drag.x, w.drag.y, text, { lift: true, handle: true }); FG.card = [w.drag.x, w.drag.y]; }
    else if (w.bin != null) { var b2 = BG[w.bin]; cardChip(g, b2.x + b2.w / 2, b2.y + 88, text, { size: "micro", h: 56, compact: true, handle: live }); FG.card = [b2.x + b2.w / 2, b2.y + 88]; }
    else { cardChip(g, cx, trayY, text, { handle: live }); FG.card = [cx, trayY]; }
  },
  geo: function () { return { id: FG.id, card: FG.card, tray: FG.tray, bins: FG.bins, track: FG.track, handle: FG.handle, v: S.w.v }; },
  pillKeys: { sayPick: 0, sayBin: 0, saySlide: 0, mPut: 0, mCross: 0, mOne: { x: 5 }, rPickYes: 0, rPickNo: 0, missPick: 0, aPick: { t: "Yes, less than 1" },
    rGt: { p: "0.0042", a: "0.75", b: "0.07" }, rBt: { p: "0.0042", a: "0.75", b: "0.07" }, rLt: { p: "0.0042", a: "0.75", b: "0.07" },
    mPart: { f: "0.07", g: "0.06" }, mMore: { f: "0.75", g: "3.4" }, mAllPart: { f: "0.07", g: "0.06" }, mBig: 0, aBin: { p: "0.0042" }, rSlide: 0, aSlide: 0,
    hOrient: 0, hStrat: 0, hSpec: 0, hBottom: 0, hS1: 0, hS2: 0, hS3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "factor_size_product_predictor" });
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
