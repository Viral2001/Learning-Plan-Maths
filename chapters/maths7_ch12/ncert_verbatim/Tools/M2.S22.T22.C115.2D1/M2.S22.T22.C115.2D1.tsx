// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch12_viral_newtools/class7_ch12_same_stretch_divisor_clearer.html ("Same Stretch Divisor Clearer", M2.S22.T22.C115.2D1; the HTML's own id was class7_ch12_same_stretch_divisor_clearer).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S22.T22.C115.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Same Stretch Divisor Clearer board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Same Stretch Divisor Clearer"></svg>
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
/* Same Stretch Divisor Clearer · M2.S22.T22.C115.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 12 Another Peek Beyond the Point.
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
var TOOL_ID = "M2.S22.T22.C115.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Same Stretch Divisor Clearer
// KEY: same_stretch_divisor_clearer
// PICS: hero_clearer

/* NCERT Ganita Prakash Grade 7 ch 12 (Another Peek Beyond the Point), dividing by a decimal.
   Learning object: the DIVISION AS A FRACTION FRAME. x 10 on the top AND the bottom keeps the value (the chain of equal fractions grows),
   x 10 on the bottom only is refused by a lock, and once the divisor is whole the long division panel opens (place value, regrouping into tenths...).
   Every number is exact integer arithmetic (the decimals are held as an integer and a count of places), never a float. */
