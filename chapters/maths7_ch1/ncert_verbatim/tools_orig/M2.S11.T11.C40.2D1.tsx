// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch1_viral_newtools/class7_ch1_trading_board.html ("Trading Board", M2.S11.T11.C40.2D1; the HTML's own id was class7_ch1_trading_board).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S11.T11.C40.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Trading Board board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Trading Board"></svg>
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
/* Trading Board · M2.S11.T11.C40.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 1 Large Numbers Around Us.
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
var TOOL_ID = "M2.S11.T11.C40.2D1", DONE_ID = TOOL_ID + ".DONE";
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
  /* opt-in: ENG.checkCue(r,id,w) true => a 3-pulse halo round Check (same bounded cue as Next), for "it is right, now press Check" */
  if (hasBtn && ready() && ENG.checkCue && ENG.checkCue(r, id, S.w)) el("rect", { x: 1536 - 24 - 220 - 6, y: 108 + th / 2 - 32 - 6, width: 232, height: 76, rx: 32, fill: "none", stroke: C.accentLight, "stroke-width": 5, class: "np-halo" }, g);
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
var SAVE_KEY = "c7ch1:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Trading Board
// KEY: trading_board
// PICS: hero_trading

/* NCERT Ganita Prakash Grade 7 ch 1 "Large Numbers Around Us": one number can be made in many ways.
   Learning object: a TRADING BOARD. Six place-value buttons (+1 ... +1,00,000), a column of counters under each. A tap on a column drops a counter
   (one press); dragging a counter into the next column trades 1 for 10 (or, from a full ten, 10 for 1). The expression line rewrites itself,
   the total box shows the gap to the target, Check files each correct way in the Ways Found list. */
