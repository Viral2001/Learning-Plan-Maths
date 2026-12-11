// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch6_viral_newtools/class6_ch6_wire_bender.html ("Wire Bender", M1.S3.T3.C10.2D1; the HTML's own id was class6_ch6_wire_bender).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S3.T3.C10.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Wire Bender board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Wire Bender"></svg>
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
/* Wire Bender · M1.S3.T3.C10.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 6 Perimeter and Area.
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
var TOOL_ID = "M1.S3.T3.C10.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Wire Bender
// KEY: wire_bender
// PICS:

/* NCERT Ganita Prakash Grade 6 ch 6 (Perimeter and Area), perimeter puzzles. Slot M1.S3.T3.C10.2D1.
   Learning object: ONE WIRE. It is never cut, so every shape bent from it has the same perimeter; only the way the length is shared between the sides changes.
   The child bends the wire into a shape, drags a rectangle's corner (length up, breadth down), straightens it (the length box flashes green) and shares the
   wire between equal sides. Every side, breadth and leftover is computed from the wire's length, never typed. */
Object.assign(STR, {
  title: ["Wire Bender", "तार मोड़ो", "તાર વાળો"],
  blurb: ["Bend one wire into shapes. Does its length change?", "एक तार को कई आकृतियों में मोड़ो। क्या उसकी लंबाई बदलती है?", "એક તારને જુદા આકારમાં વાળો. શું તેની લંબાઈ બદલાય છે?"],
  finishTitle: ["The same wire, new shapes", "वही तार, नई आकृतियाँ", "એ જ તાર, નવા આકાર"],
  m: ["m", "मी", "મી"],
  /* tasks */
  tPickP: ["Before you bend: when the wire is straightened again, will it be shorter, longer or the same?", "मोड़ने से पहले अनुमान लगाओ: दोबारा सीधा करने पर तार छोटा, लंबा या उतना ही होगा?", "વાળતા પહેલાં અનુમાન કરો: ફરી સીધો કરતાં તાર ટૂંકો, લાંબો કે એટલો જ થશે?"],
  tRect: ["Bend the {L} {U} wire into a rectangle {l} {U} by {b} {U}.", "{L} {U} के तार को {l} {U} गुणा {b} {U} के आयत में मोड़ो।", "{L} {U} ના તારને {l} {U} બાય {b} {U} ના લંબચોરસમાં વાળો."],
  tSq: ["Straighten the wire, then bend it into a square.", "तार को सीधा करो, फिर उसे वर्ग में मोड़ो।", "તારને સીધો કરો, પછી તેને ચોરસમાં વાળો."],
  tPickSide: ["How long is each side of the square?", "वर्ग की हर भुजा कितनी लंबी है?", "ચોરસની દરેક બાજુ કેટલી લાંબી છે?"],
  tMulti: ["Bend the {L} {U} string into a square, an equal-sided triangle and a regular hexagon.", "{L} {U} की डोरी को वर्ग, समबाहु त्रिभुज और सम षट्भुज में मोड़ो।", "{L} {U} ની દોરીને ચોરસ, સમબાજુ ત્રિકોણ અને નિયમિત ષટ્કોણમાં વાળો."],
  tPickHex: ["How long is each side of the regular hexagon?", "सम षट्भुज की हर भुजा कितनी लंबी है?", "નિયમિત ષટ્કોણની દરેક બાજુ કેટલી લાંબી છે?"],
  tPickRule: ["When the shape has more sides, each side is…", "आकृति में भुजाएँ ज़्यादा हों तो हर भुजा…", "આકારમાં બાજુ વધુ હોય તો દરેક બાજુ…"],
  tPickB: ["A rectangle has perimeter {L} {U} and length {l} {U}. What is its breadth?", "एक आयत का परिमाप {L} {U} और लंबाई {l} {U} है। उसकी चौड़ाई कितनी है?", "એક લંબચોરસની પરિમિતિ {L} {U} અને લંબાઈ {l} {U} છે. તેની પહોળાઈ કેટલી છે?"],
  tRectM: ["Bend the {L} {U} wire into a rectangle with length {l} {U}.", "{L} {U} के तार को {l} {U} लंबाई के आयत में मोड़ो।", "{L} {U} ના તારને {l} {U} લંબાઈના લંબચોરસમાં વાળો."],
  tPickShape: ["What shape is it?", "यह कौन-सी आकृति है?", "આ કયો આકાર છે?"],
  tTry: ["Make a regular pentagon from the {L} {U} wire. Every side is a whole number of {U}.", "{L} {U} के तार से सम पंचभुज बनाओ। हर भुजा {U} की पूरी संख्या हो।", "{L} {U} ના તારમાંથી નિયમિત પંચકોણ બનાવો. દરેક બાજુ {U} ની પૂર્ણ સંખ્યા હોય."],
  tWhy: ["The {L} {U} wire cannot make this pentagon. Why? Pick the reason.", "{L} {U} का तार यह पंचभुज नहीं बना सकता। क्यों? कारण चुनो।", "{L} {U} નો તાર આ પંચકોણ બનાવી શકતો નથી. કેમ? કારણ પસંદ કરો."],
  /* options */
  oShorterW: ["Shorter", "छोटा", "ટૂંકો"], oLongerW: ["Longer", "लंबा", "લાંબો"], oSameW: ["The same", "उतना ही", "એટલો જ"],
  oShorterS: ["Shorter", "छोटी", "ટૂંકી"], oLongerS: ["Longer", "लंबी", "લાંબી"], oSameS: ["The same", "उतनी ही", "એટલી જ"],
  oSq: ["A square", "वर्ग", "ચોરસ"], oNotSq: ["Not a square", "वर्ग नहीं", "ચોરસ નથી"],
  why0: ["{L} does not share equally between 5 sides", "{L} को 5 भुजाओं में बराबर नहीं बाँट सकते", "{L} ને 5 બાજુમાં સરખા ભાગે વહેંચી ન શકાય"],
  why1: ["A pentagon cannot be made from wire", "तार से पंचभुज नहीं बन सकता", "તારમાંથી પંચકોણ બની શકે નહીં"],
  why2: ["The wire is too short", "तार बहुत छोटा है", "તાર બહુ ટૂંકો છે"],
  /* names */
  n_tri: ["Triangle", "त्रिभुज", "ત્રિકોણ"], n_sq: ["Square", "वर्ग", "ચોરસ"], n_pent: ["Pentagon", "पंचभुज", "પંચકોણ"], n_hex: ["Hexagon", "षट्भुज", "ષટ્કોણ"], n_rect: ["Rectangle", "आयत", "લંબચોરસ"],
  wireW: ["Wire", "तार", "તાર"], strW: ["Straighten", "सीधा करो", "સીધો કરો"], sideW: ["Each side", "हर भुजा", "દરેક બાજુ"], side1: ["Side", "भुजा", "બાજુ"],
  lenW: ["Length", "लंबाई", "લંબાઈ"], breW: ["Breadth", "चौड़ाई", "પહોળાઈ"], sidesN: ["{n} sides", "{n} भुजाएँ", "{n} બાજુ"],
  leftW: ["Left over: {n} {U}", "बचा: {n} {U}", "વધ્યો: {n} {U}"], shortW: ["Short by {n} {U}", "{n} {U} कम पड़ा", "{n} {U} ઓછો પડ્યો"], usedW: ["Left over: 0 {U}", "बचा: 0 {U}", "વધ્યો: 0 {U}"],
  bNoReach: ["The wire does not reach.", "तार इतना नहीं पहुँचता।", "તાર એટલો પહોંચતો નથી."],
  bLeft: ["There is wire left over. A regular shape has to use it all.", "तार बच गया है। सम आकृति को पूरा तार लगाना पड़ता है।", "તાર વધ્યો છે. નિયમિત આકારે આખો તાર વાપરવો પડે."],
  tellW: ["{L} {U} wire: a regular pentagon", "{L} {U} का तार: सम पंचभुज", "{L} {U} નો તાર: નિયમિત પંચકોણ"],
  /* the line under the task */
  sPick: ["Think, then pick an answer.", "सोचो, फिर उत्तर चुनो।", "વિચારો, પછી જવાબ પસંદ કરો."],
  sRect: ["Pick Rectangle. Drag its corner.", "आयत चुनो। उसका कोना खींचो।", "લંબચોરસ પસંદ કરો. તેનો ખૂણો ખેંચો."],
  sSq: ["Straighten first, then pick Square.", "पहले सीधा करो, फिर वर्ग चुनो।", "પહેલાં સીધો કરો, પછી ચોરસ પસંદ કરો."],
  sMulti: ["Bend each shape. Straighten between.", "हर आकृति मोड़ो। बीच में सीधा करो।", "દરેક આકાર વાળો. વચ્ચે સીધો કરો."],
  sTry: ["Pick Pentagon. Then try whole sides.", "पंचभुज चुनो। फिर पूरी भुजाएँ आज़माओ।", "પંચકોણ પસંદ કરો. પછી પૂર્ણ બાજુ અજમાવો."],
  sWhy: ["Pick the reason.", "कारण चुनो।", "કારણ પસંદ કરો."],
  /* live feedback */
  mFlat: ["Same wire, still {L} {U}. Nothing was cut.", "वही तार, अब भी {L} {U}। कुछ कटा नहीं।", "એ જ તાર, હજી {L} {U}. કંઈ કપાયું નથી."],
  mNeedFlat: ["Straighten the wire first.", "पहले तार को सीधा करो।", "પહેલાં તારને સીધો કરો."],
  mBend: ["{name}: each side is {s} {U}.", "{name}: हर भुजा {s} {U} है।", "{name}: દરેક બાજુ {s} {U} છે."],
  mRect: ["Length {l}, breadth {b}. Wire still {L} {U}.", "लंबाई {l}, चौड़ाई {b}। तार अब भी {L} {U}।", "લંબાઈ {l}, પહોળાઈ {b}. તાર હજી {L} {U}."],
  mNoReach: ["The wire does not reach.", "तार इतना नहीं पहुँचता।", "તાર એટલો પહોંચતો નથી."],
  mLeft: ["Wire left over. A regular shape uses it all.", "तार बचा। सम आकृति पूरा तार लेती है।", "તાર વધ્યો. નિયમિત આકાર આખો તાર વાપરે."],
  /* right / miss / answer */
  rP: ["Yes! Bending never changes the length.", "हाँ! मोड़ने से लंबाई नहीं बदलती।", "હા! વાળવાથી લંબાઈ બદલાતી નથી."],
  mP: ["Does bending add wire or cut any off?", "क्या मोड़ने से तार बढ़ता या कटता है?", "શું વાળવાથી તાર વધે કે કપાય છે?"],
  aP: ["It stays the same. Bend it and see.", "वह वही रहता है। मोड़कर देखो।", "તે એ જ રહે છે. વાળીને જુઓ."],
  rRect: ["{l} by {b} rectangle. Wire is still {L} {U}.", "{l} गुणा {b} का आयत। तार अब भी {L} {U}।", "{l} બાય {b} નો લંબચોરસ. તાર હજી {L} {U}."],
  missRect: ["That is {a} by {b}. Need {l} by {t}.", "यह {a} गुणा {b} है। {l} गुणा {t} चाहिए।", "આ {a} બાય {b} છે. {l} બાય {t} જોઈએ."],
  ansRect: ["Here is the {l} by {b} rectangle.", "यह रहा {l} गुणा {b} का आयत।", "આ રહ્યો {l} બાય {b} નો લંબચોરસ."],
  rSq: ["Square! Each side is {s} {U}.", "वर्ग! हर भुजा {s} {U} है।", "ચોરસ! દરેક બાજુ {s} {U} છે."],
  missSq: ["Straighten, then pick Square.", "सीधा करो, फिर वर्ग चुनो।", "સીધો કરો, પછી ચોરસ પસંદ કરો."],
  ansSq: ["Here is the square from the same wire.", "यह उसी तार से बना वर्ग है।", "આ એ જ તારથી બનેલો ચોરસ છે."],
  rSide: ["Right! {L} ÷ 4 = {s} {U}.", "सही! {L} ÷ 4 = {s} {U}।", "સાચું! {L} ÷ 4 = {s} {U}."],
  missSide: ["A square has 4 equal sides. Share {L}.", "वर्ग की 4 भुजाएँ बराबर हैं। {L} बाँटो।", "ચોરસની 4 બાજુ સરખી છે. {L} વહેંચો."],
  ansSide: ["Each side is {s} {U}: {L} shared by 4.", "हर भुजा {s} {U}: {L} को 4 से बाँटा।", "દરેક બાજુ {s} {U}: {L} ને 4 વડે વહેંચ્યા."],
  rMulti: ["All three made from {L} {U}!", "तीनों {L} {U} से बने!", "ત્રણેય {L} {U} માંથી બન્યા!"],
  ansMulti: ["Square, triangle, hexagon: all {L} {U}.", "वर्ग, त्रिभुज, षट्भुज: सब {L} {U}।", "ચોરસ, ત્રિકોણ, ષટ્કોણ: બધા {L} {U}."],
  rHex: ["Right! {L} ÷ 6 = {s} {U}.", "सही! {L} ÷ 6 = {s} {U}।", "સાચું! {L} ÷ 6 = {s} {U}."],
  missHex: ["A hexagon has 6 equal sides.", "षट्भुज की 6 भुजाएँ बराबर हैं।", "ષટ્કોણની 6 બાજુ સરખી છે."],
  ansHex: ["Each side is {s} {U}: {L} shared by 6.", "हर भुजा {s} {U}: {L} को 6 से बाँटा।", "દરેક બાજુ {s} {U}: {L} ને 6 વડે વહેંચ્યા."],
  rRule: ["Yes! More sides, shorter sides.", "हाँ! भुजाएँ ज़्यादा, तो भुजा छोटी।", "હા! બાજુ વધુ, તો બાજુ ટૂંકી."],
  missRule: ["Compare {a}, {b} and {c} on the board.", "बोर्ड पर {a}, {b} और {c} की तुलना करो।", "બોર્ડ પર {a}, {b} અને {c} સરખાવો."],
  ansRule: ["More sides share the wire: each is shorter.", "ज़्यादा भुजाएँ तार बाँटती हैं: हर एक छोटी।", "વધુ બાજુ તાર વહેંચે છે: દરેક ટૂંકી."],
  rB: ["Right! ({L} − {l} − {l}) ÷ 2 = {b}.", "सही! ({L} − {l} − {l}) ÷ 2 = {b}।", "સાચું! ({L} − {l} − {l}) ÷ 2 = {b}."],
  missB: ["Take away both lengths, then share.", "दोनों लंबाइयाँ घटाओ, फिर बाँटो।", "બંને લંબાઈ બાદ કરો, પછી વહેંચો."],
  ansB: ["{L} − {l} − {l} = {r}; {r} ÷ 2 = {b}.", "{L} − {l} − {l} = {r}; {r} ÷ 2 = {b}।", "{L} − {l} − {l} = {r}; {r} ÷ 2 = {b}."],
  rRectM: ["Length {l}, breadth {b}: perimeter {L} {U}.", "लंबाई {l}, चौड़ाई {b}: परिमाप {L} {U}।", "લંબાઈ {l}, પહોળાઈ {b}: પરિમિતિ {L} {U}."],
  missRectM: ["Set the length to {l} {U}. It is {a}.", "लंबाई {l} {U} करो। अभी {a} है।", "લંબાઈ {l} {U} કરો. હમણાં {a} છે."],
  ansRectM: ["Here is the rectangle with length {l} {U}.", "यह रहा {l} {U} लंबाई का आयत।", "આ રહ્યો {l} {U} લંબાઈનો લંબચોરસ."],
  rShape: ["Yes! Length {l} = breadth {b}: a square.", "हाँ! लंबाई {l} = चौड़ाई {b}: वर्ग।", "હા! લંબાઈ {l} = પહોળાઈ {b}: ચોરસ."],
  missShape: ["Compare the length and the breadth.", "लंबाई और चौड़ाई की तुलना करो।", "લંબાઈ અને પહોળાઈ સરખાવો."],
  ansShape: ["Length and breadth are both {b}: a square.", "लंबाई और चौड़ाई दोनों {b}: वर्ग।", "લંબાઈ અને પહોળાઈ બંને {b}: ચોરસ."],
  rTry: ["No whole side uses all {L} {U}.", "कोई पूरी भुजा सारा {L} {U} नहीं लेती।", "કોઈ પૂર્ણ બાજુ આખા {L} {U} વાપરતી નથી."],
  ansTry: ["Sides 4 and 5 both fail. Now say why.", "भुजा 4 और 5 दोनों नहीं चलीं। कारण बताओ।", "બાજુ 4 અને 5 બંને ન ચાલી. કારણ કહો."],
  rWhy: ["Right! {L} ÷ 5 is not a whole number.", "सही! {L} ÷ 5 पूरी संख्या नहीं है।", "સાચું! {L} ÷ 5 પૂર્ણ સંખ્યા નથી."],
  missWhy1: ["You already bent a pentagon from it.", "तुम इससे पंचभुज मोड़ चुके हो।", "તમે તેમાંથી પંચકોણ વાળી ચૂક્યા છો."],
  missWhy2: ["Side 4 left wire over. It is long enough.", "भुजा 4 से तार बचा। वह काफ़ी लंबा है।", "બાજુ 4 થી તાર વધ્યો. તે પૂરતો લાંબો છે."],
  ansWhy: ["{L} ÷ 5 = {m}. Not a whole number.", "{L} ÷ 5 = {m}। पूरी संख्या नहीं।", "{L} ÷ 5 = {m}. પૂર્ણ સંખ્યા નથી."],
  /* hints: orienting, strategic, specific */
  hP1: ["Think: is any wire cut off or added?", "सोचो: क्या तार कटता या जुड़ता है?", "વિચારો: શું તાર કપાય કે જોડાય છે?"],
  hP2: ["Bending only changes the wire's shape.", "मोड़ने से तार का आकार ही बदलता है।", "વાળવાથી તારનો આકાર જ બદલાય છે."],
  hP3: ["The same wire has the same length.", "वही तार, वही लंबाई।", "એ જ તાર, એ જ લંબાઈ."],
  hRe1: ["Pick Rectangle to bend the wire.", "आयत चुनकर तार मोड़ो।", "લંબચોરસ પસંદ કરી તાર વાળો."],
  hRe2: ["Drag the corner along the dotted line.", "कोने को बिंदु-रेखा पर खींचो।", "ખૂણાને ટપકાંવાળી રેખા પર ખેંચો."],
  hRe3: ["Make length {l}: then breadth is {b}.", "लंबाई {l} करो: तब चौड़ाई {b} होगी।", "લંબાઈ {l} કરો: પછી પહોળાઈ {b} થશે."],
  hSq1: ["Press Straighten to unbend the wire.", "सीधा करो दबाकर तार खोलो।", "સીધો કરો દબાવી તાર ખોલો."],
  hSq2: ["Then pick Square.", "फिर वर्ग चुनो।", "પછી ચોરસ પસંદ કરો."],
  hSq3: ["A square has 4 equal sides.", "वर्ग की 4 भुजाएँ बराबर होती हैं।", "ચોરસની 4 બાજુ સરખી હોય છે."],
  hSd1: ["The wire is the perimeter of the square.", "तार ही वर्ग का परिमाप है।", "તાર એ જ ચોરસની પરિમિતિ છે."],
  hSd2: ["A square has 4 equal sides.", "वर्ग की 4 भुजाएँ बराबर होती हैं।", "ચોરસની 4 બાજુ સરખી હોય છે."],
  hSd3: ["Divide the wire by 4: {L} ÷ 4.", "तार को 4 से भाग दो: {L} ÷ 4।", "તારને 4 વડે ભાગો: {L} ÷ 4."],
  hMu1: ["Pick a shape. Then Straighten.", "आकृति चुनो। फिर सीधा करो।", "આકાર પસંદ કરો. પછી સીધો કરો."],
  hMu2: ["Do all three, one after another.", "तीनों बनाओ, एक के बाद एक।", "ત્રણેય બનાવો, એક પછી એક."],
  hMu3: ["Read each side. The wire stays {L} {U}.", "हर भुजा पढ़ो। तार {L} {U} ही रहता है।", "દરેક બાજુ વાંચો. તાર {L} {U} જ રહે છે."],
  hHx1: ["The wire is the perimeter of the hexagon.", "तार ही षट्भुज का परिमाप है।", "તાર એ જ ષટ્કોણની પરિમિતિ છે."],
  hHx2: ["A regular hexagon has 6 equal sides.", "सम षट्भुज की 6 भुजाएँ बराबर हैं।", "નિયમિત ષટ્કોણની 6 બાજુ સરખી છે."],
  hHx3: ["Divide the wire by 6: {L} ÷ 6.", "तार को 6 से भाग दो: {L} ÷ 6।", "તારને 6 વડે ભાગો: {L} ÷ 6."],
  hRu1: ["Compare the sides: {a}, {b} and {c}.", "भुजाओं की तुलना करो: {a}, {b}, {c}।", "બાજુઓ સરખાવો: {a}, {b} અને {c}."],
  hRu2: ["Which shape has the most sides?", "किस आकृति में सबसे ज़्यादा भुजाएँ हैं?", "કયા આકારમાં સૌથી વધુ બાજુ છે?"],
  hRu3: ["The most sides gives the shortest side.", "सबसे ज़्यादा भुजाएँ, सबसे छोटी भुजा।", "સૌથી વધુ બાજુ, સૌથી ટૂંકી બાજુ."],
  hBr1: ["The wire is the perimeter: {L} {U}.", "तार ही परिमाप है: {L} {U}।", "તાર એ જ પરિમિતિ છે: {L} {U}."],
  hBr2: ["Take away the two lengths. Share the rest.", "दो लंबाइयाँ घटाओ। बाकी बाँटो।", "બે લંબાઈ બાદ કરો. બાકી વહેંચો."],
  hBr3: ["{L} − {l} − {l} = {r}. Share it in 2.", "{L} − {l} − {l} = {r}। इसे 2 में बाँटो।", "{L} − {l} − {l} = {r}. તેને 2 માં વહેંચો."],
  hRm1: ["Pick Rectangle and bend the wire.", "आयत चुनकर तार मोड़ो।", "લંબચોરસ પસંદ કરી તાર વાળો."],
  hRm2: ["Drag the corner until the length is {l}.", "कोना तब तक खींचो जब लंबाई {l} हो।", "લંબાઈ {l} થાય ત્યાં સુધી ખૂણો ખેંચો."],
  hRm3: ["Or press + or − to set length {l} {U}.", "या + या − दबाकर लंबाई {l} {U} करो।", "અથવા + કે − દબાવી લંબાઈ {l} {U} કરો."],
  hSh1: ["Look at the length and the breadth.", "लंबाई और चौड़ाई को देखो।", "લંબાઈ અને પહોળાઈ જુઓ."],
  hSh2: ["Are the two numbers equal?", "क्या दोनों संख्याएँ बराबर हैं?", "શું બંને સંખ્યા સરખી છે?"],
  hSh3: ["Equal length and breadth: a square.", "लंबाई = चौड़ाई: वर्ग।", "લંબાઈ = પહોળાઈ: ચોરસ."],
  hTr1: ["Pick Pentagon. Try side 4, then side 5.", "पंचभुज चुनो। भुजा 4, फिर 5 आज़माओ।", "પંચકોણ પસંદ કરો. બાજુ 4, પછી 5 અજમાવો."],
  hTr2: ["Use the side + and − buttons.", "भुजा के + और − बटन दबाओ।", "બાજુના + અને − બટન દબાવો."],
  hTr3: ["{L} ÷ 5 = {m}. Is that a whole number?", "{L} ÷ 5 = {m}। क्या यह पूरी संख्या है?", "{L} ÷ 5 = {m}. શું આ પૂર્ણ સંખ્યા છે?"],
  hWy1: ["Did the pentagon bend from the wire?", "क्या तार से पंचभुज मुड़ा?", "શું તારમાંથી પંચકોણ વળ્યો?"],
  hWy2: ["Was wire left over at side 4?", "क्या भुजा 4 पर तार बचा था?", "શું બાજુ 4 પર તાર વધ્યો હતો?"],
  hWy3: ["Is {L} ÷ 5 a whole number?", "क्या {L} ÷ 5 पूरी संख्या है?", "શું {L} ÷ 5 પૂર્ણ સંખ્યા છે?"],
  /* the working card */
  wP1: ["Bending does not cut or add wire.", "मोड़ने से तार न कटता है, न बढ़ता है।", "વાળવાથી તાર કપાતો કે વધતો નથી."],
  wP2: ["Every shape from it has perimeter {L} {U}.", "उससे बनी हर आकृति का परिमाप {L} {U} है।", "તેમાંથી બનેલા દરેક આકારની પરિમિતિ {L} {U} છે."],
  wSq1: ["Perimeter of the square = {L} {U}.", "वर्ग का परिमाप = {L} {U}।", "ચોરસની પરિમિતિ = {L} {U}."],
  wSq2: ["4 equal sides: {L} ÷ 4 = {s} {U}.", "4 बराबर भुजाएँ: {L} ÷ 4 = {s} {U}।", "4 સરખી બાજુ: {L} ÷ 4 = {s} {U}."],
  wMu1: ["Square: {L} ÷ 4 = {a} {U}. Triangle: {L} ÷ 3 = {b} {U}.", "वर्ग: {L} ÷ 4 = {a} {U}। त्रिभुज: {L} ÷ 3 = {b} {U}।", "ચોરસ: {L} ÷ 4 = {a} {U}. ત્રિકોણ: {L} ÷ 3 = {b} {U}."],
  wMu2: ["Hexagon: {L} ÷ 6 = {c} {U}. More sides, shorter sides.", "षट्भुज: {L} ÷ 6 = {c} {U}। ज़्यादा भुजाएँ, छोटी भुजा।", "ષટ્કોણ: {L} ÷ 6 = {c} {U}. વધુ બાજુ, ટૂંકી બાજુ."],
  wBr1: ["{L} − {l} − {l} = {r} {U}.", "{L} − {l} − {l} = {r} {U}।", "{L} − {l} − {l} = {r} {U}."],
  wBr2: ["{r} ÷ 2 = {b} {U}. Length = breadth: a square.", "{r} ÷ 2 = {b} {U}। लंबाई = चौड़ाई: वर्ग।", "{r} ÷ 2 = {b} {U}. લંબાઈ = પહોળાઈ: ચોરસ."],
  wTr1: ["{L} ÷ 5 = {m} {U}: not a whole number.", "{L} ÷ 5 = {m} {U}: पूरी संख्या नहीं।", "{L} ÷ 5 = {m} {U}: પૂર્ણ સંખ્યા નથી."],
  wTr2: ["Side {a} leaves {x} over. Side {c} needs {y}.", "भुजा {a} से {x} बचता है। भुजा {c} को {y} चाहिए।", "બાજુ {a} થી {x} વધે. બાજુ {c} ને {y} જોઈએ."]
});

