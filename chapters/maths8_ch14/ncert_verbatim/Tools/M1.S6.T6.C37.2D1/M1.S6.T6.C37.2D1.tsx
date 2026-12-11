// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch14_viral_newtools/class8_ch14_triangle_height_finder.html ("Triangle Height Finder: Pick a Base", M1.S6.T6.C37.2D1; the HTML's own id was class8_ch14_triangle_height_finder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S6.T6.C37.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Triangle Height Finder: Pick a Base board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Triangle Height Finder: Pick a Base"></svg>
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
/* Triangle Height Finder: Pick a Base · M1.S6.T6.C37.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 14 Area.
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
var TOOL_ID = "M1.S6.T6.C37.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Triangle Height Finder: Pick a Base
// KEY: triangle_height_finder
// PICS: hero_height

/* NCERT Ganita Prakash Grade 8 ch 14 "Area", the area of a triangle. Learning object: ONE triangle on a grid whose sides can each be the BASE.
   Tap a side -> it becomes the base, a dashed line drops from the opposite corner and meets the base line at a right angle (the base line is
   extended with a dotted line when the foot falls outside). Every length, height and area is computed from the corner coordinates. */
Object.assign(STR, {
  title: ["Triangle Height Finder: Pick a Base", "त्रिभुज की ऊँचाई: आधार चुनो", "ત્રિકોણની ઊંચાઈ: પાયો પસંદ કરો"],
  blurb: ["Pick a base. Drop the height. Find the area.", "आधार चुनो। ऊँचाई उतारो। क्षेत्रफल निकालो।", "પાયો પસંદ કરો. ઊંચાઈ ઉતારો. ક્ષેત્રફળ શોધો."],
  finishTitle: ["Any side can be the base", "कोई भी भुजा आधार हो सकती है", "કોઈ પણ બાજુ પાયો બની શકે"],
  lBase: ["Base", "आधार", "પાયો"], lHeight: ["Height", "ऊँचाई", "ઊંચાઈ"], sq: ["sq units", "वर्ग इकाई", "ચોરસ એકમ"],
  showRect: ["Show rectangle", "आयत दिखाओ", "લંબચોરસ બતાવો"], hideRect: ["Hide rectangle", "आयत छिपाओ", "લંબચોરસ છુપાવો"],
  goalArea: ["Wanted: area {a}", "चाहिए: क्षेत्रफल {a}", "જોઈએ: ક્ષેત્રફળ {a}"],
  /* tasks */
  tLine: ["Base {b}. Which line is the height?", "आधार {b}। कौन-सी रेखा ऊँचाई है?", "પાયો {b}. કઈ રેખા ઊંચાઈ છે?"],
  tWhere: ["The top corner moves right, past the base. Where does the height land?", "ऊपर का कोना दाईं ओर आधार के आगे जाता है। ऊँचाई कहाँ गिरेगी?", "ઉપરનો ખૂણો જમણી તરફ પાયાની આગળ જાય છે. ઊંચાઈ ક્યાં પડશે?"],
  tTapRect: ["Tap the side {b}. Switch on the rectangle.", "भुजा {b} दबाओ। आयत चालू करो।", "બાજુ {b} ટેપ કરો. લંબચોરસ ચાલુ કરો."],
  tTap: ["Tap the side {b} to draw its height.", "भुजा {b} दबाकर उसकी ऊँचाई खींचो।", "બાજુ {b} ટેપ કરીને તેની ઊંચાઈ દોરો."],
  tTapTo: ["Tap the side {b} to make it the base.", "भुजा {b} दबाकर उसे आधार बनाओ।", "બાજુ {b} ટેપ કરીને તેને પાયો બનાવો."],
  tArea: ["Base {b}, height {h}. What is the area?", "आधार {b}, ऊँचाई {h}। क्षेत्रफल क्या है?", "પાયો {b}, ઊંચાઈ {h}. ક્ષેત્રફળ કેટલું?"],
  tNum: ["Base {b}, slanting side {s}. What goes in ½ × {b} × ?", "आधार {b}, तिरछी भुजा {s}। ½ × {b} × ? में क्या आएगा?", "પાયો {b}, ત્રાંસી બાજુ {s}. ½ × {b} × ? માં શું આવે?"],
  tFindH: ["Base {b}, area {a}. What is the height?", "आधार {b}, क्षेत्रफल {a}। ऊँचाई क्या है?", "પાયો {b}, ક્ષેત્રફળ {a}. ઊંચાઈ કેટલી?"],
  tHighQ: ["Build area {a} on base {b}. How high is the corner?", "आधार {b} पर क्षेत्रफल {a} बनाओ। कोना कितना ऊँचा हो?", "પાયા {b} પર ક્ષેત્રફળ {a} બનાવો. ખૂણો કેટલો ઊંચો?"],
  tDrag: ["Drag the top corner so the height falls outside. Keep base {b}, height {h}.", "ऊपर का कोना ऐसे खींचो कि ऊँचाई बाहर गिरे। आधार {b}, ऊँचाई {h} रखो।", "ઉપરનો ખૂણો એવો ખેંચો કે ઊંચાઈ બહાર પડે. પાયો {b}, ઊંચાઈ {h} રાખો."],
  tBuild: ["Build a triangle of area {a} on base {b}.", "आधार {b} पर क्षेत्रफल {a} का त्रिभुज बनाओ।", "પાયા {b} પર ક્ષેત્રફળ {a} નો ત્રિકોણ બનાવો."],
  /* answers */
  oLine: ["Line {x}", "रेखा {x}", "રેખા {x}"],
  oIn: ["Inside the base", "आधार के अंदर", "પાયાની અંદર"], oEnd: ["At the end", "सिरे पर", "છેડા પર"], oOut: ["Outside the base", "आधार के बाहर", "પાયાની બહાર"],
  oHeight: ["Height {h}", "ऊँचाई {h}", "ઊંચાઈ {h}"], oSlant: ["Slanting side {s}", "तिरछी भुजा {s}", "ત્રાંસી બાજુ {s}"], oEither: ["Either one", "दोनों में से कोई", "બેમાંથી કોઈ પણ"],
  /* the pill while working */
  sayPred: ["Look at the lines. Pick the height.", "रेखाएँ देखो। ऊँचाई चुनो।", "રેખાઓ જુઓ. ઊંચાઈ પસંદ કરો."],
  sayTap: ["Tap a side of the triangle.", "त्रिभुज की एक भुजा दबाओ।", "ત્રિકોણની એક બાજુ ટેપ કરો."],
  sayDrag: ["Drag the top corner sideways.", "ऊपर का कोना बगल में खींचो।", "ઉપરનો ખૂણો બાજુ પર ખેંચો."],
  sayBuild: ["Drag the top corner up or down.", "ऊपर का कोना ऊपर-नीचे खींचो।", "ઉપરનો ખૂણો ઉપર-નીચે ખેંચો."],
  sayPick: ["Think, then pick an answer.", "सोचो, फिर उत्तर चुनो।", "વિચારો, પછી જવાબ પસંદ કરો."],
  mTapFar: ["Tap close to a side.", "भुजा के पास दबाओ।", "બાજુની નજીક ટેપ કરો."],
  mSee: ["Base {b}, height {h}. Area is {a}.", "आधार {b}, ऊँचाई {h}। क्षेत्रफल {a}।", "પાયો {b}, ઊંચાઈ {h}. ક્ષેત્રફળ {a}."],
  mSeeQ: ["Base {b}. Now find the height.", "आधार {b}। अब ऊँचाई निकालो।", "પાયો {b}. હવે ઊંચાઈ શોધો."],
  mOther: ["Area is {a}. Now tap the side {t}.", "क्षेत्रफल {a} है। अब भुजा {t} दबाओ।", "ક્ષેત્રફળ {a} છે. હવે બાજુ {t} ટેપ કરો."],
  mRect: ["Rectangle: {b} × {h} = {r}.", "आयत: {b} × {h} = {r}।", "લંબચોરસ: {b} × {h} = {r}."],
  mOut: ["The height falls outside the base!", "ऊँचाई आधार के बाहर गिरी!", "ઊંચાઈ પાયાની બહાર પડી!"],
  mAreaHit: ["Area {a}! Press Check.", "क्षेत्रफल {a}! जाँचें दबाओ।", "ક્ષેત્રફળ {a}! તપાસો દબાવો."],
  /* right */
  rPred: ["Yes! That line is square to the base.", "सही! यह रेखा आधार पर लंब है।", "સાચું! આ રેખા પાયા પર લંબ છે."],
  rBase1: ["Area {a}: half of the rectangle {r}.", "क्षेत्रफल {a}: आयत {r} का आधा।", "ક્ષેત્રફળ {a}: લંબચોરસ {r} નું અડધું."],
  rBase: ["Height {h} on base {b}. Area {a}.", "आधार {b} पर ऊँचाई {h}। क्षेत्रफल {a}।", "પાયો {b} પર ઊંચાઈ {h}. ક્ષેત્રફળ {a}."],
  rBaseQ: ["Base {b} chosen. Find its height.", "आधार {b} चुना। उसकी ऊँचाई निकालो।", "પાયો {b} પસંદ કર્યો. ઊંચાઈ શોધો."],
  rA: ["Right! The area is {a} square units.", "सही! क्षेत्रफल {a} वर्ग इकाई है।", "સાચું! ક્ષેત્રફળ {a} ચોરસ એકમ છે."],
  rN2: ["Yes! The height goes in the area.", "सही! क्षेत्रफल में ऊँचाई आती है।", "સાચું! ક્ષેત્રફળમાં ઊંચાઈ આવે છે."],
  rN5: ["Yes! The new height is {h}.", "सही! नई ऊँचाई {h} है।", "સાચું! નવી ઊંચાઈ {h} છે."],
  rOutP: ["Right! It falls outside the base.", "सही! यह आधार के बाहर गिरती है।", "સાચું! તે પાયાની બહાર પડે છે."],
  rDrag: ["Height {h} outside! Area is {a}.", "ऊँचाई {h} बाहर! क्षेत्रफल {a}।", "ઊંચાઈ {h} બહાર! ક્ષેત્રફળ {a}."],
  rBuild: ["Area {a} on base {b}. Well built!", "आधार {b} पर क्षेत्रफल {a}। शाबाश!", "પાયો {b} પર ક્ષેત્રફળ {a}. શાબાશ!"],
  rH6: ["Yes! Height {h} gives area {a}.", "सही! ऊँचाई {h} से क्षेत्रफल {a}।", "સાચું! ઊંચાઈ {h} થી ક્ષેત્રફળ {a}."],
  /* miss */
  missPred: ["Not that one. Look for a right angle.", "वह नहीं। समकोण वाली रेखा ढूँढो।", "એ નહીં. કાટખૂણાવાળી રેખા શોધો."],
  missA: ["Not quite. Try ½ × base × height.", "ठीक नहीं। ½ × आधार × ऊँचाई आज़माओ।", "બરાબર નથી. ½ × પાયો × ઊંચાઈ અજમાવો."],
  missFull: ["That is the whole rectangle. Halve it!", "यह पूरा आयत है। इसका आधा लो!", "આ આખું લંબચોરસ છે. તેનું અડધું લો!"],
  missSlant: ["The slanting side is not the height.", "तिरछी भुजा ऊँचाई नहीं होती।", "ત્રાંસી બાજુ ઊંચાઈ નથી હોતી."],
  missN5: ["Area stays {a}. Find the height.", "क्षेत्रफल {a} ही रहता है। ऊँचाई निकालो।", "ક્ષેત્રફળ {a} જ રહે છે. ઊંચાઈ શોધો."],
  missOutP: ["Think: where does the foot land?", "सोचो: ऊँचाई का सिरा कहाँ गिरेगा?", "વિચારો: ઊંચાઈનો છેડો ક્યાં પડશે?"],
  missH6: ["Not that. ½ × {b} × height = {a}.", "वह नहीं। ½ × {b} × ऊँचाई = {a}।", "એ નહીં. ½ × {b} × ઊંચાઈ = {a}."],
  missDragH: ["Height is {h}. Keep it at {n}.", "ऊँचाई {h} है। इसे {n} रखो।", "ઊંચાઈ {h} છે. તેને {n} રાખો."],
  missBuild: ["Area is {a}. Need {n}.", "क्षेत्रफल {a} है। {n} चाहिए।", "ક્ષેત્રફળ {a} છે. {n} જોઈએ."],
  /* answer shown */
  ansPred: ["The height is line {x}.", "ऊँचाई रेखा {x} है।", "ઊંચાઈ રેખા {x} છે."],
  ansNum: ["The answer is {x}.", "उत्तर {x} है।", "જવાબ {x} છે."],
  ansOut: ["It falls outside the base.", "यह आधार के बाहर गिरती है।", "તે પાયાની બહાર પડે છે."],
  ansBase: ["Here is the height on that base.", "इस आधार पर ऊँचाई यह रही।", "આ પાયા પર ઊંચાઈ આ રહી."],
  ansDrag: ["Here: height {h}, outside the base.", "यह रहा: ऊँचाई {h}, आधार के बाहर।", "આ રહ્યું: ઊંચાઈ {h}, પાયાની બહાર."],
  ansBuild: ["Height {h} gives area {a}.", "ऊँचाई {h} से क्षेत्रफल {a} मिलता है।", "ઊંચાઈ {h} થી ક્ષેત્રફળ {a} મળે છે."],
  /* hints: orienting, strategic, specific */
  hO1: ["Find the base. Which corner is opposite?", "आधार ढूँढो। सामने का कोना कौन-सा है?", "પાયો શોધો. સામેનો ખૂણો કયો?"],
  hO2: ["The height meets the base at a right angle.", "ऊँचाई आधार से समकोण पर मिलती है।", "ઊંચાઈ પાયાને કાટખૂણે મળે છે."],
  hP3: ["Look for the line square to the base.", "आधार पर सीधी खड़ी रेखा देखो।", "પાયા પર સીધી ઊભેલી રેખા જુઓ."],
  hW1: ["Where does the foot of the height land?", "ऊँचाई का निचला सिरा कहाँ गिरेगा?", "ઊંચાઈનો નીચેનો છેડો ક્યાં પડશે?"],
  hW2: ["The corner moves past the end of the base.", "कोना आधार के सिरे से आगे चला जाता है।", "ખૂણો પાયાના છેડાથી આગળ જાય છે."],
  hW3: ["Extend the base line to meet the height.", "ऊँचाई से मिलने तक आधार-रेखा बढ़ाओ।", "ઊંચાઈને મળે ત્યાં સુધી પાયાની રેખા લંબાવો."],
  hN1: ["Area = ½ × base × height.", "क्षेत्रफल = ½ × आधार × ऊँचाई।", "ક્ષેત્રફળ = ½ × પાયો × ઊંચાઈ."],
  hN2: ["Double the area, then divide by the base.", "क्षेत्रफल का दुगुना लो, फिर आधार से भाग दो।", "ક્ષેત્રફળનું બમણું લો, પછી પાયાથી ભાગો."],
  hN3: ["2 × {a} ÷ {b} = ?", "2 × {a} ÷ {b} = ?", "2 × {a} ÷ {b} = ?"],
  hB1: ["Which side is the base? Tap it.", "कौन-सी भुजा आधार है? उसे दबाओ।", "કઈ બાજુ પાયો છે? તેને ટેપ કરો."],
  hB3: ["Tap the side that is {b} long.", "{b} लंबी भुजा को दबाओ।", "{b} લાંબી બાજુને ટેપ કરો."],
  hD1: ["Drag the top corner sideways.", "ऊपर का कोना बगल में खींचो।", "ઉપરનો ખૂણો બાજુ પર ખેંચો."],
  hD2: ["Past the base end, extend the base line.", "आधार के सिरे के आगे आधार-रेखा बढ़ाओ।", "પાયાના છેડાથી આગળ પાયાની રેખા લંબાવો."],
  hD3: ["Keep the corner {h} squares high.", "कोने को {h} खाने ऊँचा रखो।", "ખૂણાને {h} ખાનાં ઊંચો રાખો."],
  hU1: ["Which height gives area {a} on base {b}?", "आधार {b} पर क्षेत्रफल {a} के लिए कितनी ऊँचाई?", "પાયા {b} પર ક્ષેત્રફળ {a} માટે કેટલી ઊંચાઈ?"],
  hU2: ["½ × {b} × height = {a}.", "½ × {b} × ऊँचाई = {a}।", "½ × {b} × ઊંચાઈ = {a}."],
  hU3: ["Drag the corner to height {h}.", "कोने को ऊँचाई {h} तक खींचो।", "ખૂણાને ઊંચાઈ {h} સુધી ખેંચો."],
  hA2: ["Use the height, never a slanting side.", "ऊँचाई लो, तिरछी भुजा कभी नहीं।", "ઊંચાઈ લો, ત્રાંસી બાજુ ક્યારેય નહીં."],
  hA3: ["Take ½ × {b} × {h}.", "लो ½ × {b} × {h}।", "લો ½ × {b} × {h}."],
  hS1: ["Which one meets the base at a right angle?", "कौन आधार से समकोण पर मिलता है?", "કયું પાયાને કાટખૂણે મળે છે?"],
  hR1: ["Every base gives the same area.", "हर आधार से क्षेत्रफल वही मिलता है।", "દરેક પાયાથી ક્ષેત્રફળ સરખું મળે છે."],
  hR2: ["Base × height stays {p}.", "आधार × ऊँचाई हमेशा {p} रहता है।", "પાયો × ઊંચાઈ હંમેશાં {p} રહે છે."],
  hR3: ["{p} ÷ {b} = ?", "{p} ÷ {b} = ?", "{p} ÷ {b} = ?"],
  /* the working (hint card) */
  wBH: ["Base {b} and height {h}.", "आधार {b} और ऊँचाई {h}।", "પાયો {b} અને ઊંચાઈ {h}."],
  wCalc: ["½ × {b} × {h} = {a} square units.", "½ × {b} × {h} = {a} वर्ग इकाई।", "½ × {b} × {h} = {a} ચોરસ એકમ."],
  wSim: ["A similar card follows.", "अब एक मिलता-जुलता प्रश्न आएगा।", "હવે એવું જ બીજું કાર્ડ આવશે."],
  wRight: ["The height is the right-angle distance.", "ऊँचाई समकोण वाली दूरी है।", "ઊંચાઈ કાટખૂણે માપેલું અંતર છે."],
  wNotSlant: ["The slanting side {s} is not the height.", "तिरछी भुजा {s} ऊँचाई नहीं है।", "ત્રાંસી બાજુ {s} ઊંચાઈ નથી."],
  wTwo: ["The same as ½ × {l1} × {l2} = {a}.", "यह ½ × {l1} × {l2} = {a} के बराबर है।", "આ ½ × {l1} × {l2} = {a} જેટલું જ છે."],
  wExt: ["The foot is outside: extend the base line.", "सिरा बाहर है: आधार-रेखा बढ़ाओ।", "છેડો બહાર છે: પાયાની રેખા લંબાવો."],
  wStill: ["The formula still works.", "सूत्र फिर भी सही है।", "સૂત્ર હજી પણ સાચું છે."],
  wBoth: ["Both bases give area {a}.", "दोनों आधारों से क्षेत्रफल {a} आता है।", "બંને પાયાથી ક્ષેત્રફળ {a} આવે છે."],
  wProd: ["Base × height stays {p}.", "आधार × ऊँचाई हमेशा {p} रहता है।", "પાયો × ઊંચાઈ હંમેશાં {p} રહે છે."],
  wBuild: ["½ × {b} × {h} = {a}, so the height is {h}.", "½ × {b} × {h} = {a}, इसलिए ऊँचाई {h} है।", "½ × {b} × {h} = {a}, એટલે ઊંચાઈ {h} છે."],
  wAny: ["Any corner at height {h} works.", "ऊँचाई {h} पर कोई भी कोना चलेगा।", "ઊંચાઈ {h} પરનો કોઈ પણ ખૂણો ચાલશે."]
});

