// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch4_viral_newtools/class6_ch4_pictograph_builder.html ("Pictograph Builder", M2.S12.T12.C50.2D1; the HTML's own id was class6_ch4_pictograph_builder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S12.T12.C50.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Pictograph Builder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Pictograph Builder"></svg>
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
/* Pictograph Builder · M2.S12.T12.C50.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 4 Data Handling and Presentation.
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
var TOOL_ID = "M2.S12.T12.C50.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "ch4:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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


/* ---------------------------------------------------------------- constructions kit (shared by all eight ch 4 tools)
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
// TITLE: Pictograph Builder
// KEY: pictograph_builder
// PICS: hero_pictobuild

/* NCERT Ganita Prakash Grade 6 ch 4 "Data Handling and Presentation", pictographs. Slot M2.S12.T12.C50.2D1, plan v84.
   Learning object: choosing a KEY and turning a table of numbers into rows of symbols and half symbols (number / key = symbols,
   half a key = a half symbol), then checking by multiplying back. Rows of symbols are drawn exactly from the data. Every product,
   leftover and symbol count on the board is computed in code from the table and the key the child picked. */
Object.assign(STR, {
  title: ["Pictograph Builder", "चित्रालेख बनाओ", "ચિત્રાલેખ બનાવો"],
  blurb: ["Pick a key. Drop symbols in the rows. Check.", "संकेत चुनो। पंक्तियों में प्रतीक रखो। जाँचो।", "સંકેત પસંદ કરો. હરોળમાં ચિહ્ન મૂકો. તપાસો."],
  finishTitle: ["Six pictographs built", "छह चित्रालेख बनाए", "છ ચિત્રાલેખ બનાવ્યા"],
  nVill: ["Village {l}", "गाँव {l}", "ગામ {l}"], nShop: ["Shop {l}", "दुकान {l}", "દુકાન {l}"], nClass: ["Class {l}", "कक्षा {l}", "વર્ગ {l}"],
  nStud: ["Students", "विद्यार्थी", "વિદ્યાર્થી"], nBook: ["Books", "किताबें", "પુસ્તકો"],
  uDogs: ["dogs", "कुत्ते", "કૂતરા"], uKites: ["kites", "पतंगें", "પતંગ"], uStud: ["students", "विद्यार्थी", "વિદ્યાર્થી"], uBooks: ["books", "किताबें", "પુસ્તકો"],
  hNum: ["Number", "संख्या", "સંખ્યા"], hPic: ["Pictograph", "चित्रालेख", "ચિત્રાલેખ"], hRes: ["Symbols × key", "प्रतीक × संकेत", "ચિહ્ન × સંકેત"],
  hDiv: ["Number ÷ key", "संख्या ÷ संकेत", "સંખ્યા ÷ સંકેત"],
  keyW: ["Key", "संकेत", "સંકેત"], lgKey: ["Key ({u}):", "संकेत ({u}):", "સંકેત ({u}):"], lgEq: ["= {k}", "= {k}", "= {k}"],
  lgNone: ["pick a key", "संकेत चुनो", "સંકેત પસંદ કરો"], crowdTag: ["Crowded!", "बहुत भीड़!", "બહુ ભીડ!"],
  tb1: ["Draw the dogs of 6 villages. Key: {k}.", "6 गाँवों के कुत्ते बनाओ। संकेत: {k}।", "6 ગામના કૂતરા દોરો. સંકેત: {k}."],
  tb2: ["Draw the kites sold. Key: {k}.", "बिकी पतंगें बनाओ। संकेत: {k}।", "વેચાયેલા પતંગ દોરો. સંકેત: {k}."],
  tb3: ["Draw {n} {u}. Key: {k}.", "{n} {u} बनाओ। संकेत: {k}।", "{n} {u} દોરો. સંકેત: {k}."],
  tb4: ["Show {n} {u}. Key: {k}. Get as near as you can.", "{n} {u} दिखाओ। संकेत: {k}। जितना पास हो सके।", "{n} {u} બતાવો. સંકેત: {k}. બને તેટલા નજીક."],
  tb5: ["Draw the pictograph. Your key: {k}.", "चित्रालेख बनाओ। तुम्हारा संकेत: {k}।", "ચિત્રાલેખ બનાવો. તમારો સંકેત: {k}."],
  tKey: ["Pick a key that suits {l}.", "{l} के लिए अच्छा संकेत चुनो।", "{l} માટે સારો સંકેત પસંદ કરો."],
  pOne: ["How many dogs are in village {l}?", "गाँव {l} में कितने कुत्ते हैं?", "ગામ {l} માં કેટલા કૂતરા છે?"],
  pHalf: ["What does a half symbol stand for?", "आधा प्रतीक कितने को दिखाता है?", "અડધું ચિહ્ન કેટલાને બતાવે?"],
  pKeyN: ["With key {k}, how many symbols show {n}?", "संकेत {k} से {n} के लिए कितने प्रतीक?", "સંકેત {k} થી {n} માટે કેટલાં ચિહ્ન?"],
  pWhy: ["Why is key {k} a poor choice for {n}?", "{n} के लिए संकेत {k} अच्छा क्यों नहीं?", "{n} માટે સંકેત {k} સારો કેમ નથી?"],
  oLeft: ["{d} left over", "{d} बच जाते हैं", "{d} વધે છે"], oMany: ["Too many symbols", "बहुत सारे प्रतीक", "ઘણાં બધાં ચિહ્ન"], oFine: ["Nothing is wrong", "कुछ गलत नहीं", "કંઈ ખોટું નથી"],
  sayBuild: ["Pick a key, then add symbols to each row.", "संकेत चुनो, फिर हर पंक्ति में प्रतीक रखो।", "સંકેત પસંદ કરો, પછી દરેક હરોળમાં ચિહ્ન મૂકો."],
  sayKey: ["Tap each key. See what it leaves over.", "हर संकेत दबाओ। देखो क्या बचता है।", "દરેક સંકેત દબાવો. શું વધે છે તે જુઓ."],
  sayPick: ["Look at your pictograph. Pick an answer.", "अपना चित्रालेख देखो। उत्तर चुनो।", "તમારો ચિત્રાલેખ જુઓ. જવાબ પસંદ કરો."],
  gKey: ["Pick a key first.", "पहले संकेत चुनो।", "પહેલાં સંકેત પસંદ કરો."],
  gCrowd: ["Too crowded! Try a bigger key.", "बहुत भीड़! बड़ा संकेत चुनो।", "બહુ ભીડ! મોટો સંકેત પસંદ કરો."],
  gFull: ["This row is full. Try a bigger key.", "यह पंक्ति भर गई। बड़ा संकेत चुनो।", "આ હરોળ ભરાઈ ગઈ. મોટો સંકેત પસંદ કરો."],
  gHalf: ["One half symbol is enough.", "एक आधा प्रतीक काफ़ी है।", "એક અડધું ચિહ્ન પૂરતું છે."],
  gDrop: ["Drop the symbol on a row.", "प्रतीक को पंक्ति पर छोड़ो।", "ચિહ્નને હરોળ પર છોડો."],
  kFit: ["Key {k} fits every number.", "संकेत {k} हर संख्या पर ठीक है।", "સંકેત {k} દરેક સંખ્યાને બંધબેસે છે."],
  kLeft: ["Key {k} leaves {d} over on {n}.", "संकेत {k}: {n} में {d} बचते हैं।", "સંકેત {k}: {n} માં {d} વધે છે."],
  rBuild: ["All rows match the table!", "सारी पंक्तियाँ तालिका से मिलती हैं!", "બધી હરોળ કોષ્ટક સાથે મળે છે!"],
  rNear: ["{p} is nearest. {d} cannot be shown.", "{p} सबसे पास है। {d} नहीं दिखते।", "{p} સૌથી નજીક છે. {d} બતાવી ન શકાય."],
  rKey: ["Key {k} works for every number!", "संकेत {k} हर संख्या के लिए ठीक है!", "સંકેત {k} દરેક સંખ્યા માટે બરાબર!"],
  rPick1: ["Yes! {s} × {k} = {p}.", "सही! {s} × {k} = {p}।", "સાચું! {s} × {k} = {p}."],
  rPickH: ["Yes! Half of {k} is {h}.", "सही! {k} का आधा {h} है।", "સાચું! {k} નો અડધો {h} છે."],
  rPickK: ["Yes! {n} ÷ {k} = {s} symbols.", "सही! {n} ÷ {k} = {s} प्रतीक।", "સાચું! {n} ÷ {k} = {s} ચિહ્ન."],
  rPickW: ["Yes! {n} ÷ {k} leaves {d} over.", "सही! {n} ÷ {k} में {d} बचते हैं।", "સાચું! {n} ÷ {k} માં {d} વધે છે."],
  mKey: ["The card says key {k}. Change the key.", "कार्ड में संकेत {k} है। संकेत बदलो।", "કાર્ડમાં સંકેત {k} છે. સંકેત બદલો."],
  mRow: ["{n}: {s} × {k} = {p}, not {t}.", "{n}: {s} × {k} = {p}, {t} नहीं।", "{n}: {s} × {k} = {p}, {t} નહીં."],
  mNear: ["Which is nearer to {t}: {a} or {b}?", "{t} के पास कौन-सा है: {a} या {b}?", "{t} ની નજીક કયું: {a} કે {b}?"],
  mKeyBad: ["Key {k} does not fit every number.", "संकेत {k} हर संख्या पर ठीक नहीं।", "સંકેત {k} દરેક સંખ્યાને બંધબેસતો નથી."],
  mPick: ["Look at your pictograph again.", "अपना चित्रालेख फिर देखो।", "તમારો ચિત્રાલેખ ફરી જુઓ."],
  aBuild: ["Here are the symbols for each row.", "हर पंक्ति के प्रतीक यहाँ हैं।", "દરેક હરોળનાં ચિહ્ન આ રહ્યાં."],
  aKey: ["Key {k} fits all the numbers.", "संकेत {k} सब संख्याओं पर ठीक है।", "સંકેત {k} બધી સંખ્યાને બંધબેસે છે."],
  aPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hB1: ["Pick key {k} first. Then fill each row.", "पहले संकेत {k} चुनो। फिर पंक्तियाँ भरो।", "પહેલાં સંકેત {k} પસંદ કરો. પછી હરોળ ભરો."],
  hB2: ["Number ÷ key = symbols. Half a key = ½.", "संख्या ÷ संकेत = प्रतीक। आधा संकेत = ½।", "સંખ્યા ÷ સંકેત = ચિહ્ન. અડધો સંકેત = ½."],
  hB3: ["{n}: {t} ÷ {k} = {s}. Place {s}.", "{n}: {t} ÷ {k} = {s}। {s} रखो।", "{n}: {t} ÷ {k} = {s}. {s} મૂકો."],
  hK1: ["Which key divides most of the numbers?", "कौन-सा संकेत अधिकतर संख्याओं को बाँटे?", "કયો સંકેત મોટાભાગની સંખ્યાને ભાગે?"],
  hK2: ["A leftover must be none, or half a key.", "जो बचे वह शून्य या आधा संकेत हो।", "વધેલું શૂન્ય કે અડધો સંકેત હોય."],
  hK3: ["Try 5, then 10. Check every number.", "5 आज़माओ, फिर 10। हर संख्या जाँचो।", "5 અજમાવો, પછી 10. દરેક સંખ્યા તપાસો."],
  hP1: ["Look at the pictograph and its key.", "चित्रालेख और उसका संकेत देखो।", "ચિત્રાલેખ અને તેનો સંકેત જુઓ."],
  hP2: ["What is one whole symbol worth?", "एक पूरा प्रतीक कितने का है?", "એક પૂરું ચિહ્ન કેટલાનું છે?"],
  hPm: ["{s} symbols × {k} = ?", "{s} प्रतीक × {k} = ?", "{s} ચિહ્ન × {k} = ?"],
  hPh: ["A whole symbol is {k}. Half of {k}?", "पूरा प्रतीक {k}। {k} का आधा?", "પૂરું ચિહ્ન {k}. {k} નો અડધો?"],
  hPk: ["{n} ÷ {k} = ?", "{n} ÷ {k} = ?", "{n} ÷ {k} = ?"],
  hPw: ["{n} ÷ {k} = {q}. How many are left?", "{n} ÷ {k} = {q}। कितने बचे?", "{n} ÷ {k} = {q}. કેટલા વધ્યા?"],
  w1: ["Symbols = number ÷ key.", "प्रतीक = संख्या ÷ संकेत।", "ચિહ્ન = સંખ્યા ÷ સંકેત."],
  w2: ["A half symbol shows half a key.", "आधा प्रतीक आधा संकेत दिखाता है।", "અડધું ચિહ્ન અડધો સંકેત બતાવે છે."],
  w3: ["Check: symbols × key = the number.", "जाँच: प्रतीक × संकेत = संख्या।", "તપાસ: ચિહ્ન × સંકેત = સંખ્યા."],
  wN1: ["{n} ÷ {k} = {q}, with {d} left over.", "{n} ÷ {k} = {q}, {d} बचते हैं।", "{n} ÷ {k} = {q}, {d} વધે છે."],
  wN2: ["Half a key is {h}, and {d} is not {h}.", "आधा संकेत {h} है, {d} नहीं।", "અડધો સંકેત {h} છે, {d} નહીં."],
  wN3: ["So key {k} is a poor choice for {n}.", "इसलिए {n} के लिए संकेत {k} अच्छा नहीं।", "તેથી {n} માટે સંકેત {k} સારો નથી."],
  wK1: ["Keys 5 and 10 fit 20, 30 and 45.", "संकेत 5 और 10, 20, 30 और 45 पर ठीक हैं।", "સંકેત 5 અને 10, 20, 30 અને 45 ને બંધબેસે છે."],
  wK2: ["Key 15 leaves 5 over on 20: not half of 15.", "संकेत 15 से 20 में 5 बचते हैं: 15 का आधा नहीं।", "સંકેત 15 થી 20 માં 5 વધે છે: 15 નો અડધો નથી."],
  noteEq: ["Matches the table: {n}", "तालिका से मेल: {n}", "કોષ્ટક સાથે મેળ: {n}"],
  noteNeq: ["Table says {n}, symbols show {p}", "तालिका {n}, प्रतीक {p}", "કોષ્ટક {n}, ચિહ્ન {p}"],
  nFit0: ["No leftover", "कुछ नहीं बचता", "કંઈ વધતું નથી"],
  nFitH: ["Half a key left: add a half symbol", "आधा संकेत बचा: आधा प्रतीक रखो", "અડધો સંકેત વધ્યો: અડધું ચિહ્ન મૂકો"],
  nBad: ["{d} left over: not half of {k}", "{d} बचे: {k} का आधा नहीं", "{d} વધ્યા: {k} નો અડધો નથી"]
});

