// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch3_viral_newtools/class7_ch3_digit_by_digit_zoom_locator.html ("Digit by Digit Zoom Locator", M3.S20.T20.C150.2D1; the HTML's own id was class7_ch3_digit_by_digit_zoom_locator).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S20.T20.C150.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Digit by Digit Zoom Locator board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Digit by Digit Zoom Locator"></svg>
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
/* Digit by Digit Zoom Locator · M3.S20.T20.C150.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 3 A Peek Beyond the Point.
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
var TOOL_ID = "M3.S20.T20.C150.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch3:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Digit by Digit Zoom Locator
// KEY: digit_by_digit_zoom_locator
// PICS: hero_locator

/* NCERT Ganita Prakash Grade 7 ch 3 (A Peek Beyond the Point), "Locating Decimals on the Number Line". Slot M3.S20.T20.C150.2D1.
   Learning object: the ZOOM. Each digit of a decimal opens one gap of the line into 10 equal parts. Rounds 1-3: the child zooms from the line 0 to 10, digit by digit,
   and sets the marker (4.185, 9.876, 0.407). Rounds 4-6: a line with two named marks is given; the child finds what one part is worth and TYPES the marked point
   (7.5, 8.05, 4.85). Every value is an exact integer count (thousandths on the zoom lines, hundredths on the given lines) and is formatted by thS / hdS. */
