// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch7_viral_newtools/class8_ch3_egyptian_symbol_board.html ("Egyptian Symbol Board", M2.S10.T10.C64.2D1; the HTML's own id was class8_ch3_egyptian_symbol_board).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S10.T10.C64.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Egyptian Symbol Board board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Egyptian Symbol Board"></svg>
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
/* Egyptian Symbol Board · M2.S10.T10.C64.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 3 A Story of Numbers.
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
var TOOL_ID = "M2.S10.T10.C64.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Egyptian Symbol Board
// KEY: egyptian_symbol_board
// PICS: hero_egyptian

/* NCERT Ganita Prakash Grade 8 ch 3 "A Story of Numbers", the Egyptian system: landmarks that are powers of ten.
   Learning object: an Egyptian numeral is a COUNT of each landmark symbol (stroke 1, heel 10, coil 100, lotus 1000, finger 10000).
   The child drags symbols into a strip, reads the count under each, trades ten of one for one of the next, and adds values to read a numeral.
   Every symbol is drawn in code (symDraw); every number on the board is computed from the strip. */
Object.assign(STR, {
  title: ["Egyptian Symbol Board", "मिस्र चिह्न पटल", "ઇજિપ્તી ચિહ્ન પટ"],
  blurb: ["Drop symbols. Trade ten for one. Make the number.", "चिह्न रखो। दस के बदले एक लो। संख्या बनाओ।", "ચિહ્નો મૂકો. દસના બદલે એક લો. સંખ્યા બનાવો."],
  finishTitle: ["Numbers in Egyptian symbols", "मिस्र के चिह्नों में संख्याएँ", "ઇજિપ્તી ચિહ્નોમાં સંખ્યાઓ"],
  nStroke: ["Stroke", "खड़ी रेखा", "ઊભી લીટી"], nHeel: ["Heel", "एड़ी", "એડી"], nCoil: ["Coil", "कुंडली", "ગૂંચળું"], nLotus: ["Lotus", "कमल", "કમળ"], nFinger: ["Finger", "उँगली", "આંગળી"],
  dropHere: ["Drop symbols here", "चिह्न यहाँ रखो", "ચિહ્નો અહીં મૂકો"], total: ["Total", "कुल", "કુલ"],
  tradeBtn: ["Trade 10 for 1", "10 के बदले 1", "10 ના બદલે 1"],
  tDraw: ["Draw {n} with Egyptian symbols.", "{n} को मिस्र के चिह्नों से बनाओ।", "{n} ને ઇજિપ્તી ચિહ્નોથી દોરો."],
  tRead: ["Add up the values. Type the total.", "मान जोड़ो। कुल लिखो।", "કિંમતો ઉમેરો. કુલ લખો."],
  tTrade: ["Drop 12 heels. Trade until none shows 10.", "12 एड़ियाँ रखो। जब तक 10 न रहें, बदलते जाओ।", "12 એડી મૂકો. 10 ન રહે ત્યાં સુધી બદલતા જાઓ."],
  tCoils: ["How many coils will {n} need?", "{n} के लिए कितनी कुंडलियाँ चाहिए?", "{n} માટે કેટલાં ગૂંચળાં જોઈએ?"],
  tTimes: ["Which symbol is drawn {c} times?", "कौन-सा चिह्न {c} बार बना है?", "કયું ચિહ્ન {c} વાર દોરાયું છે?"],
  tNone: ["In {n}, which landmark has no symbols?", "{n} में किस पड़ाव का कोई चिह्न नहीं है?", "{n} માં કયા પડાવનું કોઈ ચિહ્ન નથી?"],
  tMost: ["What is the most times one symbol is drawn?", "एक चिह्न अधिकतम कितनी बार बना है?", "એક ચિહ્ન વધુમાં વધુ કેટલી વાર દોરાયું છે?"],
  tBiggest: ["Which symbol adds the most to the total?", "कुल में सबसे ज़्यादा कौन-सा चिह्न जोड़ता है?", "કુલમાં સૌથી વધુ કયું ચિહ્ન ઉમેરે છે?"],
  tLeft: ["What number is left on the board?", "बोर्ड पर कौन-सी संख्या बची है?", "બોર્ડ પર કઈ સંખ્યા બાકી છે?"],
  sayDraw: ["Drag symbols into the strip.", "चिह्नों को पट्टी में खींचो।", "ચિહ્નોને પટ્ટીમાં ખેંચો."],
  sayRead: ["Count each kind. Multiply, then add.", "हर चिह्न गिनो। गुणा करो, फिर जोड़ो।", "દરેક ચિહ્ન ગણો. ગુણો, પછી ઉમેરો."],
  sayTrade: ["Drop 12 heels, then trade 10 for 1.", "12 एड़ियाँ रखो, फिर 10 के बदले 1 लो।", "12 એડી મૂકો, પછી 10 ના બદલે 1 લો."],
  sayPick: ["Think first. Then pick an answer.", "पहले सोचो। फिर उत्तर चुनो।", "પહેલાં વિચારો. પછી જવાબ પસંદ કરો."],
  mAdd: ["Added: {k}. Total {t}.", "जोड़ा: {k}। कुल {t}।", "ઉમેર્યું: {k}. કુલ {t}."],
  mMoved: ["Moved. Total is still {t}.", "खिसकाया। कुल अब भी {t}।", "ખસેડ્યું. કુલ હજી {t}."],
  mRemoved: ["Removed. Total {t}.", "हटाया। कुल {t}।", "દૂર કર્યું. કુલ {t}."],
  mUndone: ["Undone. Total {t}.", "वापस किया। कुल {t}।", "પાછું કર્યું. કુલ {t}."],
  mFull: ["The strip is full. Undo or trade.", "पट्टी भर गई। वापस या बदलो।", "પટ્ટી ભરાઈ ગઈ. પાછું કે બદલો."],
  mTen: ["Ten or more glow. Trade 10 for 1.", "दस या ज़्यादा चमक रहे हैं। 10 के बदले 1 लो।", "દસ કે વધુ ચમકે છે. 10 ના બદલે 1 લો."],
  mTop: ["No bigger landmark to trade for.", "बदलने के लिए कोई बड़ा पड़ाव नहीं।", "બદલવા માટે મોટો પડાવ નથી."],
  mTraded: ["Traded! Total is still {t}.", "बदल लिया! कुल अब भी {t}।", "બદલ્યું! કુલ હજી {t}."],
  mDigit: ["Type the total with the keys.", "कुंजियों से कुल लिखो।", "કીથી કુલ લખો."],
  rDraw: ["Right! {n} is drawn.", "सही! {n} बन गई।", "સાચું! {n} દોરાઈ ગઈ."],
  rRead: ["Right! The total is {n}.", "सही! कुल {n} है।", "સાચું! કુલ {n} છે."],
  rTrade: ["Right! Fewer symbols, same {n}.", "सही! कम चिह्न, वही {n}।", "સાચું! ઓછાં ચિહ્ન, એ જ {n}."],
  rCoils: ["Right! One coil for each 100: {n}.", "सही! हर 100 पर एक कुंडली: {n}।", "સાચું! દર 100 માટે એક ગૂંચળું: {n}."],
  rTimes: ["Right! {k}: {c} times.", "सही! {k}: {c} बार।", "સાચું! {k}: {c} વાર."],
  rNone: ["Right! {k} has no symbols.", "सही! {k} का कोई चिह्न नहीं।", "સાચું! {k} નું કોઈ ચિહ્ન નથી."],
  rMost: ["Right! Never 10: we trade up.", "सही! कभी 10 नहीं: हम बदल लेते हैं।", "સાચું! ક્યારેય 10 નહીં: આપણે બદલીએ."],
  rBig: ["Right! {k} adds {v}.", "सही! {k} से {v} जुड़ता है।", "સાચું! {k} થી {v} ઉમેરાય છે."],
  rLeft: ["Right! {s} = {n}.", "सही! {s} = {n}।", "સાચું! {s} = {n}."],
  missDraw: ["Symbols make {a}. Card says {n}.", "चिह्नों से {a} बना। कार्ड पर {n} है।", "ચિહ્નોથી {a} બન્યું. કાર્ડ પર {n} છે."],
  missTen: ["Ten or more of one symbol. Trade first.", "एक चिह्न दस या ज़्यादा। पहले बदलो।", "એક ચિહ્ન દસ કે વધુ. પહેલાં બદલો."],
  missRead: ["Not yet. Count × value, then add.", "अभी नहीं। गिनती × मान, फिर जोड़ो।", "હજી નહીં. ગણતરી × કિંમત, પછી ઉમેરો."],
  missTrade: ["Drop 12 heels, then trade 10 for 1.", "12 एड़ियाँ रखो, फिर 10 के बदले 1 लो।", "12 એડી મૂકો, પછી 10 ના બદલે 1 લો."],
  missPick: ["Look at the symbols again.", "चिह्नों को फिर देखो।", "ચિહ્નો ફરી જુઓ."],
  ansDraw: ["Here is {n} in symbols.", "यह रहा {n} चिह्नों में।", "આ રહ્યું {n} ચિહ્નોમાં."],
  ansRead: ["The total is {n}.", "कुल {n} है।", "કુલ {n} છે."],
  ansTrade: ["12 heels trade to 1 coil and 2 heels.", "12 एड़ियाँ बदलकर 1 कुंडली और 2 एड़ियाँ।", "12 એડી બદલાઈને 1 ગૂંચળું અને 2 એડી."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hDr1: ["Which symbols fit inside {n}?", "{n} में कौन-से चिह्न समाएँगे?", "{n} માં કયાં ચિહ્નો સમાય?"],
  hDr2: ["Biggest symbol first, then go down.", "पहले सबसे बड़ा चिह्न, फिर नीचे चलो।", "પહેલાં સૌથી મોટું ચિહ્ન, પછી નીચે."],
  hDr3: ["Add the values. Match the card.", "मान जोड़ो। कार्ड से मिलाओ।", "કિંમતો ઉમેરો. કાર્ડ સાથે મેળવો."],
  hRd1: ["What is each symbol worth?", "हर चिह्न का मान क्या है?", "દરેક ચિહ્નની કિંમત શું છે?"],
  hRd2: ["Count one kind. Multiply by its value.", "एक प्रकार गिनो। उसके मान से गुणा करो।", "એક પ્રકાર ગણો. તેની કિંમતથી ગુણો."],
  hRd3: ["Add all the products for the total.", "सब गुणनफल जोड़कर कुल निकालो।", "બધા ગુણાકાર ઉમેરીને કુલ કાઢો."],
  hTr1: ["Drag 12 heels into the strip.", "12 एड़ियाँ पट्टी में खींचो।", "12 એડી પટ્ટીમાં ખેંચો."],
  hTr2: ["Ten heels glow. Press Trade.", "दस एड़ियाँ चमकती हैं। बदलो दबाओ।", "દસ એડી ચમકે છે. બદલો દબાવો."],
  hTr3: ["Keep trading until none shows 10.", "जब तक 10 न दिखें, बदलते रहो।", "10 ન દેખાય ત્યાં સુધી બદલતા રહો."],
  hPk1: ["Think about the landmark values.", "पड़ावों के मान के बारे में सोचो।", "પડાવોની કિંમતો વિશે વિચારો."],
  hPk2: ["Each landmark is ten of the one before.", "हर पड़ाव पिछले का दस गुना है।", "દરેક પડાવ પાછલાનો દસ ગણો છે."],
  wSplit: ["{n} = {e}", "{n} = {e}", "{n} = {e}"],
  w2: ["Each landmark is ten of the one before.", "हर पड़ाव पिछले का दस गुना है।", "દરેક પડાવ પાછલાનો દસ ગણો છે."],
  w3: ["A symbol is drawn at most 9 times.", "कोई चिह्न 9 बार से ज़्यादा नहीं बनता।", "કોઈ ચિહ્ન 9 વારથી વધુ દોરાતું નથી."],
  wTrade: ["10 heels trade for 1 coil. 12 heels = 1 coil and 2 heels.", "10 एड़ियों के बदले 1 कुंडली। 12 एड़ियाँ = 1 कुंडली और 2 एड़ियाँ।", "10 એડીના બદલે 1 ગૂંચળું. 12 એડી = 1 ગૂંચળું અને 2 એડી."]
});

/* the five landmarks: index = power of ten */
var KN = ["nStroke", "nHeel", "nCoil", "nLotus", "nFinger"], KID = ["stroke", "heel", "coil", "lotus", "finger"];
var VAL = [1, 10, 100, 1000, 10000], KC = ["#2F5D8A", "#D9604C", "#2E8540", "#C2478A", "#5B55E7"];
var TH = 112, CH = 44, G = { cap: 28 };

var RR = [
  { kind: "draw", n: 324, steps: ["pickA", "draw"], pk: "coils" },
  { kind: "draw", n: 2153, steps: ["draw", "pickB"], pk: "times", po: [1, 2, 0] },
  { kind: "draw", n: 1023, steps: ["pickC", "draw"], pk: "none", po: [3, 1, 2] },
  { kind: "draw", n: 10458, steps: ["draw", "pickD"], pk: "most" },
  { kind: "read", n: 276, steps: ["pickE", "read"], pk: "biggest", po: [0, 1, 2] },
  { kind: "read", n: 4322, steps: ["pickE", "read"], pk: "biggest", po: [1, 3, 2] },
  { kind: "trade", n: 120, steps: ["trade", "pickF"], pk: "left" }
];

/* ---- numbers, all computed ---- */
function countsOf(seq) { var c = [0, 0, 0, 0, 0]; seq.forEach(function (k) { c[k]++; }); return c; }
function totalOf(seq) { return seq.reduce(function (a, k) { return a + VAL[k]; }, 0); }
function digitsOf(n) { var c = [], k; for (k = 0; k < 5; k++) c.push(k === 4 ? Math.floor(n / VAL[4]) : Math.floor(n / VAL[k]) % 10); return c; }
function seqOf(n) { var c = digitsOf(n), s = [], k, i; for (k = 4; k >= 0; k--) for (i = 0; i < c[k]; i++) s.push(k); return s; }
function exprOf(cnt, zeros) {   /* "1 × 1000 + 0 × 100 + 2 × 10" : count x value, top nonzero kind down */
  var top = 4, k, out = []; while (top > 0 && !cnt[top]) top--;
  for (k = top; k >= 0; k--) if (cnt[k] || zeros) out.push(cnt[k] + " × " + VAL[k]);
  return out.join(" + ");
}
function sumOf(cnt) { var out = [], k; for (k = 4; k >= 0; k--) if (cnt[k]) out.push(cnt[k] * VAL[k]); return out.join(" + "); }
function nm(k) { return tr(KN[k]); }
function targetCnt(r) { return r.kind === "trade" ? [0, 2, 1, 0, 0] : digitsOf(r.n); }
function pickInfo(r) {
  var c = targetCnt(r), d, m, k, best;
  if (r.pk === "coils") { d = c[2]; return { task: tr("tCoils", { n: r.n }), opts: [d - 1, d, d + 1].map(String), ans: String(d) }; }
  if (r.pk === "times") { m = Math.max.apply(null, c); k = c.indexOf(m); return { task: tr("tTimes", { c: m }), opts: r.po.map(nm), ans: nm(k), k: k, c: m }; }
  if (r.pk === "none") { for (k = 3; k >= 0; k--) if (!c[k]) break; return { task: tr("tNone", { n: r.n }), opts: r.po.map(nm), ans: nm(k), k: k }; }
  if (r.pk === "most") { m = Math.max.apply(null, c); return { task: tr("tMost"), opts: [m - 3, m, m + 2].map(String), ans: String(m) }; }
  if (r.pk === "biggest") { best = 0; for (k = 1; k < 5; k++) if (c[k] * VAL[k] > c[best] * VAL[best]) best = k; return { task: tr("tBiggest"), opts: r.po.map(nm), ans: nm(best), k: best, v: c[best] * VAL[best] }; }
  var a = c[2], b = c[1]; return { task: tr("tLeft"), opts: [a * 10 + b, a * 100 + b, a * 100 + b * 10].map(String), ans: String(a * 100 + b * 10), s: sumOf(c) };
}

/* ---- the symbols: simple shapes, drawn in code. Box about 52 x 64 centred on (0,0). ---- */
function symDraw(g, k, cx, cy, s) {
  var c = KC[k], q = grp(g, { transform: "translate(" + cx.toFixed(1) + "," + cy.toFixed(1) + ") scale(" + s.toFixed(3) + ")", "pointer-events": "none" }), i, d, t, a, rr;
  if (k === 0) el("rect", { x: -7, y: -32, width: 14, height: 64, rx: 7, fill: c }, q);
  else if (k === 1) el("path", { d: "M-21 32 V-2 A21 21 0 0 1 21 -2 V32", fill: "none", stroke: c, "stroke-width": 13, "stroke-linecap": "round", "stroke-linejoin": "round" }, q);
  else if (k === 2) {
    d = ""; for (i = 0; i <= 44; i++) { t = i / 44; a = t * 3.1 * 2 * Math.PI; rr = 3 + t * 27; d += (i ? "L" : "M") + (rr * Math.cos(a)).toFixed(1) + " " + (rr * Math.sin(a)).toFixed(1) + " "; }
    el("path", { d: d, fill: "none", stroke: c, "stroke-width": 8, "stroke-linecap": "round", "stroke-linejoin": "round" }, q);
  } else if (k === 3) {
    el("path", { d: "M0 32 V2", fill: "none", stroke: c, "stroke-width": 8, "stroke-linecap": "round" }, q);
    [-48, 48, 0].forEach(function (rot) { el("ellipse", { cx: 0, cy: -14, rx: 9, ry: 19, fill: c, stroke: "#fff", "stroke-width": 2, transform: "rotate(" + rot + " 0 6)" }, q); });
  } else el("path", { d: "M-12 32 V6 Q-12 -22 14 -26", fill: "none", stroke: c, "stroke-width": 15, "stroke-linecap": "round", "stroke-linejoin": "round" }, q);
}
function tile(g, k, x, y, tw, o) {   /* a landmark tile: symbol and value on one row, name under */
  o = o || {}; var tg = grp(g, o.drag ? { "data-drag": "tray:" + k } : {});
  el("rect", { x: x, y: y, width: tw, height: TH, rx: 24, fill: "#fff", stroke: o.glow ? C.warm : C.hair, "stroke-width": o.glow ? 7 : 3 }, tg);
  symDraw(tg, k, x + 40, y + 38, 0.85);
  txt(tg, String(VAL[k]), x + 78, y + 49, { size: "label", fill: C.ink, maxw: tw - 88, sizes: ["label", "micro"] });
  txt(tg, nm(k), x + tw / 2, y + TH - 14, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: tw - 12, sizes: ["micro"] });
  return tg;
}
function groupsDraw(g, x, y, w, h, cnt, o) {   /* the symbols grouped by kind, biggest first, with a label under each group */
  o = o || {}; var ks = [], k, labH = (o.labels || o.calc) ? 46 : 0, sc = clampN((h - labH - 4) / 148, 0.55, 1), cw = 62 * sc, chh = 74 * sc, gap = 36;
  for (k = 4; k >= 0; k--) if (cnt[k] > 0) ks.push(k);
  function lab(k) { return o.calc ? cnt[k] + " × " + VAL[k] + " = " + cnt[k] * VAL[k] : o.labels ? "× " + cnt[k] : ""; }
  var cols = ks.map(function (q) { return cnt[q] <= 3 ? cnt[q] : Math.ceil(cnt[q] / 2); });
  var colW = ks.map(function (q, i) { return Math.max(cols[i] * cw, labH ? measure(lab(q), T.micro) + 14 : 0); });
  var sum = colW.reduce(function (a, b) { return a + b; }, 0);
  if (ks.length > 1 && sum + gap * (ks.length - 1) > w - 20) gap = Math.max(10, (w - 20 - sum) / (ks.length - 1));
  var cx = x + (w - sum - gap * (ks.length - 1)) / 2;
  ks.forEach(function (q, i) {
    var rows = cnt[q] <= 3 ? 1 : 2, gy = y + (h - labH - rows * chh) / 2, j, mid = cx + colW[i] / 2, gx = mid - cols[i] * cw / 2;
    for (j = 0; j < cnt[q]; j++) symDraw(g, q, gx + (j % cols[i]) * cw + cw / 2, gy + Math.floor(j / cols[i]) * chh + chh / 2, 0.9 * sc);
    if (labH) txt(g, lab(q), mid, y + h - 16, { size: "micro", anchor: "middle", fill: o.calc ? C.goodDark : C.ink });
    cx += colW[i] + gap;
  });
}

