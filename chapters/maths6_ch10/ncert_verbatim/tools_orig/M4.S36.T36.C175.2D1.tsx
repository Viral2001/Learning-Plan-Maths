// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch10_viral_newtools/class6_ch10_border_grid.html ("Border Grid", M4.S36.T36.C175.2D1; the HTML's own id was class6_ch10_border_grid).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S36.T36.C175.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Border Grid board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Border Grid"></svg>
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
/* Border Grid · M4.S36.T36.C175.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 10 The Other Side of Zero.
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
var TOOL_ID = "M4.S36.T36.C175.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "ch10:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Border Grid
// KEY: border_grid
// PICS: hero_bordergrid

/* NCERT Ganita Prakash Grade 6 ch 10 "The Other Side of Zero", Hollow Integer Grids (plan slot M4.S36.T36.C175.2D1).
   Learning object: a 3 x 3 grid with a greyed centre. The four sides (top row, bottom row, left column, right column) all add to ONE number,
   the border sum. Cards 1-2: add the sides yourself. Cards 3-5: fill the blanks for a given border sum (a corner is in 2 sides, a middle cell in 1).
   Card 6: make a grid of your own, then hide cells to make a puzzle. Cells are filled with the on-board number picker (digits + a minus key).
   Cell order: 0 1 2 / 3 4 5 / 6 7 8 (4 = the centre, counted by nobody). Sides in order: top, bottom, left, right. */