var RR = [
  { u: "cm", L: 16, steps: ["pickP", "rect"], tl: 5, tb: 3 },
  { u: "cm", L: 16, steps: ["sq", "pickSide"], pre: { shape: "rect", l: 5 } },
  { u: "cm", L: 36, steps: ["multi", "pickHex", "pickRule"] },
  { u: "m", L: 12, steps: ["pickB", "rectM", "pickShape"], tl: 3 },
  { u: "cm", L: 22, steps: ["try", "why"] }
];
var WB_SH = { tri: { n: 3, a: -90 }, sq: { n: 4, a: -45 }, pent: { n: 5, a: -90 }, hex: { n: 6, a: 0 } };
var WB_KEYS = ["tri", "sq", "pent", "hex"], WB_WHY = [2, 0, 1];   /* the reasons as they are listed: "too short", the true one, "cannot be made" */
var WB_TEAL = "#1F9E96", WB_TEAL_D = "#136F69", WB_TEAL_L = "#9ADAD4", WG = { rx0: 0, ry0: 0, k: 1, half: 8 };

/* ---- numbers ---- */
function uw(r) { return tr(r.u); }
function nU(n, r) { return fmt(n, 1) + " " + uw(r); }
function mixOf(num, den) {   /* the fraction num/den as whole + a reduced fraction: 22/5 -> {w: 4, n: 2, d: 5} */
  var wh = Math.floor(num / den), rem = num - wh * den, g = rem ? gcd(rem, den) : 1;
  return { w: wh, n: rem / g, d: rem ? den / g : 1 };
}
function mixText(f) { var m = mixOf(f.num, f.den); return m.n ? (m.w ? m.w + " " : "") + m.n + "/" + m.d : String(m.w); }
function sideVal(f) { return f.num / f.den; }
function halfOf(r) { return r.L / 2; }
function lMin(r) { return Math.ceil(halfOf(r) / 2); }
function lMax(r) { return halfOf(r) - 1; }
function wbDone(w, k) { return w.done.indexOf(k) >= 0; }
function wbParams(r) { return { L: r.L, U: uw(r) }; }
function wbMsg(key, r, extra) { var o = wbParams(r), k; if (extra) for (k in extra) o[k] = extra[k]; return tr(key, o); }
function wbSides(r) { return { a: fmt(r.L / 4), b: fmt(r.L / 3), c: fmt(r.L / 6) }; }
function wbSideNeed(w) { return w.sf ? WB_SH[w.shape].n * sideVal(w.sf) : 0; }