Object.assign(STR, {
  title: ["Same Stretch Divisor Clearer", "बराबर गुणा से भाजक साफ़", "સરખા ગુણાકારથી ભાજક સાફ"],
  blurb: ["Multiply top and bottom by 10. Make the divisor whole.", "ऊपर और नीचे को 10 से गुणा करो। भाजक पूर्ण बनाओ।", "ઉપર અને નીચે 10 થી ગુણો. ભાજકને પૂર્ણ બનાવો."],
  finishTitle: ["Six divisions cleared and checked", "छह भाग साफ़ करके जाँचे", "છ ભાગાકાર સાફ કરીને તપાસ્યા"],
  tPred: ["Will {a} ÷ {b} be bigger or smaller than {a}?", "{a} ÷ {b} का भागफल {a} से बड़ा होगा या छोटा?", "{a} ÷ {b} નું ભાગફળ {a} કરતાં મોટું હશે કે નાનું?"],
  tWork: ["Press × 10 until the divisor is whole. Then divide.", "भाजक पूर्ण होने तक × 10 दबाओ। फिर भाग करो।", "ભાજક પૂર્ણ થાય ત્યાં સુધી × 10 દબાવો. પછી ભાગો."],
  tWorkWhole: ["The divisor {b} is whole already. Divide {a} ÷ {b}.", "भाजक {b} पहले से पूर्ण है। {a} ÷ {b} करो।", "ભાજક {b} પહેલેથી પૂર્ણ છે. {a} ÷ {b} કરો."],
  tCheck: ["Check: {q} × {b} = ?  Does it give back {a}?", "जाँच: {q} × {b} = ? क्या {a} वापस मिला?", "તપાસ: {q} × {b} = ? શું {a} પાછું મળ્યું?"],
  tCheckRep: ["Check: {q} × {b} = ?  Is it exactly {a}?", "जाँच: {q} × {b} = ? क्या ठीक {a} है?", "તપાસ: {q} × {b} = ? શું બરાબર {a} છે?"],
  oBig: ["Bigger than {a}", "{a} से बड़ा", "{a} કરતાં મોટું"], oSmall: ["Smaller than {a}", "{a} से छोटा", "{a} કરતાં નાનું"], oSame: ["The same as {a}", "{a} के बराबर", "{a} જેટલું જ"],
  times: ["× 10 both", "× 10 दोनों", "× 10 બંને"], lockBtn: ["× 10 divisor", "भाजक × 10", "ભાજક × 10"], write: ["Write it", "लिखें", "લખો"],
  wholeNow: ["The divisor is whole", "भाजक पूर्ण है", "ભાજક પૂર્ણ છે"], quotW: ["Quotient", "भागफल", "ભાગફળ"],
  lockedNote: ["Long division opens when the divisor is whole.", "भाजक पूर्ण होने पर लंबा भाग खुलेगा।", "ભાજક પૂર્ણ થાય ત્યારે લાંબો ભાગાકાર ખુલશે."],
  pFit: ["How many {B}s fit in {p}? Pick the digit.", "{p} में {B} कितनी बार समाता है? अंक चुनो।", "{p} માં {B} કેટલી વાર સમાય? અંક પસંદ કરો."],
  pBring: ["Bring down {d}: {p}. How many {B}s fit?", "{d} उतारो: {p}। {B} कितनी बार समाता है?", "{d} ઉતારો: {p}. {B} કેટલી વાર સમાય?"],
  pReg: ["Regroup {r} into {u}: now {p}. How many {B}s fit?", "{r} को {u} में बदलो: अब {p}। {B} कितनी बार?", "{r} ને {u} માં બદલો: હવે {p}. {B} કેટલી વાર?"],
  pDone: ["All digits written. Quotient: {q}", "सब अंक लिख दिए। भागफल: {q}", "બધા અંક લખાયા. ભાગફળ: {q}"],
  pRep: ["Remainder {r} keeps returning: {q}", "शेषफल {r} बार-बार लौटता है: {q}", "શેષ {r} વારંવાર આવે છે: {q}"],
  pl1: ["tenths", "दसवाँ भाग", "દશાંશ"], pl2: ["hundredths", "सौवाँ भाग", "સોમો ભાગ"], pl3: ["thousandths", "हज़ारवाँ भाग", "હજારમો ભાગ"], pl4: ["ten-thousandths", "दस-हज़ारवाँ भाग", "દસ હજારમો ભાગ"],
  bNoteQ: ["Dividend: {a}", "भाज्य: {a}", "ભાજ્ય: {a}"],
  bNoteExact: ["It gives back the dividend {a}.", "यह भाज्य {a} वापस देता है।", "આ ભાજ્ય {a} પાછું આપે છે."],
  bNoteNear: ["Very close to {a}, but not exact.", "{a} के बहुत पास, पर ठीक नहीं।", "{a} ની ખૂબ નજીક, પણ બરાબર નહીં."],
  sayP: ["Think first. Pick an answer.", "पहले सोचो। उत्तर चुनो।", "પહેલાં વિચારો. જવાબ પસંદ કરો."],
  sayW: ["Press × 10 until the divisor is whole.", "भाजक पूर्ण होने तक × 10 दबाओ।", "ભાજક પૂર્ણ થાય ત્યાં સુધી × 10 દબાવો."],
  sayWw: ["The divisor is whole. Start dividing.", "भाजक पूर्ण है। भाग शुरू करो।", "ભાજક પૂર્ણ છે. ભાગાકાર શરૂ કરો."],
  sayC: ["Multiply back. Pick the product.", "वापस गुणा करो। गुणनफल चुनो।", "પાછા ગુણો. ગુણાકાર પસંદ કરો."],
  mTimes: ["Both × 10. The value stays the same.", "दोनों × 10। मान वही रहता है।", "બંને × 10. કિંમત એ જ રહે છે."],
  mTimesMore: ["Same value. {b} is not whole yet.", "मान वही। {b} अभी पूर्ण नहीं।", "કિંમત એ જ. {b} હજી પૂર્ણ નથી."],
  mWhole: ["Same value. {b} is whole. Now divide.", "मान वही। {b} पूर्ण है। अब भाग करो।", "કિંમત એ જ. {b} પૂર્ણ છે. હવે ભાગો."],
  mAlready: ["The divisor is already whole.", "भाजक पहले से पूर्ण है।", "ભાજક પહેલેથી પૂર્ણ છે."],
  mLock: ["Only one? The fraction would change!", "सिर्फ़ एक? भिन्न बदल जाएगी!", "ફક્ત એક? અપૂર્ણાંક બદલાઈ જશે!"],
  mBig: ["{q} × {B} = {t} is more than {p}.", "{q} × {B} = {t}, {p} से ज़्यादा है।", "{q} × {B} = {t}, {p} કરતાં વધારે છે."],
  mSmall: ["{q} × {B} = {t}. {B} still fits again.", "{q} × {B} = {t}। {B} अभी और समाएगा।", "{q} × {B} = {t}. {B} હજી સમાશે."],
  mPlace: ["{q} × {B} = {t}. {p} − {t} = {m}.", "{q} × {B} = {t}। {p} − {t} = {m}।", "{q} × {B} = {t}. {p} − {t} = {m}."],
  mAllDone: ["All digits written. Press Check.", "सब अंक लिख दिए। जाँचें दबाओ।", "બધા અંક લખાયા. તપાસો દબાવો."],
  mRep: ["Remainder {r} returns. It never stops.", "शेषफल {r} लौटता है। यह रुकता नहीं।", "શેષ {r} પાછો આવે છે. અટકતું નથી."],
  rPredBig: ["Right! Dividing by less than 1 gives more.", "सही! 1 से कम से भाग देने पर बड़ा मिलता है।", "સાચું! 1 થી ઓછાથી ભાગતાં મોટું મળે."],
  rPredSmall: ["Right! Dividing by more than 1 gives less.", "सही! 1 से बड़े से भाग देने पर छोटा मिलता है।", "સાચું! 1 થી મોટાથી ભાગતાં નાનું મળે."],
  missP: ["Compare {b} with 1. Try again.", "{b} की 1 से तुलना करो। फिर कोशिश करो।", "{b} ને 1 સાથે સરખાવો. ફરી પ્રયત્ન કરો."],
  ansPBig: ["Bigger, because {b} is less than 1.", "बड़ा, क्योंकि {b}, 1 से कम है।", "મોટું, કારણ કે {b}, 1 કરતાં ઓછું છે."],
  ansPSmall: ["Smaller, because {b} is more than 1.", "छोटा, क्योंकि {b}, 1 से ज़्यादा है।", "નાનું, કારણ કે {b}, 1 કરતાં વધારે છે."],
  rWork: ["Well done! {a} ÷ {b} = {q}", "शाबाश! {a} ÷ {b} = {q}", "શાબાશ! {a} ÷ {b} = {q}"],
  rWorkRep: ["Good! This division never stops.", "बढ़िया! यह भाग कभी नहीं रुकता।", "સરસ! આ ભાગાકાર કદી અટકતો નથી."],
  missWork: ["Finish the division first.", "पहले भाग पूरा करो।", "પહેલાં ભાગાકાર પૂરો કરો."],
  ansWork: ["Here is the whole division: {q}", "यह रहा पूरा भाग: {q}", "આ રહ્યો પૂરો ભાગાકાર: {q}"],
  rCheck: ["{q} × {b} = {p}. It matches {a}!", "{q} × {b} = {p}। यह {a} से मिलता है!", "{q} × {b} = {p}. તે {a} સાથે મળે છે!"],
  rCheckRep: ["{p} is very close to {a}, not exact.", "{p}, {a} के बहुत पास है, ठीक नहीं।", "{p}, {a} ની ખૂબ નજીક છે, બરાબર નહીં."],
  missC: ["{x} is not {a}. Try again.", "{x}, {a} नहीं है। फिर कोशिश करो।", "{x}, {a} નથી. ફરી પ્રયત્ન કરો."],
  missCEx: ["Not exact. Multiply again.", "ठीक नहीं। फिर से गुणा करो।", "બરાબર નથી. ફરી ગુણો."],
  hP1: ["Compare the divisor {b} with 1.", "भाजक {b} की 1 से तुलना करो।", "ભાજક {b} ને 1 સાથે સરખાવો."],
  hP2: ["How many {b}s fit in 1?", "1 में {b} कितनी बार समाता है?", "1 માં {b} કેટલી વાર સમાય?"],
  hP3a: ["{b} is under 1, so the quotient grows.", "{b}, 1 से कम है, इसलिए भागफल बढ़ता है।", "{b}, 1 થી ઓછું છે, તેથી ભાગફળ વધે."],
  hP3b: ["{b} is over 1, so the quotient shrinks.", "{b}, 1 से ज़्यादा है, इसलिए भागफल घटता है।", "{b}, 1 થી વધારે છે, તેથી ભાગફળ ઘટે."],
  hW1: ["Is the divisor a whole number yet?", "क्या भाजक अभी पूर्ण संख्या है?", "શું ભાજક હજી પૂર્ણ સંખ્યા છે?"],
  hW2: ["Multiply both by the same 10 or 100.", "दोनों को एक ही 10 या 100 से गुणा करो।", "બંનેને એક જ 10 કે 100 થી ગુણો."],
  hW3: ["× 10 once per decimal place of {b}.", "{b} के हर दशमलव स्थान के लिए एक × 10।", "{b} ના દરેક દશાંશ સ્થાન માટે એક × 10."],
  hD1: ["How many {B}s fit in the marked part?", "चुने भाग में {B} कितनी बार समाता है?", "પસંદ કરેલા ભાગમાં {B} કેટલી વાર સમાય?"],
  hD2: ["Find the biggest digit that stays under {p}.", "सबसे बड़ा अंक चुनो जो {p} से ऊपर न जाए।", "સૌથી મોટો અંક શોધો જે {p} થી વધે નહીં."],
  hD3: ["Try {q} × {B} = {t}. Is it over {p}?", "{q} × {B} = {t} देखो। क्या यह {p} से ज़्यादा?", "{q} × {B} = {t} અજમાવો. શું તે {p} થી વધારે છે?"],
  hC1: ["Multiply the quotient by the divisor {b}.", "भागफल को भाजक {b} से गुणा करो।", "ભાગફળને ભાજક {b} થી ગુણો."],
  hC2: ["Add the decimal places of both numbers.", "दोनों के दशमलव स्थान जोड़ो।", "બંનેનાં દશાંશ સ્થાન ઉમેરો."],
  hC3: ["The product should come back to {a}.", "गुणनफल {a} पर लौटना चाहिए।", "ગુણાકાર {a} પર પાછો આવવો જોઈએ."],
  wk1: ["{a} ÷ {b} = {a2} ÷ {b2}, because × 10 on both keeps the value.", "{a} ÷ {b} = {a2} ÷ {b2}, क्योंकि दोनों को × 10 करने से मान नहीं बदलता।", "{a} ÷ {b} = {a2} ÷ {b2}, કારણ કે બંનેને × 10 કરતાં કિંમત બદલાતી નથી."],
  wk1w: ["{b} is whole already, so divide {a} ÷ {b} at once.", "{b} पहले से पूर्ण है, इसलिए {a} ÷ {b} सीधे करो।", "{b} પહેલેથી પૂર્ણ છે, તેથી {a} ÷ {b} સીધું કરો."],
  wk2: ["{a2} ÷ {b2} = {q}.", "{a2} ÷ {b2} = {q}।", "{a2} ÷ {b2} = {q}."],
  wk2r: ["{a2} ÷ {b2} = {q}. The remainder {r} keeps returning.", "{a2} ÷ {b2} = {q}। शेषफल {r} बार-बार लौटता है।", "{a2} ÷ {b2} = {q}. શેષ {r} વારંવાર આવે છે."],
  wk3: ["Check: {q} × {b} = {p}, back to {a}.", "जाँच: {q} × {b} = {p}, {a} पर लौटे।", "તપાસ: {q} × {b} = {p}, {a} પર પાછા."],
  wk3r: ["Check: {q} × {b} = {p}, very close to {a}.", "जाँच: {q} × {b} = {p}, {a} के बहुत पास।", "તપાસ: {q} × {b} = {p}, {a} ની ખૂબ નજીક."]
});

