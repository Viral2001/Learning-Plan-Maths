// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch11_viral_newtools/class8_ch11_solid_parts_counter.html ("Solid Parts Counter: Prisms and Pyramids", M2.S12.T12.C32.2D1; the HTML's own id was class8_ch11_solid_parts_counter).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S12.T12.C32.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Solid Parts Counter: Prisms and Pyramids board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Solid Parts Counter: Prisms and Pyramids"></svg>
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
/* Solid Parts Counter: Prisms and Pyramids · M2.S12.T12.C32.2D1 · CBSE Class 8 maths ch 11 Exploring Some Geometric Themes.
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
var TOOL_ID = "M2.S12.T12.C32.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch11:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Solid Parts Counter: Prisms and Pyramids
// KEY: solid_parts_counter
// PICS: hero_solids

/* NCERT Ganita Prakash Grade 8 ch 11, "Visualising and Making Solids": faces, edges and vertices of prisms and pyramids.
   Learning object: COUNTING THE PARTS of a solid that turns, and seeing how each count depends on n, the sides of the base.
   The solid is drawn in code (a true 3D turn, orthographic): every face, edge and vertex is a real part of the geometry, and every number
   shown (tally, counter, table) is computed from that geometry. Prediction first, then counting by tapping, then n changes. */