Object.assign(STR, {
  title: ["Border Grid", "किनारा ग्रिड", "કિનારા ગ્રિડ"],
  blurb: ["Eight cells round a centre. Make all four sides match.", "केंद्र के चारों ओर आठ खाने। चारों किनारे बराबर करो।", "કેન્દ્રની ચારે બાજુ આઠ ખાનાં. ચારેય કિનારા સરખા કરો."],
  finishTitle: ["Hollow grids solved", "खोखले ग्रिड हल हुए", "પોલા ગ્રિડ ઉકેલાયા"],
  badge: ["Border|sum", "किनारा|योग", "કિનારા|સરવાળો"], centreNot: ["not counted", "गिना नहीं", "ગણાતું નથી"],
  pc0: ["Top", "ऊपर", "ઉપર"], pc1: ["Bottom", "नीचे", "નીચે"], pc2: ["Left", "बाएँ", "ડાબે"], pc3: ["Right", "दाएँ", "જમણે"],
  sp0: ["Top side", "ऊपर का किनारा", "ઉપરનો કિનારો"], sp1: ["Bottom side", "नीचे का किनारा", "નીચેનો કિનારો"],
  sp2: ["Left side", "बायाँ किनारा", "ડાબો કિનારો"], sp3: ["Right side", "दायाँ किनारा", "જમણો કિનારો"],
  /* the question on the task card */
  tSums: ["Add each side. Type its sum in the box.", "हर किनारे का योग निकालो। उसके खाने में लिखो।", "દરેક કિનારાનો સરવાળો કરો. તેના ખાનામાં લખો."],
  pBorder: ["What is the border sum of this grid?", "इस ग्रिड का किनारा-योग क्या है?", "આ ગ્રિડનો કિનારા-સરવાળો કેટલો છે?"],
  pAgree: ["Do all four sides give the same sum?", "क्या चारों किनारों का योग एक-सा है?", "શું ચારેય કિનારાનો સરવાળો સરખો છે?"],
  tFill: ["Fill the blanks so every side adds to {b}.", "खाली खाने भरो ताकि हर किनारे का योग {b} हो।", "ખાલી ખાનાં ભરો કે જેથી દરેક કિનારાનો સરવાળો {b} થાય."],
  tAgain: ["Find a different grid for border sum {b}.", "किनारा-योग {b} के लिए दूसरा ग्रिड ढूँढो।", "કિનારા-સરવાળા {b} માટે બીજું ગ્રિડ શોધો."],
  pCorner: ["How many sides is a corner cell in?", "कोने वाला खाना कितने किनारों में है?", "ખૂણાનું ખાનું કેટલા કિનારામાં છે?"],
  pThird: ["Top holds {a} and {b}. Border sum {s}. Third number?", "ऊपर {a} और {b} हैं। किनारा-योग {s}। तीसरी संख्या?", "ઉપર {a} અને {b} છે. કિનારા-સરવાળો {s}. ત્રીજી સંખ્યા?"],
  pDiffer: ["Your two grids differ. Where?", "तुम्हारे दो ग्रिड अलग हैं। कहाँ?", "તમારાં બે ગ્રિડ જુદાં છે. ક્યાં?"],
  tFree: ["Make a grid of your own. Match all four sides.", "अपना ग्रिड बनाओ। चारों किनारे बराबर करो।", "તમારું પોતાનું ગ્રિડ બનાવો. ચારેય કિનારા સરખા કરો."],
  tHide: ["Hide 2 to 4 cells to make a puzzle.", "पहेली बनाने के लिए 2 से 4 खाने छिपाओ।", "કોયડો બનાવવા 2 થી 4 ખાનાં છુપાવો."],
  /* answer options */
  oOne: ["One side", "1 किनारे में", "1 કિનારામાં"], oTwo: ["Two sides", "2 किनारों में", "2 કિનારામાં"], oThree: ["Three sides", "3 किनारों में", "3 કિનારામાં"],
  oYes: ["Yes, all four match", "हाँ, चारों बराबर हैं", "હા, ચારેય સરખા છે"], oNo: ["No, they differ", "नहीं, अलग-अलग हैं", "ના, જુદા છે"], oTwoM: ["Only two match", "सिर्फ़ दो बराबर हैं", "ફક્ત બે સરખા છે"],
  oMid: ["Only middle cells", "सिर्फ़ बीच वाले खाने", "ફક્ત વચ્ચેનાં ખાનાં"], oCorner: ["In a corner", "किसी कोने में", "કોઈ ખૂણામાં"], oNone: ["Nowhere", "कहीं नहीं", "ક્યાંય નહીં"],
  /* panel words */
  capSum: ["{s}: sum {v}", "{s}: योग {v}", "{s}: સરવાળો {v}"], capNum: ["Number: {v}", "संख्या: {v}", "સંખ્યા: {v}"],
  capTap: ["Tap a cell to change it", "बदलने के लिए खाना चुनो", "બદલવા ખાનું પસંદ કરો"], capHide: ["Hidden: {n} of 4", "छिपे: 4 में से {n}", "છુપાવ્યાં: 4 માંથી {n}"],
  tapHide: ["Tap a cell to hide it. Tap again to show it.", "खाना छिपाने के लिए दबाओ। फिर दबाओ तो दिखेगा।", "ખાનું છુપાવવા ટેપ કરો. ફરી ટેપ કરો તો દેખાશે."],
  kOk: ["OK", "ठीक", "બરાબર"], kClear: ["Clear", "साफ़", "સાફ"], kShow: ["Show all", "सब दिखाओ", "બધાં બતાવો"],
  kFirst: ["First grid", "पहला ग्रिड", "પહેલું ગ્રિડ"], kSecond: ["Second grid", "दूसरा ग्रिड", "બીજું ગ્રિડ"],
  kOutl: ["Outlined cells are different.", "घेरे हुए खाने अलग हैं।", "ઘેરેલાં ખાનાં જુદાં છે."], capBorder: ["Border sum {b}", "किनारा-योग {b}", "કિનારા-સરવાળો {b}"],
  /* the pill when a step opens */
  sSums: ["Tap a sum box, type, then press OK.", "योग-खाने पर दबाओ, लिखो, फिर ठीक दबाओ।", "સરવાળા-ખાના પર ટેપ કરો, લખો, બરાબર દબાવો."],
  sFill: ["Tap a blank cell, type a number, OK.", "खाली खाना चुनो, संख्या लिखो, ठीक दबाओ।", "ખાલી ખાનું પસંદ કરો, લખો, બરાબર દબાવો."],
  sAgain: ["Fill it a different way. Same border sum.", "इसे दूसरे ढंग से भरो। किनारा-योग वही।", "તેને બીજી રીતે ભરો. કિનારા-સરવાળો એ જ."],
  sFree: ["Fill all 8 cells. Make the sides match.", "आठों खाने भरो। किनारे बराबर करो।", "આઠેય ખાનાં ભરો. કિનારા સરખા કરો."],
  sHide: ["Tap cells to hide them. 2 to 4 cells.", "खाने छिपाने के लिए दबाओ। 2 से 4 खाने।", "ખાનાં છુપાવવા ટેપ કરો. 2 થી 4 ખાનાં."],
  sPick: ["Look at the grid. Pick an answer.", "ग्रिड देखो। उत्तर चुनो।", "ગ્રિડ જુઓ. જવાબ પસંદ કરો."],
  /* while the child works */
  mTapCorner: ["A corner is in 2 sides.", "कोना 2 किनारों में है।", "ખૂણો 2 કિનારામાં છે."],
  mTapMid: ["A middle cell is in 1 side.", "बीच का खाना 1 किनारे में है।", "વચ્ચેનું ખાનું 1 કિનારામાં છે."],
  mTapCentre: ["The centre is in no side.", "केंद्र किसी किनारे में नहीं है।", "કેન્દ્ર કોઈ કિનારામાં નથી."],
  mType: ["Press the number keys first.", "पहले संख्या की कुंजियाँ दबाओ।", "પહેલાં સંખ્યાની કીઓ દબાવો."],
  mNoCell: ["Tap a blank cell first.", "पहले खाली खाना चुनो।", "પહેલાં ખાલી ખાનું પસંદ કરો."],
  mBig: ["Use at most 2 digits.", "अधिकतम 2 अंक लिखो।", "વધુમાં વધુ 2 અંક લખો."],
  mSideOk: ["{s}: sum {n}. It matches!", "{s}: योग {n}। मेल खाया!", "{s}: સરવાળો {n}. મેળ ખાય છે!"],
  mSideNo: ["{s}: sum {n}, not {b}.", "{s}: योग {n}, {b} नहीं।", "{s}: સરવાળો {n}, {b} નહીં."],
  mSumSet: ["{s}: sum set to {n}.", "{s}: योग {n} लिखा।", "{s}: સરવાળો {n} લખ્યો."],
  mCellSet: ["Cell set to {n}.", "खाने में {n} रखा।", "ખાનામાં {n} મૂક્યું."],
  mHidden: ["Hidden: {n}.", "छिपे: {n}।", "છુપાવ્યાં: {n}."], mHideMax: ["Hide at most 4 cells.", "अधिकतम 4 खाने छिपाओ।", "વધુમાં વધુ 4 ખાનાં છુપાવો."],
  /* right */
  rSums: ["All four sides give {b}. Border sum!", "चारों किनारे {b} देते हैं। किनारा-योग!", "ચારેય કિનારા {b} આપે છે. કિનારા-સરવાળો!"],
  rPickB: ["Yes! The border sum is {b}.", "हाँ! किनारा-योग {b} है।", "હા! કિનારા-સરવાળો {b} છે."],
  rAgree: ["Yes! All four sides always agree.", "हाँ! चारों किनारे हमेशा बराबर रहते हैं।", "હા! ચારેય કિનારા હંમેશા સરખા રહે છે."],
  rFill: ["Every side adds to {b}. Solved!", "हर किनारे का योग {b}। हल हुआ!", "દરેક કિનારાનો સરવાળો {b}. ઉકેલાયું!"],
  rCorner: ["Right! A corner is in 2 sides.", "सही! कोना 2 किनारों में है।", "સાચું! ખૂણો 2 કિનારામાં છે."],
  rThird: ["Right! {e}", "सही! {e}", "સાચું! {e}"],
  rAgain: ["A new grid! Border sum is still {b}.", "नया ग्रिड! किनारा-योग अब भी {b}।", "નવું ગ્રિડ! કિનારા-સરવાળો હજી {b}."],
  rDiffer: ["Yes. A corner changes two sides at once.", "हाँ। कोना एक साथ दो किनारे बदलता है।", "હા. ખૂણો એકસાથે બે કિનારા બદલે છે."],
  rFree: ["Your grid works! Border sum is {b}.", "तुम्हारा ग्रिड ठीक है! किनारा-योग {b}।", "તમારું ગ્રિડ બરાબર છે! કિનારા-સરવાળો {b}."],
  rHide1: ["Puzzle made! It has just one answer.", "पहेली बन गई! इसका एक ही उत्तर है।", "કોયડો બન્યો! તેનો એક જ જવાબ છે."],
  rHideN: ["Puzzle made! It has more than one answer.", "पहेली बन गई! इसके एक से अधिक उत्तर हैं।", "કોયડો બન્યો! તેના એક કરતાં વધુ જવાબ છે."],
  rHide0: ["Puzzle made! Give it to a friend.", "पहेली बन गई! दोस्त को दो।", "કોયડો બન્યો! મિત્રને આપો."],
  /* wrong */
  missSums: ["{s}: sum is {n}, not {t}.", "{s}: योग {n} है, {t} नहीं।", "{s}: સરવાળો {n} છે, {t} નહીં."],
  mSame: ["Same as the first grid. Change a cell.", "पहले ग्रिड जैसा ही है। एक खाना बदलो।", "પહેલા ગ્રિડ જેવું જ છે. એક ખાનું બદલો."],
  missFree: ["Sides: {l}. They must match.", "किनारे: {l}। बराबर होने चाहिए।", "કિનારા: {l}. સરખા હોવા જોઈએ."],
  missPick: ["Look at the grid again.", "ग्रिड को फिर देखो।", "ગ્રિડ ફરી જુઓ."],
  /* the answer, after two misses */
  ansSums: ["The real sums are shown on the board.", "असली योग बोर्ड पर दिखाए हैं।", "સાચા સરવાળા બોર્ડ પર બતાવ્યા છે."],
  ansGrid: ["A solved grid is shown on the board.", "हल किया हुआ ग्रिड बोर्ड पर है।", "ઉકેલેલું ગ્રિડ બોર્ડ પર બતાવ્યું છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: three rungs each, orienting -> strategic -> specific */
  hSum1: ["Add the three numbers on one side.", "एक किनारे की तीनों संख्याएँ जोड़ो।", "એક કિનારાની ત્રણેય સંખ્યા ઉમેરો."],
  hSum2: ["Add one side. Then type it in its box.", "एक किनारा जोड़ो। फिर उसके खाने में लिखो।", "એક કિનારો ઉમેરો. પછી તેના ખાનામાં લખો."],
  hSum3: ["{s}: {e} = ?", "{s}: {e} = ?", "{s}: {e} = ?"],
  hPB2: ["Do not add all 8 cells. Add one side.", "सब 8 खाने मत जोड़ो। एक किनारा जोड़ो।", "બધાં 8 ખાનાં ન ઉમેરો. એક કિનારો ઉમેરો."],
  hPB3: ["The four sides gave the same number.", "चारों किनारों ने एक-सी संख्या दी।", "ચારેય કિનારાએ સરખી સંખ્યા આપી."],
  hAgr1: ["Look at the four sums you found.", "तुम्हारे निकाले चारों योग देखो।", "તમે શોધેલા ચારેય સરવાળા જુઓ."],
  hAgr2: ["Are the four numbers equal?", "क्या चारों संख्याएँ बराबर हैं?", "શું ચારેય સંખ્યા સરખી છે?"],
  hAgr3: ["Every side adds to the border sum.", "हर किनारे का योग किनारा-योग होता है।", "દરેક કિનારાનો સરવાળો કિનારા-સરવાળો હોય છે."],
  hFl1: ["Which sides does a blank cell belong to?", "खाली खाना किन किनारों में आता है?", "ખાલી ખાનું કયા કિનારામાં આવે છે?"],
  hFl2: ["Each side must add to {b}.", "हर किनारे का योग {b} होना चाहिए।", "દરેક કિનારાનો સરવાળો {b} થવો જોઈએ."],
  hFl3: ["{s}: {e} = ?", "{s}: {e} = ?", "{s}: {e} = ?"],
  hFl0: ["Border sum minus the two known numbers.", "किनारा-योग में से दो ज्ञात संख्याएँ घटाओ।", "કિનારા-સરવાળામાંથી બે જાણીતી સંખ્યા બાદ કરો."],
  hAn1: ["A corner is in two sides.", "कोना दो किनारों में होता है।", "ખૂણો બે કિનારામાં હોય છે."],
  hAn2: ["Change a corner. Two sides change.", "एक कोना बदलो। दो किनारे बदलेंगे।", "એક ખૂણો બદલો. બે કિનારા બદલાશે."],
  hAn3: ["Try {x} in the top-right corner.", "ऊपर-दाएँ कोने में {x} आज़माओ।", "ઉપર-જમણા ખૂણામાં {x} અજમાવો."],
  hFr1: ["Choose a border sum you like.", "अपनी पसंद का किनारा-योग चुनो।", "તમારી પસંદનો કિનારા-સરવાળો પસંદ કરો."],
  hFr2: ["Fill the top row to make it. Then the rest.", "ऊपर की पंक्ति से बनाओ। फिर बाकी भरो।", "ઉપરની હરોળથી બનાવો. પછી બાકીનું ભરો."],
  hFr3: ["Try top row {a}, {b}, {c}: sum {s}.", "ऊपर की पंक्ति {a}, {b}, {c}: योग {s}।", "ઉપરની હરોળ {a}, {b}, {c}: સરવાળો {s}."],
  hHd1: ["Tap a cell to hide it.", "खाना छिपाने के लिए उस पर दबाओ।", "ખાનું છુપાવવા તેના પર ટેપ કરો."],
  hHd2: ["Hide 2 to 4 cells. The border sum stays.", "2 से 4 खाने छिपाओ। किनारा-योग दिखता रहेगा।", "2 થી 4 ખાનાં છુપાવો. કિનારા-સરવાળો દેખાશે."],
  hHd3: ["Hide cells a friend can work out.", "वे खाने छिपाओ जो दोस्त निकाल सके।", "એવાં ખાનાં છુપાવો જે મિત્ર શોધી શકે."],
  hCo1: ["Tap the top-left corner cell.", "ऊपर-बाएँ कोने के खाने पर दबाओ।", "ઉપર-ડાબા ખૂણાના ખાના પર ટેપ કરો."],
  hCo2: ["See which sides light up.", "देखो कौन-से किनारे चमकते हैं।", "જુઓ કયા કિનારા ચમકે છે."],
  hCo3: ["Count the lit sides.", "चमकते किनारे गिनो।", "ચમકતા કિનારા ગણો."],
  hTh3: ["{e} = ?", "{e} = ?", "{e} = ?"],
  hDf1: ["Look at the outlined cells.", "घेरे हुए खाने देखो।", "ઘેરેલાં ખાનાં જુઓ."],
  hDf2: ["Are they corners or middle cells?", "वे कोने हैं या बीच वाले खाने?", "તે ખૂણા છે કે વચ્ચેનાં ખાનાં?"],
  hDf3: ["A corner sits in two sides at once.", "कोना एक साथ दो किनारों में होता है।", "ખૂણો એકસાથે બે કિનારામાં હોય છે."],
  w1: ["Every side adds to the border sum.", "हर किनारे का योग किनारा-योग के बराबर है।", "દરેક કિનારાનો સરવાળો કિનારા-સરવાળા જેટલો છે."]
});

/* ---------------- the cards ---------------- */
var BGS = [[0, 1, 2], [6, 7, 8], [0, 3, 6], [2, 5, 8]];   /* top, bottom, left, right */
var BGSAMPLE = [2, -1, 0, 0, null, 3, -1, 4, -2];          /* a valid grid (border sum 1) shown if card 6 is revealed */
var RR = [
  { kind: "read", steps: ["sums", "pick1"], cells: [4, -1, -3, -3, null, 1, -1, -1, 2], pick: "pBorder" },
  { kind: "read", steps: ["sums", "pick2", "pick2b"], cells: [5, -3, -5, 0, null, -5, -8, -2, 7], pick: "pBorder", pick2: "pAgree" },
  { kind: "fill", steps: ["fill", "pick3"], B: 4, given: [3, null, -1, null, null, null, 1, null, 2], sol: [3, 2, -1, 0, null, 3, 1, 1, 2], pick: "pCorner" },
  { kind: "fill", steps: ["fill", "pick4"], B: -2, given: [2, null, -1, -1, null, 1, -3, null, null], sol: [2, -3, -1, -1, null, 1, -3, 3, -2], pick: "pThird", third: [0, 2] },
  { kind: "fill", steps: ["fill", "again", "pick5"], B: -4, given: [-3, null, null, -1, null, -2, null, null, null], sol: [-3, 0, -1, -1, null, -2, 0, -3, -1], sol2: [-3, -2, 1, -1, null, -2, 0, -1, -3], pick: "pDiffer" },
  { kind: "free", steps: ["free", "hide"] }
];
var BG = { cells: [], pills: [], badge: null };
var BGRED = { fill: "#FCE4DF", stroke: C.coralDark, ink: C.coralDark };

/* ---------------- maths: every number on the board is computed from the cells ---------------- */
function bgI(n) { return n < 0 ? "−" + (-n) : String(n); }                 /* -3 -> "−3" (the true minus sign) */
function bgS(n) { return n > 0 ? "+" + n : bgI(n); }                             /* 4 -> "+4" */
function bgP(n) { return n < 0 ? "(" + bgI(n) + ")" : String(n); }               /* -1 -> "(−1)" */
function bgSum(c, k) { var s = 0, i, v; for (i = 0; i < 3; i++) { v = c[BGS[k][i]]; if (v == null) return null; s += v; } return s; }
function bgSums(c) { return [0, 1, 2, 3].map(function (k) { return bgSum(c, k); }); }
function bgSidesOf(i) { return [0, 1, 2, 3].filter(function (k) { return BGS[k].indexOf(i) >= 0; }); }
function bgB(r) { return r.kind === "read" ? bgSum(r.cells, 0) : r.B; }
function bgTotal(c) { return c.reduce(function (a, v, i) { return i === 4 || v == null ? a : a + v; }, 0); }
function bgEq(c, k) { return BGS[k].map(function (i) { return bgP(c[i]); }).join(" + "); }
function bgSame(a, b) { return a.every(function (v, i) { return v === b[i]; }); }
function bgFull(c) { return c.every(function (v, i) { return i === 4 || v != null; }); }
function bgAllEq(sums) { return sums.every(function (s) { return s != null && s === sums[0]; }); }
function bgVis(w, id) { return id !== "hide" ? w.cells : w.cells.map(function (v, i) { return w.hid.indexOf(i) >= 0 ? null : v; }); }
function bgSpName(k) { return tr("sp" + k); }
function bgPickKey(r, id) { return id === "pick2b" ? r.pick2 : r.pick; }
function bgCount(c, hid, B) {   /* how many ways the hidden cells can be filled (values -15..15) so every side adds to B; stops at 2 */
  var cells = c.slice(), n = 0;
  (function rec(k) {
    if (n > 1) return;
    if (k === hid.length) { if (bgSums(cells).every(function (s) { return s === B; })) n++; return; }
    for (var v = -15; v <= 15 && n < 2; v++) { cells[hid[k]] = v; rec(k + 1); }
  })(0);
  return n;
}
function bgThird(r) { var a = r.given[r.third[0]], b = r.given[r.third[1]]; return { a: a, b: b, x: r.B - a - b }; }
function bgThirdEq(r) { var t = bgThird(r); return bgI(r.B) + " − " + bgP(t.a) + " − " + bgP(t.b); }
function bgBlankSide(r, w) {   /* a side with exactly one blank: border sum minus the other two */
  var k, i, blanks, b = r.B;
  for (k = 0; k < 4; k++) {
    blanks = BGS[k].filter(function (j) { return w.cells[j] == null; });
    if (blanks.length === 1) { var kn = BGS[k].filter(function (j) { return w.cells[j] != null; }); return { k: k, e: bgI(b) + " − " + bgP(w.cells[kn[0]]) + " − " + bgP(w.cells[kn[1]]) }; }
  }
  return null;
}

/* ---------------- board actions ---------------- */
function bgEd(r, id, i) { return i !== 4 && (id === "fill" || id === "again" || id === "free") && !(r.given && r.given[i] != null) && !S.closed; }
function bgFirst(r, id, w) { for (var i = 0; i < 9; i++) if (bgEd(r, id, i) && w.cells[i] == null) return i; return -1; }
function bgTgt(r, id, w) { return w.sel >= 0 && bgEd(r, id, w.sel) ? w.sel : bgFirst(r, id, w); }
function bgNext(r, id, w, from) { for (var n = 1; n <= 9; n++) { var j = (from + n) % 9; if (bgEd(r, id, j) && w.cells[j] == null) return j; } return -1; }
function bgHist(w) { w.hist.push({ c: w.cells.slice(), s: w.sums.slice() }); if (w.hist.length > 40) w.hist.shift(); }
function bgRefuse(text) { sfx.miss(); say(text, "miss"); }   /* a refusal is not a try */
function bgShow(b) { return b.replace("-", "−"); }
function bgKeysOn(r, id, w) { return !S.closed && (id === "sums" || bgTgt(r, id, w) >= 0); }
function bgDig(d) {
  var w = S.w, dg = w.buf.replace("-", "");
  if (dg.length >= 2) { bgRefuse(tr("mBig")); return; }
  w.buf = (w.buf.charAt(0) === "-" ? "-" : "") + (dg === "0" ? "" : dg) + d; sfx.tick();
}
function bgSign() { var w = S.w; w.buf = w.buf.charAt(0) === "-" ? w.buf.slice(1) : "-" + w.buf; sfx.tick(); }
function bgBack() { var w = S.w; w.buf = w.buf.slice(0, -1); sfx.tick(); }
function bgUndo() { var w = S.w, h = w.hist.pop(); if (!h) return; w.cells = h.c; w.sums = h.s; w.wrong = []; w.buf = ""; w.sel = -1; w.tc = -1; w.ls = []; sfx.tick(); }
function bgClear() {
  var r = roundOf(), w = S.w, id = stepId();
  if (id === "sums") { if (w.sums[w.ssel] != null) { bgHist(w); w.sums[w.ssel] = null; w.wrong = w.wrong.filter(function (k) { return k !== w.ssel; }); } }
  else if (w.sel >= 0 && bgEd(r, id, w.sel) && w.cells[w.sel] != null) { bgHist(w); w.cells[w.sel] = null; }
  w.buf = ""; sfx.tick();
}
function bgOk() {
  var r = roundOf(), w = S.w, id = stepId(), n, i, B, k, bad = null, good = null, s;
  if (w.buf === "" || w.buf === "-") { bgRefuse(tr("mType")); return; }
  n = parseInt(w.buf, 10);
  if (id === "sums") {
    bgHist(w); w.sums[w.ssel] = n; w.wrong = w.wrong.filter(function (q) { return q !== w.ssel; }); w.buf = ""; sfx.pop();
    say(tr("mSumSet", { s: bgSpName(w.ssel), n: bgI(n) }), "info");
    for (k = 1; k <= 4; k++) { i = (w.ssel + k) % 4; if (w.sums[i] == null) { w.ssel = i; break; } }
    w.ls = [w.ssel]; return;
  }
  i = bgTgt(r, id, w); if (i < 0) { bgRefuse(tr("mNoCell")); return; }
  bgHist(w); w.cells[i] = n; w.buf = ""; sfx.pop();
  if (id !== "free") {
    B = r.B;
    bgSidesOf(i).forEach(function (q) { s = bgSum(w.cells, q); if (s == null) return; if (s === B) good = good || { q: q, s: s }; else bad = bad || { q: q, s: s }; });
    if (bad) say(tr("mSideNo", { s: bgSpName(bad.q), n: bgI(bad.s), b: bgI(B) }), "info");
    else if (good) say(tr("mSideOk", { s: bgSpName(good.q), n: bgI(good.s) }), "good");
    else say(tr("mCellSet", { n: bgI(n) }), "info");
  } else say(tr("mCellSet", { n: bgI(n) }), "info");
  w.sel = bgNext(r, id, w, i); w.tc = w.sel >= 0 ? w.sel : i; w.ls = bgSidesOf(w.tc);
}
function bgTapCell(i) {
  var r = roundOf(), w = S.w, id = stepId(), n;
  if (id === "hide") {
    if (i === 4) { say(tr("mTapCentre"), "info"); return; }
    var at = w.hid.indexOf(i);
    if (at >= 0) w.hid.splice(at, 1); else if (w.hid.length >= 4) { bgRefuse(tr("mHideMax")); return; } else w.hid.push(i);
    sfx.pop(); say(tr("mHidden", { n: w.hid.length }), "info"); return;
  }
  w.buf = ""; w.tc = i; w.ls = i === 4 ? [] : bgSidesOf(i); sfx.tick();
  if (i === 4) { say(tr("mTapCentre"), "info"); return; }
  n = w.ls.length; say(tr(n === 2 ? "mTapCorner" : "mTapMid"), "info");
  w.sel = bgEd(r, id, i) ? i : -1;
}
function bgTapSide(k) {
  var w = S.w; w.ls = [k]; w.tc = -1; if (stepId() === "sums") { w.ssel = k; w.buf = ""; } sfx.tick();
}

/* ---------------- drawing ---------------- */
function bgLay(bw, bh, panel) {
  var PH = 56, GV = 12, avail = bh - 2 * (PH + GV) - 80, py = Math.max(84, Math.min(124, Math.floor((avail + 8) / 3))), px = 132, side = 134, gap = 10;
  var gw = 3 * px - 8, gh = 3 * py - 8, blockW = side + gap + gw + gap + side, panW = 552, tot = panel ? blockW + 34 + panW : blockW;
  var x0 = Math.round((bw - tot) / 2), blockH = PH + GV + gh + GV + PH, y0 = Math.round((bh - blockH) / 2);
  return { PH: PH, GV: GV, px: px, py: py, cw: px - 8, ch: py - 8, gw: gw, gh: gh, side: side, gap: gap, blockW: blockW, blockH: blockH, panW: panW, x0: x0, y0: y0, gx: x0 + side + gap, gy: y0 + PH + GV, panX: x0 + blockW + 34 };
}
function bgRo(r, w, id, k, vc) {   /* what side k's readout shows */
  var s = bgSum(vc, k), ts, v, all;
  if (r.kind === "read") {
    ts = bgSum(r.cells, k);
    if (id === "sums") {
      if (S.closed) return { t: bgI(ts), st: "ok" };
      v = w.sums[k];
      if (w.wrong.indexOf(k) >= 0) return { t: bgI(v) + " → " + bgI(ts), st: "no", a: bgI(v), b: bgI(ts) };
      return { t: v == null ? "?" : bgI(v), st: "in", empty: v == null };
    }
    return { t: bgI(ts), st: "ok" };
  }
  if (s == null) return { t: id === "hide" ? "?" : "–", st: "n" };
  if (r.kind === "fill") return { t: bgI(s), st: s === r.B ? "ok" : "no" };
  all = bgSums(vc);
  if (all.every(function (q) { return q != null; })) return { t: bgI(s), st: bgAllEq(all) ? "ok" : "no" };
  return { t: bgI(s), st: "n" };
}
function bgBadge(r, w, id) {   /* the target border sum badge: "?" until it is known */
  if (r.kind === "read") return S.closed ? bgI(bgB(r)) : "?";
  if (r.kind === "fill") return bgS(r.B);
  if (id === "hide") return bgS(w.B);
  var all = bgSums(w.cells); return all.every(function (q) { return q != null; }) && bgAllEq(all) ? bgS(all[0]) : "?";
}
function bgPill(g, k, x, y, wd, ht, ro, vert, lit, ring, buf) {
  var st = { ok: { fill: C.goodPale, stroke: C.good, ink: C.goodDark }, no: BGRED, "in": { fill: "#fff", stroke: C.accent, ink: C.accentDark }, n: { fill: "#fff", stroke: C.hair, ink: C.inkSoft } }[ro.st];
  var pg = grp(g, {}), sk = ring ? C.purple : lit ? C.purple : st.stroke, sw = ring ? 7 : lit ? 6 : 3, cap = tr("pc" + k), txtv = buf !== "" && ring ? bgShow(buf) : ro.t, ink = buf !== "" && ring ? C.purple : st.ink;
  el("rect", { x: x, y: y, width: wd, height: ht, rx: vert ? 26 : ht / 2, fill: lit && ro.st === "n" ? "#EEEBFF" : st.fill, stroke: sk, "stroke-width": sw, "stroke-dasharray": ro.empty && !ring ? "12 9" : null }, pg);
  if (!vert) {
    txt(pg, cap, x + 22, y + ht / 2 + 11, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 110, sizes: ["micro"] });
    txt(pg, txtv, x + wd - 22, y + ht / 2 + 11, { size: "label", anchor: "end", fill: ink, maxw: wd - 44 - 112, sizes: ["label", "micro"] });
  } else if (ro.a != null && !(buf !== "" && ring)) {
    txt(pg, cap, x + wd / 2, y + 32, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: wd - 16, sizes: ["micro"] });
    var ty = txt(pg, ro.a, x + wd / 2, y + 74, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: wd - 24, sizes: ["micro"] }); ty.setAttribute("text-decoration", "line-through");
    txt(pg, ro.b, x + wd / 2, y + 116, { size: "label", anchor: "middle", fill: ink, maxw: wd - 20, sizes: ["label", "micro"] });
  } else {
    txt(pg, cap, x + wd / 2, y + 36, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: wd - 16, sizes: ["micro"] });
    txt(pg, txtv, x + wd / 2, y + 106, { size: "xl", anchor: "middle", fill: ink, maxw: wd - 20, sizes: ["xl", "prompt", "label"] });
  }
  var hh = Math.max(ht, TOUCH), hy = vert ? y - (hh - ht) / 2 : (k === 0 ? y + ht - hh : y);
  el("rect", { x: x - Math.max(0, TOUCH - wd) / 2, y: hy, width: Math.max(wd, TOUCH), height: hh, fill: "transparent" }, pg);
  mkTap(pg, "side:" + k, bgSpName(k), A(function () { bgTapSide(k); }), false);
}
function bgPanel(g, Y, r, id, w) {
  var px = Y.panX, py = Y.y0 + Math.round((Y.blockH - 368) / 2), on = bgKeysOn(r, id, w), off = !on, k, d, kx, ky, tg;
  if (id === "hide") {
    txt(g, tr("capHide", { n: w.hid.length }), px, py + 36, { size: "prompt", fill: C.ink, maxw: Y.panW });
    wrapTxt(g, tr("tapHide"), px, py + 92, Y.panW, { size: "micro", lh: 40, max: 3 });
    bbtn(g, "showall", "show all", px, py + 232, 300, TOUCH, tr("kShow"), function () { w.hid = []; sfx.tick(); }, { kind: "ghost", size: "label", disabled: S.closed || !w.hid.length });
    return;
  }
  if (id === "sums") txt(g, tr("capSum", { s: bgSpName(w.ssel), v: w.buf ? bgShow(w.buf) : "_" }), px, py + 30, { size: "micro", weight: REG, fill: C.inkSoft, maxw: Y.panW, sizes: ["micro"] });
  else { tg = bgTgt(r, id, w); txt(g, tg >= 0 ? tr("capNum", { v: w.buf ? bgShow(w.buf) : "_" }) : tr("capTap"), px, py + 30, { size: "micro", weight: REG, fill: C.inkSoft, maxw: Y.panW, sizes: ["micro"] }); }
  ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].forEach(function (dd, q) {
    bbtn(g, "key:" + dd, "key " + dd, px + (q % 5) * 112, py + 44 + Math.floor(q / 5) * 112, 104, 104, dd, function () { bgDig(dd); }, { kind: "ghost", size: "xl", disabled: off });
  });
  ky = py + 44 + 2 * 112;
  bbtn(g, "key:neg", "minus", px, ky, 104, 104, "−", bgSign, { kind: "ghost", size: "xl", disabled: off });
  bbtn(g, "key:bs", "delete", px + 112, ky, 104, 104, "←", bgBack, { kind: "ghost", size: "xl", disabled: off || !w.buf });
  bbtn(g, "undo", "undo", px + 224, ky, 104, 104, tr("undo"), bgUndo, { kind: "ghost", size: "label", disabled: S.closed || !w.hist.length });
  bbtn(g, "clear", "clear", px + 336, ky, 104, 104, tr("kClear"), bgClear, { kind: "ghost", size: "label", disabled: off || (!w.buf && (id === "sums" ? w.sums[w.ssel] == null : !(w.sel >= 0 && w.cells[w.sel] != null))) });
  bbtn(g, "key:ok", "ok", px + 448, ky, 104, 104, tr("kOk"), bgOk, { kind: "primary", size: "label", disabled: off || !w.buf });
}
function bgMini(g, x, y, cw, ch, cells, diff, cap) {   /* a small read-only grid for the comparison */
  var i, c, cx, cy, gp = 8, col, row;
  txt(g, cap, x + (3 * cw + 2 * gp) / 2, y - 14, { size: "label", anchor: "middle", fill: C.accentDark, maxw: 3 * cw + 2 * gp, sizes: ["label", "micro"] });
  for (i = 0; i < 9; i++) {
    col = i % 3; row = (i - col) / 3; cx = x + col * (cw + gp); cy = y + row * (ch + gp);
    if (i === 4) { el("rect", { x: cx, y: cy, width: cw, height: ch, rx: 18, fill: "#E3DFD2", stroke: C.hair, "stroke-width": 3 }, g); continue; }
    el("rect", { x: cx, y: cy, width: cw, height: ch, rx: 18, fill: diff[i] ? BGRED.fill : "#fff", stroke: diff[i] ? C.coralDark : C.accent, "stroke-width": diff[i] ? 8 : 3 }, g);
    txt(g, bgI(cells[i]), cx + cw / 2, cy + ch / 2 + 14, { size: "prompt", anchor: "middle", fill: diff[i] ? C.coralDark : C.accentDark, maxw: cw - 14, sizes: ["prompt", "label"] });
  }
}
function bgCompare(g, bw, bh, r, w) {   /* the two fillings side by side, the cells that differ outlined */
  var cw = 104, ch = Math.max(60, Math.min(92, Math.floor((bh - 200) / 3) - 8)), gw = 3 * cw + 16, gap = 70, x1 = Math.round((bw - (2 * gw + gap)) / 2), gh = 3 * ch + 16;
  var top = Math.round((bh - (60 + gh + 56)) / 2), diff = [], i;
  for (i = 0; i < 9; i++) diff.push(i !== 4 && w.cells[i] !== w.first[i]);
  txt(g, tr("capBorder", { b: bgS(r.B) }), bw / 2, top + 34, { size: "prompt", anchor: "middle", fill: C.accentDark, maxw: bw - 80, sizes: ["prompt", "label"] });
  bgMini(g, x1, top + 90, cw, ch, w.first, diff, tr("kFirst"));
  bgMini(g, x1 + gw + gap, top + 90, cw, ch, w.cells, diff, tr("kSecond"));
  txt(g, tr("kOutl"), bw / 2, top + 90 + gh + 44, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: bw - 80, sizes: ["micro"] });
  BG.cells = [];
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    return { cells: (r.kind === "read" ? r.cells : r.kind === "fill" ? r.given : [null, null, null, null, null, null, null, null, null]).slice(), sums: [null, null, null, null], wrong: [], ssel: 0,
      sel: -1, tc: -1, ls: [], buf: "", hist: [], first: null, hid: [], B: null };
  },
  task: function (r, id) {
    if (id === "sums") return tr("tSums");
    if (id === "fill") return tr("tFill", { b: bgS(r.B) });
    if (id === "again") return tr("tAgain", { b: bgS(r.B) });
    if (id === "free") return tr("tFree");
    if (id === "hide") return tr("tHide");
    var k = bgPickKey(r, id);
    if (k === "pThird") { var t = bgThird(r); return tr("pThird", { a: bgI(t.a), b: bgI(t.b), s: bgI(r.B) }); }
    return tr(k);
  },
  say: function (r, id) {
    if (isPick(id)) return tr("sPick");
    return tr({ sums: "sSums", fill: "sFill", again: "sAgain", free: "sFree", hide: "sHide" }[id]);
  },
  ready: function (r, id, w) {
    if (id === "sums") return w.sums.every(function (v) { return v != null; });
    if (id === "hide") return w.hid.length >= 2;
    return bgFull(w.cells);
  },
  judge: function (r, id, w) {
    var ts, bad, k;
    if (id === "sums") {
      ts = bgSums(r.cells); bad = [0, 1, 2, 3].filter(function (q) { return w.sums[q] !== ts[q]; });
      if (!bad.length) return null;
      w.wrong = bad; w.ssel = bad[0]; w.ls = [bad[0]]; w.buf = ""; return { k: bad[0], t: w.sums[bad[0]], n: ts[bad[0]] };
    }
    if (id === "hide") return null;
    ts = bgSums(w.cells);
    if (id === "free") return bgAllEq(ts) ? null : { l: ts.map(bgI).join(", ") };
    for (k = 0; k < 4; k++) if (ts[k] !== r.B) return { k: k, n: ts[k] };
    if (id === "again" && bgSame(w.cells, w.first)) return { same: true };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "sums") { w.sums = bgSums(r.cells); w.wrong = []; }
    if (id === "fill") w.cells = r.sol.slice();
    if (id === "again") w.cells = r.sol2.slice();
    if (id === "free") w.cells = BGSAMPLE.slice();
    w.sel = -1; w.buf = ""; w.ls = [];
  },
  pick: function (r, id) {
    var k = bgPickKey(r, id), B, arr, t;
    if (k === "pBorder") {
      B = bgB(r); arr = [B]; [bgTotal(r.cells), B + 2, B - 2, B + 3].forEach(function (v) { if (arr.length < 3 && arr.indexOf(v) < 0) arr.push(v); });
      arr.sort(function (a, b) { return a - b; }); return { opts: arr.map(bgI), ans: bgI(B) };
    }
    if (k === "pAgree") return { opts: [tr("oNo"), tr("oYes"), tr("oTwoM")], ans: tr("oYes") };
    if (k === "pCorner") return { opts: [tr("oOne"), tr("oTwo"), tr("oThree")], ans: tr("oTwo") };
    if (k === "pDiffer") return { opts: [tr("oMid"), tr("oCorner"), tr("oNone")], ans: tr("oCorner") };
    t = bgThird(r); arr = [t.x];
    [-t.x, r.B + t.a + t.b, t.x + 2, t.x - 2].forEach(function (v) { if (arr.length < 3 && arr.indexOf(v) < 0) arr.push(v); });
    arr.sort(function (a, b) { return a - b; }); return { opts: arr.map(bgI), ans: bgI(t.x) };
  },
  truth: function (r) {
    if (r.kind === "read") return bgI(bgB(r));
    return (r.kind === "fill" ? r.sol : BGSAMPLE).filter(function (v, i) { return i !== 4; }).map(bgI).join(", ");
  },
  msg: function (r, id, kind, j) {
    var w = S.w, k, B;
    if (isPick(id)) {
      k = bgPickKey(r, id);
      if (kind === "ans") return tr("ansPick");
      if (kind === "miss") return tr("missPick");
      if (k === "pBorder") return tr("rPickB", { b: bgI(bgB(r)) });
      if (k === "pAgree") return tr("rAgree");
      if (k === "pCorner") return tr("rCorner");
      if (k === "pDiffer") return tr("rDiffer");
      return tr("rThird", { e: bgThirdEq(r) + " = " + bgI(bgThird(r).x) + "." });
    }
    if (kind === "ans") return tr(id === "sums" ? "ansSums" : "ansGrid");
    if (kind === "right") {
      if (id === "sums") return tr("rSums", { b: bgI(bgB(r)) });
      if (id === "fill") return tr("rFill", { b: bgS(r.B) });
      if (id === "again") return tr("rAgain", { b: bgS(r.B) });
      if (id === "free") return tr("rFree", { b: bgS(bgSum(w.cells, 0)) });
      B = bgSum(w.cells, 0); k = bgCount(w.cells, w.hid, B);
      return tr(k === 1 ? "rHide1" : k > 1 ? "rHideN" : "rHide0");
    }
    if (id === "sums") return tr("missSums", { s: bgSpName(j.k), n: bgI(j.n), t: bgI(j.t) });
    if (id === "free") return tr("missFree", { l: j.l });
    return j.same ? tr("mSame") : tr("mSideNo", { s: bgSpName(j.k), n: bgI(j.n), b: bgI(r.B) });
  },
  hints: function (r, id, w) {
    var k, bs, x, ts;
    if (id === "sums") {
      k = [0, 1, 2, 3].filter(function (q) { return w.sums[q] == null || w.wrong.indexOf(q) >= 0; })[0] || 0;
      return [tr("hSum1"), tr("hSum2"), tr("hSum3", { s: bgSpName(k), e: bgEq(r.cells, k) })];
    }
    if (id === "fill") { bs = bgBlankSide(r, w); return [tr("hFl1"), tr("hFl2", { b: bgS(r.B) }), bs ? tr("hFl3", { s: bgSpName(bs.k), e: bs.e }) : tr("hFl0")]; }
    if (id === "again") return [tr("hAn1"), tr("hAn2"), tr("hAn3", { x: bgI(r.sol2[2]) })];
    if (id === "free") return [tr("hFr1"), tr("hFr2"), tr("hFr3", { a: bgI(BGSAMPLE[0]), b: bgI(BGSAMPLE[1]), c: bgI(BGSAMPLE[2]), s: bgI(bgSum(BGSAMPLE, 0)) })];
    if (id === "hide") return [tr("hHd1"), tr("hHd2"), tr("hHd3")];
    k = bgPickKey(r, id);
    if (k === "pBorder") return [tr("hSum1"), tr("hPB2"), tr("hSum3", { s: bgSpName(0), e: bgEq(r.cells, 0) })];
    if (k === "pAgree") return [tr("hAgr1"), tr("hAgr2"), tr("hAgr3")];
    if (k === "pCorner") return [tr("hCo1"), tr("hCo2"), tr("hCo3")];
    if (k === "pDiffer") return [tr("hDf1"), tr("hDf2"), tr("hDf3")];
    return [tr("hFl2", { b: bgS(r.B) }), tr("hFl0"), tr("hTh3", { e: bgThirdEq(r) })];
  },
  working: function (r) {
    var c = r.kind === "read" ? r.cells : r.kind === "fill" ? r.sol : BGSAMPLE, out = [];
    [0, 1, 2, 3].forEach(function (k) { out.push(bgSpName(k) + ": " + bgEq(c, k) + " = " + bgI(bgSum(c, k))); });
    out.push(tr("w1")); return out;
  },
  snap: function (r, w, id) {
    var vc = bgVis(w, id), hid = r.kind === "read" && id === "sums" && !S.closed;
    return { cardIndex: S.i, cells: w.cells.slice(), typedSums: w.sums.slice(), selectedCell: w.sel, sideSums: hid ? null : bgSums(vc),
      borderSum: r.kind === "read" ? (S.closed ? bgB(r) : null) : r.kind === "fill" ? r.B : (id === "hide" ? w.B : null), hiddenCells: w.hid.slice(),
      answer: id === "sums" ? w.sums.join(",") : w.cells.map(function (v) { return v == null ? "" : v; }).join(",") };
  },
  solve: function (r, id, w) {
    if (id === "sums") { w.sums = bgSums(r.cells); w.wrong = []; }
    if (id === "fill") w.cells = r.sol.slice();
    if (id === "again") w.cells = r.sol2.slice();
    if (id === "free") w.cells = BGSAMPLE.slice();
    if (id === "hide") w.hid = [1, 7];
    w.sel = -1; w.buf = "";
  },
  wrong: function (r, id, w) {
    var i;
    if (id === "sums") { w.sums = bgSums(r.cells).map(function (v, k) { return k === 0 ? v + 1 : v; }); }
    if (id === "fill") { w.cells = r.sol.slice(); for (i = 0; i < 9; i++) if (i !== 4 && r.given[i] == null) { w.cells[i] += 1; break; } }
    if (id === "again") w.cells = w.first.slice();
    if (id === "free") w.cells = [1, 2, 3, 4, null, 5, 6, 7, 8];
    w.sel = -1; w.buf = "";
  },
  onStep: function (r, id, w) {
    w.sel = -1; w.tc = -1; w.ls = []; w.buf = ""; w.hist = [];
    if (id === "again") { w.first = w.cells.slice(); w.cells = r.given.slice(); }
    if (id === "pick3") { w.tc = 0; w.ls = bgSidesOf(0); }
    if (id === "hide") { w.hid = []; w.B = bgSum(w.cells, 0); }
  },
  introArt: function (g, x, y, w, h) {
    var i, cs = 74, x0 = x + w / 2 - 1.5 * cs, y0 = y + h / 2 - 1.5 * cs, vals = [4, -1, -3, -3, null, 1, -1, -1, 2];
    for (i = 0; i < 9; i++) {
      var cx = x0 + (i % 3) * cs, cy = y0 + Math.floor(i / 3) * cs;
      el("rect", { x: cx + 3, y: cy + 3, width: cs - 6, height: cs - 6, rx: 12, fill: i === 4 ? "#E3DFD2" : "#fff", stroke: C.accent, "stroke-width": 3 }, g);
      if (vals[i] != null) txt(g, bgI(vals[i]), cx + cs / 2, cy + cs / 2 + 18, { size: "xl", anchor: "middle", fill: C.accentDark });
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), Y, vc, ro, i, k, lit = {}, good = {}, tg;
    if (id === "pick5") { bgCompare(g, bw, bh, r, w); return; }
    Y = bgLay(bw, bh, !pk); vc = bgVis(w, id);
    ro = [0, 1, 2, 3].map(function (q) { return bgRo(r, w, id, q, vc); });
    w.ls.forEach(function (q) { BGS[q].forEach(function (j) { lit[j] = 1; }); });
    if (r.kind !== "read" || id !== "sums") for (i = 0; i < 9; i++) if (i !== 4 && bgSidesOf(i).every(function (q) { return ro[q].st === "ok"; })) good[i] = 1;
    tg = bgTgt(r, id, w);
    /* the four side bars join each readout to its row or column */
    function bar(q, x, y, wd, ht) { el("rect", { x: x, y: y, width: wd, height: ht, rx: 3, fill: w.ls.indexOf(q) >= 0 ? C.purple : ro[q].st === "ok" ? C.good : ro[q].st === "no" ? C.coralDark : "#CFC8B4" }, g); }
    bar(0, Y.gx, Y.gy - 9, Y.gw, 6); bar(1, Y.gx, Y.gy + Y.gh + 3, Y.gw, 6); bar(2, Y.gx - 9, Y.gy, 6, Y.gh); bar(3, Y.gx + Y.gw + 3, Y.gy, 6, Y.gh);
    BG.cells = [];
    for (i = 0; i < 9; i++) (function (ii) {
      var col = ii % 3, row = (ii - col) / 3, cx = Y.gx + col * Y.px, cy = Y.gy + row * Y.py, cg = grp(g, {}), v = w.cells[ii], hidden = id === "hide" && w.hid.indexOf(ii) >= 0;
      var given = r.kind === "read" || (r.given && r.given[ii] != null), isTg = ii === tg && !S.closed && (id === "fill" || id === "again" || id === "free");
      var fill = "#fff", stroke = C.hair, sw = 3, ink = C.accentDark, dash = null, hh = Math.max(Y.py, TOUCH);
      if (ii === 4) { fill = "#E3DFD2"; }
      else if (hidden) { fill = C.warmPale; stroke = C.warm; dash = "12 9"; ink = C.warmDark; }
      else if (good[ii]) { fill = C.goodPale; stroke = C.good; ink = C.goodDark; }
      else if (lit[ii]) { fill = "#EEEBFF"; stroke = C.purple; }
      else if (v != null) { fill = given ? "#fff" : C.accentPale; stroke = given ? C.accent : C.accentLight; }
      else dash = "12 9";
      if (isTg || (w.tc === ii && !S.closed)) { stroke = C.purple; sw = isTg ? 7 : 5; }
      el("rect", { x: cx, y: cy, width: Y.cw, height: Y.ch, rx: 20, fill: fill, stroke: stroke, "stroke-width": sw, "stroke-dasharray": ii === 4 ? "6 8" : dash }, cg);
      if (ii === 4) {
        var ls = wrapLines(tr("centreNot"), Y.cw - 16, T.micro, REG).slice(0, 2);
        ls.forEach(function (ln, q) { txt(cg, ln, cx + Y.cw / 2, cy + Y.ch / 2 + 11 + (q - (ls.length - 1) / 2) * 36, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: Y.cw - 10, sizes: ["micro"] }); });
      } else if (isTg && w.buf) txt(cg, bgShow(w.buf), cx + Y.cw / 2, cy + Y.ch / 2 + 20, { size: "xl", anchor: "middle", fill: C.purple, maxw: Y.cw - 16, sizes: ["xl", "prompt"] });
      else if (hidden) txt(cg, "?", cx + Y.cw / 2, cy + Y.ch / 2 + 20, { size: "xl", anchor: "middle", fill: ink });
      else if (v != null) txt(cg, bgI(v), cx + Y.cw / 2, cy + Y.ch / 2 + 20, { size: "xl", anchor: "middle", fill: ink, maxw: Y.cw - 16, sizes: ["xl", "prompt"] });
      el("rect", { x: cx - 4, y: cy - (hh - Y.ch) / 2, width: Y.px, height: hh, fill: "transparent" }, cg);
      mkTap(cg, "cell:" + ii, "cell " + (ii + 1), A(function () { bgTapCell(ii); }), false);
      BG.cells.push({ x: cx, y: cy, w: Y.cw, h: Y.ch, cx: cx + Y.cw / 2, cy: cy + Y.ch / 2 });
    })(i);
    /* readouts */
    var ringK = id === "sums" && !S.closed ? w.ssel : -1;
    bgPill(g, 0, Y.gx + (Y.gw - 320) / 2, Y.y0, 320, Y.PH, ro[0], false, w.ls.indexOf(0) >= 0, ringK === 0, w.buf);
    bgPill(g, 1, Y.gx + (Y.gw - 320) / 2, Y.gy + Y.gh + Y.GV, 320, Y.PH, ro[1], false, w.ls.indexOf(1) >= 0, ringK === 1, w.buf);
    bgPill(g, 2, Y.x0, Y.gy + Y.gh / 2 - 64, Y.side, 128, ro[2], true, w.ls.indexOf(2) >= 0, ringK === 2, w.buf);
    bgPill(g, 3, Y.gx + Y.gw + Y.gap, Y.gy + Y.gh / 2 - 64, Y.side, 128, ro[3], true, w.ls.indexOf(3) >= 0, ringK === 3, w.buf);
    BG.pills = [0, 1, 2, 3].map(function (q) { return { id: "side:" + q, t: ro[q].t }; });
    /* the border-sum badge */
    var bv = bgBadge(r, w, id), bl = tr("badge").split("|"), bgrp = grp(g, {});
    el("rect", { x: Y.x0, y: Y.y0, width: Y.side, height: 148, rx: 24, fill: C.accentPale, stroke: C.accent, "stroke-width": 3 }, bgrp);
    bl.forEach(function (ln, q) { txt(bgrp, ln, Y.x0 + Y.side / 2, Y.y0 + 32 + q * 38, { size: "micro", anchor: "middle", fill: C.accentDark, maxw: Y.side - 14, sizes: ["micro"] }); });
    txt(bgrp, bv, Y.x0 + Y.side / 2, Y.y0 + 130, { size: "prompt", anchor: "middle", fill: bv === "?" ? C.inkSoft : C.accentDark, maxw: Y.side - 20, sizes: ["prompt", "label"] });
    BG.badge = bv;
    if (!pk) bgPanel(g, Y, r, id, w);
  },
  geo: function () { return { cells: BG.cells, pills: BG.pills, badge: BG.badge, step: stepId() }; },
  pillKeys: { sSums: 0, sFill: 0, sAgain: 0, sFree: 0, sHide: 0, sPick: 0, mTapCorner: 0, mTapMid: 0, mTapCentre: 0, mType: 0, mNoCell: 0, mBig: 0,
    mSideOk: { s: "Bottom side", n: "−12" }, mSideNo: { s: "Bottom side", n: "−12", b: "−10" }, mSumSet: { s: "Bottom side", n: "−12" }, mCellSet: { n: "−12" }, mHidden: { n: 4 }, mHideMax: 0,
    rSums: { b: "−3" }, rPickB: { b: "−3" }, rAgree: 0, rFill: { b: "−4" }, rCorner: 0, rThird: { e: "−2 − 2 − (−1) = −3." }, rAgain: { b: "−4" }, rDiffer: 0, rFree: { b: "−4" },
    rHide1: 0, rHideN: 0, rHide0: 0, missSums: { s: "Bottom side", n: "−12", t: "−10" }, mSame: 0, missFree: { l: "−3, −1, −3, −3" }, missPick: 0, ansSums: 0, ansGrid: 0, ansPick: 0,
    hSum1: 0, hSum2: 0, hSum3: { s: "Bottom side", e: "−1 + (−1) + 2" }, hPB2: 0, hPB3: 0, hAgr1: 0, hAgr2: 0, hAgr3: 0, hFl1: 0, hFl2: { b: "−4" }, hFl3: { s: "Bottom side", e: "−4 − (−10) − (−10)" }, hFl0: 0,
    hAn1: 0, hAn2: 0, hAn3: { x: "−1" }, hFr1: 0, hFr2: 0, hFr3: { a: "−1", b: "−1", c: "−1", s: "−3" }, hHd1: 0, hHd2: 0, hHd3: 0, hCo1: 0, hCo2: 0, hCo3: 0, hTh3: { e: "−2 − 2 − (−1)" }, hDf1: 0, hDf2: 0, hDf3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "border_grid" });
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
