// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch2_viral_newtools/class6_ch2_fold_a_right_angle.html ("Fold a Right Angle", M2.S16.T16.C86.2D1; the HTML's own id was class6_ch2_fold_a_right_angle).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S16.T16.C86.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Fold a Right Angle board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Fold a Right Angle"></svg>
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
/* Fold a Right Angle · M2.S16.T16.C86.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 2 Lines and Angles.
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
var TOOL_ID = "M2.S16.T16.C86.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Fold a Right Angle
// KEY: fold_a_right_angle
// PICS: hero_fold

/* NCERT Ganita Prakash Grade 6 ch 2 (Lines and Angles): a straight angle folded so its arms overlap makes two equal angles, each a right angle.
   Learning object: FOLDING. Round 1-2: drag a crease through O, press Fold, the flap swings over (a ghost stays); keep the crease that makes the arms overlap.
   Round 3 + 6: a corner checker (a small L) is moved and turned onto a corner. Round 4-5: tap the dots P of a grid that make a straight / right angle with AB at A.
   Angles are screen degrees (y down, clockwise positive, 0 = right); the crease is kept as an "up angle" th (0 = along OB, 90 = straight up, 180 = along OA). */
Object.assign(STR, {
  title: ["Fold a Right Angle", "समकोण मोड़ो", "કાટખૂણો વાળો"],
  blurb: ["Fold a straight angle in half. Find the right angle.", "सरल कोण को आधा मोड़ो। समकोण खोजो।", "સીધા ખૂણાને અડધો વાળો. કાટખૂણો શોધો."],
  finishTitle: ["Right angles found by folding", "मोड़कर मिले समकोण", "વાળીને મળેલા કાટખૂણા"],
  tPredict: ["Fold on this slanted crease. Will the arms overlap?", "इस तिरछी मोड़ रेखा पर मोड़ो। क्या भुजाएँ मिलेंगी?", "આ ત્રાંસી ગડી પર વાળો. શું ભુજાઓ મળશે?"],
  tFold: ["Drag the crease, press Fold. Make the arms overlap.", "मोड़ रेखा खींचो, मोड़ो दबाओ। भुजाएँ मिलाओ।", "ગડીની રેખા ખેંચો, વાળો દબાવો. ભુજાઓ મેળવો."],
  tFold2: ["AB is the first crease. Fold again to put OA on OB.", "AB पहली मोड़ रेखा है। OA को OB पर लाने मोड़ो।", "AB પહેલી ગડી છે. OA ને OB પર લાવવા વાળો."],
  tHow: ["How many right angles make a straight angle?", "कितने समकोण मिलकर एक सरल कोण बनाते हैं?", "કેટલા કાટખૂણા મળીને એક સીધો ખૂણો બને?"],
  tQuarter: ["Each of the four angles is what part of a turn?", "चारों कोणों में हर एक चक्कर का कौन-सा भाग है?", "ચારેય ખૂણામાંથી દરેક આંટાનો કયો ભાગ છે?"],
  tFit: ["Lay the checker on the slanted corner P. Does it fit?", "कोना जाँचक को तिरछे कोने P पर रखो। क्या बैठता है?", "ખૂણા-તપાસકને ત્રાંસા ખૂણા P પર મૂકો. શું બેસે છે?"],
  tTurned: ["Is a right angle still a right angle when turned?", "घुमाने पर भी क्या समकोण समकोण रहता है?", "ફેરવવા છતાં કાટખૂણો કાટખૂણો જ રહે?"],
  tJoinS: ["Tap dots P so angle BAP is a straight angle.", "ऐसे बिंदु P दबाओ कि कोण BAP सरल कोण हो।", "એવા બિંદુ P ટેપ કરો કે ખૂણો BAP સીધો ખૂણો થાય."],
  tJoinR: ["Tap dots P so angle BAP is a right angle.", "ऐसे बिंदु P दबाओ कि कोण BAP समकोण हो।", "એવા બિંદુ P ટેપ કરો કે ખૂણો BAP કાટખૂણો થાય."],
  tCountS: ["How many ways make a straight angle?", "कितने तरीकों से सरल कोण बनता है?", "કેટલી રીતે સીધો ખૂણો બને?"],
  tCountR: ["How many ways make a right angle?", "कितने तरीकों से समकोण बनता है?", "કેટલી રીતે કાટખૂણો બને?"],
  tAgainS: ["Now A and B are slanted. Find every straight angle.", "अब A और B तिरछे हैं। सारे सरल कोण खोजो।", "હવે A અને B ત્રાંસા છે. બધા સીધા ખૂણા શોધો."],
  tAgainR: ["Now A and B are slanted. Find every right angle.", "अब A और B तिरछे हैं। सारे समकोण खोजो।", "હવે A અને B ત્રાંસા છે. બધા કાટખૂણા શોધો."],
  tClass: ["Lay the checker on each corner. Does it fit?", "कोना जाँचक को हर कोने पर रखो। क्या बैठता है?", "ખૂણા-તપાસકને દરેક ખૂણા પર મૂકો. શું બેસે છે?"],
  tCountC: ["How many of the corners are right angles?", "इनमें से कितने कोने समकोण हैं?", "આમાંથી કેટલા ખૂણા કાટખૂણા છે?"],
  oYesFit: ["Yes, exactly", "हाँ, ठीक-ठीक", "હા, બરાબર"], oNoOut: ["No, one sticks out", "नहीं, एक बाहर रहेगी", "ના, એક બહાર રહેશે"],
  oHalf: ["One half", "आधा", "અડધો"], oQuarter: ["One quarter", "एक चौथाई", "ચોથો ભાગ"], oThreeQ: ["Three quarters", "तीन चौथाई", "ત્રણ ચોથા ભાગ"],
  oAlways: ["Yes, always", "हाँ, हमेशा", "હા, હંમેશાં"], oNoUp: ["No, only upright", "नहीं, सिर्फ़ सीधा खड़ा", "ના, ફક્ત ઊભો"], oSometimes: ["Only sometimes", "कभी-कभी", "ક્યારેક જ"],
  fold: ["Fold", "मोड़ो", "વાળો"], unfold: ["Unfold", "खोलो", "ખોલો"], turnL: ["Left", "बाएँ", "ડાબે"], turnR: ["Right", "दाएँ", "જમણે"],
  eq: ["Equal angles", "बराबर कोण", "સરખા ખૂણા"], neq: ["Unequal angles", "बराबर नहीं", "સરખા નથી"],
  vFit: ["Fits", "ठीक बैठा", "બેસે છે"], vOut: ["Sticks out", "बाहर निकला", "બહાર નીકળે છે"], notYet: ["Not yet", "अभी नहीं", "હજી નહીં"], none: ["Not tested", "जाँचा नहीं", "તપાસ્યો નથી"],
  found: ["Found: {n}", "मिले: {n}", "મળ્યા: {n}"], tested: ["Tested: {n} of 6", "जाँचे: 6 में से {n}", "તપાસ્યા: 6 માંથી {n}"],
  sayPick: ["Look at the picture. Pick an answer.", "चित्र देखो। उत्तर चुनो।", "ચિત્ર જુઓ. જવાબ પસંદ કરો."],
  sayFold: ["Drag the purple dot. Then press Fold.", "बैंगनी बिंदु खींचो। फिर मोड़ो दबाओ।", "જાંબલી બિંદુ ખેંચો. પછી વાળો દબાવો."],
  sayFit: ["Drag the checker onto corner P.", "जाँचक को कोने P पर खींचो।", "તપાસકને ખૂણા P પર ખેંચો."],
  sayJoin: ["Tap the dots that work.", "जो बिंदु ठीक हैं उन्हें दबाओ।", "જે બિંદુ બરાબર છે તે ટેપ કરો."],
  sayClass: ["Drag the checker onto a corner.", "जाँचक को किसी कोने पर खींचो।", "તપાસકને કોઈ ખૂણા પર ખેંચો."],
  mFoldEq: ["The arms overlap! Two equal angles.", "भुजाएँ मिल गईं! दो बराबर कोण।", "ભુજાઓ મળી ગઈ! બે સરખા ખૂણા."],
  mFoldGap: ["One arm sticks out. The angles differ.", "एक भुजा बाहर है। कोण बराबर नहीं।", "એક ભુજા બહાર છે. ખૂણા સરખા નથી."],
  mUnfoldFirst: ["Press Unfold, then move the crease.", "पहले खोलो, फिर मोड़ रेखा हिलाओ।", "પહેલાં ખોલો, પછી ગડી ખસેડો."],
  mFits: ["The checker fits the corner exactly.", "जाँचक कोने पर ठीक बैठा।", "તપાસક ખૂણા પર બરાબર બેઠો."],
  mTurnIt: ["Turn the checker so its arms fit.", "जाँचक को घुमाओ ताकि भुजाएँ मिलें।", "તપાસકને ફેરવો કે ભુજાઓ મળે."],
  mWayS: ["A straight angle! One way found.", "सरल कोण! एक तरीका मिला।", "સીધો ખૂણો! એક રીત મળી."],
  mWayR: ["A right angle! One way found.", "समकोण! एक तरीका मिला।", "કાટખૂણો! એક રીત મળી."],
  mNotS: ["Not a straight angle. Try another dot.", "सरल कोण नहीं बना। दूसरा बिंदु लो।", "સીધો ખૂણો ન બન્યો. બીજું બિંદુ લો."],
  mNotR: ["Not a right angle. Try another dot.", "समकोण नहीं बना। दूसरा बिंदु लो।", "કાટખૂણો ન બન્યો. બીજું બિંદુ લો."],
  mAlready: ["You found that one already.", "यह तो मिल चुका है।", "આ તો મળી ગયો છે."],
  mIsA: ["That is A. Pick another dot.", "यह A है। दूसरा बिंदु लो।", "આ A છે. બીજું બિંદુ લો."],
  mIsB: ["AB is already drawn. Pick another dot.", "AB बना हुआ है। दूसरा बिंदु लो।", "AB દોરેલો છે. બીજું બિંદુ લો."],
  mCorFit: ["A right angle! The checker fits.", "समकोण! जाँचक ठीक बैठा।", "કાટખૂણો! તપાસક બરાબર બેઠો."],
  mCorOut: ["It sticks out. Not a right angle.", "बाहर निकला। समकोण नहीं है।", "બહાર નીકળે છે. કાટખૂણો નથી."],
  rPickP: ["Right, one arm sticks out. Now try it.", "सही, एक भुजा बाहर रहेगी। अब करके देखो।", "સાચું, એક ભુજા બહાર રહેશે. હવે કરી જુઓ."],
  rFold: ["Two equal angles. Each is a right angle!", "दो बराबर कोण। हर एक समकोण है!", "બે સરખા ખૂણા. દરેક કાટખૂણો છે!"],
  rFold2: ["Four equal angles at O: quarter turns.", "O पर चार बराबर कोण: चौथाई चक्कर।", "O પર ચાર સરખા ખૂણા: ચોથા ભાગના આંટા."],
  rHow: ["Two right angles make a straight angle.", "दो समकोण मिलकर एक सरल कोण बनाते हैं।", "બે કાટખૂણા મળીને એક સીધો ખૂણો બને."],
  rQuarter: ["Right! Each is a quarter of a full turn.", "सही! हर एक पूरे चक्कर का चौथाई है।", "સાચું! દરેક પૂરા આંટાનો ચોથો ભાગ છે."],
  rFit: ["It fits! A turned right angle stays right.", "ठीक बैठा! घुमा समकोण भी समकोण है।", "બરાબર બેઠો! ફેરવેલો કાટખૂણો કાટખૂણો જ છે."],
  rTurned: ["Yes! A right angle stays a right angle.", "हाँ! समकोण घुमाने पर भी समकोण रहता है।", "હા! કાટખૂણો ફેરવવા છતાં કાટખૂણો રહે છે."],
  rJoin: ["Good! Now count every way.", "बढ़िया! अब सब तरीके गिनो।", "સરસ! હવે બધી રીતો ગણો."],
  rAll: ["You found every way!", "तुमने सारे तरीके खोज लिए!", "તમે બધી રીતો શોધી કાઢી!"],
  rCount: ["Right! Well counted.", "सही! अच्छी गिनती।", "સાચું! સરસ ગણતરી."],
  rClass: ["All corners tested!", "सारे कोने जाँच लिए!", "બધા ખૂણા તપાસ્યા!"],
  missPick: ["Not quite. Look at the picture again.", "पूरा नहीं। चित्र को फिर देखो।", "બરાબર નથી. ચિત્ર ફરી જુઓ."],
  missFold: ["Not yet. Unfold and move the crease.", "अभी नहीं। खोलो और मोड़ रेखा हिलाओ।", "હજી નહીં. ખોલો અને ગડી ખસેડો."],
  missAll: ["Some ways are missing. Look again.", "कुछ तरीके छूट गए। फिर देखो।", "કેટલીક રીતો રહી ગઈ. ફરી જુઓ."],
  ansFold: ["This crease fits. See the right angles.", "यह मोड़ रेखा ठीक है। समकोण देखो।", "આ ગડી બરાબર છે. કાટખૂણા જુઓ."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansAll: ["Here are all the ways.", "ये रहे सारे तरीके।", "આ રહી બધી રીતો."],
  hF1: ["Picture the two arms folded together.", "दोनों भुजाओं को मोड़कर मिलाने की कल्पना करो।", "બંને ભુજાઓને વાળીને મેળવવાની કલ્પના કરો."],
  hF2: ["Drag the crease till the arms overlap.", "मोड़ रेखा तब तक खींचो जब तक भुजाएँ मिलें।", "ગડીની રેખા ત્યાં સુધી ખેંચો કે ભુજાઓ મળે."],
  hF3: ["Aim the crease straight up from O.", "मोड़ रेखा को O से सीधा ऊपर रखो।", "ગડીની રેખાને O થી સીધી ઉપર રાખો."],
  hP2: ["Would both arms land on one line?", "क्या दोनों भुजाएँ एक रेखा पर आएँगी?", "શું બંને ભુજાઓ એક રેખા પર આવશે?"],
  hP3: ["Is the crease halfway between A and B?", "क्या मोड़ रेखा A और B के ठीक बीच में है?", "શું ગડીની રેખા A અને B ની બરાબર વચ્ચે છે?"],
  hH1: ["The fold gave two equal angles.", "मोड़ से दो बराबर कोण बने।", "વાળવાથી બે સરખા ખૂણા બન્યા."],
  hH2: ["Each of them is a right angle.", "उनमें से हर एक समकोण है।", "તેમાંથી દરેક કાટખૂણો છે."],
  hH3: ["So a straight angle holds how many?", "तो एक सरल कोण में कितने होते हैं?", "તો એક સીધા ખૂણામાં કેટલા હોય?"],
  hG1: ["Picture arm OA folded onto arm OB.", "भुजा OA को भुजा OB पर मुड़ा सोचो।", "ભુજા OA ને ભુજા OB પર વળેલી કલ્પો."],
  hG2: ["Drag the crease till OA lies on OB.", "मोड़ रेखा खींचो जब तक OA, OB पर आए।", "ગડીની રેખા ખેંચો કે OA, OB પર આવે."],
  hG3: ["Make it square to the first crease.", "इसे पहली मोड़ रेखा से समकोण पर रखो।", "તેને પહેલી ગડી સાથે કાટખૂણે રાખો."],
  hQ1: ["Four equal angles fill the full turn.", "चार बराबर कोण पूरा चक्कर भरते हैं।", "ચાર સરખા ખૂણા પૂરો આંટો ભરે છે."],
  hQ2: ["Share one full turn into four parts.", "एक पूरे चक्कर को चार भागों में बाँटो।", "એક પૂરા આંટાને ચાર ભાગમાં વહેંચો."],
  hQ3: ["Each angle is one of those four parts.", "हर कोण उन चार भागों में से एक है।", "દરેક ખૂણો તે ચાર ભાગમાંનો એક છે."],
  hT1: ["Slide the checker onto corner P.", "जाँचक को कोने P पर सरकाओ।", "તપાસકને ખૂણા P પર સરકાવો."],
  hT2: ["Turn the checker till its arms fit.", "जाँचक को तब तक घुमाओ जब तक भुजाएँ मिलें।", "તપાસકને ત્યાં સુધી ફેરવો કે ભુજાઓ મળે."],
  hT3: ["Use the turn buttons or the knob.", "घुमाने के बटन या गोले का उपयोग करो।", "ફેરવવાનાં બટન કે ગોળાનો ઉપયોગ કરો."],
  hU1: ["Did turning change the corner's angle?", "क्या घुमाने से कोण बदला?", "શું ફેરવવાથી ખૂણો બદલાયો?"],
  hU2: ["The checker fitted the slanted corner.", "जाँचक तिरछे कोने पर ठीक बैठा था।", "તપાસક ત્રાંસા ખૂણા પર બરાબર બેઠો હતો."],
  hU3: ["A right angle fits at any turn.", "समकोण हर घुमाव पर ठीक बैठता है।", "કાટખૂણો દરેક ફેરવણીએ બરાબર બેસે છે."],
  hJ1: ["Look along the line through A and B.", "A और B से जाने वाली रेखा देखो।", "A અને B માંથી જતી રેખા જુઓ."],
  hJ2: ["Go from A the way opposite to B.", "A से B की उलटी दिशा में जाओ।", "A થી B ની સામેની દિશામાં જાઓ."],
  hJ3: ["Tap every dot on that line behind A.", "A के पीछे उस रेखा के सारे बिंदु दबाओ।", "A ની પાછળ તે રેખા પરનાં બધાં બિંદુ ટેપ કરો."],
  hK1: ["Picture a book corner standing at A.", "A पर किताब का कोना सोचो।", "A પર પુસ્તકનો ખૂણો કલ્પો."],
  hK2: ["AP must be square to AB.", "AP को AB से समकोण पर होना चाहिए।", "AP, AB થી કાટખૂણે હોવી જોઈએ."],
  hK3: ["Tap every dot on the line square to AB.", "AB से समकोण वाली रेखा के सारे बिंदु दबाओ।", "AB થી કાટખૂણે રેખા પરનાં બધાં બિંદુ ટેપ કરો."],
  hN1: ["Count the dots that worked.", "जो बिंदु ठीक थे, उन्हें गिनो।", "જે બિંદુ બરાબર હતાં તે ગણો."],
  hN2: ["Did you try every dot? Look again.", "क्या हर बिंदु आज़माया? फिर देखो।", "શું દરેક બિંદુ અજમાવ્યું? ફરી જુઓ."],
  hN3: ["Count the green dots on the grid.", "जाल के हरे बिंदु गिनो।", "જાળીનાં લીલાં બિંદુ ગણો."],
  hC1: ["Drag the checker onto a corner.", "जाँचक को किसी कोने पर खींचो।", "તપાસકને કોઈ ખૂણા પર ખેંચો."],
  hC2: ["Does its second arm lie on the corner?", "क्या उसकी दूसरी भुजा कोने पर आती है?", "શું તેની બીજી ભુજા ખૂણા પર આવે છે?"],
  hC3: ["Sticking out means not a right angle.", "बाहर निकलना यानी समकोण नहीं।", "બહાર નીકળે એટલે કાટખૂણો નહીં."],
  hD1: ["Count the corners that fitted.", "जो कोने ठीक बैठे, उन्हें गिनो।", "જે ખૂણા બરાબર બેઠા તે ગણો."],
  hD2: ["Look at the green ticks.", "हरे निशान देखो।", "લીલાં નિશાન જુઓ."],
  hD3: ["Add up the green ticks.", "हरे निशान जोड़ो।", "લીલાં નિશાન ગણો."],
  wA: ["Folding a straight angle so its arms overlap makes two equal angles.", "सरल कोण को मोड़कर भुजाएँ मिलाने पर दो बराबर कोण बनते हैं।", "સીધા ખૂણાને વાળીને ભુજાઓ મેળવતાં બે સરખા ખૂણા બને છે."],
  wB: ["Each equal angle is a right angle: half of a straight angle.", "हर बराबर कोण समकोण है: सरल कोण का आधा।", "દરેક સરખો ખૂણો કાટખૂણો છે: સીધા ખૂણાનો અડધો."],
  wC: ["Two creases at right angles make four equal angles at O.", "समकोण पर दो मोड़ रेखाएँ O पर चार बराबर कोण बनाती हैं।", "કાટખૂણે બે ગડીની રેખાઓ O પર ચાર સરખા ખૂણા બનાવે છે."],
  wD: ["Each one is a right angle: a quarter of a full turn.", "हर एक समकोण है: पूरे चक्कर का चौथाई।", "દરેક કાટખૂણો છે: પૂરા આંટાનો ચોથો ભાગ."],
  wE: ["A right angle stays a right angle however it is turned.", "समकोण को कैसे भी घुमाओ, वह समकोण ही रहता है।", "કાટખૂણાને ગમે તેમ ફેરવો, તે કાટખૂણો જ રહે છે."],
  wF: ["An L is a right angle only if the checker fits it exactly.", "L तभी समकोण है जब जाँचक उस पर ठीक बैठे।", "L ત્યારે જ કાટખૂણો છે જ્યારે તપાસક તેના પર બરાબર બેસે."],
  wG: ["A straight angle: AP runs opposite to AB along one line.", "सरल कोण: AP एक रेखा पर AB के उलटी ओर जाती है।", "સીધો ખૂણો: AP એક રેખા પર AB ની સામેની બાજુ જાય છે."],
  wH: ["A right angle: AP stands square to AB.", "समकोण: AP, AB से समकोण पर खड़ी है।", "કાટખૂણો: AP, AB થી કાટખૂણે ઊભી છે."],
  wI: ["A corner that sticks out past the checker is not a right angle.", "जो कोना जाँचक से बाहर निकले वह समकोण नहीं।", "જે ખૂણો તપાસકથી બહાર નીકળે તે કાટખૂણો નથી."]
});

var TOL = 4, FOLD_MS = 700, FG = {}, SLF = [0.6, 0.24];
var RR = [
  { kind: "fold1", steps: ["pickP", "fold", "pickH"], th0: 58 },
  { kind: "fold2", steps: ["fold", "pickQ"], th0: 122 },
  { kind: "slant", steps: ["fit", "pickT"], slant: 40 },
  { kind: "grid", ang: "S", steps: ["join", "pickN", "again"], opts: ["3", "2", "4"] },
  { kind: "grid", ang: "R", steps: ["join", "pickN", "again"], opts: ["6", "4", "5"] },
  { kind: "class", steps: ["class", "pickC"] }
];
var GH = { cols: 7, rows: 6, A: [3, 2], B: [5, 2] }, GS = { cols: 7, rows: 7, A: [2, 2], B: [3, 3] };

/* ---- small maths ---- */
function isFold(r) { return r.kind === "fold1" || r.kind === "fold2"; }
function foldT(w) { return w.fa ? ease((now() - w.t0) / FOLD_MS) : 0; }
function creaseEq(w) { return Math.abs(w.th - 90) <= TOL; }
function clipHalf(poly, O, d, side) {   /* keep the part of polygon poly on the side where side * cross(d, p - O) >= 0 */
  var out = [], n = poly.length, i;
  function f(p) { return side * (d[0] * (p[1] - O[1]) - d[1] * (p[0] - O[0])); }
  for (i = 0; i < n; i++) {
    var a = poly[i], b = poly[(i + 1) % n], fa = f(a), fb = f(b);
    if (fa >= 0) out.push(a);
    if ((fa >= 0) !== (fb >= 0)) out.push(lerpP(a, b, fa / (fa - fb)));
  }
  return out;
}
function mapFold(p, O, d, t) {   /* the point p swung about the crease through O (direction d) by the fold progress t (0 = flat, 1 = folded over) */
  var v = subP(p, O), nv = [-d[1], d[0]], a = dotP(v, d), b = dotP(v, nv), k = Math.cos(Math.PI * t);
  return [O[0] + d[0] * a + nv[0] * b * k, O[1] + d[1] * a + nv[1] * b * k];
}
function nudge(text) { sfx.miss(); say(text, "miss"); }   /* a refused try that costs nothing: no miss is recorded */
function gapWedge(g, v, a0, a1, rad) {
  var p0 = polar(v, rad, a0), p1 = polar(v, rad, a1), sw = angDiff(a1, a0) > 0 ? 1 : 0;
  el("path", { d: "M" + v[0].toFixed(1) + " " + v[1].toFixed(1) + " L" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + rad + " " + rad + " 0 0 " + sw + " " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " Z", fill: C.coral, "fill-opacity": 0.4, stroke: C.coral, "stroke-width": 3, "stroke-dasharray": "8 6", "pointer-events": "none" }, g);
}
function lShape(g, v, a1, sg, o) {   /* an L lying in the angle between arm a1 and arm a1 + 90 * sg, with its corner at v */
  var arm = o.arm, th = o.th, d1 = polar([0, 0], 1, a1), d2 = polar([0, 0], 1, a1 + 90 * sg);
  var e1 = addP(v, mulP(d1, arm)), e2 = addP(v, mulP(d2, arm)), i1 = addP(v, mulP(d1, th)), i2 = addP(v, mulP(d2, th)), ic = addP(i1, mulP(d2, th));
  el("path", { d: pathOf([v, e1, addP(e1, mulP(d2, th)), ic, addP(e2, mulP(d1, th)), e2]), fill: o.fill, "fill-opacity": o.op, stroke: o.stroke, "stroke-width": 5, "stroke-linejoin": "round", "pointer-events": "none" }, g);
  return { e1: e1, e2: e2 };
}
function checkerDraw(g, v, a1, sg) { return lShape(g, v, a1, sg, { arm: 150, th: 34, fill: "#fff", op: 0.74, stroke: C.purple }); }
function relOf(cfg, c, q) {   /* what the dot (c, q) makes with AB at A: "A", "B", "S" straight, "R" right, or "" */
  var ux = cfg.B[0] - cfg.A[0], uy = cfg.B[1] - cfg.A[1], vx = c - cfg.A[0], vy = q - cfg.A[1];
  if (!vx && !vy) return "A"; if (c === cfg.B[0] && q === cfg.B[1]) return "B";
  var cr = ux * vy - uy * vx, dt = ux * vx + uy * vy;
  if (cr === 0 && dt < 0) return "S"; if (dt === 0) return "R"; return "";
}
function waysOf(cfg, kind) { var out = [], c, q; for (c = 0; c < cfg.cols; c++) for (q = 0; q < cfg.rows; q++) if (relOf(cfg, c, q) === kind) out.push(c + "," + q); return out; }
function gcfg(id) { return id === "again" ? GS : GH; }
function foundOf(w, id) { return id === "again" ? w.found2 : w.found; }

/* ---- the classroom picture, drawn from points: every corner's two arms come from its neighbours ---- */
function classScene(sx, sy, sw, sh) {
  var s = Math.min(sw / 1000, sh / 380), ox = sx + (sw - 1000 * s) / 2, oy = sy + (sh - 380 * s) / 2;
  function P(p) { return [ox + p[0] * s, oy + p[1] * s]; }
  var book = [[-65, -45], [65, -45], [65, 45], [-65, 45]].map(function (p) { var q = rotP(p, 18); return [470 + q[0], 270 + q[1]]; });
  var items = [
    { pts: [[40, 30], [330, 30], [330, 170], [40, 170]], fill: "#4F7C75", c: 0 },
    { pts: [[390, 30], [540, 30], [540, 190], [390, 190]], fill: "#CFE8F7", c: 2, pane: true },
    { pts: [[590, 40], [720, 40], [655, 170]], fill: C.frame, c: 2 },
    { pts: [[780, 30], [930, 30], [930, 350], [780, 350]], fill: "#8FB1D6", c: 3 },
    { pts: [[60, 235], [330, 235], [290, 330], [100, 330]], fill: "#DDE6F2", c: 1 },
    { pts: book, fill: C.coral, c: 2 }
  ];
  var corners = items.map(function (it) {
    var pts = it.pts.map(P), n = pts.length, v = pts[it.c], n1 = pts[(it.c + 1) % n], n2 = pts[(it.c + n - 1) % n];
    var a1 = angOf(v, n1), a2 = angOf(v, n2), df = angDiff(a2, a1);
    return { v: v, a1: a1, a2: a2, sg: df > 0 ? 1 : -1, right: Math.abs(Math.abs(df) - 90) < 0.5, n1: n1, n2: n2 };
  });
  return { items: items, corners: corners, P: P };
}

/* ---- drawing: the fold (rounds 1 and 2) ---- */
function drawFold(g, r, w, bw, bh) {
  var id = stepId(), pk = isPick(id), half = r.kind === "fold1", px = bw - 44 - 300;
  var sx = 52, sy = 52, sw = (pk ? bw - 44 : px - 30) - sx, sh = bh - 52 - (half ? 84 : 52);
  var O = half ? [sx + sw / 2, sy + sh] : [sx + sw / 2, sy + sh / 2];
  var hr = half ? Math.min(sh - 44, sw / 2 - 44) : Math.min(sh / 2, sw / 2) - 40;
  var four = pk && r.kind === "fold2", th = w.th, d = [Math.cos(th * D2R), -Math.sin(th * D2R)], t = four ? 0 : foldT(w), done = t >= 1, eq = creaseEq(w);
  var Aend = [sx + 34, O[1]], Bend = [sx + sw - 34, O[1]], i;
  FG = { O: O, hr: hr, sx: sx, sw: sw, px: px };
  paperSheet(g, sx, sy, sw, sh);
  var rect = [[sx + 5, sy + 5], [sx + sw - 5, sy + 5], [sx + sw - 5, half ? sy + sh : sy + sh - 5], [sx + 5, half ? sy + sh : sy + sh - 5]];
  var side = d[1] > 0 ? 1 : -1, flap = clipHalf(rect, O, d, side), stat = clipHalf(rect, O, d, -side);
  el("path", { d: pathOf(stat), fill: C.accentPale, "fill-opacity": 0.8 }, g);
  el("path", { d: pathOf(flap), fill: t > 0 ? C.warm : C.warmPale, "fill-opacity": t > 0 ? 0.14 : 0.9, stroke: t > 0 ? C.warm : "none", "stroke-width": 3, "stroke-dasharray": t > 0 ? "6 8" : null }, g);
  gline(g, O, Bend, C.accentDark, 8); gline(g, O, Aend, C.accentDark, 8).setAttribute("opacity", t > 0 ? 0.35 : 1);
  if (half && t === 0) el("path", { d: arcXY(O, 62, 180, 360), fill: "none", stroke: C.pill, "stroke-width": 4, "stroke-dasharray": "3 10", "stroke-linecap": "round" }, g);
  var tip = polar(O, hr, -th);
  if (t > 0) {
    var cp = PATS.sd.querySelector("#fcl") || el("clipPath", { id: "fcl" }, PATS.sd);
    if (!cp.firstChild) el("rect", { x: 30, y: 30, width: bw - 60, height: bh - 60, rx: 12 }, cp);
    var fg = grp(g, { "clip-path": "url(#fcl)", "pointer-events": "none" });
    el("path", { d: pathOf(flap.map(function (p) { return mapFold(p, O, d, t); })), fill: t > 0.5 ? "#FFE6B0" : C.warmPale, "fill-opacity": 0.93, stroke: C.warm, "stroke-width": 4, "stroke-linejoin": "round" }, fg);
    gline(fg, O, Bend, done && eq ? C.good : C.accentDark, 8);
    gline(fg, O, mapFold(Aend, O, d, t), done ? (eq ? C.good : C.coral) : C.warmDark, 8);
    if (done && !eq) gapWedge(g, O, 0, 180 - 2 * th, 150);
  }
  gline(g, O, tip, C.purple, 7);
  if (!half) gline(g, O, polar(O, hr, 180 - th), C.purple, 7, "3 11");
  if (done) {
    el("path", { d: arcXY(O, 84, -th, 0), fill: "none", stroke: C.purple, "stroke-width": 6 }, g);
    el("path", { d: arcXY(O, eq ? 84 : 112, -th, 180 - 2 * th), fill: "none", stroke: C.warmDark, "stroke-width": 6, "stroke-dasharray": eq ? "10 8" : null }, g);
  }
  if ((done && eq) || (four)) {   /* the right angles, marked: two on a straight angle, four round a point */
    var rays = half || !four ? [0, -90, 180] : [0, -90, 180, 90];
    for (i = 0; i < rays.length - (half || !four ? 1 : 0); i++) rightAngleMark(g, O, polar(O, 100, rays[i]), polar(O, 100, rays[(i + 1) % rays.length]), 40, C.good);
  }
  pointDot(g, Aend, "A", { dx: 0, dy: half ? 48 : -22, anchor: "middle" }); pointDot(g, Bend, "B", { dx: 0, dy: half ? 48 : -22, anchor: "middle" });
  pointDot(g, O, "O", half ? { dx: 0, dy: 48, anchor: "middle" } : { dx: 56, dy: -24 });
  /* the crease knob (drawn last so nothing sits on top of the press) */
  var live = !pk && !w.fa && !S.closed, hg = grp(g, live ? { "data-drag": "crease" } : {});
  el("circle", { cx: tip[0], cy: tip[1], r: 44, fill: "transparent" }, hg);
  if (live) el("circle", { cx: tip[0], cy: tip[1], r: 34, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, hg);
  el("circle", { cx: tip[0], cy: tip[1], r: 20, fill: C.purple, stroke: "#fff", "stroke-width": 4 }, hg);
  if (!pk) {
    bbtn(g, "fold", "Fold", px, 52, 300, 104, tr("fold"), doFold, { kind: "primary", size: "prompt", disabled: !!w.fa || S.closed });
    bbtn(g, "unfold", "Unfold", px, 168, 300, 104, tr("unfold"), doUnfold, { kind: "ghost", size: "prompt", disabled: !w.fa || S.closed });
    if (done) pill2(g, px, 290, 300, 64, tr(eq ? "eq" : "neq"), { size: "micro", fill: eq ? C.goodPale : C.warmPale, stroke: eq ? C.good : C.coral, ink: eq ? C.goodDark : C.coralDark });
  }
}
function doFold() {
  var w = S.w; if (w.fa) return; w.fa = 1; w.t0 = now(); w.stale = false; tween(FOLD_MS + 80); sfx.fold();
  later(FOLD_MS + 40, function () { if (S.screen !== "walk" || S.closed || S.w !== w) return; var e = creaseEq(w); say(tr(e ? "mFoldEq" : "mFoldGap"), e ? "good" : "miss"); invalidate(); });
}
function doUnfold() { var w = S.w; if (!w.fa) return; w.fa = 0; w.stale = false; sfx.tick(); say(stageSay()); }
function creaseAt(x, y) {
  var u = nrm360(-angOf(FG.O, [x, y])); if (u > 180) u = u > 270 ? 0 : 180; return clampN(u, 12, 168);
}

/* ---- drawing: the slanted L and the checker (round 3) ---- */
function chkPos(w) { return [FG.sx + w.cf[0] * FG.sw, FG.sy + w.cf[1] * FG.sh]; }
function settleFit(w) {
  var v = chkPos(w), ok = dist(v, FG.Pv) <= 40 && Math.abs(angDiff(w.ang, FG.a)) <= 6;
  if (ok) { w.cf = SLF.slice(); w.ang = FG.a; if (!w.fit) { sfx.ok(); say(tr("mFits"), "good"); } w.fit = true; }
  else { w.fit = false; if (dist(v, FG.Pv) <= 70) say(tr("mTurnIt"), "info"); }
}
function turnBy(dg) { var w = S.w; w.ang = angDiff(w.ang + dg, 0); sfx.tick(); settleFit(w); }
function drawSlant(g, r, w, bw, bh) {
  var id = stepId(), pk = isPick(id), px = bw - 44 - 300, sx = 52, sy = 52, sw = (pk ? bw - 44 : px - 30) - sx, sh = bh - 104;
  var Pv = [sx + sw * SLF[0], sy + sh * SLF[1]], a = r.slant, AL = Math.min(230, sh * 0.56);
  FG = { sx: sx, sy: sy, sw: sw, sh: sh, Pv: Pv, a: a, px: px };
  if (!w.cf) w.cf = [0.09, 0.22];
  paperSheet(g, sx, sy, sw, sh);
  lShape(g, Pv, a, 1, { arm: AL, th: 44, fill: "#D7E6F7", op: 1, stroke: C.accent });
  pointDot(g, Pv, "P", { dx: -28, dy: -18, anchor: "end" });
  var v = chkPos(w), tip1 = polar(v, 150, w.ang);
  if (w.fit) rightAngleMark(g, Pv, polar(Pv, 100, a), polar(Pv, 100, a + 90), 46, C.good);
  else if (dist(v, Pv) <= 70) gapWedge(g, v, w.ang + 90, a + 90, 120);
  checkerDraw(g, v, w.ang, 1);
  if (!pk && !S.closed) {
    var h1 = grp(g, { "data-drag": "chk" }); el("circle", { cx: v[0], cy: v[1], r: 44, fill: "transparent" }, h1); el("circle", { cx: v[0], cy: v[1], r: 14, fill: C.purple, stroke: "#fff", "stroke-width": 3 }, h1);
    var h2 = grp(g, { "data-drag": "rot" }); el("circle", { cx: tip1[0], cy: tip1[1], r: 44, fill: "transparent" }, h2);
    el("circle", { cx: tip1[0], cy: tip1[1], r: 32, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, h2); el("circle", { cx: tip1[0], cy: tip1[1], r: 18, fill: "#fff", stroke: C.purple, "stroke-width": 5 }, h2);
  }
  if (!pk) {
    pill2(g, px, 52, 300, 64, tr(w.fit ? "vFit" : "notYet"), { size: "micro", fill: w.fit ? C.goodPale : "#fff", stroke: w.fit ? C.good : C.hair, ink: w.fit ? C.goodDark : C.inkSoft });
    mkIconBtn(g, "turnL", "Turn left", px, 134, 300, 104, function (gg, x0, y0, col) { turnIcon(gg, x0, y0, col, false, 0.95); }, tr("turnL"), function () { turnBy(-10); }, { kind: "primary", size: "prompt", disabled: S.closed });
    mkIconBtn(g, "turnR", "Turn right", px, 250, 300, 104, function (gg, x0, y0, col) { turnIcon(gg, x0, y0, col, true, 0.95); }, tr("turnR"), function () { turnBy(10); }, { kind: "primary", size: "prompt", disabled: S.closed });
  }
}

/* ---- drawing: the dot grid (rounds 4 and 5) ---- */
function drawGrid(g, r, w, bw, bh) {
  var id = stepId(), pk = isPick(id), cfg = gcfg(id), px = bw - 44 - 300, sx = 52, sy = 52, sw = (pk ? bw - 44 : px - 30) - sx, sh = bh - 104;
  var s = Math.min((sw - 110) / (cfg.cols - 1), (sh - 110) / (cfg.rows - 1)), gx0 = sx + (sw - (cfg.cols - 1) * s) / 2, gy0 = sy + (sh - (cfg.rows - 1) * s) / 2, c, q;
  function at(p) { return [gx0 + p[0] * s, gy0 + p[1] * s]; }
  FG = { cols: cfg.cols, rows: cfg.rows, s: s, gx0: gx0, gy0: gy0, A: cfg.A, B: cfg.B };
  var list = foundOf(w, id), Ap = at(cfg.A), Bp = at(cfg.B);
  paperSheet(g, sx, sy, sw, sh);
  for (c = 0; c < cfg.cols; c++) for (q = 0; q < cfg.rows; q++) { var rel = relOf(cfg, c, q); if (rel !== "A" && rel !== "B") el("circle", { cx: gx0 + c * s, cy: gy0 + q * s, r: 8, fill: "#8A97AC" }, g); }
  gline(g, Ap, Bp, C.accentDark, 8);
  list.forEach(function (k) {
    var p = at(k.split(",").map(Number));
    gline(g, Ap, p, C.good, 8);
    if (r.ang === "R") rightAngleMark(g, Ap, Bp, p, 28, C.good);
    el("circle", { cx: p[0], cy: p[1], r: 14, fill: C.good, stroke: "#fff", "stroke-width": 3 }, g);
  });
  if (w.tap && !pk) {
    var tp = at(w.tap.k.split(",").map(Number)); gline(g, Ap, tp, C.coral, 5, "2 10");
    el("path", { d: "M" + (tp[0] - 11) + " " + (tp[1] - 11) + " l22 22 M" + (tp[0] + 11) + " " + (tp[1] - 11) + " l-22 22", stroke: C.coral, "stroke-width": 6, "stroke-linecap": "round" }, g);
  }
  var slanted = cfg === GS;
  pointDot(g, Ap, "A", slanted ? { r: 15, dx: 18, dy: -20 } : { r: 15, dx: -14, dy: -24, anchor: "end" }); pointDot(g, Bp, "B", slanted ? { r: 15, dx: -18, dy: 46, anchor: "end" } : { r: 15, dx: 14, dy: -24 });
  if (!pk) pill2(g, px, 52, 300, 64, tr("found", { n: list.length }), { size: "micro", fill: list.length ? C.goodPale : "#fff", stroke: list.length ? C.good : C.hair, ink: list.length ? C.goodDark : C.inkSoft });
}
function tapDot(x, y) {
  var w = S.w, r = roundOf(), id = stepId(), cfg = gcfg(id), s = FG.s, best = null, bd = 1e9, c, q;
  for (c = 0; c < cfg.cols; c++) for (q = 0; q < cfg.rows; q++) { var dd = dist([FG.gx0 + c * s, FG.gy0 + q * s], [x, y]); if (dd < bd) { bd = dd; best = [c, q]; } }
  if (!best || bd > s * 0.62) return;
  var rel = relOf(cfg, best[0], best[1]), key = best[0] + "," + best[1], list = foundOf(w, id), S_ = r.ang === "S";
  if (rel === "A") { nudge(tr("mIsA")); return; } if (rel === "B") { nudge(tr("mIsB")); return; }
  if (rel === r.ang) { if (list.indexOf(key) >= 0) { nudge(tr("mAlready")); return; } list.push(key); w.tap = null; sfx.pop(); say(tr(S_ ? "mWayS" : "mWayR"), "good"); }
  else { w.tap = { k: key }; nudge(tr(S_ ? "mNotS" : "mNotR")); }
}

/* ---- drawing: the classroom (round 6) ---- */
function drawClass(g, r, w, bw, bh) {
  var id = stepId(), pk = isPick(id), pw = 240, px = bw - 44 - pw, sx = 52, sy = 52, sw = (pk ? bw - 44 : px - 30) - sx, sh = bh - 104;
  var sc = classScene(sx, sy, sw, sh), cs = sc.corners, i;
  var trayY = 196, trayH = Math.min(230, bh - 44 - trayY);
  FG = { corners: cs.map(function (k) { return { v: k.v, right: k.right }; }), px: px };
  if (!w.chk) w.chk = [px + 40, trayY + 36];
  paperSheet(g, sx, sy, sw, sh);
  gline(g, sc.P([20, 352]), sc.P([980, 352]), "#CFC8B4", 4);
  sc.items.forEach(function (it) {
    el("path", { d: pathOf(it.pts.map(sc.P)), fill: it.fill, stroke: C.ink, "stroke-width": 4, "stroke-linejoin": "round" }, g);
    if (it.pane) { gline(g, sc.P([465, 30]), sc.P([465, 190]), C.ink, 4); gline(g, sc.P([390, 110]), sc.P([540, 110]), C.ink, 4); }
  });
  cs.forEach(function (k, j) {
    if (w.tested[j] == null) el("circle", { cx: k.v[0], cy: k.v[1], r: 22, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round", "pointer-events": "none" }, g);
    else {   /* the verdict badge sits just outside the corner */
      var bis = unitP(mulP(addP(unitP(subP(k.n1, k.v)), unitP(subP(k.n2, k.v))), -1)), b = addP(k.v, mulP(bis, 40)), good = w.tested[j] === 1;
      el("circle", { cx: b[0], cy: b[1], r: 20, fill: good ? C.good : C.coral, stroke: "#fff", "stroke-width": 3, "pointer-events": "none" }, g);
      if (good) tickMark(g, b[0], b[1] + 1, 17, "#fff"); else el("path", { d: "M" + (b[0] - 8) + " " + (b[1] - 8) + " l16 16 M" + (b[0] + 8) + " " + (b[1] - 8) + " l-16 16", stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round" }, g);
    }
  });
  if (!pk) {
    el("rect", { x: px, y: trayY, width: pw, height: trayH, rx: 22, fill: "none", stroke: C.hair, "stroke-width": 4, "stroke-dasharray": "10 10" }, g);
    pill2(g, px, 52, pw, 64, tr("tested", { n: Object.keys(w.tested).length }), { size: "micro" });
    var lastv = w.last == null ? -1 : w.last;
    pill2(g, px, 124, pw, 64, lastv < 0 ? tr("none") : tr(lastv ? "vFit" : "vOut"), { size: "micro", fill: lastv === 1 ? C.goodPale : lastv === 0 ? C.warmPale : "#fff", stroke: lastv === 1 ? C.good : lastv === 0 ? C.coral : C.hair, ink: lastv === 1 ? C.goodDark : lastv === 0 ? C.coralDark : C.inkSoft });
    var v = w.at >= 0 && cs[w.at] ? cs[w.at].v : w.chk, k = w.at >= 0 && cs[w.at] ? cs[w.at] : null, a1 = k ? k.a1 : 0, sg = k ? k.sg : 1;
    if (k && !k.right) gapWedge(g, v, a1 + 90 * sg, k.a2, 110);
    var ends = checkerDraw(g, v, a1, sg);
    if (k && k.right) rightAngleMark(g, v, ends.e1, ends.e2, 46, C.good);
    if (!S.closed) {
      var h = grp(g, { "data-drag": "chk" }); el("circle", { cx: v[0], cy: v[1], r: 50, fill: "transparent" }, h); el("circle", { cx: v[0], cy: v[1], r: 15, fill: C.purple, stroke: "#fff", "stroke-width": 3 }, h);
    }
  }
}
function settleClass(w) {
  var cs = FG.corners, best = -1, bd = 80, i;
  for (i = 0; i < cs.length; i++) { var dd = dist(w.chk, cs[i].v); if (dd < bd) { bd = dd; best = i; } }
  w.at = best;
  if (best < 0) return;
  var ok = cs[best].right ? 1 : 0; w.tested[best] = ok; w.last = ok; w.chk = cs[best].v.slice();
  sfx.pop(); say(tr(ok ? "mCorFit" : "mCorOut"), ok ? "good" : "info");
}

/* ---- the engine ---- */
function rightsOf() { return classScene(0, 0, 1000, 380).corners.filter(function (k) { return k.right; }).length; }
function truthPick(r, id) {
  if (id === "pickP") return tr("oNoOut"); if (id === "pickH") return "2"; if (id === "pickQ") return tr("oQuarter"); if (id === "pickT") return tr("oAlways");
  if (id === "pickC") return String(rightsOf()); return String(waysOf(GH, r.ang).length);
}
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    if (isFold(r)) return { th: r.th0, fa: 0, t0: 0, drag: false, stale: false };
    if (r.kind === "slant") return { cf: null, ang: 0, fit: false, mode: "", off: [0, 0] };
    if (r.kind === "grid") return { found: [], found2: [], tap: null };
    return { chk: null, at: -1, tested: {}, last: null, mode: "", off: [0, 0] };
  },
  task: function (r, id) {
    if (id === "pickP") return tr("tPredict"); if (id === "fold") return tr(r.kind === "fold1" ? "tFold" : "tFold2");
    if (id === "pickH") return tr("tHow"); if (id === "pickQ") return tr("tQuarter"); if (id === "fit") return tr("tFit"); if (id === "pickT") return tr("tTurned");
    if (id === "join") return tr(r.ang === "S" ? "tJoinS" : "tJoinR"); if (id === "pickN") return tr(r.ang === "S" ? "tCountS" : "tCountR");
    if (id === "again") return tr(r.ang === "S" ? "tAgainS" : "tAgainR"); if (id === "class") return tr("tClass"); return tr("tCountC");
  },
  say: function (r, id) { return isPick(id) ? tr("sayPick") : id === "fold" ? tr("sayFold") : id === "fit" ? tr("sayFit") : id === "class" ? tr("sayClass") : tr("sayJoin"); },
  ready: function (r, id, w) {
    if (id === "fold") return !!w.fa && foldT(w) >= 1 && !w.stale;
    if (id === "fit") return !!w.fit;
    if (id === "join") return w.found.length >= 2;
    if (id === "again") return w.found2.length >= 1;
    if (id === "class") return Object.keys(w.tested).length >= 6;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "fold") { if (creaseEq(w)) return null; w.stale = true; return { kind: "gap" }; }
    if (id === "again") return w.found2.length >= waysOf(GS, r.ang).length ? null : { kind: "missing" };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "fold") { w.th = 90; w.fa = 1; w.t0 = now() - 2000; w.stale = false; w.drag = false; }
    if (id === "fit") { w.cf = SLF.slice(); w.ang = r.slant; w.fit = true; }
    if (id === "join") w.found = waysOf(GH, r.ang);
    if (id === "again") w.found2 = waysOf(GS, r.ang);
    if (id === "class") { var cs = classScene(0, 0, 1000, 380).corners; cs.forEach(function (k, j) { w.tested[j] = k.right ? 1 : 0; }); w.last = 1; w.at = -1; }
  },
  pick: function (r, id) {
    if (id === "pickP") return { opts: [tr("oYesFit"), tr("oNoOut")], ans: tr("oNoOut") };
    if (id === "pickH") return { opts: ["3", "2", "4"], ans: "2" };
    if (id === "pickQ") return { opts: [tr("oHalf"), tr("oQuarter"), tr("oThreeQ")], ans: tr("oQuarter") };
    if (id === "pickT") return { opts: [tr("oAlways"), tr("oNoUp"), tr("oSometimes")], ans: tr("oAlways") };
    if (id === "pickC") return { opts: ["3", "4", "5"], ans: String(rightsOf()) };
    return { opts: r.opts, ans: String(waysOf(GH, r.ang).length) };
  },
  truth: function (r) {
    if (isFold(r)) return r.kind === "fold1" ? "2" : tr("oQuarter");
    if (r.kind === "slant") return tr("oAlways");
    if (r.kind === "grid") return String(waysOf(GH, r.ang).length) + " / " + String(waysOf(GS, r.ang).length);
    return String(rightsOf());
  },
  msg: function (r, id, kind) {
    if (isPick(id)) {
      if (kind === "right") return tr({ pickP: "rPickP", pickH: "rHow", pickQ: "rQuarter", pickT: "rTurned", pickN: "rCount", pickC: "rCount" }[id]);
      return tr(kind === "ans" ? "ansPick" : "missPick");
    }
    if (id === "fold") return tr(kind === "right" ? (r.kind === "fold1" ? "rFold" : "rFold2") : kind === "ans" ? "ansFold" : "missFold");
    if (id === "fit") return tr("rFit"); if (id === "class") return tr("rClass");
    if (id === "join") return tr("rJoin");
    return tr(kind === "right" ? "rAll" : kind === "ans" ? "ansAll" : "missAll");
  },
  hints: function (r, id) {
    if (id === "pickP") return [tr("hF1"), tr("hP2"), tr("hP3")];
    if (id === "fold") return r.kind === "fold1" ? [tr("hF1"), tr("hF2"), tr("hF3")] : [tr("hG1"), tr("hG2"), tr("hG3")];
    if (id === "pickH") return [tr("hH1"), tr("hH2"), tr("hH3")];
    if (id === "pickQ") return [tr("hQ1"), tr("hQ2"), tr("hQ3")];
    if (id === "fit") return [tr("hT1"), tr("hT2"), tr("hT3")];
    if (id === "pickT") return [tr("hU1"), tr("hU2"), tr("hU3")];
    if (id === "join" || id === "again") return r.ang === "S" ? [tr("hJ1"), tr("hJ2"), tr("hJ3")] : [tr("hK1"), tr("hK2"), tr("hK3")];
    if (id === "pickN") return [tr("hN1"), tr("hN2"), tr("hN3")];
    if (id === "class") return [tr("hC1"), tr("hC2"), tr("hC3")];
    return [tr("hD1"), tr("hD2"), tr("hD3")];
  },
  working: function (r) {
    if (r.kind === "fold1") return [tr("wA"), tr("wB")];
    if (r.kind === "fold2") return [tr("wC"), tr("wD")];
    if (r.kind === "slant") return [tr("wE"), tr("wF")];
    if (r.kind === "grid") return [tr(r.ang === "S" ? "wG" : "wH")];
    return [tr("wF"), tr("wI")];
  },
  snap: function (r, w, id) {
    if (isFold(r)) return { creaseUpAngleDeg: Math.round(w.th), folded: !!w.fa, armsOverlap: !!w.fa && creaseEq(w) };
    if (r.kind === "slant") return { checkerFits: !!w.fit };
    if (r.kind === "grid") return { waysFound: foundOf(w, id).length, waysFoundFirstGrid: w.found.length, waysFoundSlantGrid: w.found2.length };
    return { cornersTested: Object.keys(w.tested).length, rightAnglesFound: Object.keys(w.tested).filter(function (k) { return w.tested[k] === 1; }).length };
  },
  solve: function (r, id, w) {
    if (id === "fold" || id === "fit" || id === "again" || id === "class") this.reveal(r, id, w);
    if (id === "join") w.found = waysOf(GH, r.ang).slice(0, 2);
  },
  wrong: function (r, id, w) {
    if (id === "fold") { w.th = r.kind === "fold1" ? 60 : 110; w.fa = 1; w.t0 = now() - 2000; w.stale = false; }
    if (id === "again") w.found2 = waysOf(GS, r.ang).slice(0, 1);
  },
  introArt: function (g, x, y, w, h) { var O = [x + w / 2, y + h * 0.78]; gline(g, [x + 60, O[1]], [x + w - 60, O[1]], C.accentDark, 8); gline(g, O, polar(O, 170, -90), C.purple, 7); rightAngleMark(g, O, polar(O, 100, 0), polar(O, 100, -90), 40, C.good); pointDot(g, O, "O", { dx: 0, dy: 44, anchor: "middle" }); },
  pointer: function (kind, x, y, name, moved) {
    var r = roundOf(), w = S.w, id = stepId(), pt = [x, y];
    if (isFold(r)) {
      if (id !== "fold") return;
      if (kind === "down" && name === "crease") { if (w.fa) { nudge(tr("mUnfoldFirst")); return; } w.drag = true; }
      else if (kind === "move" && w.drag) w.th = creaseAt(x, y);
      else if (kind === "up" || kind === "cancel") { if (w.drag) { w.drag = false; if (creaseEq(w)) { w.th = 90; sfx.tick(); } } }
    } else if (r.kind === "slant") {
      if (id !== "fit") return;
      if (kind === "down" && (name === "chk" || name === "rot")) { w.mode = name; if (name === "chk") { var v0 = chkPos(w); w.off = [pt[0] - v0[0], pt[1] - v0[1]]; } }
      else if (kind === "move" && w.mode === "chk") { var nx = clampN(x - w.off[0], FG.sx + 10, FG.sx + FG.sw - 10), ny = clampN(y - w.off[1], FG.sy + 10, FG.sy + FG.sh - 10); w.cf = [(nx - FG.sx) / FG.sw, (ny - FG.sy) / FG.sh]; w.fit = false; }
      else if (kind === "move" && w.mode === "rot") { w.ang = angOf(chkPos(w), pt); w.fit = false; }
      else if (kind === "up" || kind === "cancel") { if (w.mode) { w.mode = ""; settleFit(w); } }
    } else if (r.kind === "grid") {
      if (kind === "up" && !moved && name === "" && (id === "join" || id === "again")) tapDot(x, y);
    } else if (id === "class") {
      if (kind === "down" && name === "chk") { w.mode = "chk"; var cv = w.at >= 0 && FG.corners[w.at] ? FG.corners[w.at].v : w.chk; w.off = [pt[0] - cv[0], pt[1] - cv[1]]; w.at = -1; }
      else if (kind === "move" && w.mode === "chk") w.chk = [clampN(x - w.off[0], 40, 1472 - 40), clampN(y - w.off[1], 40, 560)];
      else if (kind === "up" || kind === "cancel") { if (w.mode) { w.mode = ""; settleClass(w); } }
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w;
    if (isFold(r)) drawFold(g, r, w, bw, bh); else if (r.kind === "slant") drawSlant(g, r, w, bw, bh); else if (r.kind === "grid") drawGrid(g, r, w, bw, bh); else drawClass(g, r, w, bw, bh);
  },
  geo: function () { return JSON.parse(JSON.stringify(FG)); },
  pillKeys: (function () {
    var o = {}; ["sayPick", "sayFold", "sayFit", "sayJoin", "sayClass", "mFoldEq", "mFoldGap", "mUnfoldFirst", "mFits", "mTurnIt", "mWayS", "mWayR", "mNotS", "mNotR", "mAlready", "mIsA", "mIsB", "mCorFit", "mCorOut",
      "rPickP", "rFold", "rFold2", "rHow", "rQuarter", "rFit", "rTurned", "rJoin", "rAll", "rCount", "rClass", "missPick", "missFold", "missAll", "ansFold", "ansPick", "ansAll",
      "hF1", "hF2", "hF3", "hP2", "hP3", "hH1", "hH2", "hH3", "hG1", "hG2", "hG3", "hQ1", "hQ2", "hQ3", "hT1", "hT2", "hT3", "hU1", "hU2", "hU3", "hJ1", "hJ2", "hJ3", "hK1", "hK2", "hK3", "hN1", "hN2", "hN3", "hC1", "hC2", "hC3", "hD1", "hD2", "hD3"].forEach(function (k) { o[k] = 0; });
    return o;
  })()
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "fold_a_right_angle" });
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
