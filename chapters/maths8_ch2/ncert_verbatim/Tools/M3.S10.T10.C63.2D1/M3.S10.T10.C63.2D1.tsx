// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch2_viral_newtools/class8_ch2_pairing_bench.html ("Pairing Bench", M3.S10.T10.C63.2D1; the HTML's own id was class8_ch2_pairing_bench).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S10.T10.C63.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Pairing Bench board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Pairing Bench"></svg>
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
/* Pairing Bench · M3.S10.T10.C63.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 14 Area.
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
var TOOL_ID = "M3.S10.T10.C63.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Pairing Bench
// KEY: pairing_bench
// PICS: hero_pairing

/* NCERT Ganita Prakash Grade 8 ch 2 "Power Play": powers with the SAME exponent (plan v34, slot C47).
   Learning object: a BENCH with two rows of blocks of different bases and pair slots between them. The child drags one block from each row into a slot;
   the two snap into ONE block showing the product (or quotient) of the two bases. The pairs are counted: the exponent is the number of pairs.
   Six cards = six rounds: guess the pairs first, make the pairs, then write the power / its value / what is left over / test a wrong rule. */
Object.assign(STR, {
  title: ["Pairing Bench", "जोड़ी बेंच", "જોડી બેન્ચ"],
  blurb: ["Pair up blocks. Make one power.", "ब्लॉक की जोड़ियाँ बनाओ। एक घात बनाओ।", "બ્લોકની જોડી બનાવો. એક ઘાત બનાવો."],
  finishTitle: ["Same exponent, paired into one power", "समान घातांक, जोड़ी से एक घात", "સમાન ઘાતાંક, જોડીથી એક ઘાત"],
  rowLab: ["{c} blocks of {b}", "{b} के {c} ब्लॉक", "{b} ના {c} બ્લોક"],
  pairsOf: ["Pairs: {n} of {t}", "जोड़ियाँ: {t} में {n}", "જોડી: {t} માંથી {n}"],
  pairsQ: ["Pairs: ?", "जोड़ियाँ: ?", "જોડી: ?"],
  leftTag: ["Left over", "बचा हुआ", "બાકી"],
  onePow: ["One power?", "एक घात?", "એક ઘાત?"],
  /* the task card */
  tN: ["{e}: how many pairs can be made?", "{e}: कितनी जोड़ियाँ बन सकती हैं?", "{e}: કેટલી જોડી બની શકે?"],
  tPair: ["Drag a block from each row into a pair slot.", "हर पंक्ति से एक ब्लॉक जोड़ी के खाने में खींचो।", "દરેક હરોળમાંથી એક બ્લોક જોડીના ખાનામાં ખેંચો."],
  tVal: ["{e} = {p}. Type the value of {p}.", "{e} = {p}। {p} का मान लिखो।", "{e} = {p}. {p} નું મૂલ્ય લખો."],
  tPow: ["Write {e} as one power. Pick the right one.", "{e} को एक घात में लिखो। सही चुनो।", "{e} ને એક ઘાત તરીકે લખો. સાચું પસંદ કરો."],
  tLeft: ["{e}: which block is left over?", "{e}: कौन-सा ब्लॉक बचा है?", "{e}: કયો બ્લોક બાકી રહ્યો?"],
  tTest: ["A friend says {e} = {p}. Test it with pairs.", "दोस्त कहता है {e} = {p}। जोड़ियों से जाँचो।", "મિત્ર કહે છે {e} = {p}. જોડીથી ચકાસો."],
  /* answer buttons */
  oPairs: ["Pairs: {n}", "जोड़ियाँ: {n}", "જોડી: {n}"],
  oLeft: ["One {x} left over", "एक {x} बचा", "એક {x} બાકી"],
  oNone: ["Nothing left over", "कुछ नहीं बचा", "કંઈ બાકી નથી"],
  oYes: ["Yes: {p}", "हाँ: {p}", "હા: {p}"],
  oNo: ["No: {p}", "नहीं: {p}", "ના: {p}"],
  /* the message pill */
  sN: ["Read each row. Guess the pairs.", "हर पंक्ति पढ़ो। जोड़ियाँ गिनो।", "દરેક હરોળ વાંચો. જોડી ગણો."],
  sPair: ["Drag a block into a slot.", "ब्लॉक को खाने में खींचो।", "બ્લોકને ખાનામાં ખેંચો."],
  sVal: ["Read the power. Type its value.", "घात पढ़ो। उसका मान लिखो।", "ઘાત વાંચો. તેનું મૂલ્ય લખો."],
  sPick: ["Look at the bench. Pick an answer.", "बेंच देखो। उत्तर चुनो।", "બેન્ચ જુઓ. જવાબ પસંદ કરો."],
  mOther: ["Now a block from the other row.", "अब दूसरी पंक्ति का ब्लॉक लाओ।", "હવે બીજી હરોળનો બ્લોક લાવો."],
  mPair: ["{t}. One pair!", "{t}। एक जोड़ी!", "{t}. એક જોડી!"],
  mSame: ["A pair needs a block from each row.", "जोड़ी में हर पंक्ति से एक ब्लॉक चाहिए।", "જોડીમાં દરેક હરોળનો એક બ્લોક જોઈએ."],
  mNoPartner: ["This {x} has no partner. {n} pairs only.", "इस {x} का साथी नहीं। सिर्फ़ {n} जोड़ियाँ।", "આ {x} નો જોડીદાર નથી. ફક્ત {n} જોડી."],
  mDrop: ["Drop it in a pair slot.", "इसे जोड़ी के खाने में छोड़ो।", "તેને જોડીના ખાનામાં મૂકો."],
  mOne: ["Counts differ: no single power.", "गिनती अलग है: एक घात नहीं।", "સંખ્યા અલગ છે: એક ઘાત નહીં."],
  rN: ["Yes! {n} pairs can be made.", "हाँ! {n} जोड़ियाँ बन सकती हैं।", "હા! {n} જોડી બની શકે."],
  missN: ["Count the blocks in each row.", "हर पंक्ति के ब्लॉक गिनो।", "દરેક હરોળના બ્લોક ગણો."],
  ansN: ["It is {n} pairs.", "{n} जोड़ियाँ बनती हैं।", "{n} જોડી બને છે."],
  rPair: ["{n} pairs of {x}: {pw}", "{x} की {n} जोड़ियाँ: {pw}", "{x} ની {n} જોડી: {pw}"],
  rPairL: ["{n} pairs of {x}. One {y} is left.", "{x} की {n} जोड़ियाँ। एक {y} बचा।", "{x} ની {n} જોડી. એક {y} બાકી."],
  missPair: ["Make all the pairs first.", "पहले सब जोड़ियाँ बनाओ।", "પહેલાં બધી જોડી બનાવો."],
  ansPair: ["The pairs are made for you.", "जोड़ियाँ तुम्हारे लिए बन गईं।", "જોડી તમારા માટે બની ગઈ."],
  rVal: ["{c} = {v} = {pw}. Same!", "{c} = {v} = {pw}। बराबर!", "{c} = {v} = {pw}. સરખું!"],
  missVal: ["Check: {rep}.", "जाँचो: {rep}।", "તપાસો: {rep}."],
  ansVal: ["The value is {v}.", "मान {v} है।", "મૂલ્ય {v} છે."],
  missPow: ["Count the pairs. That is the exponent.", "जोड़ियाँ गिनो। वही घातांक है।", "જોડી ગણો. તે જ ઘાતાંક છે."],
  ansPow: ["Exponent = pairs ({n}), not divided.", "घातांक = जोड़ियाँ ({n}), बँटता नहीं।", "ઘાતાંક = જોડી ({n}), ભાગાતો નથી."],
  rLeft: ["Right! One {y} is left over.", "सही! एक {y} बचा है।", "સાચું! એક {y} બાકી છે."],
  missLeft: ["Which row has more blocks?", "किस पंक्ति में ज़्यादा ब्लॉक हैं?", "કઈ હરોળમાં વધુ બ્લોક છે?"],
  ansLeft: ["One {y} has no partner.", "एक {y} का कोई साथी नहीं।", "એક {y} નો કોઈ જોડીદાર નથી."],
  rTest: ["Right! {a} = {va}, not {b} = {vb}.", "सही! {a} = {va}, {b} = {vb} नहीं।", "સાચું! {a} = {va}, {b} = {vb} નહીં."],
  missTest: ["Pair them up. Count the pairs.", "जोड़ियाँ बनाओ। उन्हें गिनो।", "જોડી બનાવો. તેમને ગણો."],
  ansTest: ["{n} pairs of {x}: {a}, not {b}.", "{x} की {n} जोड़ियाँ: {a}, {b} नहीं।", "{x} ની {n} જોડી: {a}, {b} નહીં."],
  /* hints, three rungs: orienting, strategic, specific */
  hN1: ["How many blocks are in each row?", "हर पंक्ति में कितने ब्लॉक हैं?", "દરેક હરોળમાં કેટલા બ્લોક છે?"],
  hN2: ["Each pair takes one block from each row.", "हर जोड़ी में हर पंक्ति से एक ब्लॉक।", "દરેક જોડીમાં દરેક હરોળનો એક બ્લોક."],
  hN3: ["The smaller count is the number of pairs.", "छोटी गिनती ही जोड़ियों की संख्या है।", "નાની સંખ્યા એ જ જોડીની સંખ્યા છે."],
  hP1: ["Take one block from each row.", "हर पंक्ति से एक ब्लॉक लो।", "દરેક હરોળમાંથી એક બ્લોક લો."],
  hP2: ["Drop both in the same pair slot.", "दोनों को एक ही खाने में डालो।", "બંનેને એક જ ખાનામાં મૂકો."],
  hP3: ["You can also tap a block to send it.", "ब्लॉक पर दबाकर भी भेज सकते हो।", "બ્લોક પર ટેપ કરીને પણ મોકલી શકાય."],
  hV1: ["Each pair is one new block.", "हर जोड़ी एक नया ब्लॉक है।", "દરેક જોડી એક નવો બ્લોક છે."],
  hV2x: ["Multiply the two bases for one pair.", "एक जोड़ी के लिए दोनों आधार गुणा करो।", "એક જોડી માટે બંને આધાર ગુણો."],
  hV2d: ["Divide the two bases for one pair.", "एक जोड़ी के लिए दोनों आधार भाग दो।", "એક જોડી માટે બંને આધારને ભાગો."],
  hV3: ["Work out {rep}.", "{rep} निकालो।", "{rep} કરો."],
  hPw3: ["The exponent counts the pairs.", "घातांक जोड़ियाँ गिनता है।", "ઘાતાંક જોડી ગણે છે."],
  hL1: ["Are the two rows the same length?", "क्या दोनों पंक्तियाँ बराबर हैं?", "શું બંને હરોળ સરખી છે?"],
  hL2: ["Match blocks one to one. See what remains.", "एक-एक करके मिलाओ। जो बचे उसे देखो।", "એક-એક મેળવો. જે બચે તે જુઓ."],
  hL3: ["The longer row has the extra block.", "लंबी पंक्ति में ज़्यादा ब्लॉक है।", "લાંબી હરોળમાં વધારાનો બ્લોક છે."],
  hT1: ["Pair a 2 with a 3. What block is made?", "2 और 3 की जोड़ी बनाओ। कौन-सा ब्लॉक बना?", "2 અને 3 ની જોડી બનાવો. કયો બ્લોક બન્યો?"],
  hT2: ["Count the pairs you can make.", "बनने वाली जोड़ियाँ गिनो।", "બની શકતી જોડી ગણો."],
  hT3: ["The exponent is the number of pairs.", "घातांक जोड़ियों की संख्या है।", "ઘાતાંક એટલે જોડીની સંખ્યા."],
  /* the working card */
  wLeft: ["{n} pairs of {x} and one {y} left over.", "{x} की {n} जोड़ियाँ और एक {y} बचा।", "{x} ની {n} જોડી અને એક {y} બાકી."],
  wSame: ["Same exponent: regroup in pairs.", "समान घातांक: जोड़ियों में बाँटो।", "સમાન ઘાતાંક: જોડીમાં વહેંચો."]
});

