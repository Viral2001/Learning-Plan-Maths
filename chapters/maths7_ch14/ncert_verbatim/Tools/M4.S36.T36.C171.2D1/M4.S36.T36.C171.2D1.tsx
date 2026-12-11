// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch14_viral_newtools/class7_ch14_colour_count_tiler.html ("Colour Count Tiler", M4.S36.T36.C171.2D1; the HTML's own id was class7_ch14_colour_count_tiler).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S36.T36.C171.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Colour Count Tiler board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Colour Count Tiler"></svg>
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
/* Colour Count Tiler · M4.S36.T36.C171.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 14 Constructions and Tilings.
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
var TOOL_ID = "M4.S36.T36.C171.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch14:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Colour Count Tiler
// KEY: colour_count_tiler
// PICS: hero_colour

/* NCERT Ganita Prakash Grade 7 ch 14, "Constructions and Tilings" (slot M4.S36.T36.C171.2D1): colour a region like a chessboard and count.
   Learning object: every 2 x 1 tile covers one white and one black square, so unequal counts mean NO tiling; equal counts do not promise one.
   The plan's Colour button (a toggle) is a STEP/board control instead: pressing it colours the grid once (white corners: (row + column) even is
   white), and two counters then show the white and black squares LEFT, which fall together as tiles are placed. Round 1 has Colour as its own step;
   later action steps carry the same board control; every pick step opens already coloured.
   Rounds follow the plan's six challenges: (1) 5 x 3 minus the top right: remove, colour (7 and 7), tile; (2) minus the middle of row 2: remove,
   tile, pick what each tile covers (1 white + 1 black, read off the child's own tiling); (3) minus the top middle: remove, try, Impossible, pick the
   counts (8 white, 6 black); (4) find another square that makes it impossible (remove one, press Impossible, pick why); (5) 8 x 8 minus two opposite
   corners: remove, decide, pick the counts (32 and 30); (6) 12 squares in rows 2, 2, 4, 4 with L tiles: pick how many, tile (turn the tile), pick
   what an L covers (2 of one colour, 1 of the other: the 2 x 1 rule does not apply).
   Possible vs Impossible comes from an EXACT search on the actual board (broken-profile search over the squares, ccDom; backtracking for the L tiles,
   ccLsearch); the counts come from the board. Impossible on a region that CAN be tiled is refused (counts shown, no solution given); on one that
   cannot, it is accepted with the counts. Tolerance: none, a tile snaps to the square tapped (an L to the square at its bend; a dragged tile to the
   nearest square). A square the round does not ask for is refused (no try used). Nothing sits behind a toggle. */