Object.assign(STR, {
  title: ["Digit by Digit Zoom Locator", "अंक-अंक ज़ूम से स्थान खोजो", "અંક-અંક ઝૂમથી સ્થાન શોધો"],
  blurb: ["Zoom in one digit at a time. Find the exact spot.", "एक-एक अंक से ज़ूम करो। सही जगह खोजो।", "એક-એક અંકથી ઝૂમ કરો. સાચી જગ્યા શોધો."],
  finishTitle: ["Decimals located and read", "दशमलव खोजे और पढ़े", "દશાંશ શોધ્યા અને વાંચ્યા"],
  /* tasks */
  tLoc: ["Zoom in, digit by digit, to find {d}.", "{d} खोजने के लिए एक-एक अंक से ज़ूम करो।", "{d} શોધવા એક-એક અંકથી ઝૂમ કરો."],
  tRead: ["Marks {a} and {b} are 10 equal parts apart. Type the marked point.", "{a} और {b} के बीच 10 बराबर भाग हैं। निशान वाला बिंदु लिखो।", "{a} અને {b} વચ્ચે 10 સરખા ભાગ છે. નિશાનવાળું બિંદુ લખો."],
  pEnd: ["Which marks are the ends of the last line?", "आख़िरी रेखा के सिरे कौन-से निशान हैं?", "છેલ્લી રેખાના છેડા કયા નિશાન છે?"],
  pPart: ["What is one part of the last line worth?", "आख़िरी रेखा का एक भाग कितना है?", "છેલ્લી રેખાનો એક ભાગ કેટલો છે?"],
  pWhole: ["Which two whole numbers is it between?", "यह किन दो पूर्ण संख्याओं के बीच है?", "તે કયા બે પૂર્ણ સંખ્યાઓ વચ્ચે છે?"],
  pSize: ["What is one part of this line worth?", "इस रेखा का एक भाग कितना है?", "આ રેખાનો એક ભાગ કેટલો છે?"],
  /* the pill: what to do now */
  sZoom: ["Tap the part that holds {d}.", "वह भाग दबाओ जिसमें {d} है।", "જેમાં {d} છે તે ભાગ ટેપ કરો."],
  sTick: ["Tap the mark where {d} sits.", "वह निशान दबाओ जहाँ {d} है।", "{d} જ્યાં છે તે નિશાન ટેપ કરો."],
  sPick: ["Look at the lines. Pick an answer.", "रेखाएँ देखो। उत्तर चुनो।", "રેખાઓ જુઓ. જવાબ પસંદ કરો."],
  sRead: ["Count the parts, then type the point.", "भाग गिनो, फिर बिंदु लिखो।", "ભાગ ગણો, પછી બિંદુ લખો."],
  /* what the board just did (no try used) */
  mIn: ["Now the line runs {a} to {b}.", "अब रेखा {a} से {b} तक है।", "હવે રેખા {a} થી {b} સુધી છે."],
  mOut: ["{a} to {b} has no {d}. Zoom out.", "{a} से {b} में {d} नहीं। वापस जाओ।", "{a} થી {b} માં {d} નથી. પાછા જાઓ."],
  mPlaced: ["Marker at {v}. Press Check.", "निशान {v} पर है। जाँचें दबाओ।", "નિશાન {v} પર છે. તપાસો દબાવો."],
  mFull: ["That is enough digits.", "इतने अंक काफ़ी हैं।", "આટલા અંક પૂરતા છે."],
  mCnt: ["{n} parts counted from {s}.", "{s} से {n} भाग गिने।", "{s} થી {n} ભાગ ગણ્યા."],
  /* right / miss / answer */
  rLoc: ["Found! {d} sits exactly there.", "मिल गया! {d} ठीक वहीं है।", "મળી ગયું! {d} બરાબર ત્યાં છે."],
  mPath: ["Digit {n} opened {a}–{b}. Look again.", "अंक {n} ने {a}–{b} खोला। फिर देखो।", "અંક {n} એ {a}–{b} ખોલ્યું. ફરી જુઓ."],
  mTick: ["Marker is at {v}, not {d}.", "निशान {v} पर है, {d} पर नहीं।", "નિશાન {v} પર છે, {d} પર નહીં."],
  aLoc: ["Here is the zoom path to {d}.", "{d} तक ज़ूम का रास्ता यह रहा।", "{d} સુધીનો ઝૂમનો માર્ગ આ રહ્યો."],
  rEnd: ["Right! The last line is {x}.", "सही! आख़िरी रेखा {x} है।", "સાચું! છેલ્લી રેખા {x} છે."],
  rPart: ["Right! One part is {x}.", "सही! एक भाग {x} है।", "સાચું! એક ભાગ {x} છે."],
  rWhole: ["Right! It lies between {x}.", "सही! यह {x} के बीच है।", "સાચું! તે {x} વચ્ચે છે."],
  mPick: ["Look at the end marks again.", "सिरों के निशान फिर देखो।", "છેડાનાં નિશાન ફરી જુઓ."],
  mSize: ["Divide the end gap by 10 parts.", "सिरों के अंतर को 10 भागों में बाँटो।", "છેડાના અંતરને 10 ભાગમાં વહેંચો."],
  aPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  rRead: ["Yes! The point is {v}.", "हाँ! बिंदु {v} है।", "હા! બિંદુ {v} છે."],
  mWhole: ["Each part is {p}, not 1. Recount.", "हर भाग {p} है, 1 नहीं। फिर गिनो।", "દરેક ભાગ {p} છે, 1 નહીં. ફરી ગણો."],
  mBelow: ["{t} is before the first mark {s}.", "{t}, पहले निशान {s} से पहले है।", "{t}, પહેલા નિશાન {s} પહેલાં છે."],
  mCount: ["{t} is not it. Count the parts again.", "{t} नहीं है। भाग फिर गिनो।", "{t} નથી. ભાગ ફરી ગણો."],
  aRead: ["Here is how the point is read.", "बिंदु ऐसे पढ़ा जाता है।", "બિંદુ આ રીતે વંચાય છે."],
  /* hints: 3 rungs each */
  hZ1: ["Which two whole numbers is {d} between?", "{d} किन दो पूर्ण संख्याओं के बीच है?", "{d} કયા બે પૂર્ણ સંખ્યાઓ વચ્ચે છે?"],
  hZ2: ["Zoom in: the gap has 10 equal parts.", "ज़ूम करो: अंतर में 10 बराबर भाग हैं।", "ઝૂમ કરો: અંતરમાં 10 સરખા ભાગ છે."],
  hZ3: ["The next digit tells which part to open.", "अगला अंक बताता है कौन-सा भाग खोलना है।", "આગળનો અંક કહે છે કયો ભાગ ખોલવો."],
  hE1: ["Look at the last line on the board.", "बोर्ड की आख़िरी रेखा देखो।", "બોર્ડની છેલ્લી રેખા જુઓ."],
  hE2: ["Read the marks at its two ends.", "उसके दोनों सिरों के निशान पढ़ो।", "તેના બંને છેડાનાં નિશાન વાંચો."],
  hE3: ["The last zoom opened one part above.", "आख़िरी ज़ूम ने ऊपर का एक भाग खोला।", "છેલ્લા ઝૂમે ઉપરનો એક ભાગ ખોલ્યો."],
  hP1: ["Every zoom cuts a gap into 10 parts.", "हर ज़ूम अंतर को 10 भागों में बाँटता है।", "દરેક ઝૂમ અંતરને 10 ભાગમાં વહેંચે છે."],
  hP2: ["Find the gap between the end marks.", "सिरों के निशानों का अंतर ढूँढो।", "છેડાનાં નિશાન વચ્ચેનું અંતર શોધો."],
  hP3: ["Share that gap into 10 equal parts.", "उस अंतर को 10 बराबर भागों में बाँटो।", "તે અંતરને 10 સરખા ભાગમાં વહેંચો."],
  hW1: ["Look at the first line, 0 to 10.", "पहली रेखा देखो, 0 से 10 तक।", "પહેલી રેખા જુઓ, 0 થી 10."],
  hW2: ["Which gap did the first zoom open?", "पहले ज़ूम ने कौन-सा अंतर खोला?", "પહેલા ઝૂમે કયું અંતર ખોલ્યું?"],
  hW3: ["The first digit names that gap.", "पहला अंक उस अंतर का नाम बताता है।", "પહેલો અંક તે અંતર કહે છે."],
  hS1: ["Read the two named end marks.", "नाम लिखे दोनों सिरों के निशान पढ़ो।", "નામવાળા બંને છેડાનાં નિશાન વાંચો."],
  hS2: ["Find the gap between those two marks.", "उन दोनों निशानों का अंतर ढूँढो।", "તે બંને નિશાન વચ્ચેનું અંતર શોધો."],
  hR1: ["First find what one part is worth.", "पहले एक भाग का मान ढूँढो।", "પહેલાં એક ભાગની કિંમત શોધો."],
  hR2: ["Tap the marks to count the parts.", "भाग गिनने के लिए निशान दबाओ।", "ભાગ ગણવા નિશાન ટેપ કરો."],
  hR3: ["Start mark plus parts times one part.", "शुरू का निशान + भाग × एक भाग।", "શરૂનું નિશાન + ભાગ × એક ભાગ."],
  /* the working card */
  wZoom: ["Zoom {n}: {a} to {b} (digit {x})", "ज़ूम {n}: {a} से {b} (अंक {x})", "ઝૂમ {n}: {a} થી {b} (અંક {x})"],
  wMark: ["Then the marker goes to {d}.", "फिर निशान {d} पर जाता है।", "પછી નિશાન {d} પર જાય છે."],
  wGap: ["One part = ({e} − {s}) ÷ 10 = {p}", "एक भाग = ({e} − {s}) ÷ 10 = {p}", "એક ભાગ = ({e} − {s}) ÷ 10 = {p}"],
  wPoint: ["Point = {s} + {n} × {p} = {v}", "बिंदु = {s} + {n} × {p} = {v}", "બિંદુ = {s} + {n} × {p} = {v}"],
  /* board labels */
  zoomOut: ["Zoom out", "ज़ूम घटाओ", "ઝૂમ ઘટાડો"],
  ansHere: ["Your answer", "तुम्हारा उत्तर", "તમારો જવાબ"],
  counted: ["Parts counted: {n}", "गिने भाग: {n}", "ગણેલા ભાગ: {n}"],
  lineIs: ["The line runs {a} to {b} in 10 parts.", "रेखा {a} से {b} तक, 10 भागों में।", "રેખા {a} થી {b} સુધી, 10 ભાગમાં."]
});