/* ---- exact decimals: a value is an integer n and a count of places dp (n / 10^dp) ---- */
function p10(e) { var v = 1; while (e-- > 0) v *= 10; return v; }
function decStr(n, dp) {
  var s = String(n), t;
  if (dp <= 0) return s;
  while (s.length <= dp) s = "0" + s;
  t = s.slice(0, s.length - dp) + "." + s.slice(s.length - dp);
  return t.replace(/0+$/, "").replace(/\.$/, "");
}
function shiftStr(n, dp, e) { return e >= dp ? decStr(n * p10(e - dp), 0) : decStr(n, dp - e); }   /* the value times 10^e, as text */

/* one card: an (dividend, dp) / (divisor, dp). The long division of the CLEARED pair is worked out here once. */
function mk(idx, an, adp, bn, bdp) {
  var need = bdp, aN = an * p10(Math.max(0, need - adp)), aDp = Math.max(0, adp - need), B = bn, ds = String(aN), ip, j, partial = 0, started = false, auto0 = false, dec = [], rep = false;
  var q, rem, col, prev, p2, ints = "", decs = "", i, qs, qn, qdp, prodN, prodDp, prod, up, down, a = decStr(an, adp), b = decStr(bn, bdp), optsC;
  while (ds.length <= aDp) ds = "0" + ds;
  ip = ds.length - aDp;
  for (j = 0; j < ds.length; j++) {
    partial = partial * 10 + Number(ds.charAt(j));
    if (!started) { if (partial < B && j < ip - 1) continue; started = true; if (partial < B) { auto0 = true; continue; } }
    q = Math.floor(partial / B); rem = partial - q * B;
    dec.push({ p: partial, q: q, m: rem, col: j, d: Number(ds.charAt(j)) }); partial = rem;
  }
  col = ds.length;
  while (partial > 0 && dec.length < 9) {
    p2 = partial * 10; q = Math.floor(p2 / B); rem = p2 - q * B; prev = dec[dec.length - 1];
    dec.push({ p: p2, q: q, m: rem, col: col++, z: true, from: partial }); partial = rem;
    if (prev && prev.z && prev.q === q && prev.m === rem) { rep = true; break; }
  }
  for (i = 0; i < dec.length; i++) { if (dec[i].col < ip) ints += dec[i].q; else decs += dec[i].q; }
  if (auto0) ints = "0";
  qs = decs ? ints + "." + decs : ints;
  qn = Number(qs.replace(".", "")); qdp = decs.length; prodN = qn * bn; prodDp = qdp + bdp;
  prod = decStr(prodN, prodDp); up = shiftStr(prodN, prodDp, 1); down = shiftStr(prodN, prodDp, -1);
  optsC = rep ? [prod, a, up] : [prod, up, down];
  optsC = optsC.slice(idx % 3).concat(optsC.slice(0, idx % 3));   /* the right one moves from card to card */
  var firstDec = dec.length, firstZ = dec.length;
  for (i = dec.length - 1; i >= 0; i--) { if (dec[i].col >= ip) firstDec = i; if (dec[i].z) firstZ = i; }
  return { steps: ["pickP", "work", "pickC"], an: an, adp: adp, bn: bn, bdp: bdp, a: a, b: b, need: need, B: B, ds: ds, ip: ip, aDp: aDp, auto0: auto0, dec: dec, rep: rep,
    qs: qs, qd: rep ? qs + dec[dec.length - 1].q + "…" : qs, prod: prod, optsC: optsC, big: bn < p10(bdp) ? 1 : bn === p10(bdp) ? 0 : -1,
    nc: Math.max(ds.length, dec[dec.length - 1].col + 1), firstDec: firstDec, firstZ: firstZ };
}
var RR = [mk(0, 126, 1, 25, 2), mk(1, 468, 1, 13, 1), mk(2, 2, 0, 5, 0), mk(3, 13, 0, 4, 0), mk(4, 1243, 2, 6, 1), mk(5, 1872, 3, 1, 1)];
function fr(r, k) { return [shiftStr(r.an, r.adp, k), shiftStr(r.bn, r.bdp, k)]; }   /* [top, bottom] after k presses of x 10 */
function wholeNow(r, w) { return w.k >= r.need; }
function placeName(r, d) { return tr("pl" + Math.max(1, Math.min(4, d.col - r.ip + 1))); }

