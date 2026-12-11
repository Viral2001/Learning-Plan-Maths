// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch2_viral_newtools/class7_ch2_term_splitter.html ("Term Splitter", M2.S8.T8.C27.2D1; the HTML's own id was class7_ch2_term_splitter).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S8.T8.C27.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Term Splitter board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Term Splitter"></svg>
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
/* Term Splitter · M2.S8.T8.C27.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 2 Arithmetic Expressions.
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
var TOOL_ID = "M2.S8.T8.C27.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch2:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Term Splitter
// KEY: term_splitter
// PICS: hero_split

/* NCERT Ganita Prakash Grade 7 ch 2 (Arithmetic Expressions), terms. Learning object: an expression printed on a PAPER STRIP that the child cuts into signed terms.
   Round = one card of the plan (6 cards, plan order). Steps: pick (how many terms?) -> cut (drag a scissor onto a sign; a sign inside a bracket, or a x / ÷, refuses)
   -> val (type each term card's value with its sign; the total slot opens only when every card is right; then the total). Every value is computed from the tokens. */
Object.assign(STR, {
  title: ["Term Splitter", "पद विभाजक", "પદ વિભાજક"],
  blurb: ["Cut the strip into terms. Work out each term.", "पट्टी को पदों में काटो। हर पद का मान निकालो।", "પટ્ટીને પદોમાં કાપો. દરેક પદની કિંમત શોધો."],
  finishTitle: ["Expressions cut into terms", "पदों में कटे व्यंजक", "પદોમાં કપાયેલી અભિવ્યક્તિઓ"],
  tPick: ["How many terms does {e} have?", "{e} में कितने पद हैं?", "{e} માં કેટલાં પદ છે?"],
  tCut: ["Cut {e} into terms. Drag a scissor onto a sign.", "{e} को पदों में काटो। कैंची को चिह्न पर खींचो।", "{e} ને પદોમાં કાપો. કાતરને ચિહ્ન પર ખેંચો."],
  tVal: ["Type each card's value, then the total.", "हर कार्ड का मान लिखो, फिर कुल।", "દરેક કાર્ડની કિંમત લખો, પછી કુલ."],
  nTerms: ["{n} terms", "{n} पद", "{n} પદ"],
  termN: ["Term {n}", "पद {n}", "પદ {n}"], totalW: ["Total", "कुल", "કુલ"], cutsN: ["Cuts: {n}", "कटाई: {n}", "કાપ: {n}"],
  sPick: ["Think first. Count the terms.", "पहले सोचो। पद गिनो।", "પહેલાં વિચારો. પદ ગણો."],
  sCut: ["Drag a scissor down onto a sign.", "कैंची को चिह्न पर नीचे खींचो।", "કાતરને ચિહ્ન પર નીચે ખેંચો."],
  sVal: ["Tap a card. Type its value. Press the tick.", "कार्ड दबाओ। मान लिखो। टिक दबाओ।", "કાર્ડ ટેપ કરો. કિંમત લખો. ટિક દબાવો."],
  rPick: ["Yes, {n} terms. Now make the cuts.", "हाँ, {n} पद। अब कटाई करो।", "હા, {n} પદ. હવે કાપો."],
  mPick: ["Look at the + and − outside brackets.", "कोष्ठक के बाहर के + और − देखो।", "કૌંસની બહારના + અને − જુઓ."],
  aPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  mCutM: ["Cut! The − goes with the next term.", "कटा! − अगले पद के साथ जाता है।", "કપાયું! − આગળના પદ સાથે જાય છે."],
  mCutP: ["Cut! A + splits two terms.", "कटा! + दो पदों को अलग करता है।", "કપાયું! + બે પદને અલગ કરે છે."],
  mIn: ["A bracket stays together. No cut inside.", "कोष्ठक साथ रहता है। भीतर नहीं काटते।", "કૌંસ સાથે રહે છે. અંદર ન કાપો."],
  mMul: ["A {s} stays inside one term.", "{s} एक ही पद के भीतर रहता है।", "{s} એક જ પદની અંદર રહે છે."],
  mMiss: ["Drop the scissor on a + or − sign.", "कैंची को + या − चिह्न पर छोड़ो।", "કાતરને + કે − ચિહ્ન પર છોડો."],
  mDup: ["That sign is already cut.", "यह चिह्न पहले ही कट चुका है।", "આ ચિહ્ન પહેલેથી કપાયેલું છે."],
  rCut: ["All cuts made: {n} term cards.", "सारी कटाई पूरी: {n} पद-कार्ड।", "બધા કાપ પૂરા: {n} પદ-કાર્ડ."],
  mCutFew: ["A + or − outside brackets is uncut.", "कोष्ठक के बाहर का + या − बाकी है।", "કૌંસની બહારનું + કે − બાકી છે."],
  aCut: ["The cuts are shown in place.", "कटाई अपनी जगह दिखाई है।", "કાપ જગ્યા પર બતાવ્યા છે."],
  mCardS: ["Right number. Check the sign.", "संख्या सही है। चिह्न देखो।", "સંખ્યા સાચી છે. ચિહ્ન જુઓ."],
  mCardV: ["Work out this card by itself.", "इस कार्ड का मान अलग से निकालो।", "આ કાર્ડની કિંમત અલગથી શોધો."],
  rCard: ["Card right! Next card.", "कार्ड सही! अगला कार्ड।", "કાર્ડ સાચું! આગળનું કાર્ડ."],
  rCards: ["All cards right. The total is open.", "सब कार्ड सही। कुल खुल गया।", "બધાં કાર્ડ સાચાં. કુલ ખૂલ્યું."],
  mType: ["Type a value first.", "पहले मान लिखो।", "પહેલાં કિંમત લખો."],
  mLocked: ["Finish every card first.", "पहले सब कार्ड पूरे करो।", "પહેલાં બધાં કાર્ડ પૂરાં કરો."],
  mDigits: ["Three digits are enough.", "तीन अंक काफ़ी हैं।", "ત્રણ અંક પૂરતા છે."],
  mTot: ["Add the card values again.", "कार्डों के मान फिर जोड़ो।", "કાર્ડની કિંમતો ફરી ઉમેરો."],
  rVal: ["Right! The value is {v}.", "सही! मान {v} है।", "સાચું! કિંમત {v} છે."],
  aVal: ["Cards filled. The total is {v}.", "कार्ड भरे। कुल {v} है।", "કાર્ડ ભર્યાં. કુલ {v} છે."],
  hO: ["Which signs split terms? Which are in ( )?", "कौन-से चिह्न पद बाँटते हैं? कौन ( ) में?", "કયા ચિહ્ન પદ વહેંચે? કયા ( ) માં?"],
  hS: ["Cut at each + or − outside brackets.", "कोष्ठक के बाहर हर + या − पर काटो।", "કૌંસની બહાર દરેક + કે − પર કાપો."],
  hS2: ["Keep a − with the number after it.", "− को उसके बाद की संख्या के साथ रखो।", "− ને તેના પછીની સંખ્યા સાથે રાખો."],
  hP3: ["Cuts + 1 = terms. Here {k} + 1 = {n}.", "कटाई + 1 = पद। यहाँ {k} + 1 = {n}।", "કાપ + 1 = પદ. અહીં {k} + 1 = {n}."],
  hVo: ["Look at each card. Does it begin with −?", "हर कार्ड देखो। क्या − से शुरू है?", "દરેક કાર્ડ જુઓ. શું − થી શરૂ થાય છે?"],
  hV2: ["Work out each card by itself first.", "पहले हर कार्ड का मान अलग से निकालो।", "પહેલાં દરેક કાર્ડની કિંમત અલગથી શોધો."],
  hV3: ["Then add the card values.", "फिर कार्डों के मान जोड़ो।", "પછી કાર્ડની કિંમતો ઉમેરો."],
  wT: ["Terms: {t}", "पद: {t}", "પદ: {t}"], andW: ["and", "और", "અને"],
  wV: ["Work out: {t}", "मान निकालो: {t}", "કિંમત શોધો: {t}"],
  wS: ["Add: {s}", "जोड़ो: {s}", "ઉમેરો: {s}"],
  wL: ["A sum of terms: each term keeps its sign.", "पदों का योग: हर पद अपना चिह्न रखता है।", "પદોનો સરવાળો: દરેક પદ પોતાનું ચિહ્ન રાખે છે."]
});