/* Six cards = the plan's six tool_questions. hint = most symbol slots the correct key needs; the row holds capOf(r) slots, more is "crowded". */
var KEYS = [1, 2, 5, 10, 100];
var RR = [
  { steps: ["build", "pick"], u: "uDogs", g: "dog", nm: "nVill", ls: ["A", "B", "C", "D", "E", "F"], nums: [18, 36, 12, 48, 18, 24], key: 6, keys: [1, 2, 5, 6, 10, 100], tk: "tb1", hint: 8, pk: { q: "pOne", kind: "mult", row: 3 } },
  { steps: ["build", "pick"], u: "uKites", g: "kite", nm: "nShop", ls: ["A", "B", "C"], nums: [250, 300, 100], key: 100, keys: KEYS, tk: "tb2", hint: 3, pk: { q: "pHalf", kind: "half" } },
  { steps: ["build", "pick"], u: "uStud", g: "kid", nm: "nStud", ls: [""], nums: [25], key: 10, keys: KEYS, tk: "tb3", hint: 3, pk: { q: "pKeyN", kind: "keyn", k2: 5, o: ["25", "5", "20"] } },
  { steps: ["build", "pick"], u: "uStud", g: "kid", nm: "nStud", ls: [""], nums: [33], key: 10, keys: KEYS, tk: "tb4", hint: 4, near: true, pk: { q: "pWhy", kind: "why" } },
  { steps: ["key", "build"], u: "uStud", g: "kid", nm: "nClass", ls: ["A", "B", "C"], nums: [20, 30, 45], key: null, keys: [1, 2, 5, 10, 15, 100], tk: "tb5", hint: 9 },
  { steps: ["build", "pick"], u: "uBooks", g: "book", nm: "nBook", ls: [""], nums: [7], key: 2, keys: KEYS, tk: "tb3", hint: 4, pk: { q: "pKeyN", kind: "keyn", k2: 1, o: ["3½", "7", "14"] } }
];
var GCOL = { dog: C.purple, kite: C.coral, kid: C.accent, book: C.good };
var G = { ax: 0, axE: 0, y0: 0, rowH: 0, n: 0 }, HCN = 0;

