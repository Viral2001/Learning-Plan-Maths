// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch7_viral_newtools/class8_ch3_gumulgal_name_builder.html ("Gumulgal Name Builder", M1.S5.T5.C16.2D1; the HTML's own id was class8_ch3_gumulgal_name_builder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S5.T5.C16.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Gumulgal Name Builder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Gumulgal Name Builder"></svg>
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
/* Gumulgal Name Builder · M1.S5.T5.C16.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 3 A Story of Numbers.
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
var TOOL_ID = "M1.S5.T5.C16.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Gumulgal Name Builder
// KEY: gumulgal_name_builder
// PICS: hero_gumulgal

/* NCERT Ganita Prakash Grade 8 ch 3 "A Story of Numbers", Some Early Number Systems: the Gumulgal counted in twos.
   ukasar is worth 2, urapon is worth 1. A number's name = as many ukasar as fit, then one urapon if 1 is left over.
   Learning object: building, reading and extending those names from TILES (drag / tap), then adding and taking away names.
   The two Gumulgal words stay in Latin letters in every language (they are names, like P and Q in geometry). */
Object.assign(STR, {
  title: ["Gumulgal Name Builder", "गुमुलगल नाम बनाओ", "ગુમુલગલ નામ બનાવો"],
  blurb: ["The Gumulgal counted in twos. Build number names from tiles.", "गुमुलगल लोग दो-दो में गिनते थे। टाइलों से संख्या के नाम बनाओ।", "ગુમુલગલ લોકો બે-બેમાં ગણતા. ટાઇલથી સંખ્યાનાં નામ બનાવો."],
  finishTitle: ["Number names built in twos", "दो-दो में बने संख्या के नाम", "બે-બેમાં બનેલાં સંખ્યાનાં નામ"],
  tU: ["ukasar", "ukasar", "ukasar"], tO: ["urapon", "urapon", "urapon"], tRas: ["ras", "ras", "ras"],
  /* task cards */
  tBuild: ["Build the name for {n}.", "{n} का नाम बनाओ।", "{n} નું નામ બનાવો."],
  tTwos: ["How many 2s fit in {n}?", "{n} में कितने 2 आते हैं?", "{n} માં કેટલા 2 સમાય?"],
  tMake: ["Which tiles make {n}?", "{n} बनाने के लिए कौन-से टाइल चाहिए?", "{n} બનાવવા કયાં ટાઇલ જોઈએ?"],
  tMany: ["How many ukasar tiles make {n}?", "{n} बनाने में कितने ukasar टाइल लगते हैं?", "{n} બનાવવામાં કેટલાં ukasar ટાઇલ લાગે?"],
  tTry: ["Try to build {n} with the original words.", "मूल शब्दों से {n} बनाने की कोशिश करो।", "મૂળ શબ્દોથી {n} બનાવવાનો પ્રયત્ન કરો."],
  tPickRas: ["What did the Gumulgal call {n}?", "गुमुलगल लोग {n} को क्या कहते थे?", "ગુમુલગલ લોકો {n} ને શું કહેતા?"],
  tRead: ["What number is this name?", "यह नाम कौन-सी संख्या है?", "આ નામ કઈ સંખ્યા છે?"],
  tCount: ["Tap the tiles from the left. Count 2 for ukasar, 1 for urapon.", "बाईं ओर से टाइल दबाओ। ukasar का 2, urapon का 1 गिनो।", "ડાબેથી ટાઇલ ટેપ કરો. ukasar નો 2, urapon નો 1 ગણો."],
  tJoin: ["Join the two rows into one.", "दोनों पंक्तियों को जोड़कर एक बनाओ।", "બંને હરોળને જોડીને એક બનાવો."],
  tTrade: ["Trade the two urapons for one ukasar.", "दो urapon के बदले एक ukasar लो।", "બે urapon ના બદલે એક ukasar લો."],
  tTimes: ["How many times is ukasar written?", "ukasar कितनी बार लिखा है?", "ukasar કેટલી વાર લખાયો છે?"],
  tLeft: ["Take away {k} ukasars. What name is left?", "{k} ukasar हटाओ। कौन-सा नाम बचेगा?", "{k} ukasar હટાવો. કયું નામ બચશે?"],
  tTake: ["Take away {k} ukasar tiles.", "{k} ukasar टाइल हटाओ।", "{k} ukasar ટાઇલ હટાવો."],
  /* board words */
  numberW: ["Number: {n}", "संख्या: {n}", "સંખ્યા: {n}"], askedW: ["Asked: {n}", "माँगा: {n}", "માંગ્યું: {n}"],
  joinW: ["Join", "जोड़ो", "જોડો"], tradeW: ["Trade", "बदलो", "બદલો"],
  takenW: ["Taken: {a} of {k}", "हटाए: {k} में से {a}", "હટાવ્યા: {k} માંથી {a}"], chosenW: ["Chosen: {a} of 2", "चुने: 2 में से {a}", "પસંદ: 2 માંથી {a}"],
  /* the pill while working */
  sayBuild: ["Drag tiles into the name row.", "टाइलों को नाम की पंक्ति में खींचो।", "ટાઇલને નામની હરોળમાં ખેંચો."],
  sayPick: ["Think first. Then pick an answer.", "पहले सोचो। फिर उत्तर चुनो।", "પહેલાં વિચારો. પછી જવાબ પસંદ કરો."],
  sayTry: ["Fill the row. Can you reach {n}?", "पंक्ति भरो। क्या {n} बन पाएगा?", "હરોળ ભરો. શું {n} બનશે?"],
  sayExt: ["Count by 2s again. The name grows!", "फिर दो-दो में गिनो। नाम बड़ा होगा!", "ફરી બે-બેમાં ગણો. નામ મોટું થશે!"],
  sayCount: ["Tap the first tile on the left.", "बाईं ओर का पहला टाइल दबाओ।", "ડાબી બાજુનું પહેલું ટાઇલ ટેપ કરો."],
  sayJoin: ["Drag the lower row up, or tap it.", "नीचे की पंक्ति ऊपर खींचो या दबाओ।", "નીચેની હરોળ ઉપર ખેંચો અથવા ટેપ કરો."],
  sayTrade: ["Tap the two urapons. Then Trade.", "दो urapon दबाओ। फिर बदलो।", "બે urapon ટેપ કરો. પછી બદલો."],
  sayTake: ["Tap an ukasar tile to take it away.", "हटाने के लिए ukasar टाइल दबाओ।", "હટાવવા ukasar ટાઇલ ટેપ કરો."],
  /* the pill after an action */
  mSoFar: ["Count so far: {s}", "अब तक: {s}", "અત્યાર સુધી: {s}"],
  mFull: ["The row is full.", "पंक्ति भर गई है।", "હરોળ ભરાઈ ગઈ છે."],
  mFull3: ["The original row holds only 3 tiles.", "मूल पंक्ति में सिर्फ़ 3 टाइल आते हैं।", "મૂળ હરોળમાં ફક્ત 3 ટાઇલ સમાય."],
  mTwoOnes: ["Two urapons make one ukasar!", "दो urapon मिलकर एक ukasar बनते हैं!", "બે urapon મળીને એક ukasar બને!"],
  mRas: ["A full row is only {m}, not {n}.", "पूरी पंक्ति सिर्फ़ {m} है, {n} नहीं।", "આખી હરોળ ફક્ત {m} છે, {n} નહીં."],
  mCount: ["Count so far: {s}", "अब तक गिना: {s}", "અત્યાર સુધી ગણ્યું: {s}"],
  mOrder: ["Start with the next tile on the left.", "बाईं ओर के अगले टाइल से चलो।", "ડાબી બાજુના આગળના ટાઇલથી ચાલો."],
  mJoined: ["Joined! {a} + {b} = {c}", "जुड़ गए! {a} + {b} = {c}", "જોડાયાં! {a} + {b} = {c}"],
  mTraded: ["Traded! Now {c} ukasars.", "बदल गया! अब {c} ukasar।", "બદલાયું! હવે {c} ukasar."],
  mNeedTwo: ["Tap two urapons first.", "पहले दो urapon दबाओ।", "પહેલાં બે urapon ટેપ કરો."],
  mOnlyOne: ["Only urapons can be traded.", "सिर्फ़ urapon बदले जा सकते हैं।", "ફક્ત urapon બદલી શકાય."],
  mOnlyUk: ["Take away ukasar tiles only.", "सिर्फ़ ukasar टाइल हटाओ।", "ફક્ત ukasar ટાઇલ હટાવો."],
  mTaken: ["Taken {a} of {k}.", "{k} में से {a} हटाए।", "{k} માંથી {a} હટાવ્યા."],
  /* results */
  rBuild: ["{t} = {n}. Well built!", "{t} = {n}। बहुत बढ़िया!", "{t} = {n}. બહુ સરસ!"],
  rTwos: ["Right! {n} = {q} × 2 + {l}.", "सही! {n} = {q} × 2 + {l}।", "સાચું! {n} = {q} × 2 + {l}."],
  rRas: ["Yes! Past 6 the Gumulgal said ras.", "सही! 6 के आगे गुमुलगल ras कहते थे।", "સાચું! 6 પછી ગુમુલગલ ras કહેતા."],
  rRead: ["Right! {u} × 2 + {o} = {n}.", "सही! {u} × 2 + {o} = {n}।", "સાચું! {u} × 2 + {o} = {n}."],
  rTimes: ["Right! {k} ukasars make {n}.", "सही! {k} ukasar से {n} बनता है।", "સાચું! {k} ukasar થી {n} બને."],
  rLeft: ["Right! {a} − {b} = {c}.", "सही! {a} − {b} = {c}।", "સાચું! {a} − {b} = {c}."],
  rTry: ["Not enough room. The row stops at {m}.", "जगह कम है। पंक्ति {m} पर रुकती है।", "જગ્યા ઓછી છે. હરોળ {m} પર અટકે છે."],
  rCount: ["The name stands for {n}.", "यह नाम {n} को दिखाता है।", "આ નામ {n} દર્શાવે છે."],
  rTrade: ["Right! Two 1s become one 2.", "सही! दो 1 मिलकर एक 2 बनते हैं।", "સાચું! બે 1 મળીને એક 2 બને."],
  rTake: ["{a} − {b} = {c}. Left: {t}", "{a} − {b} = {c}। बचा: {t}", "{a} − {b} = {c}. બચ્યું: {t}"],
  missSum: ["Your tiles make {s}, not {n}.", "आपके टाइल {s} बनाते हैं, {n} नहीं।", "તમારાં ટાઇલ {s} બનાવે છે, {n} નહીં."],
  missOnes: ["Two urapons = one ukasar. Fix the row.", "दो urapon = एक ukasar। पंक्ति सुधारो।", "બે urapon = એક ukasar. હરોળ સુધારો."],
  missOrder: ["Ukasars first, urapon last.", "पहले ukasar, आख़िर में urapon।", "પહેલાં ukasar, છેલ્લે urapon."],
  missPick: ["Not quite. Think in twos.", "ठीक नहीं। दो-दो में सोचो।", "બરાબર નથી. બે-બેમાં વિચારો."],
  ansBuild: ["Here is the name: {t} = {n}.", "यह रहा नाम: {t} = {n}।", "આ રહ્યું નામ: {t} = {n}."],
  ansDone: ["Here it is, done for you.", "यह रहा, आपके लिए पूरा किया।", "આ રહ્યું, તમારા માટે પૂરું કર્યું."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints */
  hTwos: ["How many 2s fit in {n}?", "{n} में कितने 2 आते हैं?", "{n} માં કેટલા 2 સમાય?"],
  hPairs: ["Group the dots in pairs.", "बिंदुओं को दो-दो की जोड़ी में बाँटो।", "ટપકાંને બે-બેની જોડીમાં વહેંચો."],
  hUse: ["ukasar for each 2; urapon if 1 is left.", "हर 2 के लिए ukasar; 1 बचे तो urapon।", "દરેક 2 માટે ukasar; 1 વધે તો urapon."],
  hCheck: ["Check: 2 for each ukasar, 1 for urapon.", "जाँचो: ukasar का 2, urapon का 1।", "તપાસો: ukasar નો 2, urapon નો 1."],
  hRow1: ["Fill the row. How big can it get?", "पंक्ति भरो। वह कितनी बड़ी बन सकती है?", "હરોળ ભરો. તે કેટલી મોટી બને?"],
  hRow2: ["Three ukasars make the biggest row.", "तीन ukasar से सबसे बड़ी पंक्ति बनती है।", "ત્રણ ukasar થી સૌથી મોટી હરોળ બને."],
  hRow3: ["Past 6 there is no name. Just ras.", "6 के आगे कोई नाम नहीं, बस ras।", "6 પછી કોઈ નામ નથી, ફક્ત ras."],
  hRas1: ["Remember the biggest row you made.", "सबसे बड़ी बनी पंक्ति याद करो।", "બનાવેલી સૌથી મોટી હરોળ યાદ કરો."],
  hRas2: ["It had no name for bigger numbers.", "बड़ी संख्याओं का उसमें नाम नहीं था।", "મોટી સંખ્યાઓનું તેમાં નામ નહોતું."],
  hRas3: ["The word was beside the full row: ras.", "शब्द पूरी पंक्ति के पास था: ras।", "શબ્દ આખી હરોળ પાસે હતો: ras."],
  hRead1: ["ukasar is worth 2. urapon is worth 1.", "ukasar का मान 2, urapon का मान 1।", "ukasar નું મૂલ્ય 2, urapon નું 1."],
  hRead2: ["Count the ukasars in twos first.", "पहले ukasar को दो-दो में गिनो।", "પહેલાં ukasar ને બે-બેમાં ગણો."],
  hRead3: ["Then add 1 for the urapon.", "फिर urapon का 1 जोड़ो।", "પછી urapon નો 1 ઉમેરો."],
  hCount1: ["Start at the left tile.", "बाईं ओर के टाइल से शुरू करो।", "ડાબી બાજુના ટાઇલથી શરૂ કરો."],
  hCount2: ["Add 2 for ukasar, 1 for urapon.", "ukasar का 2, urapon का 1 जोड़ो।", "ukasar નો 2, urapon નો 1 ઉમેરો."],
  hCount3: ["Watch the total in the strip.", "पट्टी में कुल योग देखो।", "પટ્ટીમાં કુલ સરવાળો જુઓ."],
  hJoin1: ["Two rows can become one row.", "दो पंक्तियाँ मिलकर एक बन सकती हैं।", "બે હરોળ મળીને એક બની શકે."],
  hJoin2: ["Drag the lower row up to the top one.", "नीचे की पंक्ति को ऊपर वाली तक खींचो।", "નીચેની હરોળ ઉપરની સુધી ખેંચો."],
  hJoin3: ["Or just tap the lower row once.", "या नीचे की पंक्ति पर एक बार दबाओ।", "અથવા નીચેની હરોળ પર એક વાર ટેપ કરો."],
  hTrade1: ["Two 1s make one 2.", "दो 1 मिलकर एक 2 बनते हैं।", "બે 1 મળીને એક 2 બને."],
  hTrade2: ["Tap the two urapon tiles.", "दोनों urapon टाइल दबाओ।", "બંને urapon ટાઇલ ટેપ કરો."],
  hTrade3: ["Then press Trade.", "फिर बदलो दबाओ।", "પછી બદલો દબાવો."],
  hTimes1: ["Count only the ukasar tiles.", "सिर्फ़ ukasar टाइल गिनो।", "ફક્ત ukasar ટાઇલ ગણો."],
  hTimes2: ["After the trade no urapon is left.", "बदलने के बाद कोई urapon नहीं बचा।", "બદલ્યા પછી કોઈ urapon બચ્યો નથી."],
  hTimes3: ["{n} is {k} twos, so {k} ukasars.", "{n} में {k} दो हैं, यानी {k} ukasar।", "{n} માં {k} બે છે, એટલે {k} ukasar."],
  hTake1: ["Which tiles will stay on the row?", "पंक्ति में कौन-से टाइल बचेंगे?", "હરોળમાં કયાં ટાઇલ બચશે?"],
  hTake2: ["Remove {k} ukasars from the row.", "पंक्ति से {k} ukasar हटाओ।", "હરોળમાંથી {k} ukasar હટાવો."],
  hTake3: ["What is left? Count 2s and 1s.", "क्या बचा? 2 और 1 गिनो।", "શું બચ્યું? 2 અને 1 ગણો."],
  /* the working card */
  w1: ["Count 2 for each ukasar and 1 for each urapon.", "हर ukasar का 2 और हर urapon का 1 गिनो।", "દરેક ukasar નો 2 અને દરેક urapon નો 1 ગણો."],
  wEq: ["{t} = {n}", "{t} = {n}", "{t} = {n}"],
  wRas: ["Past 6 the original names stop: ras.", "6 के आगे मूल नाम रुक जाते हैं: ras।", "6 પછી મૂળ નામ અટકી જાય છે: ras."],
  wLong: ["12 already takes six ukasars. Groups of one size make long names.", "12 में ही छह ukasar लगते हैं। एक ही माप के समूह से नाम लंबे हो जाते हैं।", "12 માં જ છ ukasar લાગે છે. એક જ માપનાં જૂથથી નામ લાંબાં થાય છે."],
  wJoin: ["{a} + {b} = {c}", "{a} + {b} = {c}", "{a} + {b} = {c}"],
  wTrade: ["1 + 1 = 2: two urapons become one ukasar.", "1 + 1 = 2: दो urapon से एक ukasar बनता है।", "1 + 1 = 2: બે urapon થી એક ukasar બને."],
  wTimes: ["{n} = {k} × 2", "{n} = {k} × 2", "{n} = {k} × 2"],
  wLeft: ["Left: {t}", "बचा: {t}", "બચ્યું: {t}"]
});

var RR = [
  { n: 3, steps: ["pick", "build"], cap: 3, view: "dots", pk: "twos", pn: 3 },
  { n: 5, n2: 6, steps: ["pick", "build", "build2"], cap: 3, view: "dots", pk: "make", pn: 5 },
  { n: 7, steps: ["try", "pick", "build"], cap: 10, view: "row", pk: "ras" },
  { steps: ["pick", "count"], pre: [2, 2, 2, 2, 1], view: "row", pk: "read" },
  { n: 9, n2: 12, steps: ["build", "pick", "build2"], cap: 10, view: "dots", pk: "many", pn: 12 },
  { A: [2, 2, 2, 2, 1], B: [2, 2, 2, 1], steps: ["join", "trade", "pick"], view: "row", pk: "times" },
  { pre: [2, 2, 2, 2, 1], k: 3, steps: ["pick", "take"], view: "sub", pk: "left" }
];
var TH = 112, TRAY_W = 190, GM = { rx: 44, rw: 1384, ry: 0, sw: 127, tiles: [], tray: null };
function sumOf(a) { var s = 0; a.forEach(function (v) { s += v; }); return s; }
function onesOf(a) { return a.filter(function (v) { return v === 1; }).length; }
function twosOf(a) { return a.filter(function (v) { return v === 2; }).length; }
function canonRow(n) { var a = [], i; for (i = 0; i < Math.floor(n / 2); i++) a.push(2); if (n % 2) a.push(1); return a; }
function adjOnes(a) { var i; for (i = 1; i < a.length; i++) if (a[i] === 1 && a[i - 1] === 1) return true; return false; }
function isCanon(a) { var i; if (onesOf(a) > 1) return false; for (i = 1; i < a.length; i++) if (a[i] > a[i - 1]) return false; return true; }
function tally(a) { return a.length ? a.join(" + ") : "–"; }
function tallyEq(a) { return a.length ? tally(a) + " = " + sumOf(a) : "–"; }
function nameOf(a) { return a.map(function (v) { return v === 2 ? tr("tU") : tr("tO"); }).join("-"); }
function mix(q, l) { return q + " " + tr("tU") + (l ? " + " + l + " " + tr("tO") : ""); }
function tgt(r, id) { return id === "build2" ? r.n2 : r.n; }
function capOf(r, id) { return id === "try" ? 3 : (r.cap || 10); }
function totalOf(r) { return r.A ? sumOf(r.A) + sumOf(r.B) : sumOf(r.pre); }
function inRow(x, y) { return x >= GM.rx - 20 && x <= GM.rx + GM.rw + 20 && y >= GM.ry - 50 && y <= GM.ry + 190; }
function swFor(m, rw) { return Math.min(150, Math.max(100, Math.floor((rw - 24 - (m - 1) * 10) / Math.max(1, m)))); }

/* ---- actions ---- */
function addTile(v) {
  var w = S.w, r = roundOf(), id = stepId(), cap = capOf(r, id);
  if (w.row.length >= cap) { softMiss(tr(cap === 3 ? "mFull3" : "mFull")); return; }
  w.row.push(v); sfx.pop();
  if (adjOnes(w.row)) { say(tr("mTwoOnes"), "miss"); return; }
  if (id === "try" && w.row.length >= cap) { say(tr("mRas", { m: sumOf(w.row), n: r.n }), "info"); return; }
  say(tr("mSoFar", { s: sumOf(w.row) }), "info");
}
function doJoin() {
  var w = S.w, r = roundOf(); if (w.joined) return;
  w.row = r.A.concat(r.B); w.joined = true; w.drag = null; sfx.fold();
  say(tr("mJoined", { a: sumOf(r.A), b: sumOf(r.B), c: sumOf(w.row) }), "good");
}
function doTrade(ix) {   /* ix = the two urapon positions: they leave, one ukasar arrives */
  var w = S.w; w.row = w.row.filter(function (v, i) { return ix.indexOf(i) < 0; }); w.row.push(2);
  w.row.sort(function (a, b) { return b - a; }); w.pop = twosOf(w.row) - 1; w.popAt = now(); w.sel = []; w.traded = true; sfx.ok();
  say(tr("mTraded", { c: twosOf(w.row) }), "good");
}
function tapTile(i) {
  var w = S.w, r = roundOf(), id = stepId();
  if (id === "count") {
    if (i !== w.counted) { softMiss(tr("mOrder")); return; }
    w.counted++; sfx.pop(); say(tr("mCount", { s: sumOf(w.row.slice(0, w.counted)) }), "good");
  } else if (id === "trade") {
    if (w.traded) return;
    if (w.row[i] !== 1) { softMiss(tr("mOnlyOne")); return; }
    var k = w.sel.indexOf(i); if (k >= 0) w.sel.splice(k, 1); else if (w.sel.length < 2) w.sel.push(i); else { w.sel.shift(); w.sel.push(i); }
    sfx.tick();
  } else if (id === "take") {
    if (w.taken >= r.k) return;
    if (w.row[i] !== 2) { softMiss(tr("mOnlyUk")); return; }
    w.row.splice(i, 1); w.taken++; sfx.pop(); say(tr("mTaken", { a: w.taken, k: r.k }), "good");
  }
}
function revealStep(r, id, w) {
  if (id === "build" || id === "build2") w.row = canonRow(tgt(r, id));
  if (id === "try") w.row = [2, 2, 2];
  if (id === "count") w.counted = w.row.length;
  if (id === "join") { w.row = r.A.concat(r.B); w.joined = true; w.drag = null; }
  if (id === "trade" && !w.traded) { var ix = [], i; for (i = 0; i < w.row.length && ix.length < 2; i++) if (w.row[i] === 1) ix.push(i); if (ix.length === 2) doTrade(ix); }
  if (id === "take") while (w.taken < r.k) { w.row.splice(w.row.indexOf(2), 1); w.taken++; }
}

/* ---- drawing ---- */
function gTile(g, v, x, y, w, o) {
  o = o || {}; var uk = v === 2, ink = uk ? C.accentDark : C.warmDark, col = uk ? C.accent : C.warm, i;
  var tg = grp(g, o.pop ? { class: "np-pop", style: o.pop } : {});
  el("rect", { x: x, y: y, width: w, height: TH, rx: 22, fill: o.ghost ? "#fff" : uk ? C.accentPale : C.warmPale,
    stroke: o.flag ? C.coralDark : o.sel ? C.purple : o.done ? C.good : o.ghost ? C.coral : col, "stroke-width": o.flag || o.sel || o.done ? 7 : 4, "stroke-dasharray": o.ghost ? "10 10" : null }, tg);
  for (i = 0; i < v; i++) el("circle", { cx: x + w / 2 + (i - (v - 1) / 2) * 34, cy: y + 32, r: 11, fill: o.ghost ? C.coral : col }, tg);
  txt(tg, uk ? tr("tU") : tr("tO"), x + w / 2, y + 90, { size: "micro", anchor: "middle", fill: ink });
  if (o.next) el("rect", { x: x - 7, y: y - 7, width: w + 14, height: TH + 14, rx: 27, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "3 10", "stroke-linecap": "round" }, tg);
  return tg;
}
function gRow(g, arr, x0, y, sw, o) {   /* o.hit = tiles are tappable (data-drag "t<i>") ; o.sel / o.done / o.pop */
  o = o || {}; var i, fl = [];
  arr.forEach(function (v, k) { fl[k] = v === 1 && ((k > 0 && arr[k - 1] === 1) || (k < arr.length - 1 && arr[k + 1] === 1)); });
  for (i = 0; i < arr.length; i++) {
    var x = x0 + i * (sw + 10), hg = o.hit ? grp(g, { "data-drag": "t" + i }) : g;
    gTile(hg, arr[i], x, y, sw, { flag: o.flag !== false && fl[i], sel: o.sel && o.sel.indexOf(i) >= 0, done: o.done != null && i < o.done, next: o.done != null && i === o.done,
      pop: o.pop === i ? anim(S.w.popAt, 500) : null, ghost: o.ghost });
    GM.tiles.push({ x: x, y: y, w: sw, h: TH });
  }
}
function gBand(g, x, y, w, hl) {
  el("rect", { x: x, y: y, width: w, height: TH + 16, rx: 24, fill: "#fff", "fill-opacity": 0.8, stroke: hl ? C.accent : C.hair, "stroke-width": hl ? 6 : 3 }, g);
}
function gStrip(g, x, y, w, left, right) {
  el("rect", { x: x, y: y, width: w, height: 96, rx: 24, fill: C.accentPale, stroke: C.accentLight, "stroke-width": 3 }, g);
  txt(g, left, x + 28, y + 48 + T.prompt * 0.35, { size: "prompt", fill: C.accentDark, maxw: w - 56 - (right ? 330 : 0), sizes: ["prompt", "label", "micro"] });
  if (right) pill2(g, x + w - 14 - 316, y + 24, 316, 48, right.t, { fill: right.warn ? "#fff" : C.goodPale, stroke: right.warn ? C.coralDark : C.good, ink: right.warn ? C.coralDark : C.goodDark, size: "label" });
}
function gTray(g) {
  var tx = GM.rx, ty = 40;
  el("rect", { x: tx, y: ty, width: 440, height: 136, rx: 26, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  GM.tray = { u: { x: tx + 20, y: ty + 12, w: TRAY_W, h: TH }, o: { x: tx + 40 + TRAY_W, y: ty + 12, w: TRAY_W, h: TH } };
}
function gTrayTiles(g) {   /* the grab handles: drawn LAST so nothing sits on top of them */
  var t = GM.tray, hu = grp(g, { "data-drag": "ukasar" }), ho = grp(g, { "data-drag": "urapon" });
  gTile(hu, 2, t.u.x, t.u.y, t.u.w); gTile(ho, 1, t.o.x, t.o.y, t.o.w);
}
function pickView(g, bw, bh, r, w) {
  var rw = bw - 88, i;
  if (r.view === "dots") {
    var n = r.pn, per = Math.min(n, 6), rows = Math.ceil(n / per), pitch = 84, cy = Math.max(250, bh / 2 + 40);
    txt(g, String(n), bw / 2, 140, { size: "display", anchor: "middle", fill: C.brand });
    for (i = 0; i < n; i++) {
      var rr = Math.floor(i / per), cc = i % per, cnt = Math.min(per, n - rr * per);
      el("circle", { cx: bw / 2 + (cc - (cnt - 1) / 2) * pitch, cy: cy + (rr - (rows - 1) / 2) * pitch, r: 30, fill: C.accent, stroke: "#fff", "stroke-width": 4 }, g);
    }
  } else if (r.view === "row") {
    var arr = r.pk === "ras" ? w.row : r.pk === "read" ? r.pre : sumOf(w.row) ? w.row : [], m = Math.max(1, arr.length), sw = r.pk === "ras" ? 190 : swFor(m, rw);
    var x0 = bw / 2 - (m * sw + (m - 1) * 10) / 2, y0 = bh / 2 - TH / 2 - 30;
    gBand(g, 44, y0 - 8, rw); gRow(g, arr, x0, y0, sw, { flag: false });
    if (r.pk === "ras") pill2(g, bw / 2 - 150, y0 + TH + 40, 300, 56, r.n + " → ?", { fill: C.warmPale, stroke: C.warm, ink: C.warmDark, size: "prompt" });
  } else {   /* sub: the row, and below it the tiles that will be taken away */
    var m2 = r.pre.length, sw2 = swFor(m2, rw), x1 = bw / 2 - (m2 * sw2 + (m2 - 1) * 10) / 2, ya = bh / 2 - TH - 36, yb = bh / 2 + 24, ks = [];
    for (i = 0; i < r.k; i++) ks.push(2);
    gBand(g, 44, ya - 8, rw); gRow(g, r.pre, x1, ya, sw2, { flag: false });
    txt(g, "−", x1 - 6, yb + 76, { size: "display", anchor: "end", fill: C.coralDark });
    gRow(g, ks, x1 + 20, yb, sw2, { ghost: true, flag: false });
  }
}

/* ---- the engine ---- */
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { row: r.pre ? r.pre.slice() : [], drag: null, sel: [], joined: false, traded: false, taken: 0, counted: 0, popAt: 0, pop: -1 }; },
  task: function (r, id) {
    if (id === "build") return tr("tBuild", { n: r.n });
    if (id === "build2") return tr("tBuild", { n: r.n2 });
    if (id === "try") return tr("tTry", { n: r.n });
    if (id === "count") return tr("tCount");
    if (id === "join") return tr("tJoin");
    if (id === "trade") return tr("tTrade");
    if (id === "take") return tr("tTake", { k: r.k });
    return { twos: tr("tTwos", { n: r.pn }), make: tr("tMake", { n: r.pn }), many: tr("tMany", { n: r.pn }), ras: tr("tPickRas", { n: r.n }), read: tr("tRead"), times: tr("tTimes"), left: tr("tLeft", { k: r.k }) }[r.pk];
  },
  say: function (r, id) {
    if (isPick(id)) return tr("sayPick");
    if (id === "try") return tr("sayTry", { n: r.n });
    if (id === "build" && r.steps[0] === "try") return tr("sayExt");
    return tr({ build: "sayBuild", build2: "sayBuild", count: "sayCount", join: "sayJoin", trade: "sayTrade", take: "sayTake" }[id]);
  },
  ready: function (r, id, w) {
    if (id === "build" || id === "build2") return w.row.length > 0;
    if (id === "try") return w.row.length >= 3;
    if (id === "count") return w.counted >= w.row.length;
    if (id === "join") return w.joined;
    if (id === "trade") return w.traded;
    if (id === "take") return w.taken >= r.k;
    return true;
  },
  judge: function (r, id, w) {
    if (id !== "build" && id !== "build2") return null;
    var n = tgt(r, id), s = sumOf(w.row);
    if (s !== n) return { kind: "sum", s: s };
    if (!isCanon(w.row)) return { kind: onesOf(w.row) > 1 ? "ones" : "order" };
    return null;
  },
  reveal: function (r, id, w) { revealStep(r, id, w); },
  pick: function (r, id) {
    var q, l, u, opts, ans, left;
    if (r.pk === "twos") { q = Math.floor(r.pn / 2); return { opts: [String(q + 1), String(q), String(r.pn)], ans: String(q) }; }
    if (r.pk === "make") { q = Math.floor(r.pn / 2); l = r.pn % 2; return { opts: [mix(q - 1, l + 2), mix(q, l), mix(q + 1, 0)], ans: mix(q, l) }; }
    if (r.pk === "many") { q = Math.floor(r.pn / 2); return { opts: [String(Math.floor(q / 2)), String(q), String(r.pn)], ans: String(q) }; }
    if (r.pk === "ras") return { opts: [nameOf([2, 2, 1]), tr("tRas"), nameOf([1, 1, 1])], ans: tr("tRas") };
    if (r.pk === "read") { opts = [String(r.pre.length), String(2 * twosOf(r.pre)), String(sumOf(r.pre))]; return { opts: opts, ans: String(sumOf(r.pre)) }; }
    if (r.pk === "times") { q = Math.floor(totalOf(r) / 2); return { opts: [String(q - 1), String(q), String(q + 1)], ans: String(q) }; }
    left = r.pre.slice(r.k);
    return { opts: [nameOf([2, 2]), nameOf(left), nameOf([2, 2, 1])], ans: nameOf(left) };
  },
  truth: function (r) {
    if (r.pk) { var p = this.pick(r, "pick"); return p.ans; }
    return "";
  },
  msg: function (r, id, kind, j) {
    var w = S.w, n;
    if (isPick(id)) {
      if (kind === "ans") return tr("ansPick");
      if (kind === "miss") return tr("missPick");
      if (r.pk === "twos" || r.pk === "make" || r.pk === "many") return tr("rTwos", { n: r.pn, q: Math.floor(r.pn / 2), l: r.pn % 2 });
      if (r.pk === "ras") return tr("rRas");
      if (r.pk === "read") return tr("rRead", { u: twosOf(r.pre), o: onesOf(r.pre), n: sumOf(r.pre) });
      if (r.pk === "times") return tr("rTimes", { k: Math.floor(totalOf(r) / 2), n: totalOf(r) });
      return tr("rLeft", { a: sumOf(r.pre), b: 2 * r.k, c: sumOf(r.pre) - 2 * r.k });
    }
    if (id === "build" || id === "build2") {
      n = tgt(r, id);
      if (kind === "right") return tr("rBuild", { t: tally(w.row), n: n });
      if (kind === "ans") return tr("ansBuild", { t: tally(canonRow(n)), n: n });
      return j.kind === "sum" ? tr("missSum", { s: j.s, n: n }) : j.kind === "ones" ? tr("missOnes") : tr("missOrder");
    }
    if (kind === "ans") return tr("ansDone");
    if (id === "try") return tr("rTry", { m: sumOf(w.row) });
    if (id === "count") return tr("rCount", { n: sumOf(w.row) });
    if (id === "join") return tr("mJoined", { a: sumOf(r.A), b: sumOf(r.B), c: sumOf(r.A) + sumOf(r.B) });
    if (id === "trade") return tr("rTrade");
    return tr("rTake", { a: sumOf(r.pre), b: 2 * r.k, c: sumOf(r.pre) - 2 * r.k, t: nameOf(w.row) });
  },
  hints: function (r, id) {
    if (id === "build") return [tr("hTwos", { n: r.n }), tr("hUse"), tr("hCheck")];
    if (id === "build2") return [tr("hTwos", { n: r.n2 }), tr("hUse"), tr("hCheck")];
    if (id === "try") return [tr("hRow1"), tr("hRow2"), tr("hRow3")];
    if (id === "count") return [tr("hCount1"), tr("hCount2"), tr("hCount3")];
    if (id === "join") return [tr("hJoin1"), tr("hJoin2"), tr("hJoin3")];
    if (id === "trade") return [tr("hTrade1"), tr("hTrade2"), tr("hTrade3")];
    if (id === "take") return [tr("hTake1"), tr("hTake2", { k: r.k }), tr("hTake3")];
    if (r.pk === "ras") return [tr("hRas1"), tr("hRas2"), tr("hRas3")];
    if (r.pk === "read") return [tr("hRead1"), tr("hRead2"), tr("hRead3")];
    if (r.pk === "times") return [tr("hTimes1"), tr("hTimes2"), tr("hTimes3", { n: totalOf(r), k: Math.floor(totalOf(r) / 2) })];
    if (r.pk === "left") return [tr("hTake1"), tr("hTake2", { k: r.k }), tr("hTake3")];
    return [tr("hPairs"), tr("hUse"), tr("hCheck")];
  },
  working: function (r) {
    var eq = function (n) { return tr("wEq", { t: tally(canonRow(n)), n: n }); };
    if (r.pk === "twos") return [tr("w1"), eq(r.n)];
    if (r.pk === "make") return [tr("w1"), eq(r.n), eq(r.n2)];
    if (r.pk === "ras") return [tr("w1"), tr("wRas"), eq(r.n)];
    if (r.pk === "read") return [tr("w1"), tr("wEq", { t: tally(r.pre), n: sumOf(r.pre) })];
    if (r.pk === "many") return [eq(r.n), eq(r.n2), tr("wLong")];
    if (r.pk === "times") return [tr("wJoin", { a: sumOf(r.A), b: sumOf(r.B), c: totalOf(r) }), tr("wTrade"), tr("wTimes", { n: totalOf(r), k: Math.floor(totalOf(r) / 2) })];
    return [tr("wJoin", { a: sumOf(r.pre), b: 2 * r.k, c: sumOf(r.pre) - 2 * r.k }).replace("+", "−"), tr("wLeft", { t: nameOf(r.pre.slice(r.k)) })];
  },
  snap: function (r, w, id) { return { target: id === "build2" ? r.n2 : (r.n || r.pn || totalOf(r)), nameRow: nameOf(w.row), tiles: w.row.slice(), rowValue: sumOf(w.row), cardIndex: S.i, taken: w.taken, counted: w.counted, joined: w.joined, traded: w.traded }; },
  onStep: function (r, id, w) { if (id === "build" || id === "build2") w.row = []; w.drag = null; w.sel = []; },
  solve: function (r, id, w) { if (isPick(id)) return; revealStep(r, id, w); },
  wrong: function (r, id, w) { if (id === "build" || id === "build2") { var n = tgt(r, id); w.row = canonRow(n > 1 ? n - 1 : n + 1); } },
  introArt: function (g, x, y, w, h) { gTile(g, 2, x + w / 2 - 210, y + h / 2 - 56, 190); gTile(g, 1, x + w / 2 + 20, y + h / 2 - 56, 190); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId();
    if (id === "build" || id === "build2" || id === "try") {
      if (kind === "down" && (name === "ukasar" || name === "urapon")) w.drag = { v: name === "ukasar" ? 2 : 1, x: x, y: y };
      else if (kind === "move" && w.drag) { w.drag.x = x; w.drag.y = y; }
      else if (kind === "up" && w.drag) { var d = w.drag; w.drag = null; if (!moved || inRow(x, y)) addTile(d.v); }
      else if (kind === "cancel") w.drag = null;
    } else if (id === "join") {
      if (kind === "down" && name === "rowB") w.drag = { y0: y, dy: 0 };
      else if (kind === "move" && w.drag) w.drag.dy = clampN(y - w.drag.y0, -150, 0);
      else if (kind === "up" && w.drag) { var dy = w.drag.dy; w.drag = null; if (!moved || dy < -80) doJoin(); }
      else if (kind === "cancel") w.drag = null;
    } else if (kind === "up" && !moved && /^t\d+$/.test(name)) tapTile(+name.slice(1));
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), rx = 44, rw = bw - 88, oy = Math.max(0, Math.floor((bh - 464) / 3)), sy = 328 + 2 * oy, by = 188 + oy;
    GM.tiles = []; GM.rx = rx; GM.rw = rw;
    if (isPick(id)) { pickView(g, bw, bh, r, w); return; }
    var sw = 127, left = "–", right = null, asked = S.tries[id] > 0 && (id === "build" || id === "build2");
    if (id === "build" || id === "build2" || id === "try") {
      var cap = capOf(r, id), i, n = id === "try" ? r.n : tgt(r, id), full = id === "try" && w.row.length >= cap;
      sw = cap <= 4 ? 190 : Math.min(150, Math.floor((rw - 24 - (cap - 1) * 10) / cap)); GM.sw = sw; GM.ry = by;
      gTray(g); gBand(g, rx, by, rw, !!(w.drag && w.drag.x != null && inRow(w.drag.x, w.drag.y)));
      for (i = w.row.length; i < cap; i++) el("rect", { x: rx + 12 + i * (sw + 10), y: by + 8, width: sw, height: TH, rx: 22, fill: "none", stroke: "#C9CFDB", "stroke-width": 3, "stroke-dasharray": "10 10" }, g);
      gRow(g, w.row, rx + 12, by + 8, sw, {});
      if (full) pill2(g, rx + 12 + 3 * (sw + 10) + 40, by + 38, 340, 56, n + " → " + tr("tRas"), { fill: C.warmPale, stroke: C.warm, ink: C.warmDark, size: "prompt" });
      left = tallyEq(w.row);
      if (adjOnes(w.row)) right = { t: "1 + 1 = 2 = " + tr("tU"), warn: true };
      else if (asked || full) right = { t: tr("askedW", { n: n }), warn: true };
      bbtn(g, "undo", "Undo", 514, 56, 220, 104, tr("undo"), function () { w.row.pop(); sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: !w.row.length || S.closed });
      bbtn(g, "reset", "Reset", 754, 56, 220, 104, tr("reset"), function () { w.row = []; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: !w.row.length || S.closed });
      txt(g, tr("numberW", { n: n }), rx + rw, 40 + 78, { size: "label", anchor: "end", fill: C.inkSoft, weight: REG, maxw: bw - 1000 - 60 });
    } else if (id === "join") {
      var dy = w.joined ? 0 : (w.drag ? w.drag.dy : 0);
      if (!w.joined) {
        gBand(g, rx, 40, rw, dy < -80); GM.ry = 40;
        gRow(g, r.A, rx + 12, 48, sw, {}); txt(g, "= " + sumOf(r.A), rx + rw - 24, 48 + 80, { size: "prompt", anchor: "end", fill: C.inkSoft });
        var bg = grp(g, { transform: "translate(0," + dy + ")" }), hb = grp(bg, { "data-drag": "rowB" });
        gBand(hb, rx, 180, rw); gRow(hb, r.B, rx + 12, 188, sw, { flag: false });
        txt(hb, "= " + sumOf(r.B), rx + rw - 24, 188 + 80, { size: "prompt", anchor: "end", fill: C.inkSoft });
        el("path", { d: "M" + (rx + rw - 296) + " " + (188 + 86) + " l22 -26 l22 26 M" + (rx + rw - 274) + " " + (188 + 62) + " v50", fill: "none", stroke: C.accent, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, hb);
        txt(hb, tr("joinW"), rx + rw - 240, 188 + 86 + 11, { size: "prompt", fill: C.accent, maxw: 120, sizes: ["prompt", "label", "micro"] });
        left = sumOf(r.A) + " + " + sumOf(r.B);
      } else { GM.ry = by; gBand(g, rx, by, rw); gRow(g, w.row, rx + 12, by + 8, sw, { flag: false }); left = tallyEq(w.row); }
    } else if (id === "trade") {
      GM.ry = by; gBand(g, rx, by, rw);
      bbtn(g, "trade", "Trade", rx, 56, 340, 104, tr("tradeW"), function () { if (w.sel.length === 2 && !w.traded) doTrade(w.sel.slice()); else softMiss(tr("mNeedTwo")); }, { kind: "primary", size: "prompt", disabled: w.traded || S.closed });
      gRow(g, w.row, rx + 12, by + 8, sw, { hit: !w.traded && !S.closed, sel: w.sel, flag: false, pop: w.traded ? w.pop : -1 });
      if (!w.traded) txt(g, tr("chosenW", { a: w.sel.length }), rx + rw, 56 + 70, { size: "label", anchor: "end", fill: C.inkSoft, weight: REG, maxw: rw - 420 });
      left = tallyEq(w.row);
    } else if (id === "count") {
      GM.ry = by; gBand(g, rx, by, rw);
      gRow(g, w.row, rx + 12, by + 8, sw, { hit: !S.closed, done: w.counted, flag: false });
      left = tallyEq(w.row.slice(0, w.counted));
    } else {   /* take */
      GM.ry = 40; gBand(g, rx, 40, rw); gBand(g, rx, 180, rw);
      var j; for (j = 0; j < r.k; j++) el("rect", { x: rx + 12 + j * (sw + 10), y: 188, width: sw, height: TH, rx: 22, fill: "none", stroke: "#C9CFDB", "stroke-width": 3, "stroke-dasharray": "10 10" }, g);
      var tk = []; for (j = 0; j < w.taken; j++) tk.push(2);
      gRow(g, w.row, rx + 12, 48, sw, { hit: !S.closed && w.taken < r.k, flag: false });
      gRow(g, tk, rx + 12, 188, sw, { flag: false, ghost: true });
      left = sumOf(r.pre) + " − " + 2 * w.taken + " = " + (sumOf(r.pre) - 2 * w.taken);
      right = { t: tr("takenW", { a: w.taken, k: r.k }), warn: false };
    }
    gStrip(g, rx, sy, rw, left, right);
    if (id === "build" || id === "build2" || id === "try") {
      gTrayTiles(g);
      if (w.drag && w.drag.x != null && !S.closed) { var gh = grp(g, { "pointer-events": "none", opacity: 0.92 }); gTile(gh, w.drag.v, w.drag.x - TRAY_W / 2, w.drag.y - TH / 2, TRAY_W); }
    }
  },
  geo: function () { return { rx: GM.rx, rw: GM.rw, ry: GM.ry, sw: GM.sw, tray: GM.tray, tiles: GM.tiles.slice(), row: S.w.row.slice() }; },
  pillKeys: { sayTry: { n: 7 }, mSoFar: { s: 14 }, mFull: 0, mFull3: 0, mTwoOnes: 0, mRas: { m: 6, n: 7 }, mCount: { s: 14 }, mOrder: 0, mJoined: { a: 9, b: 7, c: 16 }, mTraded: { c: 8 }, mNeedTwo: 0, mOnlyOne: 0, mOnlyUk: 0, mTaken: { a: 3, k: 3 },
    sayBuild: 0, sayPick: 0, sayExt: 0, sayCount: 0, sayJoin: 0, sayTrade: 0, sayTake: 0,
    rBuild: { t: "2 + 2 + 2 + 2 + 2 + 2", n: 12 }, rTwos: { n: 12, q: 6, l: 0 }, rRas: 0, rRead: { u: 4, o: 1, n: 9 }, rTimes: { k: 8, n: 16 }, rLeft: { a: 9, b: 6, c: 3 }, rTry: { m: 6 }, rCount: { n: 9 }, rTrade: 0, rTake: { a: 9, b: 6, c: 3, t: "ukasar-urapon" },
    missSum: { s: 10, n: 12 }, missOnes: 0, missOrder: 0, missPick: 0, ansBuild: { t: "2 + 2 + 2 + 2 + 2 + 2", n: 12 }, ansDone: 0, ansPick: 0,
    hTwos: { n: 12 }, hPairs: 0, hUse: 0, hCheck: 0, hRow1: 0, hRow2: 0, hRow3: 0, hRas1: 0, hRas2: 0, hRas3: 0, hRead1: 0, hRead2: 0, hRead3: 0, hCount1: 0, hCount2: 0, hCount3: 0, hJoin1: 0, hJoin2: 0, hJoin3: 0,
    hTrade1: 0, hTrade2: 0, hTrade3: 0, hTimes1: 0, hTimes2: 0, hTimes3: { n: 16, k: 8 }, hTake1: 0, hTake2: { k: 3 }, hTake3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "gumulgal_name_builder" });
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