/* ---------------------------------------------------------------- geometry (world units, y UP; side i runs from corner i to corner i+1, its opposite corner is i+2) */
var LET = ["p", "q", "r"], GEO = null;
function tSd(P, i) { return [P[i], P[(i + 1) % 3]]; }
function tAp(P, i) { return P[(i + 2) % 3]; }
function tL(P, i) { var s = tSd(P, i); return dist(s[0], s[1]); }
function tAr(P) { return Math.abs((P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) - (P[1][1] - P[0][1]) * (P[2][0] - P[0][0])) / 2; }
function tH(P, i) { return 2 * tAr(P) / tL(P, i); }                                  /* the perpendicular distance from the opposite corner to the base line */
function tF(P, i) { var s = tSd(P, i); return footOf(tAp(P, i), s[0], s[1]); }        /* the foot of that perpendicular, on the (extended) base line */
function tOut(P, i) { var s = tSd(P, i), t = dotP(subP(tF(P, i), s[0]), unitP(subP(s[1], s[0]))); return t < -0.01 || t > tL(P, i) + 0.01; }
function tCl(P) { return P.map(function (p) { return [p[0], p[1]]; }); }
function n1(v) { return fmt(v, 1); }
function ord(items, o) { return o.map(function (i) { return items[i]; }); }
function segD(p, a, b) { var u = subP(b, a), t = clampN(dotP(subP(p, a), u) / (dotP(u, u) || 1), 0, 1); return dist(p, addP(a, mulP(u, t))); }
function gScr(p) { return [GEO.ox + p[0] * GEO.k, GEO.oy - p[1] * GEO.k]; }
function gWld(x, y) { return [(x - GEO.ox) / GEO.k, (GEO.oy - y) / GEO.k]; }

