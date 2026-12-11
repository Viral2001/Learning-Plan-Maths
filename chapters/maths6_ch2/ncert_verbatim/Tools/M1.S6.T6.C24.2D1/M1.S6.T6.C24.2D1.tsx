// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch2_viral_newtools/class6_ch2_name_the_angle.html ("Name the Angle", M1.S6.T6.C24.2D1; the HTML's own id was class6_ch2_name_the_angle).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S6.T6.C24.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Name the Angle board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Name the Angle"></svg>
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
/* Name the Angle · M1.S6.T6.C24.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 2 Lines and Angles.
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
var TOOL_ID = "M1.S6.T6.C24.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Name the Angle
// KEY: name_the_angle
// PICS: hero_nameangle

/* NCERT Ganita Prakash Grade 6 ch 2, section 2.2 (angles): an angle is named with THREE letters and the vertex is the middle one.
   Learning object: reading a figure of rays and writing its angles' names on letter boxes. Tap two arms -> a coloured arc shows the angle;
   tap letters -> the name lights the angle it REALLY means (vertex at the end = a different angle; one letter = every angle there in turn). */
Object.assign(STR, {
  title: ["Name the Angle", "कोण का नाम बताओ", "ખૂણાનું નામ આપો"],
  blurb: ["Tap two arms. Write the angle's name. The vertex goes in the middle.", "दो भुजाओं पर दबाओ। कोण का नाम लिखो। शीर्ष बीच में आता है।", "બે ભુજા પર ટેપ કરો. ખૂણાનું નામ લખો. શિરોબિંદુ વચ્ચે આવે છે."],
  finishTitle: ["Angles named with three letters", "तीन अक्षरों से कोणों के नाम", "ત્રણ અક્ષરથી ખૂણાનાં નામ"],
  vertexW: ["vertex", "शीर्ष", "શિરોબિંદુ"], erase: ["Erase", "मिटाओ", "ભૂંસો"],
  foundN: ["Found {m} of {t}", "मिले: {t} में से {m}", "મળ્યા: {t} માંથી {m}"],
  armsN: ["Arms tapped: {m} of 2", "चुनी भुजाएँ: 2 में से {m}", "પસંદ ભુજા: 2 માંથી {m}"],
  tPickV: ["Predict: which letter goes in the middle of the name?", "अनुमान लगाओ: नाम के बीच में कौन-सा अक्षर आएगा?", "અનુમાન કરો: નામની વચ્ચે કયો અક્ષર આવશે?"],
  tArms: ["Tap arm {a}, then arm {b}.", "भुजा {a} पर दबाओ, फिर भुजा {b} पर।", "ભુજા {a} પર ટેપ કરો, પછી ભુજા {b} પર."],
  tName: ["Name the angle between arms {a} and {b}.", "भुजाओं {a} और {b} के बीच के कोण का नाम लिखो।", "ભુજા {a} અને {b} વચ્ચેના ખૂણાનું નામ લખો."],
  tBack: ["This angle is {n}. Write its name the other way round.", "इस कोण का नाम {n} है। इसे उलटे क्रम में लिखो।", "આ ખૂણાનું નામ {n} છે. તેને ઊલટા ક્રમમાં લખો."],
  tSame: ["Is {b} the same angle as {a}?", "क्या {b} और {a} एक ही कोण हैं?", "શું {b} અને {a} એક જ ખૂણો છે?"],
  tCount: ["Predict: how many angles do the 3 rays from {v} make?", "अनुमान लगाओ: {v} से निकली 3 किरणें कितने कोण बनाती हैं?", "અનુમાન કરો: {v} થી નીકળતાં 3 કિરણ કેટલા ખૂણા બનાવે?"],
  tList3: ["Name all {t} angles. Three letters each.", "सभी {t} कोणों के नाम लिखो। हर नाम में तीन अक्षर।", "બધા {t} ખૂણાનાં નામ લખો. દરેકમાં ત્રણ અક્ષર."],
  tList12: ["Name every angle. There are 3 at each point.", "हर कोण का नाम लिखो। हर बिंदु पर 3 कोण हैं।", "દરેક ખૂણાનું નામ લખો. દરેક બિંદુ પર 3 ખૂણા છે."],
  tArc: ["Which two arms does the arc join?", "चाप किन दो भुजाओं को जोड़ता है?", "ચાપ કઈ બે ભુજાને જોડે છે?"],
  tNameArc: ["Name the angle the arc shows.", "चाप जो कोण दिखाता है, उसका नाम लिखो।", "ચાપ જે ખૂણો બતાવે છે તેનું નામ લખો."],
  tOne: ["Write just one letter: the point where the arms meet.", "सिर्फ़ एक अक्षर लिखो: जहाँ भुजाएँ मिलती हैं।", "ફક્ત એક અક્ષર લખો: જ્યાં ભુજા મળે છે."],
  tWhy: ["Why is one letter not enough to name an angle?", "कोण का नाम एक अक्षर से क्यों नहीं बनता?", "ખૂણાનું નામ એક અક્ષરથી કેમ ન બને?"],
  tName3: ["Now name the marked angle with three letters.", "अब चिह्नित कोण का नाम तीन अक्षरों से लिखो।", "હવે ચિહ્નિત ખૂણાનું નામ ત્રણ અક્ષરથી લખો."],
  tAll: ["How many angles in all? Three at each of the 4 points.", "कुल कितने कोण हैं? 4 बिंदुओं में से हर एक पर तीन।", "કુલ કેટલા ખૂણા? 4 બિંદુમાંથી દરેક પર ત્રણ."],
  oYes: ["Yes, the same", "हाँ, वही", "હા, એ જ"], oNo: ["No, different", "नहीं, अलग", "ના, અલગ"],
  oAnd: ["{a} and {b}", "{a} और {b}", "{a} અને {b}"],
  oMany: ["Many angles at {v}", "{v} पर कई कोण", "{v} પર ઘણા ખૂણા"], oOnlyOne: ["Only one angle", "सिर्फ़ एक कोण", "ફક્ત એક ખૂણો"], oNoAt: ["No angle at {v}", "{v} पर कोई कोण नहीं", "{v} પર કોઈ ખૂણો નથી"],
  sPickV: ["Look at the arms. Pick a letter.", "भुजाओं को देखो। एक अक्षर चुनो।", "ભુજા જુઓ. એક અક્ષર પસંદ કરો."],
  sPick: ["Look at the figure. Pick an answer.", "आकृति देखो। उत्तर चुनो।", "આકૃતિ જુઓ. જવાબ પસંદ કરો."],
  sArms: ["Tap one arm, then the other arm.", "एक भुजा पर दबाओ, फिर दूसरी पर।", "એક ભુજા પર ટેપ કરો, પછી બીજી પર."],
  sName: ["Tap 3 letters. Vertex in the middle.", "3 अक्षर चुनो। शीर्ष बीच में।", "3 અક્ષર ચૂંટો. શિરોબિંદુ વચ્ચે."],
  sList: ["Tap 3 letters for each angle.", "हर कोण के लिए 3 अक्षर चुनो।", "દરેક ખૂણા માટે 3 અક્ષર ચૂંટો."],
  sOne: ["Tap just one letter this time.", "इस बार सिर्फ़ एक अक्षर चुनो।", "આ વખતે ફક્ત એક અક્ષર ચૂંટો."],
  mArms2: ["The arc shows the angle between the arms.", "चाप दोनों भुजाओं के बीच का कोण दिखाता है।", "ચાપ બે ભુજા વચ્ચેનો ખૂણો બતાવે છે."],
  mArm1: ["One arm chosen. Now tap the other.", "एक भुजा चुनी। अब दूसरी पर दबाओ।", "એક ભુજા પસંદ કરી. હવે બીજી પર ટેપ કરો."],
  mArmSame: ["That arm is chosen. Tap the other one.", "यह भुजा चुनी जा चुकी है। दूसरी चुनो।", "આ ભુજા પસંદ થઈ ગઈ. બીજી ચૂંટો."],
  mArmNone: ["Tap right on one of the arms.", "किसी एक भुजा पर ठीक से दबाओ।", "કોઈ એક ભુજા પર બરાબર ટેપ કરો."],
  mOk: ["{n}: the arc shows the angle you named.", "{n}: चाप आपके बताए कोण का है।", "{n}: ચાપ તમે કહેલા ખૂણાનો છે."],
  mEnd: ["{n} is the angle at {y}, a different one.", "{n} तो {y} पर बना कोण है, जो अलग है।", "{n} તો {y} પરનો ખૂણો છે, જે અલગ છે."],
  mOther: ["{n} is another angle. Check the arc.", "{n} दूसरा कोण है। चाप देखो।", "{n} બીજો ખૂણો છે. ચાપ જુઓ."],
  mSame: ["Use three different letters.", "तीन अलग-अलग अक्षर लो।", "ત્રણ અલગ અક્ષર લો."],
  mOrder: ["Same order again. Turn it round.", "वही क्रम है। इसे उलटो।", "એ જ ક્રમ છે. તેને ઊલટાવો."],
  mDup: ["{n} is already in your list.", "{n} सूची में पहले से है।", "{n} યાદીમાં પહેલેથી છે."],
  mFound: ["{n} found! {m} of {t}.", "{n} मिला! {t} में से {m}।", "{n} મળ્યો! {t} માંથી {m}."],
  mOneV: ["{k} angles meet at {v}. Which one?", "{v} पर {k} कोण मिलते हैं। कौन-सा?", "{v} પર {k} ખૂણા મળે છે. કયો?"],
  mNotV: ["The arms do not meet there.", "भुजाएँ वहाँ नहीं मिलतीं।", "ભુજા ત્યાં મળતી નથી."],
  xMany: ["Use only one letter this time.", "इस बार सिर्फ़ एक अक्षर लो।", "આ વખતે ફક્ત એક અક્ષર લો."],
  rPickV: ["Yes! Both arms start at {v}.", "सही! दोनों भुजाएँ {v} से शुरू होती हैं।", "સાચું! બંને ભુજા {v} થી શરૂ થાય છે."],
  rArms: ["Good! The arc shows the angle.", "बढ़िया! चाप कोण को दिखाता है।", "સરસ! ચાપ ખૂણો બતાવે છે."],
  rName: ["Yes! The vertex {v} is in the middle.", "सही! शीर्ष {v} बीच में है।", "સાચું! શિરોબિંદુ {v} વચ્ચે છે."],
  rBack: ["Yes! {n} is the same angle read backwards.", "सही! {n} वही कोण है, उलटा पढ़ा।", "સાચું! {n} એ જ ખૂણો છે, ઊલટો વાંચ્યો."],
  rSame: ["Yes! Backwards names the same angle.", "सही! उलटा पढ़ने पर भी वही कोण।", "સાચું! ઊલટું વાંચતાં પણ એ જ ખૂણો."],
  rCount: ["Yes! 3 rays make 3 angles.", "सही! 3 किरणें 3 कोण बनाती हैं।", "સાચું! 3 કિરણ 3 ખૂણા બનાવે છે."],
  rList: ["All {t} angles found!", "सभी {t} कोण मिल गए!", "બધા {t} ખૂણા મળ્યા!"],
  rArc: ["Yes! The arc joins {a} and {b}.", "सही! चाप {a} और {b} को जोड़ता है।", "સાચું! ચાપ {a} અને {b} ને જોડે છે."],
  rOne: ["Right! But {k} angles share {v}.", "सही! पर {v} पर {k} कोण हैं।", "સાચું! પણ {v} પર {k} ખૂણા છે."],
  rWhy: ["Yes! One letter can't say which one.", "सही! एक अक्षर नहीं बताता कौन-सा।", "સાચું! એક અક્ષર કહી ન શકે કયો."],
  rAll: ["Yes! 3 at each of 4 points is 12.", "सही! 4 बिंदुओं पर 3-3 कोण यानी 12।", "સાચું! 4 બિંદુ પર 3-3 એટલે 12."],
  xPickV: ["Look where both arms start.", "देखो दोनों भुजाएँ कहाँ से शुरू होती हैं।", "જુઓ બંને ભુજા ક્યાંથી શરૂ થાય છે."],
  xSame: ["Look at the arc. Is it the same one?", "चाप देखो। क्या यह वही है?", "ચાપ જુઓ. શું એ જ છે?"],
  xCount: ["Pair up the arms and count the pairs.", "भुजाओं की जोड़ियाँ बनाकर गिनो।", "ભુજાની જોડી બનાવીને ગણો."],
  xArc: ["Follow the arc to the arms it touches.", "चाप जिन भुजाओं को छूता है, उन्हें देखो।", "ચાપ જે ભુજાને અડે છે તે જુઓ."],
  xWhy: ["How many angles meet at {v}?", "{v} पर कितने कोण मिलते हैं?", "{v} પર કેટલા ખૂણા મળે છે?"],
  xAll: ["Count angles at one point, then all points.", "एक बिंदु के कोण गिनो, फिर सब बिंदुओं के।", "એક બિંદુના ખૂણા ગણો, પછી બધા બિંદુના."],
  aPickV: ["Both arms start at {v}: the vertex.", "दोनों भुजाएँ {v} से शुरू: यही शीर्ष है।", "બંને ભુજા {v} થી શરૂ: એ જ શિરોબિંદુ."],
  aArms: ["The arc shows the angle between them.", "चाप उनके बीच का कोण दिखाता है।", "ચાપ તેમની વચ્ચેનો ખૂણો બતાવે છે."],
  aName: ["It is {n}: vertex {v} in the middle.", "यह {n} है: शीर्ष {v} बीच में।", "આ {n} છે: શિરોબિંદુ {v} વચ્ચે."],
  aList: ["Here are all {t} angles.", "ये रहे सभी {t} कोण।", "આ રહ્યા બધા {t} ખૂણા."],
  aSame: ["{a} and {b} name one angle.", "{a} और {b} एक ही कोण के नाम हैं।", "{a} અને {b} એક જ ખૂણાનાં નામ છે."],
  aCount: ["3 pairs of arms make 3 angles.", "भुजाओं की 3 जोड़ियाँ यानी 3 कोण।", "ભુજાની 3 જોડી એટલે 3 ખૂણા."],
  aOne: ["The letter {v} fits {k} angles.", "अक्षर {v} {k} कोणों में है।", "અક્ષર {v} {k} ખૂણામાં છે."],
  aWhy: ["{k} angles share {v}. Use 3 letters.", "{v} पर {k} कोण हैं। 3 अक्षर लिखो।", "{v} પર {k} ખૂણા છે. 3 અક્ષર લખો."],
  aArc: ["The arc joins {a} and {b}.", "चाप {a} और {b} को जोड़ता है।", "ચાપ {a} અને {b} ને જોડે છે."],
  aAll: ["3 × 4 = 12 angles in all.", "कुल 3 × 4 = 12 कोण।", "કુલ 3 × 4 = 12 ખૂણા."],
  hN1: ["Which point do the two arms start from?", "दोनों भुजाएँ किस बिंदु से शुरू होती हैं?", "બંને ભુજા કયા બિંદુથી શરૂ થાય છે?"],
  hN2: ["The vertex goes in the middle of the name.", "शीर्ष नाम के बीच में आता है।", "શિરોબિંદુ નામની વચ્ચે આવે છે."],
  hN3: ["Write: arm point, vertex, other arm point.", "भुजा का बिंदु, शीर्ष, दूसरी भुजा का बिंदु।", "ભુજાનું બિંદુ, શિરોબિંદુ, બીજી ભુજાનું બિંદુ"],
  hA1: ["Find the point where the arms meet.", "वह बिंदु ढूँढो जहाँ भुजाएँ मिलती हैं।", "જ્યાં ભુજા મળે છે તે બિંદુ શોધો."],
  hA2: ["Tap one arm, then tap the other arm.", "एक भुजा पर दबाओ, फिर दूसरी पर।", "એક ભુજા પર ટેપ કરો, પછી બીજી પર."],
  hA3: ["Tap on the line itself, not the letter.", "रेखा पर ही दबाओ, अक्षर पर नहीं।", "રેખા પર જ ટેપ કરો, અક્ષર પર નહીં."],
  hL2: ["Every angle has its vertex in the middle.", "हर कोण का शीर्ष नाम के बीच में होता है।", "દરેક ખૂણાનું શિરોબિંદુ નામની વચ્ચે હોય."],
  hL3: ["Take two arms at one point and name them.", "एक बिंदु की दो भुजाएँ लेकर उनका नाम लिखो।", "એક બિંદુની બે ભુજા લઈને નામ લખો."],
  hO2: ["Tap that letter once and watch the board.", "वही अक्षर एक बार चुनो और बोर्ड देखो।", "એ જ અક્ષર એક વાર ચૂંટો અને બોર્ડ જુઓ."],
  hO3: ["Use one tile only. Leave the other boxes.", "सिर्फ़ एक अक्षर चुनो। बाकी खाने खाली रखो।", "ફક્ત એક અક્ષર ચૂંટો. બાકીનાં ખાનાં છોડો."],
  hV2: ["Both arms touch the same dot.", "दोनों भुजाएँ एक ही बिंदु को छूती हैं।", "બંને ભુજા એક જ બિંદુને અડે છે."],
  hV3: ["The letter of that dot is the vertex.", "उस बिंदु का अक्षर ही शीर्ष है।", "એ બિંદુનો અક્ષર જ શિરોબિંદુ છે."],
  hS1: ["Read the name forwards, then backwards.", "नाम सीधा पढ़ो, फिर उलटा।", "નામ સીધું વાંચો, પછી ઊલટું."],
  hS2: ["Does the arc sit between different arms?", "क्या चाप दूसरी भुजाओं के बीच है?", "શું ચાપ બીજી ભુજા વચ્ચે છે?"],
  hS3: ["Both names have the vertex in the middle.", "दोनों नामों में शीर्ष बीच में है।", "બંને નામમાં શિરોબિંદુ વચ્ચે છે."],
  hC1: ["Each angle needs two arms.", "हर कोण के लिए दो भुजाएँ चाहिए।", "દરેક ખૂણા માટે બે ભુજા જોઈએ."],
  hC2: ["Try tapping two arms at a time.", "एक बार में दो भुजाओं पर दबाओ।", "એક વારમાં બે ભુજા પર ટેપ કરો."],
  hC3: ["Make pairs and count each pair once.", "जोड़ियाँ बनाओ और हर जोड़ी एक बार गिनो।", "જોડી બનાવો અને દરેક જોડી એક વાર ગણો."],
  hR1: ["Follow the arc to the arms it touches.", "चाप जिन भुजाओं को छूता है, उन्हें देखो।", "ચાપ જે ભુજાને અડે છે તે જુઓ."],
  hR2: ["Each arm ends in a lettered point.", "हर भुजा एक नामित बिंदु पर समाप्त होती है।", "દરેક ભુજા નામવાળા બિંદુએ પૂરી થાય છે."],
  hR3: ["Read the letters of those two arms.", "उन दो भुजाओं के अक्षर पढ़ो।", "એ બે ભુજાના અક્ષર વાંચો."],
  hW2: ["Watch the arcs: they all share one letter.", "चापों को देखो: सबमें एक ही अक्षर है।", "ચાપ જુઓ: બધામાં એક જ અક્ષર છે."],
  hW3: ["Can one shared letter tell them apart?", "क्या एक साझा अक्षर उन्हें अलग बता सकता है?", "શું એક સહિયારો અક્ષર તેમને અલગ કહી શકે?"],
  hT1: ["How many angles sit at one point?", "एक बिंदु पर कितने कोण हैं?", "એક બિંદુ પર કેટલા ખૂણા છે?"],
  hT2: ["Count the angles in your list at one point.", "अपनी सूची में एक बिंदु के कोण गिनो।", "યાદીમાં એક બિંદુના ખૂણા ગણો."],
  hT3: ["Angles at one point times the 4 points.", "एक बिंदु के कोण गुणा 4 बिंदु।", "એક બિંદુના ખૂણા ગુણ્યા 4 બિંદુ."],
  wV: ["The vertex is the point where the two arms start.", "शीर्ष वह बिंदु है जहाँ दोनों भुजाएँ शुरू होती हैं।", "શિરોબિંદુ એ બિંદુ છે જ્યાંથી બંને ભુજા શરૂ થાય છે."],
  wMid: ["In the name, the vertex is the middle letter.", "नाम में शीर्ष बीच का अक्षर होता है।", "નામમાં શિરોબિંદુ વચ્ચેનો અક્ષર હોય છે."],
  wBack: ["Reading a name backwards names the same angle.", "नाम को उलटा पढ़ने पर भी वही कोण रहता है।", "નામ ઊલટું વાંચતાં પણ એ જ ખૂણો રહે છે."],
  wCount: ["Three rays from one point make 3 angles; four points make 12.", "एक बिंदु से 3 किरणें 3 कोण बनाती हैं; चार बिंदु 12।", "એક બિંદુથી 3 કિરણ 3 ખૂણા બનાવે છે; ચાર બિંદુ 12."],
  wOne: ["One letter cannot name an angle when more angles share it.", "जब कई कोणों में एक ही अक्षर हो, तो वह अकेला नाम नहीं बन सकता।", "ઘણા ખૂણામાં એક જ અક્ષર હોય તો તે એકલો નામ ન બને."]
});