var SUPD = "⁰¹²³⁴⁵⁶⁷⁸⁹";
function sup(n) { return String(n).split("").map(function (c) { return SUPD.charAt(+c); }).join(""); }
function ipow(b, e) { var v = 1, i; for (i = 0; i < e; i++) v *= b; return v; }
function powS(b, e) { return b + sup(e); }
function powW(b, e, size) { return measure(String(b), size) + measure(String(e), Math.max(31, Math.round(size * 0.6))) + 3; }
function powTxt(g, b, e, x, y, size, anchor, fill) {   /* a power drawn as a proper superscript: the base, then a smaller raised exponent. Returns its width. */
  var es = Math.max(31, Math.round(size * 0.6)), bw_ = measure(String(b), size), ew = measure(String(e), es), tot = bw_ + ew + 3;
  var x0 = anchor === "middle" ? x - tot / 2 : anchor === "end" ? x - tot : x;
  txt(g, String(b), x0, y, { fill: fill }).setAttribute("font-size", size);
  txt(g, String(e), x0 + bw_ + 3, y - size * 0.42, { fill: fill }).setAttribute("font-size", es);
  return tot;
}

var RR = [
  { op: "x", m: 2, n: 5, a: 3, b: 3, steps: ["pickN", "pair", "type"] },
  { op: "x", m: 3, n: 4, a: 4, b: 4, steps: ["pickN", "pair", "pickTest"] },
  { op: "x", m: 2, n: 3, a: 5, b: 5, steps: ["pickN", "pair", "type"] },
  { op: "d", m: 12, n: 4, a: 3, b: 3, steps: ["pickN", "pair", "type"] },
  { op: "d", m: 15, n: 3, a: 2, b: 2, steps: ["pickN", "pair", "pickPow"] },
  { op: "x", m: 2, n: 3, a: 4, b: 5, steps: ["pickN", "pair", "pickLeft"] }
];
var TESTR = { op: "x", m: 2, n: 3, a: 2, b: 2 };   /* the wrong rule is tested on 2² × 3² */
var COLT = "#2F5D8A", EDGT = "#1B3A5A", COLB = "#D9604C", EDGB = "#A63E2E", COLM = "#5B55E7", EDGM = "#3E39B0";
function sym(r) { return r.op === "x" ? " × " : " ÷ "; }
function np(r) { return Math.min(r.a, r.b); }                       /* the number of pairs */
function pb(r) { return r.op === "x" ? r.m * r.n : r.m / r.n; }   /* the base of one pair */
function exprS(r) { return powS(r.m, r.a) + sym(r) + powS(r.n, r.b); }
function pairT(r) { return r.m + sym(r) + r.n + " = " + pb(r); }
function cS(r) { return ipow(r.m, r.a) + sym(r) + ipow(r.n, r.b); }
function valOf(r) { return ipow(pb(r), np(r)); }
function repS(r) { var a = [], i; for (i = 0; i < np(r); i++) a.push(pb(r)); return a.join(" × "); }
function hasLeft(r) { return r.a !== r.b; }
function leftBase(r) { return r.a > r.b ? r.m : r.n; }
function otherBase(r) { return r.a > r.b ? r.n : r.m; }