var PART = [1000, 100, 10, 1], SPAN = [10000, 1000, 100, 10], ZMS = 420;
var GEO = {};
/* R.k "loc": v = the decimal in thousandths; R.k "read": s = first named mark, step = one part, n = parts to the point, N = parts drawn, ans, all in hundredths */
var RR = [
  { k: "loc", v: 4185, steps: ["zoom", "pickA"], pick: ["pEnd", "rEnd", "4.18 – 4.19", ["4.1 – 4.2", "4.18 – 4.19", "4.185 – 4.19"]] },
  { k: "loc", v: 9876, steps: ["zoom", "pickA"], pick: ["pPart", "rPart", "0.001", ["0.01", "0.001", "0.1"]] },
  { k: "loc", v: 407, steps: ["zoom", "pickA"], pick: ["pWhole", "rWhole", "0 – 1", ["0.4 – 0.5", "4 – 5", "0 – 1"]] },
  { k: "read", s: 500, step: 50, n: 5, N: 10, ans: 750, steps: ["pickA", "read"], pick: ["pSize", "rPart", "0.5", ["1", "0.5", "0.1"]] },
  { k: "read", s: 800, step: 1, n: 5, N: 10, ans: 805, steps: ["pickA", "read"], pick: ["pSize", "rPart", "0.01", ["0.01", "0.1", "0.05"]] },
  { k: "read", s: 430, step: 5, n: 11, N: 12, ans: 485, steps: ["pickA", "read"], pick: ["pSize", "rPart", "0.05", ["0.5", "0.1", "0.05"]] }
];

