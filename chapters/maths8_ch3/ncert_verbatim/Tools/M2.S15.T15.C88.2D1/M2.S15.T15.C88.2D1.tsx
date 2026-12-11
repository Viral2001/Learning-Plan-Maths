// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch7_viral_newtools/class8_ch3_column_regrouping_board.html ("Column Regrouping Board", M2.S15.T15.C88.2D1; the HTML's own id was class8_ch3_column_regrouping_board).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S15.T15.C88.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Column Regrouping Board board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Column Regrouping Board"></svg>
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
/* Column Regrouping Board · M2.S15.T15.C88.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 3 A Story of Numbers.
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
var TOOL_ID = "M2.S15.T15.C88.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch3:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Column Regrouping Board
// KEY: column_regrouping_board
// PICS: hero_column_regroup

/* NCERT Ganita Prakash Grade 8 ch 3 "A Story of Numbers", Adding and Multiplying with a Base (slot M2.S15.T15.C88.2D1).
   Learning object: a counting board with five landmark columns (10000, 1000, 100, 10, 1). Adding = counters of both numbers in the same
   columns, then ten counters in a column are traded for one in the next column to the left. Multiplying by 10 = every counter moves one column left.
   Six cards: show 3426 · 87+78 · 9608+507 · 1080+46 · 522x10 · why never more than 9 counters. */