Object.assign(STR, {
  title: ["Colour Count Tiler", "रंग गिनती टाइलर", "રંગ ગણતરી ટાઇલર"],
  blurb: ["Colour the grid. Count. Tile it, or prove it cannot be.", "ग्रिड को रंगो। गिनो। ढको, या सिद्ध करो कि नहीं ढकेगा।", "ગ્રિડને રંગો. ગણો. ઢાંકો, અથવા સાબિત કરો કે નહીં ઢંકાય."],
  finishTitle: ["Colour counts decide the tiling", "रंगों की गिनती से तय हुई टाइलिंग", "રંગોની ગણતરીથી નક્કી થઈ ટાઇલિંગ"],
  colW: ["Colour", "रंग", "રંગ"], impW: ["Impossible", "असंभव", "અશક્ય"], turnW: ["Turn", "घुमाओ", "ફેરવો"],
  whiteW: ["White: {n}", "सफ़ेद: {n}", "સફેદ: {n}"], blackW: ["Black: {n}", "काले: {n}", "કાળા: {n}"],
  leftW: ["Squares left: {n}", "बचे वर्ग: {n}", "બાકી ચોરસ: {n}"], tilesW: ["Tiles: {n}", "टाइल: {n}", "ટાઇલ: {n}"],
  tilesLW: ["Tiles: {n} of {m}", "टाइल: {m} में से {n}", "ટાઇલ: {m} માંથી {n}"],
  tRem1: ["Remove the top right square.", "ऊपर दाएँ कोने का वर्ग हटाओ।", "ઉપર જમણા ખૂણાનો ચોરસ કાઢો."],
  tRem2: ["Remove the middle square of row 2.", "पंक्ति 2 का बीच का वर्ग हटाओ।", "હરોળ 2 નો વચ્ચેનો ચોરસ કાઢો."],
  tRem3: ["Remove the top middle square.", "ऊपर के बीच का वर्ग हटाओ।", "ઉપરનો વચ્ચેનો ચોરસ કાઢો."],
  tRem5: ["Remove two opposite corners: top left and bottom right.", "आमने-सामने के दो कोने हटाओ: ऊपर बायाँ और नीचे दायाँ।", "સામસામેના બે ખૂણા કાઢો: ઉપર ડાબો અને નીચે જમણો."],
  tColour: ["Press Colour. Count the white and black squares.", "रंग दबाओ। सफ़ेद और काले वर्ग गिनो।", "રંગ દબાવો. સફેદ અને કાળા ચોરસ ગણો."],
  tTile: ["Tile the {n} squares with 2 × 1 tiles. No gaps.", "{n} वर्गों को 2 × 1 टाइल से ढको। खाली जगह नहीं।", "{n} ચોરસને 2 × 1 ટાઇલથી ઢાંકો. ખાલી જગ્યા નહીં."],
  tPickEach: ["What colours does every 2 × 1 tile cover?", "हर 2 × 1 टाइल कौन-से रंग ढकती है?", "દરેક 2 × 1 ટાઇલ કયા રંગ ઢાંકે છે?"],
  tTry: ["Tile these {n} squares. If you cannot, press Impossible.", "इन {n} वर्गों को ढको। न ढकें तो असंभव दबाओ।", "આ {n} ચોરસ ઢાંકો. ન ઢંકાય તો અશક્ય દબાવો."],
  tDecide: ["Can these {n} squares be tiled? Tile them or press Impossible.", "क्या ये {n} वर्ग ढक सकते हैं? ढको या असंभव दबाओ।", "શું આ {n} ચોરસ ઢંકાય? ઢાંકો અથવા અશક્ય દબાવો."],
  tPickCnt: ["How many white and how many black squares are there?", "कितने सफ़ेद और कितने काले वर्ग हैं?", "કેટલા સફેદ અને કેટલા કાળા ચોરસ છે?"],
  tFind: ["Remove one square so the grid cannot be tiled. Then press Impossible.", "एक वर्ग ऐसे हटाओ कि ग्रिड न ढके। फिर असंभव दबाओ।", "એક ચોરસ એવો કાઢો કે ગ્રિડ ન ઢંકાય. પછી અશક્ય દબાવો."],
  tPickWhy: ["Why can this grid not be tiled?", "यह ग्रिड क्यों नहीं ढक सकता?", "આ ગ્રિડ કેમ ઢંકાતી નથી?"],
  tPickL: ["How many L tiles cover these {n} squares?", "इन {n} वर्गों को कितनी L टाइल ढकेंगी?", "આ {n} ચોરસને કેટલી L ટાઇલ ઢાંકશે?"],
  tL: ["Tile the {n} squares with L tiles. Turn them to fit.", "{n} वर्गों को L टाइल से ढको। घुमाकर बैठाओ।", "{n} ચોરસને L ટાઇલથી ઢાંકો. ફેરવીને બેસાડો."],
  tPickLc: ["What colours does one L tile cover?", "एक L टाइल कौन-से रंग ढकती है?", "એક L ટાઇલ કયા રંગ ઢાંકે છે?"],
  oSplit: ["{w} white, {b} black", "{w} सफ़ेद, {b} काले", "{w} સફેદ, {b} કાળા"],
  oDiff: ["Counts differ", "गिनती अलग है", "ગણતરી અલગ છે"], oSame: ["Counts are equal", "गिनती बराबर है", "ગણતરી સરખી છે"],
  oEvenOk: ["{n} is even, so OK", "{n} सम है, चलेगा", "{n} બેકી છે, ચાલે"],
  oL11: ["1 white, 1 black", "1 सफ़ेद, 1 काला", "1 સફેદ, 1 કાળો"], oL21: ["2 of one, 1 of other", "एक के 2, दूसरे का 1", "એકના 2, બીજાનો 1"], oL30: ["All 3 one colour", "तीनों एक रंग के", "ત્રણેય એક રંગના"],
  sayRem: ["Tap the square to remove it.", "उस वर्ग को हटाने के लिए दबाओ।", "ચોરસ કાઢવા તેને ટેપ કરો."],
  sayCol: ["Press the Colour button.", "रंग बटन दबाओ।", "રંગ બટન દબાવો."],
  sayTile: ["Pick a tile. Tap a square or drag it.", "टाइल चुनो। वर्ग दबाओ या खींचो।", "ટાઇલ પસંદ કરો. ચોરસ ટેપ કરો કે ખેંચો."],
  sayTry: ["Try it. Press Impossible if it fails.", "कोशिश करो। न बने तो असंभव दबाओ।", "પ્રયત્ન કરો. ન બને તો અશક્ય દબાવો."],
  sayFind: ["Remove a square. Then press Impossible.", "एक वर्ग हटाओ। फिर असंभव दबाओ।", "એક ચોરસ કાઢો. પછી અશક્ય દબાવો."],
  sayPick: ["Look at the grid. Pick an answer.", "ग्रिड देखो। उत्तर चुनो।", "ગ્રિડ જુઓ. જવાબ પસંદ કરો."],
  sayL: ["Turn the tile. Tap the bend square.", "टाइल घुमाओ। मोड़ वाले वर्ग को दबाओ।", "ટાઇલ ફેરવો. વળાંકવાળો ચોરસ ટેપ કરો."],
  mRemoved: ["Removed. Squares left: {n}", "हटाया। बचे वर्ग: {n}", "કાઢ્યો. બાકી ચોરસ: {n}"],
  mBack: ["Put back. Squares left: {n}", "वापस रखा। बचे वर्ग: {n}", "પાછો મૂક્યો. બાકી ચોરસ: {n}"],
  mNot: ["That is not the square asked for.", "यह माँगा गया वर्ग नहीं है।", "આ માંગેલો ચોરસ નથી."],
  mNeedRem: ["First remove one square.", "पहले एक वर्ग हटाओ।", "પહેલાં એક ચોરસ કાઢો."],
  mOther: ["Find a different square this time.", "इस बार दूसरा वर्ग ढूँढो।", "આ વખતે બીજો ચોરસ શોધો."],
  mColoured: ["Coloured! White {w}, black {b}.", "रंग दिया! सफ़ेद {w}, काले {b}।", "રંગ્યું! સફેદ {w}, કાળા {b}."],
  mPlaced: ["Placed. Squares left: {n}", "रख दी। बचे वर्ग: {n}", "મૂકી. બાકી ચોરસ: {n}"],
  mAll: ["All covered! Press Check.", "सब ढक गया! जाँचें दबाओ।", "બધું ઢંકાયું! તપાસો દબાવો."],
  mOff: ["That tile runs off the grid.", "यह टाइल ग्रिड से बाहर जाती है।", "આ ટાઇલ ગ્રિડની બહાર જાય છે."],
  mOver: ["Tiles cannot overlap.", "टाइल एक-दूसरे पर नहीं चढ़ सकतीं।", "ટાઇલ એકબીજી પર ચઢી શકે નહીં."],
  mGap: ["That square is removed.", "वह वर्ग हटाया हुआ है।", "તે ચોરસ કાઢેલો છે."],
  mEqual: ["Counts are equal. Try harder to tile.", "गिनती बराबर है। ढकने की और कोशिश करो।", "ગણતરી સરખી છે. ઢાંકવા વધુ પ્રયત્ન કરો."],
  mClaim: ["Impossible! White {w}, black {b}.", "असंभव! सफ़ेद {w}, काले {b}।", "અશક્ય! સફેદ {w}, કાળા {b}."],
  mClaimEq: ["Equal counts, yet it cannot be tiled.", "गिनती बराबर, फिर भी नहीं ढकेगा।", "ગણતરી સરખી, છતાં નહીં ઢંકાય."],
  rRem: ["Removed! {n} squares to tile.", "हटाया! ढकने को {n} वर्ग।", "કાઢ્યો! ઢાંકવા {n} ચોરસ."],
  rColourEq: ["White {w}, black {b}. Equal!", "सफ़ेद {w}, काले {b}। बराबर!", "સફેદ {w}, કાળા {b}. સરખા!"],
  rColourNe: ["White {w}, black {b}. Not equal!", "सफ़ेद {w}, काले {b}। बराबर नहीं!", "સફેદ {w}, કાળા {b}. સરખા નથી!"],
  rTile: ["No gaps, no overlaps. {t} tiles!", "न खाली जगह, न टाइल पर टाइल। {t} टाइल!", "ન ખાલી જગ્યા, ન ટાઇલ પર ટાઇલ. {t} ટાઇલ!"],
  rEach: ["Yes! One white, one black each.", "सही! हर टाइल पर एक सफ़ेद, एक काला।", "સાચું! દરેક ટાઇલ પર એક સફેદ, એક કાળો."],
  rTry: ["Right! It cannot be tiled.", "सही! यह नहीं ढक सकता।", "સાચું! આ ઢંકાતી નથી."],
  rCnt: ["Yes! White {w}, black {b}. Not equal.", "सही! सफ़ेद {w}, काले {b}। बराबर नहीं।", "સાચું! સફેદ {w}, કાળા {b}. સરખા નથી."],
  rFind: ["Found one! It cannot be tiled.", "मिल गया! यह नहीं ढकेगा।", "મળી ગયો! આ નહીં ઢંકાય."],
  rWhy: ["Yes! Each tile needs one of each.", "सही! हर टाइल को एक-एक रंग चाहिए।", "સાચું! દરેક ટાઇલને એક-એક રંગ જોઈએ."],
  rPickL: ["Yes! {n} ÷ 3 = {k} L tiles.", "सही! {n} ÷ 3 = {k} L टाइल।", "સાચું! {n} ÷ 3 = {k} L ટાઇલ."],
  rLtile: ["It works! {k} L tiles cover it.", "चल गया! {k} L टाइल ने ढका।", "ચાલ્યું! {k} L ટાઇલે ઢાંક્યું."],
  rLc: ["Yes! 2 of one colour, 1 of the other.", "सही! एक रंग के 2, दूसरे का 1।", "સાચું! એક રંગના 2, બીજાનો 1."],
  missPick: ["Not yet. Look at the colours again.", "अभी नहीं। रंग फिर से देखो।", "હજી નહીં. રંગ ફરી જુઓ."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansRem: ["The squares to remove are shown.", "हटाने वाले वर्ग दिखाए हैं।", "કાઢવાના ચોરસ બતાવ્યા છે."],
  ansCol: ["The colours and counts are shown.", "रंग और गिनती दिखाई है।", "રંગ અને ગણતરી બતાવ્યાં છે."],
  ansTile: ["Here is one way to tile it.", "यह रहा ढकने का एक तरीका।", "આ રહી ઢાંકવાની એક રીત."],
  ansTry: ["It cannot be tiled: counts differ.", "यह नहीं ढकेगा: गिनती अलग है।", "ઢંકાશે નહીં: ગણતરી અલગ છે."],
  ansFind: ["This square makes it impossible.", "यह वर्ग इसे असंभव बनाता है।", "આ ચોરસ તેને અશક્ય બનાવે છે."],
  ansL: ["Here is a tiling with L tiles.", "यह रहा L टाइल से ढकना।", "આ રહ્યું L ટાઇલથી ઢાંકવું."],
  hR1: ["Find that square on the grid.", "ग्रिड पर वह वर्ग ढूँढो।", "ગ્રિડ પર તે ચોરસ શોધો."],
  hR2: ["Tap it once. Tap again to put it back.", "एक बार दबाओ। फिर दबाओ तो वापस आएगा।", "એક વાર ટેપ કરો. ફરી ટેપ કરો તો પાછો આવશે."],
  hC1: ["Press the Colour button on the board.", "बोर्ड पर रंग बटन दबाओ।", "બોર્ડ પરનું રંગ બટન દબાવો."],
  hC2: ["Count the white and the black squares.", "सफ़ेद और काले वर्ग अलग-अलग गिनो।", "સફેદ અને કાળા ચોરસ અલગ ગણો."],
  hW1: ["What colours does one 2 × 1 tile cover?", "एक 2 × 1 टाइल कौन-से रंग ढकती है?", "એક 2 × 1 ટાઇલ કયા રંગ ઢાંકે છે?"],
  hW2: ["Count black and white squares in the region.", "क्षेत्र में काले और सफ़ेद वर्ग गिनो।", "વિસ્તારમાં કાળા અને સફેદ ચોરસ ગણો."],
  hW3: ["Counts differ: impossible. Equal: build it.", "गिनती अलग: असंभव। बराबर: ढककर देखो।", "ગણતરી અલગ: અશક્ય. સરખી: ઢાંકી જુઓ."],
  hL1: ["An L tile covers 3 squares, not 2.", "L टाइल 2 नहीं, 3 वर्ग ढकती है।", "L ટાઇલ 2 નહીં, 3 ચોરસ ઢાંકે છે."],
  hL2: ["Turn it so the bend fits a corner.", "इसे घुमाओ ताकि मोड़ कोने में बैठे।", "તેને ફેરવો કે વળાંક ખૂણામાં બેસે."],
  hL3: ["Fill the awkward corners first.", "पहले मुश्किल कोने भरो।", "પહેલાં અઘરા ખૂણા ભરો."],
  hL4: ["Squares divided by squares per tile.", "वर्ग ÷ हर टाइल के वर्ग।", "ચોરસ ÷ દરેક ટાઇલના ચોરસ."],
  hL5: ["Lay an L on the grid. Count the colours.", "ग्रिड पर L रखो। रंग गिनो।", "ગ્રિડ પર L મૂકો. રંગ ગણો."],
  w1: ["Each tile covers one white and one black square, so the counts must match before a tiling can exist.", "हर टाइल एक सफ़ेद और एक काला वर्ग ढकती है, इसलिए ढकने से पहले गिनती बराबर होनी चाहिए।", "દરેક ટાઇલ એક સફેદ અને એક કાળો ચોરસ ઢાંકે છે, તેથી ઢાંકતા પહેલાં ગણતરી સરખી હોવી જોઈએ."],
  wEq: ["White {w}, black {b}: equal, so try to build it.", "सफ़ेद {w}, काले {b}: बराबर, तो ढककर देखो।", "સફેદ {w}, કાળા {b}: સરખા, તો ઢાંકી જુઓ."],
  wNe: ["White {w}, black {b}: not equal, so no tiling exists.", "सफ़ेद {w}, काले {b}: बराबर नहीं, इसलिए नहीं ढकेगा।", "સફેદ {w}, કાળા {b}: સરખા નથી, તેથી નહીં ઢંકાય."],
  wL1: ["An L tile covers 3 squares: 2 of one colour, 1 of the other.", "L टाइल 3 वर्ग ढकती है: एक रंग के 2, दूसरे का 1।", "L ટાઇલ 3 ચોરસ ઢાંકે છે: એક રંગના 2, બીજાનો 1."],
  wL2: ["So the colour rule for 2 × 1 tiles does not apply here.", "इसलिए 2 × 1 टाइल का रंग-नियम यहाँ लागू नहीं होता।", "તેથી 2 × 1 ટાઇલનો રંગ-નિયમ અહીં લાગુ પડતો નથી."]
});

var RR = [
  { steps: ["remove", "colour", "tile"], rows: 5, cols: 3, tgt: [[0, 2]], remT: "tRem1" },
  { steps: ["remove", "tile", "pickEach"], rows: 5, cols: 3, tgt: [[1, 1]], remT: "tRem2" },
  { steps: ["remove", "try", "pickCnt"], rows: 5, cols: 3, tgt: [[0, 1]], remT: "tRem3" },
  { steps: ["find", "pickWhy"], rows: 5, cols: 3, avoid: [0, 1] },
  { steps: ["remove", "decide", "pickCnt"], rows: 8, cols: 8, tgt: [[0, 0], [7, 7]], remT: "tRem5" },
  { steps: ["pickL", "ltile", "pickLc"], rows: 4, cols: 4, hole: [[0, 2], [0, 3], [1, 2], [1, 3]], L: true }
];
var CC = { gx: 0, gy: 0, s: 80, tv: [0, 0], th: [0, 0], tl: [0, 0], imp: [0, 0], col: [0, 0], turn: [0, 0], undo: [0, 0], reset: [0, 0] }, CC_MEMO = {};
var LD = [[1, 1], [-1, 1], [-1, -1], [1, -1]];   /* the arms of an L: the bend square's horizontal and vertical neighbour (dx, dy); turning clockwise steps through them */
var CC_KEEP = { pickEach: 1, pickLc: 1 };        /* the pick steps that still show the child's own tiles */

function ccIdx(r) { return ENG.rounds.indexOf(r); }
function ccWhite(r, c) { return (r + c) % 2 === 0; }   /* chessboard with white corners */
function ccCells(o, r, c) {
  if (o === "v") return [[r, c], [r + 1, c]];
  if (o === "h") return [[r, c], [r, c + 1]];
  var k = +o.charAt(1); return [[r, c], [r, c + LD[k][0]], [r + LD[k][1], c]];
}
function ccAnchor(o) { if (o.charAt(0) !== "l") return [0, 0]; var k = +o.charAt(1); return [LD[k][1] > 0 ? 0 : 1, LD[k][0] > 0 ? 0 : 1]; }   /* the bend square inside the tile's 2 x 2 box */
function ccBlocked(w) {
  var b = [], i; for (i = 0; i < w.rows * w.cols; i++) b.push(false);
  w.hole.concat(w.rem).forEach(function (p) { b[p[0] * w.cols + p[1]] = true; }); return b;
}
function ccOcc(w) {
  var occ = [], r, c; for (r = 0; r < w.rows; r++) { occ.push([]); for (c = 0; c < w.cols; c++) occ[r].push(-1); }
  w.tiles.forEach(function (t, i) { ccCells(t[2], t[0], t[1]).forEach(function (p) { occ[p[0]][p[1]] = i; }); });
  return occ;
}
function ccCount(w, noTiles) {   /* white / black / all squares that are still free (not removed, not under a tile) */
  var occ = ccOcc(w), blk = ccBlocked(w), o = { white: 0, black: 0, left: 0 }, r, c;
  for (r = 0; r < w.rows; r++) for (c = 0; c < w.cols; c++) if (!blk[r * w.cols + c] && (noTiles || occ[r][c] < 0)) { o.left++; if (ccWhite(r, c)) o.white++; else o.black++; }
  return o;
}
function ccTotals(w) { return ccCount(w, true); }
function ccKey(w) { return w.rows + "x" + w.cols + "|" + w.hole.join(";") + "|" + w.rem.join(";"); }
function ccDom(w) {   /* the exact search: can the free squares be covered by 2 x 1 tiles? and one tiling that does it */
  var key = ccKey(w); if (CC_MEMO[key]) return CC_MEMO[key];
  var R = w.rows, Cn = w.cols, N = R * Cn, blk = ccBlocked(w), memo = {}, tiles = [], i = 0, mask = 0, w2 = 1 << (Cn + 1);
  function f(i, mask) {   /* bit k of mask = square i+k is already covered */
    if (i >= N) return true; var mk = i * w2 + mask; if (memo[mk] != null) return memo[mk];
    var res;
    if (blk[i] || (mask & 1)) res = f(i + 1, mask >> 1);
    else res = (i % Cn < Cn - 1 && !blk[i + 1] && !(mask & 2) && f(i + 1, (mask | 2) >> 1)) || (i + Cn < N && !blk[i + Cn] && f(i + 1, (mask | (1 << Cn)) >> 1));
    memo[mk] = res; return res;
  }
  var ok = f(0, 0);
  if (ok) while (i < N) {
    if (blk[i] || (mask & 1)) { mask >>= 1; i++; continue; }
    var rr = Math.floor(i / Cn), cc = i % Cn;
    if (i + Cn < N && !blk[i + Cn] && f(i + 1, (mask | (1 << Cn)) >> 1)) { tiles.push([rr, cc, "v"]); mask = (mask | (1 << Cn)) >> 1; }
    else { tiles.push([rr, cc, "h"]); mask = (mask | 2) >> 1; }
    i++;
  }
  return (CC_MEMO[key] = { ok: ok, tiles: tiles });
}
function ccLsearch(w) {   /* backtracking: cover the free squares with L tiles; null if it cannot be done */
  var R = w.rows, Cn = w.cols, blk = ccBlocked(w).slice(), tiles = [];
  function go() {
    var p = blk.indexOf(false); if (p < 0) return true;
    for (var k = 0; k < 4; k++) for (var r = 0; r < R; r++) for (var c = 0; c < Cn; c++) {
      var cs = ccCells("l" + k, r, c);
      if (cs.some(function (q) { return q[0] < 0 || q[1] < 0 || q[0] >= R || q[1] >= Cn || blk[q[0] * Cn + q[1]]; })) continue;
      if (!cs.some(function (q) { return q[0] * Cn + q[1] === p; })) continue;
      cs.forEach(function (q) { blk[q[0] * Cn + q[1]] = true; }); tiles.push([r, c, "l" + k]);
      if (go()) return true;
      cs.forEach(function (q) { blk[q[0] * Cn + q[1]] = false; }); tiles.pop();
    }
    return false;
  }
  return go() ? tiles : null;
}
function ccSolveTiles(w) { return w.sel === "l" ? (ccLsearch(w) || []) : ccDom(w).tiles; }
function ccTileable(w) { return w.sel === "l" ? !!ccLsearch(w) : ccDom(w).ok; }
function ccLSplit() {   /* what an L tile covers on the chessboard, over every turn and every position: the set of "white count" values */
  var seen = {}, k, r, c;
  for (k = 0; k < 4; k++) for (r = 1; r < 3; r++) for (c = 1; c < 3; c++) seen[ccCells("l" + k, r, c).filter(function (p) { return ccWhite(p[0], p[1]); }).length] = 1;
  return Object.keys(seen).sort().join("");
}
function ccFits(w, o, r, c) {   /* 0 = fits, 1 = off the grid, 2 = overlaps a tile, 3 = on a removed square */
  var cs = ccCells(o, r, c), occ, blk;
  if (cs.some(function (p) { return p[0] < 0 || p[1] < 0 || p[0] >= w.rows || p[1] >= w.cols; })) return 1;
  occ = ccOcc(w); blk = ccBlocked(w);
  if (cs.some(function (p) { return blk[p[0] * w.cols + p[1]]; })) return 3;
  return cs.some(function (p) { return occ[p[0]][p[1]] >= 0; }) ? 2 : 0;
}
function ccSelO(w) { return w.sel === "l" ? "l" + w.lk : w.sel; }
function ccPlace(o, r, c) {
  var w = S.w, bad = ccFits(w, o, r, c);
  if (bad) { w.bad = { r: r, c: c, o: o, at: now() }; tween(700); softMiss(tr(bad === 1 ? "mOff" : bad === 3 ? "mGap" : "mOver")); return; }
  w.tiles.push([r, c, o]); w.lastIdx = w.tiles.length - 1; w.lastAt = now(); sfx.pop();
  var left = ccCount(w).left; say(left === 0 ? tr("mAll") : tr("mPlaced", { n: left }), "good");
}
function ccCellAt(x, y) {
  var w = S.w, c = Math.floor((x - CC.gx) / CC.s), r = Math.floor((y - CC.gy) / CC.s);
  return r >= 0 && c >= 0 && r < w.rows && c < w.cols ? [r, c] : null;
}
function ccDrop(o, x, y) {   /* a dragged tile: a 2 x 1 snaps by its top-left corner, an L by its bend square */
  var w = S.w, s = CC.s;
  if (x < CC.gx - s || y < CC.gy - s || x > CC.gx + w.cols * s + s || y > CC.gy + w.rows * s + s) return;
  if (o.charAt(0) === "l") { ccPlace(o, Math.floor((y - CC.gy) / s), Math.floor((x - CC.gx) / s)); return; }
  var tw = (o === "h" ? 2 : 1) * s, th = (o === "v" ? 2 : 1) * s;
  ccPlace(o, Math.round((y - th / 2 - CC.gy) / s), Math.round((x - tw / 2 - CC.gx) / s));
}
function ccHas(list, r, c) { for (var i = 0; i < list.length; i++) if (list[i][0] === r && list[i][1] === c) return i; return -1; }
function ccTapRem(r, c) {
  var w = S.w, rd = roundOf(), id = stepId(), i = ccHas(w.rem, r, c);
  if (ccHas(w.hole, r, c) >= 0) return;
  if (i >= 0) { w.rem.splice(i, 1); w.claim = false; sfx.tick(); say(tr("mBack", { n: ccTotals(w).left }), "info"); return; }
  if (id === "remove") { if (ccHas(rd.tgt, r, c) < 0) { softMiss(tr("mNot")); return; } w.rem.push([r, c]); }
  else { w.rem = [[r, c]]; w.claim = false; }
  sfx.pop(); say(tr("mRemoved", { n: ccTotals(w).left }), id === "remove" ? "good" : "info");
}
function ccColour() { var w = S.w; if (w.col) return; w.col = true; sfx.pop(); var c = ccCount(w); say(tr("mColoured", { w: c.white, b: c.black }), "good"); }
function ccImpossible() {
  var w = S.w, id = stepId(), rd = roundOf(), t = ccCount(w, true);
  if (id === "find") {
    if (w.rem.length !== 1) { softMiss(tr("mNeedRem")); return; }
    if (rd.avoid && ccHas(w.rem, rd.avoid[0], rd.avoid[1]) >= 0) { softMiss(tr("mOther")); return; }
  }
  w.col = true;
  if (ccTileable(w)) { softMiss(tr("mEqual")); return; }   /* it CAN be tiled (so the counts are equal): refuse, show the counts, no answer */
  w.claim = true; sfx.tick(); say(t.white === t.black ? tr("mClaimEq") : tr("mClaim", { w: t.white, b: t.black }), "info");
}
function ccPoly(bx, by, s, q, d) {   /* the L as a polygon (clockwise on screen) in a 2 x 2 box with quadrant q missing (0 TL, 1 TR, 2 BR, 3 BL), pulled in by d */
  var P = [[[1, 0], [2, 0], [2, 2], [0, 2], [0, 1], [1, 1]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [0, 2]], [[0, 0], [2, 0], [2, 1], [1, 1], [1, 2], [0, 2]], [[0, 0], [2, 0], [2, 2], [1, 2], [1, 1], [0, 1]]][q], n = P.length, out = [], i;
  function nv(a, b) { return [-Math.sign(b[1] - a[1]), Math.sign(b[0] - a[0])]; }
  for (i = 0; i < n; i++) {
    var a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], n1 = nv(a, b), n2 = nv(b, c);
    out.push([bx + b[0] * s + d * (n1[0] + n2[0]), by + b[1] * s + d * (n1[1] + n2[1])]);
  }
  return out;
}
function ccShape(parent, o, bx, by, s, a) {   /* the outline of a tile (a rounded rectangle or the L polygon) with the attributes a */
  if (o.charAt(0) === "l") { a.d = pathOf(ccPoly(bx, by, s, [2, 3, 0, 1][+o.charAt(1)], 4)); a["stroke-linejoin"] = "round"; return el("path", a, parent); }
  a.x = bx + 4; a.y = by + 4; a.width = (o === "h" ? 2 : 1) * s - 8; a.height = (o === "v" ? 2 : 1) * s - 8; a.rx = Math.max(6, s * 0.14); return el("rect", a, parent);
}
function ccTileDraw(g, o, bx, by, s, col, op) {   /* one tile with its 2 x 2 box (or 1 x 2 / 2 x 1) at (bx, by); on a coloured grid it is an outline so the squares stay visible */
  var tg = grp(g, { opacity: op == null ? null : op, "pointer-events": "none" }), st = o === "v" ? C.accent : o === "h" ? C.warm : C.purple, fl = o === "v" ? C.accentPale : o === "h" ? C.warmPale : "#ECEBFC";
  var an = ccAnchor(o), cs = ccCells(o, an[0], an[1]), i;
  if (col) { ccShape(tg, o, bx, by, s, { fill: "none", stroke: "#fff", "stroke-width": 11 }); ccShape(tg, o, bx, by, s, { fill: "none", stroke: st, "stroke-width": 5 }); }
  else {
    ccShape(tg, o, bx, by, s, { fill: fl, stroke: st, "stroke-width": 4 });
    for (i = 0; i < cs.length; i++) pointDot(tg, [bx + (cs[i][1] + 0.5) * s, by + (cs[i][0] + 0.5) * s], "", { r: Math.max(5, s * 0.08), fill: st });
  }
  return tg;
}
function ccTray(g, name, o, x, y, w, h, on, enabled) {   /* a tray button: a tile you can tap to choose it, or drag from */
  var tg = grp(g, enabled ? { "data-drag": name } : { class: "off" }), ts = 36;
  el("rect", { x: x, y: y, width: w, height: h, rx: 26, fill: on ? C.accentPale : "#fff", stroke: on ? C.accent : C.hair, "stroke-width": on ? 5 : 3 }, tg);
  var bw2 = (o === "h" ? 2 : o === "v" ? 1 : 2) * ts, bh2 = (o === "v" ? 2 : o === "h" ? 1 : 2) * ts;
  ccTileDraw(tg, o, x + w / 2 - bw2 / 2, y + h / 2 - bh2 / 2, ts, false);
  if (enabled) el("rect", { x: x, y: y, width: w, height: h, rx: 26, fill: "transparent" }, tg);
  return tg;
}
function ccRot(list, k) { return list.slice(k).concat(list.slice(0, k)); }
function ccSplit(wh, bl) { return tr("oSplit", { w: wh, b: bl }); }
function ccEachSplit(w) {   /* how many white squares each tile covers: [white, black] if all tiles agree */
  var seen = {}; w.tiles.forEach(function (t) { seen[ccCells(t[2], t[0], t[1]).filter(function (p) { return ccWhite(p[0], p[1]); }).length] = 1; });
  var k = Object.keys(seen); return k.length === 1 ? [+k[0], 2 - k[0]] : [1, 1];
}
function ccFindBad(w, avoid) {   /* a square whose removal leaves a region that cannot be tiled */
  var r, c, z;
  for (r = 0; r < w.rows; r++) for (c = 0; c < w.cols; c++) {
    if (avoid && r === avoid[0] && c === avoid[1]) continue;
    z = { rows: w.rows, cols: w.cols, hole: w.hole, rem: [[r, c]], tiles: [] };
    if (!ccDom(z).ok) return [r, c];
  }
  return null;
}
function ccColAvail(r) { var k = r.steps.indexOf("colour"); return k < 0 || S.si >= k; }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { rows: r.rows, cols: r.cols, hole: (r.hole || []).map(function (p) { return p.slice(); }), rem: [], tiles: [], col: false, sel: r.L ? "l" : "v", lk: 0, claim: false, bad: null, lastIdx: -1, lastAt: 0, drag: null }; },
  onStep: function (r, id, w) { w.drag = null; w.bad = null; if (isPick(id)) { w.col = true; if (!CC_KEEP[id]) w.tiles = []; } },
  task: function (r, id, w) {
    var n = ccTotals(w).left;
    if (id === "remove") return tr(r.remT);
    return tr({ colour: "tColour", tile: "tTile", try: "tTry", decide: "tDecide", find: "tFind", ltile: "tL", pickEach: "tPickEach", pickCnt: "tPickCnt", pickWhy: "tPickWhy", pickL: "tPickL", pickLc: "tPickLc" }[id], { n: n });
  },
  say: function (r, id) { return id === "remove" ? tr("sayRem") : id === "colour" ? tr("sayCol") : id === "tile" ? tr("sayTile") : id === "try" || id === "decide" ? tr("sayTry") : id === "find" ? tr("sayFind") : id === "ltile" ? tr("sayL") : tr("sayPick"); },
  ready: function (r, id, w) {
    if (id === "remove") return w.rem.length === r.tgt.length;
    if (id === "colour") return w.col;
    if (id === "tile" || id === "ltile") return ccCount(w).left === 0 && w.tiles.length > 0;
    if (id === "try" || id === "decide") return ccTileable(w) ? ccCount(w).left === 0 && w.tiles.length > 0 : w.claim;
    if (id === "find") return w.claim && w.rem.length === 1;
    return true;
  },
  judge: function () { return null; },   /* every action is checked as it happens (refused or accepted), so a ready board is a right board */
  reveal: function (r, id, w) {
    if (id === "remove") w.rem = r.tgt.map(function (p) { return p.slice(); });
    if (id === "colour") w.col = true;
    if (id === "tile" || id === "ltile") w.tiles = ccSolveTiles(w);
    if (id === "try" || id === "decide") { w.col = true; if (ccTileable(w)) w.tiles = ccSolveTiles(w); else w.claim = true; }
    if (id === "find") { w.rem = [ccFindBad(w, r.avoid) || [0, 1]]; w.col = true; w.claim = true; }
  },
  pick: function (r, id) {
    var w = S.w, t = ccTotals(w), k = ccIdx(r) % 3, o, a, e;
    if (id === "pickEach") { e = ccEachSplit(w); o = [ccSplit(e[0], e[1]), ccSplit(2, 0), ccSplit(0, 2)]; a = o[0]; }
    else if (id === "pickCnt") { o = [ccSplit(t.white, t.black), ccSplit(t.black, t.white), ccSplit(t.left / 2, t.left / 2)]; a = o[0]; }
    else if (id === "pickWhy") { o = [tr("oDiff"), tr("oSame"), tr("oEvenOk", { n: t.left })]; a = o[0]; }
    else if (id === "pickL") { o = [String(t.left / 2), String(t.left / 3), String(t.left / 4)]; a = o[1]; }
    else { o = [tr("oL11"), tr("oL21"), tr("oL30")]; a = ccLSplit() === "12" ? o[1] : o[0]; }
    if (id === "pickCnt" && t.white === t.black) o = [o[0], ccSplit(t.white + 1, t.black - 1), ccSplit(t.white - 1, t.black + 1)];
    return { opts: ccRot(o, k), ans: a };
  },
  truth: function (r) { var w = S.w, t = ccTotals(w); return r.L ? String(t.left / 3) : ccDom(w).ok ? String(t.left / 2) : tr("impW"); },
  msg: function (r, id, kind) {
    var w = S.w, t = ccTotals(w), p = { w: t.white, b: t.black, n: t.left, t: t.left / 2, k: t.left / 3 };
    if (kind === "ans") return tr({ remove: "ansRem", colour: "ansCol", tile: "ansTile", try: "ansTry", decide: "ansTry", find: "ansFind", ltile: "ansL" }[id] || "ansPick");
    if (kind === "miss") return tr("missPick");
    if (id === "remove") return tr("rRem", p);
    if (id === "colour") return tr(t.white === t.black ? "rColourEq" : "rColourNe", p);
    if (id === "tile") return tr("rTile", p);
    if (id === "try" || id === "decide") return tr("rTry");
    if (id === "find") return tr("rFind");
    if (id === "ltile") return tr("rLtile", p);
    return tr({ pickEach: "rEach", pickCnt: "rCnt", pickWhy: "rWhy", pickL: "rPickL", pickLc: "rLc" }[id], p);
  },
  hints: function (r, id) {
    if (id === "remove") return [tr("hR1"), tr("hR2")];
    if (id === "colour") return [tr("hC1"), tr("hC2")];
    if (id === "pickL") return [tr("hL1"), tr("hL4")];
    if (id === "ltile") return [tr("hL1"), tr("hL2"), tr("hL3")];
    if (id === "pickLc") return [tr("hL5"), tr("hW2")];
    return [tr("hW1"), tr("hW2"), tr("hW3")];
  },
  working: function (r) {
    var t = ccTotals(S.w);
    if (r.L) return [tr("wL1"), tr("wL2")];
    return [tr("w1"), tr(t.white === t.black ? "wEq" : "wNe", { w: t.white, b: t.black })];
  },
  snap: function (r, w, id) {
    var t = ccTotals(w), o = { rows: w.rows, cols: w.cols, removed: w.rem.map(function (p) { return "r" + (p[0] + 1) + "c" + (p[1] + 1); }), tiles: w.tiles.length, tileShape: ccSelO(w), coloured: !!w.col, claimImpossible: !!w.claim, challengeIndex: S.i + 1 };
    if (w.col) { o.white = t.white; o.black = t.black; }   /* the counts are state only once the child has pressed Colour */
    return o;
  },
  solve: function (r, id, w) {
    if (id === "remove") w.rem = r.tgt.map(function (p) { return p.slice(); });
    if (id === "colour") w.col = true;
    if (id === "tile" || id === "ltile") w.tiles = ccSolveTiles(w);
    if (id === "try" || id === "decide") { w.col = true; if (ccTileable(w)) w.tiles = ccSolveTiles(w); else w.claim = true; }
    if (id === "find") { w.rem = [ccFindBad(w, r.avoid) || [0, 1]]; w.claim = true; }
  },
  wrong: function () {},   /* no action step can be checked wrong: every wrong action is refused as it is made */
  introArt: function (g, x, y, w, h) {
    var s = 80, gx = x + w / 2 - 1.5 * s, gy = y + h / 2 - 1.5 * s, i, j;
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) el("rect", { x: gx + j * s, y: gy + i * s, width: s, height: s, fill: ccWhite(i, j) ? "#fff" : "#2B2F3A", stroke: C.hair, "stroke-width": 3 }, g);
    ccTileDraw(g, "h", gx, gy, s, true);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), tileStep = id === "tile" || id === "try" || id === "decide" || id === "ltile"; if (isPick(id)) return;
    if (kind === "down") { if (tileStep && (name === "tv" || name === "th" || name === "tl")) { w.sel = name === "tv" ? "v" : name === "th" ? "h" : "l"; w.drag = { o: ccSelO(w), x: x, y: y, m: false }; sfx.tick(); } }
    else if (kind === "move") { if (w.drag) { w.drag.x = x; w.drag.y = y; w.drag.m = !!moved; } }
    else if (w.drag) { var d = w.drag; w.drag = null; if (kind === "up" && moved) ccDrop(d.o, x, y); }
    else if (kind === "up" && !moved && name === "") {
      var c = ccCellAt(x, y); if (!c) return;
      if (tileStep) { if (ccHas(w.hole, c[0], c[1]) < 0) ccPlace(ccSelO(w), c[0], c[1]); }
      else if (id === "remove" || id === "find") ccTapRem(c[0], c[1]);
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), off = S.closed, i, j;
    var px = bw - 40 - 330, cx1 = pk ? bw - 44 : px - 30, cx0 = cx1 - 300, zx1 = cx0 - 24, ax0 = 44, ay0 = 44, ay1 = bh - 34;
    var s = Math.floor(Math.min(96, (zx1 - ax0) / w.cols, (ay1 - ay0) / w.rows)), gx = ax0 + ((zx1 - ax0) - w.cols * s) / 2, gy = ay0 + ((ay1 - ay0) - w.rows * s) / 2;
    CC.gx = gx; CC.gy = gy; CC.s = s;
    var occ = ccOcc(w), blk = ccBlocked(w), cnt = ccCount(w), isL = w.sel === "l";
    if (!w.hole.length) el("rect", { x: gx - 6, y: gy - 6, width: w.cols * s + 12, height: w.rows * s + 12, rx: 10, fill: "#fff", stroke: C.accentLight, "stroke-width": 4 }, g);
    for (i = 0; i < w.rows; i++) for (j = 0; j < w.cols; j++) {
      if (ccHas(w.hole, i, j) >= 0) continue;
      if (ccHas(w.rem, i, j) >= 0) { el("rect", { x: gx + j * s + 3, y: gy + i * s + 3, width: s - 6, height: s - 6, rx: 8, fill: C.cloth, stroke: C.coral, "stroke-width": 4, "stroke-dasharray": "10 8" }, g); continue; }
      var dark = w.col && !ccWhite(i, j);
      el("rect", { x: gx + j * s, y: gy + i * s, width: s, height: s, fill: dark ? "#2B2F3A" : "#fff", stroke: dark ? "#2B2F3A" : C.hair, "stroke-width": 3 }, g);
    }
    w.tiles.forEach(function (t, k) {
      var an = ccAnchor(t[2]), tg = ccTileDraw(g, t[2], gx + (t[1] - an[1]) * s, gy + (t[0] - an[0]) * s, s, w.col), at = k === w.lastIdx ? anim(w.lastAt, 350) : null;
      if (at) { tg.setAttribute("class", "np-lay"); tg.setAttribute("style", at); }
    });
    if (w.bad && now() - w.bad.at < 600) {   /* a refused tile shakes where it was put */
      var b = w.bad, ba = ccAnchor(b.o), bt = grp(g, { class: "np-shake", style: anim(w.bad.at, 500), "pointer-events": "none" });
      ccShape(bt, b.o, gx + (b.c - ba[1]) * s, gy + (b.r - ba[0]) * s, s, { fill: "#FBE3DE", "fill-opacity": 0.85, stroke: C.coral, "stroke-width": 5, "stroke-dasharray": "10 8" });
    }
    if (w.drag && w.drag.m && !pk) {   /* the tile being dragged, and where it would land */
      var dd = w.drag, da = ccAnchor(dd.o), dl = dd.o.charAt(0) === "l", tw = (dd.o === "h" ? 2 : 1) * s, th = (dd.o === "v" ? 2 : 1) * s, ar, ac, ok;
      if (dl) { ar = Math.floor((dd.y - gy) / s); ac = Math.floor((dd.x - gx) / s); } else { ar = Math.round((dd.y - th / 2 - gy) / s); ac = Math.round((dd.x - tw / 2 - gx) / s); }
      ok = ccFits(w, dd.o, ar, ac) === 0;
      ccShape(g, dd.o, gx + (ac - da[1]) * s, gy + (ar - da[0]) * s, s, { fill: "none", stroke: ok ? C.good : C.coral, "stroke-width": 6, "stroke-dasharray": "10 8", "pointer-events": "none" });
      if (dl) ccTileDraw(g, dd.o, dd.x - (da[1] + 0.5) * s, dd.y - (da[0] + 0.5) * s, s, w.col, 0.8); else ccTileDraw(g, dd.o, dd.x - tw / 2, dd.y - th / 2, s, w.col, 0.8);
    }
    /* the counters */
    var tx = cx0, ty = 62, mw = 300, t = ccTotals(w);
    txt(g, tr("leftW", { n: cnt.left }), tx, ty, { size: "micro", fill: cnt.left === 0 ? C.goodDark : C.ink, maxw: mw, sizes: ["micro"] });
    if (w.col) {
      el("rect", { x: tx, y: ty + 20, width: 32, height: 32, rx: 6, fill: "#fff", stroke: "#2B2F3A", "stroke-width": 3 }, g);
      txt(g, tr("whiteW", { n: cnt.white }), tx + 46, ty + 46, { size: "micro", fill: C.ink, maxw: mw - 46, sizes: ["micro"] });
      el("rect", { x: tx, y: ty + 66, width: 32, height: 32, rx: 6, fill: "#2B2F3A", stroke: "#2B2F3A", "stroke-width": 3 }, g);
      txt(g, tr("blackW", { n: cnt.black }), tx + 46, ty + 92, { size: "micro", fill: C.ink, maxw: mw - 46, sizes: ["micro"] });
      if (!w.tiles.length) chip(g, tx + 90, ty + 140, cnt.white + (cnt.white === cnt.black ? " = " : " ≠ ") + cnt.black, { size: "micro", minw: 150 });
    }
    var ky = w.col ? ty + 140 + (w.tiles.length ? 0 : 56) : ty + 46;
    txt(g, r.L ? tr("tilesLW", { n: w.tiles.length, m: t.left / 3 }) : tr("tilesW", { n: w.tiles.length }), tx, ky, { size: "micro", fill: C.inkSoft, weight: REG, maxw: mw, sizes: ["micro"] });
    if (pk) return;
    /* the control panel */
    var gap = clampN((bh - 34 - 44 - 416) / 3, 6, 12), k = 0, tileStep = id === "tile" || id === "try" || id === "decide" || id === "ltile";
    function ry() { return 44 + k++ * (104 + gap); }
    var y;
    if (ccColAvail(r)) {
      y = ry();
      mkIconBtn(g, "colour", "Colour", px, y, 330, 104, function (gg, cx, cy, ink) {
        var q = 20; el("rect", { x: cx - q, y: cy - q, width: q, height: q, fill: "#fff", stroke: ink, "stroke-width": 3 }, gg); el("rect", { x: cx, y: cy - q, width: q, height: q, fill: ink, stroke: ink, "stroke-width": 3 }, gg);
        el("rect", { x: cx - q, y: cy, width: q, height: q, fill: ink, stroke: ink, "stroke-width": 3 }, gg); el("rect", { x: cx, y: cy, width: q, height: q, fill: "#fff", stroke: ink, "stroke-width": 3 }, gg);
      }, tr("colW"), ccColour, { kind: w.col ? "ghost" : "primary", size: "prompt", disabled: off || w.col, dim: false });
      CC.col = [px + 165, y + 52];
    }
    var yT = tileStep ? ry() : 0, yU = ry();
    bbtn(g, "undo", "Undo", px, yU, 160, 104, tr("undo"), function () { if (tileStep) w.tiles.pop(); else w.rem.pop(); w.claim = false; sfx.tick(); }, { kind: "ghost", size: "label", disabled: off || (tileStep ? !w.tiles.length : !w.rem.length), sizes: ["label", "micro"] });
    bbtn(g, "reset", "Reset", px + 170, yU, 160, 104, tr("reset"), function () { w.tiles = []; w.rem = []; w.claim = false; sfx.tick(); }, { kind: "ghost", size: "label", disabled: off || (!w.tiles.length && !w.rem.length && !w.claim), sizes: ["label", "micro"] });
    CC.undo = [px + 80, yU + 52]; CC.reset = [px + 250, yU + 52];
    if (id === "try" || id === "decide" || id === "find") {
      y = ry(); bbtn(g, "imp", "Impossible", px, y, 330, 104, tr("impW"), ccImpossible, { kind: w.claim ? "selected" : "warm", size: "prompt", disabled: off || w.claim, dim: false }); CC.imp = [px + 165, y + 52];
    }
    if (tileStep) {   /* the tray tiles are the drag handles: drawn LAST so nothing sits on top of them */
      if (isL) {
        mkIconBtn(g, "turn", "Turn", px + 170, yT, 160, 104, function (gg, cx, cy, ink) { turnIcon(gg, cx, cy, ink, true, 0.95); }, tr("turnW"), function () { w.lk = (w.lk + 1) % 4; sfx.tick(); }, { kind: "ghost", size: "label", disabled: off });
        CC.turn = [px + 250, yT + 52]; CC.tl = [px + 80, yT + 52];
        ccTray(g, "tl", "l" + w.lk, px, yT, 160, 104, true, !off);
      } else {
        CC.tv = [px + 80, yT + 52]; CC.th = [px + 250, yT + 52];
        ccTray(g, "tv", "v", px, yT, 160, 104, w.sel === "v", !off); ccTray(g, "th", "h", px + 170, yT, 160, 104, w.sel === "h", !off);
      }
    }
  },
  geo: function () {
    var w = S.w; return { gx: CC.gx, gy: CC.gy, s: CC.s, rows: w.rows, cols: w.cols, tiles: w.tiles.length, rem: w.rem.length, col: CC.col, tv: CC.tv, th: CC.th, tl: CC.tl, turn: CC.turn, imp: CC.imp, undo: CC.undo, claim: w.claim, coloured: w.col, sel: w.sel, lk: w.lk, step: stepId() };
  },
  pillKeys: { sayRem: 0, sayCol: 0, sayTile: 0, sayTry: 0, sayFind: 0, sayPick: 0, sayL: 0, mRemoved: { n: 14 }, mBack: { n: 15 }, mNot: 0, mNeedRem: 0, mOther: 0, mColoured: { w: 12, b: 12 }, mPlaced: { n: 34 }, mAll: 0, mOff: 0, mOver: 0, mGap: 0,
    mEqual: 0, mClaim: { w: 30, b: 32 }, mClaimEq: 0, rRem: { n: 14 }, rColourEq: { w: 7, b: 7 }, rColourNe: { w: 30, b: 32 }, rTile: { t: 14 }, rEach: 0, rTry: 0, rCnt: { w: 30, b: 32 }, rFind: 0, rWhy: 0, rPickL: { n: 12, k: 4 }, rLtile: { k: 4 }, rLc: 0,
    missPick: 0, ansPick: 0, ansRem: 0, ansCol: 0, ansTile: 0, ansTry: 0, ansFind: 0, ansL: 0, hR1: 0, hR2: 0, hC1: 0, hC2: 0, hW1: 0, hW2: 0, hW3: 0, hL1: 0, hL2: 0, hL3: 0, hL4: 0, hL5: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "colour_count_tiler" });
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
