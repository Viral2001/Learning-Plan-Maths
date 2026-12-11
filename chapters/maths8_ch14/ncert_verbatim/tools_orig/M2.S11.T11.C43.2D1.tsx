// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch14_viral_newtools/class8_ch14_polygon_splitter.html ("Polygon Splitter: Parts or Cut Out", M2.S11.T11.C43.2D1; the HTML's own id was class8_ch14_polygon_splitter).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S11.T11.C43.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Polygon Splitter: Parts or Cut Out board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Polygon Splitter: Parts or Cut Out"></svg>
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
/* Polygon Splitter: Parts or Cut Out · M2.S11.T11.C43.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 14 Area.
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
var TOOL_ID = "M2.S11.T11.C43.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch14:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Polygon Splitter: Parts or Cut Out
// KEY: polygon_splitter
// PICS: hero_polygon

/* NCERT Ganita Prakash Grade 8 ch 14 (Area), "Area of Any Polygon". Learning object: a polygon on a grid has an area you can
   build from triangles and rectangles - either ADD the parts of a split, or CUT the corner pieces out of an enclosing rectangle.
   Both routes give the same area. Every area on the board is computed from the corner coordinates (shoelace), never typed. */
Object.assign(STR, {
  title: ["Polygon Splitter: Parts or Cut Out", "बहुभुज बाँटो: भाग या काट निकालो", "બહુકોણ વહેંચો: ભાગ કે કાપી કાઢો"],
  blurb: ["Split the figure into parts, or cut the corners out of a rectangle.", "आकृति को भागों में बाँटो, या आयत से कोने काट दो।", "આકૃતિને ભાગમાં વહેંચો, અથવા લંબચોરસમાંથી ખૂણા કાપો."],
  finishTitle: ["Any polygon: add parts or cut corners out", "कोई भी बहुभुज: भाग जोड़ो या कोने काटो", "કોઈપણ બહુકોણ: ભાગ ઉમેરો કે ખૂણા કાપો"],
  bSplit: ["Split", "बाँटें", "વહેંચો"], bEnclose: ["Enclose", "घेरें", "ઘેરો"],
  sParts: ["Parts: {n}", "भाग: {n}", "ભાગ: {n}"], sOff: ["Off: {a} of {b}", "उठे: {b} में से {a}", "ઉપડ્યા: {b} માંથી {a}"], sNone: ["No route yet", "अभी रास्ता नहीं", "હજી રસ્તો નથી"],
  tB1: ["Quadrilateral: diagonal {d}, heights {a} and {b}. Find its area.", "चतुर्भुज: विकर्ण {d}, ऊँचाई {a} और {b}। क्षेत्रफल ज्ञात करो।", "ચતુષ્કોણ: વિકર્ણ {d}, ઊંચાઈ {a} અને {b}. ક્ષેત્રફળ શોધો."],
  tB2: ["House shape: a {w} × {h} rectangle and a triangle of height {t}. Find its area.", "घर जैसी आकृति: {w} × {h} का आयत और ऊँचाई {t} का त्रिभुज। क्षेत्रफल ज्ञात करो।", "ઘર જેવી આકૃતિ: {w} × {h} નો લંબચોરસ અને {t} ઊંચાઈનો ત્રિકોણ. ક્ષેત્રફળ શોધો."],
  tB3: ["A figure in a {w} × {h} rectangle, two corners cut off (legs {a} and {b}). Find its area.", "{w} × {h} के आयत में एक आकृति, दो कोने कटे (भुजाएँ {a} और {b})। क्षेत्रफल ज्ञात करो।", "{w} × {h} ના લંબચોરસમાં એક આકૃતિ, બે ખૂણા કપાયા (બાજુ {a} અને {b}). ક્ષેત્રફળ શોધો."],
  tB4: ["Rectangle {w} × {h} with a notch {nw} × {nh} cut out. Find its area.", "{w} × {h} का आयत, जिसमें {nw} × {nh} का खाँचा कटा है। क्षेत्रफल ज्ञात करो।", "{w} × {h} નો લંબચોરસ, તેમાંથી {nw} × {nh} નો ખાંચો કપાયો. ક્ષેત્રફળ શોધો."],
  tB6: ["A figure in a {w} × {h} rectangle, two corners cut off (legs {a} and {b}). Use both routes.", "{w} × {h} के आयत में एक आकृति, दो कोने कटे (भुजाएँ {a} और {b})। दोनों रास्ते अपनाओ।", "{w} × {h} ના લંબચોરસમાં એક આકૃતિ, બે ખૂણા કપાયા (બાજુ {a} અને {b}). બંને રસ્તા અજમાવો."],
  pArea: ["What is the area of the figure, in square units?", "आकृति का क्षेत्रफल वर्ग इकाई में कितना है?", "આકૃતિનું ક્ષેત્રફળ ચોરસ એકમમાં કેટલું?"],
  pWhy: ["Why do both routes give the same area?", "दोनों रास्तों से क्षेत्रफल एक-सा क्यों आता है?", "બંને રસ્તાથી ક્ષેત્રફળ સરખું કેમ આવે છે?"],
  oSameFig: ["Same figure", "वही आकृति", "એ જ આકૃતિ"], oSameParts: ["Same parts", "वही भाग", "એ જ ભાગ"], oSameRect: ["Same rectangle", "वही आयत", "એ જ લંબચોરસ"],
  sayRoute: ["Choose a route: Split or Enclose.", "रास्ता चुनो: बाँटें या घेरें।", "રસ્તો પસંદ કરો: વહેંચો કે ઘેરો."],
  saySplit: ["Tap two corners to draw a line.", "दो कोनों को छूकर रेखा खींचो।", "બે ખૂણા ટેપ કરી રેખા દોરો."],
  sayEnc: ["Tap a corner piece to lift it off.", "कोने का टुकड़ा छूकर उठाओ।", "ખૂણાનો ટુકડો ટેપ કરી ઉપાડો."],
  sayBoth: ["Use both routes, one after the other.", "दोनों रास्ते एक-एक करके अपनाओ।", "બંને રસ્તા એક પછી એક અજમાવો."],
  sayPick: ["Read the numbers. Pick the area.", "संख्याएँ पढ़ो। क्षेत्रफल चुनो।", "સંખ્યાઓ વાંચો. ક્ષેત્રફળ પસંદ કરો."],
  sayWhy: ["Both totals match. Pick the reason.", "दोनों योग बराबर हैं। कारण चुनो।", "બંને સરવાળા સરખા છે. કારણ પસંદ કરો."],
  mFirst: ["Now tap a second corner.", "अब दूसरा कोना छुओ।", "હવે બીજો ખૂણો ટેપ કરો."],
  mSide: ["That is a side already. Try another.", "यह तो भुजा है। दूसरा चुनो।", "એ તો બાજુ છે. બીજો પસંદ કરો."],
  mHave: ["That line is already drawn.", "यह रेखा पहले से खिंची है।", "આ રેખા દોરેલી જ છે."],
  mOut: ["That line leaves the figure.", "यह रेखा आकृति से बाहर जाती है।", "આ રેખા આકૃતિની બહાર જાય છે."],
  mCross: ["That line crosses another line.", "यह रेखा दूसरी रेखा को काटती है।", "આ રેખા બીજી રેખાને છેદે છે."],
  mOpen: ["One part has no area yet. Cut again.", "एक भाग का क्षेत्रफल नहीं मिला। फिर काटो।", "એક ભાગનું ક્ષેત્રફળ નથી. ફરી કાપો."],
  mSplitDone: ["Every part has an area. Press Check.", "हर भाग का क्षेत्रफल है। जाँचें दबाओ।", "દરેક ભાગનું ક્ષેત્રફળ છે. તપાસો દબાવો."],
  mRect: ["Rectangle: {a} square units.", "आयत: {a} वर्ग इकाई।", "લંબચોરસ: {a} ચોરસ એકમ."],
  mLift: ["Piece of {a} lifted off.", "{a} का टुकड़ा उठ गया।", "{a} નો ટુકડો ઉપડ્યો."],
  mLiftAll: ["All pieces are off. Press Check.", "सारे टुकड़े उठ गए। जाँचें दबाओ।", "બધા ટુકડા ઉપડ્યા. તપાસો દબાવો."],
  mFirstRoute: ["Choose a route first.", "पहले रास्ता चुनो।", "પહેલાં રસ્તો પસંદ કરો."],
  mOther: ["Done! Now try the other route.", "हो गया! अब दूसरा रास्ता आज़माओ।", "થઈ ગયું! હવે બીજો રસ્તો અજમાવો."],
  rBuild: ["Well done! Now read the areas.", "शाबाश! अब क्षेत्रफल पढ़ो।", "શાબાશ! હવે ક્ષેત્રફળ વાંચો."],
  rBoth: ["Both routes are done. Compare them.", "दोनों रास्ते पूरे। तुलना करो।", "બંને રસ્તા પૂરા. સરખાવો."],
  rPick: ["Right! The area is {a} square units.", "सही! क्षेत्रफल {a} वर्ग इकाई है।", "સાચું! ક્ષેત્રફળ {a} ચોરસ એકમ છે."],
  rWhy: ["Yes! One figure, one area.", "हाँ! एक आकृति, एक क्षेत्रफल।", "હા! એક આકૃતિ, એક ક્ષેત્રફળ."],
  missOpen: ["Some part has no area. Cut it again.", "किसी भाग का क्षेत्रफल नहीं है। फिर काटो।", "કોઈ ભાગનું ક્ષેત્રફળ નથી. ફરી કાપો."],
  missLift: ["Some corner pieces are still on.", "कुछ कोने के टुकड़े अभी लगे हैं।", "કેટલાક ખૂણાના ટુકડા હજી લાગેલા છે."],
  missBoth: ["Finish both routes, then Check.", "दोनों रास्ते पूरे करो, फिर जाँचें।", "બંને રસ્તા પૂરા કરો, પછી તપાસો."],
  missPickS: ["Add the part areas. Try again.", "भागों के क्षेत्रफल जोड़ो। फिर कोशिश करो।", "ભાગનાં ક્ષેત્રફળ ઉમેરો. ફરી પ્રયત્ન કરો."],
  missPickE: ["Take the corners off the rectangle.", "आयत में से कोने घटाओ।", "લંબચોરસમાંથી ખૂણા બાદ કરો."],
  missWhy: ["Think: what did both routes cut up?", "सोचो: दोनों रास्तों ने क्या काटा?", "વિચારો: બંને રસ્તાએ શું કાપ્યું?"],
  ansArea: ["The area is {a} square units.", "क्षेत्रफल {a} वर्ग इकाई है।", "ક્ષેત્રફળ {a} ચોરસ એકમ છે."],
  ansBuild: ["Here is one way. Now read it.", "यह एक तरीका है। इसे पढ़ो।", "આ એક રીત છે. તેને વાંચો."],
  ansWhy: ["Both routes cut the same figure.", "दोनों रास्तों ने वही आकृति काटी।", "બંને રસ્તાએ એ જ આકૃતિ કાપી."],
  hB1: ["Which route first: Split or Enclose?", "पहले कौन-सा रास्ता: बाँटें या घेरें?", "પહેલો રસ્તો કયો: વહેંચો કે ઘેરો?"],
  hB2: ["Add parts, or cut corners off a rectangle.", "भाग जोड़ो, या आयत से कोने काटो।", "ભાગ ઉમેરો, કે લંબચોરસમાંથી ખૂણા કાપો."],
  hSpecTri: ["Draw a diagonal. Area = ½ × base × height.", "विकर्ण खींचो। क्षेत्रफल = ½ × आधार × ऊँचाई।", "વિકર્ણ દોરો. ક્ષેત્રફળ = ½ × પાયો × ઊંચાઈ."],
  hSpecHouse: ["Cut the roof off: rectangle plus triangle.", "छत काटो: आयत और त्रिभुज।", "છત કાપો: લંબચોરસ અને ત્રિકોણ."],
  hSpecEnc: ["Enclose: {w} × {h} = {a}. Take corners off.", "घेरो: {w} × {h} = {a}। कोने घटाओ।", "ઘેરો: {w} × {h} = {a}. ખૂણા બાદ કરો."],
  hSpecBoth: ["Enclose: {w} × {h} minus corners. Split: add.", "घेरो: {w} × {h} में से कोने घटाओ। बाँटो: जोड़ो।", "ઘેરો: {w} × {h} માંથી ખૂણા બાદ. વહેંચો: ઉમેરો."],
  hP1: ["Read the number on each part.", "हर भाग पर लिखी संख्या पढ़ो।", "દરેક ભાગ પરની સંખ્યા વાંચો."],
  hP2: ["Add the parts, or subtract the corners.", "भाग जोड़ो, या कोने घटाओ।", "ભાગ ઉમેરો, કે ખૂણા બાદ કરો."],
  hP3: ["Work out: {eq}", "हल करो: {eq}", "ગણો: {eq}"],
  hW1: ["Compare the two totals.", "दोनों योग की तुलना करो।", "બંને સરવાળા સરખાવો."],
  hW2: ["What did both routes cut up?", "दोनों रास्तों ने क्या काटा?", "બંને રસ્તાએ શું કાપ્યું?"],
  hW3: ["Different cuts, one figure. What stays?", "अलग कटाव, एक आकृति। क्या वही रहता है?", "જુદા કાપ, એક આકૃતિ. શું સરખું રહે?"],
  wTri: ["½ × {b} × {h} = {a}", "½ × {b} × {h} = {a}", "½ × {b} × {h} = {a}"],
  wRect: ["{w} × {h} = {a}", "{w} × {h} = {a}", "{w} × {h} = {a}"],
  wTwo: ["2 × (½ × {b} × {h}) = {a}", "2 × (½ × {b} × {h}) = {a}", "2 × (½ × {b} × {h}) = {a}"],
  wSum: ["{eq} = {a} square units", "{eq} = {a} वर्ग इकाई", "{eq} = {a} ચોરસ એકમ"],
  wWhy: ["Both routes cut up the same figure.", "दोनों रास्तों ने एक ही आकृति काटी।", "બંને રસ્તાએ એક જ આકૃતિ કાપી."]
});