Object.assign(STR, {
  title: ["Trading Board", "ट्रेडिंग बोर्ड", "ટ્રેડિંગ બોર્ડ"],
  blurb: ["Press buttons. Trade counters. One number, many ways.", "बटन दबाओ। गोटियाँ बदलो। एक संख्या, कई तरीके।", "બટન દબાવો. ગોટીઓ બદલો. એક સંખ્યા, ઘણી રીતો."],
  finishTitle: ["One number, many ways", "एक संख्या, कई तरीके", "એક સંખ્યા, ઘણી રીતો"],
  tWay1: ["Make {t}. Tap a column to add a counter.", "{t} बनाओ। गोटी जोड़ने के लिए कॉलम दबाओ।", "{t} બનાવો. ગોટી ઉમેરવા કૉલમ ટેપ કરો."],
  tWayF: ["Make {t} in the fewest presses.", "{t} को कम से कम बार दबाकर बनाओ।", "{t} ને ઓછામાં ઓછી વાર દબાવીને બનાવો."],
  tWay2: ["Find another way to make {t}.", "{t} बनाने का एक और तरीका ढूँढो।", "{t} બનાવવાની બીજી રીત શોધો."],
  pFew: ["Which way used fewer presses?", "किस तरीके में कम बार दबाना पड़ा?", "કઈ રીતમાં ઓછી વાર દબાવવું પડ્યું?"],
  pTotal: ["After a trade, the total...", "बदलने के बाद कुल संख्या...", "બદલ્યા પછી કુલ સંખ્યા..."],
  pTrade: ["One trade: 1 counter for 10. Presses go up by...", "एक बदलाव: 1 गोटी के बदले 10। दबाने की बार बढ़ती है...", "એક બદલાવ: 1 ગોટી સામે 10. દબાવવાની વાર વધે છે..."],
  oWay1: ["Way 1", "तरीका 1", "રીત 1"], oWay2: ["Way 2", "तरीका 2", "રીત 2"], oEqual: ["Both the same", "दोनों बराबर", "બંને સરખા"],
  oBigger: ["gets bigger", "बढ़ता है", "વધે છે"], oSameT: ["stays the same", "वही रहता है", "એ જ રહે છે"], oSmaller: ["gets smaller", "घटता है", "ઘટે છે"],
  o9: ["9 more", "9 ज़्यादा", "9 વધુ"], o10: ["10 more", "10 ज़्यादा", "10 વધુ"], o0: ["No change", "कोई बदलाव नहीं", "કોઈ ફેરફાર નથી"],
  sayBuild: ["Tap a column to drop a counter.", "कॉलम दबाकर गोटी डालो।", "કૉલમ ટેપ કરીને ગોટી મૂકો."],
  sayTrade: ["Drag 1 counter to the next column to trade.", "1 गोटी को अगले कॉलम में खींचकर बदलो।", "1 ગોટી આગલા કૉલમમાં ખેંચીને બદલો."],
  sayPick: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  mMore: ["Total {s}. {g} more to go.", "कुल {s}। {g} और चाहिए।", "કુલ {s}. {g} વધુ જોઈએ."],
  mLess: ["Total {s}. That is {g} too much.", "कुल {s}। यह {g} ज़्यादा है।", "કુલ {s}. આ {g} વધારે છે."],
  mMatch: ["Total {s} matches! Press Check.", "कुल {s} सही है! जाँचें दबाओ।", "કુલ {s} બરાબર છે! તપાસો દબાવો."],
  mBreak: ["1 × {a} = 10 × {b}. Same total.", "1 × {a} = 10 × {b}। कुल वही।", "1 × {a} = 10 × {b}. કુલ એ જ."],
  mBundle: ["10 × {b} = 1 × {a}. Same total.", "10 × {b} = 1 × {a}। कुल वही।", "10 × {b} = 1 × {a}. કુલ એ જ."],
  mNeedTen: ["Need 10 here: 10 × {b} = 1 × {a}", "यहाँ 10 चाहिए: 10 × {b} = 1 × {a}", "અહીં 10 જોઈએ: 10 × {b} = 1 × {a}"],
  mSkip: ["Next one only: 1 × {a} = 10 × {b}", "अगले से ही: 1 × {a} = 10 × {b}", "આગલા સાથે જ: 1 × {a} = 10 × {b}"],
  mEmpty: ["Nothing to trade in this column.", "इस कॉलम में बदलने को कुछ नहीं।", "આ કૉલમમાં બદલવા કંઈ નથી."],
  mFull: ["This column is full.", "यह कॉलम भर गया है।", "આ કૉલમ ભરાઈ ગયો છે."],
  rWay: ["Way found! {n} presses.", "तरीका मिला! {n} बार।", "રીત મળી! {n} વાર."],
  rWay2: ["Two ways to make {t}!", "{t} बनाने के दो तरीके!", "{t} બનાવવાની બે રીતો!"],
  rPick: ["Right! You found it.", "सही! तुमने ढूँढ लिया।", "સાચું! તમે શોધી લીધું."],
  mMany: ["{n} presses. Fewer is possible.", "{n} बार। इससे कम में हो सकता है।", "{n} વાર. આથી ઓછી વારમાં થઈ શકે."],
  gTry: ["Try a trade, like this:", "ऐसे बदलकर देखो:", "આમ બદલીને જુઓ:"],
  mShort: ["Total is {g} short of {t}.", "कुल {t} से {g} कम है।", "કુલ {t} થી {g} ઓછો છે."],
  mOver: ["Total is {g} over {t}.", "कुल {t} से {g} ज़्यादा है।", "કુલ {t} થી {g} વધારે છે."],
  mSame: ["Same as Way 1. Trade to find a new one.", "तरीका 1 जैसा ही है। बदलकर नया ढूँढो।", "રીત 1 જેવી જ છે. બદલીને નવી શોધો."],
  missPick: ["Look at the board again.", "बोर्ड को फिर से देखो।", "બોર્ડને ફરી જુઓ."],
  ansWay: ["Here is one way: {n} presses.", "यह रहा एक तरीका: {n} बार।", "આ રહી એક રીત: {n} વાર."],
  ansWay2: ["One trade done. A new way!", "एक बदलाव हो गया। नया तरीका!", "એક બદલાવ થયો. નવી રીત!"],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hBig: ["Which button is biggest and fits {t}?", "कौन-सा सबसे बड़ा बटन {t} में समाता है?", "કયું સૌથી મોટું બટન {t} માં સમાય છે?"],
  hUse: ["Use it as often as it fits. Then the next.", "जितनी बार समाए उतनी बार दबाओ। फिर अगला।", "જેટલી વાર સમાય તેટલી વાર દબાવો. પછી આગલું."],
  hCount: ["Count each button's presses. Add them up.", "हर बटन के दबाने गिनो। जोड़ो।", "દરેક બટનના દબાણ ગણો. સરવાળો કરો."],
  hGive: ["Which column can give up a counter?", "कौन-सा कॉलम एक गोटी दे सकता है?", "કયો કૉલમ એક ગોટી આપી શકે?"],
  hDrag: ["Drag 1 counter right: it becomes 10.", "1 गोटी दाईं ओर खींचो: वह 10 बन जाती है।", "1 ગોટી જમણી તરફ ખેંચો: તે 10 બને છે."],
  hCheck: ["Does the expression add up to {t}?", "क्या व्यंजक का योग {t} है?", "શું પદાવલિનો સરવાળો {t} થાય છે?"],
  hFew1: ["Count the presses in each way.", "हर तरीके में दबाने की बार गिनो।", "દરેક રીતમાં દબાવવાની વાર ગણો."],
  hFew2: ["Compare the two counts.", "दोनों संख्याओं की तुलना करो।", "બંને સંખ્યાની સરખામણી કરો."],
  hTot1: ["Compare the total before and after.", "बदलने से पहले और बाद का कुल देखो।", "બદલ્યા પહેલાં અને પછીનો કુલ જુઓ."],
  hTot2: ["Is 1 × 100 the same as 10 × 10?", "क्या 1 × 100 और 10 × 10 बराबर हैं?", "શું 1 × 100 અને 10 × 10 સરખા છે?"],
  hTr1: ["Trade 1 counter. Count the new ones.", "1 गोटी बदलो। नई गोटियाँ गिनो।", "1 ગોટી બદલો. નવી ગોટીઓ ગણો."],
  hTr2: ["You get 10 counters and lose 1.", "तुम्हें 10 गोटियाँ मिलती हैं, 1 जाती है।", "તમને 10 ગોટી મળે છે, 1 જાય છે."],
  lakhBtn: ["+1 lakh", "+1 लाख", "+1 લાખ"],
  lblTotal: ["Total", "कुल", "કુલ"], lblTarget: ["Target", "लक्ष्य", "લક્ષ્ય"],
  waysFound: ["Ways Found", "मिले तरीके", "મળેલી રીતો"], wayN: ["Way {k}", "तरीका {k}", "રીત {k}"],
  nowW: ["Now", "अब", "હવે"],
  pressesN: ["Presses: {n}", "दबाए: {n}", "દબાવ્યું: {n}"],
  pressW: ["presses", "बार", "વાર"], noWays: ["None yet", "अभी कोई नहीं", "હજી કોઈ નથી"],
  exprEmpty: ["Your expression appears here.", "तुम्हारा व्यंजक यहाँ दिखेगा।", "તમારી પદાવલિ અહીં દેખાશે."],
  wTrade: ["Trade 1 × {a} for 10 × {b}:", "1 × {a} के बदले 10 × {b}:", "1 × {a} ના બદલે 10 × {b}:"],
  wSame: ["Total is still {t}. Presses: {d} more.", "कुल अब भी {t} है। दबाने की बार: {d} ज़्यादा।", "કુલ હજી {t} છે. દબાવવાની વાર: {d} વધુ."]
});

