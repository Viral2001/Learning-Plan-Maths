// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch14_viral_newtools/class7_ch14_angle_copier.html ("Angle Copier", M2.S14.T14.C70.2D1; the HTML's own id was class7_ch14_angle_copier).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S14.T14.C70.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Angle Copier board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Angle Copier"></svg>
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
/* Angle Copier · M2.S14.T14.C70.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 14 Constructions and Tilings.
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
var TOOL_ID = "M2.S14.T14.C70.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch14:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
  o = o || {}; var leg = o.leg || 330, d = dist(P, Q), m = midP(P, Q), hgt = o.hgt != null ? o.hgt : Math.max(60, Math.sqrt(Math.max(400, leg * leg - d * d / 4)) * (o.view || 0.5));
  /* o.up = the unit direction the hinge stands off the chord (default straight up the screen). Straight up is wrong for a VERTICAL chord: the hinge lands on the
     chord's own line and both legs overlap into one stick, so a tool that measures a steep chord passes the side (the perpendicular to PQ) and, optionally, o.hgt. */
  var up = o.up || [0, -1], H = [m[0] + up[0] * hgt, m[1] + up[1] * hgt];
  var cg = grp(g, { "pointer-events": "none" }), steel = "#8794A6", hi = "#E3EAF2", dark = "#4A5A70";
  function legLine(a, b, extra) { gline(cg, a, b, dark, 17); gline(cg, a, b, steel, 12); gline(cg, a, b, hi, 4); }
  /* shadow of the head on the sheet */
  gline(cg, [P[0] + 8, P[1] + 8], [Q[0] + 8, Q[1] + 8], "#1D2330", 7).setAttribute("opacity", 0.10);   /* the shadow of the span on the sheet */
  legLine(H, P); legLine(H, Q);
  var uQ = unitP(subP(Q, H));
  if (o.up) { var uN = unitP(subP(P, H)), nN = [-uN[1], uN[0]], bN = subP(P, mulP(uN, 40)); el("path", { d: pathOf([addP(bN, mulP(nN, 9)), P, subP(bN, mulP(nN, 9))]), fill: "#C9D2DE", stroke: dark, "stroke-width": 2.5, "stroke-linejoin": "round" }, cg); }   /* the needle, along its own leg */
  else el("path", { d: pathOf([[P[0] - 8, P[1] - 36], P, [P[0] + 8, P[1] - 36]]), fill: "#C9D2DE", stroke: dark, "stroke-width": 2.5, "stroke-linejoin": "round" }, cg);   /* the needle */
  var tipLen = 46, a2 = addP(Q, mulP(uQ, -tipLen)), pencilCol = o.pencil || C.purple;
  gline(cg, a2, Q, "#F6E9D0", 15); gline(cg, addP(Q, mulP(uQ, -16)), Q, pencilCol, 13);   /* pencil: wood then lead */
  el("circle", { cx: Q[0], cy: Q[1], r: 6, fill: "#2B2F3A" }, cg);
  gline(cg, H, [H[0] + up[0] * 34, H[1] + up[1] * 34], dark, 12); gline(cg, H, [H[0] + up[0] * 34, H[1] + up[1] * 34], steel, 8);   /* the stem and its knob */
  el("circle", { cx: H[0] + up[0] * 46, cy: H[1] + up[1] * 46, r: 15, fill: steel, stroke: dark, "stroke-width": 3 }, cg);
  el("circle", { cx: H[0], cy: H[1], r: 15, fill: hi, stroke: dark, "stroke-width": 4 }, cg);
  return H;
}
function pencilHandle(g, Q, name, on) {   /* the grab target on the pencil end of the compass */
  var h = grp(g, { "data-drag": name }); el("circle", { cx: Q[0], cy: Q[1], r: 40, fill: "transparent" }, h);
  if (on) el("circle", { cx: Q[0], cy: Q[1], r: 24, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, h); return h;
}

/* ---- where a compass reads best. A compass measuring a chord PQ lies on the sheet with its hinge standing off the chord; straight up the screen is wrong for a steep chord (see compassDraw),
        so hingeFor() picks the side of PQ AWAY from the vertex V (it never lands on the figure), lowers the hinge to the room that side has, and only when there is none uses the other side.
        lim = the sheet {L, R, T, B}. Returns the options for compassDraw. chipSpotFor() finds a place for the opening's readout chip beside the knob, never on it. ---- */
function roomAlong(P, ang, lim) {   /* the distance from P to the edge of the sheet along ang (degrees) */
  var c = Math.cos(ang * D2R), s = Math.sin(ang * D2R), t = 1e9;
  if (c > 1e-6) t = Math.min(t, (lim.R - P[0]) / c); else if (c < -1e-6) t = Math.min(t, (lim.L - P[0]) / c);
  if (s > 1e-6) t = Math.min(t, (lim.B - P[1]) / s); else if (s < -1e-6) t = Math.min(t, (lim.T - P[1]) / s);
  return Math.max(t, 0);
}
function hingeFor(P, Q, V, lim) {
  var d = dist(P, Q), u = unitP(subP(Q, P)), n = [-u[1], u[0]], m = midP(P, Q), leg = Math.max(d * 1.25, 190), hgt0 = Math.sqrt(Math.max(400, leg * leg - d * d / 4)) * 0.85;
  if (dotP(n, subP(m, V)) < 0) n = mulP(n, -1);
  function room(v) { return roomAlong(m, angOf([0, 0], v), lim) - 72; }   /* the knob and its stem need ~72 beyond the hinge */
  var rA = room(n), rB = room(mulP(n, -1));
  if (rA < Math.max(0.45 * d, 70) && rB > rA) { n = mulP(n, -1); rA = rB; }
  return { up: n, hgt: Math.max(Math.min(hgt0, rA), 40), leg: leg };
}
function chipSpotFor(H, up, cw, lim) {
  var tries = [0, 60, -60, 110, -110, 180], i, v, c;
  for (i = 0; i < tries.length; i++) {
    v = rotP(up, tries[i]); c = addP(H, mulP(v, 61 + 18 + Math.abs(v[0]) * cw + Math.abs(v[1]) * 24));
    if (c[0] - cw >= lim.L && c[0] + cw <= lim.R && c[1] - 24 >= lim.T && c[1] + 24 <= lim.B) return c;
  }
  return [clampN(H[0], lim.L + cw, lim.R - cw), clampN(H[1] + 90, lim.T + 26, lim.B - 26)];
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
// TITLE: Angle Copier
// KEY: angle_copier
// PICS: hero_copier

/* NCERT Ganita Prakash Grade 7 ch 14, "Copying an Angle": an arc and the chord across it are carried to a new ray with a compass.
   Learning object: the same arc + the same chord = two triangles with three equal sides (SSS) = equal angles, in ANY direction.
   The child taps the compass centre (A, X, then B / C, Z, and the cut); the tool draws every arc as a true circle arc.
   Every angle shown is measured from the drawn points. Tolerance for "the copy matches": 3 degrees. */
Object.assign(STR, {
  title: ["Angle Copier", "कोण की नकल", "ખૂણાની નકલ"],
  blurb: ["Copy any angle with a compass. No protractor!", "परकार से कोण की नकल बनाओ। चाँदा नहीं!", "પરકારથી ખૂણાની નકલ બનાવો. ચાંદા વિના!"],
  finishTitle: ["Angles copied with a compass", "परकार से कोण की नकल", "પરકારથી ખૂણાની નકલ"],
  /* task cards */
  tFlat: ["Copy the {a}° angle onto the flat ray at X.", "{a}° के कोण की नकल X की आड़ी किरण पर करो।", "{a}° ના ખૂણાની નકલ X ના આડા કિરણ પર કરો."],
  tSlant: ["Copy the {a}° angle onto the slanting ray.", "{a}° के कोण की नकल तिरछी किरण पर करो।", "{a}° ના ખૂણાની નકલ ત્રાંસા કિરણ પર કરો."],
  tBack: ["Copy the {a}° angle onto the ray pointing the other way.", "{a}° के कोण की नकल उलटी ओर वाली किरण पर करो।", "{a}° ના ખૂણાની નકલ સામી તરફના કિરણ પર કરો."],
  tTwice1: ["Copy the {a}° angle onto the ray.", "{a}° के कोण की नकल किरण पर करो।", "{a}° ના ખૂણાની નકલ કિરણ પર કરો."],
  tTwice2: ["Copy it again, side by side with the first.", "उसकी नकल फिर करो, पहली के बगल में।", "તેની નકલ ફરી કરો, પહેલીની બાજુમાં."],
  tSector: ["Copy the {a}° sector angle along the line.", "{a}° के त्रिज्यखंड वाले कोण की नकल रेखा पर करो।", "{a}° ના ત્રિજ્યાખંડના ખૂણાની નકલ રેખા પર કરો."],
  tStretch: ["Drag the arm ends: one long, one short.", "भुजाओं के सिरे खींचो: एक लंबी, एक छोटी।", "ભુજાના છેડા ખેંચો: એક લાંબી, એક ટૂંકી."],
  tLong: ["Copy the angle that has a long and a short arm.", "लंबी और छोटी भुजा वाले कोण की नकल करो।", "લાંબી અને ટૂંકી ભુજાવાળા ખૂણાની નકલ કરો."],
  tLift: ["Lift the copy onto the angle at A.", "नकल को A वाले कोण पर उठाकर रखो।", "નકલને A વાળા ખૂણા પર ઉપાડીને મૂકો."],
  pSides: ["Triangles ABC and XYZ: how many sides are equal?", "त्रिभुज ABC और XYZ: कितनी भुजाएँ बराबर हैं?", "ત્રિકોણ ABC અને XYZ: કેટલી બાજુઓ સરખી છે?"],
  pDouble: ["How big is the outer angle now?", "बाहरी कोण अब कितना बड़ा है?", "બહારનો ખૂણો હવે કેટલો મોટો છે?"],
  pFit: ["How many such sectors fit along the straight line?", "सीधी रेखा पर ऐसे कितने त्रिज्यखंड आते हैं?", "સીધી રેખા પર આવા કેટલા ત્રિજ્યાખંડ સમાય?"],
  oAll3: ["All 3 sides", "तीनों भुजाएँ", "ત્રણેય બાજુઓ"], oOnly2: ["Only 2 sides", "सिर्फ़ 2 भुजाएँ", "ફક્ત 2 બાજુઓ"], oOnly1: ["Only 1 side", "सिर्फ़ 1 भुजा", "ફક્ત 1 બાજુ"],
  oDeg: ["{n}°", "{n}°", "{n}°"], oNum: ["{n}", "{n}", "{n}"],
  /* the four-line step list, the board labels */
  sc1: ["Arc at A", "A पर चाप", "A પર ચાપ"], sc2: ["Arc at X", "X पर चाप", "X પર ચાપ"],
  sc3: ["Measure chord", "जीवा नापो", "જીવા માપો"], sc4: ["Carry chord", "जीवा उतारो", "જીવા ઉતારો"],
  lift: ["Lift", "उठाओ", "ઉપાડો"], bcLen: ["BC = {c} cm", "BC = {c} सेमी", "BC = {c} સેમી"], radPill: ["Radius {r}", "त्रिज्या {r}", "ત્રિજ્યા {r}"],
  angA: ["Angle A = {v}°", "कोण A = {v}°", "ખૂણો A = {v}°"], angX: ["Angle X = {v}°", "कोण X = {v}°", "ખૂણો X = {v}°"],
  angOut: ["Outer angle = {v}°", "बाहरी कोण = {v}°", "બહારનો ખૂણો = {v}°"],
  pAngle: ["Angle A", "कोण A", "ખૂણો A"], rowLong: ["One arm long", "एक भुजा लंबी", "એક ભુજા લાંબી"], rowShort: ["One arm short", "एक भुजा छोटी", "એક ભુજા ટૂંકી"],
  /* what to do next (pill) */
  sayA: ["Pick a radius. Tap A to draw the arc.", "त्रिज्या चुनो। चाप के लिए A दबाओ।", "ત્રિજ્યા પસંદ કરો. ચાપ માટે A ટેપ કરો."],
  sayX: ["Same radius, {r} cm. Tap X.", "वही त्रिज्या, {r} सेमी। X दबाओ।", "એ જ ત્રિજ્યા, {r} સેમી. X ટેપ કરો."],
  sayB: ["Tap B or C. The compass point goes there.", "B या C दबाओ। परकार की नोक वहाँ जाएगी।", "B કે C ટેપ કરો. પરકારની અણી ત્યાં જશે."],
  sayC: ["Now tap the other point. Open on BC.", "अब दूसरा बिंदु दबाओ। BC पर खोलो।", "હવે બીજું બિંદુ ટેપ કરો. BC પર ખોલો."],
  sayZ: ["Tap Z. Swing the chord to cut the arc.", "Z दबाओ। जीवा से चाप को काटो।", "Z ટેપ કરો. જીવાથી ચાપને કાપો."],
  sayZ2: ["Tap Y. Swing BC to cut the far side.", "Y दबाओ। BC से दूसरी ओर काटो।", "Y ટેપ કરો. BC થી સામી બાજુ કાપો."],
  sayY: ["Tap a mark where the arcs cross.", "जहाँ चाप कटें, उस निशान को दबाओ।", "જ્યાં ચાપ કપાય ત્યાં નિશાન ટેપ કરો."],
  sayDone: ["Copy ready. Press Check.", "नकल तैयार। जाँचें दबाओ।", "નકલ તૈયાર. તપાસો દબાવો."],
  sayLift: ["Press Lift. Watch the two angles.", "उठाओ दबाओ। दोनों कोण देखो।", "ઉપાડો દબાવો. બંને ખૂણા જુઓ."],
  sayLifted: ["Do the arms land together? Press Check.", "क्या भुजाएँ मिलीं? जाँचें दबाओ।", "શું ભુજાઓ મળી? તપાસો દબાવો."],
  sayStretch: ["Drag the arm ends. Watch the angle.", "भुजाओं के सिरे खींचो। कोण देखो।", "ભુજાના છેડા ખેંચો. ખૂણો જુઓ."],
  sayPick: ["Look at your drawing. Pick an answer.", "अपनी आकृति देखो। उत्तर चुनो।", "તમારી આકૃતિ જુઓ. જવાબ પસંદ કરો."],
  /* feedback while building */
  mArcA: ["Arc cuts B and C. Now tap X.", "चाप B और C पर कटा। अब X दबाओ।", "ચાપ B અને C પર કપાયો. હવે X ટેપ કરો."],
  mArcX: ["Arc cuts the ray at Z. Tap B or C.", "चाप किरण को Z पर काटता है। B या C दबाओ।", "ચાપ કિરણને Z પર કાપે છે. B કે C ટેપ કરો."],
  mArcXdiff: ["{x} cm here, {y} cm at A. Tap B or C.", "यहाँ {x} सेमी, A पर {y} सेमी। B या C दबाओ।", "અહીં {x} સેમી, A પર {y} સેમી. B/C ટેપ કરો."],
  mChord: ["Compass open on BC = {c} cm. Tap Z.", "परकार BC = {c} सेमी खुला। Z दबाओ।", "પરકાર BC = {c} સેમી ખુલ્લો. Z ટેપ કરો."],
  mCut: ["The chord cuts the arc twice. Tap a mark.", "जीवा चाप को दो बार काटती है। निशान दबाओ।", "જીવા ચાપને બે વાર કાપે છે. નિશાન ટેપ કરો."],
  mRay: ["Ray XY drawn. Angle X = {v}°.", "किरण XY खिंची। कोण X = {v}°।", "કિરણ XY દોરાઈ. ખૂણો X = {v}°."],
  mRay2: ["Outer angle = {v}°. Press Check.", "बाहरी कोण = {v}°। जाँचें दबाओ।", "બહારનો ખૂણો = {v}°. તપાસો દબાવો."],
  mTapA: ["Tap the point A.", "बिंदु A पर दबाओ।", "બિંદુ A પર ટેપ કરો."], mTapX: ["Tap the point X.", "बिंदु X पर दबाओ।", "બિંદુ X પર ટેપ કરો."],
  mTapBC: ["Tap B or C.", "B या C दबाओ।", "B કે C ટેપ કરો."], mOther: ["Tap the other point.", "दूसरे बिंदु को दबाओ।", "બીજા બિંદુને ટેપ કરો."],
  mTapZ: ["Tap the point Z.", "बिंदु Z पर दबाओ।", "બિંદુ Z પર ટેપ કરો."], mTapY: ["Tap the point Y.", "बिंदु Y पर दबाओ।", "બિંદુ Y પર ટેપ કરો."],
  mTapMark: ["Tap one of the two marks.", "दो निशानों में से एक दबाओ।", "બે નિશાનમાંથી એક ટેપ કરો."],
  mBig: ["Arc too big: it must cut both arms.", "चाप बहुत बड़ा है: दोनों भुजाओं को कटना है।", "ચાપ બહુ મોટો છે: બંને ભુજાને કપાવો જોઈએ."],
  mTiny: ["The chord is too long for this arc.", "इस चाप के लिए जीवा बहुत लंबी है।", "આ ચાપ માટે જીવા બહુ લાંબી છે."],
  /* results */
  rBuild: ["Copy {v}° = given {a}°. Within 3°!", "नकल {v}° = दिया {a}°। 3° के भीतर!", "નકલ {v}° = આપેલ {a}°. 3° ની અંદર!"],
  rBuild2: ["Outer angle {v}° = twice {a}°. Great!", "बाहरी कोण {v}° = {a}° का दुगुना!", "બહારનો ખૂણો {v}° = {a}° નો બમણો!"],
  rLift: ["The arms land together: {a}° and {a}°.", "भुजाएँ मिल गईं: {a}° और {a}°।", "ભુજાઓ મળી ગઈ: {a}° અને {a}°."],
  rStretch: ["Arms changed, angle still {a}°.", "भुजाएँ बदलीं, कोण अब भी {a}°।", "ભુજા બદલાઈ, ખૂણો હજી {a}° છે."],
  rPick: ["Right! Your drawing shows why.", "सही! तुम्हारी आकृति यही दिखाती है।", "સાચું! તમારી આકૃતિ એ જ બતાવે છે."],
  missWide: ["Copy is {v}°: too wide. Given: {a}°.", "नकल {v}° है: बहुत बड़ी। दिया: {a}°।", "નકલ {v}° છે: બહુ મોટી. આપેલ: {a}°."],
  missNarrow: ["Copy is {v}°: too narrow. Given: {a}°.", "नकल {v}° है: बहुत छोटी। दिया: {a}°।", "નકલ {v}° છે: બહુ નાની. આપેલ: {a}°."],
  missOut: ["Outer angle {v}°, need {d}°. Far cut.", "बाहरी कोण {v}°, चाहिए {d}°। दूसरा कट।", "બહારનો ખૂણો {v}°, જોઈએ {d}°. સામો કટ."],
  missPick: ["Look at the triangles again.", "त्रिभुजों को फिर देखो।", "ત્રિકોણોને ફરી જુઓ."],
  ansBuild: ["Here is the copy: one radius twice.", "यह रही नकल: दोनों जगह एक त्रिज्या।", "આ રહી નકલ: બંને જગ્યાએ એક ત્રિજ્યા."],
  ansOut: ["Here is the far cut: the angle doubles.", "यह रहा दूसरा कट: कोण दुगुना।", "આ રહ્યો સામો કટ: ખૂણો બમણો."],
  ansLift: ["The copy lifted onto the angle.", "नकल कोण पर उठाकर रखी।", "નકલ ખૂણા પર ઉપાડીને મૂકી."],
  ansStretch: ["One arm long, one short. Same angle.", "एक भुजा लंबी, एक छोटी। कोण वही।", "એક ભુજા લાંબી, એક ટૂંકી. ખૂણો એ જ."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hint ladder: orienting, strategic, specific */
  hOr: ["Which two lengths do we carry across?", "कौन-सी दो लंबाइयाँ साथ ले जानी हैं?", "કઈ બે લંબાઈ સાથે લઈ જવી છે?"],
  hSt: ["Same arc radius on both. Then the chord.", "दोनों जगह एक-सी चाप त्रिज्या। फिर जीवा।", "બંને જગ્યાએ સરખી ચાપ ત્રિજ્યા. પછી જીવા."],
  hSp: ["Compass on B and C. Cut the new arc.", "परकार B और C पर रखो। नया चाप काटो।", "પરકાર B અને C પર મૂકો. નવો ચાપ કાપો."],
  hSp0: ["Use {r} cm at A and at X.", "A और X दोनों पर {r} सेमी लो।", "A અને X બંને પર {r} સેમી લો."],
  hB21: ["The first copy's arm is the new ray.", "पहली नकल की भुजा ही नई किरण है।", "પહેલી નકલની ભુજા જ નવું કિરણ છે."],
  hB22: ["The compass still holds the chord BC.", "परकार में अब भी जीवा BC है।", "પરકારમાં હજી જીવા BC છે."],
  hLf1: ["Do the two angles look equal?", "क्या दोनों कोण बराबर दिखते हैं?", "શું બંને ખૂણા સરખા દેખાય છે?"],
  hLf2: ["Press Lift. Does the copy fit exactly?", "उठाओ दबाओ। क्या नकल ठीक बैठती है?", "ઉપાડો દબાવો. શું નકલ બરાબર બેસે છે?"],
  hLf3: ["Arms that land together: equal angles.", "भुजाएँ मिलें तो कोण बराबर हैं।", "ભુજાઓ મળે તો ખૂણા સરખા છે."],
  hSt1: ["Drag the end of one arm.", "एक भुजा का सिरा खींचो।", "એક ભુજાનો છેડો ખેંચો."],
  hSt2: ["Make one arm long, one short.", "एक भुजा लंबी, एक छोटी करो।", "એક ભુજા લાંબી, એક ટૂંકી કરો."],
  hSt3: ["Read the angle after each move.", "हर बार कोण पढ़ो।", "દરેક વખતે ખૂણો વાંચો."],
  hPk1: ["Compare the sides of both triangles.", "दोनों त्रिभुजों की भुजाएँ मिलाओ।", "બંને ત્રિકોણની બાજુઓ સરખાવો."],
  hPk2: ["Same arc, same arc, same chord.", "वही चाप, वही चाप, वही जीवा।", "એ જ ચાપ, એ જ ચાપ, એ જ જીવા."],
  hPd1: ["The two copies sit side by side.", "दोनों नकलें बगल-बगल हैं।", "બંને નકલ બાજુ-બાજુમાં છે."],
  hPd2: ["Add the two angles together.", "दोनों कोणों को जोड़ो।", "બંને ખૂણા ઉમેરો."],
  hPf1: ["A straight line makes 180°.", "सीधी रेखा 180° की होती है।", "સીધી રેખા 180° ની હોય છે."],
  hPf2: ["Divide 180° by the sector angle.", "180° को त्रिज्यखंड के कोण से भाग दो।", "180° ને ત્રિજ્યાખંડના ખૂણાથી ભાગો."],
  w1: ["The copy uses the same arc and the same chord.", "नकल में वही चाप और वही जीवा है।", "નકલમાં એ જ ચાપ અને એ જ જીવા છે."],
  w2: ["So triangles ABC and XYZ have three equal sides (SSS).", "इसलिए त्रिभुज ABC और XYZ की तीनों भुजाएँ बराबर हैं (SSS)।", "તેથી ત્રિકોણ ABC અને XYZ ની ત્રણેય બાજુ સરખી છે (SSS)."],
  w3: ["Equal triangles give equal angles at A and X, in any direction.", "बराबर त्रिभुजों से A और X के कोण बराबर हैं, किसी भी दिशा में।", "સરખા ત્રિકોણોથી A અને X ના ખૂણા સરખા છે, કોઈ પણ દિશામાં."]
});

var K = 36, KMAX = 56, RAYCM = 4, TOL = 3, HIT = 82, RMAXC = 3.5, ARMMIN = 2.5, ARMMAX = 6.5, LIFT_MS = 1100;
/* a = the given angle (degrees), bis = which way it opens, dir0 = where the new ray starts, lbb = the longest arm (cm) the board must leave room for */
var RR = [
  { a: 50, bis: 0, dir0: 0, task: "tFlat", steps: ["build", "lift"] },
  { a: 110, bis: -20, dir0: -30, task: "tSlant", steps: ["build", "lift", "pick"], pick: "sides" },
  { a: 75, bis: 15, dir0: 180, task: "tBack", steps: ["build", "lift"] },
  { a: 40, bis: -15, dir0: 20, task: "tTwice1", steps: ["build", "build2", "pick"], pick: "double", twice: true },
  { a: 45, bis: -25, dir0: 0, task: "tSector", steps: ["build", "lift", "pick"], pick: "fit", sector: true },
  { a: 70, bis: -10, dir0: -90, task: "tLong", steps: ["stretch", "build", "lift"], stretch: true, lbb: ARMMAX }
];
var CG = { A: [0, 0], X: [0, 0], k: K };

/* ---- pure geometry (no pixels) ---- */
function acChord(rA, a) { return 2 * rA * Math.sin(a * D2R / 2); }
function acCopyAng(rA, rX, a) { var c = acChord(rA, a), q = 1 - c * c / (2 * rX * rX); return Math.abs(q) > 1 + 1e-9 ? null : Math.acos(clampN(q, -1, 1)) / D2R; }
function acRMin(a) { return Math.ceil(1.9 / (2 * Math.sin(a * D2R / 2)) * 2) / 2; }   /* the chord must be at least ~1.9 cm so both of its ends can be tapped */
function acXExt(r) {   /* how far the copy can reach above / below X, in cm: the new ray and the arms the cuts can leave on either side of it */
  var ang = [r.dir0, r.dir0 + r.a, r.dir0 - r.a].concat(r.twice ? [r.dir0 + 2 * r.a, r.dir0 - 2 * r.a] : [], r.sector ? [r.dir0 + 180] : []), up = 0, dn = 0;
  ang.forEach(function (d) { var y = RAYCM * Math.sin(d * D2R); up = Math.max(up, -y); dn = Math.max(dn, y); });
  return [up, dn];
}
function acFitK(r, hFig) {   /* the biggest scale (units per cm) at which BOTH figures fit the height the board has left, never above KMAX */
  var L1 = r.lbb || RAYCM, ys = [0], i, hA, xe = acXExt(r);
  for (i = 0; i <= r.a + 0.01; i += 5) ys.push(L1 * Math.sin((r.bis - r.a / 2 + i) * D2R));
  ys.push(L1 * Math.sin((r.bis + r.a / 2) * D2R)); hA = Math.max.apply(null, ys) - Math.min.apply(null, ys);
  return clampN(Math.floor(hFig * 0.94 / Math.max(hA, xe[0] + xe[1], 1)), 30, KMAX);
}
function acRayLen(P, ang, maxLen, lim) { return Math.max(Math.min(maxLen, roomAlong(P, ang, lim)), 70); }   /* a ray stops at the edge of the sheet instead of leaving it */
function acCuts(rX, ch, dirBase) { return circleCircle([0, 0], rX * K, polar([0, 0], rX * K, dirBase), ch * K); }   /* the two cuts, with X at the origin (same order as on the board) */
function acNew() { return { rA: null, rX: null, ch1: "", chord: false, zArc: false, yi: -1, out: false, tA: 0, tX: 0, tZ: 0, tY: 0 }; }
function acStage(j, w) {
  var c = w.c[j]; if (j === 1) return !c.zArc ? 3 : c.yi < 0 ? 4 : 5;
  return c.rA == null ? 0 : c.rX == null ? 1 : !c.chord ? 2 : !c.zArc ? 3 : c.yi < 0 ? 4 : 5;
}
function acJ(id) { return id === "build2" ? 1 : 0; }
function acMinArm(w) { return Math.min(w.arms[0], w.arms[1]); }
function acSave(w) { w.hist.push(JSON.stringify(w.c)); w.bad = false; }
function acSide(a, b) { return angDiff(a, b) >= 0 ? 1 : -1; }
function acDone(r, w, j) {   /* put construction j into its finished, correct state */
  var c0 = w.c[0], rr = clampN(Math.min(w.r, acMinArm(w)), acRMin(r.a), RMAXC), ch, cs, d, n;
  if (j === 0) {
    w.r = rr; w.c[0] = { rA: rr, rX: rr, ch1: "B", chord: true, zArc: true, yi: 0, out: false, tA: 0, tX: 0, tZ: 0, tY: 0 };
  } else {
    ch = acChord(c0.rA, r.a); cs = acCuts(c0.rX, ch, w.dir); d = angOf([0, 0], cs[c0.yi]);
    var k1 = acCuts(c0.rX, ch, d), best = 0; k1.forEach(function (p, i) { if (Math.abs(angDiff(angOf([0, 0], p), w.dir)) > Math.abs(angDiff(angOf([0, 0], k1[best]), w.dir))) best = i; });
    w.c[1] = { rA: null, rX: null, ch1: "", chord: false, zArc: true, yi: best, out: true, tA: 0, tX: 0, tZ: 0, tY: 0 };
  }
  w.bad = false;
}
/* ---- board geometry in pixels ---- */
function acGeom(r, w, LY) {
  var k = K, c0 = w.c[0], c1 = w.c[1], dB = r.bis - r.a / 2, dC = r.bis + r.a / 2, lb = (r.lbb || RAYCM) * k, xs = [0], ys = [0], i, p, G = { k: k, dB: dB, dC: dC };
  for (i = 0; i <= r.a + 0.01; i += 5) { p = polar([0, 0], lb, dB + i); xs.push(p[0]); ys.push(p[1]); }
  p = polar([0, 0], lb, dC); xs.push(p[0]); ys.push(p[1]);
  G.A = [LY.sx + 0.19 * LY.sw - (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2, LY.cy - (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2];
  G.X = [LY.sx + 0.62 * LY.sw, LY.cyX];
  G.lim = LY.lim; G.rl = function (ang) { return acRayLen(G.X, ang, RAYCM * k, LY.lim); };
  G.endB = polar(G.A, w.arms[0] * k, dB); G.endC = polar(G.A, w.arms[1] * k, dC);
  G.dir = w.dir; G.len = RAYCM * k; G.Rend = polar(G.X, G.rl(w.dir), w.dir);
  if (c0.rA != null) { G.B = polar(G.A, c0.rA * k, dB); G.C = polar(G.A, c0.rA * k, dC); G.ch = acChord(c0.rA, r.a); }
  if (c0.rX != null) G.Z = polar(G.X, c0.rX * k, w.dir);
  if (c0.zArc && G.Z) { G.cr = circleCircle(G.X, c0.rX * k, G.Z, G.ch * k); if (c0.yi >= 0 && G.cr[c0.yi]) G.Y = G.cr[c0.yi]; }
  if (c1.zArc && G.Y) { G.cr1 = circleCircle(G.X, c0.rX * k, G.Y, G.ch * k); if (c1.yi >= 0 && G.cr1[c1.yi]) G.W = G.cr1[c1.yi]; }
  if (G.Y) { G.thX = Math.abs(angDiff(angOf(G.X, G.Y), angOf(G.X, G.Z))); G.side = acSide(angOf(G.X, G.Y), angOf(G.X, G.Z)); }
  if (G.W) G.thOut = Math.abs(angDiff(angOf(G.X, G.W), angOf(G.X, G.Z)));
  if (G.Y && G.B) {
    var s0 = (G.B[0] - G.A[0]) * (G.C[1] - G.A[1]) - (G.B[1] - G.A[1]) * (G.C[0] - G.A[0]), s1 = (G.Z[0] - G.X[0]) * (G.Y[1] - G.X[1]) - (G.Z[1] - G.X[1]) * (G.Y[0] - G.X[0]);
    G.swapped = (s0 > 0) !== (s1 > 0);
    G.liftD = angDiff(angOf(G.A, G.swapped ? G.C : G.B), angOf(G.X, G.Z));
  }
  return G;
}
function acLiftT(w) { return w.lt0 ? clampN((now() - w.lt0) / LIFT_MS, 0, 1) : 0; }

/* ---- small drawing parts ---- */
function acArc(g, d, len, col, wd, t0) {   /* a stroke that is drawn in as the arc is inked, then simply sits there */
  var an = anim(t0, 520), a = { d: d, fill: "none", stroke: col, "stroke-width": wd, "stroke-linecap": "round" };
  if (an) { a["class"] = "np-crease"; a.style = an + ";--L:" + len.toFixed(0) + "px"; a["stroke-dasharray"] = len.toFixed(0); }
  return el("path", a, g);
}
function acArrow(g, P, Q, col, s) {   /* a small arrow head at Q, pointing away from P */
  var u = unitP(subP(Q, P)), n = [-u[1], u[0]], b = subP(Q, mulP(u, s));
  el("path", { d: pathOf([Q, addP(b, mulP(n, s * 0.55)), subP(b, mulP(n, s * 0.55))]), fill: col }, g);
}
function acRay(g, P, Q, col, wd) { gline(g, P, Q, col, wd); acArrow(g, P, Q, col, 20); }
function acLabel(g, P, ang, s, col) {   /* a letter 36 units from its point, in the given direction, with a white halo */
  var q = polar(P, 38, ang), t = txt(g, s, q[0], q[1] + 11, { size: "label", anchor: "middle", fill: col || C.brand });
  t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round");
}
function acRing(g, P) { el("circle", { cx: P[0], cy: P[1], r: 30, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round", "pointer-events": "none" }, g); }
function acHandle(g, P, name, col) {   /* a grab target; drawn LAST so nothing sits on top of it */
  var h = grp(g, { "data-drag": name }); el("circle", { cx: P[0], cy: P[1], r: 40, fill: "transparent" }, h);
  el("circle", { cx: P[0], cy: P[1], r: 16, fill: "#fff", stroke: col, "stroke-width": 5 }, h);
  el("circle", { cx: P[0], cy: P[1], r: 29, fill: "none", stroke: col, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, h); return h;
}
function acWedge(g, P, rad, a0, a1, fill, stroke) {
  var p0 = polar(P, rad, a0), p1 = polar(P, rad, a1);
  el("path", { d: "M" + P[0].toFixed(1) + " " + P[1].toFixed(1) + " L" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + rad.toFixed(1) + " " + rad.toFixed(1) + " 0 0 1 " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " Z", fill: fill, stroke: stroke, "stroke-width": 3, "stroke-linejoin": "round" }, g);
}
function acGuide(g, x, y, w, h, num, text, done) {   /* the instruction, ON the sheet: a numbered disc and what to do now (the sidebar's step list and the pill said it elsewhere) */
  el("rect", { x: x, y: y, width: w, height: h, rx: 26, fill: "#fff", stroke: done ? C.good : C.purple, "stroke-width": 3 }, g);
  el("circle", { cx: x + 48, cy: y + h / 2, r: 28, fill: done ? C.good : C.purple }, g);
  if (done) tickMark(g, x + 48, y + h / 2 + 1, 20, "#fff"); else txt(g, String(num), x + 48, y + h / 2 + 13, { size: "label", anchor: "middle", fill: "#fff" });
  var ls = wrapLines(text, w - 112, T.micro, BOLD).slice(0, 2), y0 = y + h / 2 + 11 - (ls.length - 1) * 19;
  ls.forEach(function (l, i) { txt(g, l, x + 92, y0 + i * 38, { size: "micro", fill: C.ink }); });
}
function acMark(g, P, ang, lab, col) { pointDot(g, P, "", { r: 11, fill: col || C.brand }); acLabel(g, P, ang, lab, col || C.brand); }
function acDegAt(G, w) { return Math.abs(angDiff(angOf(G.A, G.endC), angOf(G.A, G.endB))); }

/* ---- the actions ---- */
function acTap(x, y) {
  var w = S.w, r = roundOf(), id = stepId(), j = acJ(id), G = CG, c = w.c[j], c0 = w.c[0], st = acStage(j, w), p = [x, y], d, best, i;
  if (st === 5) return;
  if (st === 0) {
    if (dist(p, G.A) > HIT) { softMiss(tr("mTapA")); return; }
    if (w.r > acMinArm(w) + 1e-9) { softMiss(tr("mBig")); return; }
    acSave(w); c0.rA = w.r; c0.tA = now(); sfx.pop(); say(tr("mArcA"), "good");
  } else if (st === 1) {
    if (dist(p, G.X) > HIT) { softMiss(tr("mTapX")); return; }
    acSave(w); c0.rX = w.r; c0.tX = now(); sfx.pop();
    if (Math.abs(c0.rX - c0.rA) > 1e-9) say(tr("mArcXdiff", { x: fmt(c0.rX, 1), y: fmt(c0.rA, 1) }), "info"); else say(tr("mArcX"), "good");
  } else if (st === 2) {
    var dB = dist(p, G.B), dC = dist(p, G.C), near = dB <= dC ? "B" : "C";
    if (Math.min(dB, dC) > HIT) { softMiss(tr("mTapBC")); return; }
    if (!c.ch1) { acSave(w); c.ch1 = near; sfx.pop(); say(tr("sayC"), "info"); }
    else if (near === c.ch1) softMiss(tr("mOther"));
    else { acSave(w); c.chord = true; sfx.pop(); say(tr("mChord", { c: fmt(G.ch, 1) }), "good"); }
  } else if (st === 3) {
    var base = j ? G.Y : G.Z;
    if (dist(p, base) > HIT) { softMiss(tr(j ? "mTapY" : "mTapZ")); return; }
    var cr = circleCircle(G.X, c0.rX * K, base, G.ch * K);
    if (!cr.length) { softMiss(tr("mTiny")); return; }
    acSave(w); c.zArc = true; c.tZ = now(); sfx.pop(); say(tr("mCut"), "info");
  } else if (st === 4) {
    var cs = j ? G.cr1 : G.cr; best = -1; d = HIT;
    cs.forEach(function (q, k) { var dd = dist(p, q); if (dd < d) { d = dd; best = k; } });
    if (best < 0) { softMiss(tr("mTapMark")); return; }
    acSave(w); c.yi = best; c.tY = now(); sfx.pop();
    if (j) {
      var q = cs[best], th = Math.abs(angDiff(angOf(G.X, q), angOf(G.X, G.Z))); c.out = th > 10;
      say(tr("mRay2", { v: fmt(th, 1) }), "good");
    } else say(tr("mRay", { v: fmt(Math.abs(angDiff(angOf(G.X, cs[best]), angOf(G.X, G.Z))), 1) }), "good");
  }
}
function acUndo() {
  var w = S.w; if (!w.hist.length || S.closed) return;
  w.c = JSON.parse(w.hist.pop()); w.bad = false; sfx.tick(); say(stageSay(), "info");
}
function acReset() {
  var w = S.w; if (S.closed) return;
  if (acJ(stepId()) === 1) w.c[1] = acNew(); else w.c = [acNew(), acNew()];
  w.hist = []; w.bad = false; sfx.tick(); say(stageSay(), "info");
}
function acStep(d) { var w = S.w; if (S.closed || w.c[0].rX != null) return; w.r = clampN(w.r + d, acRMin(roundOf().a), RMAXC); sfx.tick(); }
function acLift() { var w = S.w; if (w.lt0 || S.closed) return; w.lt0 = now(); tween(LIFT_MS + 80); sfx.fold(); say(tr("sayLifted"), "info"); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { r: clampN(3, acRMin(r.a), RMAXC), dir: r.dir0, arms: [RAYCM, RAYCM], c: [acNew(), acNew()], hist: [], bad: false, lt0: 0, drag: "" }; },
  onStep: function (r, id, w) { w.hist = []; w.bad = false; },
  task: function (r, id) {
    if (id === "build") return tr(r.task, { a: r.a });
    if (id === "build2") return tr("tTwice2");
    if (id === "lift") return tr("tLift");
    if (id === "stretch") return tr("tStretch");
    return tr(r.pick === "sides" ? "pSides" : r.pick === "double" ? "pDouble" : "pFit");
  },
  say: function (r, id, w) {
    if (id === "build" || id === "build2") {
      var j = acJ(id), st = acStage(j, w), c = w.c[j];
      return st === 0 ? tr("sayA") : st === 1 ? tr("sayX", { r: fmt(w.c[0].rA, 1) }) : st === 2 ? tr(c.ch1 ? "sayC" : "sayB") : st === 3 ? tr(j ? "sayZ2" : "sayZ") : st === 4 ? tr("sayY") : tr("sayDone");
    }
    if (id === "lift") return tr(w.lt0 ? "sayLifted" : "sayLift");
    if (id === "stretch") return tr("sayStretch");
    return tr("sayPick");
  },
  ready: function (r, id, w) {
    if (id === "build" || id === "build2") return acStage(acJ(id), w) === 5;
    if (id === "lift") return !!w.lt0 && now() - w.lt0 >= LIFT_MS;
    if (id === "stretch") return Math.max(w.arms[0], w.arms[1]) >= 5.5 && Math.min(w.arms[0], w.arms[1]) <= 3.5;
    return true;
  },
  judge: function (r, id, w) {
    var c0 = w.c[0], v = acCopyAng(c0.rA, c0.rX, r.a);
    if (id === "build") {
      if (v != null && Math.abs(v - r.a) <= TOL) { w.bad = false; return null; }
      w.bad = true; return { kind: v > r.a ? "wide" : "narrow", v: v };
    }
    if (id === "build2") {
      if (w.c[1].out && v != null && Math.abs(2 * v - 2 * r.a) <= TOL) { w.bad = false; return null; }
      w.bad = true; return { kind: "out", v: w.c[1].out && v != null ? 2 * v : 0 };
    }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "build") acDone(r, w, 0);
    if (id === "build2") acDone(r, w, 1);
    if (id === "lift") w.lt0 = now() - LIFT_MS - 20;
    if (id === "stretch") w.arms = [ARMMAX, 3];
  },
  pick: function (r) {
    var w = S.w, c0 = w.c[0], n;
    if (r.pick === "sides") {
      n = Math.abs(c0.rA - c0.rX) < 1e-6 ? 3 : 1;
      return { opts: ["oOnly1", "oAll3", "oOnly2"].map(function (k) { return tr(k); }), ans: tr(n === 3 ? "oAll3" : n === 2 ? "oOnly2" : "oOnly1") };
    }
    if (r.pick === "double") {
      var o = Math.round(2 * (acCopyAng(c0.rA, c0.rX, r.a) || r.a));
      return { opts: [Math.round(o * 1.5), Math.round(o / 2), o].map(function (x) { return tr("oDeg", { n: x }); }), ans: tr("oDeg", { n: o }) };
    }
    n = Math.round(180 / r.a);
    return { opts: [n + 1, n - 1, n].map(function (x) { return tr("oNum", { n: x }); }), ans: tr("oNum", { n: n }) };
  },
  truth: function (r) { if (r.pick) return this.pick(r).ans; return r.a + "°"; },
  msg: function (r, id, kind, j) {
    var w = S.w, c0 = w.c[0], v = acCopyAng(c0.rA, c0.rX, r.a) || r.a;
    if (id === "build") return kind === "right" ? tr("rBuild", { v: fmt(v, 1), a: r.a }) : kind === "ans" ? tr("ansBuild") : tr(j && j.kind === "wide" ? "missWide" : "missNarrow", { v: fmt(j ? j.v : 0, 1), a: r.a });
    if (id === "build2") return kind === "right" ? tr("rBuild2", { v: fmt(2 * v, 1), a: r.a }) : kind === "ans" ? tr("ansOut") : tr("missOut", { v: fmt(j ? j.v : 0, 1), d: 2 * r.a });
    if (id === "lift") return kind === "right" ? tr("rLift", { a: r.a }) : tr("ansLift");
    if (id === "stretch") return kind === "right" ? tr("rStretch", { a: r.a }) : tr("ansStretch");
    return kind === "right" ? tr("rPick") : kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id, w) {
    if (id === "build") return [tr("hOr"), tr("hSt"), acStage(0, w) <= 1 ? tr("hSp0", { r: fmt(w.c[0].rA != null ? w.c[0].rA : w.r, 1) }) : tr("hSp")];
    if (id === "build2") return [tr("hB21"), tr("hB22"), tr(acStage(1, w) >= 4 ? "sayY" : "sayZ2")];
    if (id === "lift") return [tr("hLf1"), tr("hLf2"), tr("hLf3")];
    if (id === "stretch") return [tr("hSt1"), tr("hSt2"), tr("hSt3")];
    return r.pick === "sides" ? [tr("hPk1"), tr("hPk2")] : r.pick === "double" ? [tr("hPd1"), tr("hPd2")] : [tr("hPf1"), tr("hPf2")];
  },
  working: function () { return [tr("w1"), tr("w2"), tr("w3")]; },
  snap: function (r, w, id) {
    var o = { givenAngleDeg: r.a, rayDirectionDeg: w.dir, radiusCm: w.r, armLengthsCm: w.arms.slice(), stage: id === "build" || id === "build2" ? acStage(acJ(id), w) : null, copyDrawn: w.c[0].yi >= 0, lifted: !!w.lt0 && acLiftT(w) >= 1 };
    if (w.c[0].rA != null) o.arcAcm = w.c[0].rA; if (w.c[0].rX != null) o.arcXcm = w.c[0].rX;
    return o;
  },
  solve: function (r, id, w) { this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    var rr, c0;
    if (id === "build") { acDone(r, w, 0); c0 = w.c[0]; rr = c0.rA + 0.5 <= RMAXC ? c0.rA + 0.5 : c0.rA - 0.5; c0.rX = rr; }
    if (id === "build2") { acDone(r, w, 1); w.c[1].out = false; w.c[1].yi = 1 - w.c[1].yi; }
  },
  introArt: function (g, x, y, w, h) {
    var A = [x + 110, y + h / 2 + 20], X = [x + w - 190, y + h / 2 + 20];
    gline(g, A, polar(A, 160, -35), "#2B2F3A", 8); gline(g, A, polar(A, 160, 25), "#2B2F3A", 8);
    gline(g, X, polar(X, 160, 0), "#2B2F3A", 8); gline(g, X, polar(X, 160, -60), C.purple, 8);
    el("path", { d: arcXY(A, 90, -40, 30), fill: "none", stroke: C.accent, "stroke-width": 5 }, g); el("path", { d: arcXY(X, 90, -65, 5), fill: "none", stroke: C.accent, "stroke-width": 5 }, g);
    pointDot(g, A, "A", { dx: -44, dy: 10 }); pointDot(g, X, "X", { dx: -44, dy: 10 });
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId();
    if (kind === "down") { w.drag = (name === "ray" && id === "build" && w.c[0].rX == null) || (id === "stretch" && (name === "armB" || name === "armC")) ? name : ""; }
    else if (kind === "move" && w.drag) {
      if (w.drag === "ray") { w.dir = Math.round(angOf(CG.X, [x, y]) / 5) * 5; if (w.dir === -180) w.dir = 180; }
      else { var u = unitP(subP(polar([0, 0], 1, w.drag === "armB" ? CG.dB : CG.dC), [0, 0])), len = clampN(dotP(subP([x, y], CG.A), u) / K, ARMMIN, ARMMAX); w.arms[w.drag === "armB" ? 0 : 1] = Math.round(len * 10) / 10; }
    } else if (kind === "up" || kind === "cancel") {
      w.drag = "";
      if (kind === "up" && !moved && name === "" && (id === "build" || id === "build2")) acTap(x, y);
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pick = isPick(id), panel = !pick, c0 = w.c[0], c1 = w.c[1], j = acJ(id), build = id === "build" || id === "build2";
    var sx = 44, sy = 44, sw = bw - 40 - sx, sh = bh - sy - 28, DH = 104, DY = sy + sh - 12 - DH, figT = sy + 14, figB = panel ? DY - 14 : sy + sh - 66, xe = acXExt(r);
    K = acFitK(r, figB - figT);
    var LY = { sx: sx, sy: sy, sw: sw, sh: sh, cy: (figT + figB) / 2, cyX: figT + ((figB - figT) - (xe[0] + xe[1]) * K) / 2 + xe[0] * K, lim: { L: sx + 24, R: sx + sw - 24, T: sy + 20, B: panel ? DY - 8 : sy + sh - 24 } };
    var G = acGeom(r, w, LY), A = G.A, X = G.X, k = K, t = pick ? 0 : acLiftT(w), shade = acLiftT(w) >= 1, e = ease(t), lifted = t >= 1, st = build ? acStage(j, w) : 5, inkC = "#2B2F3A";
    CG = G;
    paperSheet(g, sx, sy, sw, sh);
    var ang = G.thX != null ? G.thX : null, side = G.side || 1, dirZ = G.dir;
    /* ---- the given angle (left) ---- */
    if (r.sector) acWedge(g, A, RAYCM * k, G.dB, G.dC, C.warmPale, C.warm);
    if (shade && G.B) el("path", { d: pathOf([A, G.B, G.C]), fill: C.goodPale, "fill-opacity": 0.9 }, g);
    acRay(g, A, G.endB, inkC, lifted ? 10 : 7); acRay(g, A, G.endC, inkC, lifted ? 10 : 7);
    el("path", { d: arcXY(A, 34, G.dB, G.dC), fill: "none", stroke: C.inkSoft, "stroke-width": 4, "stroke-linecap": "round" }, g);
    if (c0.rA != null) {
      acArc(g, arcXY(A, c0.rA * k, G.dB - 9, G.dC + 9), c0.rA * k * (r.a + 18) * D2R, C.accent, 5, c0.tA);
      if (c0.chord) gline(g, G.B, G.C, C.purple, 4, "3 9");
      if (shade) { equalTicks(g, A, G.B, 1, C.goodDark); equalTicks(g, A, G.C, 2, C.goodDark); equalTicks(g, G.B, G.C, 3, C.goodDark); }
    }
    /* ---- the new angle (right): everything the child draws at X rides in one group, so Lift can slide it ---- */
    /* ---- the compass, while its opening matters: the chord it measures is drawn bold under it, its hinge stands on the side AWAY from the angle (a vertical chord used to hide it behind itself) ---- */
    if (build && !S.closed && st >= 3 && st <= 4 || (build && j === 1 && st === 3)) {
      var P0 = st === 3 ? G.B : (j ? G.Y : G.Z), Q0 = st === 3 ? G.C : (j ? G.cr1 : G.cr)[0];
      if (P0 && Q0) {
        var hg = hingeFor(P0, Q0, st === 3 ? A : X, G.lim), bct = tr("bcLen", { c: fmt(G.ch, 1) });
        if (st === 3) gline(g, P0, Q0, C.purple, 10).setAttribute("opacity", 0.9); else gline(g, P0, Q0, C.purple, 5, "3 9");
        var Hh = compassDraw(g, P0, Q0, { leg: hg.leg, hgt: hg.hgt, up: hg.up }), cw2 = (measure(bct, T.micro) + 34) / 2, cp2 = chipSpotFor(Hh, hg.up, cw2, G.lim);
        chip(g, cp2[0], cp2[1], bct, { size: "micro", stroke: C.purple });
      }
    }
    var cg = grp(g, t > 0 ? { transform: "translate(" + (X[0] + (A[0] - X[0]) * e).toFixed(2) + "," + (X[1] + (A[1] - X[1]) * e).toFixed(2) + ") rotate(" + ((G.liftD || 0) * e).toFixed(3) + ") translate(" + (-X[0]).toFixed(2) + "," + (-X[1]).toFixed(2) + ")" } : {});
    if (r.sector && G.Y && !w.bad) { var za = G.dir; if (G.side > 0) acWedge(cg, X, RAYCM * k, za, za + G.thX, C.warmPale, C.warm); else acWedge(cg, X, RAYCM * k, za - G.thX, za, C.warmPale, C.warm); }
    if (shade && G.Y) el("path", { d: pathOf([X, G.Z, G.Y]), fill: C.goodPale, "fill-opacity": 0.9 }, cg);
    var rayCol = lifted ? C.purple : inkC;
    if (r.sector && pick) gline(cg, X, polar(X, G.rl(G.dir + 180), G.dir + 180), inkC, 5, "3 10");
    acRay(cg, X, G.Rend, rayCol, lifted ? 4 : 7);
    if (c0.rX != null) {
      var span = Math.min(170, (r.twice ? 2 : 1) * r.a + 14);
      acArc(cg, arcXY(X, c0.rX * k, G.dir - span, G.dir + span), c0.rX * k * 2 * span * D2R, C.accent, 5, c0.tX);
    }
    if (c0.zArc && G.cr) G.cr.forEach(function (q) { var a0 = angOf(G.Z, q); acArc(cg, arcXY(G.Z, G.ch * k, a0 - 18, a0 + 18), G.ch * k * 36 * D2R, C.purple, 5, c0.tZ); });
    if (c1.zArc && G.cr1) G.cr1.forEach(function (q) { var a0 = angOf(G.Y, q); acArc(cg, arcXY(G.Y, G.ch * k, a0 - 18, a0 + 18), G.ch * k * 36 * D2R, C.purple, 5, c1.tZ); });
    if (G.Y) {
      var armEnd = polar(X, G.rl(angOf(X, G.Y)), angOf(X, G.Y)), badCol = w.bad ? C.coral : C.purple;
      if (w.bad && !c1.zArc) {   /* the ghost: where the arm should have gone */
        gline(g, X, polar(X, G.rl(G.dir + G.side * r.a), G.dir + G.side * r.a), C.good, 6, "4 10");
      }
      acRay(cg, X, armEnd, lifted ? C.purple : badCol, lifted ? 4 : 8);
      gline(cg, G.Z, G.Y, C.purple, 4, "3 9");
      if (shade) { equalTicks(cg, X, G.Z, G.swapped ? 2 : 1, C.goodDark); equalTicks(cg, X, G.Y, G.swapped ? 1 : 2, C.goodDark); equalTicks(cg, G.Z, G.Y, 3, C.goodDark); }
    }
    if (G.W) {
      var wEnd = polar(X, G.rl(angOf(X, G.W)), angOf(X, G.W)), badW = w.bad ? C.coral : C.purple;
      if (w.bad && !c1.out) gline(g, X, polar(X, G.rl(G.dir + G.side * 2 * r.a), G.dir + G.side * 2 * r.a), C.good, 6, "4 10");
      acRay(cg, X, wEnd, badW, 8);
      gline(cg, G.Y, G.W, C.purple, 4, "3 9");
    }
    /* letters and dots: the copy's own letters go while it slides (and stay gone, it sits on the original); the original keeps B, C, A */
    var oLab = !(t > 0 && !lifted), cLab = t === 0;
    if (c0.rA != null) { if (oLab) { acMark(g, G.B, G.dB - 90, "B"); acMark(g, G.C, G.dC + 90, "C"); } else { pointDot(g, G.B, "", { r: 9, fill: C.brand }); pointDot(g, G.C, "", { r: 9, fill: C.brand }); } }
    if (cLab) {
      if (G.Z) acMark(cg, G.Z, G.dir - 90 * (G.Y ? G.side : 1), "Z", C.accentDark);
      if (G.Y) acMark(cg, G.Y, angOf(X, G.Y) + 90 * G.side, "Y", C.accentDark);
      if (G.W) acMark(cg, G.W, angOf(X, G.W) + 90 * acSide(angOf(X, G.W), angOf(X, G.Y)), "W", C.accentDark);
    } else [G.Z, G.Y, G.W].forEach(function (q) { if (q) pointDot(cg, q, "", { r: 9, fill: C.accentDark }); });
    pointDot(g, A, "", { r: 12 }); if (oLab) acLabel(g, A, r.bis + 180, "A", C.brand);
    pointDot(cg, X, "", { r: 12 }); if (cLab) acLabel(cg, X, G.dir + 180, "X", C.accentDark);
    /* ---- where to tap next ---- */
    if (build && !S.closed) {
      if (st === 0) acRing(g, A); else if (st === 1) acRing(g, X);
      else if (st === 2) { var cc = w.c[0]; if (!cc.ch1 || cc.ch1 === "C") acRing(g, G.B); if (!cc.ch1 || cc.ch1 === "B") acRing(g, G.C); }
      else if (st === 3) acRing(g, j ? G.Y : G.Z);
      else if (st === 4) (j ? G.cr1 : G.cr).forEach(function (q) { acRing(g, q); });
    }
    /* ---- the readouts, and the dock on the sheet's bottom edge: what to do now + the controls. There is no side panel: the sheet takes the whole board ---- */
    var bad = w.bad, RW = 160, dR = sx + sw - 20, zM = dR - 2 * RW - 12 - 16 - 392, angAt = tr("angA", { v: fmt(acDegAt(G, w), 1) });
    var xTxt = G.W ? tr("angOut", { v: fmt(G.thOut, 1) }) : G.Y ? tr("angX", { v: fmt(G.thX, 1) }) : "";
    var xOpt = { size: "micro", fill: bad ? C.warmPale : C.goodPale, stroke: bad ? C.coralDark : C.good, ink: bad ? C.coralDark : C.goodDark };
    if (!panel) {   /* a pick step: the two readouts under their figures */
      var yb = sy + sh - 30; chip(g, A[0] + 80, yb, angAt, { size: "micro" }); if (xTxt) chip(g, X[0], yb, xTxt, xOpt);
    } else {
      var lock = S.closed || j === 1 || c0.rX != null, gnum = Math.min(st + 1, 4), gdone = build ? st === 5 : id === "lift";
      acGuide(g, sx + 20, DY, zM - 20 - (sx + 20), DH, id === "stretch" ? 1 : gnum, stageSay(), gdone);
      if (build && !lock) stepper(g, "rad", zM, DY, 392, DH, tr("radPill", { r: cmS(w.r) }), function () { acStep(-0.5); }, function () { acStep(0.5); }, { minusOff: w.r <= acRMin(r.a), plusOff: w.r >= RMAXC });
      else if (build || id === "lift" || id === "stretch") {   /* the angles, once the radius is fixed: Angle A (and Angle X when the copy exists) */
        var cs = [[angAt, {}]]; if (xTxt && id !== "stretch") cs.push([xTxt, xOpt]);
        cs.forEach(function (c, i) { chip(g, zM + 196, DY + (cs.length === 1 ? DH / 2 : 26 + i * 52), c[0], Object.assign({ size: "micro", minw: 380 }, c[1])); });
      }
      if (build) {
        bbtn(g, "undo", "Undo", dR - 2 * RW - 12, DY, RW, DH, tr("undo"), acUndo, { kind: "ghost", size: "prompt", disabled: S.closed || !w.hist.length });
        bbtn(g, "reset", "Reset", dR - RW, DY, RW, DH, tr("reset"), acReset, { kind: "ghost", size: "prompt", disabled: S.closed || (!w.hist.length && !(j ? c1.zArc : c0.rA != null)) });
      } else if (id === "lift") {
        mkIconBtn(g, "lift", "Lift", dR - 332, DY, 332, DH, function (gg, x0, y0, col) { el("path", { d: "M" + x0 + " " + (y0 + 16) + " V" + (y0 - 14) + " M" + (x0 - 13) + " " + (y0 - 2) + " L" + x0 + " " + (y0 - 16) + " L" + (x0 + 13) + " " + (y0 - 2), fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, gg); }, tr("lift"), acLift, { kind: "primary", size: "prompt", disabled: S.closed || !!w.lt0 });
      } else if (id === "stretch") {
        var lg = Math.max(w.arms[0], w.arms[1]) >= 5.5, sh2 = Math.min(w.arms[0], w.arms[1]) <= 3.5, gp2 = { size: "micro" };
        pill2(g, dR - 332, DY + 2, 332, 48, tr("rowLong"), lg ? { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark } : gp2);
        pill2(g, dR - 332, DY + 54, 332, 48, tr("rowShort"), sh2 ? { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark } : gp2);
      }
    }
    /* ---- handles go LAST ---- */
    if (!S.closed) {
      if (id === "build" && c0.rX == null) acHandle(g, G.Rend, "ray", C.purple);
      if (id === "stretch") { acHandle(g, G.endB, "armB", C.purple); acHandle(g, G.endC, "armC", C.purple); }
    }
  },
  geo: function () {
    var w = S.w, G = CG; return { A: G.A, X: G.X, B: G.B || null, C: G.C || null, Z: G.Z || null, Y: G.Y || null, cr: G.cr || null, cr1: G.cr1 || null, Rend: G.Rend, endB: G.endB, endC: G.endC, k: K, r: w.r, dir: w.dir, arms: w.arms };
  },
  pillKeys: { sayA: 0, sayX: { r: 3.5 }, sayB: 0, sayC: 0, sayZ: 0, sayZ2: 0, sayY: 0, sayDone: 0, sayLift: 0, sayLifted: 0, sayStretch: 0, sayPick: 0,
    mArcA: 0, mArcX: 0, mArcXdiff: { x: 3.5, y: 3.5 }, mChord: { c: 3.5 }, mCut: 0, mRay: { v: 110 }, mRay2: { v: 220 }, mTapA: 0, mTapX: 0, mTapBC: 0, mOther: 0, mTapZ: 0, mTapY: 0, mTapMark: 0, mBig: 0, mTiny: 0,
    rBuild: { v: 110, a: 110 }, rBuild2: { v: 80.5, a: 40.5 }, rLift: { a: 110 }, rStretch: { a: 110 }, rPick: 0, missWide: { v: 110.5, a: 110 }, missNarrow: { v: 110.5, a: 110 }, missOut: { v: 0, d: 110 }, missPick: 0,
    ansBuild: 0, ansOut: 0, ansLift: 0, ansStretch: 0, ansPick: 0, hOr: 0, hSt: 0, hSp: 0, hSp0: { r: 3.5 }, hB21: 0, hB22: 0, hLf1: 0, hLf2: 0, hLf3: 0, hSt1: 0, hSt2: 0, hSt3: 0, hPk1: 0, hPk2: 0, hPd1: 0, hPd2: 0, hPf1: 0, hPf2: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "angle_copier" });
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