function dgs(v) { return [Math.floor(v / 1000) % 10, Math.floor(v / 100) % 10, Math.floor(v / 10) % 10, v % 10]; }
function thS(n) { var ip = Math.floor(n / 1000), f = n % 1000; if (!f) return String(ip); return ip + "." + String(1000 + f).slice(1).replace(/0+$/, ""); }
function hdS(n) { var ip = Math.floor(n / 100), f = n % 100; if (!f) return String(ip); return ip + "." + String(100 + f).slice(1).replace(/0+$/, ""); }
function lineOf(path, lv) { var s = 0, i; for (i = 0; i < lv; i++) s += path[i] * PART[i]; return { s: s, e: s + SPAN[lv], part: PART[lv] }; }
function typedTh(t) {   /* what the child typed, in thousandths (null if there is no digit yet) */
  if (!t || !/\d/.test(t)) return null; var p = t.split("."); return parseInt(p[0] || "0", 10) * 1000 + parseInt(((p[1] || "") + "000").slice(0, 3), 10);
}
function pickSlots(r) { return { x: r.pick[2] }; }
function readWhole(r) { var ref = r.n >= 10 ? 10 : 0; return [(r.s + ref * r.step + (r.n - ref) * 100) * 10, (r.s + r.n * 100) * 10]; }
function lineHolds(path, v) { var ln = lineOf(path, path.length); return v >= ln.s && v < ln.e; }

/* ---- actions ---- */
function zoomIn(i) {
  var w = S.w, r = roundOf(); if (S.closed || w.path.length >= 3) return;
  w.path.push(i); w.marker = null; w.zAt = now(); tween(ZMS); sfx.fold(); R.lastAct = now();
  var ln = lineOf(w.path, w.path.length), d = thS(r.v);
  if (!lineHolds(w.path, r.v)) { sfx.miss(); say(tr("mOut", { a: thS(ln.s), b: thS(ln.e), d: d }), "miss"); }
  else if (w.path.length === 3) say(tr("sTick", { d: d }));
  else say(tr("mIn", { a: thS(ln.s), b: thS(ln.e) }));
}
function placeTick(i) {
  var w = S.w; if (S.closed || w.path.length < 3) return; var ln = lineOf(w.path, 3);
  w.marker = i; sfx.pop(); say(tr("mPlaced", { v: thS(ln.s + i * ln.part) }));
}
function zoomOut() {
  var w = S.w; if (S.closed) return;
  if (w.marker != null) w.marker = null; else if (w.path.length) w.path.pop(); else return;
  w.zAt = 0; sfx.tick(); say(stageSay());
}
function countTo(i) {
  var w = S.w, r = roundOf(); if (S.closed) return; w.cnt = i; sfx.tick();
  say(i ? tr("mCnt", { n: i, s: hdS(r.s) }) : stageSay());
}
function keyDigit(d) {
  var w = S.w; if (S.closed) return;
  if (d === ".") { if (w.typ.indexOf(".") >= 0) return; w.typ = w.typ ? w.typ + "." : "0."; sfx.tick(); return; }
  var dot = w.typ.indexOf(".");
  if (w.typ.length >= 6 || (dot >= 0 && w.typ.length - dot > 3)) { say(tr("mFull")); return; }
  w.typ = w.typ === "0" ? d : w.typ + d; sfx.tick();
}
function keyBack() { var w = S.w; if (S.closed) return; w.typ = w.typ.slice(0, -1); sfx.tick(); }