/* ---------------------------------------------------------------- the six cards. Inputs are the NCERT numbers; every corner is derived from them */
var C1 = { b: 8, h: 5 }, C2 = { b: 5, s: 6, h: 4 }, C3 = { l1: 6, l2: 8 }, C4 = { b: 6, h: 4 }, C5 = { b1: 10, h1: 6, b2: 12 }, C6 = { b: 8, a: 24 };
C3.c = Math.hypot(C3.l1, C3.l2);
function third(P, i) { var m = Math.min(tL(P, (i + 1) % 3), tL(P, (i + 2) % 3)); return tL(P, i) * m / 2; }   /* half the base times a SHORT side: the leg-for-height slip */
var RR = [
  { tri: [[0, 0], [C1.b, 0], [2, C1.h]], base: 0, pre: null, lens: [0], steps: ["pickP", "base", "pickA"], win: [-1.5, 9.5, -1.8, 6.0], tk: "tTapRect", needRect: true, rectIn: "pickA",
    pp: "cand", cand: ["s", "h", "m"], pl: "area", ordA: [2, 0, 1], alt: function (P, i) { return tL(P, i) + tH(P, i); }, altTag: "", rb: "rBase1", wk: ["wBH", "wCalc", "wSim"] },
  { tri: [[0, 0], [C2.b, 0], [Math.sqrt(C2.s * C2.s - C2.h * C2.h), C2.h]], base: 0, pre: null, lens: [0, 2], slantSide: 2, steps: ["pickP", "base", "pickN"], win: [-1.5, 7.0, -1.8, 5.2], tk: "tTap", card: true,
    pp: "cand", cand: ["m", "s", "h"], pl: "num2", ordA: [1, 0, 2], rb: "rBase", wk: ["wRight", "wCalc", "wNotSlant"] },
  { tri: [[0, 0], [C3.c, 0], [C3.l1 * C3.l1 / C3.c, C3.l1 * C3.l2 / C3.c]], base: 0, pre: null, lens: [0, 1, 2], steps: ["pickP", "base", "pickA"], win: [-1.5, 11.5, -1.8, 5.9], tk: "tTapTo",
    pp: "cand", cand: ["h", "m", "s"], pl: "area", ordA: [0, 2, 1], alt: third, altTag: "leg", rb: "rBase", wk: ["wBH", "wCalc", "wTwo"] },
  { tri: [[0, 0], [C4.b, 0], [2, C4.h]], sol: [[0, 0], [C4.b, 0], [-2, C4.h]], base: 0, pre: 0, lens: [0], steps: ["pickP", "drag", "pickA"], win: [-4.5, 11, -1.8, 5.8], dx: [-4, 10], dy: [1, 5],
    pp: "where", ordP: [1, 2, 0], pl: "area", ordA: [2, 0, 1], alt: function (P, i) { return tAr(P) / 2; }, altTag: "", wk: ["wExt", "wCalc", "wStill"] },
  { tri: [[0, 0], [C5.b1, 0], [Math.sqrt(C5.b2 * C5.b2 - C5.h1 * C5.h1), C5.h1]], base: 2, pre: 0, lens: [0, 2], hideH: true, card: true, noRect: true, steps: ["pickP", "base", "pickN"], win: [-1.5, 12.5, -1.8, 7.0], tk: "tTapTo",
    pp: "cand", cand: ["m", "h", "s"], pl: "hnew", ordA: [1, 0, 2], rb: "rBaseQ", wk: ["wBoth", "wCalc", "wProd"] },
  { tri: [[0, 0], [C6.b, 0], [2, 3]], sol: [[0, 0], [C6.b, 0], [C6.b / 2, 2 * C6.a / C6.b]], base: 0, pre: 0, lens: [0], steps: ["pickP", "build"], win: [-3, 11, -1.8, 6.8], dx: [-2, 10], dy: [1, 6],
    pp: "numH", ordP: [2, 0, 1], wk: ["wBuild", "wAny"] }
];
RR.forEach(function (r) { if (!r.sol) r.sol = r.tri; });
function numsOf(r) { var P = r.sol, i = r.base; return { P: P, i: i, b: tL(P, i), h: tH(P, i), a: tAr(P) }; }
function slotsOf(r) {   /* every number the words use, derived from the answer triangle */
  var N = numsOf(r), P = N.P, i = N.i, o1 = tL(P, (i + 1) % 3), o2 = tL(P, (i + 2) % 3), pre = r.pre == null ? 0 : r.pre;
  return { b: n1(N.b), h: n1(N.h), a: n1(N.a), r: n1(N.b * N.h), p: n1(2 * N.a), s: r.slantSide != null ? n1(tL(P, r.slantSide)) : "", l1: n1(Math.min(o1, o2)), l2: n1(Math.max(o1, o2)),
    n: n1(N.h), b1: n1(tL(P, pre)), h1: n1(tH(P, pre)) };
}

