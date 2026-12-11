// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch2_viral_newtools/class8_ch2_quotient_law_deriver.html ("Quotient Law Deriver", M4.S15.T15.C72.2D1; the HTML's own id was class8_ch2_quotient_law_deriver).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S15.T15.C72.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Quotient Law Deriver board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Quotient Law Deriver"></svg>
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
/* Quotient Law Deriver · M4.S15.T15.C72.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 14 Area.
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
var TOOL_ID = "M4.S15.T15.C72.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch2:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Quotient Law Deriver
// KEY: quotient_law_deriver
// PICS: hero_quotient

/* NCERT Ganita Prakash Grade 8 ch 2 "Power Play": dividing powers of the same base (plan v34, slot C72).
   Learning object: a FRACTION BAR with a row of factor blocks above it and a row below it, both rows from the same left edge. The child taps a block above,
   then a block below: the pair greys together, each block is redrawn as a 1 (never removed), a dashed link joins them, and the value readout is recomputed from the
   surviving blocks - it never moves. What is left is m - n blocks (above when m > n, below when n > m: an exact fraction, never a decimal, never a negative exponent).
   Rounds: 1 predict + cancel + "did the value move?", 2 the longer row below, 3 everything cancels (1 over 1 is 1, not 0), 4 dividing the exponents is the trap,
   5 unlike bases refuse, 6 build it with the two steppers (starts with nothing below the bar) and cancel it. Everything shown is computed from the blocks. */