/* ---- drawing parts ---- */
function zone(g, id, aria, x, y, w, h, fn) {   /* an invisible tap target of at least 104 x 104 units */
  var z = grp(g, {}); el("rect", { x: x, y: y, width: w, height: h, fill: "transparent" }, z); mkTap(z, id, aria, A(fn), false); return z;
}
function pin(g, x, yTop, yBase, col, q) {   /* a marker flag standing on the line */
  el("line", { x1: x, y1: yTop, x2: x, y2: yBase, stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, g);
  el("circle", { cx: x, cy: yTop, r: 21, fill: col, stroke: "#fff", "stroke-width": 3 }, g);
  if (q) txt(g, "?", x, yTop + 11, { size: "micro", anchor: "middle", fill: "#fff" });
}
function cellsAt(g, xAt, pitchS, BY, BH, n, hi, cnt) {
  var i; for (i = 0; i < n; i++) el("rect", { x: xAt(i), y: BY, width: pitchS, height: BH, fill: i === hi ? "#F8D56B" : cnt != null && i < cnt ? C.accentPale : i % 2 ? "#fff" : "#FFF3DA", stroke: C.accentDark, "stroke-width": 3 }, g);
}
function funnel(g, x0, y0, x1, y1, X0, X1, Y) {   /* dashed lines from the chosen part (x0..x1 at y0) to the ends of the opened line (X0..X1 at Y) */
  gline(g, [x0, y0], [X0, Y], C.purple, 4, "10 8"); gline(g, [x1, y0], [X1, Y], C.purple, 4, "10 8");
}
function digitCard(g, r, w) {
  var dg = dgs(r.v), str = thS(r.v), lit = w.marker != null ? 4 : w.path.length, x = 64, k, c;
  card(g, 44, 44, 270, 96, { flat: true, r: 22 });
  for (c = 0; c < str.length; c++) {
    var isDot = str[c] === ".", bw2 = isDot ? 22 : 46, kk = c === 0 ? 0 : c - 1, st = isDot ? 0 : kk < lit ? 1 : kk === lit ? 2 : 3;
    if (!isDot) el("rect", { x: x, y: 56, width: bw2, height: 72, rx: 12, fill: st === 2 ? C.warmPale : st === 1 ? C.accentPale : "#fff", stroke: st === 2 ? C.warm : st === 1 ? C.accent : C.hair, "stroke-width": st === 2 ? 5 : 3 }, g);
    txt(g, str[c], x + bw2 / 2, 56 + 36 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: isDot ? C.ink : st === 3 ? C.inkSoft : C.ink });
    x += bw2 + 6;
  }
}

/* ---- the zoom step: the big line, the funnel from the part just chosen, the digit card and the stack of lines visited ---- */
function zoomBoard(g, r, w, bw, bh) {
  var X0 = 376, X1 = bw - 46, wd = X1 - X0, pitch = wd / 10, BY = 214, BH = 104, PY = 62, PH = 30, path = w.path, lv = path.length, ln = lineOf(path, lv), ci = lv ? path[lv - 1] : 0, i;
  var p = w.zAt ? ease((now() - w.zAt) / ZMS) : 1, done = p >= 1, sc = lv && !done ? 0.1 + 0.9 * p : 1, a = lv && !done ? (X0 + ci * pitch) * (1 - p) + X0 * p : X0;
  function xAt(k) { return a + k * pitch * sc; }
  GEO = { X0: X0, pitch: pitch, BY: BY, BH: BH, lv: lv, ln: ln, cx: function (k) { return X0 + (k + 0.5) * pitch; } };
  digitCard(g, r, w);
  for (i = 0; i <= lv; i++) { var cl = lineOf(path, i); pill2(g, 44, 156 + i * 46, 270, 40, thS(cl.s) + " – " + thS(cl.e), { size: "micro", fill: i === lv ? C.accentPale : "#fff", stroke: i === lv ? C.accent : C.hair }); }
  if (lv > 0) {
    for (i = 0; i < 10; i++) el("rect", { x: X0 + i * pitch, y: PY, width: pitch, height: PH, fill: i === ci ? "#F8D56B" : "#fff", stroke: C.accentDark, "stroke-width": 2.5 }, g);
    funnel(g, X0 + ci * pitch, PY + PH, X0 + (ci + 1) * pitch, PY + PH, xAt(0), xAt(10), BY);
  }
  cellsAt(g, xAt, pitch * sc, BY, BH, 10, -1, null);
  for (i = 0; i <= 10; i++) {
    gline(g, [xAt(i), BY - 6], [xAt(i), BY + BH + (i % 10 ? 12 : 22)], C.accentDark, 3);
    if (done) {
      if (lv < 3 && i < 10) txt(g, String(i), xAt(i) + pitch / 2, BY + BH / 2 + 11, { size: "label", anchor: "middle", fill: C.inkSoft, weight: REG });
      txt(g, thS(ln.s + i * ln.part), xAt(i), BY + BH + 44, { size: "micro", anchor: "middle", fill: w.marker === i && lv === 3 ? C.brand : C.ink, weight: w.marker === i && lv === 3 ? BOLD : REG });
    }
  }
  if (lv === 3 && w.marker != null && done) pin(g, xAt(w.marker), BY - 40, BY, C.brand);
  if (done) chip(g, (X0 + X1) / 2, 430, tr("lineIs", { a: thS(ln.s), b: thS(ln.e) }), { size: "micro", fill: "#fff" });
  bbtn(g, "zout", "Zoom out", 44, 354, 270, 104, tr("zoomOut"), zoomOut, { kind: "ghost", size: "prompt", disabled: S.closed || (!lv && w.marker == null) });
  if (done && !S.closed) {   /* the tap targets go LAST */
    if (lv < 3) for (i = 0; i < 10; i++) zone(g, "part:" + i, "part " + i, X0 + i * pitch, BY, pitch, BH, (function (k) { return function () { zoomIn(k); }; })(i));
    else for (i = 0; i <= 10; i++) zone(g, "tick:" + i, "mark " + i, X0 + i * pitch - pitch / 2, BY - 10, pitch, BH + 70, (function (k) { return function () { placeTick(k); }; })(i));
  }
}