Object.assign(STR, {
  title: ["Column Regrouping Board", "स्तंभ पुनःसमूहन पट्ट", "સ્તંભ પુનઃસમૂહન પટ્ટ"],
  blurb: ["Put counters in columns. Trade 10 for 1.", "स्तंभों में गोटियाँ रखो। 10 के बदले 1 लो।", "સ્તંભમાં ગોટી મૂકો. 10 ના બદલે 1 લો."],
  finishTitle: ["Adding and multiplying by regrouping", "पुनःसमूहन से जोड़ना और गुणा", "પુનઃસમૂહનથી સરવાળો અને ગુણાકાર"],
  cn0: ["ten-thousands", "दस हज़ार", "દસ હજાર"], cn1: ["thousands", "हज़ार", "હજાર"], cn2: ["hundreds", "सैकड़ा", "શતક"], cn3: ["tens", "दहाई", "દશક"], cn4: ["ones", "इकाई", "એકમ"],
  tRead: ["Show {n} on the board. Tap a column to add a counter.", "पट्ट पर {n} दिखाओ। गोटी जोड़ने के लिए स्तंभ पर दबाओ।", "પટ્ટ પર {n} બતાવો. ગોટી ઉમેરવા સ્તંભ પર ટેપ કરો."],
  tAdd: ["Place {a} in blue and {b} in orange.", "{a} को नीले और {b} को नारंगी रंग में रखो।", "{a} વાદળી અને {b} નારંગી રંગમાં મૂકો."],
  tRegroup: ["Tap a highlighted column, then press Regroup.", "चिह्नित स्तंभ चुनो, फिर पुनःसमूहन दबाओ।", "ચિહ્નિત સ્તંભ પસંદ કરો, પછી પુનઃસમૂહન દબાવો."],
  tShift: ["Multiply {a} by 10. Shift every counter one column left.", "{a} को 10 से गुणा करो। हर गोटी को एक स्तंभ बाईं ओर खिसकाओ।", "{a} ને 10 વડે ગુણો. દરેક ગોટીને એક સ્તંભ ડાબે ખસેડો."],
  tExplore: ["Tap the ones column to add counters. What happens at 10?", "इकाई स्तंभ पर दबाकर गोटियाँ जोड़ो। 10 होने पर क्या होता है?", "એકમ સ્તંભ પર ટેપ કરીને ગોટી ઉમેરો. 10 થાય ત્યારે શું થાય?"],
  tPRead: ["What number does the board show?", "पट्ट पर कौन-सी संख्या है?", "પટ્ટ પર કઈ સંખ્યા છે?"],
  tPSum: ["What is {a} + {b}? Read the board.", "{a} + {b} कितना है? पट्ट से पढ़ो।", "{a} + {b} કેટલા થાય? પટ્ટ પરથી વાંચો."],
  tPTimes: ["What number does the board read now?", "अब पट्ट पर कौन-सी संख्या है?", "હવે પટ્ટ પર કઈ સંખ્યા છે?"],
  tPWhy: ["Why does a column never keep more than 9 counters?", "एक स्तंभ में 9 से ज़्यादा गोटियाँ क्यों नहीं रहतीं?", "એક સ્તંભમાં 9 થી વધુ ગોટી કેમ નથી રહેતી?"],
  oTen: ["Ten become one", "दस का एक बन जाता है", "દસનો એક બની જાય છે"], oFull: ["The column is full", "स्तंभ भर जाता है", "સ્તંભ ભરાઈ જાય છે"], oGone: ["Counters vanish", "गोटियाँ गुम", "ગોટી ગાયબ"],
  regroup: ["Regroup", "पुनःसमूहन", "પુનઃસમૂહન"], shiftL: ["← Shift left", "← खिसकाओ", "← ખસેડો"], legC: ["Green: traded in", "हरी: बदलकर आई", "લીલી: બદલાઈને આવી"],
  sayRead: ["Tap a column to add a counter.", "गोटी जोड़ने के लिए स्तंभ पर दबाओ।", "ગોટી ઉમેરવા સ્તંભ પર ટેપ કરો."],
  sayAdd: ["Pick a colour, then tap a column.", "रंग चुनो, फिर स्तंभ पर दबाओ।", "રંગ પસંદ કરો, પછી સ્તંભ પર ટેપ કરો."],
  sayRegroup: ["Tap a highlighted column, then Regroup.", "चिह्नित स्तंभ चुनो, फिर पुनःसमूहन।", "ચિહ્નિત સ્તંભ પસંદ કરો, પછી પુનઃસમૂહન."],
  sayShift: ["Tap a column, then press Shift.", "स्तंभ चुनो, फिर खिसकाओ दबाओ।", "સ્તંભ પસંદ કરો, પછી ખસેડો દબાવો."],
  sayExplore: ["Tap the ones column again and again.", "इकाई स्तंभ पर बार-बार दबाओ।", "એકમ સ્તંભ પર વારંવાર ટેપ કરો."],
  sayPick: ["Look at the board. Pick an answer.", "पट्ट देखो। उत्तर चुनो।", "પટ્ટ જુઓ. જવાબ પસંદ કરો."],
  mFull: ["This column is full.", "यह स्तंभ भर गया है।", "આ સ્તંભ ભરાઈ ગયો છે."],
  mNoSel: ["Tap a highlighted column first.", "पहले चिह्नित स्तंभ चुनो।", "પહેલાં ચિહ્નિત સ્તંભ પસંદ કરો."],
  mLow: ["That column has fewer than 10.", "इस स्तंभ में 10 से कम हैं।", "આ સ્તંભમાં 10 થી ઓછી છે."],
  mEdge: ["No column to the left of this one.", "इसके बाईं ओर कोई स्तंभ नहीं है।", "આની ડાબે કોઈ સ્તંભ નથી."],
  mEmpty: ["That column has no counters.", "इस स्तंभ में गोटी नहीं है।", "આ સ્તંભમાં ગોટી નથી."],
  mTapFirst: ["Tap a column first.", "पहले एक स्तंभ चुनो।", "પહેલાં એક સ્તંભ પસંદ કરો."],
  mTrade: ["10 became 1 in the {c} column.", "10 से 1 बना, {c} स्तंभ में।", "10 માંથી 1 બન્યું, {c} સ્તંભમાં."],
  mShift: ["Moved to the {c} column.", "{c} स्तंभ में खिसका।", "{c} સ્તંભમાં ખસેડ્યું."],
  mTen: ["Ten counters! Press Regroup.", "दस गोटियाँ! पुनःसमूहन दबाओ।", "દસ ગોટી! પુનઃસમૂહન દબાવો."],
  rPlace1: ["{n} is on the board!", "{n} पट्ट पर है!", "{n} પટ્ટ પર છે!"],
  rPlace2: ["Both numbers are on the board!", "दोनों संख्याएँ पट्ट पर हैं!", "બંને સંખ્યાઓ પટ્ટ પર છે!"],
  rRegroup: ["Every column has 9 or fewer. Well done!", "हर स्तंभ में 9 या कम हैं। शाबाश!", "દરેક સ્તંભમાં 9 કે ઓછી છે. શાબાશ!"],
  rShift: ["Every counter moved one column left.", "हर गोटी एक स्तंभ बाईं ओर खिसक गई।", "દરેક ગોટી એક સ્તંભ ડાબે ખસી."],
  rExplore: ["At 10, a column trades for 1.", "10 होने पर स्तंभ 1 से बदल जाता है।", "10 થાય ત્યારે સ્તંભ 1 થી બદલાય છે."],
  rRead: ["Right! The board reads {n}.", "सही! पट्ट पर {n} है।", "સાચું! પટ્ટ પર {n} છે."],
  rWhy: ["Right! Ten are always traded for one.", "सही! दस का हमेशा एक बनता है।", "સાચું! દસનો હંમેશાં એક બને છે."],
  missPlace: ["Check the {c} column. Count again.", "{c} स्तंभ जाँचो। फिर गिनो।", "{c} સ્તંભ તપાસો. ફરી ગણો."],
  missRegroup: ["Trade until every column has 9 or less.", "हर स्तंभ में 9 या कम होने तक बदलो।", "દરેક સ્તંભમાં 9 કે ઓછી થાય ત્યાં સુધી બદલો."],
  missShift: ["Undone. The {c} column was missed.", "वापस। {c} स्तंभ छूट गया।", "પાછું. {c} સ્તંભ રહી ગયો."],
  missRead: ["Check each column: count × landmark.", "हर स्तंभ देखो: गोटियाँ × पड़ाव।", "દરેક સ્તંભ જુઓ: ગોટી × પડાવ."],
  missWhy: ["Think: what happens at 10 counters?", "सोचो: 10 गोटियाँ होने पर क्या होता है?", "વિચારો: 10 ગોટી થાય ત્યારે શું થાય?"],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansPlace: ["Here are the numbers on the board.", "संख्याएँ पट्ट पर रख दी गई हैं।", "સંખ્યાઓ પટ્ટ પર મૂકી દીધી છે."],
  ansRegroup: ["All the columns are traded.", "सब स्तंभ बदल दिए गए।", "બધા સ્તંભ બદલી દીધા."],
  ansShift: ["Every counter is shifted one column left.", "हर गोटी एक स्तंभ बाएँ खिसका दी।", "દરેક ગોટી એક સ્તંભ ડાબે ખસેડી."],
  hPl1: ["Which column does each digit go in?", "हर अंक किस स्तंभ में जाएगा?", "દરેક અંક કયા સ્તંભમાં જશે?"],
  hPl2: ["Tap a column as many times as its digit.", "स्तंभ पर अंक जितनी बार दबाओ।", "સ્તંભ પર અંક જેટલી વાર ટેપ કરો."],
  hPl3: ["Ones: {a} blue and {b} orange.", "इकाई: {a} नीली और {b} नारंगी।", "એકમ: {a} વાદળી અને {b} નારંગી."],
  hPl3a: ["Ones column: put {a} counters.", "इकाई स्तंभ में {a} गोटियाँ रखो।", "એકમ સ્તંભમાં {a} ગોટી મૂકો."],
  hRg1: ["Count the counters in each column.", "हर स्तंभ की गोटियाँ गिनो।", "દરેક સ્તંભની ગોટી ગણો."],
  hRg2: ["A highlighted column has 10 or more.", "चिह्नित स्तंभ में 10 या ज़्यादा हैं।", "ચિહ્નિત સ્તંભમાં 10 કે વધુ છે."],
  hRg3: ["Trade 10 for 1 in the next column left.", "10 के बदले बाएँ अगले स्तंभ में 1 लो।", "10 ના બદલે ડાબા આગળના સ્તંભમાં 1 લો."],
  hSh1: ["Each counter goes up one landmark.", "हर गोटी एक पड़ाव ऊपर जाती है।", "દરેક ગોટી એક પડાવ ઉપર જાય છે."],
  hSh2: ["Start with the leftmost counters.", "सबसे बाईं गोटियों से शुरू करो।", "સૌથી ડાબી ગોટીથી શરૂ કરો."],
  hSh3: ["Tap a column, then Shift. Do every column.", "स्तंभ चुनो, फिर खिसकाओ। हर स्तंभ करो।", "સ્તંભ પસંદ કરો, પછી ખસેડો. દરેક સ્તંભ કરો."],
  hEx1: ["Tap the ones column and keep counting.", "इकाई स्तंभ पर दबाते हुए गिनते रहो।", "એકમ સ્તંભ પર ટેપ કરતાં ગણતા રહો."],
  hEx2: ["Watch the column when it reaches 10.", "10 होने पर स्तंभ को देखो।", "10 થાય ત્યારે સ્તંભને જુઓ."],
  hEx3: ["Tap the highlighted column, then Regroup.", "चिह्नित स्तंभ चुनो, फिर पुनःसमूहन दबाओ।", "ચિહ્નિત સ્તંભ પસંદ કરો, પછી પુનઃસમૂહન દબાવો."],
  hPk1: ["Look at the counters in each column.", "हर स्तंभ की गोटियाँ देखो।", "દરેક સ્તંભની ગોટી જુઓ."],
  hPk2: ["Count × landmark is each column's value.", "गोटियाँ × पड़ाव = स्तंभ का मान।", "ગોટી × પડાવ = સ્તંભની કિંમત."],
  hPw1: ["What happened when a column hit 10?", "स्तंभ में 10 होने पर क्या हुआ?", "સ્તંભમાં 10 થયા ત્યારે શું થયું?"],
  hPw2: ["How many counters trade for 1?", "कितनी गोटियों के बदले 1 मिलती है?", "કેટલી ગોટીના બદલે 1 મળે?"],
  wRead1: ["Each digit is the counters in its column.", "हर अंक अपने स्तंभ की गोटियों की संख्या है।", "દરેક અંક તેના સ્તંભની ગોટીની સંખ્યા છે."],
  wCnt: ["Counters from the left: {c}", "बाईं ओर से गोटियाँ: {c}", "ડાબેથી ગોટી: {c}"],
  wAdd1: ["Before trading: {c}", "बदलने से पहले: {c}", "બદલતાં પહેલાં: {c}"],
  wAdd2: ["Trade 10 for 1 in the next column left.", "बाएँ अगले स्तंभ में 10 के बदले 1 लो।", "ડાબા આગળના સ્તંભમાં 10 ના બદલે 1 લો."],
  wAdd3: ["After trading: {c}. The sum is {s}.", "बदलने के बाद: {c}। योग {s} है।", "બદલ્યા પછી: {c}. સરવાળો {s} છે."],
  wTimes: ["Every counter moves one column left.", "हर गोटी एक स्तंभ बाईं ओर जाती है।", "દરેક ગોટી એક સ્તંભ ડાબે જાય છે."],
  wWhy1: ["10 counters in a column become 1 in the next.", "स्तंभ की 10 गोटियाँ अगले स्तंभ में 1 बन जाती हैं।", "સ્તંભની 10 ગોટી આગળના સ્તંભમાં 1 બની જાય છે."],
  wWhy2: ["So a column never keeps more than 9.", "इसलिए स्तंभ में 9 से ज़्यादा नहीं रहतीं।", "એટલે સ્તંભમાં 9 થી વધુ રહેતી નથી."]
});