Object.assign(STR, {
  title: ["Solid Parts Counter", "ठोस के भाग गिनो", "ઘનના ભાગ ગણો"],
  blurb: ["Turn the solid. Count its faces, edges and vertices.", "ठोस को घुमाओ। उसके फलक, कोर और शीर्ष गिनो।", "ઘનને ફેરવો. તેની સપાટીઓ, ધારો અને શિરોબિંદુઓ ગણો."],
  finishTitle: ["Counting prisms and pyramids", "प्रिज़्म और पिरामिड गिनना", "પ્રિઝમ અને પિરામિડ ગણવા"],
  prism: ["Prism", "प्रिज़्म", "પ્રિઝમ"], pyramid: ["Pyramid", "पिरामिड", "પિરામિડ"], solid: ["Solid", "ठोस", "ઘન"], oSame: ["The same", "बराबर", "સરખી"],
  fF: ["Faces", "फलक", "સપાટીઓ"], fE: ["Edges", "कोर", "ધારો"], fV: ["Vertices", "शीर्ष", "શિરોબિંદુઓ"],
  nTriPrism: ["triangular prism", "त्रिभुजाकार प्रिज़्म", "ત્રિકોણાકાર પ્રિઝમ"], nSqPyr: ["square pyramid", "वर्ग पिरामिड", "ચોરસ પિરામિડ"],
  nPenPrism: ["pentagonal prism", "पंचभुजाकार प्रिज़्म", "પંચકોણાકાર પ્રિઝમ"], nHexPyr: ["hexagonal pyramid", "षट्भुजाकार पिरामिड", "ષટ્કોણાકાર પિરામિડ"],
  nPrism12: ["prism on a 12 sided base", "12 भुजाओं के आधार वाला प्रिज़्म", "12 બાજુના આધારવાળો પ્રિઝમ"],
  turn: ["Turn", "घुमाओ", "ફેરવો"], flip: ["Flip", "पलटो", "ઉલટાવો"], clear: ["Clear", "मिटाओ", "ભૂંસો"], drag: ["Drag the solid to turn it.", "खींचकर ठोस घुमाओ।", "ખેંચીને ઘન ફેરવો."],
  tGuessT: ["Guess first. Then count to check.", "पहले अनुमान लगाओ। फिर गिनकर जाँचो।", "પહેલાં અંદાજ લગાવો. પછી ગણીને ચકાસો."],
  tGuessR: ["Use the rule you found. Do not count.", "जो नियम मिला उसे लगाओ। गिनो मत।", "મળેલો નિયમ વાપરો. ગણવાનું નથી."],
  tipF: ["Tap a face. Tap again to undo.", "फलक पर दबाओ। वापस लेने को फिर दबाओ।", "સપાટી પર ટેપ કરો. પાછું લેવા ફરી ટેપ કરો."],
  tipE: ["Tap an edge. Dashed lines are at the back.", "कोर पर दबाओ। टूटी रेखाएँ पीछे की हैं।", "ધાર પર ટેપ કરો. તૂટક રેખાઓ પાછળની છે."],
  tipV: ["Tap a corner dot. Turn it to find all.", "शीर्ष बिंदु पर दबाओ। घुमाकर सब ढूँढो।", "શિરોબિંદુ પર ટેપ કરો. ફેરવીને બધાં શોધો."],
  extraLg: ["Gold = extra parts of the prism", "सुनहरा = प्रिज़्म के अतिरिक्त भाग", "સોનેરી = પ્રિઝમના વધારાના ભાગ"],
  tEu: ["F + V − E =", "F + V − E =", "F + V − E ="], tTarget: ["Edges needed: 24", "चाहिए कोर: 24", "જોઈએ ધાર: 24"],
  /* tasks */
  tPredict: ["Guess the faces, edges and vertices of the {s}.", "{s} के फलक, कोर और शीर्ष का अनुमान लगाओ।", "{s} ની સપાટી, ધાર અને શિરોબિંદુનો અંદાજ લગાવો."],
  tRule: ["Use the rule for a {s}.", "{s} के लिए नियम लगाओ।", "{s} માટે નિયમ વાપરો."],
  tCount: ["Count the faces, edges and vertices by tapping.", "दबाकर फलक, कोर और शीर्ष गिनो।", "ટેપ કરીને સપાટી, ધાર અને શિરોબિંદુ ગણો."],
  tSlide: ["Change n and the solid. Watch the counts.", "n और ठोस बदलो। गिनतियाँ देखो।", "n અને ઘન બદલો. ગણતરી જુઓ."],
  tEuler: ["Work out F + V − E for each solid.", "हर ठोस के लिए F + V − E निकालो।", "દરેક ઘન માટે F + V − E શોધો."],
  tSet: ["Set n so that the pyramid has 24 edges.", "n ऐसा रखो कि पिरामिड में 24 कोर हों।", "n એવો રાખો કે પિરામિડમાં 24 ધાર હોય."],
  pSide: ["How many rectangle faces are on the sides?", "बगल में कितने आयताकार फलक हैं?", "બાજુ પર કેટલી લંબચોરસ સપાટીઓ છે?"],
  pPyr: ["A prism on 4 sides has 12 edges. A pyramid?", "4 भुजा के प्रिज़्म में 12 कोर हैं। पिरामिड में?", "4 બાજુના પ્રિઝમમાં 12 ધાર છે. પિરામિડમાં?"],
  pGrow: ["A pyramid on 5 sides has 10 edges. On 6 sides?", "5 भुजा के पिरामिड में 10 कोर हैं। 6 भुजा में?", "5 બાજુના પિરામિડમાં 10 ધાર છે. 6 બાજુમાં?"],
  pRule: ["Which rule gives the edges of a prism?", "प्रिज़्म की कोरों का नियम कौन-सा है?", "પ્રિઝમની ધારોનો નિયમ કયો છે?"],
  pMore: ["Both have a 9 sided base. Which has more edges?", "दोनों का आधार 9 भुजा का है। किसमें कोर ज़्यादा?", "બંનેનો આધાર 9 બાજુનો છે. કોનામાં ધાર વધુ?"],
  pSides: ["A pyramid has 24 edges. Sides of its base?", "पिरामिड में 24 कोर हैं। आधार की भुजाएँ?", "પિરામિડમાં 24 ધાર છે. આધારની બાજુઓ?"],
  /* what the pill says before the child acts */
  sPredict: ["Type a guess for each one.", "हर एक का अनुमान लिखो।", "દરેકનો અંદાજ લખો."],
  sRule: ["Use the rule with n = 12.", "n = 12 के साथ नियम लगाओ।", "n = 12 સાથે નિયમ વાપરો."],
  sCount: ["Pick Faces, Edges or Vertices. Tap them.", "फलक, कोर या शीर्ष चुनो। उन्हें दबाओ।", "સપાટી, ધાર કે શિરોબિંદુ પસંદ કરો. ટેપ કરો."],
  sSlide: ["Press + and −. Switch the solid too.", "+ और − दबाओ। ठोस भी बदलो।", "+ અને − દબાવો. ઘન પણ બદલો."],
  sPick: ["Look at the solid. Pick an answer.", "ठोस को देखो। उत्तर चुनो।", "ઘન જુઓ. જવાબ પસંદ કરો."],
  sEuler: ["Add F and V, then take away E.", "F और V जोड़ो, फिर E घटाओ।", "F અને V ઉમેરો, પછી E બાદ કરો."],
  sSet: ["Press + or − and watch the edges.", "+ या − दबाओ और कोर देखो।", "+ કે − દબાવો અને ધાર જુઓ."],
  /* in-play messages */
  mTallyF: ["Faces marked: {n}", "चिह्नित फलक: {n}", "ચિહ્નિત સપાટીઓ: {n}"], mTallyE: ["Edges marked: {n}", "चिह्नित कोर: {n}", "ચિહ્નિત ધારો: {n}"],
  mTallyV: ["Vertices marked: {n}", "चिह्नित शीर्ष: {n}", "ચિહ્નિત શિરોબિંદુઓ: {n}"],
  mNone: ["Nothing there. Tap on the solid.", "वहाँ कुछ नहीं। ठोस पर दबाओ।", "ત્યાં કંઈ નથી. ઘન પર ટેપ કરો."],
  mRow: ["n = {n}: F {f}, E {e}, V {v}", "n = {n}: F {f}, E {e}, V {v}", "n = {n}: F {f}, E {e}, V {v}"],
  rPredOk: ["Great guess! Now count to check.", "बढ़िया अनुमान! अब गिनकर जाँचो।", "સરસ અંદાજ! હવે ગણીને ચકાસો."],
  rPredNo: ["Good try! Let us count and see.", "अच्छी कोशिश! चलो गिनकर देखें।", "સારો પ્રયાસ! ચાલો ગણીને જોઈએ."],
  rRule: ["Yes! The rule gives every count.", "हाँ! नियम से हर गिनती मिली।", "હા! નિયમથી દરેક ગણતરી મળી."],
  missRule: ["Not yet. Use the rule with n = 12.", "अभी नहीं। n = 12 से नियम लगाओ।", "હજી નહીં. n = 12 સાથે નિયમ વાપરો."],
  ansRule: ["The counts are marked on the solid.", "गिनतियाँ ठोस पर चिह्नित हैं।", "ગણતરી ઘન પર ચિહ્નિત છે."],
  rCount: ["Yes! {f} faces, {e} edges, {v} vertices.", "हाँ! {f} फलक, {e} कोर, {v} शीर्ष।", "હા! {f} સપાટી, {e} ધાર, {v} શિરોબિંદુ."],
  missF: ["Faces: {n} marked. Count the bases too.", "फलक: {n}। आधार भी गिनो।", "સપાટીઓ: {n}. આધાર પણ ગણો."],
  missE: ["Edges: {n} marked. Some are hidden.", "कोर: {n}। कुछ छिपी हैं।", "ધારો: {n}. કેટલીક છુપાયેલી છે."],
  missV: ["Vertices: {n} marked. Turn the solid.", "शीर्ष: {n}। ठोस को घुमाओ।", "શિરોબિંદુઓ: {n}. ઘન ફેરવો."],
  ansCount: ["The counts are marked on the solid.", "गिनतियाँ ठोस पर चिह्नित हैं।", "ગણતરી ઘન પર ચિહ્નિત છે."],
  rSlide: ["Each extra side adds more parts!", "हर नई भुजा से भाग बढ़ते हैं!", "દરેક વધારાની બાજુથી ભાગ વધે છે!"],
  rPick: ["Right! It depends on the sides, n.", "सही! यह भुजाओं n पर निर्भर है।", "સાચું! તે બાજુઓ n પર આધારિત છે."],
  missPick: ["Not quite. Look at the solid again.", "पूरी तरह नहीं। ठोस को फिर देखो।", "બરાબર નહીં. ઘન ફરી જુઓ."],
  missCmp: ["That is the prism's count. Compare!", "यह प्रिज़्म की गिनती है। मिलाओ!", "આ પ્રિઝમની ગણતરી છે. સરખાવો!"],
  ansPick: ["The right answer is shown in green.", "सही उत्तर हरे रंग में है।", "સાચો જવાબ લીલા રંગમાં છે."],
  rEuler: ["Both give 2. A neat fact!", "दोनों का उत्तर 2 है। मज़ेदार!", "બંનેનો જવાબ 2 છે. મજાની વાત!"],
  missEuler: ["Add F and V, then take away E.", "F और V जोड़ो, फिर E घटाओ।", "F અને V ઉમેરો, પછી E બાદ કરો."],
  ansEuler: ["F + V − E is 2 for both solids.", "दोनों ठोसों में F + V − E = 2।", "બંને ઘનમાં F + V − E = 2."],
  rSet: ["n = 12 gives 24 edges!", "n = 12 से 24 कोर मिलते हैं!", "n = 12 થી 24 ધાર મળે છે!"],
  missSet: ["Now {e} edges. Need 24.", "अभी {e} कोर। 24 चाहिए।", "હમણાં {e} ધાર. 24 જોઈએ."],
  ansSet: ["n = 12 gives 24 edges.", "n = 12 से 24 कोर।", "n = 12 થી 24 ધાર."],
  /* hints: orienting, strategic, specific */
  hPc1: ["Which polygon is the base? Count its sides.", "आधार कौन-सा बहुभुज है? भुजाएँ गिनो।", "આધાર કયો બહુકોણ છે? બાજુઓ ગણો."],
  hPc2: ["Count the side faces first: one per side.", "पहले बगल के फलक गिनो: हर भुजा पर एक।", "પહેલાં બાજુની સપાટીઓ ગણો: દરેક બાજુ એક."],
  hPc3: ["Prism: add 2 bases. Pyramid: add 1 base.", "प्रिज़्म: 2 आधार जोड़ो। पिरामिड: 1 आधार।", "પ્રિઝમ: 2 આધાર ઉમેરો. પિરામિડ: 1 આધાર."],
  hRu1: ["Use the rule. Do not count one by one.", "नियम लगाओ। एक-एक करके मत गिनो।", "નિયમ વાપરો. એક-એક ગણશો નહીં."],
  hRu2: ["Prism: faces n + 2, edges 3n, vertices 2n.", "प्रिज़्म: फलक n + 2, कोर 3n, शीर्ष 2n।", "પ્રિઝમ: સપાટી n + 2, ધાર 3n, શિરોબિંદુ 2n."],
  hRu3: ["With n = 12: 12 + 2, 3 × 12, 2 × 12.", "n = 12 पर: 12 + 2, 3 × 12, 2 × 12।", "n = 12 પર: 12 + 2, 3 × 12, 2 × 12."],
  hCt1: ["Tap Faces, then tap each face once.", "फलक चुनो, फिर हर फलक पर एक बार दबाओ।", "સપાટીઓ પસંદ કરો, પછી દરેક પર એક વાર ટેપ કરો."],
  hCt2: ["Turn or flip it to find hidden parts.", "छिपे भाग ढूँढने को घुमाओ या पलटो।", "છુપાયેલા ભાગ શોધવા ફેરવો કે ઉલટાવો."],
  hCt3: ["Tap a marked part again to undo it.", "चिह्नित भाग पर फिर दबाओ तो वापस।", "ચિહ્નિત ભાગ પર ફરી ટેપ કરો તો પાછું."],
  hSl1: ["Press + once and read the new counts.", "+ एक बार दबाओ, नई गिनतियाँ पढ़ो।", "+ એક વાર દબાવો, નવી ગણતરી વાંચો."],
  hSl2: ["Look at the gold numbers: how much more?", "सुनहरे अंक देखो: कितना बढ़ा?", "સોનેરી અંક જુઓ: કેટલું વધ્યું?"],
  hSl3: ["Switch to Pyramid and try n again.", "पिरामिड चुनो और n फिर बदलो।", "પિરામિડ પસંદ કરો અને n ફરી બદલો."],
  hSd1: ["Look at the sides of the solid.", "ठोस की बगल की सतहें देखो।", "ઘનની બાજુની સપાટીઓ જુઓ."],
  hSd2: ["Each side of the base gives one rectangle.", "आधार की हर भुजा से एक आयत बनता है।", "આધારની દરેક બાજુથી એક લંબચોરસ બને."],
  hSd3: ["The base has 3 sides, so 3 rectangles.", "आधार की 3 भुजाएँ हैं, तो 3 आयत।", "આધારની 3 બાજુ છે, તો 3 લંબચોરસ."],
  hPy1: ["Compare the two solids with n = 4.", "n = 4 वाले दोनों ठोसों की तुलना करो।", "n = 4 વાળા બંને ઘનની સરખામણી કરો."],
  hPy2: ["A pyramid has no top ring of edges.", "पिरामिड में ऊपर की कोरों का घेरा नहीं।", "પિરામિડમાં ઉપરની ધારોની રિંગ નથી."],
  hPy3: ["Base edges 4, plus 4 sloping edges.", "आधार की कोर 4, और 4 तिरछी कोर।", "આધારની ધાર 4, અને 4 ત્રાંસી ધાર."],
  hGr1: ["Compare n = 5 and n = 6 for a pyramid.", "पिरामिड के लिए n = 5 और n = 6 मिलाओ।", "પિરામિડ માટે n = 5 અને n = 6 સરખાવો."],
  hGr2: ["Every extra side adds the same number.", "हर नई भुजा उतने ही भाग जोड़ती है।", "દરેક વધારાની બાજુ સરખા ભાગ ઉમેરે છે."],
  hGr3: ["A pyramid has 2n edges: 2 × 6.", "पिरामिड में 2n कोर होती हैं: 2 × 6।", "પિરામિડમાં 2n ધાર હોય: 2 × 6."],
  hRl1: ["Count a prism's edges for n = 3 and n = 4.", "n = 3 और n = 4 पर प्रिज़्म की कोर गिनो।", "n = 3 અને n = 4 પર પ્રિઝમની ધાર ગણો."],
  hRl2: ["3 sides: 9 edges. 4 sides: 12 edges.", "3 भुजा: 9 कोर। 4 भुजा: 12 कोर।", "3 બાજુ: 9 ધાર. 4 બાજુ: 12 ધાર."],
  hRl3: ["The edges are always 3 times n.", "कोर हमेशा n की 3 गुनी होती हैं।", "ધાર હંમેશા n ની 3 ગણી હોય છે."],
  hMr1: ["Think of the edges of the base polygon.", "आधार बहुभुज की कोरों के बारे में सोचो।", "આધાર બહુકોણની ધાર વિશે વિચારો."],
  hMr2: ["A prism: base ring, top ring and sides.", "प्रिज़्म: नीचे का, ऊपर का घेरा, खड़ी कोर।", "પ્રિઝમ: નીચેની, ઉપરની રિંગ, ઊભી ધાર."],
  hMr3: ["Prism: 3 × 9 edges. Pyramid: 2 × 9.", "प्रिज़्म: 3 × 9 कोर। पिरामिड: 2 × 9।", "પ્રિઝમ: 3 × 9 ધાર. પિરામિડ: 2 × 9."],
  hEu1: ["Read F, E and V under each solid.", "हर ठोस के नीचे F, E और V पढ़ो।", "દરેક ઘન નીચે F, E અને V વાંચો."],
  hEu2: ["First add F and V. Then take away E.", "पहले F और V जोड़ो। फिर E घटाओ।", "પહેલાં F અને V ઉમેરો. પછી E બાદ કરો."],
  hEu3: ["Prism: 11 + 18 − 27. Pyramid: 10 + 10 − 18", "प्रिज़्म 11 + 18 − 27। पिरामिड 10 + 10 − 18", "પ્રિઝમ 11 + 18 − 27. પિરામિડ 10 + 10 − 18"],
  hQ1: ["How do a pyramid's edges depend on n?", "पिरामिड की कोर n पर कैसे निर्भर हैं?", "પિરામિડની ધાર n પર કેવી રીતે આધારિત છે?"],
  hQ2: ["A pyramid on n sides has 2n edges.", "n भुजा के पिरामिड में 2n कोर होती हैं।", "n બાજુના પિરામિડમાં 2n ધાર હોય."],
  hQ3: ["24 = 2 × ?  Find the missing number.", "24 = 2 × ?  छूटी संख्या ढूँढो।", "24 = 2 × ?  ખૂટતી સંખ્યા શોધો."],
  hSe1: ["Press + until the edges show 24.", "कोर 24 दिखने तक + दबाओ।", "ધાર 24 દેખાય ત્યાં સુધી + દબાવો."],
  hSe2: ["Watch the Edges number as n grows.", "n बढ़ने पर कोर की संख्या देखो।", "n વધે તેમ ધારની સંખ્યા જુઓ."],
  hSe3: ["Set n to 12.", "n को 12 करो।", "n ને 12 કરો."],
  /* the working card */
  w1: ["A prism on n sides: n + 2 faces, 3n edges, 2n vertices.", "n भुजा का प्रिज़्म: n + 2 फलक, 3n कोर, 2n शीर्ष।", "n બાજુનો પ્રિઝમ: n + 2 સપાટી, 3n ધાર, 2n શિરોબિંદુ."],
  w2: ["A pyramid on n sides: n + 1 faces, 2n edges, n + 1 vertices.", "n भुजा का पिरामिड: n + 1 फलक, 2n कोर, n + 1 शीर्ष।", "n બાજુનો પિરામિડ: n + 1 સપાટી, 2n ધાર, n + 1 શિરોબિંદુ."],
  w3: ["This solid: {f} faces, {e} edges, {v} vertices.", "यह ठोस: {f} फलक, {e} कोर, {v} शीर्ष।", "આ ઘન: {f} સપાટી, {e} ધાર, {v} શિરોબિંદુ."],
  w4: ["F + V − E = 2 for both solids.", "दोनों ठोसों के लिए F + V − E = 2।", "બંને ઘન માટે F + V − E = 2."]
});