/* ---- the stack of lines (the question step of rounds 1-3): every line opened, with the part chosen in each ---- */
function ladder(g, r, bw, bh) {
  var dg = dgs(r.v), X0 = 150, X1 = bw - 150, pitch = (X1 - X0) / 10, BHt = 34, y0 = 70, stp = Math.min(96, (bh - 86 - 110) / 3), k, i;
  for (k = 0; k < 4; k++) {
    var ln = lineOf(dg, k), y = y0 + k * stp;
    for (i = 0; i < 10; i++) el("rect", { x: X0 + i * pitch, y: y, width: pitch, height: BHt, fill: k < 3 && i === dg[k] ? "#F8D56B" : "#fff", stroke: C.accentDark, "stroke-width": 2.5 }, g);
    txt(g, thS(ln.s), X0 - 14, y + BHt / 2 + 11, { size: "micro", anchor: "end" });
    txt(g, thS(ln.e), X1 + 14, y + BHt / 2 + 11, { size: "micro", anchor: "start" });
    if (k < 3) funnel(g, X0 + dg[k] * pitch, y + BHt, X0 + (dg[k] + 1) * pitch, y + BHt, X0, X1, y + stp);
  }
  var yl = y0 + 3 * stp; pin(g, X0 + dg[3] * pitch, yl - 34, yl, C.brand);
  txt(g, thS(r.v), X0 + dg[3] * pitch, yl + BHt + 40, { size: "micro", anchor: "middle", fill: C.brand });
}