Object.assign(STR, {
  title: ["Quotient Law Deriver", "भागफल नियम खोजक", "ભાગફળ નિયમ શોધક"],
  blurb: ["Cancel matching blocks across the bar. See what is left.", "रेखा के आर-पार एक जैसे ब्लॉक कटाओ। देखो क्या बचा।", "રેખાની આરપાર સરખા બ્લોક કાપો. જુઓ શું બચ્યું."],
  finishTitle: ["Dividing powers by cancelling", "कटाकर घातों का भाग", "કાપીને ઘાતનો ભાગાકાર"],
  /* the task card */
  tPred: ["{m} blocks of {b} above the bar, {n} below. How many {b}s will be left above?", "रेखा के ऊपर {b} के {m} ब्लॉक, नीचे {n}। ऊपर कितने {b} बचेंगे?", "રેખાની ઉપર {b} ના {m} બ્લોક, નીચે {n}. ઉપર કેટલા {b} બચશે?"],
  tCancel: ["Tap a {b} above, then a {b} below. Cancel every pair.", "ऊपर का एक {b}, फिर नीचे का एक {b} दबाओ। हर जोड़ी कटाओ।", "ઉપરનો એક {b}, પછી નીચેનો એક {b} ટેપ કરો. દરેક જોડી કાપો."],
  tTry: ["Cancel the pairs you can. Try the 5 too.", "जो जोड़ियाँ कट सकें उन्हें कटाओ। 5 को भी आज़माओ।", "જે જોડી કપાય તે કાપો. 5 ને પણ અજમાવો."],
  tSet: ["Build {m} blocks of {b} above and {n} below.", "ऊपर {b} के {m} और नीचे {n} ब्लॉक बनाओ।", "ઉપર {b} ના {m} અને નીચે {n} બ્લોક બનાવો."],
  tDen: ["The value is 1 over what number? Type it.", "मान का अंश 1 है। हर कौन-सी संख्या है? लिखो।", "કિંમતનો અંશ 1 છે. છેદ કઈ સંખ્યા છે? લખો."],
  tOne: ["Every pair is cancelled. What is the fraction worth?", "सब जोड़ियाँ कट गईं। भिन्न का मान क्या है?", "બધી જોડી કપાઈ ગઈ. અપૂર્ણાંકની કિંમત શું છે?"],
  tExp: ["A student says {q} are left, since {m} ÷ {n} = {q}. How many are left?", "एक छात्र कहता है {q} बचेंगे, क्योंकि {m} ÷ {n} = {q}। कितने बचे?", "એક વિદ્યાર્થી કહે છે {q} બચશે, કારણ કે {m} ÷ {n} = {q}. કેટલા બચ્યા?"],
  tVal: ["What is the value of the fraction? Type it.", "भिन्न का मान क्या है? लिखो।", "અપૂર્ણાંકની કિંમત શું છે? લખો."],
  pV: ["Did the value change when the pairs cancelled?", "जोड़ियाँ कटने पर क्या मान बदला?", "જોડી કપાતાં શું કિંમત બદલાઈ?"],
  pU: ["Can a 3 above cancel a 5 below?", "क्या ऊपर का 3 नीचे के 5 को काट सकता है?", "શું ઉપરનો 3 નીચેના 5 ને કાપી શકે?"],
  /* answer options (they sit in a 396-unit button) */
  oCnt: ["{k} blocks", "{k} ब्लॉक", "{k} બ્લોક"],
  oStay: ["Still {v}", "अब भी {v}", "હજી પણ {v}"], oSmall: ["It got smaller", "यह घट गया", "તે ઘટ્યું"], oZero: ["It became 0", "यह 0 हो गया", "તે 0 થઈ ગયું"],
  oNoB: ["No: bases differ", "नहीं: आधार अलग", "ના: આધાર જુદા"], oYesF: ["Yes: both are factors", "हाँ: दोनों गुणक हैं", "હા: બંને અવયવ છે"], oYesA: ["Yes: any two cancel", "हाँ: कोई भी दो कटते हैं", "હા: કોઈ પણ બે કપાય"],
  /* the message pill (44 characters at most) */
  sGuess: ["Guess first. Pick how many are left.", "पहले अंदाज़ा लगाओ। कितने बचेंगे चुनो।", "પહેલાં અંદાજ લગાવો. કેટલા બચશે તે પસંદ કરો."],
  sCancel: ["Tap a block above, then one below.", "ऊपर का ब्लॉक दबाओ, फिर नीचे का।", "ઉપરનો બ્લોક ટેપ કરો, પછી નીચેનો."],
  sType: ["Type your answer on the keypad.", "कीपैड पर उत्तर लिखो।", "કીપેડ પર જવાબ લખો."],
  sSet: ["Press + or − to change the blocks.", "ब्लॉक बदलने के लिए + या − दबाओ।", "બ્લોક બદલવા + કે − દબાવો."],
  sTry: ["Cancel what you can. Try the 5 too.", "जो कट सके कटाओ। 5 को भी आज़माओ।", "જે કપાય તે કાપો. 5 ને પણ અજમાવો."],
  sPick: ["Look at the blocks. Pick an answer.", "ब्लॉक देखो। उत्तर चुनो।", "બ્લોક જુઓ. જવાબ પસંદ કરો."],
  mGuess: ["Guess: {k} left. Let us check.", "अंदाज़ा: {k} बचेंगे। चलो जाँचें।", "અંદાજ: {k} બચશે. ચાલો તપાસીએ."],
  mSel: ["Now tap a block on the other side.", "अब दूसरी ओर का ब्लॉक दबाओ।", "હવે બીજી બાજુનો બ્લોક ટેપ કરો."],
  mPair: ["{b} ÷ {b} = 1. The value stays.", "{b} ÷ {b} = 1। मान वही रहता है।", "{b} ÷ {b} = 1. કિંમત એ જ રહે છે."],
  mUnlike: ["{a} ÷ {b} is not 1. Bases must match.", "{a} ÷ {b} = 1 नहीं। आधार एक-से हों।", "{a} ÷ {b} = 1 નથી. આધાર સરખા જોઈએ."],
  mEmpty: ["No block left on the other side.", "दूसरी ओर कोई ब्लॉक बचा नहीं।", "બીજી બાજુ કોઈ બ્લોક બચ્યો નથી."],
  mDone: ["That block is already paired.", "यह ब्लॉक पहले से जुड़ा है।", "આ બ્લોક પહેલેથી જોડાયેલો છે."],
  mUndo: ["Pair returned. The value did not move.", "जोड़ी लौटी। मान नहीं हिला।", "જોડી પાછી આવી. કિંમત ન બદલાઈ."],
  mCounts: ["{m} above, {n} below.", "{m} ऊपर, {n} नीचे।", "{m} ઉપર, {n} નીચે."],
  rGuess: ["Guess saved. Now cancel to check.", "अंदाज़ा सहेजा। अब कटाकर जाँचो।", "અંદાજ સાચવ્યો. હવે કાપીને તપાસો."],
  rGuessHit: ["Guess right! {e} are left above.", "अंदाज़ा सही! ऊपर {e} बचे।", "અંદાજ સાચો! ઉપર {e} બચ્યા."],
  rGuessMiss: ["{e} are left. You guessed {g}.", "{e} बचे। तुमने {g} सोचा था।", "{e} બચ્યા. તમે {g} ધાર્યું હતું."],
  rCancel: ["All {k} pairs cancelled into 1s.", "सभी {k} जोड़ियाँ 1 बन गईं।", "બધી {k} જોડી 1 બની ગઈ."],
  rTry: ["Pairs cancelled. The 5 stayed alone.", "जोड़ियाँ कटीं। 5 अकेला रहा।", "જોડી કપાઈ. 5 એકલો રહ્યો."],
  rSet: ["Set! {m} above, {n} below.", "ठीक! ऊपर {m}, नीचे {n}।", "બરાબર! ઉપર {m}, નીચે {n}."],
  rDen: ["Yes! The value is 1 over {d}.", "हाँ! मान 1 बटा {d} है।", "હા! કિંમત 1 ભાગ્યા {d} છે."],
  rOne: ["Yes! The bar holds 1 over 1: that is 1.", "हाँ! रेखा में 1 बटा 1 है, यानी 1।", "હા! રેખામાં 1 ભાગ્યા 1 છે, એટલે 1."],
  rExp: ["Yes! {m} − {n} = {e} blocks are left.", "हाँ! {m} − {n} = {e} ब्लॉक बचे।", "હા! {m} − {n} = {e} બ્લોક બચ્યા."],
  rVal: ["Yes! {x} = {v}.", "हाँ! {x} = {v}।", "હા! {x} = {v}."],
  rV: ["Right! Cancelling never moves the value.", "सही! कटाने से मान नहीं बदलता।", "સાચું! કાપવાથી કિંમત બદલાતી નથી."],
  rU: ["Right! Only the same base gives 1.", "सही! सिर्फ़ वही आधार 1 देता है।", "સાચું! ફક્ત સરખો આધાર 1 આપે છે."],
  xMore: ["More pairs can still cancel.", "और जोड़ियाँ कट सकती हैं।", "વધુ જોડી કપાઈ શકે છે."],
  xFive: ["Tap a 3 above, then the 5 below.", "ऊपर का 3, फिर नीचे का 5 दबाओ।", "ઉપરનો 3, પછી નીચેનો 5 ટેપ કરો."],
  xSet: ["Need {m} above and {n} below.", "ऊपर {m} और नीचे {n} चाहिए।", "ઉપર {m} અને નીચે {n} જોઈએ."],
  xDen: ["Count the blocks left below the bar.", "रेखा के नीचे बचे ब्लॉक गिनो।", "રેખાની નીચે બચેલા બ્લોક ગણો."],
  xZero: ["Not 0! A cancelled pair is a 1.", "0 नहीं! कटी जोड़ी 1 होती है।", "0 નહીં! કપાયેલી જોડી 1 છે."],
  xOne: ["Look: the bar holds 1 over 1.", "देखो: रेखा में 1 बटा 1 है।", "જુઓ: રેખામાં 1 ભાગ્યા 1 છે."],
  xDiv: ["Not {m} ÷ {n}. Count the blocks left.", "{m} ÷ {n} नहीं। बचे ब्लॉक गिनो।", "{m} ÷ {n} નહીં. બચેલા બ્લોક ગણો."],
  xExp: ["Count the {b}s that are not cancelled.", "जो {b} नहीं कटे उन्हें गिनो।", "જે {b} કપાયા નથી તેમને ગણો."],
  xVal: ["Multiply the blocks that are left.", "बचे ब्लॉकों का गुणनफल निकालो।", "બચેલા બ્લોકનો ગુણાકાર કરો."],
  xV: ["Compare the value now and before.", "अब का और पहले का मान मिलाओ।", "હવે અને પહેલાંની કિંમત સરખાવો."],
  xU: ["Does 3 ÷ 5 make 1? Look again.", "क्या 3 ÷ 5 = 1 है? फिर देखो।", "શું 3 ÷ 5 = 1 થાય? ફરી જુઓ."],
  aCancel: ["Here are all the cancelled pairs.", "ये रहीं सभी कटी जोड़ियाँ।", "આ રહી બધી કપાયેલી જોડી."],
  aTry: ["The 3s pair up. The 5 has no partner.", "3 जोड़ी बनाते हैं। 5 का साथी नहीं।", "3 જોડી બનાવે છે. 5 નો સાથી નથી."],
  aSet: ["Here are {m} above and {n} below.", "ये रहे ऊपर {m} और नीचे {n}।", "આ રહ્યા ઉપર {m} અને નીચે {n}."],
  aDen: ["{x} = {d}: 1 over {d}.", "{x} = {d}: 1 बटा {d}।", "{x} = {d}: 1 ભાગ્યા {d}."],
  aOne: ["1 ÷ 1 = 1. The answer is 1.", "1 ÷ 1 = 1। उत्तर 1 है।", "1 ÷ 1 = 1. જવાબ 1 છે."],
  aExp: ["{m} − {n} = {e} blocks are left.", "{m} − {n} = {e} ब्लॉक बचे।", "{m} − {n} = {e} બ્લોક બચ્યા."],
  aVal: ["{x} = {v}.", "{x} = {v}।", "{x} = {v}."],
  aPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting, strategic, specific */
  hGu1: ["Count the blocks above and below.", "ऊपर और नीचे के ब्लॉक गिनो।", "ઉપર અને નીચેના બ્લોક ગણો."],
  hGu2: ["Each block below cancels one above.", "नीचे का हर ब्लॉक ऊपर के एक को काटता है।", "નીચેનો દરેક બ્લોક ઉપરના એકને કાપે છે."],
  hGu3: ["{n} pairs cancel, so {e} are left.", "{n} जोड़ियाँ कटेंगी, तो {e} बचेंगे।", "{n} જોડી કપાશે, તો {e} બચશે."],
  hCa1: ["Tap one block above the bar.", "रेखा के ऊपर का एक ब्लॉक दबाओ।", "રેખાની ઉપરનો એક બ્લોક ટેપ કરો."],
  hCa2: ["Then tap a matching block below.", "फिर नीचे का मिलता ब्लॉक दबाओ।", "પછી નીચેનો મળતો બ્લોક ટેપ કરો."],
  hCa3: ["{k} pairs can cancel in all.", "कुल {k} जोड़ियाँ कट सकती हैं।", "કુલ {k} જોડી કપાઈ શકે છે."],
  hTr1: ["First cancel the 3s, pair by pair.", "पहले 3 को जोड़ी-जोड़ी कटाओ।", "પહેલાં 3 ને જોડીમાં કાપો."],
  hTr2: ["Then tap a 3 above and the 5 below.", "फिर ऊपर का 3 और नीचे का 5 दबाओ।", "પછી ઉપરનો 3 અને નીચેનો 5 ટેપ કરો."],
  hTr3: ["A pair cancels only if bases match.", "जोड़ी तभी कटती है जब आधार एक हों।", "જોડી ત્યારે જ કપાય જ્યારે આધાર સરખા હોય."],
  hSe1: ["With nothing below, no pair can form.", "नीचे कुछ न हो तो जोड़ी नहीं बनती।", "નીચે કશું ન હોય તો જોડી ન બને."],
  hSe2: ["Above needs {tm}. Below needs {tn}.", "ऊपर {tm} चाहिए। नीचे {tn} चाहिए।", "ઉપર {tm} જોઈએ. નીચે {tn} જોઈએ."],
  hSe3: ["Press + below until it shows {tn}.", "नीचे {tn} दिखने तक + दबाओ।", "નીચે {tn} દેખાય ત્યાં સુધી + દબાવો."],
  hDe1: ["Count the blocks left below the bar.", "रेखा के नीचे बचे ब्लॉक गिनो।", "રેખાની નીચે બચેલા બ્લોક ગણો."],
  hDe2: ["Multiply those blocks together.", "उन ब्लॉकों का गुणनफल निकालो।", "એ બ્લોકનો ગુણાકાર કરો."],
  hDe3: ["Multiply: {x} = {d}.", "गुणा करो: {x} = {d}।", "ગુણાકાર: {x} = {d}."],
  hOn1: ["A cancelled pair becomes a 1.", "कटी हुई जोड़ी 1 बन जाती है।", "કપાયેલી જોડી 1 બની જાય છે."],
  hOn2: ["The top row is all 1s. So is the bottom.", "ऊपर की पंक्ति में सब 1 हैं। नीचे भी।", "ઉપરની હરોળમાં બધા 1 છે. નીચે પણ."],
  hOn3: ["1 ÷ 1 = 1. So the value is 1.", "1 ÷ 1 = 1। इसलिए मान 1 है।", "1 ÷ 1 = 1. તેથી કિંમત 1 છે."],
  hEx1: ["Count the {b}s that are not cancelled.", "जो {b} नहीं कटे उन्हें गिनो।", "જે {b} કપાયા નથી તેમને ગણો."],
  hEx2: ["Each pair removed one {b} from each row.", "हर जोड़ी ने हर पंक्ति से एक {b} हटाया।", "દરેક જોડીએ દરેક હરોળમાંથી એક {b} હટાવ્યો."],
  hEx3: ["{m} − {n} = {e}, not {m} ÷ {n}.", "{m} − {n} = {e}, {m} ÷ {n} नहीं।", "{m} − {n} = {e}, {m} ÷ {n} નહીં."],
  hVa1: ["The value is the {b}s left, multiplied.", "बचे {b} का गुणनफल ही मान है।", "બચેલા {b} નો ગુણાકાર એ કિંમત છે."],
  hVa2: ["Multiply {e} blocks of {b} together.", "{b} के {e} ब्लॉक का गुणनफल निकालो।", "{b} ના {e} બ્લોકનો ગુણાકાર કરો."],
  hVa3: ["{x} = {v}.", "{x} = {v}।", "{x} = {v}."],
  hPV1: ["Compare the value now and at the start.", "अब का और शुरू का मान मिलाओ।", "હવે અને શરૂઆતની કિંમત સરખાવો."],
  hPV2: ["A pair is a 1. Times 1 changes nothing.", "जोड़ी 1 है। 1 से गुणा कुछ नहीं बदलता।", "જોડી 1 છે. 1 થી ગુણતાં કંઈ બદલાતું નથી."],
  hPV3: ["It was {v}, and it is still {v}.", "यह {v} था, और अब भी {v} है।", "તે {v} હતું, અને હજી {v} છે."],
  hPU1: ["Look at the 3 above and the 5 below.", "ऊपर का 3 और नीचे का 5 देखो।", "ઉપરનો 3 અને નીચેનો 5 જુઓ."],
  hPU2: ["A pair must divide to 1.", "जोड़ी का भाग 1 आना चाहिए।", "જોડીનો ભાગાકાર 1 આવવો જોઈએ."],
  hPU3: ["3 ÷ 5 is not 1. The bases differ.", "3 ÷ 5 = 1 नहीं। आधार अलग हैं।", "3 ÷ 5 = 1 નથી. આધાર જુદા છે."],
  /* the hint card (working) */
  wCount: ["{m} blocks above, {n} below: {k} pairs cancel.", "ऊपर {m}, नीचे {n}: {k} जोड़ियाँ कटती हैं।", "ઉપર {m}, નીચે {n}: {k} જોડી કપાય છે."],
  wPair: ["Each pair is {b} ÷ {b} = 1.", "हर जोड़ी {b} ÷ {b} = 1 है।", "દરેક જોડી {b} ÷ {b} = 1 છે."],
  wUp: ["{m} − {n} = {e}: {e} blocks of {b} are left above.", "{m} − {n} = {e}: ऊपर {b} के {e} ब्लॉक बचे।", "{m} − {n} = {e}: ઉપર {b} ના {e} બ્લોક બચ્યા."],
  wDown: ["{n} − {m} = {e}: {e} blocks of {b} are left below.", "{n} − {m} = {e}: नीचे {b} के {e} ब्लॉक बचे।", "{n} − {m} = {e}: નીચે {b} ના {e} બ્લોક બચ્યા."],
  wAll: ["Everything cancels: the bar holds 1 over 1.", "सब कट गया: रेखा में 1 बटा 1 है।", "બધું કપાયું: રેખામાં 1 ભાગ્યા 1 છે."],
  wDiv: ["Cancelling subtracts: {m} − {n}, not {m} ÷ {n}.", "कटाना घटाना है: {m} − {n}, {m} ÷ {n} नहीं।", "કાપવું એટલે બાદબાકી: {m} − {n}, {m} ÷ {n} નહીં."],
  wMix: ["3 ÷ 5 is not 1, so the 5 stays alone.", "3 ÷ 5 = 1 नहीं, इसलिए 5 अकेला रहता है।", "3 ÷ 5 = 1 નથી, તેથી 5 એકલો રહે છે."],
  wVal: ["The value is {v} before and after.", "मान पहले और बाद में {v} है।", "કિંમત પહેલાં અને પછી {v} છે."],
  wFrac: ["The value is 1 over {d}, written exactly.", "मान 1 बटा {d} है, ठीक-ठीक।", "કિંમત 1 ભાગ્યા {d} છે, ચોક્કસ."],
  wTerm: ["{x} = {v}.", "{x} = {v}।", "{x} = {v}."],
  /* labels on the board */
  pairsW: ["Pairs cancelled: {n}", "कटी जोड़ियाँ: {n}", "કપાયેલી જોડી: {n}"],
  abvW: ["Above the bar", "रेखा के ऊपर", "રેખાની ઉપર"],
  blwW: ["Below the bar", "रेखा के नीचे", "રેખાની નીચે"],
  noneW: ["nothing", "कुछ नहीं", "કશું નથી"],
  lExp: ["Blocks left above", "ऊपर बचे ब्लॉक", "ઉપર બચેલા બ્લોક"],
  lVal: ["Value", "मान", "કિંમત"],
  lDen: ["Under the 1", "1 के नीचे", "1 ની નીચે"]
});

