// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch6_viral_newtools/class6_ch6_nine_squares.html ("Nine Squares", M2.S20.T20.C138.2D1; the HTML's own id was class6_ch6_nine_squares).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S20.T20.C138.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Nine Squares board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Nine Squares"></svg>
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
/* Nine Squares · M2.S20.T20.C138.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 6 Perimeter and Area.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M2.S20.T20.C138.2D1", DONE_ID = TOOL_ID + ".DONE";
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
function addDefs(d, all) {   /* the board svg gets its own copy: a url(#id) that points into ANOTHER svg breaks when a screenshot tool serialises each svg alone (educator shots showed unfilled board buttons) */
  function lg(id, a, b) { var g = el("linearGradient", { id: id, x1: 0, y1: 0, x2: 0, y2: 1 }, d); el("stop", { offset: 0, "stop-color": a }, g); el("stop", { offset: 1, "stop-color": b }, g); }
  lg("gAccent", C.accentLight, C.accent); lg("gSurface", "#fff", "#F8FAFD"); lg("gPale", "#fff", C.accentPale); if (all) lg("gStar", "#FFE27A", C.star);
  function sh(id, dy, bl, op) { var f = el("filter", { id: id, x: "-20%", y: "-20%", width: "140%", height: "150%" }, d); el("feDropShadow", { dx: 0, dy: dy, stdDeviation: bl / 2, "flood-color": "#1D2330", "flood-opacity": op }, f); }
  sh("fCard", 4, 7, 0.14); sh("fPanel", 6, 10, 0.12);
}
addDefs(defs, true);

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
  PATS = { sd: el("defs", null, scene) }; addDefs(PATS.sd, false);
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
var SAVE_KEY = "ch6:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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


/* ---------------------------------------------------------------- constructions kit (shared by all eight ch 3 tools)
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
// TITLE: Nine Squares
// KEY: nine_squares
// PICS:

/* NCERT Ganita Prakash Grade 6 ch 6 (Perimeter and Area), "Same Area, Different Boundary". Slot M2.S20.T20.C138.2D1.
   Learning object: the same nine squares (area 9 sq cm) can have many perimeters. The child TAPS a cell of the grid (or drags a square from the pile) to place a square; a side shared by two
   squares turns grey and leaves the edge, and the perimeter (the blue walk round the figure) is counted live from the squares on the grid.
   Rounds: guess + smallest/largest (12, 20) | a figure with perimeter 18 + why a shared side matters | a second different 18 |
   perimeter 12 cannot be made twice (Impossible + the reason) | one more square on a figure of perimeter 24: it can rise, fall or stay.
   Every number shown (area, perimeter, the strip, 12 / 20 / 18 / 26 / 24 / 22) is counted from the squares on the grid, never typed. */