var RR = [
  { steps: ["way1", "way2"], t: 8300, few: 1 },
  { steps: ["way1", "way2", "pickFew"], t: 40629 },
  { steps: ["way1", "way2", "pickTotal"], t: 56354 },
  { steps: ["way1", "way2", "pickTrade"], t: 66666 }
];
var V = [1, 10, 100, 1000, 10000, 100000], NP = 6, CAP = 99;
var PC = ["#3F7CC0", "#2E8540", "#C98A10", "#D9604C", "#5B55E7", "#B33F2B"];   /* one colour per button, 0 = +1 ... 5 = +1,00,000 */
var CG = { cols: [], L: null };

function fmtI(n) {   /* Indian grouping: 1,06,000 and 3,67,813 (lib fmt is for decimals) */
  var s = String(Math.abs(Math.round(n))), sg = n < 0 ? "-" : "";
  if (s.length <= 3) return sg + s;
  return sg + s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + s.slice(-3);
}
function totalOf(c) { var s = 0, p; for (p = 0; p < NP; p++) s += c[p] * V[p]; return s; }
function pressOf(c) { var s = 0, p; for (p = 0; p < NP; p++) s += c[p]; return s; }
function greedy(t) { var c = [0, 0, 0, 0, 0, 0], p; for (p = NP - 1; p >= 0; p--) { c[p] = Math.floor(t / V[p]); t -= c[p] * V[p]; } return c; }
function sameC(a, b) { return a.every(function (v, i) { return v === b[i]; }); }
function breakOnce(c) { var d = c.slice(), p; for (p = NP - 1; p >= 1; p--) if (d[p] > 0) { d[p]--; d[p - 1] += 10; return d; } return d; }
function breakAt(c) { var p; for (p = NP - 1; p >= 1; p--) if (c[p] > 0) return p; return 1; }
function termsOf(c) { var o = [], p; for (p = NP - 1; p >= 0; p--) if (c[p] > 0) o.push(c[p] + "×" + fmtI(V[p])); return o; }
function lblOf(p) { return p === 5 ? tr("lakhBtn") : "+" + fmtI(V[p]); }   /* the button name on its column */
function exprSp(c) { return termsOf(c).join(" + "); }
function packLines(c, width) {   /* the expression, broken only after a "+" so a term is never split */
  var ts = termsOf(c), lines = [], cur = "";
  ts.forEach(function (t, i) {
    var tok = t + (i < ts.length - 1 ? "+" : "");
    if (!cur) cur = tok; else if (measure(cur + tok, T.micro, REG) <= width) cur += tok; else { lines.push(cur); cur = tok; }
  });
  if (cur) lines.push(cur); return lines;
}
function baseOf(r) { return greedy(r.t); }
function zeroOf() { return [0, 0, 0, 0, 0, 0]; }   /* where Reset goes back to */
function fewest(r) { return pressOf(greedy(r.t)); }
function hpush(w) { w.hist.push(w.c.slice()); if (w.hist.length > 80) w.hist.shift(); }
function fxSet(w, p, n) { w.fx = { p: p, n: n, t: now() }; }
function totalMsg() {
  var w = S.w, r = roundOf(), tot = totalOf(w.c), g = Math.abs(r.t - tot);
  return tot === r.t ? tr("mMatch", { s: fmtI(tot) }) : tot < r.t ? tr("mMore", { s: fmtI(tot), g: fmtI(g) }) : tr("mLess", { s: fmtI(tot), g: fmtI(g) });
}
function addCounter(p) {
  var w = S.w; if (w.c[p] >= CAP) { softMiss(tr("mFull")); return; }
  hpush(w); w.c[p]++; fxSet(w, p, 1); sfx.pop(); say(totalMsg(), totalOf(w.c) === roundOf().t ? "good" : "info");
}
function colAt(x, y) {
  var L = CG.L, i; if (!L || y < 40 || y > L.bodyBot + 24) return null;
  for (i = 0; i < CG.cols.length; i++) if (x >= CG.cols[i].x - L.gap && x <= CG.cols[i].x + L.cw + L.gap) return CG.cols[i].p;
  return null;
}
function tradeOp(p, q) {   /* p = the column the counter was dragged from, q = the column it was dropped on */
  var w = S.w, c = w.c;
  if (q == null || q === p) return;
  if (q === p - 1) {   /* 1 -> 10 */
    if (c[p] < 1) { softMiss(tr("mEmpty")); return; }
    if (c[q] + 10 > CAP) { softMiss(tr("mFull")); return; }
    hpush(w); c[p]--; c[q] += 10; fxSet(w, q, 10); sfx.fold(); say(tr("mBreak", { a: fmtI(V[p]), b: fmtI(V[q]) }), "info");
  } else if (q === p + 1) {   /* 10 -> 1 */
    if (c[p] < 10) { softMiss(tr("mNeedTen", { a: fmtI(V[q]), b: fmtI(V[p]) })); return; }
    if (c[q] >= CAP) { softMiss(tr("mFull")); return; }
    hpush(w); c[p] -= 10; c[q]++; fxSet(w, q, 1); sfx.fold(); say(tr("mBundle", { a: fmtI(V[q]), b: fmtI(V[p]) }), "info");
  } else if (q < p) softMiss(tr("mSkip", { a: fmtI(V[p]), b: fmtI(V[p - 1]) }));
  else softMiss(tr("mSkip", { a: fmtI(V[p + 1]), b: fmtI(V[p]) }));
}
function undo() { var w = S.w; if (!w.hist.length) return; w.c = w.hist.pop(); w.fx = null; sfx.tick(); say(totalMsg(), "info"); }
function resetBoard() {
  var w = S.w, id = stepId(), base = id === "way2" && w.ways.length ? w.ways[0].slice() : zeroOf(roundOf());
  if (sameC(w.c, base)) return; hpush(w); w.c = base; w.fx = null; sfx.tick(); say(totalMsg(), "info");
}