/* ---- the cards: written as plain expressions; the terms, cut sites and values are COMPUTED from the tokens ---- */
function tsTok(s) { return s.match(/\d+|[+−×÷()]/g); }
function tsEval(tk) {
  var p = 0;
  function ex() { var v = tm(), o, u; while (tk[p] === "+" || tk[p] === "−") { o = tk[p++]; u = tm(); v = o === "+" ? v + u : v - u; } return v; }
  function tm() { var v = fc(), o, u; while (tk[p] === "×" || tk[p] === "÷") { o = tk[p++]; u = fc(); v = o === "×" ? v * u : v / u; } return v; }
  function fc() { var t = tk[p++], v; if (t === "(") { v = ex(); p++; return v; } return +t; }
  return ex();
}
function tsText(tk) { return tk.map(function (t) { return /[+−×÷]/.test(t) ? " " + t + " " : t; }).join(""); }
function tsN(v) { return (v < 0 ? "−" : "") + Math.abs(v); }
function tsBuild(src) {
  var toks = tsTok(src), d = 0, kind = [], sites = [], signs = [], groups = [], stack = [], i, t, r;
  for (i = 0; i < toks.length; i++) {
    t = toks[i];
    if (t === "(") { stack.push(i); d++; kind[i] = "b"; } else if (t === ")") { d--; groups.push([stack.pop(), i]); kind[i] = "b"; }
    else if (/\d/.test(t)) kind[i] = "n";
    else if (t === "+" || t === "−") { kind[i] = d === 0 ? "pm" : "pmIn"; signs.push(i); if (d === 0) sites.push(i); }
    else kind[i] = "md";
  }
  r = { src: src, toks: toks, kind: kind, sites: sites, signs: signs, groups: groups, e: tsText(toks), terms: [], steps: ["pick", "cut", "val"], total: 0 };
  sites.concat([toks.length]).forEach(function (end, k) {
    var from = k === 0 ? 0 : sites[k - 1], neg = k > 0 && toks[from] === "−", body = toks.slice(k === 0 ? 0 : from + 1, end), v = tsEval(body) * (neg ? -1 : 1);
    r.terms.push({ neg: neg, body: body, v: v, text: (neg ? "−" : "") + tsText(body) }); r.total += v;
  });
  r.nT = r.terms.length;
  return r;
}
var RR = ["30 + 5 × 4", "100 − (15 + 56)", "13 − 2 + 6", "2 − 10 + 4 × 6", "5 × (3 + 2) + 7 × 8 + 3", "40 − 6 × 3 + 12 ÷ 4"].map(tsBuild);