/* ---- the strip: where symbols are dropped ---- */
function slotXY(i) { return [G.x0 + (i % G.per) * G.cw + G.cw / 2, G.y0 + Math.floor(i / G.per) * G.chh + G.chh / 2]; }
function inStrip(x, y) { return x >= G.sx && x <= G.sx + G.sw && y >= G.sy && y <= G.sy + G.sh; }
function idxAt(x, y, n) {
  var col = clampN(Math.floor((x - G.x0) / G.cw), 0, G.per - 1), row = clampN(Math.floor((y - G.y0) / G.chh), 0, G.rows - 1), rel = x - G.x0 - col * G.cw;
  return clampN(row * G.per + col + (rel > G.cw / 2 ? 1 : 0), 0, n);
}
function pushHist(w) { w.hist.push({ s: w.seq.slice(), t: w.traded || 0 }); if (w.hist.length > 40) w.hist.shift(); }
function place(w, k, at) {
  if (w.seq.length >= G.cap) { softMiss(tr("mFull")); return; }
  pushHist(w); w.seq.splice(at, 0, k); sfx.pop(); w.calc = false;
  if (countsOf(w.seq)[k] >= 10) say(tr("mTen"), "info"); else say(tr("mAdd", { k: nm(k), t: totalOf(w.seq) }), "good");
}
function removeAt(w, i) { pushHist(w); w.seq.splice(i, 1); sfx.tick(); say(tr("mRemoved", { t: totalOf(w.seq) }), "info"); }
function onDrop(w, d, x, y, moved) {
  var inside = inStrip(x, y), k;
  if (d.src === "tray") { if (!moved) place(w, d.k, w.seq.length); else if (inside) place(w, d.k, idxAt(x, y, w.seq.length)); return; }
  if (!moved) { removeAt(w, d.i); return; }
  if (inside) { k = w.seq[d.i]; pushHist(w); w.seq.splice(d.i, 1); w.seq.splice(idxAt(x, y, w.seq.length), 0, k); sfx.tick(); say(tr("mMoved", { t: totalOf(w.seq) }), "good"); }
  else removeAt(w, d.i);
}
function doTrade() {
  var w = S.w, cnt = countsOf(w.seq), k, at = -1, rem = 0, out = [];
  for (k = 0; k < 5; k++) if (cnt[k] >= 10) break;
  if (k >= 5) return; if (k === 4) { softMiss(tr("mTop")); return; }
  pushHist(w);
  w.seq.forEach(function (q) { if (q === k && rem < 10) { if (at < 0) at = out.length; rem++; } else out.push(q); });
  out.splice(at, 0, k + 1); w.seq = out; w.traded = (w.traded || 0) + 1; sfx.fold(); say(tr("mTraded", { t: totalOf(w.seq) }), "good");
}
function doUndo() { var w = S.w, h = w.hist.pop(); if (!h) return; w.seq = h.s; w.traded = h.t; sfx.tick(); say(tr("mUndone", { t: totalOf(w.seq) }), "info"); }
function typeDigit(d) { var w = S.w; if (w.typed.length >= 6) return; w.typed = w.typed === "0" ? String(d) : w.typed + d; sfx.tick(); }

