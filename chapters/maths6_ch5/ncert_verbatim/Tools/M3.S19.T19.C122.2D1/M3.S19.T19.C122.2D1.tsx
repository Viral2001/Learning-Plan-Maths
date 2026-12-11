// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch5_viral_newtools/class6_ch5_factorisation_compare.html ("Factorisation Compare", M3.S19.T19.C122.2D1; the HTML's own id was class6_ch5_factorisation_compare).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S19.T19.C122.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Factorisation Compare board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Factorisation Compare"></svg>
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
/* Factorisation Compare · M3.S19.T19.C122.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 5 Prime Time.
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
var TOOL_ID = "M3.S19.T19.C122.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Factorisation Compare
// KEY: factorisation_compare
// PICS: hero_compare

/* NCERT Ganita Prakash Grade 6 ch 5, "Using Prime Factorisation" (co-prime from prime factors, divisibility from prime factors).
   Learning object: TWO ROWS OF PRIME TILES, one colour per prime. The smaller number's tiles are dragged onto unused same-colour tiles of the bigger
   number's row. Colours that meet in both rows light up in the shared-primes marker (nothing shared = co-prime); a tile with no free partner turns red
   (any red tile = not divisible). Every tile and every verdict is computed from the numbers. */
Object.assign(STR, {
  title: ["Factorisation Compare", "गुणनखंड तुलना", "અવયવ સરખામણી"],
  blurb: ["Break two numbers into prime tiles. Match the colours.", "दो संख्याओं को अभाज्य टाइलों में तोड़ो। रंग मिलाओ।", "બે સંખ્યાને અવિભાજ્ય ટાઇલમાં તોડો. રંગ મેળવો."],
  finishTitle: ["Co-prime and divisible, seen in tiles", "सह-अभाज्य और विभाज्य, टाइलों में देखा", "સહ-અવિભાજ્ય અને વિભાજ્ય, ટાઇલમાં જોયું"],
  tCo: ["Are {a} and {b} co-prime? Predict first.", "क्या {a} और {b} सह-अभाज्य हैं? पहले अनुमान लगाओ।", "શું {a} અને {b} સહ-અવિભાજ્ય છે? પહેલાં અનુમાન કરો."],
  tDiv: ["Is {b} divisible by {a}? Predict first.", "क्या {b}, {a} से विभाज्य है? पहले अनुमान लगाओ।", "શું {b}, {a} થી વિભાજ્ય છે? પહેલાં અનુમાન કરો."],
  tMatch: ["Match each tile of {a} to the same colour in {b}.", "{a} के हर टाइल को {b} के उसी रंग के टाइल से मिलाओ।", "{a} ની દરેક ટાઇલને {b} ની એ જ રંગની ટાઇલ સાથે જોડો."],
  sayPick: ["Look at both rows. Pick yes or no.", "दोनों पंक्तियाँ देखो। हाँ या नहीं चुनो।", "બંને હરોળ જુઓ. હા કે ના પસંદ કરો."],
  sayMatch: ["Drag a top tile to its colour below.", "ऊपर का टाइल नीचे उसी रंग पर खींचो।", "ઉપરની ટાઇલ નીચે એ જ રંગ પર ખેંચો."],
  shared: ["Shared", "साझा", "સામાન્ય"],
  pairsW: ["Done: {n} of {m}", "पूरे: {m} में से {n}", "પૂરા: {m} માંથી {n}"],
  vCo: ["Co-prime: {v}", "सह-अभाज्य: {v}", "સહ-અવિભાજ્ય: {v}"],
  vDiv: ["Divisible: {v}", "विभाज्य: {v}", "વિભાજ્ય: {v}"],
  vLeft: ["Left over: {f} = {q}", "बचे: {f} = {q}", "બાકી: {f} = {q}"],
  mPair: ["Matched! {p} meets {p}.", "मिल गया! {p} को {p} मिला।", "જોડી બની! {p} ને {p} મળ્યો."],
  mNoPartner: ["No free {p} tile in the {b} row.", "{b} की पंक्ति में {p} का कोई खाली टाइल नहीं।", "{b} ની હરોળમાં {p} ની કોઈ ખાલી ટાઇલ નથી."],
  mColour: ["Colours must match. Try again.", "रंग एक-से होने चाहिए। फिर कोशिश करो।", "રંગ સરખા હોવા જોઈએ. ફરી પ્રયત્ન કરો."],
  mTaken: ["That tile already has a partner.", "इस टाइल का साथी मिल चुका है।", "આ ટાઇલને જોડીદાર મળી ગયો છે."],
  mUnpair: ["Tile freed. Try it again.", "टाइल छूट गया। फिर कोशिश करो।", "ટાઇલ છૂટી થઈ. ફરી પ્રયત્ન કરો."],
  mDrop: ["Drop the tile on the bottom row.", "टाइल को नीचे की पंक्ति पर छोड़ो।", "ટાઇલને નીચેની હરોળ પર છોડો."],
  mSel: ["Now tap a tile in the bottom row.", "अब नीचे की पंक्ति का टाइल छुओ।", "હવે નીચેની હરોળની ટાઇલ ટેપ કરો."],
  rPick: ["Right! Now test it with the tiles.", "सही! अब टाइलों से जाँचो।", "સાચું! હવે ટાઇલથી તપાસો."],
  rPickMore: ["Right! One more to predict.", "सही! एक और अनुमान लगाओ।", "સાચું! વધુ એક અનુમાન કરો."],
  rShared: ["Shared: {l}. Not co-prime.", "साझा: {l}। सह-अभाज्य नहीं।", "સામાન્ય: {l}. સહ-અવિભાજ્ય નથી."],
  rNone: ["Nothing shared. Co-prime!", "कुछ साझा नहीं। सह-अभाज्य!", "કંઈ સામાન્ય નથી. સહ-અવિભાજ્ય!"],
  rDivYes: ["All {n} matched. {b} = {a} × {q}.", "सभी {n} मिले। {b} = {a} × {q}।", "બધી {n} જોડાઈ. {b} = {a} × {q}."],
  rDivNo: ["Red tile: no partner. Not divisible.", "लाल टाइल का साथी नहीं। विभाज्य नहीं।", "લાલ ટાઇલનો જોડીદાર નથી. વિભાજ્ય નથી."],
  rBoth: ["Shared: {l}. Red tile: no partner.", "साझा: {l}। लाल टाइल: साथी नहीं।", "સામાન્ય: {l}. લાલ ટાઇલ: જોડીદાર નથી."],
  missPick: ["Not sure? Compare the colours in both rows.", "पक्का नहीं? दोनों पंक्तियों के रंग मिलाओ।", "ખાતરી નથી? બંને હરોળના રંગ સરખાવો."],
  missMatch: ["Check each pair again.", "हर जोड़ी फिर देखो।", "દરેક જોડી ફરી જુઓ."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansMatch: ["The tiles are matched for you.", "टाइल आपके लिए मिला दिए गए।", "ટાઇલ તમારા માટે જોડી દીધી."],
  hOrient: ["What colours do the two rows share?", "दोनों पंक्तियों में कौन-से रंग एक-से हैं?", "બંને હરોળમાં કયા રંગ સરખા છે?"],
  hCo2: ["No shared colour means co-prime.", "कोई साझा रंग नहीं तो सह-अभाज्य।", "કોઈ સામાન્ય રંગ ન હોય તો સહ-અવિભાજ્ય."],
  hCount: ["Count each colour in both rows.", "दोनों पंक्तियों में हर रंग गिनो।", "બંને હરોળમાં દરેક રંગ ગણો."],
  hDiv2: ["Is every colour of {a} also in {b}?", "क्या {a} का हर रंग {b} में भी है?", "શું {a} નો દરેક રંગ {b} માં પણ છે?"],
  hDiv3: ["Count each colour. Compare the counts.", "हर रंग गिनो। गिनतियों की तुलना करो।", "દરેક રંગ ગણો. ગણતરીની સરખામણી કરો."],
  hM2: ["Drag a top tile to its colour below.", "ऊपर का टाइल नीचे उसी रंग पर खींचो।", "ઉપરની ટાઇલ નીચે એ જ રંગ પર ખેંચો."],
  hM3: ["Each tile below is used only once.", "नीचे का हर टाइल एक ही बार काम आता है।", "નીચેની દરેક ટાઇલ એક જ વાર વપરાય."],
  wShared: ["Shared prime: {l}. So not co-prime.", "साझा अभाज्य: {l}। इसलिए सह-अभाज्य नहीं।", "સામાન્ય અવિભાજ્ય: {l}. તેથી સહ-અવિભાજ્ય નથી."],
  wNone: ["No prime is shared. So they are co-prime.", "कोई अभाज्य साझा नहीं। इसलिए सह-अभाज्य।", "કોઈ અવિભાજ્ય સામાન્ય નથી. તેથી સહ-અવિભાજ્ય."],
  wDivYes: ["Every tile of {a} has a partner. So {a} divides {b}.", "{a} के हर टाइल का साथी है। इसलिए {a}, {b} को भाग देता है।", "{a} ની દરેક ટાઇલને જોડીદાર છે. તેથી {a}, {b} ને ભાગે છે."],
  wDivNo: ["Only {m} of {n} tiles of {a} have a partner. So {a} does not divide {b}.", "{a} के {n} में से सिर्फ़ {m} टाइल का साथी है। इसलिए {a}, {b} को भाग नहीं देता।", "{a} ની {n} માંથી ફક્ત {m} ટાઇલને જોડીદાર છે. તેથી {a}, {b} ને ભાગતો નથી."]
});

var RR = [   /* a = the SMALLER number (its tiles are dragged), b = the bigger one; ask = which verdict(s) the card wants */
  { a: 56, b: 63, ask: "co", steps: ["pick", "match"] },
  { a: 40, b: 231, ask: "co", steps: ["pick", "match"] },
  { a: 12, b: 168, ask: "div", steps: ["pick", "match"] },
  { a: 21, b: 75, ask: "div", steps: ["pick", "match"] },
  { a: 12, b: 42, ask: "div", steps: ["pick", "match"] },
  { a: 30, b: 45, ask: "both", steps: ["pick", "pick2", "match"] }
];
var PCOL = { 2: ["#2F5D8A", "#fff"], 3: ["#2E8540", "#fff"], 5: ["#5B55E7", "#fff"], 7: ["#E0A21A", "#1D2330"], 11: ["#138D90", "#fff"], 13: ["#6B7A8F", "#fff"] };
function pcol(p) { return PCOL[p] || ["#6B7A8F", "#fff"]; }
function fac(n) { var o = [], p = 2; while (n > 1) { if (p * p > n) { o.push(n); break; } while (n % p === 0) { o.push(p); n /= p; } p++; } return o; }
function facStr(a) { return a.join(" × "); }
function prodOf(a) { return a.reduce(function (x, y) { return x * y; }, 1); }
function distinctP(a) { var o = []; a.forEach(function (p) { if (o.indexOf(p) < 0) o.push(p); }); return o.sort(function (x, y) { return x - y; }); }
function autoMatch(fa, fb) {   /* the best a child can do: every tile of fa takes the first unused tile of the same prime in fb, the rest turn red */
  var used = [], pairs = [], red = [];
  fa.forEach(function (p, i) { var k = -1, j; for (j = 0; j < fb.length; j++) if (fb[j] === p && !used[j]) { k = j; break; } if (k < 0) red.push(i); else { used[k] = true; pairs.push([i, k]); } });
  return { pairs: pairs, red: red };
}
function sharedOf(r) { var fb = fac(r.b); return distinctP(fac(r.a).filter(function (p) { return fb.indexOf(p) >= 0; })); }
function coprimeOf(r) { return gcd(r.a, r.b) === 1; }
function dividesOf(r) { return r.b % r.a === 0; }
function pickKind(r, id) { return r.ask === "div" ? "div" : id === "pick" ? "co" : "div"; }
function yesNo(v) { return tr(v ? "yes" : "no"); }
var G = { yA: 50, yB: 310, bw: 1472, tx0: 244, tw: 104, th: 104, pitch: 114 };
function tileX(k) { return G.tx0 + k * G.pitch; }
function isDone(w, i) { return w.pairs.some(function (p) { return p[0] === i; }) || w.red.indexOf(i) >= 0; }
function usedB(w, j) { return w.pairs.some(function (p) { return p[1] === j; }); }
function onBRow(x, y) { return y >= G.yB - 36 && y <= G.yB + G.th + 36 && x >= G.tx0 - 30 && x <= G.bw - 30; }
function bTile(x, y, n) { var j; if (y < G.yB - 6 || y > G.yB + G.th + 6) return -1; for (j = 0; j < n; j++) if (x >= tileX(j) - 6 && x <= tileX(j) + G.tw + 6) return j; return -1; }
function dropTile(r, w, i, j) {   /* tile i of the top row is put on tile j of the bottom row (j = -1: on the row, no tile in particular) */
  var fa = fac(r.a), fb = fac(r.b), p = fa[i], free = [], k;
  for (k = 0; k < fb.length; k++) if (fb[k] === p && !usedB(w, k)) free.push(k);
  if (!free.length) { w.red.push(i); sfx.miss(); say(tr("mNoPartner", { p: p, b: r.b }), "info"); return; }   /* nothing left to match it with: the tile turns red */
  if (j >= 0 && fb[j] !== p) { softMiss(tr("mColour")); return; }
  if (j >= 0 && usedB(w, j)) { softMiss(tr("mTaken")); return; }
  w.pairs.push([i, j >= 0 ? j : free[0]]); sfx.pop(); say(tr("mPair", { p: p }), "good");
}
function tapTile(w, i) {
  if (isDone(w, i)) { w.pairs = w.pairs.filter(function (p) { return p[0] !== i; }); w.red = w.red.filter(function (k) { return k !== i; }); w.sel = null; sfx.tick(); say(tr("mUnpair"), "info"); return; }
  w.sel = w.sel === i ? null : i; sfx.tick(); if (w.sel != null) say(tr("mSel"), "info");
}
function tileDraw(g, x, y, p, o) {   /* one prime tile: its colour, its number, a tick when matched, a cross when it has no partner */
  var c = pcol(p), t = grp(g, o.drag ? { "data-drag": o.drag } : {}), ink = o.red ? "#fff" : c[1];
  el("rect", { x: x, y: y, width: G.tw, height: G.th, rx: 18, fill: o.red ? C.coral : c[0], stroke: o.sel || o.hover ? C.ink : "#fff", "stroke-width": o.sel || o.hover || o.lift ? 7 : 3 }, t);
  txt(t, String(p), x + G.tw / 2, y + G.th / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: ink });
  if (o.ok) { el("circle", { cx: x + G.tw - 19, cy: y + 19, r: 14, fill: "#fff" }, t); tickMark(t, x + G.tw - 19, y + 20, 14, C.good); }
  if (o.red) { el("circle", { cx: x + G.tw - 19, cy: y + 19, r: 14, fill: "#fff" }, t); el("path", { d: "M" + (x + G.tw - 25) + " " + (y + 13) + " l12 12 M" + (x + G.tw - 13) + " " + (y + 13) + " l-12 12", stroke: C.coralDark, "stroke-width": 4, "stroke-linecap": "round" }, t); }
  if (o.drag) el("rect", { x: x, y: y, width: G.tw, height: G.th, rx: 18, fill: "transparent" }, t);
  return t;
}
function chipL(g, x, y, text, o) { o = o || {}; var w = measure(text, T.micro) + 34; chip(g, x + w / 2, y, text, { size: "micro", fill: o.fill, stroke: o.stroke, ink: o.ink }); return w; }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { pairs: [], red: [], sel: null, drag: null }; },
  task: function (r, id) {
    if (isPick(id)) return tr(pickKind(r, id) === "co" ? "tCo" : "tDiv", { a: r.a, b: r.b });
    return tr("tMatch", { a: r.a, b: r.b });
  },
  say: function (r, id) { return isPick(id) ? tr("sayPick") : tr("sayMatch"); },
  ready: function (r, id, w) { return id === "match" && w.pairs.length + w.red.length >= fac(r.a).length; },
  judge: function (r, id, w) {
    if (id !== "match") return null;
    var full = autoMatch(fac(r.a), fac(r.b));
    return w.pairs.length === full.pairs.length && w.red.length === full.red.length ? null : { kind: "x" };
  },
  reveal: function (r, id, w) { if (id === "match") { var full = autoMatch(fac(r.a), fac(r.b)); w.pairs = full.pairs; w.red = full.red; w.sel = null; w.drag = null; } },
  pick: function (r, id) {
    var yes = tr("yes"), no = tr("no"), v = pickKind(r, id) === "co" ? coprimeOf(r) : dividesOf(r), flip = RR.indexOf(r) % 2 === 1;
    return { opts: flip ? [no, yes] : [yes, no], ans: v ? yes : no };
  },
  truth: function (r) {
    var co = yesNo(coprimeOf(r)), dv = yesNo(dividesOf(r));
    return r.ask === "co" ? tr("vCo", { v: co }) : r.ask === "div" ? tr("vDiv", { v: dv }) : tr("vCo", { v: co }) + "; " + tr("vDiv", { v: dv });
  },
  msg: function (r, id, kind) {
    if (isPick(id)) {
      if (kind === "right") return id === "pick" && r.steps.indexOf("pick2") >= 0 ? tr("rPickMore") : tr("rPick");
      return kind === "ans" ? tr("ansPick") : tr("missPick");
    }
    if (kind === "ans") return tr("ansMatch");
    if (kind === "miss") return tr("missMatch");
    var sh = sharedOf(r), l = sh.join(", ");
    if (r.ask === "co") return sh.length ? tr("rShared", { l: l }) : tr("rNone");
    if (r.ask === "both") return tr("rBoth", { l: l });
    return dividesOf(r) ? tr("rDivYes", { n: fac(r.a).length, a: r.a, b: r.b, q: r.b / r.a }) : tr("rDivNo");
  },
  hints: function (r, id) {
    if (isPick(id)) return pickKind(r, id) === "co" ? [tr("hOrient"), tr("hCo2"), tr("hCount")] : [tr("hOrient"), tr("hDiv2", { a: r.a, b: r.b }), tr("hDiv3")];
    return [tr("hOrient"), tr("hM2"), tr("hM3")];
  },
  working: function (r) {
    var out = [r.a + " = " + facStr(fac(r.a)), r.b + " = " + facStr(fac(r.b))], sh = sharedOf(r), full = autoMatch(fac(r.a), fac(r.b));
    if (r.ask !== "div") out.push(sh.length ? tr("wShared", { l: sh.join(", ") }) : tr("wNone"));
    if (r.ask !== "co") out.push(dividesOf(r) ? tr("wDivYes", { a: r.a, b: r.b }) : tr("wDivNo", { m: full.pairs.length, n: fac(r.a).length, a: r.a, b: r.b }));
    return out;
  },
  snap: function (r, w, id) {
    var fa = fac(r.a), o = { numberA: r.a, numberB: r.b, tilesA: fa, tilesB: fac(r.b), matched: w.pairs.map(function (p) { return { tileA: p[0], tileB: p[1], prime: fa[p[0]] }; }), noPartnerA: w.red.slice() };
    if (S.closed) o.answer = { coPrime: coprimeOf(r), divisible: dividesOf(r), sharedPrimes: sharedOf(r) };
    return o;
  },
  solve: function (r, id, w) { this.reveal(r, id, w); },
  wrong: function (r, id, w) { if (id === "match") { w.pairs = []; w.red = []; w.sel = null; } },
  introArt: function (g, x, y, w, h) {
    [2, 2, 7].forEach(function (p, k) { var c = pcol(p), tx = x + w / 2 - 170 + k * 120; el("rect", { x: tx, y: y + h / 2 - 50, width: 100, height: 100, rx: 18, fill: c[0] }, g); txt(g, String(p), tx + 50, y + h / 2 + 20, { size: "xl", anchor: "middle", fill: c[1] }); });
  },
  pointer: function (kind, x, y, name, moved) {
    if (stepId() !== "match") return;
    var w = S.w, r = roundOf(), fb = fac(r.b);
    if (kind === "down") { if (/^a\d+$/.test(name)) w.drag = { i: +name.slice(1), x: x, y: y }; }
    else if (kind === "move") { if (w.drag) { w.drag.x = x; w.drag.y = y; } }
    else if (kind === "cancel") { w.drag = null; }
    else if (kind === "up") {
      var d = w.drag; w.drag = null;
      if (d) {
        if (!moved) tapTile(w, d.i);
        else if (isDone(w, d.i)) return;
        else if (onBRow(x, y)) { w.sel = null; dropTile(r, w, d.i, bTile(x, y, fb.length)); }
        else softMiss(tr("mDrop"));
      } else if (!moved && name === "" && w.sel != null) {
        var s = w.sel; w.sel = null;
        if (onBRow(x, y)) dropTile(r, w, s, bTile(x, y, fb.length)); else softMiss(tr("mDrop"));
      }
    }
  },
  geo: function () { var r = roundOf(), w = S.w; return { yA: G.yA, yB: G.yB, tx0: G.tx0, tw: G.tw, th: G.th, pitch: G.pitch, bw: G.bw, fa: fac(r.a), fb: fac(r.b), pairs: w.pairs, red: w.red, sel: w.sel }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), isP = isPick(id), fa = fac(r.a), fb = fac(r.b), auto = autoMatch(fa, fb), i;
    var truth = S.closed || (isP && (S.tries[id] || 0) > 0);   /* the tiles show their own answer once the round is solved, or after a wrong verdict */
    var prs = isP ? (truth ? auto.pairs : []) : w.pairs, red = isP ? (truth ? auto.red : []) : w.red;
    var gap = clampN(bh - 308, 100, 200), top = (bh - 208 - gap) / 2, yA = top, yB = top + 104 + gap, mid = (yA + 104 + yB) / 2;
    G.yA = yA; G.yB = yB; G.bw = bw;
    var pa = {}, pb = {}, rd = {}; prs.forEach(function (p) { pa[p[0]] = p[1]; pb[p[1]] = p[0]; }); red.forEach(function (k) { rd[k] = 1; });
    /* the two number boxes */
    [[r.a, yA], [r.b, yB]].forEach(function (nb) {
      el("rect", { x: 44, y: nb[1], width: 150, height: 104, rx: 20, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
      txt(g, String(nb[0]), 119, nb[1] + 52 + T.xl * 0.35, { size: "xl", anchor: "middle", maxw: 130, sizes: ["xl", "prompt"] });
      txt(g, "=", 219, nb[1] + 52 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.inkSoft });
    });
    /* the links of the pairs made so far, then the bottom row */
    prs.forEach(function (p) { var x0 = tileX(p[0]) + G.tw / 2, x1 = tileX(p[1]) + G.tw / 2, col = pcol(fa[p[0]])[0]; gline(g, [x0, yA + G.th], [x1, yB], col, 8); });
    var hov = w.drag ? bTile(w.drag.x, w.drag.y, fb.length) : -1;
    fb.forEach(function (p, k) { tileDraw(g, tileX(k), yB, p, { ok: pb[k] != null, hover: k === hov }); });
    /* the shared-primes marker */
    var zx = 830, zw = bw - 44 - zx, wide = bw > 1200, shared = distinctP(prs.map(function (p) { return fa[p[0]]; }));
    el("rect", { x: zx, y: mid - 62, width: zw, height: 124, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    txt(g, tr("shared"), zx + 20, mid - 62 + 40, { size: "label", fill: C.inkSoft, maxw: zw - 40, sizes: ["label", "micro"] });
    if (shared.length) shared.forEach(function (p, k) { var c = pcol(p), cx = zx + 20 + k * 60; el("rect", { x: cx, y: mid - 62 + 56, width: 52, height: 52, rx: 12, fill: c[0] }, g); txt(g, String(p), cx + 26, mid - 62 + 56 + 26 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: c[1] }); });
    else {
      var settled = truth || (!isP && w.pairs.length + w.red.length >= fa.length);
      el("rect", { x: zx + 20, y: mid - 62 + 56, width: 52, height: 52, rx: 12, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "6 6" }, g);
      txt(g, settled ? "–" : "?", zx + 46, mid - 62 + 56 + 26 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: C.inkSoft });
    }
    /* the match step: Reset, the count, and (once solved) both verdicts */
    if (wide && !isP) {
      bbtn(g, "reset", "Reset", zx, yA, 230, 104, tr("reset"), function () { w.pairs = []; w.red = []; w.sel = null; w.drag = null; sfx.tick(); say(tr("sayMatch")); }, { kind: "ghost", size: "prompt", disabled: S.closed || (!w.pairs.length && !w.red.length) });
      pill2(g, zx + 246, yA + 24, zw - 246, 56, tr("pairsW", { n: w.pairs.length + w.red.length, m: fa.length }), { size: "micro" });
      if (S.closed) {
        var lines = [], used = {}; w.pairs.forEach(function (p) { used[p[1]] = 1; });
        var left = fb.filter(function (p, k) { return !used[k]; });
        if (r.ask !== "div") lines.push([tr("vCo", { v: yesNo(coprimeOf(r)) }), coprimeOf(r)]);
        if (r.ask !== "co") lines.push([tr("vDiv", { v: yesNo(dividesOf(r)) }), dividesOf(r)]);
        if (r.ask === "div" && dividesOf(r) && left.length) lines.push([tr("vLeft", { f: facStr(left), q: prodOf(left) }), true]);
        lines.forEach(function (ln, k) { chipL(g, zx, yB + 24 + k * 56, ln[0], ln[1] ? { fill: C.goodPale, stroke: C.good, ink: C.goodDark } : { fill: C.warmPale, stroke: C.warm, ink: C.warmDark }); });
      }
    }
    /* the top row last: its tiles are the handles */
    fa.forEach(function (p, k) {
      var done = pa[k] != null || rd[k] === 1, x = tileX(k), y = yA, dragging = !!w.drag && w.drag.i === k && !done && !isP;
      if (dragging) {
        el("rect", { x: x, y: y, width: G.tw, height: G.th, rx: 18, fill: "none", stroke: C.hair, "stroke-width": 4, "stroke-dasharray": "8 8" }, g);
        x = w.drag.x - G.tw / 2; y = w.drag.y - G.th / 2;
      }
      tileDraw(g, x, y, p, { red: rd[k] === 1, ok: pa[k] != null, sel: w.sel === k, lift: dragging, drag: !isP && !S.closed ? "a" + k : null });
    });
  },
  pillKeys: { sayPick: 0, sayMatch: 0, mPair: { p: 11 }, mNoPartner: { p: 11, b: 231 }, mColour: 0, mTaken: 0, mUnpair: 0, mDrop: 0, mSel: 0, rPick: 0, rPickMore: 0, rShared: { l: "3, 5" }, rNone: 0,
    rDivYes: { n: 3, a: 12, b: 168, q: 14 }, rDivNo: 0, rBoth: { l: "3, 5" }, missPick: 0, missMatch: 0, ansPick: 0, ansMatch: 0, hOrient: 0, hCo2: 0, hCount: 0,
    hDiv2: { a: 12, b: 168 }, hDiv3: 0, hM2: 0, hM3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "factorisation_compare" });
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