var LM = [10000, 1000, 100, 10, 1], CAP = 20, PEN = { a: C.accent, b: C.coral, c: C.good };
var RR = [
  { kind: "read", A: 3426, B: 0, steps: ["place", "pick"] },
  { kind: "add", A: 87, B: 78, steps: ["place", "regroup", "pick"] },
  { kind: "add", A: 9608, B: 507, steps: ["place", "regroup", "pick"] },
  { kind: "add", A: 1080, B: 46, steps: ["place", "regroup", "pick"] },
  { kind: "times", A: 522, B: 0, steps: ["shift", "pick"] },
  { kind: "why", A: 0, B: 0, steps: ["explore", "pick"] }
];
var CG = { cols: [], sy: 44, sh: 400 };
function digs(n) { return LM.map(function (m) { return Math.floor(n / m) % 10; }); }   /* five digits, left (10000s) to right (1s) */
function fresh() { return [[], [], [], [], []]; }
function fillN(cols, n, pen) { digs(n).forEach(function (d, c) { for (var i = 0; i < d; i++) cols[c].push(pen); }); }
function cnt(cols, pen) { return cols.map(function (a) { return a.filter(function (p) { return !pen || p === pen; }).length; }); }
function valOf(cols) { return cols.reduce(function (s, a, c) { return s + a.length * LM[c]; }, 0); }
function target(r) { return r.kind === "times" ? r.A * 10 : r.kind === "add" ? r.A + r.B : r.A; }
function anyOver(w) { return w.cols.some(function (a) { return a.length >= 10; }); }
function colName(c) { return tr("cn" + c); }
function nudge(t) { sfx.miss(); say(t, "miss"); }   /* a refused tap: it must not use up a try or lose the first-time star */
function snapPush(w) { w.hist.push(JSON.stringify(w.cols)); if (w.hist.length > 80) w.hist.shift(); }
function undo() { var w = S.w; if (!w.hist.length) return; w.cols = JSON.parse(w.hist.pop()); w.sel = -1; w.fx = null; sfx.tick(); }
function tradeCol(w, c) { snapPush(w); w.cols[c].splice(0, 10); w.cols[c - 1].push("c"); w.fx = { c: c - 1, t: now() }; w.traded++; }
function normalise(w) { var c; for (c = 4; c >= 1; c--) while (w.cols[c].length >= 10) { w.cols[c].splice(0, 10); w.cols[c - 1].push("c"); w.traded++; } }
function doRegroup() {
  var w = S.w, c = w.sel;
  if (c < 0) { nudge(tr(anyOver(w) ? "mNoSel" : "mLow")); return; }
  if (w.cols[c].length < 10) { nudge(tr("mLow")); return; }
  if (c === 0) { nudge(tr("mEdge")); return; }
  tradeCol(w, c); sfx.fold(); say(tr("mTrade", { c: colName(c - 1) }), "good"); w.sel = w.cols[c].length >= 10 ? c : -1;
}
function doShift() {
  var w = S.w, c = w.sel;
  if (c < 0) { nudge(tr("mTapFirst")); return; }
  if (c === 0) { nudge(tr("mEdge")); return; }
  if (!w.cols[c].length) { nudge(tr("mEmpty")); return; }
  snapPush(w); w.cols[c - 1] = w.cols[c - 1].concat(w.cols[c]); w.cols[c] = []; w.shifts++; w.fx = null; w.sel = -1;
  sfx.fold(); say(tr("mShift", { c: colName(c - 1) }), "good");
}
function colAt(x, y) { var i; if (y < CG.sy || y > CG.sy + CG.sh) return -1; for (i = 0; i < CG.cols.length; i++) if (x >= CG.cols[i].x && x <= CG.cols[i].x + CG.cols[i].w) return i; return -1; }
function rot(a, k) { k = k % a.length; return a.slice(k).concat(a.slice(0, k)); }
function swapStr(s, i) { var a = s.split(""), t = a[i]; a[i] = a[i + 1]; a[i + 1] = t; return a.join(""); }
function pickOf(r) {   /* the answer buttons: computed from the numbers, the right one rotates with the card */
  var i = RR.indexOf(r), keys, list, ans;
  if (r.kind === "why") { keys = rot(["oTen", "oFull", "oGone"], 1 + (i % 2)); return { opts: keys.map(function (k) { return tr(k); }), ans: tr("oTen") }; }
  if (r.kind === "read") { var s = String(r.A); list = [s, swapStr(s, 1), swapStr(s, 0)]; }
  else if (r.kind === "add") { var t = r.A + r.B; list = [t, t - 10, t + 100].map(String); }
  else list = [r.A * 10, r.A, r.A * 100].map(String);
  ans = list[0]; list = rot(list, 1 + (i % 2)); return { opts: list, ans: ans };
}
function dotIcon(col) { return function (gg, cx, cy) { el("circle", { cx: cx, cy: cy, r: 17, fill: col, stroke: "#fff", "stroke-width": 3 }, gg); }; }
function cList(cols) { return cnt(cols).join(" · "); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var w = { cols: fresh(), pen: "a", sel: -1, hist: [], vals: false, traded: 0, shifts: 0, fx: null };
    if (r.kind === "times") fillN(w.cols, r.A, "a");
    return w;
  },
  onStep: function (r, id, w) { w.hist = []; w.sel = -1; w.fx = null; },
  task: function (r, id) {
    if (id === "place") return r.kind === "read" ? tr("tRead", { n: r.A }) : tr("tAdd", { a: r.A, b: r.B });
    if (id === "regroup") return tr("tRegroup");
    if (id === "shift") return tr("tShift", { a: r.A });
    if (id === "explore") return tr("tExplore");
    return r.kind === "read" ? tr("tPRead") : r.kind === "add" ? tr("tPSum", { a: r.A, b: r.B }) : r.kind === "times" ? tr("tPTimes") : tr("tPWhy");
  },
  say: function (r, id) { return id === "place" ? tr(r.kind === "read" ? "sayRead" : "sayAdd") : id === "regroup" ? tr("sayRegroup") : id === "shift" ? tr("sayShift") : id === "explore" ? tr("sayExplore") : tr("sayPick"); },
  ready: function (r, id, w) {
    if (id === "place") return cnt(w.cols, "a").some(Boolean) && (!r.B || cnt(w.cols, "b").some(Boolean));
    if (id === "regroup") return !anyOver(w);
    if (id === "shift") return w.shifts > 0;
    if (id === "explore") return w.traded > 0 && !anyOver(w) && w.cols.some(function (a) { return a.indexOf("c") >= 0; });
    return true;
  },
  judge: function (r, id, w) {
    var c, e, a, b, eb;
    if (id === "place") {
      e = digs(r.A); eb = digs(r.B); a = cnt(w.cols, "a"); b = cnt(w.cols, "b");
      for (c = 0; c < 5; c++) if (a[c] !== e[c] || b[c] !== eb[c]) return { c: c };
      return null;
    }
    if (id === "regroup") { e = digs(r.A + r.B); a = cnt(w.cols); for (c = 0; c < 5; c++) if (a[c] !== e[c]) return { c: c }; return null; }
    if (id === "shift") {
      e = digs(r.A * 10); a = cnt(w.cols); var bad = -1;
      for (c = 4; c >= 0; c--) if (a[c] > e[c]) { bad = c; break; }   /* the rightmost column still holding counters it should have passed on */
      if (bad < 0) for (c = 4; c >= 0; c--) if (a[c] !== e[c]) { bad = c; break; }
      if (bad < 0) return null;
      w.cols = fresh(); fillN(w.cols, r.A, "a"); w.shifts = 0; w.hist = []; w.sel = -1;   /* the shift that missed a column is undone */
      return { c: bad };   /* the column still holding counters that did not move */
    }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "place") { w.cols = fresh(); fillN(w.cols, r.A, "a"); if (r.B) fillN(w.cols, r.B, "b"); }
    else if (id === "regroup") normalise(w);
    else if (id === "shift") { w.cols = fresh(); fillN(w.cols, r.A * 10, "a"); }
    else if (id === "explore") { w.cols = fresh(); w.cols[3].push("c"); w.traded = 1; }
    w.sel = -1; w.fx = null;
  },
  pick: function (r) { return pickOf(r); },
  truth: function (r) { return pickOf(r).ans; },
  msg: function (r, id, kind, j) {
    var w = S.w;
    if (id === "place") return kind === "right" ? (r.B ? tr("rPlace2") : tr("rPlace1", { n: r.A })) : kind === "ans" ? tr("ansPlace") : tr("missPlace", { c: colName(j ? j.c : 4) });
    if (id === "regroup") return kind === "right" ? tr("rRegroup") : kind === "ans" ? tr("ansRegroup") : tr("missRegroup");
    if (id === "shift") return kind === "right" ? tr("rShift") : kind === "ans" ? tr("ansShift") : tr("missShift", { c: colName(j ? j.c : 4) });
    if (id === "explore") return tr("rExplore");
    if (kind !== "right" && r.kind !== "why") w.vals = true;   /* a wrong reading shows each column's count x landmark */
    return kind === "right" ? (r.kind === "why" ? tr("rWhy") : tr("rRead", { n: pickOf(r).ans })) : kind === "ans" ? tr("ansPick") : tr(r.kind === "why" ? "missWhy" : "missRead");
  },
  hints: function (r, id) {
    if (id === "place") return [tr("hPl1"), tr("hPl2"), r.B ? tr("hPl3", { a: digs(r.A)[4], b: digs(r.B)[4] }) : tr("hPl3a", { a: digs(r.A)[4] })];
    if (id === "regroup") return [tr("hRg1"), tr("hRg2"), tr("hRg3")];
    if (id === "shift") return [tr("hSh1"), tr("hSh2"), tr("hSh3")];
    if (id === "explore") return [tr("hEx1"), tr("hEx2"), tr("hEx3")];
    return r.kind === "why" ? [tr("hPw1"), tr("hPw2")] : [tr("hPk1"), tr("hPk2")];
  },
  working: function (r) {
    var A = digs(r.A), B = digs(r.B), sum = A.map(function (d, c) { return d + B[c]; }), done = digs(target(r));
    if (r.kind === "read") return [tr("wRead1"), tr("wCnt", { c: A.join(" · ") })];
    if (r.kind === "add") return [tr("wAdd1", { c: sum.join(" · ") }), tr("wAdd2"), tr("wAdd3", { c: done.join(" · "), s: target(r) })];
    if (r.kind === "times") return [tr("wTimes"), r.A + " × 10 = " + r.A * 10];
    return [tr("wWhy1"), tr("wWhy2")];
  },
  snap: function (r, w, id) { return { columns: cnt(w.cols), columnLandmarks: LM, addendA: r.A, addendB: r.B, cardIndex: S.i, selectedColumn: w.sel }; },
  solve: function (r, id, w) {
    this.reveal(r, id, w);
    if (id === "shift") w.shifts = 1;
  },
  wrong: function (r, id, w) {
    if (id === "place") { this.reveal(r, id, w); w.cols[4].push("a"); }
    if (id === "shift") { this.reveal(r, id, w); w.cols[4] = w.cols[3]; w.cols[3] = []; w.shifts = 1; }
  },
  introArt: function (g, x, y, bw, bh) { var i, j; for (i = 0; i < 5; i++) { el("rect", { x: x + 30 + i * ((bw - 60) / 5), y: y + 30, width: (bw - 60) / 5 - 12, height: bh - 60, rx: 14, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g); for (j = 0; j < i + 1; j++) el("circle", { cx: x + 30 + i * ((bw - 60) / 5) + ((bw - 60) / 5 - 12) / 2, cy: y + bh - 60 - j * 40, r: 16, fill: PEN.a }, g); } },
  pointer: function (kind, x, y, name, moved) {
    if (kind !== "up" || moved || name !== "") return;
    var id = stepId(), w = S.w, c = colAt(x, y);
    if (c < 0) return;
    if (id === "place" || id === "explore") {
      if (w.cols[c].length >= CAP) { nudge(tr("mFull")); return; }
      snapPush(w); w.cols[c].push(id === "place" ? w.pen : "a"); w.fx = { c: c, t: now() }; sfx.pop();
      if (id === "explore" && w.cols[c].length === 10) { w.sel = c; say(tr("mTen"), "info"); }
    } else if (id === "regroup" || id === "shift") { w.sel = w.sel === c ? -1 : c; sfx.tick(); }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pick = id === "pick", i, j, c;
    var sx = 44, sy = 44, pw = 300, px = bw - 40 - pw, sw = pick ? bw - 2 * sx : px - 30 - sx, sh = bh - sy - 28, cw = sw / 5;
    var cb = Math.min(350, sh - 104), gy = sy + 98, pitch = Math.min(46, (cw - 24) / 4, (cb - 44 - 98 - 16) / 4), cr = pitch * 0.42, vals = (w.vals || S.closed) && !(pick && r.kind === "why");
    CG.sy = sy; CG.sh = sh; CG.cols = [];
    for (c = 0; c < 5; c++) {
      var x = sx + c * cw, a = w.cols[c], over = a.length >= 10, sel = w.sel === c && !pick;
      CG.cols.push({ x: x, w: cw });
      el("rect", { x: x + 4, y: sy, width: cw - 8, height: sh, rx: 18, fill: over ? C.warmPale : sel ? C.accentPale : "#fff", stroke: over ? C.coral : sel ? C.accent : C.hair, "stroke-width": over || sel ? 6 : 3 }, g);
      txt(g, String(LM[c]), x + cw / 2, sy + 50, { size: "label", anchor: "middle", fill: C.accentDark });
      el("line", { x1: x + 22, y1: sy + 66, x2: x + cw - 22, y2: sy + 66, stroke: C.hair, "stroke-width": 3 }, g);
      var gx = x + cw / 2 - 1.5 * pitch;
      for (j = 0; j < a.length; j++) {
        var cx = gx + (j % 4) * pitch, cy = gy + Math.floor(j / 4) * pitch, pop = w.fx && w.fx.c === c && j === a.length - 1 ? anim(w.fx.t, 500) : null;
        el("circle", { cx: cx, cy: cy, r: cr, fill: PEN[a[j]], stroke: "#fff", "stroke-width": 2.5, class: pop ? "np-pop" : null, style: pop }, g);
      }
      txt(g, String(a.length), x + cw / 2, sy + cb, { size: "xl", anchor: "middle", fill: over ? C.coralDark : C.ink });
      if (vals) {
        txt(g, a.length + "×" + LM[c], x + cw / 2, sy + sh - 56, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: cw - 16 });
        txt(g, "=" + a.length * LM[c], x + cw / 2, sy + sh - 16, { size: "micro", anchor: "middle", fill: C.goodDark, maxw: cw - 16 });
      }
    }
    if (pick) return;
    /* the control panel (right) */
    var py = sy;
    if (id === "place") {
      mkIconBtn(g, "penA", "first colour", px, py, pw, TOUCH, dotIcon(PEN.a), String(r.A), function () { w.pen = "a"; sfx.tick(); }, { kind: "ghost", selected: w.pen === "a" || !r.B, size: "prompt" });
      py += 116;
      if (r.B) { mkIconBtn(g, "penB", "second colour", px, py, pw, TOUCH, dotIcon(PEN.b), String(r.B), function () { w.pen = "b"; sfx.tick(); }, { kind: "ghost", selected: w.pen === "b", size: "prompt" }); py += 116; }
    } else if (id === "shift") {
      bbtn(g, "shift", "Shift left", px, py, pw, TOUCH, tr("shiftL"), doShift, { kind: "primary", size: "prompt", disabled: S.closed }); py += 116;
    } else {
      bbtn(g, "regroup", "Regroup", px, py, pw, TOUCH, tr("regroup"), doRegroup, { kind: "primary", size: "prompt", disabled: S.closed || !anyOver(w) }); py += 116;
    }
    bbtn(g, "undo", "Undo", px, py, pw, TOUCH, tr("undo"), undo, { kind: "ghost", size: "prompt", disabled: S.closed || !w.hist.length }); py += 116;
    if (id === "regroup" || id === "explore") {
      el("circle", { cx: px + 22, cy: py + 14, r: 15, fill: PEN.c, stroke: "#fff", "stroke-width": 2.5 }, g);
      txt(g, tr("legC"), px + 50, py + 25, { size: "micro", weight: REG, fill: C.inkSoft, maxw: pw - 54 });
    }
  },
  geo: function () { return { cols: CG.cols, sy: CG.sy, sh: CG.sh, counts: cnt(S.w.cols), sel: S.w.sel }; },
  pillKeys: { sayRead: 0, sayAdd: 0, sayRegroup: 0, sayShift: 0, sayExplore: 0, sayPick: 0, mFull: 0, mNoSel: 0, mLow: 0, mEdge: 0, mEmpty: 0, mTapFirst: 0, mTrade: { c: "ten-thousands" }, mShift: { c: "ten-thousands" }, mTen: 0,
    rPlace1: { n: 9608 }, rPlace2: 0, rRegroup: 0, rShift: 0, rExplore: 0, rRead: { n: 10115 }, rWhy: 0, missPlace: { c: "thousands" }, missRegroup: 0, missShift: { c: "thousands" }, missRead: 0, missWhy: 0,
    ansPick: 0, ansPlace: 0, ansRegroup: 0, ansShift: 0, hPl1: 0, hPl2: 0, hPl3: { a: 8, b: 7 }, hPl3a: { a: 6 }, hRg1: 0, hRg2: 0, hRg3: 0, hSh1: 0, hSh2: 0, hSh3: 0, hEx1: 0, hEx2: 0, hEx3: 0, hPk1: 0, hPk2: 0, hPw1: 0, hPw2: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "column_regrouping_board" });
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