function pickSpec(r, id) {
  var N = numsOf(r), P = N.P, i = N.i, sl = slotsOf(r), it, sp, ok;
  if (id === "pickP") {
    if (r.pp === "cand") { it = r.cand.map(function (role, k) { return { t: tr("oLine", { x: LET[k] }), ok: role === "h" }; }); return { task: tr("tLine", sl), items: it, rk: "rPred", mk: "missPred", ak: "ansPred", ask: { x: LET[r.cand.indexOf("h")] }, sl: sl }; }
    if (r.pp === "where") { it = ord([{ t: tr("oIn") }, { t: tr("oEnd") }, { t: tr("oOut"), ok: true }], r.ordP); return { task: tr("tWhere"), items: it, rk: "rOutP", mk: "missOutP", ak: "ansOut", ask: {}, sl: sl }; }
    it = ord([{ t: n1(2 * N.a / N.b), ok: true }, { t: n1(N.a / N.b) }, { t: n1(N.a) }], r.ordP);
    return { task: tr("tHighQ", sl), items: it, rk: "rH6", mk: "missH6", ak: "ansNum", ask: { x: n1(2 * N.a / N.b) }, sl: sl };
  }
  if (r.pl === "area") {
    it = ord([{ t: n1(N.a), ok: true }, { t: n1(N.b * N.h), tag: "full" }, { t: n1(r.alt(P, i)), tag: r.altTag }], r.ordA);
    return { task: tr("tArea", sl), items: it, rk: "rA", mk: "missA", ak: "ansNum", ask: { x: n1(N.a) }, sl: sl, tagMsg: { full: "missFull" } };
  }
  if (r.pl === "num2") {
    it = ord([{ t: tr("oHeight", sl), ok: true }, { t: tr("oSlant", sl), tag: "slant" }, { t: tr("oEither") }], r.ordA);
    return { task: tr("tNum", sl), items: it, rk: "rN2", mk: "missSlant", ak: "ansNum", ask: { x: tr("oHeight", sl) }, sl: sl, tagMsg: {} };
  }
  it = ord([{ t: n1(N.h), ok: true }, { t: n1(tH(P, r.pre)) }, { t: n1(N.a / N.b) }], r.ordA);
  return { task: tr("tFindH", sl), items: it, rk: "rN5", mk: "missN5", ak: "ansNum", ask: { x: n1(N.h) }, sl: sl, tagMsg: {} };
}

