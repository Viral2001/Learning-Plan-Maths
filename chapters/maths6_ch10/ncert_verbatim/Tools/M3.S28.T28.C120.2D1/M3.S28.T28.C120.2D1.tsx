// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch10_viral_newtools/class6_ch10_token_board.html ("Token Board", M3.S28.T28.C120.2D1; the HTML's own id was class6_ch10_token_board).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S28.T28.C120.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Token Board board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Token Board"></svg>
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
/* Token Board · M3.S28.T28.C120.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 10 The Other Side of Zero.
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
var TOOL_ID = "M3.S28.T28.C120.2D1", DONE_ID = TOOL_ID + ".DONE";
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
  var g = grp(parent, { class: off && o.dim !== false ? "off" : "btn" }), face = scene.contains(parent) ? st.fill.replace("url(#g", "url(#s") : st.fill;
  el("rect", { class: "face", x: x, y: y, width: w, height: h, rx: o.r != null ? o.r : Math.min(h / 2, 26), fill: face, stroke: st.stroke, "stroke-width": o.kind === "ghost" || o.selected || o.kind === "good" || o.kind === "warm" ? 3 : 0 }, g);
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
  /* the board's own copies of the button gradients: a screenshot tool that serialises #scene on its own cannot see #ui's defs, and a button face
     filled with url(#gAccent) came out white with white text (educator report, C109). button() picks the s* copy for anything inside #scene. */
  [["sAccent", C.accentLight, C.accent], ["sPale", "#fff", C.accentPale]].forEach(function (d) {
    var lgr = el("linearGradient", { id: d[0], x1: 0, y1: 0, x2: 0, y2: 1 }, PATS.sd); el("stop", { offset: 0, "stop-color": d[1] }, lgr); el("stop", { offset: 1, "stop-color": d[2] }, lgr);
  });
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
  var hasBtn = !S.closed && !S.guide && !(ENG.noCheck && ENG.noCheck(r, id)), cw = 1472 - 40 - (hasBtn ? 250 : 0);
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
var SAVE_KEY = "ch10:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Token Board
// KEY: token_board
// PICS: hero_tokenboard

/* NCERT Ganita Prakash Grade 6 ch 10 (integers), "Adding with Tokens". Learning object: a green token (+1) and a red token (-1) cancel to zero,
   so a sum is what is LEFT after the zero pairs go. Round = one card. Cards 1-5: predict (pick) -> build + cancel pairs (work) -> type the total (total).
   Card 6 works backwards: show -3 with exactly five tokens (4 red + 1 green). Tokens are dragged from two endless trays, or tray tap + board tap. */
