// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch2_viral_newtools/class8_ch2_power_comparison_duel.html ("Power Comparison Duel", M5.S22.T22.C103.2D1; the HTML's own id was class8_ch2_power_comparison_duel).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M5.S22.T22.C103.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Power Comparison Duel board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Power Comparison Duel"></svg>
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
/* Power Comparison Duel · M5.S22.T22.C103.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 14 Area.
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
var TOOL_ID = "M5.S22.T22.C103.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch2:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Power Comparison Duel
// KEY: power_comparison_duel
// PICS: hero_duel

/* NCERT Ganita Prakash Grade 8 ch 2 "Power Play" (plan v34, slot C103): comparing two powers.
   Learning object: TWO POWER CARDS side by side, each with a blank value panel. The child taps the card they think is larger (it lifts and is held),
   chooses the REASON (same base / same exponent / common base / common exponent / nothing shared), watches the reason applied on the cards (a rewrite
   such as 4 to the 4 = (2 squared) to the 4 = 2 to the 8) and only then are the values revealed, both at the same instant. Points come from reasons, never from speed.
   Every value is exact (BigInt in code, decimal strings in the state). The state `w` holds no BigInt, so it survives a reload. */
Object.assign(STR, {
  title: ["Power Comparison Duel", "घात तुलना द्वंद्व", "ઘાત સરખામણી દ્વંદ્વ"],
  blurb: ["Two power cards face off. Pick the larger. Say why.", "दो घात कार्ड आमने-सामने। बड़ा चुनो। कारण बताओ।", "બે ઘાત કાર્ડ સામસામે. મોટું પસંદ કરો. કારણ જણાવો."],
  finishTitle: ["Power duels settled with reasons", "कारण से सुलझे घात द्वंद्व", "કારણથી ઉકેલાયેલા ઘાત દ્વંદ્વ"],
  /* the task card */
  tCall: ["Which card is larger? Tap it. Values stay hidden.", "कौन-सा कार्ड बड़ा है? उस पर दबाओ। मान छिपे रहेंगे।", "કયું કાર્ડ મોટું છે? તેના પર ટેપ કરો. કિંમતો છુપાયેલી રહેશે."],
  tWhy: ["Choose the reason that settles this duel.", "वह कारण चुनो जो इस द्वंद्व को सुलझाता है।", "આ દ્વંદ્વ ઉકેલે તે કારણ પસંદ કરો."],
  tShow: ["Reveal both values. Did the reason decide it?", "दोनों मान दिखाओ। क्या कारण ने ही तय किया?", "બંને કિંમતો બતાવો. શું કારણે જ નક્કી કર્યું?"],
  tVal: ["Type the value of the larger card.", "बड़े कार्ड का मान लिखो।", "મોટા કાર્ડની કિંમત લખો."],
  tExp: ["Type the exponent of 10 on the larger card.", "बड़े कार्ड पर 10 का घातांक लिखो।", "મોટા કાર્ડ પર 10 નો ઘાતાંક લખો."],
  tPickEq: ["Must one card always win a duel?", "क्या द्वंद्व में एक कार्ड का जीतना ज़रूरी है?", "શું દ્વંદ્વમાં એક કાર્ડ જીતવું જ જોઈએ?"],
  tPickWhy: ["The bigger exponent lost. Why?", "बड़ा घातांक हार गया। क्यों?", "મોટો ઘાતાંક હારી ગયો. કેમ?"],
  tPickRw: ["{x} is {c} to the power {i}. Card A becomes {c} to the power ?", "{x} यानी {c} की घात {i}। कार्ड A बनता है {c} की घात ?", "{x} એટલે {c} નો {i} ઘાત. કાર્ડ A બને {c} નો ? ઘાત."],
  /* answer options */
  oMustWin: ["One must win", "एक को जीतना है", "એકે જીતવું પડે"], oCanTie: ["They can tie", "बराबर हो सकते हैं", "બરાબર પણ હોય"], oSameOnly: ["Same base only", "सिर्फ़ समान आधार", "ફક્ત સમાન આધાર"],
  oDiffer: ["The bases differ", "आधार अलग हैं", "આધાર અલગ છે"], oNever: ["Exponents are useless", "घातांक बेकार हैं", "ઘાતાંક નકામા છે"], oAlways: ["Bigger always wins", "बड़ा हमेशा जीतता है", "મોટો હંમેશા જીતે"],
  /* the reasons */
  rsSb: ["Same base", "समान आधार", "સમાન આધાર"], rsSe: ["Same exponent", "समान घातांक", "સમાન ઘાતાંક"], rsCb: ["Common base", "उभयनिष्ठ आधार", "સામાન્ય આધાર"],
  rsCe: ["Common exponent", "उभयनिष्ठ घातांक", "સામાન્ય ઘાતાંક"], rsNs: ["Nothing shared", "कुछ साझा नहीं", "કંઈ સમાન નથી"],
  rsSfExp: ["Compare powers of 10", "10 की घातों की तुलना", "10 ના ઘાતની સરખામણી"], rsSfCoef: ["Compare coefficients", "गुणांकों की तुलना", "ગુણાંકોની સરખામણી"], rsSfFull: ["Write both in full", "दोनों पूरे लिखो", "બંને પૂરા લખો"],
  used: ["Reasons used", "प्रयुक्त कारण", "વપરાયેલાં કારણ"], equal: ["Equal", "बराबर", "બરાબર"], reveal: ["Reveal values", "मान दिखाओ", "કિંમતો બતાવો"],
  /* what a reason does to the cards (the chip under them) */
  aSB: ["Same base {a}: compare {m} and {n}.", "समान आधार {a}: {m} और {n} की तुलना।", "સમાન આધાર {a}: {m} અને {n} ની સરખામણી."],
  aSE: ["Same exponent {m}: compare {a} and {b}.", "समान घातांक {m}: {a} और {b} की तुलना।", "સમાન ઘાતાંક {m}: {a} અને {b} ની સરખામણી."],
  aCB: ["Common base {c}: compare {x} and {y}.", "उभयनिष्ठ आधार {c}: {x} और {y} की तुलना।", "સામાન્ય આધાર {c}: {x} અને {y} ની સરખામણી."],
  aCE: ["Common exponent {g}: compare {x} and {y}.", "उभयनिष्ठ घातांक {g}: {x} और {y} की तुलना।", "સામાન્ય ઘાતાંક {g}: {x} અને {y} ની સરખામણી."],
  aNS: ["Nothing shared: bound, then work out.", "कुछ साझा नहीं: सीमा लगाओ, फिर मान निकालो।", "કંઈ સમાન નથી: સીમા મૂકો, પછી કિંમત ગણો."],
  aSF: ["Powers of 10 first: {m} and {n}.", "पहले 10 की घातें: {m} और {n}।", "પહેલાં 10 ના ઘાત: {m} અને {n}."],
  betw: ["between {lo} and {hi}", "{lo} और {hi} के बीच", "{lo} અને {hi} ની વચ્ચે"],
  /* the message pill */
  sCall: ["Tap the card you think is larger.", "जो कार्ड बड़ा लगे उस पर दबाओ।", "જે કાર્ડ મોટું લાગે તેના પર ટેપ કરો."],
  sCalled: ["Locked in. Press Check.", "पक्का। जाँचें दबाओ।", "નક્કી. તપાસો દબાવો."],
  sWhy: ["Pick a reason, then press Check.", "कारण चुनो, फिर जाँचें दबाओ।", "કારણ પસંદ કરો, પછી તપાસો દબાવો."],
  sShow: ["Press Reveal to fill both values.", "दोनों मान भरने को दिखाओ दबाओ।", "બંને કિંમતો ભરવા બતાવો દબાવો."],
  sVal: ["Work it out, then type it.", "हल करो, फिर लिखो।", "ગણો, પછી લખો."],
  sPick: ["Look at the cards. Pick an answer.", "कार्ड देखो। उत्तर चुनो।", "કાર્ડ જુઓ. જવાબ પસંદ કરો."],
  rCall: ["Good call! Now find the reason.", "सही अंदाज़ा! अब कारण ढूँढो।", "સરસ અંદાજ! હવે કારણ શોધો."],
  rWhy: ["That reason fits. See it applied.", "यह कारण ठीक है। इसे लगते देखो।", "આ કારણ બંધબેસે છે. લાગુ થતું જુઓ."],
  rShow: ["{a} against {b}. Reason came first!", "{a} बनाम {b}। कारण पहले आया!", "{a} સામે {b}. કારણ પહેલાં આવ્યું!"],
  rPickEq: ["Right! Two powers can be equal.", "सही! दो घात बराबर हो सकती हैं।", "સાચું! બે ઘાત બરાબર હોઈ શકે."],
  rPickWhy: ["Right! Exponent needs a shared base.", "सही! घातांक को समान आधार चाहिए।", "સાચું! ઘાતાંકને સમાન આધાર જોઈએ."],
  rPickRw: ["Right! Both cards now share base {c}.", "सही! अब दोनों का आधार {c} है।", "સાચું! હવે બંનેનો આધાર {c} છે."],
  rVal: ["Correct! The larger value is {v}.", "सही! बड़ा मान {v} है।", "સાચું! મોટી કિંમત {v} છે."],
  rExp: ["Right! Exponent {e} wins the duel.", "सही! घातांक {e} द्वंद्व जीतता है।", "સાચું! ઘાતાંક {e} દ્વંદ્વ જીતે છે."],
  mCallBase: ["A bigger base alone decides nothing.", "सिर्फ़ बड़ा आधार कुछ तय नहीं करता।", "ફક્ત મોટો આધાર કંઈ નક્કી કરતો નથી."],
  mCallTie: ["Not quite. Could they be equal?", "ठीक नहीं। क्या वे बराबर हो सकते हैं?", "બરાબર નથી. શું તે બરાબર હોઈ શકે?"],
  mCallNoTie: ["They are not equal. Look again.", "ये बराबर नहीं हैं। फिर देखो।", "આ બરાબર નથી. ફરી જુઓ."],
  mCallGen: ["Not quite. Compare both fields.", "ठीक नहीं। दोनों को देखो।", "બરાબર નથી. બંને જુઓ."],
  mCallCoef: ["A bigger front number is not enough.", "आगे की बड़ी संख्या काफ़ी नहीं।", "આગળની મોટી સંખ્યા પૂરતી નથી."],
  mWhySb: ["The bases {a} and {b} differ.", "आधार {a} और {b} अलग हैं।", "આધાર {a} અને {b} અલગ છે."],
  mWhySe: ["The exponents {m} and {n} differ.", "घातांक {m} और {n} अलग हैं।", "ઘાતાંક {m} અને {n} અલગ છે."],
  mWhyCb: ["{a} and {b} share no common base.", "{a} और {b} का कोई उभयनिष्ठ आधार नहीं।", "{a} અને {b} નો કોઈ સામાન્ય આધાર નથી."],
  mWhyCe: ["{m} and {n} share no common exponent.", "{m} और {n} का कोई उभयनिष्ठ घातांक नहीं।", "{m} અને {n} નો કોઈ સામાન્ય ઘાતાંક નથી."],
  mWhyNs: ["A rewrite exists. Try that first.", "बदलने का तरीका है। पहले उसे आज़माओ।", "બદલવાની રીત છે. પહેલાં તે અજમાવો."],
  mWhySfC: ["Powers of 10 settle it first.", "पहले 10 की घातें तय करती हैं।", "પહેલાં 10 ના ઘાત નક્કી કરે છે."],
  mWhySfF: ["Too slow. The powers of 10 decide.", "बहुत धीमा। 10 की घातें तय करती हैं।", "બહુ ધીમું. 10 ના ઘાત નક્કી કરે છે."],
  mVal: ["Not quite. Work out the larger card.", "ठीक नहीं। बड़े कार्ड का मान निकालो।", "બરાબર નથી. મોટા કાર્ડની કિંમત ગણો."],
  mValSmall: ["That is the smaller card's value.", "यह छोटे कार्ड का मान है।", "આ નાના કાર્ડની કિંમત છે."],
  mExp: ["Not quite. Read the raised number.", "ठीक नहीं। ऊपर की छोटी संख्या पढ़ो।", "બરાબર નથી. ઉપરની નાની સંખ્યા વાંચો."],
  mExpOther: ["That is the other card's exponent.", "यह दूसरे कार्ड का घातांक है।", "આ બીજા કાર્ડનો ઘાતાંક છે."],
  missPick: ["Look at the cards again.", "कार्ड फिर से देखो।", "કાર્ડ ફરી જુઓ."],
  ansCall: ["It is card {x}. Now find the reason.", "यह कार्ड {x} है। अब कारण ढूँढो।", "આ કાર્ડ {x} છે. હવે કારણ શોધો."],
  ansCallTie: ["They are equal. Now find the reason.", "ये बराबर हैं। अब कारण ढूँढो।", "આ બરાબર છે. હવે કારણ શોધો."],
  ansWhy: ["The reason is shown on the cards.", "कारण कार्डों पर दिखाया है।", "કારણ કાર્ડ પર બતાવ્યું છે."],
  ansShow: ["Both values are now shown.", "दोनों मान अब दिखाए हैं।", "બંને કિંમતો હવે બતાવી છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansVal: ["The larger value is {v}.", "बड़ा मान {v} है।", "મોટી કિંમત {v} છે."],
  ansExp: ["The exponent is {e}.", "घातांक {e} है।", "ઘાતાંક {e} છે."],
  /* hints: orienting, strategic, specific */
  hC1: ["Read each base and each exponent.", "हर आधार और घातांक पढ़ो।", "દરેક આધાર અને ઘાતાંક વાંચો."],
  hC2: ["A bigger base alone is not proof.", "सिर्फ़ बड़ा आधार प्रमाण नहीं है।", "ફક્ત મોટો આધાર પુરાવો નથી."],
  hC3sb: ["Same base {a}: the bigger exponent wins.", "समान आधार {a}: बड़ा घातांक जीतता है।", "સમાન આધાર {a}: મોટો ઘાતાંક જીતે."],
  hC3se: ["Same exponent {m}: the bigger base wins.", "समान घातांक {m}: बड़ा आधार जीतता है।", "સમાન ઘાતાંક {m}: મોટો આધાર જીતે."],
  hC3cb: ["Rewrite onto base {c}, then compare.", "आधार {c} में बदलो, फिर तुलना करो।", "આધાર {c} માં ફેરવો, પછી સરખાવો."],
  hC3ce: ["Rewrite onto exponent {g}, then compare.", "घातांक {g} में बदलो, फिर तुलना करो।", "ઘાતાંક {g} માં ફેરવો, પછી સરખાવો."],
  hC3ns: ["Nothing is shared. Try the values.", "कुछ साझा नहीं। मान निकालकर देखो।", "કંઈ સમાન નથી. કિંમતો ગણી જુઓ."],
  hC3sf: ["Compare the powers of 10 first.", "पहले 10 की घातों की तुलना करो।", "પહેલાં 10 ના ઘાતની સરખામણી કરો."],
  hW1: ["Which matches: base or exponent?", "क्या मेल खाता है: आधार या घातांक?", "શું મળે છે: આધાર કે ઘાતાંક?"],
  hW2: ["Nothing matches? Try rewriting a card.", "कुछ न मिले? कार्ड बदलकर देखो।", "કંઈ ન મળે? કાર્ડ બદલીને જુઓ."],
  hW3sb: ["The bases match: use Same base.", "आधार मिलते हैं: समान आधार चुनो।", "આધાર મળે છે: સમાન આધાર પસંદ કરો."],
  hW3se: ["The exponents match: use Same exponent.", "घातांक मिलते हैं: समान घातांक चुनो।", "ઘાતાંક મળે છે: સમાન ઘાતાંક પસંદ કરો."],
  hW3cb: ["{x} is a power of {c}: Common base.", "{x}, {c} की घात है: उभयनिष्ठ आधार।", "{x}, {c} નો ઘાત છે: સામાન્ય આધાર."],
  hW3ce: ["Both exponents divide by {g}: Common.", "दोनों घातांक {g} से कटते हैं: उभयनिष्ठ।", "બંને ઘાતાંક {g} થી કપાય: સામાન્ય."],
  hW3ns: ["No base or exponent can be matched.", "न आधार मिलता है, न घातांक।", "ન આધાર મળે છે, ન ઘાતાંક."],
  hW3sf: ["Both are times 10: compare the powers.", "दोनों 10 वाले हैं: घातों की तुलना करो।", "બંને 10 વાળા છે: ઘાતની સરખામણી કરો."],
  hS1: ["Look for the Reveal button.", "मान दिखाओ बटन ढूँढो।", "બતાવો બટન શોધો."],
  hS2: ["Both values fill at the same moment.", "दोनों मान एक साथ भरते हैं।", "બંને કિંમતો સાથે ભરાય છે."],
  hS3: ["Tap Reveal, then press Check.", "मान दिखाओ दबाओ, फिर जाँचें।", "બતાવો દબાવો, પછી તપાસો."],
  hPe1: ["Look at both cards after the rewrite.", "बदलने के बाद दोनों कार्ड देखो।", "બદલ્યા પછી બંને કાર્ડ જુઓ."],
  hPe2: ["Different writings can name one value.", "अलग लिखावट एक ही मान हो सकती है।", "અલગ લખાણ એક જ કિંમત હોઈ શકે."],
  hPe3: ["Both cards read the same: a tie.", "दोनों कार्ड एक-से हैं: बराबर।", "બંને કાર્ડ સરખાં છે: બરાબર."],
  hPw1: ["Check the bases of the two cards.", "दोनों कार्डों के आधार देखो।", "બંને કાર્ડના આધાર જુઓ."],
  hPw2: ["Are the two bases the same?", "क्या दोनों आधार एक-से हैं?", "શું બંને આધાર સરખા છે?"],
  hPw3: ["A shared base lets the exponent decide.", "समान आधार हो तभी घातांक तय करता है।", "સમાન આધાર હોય તો જ ઘાતાંક નક્કી કરે."],
  hPr1: ["Write the base as a power first.", "पहले आधार को घात के रूप में लिखो।", "પહેલાં આધારને ઘાત રૂપે લખો."],
  hPr2: ["{x} is {c} to the power {i}.", "{x} यानी {c} की घात {i}।", "{x} એટલે {c} નો {i} ઘાત."],
  hPr3: ["Multiply: {i} times {m} makes {p}.", "गुणा करो: {i} गुणा {m} = {p}।", "ગુણાકાર: {i} ગુણ્યા {m} = {p}."],
  hV1: ["Work out the larger card's value.", "बड़े कार्ड का मान निकालो।", "મોટા કાર્ડની કિંમત ગણો."],
  hV2: ["Multiply the base again and again.", "आधार को बार-बार गुणा करो।", "આધારને વારંવાર ગુણો."],
  hV3: ["Multiply {m} copies of {b}.", "{b} की {m} प्रतियाँ गुणा करो।", "{b} ની {m} નકલો ગુણો."],
  hX1: ["Look at the 10 on the larger card.", "बड़े कार्ड पर 10 को देखो।", "મોટા કાર્ડ પર 10 જુઓ."],
  hX2: ["The raised small number is the exponent.", "ऊपर की छोटी संख्या घातांक है।", "ઉપરની નાની સંખ્યા ઘાતાંક છે."],
  hX3: ["The larger card has exponent {e}.", "बड़े कार्ड का घातांक {e} है।", "મોટા કાર્ડનો ઘાતાંક {e} છે."],
  /* the working card */
  wPow: ["{b} to the power {m} is {v}.", "{b} की घात {m} बराबर {v} है।", "{b} નો {m} ઘાત એટલે {v}."],
  wSfA: ["The powers of 10 are {m} and {n}.", "10 की घातें {m} और {n} हैं।", "10 ના ઘાત {m} અને {n} છે."],
  wSfB: ["{m} is bigger, so card {w} wins.", "{m} बड़ा है, इसलिए कार्ड {w} जीतता है।", "{m} મોટો છે, તેથી કાર્ડ {w} જીતે છે."],
  wWin: ["So card {w} is the larger.", "इसलिए कार्ड {w} बड़ा है।", "તેથી કાર્ડ {w} મોટું છે."],
  wTie: ["So the two cards are equal.", "इसलिए दोनों कार्ड बराबर हैं।", "તેથી બંને કાર્ડ બરાબર છે."]
});

/* ---- the deals: Round 1 is the guided duel; 2-4 ask about what was just built; 5-6 are the challenges with new numbers ---- */
var pdRS = { sb: "rsSb", se: "rsSe", cb: "rsCb", ce: "rsCe", ns: "rsNs", sfExp: "rsSfExp", sfCoef: "rsSfCoef", sfFull: "rsSfFull" };
var pdUsed = {};
var RR = [
  { A: { b: 2, e: 10 }, B: { b: 10, e: 3 }, steps: ["call", "why", "show"] },
  { A: { b: 4, e: 4 }, B: { b: 2, e: 8 }, steps: ["call", "why", "pickEq"], pk: { opts: ["oMustWin", "oCanTie", "oSameOnly"], ans: "oCanTie" } },
  { A: { b: 2, e: 5 }, B: { b: 3, e: 4 }, steps: ["call", "why", "pickWhy"], pk: { opts: ["oNever", "oDiffer", "oAlways"], ans: "oDiffer" } },
  { A: { b: 9, e: 3 }, B: { b: 3, e: 7 }, steps: ["call", "why", "pickRw"] },
  { A: { b: 4, e: 3 }, B: { b: 6, e: 3 }, steps: ["call", "why", "val"] },
  { A: { c: "1.4335", e: 12 }, B: { c: "1.496", e: 11 }, sf: true, steps: ["call", "why", "val"] }
];

/* ---- exact arithmetic (BigInt only inside these functions; nothing BigInt is ever stored in the state) ---- */
function pdPw(b, e) { return BigInt(b) ** BigInt(e); }
function pdSf(c) { return c.c != null; }
function pdDec(c) { return (c.c.split(".")[1] || "").length; }
function pdCmpVal(c) { return pdSf(c) ? BigInt(c.c.replace(".", "")) * (BigInt(10) ** BigInt(c.e + 10 - pdDec(c))) : pdPw(c.b, c.e); }   /* only used to ORDER two cards */
function pdPlain(c) { return pdSf(c) ? c.c.replace(".", "") + new Array(c.e - pdDec(c) + 1).join("0") : String(pdPw(c.b, c.e)); }
function pdSpaced(s) { return s.length > 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : s; }
function pdLog(v, c) { var k = 0; while (v % c === 0) { v /= c; k++; } return v === 1 ? k : 0; }
function pdInfo(r) {
  if (r._i) return r._i;
  var a = pdCmpVal(r.A), b = pdCmpVal(r.B), cmp = a > b ? 1 : a < b ? -1 : 0, o = { sb: false, se: false, cb: null, ce: null, ns: false }, valid, rs, c, i, j, g;
  if (r.sf) { valid = { sfExp: true, sfCoef: false, sfFull: false }; rs = ["sfExp", "sfCoef", "sfFull"]; }
  else {
    o.sb = r.A.b === r.B.b; o.se = r.A.e === r.B.e;
    if (!o.sb) for (c = 2; c <= Math.min(r.A.b, r.B.b); c++) { i = pdLog(r.A.b, c); j = pdLog(r.B.b, c); if (i && j) { o.cb = { c: c, i: i, j: j }; break; } }
    g = gcd(r.A.e, r.B.e);
    if (!o.sb && !o.se && g > 1) o.ce = { g: g, x: String(pdPw(r.A.b, r.A.e / g)), y: String(pdPw(r.B.b, r.B.e / g)) };
    o.ns = !(o.sb || o.se || o.cb || o.ce);
    valid = { sb: o.sb, se: o.se, cb: !!o.cb, ce: !!o.ce, ns: o.ns }; rs = ["sb", "se", "cb", "ce", "ns"];
  }
  var best = rs.filter(function (k) { return valid[k]; })[0], big = cmp >= 0 ? r.A : r.B;
  r._i = { cmp: cmp, key: cmp > 0 ? "A" : cmp < 0 ? "B" : "E", o: o, valid: valid, rs: rs, best: best, vA: pdPlain(r.A), vB: pdPlain(r.B),
    ans: pdSf(big) ? String(big.e) : pdPlain(big), small: pdSf(big) ? String((cmp >= 0 ? r.B : r.A).e) : pdPlain(cmp >= 0 ? r.B : r.A) };
  return r._i;
}
function pdCardName(c) { return pdSf(c) ? c.c + " x 10^" + c.e : c.b + "^" + c.e; }   /* plain text for the host state only */

/* ---- cards drawn with a raised exponent: one <text>, the exponent a raised <tspan> (>= 31 units) ---- */
function pdPL(s) { return { s: String(s) }; }
function pdSU(s) { return { s: String(s), sup: 1 }; }
function pdNb(s) { return s.replace(/ /g, " "); }
function pdSS(sz) { return Math.max(31, Math.round(sz * 0.62)); }
function pdRichW(toks, sz) { var w = 0; toks.forEach(function (t) { w += measure(pdNb(t.s), t.sup ? pdSS(sz) : sz); }); return w; }
function pdRich(g, toks, cx, base, sz, fill) {
  var ss = pdSS(sz), rise = Math.round(sz * 0.42), x = cx - pdRichW(toks, sz) / 2, xx = x, up = false;
  toks.forEach(function (t) {
    var s = t.sup ? ss : sz, wd = measure(pdNb(t.s), s), yy = t.sup ? base - rise : base;
    if (t.hl) el("rect", { x: xx - 4, y: yy - s * 0.88, width: wd + 6, height: s * 1.12, rx: 12, fill: t.hl === "pt" ? "#FBD9D2" : C.warmPale, stroke: t.hl === "pt" ? C.coral : C.warm, "stroke-width": 3 }, g);
    xx += wd;
  });
  var te = el("text", { x: x, y: base, "font-size": sz, "font-weight": BOLD, fill: fill || C.ink, "font-family": FONT }, g);
  toks.forEach(function (t) {
    var a = t.sup ? { "font-size": ss } : {};
    if (t.sup && !up) a.dy = -rise; else if (!t.sup && up) a.dy = rise;
    up = !!t.sup; var ts = el("tspan", a, te); ts.textContent = pdNb(t.s);
  });
  return te;
}
function pdTmpl(key, m) {   /* a translated sentence in which {lo}/{hi} are token lists */
  var out = [];
  tr(key).split(/(\{\w+\})/).forEach(function (p) { var k = /^\{(\w+)\}$/.exec(p); if (k) out = out.concat(m[k[1]]); else if (p) out.push(pdPL(p)); });
  return out;
}
function pdMain(c, hl, pt) {
  var t = pdSf(c) ? [pdPL(c.c), pdPL(" x 10"), pdSU(c.e)] : [pdPL(c.b), pdSU(c.e)];
  if (pdSf(c)) t[1].s = " × 10";
  var last = t.length - 1;
  if (hl === "base") t[0].hl = "ok"; if (hl === "exp") t[last].hl = "ok";
  if (pt === "base") t[0].hl = "pt"; if (pt === "exp") t[last].hl = "pt";
  return t;
}
/* what a reason does on the cards: a line under each card, a highlighted field, and the chip text */
function pdApply(r, id) {
  var o = pdInfo(r).o, A = r.A, B = r.B, v = { A: [], B: [], hA: null, hB: null, chip: null }, d;
  if (id === "sb") { v.hA = v.hB = "base"; v.chip = ["aSB", { a: A.b, m: A.e, n: B.e }]; }
  else if (id === "se") { v.hA = v.hB = "exp"; v.chip = ["aSE", { m: A.e, a: A.b, b: B.b }]; }
  else if (id === "cb") {
    var c = o.cb.c;
    [["A", A, o.cb.i], ["B", B, o.cb.j]].forEach(function (p) {
      var cd = p[1], k = p[2], t = [];
      if (k === 1) v["h" + p[0]] = "base";
      else { var ch = pdPL(c); ch.hl = "ok"; t = [pdPL(cd.b), pdSU(cd.e), pdPL(" = ("), ch, pdSU(k), pdPL(")"), pdSU(cd.e), pdPL(" = "), pdPL(c), pdSU(k * cd.e)]; }
      v[p[0]] = t;
    });
    v.chip = ["aCB", { c: c, x: o.cb.i * A.e, y: o.cb.j * B.e }];
  } else if (id === "ce") {
    var g = o.ce.g;
    [["A", A, o.ce.x], ["B", B, o.ce.y]].forEach(function (p) {
      var cd = p[1], x = p[2], t = [];
      if (cd.e / g === 1) v["h" + p[0]] = "exp";
      else { var eg = pdSU(g); eg.hl = "ok"; t = [pdPL(cd.b), pdSU(cd.e), pdPL(" = ("), pdPL(cd.b), pdSU(cd.e / g), pdPL(")"), eg, pdPL(" = "), pdPL(x), pdSU(g)]; }
      v[p[0]] = t;
    });
    v.chip = ["aCE", { g: g, x: o.ce.x, y: o.ce.y }];
  } else if (id === "ns") {
    ["A", "B"].forEach(function (s) {
      d = (s === "A" ? pdInfo(r).vA : pdInfo(r).vB).length;
      v[s] = pdTmpl("betw", { lo: [pdPL("10"), pdSU(d - 1)], hi: [pdPL("10"), pdSU(d)] });
    });
    v.chip = ["aNS", {}];
  } else if (id === "sfExp") { v.hA = v.hB = "exp"; v.chip = ["aSF", { m: A.e, n: B.e }]; }
  return v;
}

/* ---- actions ---- */
function pdPick(side) {
  var w = S.w; if (stepId() !== "call" || S.closed) return;
  w.pick = side; w.pickAt = now(); w.point = null; sfx.pop(); say(tr("sCalled"));
}
function pdSelect(id) { var w = S.w; if (stepId() !== "why" || S.closed) return; w.sel = id; w.point = null; sfx.tick(); }
function pdApplied(r, w, id) { w.applied = id; w.appliedAt = now(); pdUsed[id] = 1; }
function pdReveal() { var w = S.w; if (stepId() !== "show" || S.closed || w.rev) return; w.rev = true; w.revAt = now(); sfx.pop(); say(tr("ansShow")); }
function pdDigit(d) {
  var w = S.w, mx = roundOf().sf ? 2 : 9; if (stepId() !== "val" || S.closed) return; sfx.tick();
  if (w.typed.length < mx) w.typed = w.typed === "0" ? d : w.typed + d;
}
function pdBack() { var w = S.w; if (stepId() !== "val" || S.closed) return; sfx.tick(); w.typed = w.typed.slice(0, -1); }
function pdRoundIdx(r) { return RR.indexOf(r); }
function pdFieldOf(kind) { return kind === "sb" || kind === "cb" ? "base" : "exp"; }

/* ---- the board ---- */
var pdGeo = null;
function pdLayout(bw, bh, id) {
  var pad = 44, gap = id.indexOf("pick") === 0 ? 30 : 40, cw = (bw - 2 * pad - gap) / 2, y = 44, bot = 30, chipH = 52, ctl = 104, h;
  if (id === "call") h = bh - y - bot - 16 - ctl;
  else if (id === "why") h = clampN(bh - y - bot - 14 - 220, 150, 240);
  else if (id === "show") h = bh - y - bot - 12 - chipH - 12 - ctl;
  else if (id.indexOf("pick") === 0) h = bh - y - bot - 12 - chipH;
  else h = bh - y - bot - 12 - chipH - 12 - 96 - 12 - ctl;
  return { pad: pad, cw: cw, xs: [pad, pad + cw + gap], y: y, h: h, chipH: chipH, ctl: ctl, bot: bot };
}
function pdSizeFor(toks, avail, maxS) { var sizes = [112, 96, 80, 72, 64, 56], i; for (i = 0; i < sizes.length; i++) if (sizes[i] <= maxS && pdRichW(toks, sizes[i]) <= avail) return sizes[i]; return 56; }
function pdCard(g, side, x, y, w, h, o) {
  var r = roundOf(), c = side === "A" ? r.A : r.B, iv = pdInfo(r), cg = grp(g, o.tap ? { class: "btn" } : {}), PH = 96, lineH = o.line && o.line.length ? 58 : 0;
  if (o.lift) {   /* a held pick sits 8 units up; the rise itself is a one-shot SMIL animation (no redraw loop, so the page is never rebuilt under a finger) */
    if (o.liftMs != null && o.liftMs < 140) el("animateTransform", { attributeName: "transform", type: "translate", from: "0 0", to: "0 -8", dur: "0.14s", begin: "-" + (o.liftMs / 1000).toFixed(3) + "s", fill: "freeze" }, cg);
    else cg.setAttribute("transform", "translate(0,-8)");
  }
  el("rect", { class: "face", x: x, y: y, width: w, height: h, rx: 28, fill: o.sel ? C.accentPale : "#fff", stroke: o.win ? C.good : o.sel ? C.accent : C.hair, "stroke-width": o.win || o.sel ? 8 : 3 }, cg);
  var avail = w - 48, toks = pdMain(c, o.hl, o.pt), pTop = y + 24, pBot = y + h - 16 - (o.panel ? PH + 14 : 0) - lineH - (lineH ? 18 : 0);
  var sz = pdSizeFor(toks, avail, (pBot - pTop) / 1.3), cy = (pTop + pBot) / 2;
  pdRich(cg, toks, x + w / 2, cy + sz * 0.38, sz, C.ink);
  if (lineH) {
    var ls = [48, 44, 40, 36].filter(function (s) { return pdRichW(o.line, s) <= avail; })[0] || 36, lg2 = grp(cg, o.lineAt ? { class: "np-fade", style: o.lineAt } : {});
    pdRich(lg2, o.line, x + w / 2, pBot + 18 + lineH * 0.74, ls, C.accentDark);
  }
  if (o.panel) {
    var py = y + h - 16 - PH, pg = grp(cg, {});
    el("rect", { x: x + 20, y: py, width: w - 40, height: PH, rx: 22, fill: o.vis ? C.goodPale : "#F5F1E6", stroke: o.vis ? C.good : C.hair, "stroke-width": 3 }, pg);
    var vs = pdSpaced(side === "A" ? iv.vA : iv.vB), s = o.vis ? vs : "?", k = fitSize(s, w - 80, ["xl", "prompt", "label", "micro"]);
    var tx = txt(pg, s, x + w / 2, py + PH / 2 + T[k] * 0.35, { size: k, anchor: "middle", fill: o.vis ? C.goodDark : C.inkSoft });
    if (o.vis && o.revAt) { tx.setAttribute("class", "np-fade"); tx.setAttribute("style", o.revAt); }
  }
  el("circle", { cx: x + 44, cy: y, r: 26, fill: o.win ? C.good : C.accent }, cg);
  txt(cg, side, x + 44, y + 11, { size: "micro", anchor: "middle", fill: "#fff" });
  if (o.win) { var tcx = x + w - 44; el("circle", { cx: tcx, cy: y, r: 26, fill: C.good }, cg); tickMark(cg, tcx, y + 1, 18, "#fff"); }
  if (o.tap) mkTap(cg, "card:" + side, "Card " + side, A(o.tap), false);
  return cg;
}
function pdScore(g, x, y, w, h, rs) {
  el("rect", { x: x, y: y, width: w, height: h, rx: 26, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, tr("used"), x + 22, y + 40, { size: "micro", weight: REG, fill: C.inkSoft, maxw: w - 40, sizes: ["micro", "micro"] });
  rs.forEach(function (k, i) { el("circle", { cx: x + 34 + i * 46, cy: y + 76, r: 15, fill: pdUsed[k] ? C.good : "#fff", stroke: pdUsed[k] ? C.good : "#B8C4D4", "stroke-width": 3 }, g); });
}
function pdKeypad(g, bw, py) {
  var x0 = 44, tot = bw - 88, kg = 8, n = 11, kw = (tot - (n - 1) * kg) / n, keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "back"], S2 = S.closed;
  keys.forEach(function (key, i) {
    var x = x0 + i * (kw + kg);
    if (key === "back") mkIconBtn(g, "k:back", "delete", x, py, kw, 104, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
      el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
    }, null, pdBack, { kind: "ghost", disabled: S2 });
    else bbtn(g, "k:" + key, key, x, py, kw, 104, key, function () { pdDigit(key); }, { kind: "ghost", size: "xl", disabled: S2 });
  });
}
function pdValues(r, w, id) { return !!(w.rev || id.indexOf("pick") === 0 || S.closed); }