/* ---------------------------------------------------------------- feedback while acting */
function pickBase(i) {
  var w = S.w, r = roundOf(); if (w.base === i) return; w.base = i; sfx.pop();
  var P = w.P, sl = { b: n1(tL(P, i)), h: n1(tH(P, i)), a: n1(tAr(P)), t: n1(tL(P, r.base)) };
  if (i === r.base) say(r.hideH ? tr("mSeeQ", sl) : tr("mSee", sl), "good"); else say(tr("mOther", sl), "info");
}
function tapSide(x, y) {
  var w = S.w, Ps = w.P.map(gScr), best = -1, bd = 1e9, i;
  for (i = 0; i < 3; i++) { var d = segD([x, y], Ps[i], Ps[(i + 1) % 3]); if (d < bd) { bd = d; best = i; } }
  if (bd > 90) { softMiss(tr("mTapFar")); return; }
  pickBase(best);
}
function setApex(x, y) {
  var w = S.w, r = roundOf(), q = gWld(x, y), nx = clampN(Math.round(q[0]), r.dx[0], r.dx[1]), ny = clampN(Math.round(q[1]), r.dy[0], r.dy[1]), P = w.P;
  if (P[2][0] === nx && P[2][1] === ny) return;
  P[2] = [nx, ny]; w.moved = true; sfx.tick();
  if (stepId() === "drag") {
    var o = tOut(P, 0);
    if (o && !w.said) { w.said = true; sfx.pop(); say(tr("mOut"), "good"); } else if (!o) w.said = false;
  } else {
    var hit = Math.abs(tAr(P) - numsOf(r).a) < 0.01;
    if (hit && !w.said) { w.said = true; sfx.pop(); say(tr("mAreaHit", { a: n1(tAr(P)) }), "good"); } else if (!hit) w.said = false;
  }
}