/* ---------------------------------------------------------------- layout ---- */
var LY = null;
function layout(bw, bh, r) {
  var rowH = 76, gp = 14, slotH = 2 * rowH + 8, stack = rowH * 2 + gp * 2 + slotH, panel = bw > 1100, nc = Math.max(r.a, r.b), ax = 300;
  var aw = (panel ? bw - 44 - 300 - 24 : bw - 44) - ax, cg = 14, cw = Math.min(150, Math.floor((aw - 4 * cg) / 5)), tw = nc * cw + (nc - 1) * cg, x0 = ax + (aw - tw) / 2;
  var yT = 46 + Math.max(0, Math.floor((bh - 86 - stack) / 2)), slotY = yT + rowH + gp;
  return { rowH: rowH, cw: cw, cg: cg, tw: tw, x0: x0, nc: nc, n: np(r), yT: yT, slotY: slotY, slotH: slotH, yB: slotY + slotH + gp, stack: stack, panel: panel, px: bw - 44 - 300,
    colX: function (i) { return x0 + i * (cw + cg); } };
}
function slotAt(x, y) {
  var L = LY, k; if (!L) return -1;
  for (k = 0; k < L.n; k++) if (x > L.colX(k) - 20 && x < L.colX(k) + L.cw + 20 && y > L.slotY - 20 && y < L.slotY + L.slotH + 20) return k;
  return -1;
}
function usedCount(w, kd) { return w.slots.filter(function (s) { return s[kd] >= 0; }).length; }
function doneSlots(r) { var a = [], k; for (k = 0; k < np(r); k++) a.push({ t: k, b: k, at: 0 }); return a; }
function freshSlots(r) { var a = [], k; for (k = 0; k < np(r); k++) a.push({ t: -1, b: -1, at: 0 }); return a; }