/* ---- the maths: all from the table and the key ---- */
function capOf(r) { return Math.max(r.hint + 1, 6); }
function fits(n, k) { var m = n % k; return m === 0 || m * 2 === k; }
function slotsOf(n, k) { return Math.floor(n / k) + ((n % k) * 2 === k ? 1 : 0); }
function crowded(r, k) { return r.nums.some(function (n) { return slotsOf(n, k) > capOf(r); }); }
function keyGood(r, k) { return k != null && r.nums.every(function (n) { return fits(n, k); }) && !crowded(r, k); }
function wantOf(r, k, i) { var m = Math.round(r.nums[i] / (k / 2)); return { f: Math.floor(m / 2), h: m % 2 }; }
function symTxt(f, h) { return (f || h) ? (f ? String(f) : "") + (h ? "½" : "") : "0"; }
function prodOf(row, k) { return (row.f + row.h / 2) * k; }
function reqKey(r, w) { return r.key || w.kk; }
function nameOf(r, i) { return tr(r.nm, { l: r.ls[i] }); }
function unitOf(r) { return tr(r.u); }
function firstOff(r, w) {
  var k = reqKey(r, w), i, q; if (k == null) return 0;
  for (i = 0; i < r.nums.length; i++) { q = wantOf(r, k, i); if (w.rows[i].f !== q.f || w.rows[i].h !== q.h) return i; }
  return 0;
}
function keyNote(r, k) {
  if (crowded(r, k)) return tr("gCrowd");
  var i; for (i = 0; i < r.nums.length; i++) if (!fits(r.nums[i], k)) return tr("kLeft", { k: k, d: r.nums[i] % k, n: r.nums[i] });
  return tr("kFit", { k: k });
}
function gentle(text) { sfx.miss(); say(text, "miss"); }   /* a refused action or a warning: no try is used, no first-time star is lost */
function rowAt(x, y) {
  if (x < G.ax - 8 || x > G.axE + 8) return -1;
  var i = Math.floor((y - G.y0) / G.rowH); return i >= 0 && i < G.n ? i : -1;
}
function setKey(k) {
  var w = S.w, r = roundOf(); w.key = k; w.judged = null; sfx.tick();
  say(keyNote(r, k), "info");
}
function addSym(i, kind) {
  var w = S.w, r = roundOf(), row = w.rows[i], k, j, cap = capOf(r);
  if (w.key == null) { gentle(tr("gKey")); return; }
  if (kind === "h" && row.h) { gentle(tr("gHalf")); return; }
  if (row.f + row.h >= cap) { gentle(tr("gFull")); return; }
  if (kind === "h") row.h = 1; else row.f++;
  w.judged = null; w.act = i; sfx.pop();
  k = w.key;
  if (prodOf(row, k) === r.nums[i]) for (j = 1; j < r.nums.length; j++) { var q = (i + j) % r.nums.length; if (prodOf(w.rows[q], k) !== r.nums[q]) { w.act = q; break; } }
}
function undoSym() {
  var w = S.w, i = w.act, row = w.rows[i], q;
  if (!row.f && !row.h) { for (q = w.rows.length - 1; q >= 0; q--) if (w.rows[q].f || w.rows[q].h) { i = q; row = w.rows[q]; break; } }
  if (row.h) row.h = 0; else if (row.f) row.f--; else return;
  w.judged = null; w.act = i; sfx.tick();
}
function pickOf(r) {   /* the multiple-choice question after the build, all numbers computed */
  var p = r.pk, k = r.key, n, s, d;
  if (p.kind === "mult") { n = r.nums[p.row]; s = n / k; return { opts: [String(s), String(n), String(s + k)], ans: String(n), par: { l: r.ls[p.row] }, s: symTxt(s, 0), k: k, p: n, hs: [s, k] }; }
  if (p.kind === "half") return { opts: [String(k), String(k / 2), String(k / 4)], ans: String(k / 2), par: {}, k: k, h: k / 2 };
  if (p.kind === "keyn") { n = r.nums[0]; s = n / p.k2; return { opts: p.o, ans: String(s), par: { k: p.k2, n: n }, n: n, k: p.k2, s: s }; }
  { n = r.nums[0]; d = n % k; return { opts: [tr("oMany"), tr("oLeft", { d: d }), tr("oFine")], ans: tr("oLeft", { d: d }), par: { k: k, n: n }, n: n, k: k, d: d, q: Math.floor(n / k) }; }
}
function rowLayout() { return G; }