/* ---- the figures, drawn in a fixed 1000 x 560 design box and scaled uniformly (so an angle is the same angle on every frame) ---- */
var DW = 1000, DH = 560, PW = 610, CYC_MS = 700;
var FIGS = {
  a: { v: "O", rays: ["A", "B"], pts: { O: [150, 430], A: [850, 330], B: [430, 60] } },
  c: { v: "P", rays: ["A", "B", "C"], pts: { P: [130, 470], A: [900, 430], B: [700, 170], C: [300, 40] } },
  d: { v: "T", rays: ["P", "Q", "R"], pts: { T: [130, 270], P: [760, 70], Q: [900, 270], R: [700, 470] } },
  e: { v: "O", rays: ["A", "B", "C"], pts: { O: [500, 450], A: [120, 150], B: [520, 30], C: [880, 170] } },
  f: { v: null, segs: [["A", "B"], ["A", "C"], ["A", "D"], ["B", "C"], ["B", "D"], ["C", "D"]], pts: { A: [110, 110], B: [860, 70], C: [900, 480], D: [250, 520] } }
};
var RR = [
  { fig: "a", steps: ["pickV", "arms", "name"], target: ["A", "O", "B"], nameTask: "tName", opts: ["A", "O", "B"], ans: "O" },
  { fig: "a", steps: ["name", "pickSame"], target: ["A", "O", "B"], nameTask: "tBack", back: true, shown: true, showT: ["name", "pickSame"] },
  { fig: "c", steps: ["pickN", "list"], list: true, opts: ["2", "3", "4"], ans: "3" },
  { fig: "d", steps: ["pickArc", "name"], target: ["P", "T", "R"], nameTask: "tNameArc", showT: ["pickArc", "name"] },
  { fig: "e", steps: ["one", "pickWhy", "name"], target: ["B", "O", "C"], nameTask: "tName3", showT: ["name"], k: 3 },
  { fig: "f", steps: ["list", "pickAll"], list: true, opts: ["6", "12", "16"], ans: "12" }
];
var FG = { pts: {}, tips: {}, box: null, s: 1 };
function adjOf(f) {   /* who is joined to whom: the vertex to each ray's point (a ray figure), or every drawn segment */
  if (f._adj) return f._adj; var a = {}, k; for (k in f.pts) a[k] = [];
  if (f.v) f.rays.forEach(function (ch) { a[f.v].push(ch); a[ch].push(f.v); }); else f.segs.forEach(function (s) { a[s[0]].push(s[1]); a[s[1]].push(s[0]); });
  f._adj = a; return a;
}
function anglesAt(f, Y) {   /* every angle made by two drawn arms at Y, smallest first */
  var a = adjOf(f)[Y].slice().sort(), out = [], i, j;
  for (i = 0; i < a.length; i++) for (j = i + 1; j < a.length; j++)
    out.push({ x: a[i], v: Y, z: a[j], span: Math.abs(angDiff(angOf(f.pts[Y], f.pts[a[i]]), angOf(f.pts[Y], f.pts[a[j]]))) });
  return out.sort(function (p, q) { return p.span - q.span; });
}
function totalOf(r) { var f = FIGS[r.fig], n = 0, k; for (k in f.pts) n += anglesAt(f, k).length; return n; }
function allAngles(f) { var out = [], k; for (k in f.pts) out = out.concat(anglesAt(f, k)); return out; }
function keyOf(nm) { return nm[1] + [nm[0], nm[2]].sort().join(""); }
function radFor(f, nm) {   /* the arc radius: nested by size when several angles share a vertex */
  var a = adjOf(f)[nm[1]]; if (a.indexOf(nm[0]) < 0 || a.indexOf(nm[2]) < 0) return 70;
  var list = anglesAt(f, nm[1]), k = keyOf(nm), i;
  for (i = 0; i < list.length; i++) if (keyOf([list[i].x, list[i].v, list[i].z]) === k) return list.length === 1 ? 96 : 56 + 26 * i;
  return 70;
}
function statusOf(r, nm) {   /* what a three-letter name really means on this figure */
  var f = FIGS[r.fig], a = adjOf(f);
  if (nm[0] === nm[1] || nm[1] === nm[2] || nm[0] === nm[2]) return { k: "same" };
  return { k: a[nm[1]].indexOf(nm[0]) >= 0 && a[nm[1]].indexOf(nm[2]) >= 0 ? "real" : "ghost" };
}
function isTarget(r, nm) { return !!r.target && keyOf(nm) === keyOf(r.target) && statusOf(r, nm).k === "real"; }
function filled(w) { return w.name.filter(Boolean).length; }
function layoutFig(f, x, y, w, h) {
  var s = Math.min(w / DW, h / DH), ox = x + (w - DW * s) / 2, oy = y + (h - DH * s) / 2, k;
  FG.pts = {}; FG.tips = {}; FG.box = { x: x, y: y, w: w, h: h }; FG.s = s;
  for (k in f.pts) FG.pts[k] = [ox + f.pts[k][0] * s, oy + f.pts[k][1] * s];
  if (f.v) f.rays.forEach(function (ch) { var V = FG.pts[f.v], P = FG.pts[ch]; FG.tips[ch] = addP(P, mulP(unitP(subP(P, V)), 48)); });
}
function litAngle(g, nm, o) {   /* the arc (and a soft wedge) of the angle a name really means; an arm that is not drawn is shown dashed */
  var f = FIGS[roundOf().fig], P = FG.pts, a = adjOf(f), X = nm[0], Y = nm[1], Z = nm[2], y = P[Y], x = P[X], z = P[Z];
  var a0 = angOf(y, x), a1 = a0 + angDiff(angOf(y, z), a0), rr = Math.min(o.r || radFor(f, nm), Math.min(dist(y, x), dist(y, z)) * 0.8);
  if (a[Y].indexOf(X) < 0) gline(g, y, x, o.col, 5, "4 11");
  if (a[Y].indexOf(Z) < 0) gline(g, y, z, o.col, 5, "4 11");
  if (o.fill) {
    var p0 = polar(y, rr, a0), p1 = polar(y, rr, a1);
    el("path", { d: "M" + y[0].toFixed(1) + " " + y[1].toFixed(1) + " L" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + rr.toFixed(1) + " " + rr.toFixed(1) + " 0 0 " + (a1 >= a0 ? 1 : 0) + " " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " Z", fill: o.col, "fill-opacity": 0.2 }, g);
  }
  el("path", { d: arcXY(y, rr, a0, a1), fill: "none", stroke: o.col, "stroke-width": o.w || 7, "stroke-linecap": "round" }, g);
}
function nameChip(g, cx, cy, nm, col) {   /* a name with its middle letter (the vertex) in a coloured disc */
  var w = 178, h = 56, i;
  el("rect", { x: cx - w / 2, y: cy - h / 2, width: w, height: h, rx: h / 2, fill: "#fff", stroke: col, "stroke-width": 3.5 }, g);
  for (i = 0; i < 3; i++) {
    var x = cx + (i - 1) * 46;
    if (i === 1) { el("circle", { cx: x, cy: cy, r: 22, fill: col }, g); txt(g, nm[i], x, cy + 11, { size: "label", anchor: "middle", fill: "#fff" }); }
    else txt(g, nm[i], x, cy + 11, { size: "label", anchor: "middle", fill: C.ink });
  }
}
function armHit(x, y) {   /* the arm (index into rays) nearest a tap, within 56 units; -1 if none */
  var f = FIGS[roundOf().fig], V = FG.pts[f.v], best = -1, bd = 56;
  f.rays.forEach(function (ch, i) {
    var a = V, b = FG.tips[ch], u = subP(b, a), t = clampN(dotP(subP([x, y], a), u) / dotP(u, u), 0, 1), d = dist([x, y], addP(a, mulP(u, t)));
    if (d < bd) { bd = d; best = i; }
  });
  return best;
}
var ARM_STEPS = ["arms", "name", "list", "pickN", "pickArc"];