/* ---- the actions ---- */
function bendTo(k) {
  var w = S.w, r = roundOf(); if (S.closed) return;
  if (w.shape) { softMiss(tr("mNeedFlat")); return; }
  w.shape = k; w.sf = null; sfx.fold();
  if (k === "rect") { w.l = lMax(r); w.b = halfOf(r) - w.l; say(wbMsg("mRect", r, { l: w.l, b: w.b }), "info"); }
  else { w.sf = { num: r.L, den: WB_SH[k].n }; if (!wbDone(w, k)) w.done.push(k); say(wbMsg("mBend", r, { name: tr("n_" + k), s: mixText(w.sf) }), "info"); }
}
function straightenWire() {
  var w = S.w, r = roundOf(); if (S.closed || !w.shape) return;
  w.shape = null; w.sf = null; w.drag = false; w.flash = now(); tween(1500); sfx.ok(); say(wbMsg("mFlat", r), "good");
}
function setLen(l) {
  var w = S.w, r = roundOf(); if (S.closed || w.shape !== "rect") return;
  l = clampN(Math.round(l), lMin(r), lMax(r));
  if (l !== w.l) { w.l = l; w.b = halfOf(r) - l; sfx.tick(); }
  say(wbMsg("mRect", r, { l: w.l, b: w.b }), "info");
}
function stepSide(d) {
  var w = S.w, r = roundOf(); if (S.closed || !w.shape || w.shape === "rect" || stepId() !== "try") return;
  var n = WB_SH[w.shape].n, v = sideVal(w.sf), whole = v === Math.floor(v), nv;
  nv = d < 0 ? (whole ? v - 1 : Math.floor(v)) : (whole ? v + 1 : Math.ceil(v));
  nv = clampN(nv, 1, Math.ceil(r.L / n) + 1); w.sf = { num: nv, den: 1 }; sfx.tick();
  if (n === 5) { if (n * nv < r.L) w.tLow = true; if (n * nv > r.L) w.tHigh = true; }
  if (n * nv > r.L) { sfx.miss(); say(tr("mNoReach"), "miss"); } else if (n * nv < r.L) { sfx.miss(); say(tr("mLeft"), "miss"); }
}