Object.assign(STR, {
  title: ["Nine Squares", "नौ वर्ग", "નવ ચોરસ"],
  blurb: ["Nine squares. Same area, many edges.", "नौ वर्ग। क्षेत्रफल वही, परिमाप अलग।", "નવ ચોરસ. ક્ષેત્રફળ એ જ, પરિમિતિ અલગ."],
  finishTitle: ["Same area, different edges", "क्षेत्रफल वही, परिमाप अलग", "ક્ષેત્રફળ એ જ, પરિમિતિ અલગ"],
  pArea: ["Area {a} sq cm", "क्षेत्रफल {a} वर्ग सेमी", "ક્ષેત્રફળ {a} ચો સેમી"],
  pPerim: ["Perimeter {p} cm", "परिमाप {p} सेमी", "પરિમિતિ {p} સેમી"],
  pFound: ["Found", "मिले", "મળ્યાં"],
  pLeft: ["left", "बचे", "બાકી"],
  pTarget: ["Target {t} cm", "लक्ष्य {t} सेमी", "લક્ષ્ય {t} સેમી"],
  pSmall: ["Smallest {p}", "सबसे छोटा {p}", "સૌથી નાનું {p}"],
  pLarge: ["Largest {p}", "सबसे बड़ा {p}", "સૌથી મોટું {p}"],
  pFigs: ["{n} of {m} figures", "{m} में से {n} आकृति", "{m} માંથી {n} આકૃતિ"],
  bImp: ["Impossible", "असंभव", "અશક્ય"],
  pUp: ["Rises", "बढ़े", "વધે"], pDown: ["Falls", "घटे", "ઘટે"], pSame: ["Same", "वही", "સરખું"],
  tGuess: ["Guess first: which has the longer edge, a tight block or a spread-out line?", "पहले अनुमान लगाओ: किसका किनारा लंबा होगा, कसे ब्लॉक का या फैली कतार का?", "પહેલાં અનુમાન કરો: કોની ધાર લાંબી હશે, ગીચ બ્લોકની કે ફેલાયેલી હારની?"],
  tExt: ["Use all 9 squares. Find the smallest and the largest perimeter.", "सभी 9 वर्ग लगाओ। सबसे छोटा और सबसे बड़ा परिमाप खोजो।", "બધા 9 ચોરસ વાપરો. સૌથી નાની અને સૌથી મોટી પરિમિતિ શોધો."],
  t18: ["Make a figure with a perimeter of exactly {t}.", "ठीक {t} परिमाप वाली आकृति बनाओ।", "બરાબર {t} પરિમિતિવાળી આકૃતિ બનાવો."],
  t18b: ["Now find a second, different figure with perimeter {t}.", "अब परिमाप {t} वाली दूसरी, अलग आकृति खोजो।", "હવે પરિમિતિ {t} વાળી બીજી, અલગ આકૃતિ શોધો."],
  tShare: ["Two squares join along one side. By how much does the perimeter drop?", "दो वर्ग एक भुजा पर जुड़ते हैं। परिमाप कितना घटता है?", "બે ચોરસ એક બાજુએ જોડાય છે. પરિમિતિ કેટલી ઘટે?"],
  tImp: ["Find a second, different figure with perimeter {t}. If it cannot be done, tap Impossible.", "परिमाप {t} वाली दूसरी, अलग आकृति खोजो। न बने तो असंभव दबाओ।", "પરિમિતિ {t} વાળી બીજી, અલગ આકૃતિ શોધો. ન બને તો અશક્ય દબાવો."],
  tWhy: ["Why is there only one figure with a perimeter of {t}?", "परिमाप {t} वाली केवल एक ही आकृति क्यों है?", "પરિમિતિ {t} વાળી ફક્ત એક જ આકૃતિ કેમ છે?"],
  tAdd: ["This figure has perimeter {p}. Add one square so the perimeter rises, falls, and stays the same.", "इस आकृति का परिमाप {p} है। एक वर्ग जोड़ो ताकि परिमाप बढ़े, घटे और वही रहे।", "આ આકૃતિની પરિમિતિ {p} છે. એક ચોરસ ઉમેરો જેથી પરિમિતિ વધે, ઘટે અને સરખી રહે."],
  tSlot: ["A new square touches {n} sides of the figure. What happens to the perimeter?", "नया वर्ग आकृति की {n} भुजाओं से सटता है। परिमाप का क्या होगा?", "નવો ચોરસ આકૃતિની {n} બાજુએ અડે છે. પરિમિતિનું શું થશે?"],
  oBlock: ["Tight block", "कसा ब्लॉक", "ગીચ બ્લોક"], oLine: ["Spread-out line", "फैली कतार", "ફેલાયેલી હાર"], oSameE: ["Same edge", "बराबर किनारा", "સરખી ધાર"],
  oThree: ["Only a 3×3 block", "केवल 3×3 ब्लॉक", "ફક્ત 3×3 બ્લોક"], oEdge: ["Edge never changes", "किनारा नहीं बदलता", "ધાર બદલાતી નથી"], oArea12: ["Area would be 12", "क्षेत्रफल 12 होगा", "ક્ષેત્રફળ 12 થાય"],
  oRise: ["Rises by {d} cm", "{d} सेमी बढ़ेगा", "{d} સેમી વધશે"], oFall: ["Falls by {d} cm", "{d} सेमी घटेगा", "{d} સેમી ઘટશે"], oStay: ["Stays the same", "वही रहेगा", "સરખું રહેશે"],
  sGuess: ["Pick one. Then test it with squares.", "एक चुनो। फिर वर्गों से जाँचो।", "એક પસંદ કરો. પછી ચોરસથી ચકાસો."],
  sBuild: ["Tap a cell to place a square.", "खाने को दबाओ, वर्ग रखो।", "ખાનાને દબાવો, ચોરસ મૂકો."],
  sImp: ["Try it. Stuck? Tap Impossible.", "आज़माओ। न बने तो असंभव दबाओ।", "અજમાવો. ન બને તો અશક્ય દબાવો."],
  sAdd: ["Tap a cell next to the figure.", "आकृति के पास वाले खाने को दबाओ।", "આકૃતિ પાસેના ખાનાને દબાવો."],
  sPick: ["Think about your figures. Pick an answer.", "अपनी आकृतियाँ सोचो। उत्तर चुनो।", "તમારી આકૃતિઓ વિચારો. જવાબ પસંદ કરો."],
  mTaken: ["That spot is taken.", "वह जगह भरी है।", "એ જગ્યા ભરેલી છે."],
  mCorner: ["Squares must share a whole side.", "वर्गों की पूरी भुजा मिलनी चाहिए।", "ચોરસની આખી બાજુ મળવી જોઈએ."],
  mPiece: ["Keep it all in one piece.", "पूरी आकृति एक साथ रखो।", "આખી આકૃતિ એક સાથે રાખો."],
  mShare: ["Shared side hidden. Perimeter {p} cm.", "साझा भुजा छिपी। परिमाप {p} सेमी।", "સહિયારી બાજુ છુપાઈ. પરિમિતિ {p} સેમી."],
  mPlaced: ["Perimeter {p} cm.", "परिमाप {p} सेमी।", "પરિમિતિ {p} સેમી."],
  mAll: ["All nine used. Perimeter {p} cm.", "नौ वर्ग लगे। परिमाप {p} सेमी।", "નવેય ચોરસ વપરાયા. પરિમિતિ {p} સેમી."],
  mNew: ["New one for the strip: {p} cm!", "पट्टी के लिए नया: {p} सेमी!", "પટ્ટી માટે નવું: {p} સેમી!"],
  mBack: ["Square taken back.", "वर्ग वापस लिया।", "ચોરસ પાછો લીધો."],
  mAllUsed: ["All squares used. Tap one to take it back.", "सभी वर्ग लग गए। एक को दबाकर वापस लो।", "બધા ચોરસ વપરાયા. એકને દબાવી પાછો લો."],
  mImpNo: ["This one can be done. Keep trying.", "यह हो सकता है। कोशिश करो।", "આ થઈ શકે. પ્રયત્ન કરો."],
  mImpYes: ["Impossible? Press Check to confirm.", "असंभव? पक्का करने को जाँचें दबाओ।", "અશક્ય? ખાતરી માટે તપાસો દબાવો."],
  mUp: ["Rises to {p} cm. Shared sides: {n}.", "बढ़कर {p} सेमी। साझा भुजाएँ: {n}।", "વધીને {p} સેમી. સહિયારી બાજુ: {n}."],
  mDown: ["Falls to {p} cm. Shared sides: {n}.", "घटकर {p} सेमी। साझा भुजाएँ: {n}।", "ઘટીને {p} સેમી. સહિયારી બાજુ: {n}."],
  mSame: ["Stays {p} cm. Shared sides: {n}.", "वही {p} सेमी। साझा भुजाएँ: {n}।", "સરખી {p} સેમી. સહિયારી બાજુ: {n}."],
  rGuess: ["Yes, the line. Now test it.", "हाँ, कतार। अब जाँचो।", "હા, હાર. હવે ચકાસો."],
  missGuess: ["Not quite. Build both and see.", "ठीक नहीं। दोनों बनाकर देखो।", "બરાબર નથી. બંને બનાવી જુઓ."],
  ansGuess: ["The line has the longer edge.", "कतार का किनारा लंबा है।", "હારની ધાર લાંબી છે."],
  rExt: ["Smallest {a}, largest {b} cm!", "सबसे छोटा {a}, सबसे बड़ा {b} सेमी!", "સૌથી નાનું {a}, સૌથી મોટું {b} સેમી!"],
  missExt: ["So far smallest {a}, largest {b}.", "अब तक छोटा {a}, बड़ा {b}।", "હજી સુધી નાનું {a}, મોટું {b}."],
  ansExt: ["The block gives {a}; a line gives {b}.", "ब्लॉक से {a}, कतार से {b}।", "બ્લોકથી {a}, હારથી {b}."],
  r18: ["Yes! Perimeter {t} cm.", "हाँ! परिमाप {t} सेमी।", "હા! પરિમિતિ {t} સેમી."],
  r18b: ["A different figure with {t} cm!", "{t} सेमी वाली अलग आकृति!", "{t} સેમી વાળી અલગ આકૃતિ!"],
  a18: ["Here is a figure with perimeter {t}.", "यह परिमाप {t} वाली आकृति है।", "આ પરિમિતિ {t} વાળી આકૃતિ છે."],
  mP: ["This one has {p} cm. Need {t}.", "इसका परिमाप {p} सेमी है। {t} चाहिए।", "આની પરિમિતિ {p} સેમી છે. {t} જોઈએ."],
  mCount: ["Found {n} of {m} with perimeter {t}.", "परिमाप {t} की {m} में से {n} मिली।", "પરિમિતિ {t} ની {m} માંથી {n} મળી."],
  rShare: ["Yes! Each square hides one side.", "हाँ! हर वर्ग एक भुजा छिपाता है।", "હા! દરેક ચોરસ એક બાજુ છુપાવે છે."],
  missShare: ["Count the sides left on the edge.", "किनारे पर बची भुजाएँ गिनो।", "ધાર પર બચેલી બાજુ ગણો."],
  ansShare: ["It drops by {d} cm.", "यह {d} सेमी घटता है।", "તે {d} સેમી ઘટે છે."],
  rImp: ["Yes, it cannot be done. Why?", "हाँ, यह नहीं हो सकता। क्यों?", "હા, આ ન થઈ શકે. કેમ?"],
  ansImp: ["It cannot be done.", "यह नहीं हो सकता।", "આ ન થઈ શકે."],
  rWhy: ["Yes! Nothing packs tighter than 3×3.", "हाँ! 3×3 से कसा कुछ नहीं।", "હા! 3×3 થી ગીચ કંઈ નથી."],
  missWhy: ["Think about the tightest packing.", "सबसे कसी जमावट सोचो।", "સૌથી ગીચ ગોઠવણી વિચારો."],
  ansWhy: ["Only the 3×3 block packs that tight.", "इतना कसा सिर्फ़ 3×3 ब्लॉक है।", "આટલો ગીચ ફક્ત 3×3 બ્લોક છે."],
  rAdd: ["It rose, fell and stayed: all three!", "बढ़ा, घटा, वही रहा: तीनों!", "વધ્યું, ઘટ્યું, સરખું: ત્રણેય!"],
  mAdd: ["Still to find: {l}.", "अभी खोजना बाकी: {l}।", "હજી શોધવાનું બાકી: {l}."],
  aAdd: ["Flat side rises, a slot falls.", "सपाट किनारे से बढ़ता, खाँचे से घटता है।", "સપાટ બાજુથી વધે, ખાંચથી ઘટે."],
  wUp: ["rise", "बढ़ना", "વધવું"], wDown: ["fall", "घटना", "ઘટવું"], wSame: ["stay the same", "वही रहना", "સરખું રહેવું"],
  rSlot: ["Yes! It adds {a} and hides {h} sides.", "हाँ! {a} जुड़ती हैं, {h} छिपती हैं।", "હા! {a} ઉમેરાય, {h} છુપાય."],
  missSlot: ["Take the hidden sides from the 4.", "छिपी भुजाएँ 4 में से घटाओ।", "છુપાયેલી બાજુ 4 માંથી ઘટાડો."],
  ansSlot: ["{a} added, {h} hidden: down by {d}.", "{a} जुड़ीं, {h} छिपीं: {d} घटा।", "{a} ઉમેરાઈ, {h} છુપાઈ: {d} ઘટ્યું."],
  hG1: ["Picture both shapes made of nine squares.", "दोनों आकृतियाँ नौ वर्गों से सोचो।", "બંને આકૃતિ નવ ચોરસથી વિચારો."],
  hG2: ["Squares that touch hide their shared side.", "जो वर्ग सटते हैं, साझा भुजा छिपती है।", "જે ચોરસ અડે તેની સહિયારી બાજુ છુપાય."],
  hG3: ["Which shape has more sides touching?", "किस आकृति में ज़्यादा भुजाएँ सटती हैं?", "કઈ આકૃતિમાં વધુ બાજુ અડે છે?"],
  hE1: ["Try a tight block first. Read the edge.", "पहले कसा ब्लॉक बनाओ। परिमाप पढ़ो।", "પહેલાં ગીચ બ્લોક બનાવો. પરિમિતિ વાંચો."],
  hE2: ["Now spread the squares out. Watch it grow.", "अब वर्ग फैलाओ। परिमाप बढ़ता देखो।", "હવે ચોરસ ફેલાવો. પરિમિતિ વધતી જુઓ."],
  hE3: ["Try a 3 by 3 block and a row of 9.", "3 × 3 का ब्लॉक और 9 की कतार आज़माओ।", "3 × 3 નો બ્લોક અને 9 ની હાર અજમાવો."],
  hF1: ["Count the sides left on the edge.", "किनारे पर बची भुजाएँ गिनो।", "ધાર પર બચેલી બાજુ ગણો."],
  hF2: ["More shared sides, shorter perimeter.", "ज़्यादा साझा भुजाएँ, छोटा परिमाप।", "વધુ સહિયારી બાજુ, ઓછી પરિમિતિ."],
  hF3: ["Try a row of 7 with 2 squares on top.", "7 की कतार पर 2 वर्ग ऊपर रखो।", "7 ની હાર પર 2 ચોરસ ઉપર મૂકો."],
  hF3b: ["Move one square to hide as many sides.", "जहाँ उतनी ही भुजाएँ छिपें, वहाँ एक वर्ग रखो।", "એટલી જ બાજુ છુપાય ત્યાં એક ચોરસ મૂકો."],
  hS1: ["Look at two squares joined by a side.", "एक भुजा पर जुड़े दो वर्ग देखो।", "એક બાજુએ જોડાયેલા બે ચોરસ જુઓ."],
  hS2: ["Two apart squares have {a} sides in all.", "दो अलग वर्गों की कुल {a} भुजाएँ।", "બે અલગ ચોરસની કુલ {a} બાજુ."],
  hS3: ["Joined, {b} sides are left on the edge.", "जुड़ने पर किनारे पर {b} भुजाएँ बचती हैं।", "જોડાતાં ધાર પર {b} બાજુ બચે."],
  hI1: ["Which figure had perimeter 12?", "परिमाप 12 वाली आकृति कौन-सी थी?", "પરિમિતિ 12 વાળી આકૃતિ કઈ હતી?"],
  hI2: ["Move one square. Does it stay 12?", "एक वर्ग हटाओ। क्या 12 रहता है?", "એક ચોરસ ખસેડો. શું 12 રહે છે?"],
  hI3: ["Every move makes the edge longer.", "हर बदलाव से किनारा लंबा होता है।", "દરેક ફેરફારથી ધાર લાંબી થાય છે."],
  hY1: ["How tightly can nine squares pack?", "नौ वर्ग कितने कसे जम सकते हैं?", "નવ ચોરસ કેટલા ગીચ ગોઠવાય?"],
  hY2: ["Count the shared sides in the block.", "ब्लॉक की साझा भुजाएँ गिनो।", "બ્લોકની સહિયારી બાજુ ગણો."],
  hY3: ["The block shares {s}. None shares more.", "ब्लॉक की {s} साझा हैं। इससे ज़्यादा नहीं।", "બ્લોકની {s} સહિયારી છે. વધુ નહીં."],
  hX1: ["Count the sides the new square touches.", "नया वर्ग कितनी भुजाओं से सटता है, गिनो।", "નવો ચોરસ કેટલી બાજુએ અડે તે ગણો."],
  hX2: ["Each shared side is hidden from the edge.", "हर साझा भुजा किनारे से छिपती है।", "દરેક સહિયારી બાજુ ધારમાંથી છુપાય છે."],
  hX3: ["Take the hidden sides from its 4 sides.", "छिपी भुजाएँ उसकी 4 भुजाओं से घटाओ।", "છુપાયેલી બાજુ તેની 4 બાજુથી ઘટાડો."],
  wkE1: ["A 3×3 block has perimeter {a} cm. A row of 9 has {b} cm.", "3×3 ब्लॉक का परिमाप {a} सेमी। 9 की कतार का {b} सेमी।", "3×3 બ્લોકની પરિમિતિ {a} સેમી. 9 ની હારની {b} સેમી."],
  wkE2: ["Squares that touch hide shared sides, so the edge is shorter.", "जो वर्ग सटते हैं उनकी साझा भुजाएँ छिप जाती हैं, इसलिए किनारा छोटा होता है।", "જે ચોરસ અડે તેમની સહિયારી બાજુ છુપાય છે, એટલે ધાર ટૂંકી થાય છે."],
  wkF1: ["{n} squares have {a} sides in all. Each shared side hides 2.", "{n} वर्गों की कुल {a} भुजाएँ हैं। हर साझा भुजा 2 छिपाती है।", "{n} ચોરસની કુલ {a} બાજુ છે. દરેક સહિયારી બાજુ 2 છુપાવે છે."],
  wkF2: ["Perimeter {t} needs {s} shared sides: {a} − 2 × {s} = {t}.", "परिमाप {t} के लिए {s} साझा भुजाएँ: {a} − 2 × {s} = {t}।", "પરિમિતિ {t} માટે {s} સહિયારી બાજુ: {a} − 2 × {s} = {t}."],
  wkI1: ["A 3×3 block hides {s} shared sides, as many as nine squares can.", "3×3 ब्लॉक {s} साझा भुजाएँ छिपाता है, नौ वर्ग इससे ज़्यादा नहीं छिपा सकते।", "3×3 બ્લોક {s} સહિયારી બાજુ છુપાવે છે, નવ ચોરસ તેથી વધુ ન છુપાવી શકે."],
  wkI2: ["So no other figure comes down to perimeter {t}.", "इसलिए कोई और आकृति परिमाप {t} तक नहीं आती।", "તેથી બીજી કોઈ આકૃતિ પરિમિતિ {t} સુધી આવતી નથી."],
  wkA1: ["Flat side: 4 added, 2 hidden, so {u} cm.", "सपाट किनारा: 4 जुड़ीं, 2 छिपीं, इसलिए {u} सेमी।", "સપાટ બાજુ: 4 ઉમેરાઈ, 2 છુપાઈ, એટલે {u} સેમી."],
  wkA2: ["Notch of two sides: 4 added, 4 hidden, so {s} cm.", "दो भुजाओं का कोना: 4 जुड़ीं, 4 छिपीं, इसलिए {s} सेमी।", "બે બાજુનો ખૂણો: 4 ઉમેરાઈ, 4 છુપાઈ, એટલે {s} સેમી."],
  wkA3: ["Slot of three sides: 4 added, 6 hidden, so {d} cm.", "तीन भुजाओं का खाँचा: 4 जुड़ीं, 6 छिपीं, इसलिए {d} सेमी।", "ત્રણ બાજુનો ખાંચો: 4 ઉમેરાઈ, 6 છુપાઈ, એટલે {d} સેમી."]
});