/* b = the base of every block; m, n = how many sit above / below the bar; tm, tn = what the build step asks for; tb, bb = explicit rows (a round with unlike bases). hv = the value is hidden until the round is closed. */
var RR = [
  { b: 3, m: 5, n: 2, steps: ["guess", "cancel", "pickV"] },
  { b: 2, m: 2, n: 5, steps: ["cancel", "den"], hv: 1 },
  { b: 3, m: 4, n: 4, steps: ["cancel", "one"], hv: 1 },
  { b: 3, m: 6, n: 2, steps: ["cancel", "exp", "val"], hv: 1 },
  { tb: [3, 3, 3, 3], bb: [3, 3, 5], steps: ["try", "pickU"] },
  { b: 10, m: 7, n: 0, tm: 7, tn: 4, steps: ["set", "cancel", "val"], hv: 1 }
];
var QES = 31, QGAP = 14, G = { top: [], bot: [] };
function Qm(r) { return r.tm != null ? r.tm : r.tb ? r.tb.length : r.m; }
function Qn(r) { return r.tn != null ? r.tn : r.bb ? r.bb.length : r.n; }
function Qpow(b, e) { var v = 1, i; for (i = 0; i < e; i++) v *= b; return v; }
function Qmul(a) { return a.reduce(function (x, y) { return x * y; }, 1); }
function Qrep(b, k) { var a = [], i; for (i = 0; i < k; i++) a.push(b); return a; }
function Qxpr(b, k) { return Qrep(b, k).join(" × "); }
function Qpd(w, side, i) { return w.pairs.some(function (p) { return p[side] === i; }); }
function Qalive(w, side) { var out = []; (side ? w.bb : w.tb).forEach(function (b, i) { if (!Qpd(w, side, i)) out.push(b); }); return out; }
function QmaxPairs(w) { var ct = {}, cb = {}, k, s = 0; w.tb.forEach(function (b) { ct[b] = (ct[b] || 0) + 1; }); w.bb.forEach(function (b) { cb[b] = (cb[b] || 0) + 1; }); for (k in ct) s += Math.min(ct[k], cb[k] || 0); return s; }
function QvalOf(P, Q) { var g = gcd(P, Q); return [P / g, Q / g]; }
function QvalStr(v) { return v[1] === 1 ? String(v[0]) : v[0] + "/" + v[1]; }
function QtruthVal(r) {   /* the value of the whole fraction, from the round's own blocks */
  var tb = r.tb || Qrep(r.b, Qm(r)), bb = r.bb || Qrep(r.b, Qn(r)); return QvalOf(Qmul(tb), Qmul(bb));
}
function Qans(r, id) {
  var m = Qm(r), n = Qn(r);
  return id === "den" ? Qpow(r.b, n - m) : id === "one" ? 1 : id === "exp" ? m - n : Qpow(r.b, m - n);
}
function QsetCounts(r, w, m, n) {
  w.m = m; w.n = n; w.tb = Qrep(r.b, m); w.bb = Qrep(r.b, n);
  w.pairs = w.pairs.filter(function (p) { return p[0] < m && p[1] < n; }); w.sel = null;
}
function QpowPart(b, k) { return k === 0 ? { t: "1" } : k === 1 ? { t: String(b) } : { p: [b, k] }; }
function QpowItems(r, w) {   /* 3^5 ÷ 3^2 = 3^3 ; an exact "1 ÷ 2^3" when the row below is longer; never a negative exponent */
  var b = r.b, m = w.m, n = w.n, rhs;
  if (m >= n) rhs = [QpowPart(b, m - n)]; else rhs = [{ t: "1" }, { t: "÷" }, QpowPart(b, n - m)];
  return [QpowPart(b, m), { t: "÷" }, QpowPart(b, n), { t: "=" }].concat(rhs);
}
function QreadItems(r, w) {
  var hid = r.hv && !S.closed, P, Q, v;
  if (hid) return [{ t: String(Qmul(w.tb)) }, { t: "÷" }, { t: String(Qmul(w.bb)) }, { t: "=" }, { t: "?" }];
  P = Qmul(Qalive(w, 0)); Q = Qmul(Qalive(w, 1)); v = QvalOf(P, Q);
  return [{ t: String(P) }, { t: "÷" }, { t: String(Q) }, { t: "=" }, v[1] === 1 ? { t: String(v[0]) } : { f: [v[0], v[1]] }];
}
function QitemW(it, sz) { return it.t != null ? measure(it.t, sz) : it.p ? measure(String(it.p[0]), sz) + 4 + measure(String(it.p[1]), QES) : Math.max(measure(String(it.f[0]), sz), measure(String(it.f[1]), sz)) + 18; }
function QrowW(items, sz) { var t = 0; items.forEach(function (it) { t += QitemW(it, sz); }); return t + QGAP * (items.length - 1) + 56; }
function Qsz(rows, avail) { var L2 = [46, 40, 34, 31], i; for (i = 0; i < L2.length; i++) { var tot = 0; rows.forEach(function (rw) { tot += QrowW(rw, L2[i]); }); tot += 24 * (rows.length - 1); if (tot <= avail) return L2[i]; } return 31; }
function Qchip(g, items, x, cy, sz, o) {   /* a white readout chip holding a row of text / power / stacked-fraction items, left edge x */
  o = o || {}; var wd = QrowW(items, sz), h = 96, grpN = grp(g, o.cls ? { class: o.cls, style: o.style } : {}), cx = x + 28;
  el("rect", { x: x, y: cy - h / 2 + 2, width: wd, height: h, rx: 30, fill: "#fff", stroke: o.stroke || C.hair, "stroke-width": 3 }, grpN);
  items.forEach(function (it) {
    var iw = QitemW(it, sz), col = o.ink || C.ink;
    if (it.t != null) txt(grpN, it.t, cx, cy + sz * 0.35 + 2, { fill: col }).setAttribute("font-size", sz);
    else if (it.p) {
      txt(grpN, String(it.p[0]), cx, cy + sz * 0.35 + 2, { fill: col }).setAttribute("font-size", sz);
      txt(grpN, String(it.p[1]), cx + measure(String(it.p[0]), sz) + 4, cy + sz * 0.35 + 2 - sz * 0.42, { fill: col }).setAttribute("font-size", QES);
    } else {
      var fx = cx + iw / 2;
      txt(grpN, String(it.f[0]), fx, cy - sz * 0.34, { anchor: "middle", fill: col }).setAttribute("font-size", sz);
      el("line", { x1: fx - iw / 2 + 4, x2: fx + iw / 2 - 4, y1: cy + 2, y2: cy + 2, stroke: col, "stroke-width": 4, "stroke-linecap": "round" }, grpN);
      txt(grpN, String(it.f[1]), fx, cy + sz * 0.98, { anchor: "middle", fill: col }).setAttribute("font-size", sz);
    }
    cx += iw + QGAP;
  });
  return wd;
}