/* ---- the picks (all answers are computed) ---- */
function wbPick(r, id) {
  var L = r.L, o, a;
  if (id === "pickP") return { o: [tr("oShorterW"), tr("oLongerW"), tr("oSameW")], a: tr("oSameW") };
  if (id === "pickRule") return { o: [tr("oShorterS"), tr("oLongerS"), tr("oSameS")], a: tr("oShorterS") };
  if (id === "pickShape") return { o: [tr("oNotSq"), tr("oSq")], a: tr("oSq") };
  if (id === "pickSide") { a = L / 4; o = [L / 2, a, a + 1]; }
  else if (id === "pickHex") { a = L / 6; o = [L / 4, L / 3, a]; }
  else { a = (L - 2 * r.tl) / 2; o = [a, L - 2 * r.tl, L - r.tl]; }   /* pickB: the breadth, the "forgot to share" slip, the "took away one length" slip */
  return { o: o.map(function (n) { return nU(n, r); }), a: nU(a, r) };
}

/* ---- drawing helpers ---- */
function wireStroke(g, d, o) {
  o = o || {}; var s = o.w || 12, col = o.col || WB_TEAL, dk = o.dark || WB_TEAL_D, lt = o.light || WB_TEAL_L;
  el("path", { d: d, fill: "none", stroke: dk, "stroke-width": s + 6, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: o.op }, g);
  el("path", { d: d, fill: "none", stroke: col, "stroke-width": s, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: o.op }, g);
  el("path", { d: d, fill: "none", stroke: lt, "stroke-width": Math.max(2, s / 4), "stroke-linecap": "round", "stroke-linejoin": "round", opacity: o.op ? o.op * 0.8 : 0.8, transform: "translate(0,-2)" }, g);
}
function wbPoly(key, R) {   /* the corners of the regular shape, centred on the middle of its bounding box */
  var d = WB_SH[key], p = [], i, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (i = 0; i < d.n; i++) p.push(polar([0, 0], R, d.a + i * 360 / d.n));
  p.forEach(function (q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
  return { pts: p, w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
}
function wbRad(key, s) { return s / (2 * Math.sin(Math.PI / WB_SH[key].n)); }
function wbScale(r, id, zw, zh) {   /* ONE scale for every regular shape, so shapes bent from the same wire are drawn in true proportion */
  var k = 1e9;
  WB_KEYS.forEach(function (key) {
    var n = WB_SH[key].n, s = id === "try" ? Math.ceil(r.L / n) + 1 : r.L / n, b = wbPoly(key, wbRad(key, s));
    k = Math.min(k, (zh - 58) / b.h, (zw - 100) / b.w);
  });
  return k;
}
function wbWalk(pts, len) {   /* the wire laid along the polygon from corner 0, len long: the corners it reaches, then the point where it stops */
  var out = [pts[0]], i, n = pts.length, rem = len;
  for (i = 0; i < n && rem > 1e-6; i++) {
    var a = pts[i], b = pts[(i + 1) % n], d = dist(a, b);
    if (rem >= d - 1e-6) { out.push(b); rem -= d; } else { out.push(lerpP(a, b, rem / d)); rem = 0; }
  }
  return out;
}
function shapeIcon(g, key, cx, cy, col) {
  if (key === "rect") { el("rect", { x: cx - 32, y: cy - 21, width: 64, height: 42, rx: 3, fill: "none", stroke: col, "stroke-width": 7, "stroke-linejoin": "round" }, g); return; }
  var b = wbPoly(key, 34); el("path", { d: pathOf(b.pts.map(function (q) { return [cx + q[0] - b.cx, cy + q[1] - b.cy]; })), fill: "none", stroke: col, "stroke-width": 7, "stroke-linejoin": "round" }, g);
}
function valW(s, size) {   /* width of a number drawn by fracLabel */
  var m = /^(\d+) (\d+\/\d+)$/.exec(s); if (!m) { var f = /^(\d+)\/(\d+)$/.exec(s); return f ? Math.max(measure(f[1], size), measure(f[2], size)) + 14 : measure(s, size); }
  var fs = size * 0.82, p = m[2].split("/"); return measure(m[1], size) + 12 + Math.max(measure(p[0], fs), measure(p[1], fs)) + 14;
}

/* ---- the board ---- */
function drawWhy(g, bw, bh, w) {
  var r = roundOf(), bx = 44, bwid = bw - 88, h = 104, gap = 12, y0 = bh - 40 - (3 * h + 2 * gap);
  txt(g, tr("tellW", wbParams(r)), bw / 2, y0 - 26, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: bwid });
  WB_WHY.forEach(function (key, i) {
    var isAns = S.closed && key === 0, picked = w.why === key;
    bbtn(g, "why:" + key, tr("why" + key, { L: r.L }), bx, y0 + i * (h + gap), bwid, h, tr("why" + key, { L: r.L }), function () { w.why = key; sfx.tick(); },
      { kind: isAns ? "good" : "ghost", selected: picked && !isAns, disabled: S.closed, dim: false, size: "label", sizes: ["label", "micro"], r: 26 });
  });
}
function wbBand(g, sx, sw, r, w) {   /* the length box and the straight teal wire with its unit ticks */
  var fl = now() - w.flash < 1500, bent = !!w.shape, L = r.L, wx0 = sx + 300, wx1 = sx + sw, k1 = (wx1 - wx0 - 24) / L, lab = 1, i, x;
  pill2(g, sx, 36, 280, 62, tr("wireW") + " " + nU(L, r), { fill: fl ? C.goodPale : "#fff", stroke: fl ? C.good : C.hair, ink: fl ? C.goodDark : C.ink, size: "label" });
  for (lab = 1; lab < 12; lab++) if (L % lab === 0 && k1 * lab >= 54) break;
  var cy = 62, op = bent ? 0.3 : 1;
  wireStroke(g, "M" + (wx0 + 12) + " " + cy + " L" + (wx0 + 12 + L * k1) + " " + cy, { w: 14, op: op });
  for (i = 0; i <= L; i++) {
    x = wx0 + 12 + i * k1; var major = i % lab === 0;
    el("line", { x1: x, y1: cy + 12, x2: x, y2: cy + (major ? 36 : 24), stroke: C.accentDark, "stroke-width": major ? 3 : 2, opacity: op }, g);
    if (major) txt(g, String(i), x, cy + 66, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft });
  }
}
function wbStrip(g, sx, sw, bh, r, w) {   /* the strip for wire left over */
  var barW = sw - 330, y = bh - 80, L = r.L, need = L, i, left = 0, over = 0, label;
  if (w.shape && w.shape !== "rect" && w.sf) need = wbSideNeed(w);
  left = Math.max(0, L - need); over = Math.max(0, need - L);
  var tot = Math.max(L, need), usedW = Math.min(need, L) / tot * barW;
  el("rect", { x: sx, y: y, width: barW, height: 36, rx: 10, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  el("rect", { x: sx, y: y, width: usedW, height: 36, rx: 10, fill: WB_TEAL }, g);
  if (left > 1e-9) el("rect", { x: sx + usedW, y: y, width: barW - usedW, height: 36, rx: 10, fill: C.coralLight }, g);
  if (over > 1e-9) el("rect", { x: sx + usedW, y: y, width: barW - usedW, height: 36, rx: 10, fill: "none", stroke: C.coralDark, "stroke-width": 4, "stroke-dasharray": "10 8" }, g);
  for (i = 1; i < L; i++) if (i % 2 === 0) el("line", { x1: sx + i / tot * barW, y1: y + 22, x2: sx + i / tot * barW, y2: y + 36, stroke: "#fff", "stroke-width": 2, opacity: 0.7 }, g);
  label = over > 1e-9 ? tr("shortW", { n: fmt(over, 1), U: uw(r) }) : left > 1e-9 ? tr("leftW", { n: fmt(left, 1), U: uw(r) }) : tr("usedW", { U: uw(r) });
  txt(g, label, sx + barW + 18, y + 27, { size: "label", fill: over > 1e-9 || left > 1e-9 ? C.coralDark : C.inkSoft, maxw: 296, sizes: ["label", "micro"] });
}
function wbCard(g, x, y, w, h) { el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g); }
function wbInfo(g, x, y, cw, r, w) {
  var cx = x + cw / 2, done = w.done || [], multi = r.steps[0] === "multi";
  if (multi) {   /* the shapes bent so far from this one wire, each with its side */
    if (!done.length) return;
    var order = ["sq", "tri", "hex"].filter(function (kk) { return done.indexOf(kk) >= 0; });
    wbCard(g, x, y, cw, 30 + 52 * order.length + 12);
    order.forEach(function (k, row) { txt(g, tr("n_" + k) + " " + nU(r.L / WB_SH[k].n, r), cx, y + 58 + row * 52, { size: "label", anchor: "middle", fill: WB_TEAL_D, maxw: cw - 24, sizes: ["label", "micro"] }); });
  } else if (w.shape === "rect") {
    wbCard(g, x, y, cw, 188);
    txt(g, tr("lenW") + " " + nU(w.l, r), cx, y + 54, { size: "label", anchor: "middle", fill: WB_TEAL_D, maxw: cw - 30, sizes: ["label", "micro"] });
    txt(g, tr("breW") + " " + nU(w.b, r), cx, y + 108, { size: "label", anchor: "middle", fill: C.accentDark, maxw: cw - 30, sizes: ["label", "micro"] });
    txt(g, w.l + " + " + w.b + " = " + halfOf(r) + " " + uw(r), cx, y + 160, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: cw - 24 });
  } else if (w.shape && w.sf) {
    var key = w.shape, s = mixText(w.sf), fsz = 52, uwid = measure(uw(r), T.label), vw = valW(s, fsz), x0 = cx - (vw + 12 + uwid) / 2;
    wbCard(g, x, y, cw, 188);
    txt(g, tr("sideW"), cx, y + 42, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: cw - 24 });
    fracLabel(g, s, x0 + vw / 2, y + 100, fsz, WB_TEAL_D);
    txt(g, uw(r), x0 + vw + 12, y + 100 + T.label * 0.35, { size: "label", fill: WB_TEAL_D });
    txt(g, tr("n_" + key) + ", " + tr("sidesN", { n: WB_SH[key].n }), cx, y + 168, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: cw - 20 });
  }
}
function wbRectDraw(g, zx, zy, zw, zh, r, w, handle) {
  var half = halfOf(r), kr = Math.min((zw - 130) / (half - 1), (zh - 90) / Math.floor(half / 2)), rx0 = zx + (zw - (half - 1) * kr) / 2 + 20, ry0 = zy + (zh - Math.floor(half / 2) * kr) / 2 + 22, i, l;
  WG.rx0 = rx0; WG.ry0 = ry0; WG.k = kr; WG.half = half;
  if (handle) {
    var a = [rx0 + lMax(r) * kr, ry0 + (half - lMax(r)) * kr], b = [rx0 + lMin(r) * kr, ry0 + (half - lMin(r)) * kr];
    gline(g, a, b, C.purple, 4, "3 12");
    for (l = lMin(r); l <= lMax(r); l++) el("circle", { cx: rx0 + l * kr, cy: ry0 + (half - l) * kr, r: 6, fill: C.purple, opacity: 0.55 }, g);
  }
  var x1 = rx0 + w.l * kr, y1 = ry0 + w.b * kr;
  wireStroke(g, pathOf([[rx0, ry0], [x1, ry0], [x1, y1], [rx0, y1]]), { w: 12 });
  txt(g, nU(w.l, r), (rx0 + x1) / 2, ry0 - 22, { size: "micro", anchor: "middle", fill: WB_TEAL_D });
  txt(g, nU(w.b, r), rx0 - 20, (ry0 + y1) / 2 + 11, { size: "micro", anchor: "end", fill: C.accentDark });
  return [x1, y1];
}
function wbRegDraw(g, zx, zy, zw, zh, r, w, id) {
  var key = w.shape, n = WB_SH[key].n, k = wbScale(r, id, zw, zh), s = sideVal(w.sf), b = wbPoly(key, wbRad(key, s) * k), c = [zx + zw / 2, zy + zh / 2 - 10], i;
  var pts = b.pts.map(function (q) { return [c[0] + q[0] - b.cx, c[1] + q[1] - b.cy]; }), need = n * s, extra = null;
  if (need > r.L + 1e-9) {
    el("path", { d: pathOf(pts), fill: "none", stroke: C.coralLight, "stroke-width": 5, "stroke-dasharray": "4 12", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    wireStroke(g, pathOf(wbWalk(pts, r.L * k), true), { w: 12 });
  } else {
    wireStroke(g, pathOf(pts), { w: 12 });
    if (need < r.L - 1e-9) { var u = unitP(subP(pts[0], pts[n - 1])); extra = [pts[0], addP(pts[0], mulP(u, (r.L - need) * k))]; }
    for (i = 0; i < n; i++) equalTicks(g, pts[i], pts[(i + 1) % n], 1, C.accentDark, 13);
  }
  if (extra) { gline(g, extra[0], extra[1], C.coralLight, 14); gline(g, extra[0], extra[1], C.coralDark, 4, "2 9"); }
  var low = 0, ly = -1e9;   /* the lowest edge carries the side label */
  for (i = 0; i < n; i++) { var my = pts[i][1] + pts[(i + 1) % n][1]; if (my > ly) { ly = my; low = i; } }
  var m = midP(pts[low], pts[(low + 1) % n]);
  txt(g, mixText(w.sf) + " " + uw(r), m[0], m[1] + 44, { size: "micro", anchor: "middle", fill: WB_TEAL_D, maxw: 230 });
  return pts;
}
function wbEmpty(g, zx, zy, zw, zh) {
  var cx = zx + zw / 2, cy = zy + zh / 2;
  el("rect", { x: cx - 120, y: cy - 78, width: 240, height: 156, rx: 28, fill: "none", stroke: C.hair, "stroke-width": 5, "stroke-dasharray": "4 14", "stroke-linecap": "round" }, g);
  txt(g, "?", cx, cy + 20, { size: "xl", anchor: "middle", fill: C.inkSoft });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var w = { shape: null, sf: null, l: 0, b: 0, flash: 0, drag: false, done: [], tLow: false, tHigh: false, why: -1 };
    if (r.pre) { w.shape = r.pre.shape; w.l = r.pre.l; w.b = halfOf(r) - r.pre.l; }
    return w;
  },
  task: function (r, id) {
    var P = wbParams(r);
    if (id === "rect") return tr("tRect", { L: P.L, U: P.U, l: r.tl, b: r.tb });
    if (id === "rectM") return tr("tRectM", { L: P.L, U: P.U, l: r.tl });
    if (id === "pickB") return tr("tPickB", { L: P.L, U: P.U, l: r.tl });
    if (id === "multi" || id === "try" || id === "why") return tr(id === "multi" ? "tMulti" : id === "try" ? "tTry" : "tWhy", P);
    return tr({ pickP: "tPickP", sq: "tSq", pickSide: "tPickSide", pickHex: "tPickHex", pickRule: "tPickRule", pickShape: "tPickShape" }[id]);
  },
  say: function (r, id) {
    return tr({ rect: "sRect", rectM: "sRect", sq: "sSq", multi: "sMulti", try: "sTry", why: "sWhy" }[id] || "sPick");
  },
  ready: function (r, id, w) {
    if (id === "rect" || id === "rectM") return w.shape === "rect";
    if (id === "sq") return !!w.shape;
    if (id === "multi") return wbDone(w, "sq") && wbDone(w, "tri") && wbDone(w, "hex");
    if (id === "try") return w.tLow && w.tHigh;
    if (id === "why") return w.why >= 0;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "rect") return w.shape === "rect" && w.l === r.tl ? null : { a: w.l, b: w.b };
    if (id === "rectM") return w.shape === "rect" && w.l === r.tl ? null : { a: w.l };
    if (id === "sq") return w.shape === "sq" ? null : { k: 1 };
    if (id === "why") return w.why === 0 ? null : { k: w.why };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "rect" || id === "rectM") { w.shape = "rect"; w.sf = null; w.l = r.tl; w.b = halfOf(r) - r.tl; }
    if (id === "sq") { w.shape = "sq"; w.sf = { num: r.L, den: 4 }; if (!wbDone(w, "sq")) w.done.push("sq"); }
    if (id === "multi") { w.shape = "hex"; w.sf = { num: r.L, den: 6 }; w.done = ["sq", "tri", "hex"]; }
    if (id === "try") { w.shape = "pent"; w.sf = { num: 4, den: 1 }; w.tLow = w.tHigh = true; }
    if (id === "why") w.why = 0;
  },
  pick: function (r, id) { var p = wbPick(r, id); return { opts: p.o, ans: p.a }; },
  truth: function (r) {
    var s = wbSides(r);
    if (r === RR[0]) return tr("oSameW");
    if (r === RR[1]) return nU(r.L / 4, r);
    if (r === RR[2]) return [s.a, s.b, s.c].join(", ") + " " + uw(r);
    if (r === RR[3]) return nU((r.L - 2 * r.tl) / 2, r);
    return tr("why0", { L: r.L });
  },
  msg: function (r, id, kind, j) {
    var P = wbParams(r), s = wbSides(r), br = (r.L - 2 * (r.tl || 0)) / 2, x;
    if (id === "pickP") return tr(kind === "right" ? "rP" : kind === "ans" ? "aP" : "mP");
    if (id === "rect") return kind === "right" ? tr("rRect", { l: r.tl, b: r.tb, L: P.L, U: P.U }) : kind === "ans" ? tr("ansRect", { l: r.tl, b: r.tb }) : tr("missRect", { a: j.a, b: j.b, l: r.tl, t: r.tb });
    if (id === "sq") return kind === "right" ? tr("rSq", { s: fmt(r.L / 4), U: P.U }) : kind === "ans" ? tr("ansSq") : tr("missSq");
    if (id === "pickSide") return kind === "right" ? tr("rSide", { L: P.L, s: fmt(r.L / 4), U: P.U }) : kind === "ans" ? tr("ansSide", { L: P.L, s: fmt(r.L / 4), U: P.U }) : tr("missSide", { L: P.L });
    if (id === "multi") return kind === "ans" ? tr("ansMulti", P) : tr("rMulti", P);
    if (id === "pickHex") return kind === "right" ? tr("rHex", { L: P.L, s: s.c, U: P.U }) : kind === "ans" ? tr("ansHex", { L: P.L, s: s.c, U: P.U }) : tr("missHex");
    if (id === "pickRule") return kind === "right" ? tr("rRule") : kind === "ans" ? tr("ansRule") : tr("missRule", { a: s.b, b: s.a, c: s.c });
    if (id === "pickB") return kind === "right" ? tr("rB", { L: P.L, l: r.tl, b: br }) : kind === "ans" ? tr("ansB", { L: P.L, l: r.tl, r: P.L - 2 * r.tl, b: br }) : tr("missB");
    if (id === "rectM") return kind === "right" ? tr("rRectM", { l: r.tl, b: halfOf(r) - r.tl, L: P.L, U: P.U }) : kind === "ans" ? tr("ansRectM", { l: r.tl, U: P.U }) : tr("missRectM", { l: r.tl, U: P.U, a: j ? j.a : 0 });
    if (id === "pickShape") return kind === "right" ? tr("rShape", { l: r.tl, b: br }) : kind === "ans" ? tr("ansShape", { b: br }) : tr("missShape");
    if (id === "try") return kind === "ans" ? tr("ansTry") : tr("rTry", P);
    x = mixText({ num: r.L, den: 5 });
    return kind === "right" ? tr("rWhy", { L: P.L }) : kind === "ans" ? tr("ansWhy", { L: P.L, m: x }) : tr(j && j.k === 1 ? "missWhy1" : "missWhy2");
  },
  hints: function (r, id) {
    var P = wbParams(r), s = wbSides(r), br = (r.L - 2 * (r.tl || 0)) / 2, m = mixText({ num: r.L, den: 5 });
    if (id === "pickP") return [tr("hP1"), tr("hP2"), tr("hP3")];
    if (id === "rect") return [tr("hRe1"), tr("hRe2"), tr("hRe3", { l: r.tl, b: r.tb })];
    if (id === "sq") return [tr("hSq1"), tr("hSq2"), tr("hSq3")];
    if (id === "pickSide") return [tr("hSd1"), tr("hSd2"), tr("hSd3", { L: P.L })];
    if (id === "multi") return [tr("hMu1"), tr("hMu2"), tr("hMu3", P)];
    if (id === "pickHex") return [tr("hHx1"), tr("hHx2"), tr("hHx3", { L: P.L })];
    if (id === "pickRule") return [tr("hRu1", { a: s.b, b: s.a, c: s.c }), tr("hRu2"), tr("hRu3")];
    if (id === "pickB") return [tr("hBr1", P), tr("hBr2"), tr("hBr3", { L: P.L, l: r.tl, r: P.L - 2 * r.tl })];
    if (id === "rectM") return [tr("hRm1"), tr("hRm2", { l: r.tl }), tr("hRm3", { l: r.tl, U: P.U })];
    if (id === "pickShape") return [tr("hSh1"), tr("hSh2"), tr("hSh3")];
    if (id === "try") return [tr("hTr1"), tr("hTr2"), tr("hTr3", { L: P.L, m: m })];
    return [tr("hWy1"), tr("hWy2"), tr("hWy3", { L: P.L })];
  },
  working: function (r) {
    var P = wbParams(r), s = wbSides(r), m = mixText({ num: r.L, den: 5 });
    if (r === RR[0]) return [tr("wP1"), tr("wP2", P)];
    if (r === RR[1]) return [tr("wSq1", P), tr("wSq2", { L: P.L, s: fmt(r.L / 4), U: P.U })];
    if (r === RR[2]) return [tr("wMu1", { L: P.L, U: P.U, a: s.a, b: s.b }), tr("wMu2", { L: P.L, U: P.U, c: s.c })];
    if (r === RR[3]) return [tr("wBr1", { L: P.L, l: r.tl, r: P.L - 2 * r.tl, U: P.U }), tr("wBr2", { r: P.L - 2 * r.tl, b: (P.L - 2 * r.tl) / 2, U: P.U })];
    return [tr("wTr1", { L: P.L, m: m, U: P.U }), tr("wTr2", { a: 4, x: nU(r.L - 20, r), c: 5, y: nU(25, r) })];
  },
  snap: function (r, w, id) {
    var o = { wireLength: r.L, unit: r.u, shape: w.shape || "straight", wireStraight: !w.shape, shapesBent: w.done.slice() };
    if (S.closed) { o.rectLength = w.shape === "rect" ? w.l : null; o.rectBreadth = w.shape === "rect" ? w.b : null; o.sideLength = w.sf ? sideVal(w.sf) : null; }
    return o;
  },
  solve: function (r, id, w) { this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id === "rect" || id === "rectM") { w.shape = "rect"; w.sf = null; w.l = r.tl === lMax(r) ? r.tl - 1 : r.tl + 1; w.b = halfOf(r) - w.l; }
    if (id === "sq") { w.shape = "tri"; w.sf = { num: r.L, den: 3 }; }
    if (id === "why") w.why = 1;
  },
  introArt: function (g, x, y, w, h) {
    var cx = x + w / 2, i, y0 = y + 62, L = 14, k1 = 30, x0 = cx - L * k1 / 2;
    wireStroke(g, "M" + x0 + " " + y0 + " L" + (x0 + L * k1) + " " + y0, { w: 14 });
    for (i = 0; i <= L; i++) el("line", { x1: x0 + i * k1, y1: y0 + 12, x2: x0 + i * k1, y2: y0 + (i % 2 ? 24 : 34), stroke: C.accentDark, "stroke-width": 3 }, g);
    [["tri", -150], ["sq", 0], ["hex", 150]].forEach(function (p) {
      var b = wbPoly(p[0], 54); wireStroke(g, pathOf(b.pts.map(function (q) { return [cx + p[1] + q[0] - b.cx, y + 232 + q[1] - b.cy]; })), { w: 12 });
    });
    gline(g, [cx - 50, y + 130], [cx - 100, y + 168], C.hair, 4, "3 10"); gline(g, [cx, y + 130], [cx, y + 168], C.hair, 4, "3 10"); gline(g, [cx + 50, y + 130], [cx + 100, y + 168], C.hair, 4, "3 10");
  },
  pointer: function (kind, x, y, name) {
    var w = S.w, id = stepId();
    if (id !== "rect" && id !== "rectM" && id !== "sq") return;
    if (kind === "down" && name === "corner") { w.drag = true; moveCorner(x, y); }
    else if (kind === "move" && w.drag) moveCorner(x, y);
    else if (kind === "up" || kind === "cancel") w.drag = false;
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pick = isPick(id);
    if (id === "why") { drawWhy(g, bw, bh, w); return; }
    var sx = 44, px = bw - 40 - 440, sw = (pick ? bw - 40 : px - 24) - sx, zw = sw - 320, zx = sx, zy = 146, msgH = id === "try" ? 80 : 0, zh = bh - 92 - msgH - zy;
    wbBand(g, sx, sw, r, w);
    var hand = null, bent = !!w.shape;
    if (!bent) wbEmpty(g, zx, zy, zw, zh);
    else if (w.shape === "rect") hand = wbRectDraw(g, zx, zy, zw, zh, r, w, !pick && !S.closed);
    else wbRegDraw(g, zx, zy, zw, zh, r, w, id);
    wbInfo(g, sx + sw - 300, zy, 300, r, w);
    if (id === "try" && w.shape && w.shape !== "rect" && w.sf) {
      var need = wbSideNeed(w), key = need > r.L + 1e-9 ? "bNoReach" : need < r.L - 1e-9 ? "bLeft" : null;
      if (key) { var ls = wrapLines(tr(key), sw - 10, T.micro, BOLD); for (var q = 0; q < ls.length && q < 2; q++) txt(g, ls[q], sx, zy + zh + 42 + q * 38, { size: "micro", fill: C.coralDark }); }
    }
    wbStrip(g, sx, sw, bh, r, w);
    if (!pick) {
      var rows = [44, 156, 268], bx = px;
      WB_KEYS.forEach(function (k, i) {
        var b = bbtn(g, "sh:" + k, tr("n_" + k), bx + i * 112, rows[0], 104, 104, null, function () { bendTo(k); }, { kind: "ghost", selected: w.shape === k, disabled: S.closed, dim: S.closed });
        shapeIcon(b, k, bx + i * 112 + 52, rows[0] + 52, w.shape === k ? C.accentDark : C.accent);
      });
      var rb = bbtn(g, "sh:rect", tr("n_rect"), bx, rows[1], 104, 104, null, function () { bendTo("rect"); }, { kind: "ghost", selected: w.shape === "rect", disabled: S.closed, dim: S.closed });
      shapeIcon(rb, "rect", bx + 52, rows[1] + 52, w.shape === "rect" ? C.accentDark : C.accent);
      mkIconBtn(g, "str", "Straighten", bx + 112, rows[1], 328, 104, function (gg, cx, cy, col) {
        gline(gg, [cx - 18, cy], [cx + 18, cy], col, 6);
        el("path", { d: "M" + (cx - 10) + " " + (cy - 10) + " L" + (cx - 20) + " " + cy + " L" + (cx - 10) + " " + (cy + 10) + " M" + (cx + 10) + " " + (cy - 10) + " L" + (cx + 20) + " " + cy + " L" + (cx + 10) + " " + (cy + 10), fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, gg);
      }, tr("strW"), straightenWire, { kind: "primary", size: "prompt", disabled: S.closed || !w.shape });
      if (w.shape === "rect") stepper(g, "len", bx, rows[2], 440, 104, tr("lenW") + " " + nU(w.l, r), function () { setLen(w.l - 1); }, function () { setLen(w.l + 1); }, { off: S.closed, minusOff: w.l <= lMin(r), plusOff: w.l >= lMax(r) });
      else if (id === "try" && w.shape && w.sf) {
        var n = WB_SH[w.shape].n, v = sideVal(w.sf);
        stepper(g, "side", bx, rows[2], 440, 104, tr("side1") + " " + mixText(w.sf) + " " + uw(r), function () { stepSide(-1); }, function () { stepSide(1); }, { off: S.closed, minusOff: v <= 1, plusOff: v >= Math.ceil(r.L / n) + 1 });
      }
    }
    if (hand && !pick && !S.closed) {   /* the grab handle goes LAST, so nothing drawn later can sit on top of it */
      var hh = grp(g, { "data-drag": "corner" }); el("circle", { cx: hand[0], cy: hand[1], r: 44, fill: "transparent" }, hh);
      el("circle", { cx: hand[0], cy: hand[1], r: 24, fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, hh);
      el("circle", { cx: hand[0], cy: hand[1], r: 9, fill: C.purple }, hh);
    }
  },
  geo: function () { var w = S.w; return { rx0: WG.rx0, ry0: WG.ry0, k: WG.k, half: WG.half, l: w.l, b: w.b, shape: w.shape, corner: [WG.rx0 + w.l * WG.k, WG.ry0 + w.b * WG.k] }; },
  pillKeys: {
    sPick: 0, sRect: 0, sSq: 0, sMulti: 0, sTry: 0, sWhy: 0, mFlat: { L: 16, U: "cm" }, mNeedFlat: 0, mBend: { name: "Hexagon", s: "4 2/5", U: "cm" }, mRect: { l: 10, b: 1, L: 22, U: "cm" }, mNoReach: 0, mLeft: 0,
    rP: 0, mP: 0, aP: 0, rRect: { l: 5, b: 3, L: 16, U: "cm" }, missRect: { a: 6, b: 2, l: 5, t: 3 }, ansRect: { l: 5, b: 3 }, rSq: { s: 4, U: "cm" }, missSq: 0, ansSq: 0,
    rSide: { L: 16, s: 4, U: "cm" }, missSide: { L: 16 }, ansSide: { L: 16, s: 4, U: "cm" }, rMulti: { L: 36, U: "cm" }, ansMulti: { L: 36, U: "cm" }, rHex: { L: 36, s: 6, U: "cm" }, missHex: 0,
    ansHex: { L: 36, s: 6, U: "cm" }, rRule: 0, missRule: { a: 12, b: 9, c: 6 }, ansRule: 0, rB: { L: 12, l: 3, b: 3 }, missB: 0, ansB: { L: 12, l: 3, r: 6, b: 3 }, rRectM: { l: 3, b: 3, L: 12, U: "m" },
    missRectM: { l: 3, U: "m", a: 5 }, ansRectM: { l: 3, U: "m" }, rShape: { l: 3, b: 3 }, missShape: 0, ansShape: { b: 3 }, rTry: { L: 22, U: "cm" }, ansTry: 0, rWhy: { L: 22 }, missWhy1: 0, missWhy2: 0, ansWhy: { L: 22, m: "4 2/5" },
    hP1: 0, hP2: 0, hP3: 0, hRe1: 0, hRe2: 0, hRe3: { l: 5, b: 3 }, hSq1: 0, hSq2: 0, hSq3: 0, hSd1: 0, hSd2: 0, hSd3: { L: 16 }, hMu1: 0, hMu2: 0, hMu3: { L: 36, U: "cm" },
    hHx1: 0, hHx2: 0, hHx3: { L: 36 }, hRu1: { a: 12, b: 9, c: 6 }, hRu2: 0, hRu3: 0, hBr1: { L: 12, U: "m" }, hBr2: 0, hBr3: { L: 12, l: 3, r: 6 }, hRm1: 0, hRm2: { l: 3 }, hRm3: { l: 3, U: "m" },
    hSh1: 0, hSh2: 0, hSh3: 0, hTr1: 0, hTr2: 0, hTr3: { L: 22, m: "4 2/5" }, hWy1: 0, hWy2: 0, hWy3: { L: 22 }
  }
};
function moveCorner(x, y) {   /* the corner slides along l + b = half: project the finger onto that line */
  var d = ((x - WG.rx0) - (y - WG.ry0)) / WG.k; setLen((WG.half + d) / 2);
}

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
post({ type: "ready", toolId: TOOL_ID, toolKey: "wire_bender" });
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
