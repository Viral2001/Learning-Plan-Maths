// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch2_viral_newtools/class6_ch2_sort_the_angle.html ("Sort the Angle", M4.S31.T31.C168.2D1; the HTML's own id was class6_ch2_sort_the_angle).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S31.T31.C168.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Sort the Angle board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Sort the Angle"></svg>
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
/* Sort the Angle · M4.S31.T31.C168.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 2 Lines and Angles.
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
var TOOL_ID = "M4.S31.T31.C168.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Sort the Angle
// KEY: sort_the_angle
// PICS: hero_sort

/* NCERT Ganita Prakash Grade 6 ch 2, "Types of Angles by Their Measure": a type comes from comparing the measure with 90, 180 and 360.
   Learning object: ONE ANGLE you turn yourself, with a live measure, and five BINS you sort it into.
   Round = predict the type (pick) -> turn the arm to the target (drag / -1 +1) -> drop the angle card into its bin.
   The last card hides the measure: type a guess, see how far out it was, then name the type by sorting it. */
Object.assign(STR, {
  title: ["Sort the Angle", "कोण को छाँटो", "ખૂણાને છૂટો પાડો"],
  blurb: ["Turn the arm. Read the measure. Drop the angle in its bin.", "भुजा घुमाओ। माप पढ़ो। कोण को उसके खाने में डालो।", "ભુજા ફેરવો. માપ વાંચો. ખૂણાને તેના ખાનામાં મૂકો."],
  finishTitle: ["Angles sorted by their measure", "कोण अपने माप से छँटे", "ખૂણા માપ પ્રમાણે ગોઠવાયા"],
  bAcute: ["Acute", "न्यून कोण", "લઘુકોણ"], bRight: ["Right", "समकोण", "કાટખૂણો"], bObtuse: ["Obtuse", "अधिक कोण", "ગુરુકોણ"],
  bStraight: ["Straight", "सरल कोण", "સરળકોણ"], bReflex: ["Reflex", "प्रतिवर्ती कोण", "પ્રતિબિંબ ખૂણો"],
  mLabel: ["Measure", "माप", "માપ"], guessW: ["Guess", "अनुमान", "અંદાજ"], targetW: ["Target", "लक्ष्य", "લક્ષ્ય"],
  tPick: ["Predict the type of an angle of {m}°.", "{m}° के कोण का प्रकार अनुमान से बताओ।", "{m}° ના ખૂણાનો પ્રકાર અનુમાનથી કહો."],
  tTurn: ["Turn the arm until the measure reads {m}°.", "भुजा को तब तक घुमाओ जब तक माप {m}° न हो।", "માપ {m}° થાય ત્યાં સુધી ભુજા ફેરવો."],
  tEst: ["Estimate this angle in degrees.", "इस कोण का अंशों में अनुमान लगाओ।", "આ ખૂણાનો અંશમાં અંદાજ લગાવો."],
  tSort: ["Drop the {m}° angle into its bin.", "{m}° के कोण को उसके खाने में डालो।", "{m}° ના ખૂણાને તેના ખાનામાં મૂકો."],
  sPick: ["Pick the type you expect.", "जो प्रकार लगे, उसे चुनो।", "જે પ્રકાર લાગે તે પસંદ કરો."],
  sTurn: ["Drag the arm round the vertex.", "भुजा को शीर्ष के चारों ओर खींचो।", "ભુજાને શિરોબિંદુ ફરતે ખેંચો."],
  sEst: ["Type your guess, then press Check.", "अनुमान लिखो, फिर जाँचें दबाओ।", "અંદાજ લખો, પછી તપાસો દબાવો."],
  sSort: ["Drag the angle card into a bin.", "कोण कार्ड को किसी खाने में खींचो।", "ખૂણાનું કાર્ડ ખાનામાં ખેંચો."],
  rPick: ["Good prediction! Now make the angle.", "अच्छा अनुमान! अब कोण बनाओ।", "સરસ અનુમાન! હવે ખૂણો બનાવો."],
  missPick: ["Not that type. Look at 90° and 180°.", "यह प्रकार नहीं। 90° और 180° देखो।", "આ પ્રકાર નથી. 90° અને 180° જુઓ."],
  ansPick: ["It is {t}. Now make the angle.", "यह {t} है। अब कोण बनाओ।", "આ {t} છે. હવે ખૂણો બનાવો."],
  rTurn: ["Exactly {m}°! The angle is made.", "ठीक {m}°! कोण बन गया।", "બરાબર {m}°! ખૂણો બન્યો."],
  missTurn: ["It reads {a}°. Turn to {m}°.", "माप {a}° है। {m}° तक घुमाओ।", "માપ {a}° છે. {m}° સુધી ફેરવો."],
  missSmall: ["That is the small side: 360 − {s} = {m}.", "यह छोटी ओर है: 360 − {s} = {m}।", "આ નાની બાજુ છે: 360 − {s} = {m}."],
  ansTurn: ["Here is the {m}° angle.", "यह रहा {m}° का कोण।", "આ રહ્યો {m}° નો ખૂણો."],
  rEst: ["Out by {d}°. The angle is {m}°.", "{d}° का अंतर। कोण {m}° है।", "{d}° નો તફાવત. ખૂણો {m}° છે."],
  rEst0: ["Spot on! The angle is {m}°.", "बिल्कुल सही! कोण {m}° है।", "બરાબર! ખૂણો {m}° છે."],
  rSort: ["Right! {m}° is {t}.", "सही! {m}° {t} है।", "સાચું! {m}° {t} છે."],
  missSort: ["Compare {m}° with 90° and 180°.", "{m}° की तुलना 90° और 180° से करो।", "{m}° ને 90° અને 180° સાથે સરખાવો."],
  missSort90: ["90° is right. Obtuse needs over 90°.", "90° समकोण है। अधिक कोण 90° से बड़ा है।", "90° કાટખૂણો છે. ગુરુકોણ 90° થી મોટો."],
  ansSort: ["{m}° belongs in {t}.", "{m}° {t} में आता है।", "{m}° {t} માં આવે છે."],
  hP1: ["Is the angle smaller than a right angle?", "क्या कोण समकोण से छोटा है?", "શું ખૂણો કાટખૂણાથી નાનો છે?"],
  hP2a: ["Under 90° is acute.", "90° से कम हो तो न्यून कोण।", "90° થી ઓછો હોય તો લઘુકોણ."],
  hP2r: ["Exactly 90° is a right angle.", "ठीक 90° हो तो समकोण।", "બરાબર 90° હોય તો કાટખૂણો."],
  hP2b: ["Between 90° and 180° is obtuse.", "90° और 180° के बीच अधिक कोण।", "90° અને 180° વચ્ચે ગુરુકોણ."],
  hP2s: ["Exactly 180° is a straight angle.", "ठीक 180° हो तो सरल कोण।", "બરાબર 180° હોય તો સરળકોણ."],
  hP2c: ["Over 180° is a reflex angle.", "180° से अधिक हो तो प्रतिवर्ती कोण।", "180° થી વધુ હોય તો પ્રતિબિંબ ખૂણો."],
  hP3: ["Compare {m}° with 90° and 180° in turn.", "{m}° की तुलना 90° और 180° से करो।", "{m}° ને 90° અને 180° સાથે સરખાવો."],
  hT1: ["The live measure shows how far you turned.", "माप दिखाता है कि कितना घुमाया।", "માપ બતાવે છે કે કેટલું ફેરવ્યું."],
  hT2: ["Press −1° or +1° to land exactly.", "ठीक पहुँचने को −1° या +1° दबाओ।", "બરાબર પહોંચવા −1° કે +1° દબાવો."],
  hT3a: ["Stop when the measure reads {m}°.", "माप {m}° होने पर रुको।", "માપ {m}° થાય ત્યારે અટકો."],
  hT3b: ["Past 180° the arm goes round the outside.", "180° के बाद भुजा बाहर से घूमती है।", "180° પછી ભુજા બહારથી ફરે છે."],
  hT3c: ["Look for the small square mark.", "छोटा वर्ग चिह्न देखो।", "નાની ચોરસ નિશાની જુઓ."],
  hT3d: ["Stop when the two arms make a line.", "जब दोनों भुजाएँ रेखा बनें, रुको।", "બંને ભુજા રેખા બને ત્યારે અટકો."],
  hE2: ["Use the faint marks at 45°, 90°, 180°.", "हल्के निशान 45°, 90°, 180° देखो।", "આછાં નિશાન 45°, 90°, 180° જુઓ."],
  hE3: ["Which two marks is the arm between?", "भुजा किन दो निशानों के बीच है?", "ભુજા કયાં બે નિશાનની વચ્ચે છે?"],
  nTol: ["Within 2° of {m}° counts.", "{m}° के 2° के भीतर मान्य है।", "{m}° ના 2° ની અંદર માન્ય."],
  nRule: ["Small angle {s}°. Reflex = 360 − {s} = {m}°", "छोटा कोण {s}°। प्रतिवर्ती = 360 − {s} = {m}°", "નાનો ખૂણો {s}°. પ્રતિબિંબ = 360 − {s} = {m}°"],
  nSquare: ["The small square marks a right angle.", "छोटा वर्ग समकोण दिखाता है।", "નાનો ચોરસ કાટખૂણો બતાવે છે."],
  nLine: ["The two arms make one straight line.", "दोनों भुजाएँ एक सीधी रेखा बनाती हैं।", "બંને ભુજા એક સીધી રેખા બનાવે છે."],
  nR90: ["The square mark: 90° is a right angle. Obtuse needs over 90°.", "वर्ग चिह्न: 90° समकोण है। अधिक कोण 90° से बड़ा है।", "ચોરસ નિશાની: 90° કાટખૂણો છે. ગુરુકોણ 90° થી મોટો."],
  nOut: ["You guessed {e}°. Out by {d}°.", "तुम्हारा अनुमान {e}° था। अंतर {d}°।", "તમારો અંદાજ {e}° હતો. તફાવત {d}°."],
  nDrop: ["Drag the card into a bin, or tap a bin.", "कार्ड खाने में खींचो, या खाने को दबाओ।", "કાર્ડ ખાનામાં ખેંચો, અથવા ખાનાને ટેપ કરો."],
  nDone: ["{m}° is {t}.", "{m}° {t} है।", "{m}° {t} છે."],
  w1: ["Under 90°: acute. Exactly 90°: right.", "90° से कम: न्यून कोण। ठीक 90°: समकोण।", "90° થી ઓછો: લઘુકોણ. બરાબર 90°: કાટખૂણો."],
  w2: ["Between 90° and 180°: obtuse.", "90° और 180° के बीच: अधिक कोण।", "90° અને 180° વચ્ચે: ગુરુકોણ."],
  w3: ["Exactly 180°: straight.", "ठीक 180°: सरल कोण।", "બરાબર 180°: સરળકોણ."],
  w4: ["Over 180°: reflex. Reflex = 360° − small angle.", "180° से अधिक: प्रतिवर्ती। प्रतिवर्ती = 360° − छोटा कोण।", "180° થી વધુ: પ્રતિબિંબ. પ્રતિબિંબ = 360° − નાનો ખૂણો."]
});