/* ---- the engine ---- */
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  pts: function (id) { return id === "call" ? [40, 20] : id === "show" ? [20, 20] : id === "why" || id === "val" ? [60, 30] : null; },
  reset: function (r) { if (r === RR[0]) pdUsed = {}; return { pick: null, pickAt: 0, sel: null, applied: null, appliedAt: 0, point: null, rev: false, revAt: 0, typed: "" }; },
  task: function (r, id) {
    var o = pdInfo(r).o;
    if (id === "val") return tr(r.sf ? "tExp" : "tVal");
    if (id === "pickRw") return tr("tPickRw", { x: r.A.b, c: o.cb.c, i: o.cb.i });
    return tr({ call: "tCall", why: "tWhy", show: "tShow", pickEq: "tPickEq", pickWhy: "tPickWhy" }[id]);
  },
  say: function (r, id) { return tr({ call: "sCall", why: "sWhy", show: "sShow", val: "sVal" }[id] || "sPick"); },
  ready: function (r, id, w) {
    if (id === "call") return w.pick != null;
    if (id === "why") return w.sel != null;
    if (id === "show") return !!w.rev;
    if (id === "val") return w.typed.length > 0;
    return true;
  },
  judge: function (r, id, w) {
    var iv = pdInfo(r);
    if (id === "call") {
      if (w.pick === iv.key) return null;
      var p = w.pick; w.pick = null; w.pickAt = 0;
      if (r.sf) return { kind: "coef" };
      if (p === "E") return { kind: "noTie" };
      if (iv.key === "E") return { kind: "tie" };
      var pc = p === "A" ? r.A : r.B, oc = p === "A" ? r.B : r.A;
      return { kind: pc.b > oc.b ? "base" : "gen" };
    }
    if (id === "why") {
      var s = w.sel;
      if (iv.valid[s]) { pdApplied(r, w, s); return null; }
      w.sel = null; w.point = pdFieldOf(s); return { kind: s };
    }
    if (id === "val") {
      var t = w.typed; if (t === iv.ans) return null;
      w.typed = ""; return { kind: t === iv.small ? "small" : "gen" };
    }
    return null;
  },
  reveal: function (r, id, w) {
    var iv = pdInfo(r);
    if (id === "call") { w.pick = iv.key; w.pickAt = 0; }
    if (id === "why") { w.sel = iv.best; w.point = null; pdApplied(r, w, iv.best); }
    if (id === "show") { w.rev = true; w.revAt = 0; }
    if (id === "val") w.typed = iv.ans;
  },
  pick: function (r, id) {
    var o = pdInfo(r).o;
    if (id === "pickRw") {
      var i = o.cb.i, m = r.A.e, ans = i * m, set = [i + m, ans, r.A.b].sort(function (a, b) { return a - b; });
      return { opts: set.map(String), ans: String(ans) };
    }
    return { opts: r.pk.opts.map(function (k) { return tr(k); }), ans: tr(r.pk.ans) };
  },
  truth: function (r) { var iv = pdInfo(r); return { larger: iv.key, cardA: pdCardName(r.A), cardB: pdCardName(r.B), valueA: iv.vA, valueB: iv.vB, validReasons: iv.rs.filter(function (k) { return iv.valid[k]; }) }; },
  msg: function (r, id, kind, j) {
    var iv = pdInfo(r), o = iv.o, A2 = r.A, B2 = r.B;
    if (id === "call") {
      if (kind === "right") return tr("rCall");
      if (kind === "ans") return iv.key === "E" ? tr("ansCallTie") : tr("ansCall", { x: iv.key });
      return tr({ coef: "mCallCoef", noTie: "mCallNoTie", tie: "mCallTie", base: "mCallBase", gen: "mCallGen" }[j.kind]);
    }
    if (id === "why") {
      if (kind === "right") return tr("rWhy");
      if (kind === "ans") return tr("ansWhy");
      var k = j.kind;
      if (k === "sb") return tr("mWhySb", { a: A2.b, b: B2.b });
      if (k === "se") return tr("mWhySe", { m: A2.e, n: B2.e });
      if (k === "cb") return tr("mWhyCb", { a: A2.b, b: B2.b });
      if (k === "ce") return tr("mWhyCe", { m: A2.e, n: B2.e });
      if (k === "ns") return tr("mWhyNs");
      return tr(k === "sfCoef" ? "mWhySfC" : "mWhySfF");
    }
    if (id === "show") return kind === "ans" ? tr("ansShow") : tr("rShow", { a: iv.vA, b: iv.vB });
    if (id === "val") {
      if (kind === "right") return r.sf ? tr("rExp", { e: iv.ans }) : tr("rVal", { v: iv.ans });
      if (kind === "ans") return r.sf ? tr("ansExp", { e: iv.ans }) : tr("ansVal", { v: iv.ans });
      return tr(r.sf ? (j.kind === "small" ? "mExpOther" : "mExp") : (j.kind === "small" ? "mValSmall" : "mVal"));
    }
    if (kind === "right") return id === "pickEq" ? tr("rPickEq") : id === "pickWhy" ? tr("rPickWhy") : tr("rPickRw", { c: o.cb.c });
    return kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id) {
    var iv = pdInfo(r), o = iv.o, big = iv.cmp >= 0 ? r.A : r.B, kind = iv.best;
    if (id === "call") {
      var h3 = r.sf ? tr("hC3sf") : kind === "sb" ? tr("hC3sb", { a: r.A.b }) : kind === "se" ? tr("hC3se", { m: r.A.e }) : kind === "cb" ? tr("hC3cb", { c: o.cb.c }) : kind === "ce" ? tr("hC3ce", { g: o.ce.g }) : tr("hC3ns");
      return [tr("hC1"), tr("hC2"), h3];
    }
    if (id === "why") {
      var w3 = r.sf ? tr("hW3sf") : kind === "sb" ? tr("hW3sb") : kind === "se" ? tr("hW3se") : kind === "cb" ? tr("hW3cb", { x: Math.max(r.A.b, r.B.b), c: o.cb.c }) : kind === "ce" ? tr("hW3ce", { g: o.ce.g }) : tr("hW3ns");
      return [tr("hW1"), tr("hW2"), w3];
    }
    if (id === "show") return [tr("hS1"), tr("hS2"), tr("hS3")];
    if (id === "val") return r.sf ? [tr("hX1"), tr("hX2"), tr("hX3", { e: iv.ans })] : [tr("hV1"), tr("hV2"), tr("hV3", { b: big.b, m: big.e })];
    if (id === "pickEq") return [tr("hPe1"), tr("hPe2"), tr("hPe3")];
    if (id === "pickWhy") return [tr("hPw1"), tr("hPw2"), tr("hPw3")];
    return [tr("hPr1"), tr("hPr2", { x: r.A.b, c: o.cb.c, i: o.cb.i }), tr("hPr3", { i: o.cb.i, m: r.A.e, p: o.cb.i * r.A.e })];
  },
  working: function (r) {
    var iv = pdInfo(r), out = [];
    if (r.sf) { out.push(tr("wSfA", { m: r.A.e, n: r.B.e })); out.push(tr("wSfB", { m: Math.max(r.A.e, r.B.e), w: iv.key })); return out; }
    out.push(tr("wPow", { b: r.A.b, m: r.A.e, v: pdSpaced(iv.vA) })); out.push(tr("wPow", { b: r.B.b, m: r.B.e, v: pdSpaced(iv.vB) }));
    out.push(iv.key === "E" ? tr("wTie") : tr("wWin", { w: iv.key })); return out;
  },
  snap: function (r, w, id) {
    var iv = pdInfo(r);
    return { cardA: pdCardName(r.A), cardB: pdCardName(r.B), pick: w.pick || "", reason: w.applied || "", valuesShown: pdValues(r, w, id), typedAnswer: w.typed, larger: w.applied || S.closed ? iv.key : "" };
  },
  solve: function (r, id, w) {
    var iv = pdInfo(r);
    if (id === "call") { w.pick = iv.key; w.pickAt = 0; }
    if (id === "why") { w.sel = iv.best; w.point = null; }
    if (id === "show") { w.rev = true; w.revAt = 0; }
    if (id === "val") w.typed = iv.ans;
  },
  wrong: function (r, id, w) {
    var iv = pdInfo(r);
    if (id === "call") { w.pick = ["A", "B", "E"].filter(function (k) { return k !== iv.key; })[0]; w.pickAt = 0; }
    if (id === "why") w.sel = iv.rs.filter(function (k) { return !iv.valid[k]; })[0];
    if (id === "val") w.typed = iv.ans === "1" ? "2" : "1";
  },
  introArt: function (g, x, y, w, h) {
    var cx = x + w / 2;
    pdRich(g, [pdPL("2"), pdSU("10")], cx - 130, y + h / 2 + 30, 96, C.accentDark);
    pdRich(g, [pdPL("10"), pdSU("3")], cx + 130, y + h / 2 + 30, 96, C.brand);
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), LY = pdLayout(bw, bh, id), iv = pdInfo(r), ap = w.applied ? pdApply(r, w.applied) : null;
    var vis = pdValues(r, w, id), panel = id === "call" || id === "show" || id.indexOf("pick") === 0, isPick = id.indexOf("pick") === 0;
    var lift = w.pick ? 8 : 0, liftMs = w.pickAt ? now() - w.pickAt : null, revAt = anim(w.revAt, 450), lnAt = anim(w.appliedAt, 450);
    var cardRects = {};
    ["A", "B"].forEach(function (s, k) {
      var held = w.pick === s || w.pick === "E", win = vis && (iv.cmp === 0 || (s === "A" ? iv.cmp > 0 : iv.cmp < 0));
      cardRects[s] = [LY.xs[k], LY.y, LY.cw, LY.h];
      pdCard(g, s, LY.xs[k], LY.y, LY.cw, LY.h, { lift: held ? lift : 0, liftMs: liftMs, sel: held, win: win, hl: ap ? ap["h" + s] : null, pt: id === "why" ? w.point : null, panel: panel, vis: vis,
        line: ap ? ap[s] : null, lineAt: lnAt, revAt: revAt, tap: id === "call" ? (function (q) { return function () { pdPick(q); }; })(s) : null });
    });
    var below = LY.y + LY.h;
    if (id === "call") {
      var ex = bw / 2 - 180, eqY = below + 16;
      bbtn(g, "card:E", "Equal", ex, eqY, 360, 104, tr("equal"), function () { pdPick("E"); }, { kind: "ghost", selected: w.pick === "E", size: "prompt", disabled: S.closed });
      pdGeo = { id: id, A: cardRects.A, B: cardRects.B, eq: [ex, eqY, 360, 104] };
    } else if (id === "why") {
      var colW = (bw - 88 - 32) / 3, y0 = below + 14 + (r.sf ? 58 : 0);
      iv.rs.forEach(function (k, i) {
        var x = 44 + (i % 3) * (colW + 16), yy = y0 + Math.floor(i / 3) * 116;
        bbtn(g, "rs:" + k, tr(pdRS[k]), x, yy, colW, 104, tr(pdRS[k]), function () { pdSelect(k); }, { kind: "ghost", selected: w.sel === k, size: "label", sizes: ["label", "micro"], r: 26, disabled: S.closed });
      });
      if (!r.sf) pdScore(g, 44 + 2 * (colW + 16), y0 + 116, colW, 104, iv.rs);
      pdGeo = { id: id, A: cardRects.A, B: cardRects.B, reasons: iv.rs };
    } else {
      if (ap) chip(g, bw / 2, below + 12 + LY.chipH / 2, tr(ap.chip[0], ap.chip[1]), { size: "micro", h: LY.chipH, fill: C.warmPale, stroke: C.warm, ink: C.warmDark });
      if (id === "show") {
        var by = below + 12 + LY.chipH + 12;
        bbtn(g, "show", "Reveal", bw / 2 - 220, by, 440, 104, tr("reveal"), pdReveal, { kind: "primary", size: "prompt", disabled: S.closed || w.rev });
      } else if (id === "val") {
        var ty = below + 12 + LY.chipH + 12, tw = 640, tx = bw / 2 - tw / 2;
        el("rect", { x: tx, y: ty, width: tw, height: 96, rx: 26, fill: "#fff", stroke: S.closed ? C.good : C.accent, "stroke-width": 5 }, g);
        if (r.sf) pdRich(g, [pdPL("10"), pdSU(w.typed || "?")], bw / 2, ty + 70, 64, S.closed ? C.goodDark : C.ink);
        else txt(g, w.typed ? w.typed : "?", bw / 2, ty + 48 + T.display * 0.35, { size: "display", anchor: "middle", fill: S.closed ? C.goodDark : w.typed ? C.ink : C.inkSoft });
        pdKeypad(g, bw, bh - LY.bot - 104);
      }
      pdGeo = { id: id, A: cardRects.A, B: cardRects.B };
    }
  },
  geo: function () { return pdGeo; },
  pillKeys: { sCall: 0, sCalled: 0, sWhy: 0, sShow: 0, sVal: 0, sPick: 0, rCall: 0, rWhy: 0, rShow: { a: "1048576", b: "1000" }, rPickEq: 0, rPickWhy: 0, rPickRw: { c: 3 }, rVal: { v: "2187000" }, rExp: { e: 12 },
    mCallBase: 0, mCallTie: 0, mCallNoTie: 0, mCallGen: 0, mCallCoef: 0, mWhySb: { a: 12, b: 10 }, mWhySe: { m: 12, n: 10 }, mWhyCb: { a: 12, b: 10 }, mWhyCe: { m: 12, n: 10 }, mWhyNs: 0, mWhySfC: 0, mWhySfF: 0,
    mVal: 0, mValSmall: 0, mExp: 0, mExpOther: 0, missPick: 0, ansCall: { x: "B" }, ansCallTie: 0, ansWhy: 0, ansShow: 0, ansPick: 0, ansVal: { v: "2187000" }, ansExp: { e: 12 },
    hC1: 0, hC2: 0, hC3sb: { a: 12 }, hC3se: { m: 12 }, hC3cb: { c: 12 }, hC3ce: { g: 12 }, hC3ns: 0, hC3sf: 0, hW1: 0, hW2: 0, hW3sb: 0, hW3se: 0, hW3cb: { x: 12, c: 12 }, hW3ce: { g: 12 }, hW3ns: 0, hW3sf: 0,
    hS1: 0, hS2: 0, hS3: 0, hPe1: 0, hPe2: 0, hPe3: 0, hPw1: 0, hPw2: 0, hPw3: 0, hPr1: 0, hPr2: { x: 12, c: 12, i: 12 }, hPr3: { i: 12, m: 12, p: 144 }, hV1: 0, hV2: 0, hV3: { b: 12, m: 12 }, hX1: 0, hX2: 0, hX3: { e: 12 } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "power_comparison_duel" });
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