/* ---------------------------------------------------------------- drawing */
function setGeo(r, sx, sy, sw, sh, top, pad) {
  var wn = r.win, ww = wn[1] - wn[0], wh = wn[3] - wn[2], gx = sx + 10, gy = sy + top, gw = sw - 20 - pad, gh = sh - top - 10, k = Math.min(gw / ww, gh / wh);
  GEO = { k: k, ox: gx + gw / 2 - (wn[0] + wn[1]) / 2 * k, oy: gy + gh / 2 + (wn[2] + wn[3]) / 2 * k, sx: sx, sy: sy, sw: sw, sh: sh };
}
function drawGrid(g) {
  var G = GEO, k = G.k, x0 = Math.ceil(gWld(G.sx + 12, 0)[0]), x1 = Math.floor(gWld(G.sx + G.sw - 12, 0)[0]), y0 = Math.ceil(gWld(0, G.sy + G.sh - 12)[1]), y1 = Math.floor(gWld(0, G.sy + 12)[1]), d = "", e = "", i, j;
  for (i = x0; i <= x1; i++) e += "M" + (G.ox + i * k).toFixed(1) + " " + (G.sy + 10) + "V" + (G.sy + G.sh - 10);
  for (j = y0; j <= y1; j++) e += "M" + (G.sx + 10) + " " + (G.oy - j * k).toFixed(1) + "H" + (G.sx + G.sw - 10);
  for (i = x0; i <= x1; i++) for (j = y0; j <= y1; j++) d += "M" + (G.ox + i * k).toFixed(1) + " " + (G.oy - j * k).toFixed(1) + "h0.01";
  el("path", { d: e, stroke: "#E9E3D2", "stroke-width": 2, fill: "none", "pointer-events": "none" }, g);
  el("path", { d: d, stroke: "#B3AB93", "stroke-width": 6, "stroke-linecap": "round", fill: "none", "pointer-events": "none" }, g);
}
function cchip(g, x, y, text, o) {   /* a chip kept inside the sheet */
  o = o || {}; var cw = Math.max(o.minw || 0, measure(text, T[o.size || "micro"]) + 34), G = GEO;
  return chip(g, clampN(x, G.sx + cw / 2 + 8, G.sx + G.sw - cw / 2 - 8), clampN(y, G.sy + 32, G.sy + G.sh - 32), text, o);
}
function rowsOf(r, w, id) {   /* the readout texts for the base on show */
  var bi = id === "pickP" ? r.base : w.base, P = w.P, o = { bi: bi };
  o.hid = !!(r.hideH && bi === r.base && !S.closed);
  if (bi < 0) { o.base = tr("lBase") + " –"; o.hgt = tr("lHeight") + " –"; o.expr = "½ × – × –"; o.area = "= – " + tr("sq"); return o; }
  var b = tL(P, bi), h = tH(P, bi), a = tAr(P);
  o.base = tr("lBase") + " " + n1(b); o.hgt = tr("lHeight") + " " + (o.hid ? "?" : n1(h)); o.expr = "½ × " + n1(b) + " × " + (o.hid ? "?" : n1(h)); o.area = "= " + n1(a) + " " + tr("sq");
  o.a = a;
  if (r.card && r.pre != null) {
    var p = r.pre, b0 = tL(P, p), h0 = tH(P, p);
    o.c1 = "½ × " + n1(b0) + " × " + n1(h0) + " = " + n1(a); o.c2 = "½ × " + n1(b) + " × " + (o.hid ? "?" : n1(h)) + " = " + n1(a);
    o.h1 = tr("lBase") + " " + n1(b0); o.h2 = tr("lBase") + " " + n1(b);
  }
  return o;
}
function cardRow(g, x, y, w, head, expr, col, fill) {
  el("rect", { x: x, y: y, width: w, height: 100, rx: 24, fill: fill || "#fff", stroke: col, "stroke-width": 4 }, g);
  txt(g, head, x + 18, y + 36, { size: "micro", weight: REG, fill: C.inkSoft, maxw: w - 36 });
  txt(g, expr, x + 18, y + 80, { size: "label", fill: C.ink, maxw: w - 36, sizes: ["label", "micro"] });
}
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { P: tCl(r.tri), base: r.pre == null ? -1 : r.pre, rect: false, drag: false, moved: false, said: false, cmp: false }; },
  task: function (r, id) {
    if (isPick(id)) return pickSpec(r, id).task;
    var sl = slotsOf(r);
    if (id === "base") return tr(r.tk, sl);
    return id === "drag" ? tr("tDrag", sl) : tr("tBuild", sl);
  },
  say: function (r, id) { return id === "pickP" && r.pp === "cand" ? tr("sayPred") : isPick(id) ? tr("sayPick") : id === "base" ? tr("sayTap") : id === "drag" ? tr("sayDrag") : tr("sayBuild"); },
  ready: function (r, id, w) {
    if (id === "base") return w.base === r.base && (!r.needRect || w.rect);
    if (id === "drag") return tOut(w.P, 0);
    if (id === "build") return w.moved;
    return true;
  },
  judge: function (r, id, w) {
    var N = numsOf(r);
    if (id === "drag") return Math.abs(tH(w.P, 0) - N.h) < 0.02 ? null : { kind: "h", h: tH(w.P, 0) };
    if (id === "build") return Math.abs(tAr(w.P) - N.a) < 0.01 ? null : { kind: "a", a: tAr(w.P) };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "base") { w.base = r.base; if (r.needRect) w.rect = true; }
    if (id === "drag" || id === "build") w.P = tCl(r.sol);
  },
  pick: function (r, id) { var sp = pickSpec(r, id), ans = ""; sp.items.forEach(function (o) { if (o.ok) ans = o.t; }); return { opts: sp.items.map(function (o) { return o.t; }), ans: ans }; },
  truth: function (r) { var N = numsOf(r), sp; if (!isPick(r.steps[r.steps.length - 1])) return n1(N.a); sp = ENG.pick(r, r.steps[r.steps.length - 1]); return sp.ans; },
  msg: function (r, id, kind, j) {
    var w = S.w, sl = slotsOf(r);
    if (isPick(id)) {
      var sp = pickSpec(r, id);
      if (kind === "right") return tr(sp.rk, sp.sl);
      if (kind === "ans") return tr(sp.ak, sp.ask);
      var cho = S.chosen != null && sp.items[S.chosen] ? sp.items[S.chosen] : null, tag = cho && cho.tag ? cho.tag : "";
      if (tag === "slant") w.cmp = true;
      return tr(tag && sp.tagMsg && sp.tagMsg[tag] ? sp.tagMsg[tag] : sp.mk, sp.sl);
    }
    if (id === "base") return kind === "right" ? (r.rb === "rBase1" ? tr("rBase1", sl) : r.hideH ? tr("rBaseQ", sl) : tr("rBase", sl)) : tr("ansBase");
    if (id === "drag") return kind === "right" ? tr("rDrag", { h: sl.h, a: n1(tAr(w.P)) }) : kind === "ans" ? tr("ansDrag", sl) : tr("missDragH", { h: n1(j ? j.h : 0), n: sl.h });
    return kind === "right" ? tr("rBuild", sl) : kind === "ans" ? tr("ansBuild", sl) : tr("missBuild", { a: n1(j ? j.a : 0), n: sl.a });
  },
  hints: function (r, id) {
    var sl = slotsOf(r);
    if (id === "pickP") return r.pp === "cand" ? [tr("hO1"), tr("hO2"), tr("hP3")] : r.pp === "where" ? [tr("hW1"), tr("hW2"), tr("hW3")] : [tr("hN1"), tr("hN2"), tr("hN3", sl)];
    if (id === "base") return [tr("hB1"), tr("hO2"), tr("hB3", sl)];
    if (id === "drag") return [tr("hD1"), tr("hD2"), tr("hD3", sl)];
    if (id === "build") return [tr("hU1", sl), tr("hU2", sl), tr("hU3", sl)];
    if (r.pl === "num2") return [tr("hS1"), tr("hA2"), tr("hA3", sl)];
    if (r.pl === "hnew") return [tr("hR1"), tr("hR2", sl), tr("hR3", { p: sl.p, b: n1(tL(r.sol, r.base)) })];
    return [tr("hN1"), tr("hA2"), tr("hA3", sl)];
  },
  working: function (r) { var sl = slotsOf(r); return r.wk.map(function (k) { return tr(k, sl); }); },
  snap: function (r, w, id) {
    var bi = w.base, hide = isPick(id) && id !== "pickP" && !S.closed, P = w.P, o = { cardIndex: S.i, baseChoice: bi, showRectangle: w.rect, cornerA: P[2].slice(), cornerB: P[0].slice(), cornerC: P[1].slice() };
    if (bi >= 0 && !hide) { o.baseLength = +n1(tL(P, bi)); o.height = (r.hideH && bi === r.base && !S.closed) ? null : +n1(tH(P, bi)); o.area = +n1(tAr(P)); o.footOutside = tOut(P, bi); }
    return o;
  },
  solve: function (r, id, w) {
    if (id === "base") { w.base = r.base; if (r.needRect) w.rect = true; }
    if (id === "drag" || id === "build") { w.P = tCl(r.sol); w.moved = true; }
  },
  wrong: function (r, id, w) {
    if (id === "base") { w.base = r.base; if (r.needRect) w.rect = false; else w.base = (r.base + 1) % 3; }
    if (id === "drag") { w.P[2] = [-2, 3]; w.moved = true; }
    if (id === "build") { w.P[2] = [2, 4]; w.moved = true; }
  },
  introArt: function (g, x, y, w, h) {
    var a = [x + w * 0.2, y + h * 0.78], b = [x + w * 0.8, y + h * 0.78], c = [x + w * 0.4, y + h * 0.22], f = [c[0], a[1]];
    el("path", { d: pathOf([a, b, c]), fill: C.accentPale, stroke: "#2B2F3A", "stroke-width": 6, "stroke-linejoin": "round" }, g); gline(g, c, f, C.good, 6, "14 10"); rightAngleMark(g, f, a, c, 22, C.good);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId();
    if (id === "drag" || id === "build") {
      if (kind === "down" && name === "apex") { w.drag = true; setApex(x, y); }
      else if (kind === "move" && w.drag) setApex(x, y);
      else if (kind === "up" || kind === "cancel") { if (w.drag && kind === "up") setApex(x, y); w.drag = false; }
    } else if (id === "base" && kind === "up" && !moved && name === "") tapSide(x, y);
  },
  geo: function () {
    var w = S.w, Ps = w.P.map(gScr), i, mids = [];
    for (i = 0; i < 3; i++) mids.push(midP(Ps[i], Ps[(i + 1) % 3]));
    return { corners: Ps, apex: Ps[2], mids: mids, k: GEO.k, inv: function (x, y) { return gWld(x, y); } };
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), PW = 360, CW = 330, P = w.P, i;
    var sx = 44, sy = 44, px = bw - 40 - PW, sw = pk ? bw - 40 - sx : px - 30 - sx, sh = bh - sy - 40;
    setGeo(r, sx, sy, sw, sh, pk ? 80 : 0, pk && r.card ? CW + 18 : 0);
    paperSheet(g, sx, sy, sw, sh); drawGrid(g);
    var bi = id === "pickP" ? r.base : w.base, shown = bi >= 0 && id !== "pickP", R_ = rowsOf(r, w, id), Ps = P.map(gScr), placed = [];
    var s0 = bi >= 0 ? tSd(P, bi) : null, apW = bi >= 0 ? tAp(P, bi) : null, fW = bi >= 0 ? tF(P, bi) : null, hh = bi >= 0 ? tH(P, bi) : 0, outside = bi >= 0 && tOut(P, bi);
    /* the enclosing rectangle: same base, same height */
    if (shown && !r.noRect && (w.rect || r.rectIn === id) && hh > 1e-6) {
      var nv = unitP(subP(apW, fW)), q = [s0[0], s0[1], addP(s0[1], mulP(nv, hh)), addP(s0[0], mulP(nv, hh))].map(gScr);
      el("path", { d: pathOf(q), fill: C.warmPale, "fill-opacity": 0.8, stroke: C.warm, "stroke-width": 5, "stroke-dasharray": "14 9", "stroke-linejoin": "round" }, g);
      var far = dist(fW, s0[0]) > dist(fW, s0[1]) ? 3 : 2, cc = lerpP(q[far], lerpP(q[0], q[2], 0.5), 0.42);
      cchip(g, cc[0], cc[1], n1(tL(P, bi)) + " × " + n1(hh) + " = " + n1(tL(P, bi) * hh), { size: "micro", fill: C.warmPale, stroke: C.warm, ink: C.ink });
    }
    el("path", { d: pathOf(Ps), fill: C.accentPale, "fill-opacity": 0.75, stroke: "none" }, g);
    for (i = 0; i < 3; i++) if (i !== bi) gline(g, Ps[i], Ps[(i + 1) % 3], "#2B2F3A", 6);
    if (bi >= 0) gline(g, Ps[bi], Ps[(bi + 1) % 3], C.accent, 12);
    /* the height: dotted extension of the base line when the foot is outside, the dashed perpendicular and its square */
    if (shown) {
      var Fs = gScr(fW), As = gScr(apW), u = unitP(subP(Ps[(bi + 1) % 3], Ps[bi]));
      if (outside) {
        var near = dist(Fs, Ps[bi]) < dist(Fs, Ps[(bi + 1) % 3]) ? Ps[bi] : Ps[(bi + 1) % 3], dirn = unitP(subP(Fs, near));
        gline(g, near, addP(Fs, mulP(dirn, 24)), C.accent, 6, "2 13");
      }
      gline(g, As, Fs, C.good, 7, "16 11");
      var sg = dotP(subP(midP(Ps[bi], Ps[(bi + 1) % 3]), Fs), u) >= 0 ? 1 : -1;
      rightAngleMark(g, Fs, addP(Fs, mulP(u, sg * 30)), As, 26, C.goodDark);
    }
    /* candidate lines to predict from */
    if (id === "pickP" && r.pp === "cand") {
      var cf = tF(P, bi), cm = midP(s0[0], s0[1]), ce = dist(cf, s0[0]) > dist(cf, s0[1]) ? s0[0] : s0[1], cp = { h: cf, m: cm, s: ce }, cols = [C.purple, C.coral, C.warm], A0 = gScr(apW), dn = unitP(subP(gScr(cf), A0));
      r.cand.forEach(function (role, k) { gline(g, A0, gScr(cp[role]), cols[k], 7); });
      r.cand.forEach(function (role, k) {
        var c = addP(gScr(cp[role]), mulP(dn, 58));
        el("circle", { cx: c[0], cy: c[1], r: 25, fill: "#fff", stroke: cols[k], "stroke-width": 5 }, g); txt(g, LET[k], c[0], c[1] + 11, { anchor: "middle", fill: cols[k] });
      });
    }
    if (id === "pickP" && r.pp === "where") {   /* an arrow: the top corner is about to move right */
      var a0 = Ps[2], a1 = [a0[0] + 230, a0[1]];
      gline(g, [a0[0] + 40, a0[1]], a1, C.purple, 6, "2 13"); el("path", { d: pathOf([[a1[0] + 26, a1[1]], [a1[0], a1[1] - 17], [a1[0], a1[1] + 17]]), fill: C.purple }, g);
    }
    /* length chips on the labelled sides */
    r.lens.forEach(function (k) {
      var m = midP(Ps[k], Ps[(k + 1) % 3]), isB = k === bi;
      cchip(g, m[0], m[1], n1(tL(P, k)), isB ? { size: "micro", fill: C.accentPale, stroke: C.accent, ink: C.accentDark } : { size: "micro" }); placed.push(m);
    });
    if (shown) {   /* the height chip, next to its line, on the side with more clearance from the triangle's sides and the other chips */
      var fh = midP(gScr(fW), gScr(apW)), uu = unitP(subP(Ps[(bi + 1) % 3], Ps[bi])), c1 = addP(fh, mulP(uu, 58)), c2 = addP(fh, mulP(uu, -58));
      function room(c) { return Math.min.apply(null, placed.map(function (m) { return dist(c, m); }).concat([0, 1, 2].map(function (k) { return segD(c, Ps[k], Ps[(k + 1) % 3]) + 60; }), [999])); }
      var cc2 = room(c1) >= room(c2) ? c1 : c2;
      cchip(g, cc2[0], cc2[1], R_.hid ? "?" : n1(hh), { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark, minw: 70 });
    }
    for (i = 0; i < 3; i++) pointDot(g, Ps[i], "", { r: 12, fill: "#2B2F3A" });
    /* the side panel (action steps) or the strip and card (pick steps) */
    if (!pk) {
      var rowH = 56, y = 44, last = id === "build" && bi >= 0 && Math.abs(tAr(P) - numsOf(r).a) < 0.01, rowsT = [R_.base, R_.hgt];
      if (r.card && r.pre != null && bi === r.base) rowsT = rowsT.concat([R_.c1, R_.c2]); else rowsT = rowsT.concat([R_.expr, R_.area]);
      rowsT.forEach(function (t, k) {
        var hot = k === 3 && (last || (id === "drag" && bi >= 0 && outside && Math.abs(tH(P, 0) - numsOf(r).h) < 0.02));
        pill2(g, px, y + k * (rowH + 12), PW, rowH, t, { size: "label", fill: k === 3 ? C.goodPale : "#fff", stroke: k === 3 ? C.good : C.hair, ink: k === 3 ? C.goodDark : C.ink });
        if (hot) el("rect", { x: px - 5, y: y + k * (rowH + 12) - 5, width: PW + 10, height: rowH + 10, rx: rowH / 2 + 5, fill: "none", stroke: C.good, "stroke-width": 4 }, g);
      });
      if (!r.noRect) {
        bbtn(g, "rect", "rectangle", px, 44 + 4 * (rowH + 12) + 6, PW, 104, w.rect ? tr("hideRect") : tr("showRect"), function () {
          w.rect = !w.rect; sfx.tick();
          if (w.rect && w.base >= 0) say(tr("mRect", { b: n1(tL(P, w.base)), h: n1(tH(P, w.base)), r: n1(tL(P, w.base) * tH(P, w.base)) }), "info");
        }, { kind: w.rect ? "selected" : "ghost", size: "prompt", disabled: w.base < 0 });
      }
    } else {
      var cx0 = sx + 14, cy0 = sy + 12;
      var strip = bi >= 0 ? [R_.base] : [];
      if (shown) strip.push(R_.hgt);
      if (id === "pickP" && r.pp === "numH") strip.push(tr("goalArea", slotsOf(r)));
      strip.forEach(function (t) { var tw = Math.max(210, measure(t, T.label) + 40); pill2(g, cx0, cy0, tw, 56, t, { size: "label", fill: C.accentPale, stroke: C.accent, ink: C.accentDark }); cx0 += tw + 14; });
      if (r.card && (id !== "pickP")) {
        var kx = sx + sw - CW - 10, ky = sy + 92;
        if (r.pl === "hnew") { cardRow(g, kx, ky, CW, R_.h1, R_.c1, C.hair); cardRow(g, kx, ky + 114, CW, R_.h2, R_.c2, C.good, C.goodPale); }
        else if (w.cmp || S.closed) {
          var N = numsOf(r), sl = slotsOf(r), sA = tL(r.sol, r.slantSide) * N.b / 2;
          cardRow(g, kx, ky, CW, tr("oHeight", sl), "½ × " + sl.b + " × " + sl.h + " = " + n1(N.a), C.good, C.goodPale);
          cardRow(g, kx, ky + 114, CW, tr("oSlant", sl), "½ × " + sl.b + " × " + sl.s + " = " + n1(sA), C.coral, "#FDECE8");
        }
      }
    }
    /* the grab handle goes LAST so nothing drawn later can sit on top of it */
    if ((id === "drag" || id === "build") && !S.closed) {
      var hg = grp(g, { "data-drag": "apex" }); el("circle", { cx: Ps[2][0], cy: Ps[2][1], r: 46, fill: "transparent" }, hg);
      el("circle", { cx: Ps[2][0], cy: Ps[2][1], r: 28, fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "2 10", "stroke-linecap": "round" }, hg);
    }
  },
  pillKeys: { sayPred: 0, sayTap: 0, sayDrag: 0, sayBuild: 0, sayPick: 0, mTapFar: 0, mSee: { b: 10, h: 4.8, a: 24 }, mSeeQ: { b: 12 }, mOther: { a: 24, t: 10 }, mRect: { b: 10, h: 4.8, r: 48 }, mOut: 0, mAreaHit: { a: 24 },
    rPred: 0, rBase1: { a: 20, r: 40 }, rBase: { b: 10, h: 4.8, a: 24 }, rBaseQ: { b: 12 }, rA: { a: 24 }, rN2: 0, rN5: { h: 5 }, rOutP: 0, rDrag: { h: 4, a: 12 }, rBuild: { a: 24, b: 8 }, rH6: { h: 6, a: 24 },
    missPred: 0, missA: 0, missFull: 0, missSlant: 0, missN5: { a: 30 }, missOutP: 0, missH6: { b: 8, a: 24 }, missDragH: { h: 3, n: 4 }, missBuild: { a: 18, n: 24 },
    ansPred: { x: "q" }, ansNum: { x: 4.8 }, ansOut: 0, ansBase: 0, ansDrag: { h: 4 }, ansBuild: { h: 6, a: 24 },
    hO1: 0, hO2: 0, hP3: 0, hW1: 0, hW2: 0, hW3: 0, hN1: 0, hN2: 0, hN3: { a: 24, b: 8 }, hB1: 0, hB3: { b: 10 }, hD1: 0, hD2: 0, hD3: { h: 4 }, hU1: { a: 24, b: 8 }, hU2: { a: 24, b: 8 }, hU3: { h: 6 },
    hA2: 0, hA3: { b: 10, h: 4.8 }, hS1: 0, hR1: 0, hR2: { p: 60 }, hR3: { p: 60, b: 12 } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "triangle_height_finder" });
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