/* ---- drawing ---- */
function glyph(g, kind, cx, cy, d, half, op, col) {
  var s = d / 100, gg = grp(g, { transform: "translate(" + cx.toFixed(1) + "," + cy.toFixed(1) + ") scale(" + s.toFixed(3) + ")", opacity: op == null ? null : op, "pointer-events": "none" });
  var c = col || GCOL[kind], body = gg;
  if (half) {
    var id = "hc" + (HCN++), cp = el("clipPath", { id: id }, gg); el("rect", { x: -70, y: -70, width: 70, height: 140 }, cp);
    el("circle", { cx: 0, cy: 0, r: 50, fill: "none", stroke: "#B8C4D4", "stroke-width": 5, "stroke-dasharray": "9 8" }, gg);
    body = grp(gg, { "clip-path": "url(#" + id + ")" });
  }
  if (kind === "dog") {
    el("ellipse", { cx: 0, cy: 16, rx: 29, ry: 23, fill: c }, body);
    [[-34, -8, 11], [-12, -31, 12], [12, -31, 12], [34, -8, 11]].forEach(function (t) { el("circle", { cx: t[0], cy: t[1], r: t[2], fill: c }, body); });
  } else if (kind === "kite") {
    el("path", { d: "M0 -48 L31 -10 L0 28 L-31 -10 Z", fill: c, stroke: c, "stroke-width": 4, "stroke-linejoin": "round" }, body);
    el("path", { d: "M0 -48 L0 28 M-31 -10 L31 -10", stroke: "#fff", "stroke-width": 4, fill: "none" }, body);
    el("path", { d: "M0 28 Q-14 38 0 44 Q14 50 0 58", stroke: c, "stroke-width": 5, fill: "none", "stroke-linecap": "round" }, body);
  } else if (kind === "kid") {
    el("circle", { cx: 0, cy: -24, r: 19, fill: c }, body);
    el("path", { d: "M-32 46 Q-32 2 0 2 Q32 2 32 46 Z", fill: c }, body);
  } else {
    el("path", { d: "M-46 -28 L-3 -17 L-3 36 L-46 25 Z", fill: c, stroke: c, "stroke-width": 4, "stroke-linejoin": "round" }, body);
    el("path", { d: "M46 -28 L3 -17 L3 36 L46 25 Z", fill: c, stroke: c, "stroke-width": 4, "stroke-linejoin": "round" }, body);
    el("path", { d: "M-36 -8 L-12 -2 M-36 8 L-12 14 M36 -8 L12 -2 M36 8 L12 14", stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round", fill: "none" }, body);
  }
}
function crossMark(g, cx, cy, s, col) { el("path", { d: "M" + (cx - s) + " " + (cy - s) + " L" + (cx + s) + " " + (cy + s) + " M" + (cx + s) + " " + (cy - s) + " L" + (cx - s) + " " + (cy + s), stroke: col, "stroke-width": 6, "stroke-linecap": "round" }, g); }
function trayItem(g, name, x, y, half, on) {
  var h = grp(g, { "data-drag": name, opacity: on ? null : 0.42, style: "cursor:grab" });
  el("rect", { x: x, y: y, width: TOUCH, height: TOUCH, rx: 22, fill: "#fff", stroke: C.accent, "stroke-width": 3.5 }, h);
  glyph(h, roundOf().g, x + TOUCH / 2, y + 40, 54, half);
  txt(h, half ? "½" : "1", x + TOUCH / 2, y + 96, { size: "micro", anchor: "middle", fill: C.accentDark });
  return h;
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { key: null, kk: null, rows: r.nums.map(function () { return { f: 0, h: 0 }; }), act: 0, drag: null, judged: null }; },
  task: function (r, id, w) {
    if (id === "key") return tr("tKey", { l: r.nums.join(", ") });
    if (id === "build") return tr(r.tk, { k: reqKey(r, w), n: r.nums[0], u: unitOf(r) });
    return tr(r.pk.q, pickOf(r).par);
  },
  say: function (r, id) { return id === "key" ? tr("sayKey") : id === "build" ? tr("sayBuild") : tr("sayPick"); },
  ready: function (r, id, w) {
    if (id === "key") return w.key != null;
    return w.key != null && w.rows.some(function (q) { return q.f || q.h; });
  },
  judge: function (r, id, w) {
    if (id === "key") return keyGood(r, w.key) ? null : { kind: "key" };
    var k = reqKey(r, w), i, q, bad = null;
    w.judged = w.rows.map(function (row, ii) { q = wantOf(r, k, ii); return w.key === k && row.f === q.f && row.h === q.h; });
    if (w.key !== k) { w.judged = null; return { kind: "key" }; }
    for (i = 0; i < w.judged.length; i++) if (!w.judged[i]) { bad = { kind: "row", i: i }; break; }
    return bad;
  },
  reveal: function (r, id, w) {
    if (id === "key") { var q; for (q = 0; q < r.keys.length; q++) if (keyGood(r, r.keys[q])) { w.key = r.keys[q]; break; } w.kk = w.key; return; }
    var k = reqKey(r, w); w.key = k;
    w.rows = r.nums.map(function (n, i) { return wantOf(r, k, i); }); w.judged = w.rows.map(function () { return true; }); w.act = 0;
  },
  onStep: function (r, id, w) { if (id === "build" && r.steps[0] === "key") { w.kk = w.key; w.act = 0; } },
  pick: function (r) { var p = pickOf(r); return { opts: p.opts, ans: p.ans }; },
  truth: function (r) {
    if (r.pk) return pickOf(r).ans;
    var w = S.w; return w.rows.map(function (row) { return symTxt(row.f, row.h); }).join(", ") + " × " + w.key;
  },
  msg: function (r, id, kind, j) {
    var w = S.w, p;
    if (id === "key") return kind === "right" ? tr("rKey", { k: w.key }) : kind === "ans" ? tr("aKey", { k: w.key }) : (crowded(r, w.key) ? tr("gCrowd") : tr("mKeyBad", { k: w.key }));
    if (id === "build") {
      var k = reqKey(r, w), n = r.nums[0];
      if (kind === "right") return r.near ? tr("rNear", { p: prodOf(w.rows[0], k), d: n % k }) : tr("rBuild");
      if (kind === "ans") return tr("aBuild");
      if (j && j.kind === "key") return tr("mKey", { k: k });
      var i = j ? j.i : 0;
      if (r.near) return tr("mNear", { t: n, a: Math.floor(n / k) * k, b: Math.floor(n / k) * k + k / 2 });
      return tr("mRow", { n: nameOf(r, i), s: symTxt(w.rows[i].f, w.rows[i].h), k: k, p: prodOf(w.rows[i], k), t: r.nums[i] });
    }
    p = pickOf(r);
    if (kind === "miss") return tr("mPick");
    if (kind === "ans") return tr("aPick");
    var pk = r.pk.kind;
    return pk === "mult" ? tr("rPick1", { s: p.s, k: p.k, p: p.p }) : pk === "half" ? tr("rPickH", { k: p.k, h: p.h })
      : pk === "keyn" ? tr("rPickK", { n: p.n, k: p.k, s: p.s }) : tr("rPickW", { n: p.n, k: p.k, d: p.d });
  },
  hints: function (r, id, w) {
    if (id === "key") return [tr("hK1"), tr("hK2"), tr("hK3")];
    if (id === "build") {
      var k = reqKey(r, w), i = firstOff(r, w), q = wantOf(r, k, i), n = r.nums[0];
      if (r.near) return [tr("hB1", { k: k }), tr("hB2"), tr("mNear", { t: n, a: Math.floor(n / k) * k, b: Math.floor(n / k) * k + k / 2 })];
      return [tr("hB1", { k: k }), tr("hB2"), tr("hB3", { n: nameOf(r, i), t: r.nums[i], k: k, s: symTxt(q.f, q.h) })];
    }
    var p = pickOf(r), kd = r.pk.kind;
    return [tr("hP1"), tr("hP2"), kd === "mult" ? tr("hPm", { s: p.s, k: p.k }) : kd === "half" ? tr("hPh", { k: p.k }) : kd === "keyn" ? tr("hPk", { n: p.n, k: p.k })
      : tr("hPw", { n: p.n, k: p.k, q: p.q })];
  },
  working: function (r) {
    if (r.near) { var n = r.nums[0], k = r.key; return [tr("wN1", { n: n, k: k, q: Math.floor(n / k), d: n % k }), tr("wN2", { h: k / 2, d: n % k }), tr("wN3", { k: k, n: n })]; }
    if (!r.key) return [tr("wK1"), tr("wK2"), tr("w3")];
    return [tr("w1"), tr("w2"), tr("w3")];
  },
  snap: function (r, w, id) {
    return { cardIndex: S.i, key: w.key, symbolsPlaced: w.rows.map(function (q) { return q.f + q.h / 2; }), rows: w.rows.map(function (q, i) { return { name: nameOf(r, i), full: q.f, half: q.h, table: r.nums[i] }; }) };
  },
  solve: function (r, id, w) { this.reveal(r, id, w); w.judged = null; },
  wrong: function (r, id, w) {
    if (id === "key") { w.key = 1; return; }
    var k = reqKey(r, w), q = wantOf(r, k, 0); w.key = k;
    w.rows = r.nums.map(function (n, i) { return { f: 0, h: 0 }; });
    w.rows[0] = r.near ? { f: 0, h: 1 } : { f: q.f + 1, h: 0 };
    w.judged = null;
  },
  introArt: function (g, x, y, w, h) {
    var i, j; for (i = 0; i < 3; i++) for (j = 0; j < 3 + (i % 2); j++) glyph(g, ["dog", "kite", "kid"][i], x + 90 + j * 74, y + 70 + i * 100, 60, false);
  },
  geo: function () { return { ax: G.ax, axE: G.axE, y0: G.y0, rowH: G.rowH, n: G.n, full: G.full, half: G.half, undo: G.undo, cap: capOf(roundOf()), rows: S.w.rows, key: S.w.key }; },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), d, ri;
    if (id !== "build") return;
    if (kind === "down") {
      if (name === "full" || name === "half") { if (w.key == null) { gentle(tr("gKey")); return; } w.drag = { k: name === "half" ? "h" : "f", x: x, y: y }; }
    } else if (kind === "move") { if (w.drag) { w.drag.x = x; w.drag.y = y; } }
    else if (kind === "cancel") w.drag = null;
    else if (kind === "up") {
      d = w.drag; w.drag = null;
      if (d) { if (!moved) addSym(w.act, d.k); else { ri = rowAt(x, y); if (ri < 0) gentle(tr("gDrop")); else { w.act = ri; addSym(ri, d.k); } } }
      else if (!moved && name === "") { ri = rowAt(x, y); if (ri >= 0) { w.act = ri; sfx.tick(); } }
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), keyStep = id === "key", build = id === "build", n = r.nums.length, i, j;
    var px = bw - 390, ax = 46, axE = pk ? bw - 44 : px - 24, aw = axE - ax, gap = 12, hb = 70;
    var nm = r.nums.map(function (v, q) { return nameOf(r, q); });
    var nameW = clampN(Math.max.apply(null, nm.map(function (s) { return measure(s, T.micro); })) + 14, 110, 210), numW = 112, resW = 300;
    var numX = ax + nameW + gap + numW / 2, symX = ax + nameW + gap + numW + gap, symW = aw - nameW - numW - resW - 3 * gap, resX = symX + symW + gap;
    var y0 = 86, legTop = bh - 96, rowsH = legTop - 10 - y0, rowH = Math.min(n === 1 ? 150 : 116, rowsH / n), tall = rowH >= 84;
    var cap = capOf(r), pitch = Math.min(symW / cap, rowH - 8, 72), dd = Math.min(pitch - 5, 72), key = w.key, kShown = pk ? r.key : key;
    G.ax = ax; G.axE = axE; G.y0 = y0; G.rowH = rowH; G.n = n; HCN = 0;
    /* column heads */
    txt(g, tr("hNum"), numX, hb, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: numW + 40, sizes: ["micro"] });
    txt(g, tr("hPic"), symX, hb, { size: "micro", weight: REG, fill: C.inkSoft, maxw: symW, sizes: ["micro"] });
    txt(g, tr(keyStep ? "hDiv" : "hRes"), resX, hb, { size: "micro", weight: REG, fill: C.inkSoft, maxw: resW, sizes: ["micro"] });
    for (i = 0; i < n; i++) {
      var ry = y0 + i * rowH, cy = ry + rowH / 2, act = build && i === w.act && !S.closed, over = !!(w.drag && rowAt(w.drag.x, w.drag.y) === i), f = 0, h = 0, ghost = false, note = "", noteCol = C.inkSoft, line1 = "", col1 = C.ink, mark = 0;
      var row = w.rows[i], nn = r.nums[i];
      el("rect", { x: ax, y: ry + 3, width: aw, height: rowH - 6, rx: 14, fill: act || over ? C.warmPale : "#fff", stroke: over ? C.accent : act ? C.warm : C.hair, "stroke-width": over || act ? 4 : 2.5 }, g);
      if (keyStep) {
        if (key != null) {
          var wt = wantOf(r, key, i), fi = fits(nn, key), q0 = Math.floor(nn / key), rem = nn % key; f = wt.f; h = wt.h; ghost = true;
          if (f + h > cap) { f = cap; h = 0; }
          line1 = nn + " ÷ " + key + " = " + (fi ? symTxt(q0, rem ? 1 : 0) : String(q0)); col1 = fi ? C.ink : C.warmDark;
          note = rem === 0 ? tr("nFit0") : fi ? tr("nFitH") : tr("nBad", { d: rem, k: key }); noteCol = fi ? C.goodDark : C.warmDark;
        }
      } else {
        f = pk ? wantOf(r, r.key, i).f : row.f; h = pk ? wantOf(r, r.key, i).h : row.h;
        if (kShown != null && (f || h)) {
          var pr = prodOf({ f: f, h: h }, kShown);
          line1 = symTxt(f, h) + " × " + kShown + " = " + fmt(pr); col1 = C.ink;
          if (w.judged && w.judged[i] != null) { col1 = w.judged[i] ? C.goodDark : C.coralDark; mark = w.judged[i] ? 1 : -1; }
          if (tall && !pk) {
            if (r.near && (f || h)) { note = pr === nn ? tr("noteEq", { n: nn }) : tr("noteNeq", { n: nn, p: fmt(pr) }); noteCol = pr === nn ? C.goodDark : C.warmDark; }
            else if (w.judged && w.judged[i] != null) { note = w.judged[i] ? tr("noteEq", { n: nn }) : tr("noteNeq", { n: nn, p: fmt(pr) }); noteCol = w.judged[i] ? C.goodDark : C.warmDark; }
          }
          if (r.near) { col1 = pr === nn ? C.goodDark : C.warmDark; mark = 0; }
          if (pk && r.near && tall) { note = tr("noteNeq", { n: nn, p: fmt(pr) }); noteCol = C.warmDark; }
        }
      }
      if (!tall) note = "";
      var yl = note ? cy - rowH * 0.12 : cy;
      txt(g, nm[i], ax + 14, yl + 11, { size: "micro", maxw: nameW - 10, sizes: ["micro"] });
      txt(g, String(nn), numX, yl + 11, { size: "micro", anchor: "middle" });
      for (j = 0; j < f + h; j++) glyph(g, r.g, symX + pitch * (j + 0.5), yl, note ? Math.min(dd, rowH * 0.46) : dd, j >= f, ghost ? 0.5 : null);
      if (line1) txt(g, line1, resX, yl + 11, { size: "micro", fill: col1, maxw: resW - 40, sizes: ["micro"] });
      if (mark > 0) tickMark(g, resX + resW - 14, yl, 22, C.good); else if (mark < 0) crossMark(g, resX + resW - 14, yl, 10, C.coral);
      if (note) txt(g, note, symX, cy + rowH / 2 - 20, { size: "micro", weight: REG, fill: noteCol, maxw: aw - nameW - numW - 2 * gap - 20, sizes: ["micro"] });
    }
    /* the key legend and the crowded tag */
    var ly = legTop + 28, lx = ax + 14;
    var lgk = tr("lgKey", { u: unitOf(r) }); txt(g, lgk, lx, ly + 11, { size: "micro" }); lx += measure(lgk, T.micro) + 14;
    if (kShown == null) txt(g, tr("lgNone"), lx, ly + 11, { size: "micro", weight: REG, fill: C.inkSoft });
    else {
      var t1 = tr("lgEq", { k: kShown }), t2 = tr("lgEq", { k: fmt(kShown / 2, 1) });
      glyph(g, r.g, lx + 22, ly, 44, false); lx += 56; txt(g, t1, lx, ly + 11, { size: "micro", weight: REG }); lx += measure(t1, T.micro, REG) + 34;
      glyph(g, r.g, lx + 22, ly, 44, true); lx += 56; txt(g, t2, lx, ly + 11, { size: "micro", weight: REG });
    }
    if (!pk && key != null && crowded(r, key)) chip(g, axE - 100, ly, tr("crowdTag"), { size: "micro", fill: C.warmPale, stroke: C.warm, ink: C.warmDark, minw: 190 });
    /* the control panel: key picker, then the tray (handles are drawn LAST so nothing sits on top of them) */
    if (!pk) {
      var locked = build && r.steps[0] === "key", cols = 3, cw = 104, cg = 12, gx = px + (350 - (cols * cw + (cols - 1) * cg)) / 2, rows = Math.ceil(r.keys.length / cols);
      txt(g, tr("keyW"), px + 7, hb, { size: "micro", weight: REG, fill: C.inkSoft });
      r.keys.forEach(function (k, q) {
        var on = key === k, bx = gx + (q % cols) * (cw + cg), by = y0 + Math.floor(q / cols) * (cw + cg);
        bbtn(g, "key:" + k, "key " + k, bx, by, cw, cw, String(k), function () { setKey(k); }, { kind: "ghost", selected: on, size: "prompt", disabled: locked || S.closed, dim: !(on && locked) });
      });
      if (build) {
        var ty = Math.max(y0 + rows * (cw + cg) + 2, bh - 40 - cw - 6), on2 = key != null && !S.closed;
        G.full = [gx + cw / 2, ty + cw / 2]; G.half = [gx + cw + cg + cw / 2, ty + cw / 2]; G.undo = [gx + 2 * (cw + cg) + cw / 2, ty + cw / 2];
        bbtn(g, "undo", "undo", gx + 2 * (cw + cg), ty, cw, cw, tr("undo"), undoSym, { kind: "ghost", size: "label", disabled: S.closed || !w.rows.some(function (q) { return q.f || q.h; }) });
        trayItem(g, "full", gx, ty, false, on2); trayItem(g, "half", gx + cw + cg, ty, true, on2);
      }
    }
    if (w.drag) glyph(g, r.g, w.drag.x, w.drag.y, 64, w.drag.k === "h", 0.85);
  },
  pillKeys: { sayBuild: 0, sayKey: 0, sayPick: 0, gKey: 0, gCrowd: 0, gFull: 0, gHalf: 0, gDrop: 0, kFit: { k: 100 }, kLeft: { k: 100, d: 50, n: 250 }, rBuild: 0, rNear: { p: 35, d: 3 }, rKey: { k: 100 },
    rPick1: { s: 8, k: 6, p: 48 }, rPickH: { k: 100, h: 50 }, rPickK: { n: 25, k: 5, s: "4½" }, rPickW: { n: 33, k: 10, d: 3 }, mKey: { k: 100 }, mRow: { n: "Village A", s: "3½", k: 100, p: 350, t: 250 }, mNear: { t: 33, a: 30, b: 35 },
    mKeyBad: { k: 15 }, mPick: 0, aBuild: 0, aKey: { k: 10 }, aPick: 0, hB1: { k: 100 }, hB2: 0, hB3: { n: "Village A", t: 250, k: 100, s: "2½" }, hK1: 0, hK2: 0, hK3: 0, hP1: 0, hP2: 0,
    hPm: { s: 8, k: 6 }, hPh: { k: 100 }, hPk: { n: 25, k: 5 }, hPw: { n: 33, k: 10, q: 3 } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "pictograph_builder" });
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