function tsHas(a, x) { return a.indexOf(x) >= 0; }
function tsAllOk(w) { return w.ok.every(Boolean); }
function tsParse(s) { return s === "" || s === "-" ? null : parseInt(s, 10); }
function tsShow(s) { return s.replace("-", "−"); }
function tsSumLine(r) { return r.terms.map(function (t, i) { return i === 0 ? tsN(t.v) : t.v < 0 ? "(" + tsN(t.v) + ")" : String(t.v); }).join(" + ") + " = " + tsN(r.total); }
function tsOpts(r) {   /* terms = cuts + 1: the naive count cuts at EVERY operator, brackets and × included */
  var naive = r.toks.filter(function (t) { return /[+−×÷]/.test(t); }).length + 1, pool = [r.nT, naive, r.nT - 1, r.nT + 1, r.nT + 2], out = [];
  pool.forEach(function (n) { if (n >= 2 && !tsHas(out, n) && out.length < 3) out.push(n); });
  return out.sort(function (a, b) { return a - b; });
}

/* ---- the strip: token widths, pieces and positions (the same layout feeds the drawing and the hit test) ---- */
var TS = { items: [], top: 0, bot: 0, cy: 0, markY: 0, size: 64, pieces: [], gap: 58, keys: {} };
function tsW(r, i, first, size) {
  var t = r.toks[i], k = r.kind[i];
  if (first && t === "−") return measure(t, size) + 6;
  return measure(t, size) + (k === "pm" || k === "pmIn" || k === "md" ? size * 0.56 : 0);
}
function tsPieces(r, cuts) {
  var P = [], s = 0, k, c;
  for (k = 0; k < cuts.length; k++) { c = cuts[k]; P.push({ a: s, b: c - 1 }); s = r.toks[c] === "−" ? c : c + 1; }
  P.push({ a: s, b: r.toks.length - 1 }); return P;
}
function tsLayout(r, w, bw, nc) {
  var mx = nc ? r.sites.length : 0, pad = 22, gap = 58, sizes = [72, 64, 56, 48, 42, 36, 31], k, size, P = tsPieces(r, nc ? w.cuts : []), items = [], x, tot = 0, maxW = bw - 120;
  function tw(sz) { var t = 0, i; for (i = 0; i < r.toks.length; i++) t += tsW(r, i, false, sz); return t; }
  for (k = 0; k < sizes.length; k++) { size = sizes[k]; if (tw(size) + (mx + 1) * 2 * pad + mx * gap <= maxW) break; }
  P.forEach(function (p) { var i; p.tw = 0; for (i = p.a; i <= p.b; i++) p.tw += tsW(r, i, i === p.a, size); tot += p.tw + 2 * pad; });
  tot += (P.length - 1) * gap; x = (bw - tot) / 2;
  P.forEach(function (p) {
    var xx, i, wi; p.x = x; p.w = p.tw + 2 * pad; xx = x + pad;
    for (i = p.a; i <= p.b; i++) { wi = tsW(r, i, i === p.a, size); items[i] = { x0: xx, x1: xx + wi, cx: xx + wi / 2, k: r.kind[i], t: r.toks[i] }; xx += wi; }
    x += p.w + gap;
  });
  (nc ? w.cuts : []).forEach(function (c, j) { if (r.toks[c] === "+") { var gx = P[j].x + P[j].w + gap / 2; items[c] = { x0: gx - 20, x1: gx + 20, cx: gx, k: r.kind[c], t: "+", dropped: true }; } });
  return { size: size, pieces: P, items: items, gap: gap, pad: pad };
}
function tsScissor(g, cx, cy, s, col) {   /* two blades pointing DOWN at the strip, two finger rings on top */
  var q = grp(g, { "pointer-events": "none" });
  el("path", { d: "M" + (cx - 10 * s) + " " + (cy - 12 * s) + " L" + (cx + 12 * s) + " " + (cy + 19 * s) + " M" + (cx + 10 * s) + " " + (cy - 12 * s) + " L" + (cx - 12 * s) + " " + (cy + 19 * s), stroke: col, "stroke-width": 5 * s, "stroke-linecap": "round", fill: "none" }, q);
  el("circle", { cx: cx - 11 * s, cy: cy - 17 * s, r: 7 * s, fill: "none", stroke: col, "stroke-width": 4 * s }, q);
  el("circle", { cx: cx + 11 * s, cy: cy - 17 * s, r: 7 * s, fill: "none", stroke: col, "stroke-width": 4 * s }, q);
}
function tsStrip(g, bw, bh, r, w, cutMode) {
  var Lo = tsLayout(r, w, bw, cutMode), size = Lo.size, sh = Math.round(size * 1.7), cy = Math.round(bh * (cutMode ? 0.46 : 0.5)), top = cy - sh / 2, bot = cy + sh / 2, P = Lo.pieces, items = Lo.items, i, j, k, p;
  TS.items = items; TS.top = top; TS.bot = bot; TS.cy = cy; TS.size = size; TS.pieces = P; TS.gap = Lo.gap; TS.markY = Math.max(top - 78, 96);
  var fresh = w.fx && now() - w.fx.t0 < 600 ? w.fx : null;
  P.forEach(function (pc, n) {
    var isNew = fresh && pc.a === (r.toks[fresh.c] === "−" ? fresh.c : fresh.c + 1), ps = isNew ? anim(fresh.t0, 550) : null, pg = grp(g, ps ? { class: "np-cardin", style: ps } : {});
    el("rect", { x: pc.x + 4, y: top + 7, width: pc.w, height: sh, rx: 16, fill: "#1D2330", "fill-opacity": 0.13 }, pg);
    el("rect", { x: pc.x, y: top, width: pc.w, height: sh, rx: 16, fill: "#FFFDF4", stroke: "#CFC8B4", "stroke-width": 2.5 }, pg);
    for (i = pc.a; i <= pc.b; i++) {
      var it = items[i], op = it.k !== "n" && it.k !== "b";
      txt(pg, it.t, it.cx, cy + size * 0.35, { anchor: "middle", fill: op ? C.accent : C.ink }).setAttribute("font-size", size);
    }
    if (cutMode && w.cuts.length) chip(g, pc.x + pc.w / 2, bot + 40, tr("termN", { n: n + 1 }), { size: "micro", h: 46 });
  });
  if (cutMode) w.cuts.forEach(function (c, j2) {   /* the cut: a dashed line through the gap, the dropped + (a - travels with its number), the scissor that did it */
    var gx = P[j2].x + P[j2].w + Lo.gap / 2;
    gline(g, [gx, top - 14], [gx, bot + 14], C.good, 4, "6 8");
    if (r.toks[c] === "+") txt(g, "+", gx, cy + 20, { size: "xl", anchor: "middle", fill: C.accent });
    tsScissor(g, gx, top - 30, 0.95, C.good);
  });
  if (w.hl && now() - w.hl.t0 < 2200) {   /* a refused cut: the bracket (or the x / ÷) glows */
    var a = items[w.hl.a], b = items[w.hl.b];
    el("rect", { x: a.x0 - 8, y: top + 6, width: b.x1 - a.x0 + 16, height: sh - 12, rx: 14, fill: C.coral, "fill-opacity": 0.14, stroke: C.coral, "stroke-width": 6, "pointer-events": "none" }, g);
  }
  return { size: size, sh: sh, items: items };
}
function tsTryCut(r, w, c) {
  var k = r.kind[c], t = r.toks[c], gi;
  if (S.closed) return;
  if (k === "pm") {
    if (tsHas(w.cuts, c)) { say(tr("mDup"), "info"); return; }
    w.cuts.push(c); w.cuts.sort(function (a, b) { return a - b; }); w.fx = { c: c, t0: now() }; w.hl = null; sfx.fold(); tween(700);
    say(w.cuts.length >= r.sites.length ? tr("rCut", { n: r.nT }) : tr(t === "−" ? "mCutM" : "mCutP"), "good");
  } else if (k === "pmIn") {
    r.groups.forEach(function (gr, n) { if (gr[0] < c && gr[1] > c && (gi == null || gr[1] - gr[0] > r.groups[gi][1] - r.groups[gi][0])) gi = n; });
    w.hl = { a: r.groups[gi][0], b: r.groups[gi][1], t0: now() }; tween(2300); softMiss(tr("mIn"));
  } else if (k === "md") { w.hl = { a: c, b: c, t0: now() }; tween(2300); softMiss(tr("mMul", { s: t })); }
  else say(tr("mMiss"), "info");
}
function tsDrop(r, w, x, y) {   /* the scissor (or a bare tap) lands at (x, y): the nearest operator on the strip takes it */
  var best = -1, bd = 1e9, i, it, d, reach;
  if (y < TS.top - 40 || y > TS.bot + 80) { say(tr("mMiss"), "info"); return; }
  for (i = 0; i < r.toks.length; i++) {
    it = TS.items[i]; if (!it || it.k === "n" || it.k === "b" || it.dropped) continue;
    d = Math.abs(x - it.cx); reach = Math.max(64, (it.x1 - it.x0) / 2 + 36);
    if (d <= reach && d < bd) { bd = d; best = i; }
  }
  if (best < 0) say(tr("mMiss"), "info"); else tsTryCut(r, w, best);
}