/* ---- actions ---- */
function pressTimes() {
  var r = roundOf(), w = S.w, f;
  if (wholeNow(r, w)) { softMiss(tr("mAlready")); return; }
  w.k++; w.at = now(); sfx.fold(); f = fr(r, w.k);
  if (wholeNow(r, w)) say(tr("mWhole", { b: f[1] }), "good"); else say(tr(w.k === 1 ? "mTimes" : "mTimesMore", { b: f[1] }), "info");
}
function pressLock() {
  var r = roundOf(), w = S.w;
  if (wholeNow(r, w)) { softMiss(tr("mAlready")); return; }
  w.lockAt = now(); later(4300, invalidate); softMiss(tr("mLock"));
}
function stepCur(d) { var w = S.w; w.cur = clampN(w.cur + d, 0, 9); sfx.tick(); }
function writeDigit() {
  var r = roundOf(), w = S.w, d = r.dec[w.dec.length], q = w.cur, t;
  if (!d || !wholeNow(r, w) || w.done) return;
  t = q * r.B;
  if (t > d.p) { softMiss(tr("mBig", { q: q, B: r.B, t: t, p: d.p })); return; }
  if (d.p - t >= r.B) { softMiss(tr("mSmall", { q: q, B: r.B, t: t })); return; }
  w.dec.push(q); w.cur = 0; w.dAt = now(); sfx.pop();
  if (w.dec.length >= r.dec.length) { w.done = true; say(r.rep ? tr("mRep", { r: d.m }) : tr("mAllDone"), "good"); }
  else say(tr("mPlace", { q: q, B: r.B, t: t, p: d.p, m: d.m }), "good");
}
function finishWork(r, w) { w.k = r.need; w.dec = r.dec.map(function (d) { return d.q; }); w.cur = 0; w.done = true; }

