// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch14_viral_newtools/class8_ch14_median_splitter.html ("Median Splitter: Equal Areas", M1.S8.T8.C30.2D1; the HTML's own id was class8_ch14_median_splitter).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S8.T8.C30.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Median Splitter: Equal Areas board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Median Splitter: Equal Areas"></svg>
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
/* Median Splitter: Equal Areas · M1.S8.T8.C30.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 14 Area.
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
var TOOL_ID = "M1.S8.T8.C30.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Median Splitter: Equal Areas
// KEY: median_splitter
// PICS: hero_median

/* NCERT Ganita Prakash Grade 8 ch 14 "Area": a line from a corner to the midpoint of the opposite side halves the area (equal bases, same height),
   and the same reasoning splits a rectangle into four equal-area triangles. Learning object: a triangle on a grid with a slidable point D on the base,
   two area bars that rise and fall, and a rectangle with both diagonals. Every area is recomputed from the geometry. */
Object.assign(STR, {
  title: ["Median Splitter: Equal Areas", "माध्यिका विभाजक: बराबर क्षेत्रफल", "મધ્યગા વિભાજક: સમાન ક્ષેત્રફળ"],
  blurb: ["Slide D. Split the triangle in two. Compare the areas.", "D को खिसकाओ। त्रिभुज को दो भागों में बाँटो। क्षेत्रफल की तुलना करो।", "D ને ખસેડો. ત્રિકોણને બે ભાગમાં વહેંચો. ક્ષેત્રફળ સરખાવો."],
  finishTitle: ["Equal areas from the midpoint", "मध्य बिंदु से बराबर क्षेत्रफल", "મધ્યબિંદુથી સમાન ક્ષેત્રફળ"],
  /* tasks */
  tPred: ["Predict: where must D sit for two equal areas?", "अनुमान लगाओ: बराबर क्षेत्रफल के लिए D कहाँ हो?", "અનુમાન કરો: સમાન ક્ષેત્રફળ માટે D ક્યાં હોય?"],
  tEq: ["BC is {b} and the height is {h}. Place D so the two parts have equal areas.", "BC {b} है और ऊँचाई {h} है। D ऐसे रखो कि दोनों भागों का क्षेत्रफल बराबर हो।", "BC {b} છે અને ઊંચાઈ {h} છે. D એવી રીતે મૂકો કે બંને ભાગનું ક્ષેત્રફળ સરખું થાય."],
  tBases: ["Both parts have the same height. What else is equal?", "दोनों भागों की ऊँचाई समान है। और क्या बराबर है?", "બંને ભાગની ઊંચાઈ સમાન છે. બીજું શું સરખું છે?"],
  tAt: ["Put D at {d} from B and read the two areas.", "D को B से {d} पर रखो और दोनों क्षेत्रफल पढ़ो।", "D ને B થી {d} પર મૂકો અને બંને ક્ષેત્રફળ વાંચો."],
  tRight: ["What is the area of the right part?", "दाएँ भाग का क्षेत्रफल क्या है?", "જમણા ભાગનું ક્ષેત્રફળ કેટલું છે?"],
  tQuarter: ["Place D so that the left part is a quarter of the triangle.", "D ऐसे रखो कि बायाँ भाग त्रिभुज का एक-चौथाई हो।", "D એવી રીતે મૂકો કે ડાબો ભાગ ત્રિકોણનો ચોથો ભાગ થાય."],
  tBD: ["How long is BD compared with BC?", "BD की लंबाई BC की तुलना में कितनी है?", "BD ની લંબાઈ BC ની સરખામણીમાં કેટલી છે?"],
  tRect: ["Rectangle {a} × {b} with both diagonals. Tap each of the four triangles.", "{a} × {b} का आयत, दोनों विकर्णों के साथ। चारों त्रिभुजों को दबाओ।", "{a} × {b} નો લંબચોરસ, બંને વિકર્ણ સાથે. ચારેય ત્રિકોણ ટેપ કરો."],
  tAll: ["What is the area of each of the four triangles?", "चारों त्रिभुजों में से हर एक का क्षेत्रફल क्या है?", "ચારેય ત્રિકોણમાંથી દરેકનું ક્ષેત્રફળ કેટલું છે?"],
  tSlide: ["D stays at the midpoint. Slide the top corner A along the line.", "D मध्य बिंदु पर रहता है। ऊपरी कोने A को रेखा पर खिसकाओ।", "D મધ્યબિંદુ પર રહે છે. ઉપરના ખૂણા A ને રેખા પર ખસેડો."],
  tStay: ["Do the two areas stay equal?", "क्या दोनों क्षेत्रफल बराबर रहते हैं?", "શું બંને ક્ષેત્રફળ સરખાં રહે છે?"],
  tBecause: ["Why do they stay equal?", "वे बराबर क्यों रहते हैं?", "તે સરખાં કેમ રહે છે?"],
  tArea: ["BC is {b}, height {h}. Find BD so the left part has area {a}.", "BC {b}, ऊँचाई {h}। BD ऐसे ढूँढो कि बाएँ भाग का क्षेत्रफल {a} हो।", "BC {b}, ઊંચાઈ {h}. BD એવો શોધો કે ડાબા ભાગનું ક્ષેત્રફળ {a} થાય."],
  tFrac: ["What fraction of the whole triangle is the left part?", "बायाँ भाग पूरे त्रिभुज का कौन-सा भिन्न है?", "ડાબો ભાગ આખા ત્રિકોણનો કેટલામો ભાગ છે?"],
  /* options */
  oNearB: ["Near B", "B के पास", "B ની પાસે"], oHalf: ["Halfway", "बीच में", "વચ્ચે"], oNearC: ["Near C", "C के पास", "C ની પાસે"],
  oBases: ["Their bases", "उनके आधार", "તેમના પાયા"], oShapes: ["Their shapes", "उनके आकार", "તેમના આકાર"], oSides: ["Their sides", "उनकी भुजाएँ", "તેમની બાજુઓ"],
  oAlways: ["Yes, always", "हाँ, हमेशा", "હા, હંમેશા"], oChange: ["No, they change", "नहीं, बदलते हैं", "ના, બદલાય છે"], oSome: ["Only sometimes", "कभी-कभी ही", "ક્યારેક જ"],
  oSameH: ["Same height", "समान ऊँचाई", "સમાન ઊંચાઈ"], oSameShape: ["Same shape", "समान आकार", "સમાન આકાર"], oSameAngle: ["Same angles", "समान कोण", "સમાન ખૂણા"],
  /* the pill while a step is open */
  sayPred: ["Think first. Then pick an answer.", "पहले सोचो। फिर उत्तर चुनो।", "પહેલાં વિચારો. પછી જવાબ પસંદ કરો."],
  sayPlace: ["Slide D along BC. Watch the bars.", "D को BC पर खिसकाओ। पट्टियाँ देखो।", "D ને BC પર ખસેડો. પટ્ટીઓ જુઓ."],
  saySlide: ["Slide A along the line. Watch the bars.", "A को रेखा पर खिसकाओ। पट्टियाँ देखो।", "A ને રેખા પર ખસેડો. પટ્ટીઓ જુઓ."],
  sayTap: ["Press Rectangle. Tap each triangle.", "आयत दबाओ। हर त्रिभुज को दबाओ।", "લંબચોરસ દબાવો. દરેક ત્રિકોણ ટેપ કરો."],
  sayPick: ["Look at the board. Pick an answer.", "आकृति देखो। उत्तर चुनो।", "આકૃતિ જુઓ. જવાબ પસંદ કરો."],
  /* live messages */
  mEq: ["Level! Both parts are {a}.", "बराबर! दोनों भाग {a} हैं।", "સરખા! બંને ભાગ {a} છે."],
  mStay: ["Still level: {a} and {a}.", "अब भी बराबर: {a} और {a}।", "હજી સરખા: {a} અને {a}."],
  mDiff: ["Left {a}, right {b}.", "बायाँ {a}, दायाँ {b}।", "ડાબો {a}, જમણો {b}."],
  mTri: ["Triangle {n}: area {a}.", "त्रिभुज {n}: क्षेत्रफल {a}।", "ત્રિકોણ {n}: ક્ષેત્રફળ {a}."],
  /* right / miss / answer */
  rPred: ["Halfway! Now try it with D.", "बीच में! अब D से जाँचो।", "વચ્ચે! હવે D થી ચકાસો."],
  rBases: ["Equal bases, same height: equal areas.", "आधार बराबर, ऊँचाई समान: क्षेत्रफल बराबर।", "પાયા સરખા, ઊંચાઈ સમાન: ક્ષેત્રફળ સરખાં."],
  rEq: ["Equal! Both parts are {a}.", "बराबर! दोनों भाग {a} हैं।", "સરખા! બંને ભાગ {a} છે."],
  rAt: ["Left {a}, right {b}. Same height!", "बायाँ {a}, दायाँ {b}। ऊँचाई समान!", "ડાબો {a}, જમણો {b}. ઊંચાઈ સમાન!"],
  rQ: ["Left is {a} of {t}: a quarter!", "बायाँ {t} में से {a}: एक-चौथाई!", "ડાબો {t} માંથી {a}: ચોથો ભાગ!"],
  rArea: ["Left is {a}. BD = {d}!", "बायाँ {a} है। BD = {d}!", "ડાબો {a} છે. BD = {d}!"],
  rRight: ["Right part: {b} square units.", "दायाँ भाग: {b} वर्ग इकाई।", "જમણો ભાગ: {b} ચોરસ એકમ."],
  rFrac: ["BD is {f} of BC, so left is {f}.", "BD, BC का {f} है, इसलिए बायाँ {f} है।", "BD એ BC નો {f} છે, તેથી ડાબો {f} છે."],
  rAllA: ["Each triangle has area {a}.", "हर त्रिभुज का क्षेत्रफल {a} है।", "દરેક ત્રિકોણનું ક્ષેત્રફળ {a} છે."],
  rTapped: ["All four are {a}!", "चारों {a} हैं!", "ચારેય {a} છે!"],
  rSlid: ["A moved, the bars stayed level.", "A खिसका, पट्टियाँ बराबर रहीं।", "A ખસ્યો, પટ્ટીઓ સરખી રહી."],
  rStay: ["Yes! The bars stay level.", "हाँ! पट्टियाँ बराबर रहती हैं।", "હા! પટ્ટીઓ સરખી રહે છે."],
  rSameH: ["The height stays {h}: areas equal.", "ऊँचाई {h} रहती है: क्षेत्रफल बराबर।", "ઊંચાઈ {h} રહે છે: ક્ષેત્રફળ સરખાં."],
  rFrac6: ["Left is {a} of {t}: that is {f}.", "बायाँ {t} में से {a}: यानी {f}।", "ડાબો {t} માંથી {a}: એટલે {f}."],
  mMissEq: ["Not equal yet: {a} and {b}.", "अभी बराबर नहीं: {a} और {b}।", "હજી સરખા નથી: {a} અને {b}."],
  mMissAt: ["D is at {d}. Put it at {n}.", "D {d} पर है। इसे {n} पर रखो।", "D {d} પર છે. તેને {n} પર મૂકો."],
  mMissQ: ["Left is {a} of {t}. Not a quarter.", "बायाँ {t} में से {a}। एक-चौथाई नहीं।", "ડાબો {t} માંથી {a}. ચોથો ભાગ નથી."],
  mMissArea: ["Left is {a}. You need {n}.", "बायाँ {a} है। चाहिए {n}।", "ડાબો {a} છે. જોઈએ {n}."],
  missPick: ["Look at the bars and try again.", "पट्टियाँ देखो और फिर कोशिश करो।", "પટ્ટીઓ જુઓ અને ફરી પ્રયત્ન કરો."],
  ansPlace: ["D at {d}: left {a}, right {b}.", "D {d} पर: बायाँ {a}, दायाँ {b}।", "D {d} પર: ડાબો {a}, જમણો {b}."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansDone: ["The board shows how it works.", "आकृति दिखाती है कि यह कैसे होता है।", "આકૃતિ બતાવે છે કે આ કેવી રીતે થાય છે."],
  /* hints */
  hA1: ["Name the two bases. What height is shared?", "दो आधार बताओ। कौन-सी ऊँचाई साझा है?", "બે પાયા કયા? કઈ ઊંચાઈ સમાન છે?"],
  hA2: ["Same height: bases equal means areas equal.", "ऊँचाई समान: आधार बराबर तो क्षेत्रफल बराबर।", "ઊંચાઈ સમાન: પાયા સરખા તો ક્ષેત્રફળ સરખાં."],
  hPred3: ["Which point cuts BC into two equal bases?", "कौन-सा बिंदु BC को बराबर बाँटता है?", "કયો બિંદુ BC ને સરખા ભાગમાં વહેંચે?"],
  hEq3: ["Left = ½ × BD × {h}. Make it {t}.", "बायाँ = ½ × BD × {h}। इसे {t} बनाओ।", "ડાબો = ½ × BD × {h}. તેને {t} બનાવો."],
  hAt3: ["Press + or − until BD shows {d}.", "BD में {d} आने तक + या − दबाओ।", "BD માં {d} આવે ત્યાં સુધી + કે − દબાવો."],
  hWhy3: ["Equal bases, same height: what follows?", "आधार बराबर, ऊँचाई समान: क्या निकला?", "પાયા સરખા, ઊંચાઈ સમાન: શું મળ્યું?"],
  hRt3: ["Right = ½ × DC × {h}, with DC = BC − BD.", "दायाँ = ½ × DC × {h}, जहाँ DC = BC − BD।", "જમણો = ½ × DC × {h}, જ્યાં DC = BC − BD."],
  hQ1: ["Compare BD with the whole of BC.", "BD की पूरे BC से तुलना करो।", "BD ની આખા BC સાથે સરખામણી કરો."],
  hQ3: ["Same height, so BD is that part of BC.", "ऊँचाई समान है, इसलिए BD, BC का वही भाग है।", "ઊંચાઈ સમાન છે, તેથી BD એ BC નો એ જ ભાગ છે."],
  hRect1: ["Tap a triangle. Its base is half a diagonal.", "त्रिभुज दबाओ। उसका आधार आधा विकर्ण है।", "ત્રિકોણ ટેપ કરો. તેનો પાયો અડધો વિકર્ણ છે."],
  hRect2: ["Neighbours share a base and a height.", "पड़ोसी त्रिभुजों का आधार और ऊँचाई समान है।", "પાડોશી ત્રિકોણોનો પાયો અને ઊંચાઈ સમાન છે."],
  hRect3: ["Each is ½ × {s} × {u} = {q}.", "हर एक ½ × {s} × {u} = {q}।", "દરેક ½ × {s} × {u} = {q}."],
  hRP3: ["The rectangle is {T}. Four equal parts.", "आयत का क्षेत्रफल {T} है। चार बराबर भाग।", "લંબચોરસનું ક્ષેત્રફળ {T} છે. ચાર સરખા ભાગ."],
  hSl1: ["As A slides, which bases stay the same?", "A खिसके तो कौन-से आधार वही रहते हैं?", "A ખસે ત્યારે કયા પાયા એ જ રહે છે?"],
  hSl2: ["Does the height of A above BC change?", "क्या BC से A की ऊँचाई बदलती है?", "શું BC થી A ની ઊંચાઈ બદલાય છે?"],
  hSl3: ["Bases stay {x} each. The height stays {h}.", "आधार {x}-{x} रहते हैं। ऊँचाई {h} रहती है।", "પાયા {x}-{x} રહે છે. ઊંચાઈ {h} રહે છે."],
  hF3: ["Left is {a} out of {T}. Simplify.", "बायाँ {T} में से {a} है। सरल करो।", "ડાબો {T} માંથી {a} છે. સાદું કરો."],
  /* working */
  wL: ["Left: ½ × {x} × {h} = {a}", "बायाँ: ½ × {x} × {h} = {a}", "ડાબો: ½ × {x} × {h} = {a}"],
  wR: ["Right: ½ × {y} × {h} = {b}", "दायाँ: ½ × {y} × {h} = {b}", "જમણો: ½ × {y} × {h} = {b}"],
  wH: ["Same height {h}: the bases decide the areas.", "ऊँचाई {h} समान है: आधार ही क्षेत्रफल तय करते हैं।", "ઊંચાઈ {h} સમાન છે: પાયા જ ક્ષેત્રફળ નક્કી કરે છે."],
  wS: ["Base = half a diagonal = {s}", "आधार = आधा विकर्ण = {s}", "પાયો = અડધો વિકર્ણ = {s}"],
  wU: ["Height from the corner = {u}", "कोने से ऊँचाई = {u}", "ખૂણાથી ઊંચાઈ = {u}"],
  wQ: ["½ × {s} × {u} = {q} in each triangle.", "हर त्रिभुज में ½ × {s} × {u} = {q}।", "દરેક ત્રિકોણમાં ½ × {s} × {u} = {q}."],
  wA1: ["A moves, but the height stays {h}.", "A खिसकता है, पर ऊँचाई {h} रहती है।", "A ખસે છે, પણ ઊંચાઈ {h} રહે છે."],
  wA2: ["Both bases stay {x}: both areas are {a}.", "दोनों आधार {x} रहते हैं: दोनों क्षेत्रफल {a}।", "બંને પાયા {x} રહે છે: બંને ક્ષેત્રફળ {a}."],
  /* board words */
  sameH: ["Same height: {h}", "समान ऊँचाई: {h}", "સમાન ઊંચાઈ: {h}"],
  bTri: ["Triangle", "त्रिभुज", "ત્રિકોણ"], bRect: ["Rectangle", "आयत", "લંબચોરસ"],
  iTap: ["Tap a triangle.", "एक त्रिभुज दबाओ।", "એક ત્રિકોણ ટેપ કરો."],
  iBase: ["Base = {s}", "आधार = {s}", "પાયો = {s}"], iHalf: ["half a diagonal", "आधा विकर्ण", "અડધો વિકર્ણ"], iH: ["Height = {u}", "ऊँचाई = {u}", "ઊંચાઈ = {u}"],
  iTapped: ["Tapped {n} of 4", "4 में से {n} दबाए", "4 માંથી {n} ટેપ કર્યા"]
});

var LC = "#4E81B6", RC = "#D9604C", LD = C.accentDark, RD = C.coralDark, RTC = [LC, RC, "#5B55E7", "#C4841D"];
var RR = [
  { n: 0, bc: 10, h: 6, ax: 3, bd0: 2, steps: ["pick1", "place", "pick2"], goal: "eq" },
  { n: 1, bc: 10, h: 6, ax: 7, bd0: 6, steps: ["place", "pick1"], goal: "at", at: 4 },
  { n: 2, bc: 10, h: 6, ax: 2, bd0: 6, steps: ["place", "pick1"], goal: "q" },
  { n: 3, bc: 10, h: 6, ax: 4, bd0: 5, steps: ["tap4", "pick1"], rect: [8, 6] },
  { n: 4, bc: 10, h: 6, ax: 2, bd0: 5, steps: ["slideA", "pick1", "pick2"] },
  { n: 5, bc: 12, h: 5, ax: 9, bd0: 8, steps: ["place", "pick1"], goal: "area", area: 10 }
];
var GM = { ox: 0, by: 0, k: 1, bc: 10, h: 6, ty: 0, fx0: 0, fx1: 0, rect: null };
function tgtBD(r) { return r.goal === "eq" ? r.bc / 2 : r.goal === "at" ? r.at : r.goal === "q" ? (r.bc * r.h / 2 / 4) * 2 / r.h : 2 * r.area / r.h; }
function aLeft(r, w) { return w.bd * r.h / 2; }
function aRight(r, w) { return (r.bc - w.bd) * r.h / 2; }
function redu(n, d) { var g = gcd(n, d); return (n / g) + "/" + (d / g); }
function fS(b, h, a, compactOk, maxw) {   /* "½ × 4 × 6 = 12", squeezed to "½×4×6=12" if the column is narrow */
  var s = "½ × " + fmt(b) + " × " + fmt(h) + " = " + fmt(a);
  return measure(s, T.micro) <= maxw || !compactOk ? s : "½×" + fmt(b) + "×" + fmt(h) + "=" + fmt(a);
}
function hl(g, s, x, y, o) {   /* a label with a white halo so a line behind it never cuts the letters */
  o = o || {}; var t = txt(g, s, x, y, { size: o.size || "micro", anchor: o.anchor || "middle", fill: o.fill || C.ink, weight: o.weight });
  t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t;
}
function rectUnits(r) {   /* the rectangle A(top-left) B(bottom-left) C(bottom-right) D(top-right), O the meeting point; areas and the half-diagonal view come from this geometry */
  var a = r.rect[0], b = r.rect[1], A = [0, 0], B = [0, b], Cc = [a, b], Dd = [a, 0], O = [a / 2, b / 2];
  var defs = [["OAB", [O, A, B], [O, A], B], ["OBC", [O, B, Cc], [O, Cc], B], ["OCD", [O, Cc, Dd], [O, Cc], Dd], ["ODA", [O, Dd, A], [O, A], Dd]];
  return { a: a, b: b, P: { A: A, B: B, C: Cc, D: Dd, O: O }, tris: defs.map(function (d) {
    var p = d[1], ar = Math.abs((p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) - (p[2][0] - p[0][0]) * (p[1][1] - p[0][1])) / 2;
    return { name: d[0], p: p, base: d[2], apex: d[3], area: ar, s: dist(d[2][0], d[2][1]), u: dist(d[3], footOf(d[3], d[2][0], d[2][1])) };
  }) };
}
function fg(f) { return { "1/2": "½", "1/3": "⅓", "1/4": "¼" }[f] || f; }   /* one glyph, so the shell's stacked-fraction layout (whose numerator and denominator touch) is not used */
function pickSpec(r, id) {
  var tb = tgtBD(r), tot = r.bc * r.h / 2, al = tb * r.h / 2, ar = tot - al, q;
  if (r.n === 0) return id === "pick1" ? { t: "tPred", ans: tr("oHalf"), opts: ["oNearB", "oHalf", "oNearC"].map(function (k) { return tr(k); }) }
    : { t: "tBases", ans: tr("oBases"), opts: ["oBases", "oShapes", "oSides"].map(function (k) { return tr(k); }) };
  if (r.n === 1) return { t: "tRight", ans: fmt(ar), opts: [fmt(al), fmt(ar), fmt(tot / 2)] };
  if (r.n === 2) { var f = redu(Math.round(tb * 2), Math.round(r.bc * 2)); return { t: "tBD", ans: fg(f), opts: [fg(f), "½", "⅓"] }; }
  if (r.n === 3) { q = rectUnits(r).tris[0].area; return { t: "tAll", ans: fmt(q), opts: [fmt(q * 2), fmt(q), fmt(q * 4)] }; }
  if (r.n === 4) return id === "pick1" ? { t: "tStay", ans: tr("oAlways"), opts: ["oChange", "oSome", "oAlways"].map(function (k) { return tr(k); }) }
    : { t: "tBecause", ans: tr("oSameH"), opts: ["oSameShape", "oSameH", "oSameAngle"].map(function (k) { return tr(k); }) };
  var f6 = redu(Math.round(al * 2), Math.round(tot * 2)); return { t: "tFrac", ans: fg(f6), opts: ["¼", "½", fg(f6)] };
}
function live(r, w) {   /* the pill follows the drag, but the green tick fires only when the bars first level */
  var a = aLeft(r, w), b = aRight(r, w), eq = a === b;
  if (eq) say(tr(w.eq ? "mStay" : "mEq", { a: fmt(a) }), w.eq ? "info" : "good"); else say(tr("mDiff", { a: fmt(a), b: fmt(b) }), "info");
  w.eq = eq;
}
function setBD(r, w, u) { var v = clampN(Math.round(u * 2) / 2, 0.5, r.bc - 0.5); if (v !== w.bd) { w.bd = v; w.touched = true; sfx.tick(); live(r, w); } }
function setAX(r, w, u) { var v = clampN(Math.round(u * 2) / 2, -2, r.bc + 2); if (v !== w.ax) { w.ax = v; w.aMin = Math.min(w.aMin, v); w.aMax = Math.max(w.aMax, v); sfx.tick(); live(r, w); } }
function tapTri(i) { var w = S.w, r = roundOf(); if (w.mode !== "rect") return; var t = rectUnits(r).tris[i]; w.tapped[i] = 1; w.sel = i; sfx.pop(); say(tr("mTri", { n: t.name, a: fmt(t.area) }), "info"); }
function setMode(m) { var w = S.w; if (w.mode === m) return; w.mode = m; w.sel = -1; sfx.fold(); }

/* ---- drawing ---- */
function drawGrid(g, x0, y0, nx, ny, k) {
  var d = "", i; for (i = 0; i <= nx; i++) d += "M" + (x0 + i * k).toFixed(1) + " " + y0.toFixed(1) + "v" + (ny * k).toFixed(1);
  for (i = 0; i <= ny; i++) d += "M" + x0.toFixed(1) + " " + (y0 + i * k).toFixed(1) + "h" + (nx * k).toFixed(1);
  el("rect", { x: x0, y: y0, width: nx * k, height: ny * k, fill: "#fff", stroke: "#B8C4D4", "stroke-width": 3 }, g);
  el("path", { d: d, stroke: "#D5DEEA", "stroke-width": 2, fill: "none", "pointer-events": "none" }, g);
}
function drawBars(g, x0, x1, y0, y1, r, w) {
  var cw = x1 - x0, tot = r.bc * r.h / 2, a = aLeft(r, w), b = aRight(r, w), eq = a === b, bwid = Math.min(110, (cw - 70) / 2), cl = x0 + cw * 0.27, cr = x0 + cw * 0.73;
  var BH = clampN(y1 - y0 - 52 - 38 - 84 - 8, 90, 200), ty = y0 + 52, yb = ty + BH, hL = a / tot * BH, hR = b / tot * BH;
  txt(g, fmt(a), cl, y0 + 38, { size: "label", anchor: "middle", fill: eq ? C.goodDark : LD });
  txt(g, fmt(b), cr, y0 + 38, { size: "label", anchor: "middle", fill: eq ? C.goodDark : RD });
  [[cl, hL, LC], [cr, hR, RC]].forEach(function (p) {
    el("rect", { x: p[0] - bwid / 2, y: ty, width: bwid, height: BH, rx: 10, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    el("rect", { x: p[0] - bwid / 2, y: yb - p[1], width: bwid, height: p[1], rx: 10, fill: eq ? C.good : p[2] }, g);
  });
  gline(g, [cl - bwid / 2 - 10, ty + BH / 2], [cr + bwid / 2 + 10, ty + BH / 2], "#5B6475", 3, "8 8");
  if (eq) hl(g, "=", x0 + cw / 2, ty + BH / 2 + 14, { size: "prompt", fill: C.goodDark });
  txt(g, "ABD", cl, yb + 36, { size: "micro", anchor: "middle", fill: LD }); txt(g, "ADC", cr, yb + 36, { size: "micro", anchor: "middle", fill: RD });
  txt(g, fS(w.bd, r.h, a, true, cw), x0 + 4, yb + 82, { size: "micro", fill: LD, weight: REG });
  txt(g, fS(r.bc - w.bd, r.h, b, true, cw), x0 + 4, yb + 122, { size: "micro", fill: RD, weight: REG });
}
function drawMini(g, x0, x1, y0, y1, r, w) {   /* the two parts pulled apart and stood on one line: same height, only the bases differ */
  var bd = w.bd, br = r.bc - bd, h = r.h, ax = w.ax, cw = x1 - x0;
  txt(g, tr("sameH", { h: fmt(h) }), x0 + cw / 2, y0 + 30, { size: "micro", anchor: "middle", fill: C.inkSoft, weight: REG, maxw: cw });
  var l0 = Math.min(0, ax), l1 = Math.max(bd, ax), r0 = Math.min(0, ax - bd), r1 = Math.max(br, ax - bd), gap = 0.8, units = (l1 - l0) + (r1 - r0) + gap;
  var s = Math.min((cw - 8) / units, (y1 - y0 - 58 - 46) / h), by = y0 + 58 + h * s, xs = x0 + (cw - units * s) / 2, oL = xs - l0 * s, oR = xs + (l1 - l0 + gap) * s - r0 * s;
  var PL = [[oL, by], [oL + bd * s, by], [oL + ax * s, by - h * s]], PR = [[oR, by], [oR + br * s, by], [oR + (ax - bd) * s, by - h * s]];
  gline(g, [xs - 4, by - h * s], [xs + units * s + 4, by - h * s], "#5B6475", 3, "8 8");
  el("path", { d: pathOf(PL), fill: LC, "fill-opacity": 0.4, stroke: LC, "stroke-width": 4, "stroke-linejoin": "round" }, g);
  el("path", { d: pathOf(PR), fill: RC, "fill-opacity": 0.4, stroke: RC, "stroke-width": 4, "stroke-linejoin": "round" }, g);
  txt(g, fmt(bd), oL + bd * s / 2, by + 36, { size: "micro", anchor: "middle", fill: LD }); txt(g, fmt(br), oR + br * s / 2, by + 36, { size: "micro", anchor: "middle", fill: RD });
}
function drawTri(g, r, w, id, F) {
  var bc = r.bc, h = r.h, m = r.n === 4 ? 3 : 1, fw = F.fx1 - F.fx0, k = Math.min(fw / (bc + 2 * m), (F.by - F.topY) / h), ox = F.fx0 + (fw - bc * k) / 2, by = F.by, ty = by - h * k;
  var Bp = [ox, by], Cp = [ox + bc * k, by], Ap = [ox + w.ax * k, ty], Dp = [ox + w.bd * k, by], Mp = [ox + bc / 2 * k, by], Fp = [Ap[0], by];
  GM.ox = ox; GM.by = by; GM.k = k; GM.bc = bc; GM.h = h; GM.ty = ty; GM.fx0 = F.fx0; GM.fx1 = F.fx1;
  drawGrid(g, ox - m * k, ty, bc + 2 * m, h, k);
  el("path", { d: pathOf([Bp, Dp, Ap]), fill: LC, "fill-opacity": 0.38 }, g); el("path", { d: pathOf([Dp, Cp, Ap]), fill: RC, "fill-opacity": 0.38 }, g);
  el("path", { d: pathOf([Bp, Cp, Ap]), fill: "none", stroke: "#2B2F3A", "stroke-width": 5, "stroke-linejoin": "round" }, g);
  if (r.n === 4) gline(g, [ox - m * k, ty], [ox + (bc + m) * k, ty], C.purple, 5, "4 12");
  gline(g, Ap, Fp, "#5B6475", 3, "8 8");
  if (w.ax >= 0 && w.ax <= bc) rightAngleMark(g, Fp, Ap, [Fp[0] + 10, by], 20, "#5B6475");
  var toLeft = w.bd > w.ax;
  hl(g, "h = " + fmt(h), Fp[0] + (toLeft ? -12 : 12), (by + ty) / 2 + 10, { anchor: toLeft ? "end" : "start", fill: C.inkSoft });
  gline(g, Ap, Dp, C.purple, 7);
  if (w.bd * 2 === bc) { equalTicks(g, Bp, Dp, 1, C.good, 18); equalTicks(g, Dp, Cp, 1, C.good, 18); }
  gline(g, Bp, Cp, "#2B2F3A", 6);
  el("path", { d: "M" + Mp[0] + " " + (by - 14) + " l14 14 l-14 14 l-14 -14 Z", fill: "#fff", stroke: C.good, "stroke-width": 4, "pointer-events": "none" }, g);
  var near = Math.abs(w.bd - bc / 2) * k < 60;
  hl(g, "B", Bp[0] - 30, by + 36, { fill: C.ink }); hl(g, "C", Cp[0] + 30, by + 36, { fill: C.ink }); hl(g, "D", Dp[0], by + 38, { fill: C.brand });
  hl(g, "M", Mp[0], by + (near ? 76 : 38), { fill: C.goodDark });
  hl(g, "A", Ap[0], ty - 22, { fill: C.ink });
  var canD = id === "place" && !S.closed, canA = id === "slideA" && !S.closed;   /* the handles go LAST so nothing drawn later swallows the press */
  if (canD) { var hd = grp(g, { "data-drag": "D" }); el("circle", { cx: Dp[0], cy: Dp[1], r: 44, fill: "transparent" }, hd); el("circle", { cx: Dp[0], cy: Dp[1], r: 26, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, hd); el("circle", { cx: Dp[0], cy: Dp[1], r: 14, fill: C.brand, stroke: "#fff", "stroke-width": 3 }, hd); }
  else el("circle", { cx: Dp[0], cy: Dp[1], r: 11, fill: C.brand, stroke: "#fff", "stroke-width": 3 }, g);
  if (canA) { var ha = grp(g, { "data-drag": "A" }); el("circle", { cx: Ap[0], cy: Ap[1], r: 44, fill: "transparent" }, ha); el("circle", { cx: Ap[0], cy: Ap[1], r: 26, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, ha); el("circle", { cx: Ap[0], cy: Ap[1], r: 14, fill: C.purple, stroke: "#fff", "stroke-width": 3 }, ha); }
}
function drawRect(g, r, w, F) {
  var U = rectUnits(r), fw = F.fx1 - F.fx0, k = Math.min(fw / U.a, (F.by - F.topY) / U.b), ox = F.fx0 + (fw - U.a * k) / 2, oy = F.topY + ((F.by - F.topY) - U.b * k) / 2;
  function P(u) { return [ox + u[0] * k, oy + u[1] * k]; }
  var lab = { A: [-30, -16], B: [-30, 38], C: [30, 38], D: [30, -16] };
  GM.rect = U.tris.map(function (t) { var c = [(t.p[0][0] + t.p[1][0] + t.p[2][0]) / 3, (t.p[0][1] + t.p[1][1] + t.p[2][1]) / 3]; return P(c); });
  U.tris.forEach(function (t, i) {
    var pts = t.p.map(P), sel = w.sel === i, tp = grp(g, {});
    el("path", { d: pathOf(pts), fill: RTC[i], "fill-opacity": sel ? 0.55 : 0.32, stroke: RTC[i], "stroke-width": sel ? 6 : 3, "stroke-linejoin": "round" }, tp);
    mkTap(tp, "tri:" + i, "triangle " + t.name, A((function (j) { return function () { tapTri(j); }; })(i)), S.closed);
  });
  el("path", { d: pathOf([U.P.A, U.P.B, U.P.C, U.P.D].map(P)), fill: "none", stroke: "#2B2F3A", "stroke-width": 5, "stroke-linejoin": "round", "pointer-events": "none" }, g);
  gline(g, P(U.P.A), P(U.P.C), "#2B2F3A", 5).setAttribute("pointer-events", "none"); gline(g, P(U.P.B), P(U.P.D), "#2B2F3A", 5).setAttribute("pointer-events", "none");
  if (w.sel >= 0) {
    var t = U.tris[w.sel], b0 = P(t.base[0]), b1 = P(t.base[1]), ap = P(t.apex), ft = footOf(ap, b0, b1);
    gline(g, b0, b1, RTC[w.sel], 11).setAttribute("pointer-events", "none"); gline(g, ap, ft, "#1D2330", 4, "8 8").setAttribute("pointer-events", "none");
    rightAngleMark(g, ft, ap, b1[0] === ft[0] && b1[1] === ft[1] ? b0 : b1, 18, "#1D2330");
  }
  ["A", "B", "C", "D"].forEach(function (nm) { var p = P(U.P[nm]); hl(g, nm, p[0] + lab[nm][0], p[1] + lab[nm][1], { fill: C.ink }); });
  var op = P(U.P.O); el("circle", { cx: op[0], cy: op[1], r: 9, fill: "#1D2330" }, g); hl(g, "O", op[0] + 4, op[1] - 20, { fill: C.ink });
  U.tris.forEach(function (t, i) { if (w.tapped[i]) { var c = GM.rect[i]; chip(g, c[0], c[1], fmt(t.area), { size: "micro", minw: 70, ink: C.goodDark, fill: C.goodPale, stroke: C.good }); } });
}
function drawInfo(g, x0, x1, y0, y1, r, w) {
  var U = rectUnits(r), n = w.tapped.reduce(function (a, b) { return a + b; }, 0), cw = x1 - x0;
  txt(g, tr("iTapped", { n: n }), x0 + 4, y0 + 38, { size: "micro", fill: C.inkSoft, weight: REG, maxw: cw });
  if (w.sel < 0) { var ls = wrapLines(tr("iTap"), cw, T.micro, REG); ls.forEach(function (l, i) { txt(g, l, x0 + 4, y0 + 110 + i * 40, { size: "micro", fill: C.ink, weight: REG }); }); return; }
  var t = U.tris[w.sel], q = fmt(t.area);
  txt(g, tr("bTri") + " " + t.name, x0 + 4, y0 + 100, { size: "label", fill: RTC[w.sel], maxw: cw });
  txt(g, tr("iBase", { s: fmt(t.s) }), x0 + 4, y0 + 152, { size: "micro", fill: C.ink, maxw: cw });
  txt(g, "(" + tr("iHalf") + ")", x0 + 4, y0 + 192, { size: "micro", fill: C.inkSoft, weight: REG, maxw: cw });
  txt(g, tr("iH", { u: fmt(t.u) }), x0 + 4, y0 + 244, { size: "micro", fill: C.ink, maxw: cw });
  txt(g, fS(t.s, t.u, t.area, true, cw), x0 + 4, y0 + 296, { size: "micro", fill: C.goodDark, maxw: cw });
}

/* ---- the engine ---- */
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { bd: r.bd0, ax: r.ax, mode: "tri", touched: false, aMin: r.ax, aMax: r.ax, tapped: [0, 0, 0, 0], sel: -1, eq: r.n === 4 }; },
  task: function (r, id) {
    if (id === "place") return r.goal === "eq" ? tr("tEq", { b: r.bc, h: r.h }) : r.goal === "at" ? tr("tAt", { d: r.at }) : r.goal === "q" ? tr("tQuarter") : tr("tArea", { b: r.bc, h: r.h, a: r.area });
    if (id === "tap4") return tr("tRect", { a: r.rect[0], b: r.rect[1] });
    if (id === "slideA") return tr("tSlide");
    return tr(pickSpec(r, id).t);
  },
  say: function (r, id) { return id === "place" ? tr("sayPlace") : id === "slideA" ? tr("saySlide") : id === "tap4" ? tr("sayTap") : r.n === 0 && id === "pick1" ? tr("sayPred") : tr("sayPick"); },
  ready: function (r, id, w) {
    if (id === "place") return !!w.touched;
    if (id === "slideA") return w.aMax - w.aMin >= 3;
    if (id === "tap4") return w.mode === "rect" && w.tapped.every(function (x) { return x; });
    return true;
  },
  judge: function (r, id, w) { if (id !== "place") return null; return w.bd === tgtBD(r) ? null : { a: aLeft(r, w), b: aRight(r, w), d: w.bd }; },
  reveal: function (r, id, w) {
    if (id === "place") { w.bd = tgtBD(r); w.touched = true; }
    if (id === "tap4") { w.mode = "rect"; w.tapped = [1, 1, 1, 1]; w.sel = 3; }
    if (id === "slideA") { w.aMin = Math.min(w.aMin, w.ax - 2); w.aMax = Math.max(w.aMax, w.ax + 2); }
  },
  pick: function (r, id) { var p = pickSpec(r, id); return { opts: p.opts, ans: p.ans }; },
  truth: function (r) {
    var tb = tgtBD(r), al = tb * r.h / 2;
    if (r.n === 3) return fmt(rectUnits(r).tris[0].area);
    if (r.n === 4) return tr("oAlways");
    if (r.n === 0) return fmt(r.bc / 2);
    return r.n === 1 ? fmt(r.bc * r.h / 2 - al) : r.n === 2 ? redu(Math.round(tb * 2), Math.round(r.bc * 2)) : redu(Math.round(al * 2), Math.round(r.bc * r.h));
  },
  msg: function (r, id, kind, j) {
    var tb = tgtBD(r), tot = r.bc * r.h / 2, al = tb * r.h / 2, ar = tot - al, sp, f;
    if (isPick(id)) {
      if (kind !== "right") return kind === "ans" ? tr("ansPick") : tr("missPick");
      if (r.n === 0) return id === "pick1" ? tr("rPred") : tr("rBases");
      if (r.n === 1) return tr("rRight", { b: fmt(ar) });
      if (r.n === 2) { f = redu(Math.round(tb * 2), Math.round(r.bc * 2)); return tr("rFrac", { f: f }); }
      if (r.n === 3) return tr("rAllA", { a: fmt(rectUnits(r).tris[0].area) });
      if (r.n === 4) return id === "pick1" ? tr("rStay") : tr("rSameH", { h: r.h });
      return tr("rFrac6", { a: fmt(al), t: fmt(tot), f: redu(Math.round(al * 2), Math.round(tot * 2)) });
    }
    if (id === "tap4") return kind === "right" ? tr("rTapped", { a: fmt(rectUnits(r).tris[0].area) }) : tr("ansDone");
    if (id === "slideA") return kind === "right" ? tr("rSlid") : tr("ansDone");
    if (kind === "right") return r.goal === "eq" ? tr("rEq", { a: fmt(al) }) : r.goal === "at" ? tr("rAt", { a: fmt(al), b: fmt(ar) }) : r.goal === "q" ? tr("rQ", { a: fmt(al), t: fmt(tot) }) : tr("rArea", { a: fmt(al), d: fmt(tb) });
    if (kind === "ans") return tr("ansPlace", { d: fmt(tb), a: fmt(al), b: fmt(ar) });
    return r.goal === "eq" ? tr("mMissEq", { a: fmt(j.a), b: fmt(j.b) }) : r.goal === "at" ? tr("mMissAt", { d: fmt(j.d), n: r.at }) : r.goal === "q" ? tr("mMissQ", { a: fmt(j.a), t: fmt(tot) }) : tr("mMissArea", { a: fmt(j.a), n: r.area });
  },
  hints: function (r, id) {
    var tb = tgtBD(r), tot = r.bc * r.h / 2, al = tb * r.h / 2, U = r.rect ? rectUnits(r).tris[0] : null;
    if (id === "place") return [tr("hA1"), tr("hA2"), r.goal === "at" ? tr("hAt3", { d: r.at }) : tr("hEq3", { h: r.h, t: fmt(al) })];
    if (id === "tap4") return [tr("hRect1"), tr("hRect2"), tr("hRect3", { s: fmt(U.s), u: fmt(U.u), q: fmt(U.area) })];
    if (id === "slideA") return [tr("hSl1"), tr("hSl2"), tr("hSl3", { x: fmt(r.bc / 2), h: r.h })];
    if (r.n === 0) return id === "pick1" ? [tr("hA1"), tr("hA2"), tr("hPred3")] : [tr("hA1"), tr("hA2"), tr("hWhy3")];
    if (r.n === 1) return [tr("hA1"), tr("hA2"), tr("hRt3", { h: r.h })];
    if (r.n === 2) return [tr("hQ1"), tr("hA2"), tr("hQ3")];
    if (r.n === 3) return [tr("hRect2"), tr("hRP3", { T: fmt(r.rect[0] * r.rect[1]) }), tr("hRect3", { s: fmt(U.s), u: fmt(U.u), q: fmt(U.area) })];
    if (r.n === 4) return [tr("hSl1"), tr("hSl2"), tr("hSl3", { x: fmt(r.bc / 2), h: r.h })];
    return [tr("hQ1"), tr("hA2"), tr("hF3", { a: fmt(al), T: fmt(tot) })];
  },
  working: function (r) {
    var tb = tgtBD(r), tot = r.bc * r.h / 2, al = tb * r.h / 2, ar = tot - al, U = r.rect ? rectUnits(r).tris[0] : null;
    if (r.n === 3) return [tr("wS", { s: fmt(U.s) }), tr("wU", { u: fmt(U.u) }), tr("wQ", { s: fmt(U.s), u: fmt(U.u), q: fmt(U.area) })];
    if (r.n === 4) return [tr("wA1", { h: r.h }), tr("wA2", { x: fmt(r.bc / 2), a: fmt(tot / 2) })];
    return [tr("wL", { x: fmt(tb), h: r.h, a: fmt(al) }), tr("wR", { y: fmt(r.bc - tb), h: r.h, b: fmt(ar) }), tr("wH", { h: r.h })];
  },
  snap: function (r, w, id) {
    var o = { pointD: w.bd, baseBC: r.bc, height: r.h, topCornerX: w.ax, mode: w.mode, areaLeft: aLeft(r, w), areaRight: aRight(r, w), cardIndex: S.i };
    if (r.rect) o.triangleAreas = rectUnits(r).tris.map(function (t, i) { return w.tapped[i] ? t.area : null; });
    return o;
  },
  solve: function (r, id, w) {
    if (id === "place") { w.bd = tgtBD(r); w.touched = true; }
    if (id === "slideA") { w.ax = r.ax + 3; w.aMin = r.ax; w.aMax = r.ax + 4; }
    if (id === "tap4") { w.mode = "rect"; w.tapped = [1, 1, 1, 1]; w.sel = 2; }
  },
  wrong: function (r, id, w) { if (id === "place") { var t = tgtBD(r); w.bd = t > r.bc / 2 ? t - 1.5 : t + 1.5; w.touched = true; } },
  introArt: function (g, x, y, w, h) {
    var Bp = [x + w * 0.2, y + h * 0.78], Cp = [x + w * 0.8, y + h * 0.78], Ap = [x + w * 0.38, y + h * 0.2], Dp = midP(Bp, Cp);
    el("path", { d: pathOf([Bp, Dp, Ap]), fill: LC, "fill-opacity": 0.4 }, g); el("path", { d: pathOf([Dp, Cp, Ap]), fill: RC, "fill-opacity": 0.4 }, g);
    el("path", { d: pathOf([Bp, Cp, Ap]), fill: "none", stroke: "#2B2F3A", "stroke-width": 6, "stroke-linejoin": "round" }, g); gline(g, Ap, Dp, C.purple, 7);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), r = roundOf(), k = GM.k;
    if (id === "place") {
      if (name === "D" && kind !== "up" && kind !== "cancel") setBD(r, w, (x - GM.ox) / k);
      else if (kind === "up" && !moved && name === "" && Math.abs(y - GM.by) < 70 && x > GM.ox - 20 && x < GM.ox + GM.bc * k + 20) setBD(r, w, (x - GM.ox) / k);
    } else if (id === "slideA") {
      if (name === "A" && kind !== "up" && kind !== "cancel") setAX(r, w, (x - GM.ox) / k);
      else if (kind === "up" && !moved && name === "" && Math.abs(y - GM.ty) < 70) setAX(r, w, (x - GM.ox) / k);
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), rect = r.rect && w.mode === "rect", i;
    var F = pk ? { fx0: 44, fx1: rect ? bw - 44 : 640, by: bh - 126, topY: 84 } : { fx0: 44, fx1: 740, by: bh - 126, topY: 84 };
    var bx0 = pk ? 660 : 756, bx1 = pk ? bw - 44 : 1066, cx0 = 1082, cx1 = bw - 44, py0 = 44, py1 = bh - 44;
    if (rect) { F.by = bh - 70; F.topY = 74; drawRect(g, r, w, F); }
    else drawTri(g, r, w, id, F);
    if (!pk) {
      if (r.rect) {   /* round 4: the Triangle | Rectangle switch */
        bbtn(g, "mode:tri", "Triangle", cx0, 60, cx1 - cx0, TOUCH, tr("bTri"), function () { setMode("tri"); }, { kind: "ghost", selected: w.mode === "tri", size: "prompt", disabled: S.closed });
        bbtn(g, "mode:rect", "Rectangle", cx0, 60 + TOUCH + 16, cx1 - cx0, TOUCH, tr("bRect"), function () { setMode("rect"); }, { kind: w.mode === "rect" ? "ghost" : "primary", selected: w.mode === "rect", size: "prompt", disabled: S.closed });
        if (rect) drawInfo(g, bx0, bx1, py0, py1, r, w); else drawBars(g, bx0, bx1, py0, py1, r, w);
      } else {
        drawBars(g, bx0, bx1, py0, py1, r, w);
        if (id === "slideA") stepper(g, "ax", cx0, 56, cx1 - cx0, TOUCH, "A " + fmt(w.ax), function () { setAX(r, w, w.ax - 1); w.aMin = Math.min(w.aMin, w.ax); }, function () { setAX(r, w, w.ax + 1); w.aMax = Math.max(w.aMax, w.ax); }, { off: S.closed, minusOff: w.ax <= -2, plusOff: w.ax >= r.bc + 2 });
        else stepper(g, "bd", cx0, 56, cx1 - cx0, TOUCH, "BD " + fmt(w.bd), function () { setBD(r, w, w.bd - 0.5); w.touched = true; }, function () { setBD(r, w, w.bd + 0.5); w.touched = true; }, { off: S.closed || id !== "place", minusOff: w.bd <= 0.5, plusOff: w.bd >= r.bc - 0.5 });
        drawMini(g, cx0, cx1, 56 + TOUCH + 10, py1, r, w);
      }
    } else if (!rect) drawBars(g, bx0, bx1, py0, py1, r, w);
  },
  geo: function () {
    var r = roundOf(), w = S.w;
    return { ox: GM.ox, by: GM.by, ty: GM.ty, k: GM.k, bc: r.bc, h: r.h, bd: w.bd, ax: w.ax, mode: w.mode, rect: GM.rect, dx: GM.ox + w.bd * GM.k, ax_px: GM.ox + w.ax * GM.k };
  },
  pillKeys: {
    sayPred: 0, sayPlace: 0, saySlide: 0, sayTap: 0, sayPick: 0, mEq: { a: 15 }, mStay: { a: 15 }, mDiff: { a: 7.5, b: 22.5 }, mTri: { n: "OAB", a: 12 },
    rPred: 0, rBases: 0, rEq: { a: 15 }, rAt: { a: 12, b: 18 }, rQ: { a: 7.5, t: 30 }, rArea: { a: 10, d: 4 }, rRight: { b: 18 }, rFrac: { f: "1/4" }, rAllA: { a: 12 }, rTapped: { a: 12 },
    rSlid: 0, rStay: 0, rSameH: { h: 6 }, rFrac6: { a: 10, t: 30, f: "1/3" }, mMissEq: { a: 7.5, b: 22.5 }, mMissAt: { d: 6.5, n: 4 }, mMissQ: { a: 22.5, t: 30 }, mMissArea: { a: 12.5, n: 10 },
    missPick: 0, ansPlace: { d: 2.5, a: 7.5, b: 22.5 }, ansPick: 0, ansDone: 0,
    hA1: 0, hA2: 0, hPred3: 0, hEq3: { h: 6, t: 7.5 }, hAt3: { d: 4 }, hWhy3: 0, hRt3: { h: 6 }, hQ1: 0, hQ3: 0, hRect1: 0, hRect2: 0, hRect3: { s: 5, u: 4.8, q: 12 }, hRP3: { T: 48 },
    hSl1: 0, hSl2: 0, hSl3: { x: 5, h: 6 }, hF3: { a: 10, T: 30 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "median_splitter" });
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
