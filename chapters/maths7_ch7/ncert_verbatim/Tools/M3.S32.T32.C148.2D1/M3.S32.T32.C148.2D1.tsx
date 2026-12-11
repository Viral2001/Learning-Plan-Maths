// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch7_viral_newtools/class7_ch7_altitude_explorer.html ("Altitude Explorer", M3.S32.T32.C148.2D1; the HTML's own id was class7_ch7_altitude_explorer).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S32.T32.C148.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Altitude Explorer board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Altitude Explorer"></svg>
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
/* Altitude Explorer · M3.S32.T32.C148.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 7 A Tale of Three Intersecting Lines.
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
var TOOL_ID = "M3.S32.T32.C148.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch7:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Altitude Explorer
// KEY: altitude_explorer
// PICS: hero_altitude

/* NCERT Ganita Prakash Grade 7 ch 7, "Altitudes of a Triangle". Learning object: the SET SQUARE on a drawing board.
   Tap a side to make it the base: a ruler lies along it (edge on the line, textbook style) and a small set square rests on the ruler. Slide the set square
   until its upright edge touches the opposite vertex, press Draw. The foot lands inside the side, at a vertex (the altitude IS a side), or outside on the dotted extension of the base.
   Geometry is kept in centimetres (y down); the board scale k is worked out per draw, so every number shown is read from the geometry. */