/* ---- a given line with two named marks and a marked point (rounds 4-6) ---- */
function readBoard(g, r, w, bw, bh, live) {
  var X0 = live ? 88 : 70, X1 = bw - X0, N = r.N, pitch = (X1 - X0) / N, BY = live ? 190 : Math.round(bh / 2 - 80), BH = 104, i, cnt = live ? w.cnt : null;
  function xAt(k) { return X0 + k * pitch; }
  GEO = { X0: X0, pitch: pitch, BY: BY, BH: BH, N: N };
  cellsAt(g, xAt, pitch, BY, BH, N, -1, cnt);
  for (i = 0; i <= N; i++) {
    var named = i === 0 || i === 10;
    gline(g, [xAt(i), BY - (named ? 14 : 6)], [xAt(i), BY + BH + (named ? 24 : 12)], C.accentDark, named ? 5 : 3);
    if (named) txt(g, hdS(r.s + i * r.step), xAt(i), BY + BH + 62, { size: "label", anchor: "middle", fill: C.ink });
  }
  gline(g, [xAt(N), BY + BH / 2], [Math.min(X1 + 22, bw - 40), BY + BH / 2], C.accentDark, 5, N > 10 ? "4 10" : null);
  pin(g, xAt(r.n), BY - 40, BY + 10, C.brand, true);
  if (live) {
    var typ = w.typ;
    el("rect", { x: 44, y: 44, width: 420, height: 80, rx: 22, fill: "#fff", stroke: S.closed ? C.good : C.accent, "stroke-width": 4 }, g);
    if (typ) txt(g, typ, 70, 44 + 40 + T.xl * 0.35, { size: "xl", fill: S.closed ? C.goodDark : C.ink, maxw: 370, sizes: ["xl", "prompt"] });
    else txt(g, tr("ansHere"), 70, 44 + 40 + T.label * 0.35, { size: "label", fill: C.inkSoft, weight: REG, maxw: 370 });
    pill2(g, 500, 44, 420, 80, tr("counted", { n: w.cnt }), { size: "label", fill: w.cnt ? C.accentPale : "#fff", stroke: w.cnt ? C.accent : C.hair });
    keypad(g, bw, bh, S.closed);
    if (!S.closed) for (i = 1; i <= N; i++) zone(g, "cnt:" + i, "count " + i, xAt(i) - pitch / 2, BY - 10, pitch, BH + 70, (function (k) { return function () { countTo(w.cnt === k ? k - 1 : k); }; })(i));
  }
}
function keypad(g, bw, bh, off) {
  var x0 = 44, tot = bw - 88, kg = 8, kw = (tot - 11 * kg) / 12, py = bh - 144, keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", ".", "back"];
  keys.forEach(function (key, n) {
    var x = x0 + n * (kw + kg);
    if (key === "back") mkIconBtn(g, "k:back", "delete", x, py, kw, 104, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
      el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
    }, null, keyBack, { kind: "ghost", disabled: off || !S.w.typ });
    else bbtn(g, "k:" + key, key === "." ? "point" : key, x, py, kw, 104, key, function () { keyDigit(key); }, { kind: "ghost", size: "xl", disabled: off });
  });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return r.k === "loc" ? { path: [], marker: null, zAt: 0 } : { typ: "", cnt: 0 }; },
  task: function (r, id) {
    if (id === "zoom") return tr("tLoc", { d: thS(r.v) });
    if (id === "read") return tr("tRead", { a: hdS(r.s), b: hdS(r.s + 10 * r.step) });
    return tr(r.pick[0]);
  },
  say: function (r, id, w) {
    if (id === "zoom") return tr(w.path.length < 3 ? "sZoom" : "sTick", { d: thS(r.v) });
    return tr(id === "read" ? "sRead" : "sPick");
  },
  ready: function (r, id, w) { return id === "zoom" ? w.marker != null : id === "read" ? typedTh(w.typ) != null : true; },
  judge: function (r, id, w) {
    var dg, k, ln;
    if (id === "zoom") {
      dg = dgs(r.v);
      for (k = 0; k < 3; k++) if (w.path[k] !== dg[k]) { ln = lineOf(w.path, k + 1); return { kind: "path", n: k + 1, a: thS(ln.s), b: thS(ln.e) }; }
      ln = lineOf(w.path, 3); return w.marker === dg[3] ? null : { kind: "tick", v: thS(ln.s + w.marker * ln.part) };
    }
    var v = typedTh(w.typ), t = w.typ.replace(/\.$/, "");
    if (v === r.ans * 10) return null;
    if (v < r.s * 10) return { kind: "below", t: t };
    return readWhole(r).indexOf(v) >= 0 ? { kind: "whole", t: t } : { kind: "count", t: t };
  },
  reveal: function (r, id, w) {
    if (id === "zoom") { w.path = dgs(r.v).slice(0, 3); w.marker = dgs(r.v)[3]; w.zAt = 0; }
    if (id === "read") { w.typ = hdS(r.ans); w.cnt = r.n; }
  },
  pick: function (r) { var p = r.pick; return { opts: p[3].map(function (k) { return tr(k); }), ans: tr(p[2]) }; },
  truth: function (r) { return r.k === "loc" ? thS(r.v) : hdS(r.ans); },
  msg: function (r, id, kind, j) {
    if (id === "zoom") return kind === "right" ? tr("rLoc", { d: thS(r.v) }) : kind === "ans" ? tr("aLoc", { d: thS(r.v) }) : j.kind === "path" ? tr("mPath", { n: j.n, a: j.a, b: j.b }) : tr("mTick", { v: j.v, d: thS(r.v) });
    if (id === "read") {
      if (kind === "right") return tr("rRead", { v: hdS(r.ans) });
      if (kind === "ans") return tr("aRead");
      return j.kind === "whole" ? tr("mWhole", { p: hdS(r.step) }) : j.kind === "below" ? tr("mBelow", { t: j.t, s: hdS(r.s) }) : tr("mCount", { t: j.t });
    }
    return kind === "right" ? tr(r.pick[1], pickSlots(r)) : kind === "ans" ? tr("aPick") : tr(r.pick[0] === "pSize" ? "mSize" : "mPick");
  },
  hints: function (r, id) {
    var d = r.k === "loc" ? thS(r.v) : "";
    if (id === "zoom") return [tr("hZ1", { d: d }), tr("hZ2"), tr("hZ3")];
    if (id === "read") return [tr("hR1"), tr("hR2"), tr("hR3")];
    var q = r.pick[0];
    return q === "pEnd" ? [tr("hE1"), tr("hE2"), tr("hE3")] : q === "pPart" ? [tr("hP1"), tr("hP2"), tr("hP3")] : q === "pWhole" ? [tr("hW1"), tr("hW2"), tr("hW3")] : [tr("hS1"), tr("hS2"), tr("hP3")];
  },
  working: function (r) {
    var out = [], k, dg, ln;
    if (r.k === "loc") {
      dg = dgs(r.v);
      for (k = 0; k < 3; k++) { ln = lineOf(dg, k + 1); out.push(tr("wZoom", { n: k + 1, a: thS(ln.s), b: thS(ln.e), x: dg[k] })); }
      out.push(tr("wMark", { d: thS(r.v) }));
    } else {
      out.push(tr("wGap", { e: hdS(r.s + 10 * r.step), s: hdS(r.s), p: hdS(r.step) }));
      out.push(tr("wPoint", { s: hdS(r.s), n: r.n, p: hdS(r.step), v: hdS(r.ans) }));
    }
    return out;
  },
  snap: function (r, w, id) {
    if (r.k === "loc") { var ln = lineOf(w.path, w.path.length); return { zoomLevel: w.path.length, lineStart: thS(ln.s), lineEnd: thS(ln.e), partsPerLine: 10, partChosen: w.path.length ? w.path[w.path.length - 1] : null, markerPart: w.marker, cardIndex: S.i }; }
    return { partsCounted: w.cnt, typed: w.typ, partsPerLine: 10, cardIndex: S.i };
  },
  solve: function (r, id, w) { if (id === "zoom" || id === "read") this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id === "zoom") { w.path = [(dgs(r.v)[0] + 1) % 10, 0, 0]; w.marker = 0; w.zAt = 0; }
    if (id === "read") w.typ = "1";
  },
  introArt: function (g, x, y, w, h) {
    var X0 = x + 40, X1 = x + w - 40, yy = y + h / 2, i; gline(g, [X0, yy], [X1, yy], C.accentDark, 6);
    for (i = 0; i <= 10; i++) gline(g, [X0 + (X1 - X0) * i / 10, yy - 14], [X0 + (X1 - X0) * i / 10, yy + 14], C.accentDark, 4);
    pin(g, X0 + (X1 - X0) * 0.4, yy - 60, yy, C.brand);
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId();
    if (r.k === "loc") { if (id === "zoom") zoomBoard(g, r, w, bw, bh); else ladder(g, r, bw, bh); }
    else readBoard(g, r, w, bw, bh, id === "read");
  },
  geo: function () { return GEO; },
  pillKeys: { sZoom: { d: "0.407" }, sTick: { d: "0.407" }, sPick: 0, sRead: 0, mIn: { a: "0.40", b: "0.41" }, mOut: { a: "9.87", b: "9.88", d: "0.407" }, mPlaced: { v: "9.876" }, mFull: 0, mCnt: { n: 11, s: "4.3" },
    rLoc: { d: "9.876" }, mPath: { n: 3, a: "4.28", b: "4.29" }, mTick: { v: "9.876", d: "9.876" }, aLoc: { d: "9.876" }, rEnd: { x: "4.18 – 4.19" }, rPart: { x: "0.001" }, rWhole: { x: "0 – 1" }, mPick: 0, mSize: 0, aPick: 0,
    rRead: { v: "4.85" }, mWhole: { p: "0.05" }, mBelow: { t: "4.285", s: "4.3" }, mCount: { t: "4.285" }, aRead: 0,
    hZ1: { d: "0.407" }, hZ2: 0, hZ3: 0, hE1: 0, hE2: 0, hE3: 0, hP1: 0, hP2: 0, hP3: 0, hW1: 0, hW2: 0, hW3: 0, hS1: 0, hS2: 0, hR1: 0, hR2: 0, hR3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "digit_by_digit_zoom_locator" });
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