/* ---------------------------------------------------------------- the geometry: real vertices, faces, edges */
var SOL = {}, PJ = null, DR = { x: 0, y: 0 }, LIGHT = [-0.33, 0.58, 0.74];
function mkSolid(t, n) {
  var key = t + n; if (SOL[key]) return SOL[key];
  var h = t === "prism" ? 1.6 : 1.8, V = [], F = [], E = [], seen = {}, i, j, a, bot = [], top = [];
  for (i = 0; i < n; i++) { a = -Math.PI / 2 + Math.PI / n + 2 * Math.PI * i / n; V.push([Math.cos(a), -h / 2, Math.sin(a)]); }
  if (t === "prism") for (i = 0; i < n; i++) V.push([V[i][0], h / 2, V[i][2]]); else V.push([0, h / 2, 0]);
  for (i = 0; i < n; i++) { bot.push(i); top.push(n + i); }
  F.push({ k: "base", v: bot }); if (t === "prism") F.push({ k: "base", v: top });
  for (i = 0; i < n; i++) { j = (i + 1) % n; F.push({ k: "side", v: t === "prism" ? [i, j, n + j, n + i] : [i, j, n] }); }
  F.forEach(function (f, fi) {
    f.v.forEach(function (p, k) {
      var q = f.v[(k + 1) % f.v.length], lo = Math.min(p, q), hi = Math.max(p, q), id = lo + "-" + hi;
      if (seen[id] == null) { seen[id] = E.length; E.push({ a: lo, b: hi, f: [] }); }
      E[seen[id]].f.push(fi);
    });
  });
  return (SOL[key] = { t: t, n: n, h: h, V: V, F: F, E: E, c: [0, t === "prism" ? 0 : -h / 4, 0] });
}
function cnt(t, n) { var s = mkSolid(t, n); return { F: s.F.length, E: s.E.length, V: s.V.length }; }
function projSolid(s, yaw, pitch, cx, cy, sc) {   /* turn by yaw (about the up axis) then tip by pitch; orthographic; z points at the viewer */
  var cw = Math.cos(yaw * D2R), sw = Math.sin(yaw * D2R), cp = Math.cos(pitch * D2R), sp = Math.sin(pitch * D2R);
  function tv(v) { var x1 = v[0] * cw + v[2] * sw, z1 = -v[0] * sw + v[2] * cw; return [x1, v[1] * cp - z1 * sp, v[1] * sp + z1 * cp]; }
  var P3 = s.V.map(tv), c3 = tv(s.c), vf = s.V.map(function () { return false; });
  var P = P3.map(function (q) { return { x: cx + sc * q[0], y: cy - sc * q[1], z: q[2] }; });
  var faces = s.F.map(function (f, fi) {
    var m = [0, 0, 0], nr = [0, 0, 0], n = f.v.length, k, p, q, len;
    f.v.forEach(function (vi) { m[0] += P3[vi][0] / n; m[1] += P3[vi][1] / n; m[2] += P3[vi][2] / n; });
    for (k = 0; k < n; k++) { p = P3[f.v[k]]; q = P3[f.v[(k + 1) % n]]; nr[0] += (p[1] - q[1]) * (p[2] + q[2]); nr[1] += (p[2] - q[2]) * (p[0] + q[0]); nr[2] += (p[0] - q[0]) * (p[1] + q[1]); }
    if (nr[0] * (m[0] - c3[0]) + nr[1] * (m[1] - c3[1]) + nr[2] * (m[2] - c3[2]) < 0) nr = [-nr[0], -nr[1], -nr[2]];
    len = Math.hypot(nr[0], nr[1], nr[2]) || 1; nr = [nr[0] / len, nr[1] / len, nr[2] / len];
    return { id: fi, k: f.k, v: f.v, poly: f.v.map(function (vi) { return [P[vi].x, P[vi].y]; }), front: nr[2] > 0.001, z: m[2], nrm: nr };
  });
  faces.forEach(function (f) { if (f.front) f.v.forEach(function (vi) { vf[vi] = true; }); });
  var edges = s.E.map(function (e, ei) { return { id: ei, a: P[e.a], b: P[e.b], ia: e.a, ib: e.b, front: e.f.some(function (fi) { return faces[fi].front; }) }; });
  return { P: P, faces: faces, edges: edges, vf: vf, s: s };
}
function rgbShade(b, k) { return "rgb(" + b.map(function (c) { return Math.round(Math.min(255, c * k)); }).join(",") + ")"; }
function drawSolid(g, pj, o) {   /* o.mk = {F,E,V} marked ids; o.hl = "base"; o.extra = highlight the top ring of a prism */
  o = o || {}; var s = pj.s, mk = o.mk, base = s.t === "prism" ? [190, 214, 244] : [196, 232, 206], isM = function (k, id) { return mk && mk[k].indexOf(id) >= 0; };
  pj.faces.forEach(function (f) { if (!f.front && isM("F", f.id)) el("path", { d: pathOf(f.poly), fill: C.purple, "fill-opacity": 0.15, stroke: C.purple, "stroke-width": 3, "stroke-dasharray": "8 8" }, g); });
  pj.edges.forEach(function (e) { if (!e.front) gline(g, [e.a.x, e.a.y], [e.b.x, e.b.y], "#7E8A9C", 3.5, "9 9"); });
  pj.faces.filter(function (f) { return f.front; }).sort(function (a, b) { return a.z - b.z; }).forEach(function (f) {
    var k = 0.8 + 0.2 * Math.max(0, f.nrm[0] * LIGHT[0] + f.nrm[1] * LIGHT[1] + f.nrm[2] * LIGHT[2]);
    el("path", { d: pathOf(f.poly), fill: rgbShade(base, k), stroke: "none" }, g);
    if (isM("F", f.id)) el("path", { d: pathOf(f.poly), fill: C.purple, "fill-opacity": 0.55, stroke: "none" }, g);
  });
  pj.edges.forEach(function (e) { if (e.front) gline(g, [e.a.x, e.a.y], [e.b.x, e.b.y], C.ink, 5); });
  pj.edges.forEach(function (e) { if (isM("E", e.id)) gline(g, [e.a.x, e.a.y], [e.b.x, e.b.y], C.coral, 12).setAttribute("opacity", 0.95); });
  if (o.extra) pj.edges.forEach(function (e) { if (e.ia >= s.n && e.ib >= s.n) gline(g, [e.a.x, e.a.y], [e.b.x, e.b.y], C.warm, 12); });
  if (o.hl === "base") pj.faces.forEach(function (f) { if (f.k === "base") el("path", { d: pathOf(f.poly), fill: C.warm, "fill-opacity": 0.4, stroke: C.warm, "stroke-width": 9, "stroke-dasharray": "14 10", "stroke-linejoin": "round" }, g); });
  pj.P.forEach(function (p, i) {
    if (isM("V", i)) { el("circle", { cx: p.x, cy: p.y, r: 21, fill: "#fff", "fill-opacity": 0.9 }, g); el("circle", { cx: p.x, cy: p.y, r: 15, fill: C.good, stroke: "#fff", "stroke-width": 3 }, g); }
    else if (o.extra && i >= s.n) el("circle", { cx: p.x, cy: p.y, r: 14, fill: C.warm, stroke: "#fff", "stroke-width": 3 }, g);
    else el("circle", { cx: p.x, cy: p.y, r: pj.vf[i] ? 9 : 7, fill: pj.vf[i] ? C.ink : "#B8C4D4" }, g);
  });
}
function segDist(p, a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy || 1, t = clampN(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l2, 0, 1); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); }
function inPoly(x, y, poly) { var c = false, i, j; for (i = 0, j = poly.length - 1; i < poly.length; j = i++) if ((poly[i][1] > y) !== (poly[j][1] > y) && x < (poly[j][0] - poly[i][0]) * (y - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c; return c; }
function centroid(poly) { var x = 0, y = 0; poly.forEach(function (p) { x += p[0]; y += p[1]; }); return [x / poly.length, y / poly.length]; }
function hitPart(mode, x, y) {   /* the part of the solid under the finger: a face (front-facing only), the nearest edge or the nearest vertex */
  var best = null, bd = 1e9, bz = -1e9;
  if (!PJ) return null;
  if (mode === "V") { PJ.P.forEach(function (p, i) { var d = Math.hypot(p.x - x, p.y - y) + (PJ.vf[i] ? 0 : 12); if (d < bd) { bd = d; best = i; } }); return bd < 58 ? best : null; }
  if (mode === "E") { PJ.edges.forEach(function (e) { var d = segDist([x, y], [e.a.x, e.a.y], [e.b.x, e.b.y]) + (e.front ? 0 : 10); if (d < bd) { bd = d; best = e.id; } }); return bd < 40 ? best : null; }
  PJ.faces.forEach(function (f) { if (f.front && f.z > bz && inPoly(x, y, f.poly)) { bz = f.z; best = f.id; } }); return best;
}
function nameOf(t, n) { return tr(t === "prism" ? "prism" : "pyramid") + " · n = " + n; }
function range(n) { var a = [], i; for (i = 0; i < n; i++) a.push(i); return a; }
function tot(w) { return w.mk.F.length + w.mk.E.length + w.mk.V.length; }

/* ---------------------------------------------------------------- rounds: the seven cards of the plan */
var KCOL = { F: C.purple, E: C.coral, V: C.good };
var RR = [
  { steps: ["predict", "count", "pick"], t: "prism", n: 3, nm: "nTriPrism", pick: ["pSide", "3", ["2", "3", "5"], ["hSd1", "hSd2", "hSd3"]] },
  { steps: ["predict", "count", "pick"], t: "pyr", n: 4, nm: "nSqPyr", pick: ["pPyr", "8", ["8", "12", "16"], ["hPy1", "hPy2", "hPy3"]], cmpVal: "12" },
  { steps: ["predict", "count", "slide"], t: "prism", n: 5, nm: "nPenPrism" },
  { steps: ["predict", "count", "pick"], t: "pyr", n: 6, nm: "nHexPyr", pick: ["pGrow", "12", ["11", "18", "12"], ["hGr1", "hGr2", "hGr3"]], cmpVal: "18" },
  { steps: ["predict", "pick"], t: "prism", n: 12, nm: "nPrism12", rule: true, pick: ["pRule", "3n", ["n + 2", "3n", "2n"], ["hRl1", "hRl2", "hRl3"]] },
  { steps: ["pick", "euler"], t: "prism", n: 9, pick: ["pMore", "prism", ["pyramid", "oSame", "prism"], ["hMr1", "hMr2", "hMr3"]] },
  { steps: ["pick", "setn"], t: "pyr", n: 5, pick: ["pSides", "12", ["24", "8", "6", "12"], ["hQ1", "hQ2", "hQ3"]] }
];
function pairOf(r) { return [{ t: "prism", n: r.n }, { t: "pyr", n: r.n }]; }
function recRow(w) { if (!w.rows.some(function (q) { return q.t === w.t && q.n === w.n; })) w.rows.push({ t: w.t, n: w.n }); }
function rowSay(w) { var c = cnt(w.t, w.n); say(tr("mRow", { n: w.n, f: c.F, e: c.E, v: c.V }), "info"); }
function changeN(d) {
  var w = S.w, n = clampN(w.n + d, 3, 12), p; if (w.turn || n === w.n) return;
  p = cnt(w.t, w.n); w.n = n; w.mk = { F: [], E: [], V: [] }; sfx.tick(); var c = cnt(w.t, w.n); w.dl = { F: c.F - p.F, E: c.E - p.E, V: c.V - p.V };
  if (stepId() === "slide") { recRow(w); rowSay(w); }
}
function changeT(t) {
  var w = S.w; if (w.t === t || w.turn) return; w.t = t; w.dl = null; w.mk = { F: [], E: [], V: [] }; sfx.tick(); recRow(w); rowSay(w);
}
function startTurn(flip) {   /* Turn: 60 degrees about the up axis. Flip: swing from above to below (or back), so the bottom face can be reached */
  var w = S.w; if (w.turn) return;
  w.turn = flip ? { t0: now(), y0: w.yaw, dy: 0, p0: w.pitch, dp: (w.pitch >= 0 ? -30 : 30) - w.pitch } : { t0: now(), y0: w.yaw, dy: 60, p0: w.pitch, dp: 0 };
  tween(560); sfx.fold();
}
function tickTurn(w) { if (!w.turn) return; var t = (now() - w.turn.t0) / 520, e = ease(t); w.yaw = w.turn.y0 + w.turn.dy * e; w.pitch = w.turn.p0 + w.turn.dp * e; if (t >= 1) w.turn = null; }
function tapPart(x, y) {
  var w = S.w, k = w.mode, id = hitPart(k, x, y), a, i;
  if (id == null) { say(tr("mNone"), "info"); return; }
  w.hl = null; a = w.mk[k]; i = a.indexOf(id);
  if (i >= 0) { a.splice(i, 1); sfx.tick(); } else { a.push(id); sfx.pop(); }
  say(tr("mTally" + k, { n: a.length }), "info");
}
function typeKey(k) {
  var w = S.w, flds = stepId() === "euler" ? ["a", "b"] : ["F", "E", "V"], cur = w.v[w.sel] || "";
  if (k === "nx") { w.sel = flds[(flds.indexOf(w.sel) + 1) % flds.length]; sfx.tick(); return; }
  if (k === "bk") cur = cur.slice(0, -1); else cur = ((cur === "0" ? "" : cur) + k).slice(0, 2);
  w.v[w.sel] = cur; sfx.tick();
}
function truthOf(r) { var c = cnt(r.t, r.n); return c.F + ", " + c.E + ", " + c.V; }
function predOk(w) { var c = cnt(w.t, w.n); return +w.v.F === c.F && +w.v.E === c.E && +w.v.V === c.V; }

/* ---------------------------------------------------------------- small drawn parts */
function arrowIcon(g, cx, cy, kind) {
  if (kind === "nx") el("path", { d: "M" + (cx - 20) + " " + cy + " H" + (cx + 18) + " M" + (cx + 4) + " " + (cy - 15) + " L" + (cx + 20) + " " + cy + " L" + (cx + 4) + " " + (cy + 15), fill: "none", stroke: C.accent, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
  else {
    el("path", { d: "M" + (cx - 26) + " " + cy + " L" + (cx - 9) + " " + (cy - 19) + " H" + (cx + 25) + " V" + (cy + 19) + " H" + (cx - 9) + " Z", fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linejoin": "round" }, g);
    el("path", { d: "M" + (cx - 1) + " " + (cy - 8) + " l14 16 m0 -16 l-14 16", fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round" }, g);
  }
}
function keypad(g, x, y) {   /* 12 keys, each 104 x 104 */
  var keys = ["7", "8", "9", "4", "5", "6", "1", "2", "3", "bk", "0", "nx"], i;
  for (i = 0; i < 12; i++) (function (k, kx, ky) {
    var sp = k === "bk" || k === "nx", b = bbtn(g, "key:" + k, sp ? (k === "bk" ? "delete" : "next box") : k, kx, ky, 104, 104, sp ? null : k, function () { typeKey(k); }, { kind: "ghost", size: "xl", sizes: ["xl", "prompt"], r: 22, disabled: S.closed, dim: false });
    if (sp) arrowIcon(b, kx + 52, ky + 52, k);
  })(keys[i], x + (i % 3) * 108, y + Math.floor(i / 3) * 108);
}
function field(g, id, x, y, wd, label, val, sel) {
  var b = bbtn(g, "fld:" + id, label, x, y, wd, 104, null, function () { S.w.sel = id; sfx.tick(); }, { kind: "ghost", selected: sel && !S.closed, r: 22, dim: false, disabled: S.closed });
  txt(b, label, x + 22, y + 63, { size: "label", fill: C.inkSoft, weight: REG, maxw: wd - 130, sizes: ["label", "micro"] });
  txt(b, val === "" ? "?" : val, x + wd - 24, y + 73, { size: "xl", anchor: "end", fill: val === "" ? "#B8C4D4" : C.ink });
  return b;
}
function statRow(g, x, y, wd, h, label, val, col) {   /* a read-only counter row */
  el("rect", { x: x, y: y, width: wd, height: h, rx: 22, fill: "#fff", stroke: col, "stroke-width": 4 }, g);
  el("circle", { cx: x + 32, cy: y + h / 2, r: 13, fill: col }, g);
  txt(g, label, x + 58, y + h / 2 + 11, { size: "label", fill: C.ink, maxw: wd - 58 - 96, sizes: ["label", "micro"] });
  txt(g, String(val), x + wd - 22, y + h / 2 + 15, { size: "prompt", anchor: "end", fill: C.ink });
}
function countChip(g, x, y, wd, k, val, delta) {   /* label on top, number below, the change since the last n at the right */
  el("rect", { x: x, y: y, width: wd, height: 104, rx: 22, fill: "#fff", stroke: KCOL[k], "stroke-width": 4 }, g);
  txt(g, tr("f" + k), x + 16, y + 36, { size: "micro", weight: REG, fill: C.inkSoft, maxw: wd - 32 });
  txt(g, String(val), x + 16, y + 88, { size: "prompt", fill: C.ink });
  if (delta != null) txt(g, (delta >= 0 ? "+" : "−") + Math.abs(delta), x + wd - 16, y + 88, { size: "label", anchor: "end", fill: C.warmDark });
}
function layoutL(bw, bh) { return { x: 44, y: 52, w: bw < 1100 ? 560 : 640, h: bh - 198 }; }
function viewSingle(g, bw, bh, t, n, o) {   /* the one big solid on the left, its Turn and Flip buttons, and its name */
  var w = S.w, Lr = layoutL(bw, bh), s = mkSolid(t, n), cx = Lr.x + Lr.w / 2 + 70, cy = Lr.y + Lr.h / 2, by = bh - 140, off = !!w.turn || S.closed;
  var sc = Math.min(Lr.w - 140, Lr.h) / 2 / Math.sqrt(1 + s.h * s.h / 4) * 0.98;
  PJ = projSolid(s, w.yaw, w.pitch, cx, cy, sc); drawSolid(g, PJ, o);
  mkIconBtn(g, "turn", "Turn the solid", 64, by, 200, 104, function (gg, x0, y0, col) { turnIcon(gg, x0, y0, col, true, 0.95); }, tr("turn"), function () { startTurn(false); }, { kind: "ghost", size: "prompt", disabled: off });
  mkIconBtn(g, "flip", "Flip the solid", 276, by, 200, 104, function (gg, x0, y0, col) { turnIcon(grp(gg, { transform: "rotate(90 " + x0 + " " + y0 + ")" }), x0, y0, col, true, 0.95); }, tr("flip"), function () { startTurn(true); }, { kind: "ghost", size: "prompt", disabled: off });
  txt(g, tr(t === "prism" ? "prism" : "pyramid"), 64, 82, { size: "label", fill: C.ink, maxw: 220, sizes: ["label", "micro"] });
  txt(g, "n = " + n, 64, 128, { size: "label", fill: C.ink });
  wrapTxt(g, tr("drag"), 64, 176, 220, { size: "micro", max: 3 });
}
function drawPair(g, x0, y0, wt, ht, items, o) {   /* two solids side by side; o.pills = F E V under each, o.extra = index of the prism to highlight */
  var w = S.w, k, colW = wt / items.length, zone = o.pills ? 118 : 56, ha = ht - zone - 6;
  if (o.legend) { txt(g, tr("extraLg"), x0 + 8, y0 + 30, { size: "micro", fill: C.warmDark, weight: REG, maxw: wt - 16 }); y0 += 46; ha -= 46; }
  items.forEach(function (it, i) {
    var s = mkSolid(it.t, it.n), cx = x0 + colW * (i + 0.5), cy = y0 + ha / 2, sc = Math.min(colW, ha) / 2 / Math.sqrt(1 + s.h * s.h / 4) * 0.92, c = cnt(it.t, it.n);
    var pj = projSolid(s, w.yaw, w.pitch, cx, cy, sc); drawSolid(g, pj, { extra: o.extra === i });
    txt(g, nameOf(it.t, it.n), cx, y0 + ha + 34, { size: "label", anchor: "middle", fill: C.ink, maxw: colW - 20, sizes: ["label", "micro"] });
    if (o.pills) ["F", "E", "V"].forEach(function (q, j) { pill2(g, cx - 156 + j * 108, y0 + ha + 52, 100, 54, q + " " + c[q], { size: "micro", stroke: KCOL[q] }); });
  });
}
function tableDraw(g, x, y, wd, h, rows) {
  var cols = [x + 22, x + wd * 0.46, x + wd * 0.60, x + wd * 0.76, x + wd * 0.91], hd = [tr("solid"), "n", "F", "E", "V"], last = rows.slice(-3), j;
  el("rect", { x: x, y: y, width: wd, height: h, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  hd.forEach(function (s, i) { txt(g, s, cols[i], y + 38, { size: "micro", anchor: i ? "middle" : "start", fill: C.inkSoft, maxw: 200 }); });
  el("line", { x1: x + 14, x2: x + wd - 14, y1: y + 50, y2: y + 50, stroke: C.hair, "stroke-width": 2 }, g);
  last.forEach(function (q, ri) {
    var c = cnt(q.t, q.n), yy = y + 92 + ri * 42, vals = [tr(q.t === "prism" ? "prism" : "pyramid"), q.n, c.F, c.E, c.V];
    for (j = 0; j < 5; j++) txt(g, String(vals[j]), cols[j], yy, { size: "micro", anchor: j ? "middle" : "start", weight: REG, fill: C.ink, maxw: j ? 80 : wd * 0.42 - 30 });
  });
}

/* ---------------------------------------------------------------- the engine */
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    return { t: r.t, n: r.n, yaw: nrm360(-165 + 180 / r.n), pitch: 24, mk: { F: [], E: [], V: [] }, mode: "F", v: { F: "", E: "", V: "", a: "", b: "" }, sel: r.steps[0] === "pick" ? "a" : "F",
      turn: null, rows: [{ t: r.t, n: r.n }], dl: null, cmp: false, hl: null };
  },
  onStep: function (r, id, w) { w.sel = id === "euler" ? "a" : "F"; w.mode = "F"; w.hl = null; w.cmp = false; },
  task: function (r, id) {
    if (id === "predict") return r.rule ? tr("tRule", { s: tr(r.nm) }) : tr("tPredict", { s: tr(r.nm) });
    if (id === "count") return tr("tCount");
    if (id === "slide") return tr("tSlide");
    if (id === "euler") return tr("tEuler");
    if (id === "setn") return tr("tSet");
    return tr(r.pick[0]);
  },
  say: function (r, id) { return id === "predict" ? tr(r.rule ? "sRule" : "sPredict") : id === "count" ? tr("sCount") : id === "slide" ? tr("sSlide") : id === "euler" ? tr("sEuler") : id === "setn" ? tr("sSet") : tr("sPick"); },
  ready: function (r, id, w) {
    if (id === "predict") return w.v.F !== "" && w.v.E !== "" && w.v.V !== "";
    if (id === "count") return tot(w) > 0;
    if (id === "slide") return w.rows.length >= 4 && w.rows.some(function (q) { return q.t === "pyr"; }) && w.rows.some(function (q) { return q.t === "prism"; });
    if (id === "euler") return w.v.a !== "" && w.v.b !== "";
    return true;
  },
  judge: function (r, id, w) {
    var c;
    if (id === "predict") return !r.rule || predOk(w) ? null : { k: "rule" };
    if (id === "count") {
      c = cnt(w.t, w.n);
      for (var qi = 0; qi < 3; qi++) { var q = "FEV".charAt(qi); if (w.mk[q].length !== c[q]) { w.hl = q === "F" && w.mk.F.length < c.F ? "base" : null; return { k: q, n: w.mk[q].length }; } }
      return null;
    }
    if (id === "euler") return +w.v.a === 2 && +w.v.b === 2 ? null : { k: "eu" };
    if (id === "setn") return cnt(w.t, w.n).E === 24 ? null : { k: "set", e: cnt(w.t, w.n).E };
    return null;
  },
  reveal: function (r, id, w) {
    var c = r.t ? cnt(r.t, r.n) : null;
    if (id === "predict") { w.v.F = String(c.F); w.v.E = String(c.E); w.v.V = String(c.V); }
    if (id === "count") { c = cnt(w.t, w.n); w.mk = { F: range(c.F), E: range(c.E), V: range(c.V) }; w.hl = null; }
    if (id === "euler") { w.v.a = "2"; w.v.b = "2"; }
    if (id === "setn") { w.n = 12; }
  },
  pick: function (r) { var p = r.pick; return { opts: p[2].map(function (k) { return tr(k); }), ans: tr(p[1]) }; },
  truth: function (r) {
    var last = r.steps[r.steps.length - 1];
    if (last === "euler") return "2, 2"; if (last === "setn") return "12"; if (last === "slide") return truthOf(r);
    return tr(r.pick[1]);
  },
  msg: function (r, id, kind, j) {
    var w = S.w, c;
    if (id === "predict") {
      if (r.rule) return kind === "right" ? tr("rRule") : kind === "ans" ? tr("ansRule") : tr("missRule");
      return tr(predOk(w) ? "rPredOk" : "rPredNo");
    }
    if (id === "count") { c = cnt(w.t, w.n); return kind === "right" ? tr("rCount", { f: c.F, e: c.E, v: c.V }) : kind === "ans" ? tr("ansCount") : tr("miss" + (j ? j.k : "F"), { n: j ? j.n : 0 }); }
    if (id === "slide") return tr("rSlide");
    if (id === "euler") return kind === "right" ? tr("rEuler") : kind === "ans" ? tr("ansEuler") : tr("missEuler");
    if (id === "setn") return kind === "right" ? tr("rSet") : kind === "ans" ? tr("ansSet") : tr("missSet", { e: j ? j.e : 0 });
    if (kind === "right") return tr("rPick");
    if (kind === "ans") return tr("ansPick");
    if (r.cmpVal && S.chosen != null && ENG.pick(r, id).opts[S.chosen] === r.cmpVal) { w.cmp = true; return tr("missCmp"); }
    return tr("missPick");
  },
  hints: function (r, id, w) {
    if (id === "predict") return r.rule ? [tr("hRu1"), tr("hRu2"), tr("hRu3")] : [tr("hPc1"), tr("hPc2"), tr("hPc3")];
    if (id === "count") return [tr("hCt1"), tr("hCt2"), tr("hCt3")];
    if (id === "slide") return [tr("hSl1"), tr("hSl2"), tr("hSl3")];
    if (id === "euler") return [tr("hEu1"), tr("hEu2"), tr("hEu3")];
    if (id === "setn") return [tr("hSe1"), tr("hSe2"), tr("hSe3")];
    return r.pick[3].map(function (k) { return tr(k); });
  },
  working: function (r) {
    var out = [tr("w1"), tr("w2")], c;
    if (r.steps[r.steps.length - 1] === "euler") out.push(tr("w4"));
    else if (r.steps[0] !== "pick") { c = cnt(r.t, r.n); out.push(tr("w3", { f: c.F, e: c.E, v: c.V })); }
    return out;
  },
  snap: function (r, w, id) {
    var show = id === "slide" || id === "setn" || id === "euler" || S.closed, c = r.steps[0] === "pick" && id !== "setn" ? null : cnt(w.t, w.n);
    return { solidType: id === "euler" || (isPick(id) && r.steps[0] === "pick") ? null : w.t, sides: w.n, highlight: w.mode, cardIndex: S.i,
      faces: show && c ? c.F : null, edges: show && c ? c.E : null, vertices: show && c ? c.V : null,
      markedFaces: w.mk.F.length, markedEdges: w.mk.E.length, markedVertices: w.mk.V.length };
  },
  solve: function (r, id, w) {
    var c;
    if (id === "predict") { c = cnt(w.t, w.n); w.v = { F: String(c.F), E: String(c.E), V: String(c.V), a: "", b: "" }; }
    if (id === "count") { c = cnt(w.t, w.n); w.mk = { F: range(c.F), E: range(c.E), V: range(c.V) }; }
    if (id === "slide") { w.rows = [{ t: "prism", n: 3 }, { t: "prism", n: 4 }, { t: "pyr", n: 3 }, { t: "pyr", n: 4 }]; }
    if (id === "euler") { w.v.a = "2"; w.v.b = "2"; }
    if (id === "setn") { w.n = 12; }
  },
  wrong: function (r, id, w) {
    if (id === "predict") w.v = { F: "1", E: "1", V: "1", a: "", b: "" };
    if (id === "count") w.mk = { F: [0], E: [], V: [] };
    if (id === "euler") { w.v.a = "3"; w.v.b = "3"; }
    if (id === "setn") { w.n = 4; }
  },
  introArt: function (g, x, y, wd, h) { var s = mkSolid("prism", 5), pj = projSolid(s, 30, 24, x + wd / 2, y + h / 2, 90); drawSolid(g, pj, {}); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId();
    if (kind === "down") { DR.x = x; DR.y = y; }
    else if (kind === "move") {
      if (moved && !w.turn) { w.yaw += (x - DR.x) * 0.45; w.pitch = clampN(w.pitch + (y - DR.y) * 0.35, -80, 80); }
      DR.x = x; DR.y = y;
    } else if (kind === "up" && !moved && name === "" && id === "count") tapPart(x, y);
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), done = S.closed, c, x0;
    tickTurn(w); PJ = null;
    if (id === "euler") {
      drawPair(g, 44, 52, 656, bh - 80, pairOf(r), { pills: true });
      txt(g, tr("tEu"), 730, 76, { size: "label", fill: C.inkSoft, weight: REG, maxw: 360 });
      field(g, "a", 720, 94, 360, tr("prism"), w.v.a, w.sel === "a"); field(g, "b", 720, 210, 360, tr("pyramid"), w.v.b, w.sel === "b");
      keypad(g, bw - 44 - 320, 52);
      return;
    }
    if (pk && id === "pick" && r.steps[1] === "euler") { drawPair(g, 44, 52, bw - 88, bh - 80, pairOf(r), { pills: false }); return; }
    if (pk && r.steps[1] === "setn") {   /* the pyramid with 24 edges: no solid is drawn, so no n can be read off the picture */
      statRow(g, 80, 90, bw - 160, 120, tr("pyramid"), 24 + " " + tr("fE"), C.coral);
      statRow(g, 80, 240, bw - 160, 120, tr("sidesQ"), "?", C.accent);
      return;
    }
    if (pk && w.cmp) {   /* a prism count was given for a pyramid: both solids side by side, the extra parts in gold */
      drawPair(g, 44, 52, bw - 88, bh - 80, [{ t: "pyr", n: r.n }, { t: "prism", n: r.n }], { pills: true, extra: 1, legend: true });
      return;
    }
    c = cnt(w.t, w.n);
    viewSingle(g, bw, bh, w.t, w.n, { mk: id === "slide" || id === "setn" ? null : tot(w) ? w.mk : (r.rule && S.si >= 1) ? { F: range(c.F), E: range(c.E), V: range(c.V) } : null, hl: w.hl });
    if (id === "predict") {
      ["F", "E", "V"].forEach(function (q, j) { field(g, q, 700, 56 + j * 116, 380, tr("f" + q), w.v[q], w.sel === q); });
      wrapTxt(g, tr(r.rule ? "tGuessR" : "tGuessT"), 700, 430, 380, { size: "micro", max: 2 });
      keypad(g, bw - 44 - 320, 52);
    } else if (id === "count") {
      ["F", "E", "V"].forEach(function (q, j) {
        var b = bbtn(g, "mode:" + q, tr("f" + q), 700, 56 + j * 116, 380, 104, null, function () { w.mode = q; w.hl = null; sfx.tick(); }, { kind: "ghost", selected: w.mode === q, r: 22, dim: false });
        el("circle", { cx: 700 + 36, cy: 56 + j * 116 + 52, r: 15, fill: KCOL[q] }, b);
        txt(b, tr("f" + q) + ": " + w.mk[q].length, 700 + 68, 56 + j * 116 + 63, { size: "prompt", fill: C.ink, maxw: 380 - 68 - 20, sizes: ["prompt", "label", "micro"] });
      });
      bbtn(g, "clear", "Clear", 1096, 56, 340, 104, tr("clear"), function () { w.mk = { F: [], E: [], V: [] }; w.hl = null; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: done || !tot(w) });
      wrapTxt(g, tr("tip" + w.mode), 1096, 214, 340, { size: "micro", max: 5 });
    } else if (id === "slide") {
      x0 = 680;
      bbtn(g, "t:prism", tr("prism"), x0, 56, 176, 104, tr("prism"), function () { changeT("prism"); }, { kind: "ghost", selected: w.t === "prism", dim: false, size: "prompt" });
      bbtn(g, "t:pyr", tr("pyramid"), x0 + 188, 56, 176, 104, tr("pyramid"), function () { changeT("pyr"); }, { kind: "ghost", selected: w.t === "pyr", dim: false, size: "prompt" });
      stepper(g, "n", x0 + 384, 56, 366, 104, "n = " + w.n, function () { changeN(-1); }, function () { changeN(1); }, { minusOff: w.n <= 3, plusOff: w.n >= 12 });
      ["F", "E", "V"].forEach(function (q, j) { countChip(g, x0 + j * 254, 176, 242, q, c[q], w.dl ? w.dl[q] : null); });
      tableDraw(g, x0, 296, 750, 186, w.rows);
    } else if (id === "setn") {
      x0 = 700;
      stepper(g, "n", x0, 56, 420, 104, "n = " + w.n, function () { changeN(-1); }, function () { changeN(1); }, { off: done, minusOff: w.n <= 3, plusOff: w.n >= 12 });
      ["F", "E", "V"].forEach(function (q, j) { countChip(g, x0 + j * 254, 176, 242, q, c[q], null); });
      pill2(g, x0, 296, 750, 80, tr("tTarget"), { size: "prompt", stroke: C.coral });
    } else if (pk) {   /* pick: the solid with its counter beside it */
      ["F", "E", "V"].forEach(function (q, j) { statRow(g, 640, 56 + j * 116, 366, 104, tr("f" + q), c[q], KCOL[q]); });
    }
  }
};
STR.sidesQ = ["Sides of the base, n", "आधार की भुजाएँ, n", "આધારની બાજુઓ, n"];
ENG.geo = function () {
  if (!PJ) return null;
  return { mode: S.w.mode, yaw: S.w.yaw, pitch: S.w.pitch,
    faces: PJ.faces.filter(function (f) { return f.front; }).map(function (f) { return { id: f.id, c: centroid(f.poly) }; }),
    edges: PJ.edges.map(function (e) { return { id: e.id, front: e.front, m: [(e.a.x + e.b.x) / 2, (e.a.y + e.b.y) / 2] }; }),
    verts: PJ.P.map(function (p, i) { return { id: i, front: PJ.vf[i], p: [p.x, p.y] }; }) };
};
ENG.pillKeys = { sPredict: 0, sRule: 0, sCount: 0, sSlide: 0, sPick: 0, sEuler: 0, sSet: 0, mTallyF: { n: 12 }, mTallyE: { n: 36 }, mTallyV: { n: 24 }, mNone: 0, mRow: { n: 12, f: 14, e: 36, v: 24 },
  rPredOk: 0, rPredNo: 0, rRule: 0, missRule: 0, ansRule: 0, rCount: { f: 14, e: 36, v: 24 }, missF: { n: 12 }, missE: { n: 36 }, missV: { n: 24 }, ansCount: 0, rSlide: 0, rPick: 0, missPick: 0, missCmp: 0, ansPick: 0,
  rEuler: 0, missEuler: 0, ansEuler: 0, rSet: 0, missSet: { e: 36 }, ansSet: 0,
  hPc1: 0, hPc2: 0, hPc3: 0, hRu1: 0, hRu2: 0, hRu3: 0, hCt1: 0, hCt2: 0, hCt3: 0, hSl1: 0, hSl2: 0, hSl3: 0, hSd1: 0, hSd2: 0, hSd3: 0, hPy1: 0, hPy2: 0, hPy3: 0, hGr1: 0, hGr2: 0, hGr3: 0,
  hRl1: 0, hRl2: 0, hRl3: 0, hMr1: 0, hMr2: 0, hMr3: 0, hEu1: 0, hEu2: 0, hEu3: 0, hQ1: 0, hQ2: 0, hQ3: 0, hSe1: 0, hSe2: 0, hSe3: 0 };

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
post({ type: "ready", toolId: TOOL_ID, toolKey: "solid_parts_counter" });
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