Object.assign(STR, {
  title: ["Altitude Explorer", "शीर्षलंब की खोज", "વેધની શોધ"],
  blurb: ["Slide the set square. Draw the altitudes.", "सेट स्क्वायर सरकाओ। शीर्षलंब खींचो।", "સેટ સ્ક્વેર સરકાવો. વેધ દોરો."],
  finishTitle: ["Altitudes of triangles", "त्रिभुजों के शीर्षलंब", "ત્રિકોણોના વેધ"],
  /* task cards */
  tDraw3: ["Take each side as the base. Draw all 3 altitudes.", "हर भुजा को आधार लो। तीनों शीर्षलंब खींचो।", "દરેક બાજુને પાયો લો. ત્રણેય વેધ દોરો."],
  tDrawR: ["Draw all 3 altitudes of this right triangle.", "इस समकोण त्रिभुज के तीनों शीर्षलंब खींचो।", "આ કાટકોણ ત્રિકોણના ત્રણેય વેધ દોરો."],
  tDrawA: ["Draw the altitude from A to the line BC.", "A से रेखा BC पर शीर्षलंब खींचो।", "A માંથી રેખા BC પર વેધ દોરો."],
  tDrawO: ["Draw the altitude from B.", "B से शीर्षलंब खींचो।", "B માંથી વેધ દોરો."],
  tDrawS: ["Draw an altitude on each base. Read the heights.", "हर आधार पर शीर्षलंब खींचो। ऊँचाइयाँ पढ़ो।", "દરેક પાયા પર વેધ દોરો. ઊંચાઈ વાંચો."],
  tMake: ["Drag the corners to make a triangle of your own.", "कोनों को खींचकर अपना त्रिभुज बनाओ।", "શિરોબિંદુઓ ખેંચીને તમારો પોતાનો ત્રિકોણ બનાવો."],
  tDrawM: ["Draw all three altitudes of your triangle.", "अपने त्रिभुज के तीनों शीर्षलंब खींचो।", "તમારા ત્રિકોણના ત્રણેય વેધ દોરો."],
  /* pick questions and answers */
  pAll: ["Where do the feet of all three altitudes fall?", "तीनों शीर्षलंबों के पाद कहाँ पड़ते हैं?", "ત્રણેય વેધના પાદ ક્યાં પડે છે?"],
  pBase: ["The altitude from B is perpendicular to which side?", "B से शीर्षलंब किस भुजा पर लंब है?", "B માંથી વેધ કઈ બાજુ પર લંબ છે?"],
  pFoot: ["Where does the foot of the altitude from A fall?", "A से शीर्षलंब का पाद कहाँ पड़ता है?", "A માંથી વેધનો પાદ ક્યાં પડે છે?"],
  pCount: ["How many altitudes of this triangle fall outside it?", "इस त्रिभुज के कितने शीर्षलंब बाहर पड़ते हैं?", "આ ત્રિકોણના કેટલા વેધ બહાર પડે છે?"],
  pShort: ["Which base gives the shortest altitude?", "किस आधार पर शीर्षलंब सबसे छोटा है?", "કયા પાયા પર વેધ સૌથી ટૂંકો છે?"],
  pOut: ["How many of your altitudes fell outside?", "आपके कितने शीर्षलंब बाहर पड़े?", "તમારા કેટલા વેધ બહાર પડ્યા?"],
  oIn: ["Inside it", "इसके अंदर", "તેની અંદર"], oSide: ["On a side", "भुजा पर", "બાજુ પર"], oOut: ["Outside it", "इसके बाहर", "તેની બહાર"],
  oAB: ["Side AB", "भुजा AB", "બાજુ AB"], oBC: ["Side BC", "भुजा BC", "બાજુ BC"], oCA: ["Side CA", "भुजा CA", "બાજુ CA"],
  oOnBC: ["On side BC", "भुजा BC पर", "બાજુ BC પર"], oAtB: ["At B", "B पर", "B પર"], oOutBC: ["Outside BC", "BC के बाहर", "BC ની બહાર"],
  o0: ["0", "0", "0"], o1: ["1", "1", "1"], o2: ["2", "2", "2"],
  oBBC: ["Base BC", "आधार BC", "પાયો BC"], oBCA: ["Base CA", "आधार CA", "પાયો CA"], oBAB: ["Base AB", "आधार AB", "પાયો AB"],
  /* board words */
  baseW: ["Base", "आधार", "પાયો"], ext: ["Extend base", "आधार बढ़ाओ", "પાયો લંબાવો"], draw: ["Draw", "खींचो", "દોરો"],
  sideAlt: ["side + altitude", "भुजा + शीर्षलंब", "બાજુ + વેધ"],
  fIn: ["inside", "अंदर", "અંદર"], fOut: ["outside", "बाहर", "બહાર"], fAt: ["on a side", "भुजा पर", "બાજુ પર"],
  angW: ["Angle", "कोण", "ખૂણો"], footOf: ["{v}'s foot: {k}", "{v} का पाद: {k}", "{v} નો પાદ: {k}"], summary: ["Summary", "सार", "સારાંશ"],
  /* pill: guidance */
  sayDraw: ["Tap a side to choose the base.", "आधार चुनने के लिए भुजा दबाओ।", "પાયો પસંદ કરવા બાજુ ટેપ કરો."],
  sayMake: ["Drag the corners of the triangle.", "त्रिभुज के कोनों को खींचो।", "ત્રિકોણના શિરોબિંદુઓ ખેંચો."],
  sayPick: ["Look at your drawing. Pick an answer.", "अपनी आकृति देखो। उत्तर चुनो।", "તમારી આકૃતિ જુઓ. જવાબ પસંદ કરો."],
  mBase: ["Base {n}. Slide the set square.", "आधार {n}। सेट स्क्वायर सरकाओ।", "પાયો {n}. સેટ સ્ક્વેર સરકાવો."],
  mTouch: ["The edge touches {v}. Press Draw.", "किनारा {v} को छूता है। खींचो दबाओ।", "ધાર {v} ને અડે છે. દોરો દબાવો."],
  mGap: ["The edge is {d} cm from {v}.", "किनारा {v} से {d} सेमी दूर है।", "ધાર {v} થી {d} સેમી દૂર છે."],
  mNoBase: ["First tap a side to be the base.", "पहले आधार के लिए भुजा दबाओ।", "પહેલાં પાયા માટે બાજુ ટેપ કરો."],
  mExt: ["Extend the base before you draw.", "खींचने से पहले आधार बढ़ाओ।", "દોરતા પહેલાં પાયો લંબાવો."],
  mExtOn: ["The base is extended with dots.", "आधार बिंदुओं से बढ़ाया गया।", "પાયો ટપકાંથી લંબાવ્યો."],
  mExtOff: ["The dotted extension is removed.", "बिंदीदार विस्तार हटा दिया।", "ટપકાંવાળો વિસ્તાર હટાવ્યો."],
  mAlready: ["That altitude is already drawn.", "वह शीर्षलंब बन चुका है।", "તે વેધ દોરાઈ ગયો છે."],
  mDrew: ["Altitude from {v}: {h} cm.", "{v} से शीर्षलंब: {h} सेमी।", "{v} માંથી વેધ: {h} સેમી."],
  mDrewSide: ["{s} is a side and an altitude!", "{s} भुजा भी है और शीर्षलंब भी!", "{s} બાજુ પણ છે અને વેધ પણ!"],
  mBad: ["Keep the corners apart and on the paper.", "कोने दूर-दूर और कागज़ पर रखो।", "શિરોબિંદુઓ દૂર-દૂર અને કાગળ પર રાખો."],
  /* pill: results */
  rMake: ["Your triangle is ready!", "आपका त्रिभुज तैयार है!", "તમારો ત્રિકોણ તૈયાર છે!"],
  rDraw1: ["All three altitudes are drawn!", "तीनों शीर्षलंब खिंच गए!", "ત્રણેય વેધ દોરાઈ ગયા!"],
  rDraw2: ["All three altitudes are drawn!", "तीनों शीर्षलंब खिंच गए!", "ત્રણેય વેધ દોરાઈ ગયા!"],
  rDraw3: ["The altitude from A is drawn!", "A से शीर्षलंब खिंच गया!", "A માંથી વેધ દોરાઈ ગયો!"],
  rDraw4: ["The altitude from B is drawn!", "B से शीर्षलंब खिंच गया!", "B માંથી વેધ દોરાઈ ગયો!"],
  rDraw5: ["Now compare the three heights.", "अब तीनों ऊँचाइयाँ मिलाओ।", "હવે ત્રણેય ઊંચાઈ સરખાવો."],
  rDraw6: ["All three altitudes are drawn!", "तीनों शीर्षलंब खिंच गए!", "ત્રણેય વેધ દોરાઈ ગયા!"],
  rPick1: ["Yes! All inside, as the triangle is acute.", "हाँ! न्यूनकोण त्रिभुज में सब अंदर हैं।", "હા! લઘુકોણ ત્રિકોણમાં બધા અંદર છે."],
  rPick2: ["Right! It is perpendicular to CA.", "सही! वह CA पर लंब है।", "સાચું! તે CA પર લંબ છે."],
  rPick3: ["Right! The foot lies outside BC.", "सही! पाद BC के बाहर है।", "સાચું! પાદ BC ની બહાર છે."],
  rPick4: ["Right! Two fall outside, one inside.", "सही! दो बाहर, एक अंदर।", "સાચું! બે બહાર, એક અંદર."],
  rPick5: ["Right! The longest side gives the shortest.", "सही! सबसे लंबी भुजा पर सबसे छोटा।", "સાચું! સૌથી લાંબી બાજુ પર સૌથી ટૂંકો."],
  rPick6: ["Right! That matches the summary.", "सही! यह सार से मेल खाता है।", "સાચું! તે સારાંશ સાથે મેળ ખાય છે."],
  missDraw: ["Some altitude is still missing.", "कोई शीर्षलंब अभी बाकी है।", "કોઈ વેધ હજી બાકી છે."],
  missPick: ["Look at your altitudes again.", "अपने शीर्षलंब फिर देखो।", "તમારા વેધ ફરી જુઓ."],
  ansDraw: ["Here are the altitudes, drawn for you.", "ये रहे शीर्षलंब, तुम्हारे लिए खींचे।", "આ રહ્યા વેધ, તમારા માટે દોર્યા."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints */
  hD1: ["Which line is the altitude perpendicular to?", "शीर्षलंब किस रेखा पर लंब होता है?", "વેધ કઈ રેખા પર લંબ હોય છે?"],
  hD2: ["Slide the set square to the top vertex.", "सेट स्क्वायर को ऊपरी शीर्ष तक सरकाओ।", "સેટ સ્ક્વેરને ઉપરના શિરોબિંદુ સુધી સરકાવો."],
  hD3: ["Foot beyond the base? Extend the base.", "पाद आधार से आगे? आधार बढ़ाओ।", "પાદ પાયાથી આગળ? પાયો લંબાવો."],
  hM1: ["Drag a corner. Watch the dotted line from A.", "कोना खींचो। A की बिंदीदार रेखा देखो।", "શિરોબિંદુ ખેંચો. A ની ટપકાંવાળી રેખા જુઓ."],
  hM2: ["Make one angle bigger than 90 degrees.", "एक कोण 90 अंश से बड़ा बनाओ।", "એક ખૂણો 90 અંશથી મોટો બનાવો."],
  hM3: ["Watch the foot slide off the side BC.", "देखो पाद भुजा BC से बाहर खिसकता है।", "જુઓ પાદ બાજુ BC ની બહાર સરકે છે."],
  hP1a: ["Look at the three right-angle marks.", "तीनों समकोण चिह्न देखो।", "ત્રણેય કાટકોણ ચિહ્ન જુઓ."],
  hP1b: ["Is any foot beyond the end of a side?", "क्या कोई पाद भुजा के सिरे से आगे है?", "શું કોઈ પાદ બાજુના છેડાથી આગળ છે?"],
  hP1c: ["Check each foot against its side's two corners.", "हर पाद को उसकी भुजा के दोनों शीर्षों से मिलाओ।", "દરેક પાદને તેની બાજુના બંને શિરોબિંદુ સાથે સરખાવો."],
  hP2a: ["Find the side opposite to B.", "B के सम्मुख भुजा ढूँढो।", "B ની સામેની બાજુ શોધો."],
  hP2b: ["For B's altitude, which side was the base?", "B के शीर्षलंब के लिए आधार कौन-सी भुजा थी?", "B ના વેધ માટે પાયો કઈ બાજુ હતો?"],
  hP2c: ["It rested on the side not touching B.", "वह उस भुजा पर था जो B को नहीं छूती।", "તે B ને ન અડતી બાજુ પર હતો."],
  hP3a: ["Look where the dotted line ends.", "देखो बिंदीदार रेखा कहाँ खत्म होती है।", "ટપકાંવાળી રેખા ક્યાં પૂરી થાય છે તે જુઓ."],
  hP3b: ["Is the foot between B and C?", "क्या पाद B और C के बीच है?", "શું પાદ B અને C ની વચ્ચે છે?"],
  hP3c: ["Is the foot on the side or on the dotted part?", "पाद भुजा पर है या बिंदीदार भाग पर?", "પાદ બાજુ પર છે કે ટપકાંવાળા ભાગ પર?"],
  hP4a: ["Think about the other two altitudes.", "बाकी दो शीर्षलंबों के बारे में सोचो।", "બાકીના બે વેધ વિશે વિચારો."],
  hP4b: ["Picture the altitudes from A and C too.", "A और C के शीर्षलंब भी सोचो।", "A અને C ના વેધ પણ વિચારો."],
  hP4c: ["B's is inside. Where do A's and C's fall?", "B का अंदर है। A और C के कहाँ पड़ते हैं?", "B નો અંદર છે. A અને C ના ક્યાં પડે છે?"],
  hP5a: ["Compare the three height readouts.", "तीनों ऊँचाइयों की तुलना करो।", "ત્રણેય ઊંચાઈની સરખામણી કરો."],
  hP5b: ["Find the smallest number in cm.", "सेमी में सबसे छोटी संख्या ढूँढो।", "સેમીમાં સૌથી નાની સંખ્યા શોધો."],
  hP5c: ["Which base was it drawn on?", "वह किस आधार पर खींचा था?", "તે કયા પાયા પર દોર્યો હતો?"],
  hP6a: ["Look at where each foot lands.", "देखो हर पाद कहाँ पड़ता है।", "જુઓ દરેક પાદ ક્યાં પડે છે."],
  hP6b: ["Count the feet on a dotted line.", "बिंदीदार रेखा पर पाद गिनो।", "ટપકાંવાળી રેખા પરના પાદ ગણો."],
  hP6c: ["A right triangle has none outside.", "समकोण त्रिभुज में कोई बाहर नहीं।", "કાટકોણ ત્રિકોણમાં કોઈ બહાર નથી."],
  w1: ["An altitude is the perpendicular from a vertex to the line of the opposite side.", "शीर्षलंब किसी शीर्ष से सम्मुख भुजा की रेखा पर डाला गया लंब है।", "વેધ એટલે શિરોબિંદુથી સામેની બાજુની રેખા પર દોરેલો લંબ."],
  w2: ["It falls inside an acute triangle, along a side in a right triangle and outside in an obtuse one.", "यह न्यूनकोण त्रिभुज में अंदर, समकोण में भुजा पर और अधिक कोण में बाहर पड़ता है।", "તે લઘુકોણ ત્રિકોણમાં અંદર, કાટકોણમાં બાજુ પર અને ગુરુકોણમાં બહાર પડે છે."]
});

var NM = ["A", "B", "C"], VW = { ox: 0, oy: 0, k: 50 }, SQ = { grab: 0, sz: 190 }, VOFF = [0, 0], BR = { x: 0, y: 0, w: 0, h: 0 }, TOL = 0.3, DW = 11, DH = 7, HF = 0.28, EXT_MS = 800, ALT_MS = 650;
function prog(at, ms) { return at ? 1 - Math.pow(1 - clampN((now() - at) / ms, 0, 1), 3) : 1; }   /* 0 -> 1 since `at` (0 = no animation: already there), eased out */
var RR = [
  { steps: ["draw", "pick"], V: [[2.6, 0], [0, 3.9], [6.4, 4.6]], need: [0, 1, 2], pre: [], tk: "tDraw3", ok: "rDraw1", rp: "rPick1", pq: "pAll", pa: "oIn", po: ["oIn", "oSide", "oOut"], ph: ["hP1a", "hP1b", "hP1c"] },
  { steps: ["draw", "pick"], V: [[0, 0], [0, 3.4], [5, 3.4]], need: [0, 1, 2], pre: [], tk: "tDrawR", ok: "rDraw2", rp: "rPick2", pq: "pBase", pa: "oCA", po: ["oAB", "oBC", "oCA"], ph: ["hP2a", "hP2b", "hP2c"] },
  { steps: ["draw", "pick"], V: [[0, 0.4], [1.8, 3.4], [7, 3.4]], need: [0], pre: [], tk: "tDrawA", ok: "rDraw3", rp: "rPick3", pq: "pFoot", pa: "oOutBC", po: ["oOnBC", "oAtB", "oOutBC"], ph: ["hP3a", "hP3b", "hP3c"] },
  { steps: ["draw", "pick"], V: [[0, 0.4], [1.8, 3.4], [7, 3.4]], need: [1], pre: [], tk: "tDrawO", ok: "rDraw4", rp: "rPick4", pq: "pCount", pa: "o2", po: ["o0", "o1", "o2"], ph: ["hP4a", "hP4b", "hP4c"] },
  { steps: ["draw", "pick"], V: [[6.8, 4], [2.2, 0], [0, 3.6]], need: [0, 1, 2], pre: [], tk: "tDrawS", ok: "rDraw5", rp: "rPick5", pq: "pShort", dyn: "short", po: ["oBBC", "oBCA", "oBAB"], ph: ["hP5a", "hP5b", "hP5c"] },
  { steps: ["make", "draw", "pick"], V: [[5.2, 1.2], [1.6, 5.4], [8.9, 5.8]], need: [0, 1, 2], pre: [], own: true, tk: "tDrawM", ok: "rDraw6", rp: "rPick6", pq: "pOut", dyn: "out", po: ["o0", "o1", "o2"], ph: ["hP6a", "hP6b", "hP6c"] }
];

/* ---- geometry (cm, y down) ---- */
function sp(p) { return [VW.ox + p[0] * VW.k, VW.oy + p[1] * VW.k]; }
function cp(q) { return [(q[0] - VW.ox) / VW.k, (q[1] - VW.oy) / VW.k]; }
function sideName(i) { return NM[(i + 1) % 3] + NM[(i + 2) % 3]; }
function binfo(V, i) {   /* the base opposite vertex i: its end points, direction, length, and where the altitude from V[i] lands */
  var P0 = V[(i + 1) % 3], P1 = V[(i + 2) % 3], d = subP(P1, P0), L = Math.hypot(d[0], d[1]), u = [d[0] / L, d[1] / L], t = dotP(subP(V[i], P0), u), f = addP(P0, mulP(u, t));
  return { P0: P0, P1: P1, u: u, L: L, V: V[i], t: t, foot: f, h: dist(V[i], f) };
}
function fkind(V, i) {   /* "in" (between the ends of the side), "at" (on a vertex: the altitude is a side), "out" (on the extension) */
  var b = binfo(V, i), e = 0.08;
  if (Math.abs(b.t) < e) return { k: "at", v: (i + 1) % 3 };
  if (Math.abs(b.t - b.L) < e) return { k: "at", v: (i + 2) % 3 };
  return { k: b.t > 0 && b.t < b.L ? "in" : "out", v: -1 };
}
function angAt(V, i) { return Math.acos(clampN(dotP(unitP(subP(V[(i + 1) % 3], V[i])), unitP(subP(V[(i + 2) % 3], V[i]))), -1, 1)) / D2R; }
function segDist(p, a, b) { var d = subP(b, a), t = clampN(dotP(subP(p, a), d) / (dotP(d, d) || 1), 0, 1); return dist(p, addP(a, mulP(d, t))); }
function kindW(k) { return tr(k === "in" ? "fIn" : k === "out" ? "fOut" : "fAt"); }
function outCount(V) { var n = 0, i; for (i = 0; i < 3; i++) if (fkind(V, i).k === "out") n++; return n; }
function sqPose(V, i, s) {   /* the set square: its right-angle corner c on the base line at s; u2 runs along the base, pr (the upright edge) points towards V[i] */
  var b = binfo(V, i), pr0 = [b.u[1], -b.u[0]], flip = dotP(pr0, subP(V[i], b.P0)) < 0, u2 = flip ? mulP(b.u, -1) : b.u, pr = [u2[1], -u2[0]];
  return { c: addP(b.P0, mulP(b.u, s)), u2: u2, pr: pr };
}
function hpos(w, i, s) { var q = sqPose(w.V, i, s), a = HF * SQ.sz / VW.k; return addP(q.c, addP(mulP(q.u2, a), mulP(q.pr, a))); }
function validOwn(V) {   /* the triangle of your own: apart, inside the paper, and every foot on the paper too */
  var i, m;
  for (i = 0; i < 3; i++) {
    if (V[i][0] < 0.7 || V[i][0] > DW - 0.7 || V[i][1] < 0.7 || V[i][1] > DH - 0.7) return false;
    var b = binfo(V, i); if (b.L < 2) return false;
    if (b.foot[0] < 0.15 || b.foot[0] > DW - 0.15 || b.foot[1] < 0.15 || b.foot[1] > DH - 0.15) return false;
  }
  m = Math.max(binfo(V, 0).L, binfo(V, 1).L, binfo(V, 2).L);
  return Math.abs((V[1][0] - V[0][0]) * (V[2][1] - V[0][1]) - (V[1][1] - V[0][1]) * (V[2][0] - V[0][0])) / m >= 0.8;
}
function snapRight(V, i, p) {   /* a magnet: a corner dragged near the spot that makes a right angle somewhere jumps onto it */
  var j = (i + 1) % 3, k = (i + 2) % 3, m = midP(V[j], V[k]), rr = dist(V[j], V[k]) / 2, d = dist(p, m), q, a, e, n;
  if (d > 1e-6 && Math.abs(d - rr) * VW.k < 22) return addP(m, mulP(subP(p, m), rr / d));
  for (n = 0; n < 2; n++) {
    a = n ? V[k] : V[j]; e = n ? V[j] : V[k];
    q = footOf(p, a, addP(a, [-(e[1] - a[1]), e[0] - a[0]]));
    if (dist(p, q) * VW.k < 22) return q;
  }
  return p;
}
function moveVertex(w, i, cand) {
  var V2 = w.V.map(function (p) { return [p[0], p[1]]; });
  V2[i] = snapRight(w.V, i, cand);
  if (!validOwn(V2)) { if (!w.badAt || now() - w.badAt > 2500) { w.badAt = now(); say(tr("mBad"), "info"); } return; }
  w.V = V2;
}
function gapOf(w, i) { return Math.abs(w.s[i] - binfo(w.V, i).t); }
function touching(w, i) { return gapOf(w, i) < 1e-6; }   /* the ONE test: the lit vertex, the pill and Draw all ask this */
function edgeText(w) { var i = w.base; return touching(w, i) ? tr("mTouch", { v: NM[i] }) : tr("mGap", { d: fmt(gapOf(w, i), 1), v: NM[i] }); }
function selectBase(w, i) {
  var b = binfo(w.V, i); w.base = i; w.seen[i] = 1; w.tch = false;
  if (w.s[i] == null) w.s[i] = b.t > b.L / 2 ? 0.12 * b.L : 0.88 * b.L;
  sfx.tick(); say(tr("mBase", { n: sideName(i) }), "info");
}
function tapSide(x, y) {
  var w = S.w, p = cp([x, y]), best = -1, bd = 1e9, i;
  for (i = 0; i < 3; i++) { var e = binfo(w.V, i), d = segDist(p, e.P0, e.P1) * VW.k; if (d < bd) { bd = d; best = i; } }
  if (best >= 0 && bd < 60) selectBase(w, best);
}
function slideTo(w, s) {
  var i = w.base, b = binfo(w.V, i), c, sn = rulerSpan(b);
  s = clampN(s, sn[0], sn[1]);
  if (Math.abs(s - b.t) < TOL) s = b.t;
  c = sp(addP(b.P0, mulP(b.u, s)));
  if (c[0] < BR.x || c[0] > BR.x + BR.w || c[1] < BR.y || c[1] > BR.y + BR.h) return;
  w.s[i] = s;
  var touch = touching(w, i);
  if (touch && !w.tch) sfx.pop();
  w.tch = touch; say(edgeText(w), "info");   /* the pill follows the square, so it never says "touches" about a place the square has left */
}
function toggleExt() {
  var w = S.w, i = w.base; if (i < 0) { softMiss(tr("mNoBase")); return; }
  w.ext[i] = w.ext[i] ? 0 : 1; w.extAt[i] = w.ext[i] ? now() : 0; if (w.ext[i]) tween(EXT_MS + 80); sfx.tick(); say(tr(w.ext[i] ? "mExtOn" : "mExtOff"), "info");
}
function doDraw() {
  var w = S.w, i = w.base, r = roundOf(); if (i < 0) { softMiss(tr("mNoBase")); return; }
  if (w.alts[i]) { sfx.tick(); say(tr("mAlready"), "info"); return; }
  var b = binfo(w.V, i), fk = fkind(w.V, i);
  if (!touching(w, i)) { softMiss(edgeText(w)); return; }   /* the same words the pill showed while sliding */
  if (fk.k === "out" && !w.ext[i]) { softMiss(tr("mExt")); return; }
  w.alts[i] = 1; w.s[i] = b.t; w.altAt[i] = now(); tween(ALT_MS + 80); sfx.ok();   /* the altitude drops from the vertex to the foot */
  if (fk.k === "at") say(tr("mDrewSide", { s: [NM[i], NM[fk.v]].sort().join("") }), "good");
  else say(tr("mDrew", { v: NM[i], h: fmt(b.h, 1) }), "good");
}
function putAlt(w, i) { var b = binfo(w.V, i); w.seen[i] = 1; VT.key = ""; w.alts[i] = 1; w.s[i] = b.t; if (fkind(w.V, i).k === "out") w.ext[i] = 1; w.base = i; }
function drawnN(r, w) { return r.need.filter(function (i) { return w.alts[i]; }).length; }
var VT = { key: "", wk: "", from: null, to: null, at: 0 };
function fitView(w, r, x0, y0, pw, ph, want, frame) {
  var k, padX = 60, padY = 84, nv, key, wk, p, a, z;   /* the ruler's body hangs 76 units off whichever side is the base: keep room on both */
  if (frame) {   /* while the corners are dragged the triangle of your own lives in a fixed 11 x 7 cm frame */
    k = Math.min((pw - 40) / DW, (ph - 40) / DH);
    nv = { k: k, ox: x0 + (pw - k * DW) / 2, oy: y0 + (ph - k * DH) / 2 };
  } else {   /* otherwise the triangle, with the feet this step really uses, is centred - never the feet of altitudes nobody draws */
    var pts = w.V.slice(), xs, ys, x1, x2, y1, y2, q;
    want.forEach(function (j) { pts.push(binfo(w.V, j).foot); });
    if (w.base >= 0 && want.indexOf(w.base) >= 0) { q = sqPose(w.V, w.base, binfo(w.V, w.base).t); pts.push(addP(q.c, addP(q.u2, q.pr))); }   /* the set square's grip beside the foot stays on the paper too */
    xs = pts.map(function (p2) { return p2[0]; }); ys = pts.map(function (p2) { return p2[1]; });
    x1 = Math.min.apply(null, xs); x2 = Math.max.apply(null, xs); y1 = Math.min.apply(null, ys); y2 = Math.max.apply(null, ys);
    k = Math.min(72, (pw - 2 * padX) / (x2 - x1), (ph - 2 * padY) / (y2 - y1));
    nv = { k: k, ox: x0 + pw / 2 - k * (x1 + x2) / 2, oy: y0 + ph / 2 - k * (y1 + y2) / 2 };
  }
  /* a new step or paper snaps to its view; a base picked whose foot is off the paper makes the view glide out to take it in */
  key = S.i + "|" + stepId() + "|" + [x0, y0, pw, ph].map(Math.round).join(",") + "|" + !!frame; wk = want.join(",") + "|" + (w.base >= 0 && want.indexOf(w.base) >= 0 ? w.base : "");
  if (VT.key !== key) VT = { key: key, wk: wk, from: nv, to: nv, at: 0 };
  else if (VT.wk !== wk) { VT = { key: key, wk: wk, from: { k: VW.k, ox: VW.ox, oy: VW.oy }, to: nv, at: now() }; tween(560); }
  else if (!VT.at) VT.from = VT.to = nv;
  p = prog(VT.at, 480); a = VT.from; z = VT.to;
  VW = { k: a.k + (z.k - a.k) * p, ox: a.ox + (z.ox - a.ox) * p, oy: a.oy + (z.oy - a.oy) * p };
}
function rulerSpan(b) { return [Math.min(0, b.t) - 0.4, Math.max(b.L, b.t) + 0.4]; }   /* the ruler covers the base and the foot, and the set square rides only on the ruler */
function baseRuler(g, b, P) {
  var sn = rulerSpan(b), lo = sn[0], hi = sn[1], A = sp(addP(b.P0, mulP(b.u, lo))), B = sp(addP(b.P0, mulP(b.u, hi)));
  var d = unitP(subP(B, A)), n = [-d[1], d[0]], RW = 76, k = VW.k, step = k < 50 ? 2 : 1, i, p, big, half, q;
  if (dotP(n, subP(sp(b.V), A)) > 0) n = [d[1], -d[0]];
  el("path", { d: pathOf([A, B, addP(B, mulP(n, RW)), addP(A, mulP(n, RW))]), fill: tex("ruler_tex"), "fill-opacity": 0.85, stroke: "#4E81B6", "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
  for (i = 0; i <= Math.floor((hi - lo) * 10); i++) {
    big = i % 10 === 0; half = i % 5 === 0; if (!big && !half && k < 40) continue;
    p = addP(A, mulP(d, i * k / 10)); gline(g, p, addP(p, mulP(n, big ? 30 : half ? 22 : 13)), "#1B3A5A", big ? 3 : 2);
    q = addP(p, mulP(n, 56));
    if (big && (i / 10) % step === 0 && !P.some(function (v) { return Math.abs(v[0] - q[0]) < 40 && Math.abs(v[1] - q[1]) < 38; })) txt(g, String(i / 10), q[0], q[1] + T.micro * 0.35, { size: "micro", anchor: "middle", fill: "#1B3A5A", weight: REG });
  }
  gline(g, A, B, "#1B3A5A", 3);   /* the drawing edge, exactly on the base line */
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var w = { V: r.V.map(function (p) { return [p[0], p[1]]; }), base: -1, s: [null, null, null], ext: [0, 0, 0], extAt: [0, 0, 0], seen: [0, 0, 0], alts: [0, 0, 0], altAt: [0, 0, 0], tch: false, badAt: 0 };
    r.pre.forEach(function (i) { w.alts[i] = 1; });
    return w;
  },
  onStep: function (r, id, w) { w.base = -1; w.tch = false; },
  task: function (r, id) { return id === "make" ? tr("tMake") : id === "draw" ? tr(r.own ? "tDrawM" : r.tk) : tr(r.pq); },
  say: function (r, id) { return id === "make" ? tr("sayMake") : id === "draw" ? tr("sayDraw") : tr("sayPick"); },
  ready: function (r, id, w) { return id === "make" ? true : id === "draw" ? drawnN(r, w) === r.need.length : true; },
  judge: function (r, id, w) { return id === "draw" && drawnN(r, w) < r.need.length ? { kind: "list" } : null; },
  reveal: function (r, id, w) { if (id === "draw") r.need.forEach(function (i) { putAlt(w, i); }); },
  pick: function (r) {
    var opts = r.po.map(function (k) { return tr(k); });
    if (r.dyn === "short") { var hs = [0, 1, 2].map(function (i) { return binfo(r.V, i).h; }), m = hs.indexOf(Math.min.apply(null, hs)); return { opts: opts, ans: opts[m] }; }
    if (r.dyn === "out") return { opts: opts, ans: String(outCount(S.w.V)) };
    return { opts: opts, ans: tr(r.pa) };
  },
  truth: function (r) { return r.pq ? this.pick(r).ans : ""; },
  msg: function (r, id, kind) {
    if (id === "make") return tr("rMake");
    if (id === "draw") return kind === "right" ? tr(r.ok) : kind === "ans" ? tr("ansDraw") : tr("missDraw");
    return kind === "right" ? tr(r.rp) : kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id) {
    if (id === "make") return [tr("hM1"), tr("hM2"), tr("hM3")];
    if (id === "draw") return [tr("hD1"), tr("hD2"), tr("hD3")];
    return r.ph.map(function (k) { return tr(k); });
  },
  working: function () { return [tr("w1"), tr("w2")]; },
  snap: function (r, w, id) {
    var hs = {}, fs = {}; [0, 1, 2].forEach(function (i) { if (w.alts[i]) { hs[NM[i]] = +fmt(binfo(w.V, i).h, 1); fs[NM[i]] = fkind(w.V, i).k; } });
    return { vertices: w.V.map(function (p) { return [+fmt(p[0], 2), +fmt(p[1], 2)]; }), base: w.base >= 0 ? sideName(w.base) : "", extended: w.ext.map(function (e, i) { return e ? sideName(i) : null; }).filter(Boolean),
      altitudesDrawn: Object.keys(hs), heightsCm: hs, foot: stepId() === "pick" && !S.closed ? {} : fs, setSquareAt: w.base >= 0 ? +fmt(w.s[w.base], 2) : null, cardIndex: S.i };
  },
  solve: function (r, id, w) { if (id === "draw") r.need.forEach(function (i) { putAlt(w, i); }); },
  wrong: function () {},
  introArt: function (g, x, y, w, h) {
    var A = [x + w * 0.5, y + h * 0.2], B = [x + w * 0.2, y + h * 0.78], C0 = [x + w * 0.8, y + h * 0.78], F = footOf(A, B, C0);
    el("path", { d: pathOf([A, B, C0]), fill: C.accentPale, stroke: "#2B2F3A", "stroke-width": 6, "stroke-linejoin": "round" }, g);
    gline(g, A, F, C.good, 7); rightAngleMark(g, F, A, C0, 26, C.good);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), p = cp([x, y]);
    if (id === "make") {
      if (name.charAt(0) === "v") {
        var i = +name.charAt(1);
        if (kind === "down") VOFF = subP(w.V[i], p); else if (kind === "move") moveVertex(w, i, addP(p, VOFF));
      }
    } else if (id === "draw") {
      if (name === "sq" && w.base >= 0) {
        var b = binfo(w.V, w.base), pr = dotP(subP(p, b.P0), b.u);
        if (kind === "down") SQ.grab = pr - w.s[w.base]; else if (kind === "move") slideTo(w, pr - SQ.grab);
      } else if (kind === "up" && !moved && name === "") tapSide(x, y);
    }
  },
  geo: function () {
    var w = S.w, o = { step: stepId(), k: VW.k, V: w.V.map(sp), base: w.base, sides: [0, 1, 2].map(function (i) { var b = binfo(w.V, i); return sp(midP(b.P0, b.P1)); }) };
    if (w.base >= 0) { var b = binfo(w.V, w.base); o.t = b.t; o.s = w.s[w.base]; o.hs = sp(hpos(w, w.base, w.s[w.base])); o.hFoot = sp(hpos(w, w.base, b.t)); o.hShort = sp(hpos(w, w.base, b.t + (b.t > b.L / 2 ? -1.2 : 1.2))); o.kind = fkind(w.V, w.base).k; }
    return o;
  },
  draw: function (g, bw, bh, sd) {
    var r = roundOf(), w = S.w, id = stepId(), pick = id === "pick", act = id === "draw", make = id === "make", i, b;
    var px = bw - 40 - 330, sx = 44, sy = 44, sw = (act ? px - 30 : bw - 40) - sx, sh = bh - sy - 28, stripW = r.own && (make || pick) ? 400 : 0;
    BR = { x: sx + 14, y: sy + 14, w: sw - 28, h: sh - 28 };
    paperSheet(g, sx, sy, sw, sh);
    fitView(w, r, sx, sy, sw - stripW, sh, [0, 1, 2].filter(function (j) { return w.alts[j] || (act && (r.need.indexOf(j) >= 0 || w.seen[j])); }), make && r.own);
    var maxH = Math.max(binfo(w.V, 0).h, binfo(w.V, 1).h, binfo(w.V, 2).h); SQ.sz = clampN(0.5 * maxH * VW.k, 150, 200);   /* a small set square: it never covers the triangle */
    var cl = el("clipPath", { id: "pclip" }, sd); el("rect", { x: sx + 3, y: sy + 3, width: sw - 6, height: sh - 6, rx: 10 }, cl);
    var gp = grp(g, { "clip-path": "url(#pclip)" }), P = w.V.map(sp), cen = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3], ks = [0, 1, 2].map(function (j) { return fkind(w.V, j); });
    var showSq = act && w.base >= 0 && !S.closed && !w.alts[w.base];
    el("path", { d: pathOf(P), fill: C.accentPale, "fill-opacity": 0.55 }, gp);
    var LT = P.map(function (v) { var o = unitP(subP(v, cen)); return [v[0] + o[0] * 40 + (o[0] < -0.3 ? -14 : o[0] > 0.3 ? 14 : 0), v[1] + o[1] * 40]; });   /* where each corner letter sits */
    if (showSq) baseRuler(gp, binfo(w.V, w.base), LT);   /* the ruler lies on the base, the set square rests on the ruler */
    /* dotted extensions of the bases the child extended (and, in "make", of the base BC for the foot of A) */
    /* the base is CONTINUED as a dotted line only where it is needed: from the end of the base towards the foot, and a little past it (a short stub each way when the foot is on the side). p grows it out of the base end. */
    function extLine(j, p) {
      var e = binfo(w.V, j), m = 0.7, spans = e.t < 0 ? [[0, e.t - m]] : e.t > e.L ? [[e.L, e.t + m]] : [[0, -0.9], [e.L, e.L + 0.9]];
      spans.forEach(function (s) {
        var a = sp(addP(e.P0, mulP(e.u, s[0]))), z = sp(addP(e.P0, mulP(e.u, s[0] + (s[1] - s[0]) * p)));
        gline(gp, a, z, C.ink, 7, "1 15");
        if (p < 1) el("circle", { cx: z[0], cy: z[1], r: 11, fill: C.purple, "fill-opacity": 0.85 }, gp);   /* the pen tip while it grows */
      });
    }
    for (i = 0; i < 3; i++) if (w.ext[i]) extLine(i, prog(w.extAt[i], EXT_MS)); else if (make && i === 0 && ks[0].k === "out") extLine(0, 1);
    /* the base in purple, a side that is also an altitude in gold */
    for (i = 0; i < 3; i++) {
      b = binfo(w.V, i);
      if (w.base === i && act) gline(gp, sp(b.P0), sp(b.P1), C.purple, 11).setAttribute("opacity", 0.5);
      if (w.alts[i] && ks[i].k === "at") gline(gp, sp(b.V), sp(w.V[ks[i].v]), C.warm, 16).setAttribute("opacity", 0.8);
    }
    var q = null, cc = null;
    if (showSq) { q = sqPose(w.V, w.base, w.s[w.base]); cc = sp(q.c); setSquareDraw(gp, cc, { size: SQ.sz, ang: angOf([0, 0], q.u2), op: 0.6 }); }
    for (i = 0; i < 3; i++) gline(gp, P[(i + 1) % 3], P[(i + 2) % 3], "#2B2F3A", 6);
    for (i = 0; i < 3; i++) if (Math.abs(angAt(w.V, i) - 90) < 0.5) rightAngleMark(gp, P[i], P[(i + 1) % 3], P[(i + 2) % 3], 34, C.accentDark);
    /* the upright edge of the set square, carried up past the vertex so the child can SEE whether it passes through it; the gap is drawn the moment the edge misses */
    if (showSq) {
      b = binfo(w.V, w.base); var hk = b.h * VW.k;
      gline(gp, cc, addP(cc, mulP(q.pr, hk + 46)), C.accentDark, 4).setAttribute("opacity", 0.9);
      if (touching(w, w.base)) el("circle", { cx: sp(b.V)[0], cy: sp(b.V)[1], r: 34, fill: "none", stroke: C.star, "stroke-width": 8 }, gp);
      else { var gq = addP(cc, mulP(q.pr, hk)); gline(gp, sp(b.V), gq, C.coral, 5, "10 8"); el("circle", { cx: gq[0], cy: gq[1], r: 8, fill: C.coral }, gp); }
    }
    /* "make": the dotted altitude from A, so the foot can be watched sliding */
    if (make) { b = binfo(w.V, 0); gline(gp, sp(b.V), sp(b.foot), C.purple, 5, "3 11"); el("circle", { cx: sp(b.foot)[0], cy: sp(b.foot)[1], r: 10, fill: "#fff", stroke: C.purple, "stroke-width": 5 }, gp); }
    /* the altitudes drawn */
    var chips = [], placed = [];
    for (i = 0; i < 3; i++) if (w.alts[i]) {
      b = binfo(w.V, i); var col = ks[i].k === "at" ? C.warm : C.good, F = sp(b.foot), V = P[i], far = sp(b.t < b.L / 2 ? b.P1 : b.P0), ap = prog(w.altAt[i], ALT_MS);
      gline(gp, V, lerpP(V, F, ap), col, 8);   /* it drops from the corner; the mark, the foot dot and the height arrive when it lands */
      if (ap < 1) continue;
      rightAngleMark(gp, F, V, far, 30, ks[i].k === "at" ? C.warmDark : C.goodDark);
      el("circle", { cx: F[0], cy: F[1], r: 8, fill: col }, gp);
      if (ks[i].k === "at") chips.push([V, F, tr("sideAlt"), { fill: C.warmPale, stroke: C.warm, ink: C.warmDark }, 1]); else chips.push([V, F, fmt(b.h, 1) + " " + tr("cm"), { fill: C.goodPale, stroke: C.good, ink: C.goodDark }, 0]);
    }
    chips.forEach(function (c) {   /* a height chip sits on its own altitude, clear of every corner and of the chips already placed */
      var cw = measure(c[2], T.micro) + 34, ux = unitP(subP(c[1], c[0])), j, pos, cand = [], d = 30 + cw / 2 * Math.abs(ux[0]) + 24 * Math.abs(ux[1]);
      var nx = [-ux[1], ux[0]], sd = cw / 2 * Math.abs(nx[0]) + 24 * Math.abs(nx[1]) + 14;
      [0.5, 0.36, 0.64, 0.24, 0.76].forEach(function (f) { cand.push(lerpP(c[0], c[1], f)); });
      [0.5, 0.36, 0.64].forEach(function (f) { [1, -1].forEach(function (sg) { cand.push(addP(lerpP(c[0], c[1], f), mulP(nx, sg * sd))); }); });   /* beside its own line, before any far spot */
      if (!c[4]) cand.push(addP(c[1], mulP(ux, d)));
      for (j = 0; j < cand.length; j++) {
        pos = [clampN(cand[j][0], BR.x + cw / 2 + 4, BR.x + BR.w - stripW - cw / 2 - 4), clampN(cand[j][1], BR.y + 30, BR.y + BR.h - 30)];
        if (!placed.some(function (q2) { return Math.abs(q2[0] - pos[0]) < (q2[2] + cw) / 2 + 8 && Math.abs(q2[1] - pos[1]) < 56; }) && !P.some(function (v) { return Math.abs(v[0] - pos[0]) < cw / 2 + 40 && Math.abs(v[1] - pos[1]) < 64; })) break;
      }
      placed.push([pos[0], pos[1], cw]); chip(gp, pos[0], pos[1], c[2], { size: "micro", fill: c[3].fill, stroke: c[3].stroke, ink: c[3].ink });
    });
    /* corners and their letters */
    for (i = 0; i < 3; i++) {
      var o = unitP(subP(P[i], cen)), hl = showSq && i === w.base && touching(w, w.base);
      pointDot(gp, P[i], NM[i], { dx: o[0] * 40, dy: o[1] * 40 + 11, anchor: o[0] < -0.3 ? "end" : o[0] > 0.3 ? "start" : "middle", fill: hl ? C.star : C.brand });
    }
    /* the strip of the triangle of your own: angles and the foot from A while it is made; the summary only with the question, and what each foot did only after the answer */
    if (stripW) {
      var X = sx + sw - 392, Y = sy + 14, rows = [];
      if (make) { for (i = 0; i < 3; i++) rows.push([tr("angW") + " " + NM[i] + " · " + fmt(angAt(w.V, i), 0) + "°", C.ink, "#fff", C.hair]); rows.push([tr("footOf", { v: "A", k: kindW(ks[0].k) }), C.accentDark, C.accentPale, C.accentLight]); }
      else {
        rows.push([tr("summary"), C.brand, null, null]);
        for (i = 0; i < 3; i++) rows.push(w.alts[i] ? [NM[i] + " · " + fmt(binfo(w.V, i).h, 1) + " " + tr("cm") + (S.closed ? " · " + kindW(ks[i].k) : ""), S.closed ? (ks[i].k === "out" ? C.accentDark : ks[i].k === "at" ? C.warmDark : C.goodDark) : C.ink, S.closed ? (ks[i].k === "out" ? C.accentPale : ks[i].k === "at" ? C.warmPale : C.goodPale) : "#fff", S.closed ? (ks[i].k === "out" ? C.accentLight : ks[i].k === "at" ? C.warm : C.good) : C.hair] : [NM[i] + " · –", C.inkSoft, "#fff", C.hair]);
      }
      rows.forEach(function (rw, j) {
        if (rw[2]) pill2(g, X, Y + j * 76, 380, 64, rw[0], { size: "micro", fill: rw[2], stroke: rw[3], ink: rw[1] }); else txt(g, rw[0], X + 12, Y + j * 76 + 44, { size: "label", fill: rw[1] });
      });
    }
    /* the control panel: choose the base, extend it, draw */
    if (act) {
      var off = S.closed, top = Math.max(sy, sy + (sh - 380) / 2);
      txt(g, tr("baseW"), px, top + 28, { size: "micro", weight: REG, fill: C.inkSoft });
      for (i = 0; i < 3; i++) {
        bbtn(g, "base" + i, "base " + sideName(i), px + i * 113, top + 44, 104, 104, sideName(i), (function (k) { return function () { selectBase(S.w, k); }; })(i), { kind: "ghost", selected: w.base === i, size: "prompt", disabled: off });
        if (w.alts[i] && r.need.indexOf(i) >= 0) { el("circle", { cx: px + i * 113 + 92, cy: top + 56, r: 13, fill: C.good, "pointer-events": "none" }, g); tickMark(g, px + i * 113 + 92, top + 57, 14, "#fff"); }
      }
      bbtn(g, "ext", "extend base", px, top + 160, 330, 104, tr("ext"), toggleExt, { kind: "ghost", selected: w.base >= 0 && !!w.ext[w.base], size: "prompt", disabled: off });
      bbtn(g, "draw", "draw altitude", px, top + 276, 330, 104, tr("draw"), doDraw, { kind: "primary", size: "prompt", disabled: off });
    }
    /* handles go LAST so nothing drawn later sits on top of them */
    if (showSq) {
      var hp = sp(hpos(w, w.base, w.s[w.base])), hg = grp(g, { "data-drag": "sq" });
      el("circle", { cx: hp[0], cy: hp[1], r: 52, fill: "transparent" }, hg);
      el("circle", { cx: hp[0], cy: hp[1], r: 28, fill: "#fff", "fill-opacity": 0.9, stroke: C.purple, "stroke-width": 5 }, hg);
      var uu = unitP(subP(sp(addP(binfo(w.V, w.base).P0, binfo(w.V, w.base).u)), sp(binfo(w.V, w.base).P0)));
      el("path", { d: pathOf([addP(hp, mulP(uu, 20)), addP(addP(hp, mulP(uu, 8)), mulP([-uu[1], uu[0]], 9)), addP(addP(hp, mulP(uu, 8)), mulP([-uu[1], uu[0]], -9))]), fill: C.purple }, hg);
      el("path", { d: pathOf([addP(hp, mulP(uu, -20)), addP(addP(hp, mulP(uu, -8)), mulP([-uu[1], uu[0]], 9)), addP(addP(hp, mulP(uu, -8)), mulP([-uu[1], uu[0]], -9))]), fill: C.purple }, hg);
    }
    if (make) for (i = 0; i < 3; i++) {
      var vg = grp(g, { "data-drag": "v" + i });
      el("circle", { cx: P[i][0], cy: P[i][1], r: 46, fill: "transparent" }, vg);
      el("circle", { cx: P[i][0], cy: P[i][1], r: 30, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, vg);
    }
  },
  pillKeys: { sayDraw: 0, sayMake: 0, sayPick: 0, mBase: { n: "BC" }, mTouch: { v: "A" }, mGap: { d: 2.9, v: "A" }, mNoBase: 0, mExt: 0, mExtOn: 0, mExtOff: 0, mAlready: 0, mDrew: { v: "A", h: 4.2 }, mDrewSide: { s: "AB" }, mBad: 0,
    rMake: 0, rDraw1: 0, rDraw2: 0, rDraw3: 0, rDraw4: 0, rDraw5: 0, rDraw6: 0, rPick1: 0, rPick2: 0, rPick3: 0, rPick4: 0, rPick5: 0, rPick6: 0, missDraw: 0, missPick: 0, ansDraw: 0, ansPick: 0,
    hD1: 0, hD2: 0, hD3: 0, hM1: 0, hM2: 0, hM3: 0, hP1a: 0, hP1b: 0, hP1c: 0, hP2a: 0, hP2b: 0, hP2c: 0, hP3a: 0, hP3b: 0, hP3c: 0, hP4a: 0, hP4b: 0, hP4c: 0, hP5a: 0, hP5b: 0, hP5c: 0, hP6a: 0, hP6b: 0, hP6c: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "altitude_explorer" });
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