/* ---- geometry (grid units, y points UP; sc() flips it onto the board) ---- */
function psCr(o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
function psArea(p) { var s = 0, i, n = p.length; for (i = 0; i < n; i++) s += p[i][0] * p[(i + 1) % n][1] - p[(i + 1) % n][0] * p[i][1]; return Math.abs(s) / 2; }
function psBox(p) { var w = 0, h = 0, x0 = 1e9, y0 = 1e9; p.forEach(function (q) { x0 = Math.min(x0, q[0]); y0 = Math.min(y0, q[1]); }); p.forEach(function (q) { w = Math.max(w, q[0] - x0); h = Math.max(h, q[1] - y0); }); return [w, h]; }
function psCent(p) {
  var a = 0, cx = 0, cy = 0, i, n = p.length;
  for (i = 0; i < n; i++) { var q = p[i], r2 = p[(i + 1) % n], c = q[0] * r2[1] - r2[0] * q[1]; a += c; cx += (q[0] + r2[0]) * c; cy += (q[1] + r2[1]) * c; }
  return [cx / (3 * a), cy / (3 * a)];
}
function psIn(pt, poly) {
  var inside = false, i, j;
  for (i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    var a = poly[i], b = poly[j];
    if ((a[1] > pt[1]) !== (b[1] > pt[1]) && pt[0] < (b[0] - a[0]) * (pt[1] - a[1]) / (b[1] - a[1]) + a[0]) inside = !inside;
  }
  return inside;
}
function psSegCross(p1, p2, p3, p4) { var d1 = psCr(p3, p4, p1), d2 = psCr(p3, p4, p2), d3 = psCr(p1, p2, p3), d4 = psCr(p1, p2, p4); return d1 * d2 < -1e-9 && d3 * d4 < -1e-9; }
function psInter(p1, p2, p3, p4) { var d = (p2[0] - p1[0]) * (p4[1] - p3[1]) - (p2[1] - p1[1]) * (p4[0] - p3[0]), t = ((p3[0] - p1[0]) * (p4[1] - p3[1]) - (p3[1] - p1[1]) * (p4[0] - p3[0])) / d; return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])]; }
function psOnSeg(p, a, b) { if (Math.abs(psCr(a, b, p)) > 1e-9) return false; var t = dotP(subP(p, a), subP(b, a)) / dotP(subP(b, a), subP(b, a)); return t > 1e-9 && t < 1 - 1e-9; }
function psSegDist(p, a, b) { var ab = subP(b, a), t = clampN(dotP(subP(p, a), ab) / dotP(ab, ab), 0, 1); return dist(p, addP(a, mulP(ab, t))); }
function psSimple(pts) { return pts.filter(function (q, i) { var n = pts.length; return Math.abs(psCr(pts[(i + n - 1) % n], q, pts[(i + 1) % n])) > 1e-9; }); }
function psFind(pts) {   /* a part whose area can be found: a triangle, or a four-sided shape with a pair of parallel sides */
  var s = psSimple(pts), e;
  if (s.length === 3) return true;
  if (s.length !== 4) return false;
  e = [0, 1, 2, 3].map(function (i) { return subP(s[(i + 1) % 4], s[i]); });
  return Math.abs(e[0][0] * e[2][1] - e[0][1] * e[2][0]) < 1e-9 || Math.abs(e[1][0] * e[3][1] - e[1][1] * e[3][0]) < 1e-9;
}
function psLabPt(pts) {   /* a point inside the part, as near its centre as possible */
  var c = psCent(pts), best = null, bd = 1e9, x, y;
  if (psIn(c, pts)) return c;
  for (x = 0; x <= 40; x++) for (y = 0; y <= 40; y++) { var q = [x * 0.5, y * 0.5]; if (psIn(q, pts) && dist(q, c) < bd) { bd = dist(q, c); best = q; } }
  return best || c;
}
function psFig(verts, cor, solve, chords) {
  var f = { verts: verts, cor: cor, W: 0, H: 0, solve: solve, chords: chords };
  verts.forEach(function (v) { f.W = Math.max(f.W, v[0]); f.H = Math.max(f.H, v[1]); });
  f.A = psArea(verts); f.bb = f.W * f.H;
  return f;
}
var FIGS = [
  psFig([[0, 2], [4, 6], [14, 2], [9, 0]], [[[0, 2], [4, 6], [0, 6]], [[4, 6], [14, 6], [14, 2]], [[14, 2], [14, 0], [9, 0]], [[9, 0], [0, 0], [0, 2]]], "split", [[0, 2]]),
  psFig([[0, 0], [6, 0], [6, 4], [3, 7], [0, 4]], [[[0, 4], [3, 7], [0, 7]], [[3, 7], [6, 7], [6, 4]]], "split", [[2, 4]]),
  psFig([[4, 0], [10, 0], [10, 3], [6, 6], [0, 6], [0, 3]], [[[0, 3], [4, 0], [0, 0]], [[10, 3], [10, 6], [6, 6]]], "enclose", [[5, 2]]),
  psFig([[0, 0], [8, 0], [8, 5], [5, 5], [5, 3], [3, 3], [3, 5], [0, 5]], [[[3, 5], [3, 3], [5, 3], [5, 5]]], "enclose", [[0, 5], [1, 4]]),
  psFig([[0, 3], [4, 8], [12, 3], [8, 0]], [[[0, 3], [0, 8], [4, 8]], [[4, 8], [12, 8], [12, 3]], [[12, 3], [12, 0], [8, 0]], [[8, 0], [0, 0], [0, 3]]], "split", [[0, 2]]),
  psFig([[0, 0], [6, 0], [12, 3], [12, 9], [6, 9], [0, 6]], [[[6, 0], [12, 0], [12, 3]], [[0, 6], [0, 9], [6, 9]]], null, [[1, 4]])
];
(function () {   /* the numbers named in each card, read off the corners; and a check that the corner pieces really fill the rectangle */
  var v;
  FIGS.forEach(function (f, i) {
    v = f.verts; var cs = 0; f.cor.forEach(function (c) { cs += psArea(c); });
    if (Math.abs(cs + f.A - f.bb) > 1e-9) throw new Error("figure " + i + ": pieces do not fill the rectangle");
    if (i === 0 || i === 4) f.tp = { d: fmt(dist(v[0], v[2])), a: fmt(v[1][1] - v[0][1]), b: fmt(v[0][1] - v[3][1]) };
    else if (i === 1) f.tp = { w: fmt(v[1][0] - v[0][0]), h: fmt(v[2][1] - v[1][1]), t: fmt(v[3][1] - v[2][1]) };
    else if (i === 3) { var nb = psBox(f.cor[0]); f.tp = { w: fmt(f.W), h: fmt(f.H), nw: fmt(nb[0]), nh: fmt(nb[1]) }; }
    else { var cb = psBox(f.cor[0]); f.tp = { w: fmt(f.W), h: fmt(f.H), a: fmt(cb[0]), b: fmt(cb[1]) }; }
  });
})();

