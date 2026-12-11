// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch5_viral_newtools/class6_ch5_eratosthenes_sieve.html ("Eratosthenes Sieve", M2.S11.T11.C59.2D1; the HTML's own id was class6_ch5_eratosthenes_sieve).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S11.T11.C59.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Eratosthenes Sieve board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Eratosthenes Sieve"></svg>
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
/* Eratosthenes Sieve · M2.S11.T11.C59.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 5 Prime Time.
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
var TOOL_ID = "M2.S11.T11.C59.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "ch5:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Eratosthenes Sieve
// KEY: eratosthenes_sieve
// PICS: hero_sieve

/* NCERT Ganita Prakash Grade 6 ch 5 "Prime Time", the Sieve of Eratosthenes. Learning object: a 10 x 10 board of 1..100 that the child SIEVES.
   Next step circles the first uncrossed number and crosses out its multiples; every cell state is computed from the sieve (EV below), never typed in. */
Object.assign(STR, {
  title: ["Eratosthenes Sieve", "एराटोस्थनीज़ की छलनी", "ઇરેટોસ્થેનિસની ચાળણી"],
  blurb: ["Circle a prime. Cross out its multiples.", "अभाज्य को घेरो। उसके गुणज काटो।", "અવિભાજ્યને ગોળ કરો. તેના ગુણિત છેકો."],
  finishTitle: ["The sieve finds every prime", "छलनी हर अभाज्य संख्या ढूँढ़ती है", "ચાળણી દરેક અવિભાજ્ય શોધે છે"],
  /* task cards */
  tRunN: ["Press Next step {n} times.", "अगला कदम {n} बार दबाओ।", "આગળનું પગલું {n} વાર દબાવો."],
  tRun1: ["Press Next step once more.", "अगला कदम एक बार और दबाओ।", "આગળનું પગલું ફરી એક વાર દબાવો."],
  tRunTo: ["Press Next step until every number up to {l} is circled or crossed out.", "अगला कदम तब तक दबाओ जब तक {l} तक की हर संख्या घेरी या कटी न हो।", "{l} સુધીની દરેક સંખ્યા ગોળ કે છેકાય ત્યાં સુધી આગળનું પગલું દબાવો."],
  tNext: ["Which number will the sieve circle next? Tap it.", "छलनी अगली कौन-सी संख्या घेरेगी? उसे दबाओ।", "ચાળણી હવે કઈ સંખ્યા ગોળ કરશે? તેને ટેપ કરો."],
  tNew: ["Tap the smallest number that {p} crossed out for the first time.", "वह सबसे छोटी संख्या दबाओ जिसे {p} ने पहली बार काटा।", "જે સૌથી નાની સંખ્યા {p} એ પહેલી વાર છેકી તેને ટેપ કરો."],
  tKeys: ["How many primes are there from 1 to {l}? Type it.", "1 से {l} तक कितनी अभाज्य संख्याएँ हैं? लिखो।", "1 થી {l} સુધીમાં કેટલી અવિભાજ્ય સંખ્યાઓ છે? લખો."],
  tTwin: ["Twin primes differ by 2. Tap the smaller one of each pair up to {l}.", "जुड़वाँ अभाज्य में 2 का अंतर होता है। {l} तक हर जोड़े की छोटी संख्या दबाओ।", "જોડિયા અવિભાજ્યમાં 2 નો તફાવત હોય. {l} સુધી દરેક જોડીની નાની સંખ્યા ટેપ કરો."],
  tBig: ["Tap the largest prime below {l}.", "{l} से छोटी सबसे बड़ी अभाज्य संख्या दबाओ।", "{l} થી નાની સૌથી મોટી અવિભાજ્ય સંખ્યા ટેપ કરો."],
  pOne: ["Why is 1 crossed out first?", "1 सबसे पहले क्यों कटता है?", "1 સૌથી પહેલાં કેમ છેકાય છે?"],
  pOdd: ["Which odd number here is crossed out?", "इनमें से कौन-सी विषम संख्या कटी है?", "આમાંથી કઈ એકી સંખ્યા છેકાયેલી છે?"],
  pEven: ["Which number is the only even prime?", "कौन-सी संख्या अकेली सम अभाज्य है?", "કઈ સંખ્યા એકમાત્ર બેકી અવિભાજ્ય છે?"],
  pGap: ["How many crossed-out numbers sit between {a} and {b}?", "{a} और {b} के बीच कितनी कटी हुई संख्याएँ हैं?", "{a} અને {b} વચ્ચે કેટલી છેકાયેલી સંખ્યાઓ છે?"],
  oOne1: ["Only one factor", "सिर्फ़ एक गुणनखंड", "ફક્ત એક અવયવ"], oOne2: ["It is odd", "यह विषम है", "તે એકી છે"], oOne3: ["A multiple of 2", "2 का गुणज", "2 નો ગુણિત"],
  /* board words */
  found: ["Primes found: {n}", "मिले अभाज्य: {n}", "મળેલા અવિભાજ્ય: {n}"],
  nextStep: ["Next step", "अगला कदम", "આગળનું પગલું"], runOn: ["Run on", "चलाते जाओ", "ચલાવતા જાઓ"], back: ["Back", "पीछे", "પાછળ"], clear: ["Clear", "मिटाओ", "ભૂંસો"],
  picked: ["Picked: {n}", "चुना: {n}", "પસંદ: {n}"], pickedNone: ["Picked: –", "चुना: –", "પસંદ: –"], pairs: ["Pairs: {n}", "जोड़े: {n}", "જોડી: {n}"],
  /* pill: stage prompts */
  sayRun: ["Press Next step. Watch the sieve work.", "अगला कदम दबाओ। छलनी का काम देखो।", "આગળનું પગલું દબાવો. ચાળણીનું કામ જુઓ."],
  sayTap: ["Predict first. Tap the number.", "पहले अनुमान लगाओ। संख्या दबाओ।", "પહેલાં અનુમાન કરો. સંખ્યા ટેપ કરો."],
  sayKeys: ["Count the primes. Type the number.", "अभाज्य गिनो। संख्या लिखो।", "અવિભાજ્ય ગણો. સંખ્યા લખો."],
  sayTwin: ["Tap the smaller number of a pair.", "जोड़े की छोटी संख्या दबाओ।", "જોડીની નાની સંખ્યા ટેપ કરો."],
  sayPick: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  /* pill: what each step and each tap did */
  eOne: ["1 is neither prime nor composite.", "1 न अभाज्य है, न भाज्य।", "1 ન અવિભાજ્ય છે, ન ભાજ્ય."],
  eCirc: ["Circled {p}. Crossed out {c} more.", "{p} को घेरा। {c} और काटे।", "{p} ગોળ કર્યો. {c} વધુ છેક્યા."],
  eCirc0: ["Circled {p}. No new number to cross.", "{p} को घेरा। कोई नई संख्या नहीं कटी।", "{p} ગોળ કર્યો. કોઈ નવી સંખ્યા છેકાઈ નથી."],
  mPrime: ["{n} is prime. Only 1 and {n} divide it.", "{n} अभाज्य है। इसे केवल 1 और {n} भाग देते हैं।", "{n} અવિભાજ્ય છે. તેને ફક્ત 1 અને {n} ભાગે છે."],
  mTwo: ["2 is prime. It is the only even prime.", "2 अभाज्य है। यह अकेली सम अभाज्य है।", "2 અવિભાજ્ય છે. એ એકમાત્ર બેકી અવિભાજ્ય છે."],
  mCross: ["{n} = {p} × {q}. Crossed by {p}.", "{n} = {p} × {q}। {p} ने काटा।", "{n} = {p} × {q}. {p} એ છેક્યો."],
  mOpen: ["{n} is not crossed out yet.", "{n} अभी कटा नहीं है।", "{n} હજી છેકાયો નથી."],
  mPicked: ["You picked {n}. Press Check.", "आपने {n} चुना। जाँचें दबाओ।", "તમે {n} પસંદ કર્યો. તપાસો દબાવો."],
  mTwNot: ["{n} is not prime.", "{n} अभाज्य नहीं है।", "{n} અવિભાજ્ય નથી."],
  mTwNo: ["{m} is not prime. No twin pair.", "{m} अभाज्य नहीं है। जोड़ा नहीं बनता।", "{m} અવિભાજ્ય નથી. જોડી બનતી નથી."],
  mTwOut: ["{m} is more than {l}. Not counted.", "{m}, {l} से बड़ा है। गिना नहीं जाएगा।", "{m}, {l} કરતાં મોટો છે. ગણાશે નહીં."],
  mTwIn: ["Stay between 1 and {l}.", "1 से {l} के बीच ही रहो।", "1 થી {l} વચ્ચે જ રહો."],
  mTwOk: ["{n} and {m}: both prime. A twin pair!", "{n} और {m}: दोनों अभाज्य। जुड़वाँ जोड़ा!", "{n} અને {m}: બંને અવિભાજ્ય. જોડિયા જોડી!"],
  mTwOff: ["Pair {n}, {m} removed.", "जोड़ा {n}, {m} हटाया।", "જોડી {n}, {m} હટાવી."],
  /* pill: right, miss, answer */
  rRun: ["Good. Now look at the board.", "बढ़िया। अब बोर्ड देखो।", "સરસ. હવે બોર્ડ જુઓ."],
  rNext: ["Yes! {n} is the first one left open.", "हाँ! {n} पहली खुली संख्या है।", "હા! {n} પહેલી ખુલ્લી સંખ્યા છે."],
  rNew: ["Yes! {n} = {p} × {q}, first crossed by {p}.", "हाँ! {n} = {p} × {q}, पहली बार {p} ने काटा।", "હા! {n} = {p} × {q}, પહેલી વાર {p} એ છેક્યો."],
  rKeys: ["Yes! {n} primes from 1 to {l}.", "हाँ! 1 से {l} तक {n} अभाज्य।", "હા! 1 થી {l} સુધી {n} અવિભાજ્ય."],
  rTwin: ["All {n} twin pairs found!", "सभी {n} जुड़वाँ जोड़े मिल गए!", "બધી {n} જોડિયા જોડી મળી!"],
  rBig: ["Yes! {n} is the largest prime below {l}.", "हाँ! {l} से छोटी सबसे बड़ी अभाज्य {n} है।", "હા! {l} થી નાની સૌથી મોટી અવિભાજ્ય {n} છે."],
  rOne: ["Right. A prime has exactly two factors.", "सही। अभाज्य के ठीक दो गुणनखंड होते हैं।", "સાચું. અવિભાજ્યના બરાબર બે અવયવ હોય છે."],
  rOdd: ["Right. Odd does not mean prime.", "सही। विषम का मतलब अभाज्य नहीं।", "સાચું. એકી એટલે અવિભાજ્ય નહીં."],
  rEven: ["Right. 2 is the only even prime.", "सही। 2 ही अकेली सम अभाज्य है।", "સાચું. 2 જ એકમાત્ર બેકી અવિભાજ્ય છે."],
  rGap: ["Right. {n} crossed-out numbers in a row.", "सही। लगातार {n} कटी हुई संख्याएँ।", "સાચું. સળંગ {n} છેકાયેલી સંખ્યાઓ."],
  missNextC: ["{n} is crossed out already.", "{n} पहले ही कट चुका है।", "{n} પહેલેથી છેકાઈ ગયો છે."],
  missNextP: ["{n} is already circled.", "{n} पहले ही घेरा जा चुका है।", "{n} પહેલેથી ગોળ થઈ ગયો છે."],
  missNextF: ["Find the first number left uncrossed.", "बिना कटी पहली संख्या ढूँढ़ो।", "છેકાયા વગરની પહેલી સંખ્યા શોધો."],
  missNewN: ["{p} did not newly cross out {n}.", "{n} को {p} ने पहली बार नहीं काटा।", "{n} ને {p} એ પહેલી વાર છેક્યો નથી."],
  missNewS: ["Find the smallest of the new ones.", "नए कटे हुओं में सबसे छोटा ढूँढ़ो।", "નવા છેકાયેલામાં સૌથી નાનો શોધો."],
  missBigC: ["{n} is crossed out. It is not prime.", "{n} कटा है। यह अभाज्य नहीं है।", "{n} છેકાયેલો છે. તે અવિભાજ્ય નથી."],
  missBigS: ["{n} is prime, but a larger one exists.", "{n} अभाज्य है, पर इससे बड़ी भी है।", "{n} અવિભાજ્ય છે, પણ તેથી મોટી પણ છે."],
  missKeys: ["Not {n}. Count the primes up to {l}.", "{n} नहीं। {l} तक अभाज्य गिनो।", "{n} નથી. {l} સુધીના અવિભાજ્ય ગણો."],
  missTwin: ["Some twin pairs are still missing.", "कुछ जुड़वाँ जोड़े अभी छूटे हैं।", "કેટલીક જોડિયા જોડી હજી રહી ગઈ છે."],
  missPick: ["Look at the board again.", "बोर्ड फिर से देखो।", "બોર્ડ ફરી જુઓ."],
  ansRun: ["Here is where the sieve should be.", "छलनी यहाँ तक पहुँचनी चाहिए।", "ચાળણી અહીં સુધી પહોંચવી જોઈએ."],
  ansNext: ["{n} is the first number left uncrossed.", "{n} बिना कटी पहली संख्या है।", "{n} છેકાયા વગરની પહેલી સંખ્યા છે."],
  ansNew: ["{n} = {p} × {q}, first crossed by {p}.", "{n} = {p} × {q}, पहली बार {p} ने काटा।", "{n} = {p} × {q}, પહેલી વાર {p} એ છેક્યો."],
  ansKeys: ["There are {n} primes from 1 to {l}.", "1 से {l} तक {n} अभाज्य हैं।", "1 થી {l} સુધી {n} અવિભાજ્ય છે."],
  ansTwin: ["Pairs: {l}", "जोड़े: {l}", "જોડી: {l}"],
  ansBig: ["The largest prime below {l} is {n}.", "{l} से छोटी सबसे बड़ी अभाज्य {n} है।", "{l} થી નાની સૌથી મોટી અવિભાજ્ય {n} છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting -> strategic -> specific */
  hRun1: ["Which is the first number left uncrossed?", "बिना कटी पहली संख्या कौन-सी है?", "છેકાયા વગરની પહેલી સંખ્યા કઈ છે?"],
  hRun2: ["The first uncrossed number is prime.", "बिना कटी पहली संख्या अभाज्य होती है।", "છેકાયા વગરની પહેલી સંખ્યા અવિભાજ્ય હોય છે."],
  hRun3: ["Circle it. Cross out all its multiples.", "उसे घेरो। उसके सभी गुणज काटो।", "તેને ગોળ કરો. તેના બધા ગુણિત છેકો."],
  hTap2: ["Crossed-out numbers cannot be prime.", "कटी हुई संख्या अभाज्य नहीं होती।", "છેકાયેલી સંખ્યા અવિભાજ્ય ન હોય."],
  hTap3: ["Skip the grey ones. Tap the first open one.", "धूसर छोड़ो। पहली खुली संख्या दबाओ।", "રાખોડી છોડો. પહેલી ખુલ્લી સંખ્યા ટેપ કરો."],
  hNew1: ["Watch what flashes when {p} is circled.", "{p} घेरने पर क्या चमकता है, देखो।", "{p} ગોળ થાય ત્યારે શું ઝબકે છે તે જુઓ."],
  hNew2: ["Some were already grey before {p}.", "{p} से पहले कुछ पहले ही धूसर थे।", "{p} પહેલાં કેટલીક રાખોડી થઈ ગઈ હતી."],
  hNew3: ["Tap the smallest outlined grey number.", "रेखा वाली सबसे छोटी धूसर संख्या दबाओ।", "કિનારીવાળી સૌથી નાની રાખોડી સંખ્યા ટેપ કરો."],
  hKeys1: ["Look only at the numbers 1 to {l}.", "सिर्फ़ 1 से {l} तक की संख्याएँ देखो।", "ફક્ત 1 થી {l} સુધીની સંખ્યાઓ જુઓ."],
  hKeys2: ["Count the circled numbers there.", "वहाँ घेरी हुई संख्याएँ गिनो।", "ત્યાં ગોળ કરેલી સંખ્યાઓ ગણો."],
  hKeys3: ["Count along: {l} and so on.", "गिनते जाओ: {l} और आगे।", "ગણતા જાઓ: {l} અને આગળ."],
  hTwin1: ["A twin pair is two primes 2 apart.", "जुड़वाँ जोड़ा 2 के अंतर वाले दो अभाज्य हैं।", "જોડિયા જોડી એટલે 2 ના તફાવતવાળા બે અવિભાજ્ય."],
  hTwin2: ["Look for circled numbers with a gap of 2.", "2 के अंतर वाली घेरी संख्याएँ ढूँढ़ो।", "2 ના તફાવતવાળી ગોળ સંખ્યાઓ શોધો."],
  hTwin3: ["Try {a} and {b}: both circled? Tap {a}.", "{a} और {b} देखो: दोनों घेरे हैं? {a} दबाओ।", "{a} અને {b} જુઓ: બંને ગોળ છે? {a} ટેપ કરો."],
  hBig1: ["Look at the end of the board.", "बोर्ड के अंत को देखो।", "બોર્ડના અંતે જુઓ."],
  hBig2: ["The biggest numbers are at the bottom.", "सबसे बड़ी संख्याएँ नीचे हैं।", "સૌથી મોટી સંખ્યાઓ નીચે છે."],
  hBig3: ["Go up from 100. Tap the first circled one.", "100 से ऊपर चलो। पहली घेरी संख्या दबाओ।", "100 થી ઉપર જાઓ. પહેલી ગોળ સંખ્યા ટેપ કરો."],
  hOne1: ["Look at what happened to 1.", "देखो 1 के साथ क्या हुआ।", "જુઓ 1 નું શું થયું."],
  hOne2: ["A prime has exactly two factors.", "अभाज्य के ठीक दो गुणनखंड होते हैं।", "અવિભાજ્યના બરાબર બે અવયવ હોય છે."],
  hOne3: ["How many factors does 1 have?", "1 के कितने गुणनखंड हैं?", "1 ને કેટલા અવયવ છે?"],
  hOdd1: ["Find these odd numbers on the board.", "इन विषम संख्याओं को बोर्ड पर ढूँढ़ो।", "આ એકી સંખ્યાઓ બોર્ડ પર શોધો."],
  hOdd2: ["Odd numbers can be multiples too.", "विषम संख्याएँ भी गुणज हो सकती हैं।", "એકી સંખ્યાઓ પણ ગુણિત હોઈ શકે."],
  hOdd3: ["Look at {n}. {p} crossed it out.", "{n} को देखो। {p} ने इसे काटा।", "{n} જુઓ. {p} એ તેને છેક્યો."],
  hEven1: ["Look at the multiples of 2.", "2 के गुणज देखो।", "2 ના ગુણિત જુઓ."],
  hEven2: ["Every even number but one is crossed out.", "एक को छोड़ हर सम संख्या कटी है।", "એક સિવાય દરેક બેકી સંખ્યા છેકાયેલી છે."],
  hEven3: ["Which even number is circled?", "कौन-सी सम संख्या घेरी हुई है?", "કઈ બેકી સંખ્યા ગોળ કરેલી છે?"],
  hGap1: ["Find {a} and {b} on the board.", "बोर्ड पर {a} और {b} ढूँढ़ो।", "બોર્ડ પર {a} અને {b} શોધો."],
  hGap2: ["Count the grey cells between them.", "उनके बीच के धूसर खाने गिनो।", "તેમની વચ્ચેનાં રાખોડી ખાનાં ગણો."],
  hGap3: ["Count the numbers from {c} to {d}.", "{c} से {d} तक संख्याएँ गिनो।", "{c} થી {d} સુધીની સંખ્યાઓ ગણો."],
  /* the working shown after a round */
  w1: ["A number left uncrossed has no smaller circled number dividing it.", "बिना कटी संख्या को कोई छोटी घेरी संख्या भाग नहीं देती।", "છેકાયા વગરની સંખ્યાને કોઈ નાની ગોળ સંખ્યા ભાગતી નથી."],
  w2: ["So it has only two factors: 1 and itself.", "इसलिए इसके केवल दो गुणनखंड हैं: 1 और वह स्वयं।", "તેથી તેના ફક્ત બે અવયવ છે: 1 અને તે પોતે."],
  wNext: ["{a} is crossed out, so {n} is next.", "{a} कट चुका है, इसलिए अगला {n} है।", "{a} છેકાઈ ગયો છે, તેથી આગળ {n} છે."],
  wCount: ["{n} primes are circled from 1 to {l}.", "1 से {l} तक {n} अभाज्य घेरे गए हैं।", "1 થી {l} સુધી {n} અવિભાજ્ય ગોળ થયા છે."],
  wNew: ["{p} × {p} = {m}. Smaller multiples of {p} were gone.", "{p} × {p} = {m}। {p} के छोटे गुणज पहले ही कट चुके थे।", "{p} × {p} = {m}. {p} ના નાના ગુણિત પહેલેથી છેકાઈ ગયા હતા."],
  wTwin: ["Twin pairs: {l}", "जुड़वाँ जोड़े: {l}", "જોડિયા જોડી: {l}"],
  wBig: ["{a} and {b} are primes. {c} crossed-out numbers sit between.", "{a} और {b} अभाज्य हैं। बीच में {c} कटी संख्याएँ हैं।", "{a} અને {b} અવિભાજ્ય છે. વચ્ચે {c} છેકાયેલી સંખ્યાઓ છે."]
});

/* ---- the sieve, computed once: EV[i] = what the (i+1)th press does. cross = numbers that turn grey for the first time, mult = every multiple it flashes ---- */
var EV = (function () {
  var ev = [{ n: 1, one: true, cross: [], mult: [] }], x = [], n, m, c, all;
  for (n = 2; n <= 100; n++) if (!x[n]) {
    c = []; all = [];
    for (m = 2 * n; m <= 100; m += n) { all.push(m); if (!x[m]) { x[m] = 1; c.push(m); } }
    ev.push({ n: n, cross: c, mult: all });
  }
  return ev;
})();
function kAfter(p) { for (var i = 0; i < EV.length; i++) if (EV[i].n === p) return i + 1; return 0; }
function stateAt(k) {   /* st[n]: 0 open, 1 circled (prime), 2 crossed out; by[n] = the circled number that crossed it out */
  var st = [], by = [], i, j, e;
  for (i = 0; i < k; i++) { e = EV[i]; if (e.one) { st[1] = 2; by[1] = 0; } else { st[e.n] = 1; for (j = 0; j < e.cross.length; j++) { st[e.cross[j]] = 2; by[e.cross[j]] = e.n; } } }
  return { st: st, by: by };
}
function primesTo(l) { var a = [], i; for (i = 1; i < EV.length; i++) if (EV[i].n <= l) a.push(EV[i].n); return a; }
function isP(n) { return n > 1 && EV.some(function (e) { return !e.one && e.n === n; }); }
function foundAt(k) { var c = 0, i; for (i = 0; i < k; i++) if (!EV[i].one) c++; return c; }
function nextOpen(k) { var s = stateAt(k).st, n; for (n = 2; n <= 100; n++) if (!s[n]) return n; return 0; }
function twinLows(l) { return primesTo(l - 2).filter(function (p) { return isP(p + 2) && p + 2 <= l; }); }
function twinText(l) { return twinLows(l).map(function (p) { return "(" + p + ", " + (p + 2) + ")"; }).join(" "); }
function maxGap() {   /* the longest run of crossed-out numbers between two primes up to 100: {a, b} */
  var ps = primesTo(100), best = { a: 2, b: 3 }, i; for (i = 1; i < ps.length; i++) if (ps[i] - ps[i - 1] > best.b - best.a) best = { a: ps[i - 1], b: ps[i] }; return best;
}
function newCross(r) { return EV[kAfter(7) - 1].cross; }
function cardAns(r) {
  var l = r.lim;
  if (r.card === "next") return nextOpen(kAfter(3));
  if (r.card === "count") return primesTo(l).length;
  if (r.card === "new") return Math.min.apply(null, newCross(r));
  if (r.card === "big") return primesTo(99).pop();
  return twinLows(l);
}

var RR = [
  { card: "next", steps: ["run3", "tapnext", "run4"], runs: { run3: { to: kAfter(3), t: "tRunN", n: kAfter(3) }, run4: { to: kAfter(5), t: "tRun1" } } },
  { card: "count", lim: 30, pk: "one", steps: ["run11", "keys", "pick"], runs: { run11: { to: kAfter(29), t: "tRunTo" } } },
  { card: "count", lim: 100, pk: "odd", steps: ["run26", "keys", "pick"], runs: { run26: { to: EV.length, t: "tRunTo" } } },
  { card: "new", steps: ["run4", "run5", "tapnew"], runs: { run4: { to: kAfter(5), t: "tRunN", n: kAfter(5) }, run5: { to: kAfter(7), t: "tRun1" } } },
  { card: "twin", lim: 30, pk: "even", steps: ["run11", "twin", "pick"], runs: { run11: { to: kAfter(29), t: "tRunTo" } } },
  { card: "big", lim: 100, pk: "gap", steps: ["run26", "tapbig", "pick"], runs: { run26: { to: EV.length, t: "tRunTo" } } }
];
var GG = { x: 44, y: 38, cw: 92, ch: 46 }, PW = 440, AUTO = { to: 0 };
function limOf(r) { return r.lim || 100; }
function capOf() { var r = roundOf(), id = stepId(); return r.runs && r.runs[id] ? r.runs[id].to : S.w.k; }
function cellAt(x, y) {
  var c = Math.floor((x - GG.x) / GG.cw), rw = Math.floor((y - GG.y) / GG.ch);
  return c < 0 || c > 9 || rw < 0 || rw > 9 ? 0 : rw * 10 + c + 1;
}
function evMsg(e) { return e.one ? tr("eOne") : e.cross.length ? tr("eCirc", { p: e.n, c: e.cross.length }) : tr("eCirc0", { p: e.n }); }
function doEvent() {
  var w = S.w, e = EV[w.k]; w.k++; w.fl = now(); w.sel = []; tween(1400); sfx.pop(); say(evMsg(e), "info"); R.lastAct = now();
}
function stepOnce() { var w = S.w; if (AUTO.to || w.k >= capOf()) return; doEvent(); }
function stepBack() { var w = S.w; if (AUTO.to || w.k <= 0) return; w.k--; w.fl = 0; sfx.tick(); say(w.k ? evMsg(EV[w.k - 1]) : tr(stageSayKey()), "info"); }
function runOn() {
  var w = S.w, to = capOf(); if (AUTO.to || w.k >= to) return; AUTO.to = to;
  (function go() {
    if (!S || S.w !== w || w.k >= AUTO.to) { AUTO.to = 0; invalidate(); return; }
    doEvent(); invalidate(); later(430, go);
  })();
}
function stageSayKey() { var id = stepId(); return isPick(id) ? "sayPick" : id.indexOf("run") === 0 ? "sayRun" : id === "keys" ? "sayKeys" : id === "twin" ? "sayTwin" : "sayTap"; }
function explain(n) {
  var w = S.w, s = stateAt(w.k), t;
  if (n === 1) t = tr("eOne");
  else if (s.st[n] === 1) t = n === 2 ? tr("mTwo") : tr("mPrime", { n: n });
  else if (s.st[n] === 2) t = tr("mCross", { n: n, p: s.by[n], q: n / s.by[n] });
  else t = tr("mOpen", { n: n });
  sfx.tick(); say(t, "info");
}
function tapCell(n) {
  var w = S.w, r = roundOf(), id = stepId(), l = limOf(r), m, i;
  if (id.indexOf("tap") === 0) { w.sel = [n]; sfx.tick(); say(tr("mPicked", { n: n }), "info"); return; }
  if (id !== "twin") { explain(n); return; }
  m = n + 2;
  if (n > l) { softMiss(tr("mTwIn", { l: l })); return; }
  if (!isP(n)) { softMiss(tr("mTwNot", { n: n })); return; }
  if (m > l) { softMiss(tr("mTwOut", { m: m, l: l })); return; }
  if (!isP(m)) { softMiss(tr("mTwNo", { m: m })); return; }
  i = w.sel.indexOf(n);
  if (i >= 0) { w.sel.splice(i, 1); sfx.tick(); say(tr("mTwOff", { n: n, m: m }), "info"); }
  else { w.sel.push(n); w.sel.sort(function (a, b) { return a - b; }); sfx.pop(); say(tr("mTwOk", { n: n, m: m }), "good"); }
}
function pickOf(r) {
  var k = r.pk, g, c, i;
  if (k === "one") return { q: "pOne", opts: [tr("oOne3"), tr("oOne1"), tr("oOne2")], ans: tr("oOne1") };
  if (k === "odd") { c = 9; for (i = 3; i <= 99; i += 2) if (!isP(i)) { c = i; break; } return { q: "pOdd", opts: [String(c), "5", "7"], ans: String(c) }; }
  if (k === "even") return { q: "pEven", opts: ["4", "6", "2"], ans: "2" };
  g = maxGap(); c = g.b - g.a - 1; return { q: "pGap", opts: [String(c + 1), String(c), String(c - 1)], ans: String(c) };
}
function runsPrev(r, id) { return r.steps.indexOf(id); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { AUTO.to = 0; return { k: 0, fl: 0, sel: [], typ: "" }; },
  task: function (r, id, w) {
    var l = limOf(r), g;
    if (id.indexOf("run") === 0) { var d = r.runs[id]; return tr(d.t, { n: d.n, l: l }); }
    if (id === "tapnext") return tr("tNext");
    if (id === "tapnew") return tr("tNew", { p: 7 });
    if (id === "tapbig") return tr("tBig", { l: l });
    if (id === "keys") return tr("tKeys", { l: l });
    if (id === "twin") return tr("tTwin", { l: l });
    g = maxGap(); return tr(pickOf(r).q, { a: g.a, b: g.b });
  },
  say: function (r, id) { return tr(stageSayKey()); },
  ready: function (r, id, w) {
    if (id.indexOf("run") === 0) return w.k >= r.runs[id].to && !AUTO.to;
    if (id.indexOf("tap") === 0) return w.sel.length === 1;
    if (id === "keys") return w.typ.length > 0;
    if (id === "twin") return w.sel.length > 0;
    return true;
  },
  judge: function (r, id, w) {
    var n = w.sel[0], s, nc, a = cardAns(r);
    if (id === "tapnext") { if (n === a) return null; s = stateAt(w.k).st[n]; return { kind: s === 2 ? "c" : s === 1 ? "p" : "f", n: n }; }
    if (id === "tapnew") { if (n === a) return null; nc = newCross(r); return { kind: nc.indexOf(n) < 0 ? "nn" : "ns", n: n }; }
    if (id === "tapbig") { if (n === a) return null; s = stateAt(w.k).st[n]; return { kind: s === 2 || n === 1 ? "c" : "s", n: n }; }
    if (id === "keys") return +w.typ === a ? null : { n: +w.typ };
    if (id === "twin") return w.sel.join() === a.join() ? null : { kind: "missing" };
    return null;
  },
  reveal: function (r, id, w) {
    var a = cardAns(r);
    if (id.indexOf("run") === 0) w.k = r.runs[id].to;
    if (id.indexOf("tap") === 0) w.sel = [a];
    if (id === "keys") w.typ = String(a);
    if (id === "twin") w.sel = a.slice();
    AUTO.to = 0;
  },
  pick: function (r, id) { var p = pickOf(r); return { opts: p.opts, ans: p.ans }; },
  truth: function (r) { var a = cardAns(r); return Array.isArray(a) ? twinText(limOf(r)) : String(a); },
  msg: function (r, id, kind, j) {
    var a = cardAns(r), l = limOf(r), p;
    if (isPick(id)) return kind === "right" ? tr({ one: "rOne", odd: "rOdd", even: "rEven", gap: "rGap" }[r.pk], { n: maxGap().b - maxGap().a - 1 }) : kind === "ans" ? tr("ansPick") : tr("missPick");
    if (id.indexOf("run") === 0) return kind === "right" ? tr("rRun") : tr("ansRun");
    if (id === "tapnext") return kind === "right" ? tr("rNext", { n: a }) : kind === "ans" ? tr("ansNext", { n: a }) : tr(j.kind === "c" ? "missNextC" : j.kind === "p" ? "missNextP" : "missNextF", { n: j.n });
    if (id === "tapnew") { p = EV[kAfter(7) - 1].n; return kind === "miss" ? tr(j.kind === "nn" ? "missNewN" : "missNewS", { n: j.n, p: p }) : tr(kind === "right" ? "rNew" : "ansNew", { n: a, p: p, q: a / p }); }
    if (id === "tapbig") return kind === "right" ? tr("rBig", { n: a, l: l }) : kind === "ans" ? tr("ansBig", { n: a, l: l }) : tr(j.kind === "c" ? "missBigC" : "missBigS", { n: j.n });
    if (id === "keys") return kind === "right" ? tr("rKeys", { n: a, l: l }) : kind === "ans" ? tr("ansKeys", { n: a, l: l }) : tr("missKeys", { n: j.n, l: l });
    return kind === "right" ? tr("rTwin", { n: a.length }) : kind === "ans" ? tr("ansTwin", { l: twinText(l) }) : tr("missTwin");
  },
  hints: function (r, id, w) {
    var l = limOf(r), g, pk, ps;
    if (id.indexOf("run") === 0) return [tr("hRun1"), tr("hRun2"), tr("hRun3")];
    if (id === "tapnext" || id === "tapbig") return id === "tapbig" ? [tr("hBig1"), tr("hBig2"), tr("hBig3")] : [tr("hRun1"), tr("hTap2"), tr("hTap3")];
    if (id === "tapnew") return [tr("hNew1", { p: 7 }), tr("hNew2", { p: 7 }), tr("hNew3")];
    if (id === "keys") { ps = primesTo(l).slice(0, 5).join(", "); return [tr("hKeys1", { l: l }), tr("hKeys2"), tr("hKeys3", { l: ps })]; }
    if (id === "twin") { ps = twinLows(l)[0]; return [tr("hTwin1"), tr("hTwin2"), tr("hTwin3", { a: ps, b: ps + 2 })]; }
    g = maxGap(); pk = r.pk;
    if (pk === "one") return [tr("hOne1"), tr("hOne2"), tr("hOne3")];
    if (pk === "odd") { var c = +pickOf(r).ans; return [tr("hOdd1"), tr("hOdd2"), tr("hOdd3", { n: c, p: stateAt(EV.length).by[c] })]; }
    if (pk === "even") return [tr("hEven1"), tr("hEven2"), tr("hEven3")];
    return [tr("hGap1", { a: g.a, b: g.b }), tr("hGap2"), tr("hGap3", { c: g.a + 1, d: g.b - 1 })];
  },
  working: function (r) {
    var a = cardAns(r), l = limOf(r), g = maxGap(), p = EV[kAfter(7) - 1].n, extra;
    if (r.card === "next") extra = tr("wNext", { a: 4, n: a });
    else if (r.card === "count") extra = tr("wCount", { n: a, l: l });
    else if (r.card === "new") extra = tr("wNew", { p: p, m: p * p });
    else if (r.card === "twin") extra = tr("wTwin", { l: twinText(l) });
    else extra = tr("wBig", { a: g.a, b: g.b, c: g.b - g.a - 1 });
    return [tr("w1"), tr("w2"), extra];
  },
  snap: function (r, w, id) {
    var s = stateAt(w.k), cr = 0, n;
    for (n = 1; n <= 100; n++) if (s.st[n] === 2) cr++;
    return { sieveSteps: w.k, primesFound: foundAt(w.k), circled: primesTo(100).filter(function (p) { return s.st[p] === 1; }), crossedOut: cr, selected: w.sel.slice(), typed: w.typ };
  },
  solve: function (r, id, w) { if (id.indexOf("run") === 0) w.k = r.runs[id].to; else if (!isPick(id)) this.reveal(r, id, w); AUTO.to = 0; },
  wrong: function (r, id, w) {
    if (id === "tapnext" || id === "tapbig" || id === "tapnew") w.sel = [id === "tapnew" ? 4 : id === "tapbig" ? 2 : 4];
    if (id === "keys") w.typ = String(cardAns(r) + 3);
    if (id === "twin") w.sel = [twinLows(limOf(r))[0]];
  },
  onStep: function (r, id, w) { w.sel = []; w.typ = ""; },
  introArt: function () {},
  pointer: function (kind, x, y, name, moved) {
    if (kind !== "up" || moved || name !== "") return;
    var n = cellAt(x, y); if (n) tapCell(n);
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), l = limOf(r), s = stateAt(w.k), ev = w.k ? EV[w.k - 1] : null;
    var el0 = w.fl ? now() - w.fl : 99999, flash = el0 < 1200, i, n, px = bw - 28 - PW;
    GG.ch = Math.min(52, Math.floor((bh - 70) / 10));
    var selSet = {}; w.sel.forEach(function (p) { selSet[p] = 1; if (id === "twin") selSet[p + 2] = 1; });
    for (n = 1; n <= 100; n++) {
      var x = GG.x + ((n - 1) % 10) * GG.cw + 3, y = GG.y + Math.floor((n - 1) / 10) * GG.ch + 3, cw = GG.cw - 6, ch = GG.ch - 6, cx = x + cw / 2, cy = y + ch / 2;
      var st = s.st[n] || 0, isNew = !!(ev && ev.cross.indexOf(n) >= 0), isMult = !!(ev && ev.mult.indexOf(n) >= 0);
      var fill = "#fff", stroke = C.hair, sw = 3, ink = C.ink;
      if (st === 2) { fill = "#E3E6EC"; stroke = "#C4CAD6"; ink = "#5F6779"; }
      if (st === 1) { fill = C.goodPale; stroke = C.good; sw = 4; ink = C.goodDark; }
      if (isNew && flash && el0 < 650) { fill = "#FFE2A6"; ink = C.ink; }
      if (isNew && !flash) { stroke = C.warm; sw = 4; }
      if (isMult && flash) { stroke = C.warm; sw = 6; }
      if (selSet[n]) { stroke = C.purple; sw = 7; }
      var cg = grp(g, n > l ? { opacity: 0.38 } : {});
      el("rect", { x: x, y: y, width: cw, height: ch, rx: 10, fill: fill, stroke: stroke, "stroke-width": sw }, cg);
      if (st === 1) el("ellipse", { cx: cx, cy: cy, rx: cw / 2 - 7, ry: ch / 2 - 4, fill: "none", stroke: C.good, "stroke-width": ev && ev.n === n ? 6 : 4 }, cg);
      txt(cg, String(n), cx, cy + T.micro * 0.35, { size: "micro", anchor: "middle", fill: ink });
      if (st === 2 && !(isNew && flash && el0 < 650)) el("line", { x1: x + 9, y1: y + ch - 8, x2: x + cw - 9, y2: y + 8, stroke: "#A7AFBD", "stroke-width": 2.5, "stroke-linecap": "round" }, cg);
    }
    if (l < 100) el("rect", { x: GG.x - 1, y: GG.y - 1, width: GG.cw * 10 + 2, height: GG.ch * (l / 10) + 2, rx: 12, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "12 9", "pointer-events": "none" }, g);
    if (pk) return;
    /* the panel */
    var found = foundAt(w.k), off = S.closed || !!AUTO.to, y0 = 38;
    pill2(g, px, y0, PW, 50, tr("found", { n: found }), { size: "label", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
    if (id.indexOf("run") === 0) {
      var cap = capOf();
      bbtn(g, "step", "Next step", px, y0 + 62, PW, 104, tr("nextStep"), stepOnce, { kind: "primary", size: "prompt", disabled: off || w.k >= cap });
      bbtn(g, "runon", "Run on", px, y0 + 174, PW, 104, tr("runOn"), runOn, { kind: "ghost", size: "prompt", disabled: off || w.k >= cap });
      bbtn(g, "back", "Back", px, y0 + 286, PW, 104, tr("back"), stepBack, { kind: "ghost", size: "prompt", disabled: off || w.k <= 0 });
    } else if (id === "keys") {
      pill2(g, px, y0 + 56, PW, 56, w.typ || "?", { size: "prompt" });
      var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "del"];
      keys.forEach(function (k, j) {
        var kx = px + (j % 4) * 112, ky = y0 + 120 + Math.floor(j / 4) * 110;
        if (k === "del") {
          var b = bbtn(g, "kdel", "delete", kx, ky, 104, 104, null, function () { w.typ = w.typ.slice(0, -1); sfx.tick(); }, { kind: "ghost", disabled: S.closed || !w.typ });
          el("path", { d: "M" + (kx + 74) + " " + (ky + 52) + " H" + (kx + 30) + " M" + (kx + 30) + " " + (ky + 52) + " l20 -18 M" + (kx + 30) + " " + (ky + 52) + " l20 18", fill: "none", stroke: C.accent, "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }, b);
        } else bbtn(g, "k" + k, k, kx, ky, 104, 104, k, function () { if (w.typ.length < 3) { w.typ = w.typ === "0" ? k : w.typ + k; sfx.tick(); } }, { kind: "ghost", size: "xl", disabled: S.closed });
      });
    } else {
      var txtL = id === "twin" ? tr("pairs", { n: w.sel.length }) : w.sel.length ? tr("picked", { n: w.sel[0] }) : tr("pickedNone");
      pill2(g, px, y0 + 62, PW, 56, txtL, { size: "label" });
      bbtn(g, "clear", "Clear", px, y0 + 130, PW, 104, tr("clear"), function () { w.sel = []; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: S.closed || !w.sel.length });
    }
  },
  geo: function () { return { x: GG.x, y: GG.y, cw: GG.cw, ch: GG.ch }; },
  pillKeys: { sayRun: 0, sayTap: 0, sayKeys: 0, sayTwin: 0, sayPick: 0, eOne: 0, eCirc: { p: 29, c: 14 }, eCirc0: { p: 97 }, mPrime: { n: 97 }, mTwo: 0, mCross: { n: 91, p: 7, q: 13 }, mOpen: { n: 99 }, mPicked: { n: 97 },
    mTwNot: { n: 91 }, mTwNo: { m: 99 }, mTwOut: { m: 31, l: 30 }, mTwIn: { l: 30 }, mTwOk: { n: 17, m: 19 }, mTwOff: { n: 17, m: 19 },
    rRun: 0, rNext: { n: 5 }, rNew: { n: 49, p: 7, q: 7 }, rKeys: { n: 10, l: 30 }, rTwin: { n: 4 }, rBig: { n: 97, l: 100 }, rOne: 0, rOdd: 0, rEven: 0, rGap: { n: 7 },
    missNextC: { n: 99 }, missNextP: { n: 97 }, missNextF: 0, missNewN: { n: 99, p: 7 }, missNewS: 0, missBigC: { n: 99 }, missBigS: { n: 89 }, missKeys: { n: 100, l: 100 }, missTwin: 0, missPick: 0,
    ansRun: 0, ansNext: { n: 5 }, ansNew: { n: 49, p: 7, q: 7 }, ansKeys: { n: 25, l: 100 }, ansTwin: { l: "(3, 5) (5, 7) (11, 13) (17, 19)" }, ansBig: { n: 97, l: 100 }, ansPick: 0,
    hRun1: 0, hRun2: 0, hRun3: 0, hTap2: 0, hTap3: 0, hNew1: { p: 7 }, hNew2: { p: 7 }, hNew3: 0, hKeys1: { l: 100 }, hKeys2: 0, hKeys3: { l: "2, 3, 5, 7, 11" },
    hTwin1: 0, hTwin2: 0, hTwin3: { a: 3, b: 5 }, hBig1: 0, hBig2: 0, hBig3: 0, hOne1: 0, hOne2: 0, hOne3: 0, hOdd1: 0, hOdd2: 0, hOdd3: { n: 9, p: 3 }, hEven1: 0, hEven2: 0, hEven3: 0, hGap1: { a: 89, b: 97 }, hGap2: 0, hGap3: { c: 90, d: 96 } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "eratosthenes_sieve" });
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
