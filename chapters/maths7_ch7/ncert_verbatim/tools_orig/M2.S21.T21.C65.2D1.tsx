// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch7_viral_newtools/class7_ch7_two_angle_ray_explorer.html ("Two Angle Ray Explorer", M2.S21.T21.C68.2D1; the HTML's own id was class7_ch7_two_angle_ray_explorer).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S21.T21.C68.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Two Angle Ray Explorer board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Two Angle Ray Explorer"></svg>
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
/* Two Angle Ray Explorer · M2.S21.T21.C68.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 7 A Tale of Three Intersecting Lines.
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
var TOOL_ID = "M2.S21.T21.C68.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch7:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Two Angle Ray Explorer
// KEY: two_angle_ray_explorer
// PICS: hero_rays

/* NCERT Ganita Prakash Grade 7 ch 7, "When do two angles fail to make a triangle?".
   Learning object: a base AB with a ray rising from each end. The child turns each ray by dragging its handle ON the figure (no steppers, no side panel),
   reads the sum A + B, and finds where the rays stop meeting: exactly when A + B = 180. The base length never changes that verdict
   (round 6: drag B along the base). Angles move in 5 degree steps: every card in this tool is a multiple of 5. */
Object.assign(STR, {
  title: ["Two Angle Ray Explorer", "दो कोण किरण अन्वेषक", "બે ખૂણા કિરણ શોધક"],
  blurb: ["Set two angles on a base. Do the rays meet?", "आधार पर दो कोण बनाओ। क्या किरणें मिलती हैं?", "પાયા પર બે ખૂણા બનાવો. શું કિરણો મળે છે?"],
  finishTitle: ["Rays and angle sums explored", "किरणें और कोणों का योग समझा", "કિરણો અને ખૂણાના સરવાળાની સમજ"],
  tP1: ["A is {a}°. B keeps growing. What happens to C, where the rays meet?", "A {a}° है। B बढ़ता जाता है। जहाँ किरणें मिलती हैं, उस बिंदु C का क्या होगा?", "A {a}° છે. B વધતો જાય છે. જ્યાં કિરણો મળે છે તે બિંદુ C નું શું થશે?"],
  tFind: ["A is {a}°. Raise B until the rays stop meeting.", "A {a}° है। B तब तक बढ़ाओ जब तक किरणें मिलना बंद न हों।", "A {a}° છે. કિરણો મળતાં બંધ થાય ત્યાં સુધી B વધારો."],
  tSum: ["What is A + B when the rays just stop meeting?", "जब किरणें मिलना बंद करती हैं, तब A + B कितना है?", "કિરણો મળતાં બંધ થાય ત્યારે A + B કેટલો છે?"],
  tPickB: ["A is {a}°. At what B will the rays stop meeting?", "A {a}° है। B कितना होने पर किरणें मिलना बंद होंगी?", "A {a}° છે. B કેટલો થાય ત્યારે કિરણો મળતાં બંધ થશે?"],
  tMeet: ["A is {a}° and B is {b}°. Do the rays meet?", "A {a}° और B {b}° है। क्या किरणें मिलती हैं?", "A {a}° અને B {b}° છે. શું કિરણો મળે છે?"],
  tSet: ["Set A to {a}° and B to {b}°. Watch the rays.", "A को {a}° और B को {b}° करो। किरणें देखो।", "A ને {a}° અને B ને {b}° કરો. કિરણો જુઓ."],
  tWhy: ["Which fact explains what you saw?", "आपने जो देखा, उसे कौन-सा तथ्य समझाता है?", "તમે જે જોયું તે કયું તથ્ય સમજાવે છે?"],
  tLen: ["A is {a}° and B is {b}°. Stretch the base from short to long.", "A {a}° और B {b}° है। आधार को छोटे से लंबा खींचो।", "A {a}° અને B {b}° છે. પાયાને ટૂંકાથી લાંબો ખેંચો."],
  tLenQ: ["You changed the base length. Did the verdict change?", "आपने आधार की लंबाई बदली। क्या निर्णय बदला?", "તમે પાયાની લંબાઈ બદલી. શું નિર્ણય બદલાયો?"],
  tRule: ["Two angles can make a triangle when their sum is…", "दो कोण त्रिभुज बना सकते हैं जब उनका योग…", "બે ખૂણા ત્રિકોણ બનાવી શકે જ્યારે તેમનો સરવાળો…"],
  oRise: ["Rises, then vanishes", "ऊपर जाता है, फिर गायब", "ઉપર જાય, પછી ગાયબ"], oStay: ["Stays where it is", "वहीं रहता है", "ત્યાં જ રહે છે"], oDrop: ["Drops to the base", "आधार तक नीचे आता है", "પાયા સુધી નીચે આવે છે"],
  oYes: ["Yes, they meet", "हाँ, मिलती हैं", "હા, મળે છે"], oNo: ["No, never meet", "नहीं, कभी नहीं मिलतीं", "ના, ક્યારેય નથી મળતાં"], oLongB: ["Only with a long base", "सिर्फ़ लंबे आधार पर", "ફક્ત લાંબા પાયા પર"],
  oRight: ["A is a right angle", "A समकोण है", "A કાટકોણ છે"], oAcute: ["A is acute", "A न्यूनकोण है", "A લઘુકોણ છે"], oShortB: ["The base is short", "आधार छोटा है", "પાયો ટૂંકો છે"],
  oNoChg: ["No: still never meet", "नहीं: फिर भी नहीं मिलतीं", "ના: હજી પણ નથી મળતાં"], oLongM: ["Yes: meet if long", "हाँ: लंबे पर मिलती हैं", "હા: લાંબા પર મળે છે"], oShortM: ["Yes: meet if short", "हाँ: छोटे पर मिलती हैं", "હા: ટૂંકા પર મળે છે"],
  oLess: ["less than 180°", "180° से कम", "180° થી ઓછો"], oEq: ["exactly 180°", "ठीक 180°", "બરાબર 180°"], oMore: ["more than 180°", "180° से अधिक", "180° થી વધુ"],
  vMeet: ["Rays meet at C", "किरणें C पर मिलती हैं", "કિરણો C પર મળે છે"], vFar: ["Rays meet, far away", "किरणें मिलती हैं, बहुत दूर", "કિરણો મળે છે, બહુ દૂર"],
  vPar: ["Parallel: never meet", "समानांतर: कभी नहीं मिलतीं", "સમાંતર: ક્યારેય નથી મળતાં"], vApart: ["Lean apart: never meet", "दूर झुकती हैं: नहीं मिलतीं", "દૂર નમે છે: મળતાં નથી"],
  sayPick: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  sayFind: ["Turn ray B by its round handle.", "B किरण को उसके गोल हैंडल से घुमाओ।", "B કિરણને તેના ગોળ હૅન્ડલથી ફેરવો."],
  saySet: ["Turn both rays by their handles.", "दोनों किरणों को हैंडल से घुमाओ।", "બંને કિરણોને હૅન્ડલથી ફેરવો."],
  sayLen: ["Drag B along the base to both ends.", "B को आधार पर दोनों छोर तक खींचो।", "B ને પાયા પર બંને છેડે ખેંચો."],
  rFind: ["Parallel! {a}° + {b}° = 180°.", "समानांतर! {a}° + {b}° = 180°।", "સમાંતર! {a}° + {b}° = 180°."],
  rSet: ["Set! Now read the sum and the verdict.", "ठीक! अब योग और निर्णय पढ़ो।", "બરાબર! હવે સરવાળો અને નિર્ણય વાંચો."],
  rLen: ["The base length changes nothing.", "आधार की लंबाई से कुछ नहीं बदलता।", "પાયાની લંબાઈથી કંઈ બદલાતું નથી."],
  rPick: ["Right! The sum decides it.", "सही! योग ही तय करता है।", "સાચું! સરવાળો જ નક્કી કરે છે."],
  mLow: ["Sum is {s}°. Rays still meet. Raise B.", "योग {s}° है। किरणें अब भी मिलती हैं।", "સરવાળો {s}° છે. કિરણો હજી મળે છે."],
  mHigh: ["Sum is {s}°. Rays lean apart. Lower B.", "योग {s}° है। किरणें दूर झुकती हैं।", "સરવાળો {s}° છે. કિરણો દૂર નમે છે."],
  mSet: ["Not yet. Set A to {a}° and B to {b}°.", "अभी नहीं। A को {a}° और B को {b}° करो।", "હજી નહીં. A ને {a}° અને B ને {b}° કરો."],
  missPick: ["Look at the sum of the two angles.", "दोनों कोणों का योग देखो।", "બંને ખૂણાનો સરવાળો જુઓ."],
  ansFind: ["Parallel at B = {b}°: sum is 180°.", "B = {b}° पर समानांतर: योग 180°।", "B = {b}° પર સમાંતર: સરવાળો 180°."],
  ansSet: ["Set to {a}° and {b}°. Read the sum.", "{a}° और {b}° किए। योग पढ़ो।", "{a}° અને {b}° કર્યા. સરવાળો વાંચો."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hAll1: ["What do the two rays do as the angles grow?", "कोण बढ़ने पर दोनों किरणें क्या करती हैं?", "ખૂણા વધે ત્યારે બંને કિરણો શું કરે છે?"],
  hAll2: ["Read A + B when the rays stop meeting.", "जब किरणें मिलना बंद करें, तब A + B पढ़ो।", "કિરણો મળતાં બંધ થાય ત્યારે A + B વાંચો."],
  hAll3: ["Find the B that makes the sum exactly 180.", "वह B ढूँढो जिससे योग ठीक 180 हो।", "એવો B શોધો જેથી સરવાળો બરાબર 180 થાય."],
  hAdd1: ["Add A and B. Compare with 180.", "A और B जोड़ो। 180 से तुलना करो।", "A અને B ઉમેરો. 180 સાથે સરખાવો."],
  hAdd2: ["Under 180 they meet. Over 180 they do not.", "180 से कम पर मिलती हैं, अधिक पर नहीं।", "180 થી ઓછા પર મળે છે, વધુ પર નહીં."],
  hLen1: ["Try a short base, then a long base.", "पहले छोटा आधार, फिर लंबा आधार आज़माओ।", "પહેલાં ટૂંકો પાયો, પછી લાંબો પાયો અજમાવો."],
  hLen2: ["Watch the verdict line as the base changes.", "आधार बदलते समय निर्णय की पंक्ति देखो।", "પાયો બદલતાં નિર્ણયની લીટી જુઓ."],
  hLen3: ["Does the sum A + B depend on the base?", "क्या योग A + B आधार पर निर्भर है?", "શું સરવાળો A + B પાયા પર આધાર રાખે છે?"],
  wk1: ["The rays meet when A + B is less than 180°.", "A + B, 180° से कम हो तो किरणें मिलती हैं।", "A + B, 180° થી ઓછો હોય તો કિરણો મળે છે."],
  wk2: ["At exactly 180° they run parallel.", "ठीक 180° पर वे समानांतर चलती हैं।", "બરાબર 180° પર તે સમાંતર ચાલે છે."],
  wk3: ["For a given A, the other angle must be less than 180° − A.", "दिए A के लिए दूसरा कोण 180° − A से कम होना चाहिए।", "આપેલા A માટે બીજો ખૂણો 180° − A થી ઓછો હોવો જોઈએ."],
  wk4: ["The base length only moves C nearer or farther.", "आधार की लंबाई C को बस पास या दूर करती है।", "પાયાની લંબાઈ C ને ફક્ત નજીક કે દૂર કરે છે."]
});

/* a0, b0 = angles at the start; lockA / lockB = fixed for the round; tA, tB = the pair the child must set */
var RR = [
  { n: 0, a0: 40, b0: 60, lockA: true, steps: ["pickP1", "find", "pickSum"] },
  { n: 1, a0: 30, b0: 60, lockA: true, steps: ["pickB", "find"] },
  { n: 2, a0: 70, b0: 60, lockA: true, steps: ["pickB", "find"] },
  { n: 3, a0: 60, b0: 60, tA: 90, tB: 85, bad: "oRight", steps: ["pickMeet", "set", "pickWhy"] },
  { n: 4, a0: 60, b0: 60, tA: 50, tB: 150, bad: "oAcute", steps: ["pickMeet", "set", "pickWhy"] },
  { n: 5, a0: 50, b0: 150, lockA: true, lockB: true, L0: 6, steps: ["len", "pickLen", "pickRule"] }
];
var PREV = { pickP1: 1, pickB: 1, pickMeet: 1 };   /* predict steps: the rays are only stubs, no sum, no verdict */
var TG = { A: [0, 0], B: [0, 0], k: 70, hA: [0, 0], hB: [0, 0] };
var LMIN = 4, LMAX = 8, HR = 210, COLA = C.purple, COLB = C.accent;

function rot(a, k) { var n = a.length, o = [], i; for (i = 0; i < n; i++) o.push(a[(i + k) % n]); return o; }
function setAng(w, which, v) {
  var r = roundOf(); if (S.closed || (which === "A" ? r.lockA : r.lockB)) return;
  v = clampN(Math.round(v / 5) * 5, 10, 170); if (w[which] !== v) { w[which] = v; w.moved = true; sfx.tick(); }
}
function setLen(w, v) {
  if (S.closed) return; v = clampN(Math.round(v), LMIN, LMAX); if (w.L !== v) { w.L = v; w.lo = Math.min(w.lo, v); w.hi = Math.max(w.hi, v); sfx.tick(); }
}
function dragTo(w, name, x, y) {
  if (name === "rayA") { var v = -angOf(TG.A, [x, y]); if (v < 0) v = v < -90 ? 180 : 0; setAng(w, "A", v); }
  else if (name === "rayB") { var a = angOf(TG.B, [x, y]); setAng(w, "B", a <= 0 ? 180 + a : a > 90 ? 10 : 170); }
  else if (name === "base") setLen(w, (x - TG.A[0]) / TG.k);
}
function wedge(g, c, rad, a0, a1, col) {
  var p0 = polar(c, rad, a0), p1 = polar(c, rad, a1);
  el("path", { d: "M" + c[0].toFixed(1) + " " + c[1].toFixed(1) + " L" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + rad + " " + rad + " 0 0 " + (a1 >= a0 ? 1 : 0) + " " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " Z", fill: col, "fill-opacity": 0.22, stroke: col, "stroke-width": 3 }, g);
}
function halo(t) { t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t; }
function chevron(g, p, d, col) {   /* the small arrow mark that says "these lines are parallel" */
  var u = unitP(d), n = [-u[1], u[0]], b1 = addP(p, addP(mulP(u, -22), mulP(n, 16))), b2 = addP(p, addP(mulP(u, -22), mulP(n, -16)));
  el("path", { d: pathOf([b1, p, b2], true), fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
}
function geoOf(r, w, id) {   /* angles and base shown for this step (a predict step shows the card's own pair, a stub) */
  if (id === "pickP1" || id === "pickB") return { a: r.a0, b: r.b0, L: 6, hideB: true };
  if (id === "pickMeet") return { a: r.tA, b: r.tB, L: 6 };
  return { a: w.A, b: w.B, L: w.L };
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { var L = r.L0 || 6; return { A: r.a0, B: r.b0, L: L, lo: L, hi: L, moved: false, drag: "" }; },
  task: function (r, id) {
    if (id === "pickP1") return tr("tP1", { a: r.a0 });
    if (id === "pickB") return tr("tPickB", { a: r.a0 });
    if (id === "find") return tr("tFind", { a: r.a0 });
    if (id === "pickSum") return tr("tSum");
    if (id === "pickMeet") return tr("tMeet", { a: r.tA, b: r.tB });
    if (id === "set") return tr("tSet", { a: r.tA, b: r.tB });
    if (id === "pickWhy") return tr("tWhy");
    if (id === "len") return tr("tLen", { a: r.a0, b: r.b0 });
    if (id === "pickLen") return tr("tLenQ");
    return tr("tRule");
  },
  say: function (r, id) { return id === "find" ? tr("sayFind") : id === "set" ? tr("saySet") : id === "len" ? tr("sayLen") : tr("sayPick"); },
  ready: function (r, id, w) { return id === "len" ? (w.lo <= LMIN && w.hi >= LMAX) : !!w.moved; },
  judge: function (r, id, w) {
    if (id === "find") return w.A + w.B === 180 ? null : { s: w.A + w.B };
    if (id === "set") return w.A === r.tA && w.B === r.tB ? null : { s: w.A + w.B };
    return null;   /* len: stretching the base is the whole act */
  },
  reveal: function (r, id, w) {
    if (id === "find") w.B = 180 - r.a0;
    if (id === "set") { w.A = r.tA; w.B = r.tB; }
    if (id === "len") { w.lo = LMIN; w.hi = LMAX; }
    w.moved = true;
  },
  pick: function (r, id) {
    if (id === "pickP1") { var o1 = rot(["oRise", "oStay", "oDrop"], r.n); return { opts: o1.map(function (k) { return tr(k); }), ans: tr("oRise") }; }
    if (id === "pickB") { var b = 180 - r.a0, o2 = rot([b + "°", "180°", r.a0 + "°"], r.n + 1); return { opts: o2, ans: b + "°" }; }
    if (id === "pickSum") { var o3 = rot(["180°", "90°", (180 - r.a0) + "°"], 1); return { opts: o3, ans: "180°" }; }
    if (id === "pickMeet") { var yes = r.tA + r.tB < 180, o4 = rot(["oYes", "oNo", "oLongB"], r.n); return { opts: o4.map(function (k) { return tr(k); }), ans: tr(yes ? "oYes" : "oNo") }; }
    if (id === "pickWhy") {
      var s = r.tA + r.tB, good = s + (s < 180 ? "° < 180°" : "° > 180°"), o5 = rot([good, tr(r.bad), tr("oShortB")], r.n);
      return { opts: o5, ans: good };
    }
    if (id === "pickLen") { var o6 = rot(["oNoChg", "oLongM", "oShortM"], r.n); return { opts: o6.map(function (k) { return tr(k); }), ans: tr("oNoChg") }; }
    var o7 = rot(["oLess", "oEq", "oMore"], r.n + 1); return { opts: o7.map(function (k) { return tr(k); }), ans: tr("oLess") };
  },
  truth: function (r) {
    if (r.tA) return (r.tA + r.tB) + "°";
    if (r.lockB) return (r.a0 + r.b0) + "°";
    return "180°";
  },
  msg: function (r, id, kind, j) {
    var w = S.w;
    if (id === "find") return kind === "right" ? tr("rFind", { a: w.A, b: w.B }) : kind === "ans" ? tr("ansFind", { b: 180 - r.a0 }) : tr(j.s < 180 ? "mLow" : "mHigh", { s: j.s });
    if (id === "set") return kind === "right" ? tr("rSet") : kind === "ans" ? tr("ansSet", { a: r.tA, b: r.tB }) : tr("mSet", { a: r.tA, b: r.tB });
    if (id === "len") return tr("rLen");
    return kind === "right" ? tr("rPick") : kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id) {
    if (id === "pickMeet" || id === "pickWhy" || id === "pickSum") return [tr("hAll1"), tr("hAdd1"), tr("hAdd2")];
    if (id === "len" || id === "pickLen") return [tr("hLen1"), tr("hLen2"), tr("hLen3")];
    if (id === "pickRule") return [tr("hAll1"), tr("hAll2"), tr("hAdd2")];
    return [tr("hAll1"), tr("hAll2"), tr("hAll3")];
  },
  working: function (r) { return [tr("wk1"), tr("wk2"), tr("wk3"), tr("wk4")]; },
  snap: function (r, w, id) {
    var o = { angleA: w.A, angleB: w.B, baseLen: w.L, cardIndex: r.n + 1 };
    if (!PREV[id] || S.closed) { o.sum = w.A + w.B; o.meets = w.A + w.B < 180; }   /* the verdict is not given away before the prediction */
    return o;
  },
  solve: function (r, id, w) { if (id === "find" || id === "set" || id === "len") this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id === "find") { w.B = Math.max(10, 180 - r.a0 - 20); w.moved = true; }
    if (id === "set") { w.A = clampN(r.tA + 10, 10, 170); w.moved = true; }
  },
  introArt: function (g, x, y, w, h) {
    var A = [x + w / 2 - 150, y + h - 70], B = [x + w / 2 + 150, y + h - 70];
    gline(g, A, B, C.ink, 8); gline(g, A, polar(A, 240, -55), COLA, 8); gline(g, B, polar(B, 240, -125), COLB, 8); pointDot(g, A, "A", { dx: -30, dy: 46 }); pointDot(g, B, "B", { dx: 10, dy: 46 });
  },
  pointer: function (kind, x, y, name) {
    var w = S.w; if (isPick(stepId())) return;
    if (kind === "down") { w.drag = name || ""; if (w.drag) dragTo(w, w.drag, x, y); }
    else if (kind === "move") { if (w.drag) dragTo(w, w.drag, x, y); }
    else w.drag = "";
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pick = isPick(id), pv = !!PREV[id], q = geoOf(r, w, id), i;
    var sx = 44, sy = 44, sw = bw - 40 - sx, sh = bh - sy - 30, k = TG.k, ycut = sy + 66;
    var by = sy + sh - 74, ax = sx + (sw - LMAX * k) / 2, a = q.a, b = q.b, sum = a + b, Lk = q.L * k;
    var A = [ax, by], B = [ax + Lk, by], dA = [Math.cos(a * D2R), -Math.sin(a * D2R)], dB = [-Math.cos(b * D2R), -Math.sin(b * D2R)];
    var C0 = null, near = false;
    if (sum < 180) {
      var ac = Lk * Math.sin(b * D2R) / Math.sin(sum * D2R); C0 = addP(A, mulP(dA, ac));
      near = C0[0] > sx + 30 && C0[0] < sx + sw - 30 && C0[1] > ycut + 40;
    }
    TG.A = A; TG.B = B; TG.hA = addP(A, mulP(dA, HR)); TG.hB = addP(B, mulP(dB, HR));
    paperSheet(g, sx, sy, sw, sh);
    el("line", { x1: sx + 14, y1: sy + 62, x2: sx + sw - 14, y2: sy + 62, stroke: C.hair, "stroke-width": 3 }, g);
    /* the readouts: the sum and the verdict (hidden while the child is still predicting) */
    var ty = sy + 33;
    if (pv) {
      var given = "A = " + a + "°   B = " + (q.hideB ? "?" : b + "°");
      chip(g, sx + 16 + (measure(given, T.micro) + 34) / 2, ty, given, { size: "micro" });
    } else {
      var cmp = sum < 180 ? " < 180°" : sum === 180 ? "" : " > 180°", st = a + "° + " + b + "° = " + sum + "°" + cmp, sw1 = measure(st, T.micro) + 34;
      chip(g, sx + 16 + sw1 / 2, ty, st, { size: "micro" });
      var vk = sum < 180 ? (near ? "vMeet" : "vFar") : sum === 180 ? "vPar" : "vApart", vt = tr(vk), vw = measure(vt, T.micro) + 34, ok = sum < 180;
      chip(g, sx + sw - 16 - vw / 2, ty, vt, { size: "micro", fill: ok ? C.goodPale : C.warmPale, stroke: ok ? C.good : C.warm, ink: ok ? C.goodDark : C.warmDark });
    }
    /* angle wedges */
    wedge(g, A, 70, 0, -a, COLA); wedge(g, B, 70, -180, -180 + b, COLB);
    /* the rays, clipped to the paper under the readout strip */
    var cid = "rayclip";
    var cp = el("clipPath", { id: cid }, g); el("rect", { x: sx + 4, y: ycut, width: sw - 8, height: by + 8 - ycut }, cp);
    var rg = grp(g, { "clip-path": "url(#" + cid + ")" }), FAR = 3000;
    if (pv) {
      gline(rg, A, addP(A, mulP(dA, 190)), COLA, 8); gline(rg, addP(A, mulP(dA, 190)), addP(A, mulP(dA, FAR)), COLA, 5, "5 16").setAttribute("opacity", 0.5);
      if (!q.hideB) { gline(rg, B, addP(B, mulP(dB, 190)), COLB, 8); gline(rg, addP(B, mulP(dB, 190)), addP(B, mulP(dB, FAR)), COLB, 5, "5 16").setAttribute("opacity", 0.5); }
      else gline(rg, B, addP(B, mulP(dB, FAR)), COLB, 5, "5 16").setAttribute("opacity", 0.5);
    } else {
      if (C0) {
        if (near) el("path", { d: pathOf([A, B, C0]), fill: C.goodPale, "fill-opacity": 0.85, stroke: "none" }, rg);
        gline(rg, C0, addP(A, mulP(dA, FAR)), COLA, 5, "5 16").setAttribute("opacity", 0.4); gline(rg, C0, addP(B, mulP(dB, FAR)), COLB, 5, "5 16").setAttribute("opacity", 0.4);
        gline(rg, A, C0, COLA, 8); gline(rg, B, C0, COLB, 8);
      } else { gline(rg, A, addP(A, mulP(dA, FAR)), COLA, 8); gline(rg, B, addP(B, mulP(dB, FAR)), COLB, 8); }
      if (sum === 180) [250, 300].forEach(function (t) { chevron(rg, addP(A, mulP(dA, t)), dA, C.warmDark); chevron(rg, addP(B, mulP(dB, t)), dB, C.warmDark); });
    }
    /* the base, its vertices and labels */
    gline(g, A, B, C.ink, 9);
    var lc = [A[0] + Lk / 2, by + 52]; if (!pv || true) txt(g, cmS(q.L), lc[0], lc[1], { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft });
    if (C0 && near && !pv) { pointDot(g, C0, "C", { r: 13, fill: C.brand, dx: 18, dy: -16 }); }
    pointDot(g, A, "A", { dx: -34, dy: 48, fill: COLA, ink: COLA }); pointDot(g, B, "B", { dx: 12, dy: 48, fill: COLB, ink: COLB });
    /* the angle values */
    var lp = function (V, ang, sgn) {   /* where an angle's value sits: in the wedge's bisector when it is wide, beside the base under the ray when narrow */
      if (ang >= 70) return polar(V, 100, sgn > 0 ? -ang / 2 : -180 + ang / 2);
      var h = 104 * Math.tan(ang * D2R), y = h > 61 ? by - 30 : by - h - 36; return [V[0] + sgn * 104, y];
    };
    var pa = lp(A, a, 1), pb = lp(B, b, -1);
    halo(txt(g, a + "°", pa[0], pa[1] + 11, { size: "label", anchor: "middle", fill: COLA }));
    if (!q.hideB) halo(txt(g, b + "°", pb[0], pb[1] + 11, { size: "label", anchor: "middle", fill: COLB }));
    /* the drag handles go LAST, so nothing drawn later can sit on top of them; a locked ray has no handle at all */
    if (!pick && !S.closed) {
      var mk = function (name, p, col, icon) {
        var h = grp(g, { "data-drag": name });
        el("circle", { cx: p[0], cy: p[1], r: 46, fill: "transparent" }, h);
        el("circle", { cx: p[0], cy: p[1], r: 40, fill: "none", stroke: col, "stroke-width": 3, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, h);
        el("circle", { cx: p[0], cy: p[1], r: 26, fill: col, stroke: "#fff", "stroke-width": 5 }, h);
        icon(h, p[0], p[1]);
      };
      var turn = function (gg, x, y) { turnIcon(gg, x, y, "#fff", true, 0.95); };
      var slide = function (gg, x, y) { el("path", { d: "M" + (x - 17) + " " + y + " l9 -9 v18 z M" + (x + 17) + " " + y + " l-9 -9 v18 z", fill: "#fff" }, gg); };
      if (!r.lockA) mk("rayA", TG.hA, COLA, turn);
      if (!r.lockB) mk("rayB", TG.hB, COLB, turn);
      if (r.L0) mk("base", B, C.ink, slide);
    }
  },
  geo: function () { return { A: TG.A, B: TG.B, hA: TG.hA, hB: TG.hB, k: TG.k, a: S.w.A, b: S.w.B, L: S.w.L }; },
  pillKeys: { sayPick: 0, sayFind: 0, saySet: 0, sayLen: 0, rFind: { a: 40, b: 140 }, rSet: 0, rLen: 0, rPick: 0, mLow: { s: 130 }, mHigh: { s: 190 }, mSet: { a: 90, b: 85 }, missPick: 0, ansFind: { b: 150 }, ansSet: { a: 90, b: 85 }, ansPick: 0, hAll1: 0, hAll2: 0, hAll3: 0, hAdd1: 0, hAdd2: 0, hLen1: 0, hLen2: 0, hLen3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "two_angle_ray_explorer" });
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