function psPieces(F, lines) {   /* the parts the drawn lines cut the figure into (lists of corner numbers) */
  var ps = [F.verts.map(function (_, i) { return i; })];
  lines.forEach(function (l) {
    var i;
    for (i = 0; i < ps.length; i++) {
      var P = ps[i], ia = P.indexOf(l[0]), ib = P.indexOf(l[1]);
      if (ia >= 0 && ib >= 0) {
        var p1 = [], p2 = [], k = ia;
        for (;;) { p1.push(P[k]); if (k === ib) break; k = (k + 1) % P.length; }
        k = ib; for (;;) { p2.push(P[k]); if (k === ia) break; k = (k + 1) % P.length; }
        ps.splice(i, 1, p1, p2); break;
      }
    }
  });
  return ps;
}
function psPts(F, idx) { return idx.map(function (i) { return F.verts[i]; }); }
function psCheck(F, lines, a, b) {   /* "ok" | "side" | "have" | "out" | "cross" for a new line between corners a and b */
  var n = F.verts.length, ps = psPieces(F, lines), P = null, i, j, V = F.verts;
  if ((a - b + n) % n === 1 || (b - a + n) % n === 1) return "side";
  if (lines.some(function (l) { return (l[0] === a && l[1] === b) || (l[0] === b && l[1] === a); })) return "have";
  for (i = 0; i < ps.length; i++) if (ps[i].indexOf(a) >= 0 && ps[i].indexOf(b) >= 0) { P = ps[i]; break; }
  if (!P) return "cross";
  var pp = psPts(F, P);
  if (!psIn(midP(V[a], V[b]), pp)) return "out";
  for (j = 0; j < P.length; j++) {
    var e0 = P[j], e1 = P[(j + 1) % P.length];
    if (e0 !== a && e0 !== b && e1 !== a && e1 !== b && psSegCross(V[a], V[b], V[e0], V[e1])) {
      return lines.some(function (l) { return (l[0] === e0 && l[1] === e1) || (l[0] === e1 && l[1] === e0); }) ? "cross" : "out";
    }
    if (e0 !== a && e0 !== b && psOnSeg(V[e0], V[a], V[b])) return "out";
  }
  return "ok";
}
function psCells(F, test) { var out = [], i, j; for (i = 0; i < F.W; i++) for (j = 0; j < F.H; j++) if (test([i + 0.5, j + 0.5])) out.push([i, j]); return out; }
function psSplitOpen(F, w) { return psPieces(F, w.lines).filter(function (p) { return !psFind(psPts(F, p)); }); }
function psSplitDone(F, w) { return w.lines.length > 0 && psSplitOpen(F, w).length === 0; }
function psLifted(w) { return w.lift.filter(function (t) { return !!t; }).length; }
function psEncDone(F, w) { return psLifted(w) === F.cor.length; }
function psWork(w) { return w.lines.length > 0 || psLifted(w) > 0; }
function psEqSplit(F, w) { return psPieces(F, w.lines).map(function (p) { var pts = psPts(F, p); return psFind(pts) ? fmt(psArea(pts)) : "?"; }).join(" + "); }
function psEqEnc(F, w) { var s = fmt(F.bb); F.cor.forEach(function (c, i) { if (w.lift[i]) s += " − " + fmt(psArea(c)); }); return s; }
function psBothDone(r, w) { var F = FIGS[r.f]; return !!r.both && psSplitDone(F, w) && psEncDone(F, w); }
function psEqNow(r, w) { var F = FIGS[r.f]; return w.route === "enclose" ? psEqEnc(F, w) : psEqSplit(F, w); }
function psSlips(f) {   /* the two common slips, worked out from the figure */
  var F = FIGS[f], V = F.verts, cs = F.bb - F.A;
  if (f === 0) return [0.5 * dist(V[0], V[2]) * (V[1][1] - V[0][1]), F.bb];
  if (f === 1) { var ra = (V[1][0] - V[0][0]) * (V[2][1] - V[1][1]); return [ra, ra + 2 * (F.A - ra)]; }
  if (f === 4) return [0.5 * dist(V[0], V[2]) * (V[1][1] - V[0][1]), 2 * F.A];
  return [F.bb, F.bb + cs];
}