/* types: 0 acute, 1 right, 2 obtuse, 3 straight, 4 reflex.  opts = the three types offered when the child predicts. */
var RR = [
  { m: 35, steps: ["pickP", "turn", "sort"], opts: [1, 0, 2] },
  { m: 90, steps: ["pickP", "turn", "sort"], opts: [0, 2, 1] },
  { m: 120, steps: ["pickP", "turn", "sort"], opts: [2, 1, 3] },
  { m: 180, steps: ["pickP", "turn", "sort"], opts: [4, 2, 3] },
  { m: 260, steps: ["pickP", "turn", "sort"], opts: [3, 4, 2] },
  { m: 65, hid: true, steps: ["est", "sort"] }
];
var SA_KEYS = ["bAcute", "bRight", "bObtuse", "bStraight", "bReflex"];
var SA = { V: [0, 0], L: 150, bins: [], tk: null, bw: 1472, bh: 518 };
function sa_type(m) { return m < 90 ? 0 : m === 90 ? 1 : m < 180 ? 2 : m === 180 ? 3 : 4; }
function sa_name(t) { return tr(SA_KEYS[t]); }
function sa_word(t) { var s = sa_name(t); return lang === "en" ? s.toLowerCase() : s; }
function sa_snap(v) { var t = Math.round(clampN(v, 0, 360)); if (Math.abs(t - 90) <= 2) return 90; if (Math.abs(t - 180) <= 2) return 180; if (t >= 358) return 360; if (t <= 1) return 0; return t; }
function sa_set(w, th) { w.th = th; w.raw = th; w.moved = true; }
function sa_nudge(d) { var w = S.w; sa_set(w, clampN(w.th + d, 0, 360)); sfx.tick(); }
function sa_bin(p) { var i, b; for (i = 0; i < SA.bins.length; i++) { b = SA.bins[i]; if (p[0] > b.x - 10 && p[0] < b.x + b.w + 10 && p[1] > b.y - 8 && p[1] < b.y + b.h + 8) return i; } return -1; }
function sa_put(i) { var w = S.w; if (stepId() !== "sort" || S.closed) return; w.bin = i; w.why = ""; w.bad = -1; sfx.pop(); }
function sa_key(k) {
  var w = S.w, s = w.est;
  if (k === "C") s = ""; else if (k === "<") s = s.slice(0, -1); else if (s.length < 3 && !(s === "" && k === "0") && +(s + k) <= 360) s = s + k;
  w.est = s; sfx.tick();
}
function sa_wedge(V, r, th) { var t = Math.min(th, 359.6), p0 = polar(V, r, 0), p1 = polar(V, r, -t); return "M" + V[0].toFixed(1) + " " + V[1].toFixed(1) + " L" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + r.toFixed(1) + " " + r.toFixed(1) + " 0 " + (t > 180 ? 1 : 0) + " 0 " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " Z"; }
function sa_mini(g, v, s, th, col, sw) {   /* a small drawn angle: base to the right, second arm turned anticlockwise by th */
  var t = Math.min(th, 359.6);
  if (t >= 1) { el("path", { d: sa_wedge(v, s, t), fill: col, "fill-opacity": 0.16 }, g); el("path", { d: arcXY(v, s * 0.5, 0, -t), fill: "none", stroke: col, "stroke-width": 4 }, g); }
  gline(g, v, polar(v, s, 0), "#2B2F3A", sw || 5); gline(g, v, polar(v, s, -t), col, sw || 5);
}
function sa_note(r, w, id) {   /* the one line of geometry under the bins */
  var show = !(r.hid && !w.shown);
  if (S.closed && id === "sort") return tr("nDone", { m: w.th, t: sa_word(sa_type(r.m)) });
  if (id === "sort" && w.why === "r90o") return tr("nR90");
  if ((id === "turn" || id === "sort") && show) {
    if (w.th > 180 && w.th < 360) return tr("nRule", { s: 360 - w.th, m: w.th });
    if (w.th === 90) return tr("nSquare");
    if (w.th === 180) return tr("nLine");
  }
  if (id === "turn") return tr("nTol", { m: r.m });
  if (id === "sort" && r.hid && w.shown) return tr("nOut", { e: w.est, d: w.out });
  if (id === "sort") return tr("nDrop");
  return "";
}
function sa_dial(g, V, L, th, hid, live) {
  var Rd = L + 16, dg = grp(g, { "pointer-events": "none" }), P0 = polar(V, L, 0), Q = polar(V, L, -th);
  el("circle", { cx: V[0], cy: V[1], r: Rd, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, dg);
  [45, 90, 180].forEach(function (a) {   /* the faint benchmarks */
    gline(dg, V, polar(V, Rd, -a), "#C9D0DC", 3, "4 10");
    var lp = a === 180 ? [V[0] - Rd - 10, V[1]] : polar(V, Rd + (a === 45 ? 34 : 24), -a);
    txt(dg, a + "°", lp[0], lp[1] + 11, { size: "micro", weight: REG, fill: C.inkSoft, anchor: a === 180 ? "end" : "middle" });
  });
  if (th === 180) gline(dg, polar(V, L + 8, 0), polar(V, L + 8, 180), C.good, 26).setAttribute("opacity", 0.38);
  if (th >= 1) {
    el("path", { d: sa_wedge(V, L, th), fill: C.purple, "fill-opacity": 0.13 }, dg);
    if (th > 180 && th < 360) el("path", { d: arcXY(V, L * 0.4, 0, 360 - th - 0.4), fill: "none", stroke: C.coral, "stroke-width": 6, "stroke-dasharray": "3 11", "stroke-linecap": "round" }, dg);   /* the small side */
    el("path", { d: arcXY(V, L * 0.62, 0, -Math.min(th, 359.6)), fill: "none", stroke: C.purple, "stroke-width": 9, "stroke-linecap": "round" }, dg);
  }
  if (th === 90) rightAngleMark(dg, V, P0, Q, 46, C.good);
  gline(dg, V, P0, "#2B2F3A", 11); gline(dg, V, Q, C.purple, 11);
  pointDot(dg, V, "", { r: 12, fill: C.brand });
  el("circle", { cx: Q[0], cy: Q[1], r: 22, fill: C.purple, stroke: "#fff", "stroke-width": 4 }, dg);
  if (live) el("circle", { cx: Q[0], cy: Q[1], r: 36, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, dg);
  return Q;
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { th: r.hid ? r.m : 0, raw: r.hid ? r.m : 0, moved: false, drag: 0, bin: null, bad: -1, over: -1, dpos: null, est: "", shown: false, out: 0, why: "" }; },
  task: function (r, id) { return id === "pickP" ? tr("tPick", { m: r.m }) : id === "turn" ? tr("tTurn", { m: r.m }) : id === "est" ? tr("tEst") : tr("tSort", { m: r.m }); },
  say: function (r, id) { return id === "pickP" ? tr("sPick") : id === "turn" ? tr("sTurn") : id === "est" ? tr("sEst") : tr("sSort"); },
  ready: function (r, id, w) { return id === "turn" ? w.moved : id === "est" ? w.est !== "" && +w.est >= 1 : w.bin != null; },
  judge: function (r, id, w) {
    if (id === "est") { w.shown = true; w.out = Math.abs(+w.est - r.m); return null; }
    if (id === "turn") {
      if (Math.abs(w.th - r.m) <= 2) return null;
      if (r.m > 180 && Math.abs(w.th - (360 - r.m)) <= 2) return { kind: "small", s: w.th };
      return { kind: "off", a: w.th };
    }
    if (w.bin === sa_type(r.m)) return null;
    w.bad = w.bin; w.bin = null; w.why = r.m === 90 && w.bad === 2 ? "r90o" : "";
    return { kind: w.why ? "r90" : "gen" };
  },
  reveal: function (r, id, w) {
    if (id === "turn") sa_set(w, r.m);
    if (id === "est") { w.shown = true; w.out = Math.abs((+w.est || 0) - r.m); }
    if (id === "sort") { w.bin = sa_type(r.m); w.bad = -1; w.why = ""; }
  },
  pick: function (r) { return { opts: r.opts.map(sa_name), ans: sa_name(sa_type(r.m)) }; },
  truth: function (r) { return sa_name(sa_type(r.m)); },
  msg: function (r, id, kind, j) {
    var m = r.m, t = sa_word(sa_type(m));
    if (id === "pickP") return kind === "right" ? tr("rPick") : kind === "ans" ? tr("ansPick", { t: t }) : tr("missPick");
    if (id === "turn") {
      if (kind === "right") return tr("rTurn", { m: m });
      if (kind === "ans") return tr("ansTurn", { m: m });
      return j && j.kind === "small" ? tr("missSmall", { s: j.s, m: m }) : tr("missTurn", { a: j ? j.a : 0, m: m });
    }
    if (id === "est") return S.w.out ? tr("rEst", { d: S.w.out, m: m }) : tr("rEst0", { m: m });
    if (kind === "right") return tr("rSort", { m: m, t: t });
    if (kind === "ans") return tr("ansSort", { m: m, t: t });
    return j && j.kind === "r90" ? tr("missSort90") : tr("missSort", { m: m });
  },
  hints: function (r, id) {
    var m = r.m, strat = tr(m < 90 ? "hP2a" : m === 90 ? "hP2r" : m < 180 ? "hP2b" : m === 180 ? "hP2s" : "hP2c");
    if (id === "est") return [tr("hP1"), tr("hE2"), tr("hE3")];
    if (id === "turn") return [tr("hT1"), tr("hT2"), tr(m > 180 ? "hT3b" : m === 90 ? "hT3c" : m === 180 ? "hT3d" : "hT3a", { m: m })];
    return [tr("hP1"), strat, tr("hP3", { m: m })];
  },
  working: function () { return [tr("w1"), tr("w2"), tr("w3"), tr("w4")]; },
  snap: function (r, w, id) {
    return { measure: r.hid && !w.shown ? null : w.th, estimate: w.est === "" ? null : +w.est, answer: w.bin == null ? null : sa_name(w.bin),
      type: S.closed && id === "sort" ? sa_name(sa_type(r.m)) : null, cardIndex: S.i };
  },
  solve: function (r, id, w) {
    if (id === "turn") sa_set(w, r.m);
    if (id === "est") w.est = String(r.m + 5);
    if (id === "sort") { w.bin = sa_type(r.m); w.why = ""; w.bad = -1; }
  },
  wrong: function (r, id, w) {
    if (id === "turn") sa_set(w, r.m > 180 ? 360 - r.m : (r.m + 60) % 360);
    if (id === "est") w.est = "300";
    if (id === "sort") w.bin = (sa_type(r.m) + 1) % 5;
  },
  introArt: function (g, x, y, w, h) { var v = [x + w / 2 - 60, y + h / 2 + 50]; sa_mini(g, v, 170, 130, C.purple, 10); pointDot(g, v, "", { r: 12 }); },
  pointer: function (kind, x, y, name) {
    var w = S.w, id = stepId(), p = [x, y];
    if (id === "turn") {
      if (kind === "down" && name === "arm") w.drag = 1;
      else if (kind === "move" && w.drag) {
        var dl = angDiff(nrm360(-angOf(SA.V, p)), w.raw);
        if (Math.abs(dl) < 100) { w.raw = clampN(w.raw + dl, 0, 360); w.th = sa_snap(w.raw); w.moved = true; }
      } else if (kind === "up" || kind === "cancel") w.drag = 0;
    } else if (id === "sort") {
      if (kind === "down" && name === "card" && w.bin == null) { w.dpos = p; w.over = sa_bin(p); }
      else if (kind === "move" && w.dpos) { w.dpos = p; w.over = sa_bin(p); }
      else if ((kind === "up" || kind === "cancel") && w.dpos) { var b = kind === "up" ? sa_bin(p) : -1; w.dpos = null; w.over = -1; if (b >= 0) sa_put(b); }
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = id === "pickP", oy = Math.max(0, (bh - 518) / 2), i;
    var L = clampN(Math.min(178, (bh - 150) / 2), 110, 178), V = [L + 150, bh / 2 + 18], hid = !!r.hid && !w.shown;
    var mx = 540, mw = 260, bx = 818, bwid = Math.floor((bw - 40 - bx - 12) / 2), by = 44 + oy, bhh = 104, gap = 10;
    SA.V = V; SA.L = L; SA.bw = bw; SA.bh = bh; SA.bins = []; SA.tk = null;
    var Q = sa_dial(g, V, L, w.th, hid, id === "turn" && !S.closed);
    /* ---- the measure readout ---- */
    var cy0 = 48 + oy, closedSort = S.closed && id === "sort";
    if (!pk) {
      el("rect", { x: mx, y: cy0, width: mw, height: 150, rx: 24, fill: "#fff", stroke: closedSort ? C.good : C.hair, "stroke-width": 3 }, g);
      txt(g, closedSort ? sa_name(sa_type(r.m)) : tr("mLabel"), mx + mw / 2, cy0 + 36, { size: "micro", weight: REG, anchor: "middle", fill: closedSort ? C.goodDark : C.inkSoft, maxw: mw - 20, sizes: ["micro"] });
      txt(g, hid ? "?" : fmt(w.th, 0) + "°", mx + mw / 2, cy0 + 126, { size: "display", anchor: "middle", fill: closedSort ? C.goodDark : C.purple, maxw: mw - 24, sizes: ["display", "xl", "prompt"] });
    } else {   /* predict: the target, big */
      var tw2 = bw - 40 - mx;
      var ty0 = V[1] - 125;
      el("rect", { x: mx, y: ty0, width: tw2, height: 250, rx: 28, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
      txt(g, tr("targetW"), mx + tw2 / 2, ty0 + 54, { size: "label", weight: REG, anchor: "middle", fill: C.inkSoft });
      txt(g, r.m + "°", mx + tw2 / 2, ty0 + 176, { size: "hero", anchor: "middle", fill: C.purple, maxw: tw2 - 40, sizes: ["hero", "display"] });
    }
    /* ---- step panels ---- */
    if (id === "turn") {
      var off = !!S.closed;
      bbtn(g, "nm", "less", mx, cy0 + 164, 124, 104, "−1°", function () { sa_nudge(-1); }, { kind: "ghost", size: "prompt", disabled: off || S.w.th <= 0 });
      bbtn(g, "np", "more", mx + 136, cy0 + 164, 124, 104, "+1°", function () { sa_nudge(1); }, { kind: "ghost", size: "prompt", disabled: off || S.w.th >= 360 });
      bbtn(g, "rs", "Reset", mx, cy0 + 280, mw, 104, tr("reset"), function () { sa_set(w, 0); w.moved = false; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: off || !w.moved });
    }
    if (id === "est") {
      txt(g, tr("guessW"), mx + 8, cy0 + 196, { size: "micro", weight: REG, fill: C.inkSoft });
      el("rect", { x: mx, y: cy0 + 210, width: mw, height: 104, rx: 24, fill: "#fff", stroke: C.purple, "stroke-width": 5 }, g);
      txt(g, w.est === "" ? "–" : w.est + "°", mx + mw / 2, cy0 + 210 + 72, { size: "xl", anchor: "middle", fill: w.est === "" ? C.inkSoft : C.ink });
      var kw = Math.floor((bw - 40 - bx - 24) / 3), rows = [["7", "8", "9"], ["4", "5", "6"], ["1", "2", "3"], ["<", "0", "C"]];
      rows.forEach(function (row, ri) { row.forEach(function (k, ci) {
        bbtn(g, "key:" + k, k === "<" ? "delete" : k === "C" ? "clear" : k, bx + ci * (kw + 12), by + ri * (bhh + gap), kw, bhh, k === "<" ? "←" : k, function () { sa_key(k); }, { kind: k === "<" || k === "C" ? "warm" : "ghost", size: "xl", disabled: !!S.closed });
      }); });
    }
    if (id === "turn" || id === "sort") {
      /* ---- the five bins ---- */
      var ty = sa_type(r.m), active = id === "sort" && !S.closed;
      for (i = 0; i < 5; i++) {
        var bxx = bx + (i % 2) * (bwid + 12), byy = by + Math.floor(i / 2) * (bhh + gap), isAns = S.closed && i === ty, placed = w.bin === i, over = w.over === i;
        SA.bins.push({ x: bxx, y: byy, w: bwid, h: bhh });
        (function (k) {
          var b = bbtn(g, "bin:" + k, sa_name(k), bxx, byy, bwid, bhh, null, function () { sa_put(k); }, { kind: isAns ? "good" : "ghost", selected: (placed || over) && !isAns, disabled: !active, dim: false });
          if (!active && !S.closed) b.setAttribute("opacity", 0.6);
          var vx = bxx + 54, vy = byy + bhh / 2, nm = sa_name(k), mw2 = bwid - 100 - 14, size = "label", ls = wrapLines(nm, mw2, T.label);
          if (ls.length > 2) { size = "micro"; ls = wrapLines(nm, mw2, T.micro); }
          if (placed || (isAns && S.closed)) sa_mini(b, [vx - 8, vy + 6], 30, r.m, isAns ? C.good : C.purple, 4); else sa_mini(b, [vx - 8, vy + 6], 30, [40, 90, 130, 180, 270][k], "#8FA0B8", 4);
          var lh = T[size] * 1.2, y0 = vy - (ls.length - 1) * lh / 2 + T[size] * 0.35;
          ls.forEach(function (ln, j) { txt(b, ln, bxx + 100, y0 + j * lh, { size: size, fill: isAns ? C.goodDark : C.ink }); });
          if (w.bad === k) el("rect", { x: bxx, y: byy, width: bwid, height: bhh, rx: 26, fill: "none", stroke: C.coral, "stroke-width": 6, "pointer-events": "none" }, b);
        })(i);
      }
      var nt = sa_note(r, w, id), ny = by + 3 * bhh + 2 * gap + 12, nh = Math.min(100, bh - 34 - ny);
      if (nt && nh >= 70) {
        el("rect", { x: bx, y: ny, width: 2 * bwid + 12, height: nh, rx: 22, fill: "#fff", stroke: S.closed ? C.good : C.hair, "stroke-width": 3 }, g);
        var nl = wrapLines(nt, 2 * bwid + 12 - 36, T.micro, REG), lh2 = 38, nyc = ny + nh / 2 - (Math.min(nl.length, 2) - 1) * lh2 / 2 + 11;
        nl.slice(0, 2).forEach(function (ln, j) { txt(g, ln, bx + 18, nyc + j * lh2, { size: "micro", weight: REG, fill: C.ink }); });
      }
    }
    /* ---- the angle card you drop (sort step) ---- */
    if (id === "sort" && !S.closed) {
      var cx = mx, cyy = cy0 + 166, cwd = mw, chh = 170, home = { x: cx, y: cyy, w: cwd, h: chh }; SA.tk = home;
      if (w.bin != null) {
        el("rect", { x: cx, y: cyy, width: cwd, height: chh, rx: 24, fill: "none", stroke: C.hair, "stroke-width": 4, "stroke-dasharray": "6 12" }, g);
      } else {
        var px = w.dpos ? w.dpos[0] - cwd / 2 : cx, py = w.dpos ? w.dpos[1] - chh / 2 : cyy;
        if (w.dpos) el("rect", { x: cx, y: cyy, width: cwd, height: chh, rx: 24, fill: "none", stroke: C.hair, "stroke-width": 4, "stroke-dasharray": "6 12" }, g);
        var tg = grp(g, { "data-drag": "card" });
        el("rect", { x: px + 4, y: py + 8, width: cwd, height: chh, rx: 24, fill: "#1D2330", "fill-opacity": 0.14 }, tg);
        el("rect", { x: px, y: py, width: cwd, height: chh, rx: 24, fill: "#fff", stroke: C.purple, "stroke-width": 5 }, tg);
        sa_mini(tg, [px + 66, py + chh / 2 + 10], 54, r.m, C.purple, 7);
        txt(tg, r.m + "°", px + cwd - 18, py + chh / 2 + 15, { size: "prompt", anchor: "end", fill: C.ink });
        el("rect", { x: px, y: py, width: cwd, height: chh, rx: 24, fill: "transparent" }, tg);
      }
    }
    /* ---- the drag handle on the dial goes LAST, so nothing drawn later can sit on top of it ---- */
    if (id === "turn" && !S.closed) { var hit = grp(g, { "data-drag": "arm" }); el("circle", { cx: V[0], cy: V[1], r: L + 16, fill: "transparent" }, hit); }
  },
  geo: function () { var w = S.w; return { V: SA.V, L: SA.L, th: w.th, tip: polar(SA.V, SA.L, -w.th), bins: SA.bins, tk: SA.tk, bw: SA.bw, bh: SA.bh }; },
  pillKeys: { sPick: 0, sTurn: 0, sEst: 0, sSort: 0, rPick: 0, missPick: 0, ansPick: { t: "प्रतिवर्ती कोण" }, rTurn: { m: 260 }, missTurn: { a: 100, m: 260 }, missSmall: { s: 100, m: 260 }, ansTurn: { m: 260 },
    rEst: { d: 15, m: 215 }, rEst0: { m: 215 }, rSort: { m: 260, t: "प्रतिवर्ती कोण" }, missSort: { m: 260 }, missSort90: 0, ansSort: { m: 260, t: "प्रतिवर्ती कोण" },
    hP1: 0, hP2a: 0, hP2r: 0, hP2b: 0, hP2s: 0, hP2c: 0, hP3: { m: 260 }, hT1: 0, hT2: 0, hT3a: { m: 260 }, hT3b: 0, hT3c: 0, hT3d: 0, hE2: 0, hE3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "sort_the_angle" });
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