/* ---- the value step ---- */
function tsEdit(fn) {
  var w = S.w, r = roundOf(), n = r.nT, i = w.sel, s;
  if (S.closed || (i < n && w.ok[i]) || (i >= n && !tsAllOk(w))) return;
  s = i >= n ? w.tot : w.ent[i]; s = fn(s);
  if (s == null) return;
  if (i >= n) w.tot = s; else { w.ent[i] = s; w.bad[i] = ""; }
  sfx.tick();
}
function tsDigit(d) { tsEdit(function (s) { var dg = s.replace("-", ""); if (dg.length >= 3) { say(tr("mDigits"), "info"); return null; } return dg === "0" ? (s.charAt(0) === "-" ? "-" : "") + d : s + d; }); }
function tsMinus() { tsEdit(function (s) { return s.charAt(0) === "-" ? s.slice(1) : "-" + s; }); }
function tsDel() { tsEdit(function (s) { return s.slice(0, -1); }); }
function tsNextSel(r, w) { var i; for (i = 0; i < r.nT; i++) if (!w.ok[i]) { w.sel = i; return; } w.sel = r.nT; }
function tsPickSlot(i) {
  var w = S.w, r = roundOf(); if (S.closed) return;
  if (i >= r.nT) { if (!tsAllOk(w)) { softMiss(tr("mLocked")); return; } w.sel = i; sfx.tick(); return; }
  if (w.ok[i]) return; w.sel = i; sfx.tick();
}
function tsCommit() {
  var r = roundOf(), w = S.w, i = w.sel, v, t;
  if (S.closed) return;
  if (i >= r.nT) {
    if (!tsAllOk(w)) { softMiss(tr("mLocked")); return; }
    if (tsParse(w.tot) == null) { say(tr("mType"), "info"); return; }
    check(); return;
  }
  if (w.ok[i]) return;
  v = tsParse(w.ent[i]); if (v == null) { say(tr("mType"), "info"); return; }
  t = r.terms[i];
  if (v === t.v) {
    w.ok[i] = true; w.bad[i] = ""; sfx.ok(); tsNextSel(r, w);
    say(tr(tsAllOk(w) ? "rCards" : "rCard"), "good");
  } else {
    w.bad[i] = Math.abs(v) === Math.abs(t.v) ? "sign" : "val";
    stepMiss("val", tr(w.bad[i] === "sign" ? "mCardS" : "mCardV"), function () { ENG.reveal(r, "val", S.w); say(ENG.msg(r, "val", "ans"), "info"); });
  }
}
function tsVal(g, bw, bh, r, w) {
  var n = r.nT, kw = 104, gp = 8, y2 = bh - 34 - kw, y1 = y2 - gp - kw, top = 40, chH = Math.min(200, y1 - 20 - top), totW = 220, join = 58, i, sizes = ["prompt", "label", "micro"];
  var cwid = Math.min(430, (bw - 100 - totW - n * join) / n), rowW = n * (cwid + join) + totW, x = (bw - rowW) / 2, slotY = top + chH - kw - 12, allOk = tsAllOk(w), keys = {};
  for (i = 0; i < n; i++) {
    var t = r.terms[i], ok = w.ok[i], sel = w.sel === i && !S.closed && !ok, bad = w.bad[i], sz = T[fitSize(t.text, cwid - 28, sizes)], ty = top + (slotY - top) / 2 + sz * 0.35;
    el("rect", { x: x, y: top, width: cwid, height: chH, rx: 20, fill: "#FFFDF4", stroke: ok ? C.good : "#CFC8B4", "stroke-width": ok ? 4 : 2.5 }, g);
    txt(g, t.text, x + cwid / 2, ty, { size: "prompt", anchor: "middle", maxw: cwid - 28, sizes: sizes });
    if (bad === "sign" && t.neg) {   /* typed without its sign: the minus on the card is circled */
      var mw = measure("−", sz), tw0 = measure(t.text, sz);
      el("circle", { cx: x + cwid / 2 - tw0 / 2 + mw / 2, cy: ty - sz * 0.35, r: sz * 0.62, fill: "none", stroke: C.coral, "stroke-width": 6 }, g);
    }
    var lab = w.ent[i] === "" ? null : tsShow(w.ent[i]);
    var b = bbtn(g, "slot" + i, "card value", x + 14, slotY, cwid - 28, kw, lab, (function (k) { return function () { tsPickSlot(k); }; })(i), { kind: ok ? "good" : "ghost", selected: sel, size: "xl", dim: false });
    if (!lab) el("line", { x1: x + cwid / 2 - 26, x2: x + cwid / 2 + 26, y1: slotY + kw / 2 + 4, y2: slotY + kw / 2 + 4, stroke: sel ? C.accent : C.hair, "stroke-width": 6, "stroke-linecap": "round", "pointer-events": "none" }, b);
    if (bad) el("rect", { x: x + 14, y: slotY, width: cwid - 28, height: kw, rx: 26, fill: "none", stroke: C.coral, "stroke-width": 6, "pointer-events": "none" }, b);
    if (ok) tickMark(b, x + cwid - 40, slotY + 24, 22, C.good);
    txt(g, i < n - 1 ? "+" : "=", x + cwid + join / 2, slotY + kw / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.inkSoft });
    keys["slot" + i] = [x + cwid / 2, slotY + kw / 2];
    x += cwid + join;
  }
  /* the total: locked until every card is right */
  var tsel = w.sel >= n && !S.closed, tlab = allOk && w.tot !== "" ? tsShow(w.tot) : null;
  el("rect", { x: x, y: top, width: totW, height: chH, rx: 20, fill: allOk ? "#FFFDF4" : "#EEF1F5", stroke: S.closed ? C.good : "#CFC8B4", "stroke-width": S.closed ? 4 : 2.5 }, g);
  txt(g, tr("totalW"), x + totW / 2, top + (slotY - top) / 2 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: allOk ? C.ink : C.inkSoft, maxw: totW - 28, sizes: sizes });
  var tb = bbtn(g, "slotT", "total", x + 14, slotY, totW - 28, kw, tlab, function () { tsPickSlot(n); }, { kind: S.closed ? "good" : allOk ? "ghost" : "ghost", selected: tsel, size: "xl", dim: false });
  if (!allOk) {
    var cx = x + totW / 2, cy = slotY + kw / 2;
    el("rect", { x: cx - 19, y: cy - 6, width: 38, height: 30, rx: 6, fill: C.inkSoft, "pointer-events": "none" }, tb);
    el("path", { d: "M" + (cx - 12) + " " + (cy - 4) + " v-11 a12 12 0 0 1 24 0 v11", fill: "none", stroke: C.inkSoft, "stroke-width": 6, "stroke-linecap": "round", "pointer-events": "none" }, tb);
  } else if (!tlab) el("line", { x1: x + totW / 2 - 26, x2: x + totW / 2 + 26, y1: slotY + kw / 2 + 4, y2: slotY + kw / 2 + 4, stroke: tsel ? C.accent : C.hair, "stroke-width": 6, "stroke-linecap": "round", "pointer-events": "none" }, tb);
  keys.slotT = [x + totW / 2, slotY + kw / 2];
  TS.keys = keys;
  if (S.closed) {   /* the working, once the round is done */
    el("rect", { x: 44, y: y1, width: bw - 88, height: kw, rx: 24, fill: C.goodPale, stroke: C.good, "stroke-width": 3 }, g);
    txt(g, r.e + "  →  " + tsSumLine(r), bw / 2, y1 + kw / 2 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: C.goodDark, maxw: bw - 130, sizes: sizes });
    return;
  }
  var kx = (bw - (10 * kw + 9 * gp)) / 2, d;
  for (d = 0; d < 10; d++) bbtn(g, "k" + d, String(d), kx + d * (kw + gp), y1, kw, kw, String(d), (function (q) { return function () { tsDigit(q); }; })(d), { kind: "ghost", size: "xl" });
  bbtn(g, "kminus", "minus", kx, y2, kw, kw, "−", tsMinus, { kind: "ghost", size: "xl" });
  var dl = bbtn(g, "kdel", "delete", kx + kw + gp, y2, kw, kw, null, tsDel, { kind: "ghost" }), dx = kx + kw + gp + kw / 2, dy = y2 + kw / 2;
  el("path", { d: "M" + (dx + 26) + " " + (dy - 18) + " h-34 l-24 18 l24 18 h34 z", fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linejoin": "round", "pointer-events": "none" }, dl);
  el("path", { d: "M" + (dx - 2) + " " + (dy - 8) + " l16 16 M" + (dx + 14) + " " + (dy - 8) + " l-16 16", stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round", "pointer-events": "none" }, dl);
  var ok2 = bbtn(g, "kok", "tick", kx + 2 * (kw + gp), y2, 232, kw, null, tsCommit, { kind: "primary" });
  tickMark(ok2, kx + 2 * (kw + gp) + 116, y2 + kw / 2 + 2, 44, "#fff");
}

function tsReset() { var w = S.w; if (S.closed) return; w.cuts = []; w.hl = null; w.fx = null; w.drag = null; sfx.tick(); say(stageSay(), "info"); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { var n = r.nT, z = function (v) { var a = [], i; for (i = 0; i < n; i++) a.push(v); return a; }; return { cuts: [], drag: null, hl: null, fx: null, sel: 0, ent: z(""), ok: z(false), bad: z(""), tot: "" }; },
  task: function (r, id) { return tr(id === "pick" ? "tPick" : id === "cut" ? "tCut" : "tVal", { e: r.e }); },
  say: function (r, id) { return tr(id === "pick" ? "sPick" : id === "cut" ? "sCut" : "sVal"); },
  ready: function (r, id, w) { return id === "cut" ? w.cuts.length >= 1 : tsAllOk(w) && tsParse(w.tot) != null; },
  judge: function (r, id, w) {
    if (id === "cut") { var left = r.sites.filter(function (c) { return !tsHas(w.cuts, c); }).length; return left ? { kind: "few", n: left } : null; }
    if (!tsAllOk(w)) return { kind: "cards" };
    return tsParse(w.tot) === r.total ? null : { kind: "tot" };
  },
  reveal: function (r, id, w) {
    if (id === "cut") { w.cuts = r.sites.slice(); w.drag = null; w.hl = null; }
    if (id === "val") { w.ent = r.terms.map(function (t) { return t.v < 0 ? "-" + (-t.v) : String(t.v); }); w.ok = r.terms.map(function () { return true; }); w.bad = r.terms.map(function () { return ""; }); w.tot = r.total < 0 ? "-" + (-r.total) : String(r.total); w.sel = r.nT; }
  },
  pick: function (r) { return { opts: tsOpts(r).map(function (n) { return tr("nTerms", { n: n }); }), ans: tr("nTerms", { n: r.nT }) }; },
  truth: function (r) { return tsN(r.total); },
  msg: function (r, id, kind, j) {
    if (id === "pick") return kind === "right" ? tr("rPick", { n: r.nT }) : kind === "ans" ? tr("aPick") : tr("mPick");
    if (id === "cut") return kind === "right" ? tr("rCut", { n: r.nT }) : kind === "ans" ? tr("aCut") : tr("mCutFew");
    return kind === "right" ? tr("rVal", { v: tsN(r.total) }) : kind === "ans" ? tr("aVal", { v: tsN(r.total) }) : tr("mTot");
  },
  hints: function (r, id) {
    if (id === "pick") return [tr("hO"), tr("hS"), tr("hP3", { k: r.sites.length, n: r.nT })];
    if (id === "cut") return [tr("hO"), tr("hS"), tr("hS2")];
    return [tr("hVo"), tr("hV2"), tr("hV3")];
  },
  working: function (r) {
    var and = " " + tr("andW") + " ", ls = [tr("wT", { t: r.terms.map(function (t) { return t.text; }).join(", ").replace(/, ([^,]*)$/, and + "$1") })], comp = r.terms.filter(function (t) { return t.body.length > 1; });
    if (comp.length) ls.push(tr("wV", { t: comp.map(function (t) { return t.text + " = " + tsN(t.v); }).join("; ") }));
    ls.push(tr("wS", { s: tsSumLine(r) }), tr("wL")); return ls;
  },
  snap: function (r, w, id) { return { expression: r.src, cuts: w.cuts.length, termCards: id === "val" || S.closed ? r.terms.map(function (t) { return t.text; }) : [], termValues: w.ent.slice(), total: w.tot }; },
  solve: function (r, id, w) { if (id === "cut") this.reveal(r, id, w); if (id === "val") this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id === "cut") w.cuts = r.sites.length > 1 ? [r.sites[0]] : [];
    if (id === "val") { this.reveal(r, id, w); w.tot = String(r.total + 1); }
  },
  introArt: function (g, x, y, w, h) {
    var s = tsLayout(RR[0], { cuts: [] }, w, false), i; g = grp(g, { transform: "translate(" + x + "," + (y + h / 2 - 40) + ")" });
    s.pieces.forEach(function (p) { el("rect", { x: p.x, y: -45, width: p.w, height: 90, rx: 16, fill: "#FFFDF4", stroke: "#CFC8B4", "stroke-width": 2.5 }, g); for (i = p.a; i <= p.b; i++) txt(g, s.items[i].t, s.items[i].cx, 18, { anchor: "middle", fill: C.ink }).setAttribute("font-size", 52); });
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, r = roundOf(), d;
    if (stepId() !== "cut") return;
    if (kind === "down") { if (name.charAt(0) === "m") w.drag = { c: +name.slice(1), x: x, y: y, live: false }; return; }
    if (kind === "move") { if (w.drag) { w.drag.x = x; w.drag.y = y; w.drag.live = !!moved; } return; }
    if (kind === "cancel") { w.drag = null; return; }
    d = w.drag; w.drag = null;
    if (d) { if (moved) tsDrop(r, w, x, y); else tsTryCut(r, w, d.c); return; }
    if (!moved && name === "") tsDrop(r, w, x, y);
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId();
    if (id === "pick") { tsStrip(g, bw, bh, r, w, false); return; }
    if (id === "val") { tsVal(g, bw, bh, r, w); return; }
    var st = tsStrip(g, bw, bh, r, w, true), my = TS.markY, marks = [];
    chip(g, 44 + 70, bh - 34 - 26, tr("cutsN", { n: w.cuts.length }), { size: "micro", minw: 140 });
    bbtn(g, "reset", "Reset", bw - 44 - 250, bh - 34 - 104, 250, 104, tr("reset"), tsReset, { kind: "ghost", size: "prompt", disabled: S.closed || !w.cuts.length });
    if (!S.closed) r.signs.forEach(function (c) {
      if (tsHas(w.cuts, c)) return;
      var it = TS.items[c], dr = w.drag && w.drag.c === c && w.drag.live ? w.drag : null, px = dr ? dr.x : it.cx, py = dr ? dr.y : my;
      if (!dr) gline(g, [it.cx, my + 40], [it.cx, TS.top - 4], C.purple, 4, "4 10");
      marks.push([c, px, py, !!dr]);
    });
    marks.forEach(function (m) {   /* the grab handles go LAST, so nothing drawn later sits on top of the press */
      var h = grp(g, { "data-drag": "m" + m[0] });
      el("circle", { cx: m[1], cy: m[2], r: 52, fill: "transparent" }, h);
      el("circle", { cx: m[1], cy: m[2], r: 40, fill: "#fff", stroke: C.purple, "stroke-width": m[3] ? 6 : 4, "pointer-events": "none" }, h);
      tsScissor(h, m[1], m[2] - 2, 1, C.purple);
    });
  },
  geo: function () {
    var r = roundOf(), w = S.w;
    return { stripTop: TS.top, stripBot: TS.bot, cy: TS.cy, markY: TS.markY, size: TS.size, sites: r.sites, signs: r.signs, kind: r.kind, cuts: w.cuts.slice(), keys: TS.keys,
      items: TS.items.map(function (it) { return it ? { cx: it.cx, k: it.k, t: it.t } : null; }) };
  },
  pillKeys: { sPick: 0, sCut: 0, sVal: 0, rPick: { n: 3 }, mPick: 0, aPick: 0, mCutM: 0, mCutP: 0, mIn: 0, mMul: { s: "÷" }, mMiss: 0, mDup: 0, rCut: { n: 3 }, mCutFew: 0, aCut: 0,
    mCardS: 0, mCardV: 0, rCard: 0, rCards: 0, mType: 0, mLocked: 0, mDigits: 0, mTot: 0, rVal: { v: "−71" }, aVal: { v: "−71" },
    hO: 0, hS: 0, hS2: 0, hP3: { k: 2, n: 3 }, hVo: 0, hV2: 0, hV3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "term_splitter" });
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