/* ---- the squares: all the maths is here, on a list of grid cells [column, row] ---- */
var Q = { COLS: 9, ROWS: 4, DIRS: [[1, 0], [-1, 0], [0, 1], [0, -1]], SQC: "#F5A623", BASEC: "#F9D58A", G: { k: 60, tx: 44, ty: 104, gx: 400, gy: 110, px: 114, py: 300 } };
Q.key = function (c, r) { return c + "," + r; };
Q.set = function (cells) { var s = {}; cells.forEach(function (q) { s[Q.key(q[0], q[1])] = 1; }); return s; };
Q.perim = function (cells) {   /* the sides of the squares that have no square beside them: the walk round the figure */
  var s = Q.set(cells), n = 0;
  cells.forEach(function (q) { Q.DIRS.forEach(function (d) { if (!s[Q.key(q[0] + d[0], q[1] + d[1])]) n++; }); });
  return n;
};
Q.shared = function (cells) { return (4 * cells.length - Q.perim(cells)) / 2; };   /* every shared side hides one side of each of its two squares */
Q.connected = function (cells) {
  if (cells.length < 2) return true;
  var s = Q.set(cells), seen = {}, stack = [cells[0]], n = 0;
  seen[Q.key(cells[0][0], cells[0][1])] = 1;
  while (stack.length) {
    var q = stack.pop(); n++;
    Q.DIRS.forEach(function (d) { var c = q[0] + d[0], r = q[1] + d[1], k = Q.key(c, r); if (s[k] && !seen[k]) { seen[k] = 1; stack.push([c, r]); } });
  }
  return n === cells.length;
};
Q.canon = function (cells) {   /* one name for a figure however it is turned, flipped or slid: so "different figure" means a different shape */
  var best = null, t;
  for (t = 0; t < 8; t++) {
    var m = cells.map(function (q) { var x = q[0], y = q[1], i, z; for (i = 0; i < t % 4; i++) { z = x; x = -y; y = z; } if (t >= 4) x = -x; return [x, y]; });
    var mx = Math.min.apply(null, m.map(function (q) { return q[0]; })), my = Math.min.apply(null, m.map(function (q) { return q[1]; }));
    var s = m.map(function (q) { return [q[0] - mx, q[1] - my]; }).sort(function (a, b) { return a[1] - b[1] || a[0] - b[0]; }).map(function (q) { return q[0] + "," + q[1]; }).join(";");
    if (best === null || s < best) best = s;
  }
  return best;
};
Q.rect = function (c0, r0, w, h) { var a = [], c, r; for (r = r0; r < r0 + h; r++) for (c = c0; c < c0 + w; c++) a.push([c, r]); return a; };
Q.BLOCK = Q.rect(3, 1, 3, 3);
Q.LINE = Q.rect(0, 2, 9, 1);
Q.F18A = Q.rect(1, 2, 7, 1).concat([[1, 1], [2, 1]]);               /* a row of 7 with 2 squares on its two left-hand squares */
Q.F18B = Q.rect(1, 2, 6, 1).concat([[1, 1], [2, 1], [1, 3]]);       /* a second, different figure with the same perimeter */
Q.BASE = Q.rect(0, 2, 8, 1).concat([[0, 1], [2, 1], [5, 1]]);       /* 11 squares, 10 shared sides: perimeter 4 x 11 - 2 x 10 = 24 */
Q.minP = function (n) { return 2 * Math.ceil(2 * Math.sqrt(n)); };   /* the tightest packing of n squares */
Q.maxP = function (n) { return 2 * n + 2; };                          /* a chain: every square shares only one side or two */
Q.nbrs = function (cells, c, r) { var s = Q.set(cells), n = 0; Q.DIRS.forEach(function (d) { if (s[Q.key(c + d[0], r + d[1])]) n++; }); return n; };
Q.spots = function (cells) {   /* where one more square could go: the first empty cell touching 1, 2 and 3 sides */
  var o = {}, c, r, n, s = Q.set(cells);
  for (r = 0; r < Q.ROWS; r++) for (c = 0; c < Q.COLS; c++) {
    if (s[Q.key(c, r)]) continue; n = Q.nbrs(cells, c, r);
    if (n >= 1 && n <= 3 && !o[n]) o[n] = [c, r, n];
  }
  return o;
};
Q.cells = function (w, skip) { var a = w.fix.slice(), i; for (i = 0; i < w.c.length; i++) if (i !== skip && w.c[i] >= 0) a.push([w.c[i], w.r[i]]); return a; };
Q.area = function (w) { return w.fix.length ? w.fix.length + w.c.filter(function (v) { return v >= 0; }).length : w.c.length; };
Q.addFound = function (w, p) { if (w.found.indexOf(p) < 0) { w.found.push(p); w.found.sort(function (a, b) { return a - b; }); return true; } return false; };
Q.record = function (w) {   /* a figure that uses all the squares is a perimeter FOUND: it goes on the strip and its shape is remembered */
  var cells = Q.cells(w, -1);
  if (w.fix.length || !cells.length || cells.length !== w.c.length) return false;
  var p = Q.perim(cells), isNew = Q.addFound(w, p); w.shapes[Q.canon(cells)] = p; return isNew;
};
Q.put = function (w, cells) { var i; w.hist = []; for (i = 0; i < w.c.length; i++) { w.c[i] = cells[i] ? cells[i][0] : -1; w.r[i] = cells[i] ? cells[i][1] : -1; if (cells[i]) w.hist.push(i); } Q.record(w); };
Q.nShapes = function (w, t) { return Object.keys(w.shapes).filter(function (k) { return w.shapes[k] === t; }).length; };
Q.refuse = function (text) { sfx.miss(); say(text, "miss"); };   /* a refused drop is exploring, not a wrong answer: it never costs a try */
Q.check = function (w, i, c, r) {   /* null if square i may stand on (c, r), else the key of the line that says why not */
  var others = Q.cells(w, i), j;
  for (j = 0; j < others.length; j++) if (others[j][0] === c && others[j][1] === r) return "mTaken";
  if (Q.connected(others.concat([[c, r]]))) return null;
  var edge = false, diag = false;
  others.forEach(function (q) { var dx = Math.abs(q[0] - c), dy = Math.abs(q[1] - r); if (dx + dy === 1) edge = true; if (dx === 1 && dy === 1) diag = true; });
  return !edge && diag ? "mCorner" : "mPiece";
};
Q.touch = function (w, i) { w.hist = (w.hist || []).filter(function (j) { return j !== i; }); w.hist.push(i); };   /* the last square placed is the last in the list */
Q.after = function (w, i) {   /* a square has just been placed: say what it did to the perimeter */
  sfx.pop(); Q.touch(w, i);
  var cells = Q.cells(w, -1), p = Q.perim(cells), sh = Q.shared(cells);
  if (w.fix.length) {
    var p0 = Q.perim(w.fix), n = (p0 + 4 - p) / 2, kind = p > p0 ? "up" : p < p0 ? "down" : "same";
    w.ex[kind] = true; Q.addFound(w, p);
    say(tr(kind === "up" ? "mUp" : kind === "down" ? "mDown" : "mSame", { p: p, n: n }), "good"); return;
  }
  var all = cells.length === w.c.length, isNew = all && Q.record(w);
  if (all) say(tr(isNew ? "mNew" : "mAll", { p: p }), isNew ? "good" : "info");
  else say(tr(sh > 0 ? "mShare" : "mPlaced", { p: p }), "info");
};
Q.place = function (w, i, c, r) {
  if (w.c[i] === c && w.r[i] === r) return;
  var bad = Q.check(w, i, c, r); if (bad) { Q.refuse(tr(bad)); return; }
  w.c[i] = c; w.r[i] = r; Q.after(w, i);
};
Q.toTray = function (w, i) {
  if (w.c[i] < 0) return;
  if (!Q.connected(Q.cells(w, i))) { Q.refuse(tr("mPiece")); return; }
  w.c[i] = -1; w.r[i] = -1; w.hist = (w.hist || []).filter(function (j) { return j !== i; }); sfx.tick(); say(tr("mBack"), "info");
};
Q.first = function (w) { var i; for (i = 0; i < w.c.length; i++) if (w.c[i] < 0) return i; return -1; };   /* the next square in the pile */
Q.tapCell = function (w, x, y) {   /* a tap on the bare grid: the next square goes on that cell (a lone square, as in the last round, moves there) */
  var G = Q.G, c = Math.floor((x - G.gx) / G.k), r = Math.floor((y - G.gy) / G.k), i = Q.first(w);
  if (c < 0 || c >= Q.COLS || r < 0 || r >= Q.ROWS) return;
  if (i < 0) { if (w.c.length === 1) i = 0; else { Q.refuse(tr("mAllUsed")); return; } }
  Q.place(w, i, c, r);
};
Q.undo = function (w) {   /* the last square placed goes back to the pile (the latest one that can leave without splitting the figure) */
  var k, j, h = w.hist || [];
  for (k = h.length - 1; k >= 0; k--) {
    j = h[k];
    if (w.c[j] >= 0 && Q.connected(Q.cells(w, j))) { w.c[j] = -1; w.r[j] = -1; h.splice(k, 1); w.hist = h; sfx.tick(); say(tr("mBack"), "info"); return; }
  }
  Q.refuse(tr("mPiece"));
};
Q.canUndo = function (w) { return (w.hist || []).some(function (j) { return w.c[j] >= 0; }); };
Q.autoPlace = function (w, i) {   /* a tap on a tray square: it goes to the first free cell that touches the figure (the middle of an empty grid) */
  var cells = Q.cells(w, i), c, r, best = null;
  if (!cells.length) { Q.place(w, i, 4, 2); return; }
  for (r = 0; r < Q.ROWS; r++) for (c = 0; c < Q.COLS; c++) {
    if (Q.check(w, i, c, r) === null && Q.nbrs(cells, c, r) > 0) { var sc = Math.abs(r - 2) * 20 + c; if (!best || sc < best[2]) best = [c, r, sc]; }
  }
  if (best) Q.place(w, i, best[0], best[1]);
};
Q.slotXY = function () { var G = Q.G; return [G.px - G.k / 2 - 8, G.py - G.k / 2 - 8]; };   /* the top square of the pile */
Q.cellXY = function (c, r) { return [Q.G.gx + c * Q.G.k, Q.G.gy + r * Q.G.k]; };
Q.posOf = function (w, i) { return w.c[i] >= 0 ? Q.cellXY(w.c[i], w.r[i]) : Q.slotXY(i); };
Q.drawCells = function (g, cells, ox, oy, k) {   /* amber squares; a shared side is a thin grey line, a side on the edge is part of the blue walk */
  var s = Q.set(cells), shared = [], edge = [];
  cells.forEach(function (q) { el("rect", { x: ox + q[0] * k, y: oy + q[1] * k, width: k, height: k, fill: q[2] === "base" ? Q.BASEC : Q.SQC, "pointer-events": "none" }, g); });
  cells.forEach(function (q) {
    var x = ox + q[0] * k, y = oy + q[1] * k;
    (s[Q.key(q[0] + 1, q[1])] ? shared : edge).push("M" + (x + k) + " " + y + "v" + k);
    (s[Q.key(q[0], q[1] + 1)] ? shared : edge).push("M" + x + " " + (y + k) + "h" + k);
    if (!s[Q.key(q[0] - 1, q[1])]) edge.push("M" + x + " " + y + "v" + k);
    if (!s[Q.key(q[0], q[1] - 1)]) edge.push("M" + x + " " + y + "h" + k);
  });
  el("path", { d: shared.join(""), stroke: "#AEB6C4", "stroke-width": 4, fill: "none", "stroke-linecap": "round", "pointer-events": "none" }, g);
  el("path", { d: edge.join(""), stroke: C.accent, "stroke-width": 8, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", "pointer-events": "none" }, g);
};

var RR = [
  { kind: "ext", steps: ["pickGuess", "build"], n: 9 },
  { kind: "fig", steps: ["build", "pickShare"], n: 9, t: 18, m: 1 },
  { kind: "fig", steps: ["build"], n: 9, t: 18, m: 2, pre: "f18" },
  { kind: "imp", steps: ["imp", "pickWhy"], n: 9, t: 12, pre: "block" },
  { kind: "add", steps: ["build", "pickSlot"], n: 1 }
];
function qSpotInfo() { var o = Q.spots(Q.BASE), p0 = Q.perim(Q.BASE); return { p0: p0, up: o[1], same: o[2], down: o[3] }; }
function qPerimAfter(p0, n) { return p0 + 4 - 2 * n; }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var w = { c: [], r: [], hist: [], fix: [], found: [], shapes: {}, imp: false, ex: { up: false, same: false, down: false }, drag: null }, i;
    for (i = 0; i < r.n; i++) { w.c.push(-1); w.r.push(-1); }
    if (r.kind === "add") { w.fix = Q.BASE.map(function (q) { return [q[0], q[1]]; }); w.found = [Q.perim(w.fix)]; }
    if (r.pre === "f18") Q.put(w, Q.F18A);
    if (r.pre === "block") Q.put(w, Q.BLOCK);
    return w;
  },
  task: function (r, id, w) {
    if (id === "pickGuess") return tr("tGuess");
    if (id === "pickShare") return tr("tShare");
    if (id === "pickWhy") return tr("tWhy", { t: r.t });
    if (id === "pickSlot") return tr("tSlot", { n: qSpotInfo().down[2] });
    if (id === "imp") return tr("tImp", { t: r.t });
    if (r.kind === "ext") return tr("tExt");
    if (r.kind === "fig") return tr(r.m > 1 ? "t18b" : "t18", { t: r.t });
    return tr("tAdd", { p: Q.perim(w.fix) });
  },
  say: function (r, id) { return id === "pickGuess" ? tr("sGuess") : isPick(id) ? tr("sPick") : id === "imp" ? tr("sImp") : r.kind === "add" ? tr("sAdd") : tr("sBuild"); },
  ready: function (r, id, w) {
    if (id === "imp") return !!w.imp;
    if (r.kind === "add") return w.ex.up || w.ex.same || w.ex.down;
    return w.c.every(function (v) { return v >= 0; });
  },
  judge: function (r, id, w) {
    if (id === "imp") return null;
    if (r.kind === "ext") {
      if (w.found.indexOf(Q.minP(9)) >= 0 && w.found.indexOf(Q.maxP(9)) >= 0) return null;
      return { a: w.found[0], b: w.found[w.found.length - 1] };
    }
    if (r.kind === "fig") {
      var cnt = Q.nShapes(w, r.t), cur = Q.perim(Q.cells(w, -1));
      if (cnt >= r.m) return null;
      return cur !== r.t ? { kind: "per", p: cur } : { kind: "count", n: cnt };
    }
    var miss = ["up", "down", "same"].filter(function (k) { return !w.ex[k]; });
    return miss.length ? { missing: miss } : null;
  },
  reveal: function (r, id, w) {
    if (id === "imp") { w.imp = true; return; }
    if (r.kind === "ext") { Q.put(w, Q.LINE); Q.put(w, Q.BLOCK); }
    else if (r.kind === "fig") Q.put(w, r.m > 1 ? Q.F18B : Q.F18A);
    else if (r.kind === "add") {
      var sp = qSpotInfo();
      [sp.up, sp.same, sp.down].forEach(function (s) { w.c[0] = s[0]; w.r[0] = s[1]; Q.after(w, 0); });
    }
  },
  pick: function (r, id) {
    if (id === "pickGuess") return { opts: [tr("oBlock"), tr("oLine"), tr("oSameE")], ans: tr("oLine") };
    if (id === "pickShare") {
      var d = 2 * Q.perim([[0, 0]]) - Q.perim([[0, 0], [1, 0]]);
      return { opts: [cmS(1), cmS(d), cmS(4)], ans: cmS(d) };
    }
    if (id === "pickWhy") return { opts: [tr("oEdge"), tr("oThree"), tr("oArea12")], ans: tr("oThree") };
    var sp = qSpotInfo(), dl = qPerimAfter(sp.p0, sp.down[2]) - sp.p0;
    return { opts: [tr("oRise", { d: Math.abs(dl) }), tr("oStay"), tr("oFall", { d: Math.abs(dl) })], ans: tr(dl < 0 ? "oFall" : dl > 0 ? "oRise" : "oStay", { d: Math.abs(dl) }) };
  },
  truth: function (r) {
    if (r.kind === "ext") return Q.minP(9) + " and " + Q.maxP(9);
    if (r.kind === "fig") return String(r.t);
    if (r.kind === "imp") return "3 by 3 block";
    var sp = qSpotInfo(); return [qPerimAfter(sp.p0, 1), sp.p0, qPerimAfter(sp.p0, 3)].join(", ");
  },
  msg: function (r, id, kind, j) {
    var K = kind === "right" ? 0 : kind === "ans" ? 2 : 1, sp, d;
    if (id === "pickGuess") return tr(["rGuess", "missGuess", "ansGuess"][K]);
    if (id === "pickShare") return tr(["rShare", "missShare", "ansShare"][K], { d: 2 * Q.perim([[0, 0]]) - Q.perim([[0, 0], [1, 0]]) });
    if (id === "pickWhy") return tr(["rWhy", "missWhy", "ansWhy"][K]);
    if (id === "pickSlot") { sp = qSpotInfo(); d = qPerimAfter(sp.p0, sp.down[2]) - sp.p0; return tr(["rSlot", "missSlot", "ansSlot"][K], { a: 4, h: 2 * sp.down[2], d: Math.abs(d) }); }
    if (id === "imp") return tr(K === 0 ? "rImp" : "ansImp");
    if (r.kind === "ext") return K === 0 ? tr("rExt", { a: Q.minP(9), b: Q.maxP(9) }) : K === 2 ? tr("ansExt", { a: Q.minP(9), b: Q.maxP(9) }) : tr("missExt", { a: j.a, b: j.b });
    if (r.kind === "fig") return K === 0 ? tr(r.m > 1 ? "r18b" : "r18", { t: r.t }) : K === 2 ? tr("a18", { t: r.t }) : j.kind === "per" ? tr("mP", { p: j.p, t: r.t }) : tr("mCount", { n: j.n, m: r.m, t: r.t });
    return K === 0 ? tr("rAdd") : K === 2 ? tr("aAdd") : tr("mAdd", { l: j.missing.map(function (k) { return tr(k === "up" ? "wUp" : k === "down" ? "wDown" : "wSame"); }).join(", ") });
  },
  hints: function (r, id) {
    var sp = qSpotInfo();
    if (id === "pickGuess") return [tr("hG1"), tr("hG2"), tr("hG3")];
    if (id === "pickShare") return [tr("hS1"), tr("hS2", { a: 2 * Q.perim([[0, 0]]) }), tr("hS3", { b: Q.perim([[0, 0], [1, 0]]) })];
    if (id === "pickWhy") return [tr("hY1"), tr("hY2"), tr("hY3", { s: Q.shared(Q.BLOCK) })];
    if (id === "pickSlot" || r.kind === "add") return [tr("hX1"), tr("hX2"), tr("hX3")];
    if (id === "imp") return [tr("hI1"), tr("hI2"), tr("hI3")];
    if (r.kind === "ext") return [tr("hE1"), tr("hE2"), tr("hE3")];
    return [tr("hF1"), tr("hF2"), tr(r.m > 1 ? "hF3b" : "hF3")];
  },
  working: function (r) {
    var sp = qSpotInfo();
    if (r.kind === "ext") return [tr("wkE1", { a: Q.minP(9), b: Q.maxP(9) }), tr("wkE2")];
    if (r.kind === "fig") return [tr("wkF1", { n: 9, a: 36 }), tr("wkF2", { t: r.t, a: 36, s: (36 - r.t) / 2 })];
    if (r.kind === "imp") return [tr("wkI1", { s: Q.shared(Q.BLOCK) }), tr("wkI2", { t: r.t })];
    return [tr("wkA1", { u: qPerimAfter(sp.p0, 1) }), tr("wkA2", { s: qPerimAfter(sp.p0, 2) }), tr("wkA3", { d: qPerimAfter(sp.p0, 3) })];
  },
  snap: function (r, w, id) {
    var cells = Q.cells(w, -1);
    return { squaresOnGrid: cells.length, squaresLeft: w.c.filter(function (v) { return v < 0; }).length, canUndo: Q.canUndo(w), areaSqCm: Q.area(w), perimeterCm: cells.length ? Q.perim(cells) : null, perimetersFound: w.found.slice(), impossibleTapped: !!w.imp, extraSquare: r.kind === "add" ? { rises: w.ex.up, falls: w.ex.down, same: w.ex.same } : null };
  },
  solve: function (r, id, w) {
    if (id === "imp") { w.imp = true; return; }
    if (r.kind === "ext") { Q.put(w, Q.LINE); Q.put(w, Q.BLOCK); }
    else if (r.kind === "fig") Q.put(w, r.m > 1 ? Q.F18B : Q.F18A);
    else if (r.kind === "add") this.reveal(r, id, w);
  },
  wrong: function (r, id, w) {
    if (id === "imp") return;
    if (r.kind === "ext") { w.found = []; w.shapes = {}; Q.put(w, Q.BLOCK); }
    else if (r.kind === "fig") { if (r.m === 1) { w.found = []; w.shapes = {}; Q.put(w, Q.BLOCK); } }
    else if (r.kind === "add") { w.ex = { up: false, same: false, down: false }; var s = qSpotInfo().up; w.c[0] = s[0]; w.r[0] = s[1]; Q.after(w, 0); }
  },
  introArt: function (g, x, y, w, h) {
    var k1 = 62, k2 = 46, gap = 70, tot = 3 * k1 + gap + 4 * k2, x0 = x + (w - tot) / 2;
    Q.drawCells(g, Q.rect(0, 0, 3, 3).map(function (q) { return [q[0], q[1], "sq"]; }), x0, y + (h - 3 * k1) / 2, k1);
    Q.drawCells(g, [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [2, 2], [1, 2], [0, 2]].map(function (q) { return [q[0], q[1], "sq"]; }), x0 + 3 * k1 + gap, y + (h - 3 * k2) / 2, k2);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), G = Q.G, i;
    if (isPick(id)) return;
    if (kind === "down") {
      if (name.indexOf("sq:") !== 0) return;
      i = +name.slice(3); var p = Q.posOf(w, i);
      w.drag = { i: i, ox: x - (p[0] + G.k / 2), oy: y - (p[1] + G.k / 2), x: x, y: y };
    } else if (kind === "move") {
      if (w.drag) { w.drag.x = x; w.drag.y = y; }
    } else {
      var d = w.drag; w.drag = null;
      if (kind === "cancel") return;
      if (!d) { if (!moved && !name) Q.tapCell(w, x, y); return; }   /* a tap on the bare grid */
      if (!moved) { if (w.c[d.i] < 0) Q.autoPlace(w, d.i); else Q.toTray(w, d.i); return; }
      var cx = x - d.ox, cy = y - d.oy, half = G.k * 0.5;
      if (cx < G.gx - half) { if (w.c[d.i] >= 0) Q.toTray(w, d.i); return; }
      if (cx > G.gx + Q.COLS * G.k + half || cy < G.gy - half || cy > G.gy + Q.ROWS * G.k + half) return;
      Q.place(w, d.i, clampN(Math.floor((cx - G.gx) / G.k), 0, Q.COLS - 1), clampN(Math.floor((cy - G.gy) / G.k), 0, Q.ROWS - 1));
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), act = !isPick(id), i, q;
    /* the squares are as big as the board's HEIGHT allows (4 rows); the pile is a counter, not a tray of nine small squares */
    var tx = 44, ty = 102, gridH = bh - 142, cw = act ? 140 : 0, pw = act ? 320 : 0, availW = bw - 88 - cw - pw - (act ? 48 : 0);
    var k = Math.max(40, Math.floor(Math.min((gridH - 12) / Q.ROWS, (availW - 12) / Q.COLS)));
    var gx = tx + cw + (act ? 24 : 0) + 6 + Math.floor((availW - 12 - Q.COLS * k) / 2), gy = ty + 6 + Math.floor((gridH - 12 - Q.ROWS * k) / 2);
    var dg = w.drag, di = dg ? dg.i : -1, left = w.c.filter(function (v, j) { return v < 0 && j !== di; }).length, pcx = tx + cw / 2, pcy = ty + gridH / 2 - 18;
    Q.G = { k: k, tx: tx, ty: ty, gx: gx, gy: gy, px: pcx, py: pcy };
    var shown = Q.cells(w, di), P = shown.length ? Q.perim(shown) : null;
    /* readouts: the area (pinned), the perimeter (live) and the strip of every perimeter found */
    var aTxt = tr("pArea", { a: Q.area(w) }), pTxt = tr("pPerim", { p: P == null ? "–" : P });
    var aw = measure(aTxt, T.micro) + 34, pw2 = measure(pTxt, T.micro) + 34;
    chip(g, 44 + aw / 2, 66, aTxt, { size: "micro" });
    chip(g, 44 + aw + 12 + pw2 / 2, 66, pTxt, { size: "micro", stroke: C.accent });
    var sx = 44 + aw + 12 + pw2 + 22, right = bw - 44, lbl = tr("pFound"), lw = measure(lbl, T.micro, REG) + 12, pillW = 64;
    if (sx + lw + Math.max(1, w.found.length) * (pillW + 8) <= right) { txt(g, lbl, sx, 77, { size: "micro", weight: REG, fill: C.inkSoft }); sx += lw; }
    if (!w.found.length) txt(g, "–", sx + 10, 77, { size: "micro", fill: C.inkSoft });
    w.found.forEach(function (v) {
      if (sx + pillW > right) return;
      var on = v === P;
      el("rect", { x: sx, y: 44, width: pillW, height: 44, rx: 22, fill: on ? C.accent : "#fff", stroke: C.accent, "stroke-width": 3 }, g);
      txt(g, String(v), sx + pillW / 2, 77, { size: "micro", anchor: "middle", fill: on ? "#fff" : C.accentDark });
      sx += pillW + 8;
    });
    /* the grid */
    el("rect", { x: gx - 6, y: gy - 6, width: Q.COLS * k + 12, height: Q.ROWS * k + 12, rx: 12, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    var gl = ""; for (i = 0; i <= Q.COLS; i++) gl += "M" + (gx + i * k) + " " + gy + "v" + Q.ROWS * k; for (i = 0; i <= Q.ROWS; i++) gl += "M" + gx + " " + (gy + i * k) + "h" + Q.COLS * k;
    el("path", { d: gl, stroke: "#D5DAE3", "stroke-width": 2, fill: "none", "pointer-events": "none" }, g);
    var cells = w.fix.map(function (c) { return [c[0], c[1], "base"]; });
    for (i = 0; i < w.c.length; i++) if (w.c[i] >= 0 && i !== di) cells.push([w.c[i], w.r[i], "sq"]);
    Q.drawCells(g, cells, gx, gy, k);
    /* the pile: a stack with the number of squares still to place; it has no flat tray of tiny squares */
    var placed = w.c.some(function (v) { return v >= 0; }), pq = Q.slotXY();
    if (act) {
      el("rect", { x: tx, y: ty, width: cw, height: gridH, rx: 18, fill: "#fff", "fill-opacity": 0.65, stroke: C.hair, "stroke-width": 3 }, g);
      if (left > 0) {
        for (i = Math.min(left, 3) - 1; i >= 0; i--) {
          el("rect", { x: pq[0] + i * 8, y: pq[1] + i * 8, width: k, height: k, rx: 6, fill: Q.SQC, stroke: C.accent, "stroke-width": 4, "pointer-events": "none" }, g);
        }
      } else el("rect", { x: pq[0] + 8, y: pq[1] + 8, width: k, height: k, rx: 6, fill: "none", stroke: C.hair, "stroke-width": 4, "stroke-dasharray": "10 8", "pointer-events": "none" }, g);
      txt(g, String(left), pq[0] + k / 2, pq[1] + k / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: left > 0 ? C.accentDark : C.inkSoft });
      txt(g, tr("pLeft"), pcx, pq[1] + k + 16 + 44, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: cw - 16, sizes: ["micro"] });
    }
    /* the square in the hand: where it will land, and the square itself */
    var hx = 0, hy = 0;
    if (dg) {
      hx = clampN(dg.x - dg.ox - k / 2, 14, bw - 14 - k); hy = clampN(dg.y - dg.oy - k / 2, 14, bh - 14 - k);
      var cx = hx + k / 2, cy = hy + k / 2;
      if (cx >= gx - k / 2 && cx <= gx + Q.COLS * k + k / 2 && cy >= gy - k / 2 && cy <= gy + Q.ROWS * k + k / 2) {
        var c0 = clampN(Math.floor((cx - gx) / k), 0, Q.COLS - 1), r0 = clampN(Math.floor((cy - gy) / k), 0, Q.ROWS - 1), bad = Q.check(w, di, c0, r0);
        el("rect", { x: gx + c0 * k + 3, y: gy + r0 * k + 3, width: k - 6, height: k - 6, rx: 6, fill: "none", stroke: bad ? C.coral : C.good, "stroke-width": 5, "stroke-dasharray": "10 8", "pointer-events": "none" }, g);
      }
      el("rect", { x: hx + 4, y: hy + 8, width: k, height: k, rx: 6, fill: "#1D2330", "fill-opacity": 0.18, "pointer-events": "none" }, g);
      el("rect", { x: hx, y: hy, width: k, height: k, rx: 6, fill: Q.SQC, stroke: C.accent, "stroke-width": 6, "pointer-events": "none" }, g);
    }
    /* the on-board hint: until the first square is down, say what to do (a ghost cell pulses three times, then holds still) */
    if (act && !placed && !dg && !S.closed) {
      var addR = r.kind === "add", hw = Math.min(Q.COLS * k - 40, 800);
      if (!addR) el("rect", { x: gx + 4 * k + 5, y: gy + k + 5, width: k - 10, height: k - 10, rx: 8, fill: Q.SQC, "fill-opacity": 0.3, stroke: C.accent, "stroke-width": 5, "stroke-dasharray": "10 8", class: "np-halo", "pointer-events": "none" }, g);
      pill2(g, gx + (Q.COLS * k - hw) / 2, gy + (addR ? 3.5 : 2.5) * k - 32, hw, 64, tr(addR ? "sAdd" : "sBuild"), { fill: "#fff", stroke: C.accent, ink: C.accentDark, size: "label" });
    }
    /* the task panel: a target box, Impossible, Undo and Reset (each >= 104 units tall) */
    if (act) {
      var px = bw - 44 - pw, rsY = ty + gridH - 104, imY = rsY - 10 - 104, infoH = Math.min(100, imY - 10 - ty);
      if (r.kind === "add") {
        [["up", "pUp"], ["same", "pSame"], ["down", "pDown"]].forEach(function (e, n) {
          var on = w.ex[e[0]], bx = px + n * 110;
          el("rect", { x: bx, y: ty, width: 100, height: 56, rx: 28, fill: on ? C.goodPale : "#fff", stroke: on ? C.good : C.hair, "stroke-width": 3 }, g);
          txt(g, tr(e[1]), bx + 50, ty + 38, { size: "micro", anchor: "middle", fill: on ? C.goodDark : C.inkSoft, maxw: 92, sizes: ["micro"] });
        });
      } else {
        el("rect", { x: px, y: ty, width: pw, height: infoH, rx: 18, fill: C.accentPale, stroke: C.hair, "stroke-width": 3 }, g);
        var mn = w.found.length ? w.found[0] : "–", mx = w.found.length ? w.found[w.found.length - 1] : "–", ln;
        if (r.kind === "ext") ln = [tr("pSmall", { p: mn }), tr("pLarge", { p: mx })];
        else if (r.kind === "fig") ln = [tr("pTarget", { t: r.t }), tr("pFigs", { n: Q.nShapes(w, r.t), m: r.m })];
        else ln = [tr("pTarget", { t: r.t })];
        ln.forEach(function (s, n) { txt(g, s, px + pw / 2, ty + infoH / 2 + (n - (ln.length - 1) / 2) * 40 + 11, { size: n ? "micro" : "label", anchor: "middle", fill: C.accentDark, maxw: pw - 24, sizes: [n ? "micro" : "label", "micro"] }); });
      }
      bbtn(g, "imp", "Impossible", px, imY, pw, 104, tr("bImp"), function () {
        if (r.kind === "imp") { w.imp = !w.imp; sfx.tick(); say(tr(w.imp ? "mImpYes" : "sImp"), "info"); } else Q.refuse(tr("mImpNo"));
      }, { kind: "warm", size: "prompt", selected: !!w.imp, disabled: S.closed });
      var bwd = (pw - 10) / 2;
      bbtn(g, "undo", "Undo", px, rsY, bwd, 104, tr("undo"), function () { Q.undo(w); w.drag = null; }, { kind: "ghost", size: "prompt", disabled: S.closed || !Q.canUndo(w) });
      bbtn(g, "reset", "Reset", px + bwd + 10, rsY, bwd, 104, tr("reset"), function () {
        var j; for (j = 0; j < w.c.length; j++) { w.c[j] = -1; w.r[j] = -1; } w.hist = []; w.drag = null; sfx.tick(); say(tr("mBack"), "info");
      }, { kind: "ghost", size: "prompt", disabled: S.closed || !placed });
      /* the handles come LAST, so nothing drawn above can sit on top of a square and swallow the press; a placed square is pressed on its own cell */
      if (!S.closed) {
        for (i = 0; i < w.c.length; i++) if (w.c[i] >= 0 || i === di) {
          var o = i === di ? [hx, hy] : Q.cellXY(w.c[i], w.r[i]), hg = el("g", { "data-drag": "sq:" + i }, g);
          el("rect", { x: o[0], y: o[1], width: k, height: k, fill: "transparent" }, hg);
        }
        var f0 = Q.first(w);
        if (f0 >= 0 && f0 !== di) { var ph = el("g", { "data-drag": "sq:" + f0 }, g); el("rect", { x: pq[0] + k / 2 + 8 - 65, y: pq[1] + k / 2 + 8 - 65, width: 130, height: 130, fill: "transparent" }, ph); }
      }
    }
  },
  geo: function () {
    var w = S.w, G = Q.G, pq = Q.slotXY();
    return { k: G.k, gx: G.gx, gy: G.gy, cols: Q.COLS, rows: Q.ROWS, c: w.c.slice(), r: w.r.slice(), hist: (w.hist || []).slice(), found: w.found.slice(), perim: Q.perim(Q.cells(w, -1)), pile: [pq[0] + G.k / 2 + 8, pq[1] + G.k / 2 + 8], left: w.c.filter(function (v) { return v < 0; }).length, canUndo: Q.canUndo(w), spots: qSpotInfo() };
  },
  pillKeys: { mAllUsed: 0, sGuess: 0, sBuild: 0, sImp: 0, sAdd: 0, sPick: 0, mTaken: 0, mCorner: 0, mPiece: 0, mShare: { p: 14 }, mPlaced: { p: 4 }, mAll: { p: 14 }, mNew: { p: 14 }, mBack: 0, mImpNo: 0, mImpYes: 0, mUp: { p: 26, n: 1 }, mDown: { p: 22, n: 3 }, mSame: { p: 24, n: 2 }, rGuess: 0, missGuess: 0, ansGuess: 0, rExt: { a: 12, b: 20 }, missExt: { a: 14, b: 18 }, ansExt: { a: 12, b: 20 }, r18: { t: 18 }, r18b: { t: 18 }, a18: { t: 18 }, mP: { p: 12, t: 18 }, mCount: { n: 1, m: 2, t: 18 }, rShare: { d: 2 }, missShare: 0, ansShare: { d: 2 }, rImp: 0, ansImp: 0, rWhy: 0, missWhy: 0, ansWhy: 0, rAdd: 0, mAdd: { l: "stay the same" }, aAdd: 0, rSlot: { a: 4, h: 6 }, missSlot: 0, ansSlot: { a: 4, h: 6, d: 2 }, hG1: 0, hG2: 0, hG3: 0, hE1: 0, hE2: 0, hE3: 0, hF1: 0, hF2: 0, hF3: 0, hF3b: 0, hS1: 0, hS2: { a: 8 }, hS3: { b: 6 }, hI1: 0, hI2: 0, hI3: 0, hY1: 0, hY2: 0, hY3: { s: 12 }, hX1: 0, hX2: 0, hX3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "nine_squares" });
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