/* ---- drawing ---- */
function bigTxt(g, s, x, y, fs, fill, anchor) { var t = txt(g, s, x, y, { anchor: anchor || "middle", fill: fill || C.ink }); t.setAttribute("font-size", fs); return t; }
function frameW(t, b, fs) { return Math.max(measure(t, fs), measure(b, fs)) + 64; }
function drawFrame(g, x, cy, t, b, fs, st) {   /* a fraction frame: the dividend over a bar over the divisor; st = cur | old | bad */
  var fw = frameW(t, b, fs), cx = x + fw / 2, ink = st === "bad" ? C.coralDark : st === "cur" ? C.accentDark : C.inkSoft, bw = fw - 40;
  var fh = Math.max(150, Math.round(fs * 2.4));
  el("rect", { x: x, y: cy - fh / 2, width: fw, height: fh, rx: 24, fill: st === "cur" ? C.accentPale : st === "bad" ? "#FDEDEA" : "#fff", stroke: st === "cur" ? C.accent : st === "bad" ? C.coral : C.hair, "stroke-width": 3 }, g);
  bigTxt(g, t, cx, cy - fs * 0.42, fs, ink); el("line", { x1: cx - bw / 2, x2: cx + bw / 2, y1: cy, y2: cy, stroke: ink, "stroke-width": Math.max(4, fs * 0.075), "stroke-linecap": "round" }, g);
  bigTxt(g, b, cx, cy + fs * 1.14, fs, ink); return fw;
}
function padlock(g, cx, cy, col) {
  el("path", { d: "M" + (cx - 9) + " " + (cy - 2) + " v-8 a9 9 0 0 1 18 0 v8", fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, g);
  el("rect", { x: cx - 15, y: cy - 2, width: 30, height: 23, rx: 5, fill: col }, g);
  el("circle", { cx: cx, cy: cy + 9, r: 3.5, fill: col === "#fff" ? C.accent : "#fff" }, g);
}
function drawChain(g, r, w) {   /* the chain of equal fractions, or (just after the lock refused) the pair that is NOT equal */
  var bad = w.lockAt && now() - w.lockAt < 4200, fs = 60, list = [], i, tot, x, cy = 122, f = fr(r, w.k), fw, sg;
  if (bad) list = [f, [f[0], fr(r, w.k + 1)[1]]]; else for (i = 0; i <= w.k; i++) list.push(fr(r, i));
  for (;;) {
    tot = 56 * (list.length - 1); list.forEach(function (p) { tot += frameW(p[0], p[1], fs); });
    if (tot <= 735 || fs <= 44) break; fs -= 4;
  }
  x = 52;
  list.forEach(function (p, k) {
    var last = k === list.length - 1, an = last && !bad ? anim(w.at, 500) : null, gg;
    if (k) { sg = bigTxt(g, bad ? "≠" : "=", x + 28, cy + 20, 56, bad ? C.coralDark : C.accentDark); x += 56; }
    gg = grp(g, an && w.k ? { class: "np-lay", style: an } : {});
    fw = drawFrame(gg, x, cy, p[0], p[1], fs, bad && last ? "bad" : last ? "cur" : "old"); x += fw;
  });
}
function drawControls(g, r, w) {
  var x = 800, y = 70;
  if (wholeNow(r, w)) {
    el("rect", { x: x, y: y, width: 628, height: 104, rx: 52, fill: C.goodPale, stroke: C.good, "stroke-width": 3 }, g);
    tickMark(g, x + 70, y + 54, 34, C.good);
    txt(g, tr("wholeNow"), x + 326, y + 66, { size: "prompt", anchor: "middle", fill: C.goodDark, maxw: 460, sizes: ["prompt", "label", "micro"] });
    return;
  }
  bbtn(g, "ten", "times 10 both", x, y, 300, 104, tr("times"), pressTimes, { kind: "primary", size: "prompt" });
  var sh = w.lockAt && now() - w.lockAt < 500 ? anim(w.lockAt, 500) : null, lg = grp(g, sh ? { class: "np-shake", style: sh } : {});
  mkIconBtn(lg, "lock", "times 10 divisor only", x + 328, y, 300, 104, function (gg, cx, cy, col) { padlock(gg, cx, cy - 8, col); }, tr("lockBtn"), pressLock, { kind: "ghost", size: "label" });
}
function qText(r, w) {
  var d = r.dec[w.dec.length], B = r.B;
  if (w.done) return r.rep ? tr("pRep", { r: r.dec[r.dec.length - 1].m, q: r.qd }) : tr("pDone", { q: r.qd });
  if (d.z) return tr("pReg", { r: d.from, u: placeName(r, d), p: d.p, B: B });
  return w.dec.length === 0 ? tr("pFit", { B: B, p: d.p }) : tr("pBring", { d: d.d, p: d.p, B: B });
}
function drawDiv(g, x0, y0, wP, hP, r, w) {   /* the long division panel */
  var whole = wholeNow(r, w), cp = 52, dI = w.dec.length, d = r.dec[dI], B = r.B, Bs = String(B), i, c0, c1;
  el("rect", { x: x0, y: y0, width: wP, height: hP, rx: 22, fill: whole ? "#fff" : "#F4F2EA", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": whole ? null : "10 8" }, g);
  if (!whole) {
    padlock(g, x0 + 90, y0 + hP / 2 - 12, C.pill);
    txt(g, tr("lockedNote"), x0 + 150, y0 + hP / 2 + 12, { size: "prompt", fill: C.inkSoft, maxw: wP - 190, sizes: ["prompt", "label", "micro"] });
    return;
  }
  var bx0 = x0 + 44, Bw = measure(Bs, 56), bx1 = bx0 + Bw + 22, xs = bx1 + 20, yQ = y0 + 112, yBar = y0 + 130, yDv = y0 + 188, yW = y0 + 238, hasPt = r.nc > r.ip;
  function cx(c) { return xs + c * cp + (hasPt && c >= r.ip ? 22 : 0) + cp / 2; }
  txt(g, qText(r, w), x0 + 40, y0 + 48, { size: "label", fill: C.ink, maxw: wP - 80, sizes: ["label", "micro"] });
  if (!w.done) {   /* the part of the dividend being divided now */
    c0 = dI === 0 && !d.z ? 0 : d.col; c1 = d.col;
    el("rect", { x: cx(c0) - cp / 2 - 3, y: yBar + 8, width: cx(c1) - cx(c0) + cp + 6, height: 66, rx: 12, fill: C.warmPale, stroke: C.warm, "stroke-width": 2.5 }, g);
  }
  el("line", { x1: bx1, y1: yBar, x2: cx(r.nc - 1) + cp / 2 + 10, y2: yBar, stroke: C.ink, "stroke-width": 5, "stroke-linecap": "round" }, g);
  el("path", { d: "M" + bx1 + " " + yBar + " Q" + (bx1 + 18) + " " + ((yBar + yDv + 16) / 2) + " " + bx1 + " " + (yDv + 16), fill: "none", stroke: C.ink, "stroke-width": 5, "stroke-linecap": "round" }, g);
  bigTxt(g, Bs, bx0 + Bw / 2, yDv, 56, C.accentDark);
  for (i = 0; i < r.nc; i++) {   /* the dividend digits; a 0 is brought in (dim) only when the child reaches it */
    if (i < r.ds.length) bigTxt(g, r.ds.charAt(i), cx(i), yDv, 56, C.ink);
    else if (r.dec.some(function (e, k) { return e.col === i && k <= dI; })) bigTxt(g, "0", cx(i), yDv, 56, C.inkSoft);
  }
  if (hasPt && (r.aDp > 0 || dI >= r.firstZ)) bigTxt(g, ".", xs + r.ip * cp + 11, yDv, 56, C.ink);
  if (r.auto0) bigTxt(g, "0", cx(r.ip - 1), yQ, 56, C.accentDark);
  if (hasPt && dI >= r.firstDec) bigTxt(g, ".", xs + r.ip * cp + 11, yQ, 56, C.accentDark);
  w.dec.forEach(function (q, k) {
    var an = k === dI - 1 ? anim(w.dAt, 450) : null, gg = grp(g, an ? { class: "np-pop", style: an } : {});
    bigTxt(gg, String(q), cx(r.dec[k].col), yQ, 56, C.accentDark);
  });
  if (!w.done) {
    el("rect", { x: cx(d.col) - 27, y: yQ - 50, width: 54, height: 68, rx: 12, fill: "none", stroke: C.purple, "stroke-width": 3.5, "stroke-dasharray": "7 8", "stroke-linecap": "round" }, g);
    bigTxt(g, String(w.cur), cx(d.col), yQ, 56, C.purple).setAttribute("opacity", 0.6);
  }
  if (dI > 0) { var e = r.dec[dI - 1], t = w.dec[dI - 1] * B; txt(g, w.dec[dI - 1] + " × " + B + " = " + t + ",\u00A0\u00A0\u00A0\u00A0" + e.p + " − " + t + " = " + e.m, x0 + 40, yW, { size: "micro", weight: REG, fill: C.inkSoft, maxw: wP - 80 }); }
  var xr = x0 + wP - 40 - 628;
  if (w.done) {
    el("rect", { x: xr, y: y0 + 70, width: 628, height: 104, rx: 52, fill: C.goodPale, stroke: C.good, "stroke-width": 3 }, g);
    txt(g, tr("quotW") + "  " + r.qd, xr + 314, y0 + 134, { size: "prompt", anchor: "middle", fill: C.goodDark, maxw: 580, sizes: ["prompt", "label", "micro"] });
  } else {
    stepper(g, "q", xr, y0 + 70, 330, 104, String(w.cur), function () { stepCur(-1); }, function () { stepCur(1); }, { minusOff: w.cur <= 0, plusOff: w.cur >= 9 });
    bbtn(g, "write", "write the digit", xr + 342, y0 + 70, 286, 104, tr("write"), writeDigit, { kind: "primary", size: "prompt" });
  }
}
function drawWork(g, bw, bh) {
  var r = RR[S.i], w = S.w, Ty = 214;
  drawChain(g, r, w); drawControls(g, r, w);
  drawDiv(g, 44, Ty, bw - 88, bh - 44 - Ty, r, w);
}
function drawPick(g, bw, bh, id) {
  var r = roundOf(), w = S.w, a = r.a, b = r.b, shown, col, fs = 84, fw, x;
  if (id === "pickP") {
    fw = frameW(a, b, fs); x = (bw - fw - 170) / 2; drawFrame(g, x, bh / 2, a, b, fs, "cur");
    bigTxt(g, "= ?", x + fw + 30, bh / 2 + 30, 84, C.accentDark, "start"); return;
  }
  txt(g, a + " ÷ " + b + " = " + r.qd, bw / 2, bh * 0.28, { size: "display", anchor: "middle", fill: C.accentDark, maxw: bw - 120, sizes: ["display", "xl", "prompt"] });
  shown = S.closed ? r.prod : w.bad || "?"; col = S.closed ? C.goodDark : w.bad ? C.coralDark : C.ink;
  txt(g, r.qs + " × " + b + " = " + shown, bw / 2, bh * 0.55, { size: "display", anchor: "middle", fill: col, maxw: bw - 120, sizes: ["display", "xl", "prompt"] });
  txt(g, S.closed ? tr(r.rep ? "bNoteNear" : "bNoteExact", { a: a }) : w.bad ? w.bad + " ≠ " + a : tr("bNoteQ", { a: a }), bw / 2, bh * 0.8, { size: "prompt", anchor: "middle", fill: S.closed ? C.goodDark : w.bad ? C.coralDark : C.inkSoft, maxw: bw - 120, sizes: ["prompt", "label", "micro"] });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { k: 0, dec: [], cur: 0, done: false, at: 0, lockAt: 0, dAt: 0, bad: "" }; },
  task: function (r, id) {
    if (id === "pickP") return tr("tPred", { a: r.a, b: r.b });
    if (id === "work") return r.need ? tr("tWork") : tr("tWorkWhole", { a: r.a, b: r.b });
    return tr(r.rep ? "tCheckRep" : "tCheck", { q: r.qs, b: r.b, a: r.a });
  },
  say: function (r, id, w) { return id === "pickP" ? tr("sayP") : id === "work" ? (r.need ? tr("sayW") : tr("sayWw")) : tr("sayC"); },
  ready: function (r, id, w) { return id === "work" ? !!w.done : true; },
  judge: function (r, id, w) { return w.done ? null : { kind: "open" }; },
  reveal: function (r, id, w) { if (id === "work") finishWork(r, w); },
  pick: function (r, id) {
    if (id === "pickP") return { opts: [tr("oBig", { a: r.a }), tr("oSmall", { a: r.a }), tr("oSame", { a: r.a })], ans: tr(r.big > 0 ? "oBig" : r.big < 0 ? "oSmall" : "oSame", { a: r.a }) };
    return { opts: r.optsC.slice(), ans: r.prod };
  },
  truth: function (r) { return r.qd; },
  msg: function (r, id, kind) {
    var x;
    if (id === "pickP") return kind === "right" ? tr(r.big > 0 ? "rPredBig" : "rPredSmall") : kind === "ans" ? tr(r.big > 0 ? "ansPBig" : "ansPSmall", { b: r.b }) : tr("missP", { b: r.b });
    if (id === "work") return kind === "right" ? (r.rep ? tr("rWorkRep") : tr("rWork", { a: r.a, b: r.b, q: r.qd })) : kind === "ans" ? tr("ansWork", { q: r.qd }) : tr("missWork");
    if (kind === "miss") {
      x = r.optsC[S.chosen]; x = x == null ? "?" : x; S.w.bad = x;
      return x === r.a ? tr("missCEx") : tr("missC", { x: x, a: r.a });
    }
    return tr(r.rep ? "rCheckRep" : "rCheck", { q: r.qs, b: r.b, p: r.prod, a: r.a });
  },
  hints: function (r, id, w) {
    var d = r.dec[Math.min(w.dec.length, r.dec.length - 1)], q = d.q;
    if (id === "pickP") return [tr("hP1", { b: r.b }), tr("hP2", { b: r.b }), tr(r.big > 0 ? "hP3a" : "hP3b", { b: r.b })];
    if (id === "work") return !wholeNow(r, w) ? [tr("hW1"), tr("hW2"), tr("hW3", { b: r.b })] : [tr("hD1", { B: r.B }), tr("hD2", { p: d.p }), tr("hD3", { q: q, B: r.B, t: q * r.B, p: d.p })];
    return [tr("hC1", { b: r.b }), tr("hC2"), tr("hC3", { a: r.a })];
  },
  working: function (r) {
    var f = fr(r, r.need), l = [r.need ? tr("wk1", { a: r.a, b: r.b, a2: f[0], b2: f[1] }) : tr("wk1w", { a: r.a, b: r.b })];
    l.push(r.rep ? tr("wk2r", { a2: f[0], b2: f[1], q: r.qd, r: r.dec[r.dec.length - 1].m }) : tr("wk2", { a2: f[0], b2: f[1], q: r.qd }));
    l.push(tr(r.rep ? "wk3r" : "wk3", { q: r.qs, b: r.b, p: r.prod, a: r.a })); return l;
  },
  snap: function (r, w, id) {
    var f = fr(r, w.k);
    return { cardIndex: S.i, dividend: f[0], divisor: f[1], scale: p10(w.k), originalDividend: r.a, originalDivisor: r.b, divisorIsWhole: wholeNow(r, w), quotientDigits: w.dec.join(""), divisionDone: !!w.done };
  },
  solve: function (r, id, w) { if (id === "work") finishWork(r, w); },
  wrong: function (r, id, w) { },
  introArt: function (g, x, y, w, h) { drawFrame(g, x + w / 2 - 110, y + h / 2, "12.6", "0.25", 64, "cur"); },
  draw: function (g, bw, bh) { var id = stepId(); if (id === "work") drawWork(g, bw, bh); else drawPick(g, bw, bh, id); },
  geo: function () { return { k: S.w.k, done: S.w.done, placed: S.w.dec.length, cur: S.w.cur }; },
  pillKeys: { sayP: 0, sayW: 0, sayWw: 0, sayC: 0, mTimes: 0, mTimesMore: { b: "2.5" }, mWhole: { b: "25" }, mAlready: 0, mLock: 0, mBig: { q: 9, B: 25, t: 225, p: 126 }, mSmall: { q: 0, B: 25, t: 0 }, mPlace: { q: 6, B: 25, t: 150, p: 126, m: 10 }, mAllDone: 0, mRep: { r: 4 },
    rPredBig: 0, rPredSmall: 0, missP: { b: "0.25" }, ansPBig: { b: "0.25" }, ansPSmall: { b: "1.3" }, rWork: { a: "12.43", b: "0.25", q: "20.71666…" }, rWorkRep: 0, missWork: 0, ansWork: { q: "20.71666…" },
    rCheck: { q: "18.72", b: "0.1", p: "1.872", a: "1.872" }, rCheckRep: { p: "12.42996", a: "12.43" }, missC: { x: "124.2996", a: "12.43" }, missCEx: 0,
    hP1: { b: "0.25" }, hP2: { b: "0.25" }, hP3a: { b: "0.25" }, hP3b: { b: "1.3" }, hW1: 0, hW2: 0, hW3: { b: "0.25" }, hD1: { B: 25 }, hD2: { p: 126 }, hD3: { q: 5, B: 25, t: 125, p: 126 }, hC1: { b: "0.25" }, hC2: 0, hC3: { a: "12.43" } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "same_stretch_divisor_clearer" });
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