/* ---- the three board layouts ---- */
function drawBuild(g, bw, bh) {
  var w = S.w, r = roundOf(), id = stepId(), pw = 330, sx = 44, sy = 40, sw = bw - 88 - pw - 24, ty = bh - 36 - CH - 8 - TH, sh = ty - 14 - sy, px = bw - 44 - pw;
  var cnt = countsOf(w.seq), total = totalOf(w.seq), glow = cnt.map(function (c) { return c >= 10; }), anyGlow = glow.some(function (b) { return b; });
  var chh = clampN(Math.floor((sh - 20) / 2), 78, 112), cw, per, rows, tw = (sw - 40) / 5, i;
  do { cw = Math.round(chh * 0.85); per = Math.floor((sw - 40) / cw); rows = Math.max(1, Math.floor((sh - 20) / chh)); if (per * rows >= 24 || chh <= 70) break; chh -= 4; } while (true);   /* big symbols, but room for at least 24 */
  var ss = 0.9 * chh / 78;
  G = { sx: sx, sy: sy, sw: sw, sh: sh, cw: cw, chh: chh, per: per, rows: rows, cap: per * rows, x0: sx + 20 + ((sw - 40) - per * cw) / 2, y0: sy + 10 + ((sh - 20) - rows * chh) / 2, tiles: [], px: px, bw: bw, bh: bh };
  el("rect", { x: sx, y: sy, width: sw, height: sh, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  if (!w.seq.length) txt(g, tr("dropHere"), sx + sw / 2, sy + sh / 2 + 11, { size: "label", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: sw - 60, sizes: ["label", "micro"] });
  /* the drop marker, under the symbols */
  if (w.drag && w.drag.moved && inStrip(w.drag.x, w.drag.y)) {
    var n = w.seq.length - (w.drag.src === "item" ? 1 : 0), ix = idxAt(w.drag.x, w.drag.y, n), p = slotXY(Math.min(ix, G.cap - 1)), lx = p[0] - (ix >= G.cap ? -G.cw / 2 : G.cw / 2);
    gline(g, [lx, p[1] - G.chh / 2 + 6], [lx, p[1] + G.chh / 2 - 6], C.purple, 6);
  }
  w.seq.forEach(function (k, j) {
    var p = slotXY(j), ig = grp(g, { "data-drag": "item:" + j, opacity: w.drag && w.drag.moved && w.drag.src === "item" && w.drag.i === j ? 0.3 : null });
    if (glow[k]) el("rect", { x: p[0] - cw / 2 + 2, y: p[1] - chh / 2 + 2, width: cw - 4, height: chh - 4, rx: 14, fill: C.warmPale, stroke: C.warm, "stroke-width": 3 }, ig);
    symDraw(ig, k, p[0], p[1], ss); el("rect", { x: p[0] - cw / 2, y: p[1] - chh / 2, width: cw, height: chh, fill: "transparent" }, ig);
  });
  /* the tray with a count under each symbol */
  for (i = 0; i < 5; i++) {
    var tx = sx + 20 + i * (tw + 0), cnTxt = w.calc ? "× " + cnt[i] + " = " + cnt[i] * VAL[i] : "× " + cnt[i];
    G.tiles.push({ x: tx + tw / 2, y: ty + TH / 2, w: tw, h: TH });
    el("rect", { x: tx + 3, y: ty + TH + 8, width: tw - 6, height: CH, rx: CH / 2, fill: glow[i] ? C.warmPale : "#fff", stroke: glow[i] ? C.warm : C.hair, "stroke-width": 3 }, g);
    txt(g, cnTxt, tx + tw / 2, ty + TH + 8 + CH / 2 + 11, { size: "label", anchor: "middle", fill: C.ink, maxw: tw - 22, sizes: ["label", "micro"] });
  }
  /* the panel: running total, Trade, Undo */
  el("rect", { x: px, y: sy, width: pw, height: 128, rx: 24, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, tr("total"), px + 24, sy + 40, { size: "micro", weight: REG, fill: C.inkSoft });
  txt(g, String(total), px + pw / 2, sy + 106, { size: "xl", anchor: "middle", fill: C.accentDark, maxw: pw - 40, sizes: ["xl", "prompt"] });
  bbtn(g, "trade", "Trade ten for one", px, sy + 140, pw, 104, tr("tradeBtn"), doTrade, { kind: anyGlow ? "warm" : "ghost", size: "prompt", disabled: !anyGlow || S.closed });
  bbtn(g, "undo", "Undo", px, sy + 256, pw, 104, tr("undo"), doUndo, { kind: "ghost", size: "prompt", disabled: !w.hist.length || S.closed });
  /* the handles go LAST: tray tiles (drag sources) on top of everything beneath them */
  for (i = 0; i < 5; i++) tile(g, i, sx + 20 + i * tw, ty, tw - 6, { drag: !S.closed, glow: glow[i] });
  if (w.drag && w.drag.moved) symDraw(g, w.drag.src === "tray" ? w.drag.k : w.seq[w.drag.i], w.drag.x, w.drag.y, ss * 1.2);
}
function drawRead(g, bw, bh) {
  var w = S.w, r = roundOf(), sx = 44, sy = 40, sw = bw - 88, sh = Math.max(150, bh - 76 - 216 - 14), by = sy + sh + 14, kx = bw - 44 - 664, i, row;
  var cnt = digitsOf(r.n), ew = Math.min(420, kx - 24 - sx);
  G = { bw: bw, bh: bh, keys: [], entry: [sx + ew / 2, by + 52], strip: [sx + sw / 2, sy + sh / 2] };
  el("rect", { x: sx, y: sy, width: sw, height: sh, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  groupsDraw(g, sx, sy, sw, sh, cnt, { labels: !w.calc, calc: w.calc });
  el("rect", { x: sx, y: by, width: ew, height: 104, rx: 26, fill: "#fff", stroke: C.accent, "stroke-width": 3 }, g);
  txt(g, tr("total"), sx + 24, by + 62, { size: "micro", weight: REG, fill: C.inkSoft });
  txt(g, w.typed || "?", sx + ew - 24, by + 72, { size: "xl", anchor: "end", fill: w.typed ? C.accentDark : C.inkSoft, maxw: ew - 160, sizes: ["xl", "prompt"] });
  for (i = 0; i < 5; i++) {   /* the values, so a child can read a symbol's worth */
    var kw = (kx - 24 - sx) / 5; symDraw(g, i, sx + i * kw + 22, by + 150, 0.5); txt(g, String(VAL[i]), sx + i * kw + 46, by + 162, { size: "micro", fill: C.ink });
  }
  var keys = [[1, 2, 3, 4, 5, "bk"], [6, 7, 8, 9, 0, "cl"]];
  for (row = 0; row < 2; row++) keys[row].forEach(function (kk, c) {
    var x = kx + c * 112, y = by + row * 112, id = "key:" + kk;
    G.keys.push({ id: id, x: x + 52, y: y + 52 });
    if (kk === "bk") { bbtn(g, id, "delete", x, y, 104, 104, null, function () { S.w.typed = S.w.typed.slice(0, -1); sfx.tick(); }, { kind: "ghost", size: "xl", disabled: S.closed });
      el("path", { d: "M" + (x + 30) + " " + (y + 52) + " L" + (x + 52) + " " + (y + 32) + " H" + (x + 78) + " V" + (y + 72) + " H" + (x + 52) + " Z", fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linejoin": "round", "pointer-events": "none" }, g);
      el("path", { d: "M" + (x + 54) + " " + (y + 42) + " L" + (x + 68) + " " + (y + 62) + " M" + (x + 68) + " " + (y + 42) + " L" + (x + 54) + " " + (y + 62), stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round", "pointer-events": "none" }, g); }
    else if (kk === "cl") bbtn(g, id, "clear", x, y, 104, 104, "C", function () { S.w.typed = ""; sfx.tick(); }, { kind: "ghost", size: "xl", disabled: S.closed });
    else bbtn(g, id, "digit " + kk, x, y, 104, 104, String(kk), function () { typeDigit(kk); }, { kind: "ghost", size: "xl", disabled: S.closed });
  });
}
function drawPick(g, bw, bh) {
  var w = S.w, r = roundOf(), sx = 44, sy = 40, sw = bw - 88, ty = bh - 36 - TH, topH = ty - 14 - sy, tw = (sw - 40) / 5, i, cnt = countsOf(w.seq);
  G = { bw: bw, bh: bh };
  el("rect", { x: sx, y: sy, width: sw, height: topH, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  if (w.seq.length) groupsDraw(g, sx, sy, sw, topH, cnt, { labels: r.kind !== "draw" });
  else txt(g, String(r.n), sx + sw / 2, sy + topH / 2 + 38, { size: "hero", anchor: "middle", fill: C.accentDark, maxw: sw - 60, sizes: ["hero", "display"] });
  for (i = 0; i < 5; i++) tile(g, i, sx + 20 + i * tw, ty, tw - 6, {});
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { seq: r.kind === "read" ? seqOf(r.n) : [], hist: [], traded: 0, calc: false, typed: "", drag: null }; },
  task: function (r, id) {
    if (id === "draw") return tr("tDraw", { n: r.n });
    if (id === "read") return tr("tRead");
    if (id === "trade") return tr("tTrade");
    return pickInfo(r).task;
  },
  say: function (r, id) { return id === "draw" ? tr("sayDraw") : id === "read" ? tr("sayRead") : id === "trade" ? tr("sayTrade") : tr("sayPick"); },
  ready: function (r, id, w) { return id === "read" ? w.typed.length > 0 : w.seq.length > 0; },
  judge: function (r, id, w) {
    var cnt = countsOf(w.seq), t = totalOf(w.seq), ten = cnt.some(function (c) { return c >= 10; });
    if (id === "read") { if (w.typed === String(r.n)) return null; w.calc = true; return { kind: "sum" }; }
    if (ten) return { kind: "ten" };
    if (id === "draw") return t === r.n ? null : { kind: "sum", a: t };
    return w.traded > 0 && t === r.n && cnt[1] === 2 && cnt[2] === 1 ? null : { kind: "trade" };
  },
  reveal: function (r, id, w) {
    if (id === "read") { w.typed = String(r.n); w.calc = true; return; }
    w.seq = id === "draw" ? seqOf(r.n) : [2, 1, 1]; w.traded = id === "trade" ? 1 : w.traded; w.hist = [];
  },
  pick: function (r) { var p = pickInfo(r); return { opts: p.opts, ans: p.ans }; },
  truth: function (r) { return String(r.n); },
  msg: function (r, id, kind, j) {
    var p, c;
    if (isPick(id)) {
      if (kind === "miss") return tr("missPick"); if (kind === "ans") return tr("ansPick");
      p = pickInfo(r);
      if (r.pk === "coils") return tr("rCoils", { n: p.ans }); if (r.pk === "times") return tr("rTimes", { k: p.ans, c: p.c });
      if (r.pk === "none") return tr("rNone", { k: p.ans }); if (r.pk === "most") return tr("rMost");
      if (r.pk === "biggest") return tr("rBig", { k: p.ans, v: p.v }); return tr("rLeft", { s: p.s, n: r.n });
    }
    if (id === "draw") return kind === "right" ? tr("rDraw", { n: r.n }) : kind === "ans" ? tr("ansDraw", { n: r.n }) : j && j.kind === "ten" ? tr("missTen") : tr("missDraw", { a: j ? j.a : 0, n: r.n });
    if (id === "read") return kind === "right" ? tr("rRead", { n: r.n }) : kind === "ans" ? tr("ansRead", { n: r.n }) : tr("missRead");
    return kind === "right" ? tr("rTrade", { n: r.n }) : kind === "ans" ? tr("ansTrade") : j && j.kind === "ten" ? tr("missTen") : tr("missTrade");
  },
  hints: function (r, id) {
    if (id === "draw") return [tr("hDr1", { n: r.n }), tr("hDr2"), tr("hDr3")];
    if (id === "read") return [tr("hRd1"), tr("hRd2"), tr("hRd3")];
    if (id === "trade") return [tr("hTr1"), tr("hTr2"), tr("hTr3")];
    return [tr("hPk1"), tr("hPk2")];
  },
  onHint: function (r, id, w, rung) { if (rung === 2 && (id === "draw" || id === "read")) w.calc = true; },
  working: function (r) {
    if (r.kind === "trade") return [tr("wTrade"), tr("wSplit", { n: r.n, e: exprOf(targetCnt(r), false) })];
    return [tr("wSplit", { n: r.n, e: exprOf(digitsOf(r.n), true) }), tr("w2"), tr("w3")];
  },
  snap: function (r, w, id) {
    var cnt = countsOf(w.seq), o = {}; KID.forEach(function (k, i) { o[k] = cnt[i]; });
    return { card: r.n, symbolCounts: o, total: totalOf(w.seq), order: w.seq.map(function (k) { return KID[k]; }), traded: w.traded || 0, typed: w.typed || "" };
  },
  solve: function (r, id, w) {
    if (id === "draw") { w.seq = seqOf(r.n); w.hist = []; }
    else if (id === "trade") { w.seq = [2, 1, 1]; w.traded = 1; w.hist = []; }
    else if (id === "read") w.typed = String(r.n);
  },
  wrong: function (r, id, w) {
    if (id === "draw") w.seq = seqOf(r.n).concat([0]);
    else if (id === "trade") { w.seq = []; for (var i = 0; i < 12; i++) w.seq.push(1); w.traded = 0; }
    else if (id === "read") w.typed = String(r.n + 1);
  },
  introArt: function (g, x, y, w, h) { var k; for (k = 0; k < 5; k++) symDraw(g, k, x + w / 2 + (k - 2) * 90, y + h / 2, 1.4); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(); if (id !== "draw" && id !== "trade") return;
    if (kind === "down") { if (name.indexOf("tray:") === 0) w.drag = { src: "tray", k: +name.slice(5), x: x, y: y, moved: false }; else if (name.indexOf("item:") === 0) w.drag = { src: "item", i: +name.slice(5), x: x, y: y, moved: false }; }
    else if (kind === "move" && w.drag) { w.drag.x = x; w.drag.y = y; w.drag.moved = moved; }
    else if (kind === "up" && w.drag) { var d = w.drag; w.drag = null; onDrop(w, d, x, y, moved); }
    else if (kind === "cancel") w.drag = null;
  },
  draw: function (g, bw, bh) {
    var id = stepId(); if (id === "draw" || id === "trade") drawBuild(g, bw, bh); else if (id === "read") drawRead(g, bw, bh); else drawPick(g, bw, bh);
  },
  geo: function () { return G; },
  pillKeys: { sayDraw: 0, sayRead: 0, sayTrade: 0, sayPick: 0, mAdd: { k: "Heel", t: 10000 }, mMoved: { t: 10000 }, mRemoved: { t: 10000 }, mUndone: { t: 10000 }, mFull: 0, mTen: 0, mTop: 0, mTraded: { t: 10000 }, mDigit: 0,
    rDraw: { n: 10458 }, rRead: { n: 4322 }, rTrade: { n: 120 }, rCoils: { n: 3 }, rTimes: { k: "Stroke", c: 8 }, rNone: { k: "Lotus" }, rMost: 0, rBig: { k: "Lotus", v: 4000 }, rLeft: { s: "100 + 20", n: 120 },
    missDraw: { a: 10458, n: 10458 }, missTen: 0, missRead: 0, missTrade: 0, missPick: 0, ansDraw: { n: 10458 }, ansRead: { n: 4322 }, ansTrade: 0, ansPick: 0,
    hDr1: { n: 10458 }, hDr2: 0, hDr3: 0, hRd1: 0, hRd2: 0, hRd3: 0, hTr1: 0, hTr2: 0, hTr3: 0, hPk1: 0, hPk2: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "egyptian_symbol_board" });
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
