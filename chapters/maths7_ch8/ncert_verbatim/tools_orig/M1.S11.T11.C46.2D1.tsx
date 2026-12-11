// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch8_viral_newtools/class7_ch8_cancel_then_multiply.html ("Cancel Then Multiply", M1.S11.T11.C46.2D1; the HTML's own id was class7_ch8_cancel_then_multiply).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S11.T11.C46.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Cancel Then Multiply board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Cancel Then Multiply"></svg>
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
/* Cancel Then Multiply · M1.S11.T11.C46.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 8 Working with Fractions.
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
var TOOL_ID = "M1.S11.T11.C46.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch8:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Cancel Then Multiply
// KEY: cancel_then_multiply
// PICS: hero_cancel

/* NCERT Ganita Prakash Grade 7 ch 8 (multiplying fractions): before multiplying, divide a numerator and a denominator by a factor they share.
   Learning object: four number TILES on a bench - tops (numerators) above, bottoms (denominators) below. The child links a top to a bottom with a thread,
   reads the factors of both, divides both by the biggest shared one, repeats until nothing is left to cancel, then multiplies what is left.
   Tile order everywhere: 0 = left top, 1 = left bottom, 2 = right top, 3 = right bottom. */
Object.assign(STR, {
  title: ["Cancel Then Multiply", "पहले काटो, फिर गुणा करो", "પહેલાં છેદ ઉડાડો, પછી ગુણો"],
  blurb: ["Link a top to a bottom. Cancel. Then multiply.", "ऊपर से नीचे जोड़ो। काटो। फिर गुणा करो।", "ઉપરથી નીચે જોડો. છેદ ઉડાડો. પછી ગુણો."],
  finishTitle: ["Cancelled first, multiplied small", "पहले काटा, फिर छोटा गुणा किया", "પહેલાં છેદ ઉડાડ્યો, પછી નાનો ગુણાકાર કર્યો"],
  /* the task card */
  tGuess: ["Which top and bottom share a factor in {f}?", "{f} में किस अंश और हर में उभयनिष्ठ गुणनखंड है?", "{f} માં કયા અંશ અને છેદમાં સામાન્ય અવયવ છે?"],
  tLink: ["Cancel {f}. Link a top to a bottom.", "{f} में काटो। अंश से हर तक जोड़ो।", "{f} માં છેદ ઉડાડો. અંશથી છેદ સુધી જોડો."],
  tPickP: ["Multiply what is left. What is the product?", "जो बचा उसे गुणा करो। गुणनफल क्या है?", "જે બચ્યું તેને ગુણો. ગુણાકાર શું છે?"],
  tType: ["Type two fractions where nothing cancels.", "दो ऐसी भिन्नें लिखो जिनमें कुछ न कटे।", "એવા બે અપૂર્ણાંક લખો જેમાં કશું છેદ ઉડાડી ન શકાય."],
  tPickP6: ["What is {f}? Pick the product.", "{f} का गुणनफल क्या है?", "{f} નો ગુણાકાર શું છે?"],
  tPickL: ["Is the product already in lowest form?", "क्या गुणनफल पहले से सरलतम रूप में है?", "શું ગુણાકાર પહેલેથી સાદા રૂપમાં છે?"],
  oUnsure: ["Cannot tell", "कह नहीं सकते", "કહી ન શકાય"],
  /* the message pill: what to do now */
  sGuess: ["Link a top and bottom that may cancel.", "जो ऊपर-नीचे कट सकें, उन्हें जोड़ो।", "જે ઉપર-નીચે છેદ ઉડાડી શકે તેને જોડો."],
  sLink: ["Drag a thread from a top to a bottom.", "ऊपर से नीचे तक धागा खींचो।", "ઉપરથી નીચે સુધી દોરો ખેંચો."],
  sPickP: ["Multiply the tops, then the bottoms.", "अंश गुणा करो, फिर हर गुणा करो।", "અંશ ગુણો, પછી છેદ ગુણો."],
  sType: ["Tap a box, then type a number.", "डिब्बा दबाओ, फिर संख्या लिखो।", "ખાનું દબાવો, પછી સંખ્યા લખો."],
  sPickL: ["Look at the pair tests. Pick an answer.", "जोड़ी की जाँच देखो। उत्तर चुनो।", "જોડીની તપાસ જુઓ. જવાબ પસંદ કરો."],
  /* the pill: what just happened */
  mGuessOn: ["Guess: {a} with {b}.", "अनुमान: {a} और {b}।", "અનુમાન: {a} અને {b}."],
  mGuessOff: ["Guess taken back.", "अनुमान हटाया।", "અનુમાન કાઢી નાખ્યું."],
  mNoShare: ["{a} and {b} share only 1.", "{a} और {b} में केवल 1 उभयनिष्ठ।", "{a} અને {b} માં ફક્ત 1 સામાન્ય."],
  mTwoSide: ["Only a top and a bottom can cancel.", "सिर्फ़ ऊपर और नीचे की संख्या कटती है।", "ફક્ત ઉપર અને નીચેની સંખ્યા કપાય."],
  mPanel: ["{a} and {b} share {g}. Divide?", "{a}, {b} में {g} उभयनिष्ठ। भाग दें?", "{a}, {b} માં {g} સામાન્ય. ભાગો?"],
  mDiv: ["{a}→{a2} and {b}→{b2}.", "{a}→{a2} और {b}→{b2}।", "{a}→{a2} અને {b}→{b2}."],
  mAllDone: ["Nothing left to cancel. Press Check.", "अब कुछ नहीं कटता। जाँचें दबाओ।", "હવે કશું કપાતું નથી. તપાસો દબાવો."],
  mMult: ["Tops make {t}. Bottoms make {b}.", "अंशों से {t}, हरों से {b} मिला।", "અંશથી {t}, છેદથી {b} મળ્યું."],
  mRange: ["Use numbers from 2 to 30.", "2 से 30 तक की संख्याएँ लिखो।", "2 થી 30 સુધીની સંખ્યા લખો."],
  /* the pill: right / miss / answer shown */
  rGuess: ["Good guess! Those pairs can cancel.", "बढ़िया अनुमान! ये जोड़ियाँ कट सकती हैं।", "સરસ અનુમાન! આ જોડીઓ કપાય છે."],
  rLink: ["Nothing left to cancel. Well done!", "अब कुछ नहीं कटता। शाबाश!", "હવે કશું કપાતું નથી. શાબાશ!"],
  rPickP: ["Yes! Both ways give {p}.", "हाँ! दोनों तरह से {p} मिला।", "હા! બંને રીતે {p} મળ્યું."],
  rType: ["Nothing cancels. Well found!", "कुछ नहीं कटता। बहुत बढ़िया!", "કશું કપાતું નથી. સરસ!"],
  rPickL: ["Right! No shared factor, so lowest form.", "सही! कोई उभयनिष्ठ नहीं, तो सरलतम रूप।", "સાચું! સામાન્ય અવયવ નથી, તો સાદું રૂપ."],
  xGuess: ["Not quite. Check each top with each bottom.", "ठीक नहीं। हर ऊपर को हर नीचे से मिलाओ।", "બરાબર નહીં. દરેક ઉપરને દરેક નીચે સાથે જુઓ."],
  xLink: ["A top and bottom still share a factor.", "कोई ऊपर-नीचे जोड़ी अब भी कट सकती है।", "કોઈ ઉપર-નીચે જોડી હજી કપાય છે."],
  xPick: ["Multiply tops, then bottoms. Try again.", "अंश, फिर हर गुणा करो। फिर कोशिश करो।", "અંશ ગુણો, પછી છેદ. ફરી પ્રયત્ન કરો."],
  xType: ["{a} and {b} share {g}. Change one.", "{a}, {b} में {g} उभयनिष्ठ। एक बदलो।", "{a}, {b} માં {g} સામાન્ય. એક બદલો."],
  xPickL: ["Check each top against each bottom.", "हर ऊपर को हर नीचे से जाँचो।", "દરેક ઉપરને દરેક નીચે સાથે તપાસો."],
  aGuess: ["These pairs share a factor.", "इन जोड़ियों में उभयनिष्ठ है।", "આ જોડીઓમાં સામાન્ય અવયવ છે."],
  aLink: ["All the pairs are cancelled now.", "सारी जोड़ियाँ अब कट गईं।", "બધી જોડીઓ હવે કપાઈ ગઈ."],
  aPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  aType: ["Example: 2/3 × 5/7 cancels nothing.", "उदाहरण: 2/3 × 5/7 में कुछ नहीं कटता।", "ઉદાહરણ: 2/3 × 5/7 માં કશું કપાતું નથી."],
  /* hints */
  hG1: ["Which top shares a factor with a bottom?", "कौन-सा ऊपर वाला नीचे वाले से कटता है?", "કયો ઉપરનો નીચેના સાથે કપાય છે?"],
  hG2: ["List the factors of a top and a bottom.", "एक ऊपर और एक नीचे के गुणनखंड लिखो।", "એક ઉપર અને એક નીચેના અવયવ લખો."],
  hG3: ["Try {a} with {b}. Both divide by {g}.", "{a} और {b} देखो। दोनों {g} से बँटते हैं।", "{a} અને {b} જુઓ. બંને {g} થી ભાગી શકાય."],
  hL3: ["Divide both by the biggest shared factor.", "दोनों को सबसे बड़े उभयनिष्ठ से भाग दो।", "બંનેને સૌથી મોટા સામાન્ય અવયવથી ભાગો."],
  hDone: ["Nothing left. Press Check.", "कुछ नहीं बचा। जाँचें दबाओ।", "કશું બાકી નથી. તપાસો દબાવો."],
  hP1: ["Multiply the tops together.", "अंशों को आपस में गुणा करो।", "અંશને આપસમાં ગુણો."],
  hP2: ["Then multiply the bottoms together.", "फिर हरों को आपस में गुणा करो।", "પછી છેદને આપસમાં ગુણો."],
  hP3: ["Tap Multiply to see the working.", "काम देखने के लिए गुणा दबाओ।", "રીત જોવા ગુણાકાર દબાવો."],
  hT1: ["No top may share a factor with a bottom.", "कोई ऊपर वाला नीचे वाले से न कटे।", "કોઈ ઉપરનો નીચેના સાથે ન કપાય."],
  hT2: ["Numbers with no common factor: 5 and 8.", "बिना उभयनिष्ठ वाली संख्याएँ: 5 और 8।", "સામાન્ય અવયવ વિનાની સંખ્યા: 5 અને 8."],
  hT3: ["Check 4 pairs: two tops, two bottoms.", "4 जोड़ियाँ जाँचो: दो अंश, दो हर।", "4 જોડી તપાસો: બે અંશ, બે છેદ."],
  /* the working card (after the last hint) */
  wCancel: ["Cancel {a} and {b}: divide both by {g}.", "{a} और {b} काटो: दोनों को {g} से भाग दो।", "{a} અને {b} કાપો: બંનેને {g} થી ભાગો."],
  wNone: ["No top shares a factor with a bottom.", "कोई अंश किसी हर से नहीं कटता।", "કોઈ અંશ કોઈ છેદ સાથે કપાતો નથી."],
  wMult: ["Tops {e1}. Bottoms {e2}. Product {p}.", "अंश {e1}। हर {e2}। गुणनफल {p}।", "અંશ {e1}. છેદ {e2}. ગુણાકાર {p}."],
  wLow: ["Nothing is left to cancel, so it is in lowest form.", "कुछ नहीं कटता, इसलिए यह सरलतम रूप में है।", "કશું કપાતું નથી, તેથી તે સાદા રૂપમાં છે."],
  /* the board */
  cntGuess: ["Guesses: {n}", "अनुमान: {n}", "અનુમાન: {n}"],
  cntLink: ["Cancelled: {n}", "कटे: {n}", "ઉડાડ્યાં: {n}"],
  gr1: ["1. Tap a top number.", "1. एक ऊपर की संख्या दबाओ।", "1. એક ઉપરની સંખ્યા દબાવો."],
  gr2: ["2. Tap a bottom it may cancel with.", "2. नीचे की वह संख्या दबाओ जिससे कटे।", "2. નીચેની તે સંખ્યા દબાવો જેની સાથે કપાય."],
  gr3: ["3. Link more pairs, then press Check.", "3. और जोड़ियाँ जोड़ो, फिर जाँचें दबाओ।", "3. વધુ જોડી જોડો, પછી તપાસો દબાવો."],
  rule1: ["1. Drag a thread from a top to a bottom.", "1. ऊपर से नीचे तक धागा खींचो।", "1. ઉપરથી નીચે સુધી દોરો ખેંચો."],
  rule2: ["2. Share a factor? Divide both.", "2. उभयनिष्ठ गुणनखंड है? दोनों को भाग दो।", "2. સામાન્ય અવયવ છે? બંનેને ભાગો."],
  rule3: ["3. Nothing left to cancel? Press Check.", "3. कुछ नहीं कटता? जाँचें दबाओ।", "3. કશું કપાતું નથી? તપાસો દબાવો."],
  pPair: ["{a} and {b}", "{a} और {b}", "{a} અને {b}"],
  pFac: ["Factors of {n}", "{n} के गुणनखंड", "{n} ના અવયવ"],
  pBig: ["Biggest shared factor: {g}", "सबसे बड़ा उभयनिष्ठ गुणनखंड: {g}", "સૌથી મોટો સામાન્ય અવયવ: {g}"],
  pOne: ["They share only 1.", "इनमें केवल 1 उभयनिष्ठ है।", "તેમાં ફક્ત 1 સામાન્ય છે."],
  bDiv: ["Divide by {g}", "{g} से भाग दें", "{g} થી ભાગો"],
  bClose: ["Close", "बंद करें", "બંધ કરો"],
  bOk: ["OK", "ठीक है", "બરાબર"],
  bMult: ["Multiply", "गुणा करो", "ગુણાકાર કરો"],
  lTops: ["Tops: {e}", "अंश: {e}", "અંશ: {e}"],
  lBots: ["Bottoms: {e}", "हर: {e}", "છેદ: {e}"],
  cmpA: ["Straight across", "सीधा गुणा", "સીધો ગુણાકાર"],
  cmpF: ["Cancel first", "पहले काटो", "પહેલાં છેદ ઉડાડો"],
  cmpSame: ["Same!", "वही!", "એ જ!"],
  cmpLow: ["Already lowest", "पहले से सरलतम", "પહેલેથી સાદું"],
  tTitle: ["Pair tests", "जोड़ियों की जाँच", "જોડીઓની તપાસ"],
  tTest: ["{a} and {b}: only 1", "{a} और {b}: केवल 1", "{a} અને {b}: ફક્ત 1"],
  keyHint: ["Numbers 2 to 30", "संख्याएँ 2 से 30", "સંખ્યા 2 થી 30"]
});