/* ---- the rounds ---- */
var RR = [
  { f: 0, steps: ["build", "pick"], tk: "tB1", ps: 1 },
  { f: 1, steps: ["build", "pick"], tk: "tB2", ps: 0 },
  { f: 2, steps: ["build", "pick"], tk: "tB3", ps: 2 },
  { f: 3, steps: ["build", "pick"], tk: "tB4", ps: 1 },
  { f: 4, steps: ["build", "pick"], tk: "tB1", ps: 2 },
  { f: 5, steps: ["both", "pick"], tk: "tB6", both: true }
];
var GEO = { k: 40, ox: 0, oy: 0 };
var PAL = ["#E3ECF6", "#E2F3E5", "#FFF3DA", "#ECEBFD", "#FCE8E4", "#DDF3F3"];
function sc(p) { return [GEO.ox + p[0] * GEO.k, GEO.oy - p[1] * GEO.k]; }
function unsc(x, y) { return [(x - GEO.ox) / GEO.k, (GEO.oy - y) / GEO.k]; }
function psNote(w, kind, cells, seg) { w.flash = { k: kind, at: now(), cells: cells, seg: seg || null }; later(3300, function () { invalidate(); }); }

/* ---- actions ---- */
function psRoute(rt) {
  var w = S.w, r = roundOf(); if (S.closed) return;
  w.route = rt; w.sel = -1; sfx.tick();
  if (rt === "enclose") say(tr("mRect", { a: fmt(FIGS[r.f].bb) }), "info"); else say(tr("saySplit"), "info");
}
function psTapCorner(x, y) {
  var w = S.w, r = roundOf(), F = FIGS[r.f], i, best = -1, bd = 70;
  F.verts.forEach(function (v, j) { var d = dist(sc(v), [x, y]); if (d < bd) { bd = d; best = j; } });
  if (best < 0) { w.sel = -1; return; }
  if (w.sel < 0) { w.sel = best; sfx.tick(); say(tr("mFirst"), "info"); return; }
  if (w.sel === best) { w.sel = -1; return; }
  var a = w.sel, b = best, res = psCheck(F, w.lines, a, b), V = F.verts; w.sel = -1;
  if (res === "side") { softMiss(tr("mSide")); return; }
  if (res === "have") { softMiss(tr("mHave")); return; }
  if (res === "out") { psNote(w, "out", psCells(F, function (c) { return !psIn(c, V) && psSegDist(c, V[a], V[b]) < 0.75; }), [a, b]); softMiss(tr("mOut")); return; }
  if (res === "cross") {
    var X = null; w.lines.forEach(function (l) { if (!X && psSegCross(V[a], V[b], V[l[0]], V[l[1]])) X = psInter(V[a], V[b], V[l[0]], V[l[1]]); });
    psNote(w, "cross", psCells(F, function (c) { return psIn(c, V) && X && dist(c, X) < 1.2; }), [a, b]); softMiss(tr("mCross")); return;
  }
  w.lines.push([a, b]); w.flash = null; sfx.pop();
  var open = psSplitOpen(F, w).length;
  if (open) say(tr("mOpen"), "info"); else say(tr("mSplitDone"), "good");
}
function psTapPiece(x, y) {
  var w = S.w, r = roundOf(), F = FIGS[r.f], hit = -1, bd = 80, p = unsc(x, y);
  F.cor.forEach(function (c, i) {
    if (w.lift[i]) return;
    if (psIn(p, c)) { hit = i; bd = -1; return; }
    if (bd >= 0) { var d = dist(sc(psCent(c)), [x, y]); if (d < bd) { bd = d; hit = i; } }
  });
  if (hit < 0) return;
  w.lift[hit] = now(); w.flash = null; sfx.fold(); tween(520);
  if (psEncDone(F, w)) say(tr("mLiftAll"), "good"); else say(tr("mLift", { a: fmt(psArea(F.cor[hit])) }), "info");
}
function psUndo() {
  var w = S.w; if (S.closed) return;
  if (w.route === "enclose") { var bi = -1, bt = 0; w.lift.forEach(function (t, i) { if (t && t >= bt) { bt = t; bi = i; } }); if (bi >= 0) w.lift[bi] = 0; }
  else w.lines.pop();
  w.sel = -1; w.flash = null; sfx.tick();
}
function psReset() {
  var w = S.w, F = FIGS[roundOf().f]; if (S.closed) return;
  if (w.route === "enclose") w.lift = F.cor.map(function () { return 0; }); else w.lines = [];
  w.sel = -1; w.flash = null; if (!psWork(w)) w.route = null; sfx.tick();
}
function psComplete(F, r, w, which) {
  if (which === "split") { w.route = "split"; w.lines = F.chords.map(function (c) { return [c[0], c[1]]; }); }
  else { w.route = "enclose"; w.lift = F.cor.map(function () { return 1; }); }
  w.sel = -1; w.flash = null;
}

