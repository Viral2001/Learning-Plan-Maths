// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch2_viral_newtools/class6_ch2_draw_the_angle.html ("Draw the Angle", M4.S33.T33.C201.2D1; the HTML's own id was class6_ch2_draw_the_angle).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S33.T33.C201.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Draw the Angle board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Draw the Angle"></svg>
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
/* Draw the Angle · M4.S33.T33.C201.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 2 Lines and Angles.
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
var TOOL_ID = "M4.S33.T33.C201.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "ch2:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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


/* ---------------------------------------------------------------- constructions kit (shared by all eight ch 2 tools)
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
// TITLE: Draw the Angle
// KEY: draw_the_angle
// PICS: hero_drawangle

/* NCERT Ganita Prakash Grade 6 ch 2 (Lines and Angles): drawing an angle with a protractor.
   Learning object: DRAWING IS MEASURING IN REVERSE. A sheet with vertex I and base ray IN; the child puts a double-scale protractor on I with IN on its 0,
   taps a dot at the number on the scale that starts at 0 on IN, joins I to the dot, and the check reads the finished angle back.
   A dot on the other scale gives the angle that was really drawn (180 - target); a protractor 0 off IN shows the offset. */
Object.assign(STR, {
  title: ["Draw the Angle", "कोण बनाओ", "ખૂણો દોરો"],
  blurb: ["Set the protractor on I, mark the number, then join.", "चाँदा I पर रखो, अंक पर बिंदु लगाओ, फिर जोड़ो।", "ચાંદો I પર મૂકો, અંક પર ટપકું કરો, પછી જોડો."],
  finishTitle: ["Six angles drawn with a protractor", "चाँदे से बने छह कोण", "ચાંદાથી દોરેલા છ ખૂણા"],
  tPlace: ["Put the protractor on I with ray IN on its 0.", "चाँदा I पर रखो और किरण IN को उसके 0 पर रखो।", "ચાંદો I પર મૂકો અને કિરણ IN ને તેના 0 પર મૂકો."],
  tDraw: ["Draw an angle of {t}°. Mark it, then join I to the dot.", "{t}° का कोण बनाओ। बिंदु लगाओ, फिर I को उससे जोड़ो।", "{t}° નો ખૂણો દોરો. ટપકું કરો, પછી I ને તેની સાથે જોડો."],
  tDrawR: ["Ray IN is on the right. Draw an angle of {t}°.", "किरण IN दाईं ओर है। {t}° का कोण बनाओ।", "કિરણ IN જમણી બાજુ છે. {t}° નો ખૂણો દોરો."],
  tDrawEq: ["Draw an angle equal to the given angle.", "दिए गए कोण के बराबर कोण बनाओ।", "આપેલા ખૂણા જેટલો ખૂણો દોરો."],
  sayPlace: ["Slide the centre to I. Turn IN onto 0.", "केंद्र को I पर लाओ। IN को 0 पर घुमाओ।", "કેન્દ્રને I પર લાવો. IN ને 0 પર ફેરવો."],
  sayDraw: ["Tap the scale for the dot. Then Join.", "स्केल पर बिंदु लगाओ, फिर जोड़ो।", "સ્કેલ પર ટપકું કરો, પછી જોડો."],
  sayDrawEq: ["Same size as the given angle. ±2° is fine.", "दिए कोण जितना बड़ा। ±2° चलेगा।", "આપેલા ખૂણા જેટલો. ±2° ચાલશે."],
  sayPick: ["Look at the picture. Pick an answer.", "चित्र देखो। उत्तर चुनो।", "ચિત્ર જુઓ. જવાબ પસંદ કરો."],
  mDot: ["Dot T is on the scale. Press Join.", "बिंदु T स्केल पर है। जोड़ो दबाओ।", "ટપકું T સ્કેલ પર છે. જોડો દબાવો."],
  mJoin: ["Joined! The angle reads {a}°.", "जुड़ गया! कोण {a}° है।", "જોડાઈ ગયું! ખૂણો {a}° છે."],
  mBelow: ["Tap above the base ray.", "आधार किरण के ऊपर दबाओ।", "આધાર કિરણની ઉપર ટેપ કરો."],
  rPlace: ["Centre on I, IN on 0. Well placed!", "केंद्र I पर, IN 0 पर। बढ़िया!", "કેન્દ્ર I પર, IN 0 પર. સરસ!"],
  rDraw: ["Yes! Your angle is {a}°.", "सही! आपका कोण {a}° है।", "સાચું! તમારો ખૂણો {a}° છે."],
  missC: ["The centre is not on I yet. Slide it.", "केंद्र अभी I पर नहीं है। खिसकाओ।", "કેન્દ્ર હજી I પર નથી. ખસેડો."],
  missR: ["IN is {d}° away from the 0 mark.", "IN, 0 के निशान से {d}° दूर है।", "IN, 0 ના નિશાનથી {d}° દૂર છે."],
  missF: ["The protractor is upside down. Turn it.", "चाँदा उलटा है। उसे घुमाओ।", "ચાંદો ઊંધો છે. તેને ફેરવો."],
  missDraw: ["You drew {a}°. Need {t}°. Undo, try again.", "आपने {a}° बनाया। {t}° चाहिए।", "તમે {a}° દોર્યો. {t}° જોઈએ."],
  missScale: ["That is {a}°: the other scale. Need {t}°.", "यह {a}° है: दूसरा स्केल। {t}° चाहिए।", "આ {a}° છે: બીજો સ્કેલ. {t}° જોઈએ."],
  missPick: ["Look at the scale again.", "स्केल को फिर देखो।", "સ્કેલ ફરી જુઓ."],
  ansPlace: ["Here: centre on I, ray IN on 0.", "यहाँ: केंद्र I पर, किरण IN 0 पर।", "અહીં: કેન્દ્ર I પર, કિરણ IN 0 પર."],
  ansDraw: ["Here is {t}°. Count from 0 on IN.", "यह रहा {t}°। IN के 0 से गिनो।", "આ રહ્યો {t}°. IN ના 0 થી ગણો."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting -> strategic -> specific */
  hPl1: ["Which arm is drawn? Where is the 0 mark?", "कौन-सी भुजा बनी है? 0 कहाँ है?", "કઈ ભુજા દોરેલી છે? 0 ક્યાં છે?"],
  hPl2: ["Put the centre on I. Turn IN onto 0.", "केंद्र I पर रखो। IN को 0 पर घुमाओ।", "કેન્દ્ર I પર મૂકો. IN ને 0 પર ફેરવો."],
  hPl3: ["Drag the ring to I. Turn the knob to IN.", "घेरे को I पर खींचो। घुंडी से IN पर घुमाओ।", "ગોળાને I પર ખેંચો. ગાંઠથી IN પર ફેરવો."],
  hDr1: ["Which scale starts at 0 on your base ray?", "किस स्केल का 0 आधार किरण पर है?", "કયા સ્કેલનો 0 આધાર કિરણ પર છે?"],
  hDr2: ["Mark it on the scale that starts at 0 on IN.", "IN के 0 से शुरू होने वाले स्केल पर लगाओ।", "IN ના 0 થી શરૂ થતા સ્કેલ પર કરો."],
  hDr3: ["Count from 0 to the {t} mark. Put the dot.", "0 से {t} तक गिनो। वहाँ बिंदु लगाओ।", "0 થી {t} સુધી ગણો. ત્યાં ટપકું કરો."],
  hPk1: ["Look at the base ray and its 0 mark.", "आधार किरण और उसका 0 देखो।", "આધાર કિરણ અને તેનો 0 જુઓ."],
  /* the pick questions: q = task, r = right, h2 / h3 = the 2nd and 3rd hints */
  qBase: ["Where must the base ray sit on the protractor?", "आधार किरण चाँदे पर कहाँ रखनी चाहिए?", "આધાર કિરણ ચાંદા પર ક્યાં મૂકવું જોઈએ?"],
  rBase: ["Yes! Always start counting at 0.", "हाँ! गिनती हमेशा 0 से शुरू करो।", "હા! ગણતરી હંમેશા 0 થી શરૂ કરો."],
  hBase2: ["Counting starts at the very first mark.", "गिनती पहले निशान से शुरू होती है।", "ગણતરી પહેલા નિશાનથી શરૂ થાય છે."],
  hBase3: ["That first mark is 0, not 1.", "वह पहला निशान 0 है, 1 नहीं।", "તે પહેલું નિશાન 0 છે, 1 નહીં."],
  oZero: ["The 0 mark", "0 का निशान", "0 નું નિશાન"], oOne: ["The 1 mark", "1 का निशान", "1 નું નિશાન"], oNinety: ["The 90 mark", "90 का निशान", "90 નું નિશાન"],
  qBetween: ["Counting from 0, between which marks will {t}° fall?", "0 से गिनने पर {t}° किन दो निशानों के बीच आएगा?", "0 થી ગણતાં {t}° કયા બે નિશાન વચ્ચે આવશે?"],
  rBetween: ["Yes! {lo} and {d} more is {t}.", "सही! {lo} और {d} और मिलकर {t}।", "સાચું! {lo} અને {d} વધુ એટલે {t}."],
  hBetween2: ["Count the tens from 0 first.", "पहले 0 से दहाइयाँ गिनो।", "પહેલા 0 થી દશકા ગણો."],
  hBetween3: ["{t} is more than {lo}, less than {hi}.", "{t}, {lo} से ज़्यादा और {hi} से कम है।", "{t}, {lo} થી વધુ અને {hi} થી ઓછો છે."],
  qAfter: ["Will the {t}° dot fall before or after the 90 mark?", "{t}° का बिंदु 90 से पहले आएगा या बाद में?", "{t}° નું ટપકું 90 પહેલાં આવશે કે પછી?"],
  rAfter: ["Yes! {t} is more than 90.", "सही! {t}, 90 से ज़्यादा है।", "સાચું! {t}, 90 કરતાં વધુ છે."],
  hAfter2: ["90 is a right angle. Compare {t} with it.", "90 समकोण है। {t} की तुलना करो।", "90 કાટખૂણો છે. {t} ની સરખામણી કરો."],
  hAfter3: ["Is {t} less or more than 90?", "{t}, 90 से कम है या ज़्यादा?", "{t}, 90 કરતાં ઓછો છે કે વધુ?"],
  oOn90: ["On 90", "ठीक 90 पर", "બરાબર 90 પર"], oBefore: ["Before 90", "90 से पहले", "90 પહેલાં"], oAfterO: ["After 90", "90 के बाद", "90 પછી"],
  qWhich0: ["Ray IN is on the right. Which end of the protractor is its 0?", "किरण IN दाईं ओर है। चाँदे का 0 किस सिरे पर है?", "કિરણ IN જમણી બાજુ છે. ચાંદાનો 0 કયા છેડે છે?"],
  rWhich0: ["Yes! The 0 lies where ray IN lies.", "सही! 0 वहीं है जहाँ किरण IN है।", "સાચું! 0 ત્યાં છે જ્યાં કિરણ IN છે."],
  hWhich02: ["The 0 must lie on ray IN.", "0 किरण IN पर होना चाहिए।", "0 કિરણ IN પર હોવો જોઈએ."],
  hWhich03: ["Ray IN points to the right.", "किरण IN दाईं ओर जाती है।", "કિરણ IN જમણી તરફ જાય છે."],
  oLeftEnd: ["Left end", "बायाँ सिरा", "ડાબો છેડો"], oRightEnd: ["Right end", "दायाँ सिरा", "જમણો છેડો"], oTop: ["The top", "ऊपर", "ઉપર"],
  qGiven: ["Measure the given angle. Start at 0 on its base arm.", "दिए गए कोण को नापो। उसकी आधार भुजा के 0 से शुरू करो।", "આપેલો ખૂણો માપો. તેની આધાર ભુજાના 0 થી શરૂ કરો."],
  rGiven: ["Yes! The given angle is {t}°.", "सही! दिया गया कोण {t}° है।", "સાચું! આપેલો ખૂણો {t}° છે."],
  hGiven2: ["Use the scale with 0 on its base arm.", "जिस स्केल का 0 आधार भुजा पर है, वही लो।", "જે સ્કેલનો 0 આધાર ભુજા પર છે તે લો."],
  hGiven3: ["The arm meets two numbers. Count from 0.", "भुजा दो अंकों से मिलती है। 0 से गिनो।", "ભુજા બે અંકને મળે છે. 0 થી ગણો."],
  qCheck: ["How do you check an angle you have drawn?", "बनाए हुए कोण की जाँच कैसे करते हैं?", "દોરેલા ખૂણાની તપાસ કેવી રીતે કરશો?"],
  rCheck: ["Yes! Measure it again to be sure.", "सही! पक्का करने को फिर नापो।", "સાચું! ખાતરી માટે ફરી માપો."],
  hCheck2: ["An angle is measured with a protractor.", "कोण चाँदे से नापा जाता है।", "ખૂણો ચાંદાથી મપાય છે."],
  hCheck3: ["Drawn it? Now read it back on the scale.", "बना लिया? अब स्केल पर पढ़ो।", "દોરી લીધો? હવે સ્કેલ પર વાંચો."],
  oMeasure: ["Measure it again", "फिर से नापो", "ફરી માપો"], oGuess: ["Look and guess", "देखकर अनुमान", "જોઈને અનુમાન"], oRuler: ["Use a ruler", "पटरी से नापो", "પટ્ટીથી માપો"],
  /* board words and buttons */
  join: ["Join", "जोड़ो", "જોડો"], given: ["Given: {a}°", "दिया गया: {a}°", "આપેલો: {a}°"], angleIs: ["Angle = {a}°", "कोण = {a}°", "ખૂણો = {a}°"],
  w1: ["To draw an angle, draw one arm first.", "कोण बनाने के लिए पहले एक भुजा बनाओ।", "ખૂણો દોરવા પહેલા એક ભુજા દોરો."],
  w2: ["Put the centre on I and the 0 on that arm.", "केंद्र I पर और 0 उस भुजा पर रखो।", "કેન્દ્ર I પર અને 0 તે ભુજા પર મૂકો."],
  w3: ["Mark the number, then join I to the dot.", "अंक पर बिंदु लगाओ, फिर I को उससे जोड़ो।", "અંક પર ટપકું કરો, પછી I ને તેની સાથે જોડો."],
  w4: ["Then measure it again to check.", "फिर जाँचने के लिए दोबारा नापो।", "પછી તપાસવા ફરી માપો."]
});

var RR = [
  { steps: ["place", "draw", "pick"], t: 30, base: "L", pk: "base", rot0: 15, u0: [0.45, -0.2] },
  { steps: ["pickP", "place", "draw"], t: 75, base: "L", pk: "between", rot0: -20, u0: [-0.4, -0.2] },
  { steps: ["pickP", "place", "draw"], t: 120, base: "L", pk: "after", rot0: 20, u0: [0.4, -0.2] },
  { steps: ["place", "draw", "pick"], t: 65, base: "R", pk: "which0", rot0: -15, u0: [-0.45, -0.2] },
  { steps: ["pickM", "place", "draw"], t: 40, g: 40, base: "L", pk: "given", rot0: 15, u0: [0.4, -0.2] },
  { steps: ["place", "draw", "pick"], t: 140, base: "L", pk: "check", rot0: -20, u0: [-0.4, -0.2] }
];
var DG = { I: [0, 0], R: 300, pc: [0, 0], rot: 0, sx: 0, sy: 0, sw: 0, sh: 0, off: [0, 0], B: 180, s: 1, panel: true };

function dgB(r) { return r.base === "R" ? 0 : 180; }
function dgS(r) { return r.base === "R" ? -1 : 1; }
function dgArm(r, th) { return dgB(r) + dgS(r) * th; }
function dgTheta(r, x, y) { return dgS(r) * angDiff(angOf(DG.I, [x, y]), dgB(r)); }   /* the angle above the base ray, -180..180 (negative = below it) */
function dgLay(bw, bh, panel) {
  var sx = 44, sy = 44, sw = (panel ? bw - 40 - 330 - 30 : bw - 40) - sx, sh = bh - sy - 28;
  return { sx: sx, sy: sy, sw: sw, sh: sh, R: Math.max(200, Math.min(300, sh - 52 - 58, sw / 2 - 150)), I: [sx + sw / 2, sy + sh - 52], panel: panel };
}
function dgPc(w) { return [DG.I[0] + w.u[0] * DG.R, DG.I[1] + w.u[1] * DG.R]; }
function dgPick(r) {   /* the question of a pick step: its words, its options (already in the language on screen), the answer and its hints */
  var t = r.t, lo = Math.floor(t / 10) * 10, sl = { t: t, lo: lo, hi: lo + 10, d: t - lo }, k = r.pk;
  if (k === "base") return { q: "qBase", sl: sl, opts: [tr("oZero"), tr("oOne"), tr("oNinety")], ans: tr("oZero"), ok: "rBase", h: ["hBase2", "hBase3"], prot: false };
  if (k === "between") return { q: "qBetween", sl: sl, opts: [(lo - 10) + " – " + lo, lo + " – " + (lo + 10), (lo + 10) + " – " + (lo + 20)], ans: lo + " – " + (lo + 10), ok: "rBetween", h: ["hBetween2", "hBetween3"], prot: true };
  if (k === "after") return { q: "qAfter", sl: sl, opts: [tr("oOn90"), tr("oBefore"), tr("oAfterO")], ans: tr("oAfterO"), ok: "rAfter", h: ["hAfter2", "hAfter3"], prot: true };
  if (k === "which0") return { q: "qWhich0", sl: sl, opts: [tr("oLeftEnd"), tr("oRightEnd"), tr("oTop")], ans: tr("oRightEnd"), ok: "rWhich0", h: ["hWhich02", "hWhich03"], prot: true };
  if (k === "given") return { q: "qGiven", sl: sl, opts: [(t + 10) + "°", (180 - t) + "°", t + "°"], ans: t + "°", ok: "rGiven", h: ["hGiven2", "hGiven3"], prot: true };
  return { q: "qCheck", sl: sl, opts: [tr("oMeasure"), tr("oGuess"), tr("oRuler")], ans: tr("oMeasure"), ok: "rCheck", h: ["hCheck2", "hCheck3"], prot: false };
}
function dgTurn(d) {
  var w = S.w; if (w.joined) return;
  w.rot = angDiff(w.rot + d, 0); if (Math.abs(w.rot) <= 4) w.rot = 0; w.touched = true; sfx.tick();
}
function dgSetDot(a) { var w = S.w; w.dot = clampN(Math.round(a), 0, 180); }
function dgTap(x, y) {
  var w = S.w, r = roundOf(), th = dgTheta(r, x, y);
  if (th < 0) { softMiss(tr("mBelow")); return; }
  dgSetDot(th); sfx.pop(); say(tr("mDot"), "info");
}
function dgJoin() { var w = S.w; if (w.dot == null || w.joined) return; w.joined = true; w.jt = now(); tween(600); sfx.fold(); say(tr("mJoin", { a: w.dot }), "info"); }
function dgUndo() { var w = S.w; w.dot = null; w.joined = false; w.jt = 0; sfx.tick(); say(stageSayNow()); }
function stageSayNow() { return ENG.say(roundOf(), stepId(), S.w); }

/* ---- drawing ---- */
function dgProt(g, c, rot, R, op, hit) {   /* a double-scale protractor: ticks every 1, 5, 10 degrees; the OUTER scale (blue) has 0 on the right, the INNER scale (red) has 0 on the left */
  var pg = grp(g, { transform: "translate(" + c[0].toFixed(1) + "," + c[1].toFixed(1) + ") rotate(" + rot.toFixed(2) + ")", "pointer-events": "none", opacity: op == null ? 0.9 : op }), v, d1 = "", d5 = "", d10 = "", p0, p1, lp;
  var half = "M" + (-R) + " 0 A" + R + " " + R + " 0 0 1 " + R + " 0 L" + R + " 26 L" + (-R) + " 26 Z";
  el("path", { d: half, fill: tex("ruler_tex"), "fill-opacity": 0.8, stroke: "#4E81B6", "stroke-width": 3 }, pg);
  if (hit) el("path", { d: half, fill: "transparent", "pointer-events": "all", "data-drag": "pmove" }, pg);
  for (v = 0; v <= 180; v++) {
    p1 = polar([0, 0], R, -v); p0 = polar([0, 0], R - (v % 10 === 0 ? 34 : v % 5 === 0 ? 22 : 12), -v);
    var seg = "M" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + "L" + p1[0].toFixed(1) + " " + p1[1].toFixed(1);
    if (v % 10 === 0) d10 += seg; else if (v % 5 === 0) d5 += seg; else d1 += seg;
  }
  el("path", { d: d1, stroke: "#1B3A5A", "stroke-width": 1.6, fill: "none" }, pg); el("path", { d: d5, stroke: "#1B3A5A", "stroke-width": 2.4, fill: "none" }, pg); el("path", { d: d10, stroke: "#1B3A5A", "stroke-width": 3.4, fill: "none" }, pg);
  for (v = 0; v <= 180; v += 30) {
    lp = polar([0, 0], R - 58, -v); txt(pg, String(v), lp[0], lp[1] + 11 - (v === 0 || v === 180 ? 14 : 0), { size: "micro", anchor: "middle", fill: "#1B3A5A", weight: REG });
    lp = polar([0, 0], R - 130, -v); txt(pg, String(180 - v), lp[0], lp[1] + 11 - (v === 0 || v === 180 ? 14 : 0), { size: "micro", anchor: "middle", fill: C.coralDark, weight: REG });
  }
  el("path", { d: "M" + (-R) + " 0 L" + R + " 0", stroke: "#1B3A5A", "stroke-width": 2.5 }, pg);
  el("path", { d: "M-24 0 H24 M0 -24 V24", stroke: "#1B3A5A", "stroke-width": 3 }, pg); el("circle", { cx: 0, cy: 0, r: 7, fill: "none", stroke: "#1B3A5A", "stroke-width": 3 }, pg);
  return pg;
}
function dgFigure(g, I, R, B, s, a, jf, col, closed) {   /* the finished angle: wedge, arc and the arm grown to jf of its length */
  var tip = polar(I, R * jf, B + s * a);
  if (jf >= 1) {
    var p0 = polar(I, 84, B), p1 = polar(I, 84, B + s * a), large = a > 180 ? 1 : 0, sweep = s > 0 ? 1 : 0;
    el("path", { d: "M" + I[0] + " " + I[1] + " L" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A84 84 0 " + large + " " + sweep + " " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " Z", fill: col, "fill-opacity": 0.16, stroke: col, "stroke-width": 4 }, g);
  }
  gline(g, I, tip, col, 8);
}
function dgChip(g, L, text, col) {   /* the reading of the finished angle, top right of the sheet */
  var w = measure(text, T.micro) + 34 + 20;
  chip(g, L.sx + L.sw - 16 - w / 2, L.sy + 44, text, { size: "micro", minw: w, fill: col === C.good ? C.goodPale : "#fff", stroke: col, ink: col === C.good ? C.goodDark : C.accentDark });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { u: [r.u0[0], r.u0[1]], rot: r.rot0, touched: false, drag: null, dot: null, joined: false, jt: 0 }; },
  task: function (r, id) {
    if (id === "place") return tr("tPlace");
    if (id === "draw") return r.g ? tr("tDrawEq") : tr(r.base === "R" ? "tDrawR" : "tDraw", { t: r.t });
    var p = dgPick(r); return tr(p.q, p.sl);
  },
  say: function (r, id) { return id === "place" ? tr("sayPlace") : id === "draw" ? tr(r.g ? "sayDrawEq" : "sayDraw") : tr("sayPick"); },
  ready: function (r, id, w) { return id === "place" ? !!w.touched : id === "draw" ? !!w.joined : true; },
  judge: function (r, id, w) {
    if (id === "place") {
      var dc = Math.hypot(w.u[0], w.u[1]), rr = Math.abs(angDiff(w.rot, 0));
      if (dc > 0.1) return { k: "c" };
      if (rr > 90) return { k: "f" };
      if (rr > 4) return { k: "r", d: Math.round(rr) };
      return null;
    }
    var a = w.dot; if (Math.abs(a - r.t) <= 2) return null;
    return { k: Math.abs(a - (180 - r.t)) <= 3 ? "s" : "d", a: a };
  },
  reveal: function (r, id, w) {
    if (id === "place") { w.u = [0, 0]; w.rot = 0; w.touched = true; }
    if (id === "draw") { w.dot = r.t; w.joined = true; w.jt = 0; }
  },
  pick: function (r) { var p = dgPick(r); return { opts: p.opts, ans: p.ans }; },
  truth: function (r) { return r.t + "°"; },
  msg: function (r, id, kind, j) {
    if (id === "place") return kind === "right" ? tr("rPlace") : kind === "ans" ? tr("ansPlace") : j.k === "c" ? tr("missC") : j.k === "f" ? tr("missF") : tr("missR", { d: j.d });
    if (id === "draw") return kind === "right" ? tr("rDraw", { a: S.w.dot }) : kind === "ans" ? tr("ansDraw", { t: r.t }) : tr(j.k === "s" ? "missScale" : "missDraw", { a: j.a, t: r.t });
    var p = dgPick(r); return kind === "right" ? tr(p.ok, p.sl) : kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id) {
    if (id === "place") return [tr("hPl1"), tr("hPl2"), tr("hPl3")];
    if (id === "draw") return [tr("hDr1"), tr("hDr2"), tr("hDr3", { t: r.t })];
    var p = dgPick(r); return [tr("hPk1"), tr(p.h[0], p.sl), tr(p.h[1], p.sl)];
  },
  working: function () { return [tr("w1"), tr("w2"), tr("w3"), tr("w4")]; },
  snap: function (r, w, id) {
    return { targetAngle: r.t, baseRay: r.base === "R" ? "right" : "left", protractorCentreOnVertex: Math.hypot(w.u[0], w.u[1]) <= 0.1, protractorOffsetDeg: Math.round(Math.abs(angDiff(w.rot, 0))),
      markPlaced: w.dot != null, joined: !!w.joined, measure: w.joined ? w.dot : null, cardIndex: S.i };
  },
  solve: function (r, id, w) {
    if (id === "place") this.reveal(r, id, w);
    if (id === "draw") this.reveal(r, id, w);
  },
  wrong: function (r, id, w) {
    if (id === "place") { w.u = [0.5, 0.1]; w.rot = 18; w.touched = true; }
    if (id === "draw") { w.dot = 180 - r.t; w.joined = true; w.jt = 0; }
  },
  introArt: function (g, x, y, w, h) { var I = [x + w / 2 + 60, y + h - 60]; gline(g, I, [I[0] - 300, I[1]], "#2B2F3A", 8); gline(g, I, polar(I, 260, 220), C.purple, 8); pointDot(g, I, "I"); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), r = roundOf(), L = DG;
    if (id === "place") {
      if (kind === "down" && (name === "pmove" || name === "pturn")) { w.drag = name; w.touched = true; DG.off = [DG.pc[0] - x, DG.pc[1] - y]; }
      else if (kind === "move" && w.drag === "pmove") {
        var q = [clampN(x + DG.off[0], L.sx + L.R, L.sx + L.sw - L.R - 40), clampN(y + DG.off[1], L.I[1] - 90, L.I[1] + 10)];
        if (dist(q, L.I) < 0.08 * L.R) q = L.I.slice();
        w.u = [(q[0] - L.I[0]) / L.R, (q[1] - L.I[1]) / L.R];
      } else if (kind === "move" && w.drag === "pturn") { var a = angDiff(angOf(DG.pc, [x, y]) + 45, 0); w.rot = Math.abs(a) <= 4 ? 0 : a; }
      else if (kind === "up" || kind === "cancel") w.drag = null;
    } else if (id === "draw" && !w.joined) {
      if (kind === "down" && name === "dot") w.drag = "dot";
      else if (kind === "move" && w.drag === "dot") { var th = dgTheta(r, x, y); dgSetDot(th < -90 ? 180 : th < 0 ? 0 : th); }
      else if (kind === "up" || kind === "cancel") { var was = w.drag; w.drag = null; if (!was && kind === "up" && name === "" && !moved) dgTap(x, y); }
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), place = id === "place", dr = id === "draw", pd = pk ? dgPick(r) : null;
    var L = dgLay(bw, bh, !pk), I = L.I, R = L.R, B = dgB(r), s = dgS(r), Lb = Math.min(R + 120, L.sw / 2 - 70), N = polar(I, Lb, B), jf = w.joined ? (w.jt ? ease((now() - w.jt) / 560) : 1) : 0;
    DG.I = I; DG.R = R; DG.sx = L.sx; DG.sy = L.sy; DG.sw = L.sw; DG.sh = L.sh; DG.B = B; DG.s = s; DG.pc = dgPc(w); DG.rot = w.rot;
    paperSheet(g, L.sx, L.sy, L.sw, L.sh);
    /* the given angle of the equal-angle card, small, once it has been measured */
    if (r.g && !(pk && id === "pickM")) {
      var J = [L.sx + 190, L.sy + 150], gt = polar(J, 130, 180 + r.g);
      gline(g, J, [J[0] - 130, J[1]], "#2B2F3A", 6); gline(g, J, gt, C.purple, 6); pointDot(g, J, "", { r: 8 });
      el("path", { d: arcXY(J, 40, 180, 180 + r.g), fill: "none", stroke: C.purple, "stroke-width": 4 }, g);
      txt(g, tr("given", { a: r.g }), L.sx + 24, L.sy + 206, { size: "micro", fill: C.inkSoft, weight: REG, maxw: 240 });
    }
    /* the finished angle (joined) or the given arm to be measured */
    var armCol = S.closed ? C.good : C.purple;
    if (w.joined && w.dot != null) dgFigure(g, I, R, B, s, w.dot, jf, armCol, S.closed);
    if (pk && id === "pickM") { gline(g, I, polar(I, R + 60, dgArm(r, r.g)), C.purple, 8); }
    gline(g, I, N, "#2B2F3A", 8); pointDot(g, N, "N", { r: 9, dx: -10, dy: -24 });
    /* the protractor */
    var pcAbs = DG.pc;
    if (place) dgProt(g, pcAbs, w.rot, R, 0.9, !S.closed);
    else if (dr && (!w.joined || jf < 1)) dgProt(g, I, 0, R, w.joined ? 0.9 * (1 - jf) : 0.9);
    else if (pk && pd.prot) dgProt(g, I, 0, R, 0.9);
    /* the dot T */
    if (dr && w.dot != null) {
      var ta = dgArm(r, w.dot), T0 = polar(I, R, ta), u = [Math.cos(ta * D2R), Math.sin(ta * D2R)];
      pointDot(g, T0, "T", { r: 13, fill: C.coral, dx: u[0] * 36 - 10, dy: u[1] * 36 + 10 });
    } else if (w.joined && w.dot != null && pk) { var tb = dgArm(r, w.dot), T1 = polar(I, R, tb), ub = [Math.cos(tb * D2R), Math.sin(tb * D2R)]; pointDot(g, T1, "T", { r: 13, fill: S.closed ? C.good : C.coral, dx: ub[0] * 36 - 10, dy: ub[1] * 36 + 10 }); }
    pointDot(g, I, "I", { dx: -10, dy: 42 });
    /* the reading of the finished angle */
    if (w.joined && w.dot != null && jf >= 1) dgChip(g, L, tr("angleIs", { a: w.dot }), S.closed ? C.good : C.accent);
    /* handles last, so nothing drawn later sits on top of them */
    if (place && !S.closed) {
      var hm = grp(g, { "data-drag": "pmove" }); el("circle", { cx: pcAbs[0], cy: pcAbs[1], r: 46, fill: "transparent" }, hm);
      el("circle", { cx: pcAbs[0], cy: pcAbs[1], r: 26, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, hm);
      var kp = polar(pcAbs, R + 34, w.rot - 45), ht = grp(g, { "data-drag": "pturn" });
      el("circle", { cx: kp[0], cy: kp[1], r: 46, fill: "transparent" }, ht); el("circle", { cx: kp[0], cy: kp[1], r: 24, fill: C.purple, stroke: "#fff", "stroke-width": 3 }, ht); turnIcon(ht, kp[0], kp[1], "#fff", true, 0.75);
    }
    if (dr && !w.joined && !S.closed && w.dot != null) { var dh = polar(I, R, dgArm(r, w.dot)), hd = grp(g, { "data-drag": "dot" }); el("circle", { cx: dh[0], cy: dh[1], r: 46, fill: "transparent" }, hd); }
    /* the control panel */
    var px = bw - 40 - 330;
    if (place) {
      var off = S.closed;
      mkIconBtn(g, "turnL", "Turn left", px, 52, 160, 104, function (gg, x0, y0, col) { turnIcon(gg, x0, y0, col, false, 0.95); }, "", function () { dgTurn(-5); }, { kind: "ghost", size: "prompt", disabled: off });
      mkIconBtn(g, "turnR", "Turn right", px + 170, 52, 160, 104, function (gg, x0, y0, col) { turnIcon(gg, x0, y0, col, true, 0.95); }, "", function () { dgTurn(5); }, { kind: "ghost", size: "prompt", disabled: off });
      bbtn(g, "preset", "Reset", px, 168, 330, 104, tr("reset"), function () { w.u = [r.u0[0], r.u0[1]]; w.rot = r.rot0; w.touched = false; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: off });
    }
    if (dr) {
      var canJoin = w.dot != null && !w.joined && !S.closed, canNudge = canJoin;
      bbtn(g, "join", "Join", px, 52, 330, 104, tr("join"), dgJoin, { kind: "primary", size: "prompt", disabled: !canJoin });
      bbtn(g, "nudge-", "Move dot down one degree", px, 168, 160, 104, "−1°", function () { dgSetDot(w.dot - 1); sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: !canNudge || w.dot <= 0 });
      bbtn(g, "nudge+", "Move dot up one degree", px + 170, 168, 160, 104, "+1°", function () { dgSetDot(w.dot + 1); sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: !canNudge || w.dot >= 180 });
      bbtn(g, "undo", "Undo", px, 284, 330, 104, tr("undo"), dgUndo, { kind: "ghost", size: "prompt", disabled: S.closed || w.dot == null });
    }
  },
  geo: function () {
    var w = S.w, r = roundOf();
    return { I: DG.I, R: DG.R, B: dgB(r), s: dgS(r), t: r.t, pc: DG.pc, rot: w.rot, knob: polar(DG.pc, DG.R + 34, w.rot - 45), dot: w.dot, target: polar(DG.I, DG.R, dgArm(r, r.t)), step: stepId() };
  },
  pillKeys: { sayPlace: 0, sayDraw: 0, sayDrawEq: 0, sayPick: 0, mDot: 0, mJoin: { a: 120 }, mBelow: 0, rPlace: 0, rDraw: { a: 120 }, missC: 0, missR: { d: 25 }, missF: 0, missDraw: { a: 118, t: 120 }, missScale: { a: 60, t: 120 }, missPick: 0,
    ansPlace: 0, ansDraw: { t: 120 }, ansPick: 0, hPl1: 0, hPl2: 0, hPl3: 0, hDr1: 0, hDr2: 0, hDr3: { t: 120 }, hPk1: 0,
    rBase: 0, hBase2: 0, hBase3: 0, rBetween: { lo: 70, d: 5, t: 75 }, hBetween2: 0, hBetween3: { t: 75, lo: 70, hi: 80 }, rAfter: { t: 120 }, hAfter2: { t: 120 }, hAfter3: { t: 120 },
    rWhich0: 0, hWhich02: 0, hWhich03: 0, rGiven: { t: 40 }, hGiven2: 0, hGiven3: 0, rCheck: 0, hCheck2: 0, hCheck3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "draw_the_angle" });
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
