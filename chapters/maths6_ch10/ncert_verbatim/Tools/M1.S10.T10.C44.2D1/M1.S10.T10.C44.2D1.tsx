// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch10_viral_newtools/class6_ch10_floor_line.html ("Floor Line", M1.S10.T10.C44.2D1; the HTML's own id was class6_ch10_floor_line).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S10.T10.C44.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Floor Line board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Floor Line"></svg>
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
/* Floor Line · M1.S10.T10.C44.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 10 The Other Side of Zero.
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
var TOOL_ID = "M1.S10.T10.C44.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Floor Line
// KEY: floor_line
// PICS: hero_floorline

/* NCERT Ganita Prakash Grade 6 ch 10 "The Other Side of Zero", Comparing Floors (slot M1.S10.T10.C44.2D1, plan v88).
   Learning object: a VERTICAL LINE OF FLOORS (+6 at the top, 0 = ground, basements down to -7) with two draggable markers, Start (a filled dot) and Target (a ring).
   Between them an arrow (green and up for a climb, red and down for a descent) shows the movement; the child counts the steps along it and types the movement
   with its sign; the line Target - Start = Movement then fills in. On the comparison cards the same markers decide which floor is higher, and the child picks < or >.
   The six cards are exactly the plan's tool_questions. Every number is computed from the card; nothing is typed in twice. */