/* ---- drawing helpers ---- */
function psLab(g, s, p, col) {
  var t = txt(g, s, p[0], p[1] + T.label * 0.35, { size: "label", anchor: "middle", fill: col || C.ink });
  t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t;
}
function psPath(pts) { return pathOf(pts.map(sc)); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { route: null, sel: -1, lines: [], lift: FIGS[r.f].cor.map(function () { return 0; }), flash: null }; },
  task: function (r, id) { var F = FIGS[r.f]; return id === "pick" ? tr(r.both ? "pWhy" : "pArea") : tr(r.tk, F.tp); },
  say: function (r, id, w) {
    if (id === "pick") return tr(r.both ? "sayWhy" : "sayPick");
    if (r.both && !w.route) return tr("sayBoth");
    return w.route === "split" ? tr("saySplit") : w.route === "enclose" ? tr("sayEnc") : tr("sayRoute");
  },
  ready: function (r, id, w) { return id === "pick" ? true : !!w.route && (w.route === "split" ? w.lines.length > 0 : psLifted(w) > 0) || (!!r.both && psWork(w)); },
  judge: function (r, id, w) {
    var F = FIGS[r.f], open;
    if (r.both) {
      if (psSplitDone(F, w) && psEncDone(F, w)) return null;
      if (w.route === "enclose" && !psEncDone(F, w)) { w.flash = { k: "gap", at: now(), cells: psCells(F, function (c) { return F.cor.some(function (q, i) { return !w.lift[i] && psIn(c, q); }); }), seg: null }; }
      else if (!psSplitDone(F, w)) { var po = psSplitOpen(F, w); w.flash = { k: "gap", at: now(), cells: psCells(F, function (c) { return po.some(function (p) { return psIn(c, psPts(F, p)); }); }), seg: null }; }
      later(3300, function () { invalidate(); });
      return { k: "both" };
    }
    if (w.route === "split") {
      open = psSplitOpen(F, w); if (!open.length) return null;
      w.flash = { k: "gap", at: now(), cells: psCells(F, function (c) { return open.some(function (p) { return psIn(c, psPts(F, p)); }); }), seg: null };
      later(3300, function () { invalidate(); }); return { k: "open" };
    }
    if (psEncDone(F, w)) return null;
    w.flash = { k: "gap", at: now(), cells: psCells(F, function (c) { return F.cor.some(function (q, i) { return !w.lift[i] && psIn(c, q); }); }), seg: null };
    later(3300, function () { invalidate(); }); return { k: "lift" };
  },
  reveal: function (r, id, w) {
    var F = FIGS[r.f];
    if (r.both) { psComplete(F, r, w, "split"); psComplete(F, r, w, "enclose"); } else psComplete(F, r, w, F.solve);
  },
  pick: function (r) {
    if (r.both) return { opts: ["oSameParts", "oSameFig", "oSameRect"].map(function (k) { return tr(k); }), ans: tr("oSameFig") };
    var F = FIGS[r.f], arr = psSlips(r.f).slice(); arr.splice(r.ps, 0, F.A);
    return { opts: arr.map(function (v) { return fmt(v); }), ans: fmt(F.A) };
  },
  truth: function (r) { return r.both ? tr("oSameFig") : fmt(FIGS[r.f].A); },
  msg: function (r, id, kind, j) {
    var F = FIGS[r.f];
    if (id === "pick") {
      if (kind === "right") return r.both ? tr("rWhy") : tr("rPick", { a: fmt(F.A) });
      if (kind === "ans") return r.both ? tr("ansWhy") : tr("ansArea", { a: fmt(F.A) });
      return r.both ? tr("missWhy") : tr(S.w.route === "enclose" ? "missPickE" : "missPickS");
    }
    if (kind === "right") return tr(r.both ? "rBoth" : "rBuild");
    if (kind === "ans") return tr("ansBuild");
    return tr(!j ? "missOpen" : j.k === "both" ? "missBoth" : j.k === "lift" ? "missLift" : "missOpen");
  },
  hints: function (r, id, w) {
    var F = FIGS[r.f];
    if (id === "pick") {
      if (r.both) return [tr("hW1"), tr("hW2"), tr("hW3")];
      return [tr("hP1"), tr("hP2"), tr("hP3", { eq: psEqNow(r, w) })];
    }
    var spec = r.both ? tr("hSpecBoth", { w: fmt(F.W), h: fmt(F.H) }) : (r.f === 0 || r.f === 4) ? tr("hSpecTri") : r.f === 1 ? tr("hSpecHouse") : tr("hSpecEnc", { w: fmt(F.W), h: fmt(F.H), a: fmt(F.bb) });
    return [tr("hB1"), tr("hB2"), spec];
  },
  working: function (r) {
    var F = FIGS[r.f], V = F.verts, f = r.f, a1, a2;
    if (f === 0 || f === 4) {
      var d = dist(V[0], V[2]), h1 = V[1][1] - V[0][1], h2 = V[0][1] - V[3][1]; a1 = 0.5 * d * h1; a2 = 0.5 * d * h2;
      return [tr("wTri", { b: fmt(d), h: fmt(h1), a: fmt(a1) }), tr("wTri", { b: fmt(d), h: fmt(h2), a: fmt(a2) }), tr("wSum", { eq: fmt(a1) + " + " + fmt(a2), a: fmt(F.A) })];
    }
    if (f === 1) {
      var bw = V[1][0] - V[0][0], wh = V[2][1] - V[1][1], rf = V[3][1] - V[2][1]; a1 = bw * wh; a2 = 0.5 * bw * rf;
      return [tr("wRect", { w: fmt(bw), h: fmt(wh), a: fmt(a1) }), tr("wTri", { b: fmt(bw), h: fmt(rf), a: fmt(a2) }), tr("wSum", { eq: fmt(a1) + " + " + fmt(a2), a: fmt(F.A) })];
    }
    var cs = F.bb - F.A, cb = psBox(F.cor[0]);
    var l1 = tr("wRect", { w: fmt(F.W), h: fmt(F.H), a: fmt(F.bb) });
    var l2 = F.cor.length === 1 ? tr("wRect", { w: fmt(cb[0]), h: fmt(cb[1]), a: fmt(cs) }) : tr("wTwo", { b: fmt(cb[0]), h: fmt(cb[1]), a: fmt(cs) });
    var out = [l1, l2, tr("wSum", { eq: fmt(F.bb) + " − " + fmt(cs), a: fmt(F.A) })];
    if (r.both) { var half = psPieces(F, F.chords).map(function (p) { return fmt(psArea(psPts(F, p))); }).join(" + "); out.push(tr("wSum", { eq: half, a: fmt(F.A) })); out.push(tr("wWhy")); }
    return out;
  },
  snap: function (r, w, id) {
    var F = FIGS[r.f], ps = psPieces(F, w.lines);
    return { cardIndex: S.i + 1, route: w.route || "none", corners: F.verts.length, splitLines: w.lines.map(function (l) { return [l[0], l[1]]; }),
      partAreas: ps.map(function (p) { var pts = psPts(F, p); return psFind(pts) ? psArea(pts) : null; }),
      enclosingRectangle: { w: F.W, h: F.H, area: F.bb }, removedPieces: F.cor.map(function (c, i) { return w.lift[i] ? psArea(c) : null; }).filter(function (v) { return v != null; }) };
  },
  solve: function (r, id, w) { if (id !== "pick") this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    var F = FIGS[r.f]; if (id === "pick") return;
    if (r.both) { psComplete(F, r, w, "split"); return; }
    if (F.cor.length >= 2) { w.route = "enclose"; w.lift = F.cor.map(function (_, i) { return i === 0 ? 1 : 0; }); }
    else { w.route = "split"; w.lines = [[0, 5]]; }
  },
  introArt: function (g, x, y, w, h) { var c = [x + w / 2, y + h / 2]; el("path", { d: pathOf([[c[0] - 120, c[1] + 70], [c[0] + 120, c[1] + 70], [c[0] + 120, c[1] - 10], [c[0], c[1] - 80], [c[0] - 120, c[1] - 10]]), fill: C.accentPale, stroke: "#2B2F3A", "stroke-width": 6, "stroke-linejoin": "round" }, g); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(); if (kind !== "up" || moved || isPick(id)) return;
    if (!w.route) { softMiss(tr("mFirstRoute")); return; }
    if (w.route === "split") psTapCorner(x, y); else psTapPiece(x, y);
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), F = FIGS[r.f], isP = isPick(id), i, j, V = F.verts, k;
    var px = bw - 44 - 360, sx = 44, sy = 36, sw = (isP ? bw - 44 : px - 20) - sx, sh = bh - 72;
    paperSheet(g, sx, sy, sw, sh);
    var gx0 = sx + 14, gw = sw - 28, gy0 = sy + 80, gh = sh - 80 - 14;
    k = Math.min(gw / (F.W + 0.8), gh / (F.H + 0.8));
    GEO.k = k; GEO.ox = gx0 + (gw - F.W * k) / 2; GEO.oy = gy0 + (gh + F.H * k) / 2;
    /* the grid */
    var gd = "";
    for (i = 0; i <= F.W; i++) { var a0 = sc([i, -0.4]), a1 = sc([i, F.H + 0.4]); gd += "M" + a0[0].toFixed(1) + " " + a0[1].toFixed(1) + "L" + a1[0].toFixed(1) + " " + a1[1].toFixed(1); }
    for (j = 0; j <= F.H; j++) { var b0 = sc([-0.4, j]), b1 = sc([F.W + 0.4, j]); gd += "M" + b0[0].toFixed(1) + " " + b0[1].toFixed(1) + "L" + b1[0].toFixed(1) + " " + b1[1].toFixed(1); }
    el("path", { d: gd, stroke: "#DCE3EC", "stroke-width": 2, fill: "none", "pointer-events": "none" }, g);
    /* the figure under the chosen route */
    var route = w.route, ps = psPieces(F, w.lines), both = psBothDone(r, w);
    if (route === "enclose") {
      el("path", { d: psPath(V), fill: "#E2F3E5", "fill-opacity": 0.95 }, g);
      F.cor.forEach(function (c, ci) {
        var t = w.lift[ci] ? now() - w.lift[ci] : 0;
        if (w.lift[ci] && t >= 450) { el("path", { d: psPath(c), fill: "none", stroke: "#B8C4D4", "stroke-width": 3, "stroke-dasharray": "8 10", "stroke-linejoin": "round" }, g); return; }
        var cen = psCent(c), mid = [F.W / 2, F.H / 2], dir = unitP(subP(cen, mid)), e = ease(t / 450), off = w.lift[ci] ? e * 70 : 0;
        var pg = grp(g, { transform: "translate(" + (dir[0] * off).toFixed(1) + "," + (-dir[1] * off).toFixed(1) + ")", opacity: w.lift[ci] ? (1 - e).toFixed(2) : null });
        el("path", { d: psPath(c), fill: "#FCE3DD", stroke: C.coral, "stroke-width": 4, "stroke-linejoin": "round" }, pg);
        psLab(pg, fmt(psArea(c)), sc(psLabPt(c)), C.coralDark);
      });
      el("rect", { x: sc([0, F.H])[0], y: sc([0, F.H])[1], width: F.W * k, height: F.H * k, fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-linejoin": "round", "pointer-events": "none" }, g);
      el("path", { d: psPath(V), fill: "none", stroke: "#2B2F3A", "stroke-width": 6, "stroke-linejoin": "round" }, g);
    } else {
      if (route === "split") ps.forEach(function (p, pi) {
        var pts = psPts(F, p), ok = psFind(pts);
        el("path", { d: psPath(pts), fill: ok ? PAL[pi % PAL.length] : C.warmPale, "fill-opacity": 0.9, stroke: ok ? null : C.warm, "stroke-width": ok ? null : 3, "stroke-dasharray": ok ? null : "10 8" }, g);
      }); else el("path", { d: psPath(V), fill: C.accentPale, "fill-opacity": 0.9 }, g);
      el("path", { d: psPath(V), fill: "none", stroke: "#2B2F3A", "stroke-width": 6, "stroke-linejoin": "round" }, g);
      if (route === "split") w.lines.forEach(function (l) { gline(g, sc(V[l[0]]), sc(V[l[1]]), C.purple, 6); });
      if (route === "split") ps.forEach(function (p) { var pts = psPts(F, p), ok = psFind(pts); psLab(g, ok ? fmt(psArea(pts)) : "?", sc(psLabPt(pts)), ok ? C.ink : C.warmDark); });
    }
    /* the squares that are wrong (outside the figure, a crossing, or a part with no area yet) */
    var fl = w.flash;
    if (fl && now() - fl.at < 3200) {
      fl.cells.forEach(function (c) { var q = sc([c[0], c[1] + 1]); el("rect", { x: q[0], y: q[1], width: k, height: k, fill: C.coral, "fill-opacity": 0.45, stroke: C.coralDark, "stroke-width": 2, "pointer-events": "none" }, g); });
      if (fl.seg) gline(g, sc(V[fl.seg[0]]), sc(V[fl.seg[1]]), C.coralDark, 6, "10 9");
    }
    /* the corners (drawn last: they are what the child taps) */
    V.forEach(function (v, vi) {
      var q = sc(v);
      if (route === "split" && !S.closed) el("circle", { cx: q[0], cy: q[1], r: 30, fill: w.sel === vi ? "rgba(91,85,231,0.22)" : "none", stroke: C.purple, "stroke-width": w.sel === vi ? 5 : 3, "stroke-dasharray": w.sel === vi ? null : "3 9", "stroke-linecap": "round", "pointer-events": "none" }, g);
      pointDot(g, q, "", { r: 11, fill: "#2B2F3A" });
    });
    /* the readout strip */
    var cx = sx + 20, cy = sy + 40, tot = fmt(F.A), shown = S.closed || both;
    function put(text, o) { var wd = chip(g, cx + (measure(text, T.micro) + 34) / 2, cy, text, o); cx += wd + 14; }
    if (both) {
      put(tr("bSplit") + ": " + psEqSplit(F, w) + " = " + tot, { fill: C.goodPale, stroke: C.good, ink: C.goodDark });
      put(tr("bEnclose") + ": " + psEqEnc(F, w) + " = " + tot, { fill: C.goodPale, stroke: C.good, ink: C.goodDark });
    } else if (route === "enclose") {
      put(fmt(F.W) + " × " + fmt(F.H) + " = " + fmt(F.bb), {});
      put(psEqEnc(F, w) + " = " + (shown ? tot : "?"), shown ? { fill: C.goodPale, stroke: C.good, ink: C.goodDark } : {});
    } else if (route === "split" && w.lines.length) {
      put(psEqSplit(F, w) + " = " + (shown ? tot : "?"), shown ? { fill: C.goodPale, stroke: C.good, ink: C.goodDark } : {});
    }
    /* the control panel */
    if (!isP) {
      var y0 = 44 + Math.max(0, (bh - 88 - 340) / 2), doneS = r.both && psSplitDone(F, w), doneE = r.both && psEncDone(F, w);
      bbtn(g, "route:split", "Split", px, y0, 172, 104, tr("bSplit"), function () { psRoute("split"); if (doneE && !doneS) say(tr("saySplit"), "info"); }, { kind: doneS ? "good" : "ghost", selected: route === "split", size: "label", disabled: S.closed, dim: false });
      bbtn(g, "route:enclose", "Enclose", px + 188, y0, 172, 104, tr("bEnclose"), function () { psRoute("enclose"); }, { kind: doneE ? "good" : "ghost", selected: route === "enclose", size: "label", disabled: S.closed, dim: false });
      var canU = route === "enclose" ? psLifted(w) > 0 : w.lines.length > 0;
      bbtn(g, "undo", "Undo", px, y0 + 120, 172, 104, tr("undo"), psUndo, { kind: "ghost", size: "label", disabled: S.closed || !canU });
      bbtn(g, "reset", "Reset", px + 188, y0 + 120, 172, 104, tr("reset"), psReset, { kind: "ghost", size: "label", disabled: S.closed || !route });
      var lines = [];
      if (r.both) { lines.push(tr("sParts", { n: ps.length })); lines.push(tr("sOff", { a: psLifted(w), b: F.cor.length })); }
      else lines.push(route === "split" ? tr("sParts", { n: ps.length }) : route === "enclose" ? tr("sOff", { a: psLifted(w), b: F.cor.length }) : tr("sNone"));
      var ch = 28 + lines.length * 46;
      el("rect", { x: px, y: y0 + 240, width: 360, height: ch, rx: 26, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
      lines.forEach(function (ln, li) { txt(g, ln, px + 180, y0 + 240 + 46 + li * 46 - 2, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: 330 }); });
    }
  },
  geo: function () {
    var r = roundOf(), F = FIGS[r.f];
    return { verts: F.verts.map(sc), pieces: F.cor.map(function (c) { return sc(psCent(c)); }), k: GEO.k, chords: F.chords };
  },
  pillKeys: { sayRoute: 0, saySplit: 0, sayEnc: 0, sayBoth: 0, sayPick: 0, sayWhy: 0, mFirst: 0, mSide: 0, mHave: 0, mOut: 0, mCross: 0, mOpen: 0, mSplitDone: 0, mRect: { a: 84 }, mLift: { a: 4.5 }, mLiftAll: 0, mFirstRoute: 0, mOther: 0,
    rBuild: 0, rBoth: 0, rPick: { a: 42 }, rWhy: 0, missOpen: 0, missLift: 0, missBoth: 0, missPickS: 0, missPickE: 0, missWhy: 0, ansArea: { a: 42 }, ansBuild: 0, ansWhy: 0,
    hB1: 0, hB2: 0, hSpecTri: 0, hSpecHouse: 0, hSpecEnc: { w: 10, h: 6, a: 60 }, hSpecBoth: { w: 12, h: 9 }, hP1: 0, hP2: 0, hP3: { eq: "84 − 8 − 20 − 5 − 9" }, hW1: 0, hW2: 0, hW3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "polygon_splitter" });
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
