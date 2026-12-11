// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch9_viral_newtools/class7_ch9_angle_side_angle.html ("Angle Side Angle", M3.S17.T17.C100.2D1; the HTML's own id was class7_ch9_angle_side_angle).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S17.T17.C100.2D1';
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
  .np-bob{transform-box:fill-box;transform-origin:center bottom;animation:npBob 1.8s ease-in-out infinite}
  @keyframes npBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
  .np-halo{animation:npHalo 1.2s ease-in-out 3 both}
  @keyframes npHalo{0%,100%{opacity:.25}50%{opacity:.95}}
  @media (prefers-reduced-motion:reduce){.np-shake,.np-pop,.np-lay,.np-drop,.np-fold,.np-fade,.np-fadeout,.np-slide,.np-crease,.np-glow,.np-cardin{animation:none}.np-ring,.np-spark,.np-confetti,.np-draw{display:none}.np-halo{animation:none;opacity:.7}.np-bob{animation:none}}
`;

type Lang = 'en' | 'hi' | 'gu';
const normLang = (l: any): Lang => (l === 'hi' || l === 'gu' ? l : 'en');

// the HTML's markup minus #lang; no children are ever rendered into #scene / #ui by React (the engine draws them),
// and the memo keeps React from ever reconciling them
const Stage = React.memo(function Stage() {
  return (
    <div id="vroot">
      <div id="wrap">
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Angle Side Angle board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Angle Side Angle"></svg>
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
/* Angle Side Angle · M3.S17.T17.C100.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 9 Geometric Twins.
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
var TOOL_ID = "M3.S17.T17.C100.2D1", DONE_ID = TOOL_ID + ".DONE";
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
  txt(parent, m[1], cx, cy - size * 0.27, { anchor: "middle", fill: fill }).setAttribute("font-size", size);   /* air above the bar: at -0.12 / 0.88 the two glyph boxes overlapped (qa OVERLAP "4" x "10") */
  el("line", { x1: cx - tw / 2, x2: cx + tw / 2, y1: cy, y2: cy, stroke: fill, "stroke-width": Math.max(3, size * 0.07), "stroke-linecap": "round" }, parent);
  txt(parent, m[2], cx, cy + size * 1.0, { anchor: "middle", fill: fill }).setAttribute("font-size", size);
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
function choose(v) { if (S.closed || !isPick(stepId())) return; S.chosen = v; sfx.tick(); R.lastAct = now(); if (ENG.onChoose) ENG.onChoose(v); invalidate(); }   /* ENG.onChoose: an opt-in hook (a pick that submits itself) */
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
var SAVE_KEY = "c7ch9:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Angle Side Angle
// KEY: angle_side_angle
// PICS: hero_asa

/* NCERT Ganita Prakash Class 7 ch 9 "Geometric Twins": ASA and AAS (plan slot M3.S17.T17.C100.2D1).
   Learning object: a BASE with an angle at each end. Two rays leave the ends; where they cross is the third corner.
   Three stages of rounds (one sequence, no mode switch): 1 Angles only (equal angles do not make twins), 2 ASA (the side between), 3 AAS (a side that is not between,
   so the third angle comes from 180). The child turns the rays with a protractor dot, lengthens the base, flips and lays a grey triangle on his own. */
Object.assign(STR, {
  title: ["Angle Side Angle", "कोण भुजा कोण", "ખૂણો બાજુ ખૂણો"],
  blurb: ["Two angles and a side. Build it. Is it a twin?", "दो कोण और एक भुजा। बनाओ। क्या यह जुड़वाँ है?", "બે ખૂણા અને એક બાજુ. બનાવો. શું તે જોડિયું છે?"],
  finishTitle: ["Triangles built from angles", "कोणों से बने त्रिभुज", "ખૂણાઓથી બનેલા ત્રિકોણ"],
  stg: ["Stage {n} · {s}", "चरण {n} · {s}", "તબક્કો {n} · {s}"],
  nm1: ["Angles only", "सिर्फ़ कोण", "ફક્ત ખૂણા"], nm2: ["ASA", "ASA", "ASA"], nm3: ["AAS", "AAS", "AAS"],
  sInc: ["Green side: included", "हरी भुजा: अंतर्गत", "લીલી બાજુ: અંતર્ગત"],
  sNot: ["Green side: not included", "हरी भुजा: अंतर्गत नहीं", "લીલી બાજુ: અંતર્ગત નથી"],
  kept: ["Kept: {n} of 3", "रखे: 3 में से {n}", "રાખ્યા: 3 માંથી {n}"],
  keep: ["Keep", "रखो", "રાખો"], flip: ["Flip", "पलटो", "પલટો"],
  /* the task card */
  tBuild: ["Set A = {a}° and B = {b}° on the {s} cm base.", "{s} सेमी आधार पर A = {a}° और B = {b}° रखो।", "{s} સેમી પાયા પર A = {a}° અને B = {b}° મૂકો."],
  tResize: ["Make a bigger triangle with the same angles.", "वही कोण रखकर बड़ा त्रिभुज बनाओ।", "એ જ ખૂણા રાખીને મોટો ત્રિકોણ બનાવો."],
  tFamily: ["Keep 3 triangles with these angles. Use 3 bases.", "इन कोणों के 3 त्रिभुज रखो। 3 आधार लो।", "આ ખૂણાના 3 ત્રિકોણ રાખો. 3 પાયા લો."],
  tLay: ["Lay the grey triangle on yours. Flip it if needed.", "धूसर त्रिभुज को अपने पर रखो। ज़रूरत हो तो पलटो।", "રાખોડી ત્રિકોણ તમારા પર મૂકો. જરૂર પડે તો પલટો."],
  tThird: ["Top angle C = {c}°, {k} = {v}°. Find angle {u}.", "ऊपर का कोण C = {c}°, {k} = {v}°। कोण {u} निकालो।", "ઉપરનો ખૂણો C = {c}°, {k} = {v}°. ખૂણો {u} શોધો."],
  tLimit: ["Set A and B to {a}° each. Watch the rays.", "A और B को {a}° करो। किरणें देखो।", "A અને B ને {a}° કરો. કિરણો જુઓ."],
  pTwin: ["Are the two triangles twins?", "क्या ये दोनों त्रिभुज जुड़वाँ हैं?", "શું આ બંને ત્રિકોણ જોડિયાં છે?"],
  pMany: ["How many triangles have these two angles?", "इन दो कोणों वाले कितने त्रिभुज हैं?", "આ બે ખૂણાવાળા કેટલા ત્રિકોણ છે?"],
  pOne: ["One base, two angles. How many triangles fit?", "एक आधार, दो कोण। कितने त्रिभुज बनते हैं?", "એક પાયો, બે ખૂણા. કેટલા ત્રિકોણ બને?"],
  pIncl: ["Which side lies between the {a}° and {b}° angles?", "कौन-सी भुजा {a}° और {b}° कोणों के बीच है?", "કઈ બાજુ {a}° અને {b}° ખૂણા વચ્ચે છે?"],
  pRule: ["Which rule shows the two triangles are twins?", "कौन-सा नियम बताता है कि त्रिभुज जुड़वाँ हैं?", "કયો નિયમ બતાવે કે ત્રિકોણ જોડિયાં છે?"],
  pWhy: ["Why do the two rays never meet?", "दोनों किरणें कभी क्यों नहीं मिलतीं?", "બંને કિરણો કેમ ક્યારેય મળતાં નથી?"],
  /* answer options */
  oYes: ["Yes, twins", "हाँ, जुड़वाँ", "હા, જોડિયાં"], oNoTw: ["No, not twins", "नहीं, जुड़वाँ नहीं", "ના, જોડિયાં નથી"], oCant: ["Cannot tell", "कह नहीं सकते", "કહી ન શકાય"],
  oOne: ["Only one", "सिर्फ़ एक", "ફક્ત એક"], oTwo: ["Two", "दो", "બે"], oManyN: ["Many", "कई", "ઘણા"], oMany: ["Many sizes", "कई माप", "ઘણાં માપ"], oThree: ["Exactly three", "ठीक तीन", "બરાબર ત્રણ"],
  oAB: ["AB", "AB", "AB"], oAC: ["AC", "AC", "AC"], oBC: ["BC", "BC", "BC"], oASA: ["ASA", "ASA", "ASA"], oAAS: ["AAS", "AAS", "AAS"], oSAS: ["SAS", "SAS", "SAS"],
  oUse: ["Angles use up 180°", "कोण पूरे 180° ले लेते हैं", "ખૂણા આખા 180° લઈ લે છે"], oShortB: ["Base is too short", "आधार बहुत छोटा है", "પાયો બહુ ટૂંકો છે"], oShortR: ["Rays are too short", "किरणें बहुत छोटी हैं", "કિરણો બહુ ટૂંકાં છે"],
  /* the pill: what to do */
  sayBuild: ["Drag the two dots to set the angles.", "दोनों बिंदुओं को खींचकर कोण बनाओ।", "બંને ટપકાંને ખેંચીને ખૂણા બનાવો."],
  sayResize: ["Drag the B dot to lengthen the base.", "B बिंदु खींचकर आधार लंबा करो।", "B ટપકું ખેંચીને પાયો લાંબો કરો."],
  sayFamily: ["Drag B, then press Keep. Do it 3 times.", "B खींचो, फिर रखो दबाओ। 3 बार करो।", "B ખેંચો, પછી રાખો દબાવો. 3 વાર કરો."],
  sayLay: ["Drag the grey triangle onto yours.", "धूसर त्रिभुज को अपने पर खींचो।", "રાખોડી ત્રિકોણને તમારા પર ખેંચો."],
  sayThird: ["Three angles make 180°. Drag the dot.", "तीन कोण मिलकर 180°। बिंदु खींचो।", "ત્રણ ખૂણા મળીને 180°. ટપકું ખેંચો."],
  sayLimit: ["Drag both dots to {a}°. Watch the rays.", "दोनों बिंदुओं को {a}° तक खींचो।", "બંને ટપકાંને {a}° સુધી ખેંચો."],
  sayPick: ["Look at the figure. Pick an answer.", "आकृति देखो। उत्तर चुनो।", "આકૃતિ જુઓ. જવાબ પસંદ કરો."],
  /* the pill: what happened */
  mNoCross: ["Too wide. The rays never meet.", "बहुत चौड़े। किरणें कभी नहीं मिलतीं।", "બહુ પહોળા. કિરણો ક્યારેય મળતાં નથી."],
  mFar: ["They meet, but far off the sheet.", "वे मिलती हैं, पर पन्ने से बहुत दूर।", "તે મળે છે, પણ કાગળથી બહુ દૂર."],
  mLaid: ["Laid on top. Press Check.", "ऊपर रख दिया। जाँचें दबाओ।", "ઉપર મૂક્યું. તપાસો દબાવો."],
  mDup: ["That base is already kept.", "यह आधार पहले से रखा है।", "આ પાયો પહેલેથી રાખ્યો છે."],
  mKept: ["Kept: base {s} cm.", "रखा: आधार {s} सेमी।", "રાખ્યું: પાયો {s} સેમી."],
  mBuildOk: ["The rays cross once. One triangle.", "किरणें एक बार मिलीं। एक त्रिभुज।", "કિરણો એક વાર મળ્યાં. એક ત્રિકોણ."],
  mBuildMiss: ["Not yet. Match both angles on the card.", "अभी नहीं। दोनों कोण कार्ड से मिलाओ।", "હજી નહીં. બંને ખૂણા કાર્ડ મુજબ કરો."],
  mBuildAns: ["Here: A = {a}°, B = {b}°.", "यह रहा: A = {a}°, B = {b}°।", "આ રહ્યું: A = {a}°, B = {b}°."],
  mResizeOk: ["Bigger, but the same angles.", "बड़ा, पर कोण वही।", "મોટો, પણ ખૂણા એ જ."],
  mResizeMiss: ["Make the base longer than before.", "आधार पहले से लंबा करो।", "પાયો પહેલાં કરતાં લાંબો કરો."],
  mResizeAns: ["A longer base gives a bigger one.", "लंबा आधार, बड़ा त्रिभुज।", "લાંબો પાયો, મોટો ત્રિકોણ."],
  mFamOk: ["Three sizes, one pair of angles.", "तीन माप, कोणों की एक जोड़ी।", "ત્રણ માપ, ખૂણાની એક જોડી."],
  mFamMiss: ["Keep three triangles first.", "पहले तीन त्रिभुज रखो।", "પહેલાં ત્રણ ત્રિકોણ રાખો."],
  mLayOk: ["They fit exactly. They are twins!", "ठीक बैठते हैं। ये जुड़वाँ हैं!", "બરાબર બેસે છે. આ જોડિયાં છે!"],
  mLayMiss: ["They do not fit. Try a flip.", "ठीक नहीं बैठते। पलटकर देखो।", "બરાબર બેસતા નથી. પલટીને જુઓ."],
  mLayAns: ["Flipped and laid. Now they fit.", "पलटकर रखा। अब ठीक बैठते हैं।", "પલટીને મૂક્યું. હવે બેસે છે."],
  mThirdOk: ["Yes! 180 − {c} − {k} = {v}°.", "हाँ! 180 − {c} − {k} = {v}°।", "હા! 180 − {c} − {k} = {v}°."],
  mThirdMiss: ["Check the sum. Three angles, 180°.", "योग देखो। तीन कोण, कुल 180°।", "સરવાળો જુઓ. ત્રણ ખૂણા, કુલ 180°."],
  mThirdAns: ["Answer {v}°: 180 − {c} − {k}.", "उत्तर {v}°: 180 − {c} − {k}।", "જવાબ {v}°: 180 − {c} − {k}."],
  mLimOk: ["No crossing. {a} + {b} is more than 180.", "मिलन नहीं। {a} + {b}, 180 से ज़्यादा।", "મળતાં નથી. {a} + {b}, 180 થી વધુ."],
  mLimMiss: ["Set both end angles to {a}°.", "दोनों अंत कोण {a}° करो।", "બંને છેડાના ખૂણા {a}° કરો."],
  mLimAns: ["Both {a}°. The rays never meet.", "दोनों {a}°। किरणें कभी नहीं मिलतीं।", "બંને {a}°. કિરણો ક્યારેય મળતાં નથી."],
  rP1: ["Right. Same angles, but not the same size.", "सही। कोण वही, पर माप अलग।", "સાચું. ખૂણા એ જ, પણ માપ અલગ."],
  rP2: ["Right. Every base gives a new triangle.", "सही। हर आधार से नया त्रिभुज बनता है।", "સાચું. દરેક પાયાથી નવો ત્રિકોણ બને."],
  rP3: ["Right. Two rays cross in one place only.", "सही। दो किरणें सिर्फ़ एक जगह मिलती हैं।", "સાચું. બે કિરણો ફક્ત એક જગ્યાએ મળે."],
  rP4: ["Right. AB lies between the two angles.", "सही। AB दोनों कोणों के बीच है।", "સાચું. AB બંને ખૂણા વચ્ચે છે."],
  rP5: ["Right. Two angles and a side: AAS.", "सही। दो कोण और एक भुजा: AAS।", "સાચું. બે ખૂણા અને એક બાજુ: AAS."],
  rP6: ["Right. Nothing is left for the top angle.", "सही। ऊपर के कोण के लिए कुछ नहीं बचा।", "સાચું. ઉપરના ખૂણા માટે કંઈ ન બચ્યું."],
  missPick: ["Look at the figure again.", "आकृति को फिर देखो।", "આકૃતિને ફરી જુઓ."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting, strategic, specific */
  hB1: ["Read the card. Two angles sit on the base.", "कार्ड पढ़ो। आधार पर दो कोण हैं।", "કાર્ડ વાંચો. પાયા પર બે ખૂણા છે."],
  hB2: ["A is the left end. B is the right end.", "A बायाँ सिरा है। B दायाँ सिरा।", "A ડાબો છેડો છે. B જમણો છેડો."],
  hB3: ["Set A to {a}°. Then set B to {b}°.", "A को {a}° करो। फिर B को {b}°।", "A ને {a}° કરો. પછી B ને {b}°."],
  hR1: ["Which number changes the size?", "कौन-सी संख्या माप बदलती है?", "કઈ સંખ્યા માપ બદલે છે?"],
  hR2: ["Drag the B dot to the right.", "B बिंदु को दाएँ खींचो।", "B ટપકાંને જમણે ખેંચો."],
  hR3: ["Make the base {x} cm or more.", "आधार {x} सेमी या अधिक करो।", "પાયો {x} સેમી કે વધુ કરો."],
  hF1: ["Each triangle needs its own base.", "हर त्रिभुज का अपना आधार चाहिए।", "દરેક ત્રિકોણને પોતાનો પાયો જોઈએ."],
  hF2: ["Drag B to a base, then press Keep.", "B को आधार तक खींचो, फिर रखो दबाओ।", "B ને પાયા સુધી ખેંચો, પછી રાખો દબાવો."],
  hF3: ["Try bases {x}, {y} and {z} cm.", "आधार {x}, {y} और {z} सेमी लो।", "પાયા {x}, {y} અને {z} સેમી લો."],
  hL1: ["Drag the grey triangle onto yours.", "धूसर त्रिभुज को अपने पर खींचो।", "રાખોડી ત્રિકોણને તમારા પર ખેંચો."],
  hL2: ["Do the corners meet? Try a flip.", "क्या कोने मिलते हैं? पलटकर देखो।", "શું ખૂણા મળે છે? પલટીને જુઓ."],
  hLv: ["Its top points down. Flip it up.", "इसका ऊपर नीचे है। ऊपर पलटो।", "તેનો ઉપલો ભાગ નીચે છે. ઉપર પલટો."],
  hLh: ["Left and right are swapped. Flip.", "बायाँ-दायाँ बदला है। पलटो।", "ડાબું-જમણું બદલાયું છે. પલટો."],
  hLb: ["Use both flips to turn it round.", "दोनों पलटों से इसे घुमाओ।", "બંને પલટાથી તેને ફેરવો."],
  hT1: ["The three angles of a triangle make 180°.", "त्रिभुज के तीन कोण मिलकर 180° होते हैं।", "ત્રિકોણના ત્રણ ખૂણા મળીને 180° થાય."],
  hT2: ["Add the two angles you know.", "जो दो कोण पता हैं, उन्हें जोड़ो।", "જે બે ખૂણા ખબર છે તે ઉમેરો."],
  hT3: ["{x} + {y} = {z}. Now 180 − {z}.", "{x} + {y} = {z}। अब 180 − {z}।", "{x} + {y} = {z}. હવે 180 − {z}."],
  hM1: ["Look at the sum bar.", "योग की पट्टी देखो।", "સરવાળાની પટ્ટી જુઓ."],
  hM2: ["Drag both end dots. Watch the sum bar.", "दोनों सिरों के बिंदु खींचो। योग की पट्टी देखो।", "બંને છેડાના ટપકાં ખેંચો. સરવાળાની પટ્ટી જુઓ."],
  hM3: ["Set A and B to {a}° each.", "A और B को {a}° करो।", "A અને B ને {a}° કરો."],
  hP1: ["Look at the figure again.", "आकृति को फिर देखो।", "આકૃતિને ફરી જુઓ."],
  hPa2: ["Do both triangles have the same size?", "क्या दोनों त्रिभुज एक ही माप के हैं?", "શું બંને ત્રિકોણ સરખા માપના છે?"],
  hPa3: ["Equal angles can hide different sizes.", "बराबर कोणों में भी माप अलग हो सकते हैं।", "સરખા ખૂણામાં પણ માપ અલગ હોઈ શકે."],
  hPb2: ["Look at the sizes you kept.", "जो माप रखे, उन्हें देखो।", "તમે રાખેલા માપ જુઓ."],
  hPb3: ["Every base gives its own triangle.", "हर आधार से अपना त्रिभुज बनता है।", "દરેક પાયાથી પોતાનો ત્રિકોણ બને."],
  hPc2: ["Look at where the two rays cross.", "देखो दोनों किरणें कहाँ मिलती हैं।", "બંને કિરણો ક્યાં મળે છે તે જુઓ."],
  hPc3: ["Two rays cross in one place only.", "दो किरणें सिर्फ़ एक जगह मिलती हैं।", "બે કિરણો ફક્ત એક જગ્યાએ મળે."],
  hPd2: ["Which side touches both marked angles?", "कौन-सी भुजा दोनों चिह्नित कोणों को छूती है?", "કઈ બાજુ બંને ચિહ્નિત ખૂણાને અડે છે?"],
  hPd3: ["It runs from A to B.", "यह A से B तक जाती है।", "તે A થી B સુધી જાય છે."],
  hPe2: ["Is the given side between the angles?", "क्या दी भुजा कोणों के बीच है?", "શું આપેલી બાજુ ખૂણા વચ્ચે છે?"],
  hPe3: ["Not between. Angle, angle, then side.", "बीच में नहीं। कोण, कोण, फिर भुजा।", "વચ્ચે નથી. ખૂણો, ખૂણો, પછી બાજુ."],
  hPf2: ["Add the two end angles.", "दोनों अंत कोण जोड़ो।", "બંને છેડાના ખૂણા ઉમેરો."],
  hPf3: ["They pass 180°. Nothing is left.", "वे 180° से ऊपर हैं। कुछ नहीं बचता।", "તે 180° થી વધુ છે. કંઈ બચતું નથી."],
  /* the working card */
  wS1a: ["The same two angles do not fix the size.", "वही दो कोण माप तय नहीं करते।", "એ જ બે ખૂણા માપ નક્કી કરતા નથી."],
  wS1b: ["Triangles can be bigger or smaller.", "त्रिभुज बड़े या छोटे हो सकते हैं।", "ત્રિકોણ મોટા કે નાના હોઈ શકે."],
  wS2a: ["Two angles and the side between them.", "दो कोण और उनके बीच की भुजा।", "બે ખૂણા અને તેમની વચ્ચેની બાજુ."],
  wS2b: ["These fix exactly one triangle: ASA.", "ये ठीक एक त्रिभुज तय करते हैं: ASA।", "આ બરાબર એક ત્રિકોણ નક્કી કરે છે: ASA."],
  wS3a: ["Third angle = 180° − the other two.", "तीसरा कोण = 180° − बाकी दो।", "ત્રીજો ખૂણો = 180° − બાકીના બે."],
  wCalc: ["180 − {c} − {k} = {v}", "180 − {c} − {k} = {v}", "180 − {c} − {k} = {v}"],
  wS3b: ["Two angles and a side: AAS twins.", "दो कोण और एक भुजा: AAS जुड़वाँ।", "બે ખૂણા અને એક બાજુ: AAS જોડિયાં."],
  wLim: ["Two end angles must add to under 180°.", "दोनों अंत कोणों का योग 180° से कम हो।", "બંને છેડાના ખૂણાનો સરવાળો 180° થી ઓછો હોય."]
});

/* r.st stage; r.A r.B the angles of the finished triangle; r.base its base (cm); r.a0 r.b0 where the dots start; r.her = [base, angle at its left end, angle at its right end] of the grey triangle;
   r.sf = how the grey one starts flipped [across, over]; r.nd = the flips it needs; r.unk = the end angle the child must work out; r.C = the top angle; r.bar = show the 180 bar */
var RR = [
  { st: 1, steps: ["build", "resize", "pick"], A: 40, B: 60, base: 3, a0: 60, b0: 40, bmin: 3, bmax: 5, pick: ["pTwin", "oNoTw", ["oYes", "oNoTw", "oCant"], "rP1", "hPa2", "hPa3"] },
  { st: 1, steps: ["build", "family", "pick"], A: 35, B: 55, base: 4, a0: 55, b0: 35, bmin: 3, bmax: 7, pick: ["pMany", "oMany", ["oOne", "oMany", "oThree"], "rP2", "hPb2", "hPb3"] },
  { st: 2, steps: ["build", "lay", "pick"], A: 50, B: 30, base: 5, a0: 30, b0: 50, her: [5, 50, 30], sf: [0, 1], nd: [0, 0], hi: 1, pick: ["pOne", "oOne", ["oOne", "oTwo", "oManyN"], "rP3", "hPc2", "hPc3"] },
  /* educator feedback 2026-11-24 (M3.S17.T17.C100): the last three rounds (the included-side question and the two AAS rounds) were removed - three rounds are left */
];

/* ---- geometry (cm, y UP; A at the origin, B at (base, 0)): the apex comes from the law of sines, never from the picture ---- */
function asTri(b, al, be) {
  var s = al + be; if (s >= 179.99) return null;
  var ac = b * Math.sin(be * D2R) / Math.sin(s * D2R);
  return { b: b, al: al, be: be, ga: 180 - s, A: [0, 0], B: [b, 0], C: [ac * Math.cos(al * D2R), ac * Math.sin(al * D2R)], ac: ac, bc: b * Math.sin(al * D2R) / Math.sin(s * D2R) };
}
function asBox(t) { var xs = [t.A[0], t.B[0], t.C[0]]; return { x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), y1: t.C[1] }; }
function asBig(r) { return asTri(r.bmax || r.base, r.A, r.B); }
function asHers(r) { return asTri(r.her[0], r.her[1], r.her[2]); }
function asE0(r) { var m = asBox(asTri(r.base, r.A, r.B)), h = asBox(asHers(r)); return [(m.x1 - m.x0 + h.x1 - h.x0) / 2 + (r.gap || 1.3), 0]; }   /* where the grey triangle starts, in cm from the middle of the child's */
function asPts(r, w) {   /* both triangles as 3 corners each, in cm, the child's centred on its own box and the grey one placed (w.ex, w.ey) from it, flips applied */
  var t = asTri(r.base, r.A, r.B), bm = asBox(t), cm = [(bm.x0 + bm.x1) / 2, bm.y1 / 2], u = asHers(r), bh = asBox(u), ch = [(bh.x0 + bh.x1) / 2, bh.y1 / 2];
  return {
    cm: cm, m: [t.A, t.B, t.C].map(function (p) { return [p[0] - cm[0], p[1] - cm[1]]; }),
    h: [u.A, u.B, u.C].map(function (p) { var x = p[0] - ch[0], y = p[1] - ch[1]; return [(w.fx ? -x : x) + w.ex, (w.fy ? -y : y) + w.ey]; })
  };
}
function asMatch(m, h, tol) {   /* which grey sides land on a side of the child's triangle; all = every corner on a different corner */
  var vi = h.map(function (p) { for (var i = 0; i < 3; i++) if (dist(p, m[i]) < tol) return i; return -1; });
  var side = [[0, 1], [1, 2], [2, 0]].map(function (s) { return vi[s[0]] >= 0 && vi[s[1]] >= 0 && vi[s[0]] !== vi[s[1]]; });
  return { side: side, all: side[0] && side[1] && side[2] && vi[0] !== vi[2] };
}
function asLayOk(r, w) { var p = asPts(r, w); return w.laid && asMatch(p.m, p.h, 0.12).all; }
function asKnownEnd(r) { return r.unk === "A" ? "B" : "A"; }
function asUnkVal(r, w) { return r.unk === "A" ? w.a : w.bb; }

/* ---- layout: ONE scale per round (from the tallest and widest figure the round draws), so the picture never jumps from step to step ---- */
var AG = { k: 60, ox: 0, oy: 0, sx: 44, sy: 68, sw: 900, sh: 400, mx: 0, my: 0, px: 0, kn: { A: [0, 0], B: [0, 0] }, herC: [0, 0], herR: 60 };
function asShRef(r) {   /* the shortest board any step of this round gets (the task card is 1, 2 or 3 lines), so the figure fits in all of them */
  var m = 1e9; r.steps.forEach(function (sid) { var n = layoutData(ENG.task(r, sid, S.w), 1182, ["prompt", "label", "micro"]).lines.length; m = Math.min(m, 816 - (108 + cardH(n) + 12) - 28 - 68 - 28); });
  return m;
}
function asLayout(bw, bh, r, id) {
  var pick = isPick(id), sx = 44, sy = 68, sh = bh - sy - 28, rail = !pick && (id === "family" || id === "lay"), px = bw - 40 - 170, sw = (rail ? px - 30 : bw - 40) - sx, top = r.bar ? 72 : 24,
      bot = (pick ? r.steps[1] : id) === "resize" || (pick ? r.steps[1] : id) === "family" ? 92 : 78;
  var big = asBig(r), bb = asBox(big), hers = r.her ? asHers(r) : null, bh2 = hers ? asBox(hers) : null;
  var smode = pick ? r.steps[1] : id, tight = smode === "build" || smode === "third" || smode === "limit";   /* one triangle on the sheet: fit THAT figure, so it fills the board (the nested / lay steps keep the round's scale) */
  var wcm = tight ? r.base + 2.4 : hers ? (bb.x1 - bb.x0) + (bh2.x1 - bh2.x0) + (r.gap || 1.3) : (r.bmax || r.base) + 2.4;
  var hneed = smode === "build" ? asBox(asTri(r.base, r.A, r.B)).y1 : tight ? Math.min(bb.y1, 3) : bb.y1;   /* third / limit draw a base and rays that run off the sheet, never the crossing */
  var shRef = Math.min(sh, asShRef(r)), k = Math.min((shRef - top - bot) / Math.max(hneed, 1), tight ? (sw - 252) / r.base : (966 - 110) / wcm, tight ? 200 : 110);
  var lay = r.her && id === "lay", oy = sy + top + ((sh - top - bot) + (tight ? hneed : bb.y1) * k) / 2, ox, mx, my, m0 = asBox(asTri(r.base, r.A, r.B));
  if (lay) { var span = ((m0.x1 - m0.x0) + (bh2.x1 - bh2.x0) + (r.gap || 1.3)) * k; mx = sx + (sw - span) / 2 + (m0.x1 - m0.x0) * k / 2; ox = mx - (m0.x0 + m0.x1) / 2 * k; }
  else { ox = sx + sw / 2 - (tight ? r.base : (r.bmax || r.base)) * k / 2; mx = ox + (m0.x0 + m0.x1) / 2 * k; }
  my = oy - m0.y1 * k / 2;
  AG.k = k; AG.ox = ox; AG.oy = oy; AG.sx = sx; AG.sy = sy; AG.sw = sw; AG.sh = sh; AG.mx = mx; AG.my = my; AG.px = px; AG.top = top;
  return AG;
}
function asP(p) { return [AG.ox + p[0] * AG.k, AG.oy - p[1] * AG.k]; }
function asRP(r) { return clampN(0.38 * r.base * AG.k, 66, 118); }

/* ---- drawing parts ---- */
function asProt(g, c, rp) {   /* a round grey protractor: half a disc over the base, a tick every 10 degrees */
  var pg = grp(g, { "pointer-events": "none" }), i;
  el("path", { d: "M" + (c[0] - rp) + " " + c[1] + " A" + rp + " " + rp + " 0 0 1 " + (c[0] + rp) + " " + c[1] + " Z", fill: "#9AA7B8", "fill-opacity": 0.2, stroke: "#8794A6", "stroke-width": 3 }, pg);
  for (i = 0; i <= 18; i++) { var big = i % 3 === 0, p0 = polar(c, rp - (big ? 22 : 12), -i * 10), p1 = polar(c, rp, -i * 10); el("line", { x1: p0[0], y1: p0[1], x2: p1[0], y2: p1[1], stroke: "#6B778A", "stroke-width": big ? 3 : 2 }, pg); }
}
function asWedge(g, V, ra, a0, a1, col) {   /* the angle itself, filled; a0 = the base direction, a1 = the ray */
  var p0 = polar(V, ra, a0), p1 = polar(V, ra, a1);
  el("path", { d: "M" + V[0].toFixed(1) + " " + V[1].toFixed(1) + " L" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + ra + " " + ra + " 0 0 " + (a1 >= a0 ? 1 : 0) + " " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " Z", fill: col, "fill-opacity": 0.3, stroke: col, "stroke-width": 3, "pointer-events": "none" }, g);
}
function asPoly(g, pts, fill, op, stroke, sw, dash) {
  return el("path", { d: pathOf(pts), fill: fill, "fill-opacity": op, stroke: stroke || "none", "stroke-width": sw || 0, "stroke-linejoin": "round", "stroke-dasharray": dash || null, "pointer-events": "none" }, g);
}
function asKnob(g, name, p, deg, col, drag) {   /* the angle dot: the number rides on the ray; drawn LAST when it can be dragged */
  var kg = grp(g, drag ? { "data-drag": name } : { "pointer-events": "none" });
  el("rect", { x: p[0] - 54, y: p[1] - 27, width: 108, height: 54, rx: 27, fill: drag ? col : "#fff", stroke: drag ? "#fff" : col, "stroke-width": drag ? 4 : 5 }, kg);
  txt(kg, deg + "°", p[0], p[1] + 11, { size: "micro", anchor: "middle", fill: drag ? "#fff" : col });
  if (drag) el("circle", { cx: p[0], cy: p[1], r: 48, fill: "transparent" }, kg);
  return kg;
}
function asTop(g, L, r, mode, w) {   /* the row above the sheet: the stage, and a note on the given side */
  var s = tr("stg", { n: r.st, s: tr("nm" + r.st) }), cw = measure(s, T.micro) + 34;
  chip(g, L.sx + 4 + cw / 2, 40, s, { size: "micro", fill: C.accentPale, stroke: C.accent, ink: C.accentDark });
  var note = r.hi && mode !== "limit" && r.st === 2 ? tr("sInc") : r.hi && mode !== "limit" && r.st === 3 ? tr("sNot") : mode === "family" ? tr("kept", { n: w.kept.length }) : "";
  if (note) { var nw = measure(note, T.micro) + 34; chip(g, L.sx + L.sw - 4 - nw / 2, 40, note, { size: "micro", fill: "#fff", stroke: C.good, ink: C.goodDark }); }
}
function asBar(g, L, segs, total, hide) {   /* 180 degrees as a bar: the angles fill it, a red line marks 180 */
  var x0 = L.sx + 24, y0 = L.sy + 8, h = 42, Wb = L.sw - 48 - 180, u = Wb / 200, x = x0, ok = total === 180, col = ok ? C.good : total > 180 ? C.coralDark : C.inkSoft;
  el("rect", { x: x0, y: y0, width: Wb, height: h, rx: 10, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  segs.forEach(function (s) {
    var x1 = Math.min(x + s.v * u, x0 + Wb), wd = x1 - x;
    if (wd > 0) { el("rect", { x: x, y: y0 + 3, width: wd, height: h - 6, rx: 6, fill: s.col, "fill-opacity": s.unk ? 0.75 : 1, stroke: "#fff", "stroke-width": 3, "stroke-dasharray": s.unk ? "8 6" : null }, g); if (wd >= 76) txt(g, (wd >= 150 ? s.l + " " : "") + s.t, x + wd / 2, y0 + h / 2 + 11, { size: "micro", anchor: "middle", fill: "#fff" }); }
    x += s.v * u;
  });
  el("line", { x1: x0 + 180 * u, y1: y0 - 7, x2: x0 + 180 * u, y2: y0 + h + 7, stroke: C.coralDark, "stroke-width": 6, "stroke-linecap": "round" }, g);
  if (hide) { var gx = x0 + 180 * u; if (gx - x - 8 > 40) el("rect", { x: x + 4, y: y0 + 3, width: gx - x - 8, height: h - 6, rx: 6, fill: "none", stroke: C.inkSoft, "stroke-width": 3, "stroke-dasharray": "8 6" }, g); return; }
  chip(g, L.sx + L.sw - 24 - 80, y0 + h / 2, "= " + total + "°", { size: "micro", minw: 150, stroke: col, ink: col });
}

/* ---- the figures ---- */
function asRays(fg, A, B, al, be, t, k) {   /* the two rays: solid up to the crossing, grey and dashed beyond it; with no crossing both run on */
  var far = 3000, dA = [Math.cos(al * D2R), -Math.sin(al * D2R)], dB = [-Math.cos(be * D2R), -Math.sin(be * D2R)], Cs = t ? asP(t.C) : null;
  if (t) {
    gline(fg, Cs, addP(Cs, mulP(dA, far)), "#9AA7B8", 5, "10 12"); gline(fg, Cs, addP(Cs, mulP(dB, far)), "#9AA7B8", 5, "10 12");
  } else { gline(fg, A, addP(A, mulP(dA, far)), C.purple, 8); gline(fg, B, addP(B, mulP(dB, far)), C.coral, 8); }
}
function asSolid(fg, A, B, Cs, fill, op) {   /* a finished triangle: tinted, base dark, the two rays in their own colours */
  asPoly(fg, [A, B, Cs], fill, op);
  gline(fg, A, B, C.accentDark, 9); gline(fg, A, Cs, C.purple, 8); gline(fg, B, Cs, C.coral, 8);
}
function asFigure(fg, g, L, r, w, mode, frozen) {   /* build / limit / third: the base, the two protractors, the rays and the crossing */
  var k = L.k, A = [L.ox, L.oy], B = [L.ox + r.base * k, L.oy], hid = mode === "third" ? r.unk : "", al = w.a, be = w.bb, t = mode === "third" ? null : asTri(r.base, al, be), rp = asRP(r), live = !frozen && !S.closed;
  asProt(fg, A, rp); asProt(fg, B, rp);
  if (r.hi && mode !== "limit") gline(fg, A, B, C.good, 22).setAttribute("opacity", 0.3);
  if (mode === "third") {
    var V = r.unk === "A" ? B : A, dir = r.unk === "A" ? 180 + be : -al, col = r.unk === "A" ? C.coral : C.purple;
    asWedge(fg, V, rp * 0.7, r.unk === "A" ? 180 : 0, dir, col); gline(fg, V, polar(V, 3000, dir), col, 8);
    var U = r.unk === "A" ? A : B, ud = r.unk === "A" ? -al : 180 + be, uc = r.unk === "A" ? C.purple : C.coral;   /* the child's own ray: no crossing mark, no top-angle chip */
    asWedge(fg, U, rp * 0.7, r.unk === "A" ? 0 : 180, ud, uc); gline(fg, U, polar(U, 3000, ud), uc, 8); gline(fg, A, B, C.accentDark, 9);
  } else {
    asWedge(fg, A, rp * 0.7, 0, -al, C.purple); asWedge(fg, B, rp * 0.7, 180, 180 + be, C.coral);
    if (t) { var Cs = asP(t.C); asRays(fg, A, B, al, be, t, k); asSolid(fg, A, B, Cs, C.accent, 0.16); if (asSeen(t)) { pointDot(fg, Cs, "", { r: 15, fill: C.good }); chip(fg, clampN(Cs[0] + 118, L.sx + 100, L.sx + L.sw - 100), clampN(Cs[1], L.sy + L.top - 10, L.sy + L.sh - 100), "C  " + fmt(t.ga, 1) + "°", { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark }); } }
    else { asRays(fg, A, B, al, be, null, k); gline(fg, A, B, C.accentDark, 9); }
  }
  asBase(fg, L, r, A, B);
  /* the angle dots LAST so nothing sits on a press */
  var dk = function (len) { return Math.min(rp + 8, t ? 0.5 * len * k : rp + 8); };
  var drg = function (nm) { return live && (mode === "build" || mode === "limit" || (mode === "third" && r.unk === nm)); };
  var pa = polar(A, dk(t ? t.ac : 9), -al); AG.kn.A = pa; asKnob(g, "knA", pa, al, C.purple, drg("A"));
  var pb = polar(B, dk(t ? t.bc : 9), 180 + be); AG.kn.B = pb; asKnob(g, "knB", pb, be, C.coral, drg("B"));
}
function asBase(fg, L, r, A, B) {   /* the base label and the two corner letters, all under the base so no ray ever lands on them */
  var y = L.oy + 46;
  pointDot(fg, A, "A", { r: 11, dx: -46, dy: 48 }); pointDot(fg, B, "B", { r: 11, dx: 22, dy: 48 });
  chip(fg, (A[0] + B[0]) / 2, y, cmS(r.base), { size: "micro" });
}
function asBaseKnob(g, p) {   /* the grab handle at the end of the base: drag it along the base to make the base longer */
  var kg = grp(g, { "data-drag": "knBase" });
  el("circle", { cx: p[0], cy: p[1], r: 27, fill: C.accent, stroke: "#fff", "stroke-width": 4 }, kg);
  gline(kg, [p[0] - 14, p[1]], [p[0] + 14, p[1]], "#fff", 5);
  gline(kg, [p[0] + 14, p[1]], [p[0] + 6, p[1] - 8], "#fff", 5); gline(kg, [p[0] + 14, p[1]], [p[0] + 6, p[1] + 8], "#fff", 5);
  gline(kg, [p[0] - 14, p[1]], [p[0] - 6, p[1] - 8], "#fff", 5); gline(kg, [p[0] - 14, p[1]], [p[0] - 6, p[1] + 8], "#fff", 5);
  el("circle", { cx: p[0], cy: p[1], r: 52, fill: "transparent" }, kg);
}
function asNested(fg, g, L, r, w, mode, frozen) {   /* stage 1: the same two angles on a longer base; the first triangle stays as a ghost */
  var k = L.k, A = [L.ox, L.oy], al = r.A, be = r.B, rp = asRP(r), fam = mode === "family", ghosts = fam ? w.kept : [r.base], cols = ["#B9C4D6", "#9AA7B8", "#7A8699"];
  var show = fam && frozen ? null : w.base, t = show ? asTri(show, al, be) : null;
  ghosts.forEach(function (b, n) {
    var tg = asTri(b, al, be); asPoly(fg, [A, asP(tg.B), asP(tg.C)], cols[n % 3], 0.22, "#5B6475", 5, fam && !frozen ? null : "12 10");
    if (fam && !(t && show === b)) chip(fg, L.ox + b * k, L.oy + 62, String(b), { size: "micro", stroke: "#8794A6" });   /* the number alone: sizes one cm apart sit only ~90 units apart */   /* a size sits under the end of its base */
    else if (!fam) chip(fg, L.ox + b * k / 2, L.oy + 62, cmS(b), { size: "micro", stroke: "#8794A6" });
  });
  if (t) {
    var B = asP(t.B), Cs = asP(t.C); asWedge(fg, A, rp * 0.7, 0, -al, C.purple); asWedge(fg, B, rp * 0.7, 180, 180 + be, C.coral);
    asRays(fg, A, B, al, be, t, k); asSolid(fg, A, B, Cs, C.accent, 0.2); pointDot(fg, Cs, "", { r: 15, fill: C.good });
    if (fam) chip(fg, B[0], L.oy + 62, cmS(show), { size: "micro" });
    else { if (show !== r.base) chip(fg, L.ox + (r.base + show) * k / 2, L.oy + 62, cmS(show), { size: "micro", stroke: C.accent }); pointDot(fg, B, "B", { r: 11, dx: 30, dy: -34 }); }
    var dd = function (len) { return Math.min(rp + 8, 0.5 * len * k); };
    asKnob(g, "knA", polar(A, dd(t.ac), -al), al, C.purple, false); asKnob(g, "knB", polar(B, dd(t.bc), 180 + be), be, C.coral, false);
    if (!frozen && !S.closed) asBaseKnob(g, B);   /* LAST, so nothing sits on the press */
  }
  pointDot(fg, A, "A", { r: 11, dx: -46, dy: 48 });
  if (frozen && fam) w.kept.forEach(function (b) { pointDot(fg, asP(asTri(b, al, be).C), "", { r: 11, fill: C.good }); });
}
function asLay(fg, g, L, r, w, frozen) {   /* the child's triangle and the grey one: lay one on the other, the sides that do not land are marked */
  var k = L.k, p = asPts(r, w), M = p.m.map(function (q) { return [L.mx + q[0] * k, L.my - q[1] * k]; }), H = p.h.map(function (q) { return [L.mx + q[0] * k, L.my - q[1] * k]; });
  var mt = asMatch(p.m, p.h, 0.12), all = w.laid && mt.all, hc = [(H[0][0] + H[1][0] + H[2][0]) / 3, (H[0][1] + H[1][1] + H[2][1]) / 3], t = asTri(r.base, r.A, r.B), rp = asRP(r);
  asPoly(fg, M, all ? C.good : C.accent, all ? 0.32 : 0.26);
  asPoly(fg, H, "#7A8699", 0.3);
  if (r.hi) gline(fg, M[0], M[1], C.good, 22).setAttribute("opacity", 0.3);
  gline(fg, M[0], M[1], C.accentDark, 9); gline(fg, M[0], M[2], C.purple, 8); gline(fg, M[1], M[2], C.coral, 8);
  [[0, 1], [1, 2], [2, 0]].forEach(function (s, i) {
    var good = w.laid && mt.side[i];
    gline(fg, H[s[0]], H[s[1]], good ? C.good : w.laid ? C.ink : "#5B6475", good ? 11 : 7, good ? null : w.laid ? "14 10" : null);
  });
  pointDot(fg, M[2], "", { r: 15, fill: C.good });
  var bxm = asBox(t), bxg = asBox(asHers(r)), apart = Math.abs(w.ex) > 0.8 * ((bxm.x1 - bxm.x0) + (bxg.x1 - bxg.x0)) / 2 || Math.abs(w.ey) > (bxm.y1 + bxg.y1) / 2 + 0.3;
  if (!w.laid && apart) {   /* what the grey triangle was built from, under it while it is still apart */
    var ds = (r.unk ? [r.C + "°", r.B + "°", cmS(r.base)] : [r.her[1] + "°", cmS(r.her[0]), r.her[2] + "°"]).join(" · "), dw = measure(ds, T.micro) + 34;
    chip(fg, clampN(L.mx + w.ex * k, L.sx + dw / 2 + 8, L.sx + L.sw - dw / 2 - 8), clampN(L.my - w.ey * k + bxg.y1 * k / 2 + 46, L.sy + 40, L.sy + L.sh - 34), ds, { size: "micro", fill: "#EEF1F6", stroke: "#7A8699" });
  }
  /* the child's own marks: letters under the base, the base length, the two angle dots and the top angle */
  var A = M[0], B = M[1], Cs = M[2], bm = L.oy + 46;
  pointDot(fg, A, "A", { r: 11, dx: -46, dy: 48 }); pointDot(fg, B, "B", { r: 11, dx: 22, dy: 48 });
  chip(fg, (A[0] + B[0]) / 2, bm, cmS(r.base), { size: "micro" });
  chip(fg, clampN(Cs[0] + 118, L.sx + 100, L.sx + L.sw - 100), clampN(Cs[1], L.sy + L.top - 10, L.sy + L.sh - 100), "C  " + fmt(t.ga, 1) + "°", { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
  var dk = function (len) { return Math.min(rp + 8, 0.5 * len * k); };
  asKnob(g, "knA", polar(A, dk(t.ac), -r.A), r.A, C.purple, false); asKnob(g, "knB", polar(B, dk(t.bc), 180 + r.B), r.B, C.coral, false);
  if (!frozen && !S.closed) {   /* the grab ring on the grey triangle, LAST */
    var hg = grp(g, { "data-drag": "hers" }); asPoly(hg, H, "#fff", 0.01).setAttribute("pointer-events", "all"); el("circle", { cx: hc[0], cy: hc[1], r: 52, fill: "transparent" }, hg);
    el("circle", { cx: hc[0], cy: hc[1], r: 30, fill: "#fff", "fill-opacity": 0.9, stroke: "#5B6475", "stroke-width": 4, "stroke-dasharray": "2 8", "stroke-linecap": "round", "pointer-events": "none" }, hg);
    el("circle", { cx: hc[0], cy: hc[1], r: 9, fill: "#5B6475", "pointer-events": "none" }, hg);
    AG.herC = hc;
  }
}

/* ---- the control panel ---- */
function asSeen(t) { var p = asP(t.C); return p[1] >= AG.sy + AG.top - 6 && p[1] <= AG.sy + AG.sh - 10 && p[0] >= AG.sx + 12 && p[0] <= AG.sx + AG.sw - 12; }   /* is the crossing on the sheet? */
function asSay(w) { var r = roundOf(), id = stepId(), t = asTri(r.base, w.a, w.bb); if (id !== "third" && !t) say(tr("mNoCross")); else if (id !== "third" && !asSeen(t)) say(tr("mFar")); else if (S.pill.kind === "info" || S.pill.kind === "good") say(stageSay()); }
function asFresh() { if (S.pill.kind === "good") say(stageSay()); }   /* the praise for the step before gives way to this step's instruction as soon as the child acts */
function asReset(r, id, w) {
  if (id === "build") { w.a = r.a0; w.bb = r.b0; } else if (id === "limit") { w.a = 85; w.bb = 85; } else if (id === "resize") w.base = r.base;
  else if (id === "family") { w.kept = []; w.base = r.base; } else if (id === "third") { if (r.unk === "A") w.a = r.a0; else w.bb = r.b0; }
  else if (id === "lay") { var e = asE0(r); w.fx = r.sf[0]; w.fy = r.sf[1]; w.ex = e[0]; w.ey = e[1]; w.laid = false; }
  w.touched = false; sfx.tick(); say(stageSay());
}
function asFlipIcon(vert) {
  return function (g, cx, cy, col) {
    var a = vert ? [0, 1] : [1, 0], n = [-a[1], a[0]], i, s;
    gline(g, [cx - a[0] * 20, cy - a[1] * 20], [cx + a[0] * 20, cy + a[1] * 20], col, 5);
    for (i = -1; i <= 1; i += 2) { var e = [cx + a[0] * 20 * i, cy + a[1] * 20 * i]; for (s = -1; s <= 1; s += 2) gline(g, e, [e[0] - a[0] * 12 * i + n[0] * 10 * s, e[1] - a[1] * 12 * i + n[1] * 10 * s], col, 5); }
  };
}
function asPanel(g, L, r, w, id) {   /* a slim rail of BUTTONS where an action cannot be a drag: Keep (family), the two flips (lay), Reset for both */
  var x = L.px, W2 = 170, rows = id === "family" ? ["keep", "rs"] : id === "lay" ? ["fH", "fV", "rs"] : [], n = rows.length, gap, y, off = S.closed;
  gap = n > 1 ? clampN((L.sh - n * TOUCH) / (n - 1), 10, 22) : 0;
  rows.forEach(function (rw, i) {
    y = L.sy + i * (TOUCH + gap);
    if (rw === "keep") bbtn(g, "keep", "Keep", x, y, W2, TOUCH, tr("keep"), function () {
      if (w.kept.indexOf(w.base) >= 0) { softMiss(tr("mDup")); return; }
      w.kept.push(w.base); w.touched = true; sfx.pop(); say(tr("mKept", { s: w.base }), "good");
    }, { kind: "primary", size: "prompt", disabled: off || w.kept.length >= 3 });
    else if (rw === "fH") mkIconBtn(g, "flip-h", "Flip across", x, y, W2, TOUCH, asFlipIcon(false), tr("flip"), function () { asFresh(); w.fx = 1 - w.fx; w.laid = false; w.touched = true; sfx.fold(); asLand(w); }, { kind: "ghost", size: "prompt", disabled: off });
    else if (rw === "fV") mkIconBtn(g, "flip-v", "Flip over", x, y, W2, TOUCH, asFlipIcon(true), tr("flip"), function () { asFresh(); w.fy = 1 - w.fy; w.laid = false; w.touched = true; sfx.fold(); asLand(w); }, { kind: "ghost", size: "prompt", disabled: off });
    else bbtn(g, "reset", "Reset", x, y, W2, TOUCH, tr("reset"), function () { asReset(r, id, w); }, { kind: "ghost", size: "prompt", disabled: off || !(w.touched || w.kept.length) });
  });
}
function asLand(w) { if (Math.hypot(w.ex, w.ey) * AG.k < 120) { w.ex = 0; w.ey = 0; w.laid = true; say(tr("mLaid")); return 1; } return 0; }   /* close enough: it snaps on top (a flip keeps it there) */
function asDragTo(w, name, x, y) {
  var r = roundOf(), A = [AG.ox, AG.oy], B = [AG.ox + r.base * AG.k, AG.oy], raw, v;
  if (name === "knA") raw = nrm360(-angOf(A, [x, y])); else raw = nrm360(180 + angOf(B, [x, y]));
  raw = raw > 180 ? (raw < 270 ? 170 : 5) : raw; v = clampN(Math.round(raw / 5) * 5, 5, 170);
  if (name === "knA" ? v !== w.a : v !== w.bb) { if (name === "knA") w.a = v; else w.bb = v; w.touched = true; asSay(w); }
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var e = r.her ? asE0(r) : [0, 0];
    return { a: r.a0, bb: r.b0, base: r.base, kept: [], fx: r.sf ? r.sf[0] : 0, fy: r.sf ? r.sf[1] : 0, ex: e[0], ey: e[1], laid: false, touched: false, drag: null, grab: null };
  },
  onStep: function (r, id, w) {
    w.touched = false; w.drag = null; if (id === "limit") { w.a = 85; w.bb = 85; }
  },
  task: function (r, id, w) {
    var pre = r.steps[0] === id ? tr("stg", { n: r.st, s: tr("nm" + r.st) }) + ". " : "";
    if (isPick(id)) return pre + tr(r.pick[0], { a: r.A, b: r.B });
    return pre + (id === "build" ? tr("tBuild", { a: r.A, b: r.B, s: r.base }) : id === "resize" ? tr("tResize") : id === "family" ? tr("tFamily") : id === "lay" ? tr("tLay")
      : id === "third" ? tr("tThird", { c: r.C, k: asKnownEnd(r), v: r.unk === "A" ? r.B : r.A, u: r.unk }) : tr("tLimit", { a: r.lim }));
  },
  say: function (r, id) { return tr(id === "build" ? "sayBuild" : id === "resize" ? "sayResize" : id === "family" ? "sayFamily" : id === "lay" ? "sayLay" : id === "third" ? "sayThird" : id === "limit" ? "sayLimit" : "sayPick", { a: r.lim }); },
  ready: function (r, id, w) { return id === "lay" ? !!w.laid : id === "family" ? w.kept.length >= 3 : !!w.touched; },
  judge: function (r, id, w) {
    if (id === "build") return w.a === r.A && w.bb === r.B ? null : { kind: "angles" };
    if (id === "resize") return w.base >= r.base + 1 ? null : { kind: "base" };
    if (id === "family") return w.kept.length >= 3 ? null : { kind: "few" };
    if (id === "lay") return asLayOk(r, w) ? null : { kind: "fit" };
    if (id === "third") return asUnkVal(r, w) === r[r.unk] ? null : { kind: "sum" };
    if (id === "limit") return w.a === r.lim && w.bb === r.lim ? null : { kind: "lim" };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "build") { w.a = r.A; w.bb = r.B; }
    if (id === "resize") w.base = Math.min(r.bmax, r.base + 2);
    if (id === "family") w.kept = [r.bmin, r.bmin + 2, r.bmin + 4];
    if (id === "lay") { w.fx = r.nd[0]; w.fy = r.nd[1]; w.ex = 0; w.ey = 0; w.laid = true; }
    if (id === "third") { if (r.unk === "A") w.a = r.A; else w.bb = r.B; }
    if (id === "limit") { w.a = r.lim; w.bb = r.lim; }
    w.touched = true;
  },
  pick: function (r, id) { var p = r.pick, ans = p[1]; if (r.st === 1 && r.steps[1] === "resize" && S.w && S.w.base === r.base) ans = "oYes"; return { opts: p[2].map(function (k) { return tr(k); }), ans: tr(ans) }; },
  truth: function (r) { return r.pick ? tr(r.pick[1]) : ""; },
  msg: function (r, id, kind, j) {
    if (isPick(id)) return kind === "right" ? tr(r.pick[3]) : kind === "ans" ? tr("ansPick") : tr("missPick");
    var v = { a: r.A, b: r.B, c: r.C, k: r.unk ? asKnownEnd(r) : "", v: r.unk ? r[r.unk] : 0, s: r.lim };
    if (id === "build") return tr(kind === "right" ? "mBuildOk" : kind === "ans" ? "mBuildAns" : "mBuildMiss", v);
    if (id === "resize") return tr(kind === "right" ? "mResizeOk" : kind === "ans" ? "mResizeAns" : "mResizeMiss");
    if (id === "family") return tr(kind === "right" ? "mFamOk" : "mFamMiss");
    if (id === "lay") return tr(kind === "right" ? "mLayOk" : kind === "ans" ? "mLayAns" : "mLayMiss");
    if (id === "third") { v.k = asKnownEnd(r) === "A" ? r.A : r.B; return tr(kind === "right" ? "mThirdOk" : kind === "ans" ? "mThirdAns" : "mThirdMiss", v); }
    return tr(kind === "right" ? "mLimOk" : kind === "ans" ? "mLimAns" : "mLimMiss", { a: r.lim, b: r.lim });
  },
  hints: function (r, id, w) {
    if (id === "build") return [tr("hB1"), tr("hB2"), tr("hB3", { a: r.A, b: r.B })];
    if (id === "resize") return [tr("hR1"), tr("hR2"), tr("hR3", { x: r.base + 1 })];
    if (id === "family") return [tr("hF1"), tr("hF2"), tr("hF3", { x: r.bmin, y: r.bmin + 2, z: r.bmin + 4 })];
    if (id === "lay") return [tr("hL1"), tr("hL2"), tr(r.nd[0] === r.sf[0] ? "hLv" : r.nd[1] === r.sf[1] ? "hLh" : "hLb")];
    if (id === "third") { var kv = r.unk === "A" ? r.B : r.A; return [tr("hT1"), tr("hT2"), tr("hT3", { x: r.C, y: kv, z: r.C + kv })]; }
    if (id === "limit") return [tr("hM1"), tr("hM2"), tr("hM3", { a: r.lim })];
    return [tr("hP1"), tr(r.pick[4]), tr(r.pick[5])];
  },
  working: function (r) {
    if (r.st === 1) return [tr("wS1a"), tr("wS1b")];
    if (r.st === 2) return [tr("wS2a"), tr("wS2b")];
    var kv = r.unk === "A" ? r.B : r.A;
    return [tr("wS3a"), tr("wCalc", { c: r.C, k: kv, v: r[r.unk] }), tr(r.lim ? "wLim" : "wS3b")];
  },
  snap: function (r, w, id) { return { leftAngleDeg: w.a, rightAngleDeg: w.bb, baseCm: w.base, keptBases: w.kept.slice(), flippedAcross: !!w.fx, flippedOver: !!w.fy, laidOnTop: !!w.laid }; },
  solve: function (r, id, w) { this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id === "build") { w.a = r.A + 10; }
    if (id === "resize") w.base = r.base;
    if (id === "family") w.kept = [r.bmin];
    if (id === "lay") { w.fx = r.sf[0]; w.fy = r.sf[1]; w.ex = 0; w.ey = 0; w.laid = true; }
    if (id === "third") { if (r.unk === "A") w.a = r.A + 10; else w.bb = r.B + 10; }
    if (id === "limit") { w.a = r.lim - 10; w.bb = r.lim - 10; }
    w.touched = true;
  },
  introArt: function (g, x, y, w, h) {
    var A = [x + w * 0.24, y + h * 0.72], B = [x + w * 0.78, y + h * 0.72], Cs = [x + w * 0.5, y + h * 0.22];
    asPoly(g, [A, B, Cs], C.accent, 0.2, C.accentDark, 8); asWedge(g, A, 70, 0, -62, C.purple); asWedge(g, B, 70, 180, 240, C.coral); pointDot(g, Cs, "", { r: 14, fill: C.good });
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), r = roundOf();
    if (id === "build" || id === "limit" || id === "third") {
      if (kind === "down") w.drag = name === "knA" || name === "knB" ? name : null;
      else if (kind === "move") { if (w.drag) asDragTo(w, w.drag, x, y); }
      else w.drag = null;
    } else if (id === "resize" || id === "family") {
      if (kind === "down") w.drag = name === "knBase" ? name : null;
      else if (kind === "move") { if (w.drag) { var nb = clampN(Math.round((x - AG.ox) / AG.k), r.bmin, r.bmax); if (nb !== w.base) { asFresh(); w.base = nb; w.touched = true; sfx.tick(); } } }
      else w.drag = null;
    } else if (id === "lay") {
      if (kind === "down" && name === "hers") { w.drag = "hers"; w.grab = [x - (AG.mx + w.ex * AG.k), y - (AG.my - w.ey * AG.k)]; w.laid = false; }
      else if (kind === "move" && w.drag === "hers") {
        var cx = clampN(x - w.grab[0], AG.sx + 60, AG.sx + AG.sw - 60), cy = clampN(y - w.grab[1], AG.sy + 60, AG.sy + AG.sh - 60);   /* its middle stays on the sheet */
        asFresh(); w.ex = (cx - AG.mx) / AG.k; w.ey = -(cy - AG.my) / AG.k; w.touched = true; w.laid = false;
      } else if ((kind === "up" || kind === "cancel") && w.drag === "hers") {
        w.drag = null; if (asLand(w)) sfx.pop();
      }
    }
  },
  draw: function (g, bw, bh, sd) {
    var r = roundOf(), w = S.w, id = stepId(), pick = isPick(id), mode = pick ? r.steps[1] : id, L = asLayout(bw, bh, r, id), cp = el("clipPath", { id: "asClip" }, sd);
    var ct = r.bar ? 54 : 3; el("rect", { x: L.sx + 3, y: L.sy + ct, width: L.sw - 6, height: L.sh - 3 - ct, rx: 10 }, cp);
    paperSheet(g, L.sx, L.sy, L.sw, L.sh);
    asTop(g, L, r, mode, w);
    if (r.bar) {
      var kv = r.unk ? (r.unk === "A" ? r.B : r.A) : 0, tot, segs;
      if (mode === "limit") { segs = [{ v: w.a, t: w.a + "°", l: "A", col: C.purple }, { v: w.bb, t: w.bb + "°", l: "B", col: C.coral }]; tot = w.a + w.bb; }
      else {
        var av = mode === "third" && r.unk === "A" ? w.a : r.A, bv = mode === "third" && r.unk === "B" ? w.bb : r.B;
        segs = [{ v: av, t: av + "°", l: "A", col: C.purple, unk: mode === "third" && r.unk === "A" }, { v: bv, t: bv + "°", l: "B", col: C.coral, unk: mode === "third" && r.unk === "B" }, { v: r.C, t: r.C + "°", l: "C", col: C.good }]; tot = av + bv + r.C;
        if (mode === "third" && !pick) segs = segs.filter(function (q) { return !q.unk; });   /* the child's own number never fills the bar or ticks it green before Check */
      }
      asBar(g, L, segs, tot, mode === "third" && !pick);
    }
    var fg = grp(g, { "clip-path": "url(#asClip)" });
    if (mode === "build" || mode === "limit" || mode === "third") asFigure(fg, g, L, r, w, mode, pick);
    else if (mode === "resize" || mode === "family") asNested(fg, g, L, r, w, mode, pick);
    else asLay(fg, g, L, r, w, pick);
    if (!pick) asPanel(g, L, r, w, id);
  },
  geo: function () { return { k: AG.k, A: [AG.ox, AG.oy], B: [AG.ox + roundOf().base * AG.k, AG.oy], knA: AG.kn.A, knB: AG.kn.B, mine: [AG.mx, AG.my], hers: AG.herC }; },
  pillKeys: {
    sayBuild: 0, sayResize: 0, sayFamily: 0, sayLay: 0, sayThird: 0, sayLimit: { a: 95 }, sayPick: 0, mNoCross: 0, mFar: 0, mLaid: 0, mDup: 0, mKept: { s: 6 }, mBuildOk: 0, mBuildMiss: 0, mBuildAns: { a: 170, b: 170 }, mResizeOk: 0, mResizeMiss: 0, mResizeAns: 0,
    mFamOk: 0, mFamMiss: 0, mLayOk: 0, mLayMiss: 0, mLayAns: 0, mThirdOk: { c: 35, k: 75, v: 70 }, mThirdMiss: 0, mThirdAns: { c: 40, k: 60, v: 80 }, mLimOk: { a: 95, b: 95 }, mLimMiss: { a: 95 }, mLimAns: { a: 95 },
    rP1: 0, rP2: 0, rP3: 0, rP4: 0, rP5: 0, rP6: 0, missPick: 0, ansPick: 0, hB1: 0, hB2: 0, hB3: { a: 170, b: 170 }, hR1: 0, hR2: 0, hR3: { x: 6 }, hF1: 0, hF2: 0, hF3: { x: 3, y: 5, z: 7 }, hL1: 0, hL2: 0, hLv: 0, hLh: 0, hLb: 0,
    hT1: 0, hT2: 0, hT3: { x: 40, y: 75, z: 115 }, hM1: 0, hM2: 0, hM3: { a: 95 }, hP1: 0, hPa2: 0, hPa3: 0, hPb2: 0, hPb3: 0, hPc2: 0, hPc3: 0, hPd2: 0, hPd3: 0, hPe2: 0, hPe3: 0, hPf2: 0, hPf3: 0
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "angle_side_angle" });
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