Object.assign(STR, {
  title: ["Token Board", "गोटी बोर्ड", "ટોકન બોર્ડ"],
  blurb: ["A green and a red token cancel. Find what is left.", "हरी और लाल गोटी मिलकर कट जाती हैं। जो बचे वह ढूँढो।", "લીલો અને લાલ ટોકન રદ થાય. જે બચે તે શોધો."],
  finishTitle: ["Sums made with tokens", "गोटियों से बने योग", "ટોકનથી બનેલા સરવાળા"],
  tPick: ["Predict the total of {c}.", "{c} के कुल का अनुमान लगाओ।", "{c} ના કુલનું અનુમાન લગાવો."],
  tWork: ["Show {c} with tokens. Then cancel pairs.", "{c} को गोटियों से दिखाओ। फिर जोड़ियाँ काटो।", "{c} ને ટોકનથી બતાવો. પછી જોડી રદ કરો."],
  tWork6: ["Show −3 with exactly 5 tokens. Cancel to check.", "ठीक 5 गोटियों से −3 दिखाओ। काटकर जाँचो।", "બરાબર 5 ટોકનથી −3 બતાવો. રદ કરીને ચકાસો."],
  tTotal: ["What is left? Type the total.", "क्या बचा? कुल लिखो।", "શું બચ્યું? કુલ લખો."],
  sPick: ["Think first. Pick the total.", "पहले सोचो। कुल चुनो।", "પહેલાં વિચારો. કુલ પસંદ કરો."],
  sWork: ["Drag tokens in. Cancel pairs.", "गोटियाँ डालो। जोड़ियाँ काटो।", "ટોકન મૂકો. જોડી રદ કરો."],
  sWork6: ["Build −3 from 5 tokens. Cancel to check.", "5 गोटियों से −3 बनाओ। काटकर जाँचो।", "5 ટોકનથી −3 બનાવો. રદ કરી તપાસો."],
  sTotal: ["Count what is left. Type the total.", "जो बचा गिनो। कुल लिखो।", "જે બચ્યું ગણો. કુલ લખો."],
  rPick: ["Good thinking! Now build it.", "बढ़िया सोच! अब बनाओ।", "સરસ વિચાર! હવે બનાવો."],
  mPick: ["Not quite. Look at the signs again.", "ठीक नहीं। चिह्न फिर देखो।", "બરાબર નથી. ચિહ્ન ફરી જુઓ."],
  aPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  rWork: ["Pairs cancelled! One colour is left.", "जोड़ियाँ कट गईं! एक रंग बचा।", "જોડી રદ થઈ! એક રંગ બચ્યો."],
  rWork0: ["Every pair cancelled! Nothing is left.", "हर जोड़ी कट गई! कुछ नहीं बचा।", "દરેક જોડી રદ થઈ! કંઈ ન બચ્યું."],
  rBuild: ["Yes! 1 green and 4 red make −3.", "हाँ! 1 हरी और 4 लाल से −3 बनता है।", "હા! 1 લીલો અને 4 લાલથી −3 બને."],
  mCount: ["You had {g} green, {r} red. Need {a}, {b}.", "तुम्हारी {g} हरी, {r} लाल थीं। चाहिए {a}, {b}।", "તમારા {g} લીલા, {r} લાલ હતા. જોઈએ {a}, {b}."],
  mBuild: ["Yours: {n} tokens, worth {v}. Need 5, −3.", "तुम्हारी: {n} गोटी, मान {v}। चाहिए 5, −3।", "તમારા: {n} ટોકન, કિંમત {v}. જોઈએ 5, −3."],
  aWork: ["The board is set. Pairs are cancelled.", "बोर्ड सज गया। जोड़ियाँ कट गईं।", "બોર્ડ ગોઠવાયું. જોડી રદ થઈ."],
  aBuild: ["1 green and 4 red make −3.", "1 हरी और 4 लाल से −3 बनता है।", "1 લીલો અને 4 લાલથી −3 બને."],
  rTotal: ["Right! The sum is {v}.", "सही! योग {v} है।", "સાચું! સરવાળો {v} છે."],
  mTotal: ["{n} {c} left. The colour gives the sign.", "{n} {c} बचीं। रंग से चिह्न मिलता है।", "{n} {c} બચ્યા. રંગથી ચિહ્ન મળે."],
  mTotal0: ["The board is empty. What is its value?", "बोर्ड खाली है। उसका मान क्या है?", "બોર્ડ ખાલી છે. તેની કિંમત શું?"],
  aTotal: ["The total is {v}.", "कुल {v} है।", "કુલ {v} છે."],
  cg: ["green", "हरी", "લીલા"], cr: ["red", "लाल", "લાલ"],
  hP1: ["What do a green and a red token make?", "हरी और लाल गोटी मिलकर क्या बनाती हैं?", "લીલો અને લાલ ટોકન મળીને શું બને?"],
  hP2: ["Pair each green with a red. Pairs make 0.", "हर हरी को लाल से जोड़ो। जोड़ी = 0।", "દરેક લીલાને લાલ સાથે જોડો. જોડી = 0."],
  hP3: ["Count the tokens with no partner.", "बिना साथी वाली गोटियाँ गिनो।", "જોડી વગરના ટોકન ગણો."],
  hW2: ["Pair them up. Press Cancel Pairs.", "जोड़ियाँ बनाओ। जोड़ी काटो दबाओ।", "જોડી બનાવો. જોડી રદ કરો દબાવો."],
  hW3: ["Drag {a} green and {b} red tokens in.", "{a} हरी और {b} लाल गोटियाँ डालो।", "{a} લીલા અને {b} લાલ ટોકન મૂકો."],
  hB2: ["Each pair cancels. Leave 3 red.", "हर जोड़ी कटती है। 3 लाल बचाओ।", "દરેક જોડી રદ થાય. 3 લાલ રાખો."],
  hB3: ["Use 4 red and 1 green. Then cancel.", "4 लाल और 1 हरी लो। फिर काटो।", "4 લાલ અને 1 લીલો લો. પછી રદ કરો."],
  hT1: ["Look at the tokens left on the board.", "बोर्ड पर बची गोटियाँ देखो।", "બોર્ડ પર બચેલા ટોકન જુઓ."],
  hT2: ["Which colour is left? Green +, red −.", "कौन-सा रंग बचा? हरा +, लाल −।", "કયો રંગ બચ્યો? લીલો +, લાલ −."],
  hT3: ["Count them. Type the sign and number.", "गिनो। चिह्न और संख्या लिखो।", "ગણો. ચિહ્ન અને સંખ્યા લખો."],
  wk1: ["A green and a red token make 0.", "एक हरी और एक लाल गोटी मिलकर 0 बनाती हैं।", "એક લીલો અને એક લાલ ટોકન મળીને 0 બને."],
  wk2: ["Take out the zero pairs. The rest is the sum.", "शून्य जोड़ियाँ हटाओ। जो बचे वही योग है।", "શૂન્ય જોડી કાઢો. જે બચે તે સરવાળો."],
  wk3: ["The colour left gives the sign.", "बचे रंग से चिह्न मिलता है।", "બચેલા રંગથી ચિહ્ન મળે."],
  wkB: ["1 green cancels 1 red. 3 red are left.", "1 हरी, 1 लाल को काटती है। 3 लाल बचीं।", "1 લીલો, 1 લાલને રદ કરે. 3 લાલ બચ્યા."],
  cancel: ["Cancel Pairs", "जोड़ी काटो", "જોડી રદ કરો"], clear: ["Clear board", "बोर्ड साफ़", "બોર્ડ સાફ"],
  trayG: ["+1 green", "+1 हरी", "+1 લીલો"], trayR: ["−1 red", "−1 लाल", "−1 લાલ"],
  cntG: ["Green {n}", "हरी {n}", "લીલા {n}"], cntR: ["Red {n}", "लाल {n}", "લાલ {n}"], cntZ: ["Zero pairs {n}", "शून्य जोड़ियाँ {n}", "શૂન્ય જોડી {n}"],
  mSelG: ["Green picked. Tap the board.", "हरी चुनी। बोर्ड पर दबाओ।", "લીલો પસંદ. બોર્ડ પર ટેપ કરો."],
  mSelR: ["Red picked. Tap the board.", "लाल चुनी। बोर्ड पर दबाओ।", "લાલ પસંદ. બોર્ડ પર ટેપ કરો."],
  mNoSel: ["Drag a token, or tap a tray first.", "गोटी खींचो, या पहले ट्रे दबाओ।", "ટોકન ખેંચો, કે પહેલાં ટ્રે દબાવો."],
  mDrop: ["Drop the token on the board.", "गोटी को बोर्ड पर छोड़ो।", "ટોકન બોર્ડ પર છોડો."],
  mFull: ["The board is full.", "बोर्ड भर गया है।", "બોર્ડ ભરાઈ ગયું છે."],
  mNoPair: ["Nothing to cancel. Need green and red.", "काटने को कुछ नहीं। हरी और लाल चाहिए।", "રદ કરવા કંઈ નથી. લીલો અને લાલ જોઈએ."],
  mCancel: ["A pair worth 0 is gone.", "0 मान वाली जोड़ी हट गई।", "0 કિંમતની જોડી ગઈ."],
  mCancelN: ["{n} pairs worth 0 are gone.", "0 मान वाली {n} जोड़ियाँ हट गईं।", "0 કિંમતની {n} જોડી ગઈ."],
  dropHere: ["Drag tokens here", "गोटियाँ यहाँ खींचो", "ટોકન અહીં ખેંચો"],
  gTitle: ["How to play", "कैसे खेलें", "કેવી રીતે રમવું"], gGo: ["Let's go", "चलो शुरू करें", "ચાલો શરૂ કરીએ"],
  g1: ["Drag a green or red token onto the board.", "हरी या लाल गोटी को बोर्ड पर खींचो।", "લીલો કે લાલ ટોકન બોર્ડ પર ખેંચો."],
  g2: ["Green sits on the left. Red sits on the right.", "हरी बाएँ बैठती है। लाल दाएँ।", "લીલો ડાબે બેસે. લાલ જમણે."],
  g3: ["Press Cancel Pairs once. Every pair goes.", "जोड़ी काटो एक बार दबाओ। सारी जोड़ियाँ कटेंगी।", "જોડી રદ કરો એક વાર દબાવો. બધી જોડી જશે."],
  g4: ["What is left is the total. Press Check.", "जो बचे वही कुल है। जाँचें दबाओ।", "જે બચે તે કુલ છે. તપાસો દબાવો."],
  mCleared: ["Board cleared.", "बोर्ड साफ़ हो गया।", "બોર્ડ સાફ થયું."],
  mDigits: ["Two digits are enough.", "दो अंक काफ़ी हैं।", "બે અંક પૂરતા છે."],
  legG: ["green = +1", "हरी = +1", "લીલો = +1"], legR: ["red = −1", "लाल = −1", "લાલ = −1"],
  signKey: ["sign", "चिह्न", "ચિહ્ન"]
});