Object.assign(STR, {
  title: ["Floor Line", "मंज़िल रेखा", "માળ રેખા"],
  blurb: ["Drag Start and Target on the floors. Find the movement.", "शुरुआत और लक्ष्य को मंज़िलों पर रखो। बदलाव ढूँढो।", "શરૂઆત અને લક્ષ્યને માળ પર મૂકો. ફેરફાર શોધો."],
  finishTitle: ["Movements between floors, compared", "मंज़िलों के बीच बदलाव और तुलना", "માળ વચ્ચેનો ફેરફાર અને સરખામણી"],
  fStart: ["Start", "शुरुआत", "શરૂઆત"], fTarget: ["Target", "लक्ष्य", "લક્ષ્ય"],
  eqWords: ["Target − Start = Movement", "लक्ष्य − शुरुआत = बदलाव", "લક્ષ્ય − શરૂઆત = ફેરફાર"],
  mvWord: ["Movement", "बदलाव", "ફેરફાર"],
  cUp: ["{n} up", "{n} ऊपर", "{n} ઉપર"], cDn: ["{n} down", "{n} नीचे", "{n} નીચે"],
  /* the task card */
  tPlace: ["Drag Start to {s} and Target to {t}.", "शुरुआत को {s} और लक्ष्य को {t} पर ले जाओ।", "શરૂઆતને {s} અને લક્ષ્યને {t} પર લઈ જાઓ."],
  tPlaceCmp: ["Drag the markers to {s} and {t}.", "निशानों को {s} और {t} पर ले जाओ।", "નિશાનોને {s} અને {t} પર લઈ જાઓ."],
  tMove: ["Type the movement from {s} to {t}.", "{s} से {t} तक का बदलाव लिखो।", "{s} થી {t} સુધીનો ફેરફાર લખો."],
  tCmp: ["Compare {s} and {t}. Pick the sign.", "{s} और {t} की तुलना करो। चिह्न चुनो।", "{s} અને {t} ની સરખામણી કરો. ચિહ્ન પસંદ કરો."],
  /* the pill: what to do */
  sPlace: ["Drag the round markers along the line.", "गोल निशानों को रेखा पर खिसकाओ।", "ગોળ નિશાનોને રેખા પર ખસેડો."],
  sMove: ["Count the floors. Type with + or −.", "मंज़िलें गिनो। + या − के साथ लिखो।", "માળ ગણો. + કે − સાથે લખો."],
  sCmp: ["Which floor is higher? Pick < or >.", "कौन-सी मंज़िल ऊपर है? < या > चुनो।", "કયો માળ ઉપર છે? < કે > પસંદ કરો."],
  /* the pill: what the board did */
  mAt: ["{w} is on {f}.", "{w} {f} पर है।", "{w} {f} પર છે."],
  mAtOk: ["{w} is on {f}. Good!", "{w} {f} पर है। बढ़िया!", "{w} {f} પર છે. સરસ!"],
  mBoth: ["Both in place. Press Check.", "दोनों सही हैं। जाँचें दबाओ।", "બંને સાચા છે. તપાસો દબાવો."],
  mBig: ["Two digits are enough.", "दो अंक काफ़ी हैं।", "બે અંક પૂરતા છે."],
  /* right */
  rPlaceMv: ["In place! Now count the steps.", "सही जगह! अब कदम गिनो।", "સાચી જગ્યા! હવે પગલાં ગણો."],
  rPlaceCmp: ["In place! Which one is higher?", "सही जगह! कौन ऊपर है?", "સાચી જગ્યા! કોણ ઉપર છે?"],
  rUp: ["Yes! The arrow goes up {n}: +{n}.", "सही! तीर {n} ऊपर: +{n}।", "સાચું! તીર {n} ઉપર: +{n}."],
  rDn: ["Yes! The arrow goes down {n}: −{n}.", "सही! तीर {n} नीचे: −{n}।", "સાચું! તીર {n} નીચે: −{n}."],
  rCmp: ["Yes! {h} is higher: {a} {sg} {b}.", "सही! {h} ऊपर है: {a} {sg} {b}।", "સાચું! {h} ઉપર છે: {a} {sg} {b}."],
  /* miss */
  xNoSign: ["The arrow points down. Add a − sign.", "तीर नीचे है। − चिह्न लगाओ।", "તીર નીચે છે. − ચિહ્ન લગાવો."],
  xFlip: ["That arrow goes the other way.", "वह तीर उलटी ओर जाता है।", "તે તીર ઊલટી તરફ જાય છે."],
  xUp: ["Look: the arrow goes up {n} floors.", "देखो: तीर {n} मंज़िल ऊपर जाता है।", "જુઓ: તીર {n} માળ ઉપર જાય છે."],
  xDn: ["Look: the arrow goes down {n} floors.", "देखो: तीर {n} मंज़िल नीचे जाता है।", "જુઓ: તીર {n} માળ નીચે જાય છે."],
  xCmp: ["{h} sits higher in the building.", "{h} इमारत में ऊपर है।", "{h} ઇમારતમાં ઉપર છે."],
  /* answer shown */
  aPlace: ["The markers are on the card floors.", "निशान कार्ड की मंज़िलों पर हैं।", "નિશાન કાર્ડના માળ પર છે."],
  aMove: ["Here is the movement: {m}.", "यह रहा बदलाव: {m}।", "આ રહ્યો ફેરફાર: {m}."],
  aCmp: ["{h} is higher, so {a} {sg} {b}.", "{h} ऊपर है, इसलिए {a} {sg} {b}।", "{h} ઉપર છે, એટલે {a} {sg} {b}."],
  /* hints: orienting, strategic, specific */
  hPl1: ["Start is where the lift begins.", "शुरुआत वहाँ है जहाँ लिफ्ट चलती है।", "શરૂઆત એ જ્યાંથી લિફ્ટ ચાલે છે."],
  hPl2: ["Target is where the lift must reach.", "लक्ष्य वह मंज़िल है जहाँ पहुँचना है।", "લક્ષ્ય એ માળ છે જ્યાં પહોંચવાનું છે."],
  hPl3: ["Drag a marker up or down the line.", "निशान को रेखा पर ऊपर-नीचे खिसकाओ।", "નિશાનને રેખા પર ઉપર-નીચે ખસેડો."],
  hMv1: ["Which floor is higher? Which is lower?", "कौन-सी मंज़िल ऊपर है? कौन-सी नीचे?", "કયો માળ ઉપર છે? કયો નીચે?"],
  hMv2: ["Movement = Target − Start. Sign = way.", "बदलाव = लक्ष्य − शुरुआत। चिह्न = दिशा।", "ફેરફાર = લક્ષ્ય − શરૂઆત. ચિહ્ન = દિશા."],
  hMv3: ["Count steps: + if up, − if down.", "कदम गिनो: ऊपर +, नीचे −।", "પગલાં ગણો: ઉપર +, નીચે −."],
  hCm1: ["Which floor is higher? Which is lower?", "कौन-सी मंज़िल ऊपर है? कौन-सी नीचे?", "કયો માળ ઉપર છે? કયો નીચે?"],
  hCm2: ["Higher in the building means greater.", "इमारत में ऊपर यानी बड़ा।", "ઇમારતમાં ઉપર એટલે મોટો."],
  hCm3: ["Between negatives, nearer 0 is greater.", "ऋणात्मकों में 0 के पास वाला बड़ा।", "ઋણમાં 0 ની નજીકનો મોટો."],
  hCm3z: ["Every negative floor is below 0.", "हर ऋणात्मक मंज़िल 0 के नीचे है।", "દરેક ઋણ માળ 0 ની નીચે છે."],
  /* the working shown after the round */
  wM1: ["Movement = Target − Start.", "बदलाव = लक्ष्य − शुरुआत।", "ફેરફાર = લક્ષ્ય − શરૂઆત."],
  wUp: ["The arrow goes up {n} floors, so the sign is +.", "तीर {n} मंज़िल ऊपर जाता है, इसलिए चिह्न + है।", "તીર {n} માળ ઉપર જાય છે, એટલે ચિહ્ન + છે."],
  wDn: ["The arrow goes down {n} floors, so the sign is −.", "तीर {n} मंज़िल नीचे जाता है, इसलिए चिह्न − है।", "તીર {n} માળ નીચે જાય છે, એટલે ચિહ્ન − છે."],
  wC1: ["{h} is higher in the building than {l}.", "इमारत में {h}, {l} से ऊपर है।", "ઇમારતમાં {h}, {l} કરતાં ઉપર છે."],
  wC2: ["A higher floor is a greater number: {a} {sg} {b}.", "ऊपर की मंज़िल बड़ी संख्या है: {a} {sg} {b}।", "ઉપરનો માળ મોટી સંખ્યા છે: {a} {sg} {b}."],
  wC3: ["Of two negatives, the one nearer 0 is greater.", "दो ऋणात्मक संख्याओं में 0 के पास वाली बड़ी है।", "બે ઋણ સંખ્યામાં 0 ની નજીકની મોટી છે."],
  wC3z: ["Every negative number is less than 0.", "हर ऋणात्मक संख्या 0 से छोटी है।", "દરેક ઋણ સંખ્યા 0 કરતાં નાની છે."]
});