/* ---------------------------------------------------------------- doing ---- */
function place(kd, i, s) {
  var w = S.w, r = roundOf(), sl = w.slots[s];
  if (sl[kd] >= 0) { if (usedCount(w, kd) >= np(r)) softMiss(tr("mNoPartner", { x: kd === "t" ? r.m : r.n, n: np(r) })); else softMiss(tr("mSame")); return; }
  sl[kd] = i;
  if (sl.t >= 0 && sl.b >= 0) { sl.at = now(); w.pairs++; sfx.pop(); say(tr("mPair", { t: pairT(r) }), "good"); }
  else { sfx.tick(); say(tr("mOther"), "info"); }
}
function sendTo(kd, i) {   /* a tap on a block sends it to the first free slot of its kind */
  var w = S.w, r = roundOf(), k;
  for (k = 0; k < np(r); k++) if (w.slots[k][kd] < 0) { place(kd, i, k); return; }
  softMiss(tr("mNoPartner", { x: kd === "t" ? r.m : r.n, n: np(r) }));
}
function typeDigit(d) { var w = S.w; sfx.tick(); w.val = w.val === "0" ? d : (w.val.length < 5 ? w.val + d : w.val); }
function backspace() { var w = S.w; sfx.tick(); w.val = w.val.slice(0, -1); }
function keypad(g, bw, py) {
  var x0 = 44, tot = bw - 88, kg = 8, kw = (tot - 10 * kg) / 11, keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "back"];
  keys.forEach(function (key, n) {
    var x = x0 + n * (kw + kg);
    if (key === "back") mkIconBtn(g, "k:back", "delete", x, py, kw, 104, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
      el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
    }, null, backspace, { kind: "ghost", disabled: S.closed });
    else bbtn(g, "k:" + key, key, x, py, kw, 104, key, function () { typeDigit(key); }, { kind: "ghost", size: "xl", disabled: S.closed, dim: false });
  });
}