/* G / R = how many green / red tokens the card puts on the board; ans = G - R. build = the backwards card (parts shown only once solved). */
var RR = [
  { parts: [5, -3], opts: ["+8", "+2", "−2"] },
  { parts: [4, -7], opts: ["−3", "+3", "+11"] },
  { parts: [-6, 6], opts: ["+12", "0", "+6"] },
  { parts: [-5, -2], opts: ["+7", "−3", "−7"] },
  { parts: [8, -3, -4], opts: ["−1", "+15", "+1"] },
  { build: true, parts: [1, -4], ans: -3 }
];
RR.forEach(function (r) {
  r.G = 0; r.R = 0; r.parts.forEach(function (p) { if (p > 0) r.G += p; else r.R -= p; });
  r.ans = r.G - r.R; r.steps = r.build ? ["work", "total"] : ["pick", "work", "total"];
});
function sv(n) { return n > 0 ? "+" + n : n < 0 ? "−" + (-n) : "0"; }
function expr(r) { return r.parts.map(function (p) { return "(" + sv(p) + ")"; }).join(" + "); }
var GREEN = "#2E8540", RED = "#D0342C", REDPALE = "#FBE3E0", REDDARK = "#8F1D18", BG = { g: "#EEF7EF", r: "#FCEFEC" };
var CAP = { cols: 4, rows: 4, cap: 16, p: 84, cx: 0, top: 0, gap: 14 }, BRD = { x: 0, y: 0, w: 0, h: 0 }, TRAY = { g: null, r: null };
function layoutBoard(bx, by, bwid, bhei) {
  var hw = bwid / 2, k = 0, ps = [84, 76, 68, 60, 52, 46], p, cols, rows;
  for (; k < ps.length; k++) { p = ps[k]; cols = Math.floor((hw - CAP.gap - 12) / p); rows = Math.floor((bhei - 28) / p); if (cols * rows >= 12) break; }
  CAP.p = p; CAP.cols = Math.max(1, cols); CAP.rows = Math.max(1, rows); CAP.cap = CAP.cols * CAP.rows; CAP.cx = bx + hw; CAP.top = by;
  BRD = { x: bx, y: by, w: bwid, h: bhei };
}
function slot(i, c) {
  var row = Math.floor(i / CAP.cols), col = i % CAP.cols, off = CAP.gap + (col + 0.5) * CAP.p;
  return [c === "g" ? CAP.cx - off : CAP.cx + off, CAP.top + 14 + (row + 0.5) * CAP.p];
}
function tok(g, cx, cy, r, c, ghost) {   /* a token: coloured disc + a drawn + or − sign, so the two kinds differ without colour */
  var col = ghost ? "#C9CFD8" : c === "g" ? GREEN : RED, ink = ghost ? "#9AA3B0" : "#fff", s = r * 0.46, q = grp(g, {});
  el("circle", { cx: cx, cy: cy, r: r, fill: ghost ? "#EEF1F5" : col, stroke: ghost ? col : "#fff", "stroke-width": ghost ? 3 : 4, "stroke-dasharray": ghost ? "5 6" : null }, q);
  el("path", { d: "M" + (cx - s) + " " + cy + " h" + 2 * s + (c === "g" ? " M" + cx + " " + (cy - s) + " v" + 2 * s : ""), stroke: ink, "stroke-width": Math.max(5, r * 0.22), "stroke-linecap": "round", fill: "none" }, q);
  return q;
}
function drawBoard(g, x, y, w, h, wk, o) {
  o = o || {}; layoutBoard(x, y, w, h);
  el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  el("path", { d: "M" + x + " " + (y + 22) + " a22 22 0 0 1 22 -22 h" + (w / 2 - 22) + " v" + h + " h" + (-(w / 2 - 22)) + " a22 22 0 0 1 -22 -22 z", fill: BG.g }, g);
  el("path", { d: "M" + (x + w) + " " + (y + 22) + " a22 22 0 0 0 -22 -22 h" + (-(w / 2 - 22)) + " v" + h + " h" + (w / 2 - 22) + " a22 22 0 0 0 22 -22 z", fill: BG.r }, g);
  el("line", { x1: CAP.cx, x2: CAP.cx, y1: y + 14, y2: y + h - 14, stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "4 10" }, g);
  var ng = Math.min(wk.g, CAP.cap), nr = Math.min(wk.r, CAP.cap), pairs = Math.min(ng, nr), i, m = Math.max(ng, nr);
  if (o.ghosts && wk.cg) {   /* a solved card: the zero pairs that went, shaded where the next free places are */
    for (i = 0; i < wk.cg && m + i < CAP.cap; i++) { gline(g, slot(m + i, "g"), slot(m + i, "r"), "#C9CFD8", 3, "6 10"); }
    for (i = 0; i < wk.cg && m + i < CAP.cap; i++) { var a = slot(m + i, "g"), b = slot(m + i, "r"); tok(g, a[0], a[1], CAP.p * 0.36, "g", true); tok(g, b[0], b[1], CAP.p * 0.36, "r", true); }
  }
  var ca = cxInfo(wk);
  if (ca) drawCancelAnim(g, ca);
  else {
    for (i = 0; i < pairs; i++) gline(g, slot(i, "g"), slot(i, "r"), C.ink, 5, "8 9");   /* a dashed link joins every green to its red partner */
    ["g", "r"].forEach(function (c) {
      for (var j = 0; j < (c === "g" ? ng : nr); j++) {
        var p = slot(j, c), t = tok(g, p[0], p[1], CAP.p * 0.36, c, false), an = wk.pl && wk.pl.c === c && wk.pl.i === j ? anim(wk.pl.t0, 500) : null;
        if (an) { t.setAttribute("class", "np-pop"); t.setAttribute("style", an); }
      }
    });
  }
  if (o.next && wk[o.next] < CAP.cap) { var nx = slot(wk[o.next], o.next); tok(g, nx[0], nx[1], CAP.p * 0.36, o.next, true); }   /* the picked token's landing place */
  if (o.hint && wk.g + wk.r + wk.cg === 0 && !o.next) chip(g, CAP.cx, y + h / 2, tr("dropHere"), { size: "micro", h: 56, fill: "#fff", stroke: C.hair, ink: C.inkSoft });
  /* readouts under the board */
  var cy = y + h + 12 + 24, wq = w / 4;
  chip(g, x + wq, cy, tr("cntG", { n: wk.g }), { size: "micro", fill: C.goodPale, stroke: GREEN, ink: C.goodDark });
  chip(g, x + w / 2, cy, tr("cntZ", { n: wk.cg }), { size: "micro" });
  chip(g, x + 3 * wq, cy, tr("cntR", { n: wk.r }), { size: "micro", fill: REDPALE, stroke: RED, ink: REDDARK });
}
function drawTrays(g, x, y, w, h, wk) {
  var th = (h - 16) / 2, r = Math.min(44, th * 0.26), hs = [];
  [["g", 0, "trayG"], ["r", 1, "trayR"]].forEach(function (d) {
    var c = d[0], ty = y + d[1] * (th + 16), on = wk.sel === c, cx = x + w / 2, cy = ty + th * 0.4;
    el("rect", { x: x, y: ty, width: w, height: th, rx: 24, fill: c === "g" ? BG.g : BG.r, stroke: on ? C.accent : (c === "g" ? GREEN : RED), "stroke-width": on ? 7 : 3 }, g);
    tok(g, cx, cy, r, c, false);
    txt(g, tr(d[2]), cx, ty + th - 26, { size: "micro", anchor: "middle", fill: c === "g" ? C.goodDark : REDDARK, maxw: w - 16 });
    TRAY[c] = [cx, cy]; hs.push([c, x, ty, w, th, cx, cy]);
  });
  return hs;
}
function trayHandles(g, hs) {   /* LAST, so nothing drawn later sits on top of the press */
  hs.forEach(function (d) {
    var h = grp(g, { "data-drag": d[0] === "g" ? "tg" : "tr" });
    el("rect", { x: d[1], y: d[2], width: d[3], height: d[4], fill: "transparent" }, h);
    el("circle", { cx: d[5], cy: d[6], r: 56, fill: "transparent" }, h);
  });
}
function entryStr(wk) { return (wk.sg === "-" ? "−" : wk.sg === "+" ? "+" : "") + (wk.dg || ""); }
function entryVal(wk) { var v = parseInt(wk.dg || "0", 10); return wk.sg === "-" ? -v : v; }
function typeDigit(d) { var wk = S.w; if (S.closed) return; if (wk.dg.length >= 2) { softMiss(tr("mDigits")); return; } wk.dg = wk.dg === "0" ? String(d) : wk.dg + d; sfx.tick(); }
function typeSign(s) { var wk = S.w; if (S.closed) return; wk.sg = s; sfx.tick(); }
function delKey() { var wk = S.w; if (S.closed) return; if (wk.dg) wk.dg = wk.dg.slice(0, -1); else wk.sg = ""; sfx.tick(); }
function drawKeypad(g, x, y, wk) {   /* digits 1-5 / 6-9,0, then the answer box, + − and delete; every key is 104 wide */
  var kw = 104, gp = 8, off = S.closed, ry = y + 2 * (kw + gp), dg = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0], ew = 552 - 3 * (kw + gp);
  dg.forEach(function (d, j) { bbtn(g, "k" + d, String(d), x + (j % 5) * (kw + gp), y + Math.floor(j / 5) * (kw + gp), kw, kw, String(d), function () { typeDigit(d); }, { kind: "ghost", size: "xl", disabled: off }); });
  el("rect", { x: x, y: ry, width: ew, height: kw, rx: 26, fill: "#fff", stroke: S.closed ? C.good : C.accent, "stroke-width": 4 }, g);
  var es = entryStr(wk);
  if (es) txt(g, es, x + ew / 2, ry + kw / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink, maxw: ew - 16 });
  else el("line", { x1: x + ew / 2 - 26, x2: x + ew / 2 + 26, y1: ry + kw / 2 + 18, y2: ry + kw / 2 + 18, stroke: C.hair, "stroke-width": 6, "stroke-linecap": "round" }, g);
  var bx = x + ew + gp;
  bbtn(g, "kplus", "plus", bx, ry, kw, kw, "+", function () { typeSign("+"); }, { kind: wk.sg === "+" ? "selected" : "ghost", selected: wk.sg === "+", size: "xl", disabled: off, dim: false });
  bbtn(g, "kminus", "minus", bx + kw + gp, ry, kw, kw, "−", function () { typeSign("-"); }, { kind: "ghost", selected: wk.sg === "-", size: "xl", disabled: off, dim: false });
  var dl = bbtn(g, "kdel", "delete", bx + 2 * (kw + gp), ry, kw, kw, null, delKey, { kind: "ghost", disabled: off || (!wk.dg && !wk.sg) });
  var cx = bx + 2 * (kw + gp) + kw / 2, cy = ry + kw / 2;
  el("path", { d: "M" + (cx + 26) + " " + (cy - 18) + " h-34 l-24 18 l24 18 h34 z", fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linejoin": "round" }, dl);
  el("path", { d: "M" + (cx - 2) + " " + (cy - 8) + " l16 16 M" + (cx + 14) + " " + (cy - 8) + " l-16 16", stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round" }, dl);
}
function inBoard(x, y) { return x >= BRD.x && x <= BRD.x + BRD.w && y >= BRD.y && y <= BRD.y + BRD.h; }
function toggleSel(c) { var wk = S.w; wk.sel = wk.sel === c ? "" : c; sfx.tick(); say(wk.sel ? tr(c === "g" ? "mSelG" : "mSelR") : stageSay(), "info"); }
function place(c) {
  var wk = S.w; if (wk[c] >= CAP.cap) { softMiss(tr("mFull")); return; }
  wk[c]++; wk.pl = { c: c, i: wk[c] - 1, t0: now() }; sfx.pop(); tween(560);
  if (S.pill.kind !== "info") say(stageSay(), "info");
}
/* One press of Cancel Pairs cancels EVERY green-red pair, in one animation (educator, C109: it must not take 2-3 presses). The state is final the moment
   the button is pressed; wk.fl keeps the board as it was (g0, r0) so the animation can be drawn from it: each pair slides to the centre line, makes a 0,
   fades, and the tokens that had no partner slide along to close the gap. */
var CX = { STAG: 90, MEET: 420, FADE: 300, HOLD: 250, SLIDE: 450 };
function cxTimes(m) { var st = Math.min(CX.STAG, 700 / Math.max(1, m)), sl0 = (m - 1) * st + CX.MEET + 100; return { st: st, sl0: sl0, dur: Math.max(sl0 + CX.SLIDE, (m - 1) * st + CX.MEET + CX.FADE + CX.HOLD) }; }
function cancelPair() {
  var wk = S.w, m = Math.min(wk.g, wk.r); if (S.closed) return;
  if (m < 1) { softMiss(tr("mNoPair")); return; }
  wk.fl = { m: m, g0: wk.g, r0: wk.r, t0: now() }; wk.g -= m; wk.r -= m; wk.cg += m; wk.pl = null; wk.sel = "";
  sfx.fold(); say(m === 1 ? tr("mCancel") : tr("mCancelN", { n: m }), "info"); tween(cxTimes(m).dur + 60);
}
function cxInfo(wk) { var f = wk.fl; if (!f || !f.m) return null; var tm = cxTimes(f.m), t = now() - f.t0; return t >= 0 && t < tm.dur ? { f: f, t: t, st: tm.st, sl0: tm.sl0 } : null; }
function drawCancelAnim(g, a) {
  var f = a.f, R0 = CAP.p * 0.36, i, p, q, e;
  ["g", "r"].forEach(function (c) {   /* the tokens with no partner: they wait, then close the gap */
    for (var j = f.m; j < (c === "g" ? f.g0 : f.r0); j++) {
      p = slot(j, c); q = slot(j - f.m, c); e = ease((a.t - a.sl0) / CX.SLIDE);
      tok(g, p[0] + (q[0] - p[0]) * e, p[1] + (q[1] - p[1]) * e, R0, c, false);
    }
  });
  for (i = 0; i < f.m; i++) {
    var lt = a.t - i * a.st, ga = slot(i, "g"), ra = slot(i, "r"), cy = ga[1];
    if (lt < 0) { gline(g, ga, ra, C.ink, 5, "8 9"); tok(g, ga[0], cy, R0, "g", false); tok(g, ra[0], cy, R0, "r", false); continue; }
    var e1 = ease(lt / CX.MEET), gx = ga[0] + (CAP.cx - R0 * 0.95 - ga[0]) * e1, rx = ra[0] + (CAP.cx + R0 * 0.95 - ra[0]) * e1;
    if (lt < CX.MEET + CX.FADE) {
      var e2 = clampN((lt - CX.MEET) / CX.FADE, 0, 1), pg = grp(g, { opacity: 1 - e2 * 0.9 }), rr = R0 * (1 - 0.35 * e2);
      tok(pg, gx, cy, rr, "g", false); tok(pg, rx, cy, rr, "r", false);
    }
    if (lt > CX.MEET * 0.85 && lt < CX.MEET + CX.FADE + CX.HOLD) {   /* the pair is worth 0: a gold ring and a 0 where they met */
      var e3 = clampN((lt - CX.MEET * 0.85) / (CX.FADE + CX.HOLD + CX.MEET * 0.15), 0, 1);
      el("circle", { cx: CAP.cx, cy: cy, r: R0 * (1 + 1.1 * e3), fill: "none", stroke: C.star, "stroke-width": 6, opacity: 1 - e3 }, g);
      var zg = grp(g, { opacity: e3 < 0.7 ? 1 : 1 - (e3 - 0.7) / 0.3 }); chip(zg, CAP.cx, cy, "0", { size: "micro", minw: 60, h: 46, stroke: C.star });
    }
  }
}
function clearBoard() { var wk = S.w; if (S.closed) return; wk.g = 0; wk.r = 0; wk.cg = 0; wk.fl = null; wk.pl = null; wk.sel = ""; wk.drag = null; sfx.tick(); say(tr("mCleared"), "info"); }
function finalBoard(r, wk) { wk.g = Math.max(0, r.G - r.R); wk.r = Math.max(0, r.R - r.G); wk.cg = Math.min(r.G, r.R); wk.fl = null; wk.pl = null; wk.drag = null; }
function leftover(wk) { return wk.g > 0 ? { n: wk.g, c: "cg" } : wk.r > 0 ? { n: wk.r, c: "cr" } : null; }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function () { R.guideSeen.i = 1; return { g: 0, r: 0, cg: 0, sel: "", drag: null, pl: null, fl: null, sg: "", dg: "" }; },
  task: function (r, id) {
    if (id === "pick") return tr("tPick", { c: expr(r) });
    if (id === "work") return r.build ? tr("tWork6") : tr("tWork", { c: expr(r) });
    return tr("tTotal");
  },
  say: function (r, id) { return id === "pick" ? tr("sPick") : id === "work" ? tr(r.build ? "sWork6" : "sWork") : tr("sTotal"); },
  ready: function (r, id, w) {
    if (id === "work") return Math.min(w.g, w.r) === 0 && w.g + w.r + w.cg > 0;   /* cancel until one colour is gone */
    return w.dg !== "";
  },
  judge: function (r, id, w) {
    if (id === "work") {
      var gg = w.g + w.cg, rr = w.r + w.cg;
      if (gg === r.G && rr === r.R) return null;
      return r.build ? { kind: "build", n: gg + rr, v: gg - rr } : { kind: "count", g: gg, r: rr };
    }
    if (entryVal(w) === r.ans) return null;
    return { kind: "total", left: leftover(w) };
  },
  reveal: function (r, id, w) {
    if (id === "work") finalBoard(r, w);
    if (id === "total") { w.sg = r.ans < 0 ? "-" : r.ans > 0 ? "+" : ""; w.dg = String(Math.abs(r.ans)); }
  },
  pick: function (r) { return { opts: r.opts.slice(), ans: sv(r.ans) }; },
  truth: function (r) { return sv(r.ans); },
  msg: function (r, id, kind, j) {
    if (id === "pick") return kind === "right" ? tr("rPick") : kind === "ans" ? tr("aPick") : tr("mPick");
    if (id === "work") {
      if (kind === "right") return r.build ? tr("rBuild") : S.w.g + S.w.r === 0 ? tr("rWork0") : tr("rWork");
      if (kind === "ans") return tr(r.build ? "aBuild" : "aWork");
      return r.build ? tr("mBuild", { n: j.n, v: sv(j.v) }) : tr("mCount", { g: j.g, r: j.r, a: r.G, b: r.R });
    }
    if (kind === "right") return tr("rTotal", { v: sv(r.ans) });
    if (kind === "ans") return tr("aTotal", { v: sv(r.ans) });
    return j && j.left ? tr("mTotal", { n: j.left.n, c: tr(j.left.c) }) : tr("mTotal0");
  },
  hints: function (r, id) {
    if (id === "total") return [tr("hT1"), tr("hT2"), tr("hT3")];
    if (id === "work" && r.build) return [tr("hP1"), tr("hB2"), tr("hB3")];
    if (id === "work") return [tr("hP1"), tr("hW2"), tr("hW3", { a: r.G, b: r.R })];
    return [tr("hP1"), tr("hP2"), tr("hP3")];
  },
  working: function (r) { return [r.build ? tr("wkB") : expr(r) + " = " + sv(r.ans), tr("wk1"), tr("wk2"), tr("wk3")]; },
  snap: function (r, w, id) { return { greenCount: w.g, redCount: w.r, pairsCancelled: w.cg, answer: entryStr(w), cardIndex: S.i }; },
  solve: function (r, id, w) {
    if (id === "work") finalBoard(r, w);
    if (id === "total") this.reveal(r, id, w);
  },
  wrong: function (r, id, w) {
    if (id === "work") { w.g = 1; w.r = 0; w.cg = 0; }
    if (id === "total") { w.sg = "+"; w.dg = "9"; }
  },
  onStep: function (r, id, w) { if (id === "work" && !R.guideSeen.wk) { R.guideSeen.wk = 1; S.guide = "wk"; } },   /* the board opens behind "How to play", the first time */
  guideKey: function () { return stepId() === "work" ? "wk" : "i"; },
  guide: function () { return [{ pic: "drag", t: tr("g1") }, { pic: "sides", t: tr("g2") }, { pic: "cancel", t: tr("g3") }, { pic: "check", t: tr("g4") }]; },
  guideArt: function (g, pic, cx, cy) {
    var R1 = 20;
    if (pic === "drag") {   /* a tray, an arrow, the board with a token in it */
      el("rect", { x: cx - 120, y: cy - 30, width: 64, height: 60, rx: 12, fill: BG.g, stroke: GREEN, "stroke-width": 3 }, g); tok(g, cx - 88, cy, R1, "g", false);
      el("path", { d: "M" + (cx - 44) + " " + cy + " h36 m-12 -12 l12 12 l-12 12", fill: "none", stroke: C.accent, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      el("rect", { x: cx + 8, y: cy - 30, width: 112, height: 60, rx: 12, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g); tok(g, cx + 64, cy, R1, "g", false);
    } else if (pic === "sides") {   /* green half, red half */
      el("rect", { x: cx - 120, y: cy - 30, width: 120, height: 60, rx: 12, fill: BG.g, stroke: C.hair, "stroke-width": 3 }, g);
      el("rect", { x: cx, y: cy - 30, width: 120, height: 60, rx: 12, fill: BG.r, stroke: C.hair, "stroke-width": 3 }, g);
      tok(g, cx - 60, cy, R1, "g", false); tok(g, cx + 60, cy, R1, "r", false);
    } else if (pic === "cancel") {   /* a green and a red make a 0 */
      tok(g, cx - 108, cy, R1, "g", false); tok(g, cx - 62, cy, R1, "r", false);
      el("path", { d: "M" + (cx - 20) + " " + cy + " h40 m-14 -14 l14 14 l-14 14", fill: "none", stroke: C.accent, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      chip(g, cx + 90, cy, "0", { size: "micro", minw: 66, h: 52, stroke: C.star });
    } else {   /* the Check button and a tick */
      el("rect", { x: cx - 112, y: cy - 30, width: 150, height: 60, rx: 30, fill: "url(#gAccent)" }, g); txt(g, tr("check"), cx - 37, cy + 11, { size: "micro", anchor: "middle", fill: "#fff", maxw: 130 });
      el("circle", { cx: cx + 84, cy: cy, r: 28, fill: C.good }, g); tickMark(g, cx + 84, cy + 2, 26, "#fff");
    }
  },
  introArt: function (g, x, y, w, h) { tok(g, x + w / 2 - 60, y + h / 2, 48, "g", false); tok(g, x + w / 2 + 60, y + h / 2, 48, "r", false); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w; if (stepId() !== "work") return;
    if (kind === "down") { if (name === "tg" || name === "tr") w.drag = { c: name === "tg" ? "g" : "r", x: x, y: y, live: false }; return; }
    if (kind === "move") { if (w.drag) { w.drag.x = x; w.drag.y = y; w.drag.live = !!moved; } return; }
    if (kind === "cancel") { w.drag = null; return; }
    var d = w.drag; w.drag = null;
    if (d) { if (moved) { if (inBoard(x, y)) place(d.c); else say(tr("mDrop"), "info"); } else toggleSel(d.c); return; }
    if (!moved && name === "" && inBoard(x, y)) { if (w.sel) place(w.sel); else say(tr("mNoSel"), "info"); }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), wk = S.w, id = stepId(), ay = 44, ah = bh - 26 - ay, boardH = ah - 62, hs = null;
    if (id === "pick") {   /* the card, large, and what the two colours are worth */
      var ex = expr(r);
      txt(g, ex, bw / 2, bh * 0.34, { size: "display", anchor: "middle", fill: C.ink, maxw: bw - 100, sizes: ["display", "xl", "prompt"] });
      txt(g, "= ?", bw / 2, bh * 0.34 + 96, { size: "display", anchor: "middle", fill: C.inkSoft });
      var ly = bh - 90, lx = bw / 2 - 250;
      tok(g, lx, ly, 34, "g", false); txt(g, tr("legG"), lx + 52, ly + 11, { size: "label", fill: C.goodDark, maxw: 200 });
      tok(g, lx + 300, ly, 34, "r", false); txt(g, tr("legR"), lx + 352, ly + 11, { size: "label", fill: REDDARK, maxw: 200 });
      return;
    }
    if (id === "work") {
      var tw = 210, px = bw - 44 - 330, bx = 44 + tw + 26;
      drawBoard(g, bx, ay, px - 26 - bx, boardH, wk, { next: wk.drag && wk.drag.live ? wk.drag.c : wk.sel, hint: true });
      hs = drawTrays(g, 44, ay, tw, ah, wk);
      bbtn(g, "cancel", "Cancel Pairs", px, ay, 330, 104, tr("cancel"), cancelPair, { kind: "primary", size: "prompt", disabled: S.closed });
      bbtn(g, "clear", "Clear board", px, ay + 118, 330, 104, tr("clear"), clearBoard, { kind: "ghost", size: "prompt", disabled: S.closed || (!wk.g && !wk.r && !wk.cg) });
      if (wk.drag && wk.drag.live) { var gh = tok(g, wk.drag.x, wk.drag.y, CAP.p * 0.4, wk.drag.c, false); gh.setAttribute("opacity", 0.85); gh.setAttribute("pointer-events", "none"); }
      trayHandles(g, hs);   /* the grab targets go LAST */
      return;
    }
    var kx = bw - 44 - 552;
    drawBoard(g, 44, ay, kx - 28 - 44, boardH, wk, { ghosts: S.closed });
    drawKeypad(g, kx, ay, wk);
    var sy = ay + 3 * 104 + 2 * 8 + 18;
    if (S.closed) {
      el("rect", { x: kx, y: sy, width: 552, height: 76, rx: 24, fill: C.goodPale, stroke: C.good, "stroke-width": 3 }, g);
      txt(g, expr(r) + " = " + sv(r.ans), kx + 276, sy + 76 / 2 + 11, { size: "label", anchor: "middle", fill: C.goodDark, maxw: 520 });
    }
  },
  geo: function () { var w = S.w; return { board: BRD, cap: CAP.cap, tray: TRAY, g: w.g, r: w.r, cg: w.cg, sel: w.sel }; },
  pillKeys: { sPick: 0, sWork: 0, sWork6: 0, sTotal: 0, rPick: 0, mPick: 0, aPick: 0, rWork: 0, rWork0: 0, rBuild: 0,
    mCount: { g: 10, r: 10, a: 10, b: 10 }, mBuild: { n: 25, v: "−10" }, aWork: 0, aBuild: 0, rTotal: { v: "−10" }, mTotal: { n: 15, c: "green" }, mTotal0: 0, aTotal: { v: "−10" },
    hP1: 0, hP2: 0, hP3: 0, hW2: 0, hW3: { a: 8, b: 7 }, hB2: 0, hB3: 0, hT1: 0, hT2: 0, hT3: 0,
    mCancelN: { n: 10 }, dropHere: 0, mSelG: 0, mSelR: 0, mNoSel: 0, mDrop: 0, mFull: 0, mNoPair: 0, mCancel: 0, mCleared: 0, mDigits: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "token_board" });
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