var RR = [
  { kind: "move", s: 2, t: -3, steps: ["place", "move"] },
  { kind: "move", s: -4, t: 1, steps: ["place", "move"] },
  { kind: "move", s: -2, t: -5, steps: ["place", "move"] },
  { kind: "cmp", s: -3, t: -5, steps: ["place", "pickCmp"] },
  { kind: "cmp", s: -7, t: 0, steps: ["place", "pickCmp"] },
  { kind: "move", s: -6, t: 4, steps: ["place", "move"] }
];
var G = { Lx: 150, xa: 290, y6: 70, p: 34, px: 500 };
var FTOP = 6, FBOT = -7;
function yOf(f) { return G.y6 + (FTOP - f) * G.p; }
function sg(n) { return n > 0 ? "+" + n : n < 0 ? "−" + (-n) : "0"; }   /* signed, with the true minus */
function mn(n) { return n < 0 ? "−" + (-n) : String(n); }              /* minus only */
function ansOf(r) { return r.t - r.s; }
function cmpSign(r) { return r.s > r.t ? ">" : "<"; }
function placedOk(r, w) { return w.s === r.s && w.t === r.t; }
function entryShow(e) { return e.replace("-", "−"); }
function entryParse(e) { var sgn = e.charAt(0) === "-" ? -1 : e.charAt(0) === "+" ? 1 : 0, d = e.replace(/[+-]/, ""); return { sgn: sgn, mag: d ? +d : null }; }
function entryVal(e) { var p = entryParse(e); return p.mag == null ? null : (p.sgn < 0 ? -p.mag : p.mag); }
function ansStr(r) { var a = ansOf(r); return (a < 0 ? "-" : "+") + Math.abs(a); }
function eqNums(r) { return "(" + sg(r.t) + ") − (" + sg(r.s) + ") = " + sg(ansOf(r)); }
function floorAtY(y) { return clampN(Math.round(FTOP - (y - G.y6) / G.p), FBOT, FTOP); }