/* ---------------------------------------------------------------- drawing ---- */
function blk(g, x, y, w, h, col, edge, label) {   /* one factor block */
  el("rect", { x: x + 3, y: y + 6, width: w, height: h, rx: 16, fill: "#1D2330", "fill-opacity": 0.14 }, g);
  el("rect", { x: x, y: y, width: w, height: h, rx: 16, fill: col, stroke: edge, "stroke-width": 4 }, g);
  el("rect", { x: x + 10, y: y + 8, width: w - 20, height: 10, rx: 5, fill: "#fff", "fill-opacity": 0.22 }, g);
  txt(g, String(label), x + w / 2, y + h / 2 + T.xl * 0.35 + 3, { anchor: "middle", fill: "#fff", size: "xl", maxw: w - 16, sizes: ["xl", "prompt", "label"] });
}
function mergedBlk(g, x, y, w, h, small, big, an) {   /* the new block a pair makes: the two bases joined, and the one base they make */
  var b = grp(g, an ? { class: "np-pop", style: an } : {});
  el("rect", { x: x + 3, y: y + 6, width: w, height: h, rx: 18, fill: "#1D2330", "fill-opacity": 0.16 }, b);
  el("rect", { x: x, y: y, width: w, height: h, rx: 18, fill: COLM, stroke: EDGM, "stroke-width": 4 }, b);
  el("rect", { x: x + 10, y: y + 8, width: w - 20, height: 10, rx: 5, fill: "#fff", "fill-opacity": 0.22 }, b);
  if (small) txt(b, small, x + w / 2, y + h * 0.36 + 6, { anchor: "middle", fill: "#fff", size: "micro", maxw: w - 14 });
  txt(b, String(big), x + w / 2, y + h * (small ? 0.78 : 0.5) + (small ? 12 : T.xl * 0.35), { anchor: "middle", fill: "#fff", size: "xl", maxw: w - 16, sizes: ["xl", "prompt", "label"] });
}
function drawBench(g, bw, bh, r, w, mode, o) {
  o = o || {};
  var L = layout(bw, bh, r), n = L.n, i, k, slots = mode === "done" ? doneSlots(r) : mode === "live" ? w.slots : [], uT = {}, uB = {}, drag = mode === "live" && w && w.drag ? w.drag : null, hov = drag ? slotAt(drag.x, drag.y) : -1;
  LY = L;
  slots.forEach(function (s) { if (s.t >= 0) uT[s.t] = 1; if (s.b >= 0) uB[s.b] = 1; });
  el("rect", { x: L.x0 - 16, y: L.yT - 14, width: L.tw + 32, height: L.stack + 28, rx: 22, fill: "#EDF2F8", stroke: C.hair, "stroke-width": 3 }, g);   /* the bench */
  /* row labels and the left card */
  txt(g, tr("rowLab", { c: r.a, b: r.m }), 50, L.yT + L.rowH / 2 + 11, { size: "micro", fill: EDGT, maxw: 236 });
  txt(g, tr("rowLab", { c: r.b, b: r.n }), 50, L.yB + L.rowH / 2 + 11, { size: "micro", fill: EDGB, maxw: 236 });
  el("rect", { x: 44, y: L.slotY, width: 236, height: L.slotH, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, exprS(r), 162, L.slotY + 60, { size: "prompt", anchor: "middle", fill: C.ink, maxw: 210 });
  if (o.claim) { var c1 = measure("= ", T.xl), c2 = powW(6, 4, 56), c3 = measure(" ?", T.xl), cx0 = 162 - (c1 + c2 + c3) / 2;
    txt(g, "= ", cx0, L.slotY + 126, { size: "xl", fill: C.coralDark }); powTxt(g, 6, 4, cx0 + c1, L.slotY + 126, 56, "start", C.coralDark); txt(g, " ?", cx0 + c1 + c2, L.slotY + 126, { size: "xl", fill: C.coralDark }); }
  else txt(g, "= ?", 162, L.slotY + 126, { size: "xl", anchor: "middle", fill: C.accent });
  /* the pair slots (or, before the child has guessed, only the empty band) */
  if (mode === "rows") chip(g, L.x0 + L.tw / 2, L.slotY + L.slotH / 2, tr("pairsQ"), { size: "micro", minw: 200 });
  else for (k = 0; k < n; k++) {
    var sx = L.colX(k), sl = slots[k], hot = hov === k;
    if (sl.t >= 0 && sl.b >= 0) { mergedBlk(g, sx, L.slotY, L.cw, L.slotH, pairT(r).split(" = ")[0], pb(r), anim(sl.at, 500)); continue; }
    el("rect", { x: sx - 6, y: L.slotY - 4, width: L.cw + 12, height: L.slotH + 8, rx: 20, fill: "#fff", "fill-opacity": 0.75, stroke: hot ? C.accent : "#B8C4D4", "stroke-width": hot ? 6 : 3, "stroke-dasharray": hot ? null : "10 8" }, g);
    el("rect", { x: sx, y: L.slotY, width: L.cw, height: L.rowH, rx: 14, fill: COLT, "fill-opacity": 0.1 }, g);
    el("rect", { x: sx, y: L.slotY + L.rowH + 8, width: L.cw, height: L.rowH, rx: 14, fill: COLB, "fill-opacity": 0.1 }, g);
    if (sl.t >= 0) blk(g, sx, L.slotY, L.cw, L.rowH, COLT, EDGT, r.m);
    if (sl.b >= 0) blk(g, sx, L.slotY + L.rowH + 8, L.cw, L.rowH, COLB, EDGB, r.n);
  }
  /* the two rows (a block that has gone to a slot leaves a faint outline) */
  function row(cnt, used, y, col, edge, base, kd) {
    var j; for (j = 0; j < cnt; j++) {
      if (used[j] || (drag && drag.k === kd && drag.i === j)) el("rect", { x: L.colX(j), y: y, width: L.cw, height: L.rowH, rx: 16, fill: "none", stroke: "#B8C4D4", "stroke-width": 3, "stroke-dasharray": "8 8" }, g);
      else blk(g, L.colX(j), y, L.cw, L.rowH, col, edge, base);
    }
  }
  row(r.a, uT, L.yT, COLT, EDGT, r.m, "t"); row(r.b, uB, L.yB, COLB, EDGB, r.n, "b");
  if (mode === "done" && hasLeft(r)) {   /* the left-over block sits outside the pairs */
    var lx = L.colX(n) + L.cw / 2, ly = r.a > r.b ? L.yT : L.yB;
    chip(g, Math.min(lx, L.x0 + L.tw - 60), L.slotY + L.slotH / 2, tr("leftTag"), { size: "micro", fill: C.warmPale, stroke: C.warm, ink: C.warmDark });
    el("rect", { x: L.colX(n) - 5, y: ly - 5, width: L.cw + 10, height: L.rowH + 10, rx: 20, fill: "none", stroke: C.warm, "stroke-width": 5 }, g);
  }
  /* the right panel of the pair step */
  if (o.pair && L.panel) {
    pill2(g, L.px, L.yT, 300, 60, tr("pairsOf", { n: w.pairs, t: n }), { size: "micro" });
    bbtn(g, "reset", "Reset", L.px, L.yT + 80, 300, 104, tr("reset"), function () { w.slots = freshSlots(r); w.pairs = 0; w.drag = null; sfx.tick(); say(tr("sPair")); }, { kind: "ghost", size: "prompt", disabled: S.closed || (!w.pairs && usedCount(w, "t") + usedCount(w, "b") === 0) });
    if (hasLeft(r)) bbtn(g, "onepow", "One power", L.px, L.yT + 200, 300, 104, tr("onePow"), function () { softMiss(tr("mOne")); }, { kind: "warm", size: "prompt", disabled: S.closed, dim: false });
  }
  /* the dragged block, then every handle LAST so nothing drawn after it can swallow a press */
  if (drag) { var dx = clampN(drag.x, L.cw / 2 + 30, bw - L.cw / 2 - 30), dy = clampN(drag.y, L.rowH / 2 + 30, bh - L.rowH / 2 - 30), dg = grp(g, { "pointer-events": "none" });
    blk(dg, dx - L.cw / 2, dy - L.rowH / 2, L.cw, L.rowH, drag.k === "t" ? COLT : COLB, drag.k === "t" ? EDGT : EDGB, drag.k === "t" ? r.m : r.n); }
  if (o.pair && !S.closed) {
    function hand(cnt, used, y, kd) {
      var j; for (j = 0; j < cnt; j++) {
        if (used[j] || (drag && drag.k === kd && drag.i === j)) continue;
        var h = grp(g, { "data-drag": kd + j, style: "cursor:grab" });
        el("rect", { x: L.colX(j), y: y, width: L.cw, height: L.rowH, rx: 16, fill: "transparent" }, h);
        el("circle", { cx: L.colX(j) + L.cw / 2, cy: y + L.rowH / 2, r: 44, fill: "transparent" }, h);
      }
    }
    hand(r.a, uT, L.yT, "t"); hand(r.b, uB, L.yB, "b");
  }
}
function drawType(g, bw, bh, r, w) {   /* the pairs as a row of new blocks, the power they make, and the value box */
  var n = np(r), pbv = pb(r), bwid = 120, bg = 12, y0 = 52, i, ex = 50 + n * (bwid + bg) + 24, by = y0 + 58, ctrlY = bh - 40 - 104;
  LY = { n: n, ctrlY: ctrlY };
  for (i = 0; i < n; i++) { el("rect", { x: 50 + i * (bwid + bg), y: y0 + 6, width: bwid, height: 84, rx: 18, fill: "#1D2330", "fill-opacity": 0.14 }, g); mergedBlk(g, 50 + i * (bwid + bg), y0, bwid, 84, null, pbv); }
  var e1 = exprS(r) + " =";
  txt(g, e1, ex, by, { size: "prompt", fill: C.ink });
  powTxt(g, pbv, n, ex + measure(e1, T.prompt) + 14, by, 56, "start", COLM);
  /* the answer card */
  var ay = 186, ah = Math.min(100, ctrlY - 18 - ay), cy = ay + ah / 2, pwid = powW(pbv, n, 56);
  el("rect", { x: 50, y: ay, width: bw - 100, height: ah, rx: 26, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  powTxt(g, pbv, n, 84, cy + 20, 56, "start", COLM);
  txt(g, "=", 84 + pwid + 36, cy + 20, { size: "xl", anchor: "middle", fill: C.ink });
  var bx = 84 + pwid + 72, boxW = 330, boxH = ah - 24;
  el("rect", { x: bx, y: ay + 12, width: boxW, height: boxH, rx: 20, fill: "url(#gPale)", stroke: C.accent, "stroke-width": 3 }, g);
  txt(g, w.val, bx + 28, cy + 20, { size: "xl", fill: C.ink });
  if (!S.closed) el("rect", { x: bx + 34 + measure(w.val, T.xl), y: ay + 22, width: 5, height: boxH - 20, rx: 2.5, fill: C.accent }, g);
  if (S.closed) chip(g, bx + boxW + 40 + 190, cy, cS(r) + " = " + valOf(r), { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark, minw: 300 });
  if (!S.closed) keypad(g, bw, ctrlY);
}

/* ---------------------------------------------------------------- the engine ---- */
function mix(right, dist, pos) {   /* three answers with the right one at position pos */
  var out = dist.slice(0, 2); out.splice(pos % 3, 0, right); return out;
}
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { slots: freshSlots(r), pairs: 0, drag: null, val: "" }; },
  task: function (r, id) {
    if (id === "pickN") return tr("tN", { e: exprS(r) });
    if (id === "pair") return tr("tPair");
    if (id === "type") return tr("tVal", { e: exprS(r), p: powS(pb(r), np(r)) });
    if (id === "pickPow") return tr("tPow", { e: exprS(r) });
    if (id === "pickLeft") return tr("tLeft", { e: exprS(r) });
    return tr("tTest", { e: exprS(TESTR), p: powS(pb(TESTR), TESTR.a * TESTR.b) });
  },
  say: function (r, id) { return id === "pickN" ? tr("sN") : id === "pair" ? tr("sPair") : id === "type" ? tr("sVal") : tr("sPick"); },
  ready: function (r, id, w) { return id === "pair" ? w.pairs >= np(r) : id === "type" ? w.val.length > 0 : true; },
  judge: function (r, id, w) {
    if (id === "pair") return w.pairs >= np(r) ? null : { k: "pairs" };
    return +w.val === valOf(r) ? null : { k: "val" };
  },
  reveal: function (r, id, w) {
    if (id === "pair") { w.slots = doneSlots(r); w.pairs = np(r); w.drag = null; }
    if (id === "type") w.val = String(valOf(r));
  },
  pick: function (r, id) {
    var ri = RR.indexOf(r), n = np(r), pos = (ri * 2) % 3, d1, d2, o, p;
    if (id === "pickN") {
      d1 = r.a + r.b; d2 = r.a !== r.b ? Math.max(r.a, r.b) : (n > 1 ? n - 1 : n + 1);
      while (d1 === n || d1 === d2) d1++; while (d2 === n || d2 === d1) d2++;
      o = mix(tr("oPairs", { n: n }), [tr("oPairs", { n: d1 }), tr("oPairs", { n: d2 })], pos); return { opts: o, ans: tr("oPairs", { n: n }) };
    }
    if (id === "pickPow") {
      p = powS(pb(r), n) + " = " + valOf(r);
      o = mix(p, [powS(pb(r), 1) + " = " + pb(r), powS(r.m - r.n, n) + " = " + ipow(r.m - r.n, n)], pos); return { opts: o, ans: p };
    }
    if (id === "pickLeft") {
      p = tr("oLeft", { x: leftBase(r) });
      o = mix(p, [tr("oLeft", { x: otherBase(r) }), tr("oNone")], pos); return { opts: o, ans: p };
    }
    var t = TESTR, q = np(t); p = tr("oNo", { p: powS(pb(t), q) + " = " + ipow(pb(t), q) });
    o = mix(p, [tr("oYes", { p: powS(pb(t), t.a * t.b) + " = " + ipow(pb(t), t.a * t.b) }), tr("oNo", { p: powS(pb(t), q + 1) + " = " + ipow(pb(t), q + 1) })], pos); return { opts: o, ans: p };
  },
  truth: function (r) { return hasLeft(r) ? powS(pb(r), np(r)) + " × " + leftBase(r) : powS(pb(r), np(r)) + " = " + valOf(r); },
  msg: function (r, id, kind, j) {
    var n = np(r), pw = powS(pb(r), n);
    if (id === "pickN") return kind === "right" ? tr("rN", { n: n }) : kind === "ans" ? tr("ansN", { n: n }) : tr("missN");
    if (id === "pair") return kind === "right" ? (hasLeft(r) ? tr("rPairL", { n: n, x: pb(r), y: leftBase(r) }) : tr("rPair", { n: n, x: pb(r), pw: pw })) : kind === "ans" ? tr("ansPair") : tr("missPair");
    if (id === "type") return kind === "right" ? tr("rVal", { c: cS(r), v: valOf(r), pw: pw }) : kind === "ans" ? tr("ansVal", { v: valOf(r) }) : tr("missVal", { rep: repS(r) });
    if (id === "pickPow") return kind === "right" ? tr("rVal", { c: cS(r), v: valOf(r), pw: pw }) : kind === "ans" ? tr("ansPow", { n: n }) : tr("missPow");
    if (id === "pickLeft") return kind === "right" ? tr("rLeft", { y: leftBase(r) }) : kind === "ans" ? tr("ansLeft", { y: leftBase(r) }) : tr("missLeft");
    var t = TESTR, q = np(t), pa = powS(pb(t), q), pc = powS(pb(t), t.a * t.b);
    return kind === "right" ? tr("rTest", { a: pa, va: ipow(pb(t), q), b: pc, vb: ipow(pb(t), t.a * t.b) }) : kind === "ans" ? tr("ansTest", { n: q, x: pb(t), a: pa, b: pc }) : tr("missTest");
  },
  hints: function (r, id) {
    if (id === "pickN") return [tr("hN1"), tr("hN2"), tr("hN3")];
    if (id === "pair") return [tr("hP1"), tr("hP2"), tr("hP3")];
    if (id === "type") return [tr("hV1"), tr(r.op === "x" ? "hV2x" : "hV2d"), tr("hV3", { rep: repS(r) })];
    if (id === "pickPow") return [tr("hV1"), tr("hV2d"), tr("hPw3")];
    if (id === "pickLeft") return [tr("hL1"), tr("hL2"), tr("hL3")];
    return [tr("hT1"), tr("hT2"), tr("hT3")];
  },
  working: function (r) {
    var n = np(r), l1 = exprS(r) + " = (" + r.m + sym(r).trim() + r.n + ")" + sup(n) + (hasLeft(r) ? " × " + leftBase(r) : "");
    return hasLeft(r) ? [l1, tr("wLeft", { n: n, x: pb(r), y: leftBase(r) })] : [l1, cS(r) + " = " + valOf(r), tr("wSame")];
  },
  snap: function (r, w, id) {
    return { rowA: { base: r.m, count: r.a }, rowB: { base: r.n, count: r.b }, pairsMade: w.pairs, pairsPossible: np(r), typedValue: w.val, leftOver: hasLeft(r) ? leftBase(r) : null };
  },
  solve: function (r, id, w) { this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id === "pair") { w.slots = freshSlots(r); w.pairs = 0; w.slots[0].t = 0; }
    if (id === "type") w.val = String(valOf(r) + 1);
  },
  introArt: function (g, x, y, w, h) { var i; for (i = 0; i < 3; i++) { blk(g, x + 60 + i * 150, y + 60, 130, 76, COLT, EDGT, 2); blk(g, x + 60 + i * 150, y + h - 140, 130, 76, COLB, EDGB, 5); mergedBlk(g, x + 60 + i * 150, y + 150, 130, 80, null, 10); } },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w;
    if (stepId() !== "pair") return;
    if (kind === "down") { if (name) { w.drag = { k: name.charAt(0), i: +name.slice(1), x: x, y: y }; } }
    else if (kind === "move") { if (w.drag) { w.drag.x = x; w.drag.y = y; } }
    else if (w.drag) {
      var d = w.drag; w.drag = null;
      if (kind === "cancel") return;
      if (!moved) { sendTo(d.k, d.i); return; }
      var s = slotAt(x, y); if (s < 0) { say(tr("mDrop"), "info"); return; }
      place(d.k, d.i, s);
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId();
    if (id === "type") drawType(g, bw, bh, r, w);
    else if (id === "pair") drawBench(g, bw, bh, r, w, "live", { pair: true });
    else if (id === "pickN") drawBench(g, bw, bh, r, w, "rows");
    else if (id === "pickTest") drawBench(g, bw, bh, TESTR, null, "done", { claim: true });
    else drawBench(g, bw, bh, r, w, "done");
  },
  geo: function () {
    var L = LY, r = roundOf(), w = S.w, o = { n: np(r), t: [], b: [], slots: [], keys: null };
    if (!L || !L.colX) return o;
    var j; for (j = 0; j < r.a; j++) o.t.push([L.colX(j) + L.cw / 2, L.yT + L.rowH / 2]);
    for (j = 0; j < r.b; j++) o.b.push([L.colX(j) + L.cw / 2, L.yB + L.rowH / 2]);
    for (j = 0; j < np(r); j++) o.slots.push([L.colX(j) + L.cw / 2, L.slotY + L.slotH / 2, L.slotY + L.rowH / 2, L.slotY + L.rowH + 8 + L.rowH / 2]);
    o.pairs = w.pairs; o.val = w.val; return o;
  },
  pillKeys: { sN: 0, sPair: 0, sVal: 0, sPick: 0, mOther: 0, mPair: { t: "12 ÷ 4 = 3" }, mSame: 0, mNoPartner: { x: 12, n: 3 }, mDrop: 0, mOne: 0, rN: { n: 5 }, missN: 0, ansN: { n: 5 },
    rPair: { n: 5, x: 12, pw: "12⁵" }, rPairL: { n: 4, x: 6, y: 3 }, missPair: 0, ansPair: 0, rVal: { c: "1728 ÷ 64", v: 20736, pw: "12⁴" }, missVal: { rep: "12 × 12 × 12 × 12 × 12" }, ansVal: { v: 20736 }, missPow: 0, ansPow: { n: 5 },
    rLeft: { y: 12 }, missLeft: 0, ansLeft: { y: 12 }, rTest: { a: "6²", va: 36, b: "6⁴", vb: 1296 }, missTest: 0, ansTest: { n: 2, x: 6, a: "6²", b: "6⁴" },
    hN1: 0, hN2: 0, hN3: 0, hP1: 0, hP2: 0, hP3: 0, hV1: 0, hV2x: 0, hV2d: 0, hV3: { rep: "12 × 12 × 12 × 12 × 12" }, hPw3: 0, hL1: 0, hL2: 0, hL3: 0, hT1: 0, hT2: 0, hT3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "pairing_bench" });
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