/* ---- the letter boxes ---- */
function startCycle() { var w = S.w, f = FIGS[roundOf().fig]; w.cyc = { t0: now(), n: anglesAt(f, f.v).length }; w.cycDone = false; tween(2 * w.cyc.n * CYC_MS + 80); sfx.pop(); }
function putLetter(ch) {
  var w = S.w, r = roundOf(), id = stepId(), i = w.sel, k, j, nx = -1;
  if (!filled(w)) w.last = null;
  w.name[i] = ch;
  for (k = 1; k <= 3; k++) { j = (i + k) % 3; if (!w.name[j]) { nx = j; break; } }
  w.sel = nx < 0 ? i : nx; sfx.tick(); afterEdit(r, id, w);
}
function eraseLetter() {
  var w = S.w, i; for (i = 2; i >= 0; i--) if (w.name[i]) { w.name[i] = ""; w.sel = i; break; }
  w.cyc = null; sfx.tick(); say(stageSayOf(roundOf(), stepId()), "info");
}
function selBox(i) { var w = S.w; if (w.name[i]) w.name[i] = ""; w.sel = i; sfx.tick(); }
function afterEdit(r, id, w) {
  var n = filled(w), f = FIGS[r.fig];
  if (id === "one") {
    var c0 = w.name.filter(Boolean)[0];
    if (n === 1 && c0 === f.v) { startCycle(); say(tr("mOneV", { k: r.k, v: c0 }), "info"); }
    else if (n === 1) say(tr("mNotV"), "info"); else say(tr("xMany"), "info");
    return;
  }
  if (n < 3) return;
  var st = statusOf(r, w.name), nmS = w.name.join("");
  if (id === "list") { commit(r, w, st); return; }
  if (st.k === "same") say(tr("mSame"), "info");
  else if (st.k === "ghost") say(tr("mEnd", { n: nmS, y: w.name[1] }), "info");
  else say(tr(isTarget(r, w.name) ? "mOk" : "mOther", { n: nmS }), "info");
}
function commit(r, w, st) {
  var nm = w.name.slice(), nmS = nm.join(""), key = keyOf(nm); w.name = ["", "", ""]; w.sel = 0;
  if (st.k === "same") { w.last = null; softMiss(tr("mSame")); return; }
  if (st.k === "ghost") { w.last = { nm: nm, k: "ghost" }; softMiss(tr("mEnd", { n: nmS, y: nm[1] })); return; }
  w.last = { nm: nm, k: "real" };
  if (w.found.some(function (e) { return e.k === key; })) { sfx.tick(); say(tr("mDup", { n: nmS }), "info"); return; }
  w.found.push({ k: key, n: nmS }); sfx.pop(); say(tr("mFound", { n: nmS, m: w.found.length, t: totalOf(r) }), "good");
}
function stageSayOf(r, id) { return tr(id === "pickV" ? "sPickV" : isPick(id) ? "sPick" : id === "arms" ? "sArms" : id === "list" ? "sList" : id === "one" ? "sOne" : "sName"); }
function revealList(r, w) {
  var f = FIGS[r.fig]; w.found = allAngles(f).map(function (a) { return { k: keyOf([a.x, a.v, a.z]), n: a.x + a.v + a.z }; }); w.name = ["", "", ""]; w.last = null;
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { name: ["", "", ""], sel: 0, arms: [], found: [], last: null, cyc: null, cycDone: false, done: null }; },
  onStep: function (r, id, w) { w.name = ["", "", ""]; w.sel = 0; w.last = null; w.cyc = null; if (id === "arms") w.arms = []; },
  task: function (r, id) {
    var f = FIGS[r.fig], t = r.target;
    if (id === "pickV") return tr("tPickV");
    if (id === "arms") return tr("tArms", { a: f.v + f.rays[0], b: f.v + f.rays[1] });
    if (id === "pickSame") return tr("tSame", { a: t.join(""), b: t.slice().reverse().join("") });
    if (id === "pickN") return tr("tCount", { v: f.v });
    if (id === "pickArc") return tr("tArc");
    if (id === "pickWhy") return tr("tWhy");
    if (id === "pickAll") return tr("tAll");
    if (id === "one") return tr("tOne");
    if (id === "list") return r.fig === "f" ? tr("tList12") : tr("tList3", { t: totalOf(r) });
    if (r.nameTask === "tName") return tr("tName", { a: f.v + t[0], b: f.v + t[2] });
    if (r.nameTask === "tBack") return tr("tBack", { n: t.join("") });
    return tr(r.nameTask);
  },
  say: function (r, id) { return stageSayOf(r, id); },
  ready: function (r, id, w) {
    if (id === "arms") return w.arms.length === 2;
    if (id === "name") return filled(w) === 3;
    if (id === "list") return w.found.length >= totalOf(r);
    if (id === "one") return filled(w) >= 1;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "one") { var c = w.name.filter(Boolean); return c.length > 1 ? { kind: "many" } : c[0] === FIGS[r.fig].v ? null : { kind: "notv" }; }
    if (id !== "name") return null;
    var nm = w.name, st = statusOf(r, nm);
    if (st.k === "same") return { kind: "same" };
    if (st.k === "ghost") return { kind: "end", y: nm[1], n: nm.join("") };
    if (!isTarget(r, nm)) return { kind: "other", n: nm.join("") };
    if (r.back && nm[0] === r.target[0]) return { kind: "order" };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "arms") w.arms = [0, 1];
    if (id === "name") { w.name = r.back ? r.target.slice().reverse() : r.target.slice(); w.done = w.name.slice(); }
    if (id === "list") revealList(r, w);
    if (id === "one") { w.name = [FIGS[r.fig].v, "", ""]; w.cyc = null; w.cycDone = true; }
  },
  pick: function (r, id) {
    var f = FIGS[r.fig], t = r.target || [];
    if (id === "pickV" || id === "pickN" || id === "pickAll") return { opts: r.opts, ans: r.ans };
    if (id === "pickSame") return { opts: [tr("oYes"), tr("oNo")], ans: tr("oYes") };
    if (id === "pickArc") return { opts: [tr("oAnd", { a: "TP", b: "TQ" }), tr("oAnd", { a: "TQ", b: "TR" }), tr("oAnd", { a: "TP", b: "TR" })], ans: tr("oAnd", { a: "TP", b: "TR" }) };
    return { opts: [tr("oMany", { v: f.v }), tr("oOnlyOne"), tr("oNoAt", { v: f.v })], ans: tr("oMany", { v: f.v }) };   /* pickWhy */
  },
  truth: function (r) { return r.target ? r.target.join("") : r.ans || ""; },
  msg: function (r, id, kind, j) {
    var f = FIGS[r.fig], v = f.v, t = r.target, nS = t ? t.join("") : "";
    if (id === "pickV") return kind === "right" ? tr("rPickV", { v: v }) : kind === "ans" ? tr("aPickV", { v: v }) : tr("xPickV");
    if (id === "arms") return kind === "ans" ? tr("aArms") : tr("rArms");
    if (id === "pickSame") return kind === "right" ? tr("rSame") : kind === "ans" ? tr("aSame", { a: nS, b: t.slice().reverse().join("") }) : tr("xSame");
    if (id === "pickN") return kind === "right" ? tr("rCount") : kind === "ans" ? tr("aCount") : tr("xCount");
    if (id === "pickArc") return kind === "miss" ? tr("xArc") : tr(kind === "right" ? "rArc" : "aArc", { a: "TP", b: "TR" });
    if (id === "pickWhy") return kind === "right" ? tr("rWhy") : kind === "ans" ? tr("aWhy", { k: r.k, v: v }) : tr("xWhy", { v: v });
    if (id === "pickAll") return kind === "right" ? tr("rAll") : kind === "ans" ? tr("aAll") : tr("xAll");
    if (id === "list") return kind === "ans" ? tr("aList", { t: totalOf(r) }) : tr("rList", { t: totalOf(r) });
    if (id === "one") {
      if (kind === "right") return tr("rOne", { k: r.k, v: v });
      if (kind === "ans") return tr("aOne", { k: r.k, v: v });
      return j && j.kind === "many" ? tr("xMany") : tr("mNotV");
    }
    /* name */
    if (kind === "right") S.w.done = S.w.name.slice();
    if (kind === "right") return r.back ? tr("rBack", { n: S.w.name.join("") }) : tr("rName", { v: v });
    if (kind === "ans") return tr("aName", { n: r.back ? t.slice().reverse().join("") : nS, v: v });
    if (j.kind === "end") return tr("mEnd", { n: j.n, y: j.y });
    if (j.kind === "other") return tr("mOther", { n: j.n });
    if (j.kind === "order") return tr("mOrder");
    return tr("mSame");
  },
  hints: function (r, id) {
    var v = FIGS[r.fig].v;
    if (id === "pickV") return [tr("hN1"), tr("hV2"), tr("hV3")];
    if (id === "arms") return [tr("hA1"), tr("hA2"), tr("hA3")];
    if (id === "pickSame") return [tr("hS1"), tr("hS2"), tr("hS3")];
    if (id === "pickN") return [tr("hC1"), tr("hC2"), tr("hC3")];
    if (id === "pickArc") return [tr("hR1"), tr("hR2"), tr("hR3")];
    if (id === "pickWhy") return [tr("xWhy", { v: v }), tr("hW2"), tr("hW3")];
    if (id === "pickAll") return [tr("hT1"), tr("hT2"), tr("hT3")];
    if (id === "one") return [tr("hN1"), tr("hO2"), tr("hO3")];
    if (id === "list") return [tr("hN1"), tr("hL2"), tr("hL3")];
    return [tr("hN1"), tr("hN2"), tr("hN3")];
  },
  working: function (r) { return [tr("wV"), tr("wMid"), r.back ? tr("wBack") : r.list ? tr("wCount") : r.k ? tr("wOne") : tr("wMid")].slice(0, r.back || r.list || r.k ? 3 : 2); },
  snap: function (r, w, id) { return { letters: w.name.join(""), armsTapped: w.arms.length, anglesFound: w.found.length, anglesTotal: r.list ? totalOf(r) : 0 }; },
  solve: function (r, id, w) {
    if (id === "arms") w.arms = [0, 1];
    if (id === "name") w.name = r.back ? r.target.slice().reverse() : r.target.slice();
    if (id === "list") revealList(r, w);
    if (id === "one") w.name = [FIGS[r.fig].v, "", ""];
    w.done = id === "name" ? w.name.slice() : w.done;
  },
  wrong: function (r, id, w) {
    var f = FIGS[r.fig], other = Object.keys(f.pts).filter(function (k) { return k !== f.v; })[0];
    if (id === "name") w.name = [r.target[1], r.target[0], r.target[2]];
    if (id === "one") w.name = [other, "", ""];
  },
  introArt: function (g, x, y, w, h) {
    var O = [x + w * 0.25, y + h * 0.78], A = [x + w * 0.85, y + h * 0.62], B = [x + w * 0.55, y + h * 0.14];
    gline(g, O, A, "#2B2F3A", 7); gline(g, O, B, "#2B2F3A", 7);
    el("path", { d: arcXY(O, 90, angOf(O, A), angOf(O, B)), fill: "none", stroke: C.purple, "stroke-width": 8, "stroke-linecap": "round" }, g);
    pointDot(g, O, "O", { dx: -40, dy: 40 }); pointDot(g, A, "A", { dx: 10, dy: -24 }); pointDot(g, B, "B", { dx: 10, dy: -24 });
  },
  pointer: function (kind, x, y, name, moved) {
    var r = roundOf(), id = stepId(), w = S.w, f = FIGS[r.fig];
    if (kind !== "up" || moved || name !== "" || !f.v || ARM_STEPS.indexOf(id) < 0) return;
    var i = armHit(x, y);
    if (i < 0) { say(tr("mArmNone"), "info"); return; }
    if (w.arms.indexOf(i) >= 0 && w.arms.length === 1) { say(tr("mArmSame"), "info"); return; }
    if (w.arms.length >= 2 || w.arms.indexOf(i) >= 0) w.arms = [];
    w.arms.push(i); sfx.pop();
    say(tr(w.arms.length === 2 ? "mArms2" : "mArm1"), "info");
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), f = FIGS[r.fig], pk = isPick(id), panel = id === "name" || id === "list" || id === "one", i, lit = null, closed = S.closed;
    var px = bw - 44 - PW, fx = 50, fy = 104, fw = (panel ? px - 24 : bw - 50) - fx, fh = bh - 30 - fy;
    layoutFig(f, fx, fy, fw, fh);
    var P = FG.pts, ink = "#2B2F3A";
    /* what is lit: the cycle, the typed name, the last listed name, the two tapped arms */
    if (w.cyc) {
      var lst = anglesAt(f, f.v), k = Math.floor((now() - w.cyc.t0) / CYC_MS);
      if (k >= 2 * lst.length) { w.cyc = null; w.cycDone = true; } else lit = { nm: [lst[k % lst.length].x, f.v, lst[k % lst.length].z], col: C.purple };
    }
    if (!lit && !closed && id === "name" && filled(w) === 3) {
      var st = statusOf(r, w.name);
      if (st.k !== "same") lit = { nm: w.name.slice(), col: st.k === "ghost" ? C.coral : isTarget(r, w.name) ? C.purple : C.accentLight };
    }
    if (!lit && !closed && w.last) lit = { nm: w.last.nm, col: w.last.k === "ghost" ? C.coral : C.purple };
    if (!lit && !closed && w.arms.length === 2 && f.v) lit = { nm: [f.rays[w.arms[0]], f.v, f.rays[w.arms[1]]], col: C.purple, noChip: true };
    /* arms that are tapped */
    if (f.v) w.arms.forEach(function (ai) { gline(g, P[f.v], FG.tips[f.rays[ai]], C.purple, 20).setAttribute("opacity", 0.3); });
    /* the figure */
    if (f.v) f.rays.forEach(function (ch) { gline(g, P[f.v], FG.tips[ch], ink, 6); var u = unitP(subP(FG.tips[ch], P[f.v])), nv = [-u[1], u[0]], b = subP(FG.tips[ch], mulP(u, 24)); el("path", { d: pathOf([FG.tips[ch], addP(b, mulP(nv, 11)), subP(b, mulP(nv, 11))]), fill: ink }, g); });
    else f.segs.forEach(function (s) { gline(g, P[s[0]], P[s[1]], ink, 6); });
    /* arcs: faint record, the target, then the lit one */
    if ((w.cycDone || (r.k && id !== "one")) && f.v) anglesAt(f, f.v).forEach(function (a) { litAngle(g, [a.x, a.v, a.z], { col: C.good, w: 5 }); });
    if (r.list) w.found.forEach(function (e) { litAngle(g, [e.n[0], e.n[1], e.n[2]], { col: C.good, w: 5 }); });
    var showT = r.target && (closed || (r.showT && r.showT.indexOf(id) >= 0));
    if (showT) litAngle(g, closed && r.back ? r.target.slice().reverse() : r.target, { col: closed ? C.good : C.purple, fill: true, w: 8 });
    if (lit) litAngle(g, lit.nm, { col: lit.col, fill: true, w: 8 });
    /* points and their letters */
    var cen = f.v ? null : Object.keys(P).reduce(function (a, k2) { return addP(a, mulP(P[k2], 0.25)); }, [0, 0]);
    Object.keys(P).forEach(function (ch) {
      var isV = ch === f.v, u;
      if (isV) { u = [0, 0]; f.rays.forEach(function (c2) { u = addP(u, unitP(subP(P[c2], P[ch]))); }); u = Math.hypot(u[0], u[1]) < 0.2 ? [0, 1] : unitP(mulP(u, -1)); }
      else if (f.v) {   /* a point on an arm: its letter sits BESIDE the arm, on the side away from the other arms */
        var d = unitP(subP(P[ch], P[f.v])), nv = [-d[1], d[0]], fan = [0, 0];
        f.rays.forEach(function (c2) { fan = addP(fan, unitP(subP(P[c2], P[f.v]))); });
        if (dotP(nv, fan) > 0) nv = [d[1], -d[0]];
        u = unitP(addP(mulP(nv, 1), mulP(d, 0.15)));
      } else u = unitP(subP(P[ch], cen));
      pointDot(g, P[ch], ch, { r: isV ? 14 : 11, fill: isV && closed ? C.purple : C.brand, dx: u[0] * 42, dy: u[1] * 42 + 11, anchor: "middle" });
    });
    /* the top strip: a counter on the left, a name chip on the right */
    var cx = fx + fw - 100, cy = 62;
    if (r.list && id === "list") txt(g, tr("foundN", { m: w.found.length, t: totalOf(r) }), 64, 66, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 300 });
    if (id === "arms") txt(g, tr("armsN", { m: w.arms.length }), 64, 66, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 420 });
    if (closed && r.target) {
      var back = r.target.slice().reverse();
      if (r.back) { var c0 = fx + fw / 2 + 10; nameChip(g, c0 - 120, cy, r.target, C.good); txt(g, "=", c0, cy + 12, { size: "label", anchor: "middle", fill: C.inkSoft }); nameChip(g, c0 + 120, cy, back, C.good); }
      else nameChip(g, cx, cy, (w.done && w.done.length === 3 ? w.done : r.target), C.good);
    } else if (lit && !lit.noChip) nameChip(g, cx, cy, lit.nm, lit.col);
    else if (r.shown && r.target && !closed) nameChip(g, cx, cy, r.target, C.purple);
    /* the panel: three letter boxes (the middle one is the vertex), the letters, and the names already found */
    if (panel) {
      var x0 = px + (PW - 490) / 2, letters = Object.keys(P).sort();
      for (i = 0; i < 3; i++) (function (i2) {
        var xx = x0 + i2 * 170, has = w.name[i2];
        var b = bbtn(g, "box" + i2, "letter box " + (i2 + 1), xx, 64, 150, 116, has || null, function () { selBox(i2); }, { kind: i2 === 1 ? "warm" : "ghost", selected: w.sel === i2 && !closed, size: "xl", dim: false, disabled: closed });
        if (!has && i2 === 1) txt(b, tr("vertexW"), xx + 75, 64 + 58 + T.micro * 0.35, { size: "micro", anchor: "middle", weight: REG, fill: C.warmDark, maxw: 136 });
      })(i);
      var n = letters.length, tile = 104, gap = 8, ew = 150, tot = n * tile + (n - 1) * gap + gap + ew, x1 = px + (PW - tot) / 2;
      letters.forEach(function (ch, j) { bbtn(g, "key:" + ch, "letter " + ch, x1 + j * (tile + gap), 200, tile, tile, ch, function () { putLetter(ch); }, { kind: "ghost", size: "xl", disabled: closed }); });
      bbtn(g, "erase", "erase", x1 + n * (tile + gap), 200, ew, tile, tr("erase"), eraseLetter, { kind: "ghost", size: "label", disabled: closed || !filled(w) });
      if (id === "list") {
        var pitch = Math.min(54, (bh - 56 - 348) / 2);
        w.found.forEach(function (e, j) { chip(g, px + 70 + (j % 4) * 156, 348 + Math.floor(j / 4) * pitch, e.n, { size: "micro", minw: 140, fill: C.goodPale, stroke: C.good, ink: C.goodDark }); });
      }
    }
  },
  geo: function () {
    var f = FIGS[roundOf().fig], out = { pts: FG.pts, tips: FG.tips, v: f.v, rays: f.rays, arms: S.w.arms, found: S.w.found.length, name: S.w.name };
    if (f.v) { out.armPts = f.rays.map(function (ch) { return lerpP(FG.pts[f.v], FG.tips[ch], 0.6); }); }
    return out;
  },
  pillKeys: {}
};
(function () {   /* every pill message with one sample of its slots, so a check can measure its length in all three languages */
  var s = { n: "AOB", y: "A", v: "O", k: 3, m: 12, t: 12, a: "TP", b: "TR" }, k;
  for (k in STR) if (/^[smrxah]/.test(k) && !/^(start|score|hint|hintTitle|hN$)/.test(k) && k !== "blurb") ENG.pillKeys[k] = s;
})();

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
post({ type: "ready", toolId: TOOL_ID, toolKey: "name_the_angle" });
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