/* ---- actions ---- */
function pressDigit(d) {
  var w = S.w, p; if (S.closed) return; p = entryParse(w.entry);
  if (p.mag != null && String(p.mag).length >= 2 && !(p.mag === 0)) { softMiss(tr("mBig")); return; }
  w.entry = (p.sgn < 0 ? "-" : p.sgn > 0 ? "+" : "") + (p.mag === 0 ? "" : p.mag != null ? String(p.mag) : "") + d; sfx.tick();
}
function pressSign(ch) { var w = S.w, p; if (S.closed) return; p = entryParse(w.entry); w.entry = ch + (p.mag != null ? String(p.mag) : ""); sfx.tick(); }
function pressDel() { var w = S.w; if (S.closed || !w.entry) return; w.entry = w.entry.slice(0, -1); sfx.tick(); }
function placeMsg(name) {
  var r = roundOf(), w = S.w, f = name === "start" ? w.s : w.t, want = name === "start" ? r.s : r.t, who = tr(name === "start" ? "fStart" : "fTarget");
  if (placedOk(r, w)) say(tr("mBoth"), "good"); else if (f === want) say(tr("mAtOk", { w: who, f: sg(f) }), "good"); else say(tr("mAt", { w: who, f: sg(f) }), "info");
}
function moveTo(name, f) { var w = S.w, k = name === "start" ? "s" : "t"; f = clampN(f, FBOT, FTOP); if (w[k] === f) return; w[k] = f; sfx.tick(); placeMsg(name); }