function Qtap(side, i) {
  var w = S.w, free = Qalive(w, side ? 0 : 1).length, ti, bj;
  if (Qpd(w, side, i)) { sfx.tick(); say(tr("mDone"), "info"); return; }
  if (!free) { w.sel = null; sfx.miss(); say(tr("mEmpty"), "miss"); return; }
  if (!w.sel || w.sel[0] === side) { w.sel = [side, i]; sfx.tick(); say(tr("mSel"), "info"); return; }
  ti = side ? w.sel[1] : i; bj = side ? i : w.sel[1]; w.sel = null;
  if (w.tb[ti] !== w.bb[bj]) { w.refused++; sfx.miss(); say(tr("mUnlike", { a: w.tb[ti], b: w.bb[bj] }), "miss"); return; }   /* a refusal the task asks for is not a mistake: no try is used */
  w.pairs.push([ti, bj, now()]); w.pulse = now(); sfx.fold(); say(tr("mPair", { b: w.tb[ti] }), "info");
}
function Qundo() { var w = S.w; if (!w.pairs.length) return; w.pairs.pop(); w.sel = null; w.pulse = now(); sfx.tick(); say(tr("mUndo"), "info"); }
function QpairAll(w) {   /* every pair that can be matched, left to right */
  var used = {}; w.pairs = []; w.sel = null;
  w.tb.forEach(function (b, i) { var j; for (j = 0; j < w.bb.length; j++) if (!used[j] && w.bb[j] === b) { used[j] = 1; w.pairs.push([i, j, 0]); break; } });
}
function Qstep(side, d) {
  var w = S.w, r = roundOf(), m = w.m, n = w.n; if (side) n = clampN(n + d, 0, 8); else m = clampN(m + d, 0, 8);
  QsetCounts(r, w, m, n); sfx.tick(); say(tr("mCounts", { m: m, n: n }), "info");
}
function Qdigit(d) { var w = S.w; sfx.tick(); if (w.v.length < 6) w.v = w.v === "0" ? d : w.v + d; }
function Qback() { var w = S.w; sfx.tick(); w.v = w.v.slice(0, -1); }
function Qkeypad(g, bw, py) {
  var x0 = 44, tot = bw - 88, kg = 8, kw = (tot - 10 * kg) / 11, keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "back"];
  keys.forEach(function (key, n) {
    var x = x0 + n * (kw + kg);
    if (key === "back") mkIconBtn(g, "k:back", "delete", x, py, kw, 104, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
      el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
    }, null, Qback, { kind: "ghost", disabled: S.closed });
    else bbtn(g, "k:" + key, key, x, py, kw, 104, key, function () { Qdigit(key); }, { kind: "ghost", size: "xl", disabled: S.closed });
  });
}
function Qblock(g, id, x, y, wd, ht, side, base, o) {
  var bg = grp(g, o.tap ? { class: "btn" } : {}), sz = ht >= 100 ? 56 : ht >= 88 ? 52 : 44, cy = y + ht / 2 + sz * 0.35;
  el("rect", { class: "face", x: x, y: y, width: wd, height: ht, rx: 18, fill: side ? C.purple : "url(#gAccent)", stroke: o.sel ? C.coral : o.left ? C.good : "none", "stroke-width": o.sel ? 10 : 8 }, bg);
  if (o.gone) {
    var st = o.age;
    el("rect", { x: x, y: y, width: wd, height: ht, rx: 18, fill: "#E9ECF2", stroke: "#C5CBD6", "stroke-width": 3, class: st ? "np-fade" : null, style: st }, bg);
    txt(bg, "1", x + wd / 2, cy, { anchor: "middle", fill: C.inkSoft }).setAttribute("font-size", sz);
  } else txt(bg, String(base), x + wd / 2, cy, { anchor: "middle", fill: "#fff" }).setAttribute("font-size", sz);
  if (o.tap) mkTap(bg, id, (side ? "block below " : "block above ") + base, A(o.fn), false);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var tb = r.tb ? r.tb.slice() : Qrep(r.b, r.m), bb = r.bb ? r.bb.slice() : Qrep(r.b, r.n);
    return { m: tb.length, n: bb.length, tb: tb, bb: bb, pairs: [], sel: null, refused: 0, g: -1, v: "", pulse: 0 };
  },
  pts: function (id) { return id === "guess" ? [10, 10] : null; },
  onStep: function (r, id, w) { w.v = ""; w.sel = null; },
  task: function (r, id, w) {
    var m = Qm(r), n = Qn(r);
    if (id === "guess" || id === "pickP") return tr("tPred", { m: m, n: n, b: r.b });
    if (id === "cancel") return tr("tCancel", { b: r.b || 3 });
    if (id === "try") return tr("tTry");
    if (id === "set") return tr("tSet", { m: r.tm, n: r.tn, b: r.b });
    if (id === "den") return tr("tDen");
    if (id === "one") return tr("tOne");
    if (id === "exp") return tr("tExp", { q: m / n, m: m, n: n });
    if (id === "val") return tr("tVal");
    return tr(id === "pickV" ? "pV" : "pU");
  },
  say: function (r, id) {
    return tr(id === "guess" ? "sGuess" : id === "cancel" ? "sCancel" : id === "try" ? "sTry" : id === "set" ? "sSet" : id === "pickV" || id === "pickU" ? "sPick" : "sType");
  },
  ready: function (r, id, w) {
    if (id === "guess") return w.g >= 0;
    if (id === "cancel" || id === "try") return w.pairs.length >= 1;
    if (id === "den" || id === "one" || id === "exp" || id === "val") return w.v !== "";
    return true;
  },
  judge: function (r, id, w) {
    if (id === "cancel" || id === "try") {
      if (w.pairs.length < QmaxPairs(w)) return { kind: "more" };
      if (id === "try" && !w.refused) return { kind: "five" };
      return null;
    }
    if (id === "set") return w.m === r.tm && w.n === r.tn ? null : { kind: "set" };
    if (id === "den" || id === "one" || id === "exp" || id === "val") {
      if (+w.v === Qans(r, id)) return null;
      return { kind: id === "one" && +w.v === 0 ? "zero" : id === "exp" && +w.v === Math.floor(Qm(r) / Qn(r)) ? "div" : "other" };
    }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "guess" && w.g < 0) w.g = Qm(r) - Qn(r);
    if (id === "cancel" || id === "try") { QpairAll(w); w.refused = Math.max(1, w.refused); }
    if (id === "set") QsetCounts(r, w, r.tm, r.tn);
    if (id === "den" || id === "one" || id === "exp" || id === "val") w.v = String(Qans(r, id));
  },
  pick: function (r, id) {
    if (id === "pickV") { var v = QvalStr(QtruthVal(r)); return { opts: [tr("oSmall"), tr("oStay", { v: v }), tr("oZero")], ans: tr("oStay", { v: v }) }; }
    return { opts: [tr("oYesF"), tr("oNoB"), tr("oYesA")], ans: tr("oNoB") };
  },
  truth: function (r) { return QvalStr(QtruthVal(r)); },
  msg: function (r, id, kind, j) {
    var m = Qm(r), n = Qn(r), e = m - n, w = S.w, d, x;
    if (id === "guess") return tr("rGuess");
    if (id === "cancel") {
      if (kind === "ans") return tr("aCancel");
      if (kind === "miss") return tr("xMore");
      if (r.steps.indexOf("guess") >= 0 && w.g >= 0) return w.g === e ? tr("rGuessHit", { e: e }) : tr("rGuessMiss", { e: e, g: w.g });
      return tr("rCancel", { k: w.pairs.length });
    }
    if (id === "try") return kind === "right" ? tr("rTry") : kind === "ans" ? tr("aTry") : tr(j && j.kind === "five" ? "xFive" : "xMore");
    if (id === "set") return kind === "right" ? tr("rSet", { m: r.tm, n: r.tn }) : kind === "ans" ? tr("aSet", { m: r.tm, n: r.tn }) : tr("xSet", { m: r.tm, n: r.tn });
    if (id === "den") { d = Qpow(r.b, n - m); return kind === "right" ? tr("rDen", { d: d }) : kind === "ans" ? tr("aDen", { x: Qxpr(r.b, n - m), d: d }) : tr("xDen"); }
    if (id === "one") return kind === "right" ? tr("rOne") : kind === "ans" ? tr("aOne") : tr(j && j.kind === "zero" ? "xZero" : "xOne");
    if (id === "exp") return kind === "right" ? tr("rExp", { m: m, n: n, e: e }) : kind === "ans" ? tr("aExp", { m: m, n: n, e: e }) : j && j.kind === "div" ? tr("xDiv", { m: m, n: n }) : tr("xExp", { b: r.b });
    if (id === "val") { x = Qxpr(r.b, e); d = Qpow(r.b, e); return kind === "right" ? tr("rVal", { x: x, v: d }) : kind === "ans" ? tr("aVal", { x: x, v: d }) : tr("xVal"); }
    if (kind === "ans") return tr("aPick");
    return kind === "right" ? tr(id === "pickV" ? "rV" : "rU") : tr(id === "pickV" ? "xV" : "xU");
  },
  hints: function (r, id) {
    var m = Qm(r), n = Qn(r), e = m - n, v = QvalStr(QtruthVal(r));
    if (id === "guess") return [tr("hGu1"), tr("hGu2"), tr("hGu3", { n: Math.min(m, n), e: e })];
    if (id === "cancel") return [tr("hCa1"), tr("hCa2"), tr("hCa3", { k: Math.min(m, n) })];
    if (id === "try") return [tr("hTr1"), tr("hTr2"), tr("hTr3")];
    if (id === "set") return [tr("hSe1"), tr("hSe2", { tm: r.tm, tn: r.tn }), tr("hSe3", { tn: r.tn })];
    if (id === "den") return [tr("hDe1"), tr("hDe2"), tr("hDe3", { x: Qxpr(r.b, n - m), d: Qpow(r.b, n - m) })];
    if (id === "one") return [tr("hOn1"), tr("hOn2"), tr("hOn3")];
    if (id === "exp") return [tr("hEx1", { b: r.b }), tr("hEx2", { b: r.b }), tr("hEx3", { m: m, n: n, e: e })];
    if (id === "val") return [tr("hVa1", { b: r.b }), tr("hVa2", { b: r.b, e: e }), tr("hVa3", { x: Qxpr(r.b, e), v: Qpow(r.b, e) })];
    if (id === "pickV") return [tr("hPV1"), tr("hPV2"), tr("hPV3", { v: v })];
    return [tr("hPU1"), tr("hPU2"), tr("hPU3")];
  },
  working: function (r) {
    var m = Qm(r), n = Qn(r), e = m - n, k = Math.min(m, n), rows = [], v = QvalOf(1, 1);
    if (r.tb) { rows.push(tr("wPair", { b: 3 })); rows.push(tr("wMix")); rows.push(tr("wVal", { v: QvalStr(QtruthVal(r)) })); return rows; }
    rows.push(tr("wCount", { m: m, n: n, k: k })); rows.push(tr("wPair", { b: r.b }));
    if (m === n) rows.push(tr("wAll")); else if (m > n) rows.push(tr("wUp", { m: m, n: n, e: e, b: r.b })); else rows.push(tr("wDown", { m: m, n: n, e: n - m, b: r.b }));
    if (r.steps.indexOf("exp") >= 0) rows.push(tr("wDiv", { m: m, n: n }));
    if (m < n) rows.push(tr("wFrac", { d: Qpow(r.b, n - m) }));
    else if (m === n) rows.push(tr("wVal", { v: 1 }));
    else rows.push(r.steps.indexOf("val") >= 0 ? tr("wTerm", { x: Qxpr(r.b, e), v: Qpow(r.b, e) }) : tr("wVal", { v: QvalStr(QtruthVal(r)) }));
    return rows;
  },
  snap: function (r, w, id) {
    var v = QvalOf(Qmul(Qalive(w, 0)), Qmul(Qalive(w, 1)));
    return { blocksAbove: w.m, blocksBelow: w.n, base: r.b || null, pairsCancelled: w.pairs.length, maxPairs: QmaxPairs(w), valueNow: QvalStr(v), prediction: w.g < 0 ? "" : w.g, typed: w.v, refusedUnlike: w.refused };
  },
  solve: function (r, id, w) {
    if (id === "guess") w.g = Qm(r) - Qn(r);
    else this.reveal(r, id, w);
  },
  wrong: function (r, id, w) {
    var m = Qm(r), n = Qn(r), i;
    if (id === "cancel" || id === "try") { w.pairs = []; for (i = 0; i < w.bb.length; i++) if (w.bb[i] === w.tb[0]) { w.pairs = [[0, i, 0]]; break; } w.refused = 0; }
    if (id === "set") QsetCounts(r, w, r.tm - 1, r.tn);
    if (id === "den" || id === "val") w.v = String(Qans(r, id) + 1);
    if (id === "one") w.v = "0";
    if (id === "exp") w.v = String(Math.floor(m / n));
  },
  introArt: function (g, x, y, w, h) {
    var i, cx = x + w / 2;
    for (i = 0; i < 4; i++) { el("rect", { x: cx - 190 + i * 100, y: y + 40, width: 80, height: 80, rx: 14, fill: C.accent }, g); txt(g, "3", cx - 150 + i * 100, y + 98, { size: "xl", anchor: "middle", fill: "#fff" }); }
    el("rect", { x: cx - 210, y: y + 150, width: 420, height: 8, rx: 4, fill: C.ink }, g);
    for (i = 0; i < 2; i++) { el("rect", { x: cx - 190 + i * 100, y: y + 190, width: 80, height: 80, rx: 14, fill: C.purple }, g); txt(g, "3", cx - 150 + i * 100, y + 248, { size: "xl", anchor: "middle", fill: "#fff" }); }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), ty = id === "den" || id === "one" || id === "exp" || id === "val", act = !pk && !ty, i;
    var px = bw - 40 - 330, sx = 56, aw = pk ? bw - sx - 44 : px - 30 - sx;
    var bk = ty ? 76 : pk ? clampN(Math.floor((aw - 210) / 8), 80, 104) : 104, gap = Math.min(44, (aw - 8 * bk) / 7);
    var yT = ty ? 40 : 46, g1 = ty ? 24 : bh < 500 ? 22 : 36, yBar = yT + bk + g1, yB = yBar + g1, yEnd = yB + bk, canTap = (id === "cancel" || id === "try" || id === "set") && !S.closed;
    var mp = QmaxPairs(w), pairsDone = w.pairs.length > 0 && w.pairs.length === mp;
    function cxOf(k) { return sx + k * (bk + gap) + bk / 2; }
    G = { top: [], bot: [], bk: bk };
    var cols = Math.max(w.m, w.n, 3), barW = cols * bk + (cols - 1) * gap + 28;
    el("rect", { x: sx - 14, y: yBar - 4, width: barW, height: 8, rx: 4, fill: C.ink }, g);
    /* the dashed links under the blocks */
    w.pairs.forEach(function (p) {
      var ln = gline(g, [cxOf(p[0]), yT + bk], [cxOf(p[1]), yB], "#7A8497", 5, "3 11"), a = anim(p[2], 450);
      ln.setAttribute("pointer-events", "none"); if (a) { ln.setAttribute("class", "np-fade"); ln.setAttribute("style", a); }
    });
    [0, 1].forEach(function (side) {
      var cnt = side ? w.n : w.m, y = side ? yB : yT, arr = side ? w.bb : w.tb, k;
      if (!cnt) {   /* the empty row is drawn, not removed */
        var ew = Math.min(aw, 3 * bk + 2 * gap);
        el("rect", { x: sx, y: y, width: ew, height: bk, rx: 18, fill: "none", stroke: "#B8C4D4", "stroke-width": 4, "stroke-dasharray": "10 12" }, g);
        txt(g, tr("noneW"), sx + ew / 2, y + bk / 2 + 11, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: ew - 20 });
        return;
      }
      for (k = 0; k < cnt; k++) {
        var pr = null, pj; for (pj = 0; pj < w.pairs.length; pj++) if (w.pairs[pj][side] === k) pr = w.pairs[pj];
        var x = sx + k * (bk + gap);
        (side ? G.bot : G.top).push([cxOf(k), y + bk / 2]);
        Qblock(g, (side ? "b" : "t") + k, x, y, bk, bk, side, arr[k], { gone: !!pr, age: pr ? anim(pr[2], 450) : null, sel: !!(w.sel && w.sel[0] === side && w.sel[1] === k), left: !pr && pairsDone, tap: canTap,
          fn: (function (sd, kk) { return function () { Qtap(sd, kk); }; })(side, k) });
        if (k < cnt - 1 && gap >= 22) txt(g, "×", x + bk + gap / 2, y + bk / 2 + 11, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft });
      }
    });
    /* the readout: recomputed from the surviving blocks; a pair cancelling pulses it once and the number does not move */
    var rd = QreadItems(r, w), showPow = !r.tb && pairsDone && (!r.hv || S.closed), pw = showPow ? QpowItems(r, w) : null, rows = pw ? [rd, pw] : [rd], sz = Qsz(rows, aw);
    var cy = ty ? yEnd + 74 : yEnd + 22 + 50, tot = rows.reduce(function (a, rw) { return a + QrowW(rw, sz); }, 0) + 24 * (rows.length - 1), x0 = sx + Math.max(0, (aw - tot) / 2);
    var pulse = r.hv && !S.closed ? null : anim(w.pulse, 550), w1 = Qchip(g, rd, x0, cy, sz, { cls: pulse ? "np-fold" : null, style: pulse });
    if (pw) Qchip(g, pw, x0 + w1 + 24, cy, sz, { stroke: C.good, ink: C.goodDark });
    /* the panel */
    if (act) {
      if (id === "guess") {
        [2, 3, 7].forEach(function (val, k) {
          bbtn(g, "g" + k, "guess " + val, px, 54 + k * 118, 330, 104, tr("oCnt", { k: val }), function () { w.g = val; sfx.tick(); say(tr("mGuess", { k: val }), "info"); }, { kind: "ghost", selected: w.g === val, dim: false, size: "prompt", disabled: S.closed });
        });
      } else if (id === "set") {
        txt(g, tr("abvW"), px, 56, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 330 });
        stepper(g, "ma", px, 68, 330, 104, String(w.m), function () { Qstep(0, -1); }, function () { Qstep(0, 1); }, { off: S.closed, minusOff: w.m <= 0, plusOff: w.m >= 8 });
        txt(g, tr("blwW"), px, 218, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 330 });
        stepper(g, "mb", px, 230, 330, 104, String(w.n), function () { Qstep(1, -1); }, function () { Qstep(1, 1); }, { off: S.closed, minusOff: w.n <= 0, plusOff: w.n >= 8 });
      } else {
        pill2(g, px, 54, 330, 56, tr("pairsW", { n: w.pairs.length }), { size: "micro", fill: C.accentPale, stroke: C.accentLight });
        bbtn(g, "undo", "Undo", px, 126, 330, 104, tr("undo"), Qundo, { kind: "ghost", size: "prompt", disabled: S.closed || !w.pairs.length });
        bbtn(g, "reset", "Reset", px, 242, 330, 104, tr("reset"), function () { w.pairs = []; w.sel = null; w.pulse = now(); sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: S.closed || !w.pairs.length });
      }
    }
    if (ty) {
      var lab = id === "den" ? "lDen" : id === "exp" ? "lExp" : "lVal", good = S.closed && ENG.judge(r, id, w) === null;
      txt(g, tr(lab), px, 52, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 330 });
      el("rect", { x: px, y: 72, width: 330, height: 84, rx: 22, fill: good ? C.goodPale : "url(#gPale)", stroke: good ? C.good : C.accent, "stroke-width": 3 }, g);
      txt(g, w.v, px + 26, 72 + 58, { size: "xl", fill: good ? C.goodDark : C.ink, maxw: 270 });
      if (!S.closed) el("rect", { x: px + 32 + measure(w.v, T.xl), y: 72 + 16, width: 4, height: 52, rx: 2, fill: C.accent }, g);
      Qkeypad(g, bw, bh - 40 - 104);
    }
  },
  geo: function () { return { top: G.top, bot: G.bot, bk: G.bk, pairs: S.w.pairs.length, m: S.w.m, n: S.w.n }; },
  pillKeys: { sGuess: 0, sCancel: 0, sType: 0, sSet: 0, sTry: 0, sPick: 0, mGuess: { k: 7 }, mSel: 0, mPair: { b: 10 }, mUnlike: { a: 10, b: 10 }, mEmpty: 0, mDone: 0, mUndo: 0, mCounts: { m: 8, n: 8 },
    rGuess: 0, rGuessHit: { e: 8 }, rGuessMiss: { e: 8, g: 7 }, rCancel: { k: 8 }, rTry: 0, rSet: { m: 8, n: 8 }, rDen: { d: 1000 }, rOne: 0, rExp: { m: 8, n: 8, e: 8 }, rVal: { x: "10 × 10 × 10", v: 1000 }, rV: 0, rU: 0,
    xMore: 0, xFive: 0, xSet: { m: 8, n: 8 }, xDen: 0, xZero: 0, xOne: 0, xDiv: { m: 8, n: 8 }, xExp: { b: 10 }, xVal: 0, xV: 0, xU: 0,
    aCancel: 0, aTry: 0, aSet: { m: 8, n: 8 }, aDen: { x: "10 × 10 × 10", d: 1000 }, aOne: 0, aExp: { m: 8, n: 8, e: 8 }, aVal: { x: "10 × 10 × 10", v: 1000 }, aPick: 0,
    hGu1: 0, hGu2: 0, hGu3: { n: 8, e: 8 }, hCa1: 0, hCa2: 0, hCa3: { k: 8 }, hTr1: 0, hTr2: 0, hTr3: 0, hSe1: 0, hSe2: { tm: 8, tn: 8 }, hSe3: { tn: 8 }, hDe1: 0, hDe2: 0, hDe3: { x: "10 × 10 × 10", d: 1000 },
    hOn1: 0, hOn2: 0, hOn3: 0, hEx1: { b: 10 }, hEx2: { b: 10 }, hEx3: { m: 8, n: 8, e: 8 }, hVa1: { b: 10 }, hVa2: { b: 10, e: 8 }, hVa3: { x: "10 × 10 × 10", v: 1000 }, hPV1: 0, hPV2: 0, hPV3: { v: 1000 }, hPU1: 0, hPU2: 0, hPU3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "quotient_law_deriver" });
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