var RR = [
  { steps: ["guess", "link", "pickP"], c: [12, 7, 5, 24], opts: ["14/5", "5/14", "17/31", "5/7"] },
  { steps: ["guess", "link", "pickP"], c: [14, 15, 25, 42], opts: ["5/9", "9/5", "39/57", "5/3"] },
  { steps: ["guess", "link", "pickP"], c: [15, 4, 48, 5], opts: ["1/36", "63/9", "36", "12"] },
  { steps: ["guess", "link", "pickP"], c: [9, 10, 25, 27], opts: ["5/3", "5/6", "6/5", "34/37"] },
  { steps: ["guess", "link", "pickP"], c: [8, 21, 14, 16], opts: ["22/37", "1/6", "1/3", "3"] },
  { steps: ["type", "pickP", "pickL"], free: true }
];
var TB = [[0, 1], [0, 3], [2, 1], [2, 3]];   /* every (top, bottom) pair */
var TL = [];                                 /* tile rectangles in board units, set by draw() */
function isTop(i) { return i === 0 || i === 2; }
function pkey(p) { return p[0] + "-" + p[1]; }
function fstr(n, d) { return d === 1 ? String(n) : n + "/" + d; }
function factorsOf(n) { var o = [], i; for (i = 1; i <= n; i++) if (n % i === 0) o.push(i); return o; }
function pairsOf(t) { return TB.filter(function (p) { return gcd(t[p[0]], t[p[1]]) > 1; }); }
function cvals(r, w) { return r.free ? w.vals.map(function (v) { return v === "" ? 0 : +v; }) : r.c.slice(); }
function exprOf(c) { return c[0] + "/" + c[1] + " × " + c[2] + "/" + c[3]; }
function simulate(c) {
  var t = c.slice(), steps = [], p, g;
  while ((p = pairsOf(t)[0])) { g = gcd(t[p[0]], t[p[1]]); steps.push({ i: p[0], j: p[1], a: t[p[0]], b: t[p[1]], g: g }); t[p[0]] /= g; t[p[1]] /= g; }
  return { t: t, steps: steps };
}
function prodOf(c) { var N = c[0] * c[2], D = c[1] * c[3], g = gcd(N, D); return [N / g, D / g]; }
function prodStr(c) { var p = prodOf(c); return fstr(p[0], p[1]); }
function sameVal(a, b) { return a[0] * b[1] === a[1] * b[0]; }
function applyDiv(w, a, b) {
  var g = gcd(w.t[a], w.t[b]); if (g < 2) return 0;
  w.old[a].push(w.t[a]); w.old[b].push(w.t[b]); w.t[a] /= g; w.t[b] /= g; w.divs++; w.last = [a, b]; w.at = now(); return g;
}
function finishCancel(w) { var p; while ((p = pairsOf(w.t)[0])) applyDiv(w, p[0], p[1]); }
function truthPairs(c) { return pairsOf(c); }
function sameSets(a, b) { var ka = a.map(pkey).sort().join(), kb = b.map(pkey).sort().join(); return ka === kb; }
function freeOpts(c) {   /* three wrong answers (never equal in value to the right one) and the right one in the third place */
  var ans = prodOf(c), n1 = c[0], d1 = c[1], n2 = c[2], d2 = c[3], N = n1 * n2, D = d1 * d2;
  var cand = [[D, N], [n1 + n2, d1 + d2], [N, d1 + d2], [n1 + n2, D], [N, D + 1], [N + 1, D]], out = [], seen = [ans];
  cand.forEach(function (q) { if (out.length < 3 && seen.every(function (s) { return !sameVal(s, q); })) { out.push(q); seen.push(q); } });
  return [fstr(out[0][0], out[0][1]), fstr(out[1][0], out[1][1]), fstr(ans[0], ans[1]), fstr(out[2][0], out[2][1])];
}