/* ---- drawing ---- */
function layoutCols(bw, bh) {
  var pad = 44, gap = 9, cw = 132, x1 = pad + 6 * cw + 5 * gap, PX = x1 + 20, PW = bw - pad - PX, bandH = 104, bandY = bh - 34 - bandH;
  return { pad: pad, PW: PW, PX: PX, x0: pad, x1: x1, gap: gap, cw: cw, bandH: bandH, bandY: bandY, bodyTop: 96, bodyBot: bandY - 12 };
}
function drawCounters(g, x, y, W, H, n, col, fx) {   /* a pile from the floor up; the pitch shrinks until all n fit */
  var shown = Math.min(n, 360), p = 40, cols, i, e = fx ? anim(fx.t, 520) : null;
  while (p > 8) { if (Math.floor(W / p) * Math.floor(H / p) >= shown) break; p -= 2; }
  cols = Math.max(1, Math.floor(W / p));
  var ox = x + (W - Math.min(cols, shown) * p) / 2;
  for (i = 0; i < shown; i++) {
    var cx = ox + (i % cols) * p + p / 2, cy = y + H - Math.floor(i / cols) * p - p / 2, isNew = fx && e && i >= n - fx.n;
    el("circle", { cx: cx, cy: cy, r: p * 0.42, fill: col, stroke: "#fff", "stroke-width": 2, class: isNew ? "np-pop" : null, style: isNew ? e : null }, g);
  }
}
function tradeMark(g, gx, gy, col) {
  el("circle", { cx: gx, cy: gy, r: 15, fill: "#fff", stroke: C.hair, "stroke-width": 2.5, "pointer-events": "none" }, g);
  el("path", { d: "M" + (gx - 8) + " " + (gy - 5) + " h14 m-5 -5 l5 5 l-5 5 M" + (gx + 8) + " " + (gy + 6) + " h-14 m5 -5 l-5 5 l5 5", fill: "none", stroke: col, "stroke-width": 3, "stroke-linecap": "round", "stroke-linejoin": "round", "pointer-events": "none" }, g);
}
function drawBoard(g, bw, bh, r, w, id) {
  var L = layoutCols(bw, bh), c = w.c, tot = totalOf(c), ok = tot === r.t, d, p, x, i;
  var dr = w.drag && w.drag.m ? w.drag : null;
  CG = { L: L, cols: [] };
  for (d = 0; d < NP; d++) {
    p = NP - 1 - d; x = L.x0 + d * (L.cw + L.gap);
    var col = PC[p], tint = "#fff", dash = null;
    if (dr) {
      if (p === dr.p) dash = "10 9";
      else if (p === dr.p - 1 && c[dr.p] >= 1) tint = C.goodPale;
      else if (p === dr.p + 1) tint = c[dr.p] >= 10 ? C.goodPale : C.warmPale;
    }
    el("rect", { x: x, y: L.bodyTop, width: L.cw, height: L.bodyBot - L.bodyTop, rx: 20, fill: tint, stroke: col, "stroke-width": 3, "stroke-dasharray": dash }, g);
    var lab = lblOf(p);
    txt(g, lab, x + L.cw / 2, 80, { size: "micro", anchor: "middle", fill: col, weight: measure(lab, T.micro, BOLD) <= L.cw - 4 ? BOLD : REG });
    txt(g, String(c[p]), x + L.cw / 2, L.bodyTop + 46, { size: "prompt", anchor: "middle", fill: c[p] ? col : C.inkSoft });
    drawCounters(g, x + 10, L.bodyTop + 62, L.cw - 20, L.bodyBot - L.bodyTop - 72, c[p], col, w.fx && w.fx.p === p ? w.fx : null);
    CG.cols.push({ p: p, x: x, w: L.cw, cx: x + L.cw / 2, top: L.bodyTop, bot: L.bodyBot });
  }
  for (d = 0; d < NP - 1; d++) tradeMark(g, L.x0 + (d + 1) * (L.cw + L.gap) - L.gap / 2, L.bodyTop + 30, C.accent);
  /* the expression line, below the board, and Undo / Reset */
  var bw2 = L.x1 - L.x0 - 2 * 150 - 12 - 16, tl = packLines(c, bw2 - 32);
  el("rect", { x: L.x0, y: L.bandY, width: bw2, height: L.bandH, rx: 20, fill: "#fff", stroke: ok ? C.good : C.hair, "stroke-width": 3 }, g);
  if (!tl.length) txt(g, tr("exprEmpty"), L.x0 + 18, L.bandY + L.bandH / 2 + 11, { size: "micro", weight: REG, fill: C.inkSoft, maxw: bw2 - 36 });
  else tl.forEach(function (s, j) { txt(g, s, L.x0 + 18, L.bandY + (L.bandH - tl.length * 38) / 2 + 30 + j * 38, { size: "micro", weight: REG, fill: C.ink }); });
  var base = id === "way2" && w.ways.length ? w.ways[0] : zeroOf(r);
  bbtn(g, "undo", "Undo", L.x1 - 300 - 12, L.bandY, 150, L.bandH, tr("undo"), undo, { kind: "ghost", size: "label", disabled: S.closed || !w.hist.length });
  bbtn(g, "reset", "Reset", L.x1 - 150, L.bandY, 150, L.bandH, tr("reset"), resetBoard, { kind: "ghost", size: "label", disabled: S.closed || sameC(c, base) });
  /* the side panel: target, total, gap, presses (baselines are spaced for the font's full ascent + descent, or QA calls it a collision) */
  var PX = L.PX, PW = L.PW, by = 40, np = pressOf(c), gp = r.t - tot;
  el("rect", { x: PX, y: by, width: PW, height: 135, rx: 20, fill: ok ? C.goodPale : "#fff", stroke: ok ? C.good : C.hair, "stroke-width": 3 }, g);
  txt(g, tr("lblTarget"), PX + 20, by + 36, { size: "micro", weight: REG, fill: C.inkSoft });
  txt(g, fmtI(r.t), PX + PW - 20, by + 36, { size: "micro", anchor: "end", fill: C.ink });
  txt(g, tr("lblTotal"), PX + 20, by + 84, { size: "micro", weight: REG, fill: C.inkSoft });
  txt(g, fmtI(tot), PX + PW - 20, by + 84, { size: "prompt", anchor: "end", fill: ok ? C.goodDark : tot ? C.coralDark : C.inkSoft });
  txt(g, tr("pressesN", { n: np }), PX + 20, by + 124, { size: "micro", weight: REG, fill: C.ink, maxw: PW - 200 });
  if (ok) tickMark(g, PX + PW - 44, by + 116, 18, C.good);
  else if (tot > 0) txt(g, (gp > 0 ? "−" : "+") + fmtI(Math.abs(gp)), PX + PW - 20, by + 124, { size: "micro", anchor: "end", fill: C.coralDark });
  /* Ways Found */
  var ly = by + 135 + 8, lh = bh - 30 - ly, yy = ly + 78;
  el("rect", { x: PX, y: ly, width: PW, height: lh, rx: 20, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, tr("waysFound"), PX + 20, ly + 38, { size: "label", fill: C.ink, maxw: PW - 40 });
  if (!w.ways.length) txt(g, tr("noWays"), PX + 20, yy, { size: "micro", weight: REG, fill: C.inkSoft });
  w.ways.forEach(function (way, k) {
    var ls = packLines(way, PW - 40);
    txt(g, tr("wayN", { k: k + 1 }) + " · " + tr("pressesN", { n: pressOf(way) }), PX + 20, yy, { size: "micro", fill: C.accentDark, maxw: PW - 40 });
    ls.forEach(function (s, j) { txt(g, s, PX + 20, yy + 38 + j * 38, { size: "micro", weight: REG, fill: C.ink }); });
    yy += 38 + ls.length * 38 + 6;
  });
  /* way2 guide: until the first trade, show a trade example and ring the trade mark between its two columns (np-halo = 3 pulses, then it rests) */
  if (id === "way2" && !S.closed && w.ways.length === 1 && sameC(c, w.ways[0])) {
    var gq = breakAt(w.ways[0]), gd = NP - 1 - gq, gh = 100, gy = ly + lh - 12 - gh;
    el("circle", { cx: L.x0 + (gd + 1) * (L.cw + L.gap) - L.gap / 2, cy: L.bodyTop + 30, r: 24, fill: "none", stroke: C.accentLight, "stroke-width": 5, class: "np-halo", "pointer-events": "none" }, g);
    el("rect", { x: PX + 14, y: gy, width: PW - 28, height: gh, rx: 16, fill: C.accentPale, stroke: C.accent, "stroke-width": 3 }, g);
    txt(g, tr("gTry"), PX + 30, gy + 38, { size: "micro", fill: C.accentDark, maxw: PW - 60 });
    txt(g, "1 × " + fmtI(V[gq]) + " = 10 × " + fmtI(V[gq - 1]), PX + 30, gy + 78, { size: "micro", weight: REG, fill: C.ink, maxw: PW - 60 });
  }
  /* the drag handles go LAST, so nothing drawn after them can swallow a press */
  CG.cols.forEach(function (cl) {
    var h = grp(g, { "data-drag": "col" + cl.p });
    el("rect", { x: cl.x, y: 46, width: cl.w, height: L.bodyBot - 46, fill: "transparent" }, h);
  });
  if (dr) {
    el("circle", { cx: dr.x, cy: dr.y, r: 22, fill: PC[dr.p], stroke: "#fff", "stroke-width": 4, opacity: 0.92, "pointer-events": "none" }, g);
  }
}
function drawPick(g, bw, bh, r, w) {
  var rows = w.ways.slice(0, 2).map(function (x, k) { return [tr("wayN", { k: k + 1 }), x]; });
  if (!rows.length) rows = [[tr("nowW"), w.c]];
  var n = rows.length, rh = Math.min(230, (bh - 88 - (n - 1) * 12) / n), W = bw - 88;
  rows.forEach(function (row, k) {
    var y = 44 + k * (rh + 12), way = row[1], cnt = pressOf(way), ls = packLines(way, W - 48), i, p, j, dots = [];
    el("rect", { x: 44, y: y, width: W, height: rh, rx: 20, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    txt(g, row[0] + " · " + tr("pressesN", { n: cnt }), 68, y + 40, { size: "label", fill: C.accentDark, maxw: W - 48 });
    ls.forEach(function (s, q) { txt(g, s, 68, y + 40 + 40 + q * 38, { size: "micro", weight: REG, fill: C.ink }); });
    for (p = NP - 1; p >= 0; p--) for (j = 0; j < way[p]; j++) dots.push(PC[p]);
    var pitch = Math.max(6, Math.min(32, (W - 48) / Math.max(1, dots.length)));
    dots.forEach(function (cl, q) { el("circle", { cx: 68 + q * pitch + pitch / 2, cy: y + rh - 32, r: pitch * 0.38, fill: cl }, g); });
  });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { c: zeroOf(r), ways: [], hist: [], drag: null, fx: null }; },
  onStep: function (r, id, w) { w.hist = []; w.drag = null; w.fx = null; },
  task: function (r, id) {
    var t = fmtI(r.t);
    if (id === "way1") return tr(r.few ? "tWayF" : "tWay1", { t: t });
    if (id === "way2") return tr("tWay2", { t: t });
    return tr({ pickFew: "pFew", pickTotal: "pTotal", pickTrade: "pTrade" }[id]);
  },
  say: function (r, id) { return tr(id === "way1" ? "sayBuild" : id === "way2" ? "sayTrade" : "sayPick"); },
  ready: function (r, id, w) { return totalOf(w.c) > 0; },
  judge: function (r, id, w) {
    var tot = totalOf(w.c), gp = r.t - tot;
    if (tot !== r.t) return { kind: gp > 0 ? "short" : "over", g: Math.abs(gp) };
    if (id === "way1" && r.few && pressOf(w.c) > fewest(r)) return { kind: "many", n: pressOf(w.c) };   /* the first way is the quickest one: a gentle miss, two misses reveal */
    if (id === "way2" && w.ways.some(function (x) { return sameC(x, w.c); })) return { kind: "same" };
    w.ways.push(w.c.slice()); return null;
  },
  reveal: function (r, id, w) {
    if (id === "way1") { w.c = greedy(r.t); w.ways.push(w.c.slice()); }
    else if (id === "way2") { w.c = breakOnce(w.ways[0] || greedy(r.t)); w.ways.push(w.c.slice()); }
    w.fx = null; w.drag = null;
  },
  pick: function (r, id) {
    var w = S.w, a = w.ways[0] || w.c, b = w.ways[1] || w.c, ans, keys, o = function (k) { return tr(k); };
    if (id === "pickFew") { keys = ["oWay1", "oWay2", "oEqual"]; ans = pressOf(a) < pressOf(b) ? "oWay1" : pressOf(b) < pressOf(a) ? "oWay2" : "oEqual"; return { opts: keys.map(o), ans: tr(ans) }; }
    if (id === "pickTotal") { keys = ["oBigger", "oSameT", "oSmaller"]; ans = totalOf(a) === totalOf(b) ? "oSameT" : totalOf(b) > totalOf(a) ? "oBigger" : "oSmaller"; return { opts: keys.map(o), ans: tr(ans) }; }
    return { opts: ["o10", "o9", "o0"].map(o), ans: tr("o9") };
  },
  truth: function (r) { return fmtI(r.t) + " = " + exprSp(baseOf(r)); },
  msg: function (r, id, kind, j) {
    if (id === "way1" || id === "way2") {
      var np = pressOf(S.w.c);
      if (kind === "right") return id === "way1" ? tr("rWay", { n: np }) : tr("rWay2", { t: fmtI(r.t) });
      if (kind === "ans") return id === "way1" ? tr("ansWay", { n: np }) : tr("ansWay2");
      if (j && j.kind === "short") return tr("mShort", { g: fmtI(j.g), t: fmtI(r.t) });
      if (j && j.kind === "over") return tr("mOver", { g: fmtI(j.g), t: fmtI(r.t) });
      if (j && j.kind === "many") return tr("mMany", { n: j.n });
      return tr("mSame");
    }
    return kind === "right" ? tr("rPick") : kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id, w) {
    var t = { t: fmtI(r.t) };
    if (id === "way1") return [tr("hBig", t), tr("hUse"), r.few ? tr("hCount") : tr("hCheck", t)];
    if (id === "way2") return [tr("hGive"), tr("hDrag"), tr("hCheck", t)];
    if (id === "pickFew") return [tr("hFew1"), tr("hFew2")];
    if (id === "pickTotal") return [tr("hTot1"), tr("hTot2")];
    return [tr("hTr1"), tr("hTr2")];
  },
  working: function (r) {
    var c1 = baseOf(r), c2 = breakOnce(c1), pe = breakAt(c1), n1 = pressOf(c1), n2 = pressOf(c2), t = fmtI(r.t);
    return [t + " = " + exprSp(c1) + " → " + n1 + " " + tr("pressW"), tr("wTrade", { a: fmtI(V[pe]), b: fmtI(V[pe - 1]) }),
      exprSp(c2) + " → " + n2 + " " + tr("pressW"), tr("wSame", { t: t, d: n2 - n1 })];
  },
  snap: function (r, w, id) {
    var o = { target: r.t, counters: { "1": w.c[0], "10": w.c[1], "100": w.c[2], "1000": w.c[3], "10000": w.c[4], "100000": w.c[5] }, expression: exprSp(w.c), total: totalOf(w.c), pressCount: pressOf(w.c), waysFound: w.ways.length, cardIndex: S.i };
    return o;
  },
  solve: function (r, id, w) {
    if (id === "way1") w.c = greedy(r.t);
    else if (id === "way2") w.c = breakOnce(w.ways[0] || greedy(r.t));
  },
  wrong: function (r, id, w) {
    if (id === "way1") { w.c = greedy(r.t); w.c[0]++; }
    else if (id === "way2") w.c = (w.ways[0] || greedy(r.t)).slice();
  },
  introArt: function (g, x, y, w, h) {
    var i, k, cw = (w - 80) / 6;
    for (i = 0; i < 6; i++) {
      el("rect", { x: x + 40 + i * cw + 4, y: y + 50, width: cw - 8, height: h - 100, rx: 14, fill: "#fff", stroke: PC[5 - i], "stroke-width": 4 }, g);
      for (k = 0; k < (i % 3) + 2; k++) el("circle", { cx: x + 40 + i * cw + cw / 2, cy: y + h - 80 - k * 34, r: 14, fill: PC[5 - i] }, g);
    }
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), m = /^col(\d)$/.exec(name || "");
    if (id !== "way1" && id !== "way2") return;
    if (kind === "down") { if (m) w.drag = { p: +m[1], x: x, y: y, m: 0 }; }
    else if (kind === "move") { if (w.drag) { w.drag.x = x; w.drag.y = y; w.drag.m = moved ? 1 : 0; } }
    else {
      var dg = w.drag; w.drag = null;
      if (!dg || kind === "cancel") return;
      if (!moved) addCounter(dg.p); else tradeOp(dg.p, colAt(x, y));
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId();
    if (isPick(id)) drawPick(g, bw, bh, r, w);
    else drawBoard(g, bw, bh, r, w, id);
  },
  geo: function () { return { cols: CG.cols, c: S.w.c.slice(), ways: S.w.ways.length }; },
  pillKeys: {
    sayBuild: 0, sayTrade: 0, sayPick: 0,
    mMore: { s: "3,67,813", g: "3,67,813" }, mLess: { s: "3,67,813", g: "3,67,813" }, mMatch: { s: "3,67,813" },
    mBreak: { a: "1,00,000", b: "10,000" }, mBundle: { a: "1,00,000", b: "10,000" }, mNeedTen: { a: "1,00,000", b: "10,000" }, mSkip: { a: "1,00,000", b: "10,000" },
    mEmpty: 0, mFull: 0, rWay: { n: 99 }, rWay2: { t: "3,67,813" }, rPick: 0, mMany: { n: 99 },
    mShort: { g: "3,67,813", t: "3,67,813" }, mOver: { g: "3,67,813", t: "3,67,813" }, mSame: 0, missPick: 0,
    ansWay: { n: 99 }, ansWay2: 0, ansPick: 0,
    hBig: { t: "3,67,813" }, hUse: 0, hCount: 0, hGive: 0, hDrag: 0, hCheck: { t: "3,67,813" }, hFew1: 0, hFew2: 0, hTot1: 0, hTot2: 0, hTr1: 0, hTr2: 0
  }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "trading_board" });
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