/* ---- drawing ---- */
function shaftDraw(g, bh, hiF) {
  var Lx = G.Lx, p = G.p, yTop = yOf(FTOP) - p / 2, yBot = yOf(FBOT) + p / 2, y0 = yOf(0), x0 = 48, x1 = Lx + 104, f;
  el("rect", { x: x0, y: yTop, width: x1 - x0, height: y0 - yTop, rx: 14, fill: "#EAF3FB" }, g);
  el("path", { d: "M" + x0 + " " + y0 + " H" + x1 + " V" + (yBot - 14) + " Q" + x1 + " " + yBot + " " + (x1 - 14) + " " + yBot + " H" + (x0 + 14) + " Q" + x0 + " " + yBot + " " + x0 + " " + (yBot - 14) + " Z", fill: "#E4E7EF" }, g);
  if (hiF != null) el("rect", { x: x0 + 4, y: yOf(hiF) - p / 2, width: x1 - x0 - 8, height: p, rx: 8, fill: C.goodPale, stroke: C.good, "stroke-width": 3 }, g);
  gline(g, [Lx, yTop + 6], [Lx, yBot - 6], "#8795AA", 10);
  for (f = FTOP; f >= FBOT; f--) {
    var y = yOf(f), col = f > 0 ? C.goodDark : f < 0 ? C.coralDark : C.ink;
    gline(g, [Lx - 18, y], [Lx + 18, y], f === 0 ? C.accentDark : "#5B6475", f === 0 ? 5 : 3);
    var left = f % 2 === 0;   /* even floors are written on the left of the shaft, odd ones on the right: 14 labels at one-line type are taller than the floor gap */
    txt(g, sg(f), left ? Lx - 46 : Lx + 46, y + 11, { size: "micro", anchor: left ? "end" : "start", fill: col });
  }
  gline(g, [x0 + 6, y0], [Lx - 78, y0], C.accentDark, 5); gline(g, [Lx - 34, y0], [x1 - 6, y0], C.accentDark, 5);   /* the ground line leaves a gap for the 0 */
}
function arrowDraw(g, r, w, showLen) {
  var Lx = G.Lx, xa = G.xa, yS = yOf(w.s), yT = yOf(w.t), d = w.t - w.s, up = d > 0, col = up ? C.good : C.coral, dk = up ? C.goodDark : C.coralDark, pale = up ? C.goodPale : "#FCE6E1", n = Math.abs(d), i;
  gline(g, [Lx + 106, yS], [xa, yS], C.inkSoft, 3, "4 9"); gline(g, [Lx + 106, yT], [xa, yT], C.inkSoft, 3, "4 9");   /* start beyond the floor numbers, so no line strikes through one */
  if (!n) { el("circle", { cx: xa, cy: yS, r: 10, fill: C.inkSoft }, g); return; }
  var sgn = up ? -1 : 1, head = Math.min(30, n * G.p * 0.8), base = yT - sgn * head;
  gline(g, [xa, yS], [xa, base], col, 13);
  el("circle", { cx: xa, cy: yS, r: 9, fill: col }, g);
  el("path", { d: "M" + xa + " " + yT + " L" + (xa - 22) + " " + base + " L" + (xa + 22) + " " + base + " Z", fill: col, stroke: col, "stroke-width": 4, "stroke-linejoin": "round" }, g);
  for (i = 1; i < n; i++) { var yy = yS + i * (yT - yS) / n; gline(g, [xa - 10, yy], [xa + 10, yy], "#fff", 3); }
  if (showLen) {
    var s = S.closed ? sg(ansOf(r)) : tr(up ? "cUp" : "cDn", { n: n }), cw = measure(s, T.label) + 34, cx = xa + 30 + cw / 2, cy = clampN((yS + yT) / 2, G.y6, yOf(FBOT));
    el("rect", { x: cx - cw / 2, y: cy - 25, width: cw, height: 50, rx: 25, fill: pale, stroke: col, "stroke-width": 3 }, g);
    txt(g, s, cx, cy + T.label * 0.35, { size: "label", anchor: "middle", fill: dk });
  }
}
function markersDraw(g, w, hiF, hiOn) {
  var Lx = G.Lx, yS = yOf(w.s), yT = yOf(w.t);
  if (hiOn && hiF != null) el("circle", { cx: Lx, cy: yOf(hiF), r: 46, fill: "none", stroke: C.good, "stroke-width": 6 }, g);
  el("circle", { cx: Lx, cy: yT, r: 33, fill: "#fff", "fill-opacity": 0.55 }, g);
  el("circle", { cx: Lx, cy: yT, r: 33, fill: "none", stroke: C.warm, "stroke-width": 9 }, g);                 /* Target = a ring */
  el("circle", { cx: Lx, cy: yS, r: 23, fill: C.purple, stroke: "#fff", "stroke-width": 4 }, g);              /* Start = a filled dot */
}
function handlesDraw(g, w) {   /* the grab targets go LAST so nothing drawn later can sit on top; Start is last, so it wins when both stand on one floor */
  [["target", w.t], ["start", w.s]].forEach(function (pr) {
    var h = grp(g, { "data-drag": pr[0] }), y = yOf(pr[1]);
    el("circle", { cx: G.Lx, cy: y, r: 42, fill: "transparent" }, h);
    el("circle", { cx: G.Lx, cy: y, r: 44, fill: "none", stroke: pr[0] === "start" ? C.purple : C.warm, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, h);
  });
}
function legendIcon(g, k, cx, cy) {
  if (k === "s") el("circle", { cx: cx, cy: cy, r: 15, fill: C.purple, stroke: "#fff", "stroke-width": 3 }, g);
  else el("circle", { cx: cx, cy: cy, r: 16, fill: "none", stroke: C.warm, "stroke-width": 7 }, g);
}
function panelDraw(g, px, pw, r, w, id) {
  var cmp = r.kind === "cmp", rowH = 76, boxH = 92, h = 28 + rowH * 2 + (cmp ? boxH : 0), y = 56, rows = [["s", "fStart", r.s, w.s === r.s], ["t", "fTarget", r.t, w.t === r.t]], i;
  el("rect", { x: px, y: y, width: pw, height: h, rx: 26, fill: "#fff", stroke: C.hair, "stroke-width": 3, filter: "url(#fCard)" }, g);
  rows.forEach(function (rw, k) {
    var cy = y + 14 + (k === 0 ? rowH / 2 : rowH / 2 + rowH + (cmp ? boxH : 0)), ns = sg(rw[2]), nw = measure(ns, T.xl);
    legendIcon(g, rw[0], px + 38, cy);
    txt(g, tr(rw[1]), px + 68, cy + 11, { size: "micro", fill: C.ink, maxw: pw - 68 - 24 - nw - (id === "place" ? 48 : 12), sizes: ["micro"] });
    txt(g, ns, px + pw - 24, cy + T.xl * 0.35, { size: "xl", anchor: "end", fill: rw[2] > 0 ? C.goodDark : rw[2] < 0 ? C.coralDark : C.ink });
    if (id === "place" && rw[3]) { var bx = px + pw - 24 - nw - 30; el("circle", { cx: bx, cy: cy, r: 17, fill: C.good }, g); tickMark(g, bx, cy + 1, 18, "#fff"); }
  });
  if (cmp) {
    var sgc = S.closed ? cmpSign(r) : (S.chosen != null && id === "pickCmp" ? (S.chosen === 0 ? "<" : ">") : null), by = y + 14 + rowH + boxH / 2;
    el("rect", { x: px + pw / 2 - 58, y: by - 33, width: 116, height: 66, rx: 20, fill: sgc ? C.accentPale : "#fff", stroke: sgc ? C.accent : "#B8C4D4", "stroke-width": 4, "stroke-dasharray": sgc ? null : "9 8" }, g);
    txt(g, sgc || "?", px + pw / 2, by + T.xl * 0.35, { size: "xl", anchor: "middle", fill: sgc ? C.accentDark : "#B8C4D4" });
  } else {
    var ay = y + 14 + rowH + 0;   /* a small down-pointing join between the two rows */
    gline(g, [px + 38, ay - 24], [px + 38, ay + 24], "#B8C4D4", 4, "2 9");
  }
  return y + h;
}
function eqDraw(g, px, y, pw, r) {
  var lines = wrapLines(tr("eqWords"), pw - 32, T.micro, REG), filled = S.closed, num = eqNums(r), nl = [], h, yy, i;
  if (filled) { if (measure(num, T.label) <= pw - 32) nl = [num]; else if (measure(num, T.micro) <= pw - 32) nl = [num]; else { var k = num.lastIndexOf(" = "); nl = [num.slice(0, k), num.slice(k + 1)]; } }
  h = 22 + lines.length * 38 + (filled ? 12 + nl.length * 42 : 6);
  el("rect", { x: px, y: y, width: pw, height: h, rx: 22, fill: filled ? C.accentPale : "#fff", stroke: filled ? C.accent : C.hair, "stroke-width": 3 }, g);
  yy = y + 42;
  lines.forEach(function (ln) { txt(g, ln, px + 16, yy, { size: "micro", weight: REG, fill: C.inkSoft }); yy += 38; });
  if (filled) { yy += 10; nl.forEach(function (ln) { var sz = measure(ln, T.label) <= pw - 32 ? "label" : "micro"; txt(g, ln, px + 16, yy, { size: sz, fill: C.accentDark }); yy += 42; }); }
}
function keypadDraw(g, x, y, w) {
  var kw = 104, gp = 8, off = S.closed, i, ry = y + 84 + 14, e = w.entry;
  el("rect", { x: x, y: y, width: 560, height: 84, rx: 24, fill: "#fff", stroke: C.accent, "stroke-width": 4 }, g);
  txt(g, tr("mvWord"), x + 22, y + 52, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 230 });
  if (e) txt(g, entryShow(e), x + 540, y + 84 / 2 + T.xl * 0.35, { size: "xl", anchor: "end", fill: C.ink });
  else el("line", { x1: x + 480, x2: x + 540, y1: y + 62, y2: y + 62, stroke: C.hair, "stroke-width": 6, "stroke-linecap": "round" }, g);
  [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].forEach(function (d, j) {
    bbtn(g, "k" + d, String(d), x + (j % 5) * (kw + gp), ry + Math.floor(j / 5) * (kw + gp), kw, kw, String(d), function () { pressDigit(d); }, { kind: "ghost", size: "xl", disabled: off });
  });
  var r3 = ry + 2 * (kw + gp);
  bbtn(g, "kminus", "minus", x, r3, kw, kw, "−", function () { pressSign("-"); }, { kind: e.charAt(0) === "-" ? "selected" : "ghost", size: "xl", disabled: off, selected: e.charAt(0) === "-" });
  bbtn(g, "kplus", "plus", x + kw + gp, r3, kw, kw, "+", function () { pressSign("+"); }, { kind: "ghost", size: "xl", disabled: off, selected: e.charAt(0) === "+" });
  var dl = bbtn(g, "kdel", "delete", x + 2 * (kw + gp), r3, 3 * kw + 2 * gp, kw, null, pressDel, { kind: "ghost", disabled: off || !e }), cx = x + 2 * (kw + gp) + (3 * kw + 2 * gp) / 2, cy = r3 + kw / 2;
  el("path", { d: "M" + (cx + 26) + " " + (cy - 18) + " h-34 l-24 18 l24 18 h34 z", fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linejoin": "round" }, dl);
  el("path", { d: "M" + (cx - 2) + " " + (cy - 8) + " l16 16 M" + (cx + 14) + " " + (cy - 8) + " l-16 16", stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round" }, dl);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { s: 5, t: -6, entry: "", drag: null, lenShown: false }; },
  task: function (r, id) {
    var a = { s: sg(r.s), t: sg(r.t) };
    if (id === "place") return tr(r.kind === "move" ? "tPlace" : "tPlaceCmp", a);
    if (id === "move") return tr("tMove", a);
    return tr("tCmp", { s: mn(r.s), t: mn(r.t) });
  },
  say: function (r, id) { return id === "place" ? tr("sPlace") : id === "move" ? tr("sMove") : tr("sCmp"); },
  ready: function (r, id, w) {
    if (id === "place") return placedOk(r, w);
    if (id === "move") return entryParse(w.entry).mag != null;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "place") return placedOk(r, w) ? null : { kind: "place" };
    var a = ansOf(r), p = entryParse(w.entry), v = entryVal(w.entry);
    if (v === a) return null;
    w.lenShown = true;
    if (p.mag === Math.abs(a) && p.sgn === 0) return { kind: "nosign" };
    if (p.mag === Math.abs(a)) return { kind: "flip" };
    return { kind: "real" };
  },
  reveal: function (r, id, w) {
    if (id === "place") { w.s = r.s; w.t = r.t; }
    if (id === "move") { w.entry = ansStr(r); w.lenShown = true; }
  },
  pick: function (r) { return { opts: ["<", ">"].map(function (c) { return mn(r.s) + " " + c + " " + mn(r.t); }), ans: mn(r.s) + " " + cmpSign(r) + " " + mn(r.t) }; },
  truth: function (r) { return r.kind === "move" ? sg(ansOf(r)) : mn(r.s) + " " + cmpSign(r) + " " + mn(r.t); },
  msg: function (r, id, kind, j) {
    var a = ansOf(r), n = Math.abs(a), hi = Math.max(r.s, r.t), cs = { h: mn(hi), a: mn(r.s), sg: cmpSign(r), b: mn(r.t) };
    if (id === "place") return kind === "ans" ? tr("aPlace") : tr(r.kind === "move" ? "rPlaceMv" : "rPlaceCmp");
    if (id === "move") {
      if (kind === "right") return tr(a > 0 ? "rUp" : "rDn", { n: n });
      if (kind === "ans") return tr("aMove", { m: sg(a) });
      if (j && j.kind === "nosign") return tr("xNoSign");
      if (j && j.kind === "flip") return tr("xFlip");
      return tr(a > 0 ? "xUp" : "xDn", { n: n });
    }
    return kind === "right" ? tr("rCmp", cs) : kind === "ans" ? tr("aCmp", cs) : tr("xCmp", cs);
  },
  hints: function (r, id) {
    if (id === "place") return [tr("hPl1"), tr("hPl2"), tr("hPl3")];
    if (id === "move") return [tr("hMv1"), tr("hMv2"), tr("hMv3")];
    return [tr("hCm1"), tr("hCm2"), tr(r.s < 0 && r.t < 0 ? "hCm3" : "hCm3z")];
  },
  working: function (r) {
    var a = ansOf(r), hi = Math.max(r.s, r.t), lo = Math.min(r.s, r.t);
    if (r.kind === "move") return [tr("wM1"), eqNums(r), tr(a > 0 ? "wUp" : "wDn", { n: Math.abs(a) })];
    return [tr("wC1", { h: mn(hi), l: mn(lo) }), tr("wC2", { a: mn(r.s), sg: cmpSign(r), b: mn(r.t) }), tr(r.s < 0 && r.t < 0 ? "wC3" : "wC3z")];
  },
  snap: function (r, w, id) { return { startFloor: w.s, targetFloor: w.t, typed: entryShow(w.entry), cardStart: r.s, cardTarget: r.t, movement: S.closed && r.kind === "move" ? ansOf(r) : null }; },
  solve: function (r, id, w) { this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id === "place") { w.s = r.s === 5 ? 4 : 5; }
    if (id === "move") { w.entry = ansOf(r) < 0 ? String(Math.abs(ansOf(r))) : "-" + ansOf(r); }
  },
  introArt: function (g, x, y, w, h) { var cx = x + w / 2; gline(g, [cx, y + 30], [cx, y + h - 30], "#8795AA", 10); [0, 1, 2, 3, 4].forEach(function (i) { gline(g, [cx - 22, y + 50 + i * 65], [cx + 22, y + 50 + i * 65], "#5B6475", 4); }); el("circle", { cx: cx, cy: y + 115, r: 24, fill: C.purple }, g); el("circle", { cx: cx, cy: y + 245, r: 34, fill: "none", stroke: C.warm, "stroke-width": 9 }, g); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, r = roundOf(), id = stepId();
    if (id !== "place") return;
    if (kind === "down" && (name === "start" || name === "target")) { w.drag = { n: name, f0: name === "start" ? w.s : w.t, y0: y }; }
    else if (kind === "move" && w.drag) { moveTo(w.drag.n, w.drag.f0 + Math.round((w.drag.y0 - y) / G.p)); }
    else if (kind === "up" || kind === "cancel") {
      if (w.drag) w.drag = null;
      else if (kind === "up" && !moved && name === "" && x > G.Lx - 110 && x < G.Lx + 170) {   /* a tap on the line sends the nearer marker there */
        var f = floorAtY(y); moveTo(Math.abs(yOf(w.s) - y) <= Math.abs(yOf(w.t) - y) ? "start" : "target", f);
      }
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), mv = r.kind === "move", place = id === "place", kp = id === "move", cmp = !mv, i;
    G.y6 = 70; G.p = (bh - 62 - 70) / 13;
    var hiF = cmp ? Math.max(r.s, r.t) : null, hiOn = cmp && (S.closed || (S.tries.pickCmp || 0) > 0);
    var px = G.px, pw = Math.min(460, (kp ? bw - 44 - 560 - 28 : bw - 44) - px);
    shaftDraw(g, bh, hiOn ? hiF : null);
    arrowDraw(g, r, w, mv && (S.closed || w.lenShown));
    markersDraw(g, w, hiF, hiOn);
    var by = panelDraw(g, px, pw, r, w, id);
    if (mv) eqDraw(g, px, by + 16, pw, r);
    if (kp) keypadDraw(g, bw - 44 - 560, 44, w);
    if (place && !S.closed) handlesDraw(g, w);
  },
  geo: function () { var w = S.w; return { Lx: G.Lx, y6: G.y6, p: G.p, s: w.s, t: w.t, yS: yOf(w.s), yT: yOf(w.t), entry: w.entry }; },
  pillKeys: { sPlace: 0, sMove: 0, sCmp: 0, mAt: { w: "Target", f: "−7" }, mAtOk: { w: "Target", f: "−7" }, mBoth: 0, mBig: 0, rPlaceMv: 0, rPlaceCmp: 0, rUp: { n: 10 }, rDn: { n: 10 }, rCmp: { h: "−3", a: "−3", sg: ">", b: "−5" },
    xNoSign: 0, xFlip: 0, xUp: { n: 10 }, xDn: { n: 10 }, xCmp: { h: "−3" }, aPlace: 0, aMove: { m: "−10" }, aCmp: { h: "−3", a: "−3", sg: ">", b: "−5" },
    hPl1: 0, hPl2: 0, hPl3: 0, hMv1: 0, hMv2: 0, hMv3: 0, hCm1: 0, hCm2: 0, hCm3: 0, hCm3z: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "floor_line" });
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