/* ---- drawing helpers (this tool's own) ---- */
function sfrac(g, n, d, cx, cy, s, fill) {   /* a stacked fraction with air round the bar; a whole number when d is 1 */
  if (d === 1) { txt(g, String(n), cx, cy + s * 0.35, { size: "xl", anchor: "middle", fill: fill }).setAttribute("font-size", s); return; }
  var gap = s * 0.36, sn = String(n), sd = String(d), tw = Math.max(measure(sn, s), measure(sd, s)) + 20;
  txt(g, sn, cx, cy - gap, { size: "xl", anchor: "middle", fill: fill }).setAttribute("font-size", s);
  el("line", { x1: cx - tw / 2, x2: cx + tw / 2, y1: cy, y2: cy, stroke: fill, "stroke-width": Math.max(4, s * 0.09), "stroke-linecap": "round" }, g);
  txt(g, sd, cx, cy + gap + s * 0.72, { size: "xl", anchor: "middle", fill: fill }).setAttribute("font-size", s);
}
function cardBox(g, x, y, w, h) { el("rect", { x: x, y: y, width: w, height: h, rx: 26, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g); }
function geom(bw, bh, pk) {
  var th = 104, tw = 132, y0 = Math.max(92, Math.round((bh - 324) / 2) + 6), zw = pk ? 560 : 764;
  var cx1 = Math.round(44 + zw * 0.26), cx2 = Math.round(44 + zw * 0.74), yt = y0 + 38, yb = y0 + 38 + th + 40, tiles = [], i;
  [[cx1, yt], [cx1, yb], [cx2, yt], [cx2, yb]].forEach(function (p) { tiles.push({ x: p[0] - tw / 2, y: p[1], w: tw, h: th, cx: p[0], cy: p[1] + th / 2 }); });
  return { tiles: tiles, cx1: cx1, cx2: cx2, mx: (cx1 + cx2) / 2, barY: yt + th + 20 };
}
function tileAt(x, y) { var i, t; for (i = 0; i < TL.length; i++) { t = TL[i]; if (x >= t.x - 14 && x <= t.x + t.w + 14 && y >= t.y - 14 && y <= t.y + t.h + 14) return i; } return -1; }
function tileText(r, w, i) { if (r.free) return w.vals[i] === "" ? "?" : w.vals[i]; return String(w.t[i]); }
function drawTile(g, r, w, i, o) {
  var t = TL[i], top = isTop(i), changed = !r.free && w.old[i].length > 0;
  el("rect", { x: t.x, y: t.y, width: t.w, height: t.h, rx: 22, fill: changed ? C.goodPale : (top ? C.accentPale : C.warmPale), stroke: o.stroke || (top ? C.accent : C.warm), "stroke-width": o.sw || 4 }, g);
  var s = tileText(r, w, i);
  txt(g, s, t.cx, t.cy + T.xl * 0.35, { size: "xl", anchor: "middle", fill: s === "?" ? C.inkSoft : changed ? C.goodDark : C.ink });
}
function drawGhost(g, w, i) {   /* the number that was divided away: struck out, fading to a quiet grey */
  var o = w.old[i]; if (!o.length) return;
  var t = TL[i], top = isTop(i), s = String(o[o.length - 1]), e = (now() - w.at) / 700, fresh = w.last && (w.last[0] === i || w.last[1] === i);
  var op = fresh ? Math.max(0.4, 1 - 0.6 * ease(e)) : 0.4, y = top ? t.y - 8 : t.y + t.h + 34, mw = measure(s, T.micro);
  var gg = grp(g, { opacity: op, "pointer-events": "none" });
  txt(gg, s, t.cx, y, { size: "micro", anchor: "middle", fill: C.inkSoft });
  el("line", { x1: t.cx - mw / 2 - 6, x2: t.cx + mw / 2 + 6, y1: y - 10, y2: y - 10, stroke: C.coral, "stroke-width": 4, "stroke-linecap": "round" }, gg);
}
function chipsRow(g, list, shared, big, x, y) {
  var cx = x, one = big === 1;
  list.forEach(function (f) {
    var s = String(f), cw = Math.max(40, measure(s, T.micro, REG) + 14), isS = shared.indexOf(f) >= 0 && (f > 1 || one), isB = f === big && big > 1;
    el("rect", { x: cx, y: y, width: cw, height: 46, rx: 23, fill: isB ? C.good : isS ? (one ? C.warmPale : C.goodPale) : "#fff", stroke: isS ? (one ? C.warm : C.good) : C.hair, "stroke-width": 3 }, g);
    txt(g, s, cx + cw / 2, y + 33, { size: "micro", anchor: "middle", weight: isB ? BOLD : REG, fill: isB ? "#fff" : isS ? (one ? C.warmDark : C.goodDark) : C.ink });
    cx += cw + 6;
  });
}
function panelDraw(g, x, y, w, h, va, vb) {   /* the factor panel for a linked top and bottom */
  var FA = factorsOf(va), FB = factorsOf(vb), sh = FA.filter(function (f) { return FB.indexOf(f) >= 0; }), big = sh[sh.length - 1], by = y + h - 16 - 104;
  cardBox(g, x, y, w, h);
  txt(g, tr("pPair", { a: va, b: vb }), x + 28, y + 52, { size: "prompt", fill: C.accentDark, maxw: w - 56, sizes: ["prompt", "label"] });
  txt(g, tr("pFac", { n: va }), x + 28, y + 96, { size: "micro", weight: REG, fill: C.inkSoft, maxw: w - 56 }); chipsRow(g, FA, sh, big, x + 28, y + 106);
  txt(g, tr("pFac", { n: vb }), x + 28, y + 190, { size: "micro", weight: REG, fill: C.inkSoft, maxw: w - 56 }); chipsRow(g, FB, sh, big, x + 28, y + 200);
  txt(g, big > 1 ? tr("pBig", { g: big }) : tr("pOne"), x + 28, y + 288, { size: "label", fill: big > 1 ? C.goodDark : C.warmDark, maxw: w - 56, sizes: ["label", "micro"] });
  if (big > 1) {
    bbtn(g, "pclose", "close", x + w - 24 - 170, by, 170, 104, tr("bClose"), function () { S.w.pair = null; sfx.tick(); }, { kind: "ghost", size: "label" });
    bbtn(g, "divide", "divide", x + 24, by, w - 24 - 170 - 12 - 24, 104, tr("bDiv", { g: big }), doDivide, { kind: "primary", size: "prompt" });
  } else bbtn(g, "pclose", "close", x + 24, by, w - 48, 104, tr("bOk"), function () { S.w.pair = null; sfx.tick(); }, { kind: "ghost", size: "prompt" });
}
function listCard(g, x, y, w, h, lines, resetFn, resetOff) {   /* three short instructions and a Reset */
  var yy = y + 58; cardBox(g, x, y, w, h);
  lines.forEach(function (k) { yy = wrapTxt(g, tr(k), x + 28, yy, w - 56, { size: "micro", max: 2, lh: 38, fill: C.ink }) + 18; });
  bbtn(g, "reset", "Reset", x + 24, y + h - 16 - 104, 220, 104, tr("reset"), resetFn, { kind: "ghost", size: "prompt", disabled: S.closed || resetOff });
}
function pickCard(g, bw, bh, r, id, w) {
  var cw = 416, x = bw - 44 - cw, y = 40, h = bh - 80, c = cvals(r, w), t = r.free ? c : w.t, i;
  cardBox(g, x, y, cw, h);
  if (id === "pickL") {
    txt(g, tr("tTitle"), x + 28, y + 52, { size: "label", fill: C.accentDark, maxw: cw - 56 });
    TB.forEach(function (p, k) {
      var cy = y + 118 + k * 74;
      el("circle", { cx: x + 44, cy: cy - 10, r: 20, fill: C.good }, g); tickMark(g, x + 44, cy - 9, 18, "#fff");
      txt(g, tr("tTest", { a: c[p[0]], b: c[p[1]] }), x + 80, cy, { size: "label", weight: REG, fill: C.ink, maxw: cw - 100, sizes: ["label", "micro"] });
    });
    return;
  }
  if (!S.closed) {
    bbtn(g, "mult", "multiply", x + 20, y + 24, cw - 40, 104, tr("bMult"), function () { w.mult = true; sfx.pop(); say(tr("mMult", { t: t[0] * t[2], b: t[1] * t[3] }), "info"); }, { kind: w.mult ? "ghost" : "primary", size: "prompt" });
    if (w.mult) {
      txt(g, tr("lTops", { e: t[0] + " × " + t[2] + " = " + t[0] * t[2] }), x + 28, y + 190, { size: "label", weight: REG, fill: C.ink, maxw: cw - 56, sizes: ["label", "micro"] });
      txt(g, tr("lBots", { e: t[1] + " × " + t[3] + " = " + t[1] * t[3] }), x + 28, y + 246, { size: "label", weight: REG, fill: C.ink, maxw: cw - 56, sizes: ["label", "micro"] });
    }
    return;
  }
  var N = c[0] * c[2], D = c[1] * c[3], g0 = gcd(N, D), P = [N / g0, D / g0];
  txt(g, tr("cmpA"), x + 28, y + 52, { size: "micro", weight: REG, fill: C.inkSoft, maxw: cw - 56 });
  sfrac(g, N, D, x + 96, y + 130, 44, C.ink);
  if (g0 > 1) {
    gline(g, [x + 172, y + 130], [x + 246, y + 130], C.inkSoft, 5);
    el("path", { d: "M" + (x + 232) + " " + (y + 116) + " L" + (x + 248) + " " + (y + 130) + " L" + (x + 232) + " " + (y + 144), fill: "none", stroke: C.inkSoft, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    txt(g, "÷ " + g0, x + 209, y + 106, { size: "micro", anchor: "middle", fill: C.inkSoft });
    sfrac(g, P[0], P[1], x + 330, y + 130, 44, C.goodDark);
  } else txt(g, tr("cmpLow"), x + 168, y + 141, { size: "micro", fill: C.goodDark, maxw: cw - 190 });
  txt(g, tr("cmpF"), x + 28, y + 250, { size: "micro", weight: REG, fill: C.inkSoft, maxw: cw - 56 });
  sfrac(g, P[0], P[1], x + 96, y + 326, 44, C.goodDark);
  el("circle", { cx: x + 222, cy: y + 322, r: 22, fill: C.good }, g); tickMark(g, x + 222, y + 323, 20, "#fff");
  txt(g, tr("cmpSame"), x + 258, y + 334, { size: "label", fill: C.goodDark, maxw: cw - 280 });
}
function connect(a, b) {
  var w = S.w, id = stepId(), top, bot, x, y, g, k, at; w.sel = null;
  if (isTop(a) === isTop(b)) { softMiss(tr("mTwoSide")); return; }
  top = isTop(a) ? a : b; bot = isTop(a) ? b : a;
  if (id === "guess") {
    for (k = 0; k < w.guess.length; k++) if (w.guess[k][0] === top && w.guess[k][1] === bot) at = k;
    if (at != null) { w.guess.splice(at, 1); sfx.tick(); say(tr("mGuessOff"), "info"); }
    else { w.guess.push([top, bot]); sfx.pop(); say(tr("mGuessOn", { a: w.t[top], b: w.t[bot] }), "info"); }
    return;
  }
  x = w.t[top]; y = w.t[bot]; g = gcd(x, y); w.pair = [top, bot];
  if (g === 1) softMiss(tr("mNoShare", { a: x, b: y })); else { sfx.pop(); say(tr("mPanel", { a: x, b: y, g: g }), "info"); }
}
function tapTile(i) { var w = S.w; if (w.sel == null) { w.sel = i; sfx.tick(); } else if (w.sel === i) w.sel = null; else connect(w.sel, i); }
function doDivide() {
  var w = S.w, a, b, va, vb, g; if (!w.pair) return; a = w.pair[0]; b = w.pair[1]; va = w.t[a]; vb = w.t[b]; g = applyDiv(w, a, b); w.pair = null; if (!g) return;
  tween(900); sfx.fold();
  say(pairsOf(w.t).length ? tr("mDiv", { a: va, a2: w.t[a], b: vb, b2: w.t[b] }) : tr("mAllDone"), "good");
}
function typeKey(k) {
  var w = S.w, i = w.cur, v = w.vals[i], nv;
  if (k === "B") { w.vals[i] = v.slice(0, -1); w.fresh = false; sfx.tick(); return; }
  if (k === "C") { w.vals = ["", "", "", ""]; w.cur = 0; sfx.tick(); return; }
  if (w.fresh) { v = ""; w.fresh = false; }   /* the first digit after tapping a box replaces what was in it */
  nv = v + k; if ((v === "" && k === "0") || nv.length > 2 || +nv > 30) { softMiss(tr("mRange")); return; }
  w.vals[i] = nv; sfx.pop(); if (nv.length === 2) { w.cur = (i + 1) % 4; w.fresh = true; }
}
function validFree(w) { return w.vals.every(function (v) { return v !== "" && +v >= 2 && +v <= 30; }); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var c = r.free ? [0, 0, 0, 0] : r.c.slice();
    return { t: c.slice(), old: [[], [], [], []], divs: 0, last: [], at: 0, guess: [], sel: null, pair: null, drag: null, mult: false, cur: 0, fresh: false, vals: ["", "", "", ""] };
  },
  onStep: function (r, id, w) { w.sel = null; w.pair = null; w.drag = null; },
  task: function (r, id, w) {
    var f = exprOf(cvals(r, w));
    if (id === "guess") return tr("tGuess", { f: f });
    if (id === "link") return tr("tLink", { f: f });
    if (id === "type") return tr("tType");
    if (id === "pickL") return tr("tPickL");
    return r.free ? tr("tPickP6", { f: f }) : tr("tPickP");
  },
  say: function (r, id) { return id === "guess" ? tr("sGuess") : id === "link" ? tr("sLink") : id === "type" ? tr("sType") : id === "pickL" ? tr("sPickL") : tr("sPickP"); },
  ready: function (r, id, w) {
    if (id === "guess") return w.guess.length >= 1;
    if (id === "link") return w.divs >= 1;
    if (id === "type") return validFree(w);
    return true;
  },
  judge: function (r, id, w) {
    var i, p;
    if (id === "guess") return sameSets(w.guess, truthPairs(r.c)) ? null : { kind: "guess" };
    if (id === "link") return pairsOf(w.t).length ? { kind: "left" } : null;
    if (id === "type") {
      var c = cvals(r, w);
      for (i = 0; i < TB.length; i++) { p = TB[i]; if (gcd(c[p[0]], c[p[1]]) > 1) return { kind: "share", a: c[p[0]], b: c[p[1]], g: gcd(c[p[0]], c[p[1]]) }; }
    }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "guess") w.guess = truthPairs(r.c);
    if (id === "link") finishCancel(w);
    if (id === "type") w.vals = ["2", "3", "5", "7"];
    w.pair = null; w.sel = null; w.drag = null;
  },
  pick: function (r, id) {
    if (id === "pickL") return { opts: [tr("no"), tr("oUnsure"), tr("yes")], ans: tr("yes") };
    var c = cvals(r, S.w), lab = function (s) { return s.replace("/", " / "); };   /* spaced, so the shell draws it as text: its stacked "a/b" button packs the digits too close */
    return { opts: (r.free ? freeOpts(c) : r.opts).map(lab), ans: lab(prodStr(c)) };
  },
  truth: function (r) { return prodStr(cvals(r, S.w)); },
  msg: function (r, id, kind, j) {
    if (id === "guess") return kind === "right" ? tr("rGuess") : kind === "ans" ? tr("aGuess") : tr("xGuess");
    if (id === "link") return kind === "right" ? tr("rLink") : kind === "ans" ? tr("aLink") : tr("xLink");
    if (id === "type") return kind === "right" ? tr("rType") : kind === "ans" ? tr("aType") : tr("xType", { a: j ? j.a : 0, b: j ? j.b : 0, g: j ? j.g : 0 });
    if (id === "pickL") return kind === "right" ? tr("rPickL") : kind === "ans" ? tr("aPick") : tr("xPickL");
    return kind === "right" ? tr("rPickP", { p: prodStr(cvals(r, S.w)) }) : kind === "ans" ? tr("aPick") : tr("xPick");
  },
  hints: function (r, id, w) {
    var p, c;
    if (id === "guess") { p = truthPairs(r.c)[0]; return [tr("hG1"), tr("hG2"), tr("hG3", { a: r.c[p[0]], b: r.c[p[1]], g: gcd(r.c[p[0]], r.c[p[1]]) })]; }
    if (id === "link") { p = pairsOf(w.t)[0]; return [tr("hG1"), tr("sLink"), p ? tr("hG3", { a: w.t[p[0]], b: w.t[p[1]], g: gcd(w.t[p[0]], w.t[p[1]]) }) : tr("hDone")]; }
    if (id === "type") return [tr("hT1"), tr("hT2"), tr("hT3")];
    if (id === "pickL") return [tr("hG1"), tr("hT3")];
    return [tr("hP1"), tr("hP2"), tr("hP3")];
  },
  working: function (r) {
    var c = cvals(r, S.w), sim = simulate(c), t = sim.t, out = [];
    if (!sim.steps.length) out.push(tr("wNone"));
    sim.steps.forEach(function (s) { out.push(tr("wCancel", { a: s.a, b: s.b, g: s.g })); });
    out.push(tr("wMult", { e1: t[0] + "×" + t[2] + "=" + t[0] * t[2], e2: t[1] + "×" + t[3] + "=" + t[1] * t[3], p: prodStr(c) }));
    out.push(tr("wLow"));
    return out;
  },
  snap: function (r, w, id) {
    var v = r.free ? w.vals.map(function (x) { return x === "" ? null : +x; }) : w.t;
    return { leftNumerator: v[0], leftDenominator: v[1], rightNumerator: v[2], rightDenominator: v[3], links: w.divs, cardIndex: S.i, product: S.closed && isPick(id) ? prodStr(cvals(r, w)) : null };
  },
  solve: function (r, id, w) {
    if (id === "guess") w.guess = truthPairs(r.c);
    if (id === "link") finishCancel(w);
    if (id === "type") w.vals = ["2", "3", "5", "7"];
    w.pair = null; w.sel = null;
  },
  wrong: function (r, id, w) {
    if (id === "guess") w.guess = [[0, 1]];
    if (id === "link") { var p = pairsOf(w.t); if (p.length > 1) applyDiv(w, p[0][0], p[0][1]); }
    if (id === "type") w.vals = ["6", "5", "10", "9"];
  },
  introArt: function (g, x, y, w, h) { txt(g, "12/7 × 5/24", x + w / 2, y + h / 2 + 14, { size: "xl", anchor: "middle", fill: C.accentDark }); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), isT = /^t[0-3]$/.test(name), idx = isT ? +name.charAt(1) : -1, to;
    if (id === "guess" || id === "link") {
      if (kind === "down" && isT) w.drag = { from: idx, x: x, y: y };
      else if (kind === "move" && w.drag) { w.drag.x = x; w.drag.y = y; }
      else if (kind === "up" && w.drag) {
        var from = w.drag.from; w.drag = null; to = tileAt(x, y);
        if (!moved) tapTile(from); else if (to >= 0 && to !== from) connect(from, to);
      } else if (kind === "cancel") w.drag = null;
    } else if (id === "type" && isT && (kind === "down" || kind === "up")) { if (w.cur !== idx || kind === "down") w.fresh = true; w.cur = idx; }
  },
  geo: function () { return { tiles: TL.map(function (t) { return [t.cx, t.cy]; }), t: S.w.t.slice() }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), G = geom(bw, bh, pk), conn = id === "guess" || id === "link", i, px;
    TL = G.tiles;
    if (id === "guess") txt(g, tr("cntGuess", { n: w.guess.length }), 56, 72, { size: "micro", weight: REG, fill: C.inkSoft });
    if (id === "link") txt(g, tr("cntLink", { n: w.divs }), 56, 72, { size: "micro", weight: REG, fill: C.inkSoft });
    [G.cx1, G.cx2].forEach(function (cx) { el("line", { x1: cx - 82, x2: cx + 82, y1: G.barY, y2: G.barY, stroke: C.ink, "stroke-width": 8, "stroke-linecap": "round" }, g); });
    /* threads go under the tiles; the tile hides the part inside it */
    if (id === "guess") {
      if (S.closed) truthPairs(r.c).forEach(function (p) { gline(g, [TL[p[0]].cx, TL[p[0]].cy], [TL[p[1]].cx, TL[p[1]].cy], C.good, 9); });
      else w.guess.forEach(function (p) { gline(g, [TL[p[0]].cx, TL[p[0]].cy], [TL[p[1]].cx, TL[p[1]].cy], C.purple, 8, "3 16"); });
    }
    if (id === "link" && w.pair) gline(g, [TL[w.pair[0]].cx, TL[w.pair[0]].cy], [TL[w.pair[1]].cx, TL[w.pair[1]].cy], C.purple, 10);
    if (conn && w.drag && !S.closed) { gline(g, [TL[w.drag.from].cx, TL[w.drag.from].cy], [w.drag.x, w.drag.y], C.purple, 8); pointDot(g, [w.drag.x, w.drag.y], "", { r: 12, fill: C.purple }); }
    el("circle", { cx: G.mx, cy: G.barY, r: 30, fill: C.cloth, stroke: C.hair, "stroke-width": 3 }, g);
    txt(g, "×", G.mx, G.barY + 18, { size: "xl", anchor: "middle", fill: C.ink });
    for (i = 0; i < 4; i++) {
      var o = {};
      if (conn && !S.closed && (w.sel === i || (id === "link" && w.pair && (w.pair[0] === i || w.pair[1] === i)))) { o.stroke = C.purple; o.sw = 8; }
      else if (id === "guess" && S.closed && truthPairs(r.c).some(function (p) { return p[0] === i || p[1] === i; })) { o.stroke = C.good; o.sw = 7; }
      else if (id === "type" && w.cur === i && !S.closed) { o.stroke = C.purple; o.sw = 8; }
      drawTile(g, r, w, i, o);
    }
    if (!r.free) for (i = 0; i < 4; i++) drawGhost(g, w, i);
    /* the right-hand side of the board */
    if (conn) {
      px = bw - 44 - 600;
      if (id === "link" && w.pair && !S.closed) panelDraw(g, px, 40, 600, bh - 80, w.t[w.pair[0]], w.t[w.pair[1]]);
      else if (id === "guess") listCard(g, px, 40, 600, bh - 80, ["gr1", "gr2", "gr3"], function () { w.guess = []; w.sel = null; sfx.tick(); }, !w.guess.length);
      else listCard(g, px, 40, 600, bh - 80, ["rule1", "rule2", "rule3"], function () { w.t = r.c.slice(); w.old = [[], [], [], []]; w.divs = 0; w.last = []; w.pair = null; w.sel = null; sfx.tick(); }, !w.divs);
    } else if (id === "type") {
      var kx = bw - 44 - 468, ky = Math.round((bh - 336) / 2) + 20, rows = [["1", "2", "3", "4"], ["5", "6", "7", "8"], ["9", "0", "B", "C"]];
      txt(g, tr("keyHint"), kx + 234, ky - 20, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: 468 });
      rows.forEach(function (row, ri) {
        row.forEach(function (k, ci) {
          bbtn(g, "k:" + k, k === "B" ? "back" : k === "C" ? "clear" : k, kx + ci * 120, ky + ri * 116, 108, 104, k === "B" ? "←" : k, (function (kk) { return function () { typeKey(kk); }; })(k), { kind: "ghost", size: "prompt", disabled: S.closed });
        });
      });
    } else pickCard(g, bw, bh, r, id, w);
    /* the grab targets go LAST, so nothing drawn later can sit on top of them */
    if ((conn || id === "type") && !S.closed) for (i = 0; i < 4; i++) {
      var hg = grp(g, { "data-drag": "t" + i });
      el("rect", { x: TL[i].x - 6, y: TL[i].y - 6, width: TL[i].w + 12, height: TL[i].h + 12, rx: 26, fill: "transparent" }, hg);
    }
  },
  pillKeys: { sGuess: 0, sLink: 0, sPickP: 0, sType: 0, sPickL: 0, mGuessOn: { a: 12, b: 24 }, mGuessOff: 0, mNoShare: { a: 15, b: 28 }, mTwoSide: 0, mPanel: { a: 12, b: 24, g: 12 }, mDiv: { a: 12, a2: 1, b: 24, b2: 2 }, mAllDone: 0, mMult: { t: 36, b: 1 }, mRange: 0, rGuess: 0, rLink: 0, rPickP: { p: "63/19" }, rType: 0, rPickL: 0, xGuess: 0, xLink: 0, xPick: 0, xType: { a: 12, b: 24, g: 12 }, xPickL: 0, aGuess: 0, aLink: 0, aPick: 0, aType: 0, hG1: 0, hG2: 0, hG3: { a: 12, b: 24, g: 12 }, hL3: 0, hDone: 0, hP1: 0, hP2: 0, hP3: 0, hT1: 0, hT2: 0, hT3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "cancel_then_multiply" });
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
