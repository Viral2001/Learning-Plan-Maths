// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch9_viral_newtools/class7_ch9_three_sticks.html ("Three Sticks", M2.S5.T5.C22.2D1; the HTML's own id was class7_ch9_three_sticks).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S5.T5.C22.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Three Sticks board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Three Sticks"></svg>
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
/* Three Sticks · M2.S5.T5.C22.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 9 Geometric Twins.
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
var TOOL_ID = "M2.S5.T5.C22.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Three Sticks
// KEY: three_sticks
// PICS: hero_sticks

/* NCERT Ganita Prakash Class 7 ch 9 "Geometric Twins": SSS. Three side lengths fix a triangle.
   Learning object: the COMPASS CONSTRUCTION. Lay the base AB, pin one stick at A and one at B, swing each pencil to ink an arc, find where the arcs
   cross (two places: above and below the base), drop the third vertex on a crossing, then flip the other triangle over onto the first.
   Every length is computed from the board coordinates; "lands exactly" is decided from the numbers (tolerance 0.05 cm), never by eye. */
Object.assign(STR, {
  title: ["Three Sticks", "तीन छड़ियाँ", "ત્રણ લાકડીઓ"],
  blurb: ["Swing arcs from two ends. Build a triangle. Flip its twin.", "दो सिरों से चाप घुमाओ। त्रिभुज बनाओ। उसके जुड़वाँ को पलटो।", "બે છેડેથી ચાપ ફેરવો. ત્રિકોણ બનાવો. તેના જોડિયાને પલટો."],
  finishTitle: ["Triangles built from three sticks", "तीन छड़ियों से बने त्रिभुज", "ત્રણ લાકડીથી બનેલા ત્રિકોણ"],
  tBase: ["Drag the {a} cm stick onto the dashed line. It is the base AB.", "{a} सेमी की छड़ी को बिंदुदार रेखा पर लाओ। यह आधार AB है।", "{a} સેમીની લાકડીને ટપકાંવાળી રેખા પર લાવો. તે પાયો AB છે."],
  tArcs1: ["Swing the {a} cm stick from A and the {b} cm stick from B until the arcs cross.", "A से {a} सेमी और B से {b} सेमी की छड़ी घुमाओ, जब तक चाप कटें।", "A થી {a} સેમી અને B થી {b} સેમીની લાકડી ફેરવો, ચાપ છેદાય ત્યાં સુધી."],
  tArcs2: ["Swing both sticks so the arcs cross above AND below the base.", "दोनों छड़ियाँ घुमाओ ताकि चाप आधार के ऊपर और नीचे कटें।", "બંને લાકડી ફેરવો જેથી ચાપ પાયાની ઉપર અને નીચે છેદાય."],
  tVertex: ["Drag the dot C to where the arcs cross.", "बिंदु C को वहाँ ले जाओ जहाँ चाप कटते हैं।", "બિંદુ C ને ત્યાં લઈ જાઓ જ્યાં ચાપ છેદાય છે."],
  tVtx2: ["Drag C and D to the two places where the arcs cross.", "C और D को उन दो जगहों पर ले जाओ जहाँ चाप कटते हैं।", "C અને D ને તે બે જગ્યાએ લઈ જાઓ જ્યાં ચાપ છેદાય છે."],
  tFlip: ["Flip or turn the copy ABD until it lands on triangle ABC.", "प्रति ABD को पलटो या घुमाओ, जब तक वह त्रिभुज ABC पर बैठे।", "નકલ ABD ને પલટો કે ફેરવો, ત્રિકોણ ABC પર બેસે ત્યાં સુધી."],
  tSet: ["Set the stick at A to {a} cm and the stick at B to {b} cm.", "A की छड़ी {a} सेमी और B की छड़ी {b} सेमी करो।", "A ની લાકડી {a} સેમી અને B ની લાકડી {b} સેમી કરો."],
  tTry: ["Swing the {a} cm and {b} cm sticks. Do the arcs ever meet?", "{a} और {b} सेमी की छड़ियाँ घुमाओ। क्या चाप कभी मिलते हैं?", "{a} અને {b} સેમીની લાકડી ફેરવો. શું ચાપ ક્યારેય મળે છે?"],
  tGrow: ["Make the stick at B longer. Swing until the arcs cross.", "B की छड़ी लंबी करो। चाप कटने तक घुमाओ।", "B ની લાકડી લાંબી કરો. ચાપ છેદાય ત્યાં સુધી ફેરવો."],
  pHow: ["The same three sticks make how many different triangles?", "वही तीन छड़ियाँ कितने अलग त्रिभुज बनाती हैं?", "એ જ ત્રણ લાકડી કેટલા અલગ ત્રિકોણ બનાવે?"],
  pKind: ["Two of the three sides are equal. What is this triangle?", "तीन में से दो भुजाएँ बराबर हैं। यह कौन-सा त्रिभुज है?", "ત્રણમાંથી બે બાજુ સરખી છે. આ કયો ત્રિકોણ છે?"],
  pWhy: ["Why do the arcs never meet?", "चाप कभी क्यों नहीं मिलते?", "ચાપ ક્યારેય કેમ મળતા નથી?"],
  pTwin: ["A friend uses the same three sticks. Is the new triangle your twin?", "दोस्त वही तीन छड़ियाँ लेता है। क्या नया त्रिभुज तुम्हारा जुड़वाँ है?", "મિત્ર એ જ ત્રણ લાકડી લે છે. શું નવો ત્રિકોણ તમારો જોડિયો છે?"],
  oOne: ["Only one", "सिर्फ़ एक", "ફક્ત એક"], oTwo: ["Two", "दो", "બે"], oMany: ["Many", "कई", "ઘણા"],
  oIso: ["Isosceles", "समद्विबाहु", "સમદ્વિબાજુ"], oEqui: ["Equilateral", "समबाहु", "સમબાજુ"], oRight: ["Right-angled", "समकोण", "કાટખૂણ"],
  oShort: ["{a} + {b} is less than {c}", "{a} + {b}, {c} से कम", "{a} + {b}, {c} થી ઓછા"], oLong: ["{c} cm is too long", "{c} सेमी बहुत लंबी", "{c} સેમી બહુ લાંબી"], oFourth: ["Add a fourth stick", "चौथी छड़ी जोड़ो", "ચોથી લાકડી ઉમેરો"],
  oYes: ["Yes, always", "हाँ, हमेशा", "હા, હંમેશા"], oSome: ["Only sometimes", "कभी-कभी", "ક્યારેક જ"], oNever: ["Never", "कभी नहीं", "ક્યારેય નહીં"],
  sayBase: ["Drag the {a} cm stick to the dashed line.", "{a} सेमी की छड़ी बिंदुदार रेखा पर लाओ।", "{a} સેમીની લાકડી ટપકાંવાળી રેખા પર લાવો."],
  sayArcs: ["Drag each pencil so the arcs cross.", "हर पेंसिल खींचो ताकि चाप कटें।", "દરેક પેન્સિલ ખેંચો જેથી ચાપ છેદાય."],
  sayVertex: ["Drag C onto a crossing.", "C को कटान बिंदु पर ले जाओ।", "C ને છેદબિંદુ પર લઈ જાઓ."],
  sayVtx2: ["Drag C and D onto the two crossings.", "C और D को दोनों कटान बिंदुओं पर ले जाओ।", "C અને D ને બંને છેદબિંદુ પર લઈ જાઓ."],
  sayFlip: ["Press Flip or Turn on the copy.", "प्रति को पलटो या घुमाओ।", "નકલને પલટો કે ફેરવો."],
  saySet: ["Drag each stick's end to set its length.", "हर छड़ी का सिरा खींचकर लंबाई तय करो।", "દરેક લાકડીનો છેડો ખેંચી લંબાઈ ગોઠવો."],
  sayTry: ["Drag both pencils. Do the arcs meet?", "दोनों पेंसिल खींचो। क्या चाप मिलते हैं?", "બંને પેન્સિલ ખેંચો. શું ચાપ મળે છે?"],
  sayGrow: ["Pull B's pencil out. Then swing both.", "B की पेंसिल बाहर खींचो। फिर दोनों घुमाओ।", "B ની પેન્સિલ બહાર ખેંચો. પછી બંને ફેરવો."],
  sayPick: ["Look at the figure. Pick an answer.", "आकृति देखो। उत्तर चुनो।", "આકૃતિ જુઓ. જવાબ પસંદ કરો."],
  mBase: ["Base AB laid: {a} cm.", "आधार AB रखा: {a} सेमी।", "પાયો AB મૂક્યો: {a} સેમી."],
  mWrong: ["That stick is {a} cm. Base needs {b}.", "यह छड़ी {a} सेमी है। आधार {b} चाहिए।", "આ લાકડી {a} સેમી છે. પાયો {b} જોઈએ."],
  mLaidN: ["Laid the {a} cm stick.", "{a} सेमी की छड़ी रखी।", "{a} સેમીની લાકડી મૂકી."],
  mDrop: ["Drop it on the dashed line.", "इसे बिंदुदार रेखा पर छोड़ो।", "તેને ટપકાંવાળી રેખા પર મૂકો."],
  mPlace: ["{n} is {a} cm from A, {b} cm from B.", "{n}, A से {a} सेमी, B से {b} सेमी है।", "{n}, A થી {a} સેમી, B થી {b} સેમી છે."],
  mNoCross: ["Drop it right on a crossing.", "इसे ठीक कटान बिंदु पर छोड़ो।", "તેને બરાબર છેદબિંદુ પર મૂકો."],
  mLandTurn: ["A turn lands it too. Two sides are equal.", "घुमाने पर भी बैठा। दो भुजाएँ बराबर हैं।", "ફેરવતાં પણ બેસે છે. બે બાજુ સરખી છે."],
  mCrook: ["Not yet. Some corners hang over.", "अभी नहीं। कुछ कोने बाहर हैं।", "હજી નહીં. કેટલાક ખૂણા બહાર છે."],
  rSet: ["Sticks set: {a} cm and {b} cm.", "छड़ियाँ सेट: {a} और {b} सेमी।", "લાકડીઓ ગોઠવી: {a} અને {b} સેમી."],
  rArcs: ["The arcs cross. Now find the corner.", "चाप कटे। अब कोना ढूँढो।", "ચાપ છેદાયા. હવે ખૂણો શોધો."],
  rArcs2: ["Two crossings, so two triangles appear.", "दो कटान बिंदु, इसलिए दो त्रिभुज बने।", "બે છેદબિંદુ, એટલે બે ત્રિકોણ બન્યા."],
  rVertex: ["Triangle built: {a}, {b} and {c} cm.", "त्रिभुज बना: {a}, {b} और {c} सेमी।", "ત્રિકોણ બન્યો: {a}, {b} અને {c} સેમી."],
  rVtx2: ["Two triangles: ABC and ABD.", "दो त्रिभुज: ABC और ABD।", "બે ત્રિકોણ: ABC અને ABD."],
  rFlip: ["ABD lands on ABC. They are twins.", "ABD, ABC पर बैठा। ये जुड़वाँ हैं।", "ABD, ABC પર બેસે છે. આ જોડિયાં છે."],
  rFlipOn: ["ABD lands exactly on ABC.", "ABD, ABC पर ठीक बैठा।", "ABD, ABC પર બરાબર બેસે છે."],   /* when a question follows: say only what the child saw, never the conclusion it asks for */
  rTry: ["They never meet. No triangle here.", "ये कभी नहीं मिलते। यहाँ त्रिभुज नहीं।", "આ ક્યારેય મળતા નથી. અહીં ત્રિકોણ નથી."],
  rGrow: ["Now {a} + {b} beats {c}. It closes!", "अब {a} + {b}, {c} से बड़ा है। बंद हुआ!", "હવે {a} + {b}, {c} કરતાં મોટું છે. બંધ થયું!"],
  rHow: ["Right. The second is just a flip.", "सही। दूसरा सिर्फ़ पलटा हुआ है।", "સાચું. બીજો ફક્ત પલટાયેલો છે."],
  rKind: ["Right. Two equal sides: isosceles.", "सही। दो भुजाएँ बराबर: समद्विबाहु।", "સાચું. બે બાજુ સરખી: સમદ્વિબાજુ."],
  rWhy: ["Right. {a} + {b} cannot reach {c}.", "सही। {a} + {b}, {c} तक नहीं पहुँचता।", "સાચું. {a} + {b}, {c} સુધી પહોંચતા નથી."],
  rTwin: ["Right. Same three sides: always twins.", "सही। वही तीन भुजाएँ: हमेशा जुड़वाँ।", "સાચું. એ જ ત્રણ બાજુ: હંમેશા જોડિયાં."],
  missSet: ["Check the sticks. Need {a} and {b} cm.", "छड़ियाँ जाँचो। {a} और {b} सेमी चाहिए।", "લાકડીઓ તપાસો. {a} અને {b} સેમી જોઈએ."],
  missArcs1: ["The arcs do not cross yet. Swing on.", "चाप अभी नहीं कटे। और घुमाओ।", "ચાપ હજી છેદાયા નથી. વધુ ફેરવો."],
  missArcs2: ["Cross them above AND below the base.", "आधार के ऊपर और नीचे दोनों जगह काटो।", "પાયાની ઉપર અને નીચે બંને જગ્યાએ છેદાવો."],
  missGrow: ["Arcs still miss. Lengthen B, then swing.", "चाप अब भी दूर हैं। B लंबी करो, फिर घुमाओ।", "ચાપ હજી દૂર છે. B લાંબી કરો, પછી ફેરવો."],
  missPick: ["Look at the figure again.", "आकृति को फिर देखो।", "આકૃતિ ફરી જુઓ."],
  ansBase: ["The base is laid for you.", "आधार तुम्हारे लिए रख दिया।", "પાયો તમારા માટે મૂક્યો."],
  ansSet: ["The sticks are set for you.", "छड़ियाँ तुम्हारे लिए सेट कर दीं।", "લાકડીઓ તમારા માટે ગોઠવી."],
  ansArcs: ["These arcs cross at the corners.", "ये चाप कोनों पर कटते हैं।", "આ ચાપ ખૂણા પર છેદાય છે."],
  ansVertex: ["C sits on the crossing.", "C कटान बिंदु पर है।", "C છેદબિંદુ પર છે."],
  ansVtx2: ["C and D sit on the crossings.", "C और D कटान बिंदुओं पर हैं।", "C અને D છેદબિંદુ પર છે."],
  ansFlip: ["Flipped: it lands on ABC.", "पलटा: वह ABC पर बैठा।", "પલટ્યો: તે ABC પર બેઠો."],
  ansGrow: ["B's stick is longer now.", "B की छड़ी अब लंबी है।", "B ની લાકડી હવે લાંબી છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hBs1: ["The longest stick makes the base.", "सबसे लंबी छड़ी आधार बनती है।", "સૌથી લાંબી લાકડી પાયો બને છે."],
  hBs2: ["Drag the {a} cm stick, not the others.", "{a} सेमी की छड़ी खींचो, दूसरी नहीं।", "{a} સેમીની લાકડી ખેંચો, બીજી નહીં."],
  hAr1: ["Each stick stays pinned at its end.", "हर छड़ी अपने सिरे पर टिकी रहती है।", "દરેક લાકડી પોતાના છેડે ટેકવેલી રહે છે."],
  hAr2: ["Drag each pencil along its arc.", "हर पेंसिल को उसके चाप पर खींचो।", "દરેક પેન્સિલ તેના ચાપ પર ખેંચો."],
  hAr3: ["Keep going until the two arcs cross.", "तब तक खींचो जब तक चाप कटें।", "ચાપ છેદાય ત્યાં સુધી ખેંચતા રહો."],
  hVx1: ["Find where the two arcs cross.", "देखो दोनों चाप कहाँ कटते हैं।", "જુઓ બંને ચાપ ક્યાં છેદાય છે."],
  hVx2: ["Drag the dot C to that crossing.", "बिंदु C को उस कटान पर ले जाओ।", "બિંદુ C ને તે છેદબિંદુ પર લઈ જાઓ."],
  hV21: ["The arcs cross in two places.", "चाप दो जगह कटते हैं।", "ચાપ બે જગ્યાએ છેદાય છે."],
  hV22: ["One is above the base, one below.", "एक आधार के ऊपर, एक नीचे है।", "એક પાયાની ઉપર, એક નીચે છે."],
  hV23: ["Put C on one and D on the other.", "एक पर C और दूसरे पर D रखो।", "એક પર C અને બીજા પર D મૂકો."],
  hFl1: ["Press Flip. It turns the copy over.", "पलटो दबाओ। प्रति उलट जाएगी।", "પલટો દબાવો. નકલ ઊલટી થશે."],
  hFl2: ["The copy must sit exactly on ABC.", "प्रति ABC पर ठीक बैठनी चाहिए।", "નકલ ABC પર બરાબર બેસવી જોઈએ."],
  hFl3: ["Try Turn too. Which one fits?", "घुमाओ भी आज़माओ। कौन-सा बैठता है?", "ફેરવો પણ અજમાવો. કયું બેસે છે?"],
  hSt1: ["Read the lengths needed in the task.", "काम में लिखी लंबाइयाँ पढ़ो।", "કાર્યમાં લખેલી લંબાઈ વાંચો."],
  hSt2: ["Drag the end of stick A to {a} cm.", "A की छड़ी का सिरा खींचकर {a} सेमी करो।", "A ની લાકડીનો છેડો ખેંચી {a} સેમી કરો."],
  hSt3: ["Then drag the end of stick B to {b} cm.", "फिर B की छड़ी का सिरा {b} सेमी तक खींचो।", "પછી B ની લાકડીનો છેડો {b} સેમી સુધી ખેંચો."],
  hTr1: ["Drag each pencil right up and down.", "हर पेंसिल को ऊपर-नीचे पूरा खींचो।", "દરેક પેન્સિલ ઉપર-નીચે પૂરી ખેંચો."],
  hTr2: ["Do the two arcs touch anywhere?", "क्या दोनों चाप कहीं छूते हैं?", "શું બંને ચાપ ક્યાંય અડે છે?"],
  hTr3: ["Add the two small sticks: {a} + {b}.", "दोनों छोटी छड़ियाँ जोड़ो: {a} + {b}।", "બંને નાની લાકડી ઉમેરો: {a} + {b}."],
  hGr1: ["The two arcs were too far apart.", "दोनों चाप बहुत दूर थे।", "બંને ચાપ બહુ દૂર હતા."],
  hGr2: ["Pull B's pencil out. It reaches further.", "B की पेंसिल बाहर खींचो। वह और दूर पहुँचेगी।", "B ની પેન્સિલ બહાર ખેંચો. તે વધુ દૂર પહોંચશે."],
  hGr3: ["Make {a} plus B's stick more than {c}.", "{a} और B की छड़ी का जोड़ {c} से ज़्यादा करो।", "{a} અને B ની લાકડીનો સરવાળો {c} થી વધુ કરો."],
  hHw1: ["Is the second triangle really new?", "क्या दूसरा त्रिभुज सच में नया है?", "શું બીજો ત્રિકોણ ખરેખર નવો છે?"],
  hHw2: ["Think about what the flip did last time.", "सोचो, पिछली बार पलटने से क्या हुआ।", "યાદ કરો, ગયા વખતે પલટતાં શું થયું."],
  hHw3: ["Count ones that cannot land on each other.", "ऐसे गिनो जो एक-दूसरे पर न बैठें।", "એકબીજા પર ન બેસે તેવા ગણો."],
  hKd1: ["Count the sides that are equal.", "बराबर भुजाएँ गिनो।", "સરખી બાજુ ગણો."],
  hKd2: ["Name a triangle with two equal sides.", "दो बराबर भुजाओं वाले त्रिभुज का नाम?", "બે સરખી બાજુવાળા ત્રિકોણનું નામ?"],
  hKd3: ["Equilateral needs all three equal.", "समबाहु में तीनों भुजाएँ बराबर होती हैं।", "સમબાજુમાં ત્રણેય બાજુ સરખી હોય છે."],
  hWy1: ["Add the two short sticks.", "दोनों छोटी छड़ियाँ जोड़ो।", "બંને નાની લાકડી ઉમેરો."],
  hWy2: ["Is the sum more than the base?", "क्या जोड़ आधार से ज़्यादा है?", "શું સરવાળો પાયા કરતાં વધુ છે?"],
  hTw1: ["Three sides fix the arcs completely.", "तीन भुजाएँ चाप तय कर देती हैं।", "ત્રણ બાજુ ચાપ નક્કી કરી દે છે."],
  hTw2: ["Where else could the arcs cross?", "चाप और कहाँ कट सकते हैं?", "ચાપ બીજે ક્યાં છેદાઈ શકે?"],
  hTw3: ["Did your two triangles ever differ?", "क्या तुम्हारे दोनों त्रिभुज कभी अलग थे?", "શું તમારા બંને ત્રિકોણ ક્યારેય અલગ હતા?"],
  hWy3: ["Compare {a} + {b} with {c}.", "{a} + {b} की तुलना {c} से करो।", "{a} + {b} ને {c} સાથે સરખાવો."],
  w1: ["The arcs from A and B cross in two places.", "A और B से बने चाप दो जगह कटते हैं।", "A અને B ના ચાપ બે જગ્યાએ છેદાય છે."],
  w2: ["The two triangles are mirror twins: flip one onto the other.", "दोनों त्रिभुज दर्पण-जुड़वाँ हैं: एक को पलटकर दूसरे पर रखो।", "બંને ત્રિકોણ અરીસા-જોડિયા છે: એકને પલટીને બીજા પર મૂકો."],
  w3: ["Three equal sides always give twins: SSS.", "तीन बराबर भुजाएँ हमेशा जुड़वाँ बनाती हैं: SSS।", "ત્રણ સરખી બાજુ હંમેશા જોડિયાં બનાવે છે: SSS."],
  flip: ["Flip", "पलटो", "પલટો"], turn: ["Turn", "घुमाओ", "ફેરવો"]
});

/* L = base (cm); ra = the stick pinned at A, rb = the stick pinned at B (the target / final lengths); ra0, rb0 = the lengths it starts with (set / grow);
   rbEnd = the length stick B must reach (grow); need 1 = one crossing is enough, 2 = both; pre = the arcs are already inked.
   Controls: everything is done ON the figure. Drag a stick onto the base; drag a stick's end (set) or pull B's pencil out (grow) to change a length (snaps to 1 cm);
   swing a pencil to ink an arc; drag the dot C / D onto a crossing. The only buttons on the board are Flip and Turn (a slim rail, flip step only). */
var RR = [
  { L: 8, ra: 6, rb: 4, steps: ["base", "arcs", "vertex"], need: 1 },
  { L: 8, ra: 6, rb: 4, steps: ["vtx2", "flip", "pick"], pre: 1, pick: ["pHow", "oOne", ["oOne", "oTwo", "oMany"]] },
  { L: 8, ra: 5, rb: 5, steps: ["arcs", "flip", "pick"], need: 2, pick: ["pKind", "oIso", ["oIso", "oEqui", "oRight"]] },
  { L: 9, ra: 5, rb: 6, ra0: 3, rb0: 3, steps: ["set", "arcs", "flip"], need: 2 },
  { L: 9, ra: 2, rb: 3, rbEnd: 8, steps: ["try", "pick", "grow"], pick: ["pWhy", "oShort", ["oLong", "oShort", "oFourth"]] },
  { L: 7, ra: 4, rb: 5, steps: ["arcs", "flip", "pick"], need: 2, pick: ["pTwin", "oYes", ["oSome", "oYes", "oNever"]] }
];
var COL = { base: "#1F8F86", a: "#E8743B", b: "#5B55E7", copy: "#C4841D" }, INK = "#2B2F3A", ANIM_MS = 700, LAY = null, SDIR = { sa: -12, sb: 168 };   /* SDIR: the direction each stick points in the "set" step */

/* ---- geometry (cm; A = (0,0), B = (L,0), y DOWN so the first crossing is ABOVE the base) ---- */
function curCross(r, w) { var xs = circleCircle([0, 0], w.ra, [r.L, 0], w.rb); return xs.length && Math.abs(xs[0][1]) > 0.05 ? xs : []; }
function elev(r, w) {   /* the elevation (degrees above the base) of the upper crossing seen from A and from B */
  var xs = curCross(r, w); if (!xs.length) return null; var hc = Math.abs(xs[0][1]);
  return { a: Math.atan2(hc, xs[0][0]) / D2R, b: Math.atan2(hc, r.L - xs[0][0]) / D2R, xs: xs };
}
function found(r, w, i) {   /* the two arcs have both been inked clean past crossing i (0 above, 1 below) */
  var E = elev(r, w); if (!E || !w.a || !w.b) return false; var s = i ? -1 : 1;
  return w.a[0] <= s * E.a - 4 && w.a[1] >= s * E.a + 4 && w.b[0] <= s * E.b - 4 && w.b[1] >= s * E.b + 4;
}
function solveInk(r, w) { var E = elev(r, w), a = E ? E.a + 6 : 45, b = E ? E.b + 6 : 45; w.a = [-a, a, -a]; w.b = [-b, b, -b]; }
function span(v) { return v ? v[1] - v[0] : 0; }
function maxRb(r) { return r.rbEnd || r.rb; }
function stkOf(r, w) { return [{ len: w.ra, col: COL.a }, { len: r.L, col: COL.base }, { len: w.rb, col: COL.b }]; }   /* the three sticks lying on the sheet in the first round, in the order they lie */
function landedCm(r, w) {   /* does the copy, after the flip / turn it is in, sit exactly on the first triangle? (cm, tolerance 0.05) */
  var xs = curCross(r, w), tk = w.tk; if (!xs.length || !tk || tk.C < 0 || tk.D < 0) return false;
  var f = 1 - 2 * w.fl, rot = 180 * w.tu, M = [r.L / 2, 0], tgt = [[0, 0], [r.L, 0], xs[tk.C]];
  var mv = [[0, 0], [r.L, 0], xs[tk.D]].map(function (p) { var m = rotP([p[0] - M[0], p[1] * f], rot); return [M[0] + m[0], m[1]]; });
  function has(S, p) { return S.some(function (q) { return dist(p, q) < 0.05; }); }
  return mv.every(function (p) { return has(tgt, p); }) && tgt.every(function (p) { return has(mv, p); });
}
function eLim(half, rpx) { return Math.min(80, Math.asin(clampN((half - 8) / rpx, 0, 1)) / D2R); }
function G1(r, w, bw, bh, id) {   /* the sheet is the whole board on every step; k = units per cm, fitted to THIS step's own figure (sticks laid / pencils swinging / both crossings) */
  var pk = isPick(id), sm = pk ? r.steps[S.si - 1] : id, sx = 44, sy = 44, sw = bw - 40 - sx, sh = bh - sy - 40;
  var top = sy + 70, bot = sy + sh - 26, cy = (top + bot) / 2, half = (bot - top) / 2, slotY = top + 40, k, rowsY, sp;
  var xr = circleCircle([0, 0], r.ra, [r.L, 0], maxRb(r)), hc = xr.length ? Math.abs(xr[0][1]) : 0, E;
  if (sm === "base") { k = Math.min(110, (sw - 160) / r.L); cy = slotY; }
  else if (sm === "try") k = Math.min(110, (sw - 200) / r.L, (half - 8) / (Math.max(r.ra, r.rb) * 0.7));   /* each pencil must still be able to swing 50 degrees */
  else if (sm === "set") k = Math.min(110, (sw - 200) / r.L, (half - 34) / ((r.L - 1) * 0.21));
  else k = Math.min(58, (sw - 200) / r.L, hc ? (half - 34) / hc : 58);
  var ax = sx + (sw - r.L * k) / 2; E = elev(r, w); sp = clampN((bot - 22 - (slotY + 96)) / 2, 62, 84); rowsY = [0, 1, 2].map(function (i) { return slotY + 96 + i * sp; });
  return { sx: sx, sy: sy, sw: sw, sh: sh, top: top, bot: bot, cy: cy, half: half, k: k, sm: sm, A: [ax, cy], B: [ax + r.L * k, cy], M: [ax + r.L * k / 2, cy], rows: rowsY, rx: sx + sw - 190,
    cr: E ? E.xs.map(function (p) { return [ax + p[0] * k, cy + p[1] * k]; }) : [], eA: E ? E.a : 0, eB: E ? E.b : 0,
    limA: eLim(half, w.ra * k), limB: eLim(half, w.rb * k), lim: { L: sx + 12, R: sx + sw - 12, T: top - 6, B: sy + sh - 12 } };
}
function initInk(G, w) {   /* each pencil starts a little way past its crossing, so the child must swing it through; a pencil that already has ink is left alone */
  var sa = Math.min(G.cr.length ? G.eA + 14 : 35, G.limA - 1), sb = Math.min(G.cr.length ? G.eB + 14 : 35, G.limB - 1);
  if (!w.a) w.a = [sa, sa, sa]; if (!w.b) w.b = [-sb, -sb, -sb];   /* A starts above its crossing, B below, so the two pencils never sit on top of each other */
}
function pencilPos(G, w, n) { var a = n === "pa", e = clampN((a ? w.a : w.b)[2], -(a ? G.limA : G.limB), a ? G.limA : G.limB); return a ? polar(G.A, w.ra * G.k, -e) : polar(G.B, w.rb * G.k, 180 + e); }
function stkPos(G, i) { return [G.M[0], G.rows[i]]; }
function tokHome(G, n) { return n === "C" ? [G.A[0] - 190, G.cy] : [G.B[0] + 190, G.cy]; }   /* the dots wait beside the figure, on the free paper left of A and right of B */
function copyXf(G, w, p) {   /* the copy's corner p after the flip (about the base) and turn (180 about its midpoint) it is in, animated */
  var e = w.t0 ? ease((now() - w.t0) / ANIM_MS) : 1, sy = (1 - 2 * w.f0) + ((1 - 2 * w.fl) - (1 - 2 * w.f0)) * e, rot = 180 * (w.u0 + (w.tu - w.u0) * e);
  var m = rotP([p[0] - G.M[0], (p[1] - G.cy) * sy], rot); return [G.M[0] + m[0], G.cy + m[1]];
}
function fresh() {   /* the praise left over from the step before, or a miss the child has since acted on, gives way to this step's instruction */
  var w = S.w, k = S.pill.kind; if (k === "miss" || (w.fresh && k !== "hint")) say(stageSay()); w.fresh = 0;
}

/* ---- the pointer: lay a stick, swing a pencil, pull a stick's end, drag a dot ---- */
function swing(w, G, n, x, y) {
  var a = n === "pa", lim = a ? G.limA : G.limB, v = a ? w.a : w.b, e = a ? -angOf(G.A, [x, y]) : angDiff(angOf(G.B, [x, y]), 180);
  if (e > 90) e = lim; else if (e < -90) e = -lim;
  e = clampN(e, -lim, lim); v[0] = Math.min(v[0], v[2], e); v[1] = Math.max(v[1], v[2], e); v[2] = e; w.touched = true;
}
function stretch(w, G, r, x, y) {   /* grow: pull B's pencil out (or in) along its stick; the length snaps to 1 cm and B's old arc is wiped, A's stays */
  var d = w.str, v = clampN(Math.round(d.len + dotP(subP([x, y], d.p), d.u) / G.k), 1, maxRb(r));
  if (v === w.rb) return;
  var lim = eLim(G.half, v * G.k), e = clampN(w.b[2], -lim, lim); w.rb = v; w.b = [e, e, e]; w.touched = true; sfx.tick();
}
function setLen(w, G, r, x, y) {   /* set: drag a stick's free end along the stick; the length snaps to 1 cm */
  var d = w.str, key = d.n === "sa" ? "ra" : "rb", v = clampN(Math.round(d.len + dotP(subP([x, y], d.p), d.u) / G.k), 1, r.L - 1);
  if (v !== w[key]) { w[key] = v; w.touched = true; sfx.tick(); }
}
function placeTok(n, x, y) {
  var w = S.w, G = LAY, r = roundOf(), best = -1, bd = 95, i;
  for (i = 0; i < G.cr.length; i++) if (w.tk.C !== i && w.tk.D !== i && dist(G.cr[i], [x, y]) < bd) { bd = dist(G.cr[i], [x, y]); best = i; }
  if (best < 0 || !found(r, w, best)) { say(tr("mNoCross"), "info"); return; }
  w.tk[n] = best; sfx.ok(); say(tr("mPlace", { n: n, a: fmt(dist(G.A, G.cr[best]) / G.k, 1), b: fmt(dist(G.B, G.cr[best]) / G.k, 1) }), "info");
}
function dropStick(n, pos) {   /* any stick can be laid on the slot; Check says whether it was the right one */
  var w = S.w, r = roundOf();
  if (pos && dist(pos, LAY.M) > 130) { say(tr("mDrop"), "info"); return; }
  w.base = 1; w.bi = n; sfx.pop(); say(tr("mLaidN", { a: stkOf(r, w)[n].len }), "info");   /* the same for every stick: Check says whether it was the right one */
}
function doFlip(which) {
  var w = S.w; if (w.t0 && now() - w.t0 < ANIM_MS) return; fresh();
  w.f0 = w.fl; w.u0 = w.tu; if (which === "flip") w.fl = 1 - w.fl; else w.tu = 1 - w.tu; w.t0 = now(); w.touched = true; tween(ANIM_MS); sfx.fold();
}

/* ---- drawing ---- */
function poly(g, pts, fill, stroke, sw, dash) { return el("path", { d: pathOf(pts), fill: fill, stroke: stroke, "stroke-width": sw, "stroke-linejoin": "round", "stroke-dasharray": dash || null }, g); }
function legend(g, G, w, r) {   /* the three sticks, always on the sheet: colour = which stick */
  var it = [[COL.base, r.L], [COL.a, w.ra], [COL.b, w.rb]], x = G.sx + 20, i, t, cw;
  for (i = 0; i < 3; i++) {
    t = cmS(it[i][1]); cw = measure(t, T.micro) + 66;
    el("rect", { x: x, y: G.sy + 12, width: cw, height: 48, rx: 24, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    el("circle", { cx: x + 27, cy: G.sy + 36, r: 12, fill: it[i][0] }, g);
    txt(g, t, x + 49, G.sy + 36 + T.micro * 0.35, { size: "micro" }); x += cw + 14;
  }
}
function sideChips(g, G, P, both, skipBase) {   /* the three side lengths of the triangle P = [A, B, X], measured off the screen coordinates */
  var c = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3];
  [[0, 1], [0, 2], [1, 2]].forEach(function (s) {
    var a = P[s[0]], b = P[s[1]], m = midP(a, b), n = unitP(subP(m, c)), t = cmS(dist(a, b) / G.k), off = Math.max(46, 14 + Math.abs(n[0]) * (measure(t, T.micro) + 34) / 2 + Math.abs(n[1]) * 24);   /* a steep side needs the wide chip pushed clear of it */
    if (s[0] === 0 && s[1] === 1 && both) { if (!skipBase) chip(g, m[0], m[1], t, { size: "micro" }); } else chip(g, m[0] + n[0] * off, m[1] + n[1] * off, t, { size: "micro" });
  });
}
function stickDraw(g, G, w, n, active, other) {   /* a stick pinned at its end; the stick being swung is drawn as a compass whose opening is that stick */
  var a = n === "pa", P = a ? G.A : G.B, Q = pencilPos(G, w, n), col = a ? COL.a : COL.b, len = a ? w.ra : w.rb, m = midP(P, Q);
  gline(g, P, Q, "#fff", 18); gline(g, P, Q, col, 11);
  if (active) { var hg = hingeFor(P, Q, other, G.lim); compassDraw(g, P, Q, { leg: hg.leg, hgt: hg.hgt, up: hg.up, pencil: col }); }
  else { el("circle", { cx: P[0], cy: P[1], r: 13, fill: "#fff", stroke: INK, "stroke-width": 4 }, g); el("circle", { cx: Q[0], cy: Q[1], r: 9, fill: col }, g); }
  return m;
}
function arrow2(g, c, ang, len, col) {   /* a double-headed arrow through c along ang: the "drag this way" mark on a handle */
  var u = polar([0, 0], 1, ang), nv = [-u[1], u[0]], i, e, b;
  gline(g, addP(c, mulP(u, -len)), addP(c, mulP(u, len)), col, 4);
  for (i = -1; i <= 1; i += 2) { e = addP(c, mulP(u, len * i)); b = subP(e, mulP(u, 9 * i)); gline(g, e, addP(b, mulP(nv, 7)), col, 4); gline(g, e, subP(b, mulP(nv, 7)), col, 4); }
}
function penKnob(g, Q, name, col, tan, rad) {   /* the handle on a pencil end: a filled dot with the ways it moves drawn on it (rad adds the pull-out arrow, grow only) */
  var h = grp(g, { "data-drag": name });
  el("circle", { cx: Q[0], cy: Q[1], r: 30, fill: col, stroke: "#fff", "stroke-width": 5 }, h);
  arrow2(h, Q, tan, 15, "#fff"); if (rad != null) arrow2(h, Q, rad, 15, "#fff");
  el("circle", { cx: Q[0], cy: Q[1], r: 54, fill: "transparent" }, h);
}
function endPill(g, name, Q, col, text) {   /* the handle on a stick's free end: a pill that carries the stick's own length, an arrowhead at each end */
  var h = grp(g, { "data-drag": name }), pw = Math.max(150, measure(text, T.micro) + 86);
  el("rect", { x: Q[0] - pw / 2, y: Q[1] - 32, width: pw, height: 64, rx: 32, fill: col, stroke: "#fff", "stroke-width": 5 }, h);
  txt(h, text, Q[0], Q[1] + T.micro * 0.35, { size: "micro", anchor: "middle", fill: "#fff" });
  [-1, 1].forEach(function (s) { var tx = Q[0] + s * (pw / 2 - 24); el("path", { d: "M" + (tx - s * 6) + " " + (Q[1] - 11) + " L" + (tx + s * 8) + " " + Q[1] + " L" + (tx - s * 6) + " " + (Q[1] + 11) + " Z", fill: "#fff" }, h); });
  el("rect", { x: Q[0] - pw / 2 - 10, y: Q[1] - 54, width: pw + 20, height: 108, fill: "transparent" }, h);
}
function tokenDraw(g, p, n) {
  var h = grp(g, { "data-drag": "tk" + n });
  el("circle", { cx: p[0], cy: p[1], r: 56, fill: "transparent" }, h);
  el("circle", { cx: p[0], cy: p[1], r: 46, fill: n === "C" ? COL.base : COL.copy, stroke: "#fff", "stroke-width": 5 }, h);
  txt(h, n, p[0], p[1] + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: "#fff" });
}
function rail(g, G, w) {   /* the only buttons on the board: Flip and Turn, a slim rail on the flip step alone */
  var busy = !!w.t0 && now() - w.t0 < ANIM_MS, y0 = G.cy - TOUCH - 6;
  bbtn(g, "flip", "Flip", G.rx, y0, 170, TOUCH, tr("flip"), function () { doFlip("flip"); }, { kind: "primary", size: "prompt", disabled: S.closed || busy });
  mkIconBtn(g, "turn", "Turn", G.rx, y0 + TOUCH + 12, 170, TOUCH, function (gg, x0, y1, col) { turnIcon(gg, x0, y1, col, true, 0.95); }, tr("turn"), function () { doFlip("turn"); }, { kind: "primary", size: "label", disabled: S.closed || busy });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var w = { ra: r.ra0 || r.ra, rb: r.rb0 || r.rb, base: r.steps[0] === "base" ? 0 : 1, bi: 1, a: null, b: null, drag: null, act: "pa", mode: "", str: null, dg: null, tk: { C: -1, D: -1 }, fl: 0, tu: 0, f0: 0, u0: 0, t0: 0, touched: false, fresh: 1 };
    if (r.pre) solveInk(r, w); return w;
  },
  onStep: function (r, id, w) {
    w.touched = false; w.drag = null; w.str = null; w.dg = null; w.fresh = 1;
    if (id === "flip") { if (w.tk.C < 0 || w.tk.D < 0) w.tk = { C: 0, D: 1 }; w.fl = 0; w.tu = 0; w.f0 = 0; w.u0 = 0; w.t0 = 0; }
    if (id === "grow") { w.a = null; w.b = null; }
  },
  task: function (r, id) {
    if (id === "base") return tr("tBase", { a: r.L });
    if (id === "arcs") return r.need === 2 ? tr("tArcs2") : tr("tArcs1", { a: r.ra, b: r.rb });
    if (id === "vertex") return tr("tVertex");
    if (id === "vtx2") return tr("tVtx2");
    if (id === "flip") return tr("tFlip");
    if (id === "set") return tr("tSet", { a: r.ra, b: r.rb });
    if (id === "try") return tr("tTry", { a: r.ra, b: r.rb });
    if (id === "grow") return tr("tGrow");
    return tr(r.pick[0]);
  },
  say: function (r, id) {
    return ({ base: tr("sayBase", { a: r.L }), arcs: tr("sayArcs"), vertex: tr("sayVertex"), vtx2: tr("sayVtx2"), flip: tr("sayFlip"), set: tr("saySet"), "try": tr("sayTry"), grow: tr("sayGrow") })[id] || tr("sayPick");
  },
  ready: function (r, id, w) {
    if (id === "base") return !!w.base;
    if (id === "set") return w.ra !== r.ra0 || w.rb !== r.rb0;   /* the answer is never shown to a child who has not touched a stick */
    if (id === "arcs") return span(w.a) >= 6 && span(w.b) >= 6;
    if (id === "try") return span(w.a) >= 50 && span(w.b) >= 50;
    if (id === "vertex") return w.tk.C >= 0;
    if (id === "vtx2") return w.tk.C >= 0 && w.tk.D >= 0;
    if (id === "grow" || id === "flip") return !!w.touched;   /* Check is lit by the child's action, never by being right */
    return true;
  },
  judge: function (r, id, w) {
    if (id === "base") return stkOf(r, w)[w.bi].len === r.L ? null : { k: "base" };
    if (id === "set") return w.ra === r.ra && w.rb === r.rb ? null : { k: "set" };
    if (id === "arcs") { var u = found(r, w, 0), d = found(r, w, 1); return (r.need === 2 ? u && d : u || d) ? null : { k: r.need === 2 && (u || d) ? "arcs2" : "arcs1" }; }
    if (id === "grow") return found(r, w, 0) || found(r, w, 1) ? null : { k: "grow" };
    if (id === "flip") return landedCm(r, w) ? null : { k: "flip" };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "base") { w.base = 1; w.bi = 1; }
    if (id === "set") { w.ra = r.ra; w.rb = r.rb; w.a = null; w.b = null; }
    if (id === "arcs") solveInk(r, w);
    if (id === "try") { w.a = [-50, 50, -50]; w.b = [-50, 50, -50]; }
    if (id === "grow") { w.rb = maxRb(r); solveInk(r, w); }
    if (id === "vertex") w.tk = { C: 0, D: -1 };
    if (id === "vtx2") w.tk = { C: 0, D: 1 };
    if (id === "flip") { w.fl = 1; w.tu = 0; w.f0 = 0; w.u0 = 0; w.t0 = 0; var q = ENG.rounds[S.i]; if (!landedCm(q, w)) { w.fl = 0; w.tu = 1; } }
    w.touched = true;
  },
  pick: function (r) {
    var sl = { a: r.ra, b: r.rb, c: r.L };
    return { opts: r.pick[2].map(function (k) { return tr(k, sl); }), ans: tr(r.pick[1], sl) };
  },
  truth: function (r) { return r.pick ? tr(r.pick[1], { a: r.ra, b: r.rb, c: r.L }) : cmS(r.ra) + " " + cmS(r.rb) + " " + cmS(r.L); },
  msg: function (r, id, kind, j) {
    var sl = { a: r.ra, b: r.rb, c: r.L }, w = S.w;
    if (kind === "right") {
      if (id === "base") return tr("mBase", { a: r.L });
      if (id === "set") return tr("rSet", sl);
      if (id === "arcs") return tr(r.need === 2 ? "rArcs2" : "rArcs");
      if (id === "vertex") return tr("rVertex", { a: r.L, b: r.ra, c: r.rb });
      if (id === "vtx2") return tr("rVtx2");
      if (id === "flip") return tr(w.fl === 0 && w.tu === 1 ? "mLandTurn" : r.steps[r.steps.length - 1] === "flip" ? "rFlip" : "rFlipOn");
      if (id === "try") return tr("rTry");
      if (id === "grow") return tr("rGrow", { a: r.ra, b: r.rbEnd, c: r.L });
      return tr({ pHow: "rHow", pKind: "rKind", pWhy: "rWhy", pTwin: "rTwin" }[r.pick[0]], sl);
    }
    if (kind === "ans") {
      var ak = { base: "ansBase", set: "ansSet", arcs: "ansArcs", vertex: "ansVertex", vtx2: "ansVtx2", flip: "ansFlip", grow: "ansGrow", "try": "rTry" }[id];
      return tr(ak || "ansPick");
    }
    if (id === "base") return tr("mWrong", { a: stkOf(r, w)[w.bi].len, b: r.L });
    if (id === "set") return tr("missSet", { a: r.ra, b: r.rb });
    if (id === "arcs") return tr(j && j.k === "arcs2" ? "missArcs2" : "missArcs1");
    if (id === "grow") return tr("missGrow");
    if (id === "flip") return tr("mCrook");
    return tr("missPick");
  },
  hints: function (r, id) {
    var sl = { a: r.ra, b: r.rb, c: r.L };
    if (id === "base") return [tr("hBs1"), tr("hBs2", sl), tr("mDrop")];
    if (id === "arcs") return [tr("hAr1"), tr("hAr2"), tr("hAr3")];
    if (id === "try") return [tr("hTr1"), tr("hTr2"), tr("hTr3", sl)];
    if (id === "vertex") return [tr("hVx1"), tr("hVx2"), tr("mNoCross")];
    if (id === "vtx2") return [tr("hV21"), tr("hV22"), tr("hV23")];
    if (id === "flip") return [tr("hFl1"), tr("hFl2"), tr("hFl3")];
    if (id === "set") return [tr("hSt1"), tr("hSt2", sl), tr("hSt3", sl)];
    if (id === "grow") return [tr("hGr1"), tr("hGr2"), tr("hGr3", sl)];
    return ({ pHow: [tr("hHw1"), tr("hHw2"), tr("hHw3")], pKind: [tr("hKd1"), tr("hKd2"), tr("hKd3")], pWhy: [tr("hWy1"), tr("hWy2"), tr("hWy3", sl)], pTwin: [tr("hTw1"), tr("hTw2"), tr("hTw3")] })[r.pick[0]];
  },
  working: function () { return [tr("w1"), tr("w2"), tr("w3")]; },
  snap: function (r, w, id) {   /* what a hosting teacher may read: the child's own placements; verdicts (crossings found, copy lands) only after Check */
    var o = { sticksCm: { base: r.L, atA: w.ra, atB: w.rb }, baseLaid: !!w.base, vertexPlaced: w.tk, copyFlipped: !!w.fl, copyTurned: !!w.tu };
    o.crossings = S.closed ? [found(r, w, 0), found(r, w, 1)] : null; o.copyLands = S.closed ? landedCm(r, w) : null; return o;
  },
  solve: function (r, id, w) {
    if (id === "flip") { this.reveal(r, id, w); return; }
    if (id !== "pick") this.reveal(r, id, w);
  },
  wrong: function (r, id, w) {
    if (id === "base") { w.base = 1; w.bi = 0; }
    if (id === "arcs") { w.a = [50, 60, 55]; w.b = [50, 60, 55]; }
    if (id === "set") { w.ra = r.ra === 1 ? 2 : r.ra - 1; }
    if (id === "grow" || id === "flip") w.touched = true;
  },
  introArt: function (g, x, y, w, h) { var A = [x + w / 2 - 120, y + h / 2 + 50], B = [x + w / 2 + 120, y + h / 2 + 50], c = circleCircle(A, 150, B, 150)[0]; poly(g, [A, B, c], "rgba(31,143,134,.25)", INK, 6); gline(g, A, B, COL.base, 14); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), G = LAY, r = roundOf(), n, u, d, rad;
    if (!G) return;
    if (kind === "down") fresh();
    if (id === "base") {
      if (kind === "down" && name.indexOf("stk") === 0) { n = +name.slice(3); u = stkPos(G, n); w.dg = { n: n, ox: x - u[0], oy: y - u[1], x: u[0], y: u[1] }; }
      else if (kind === "move" && w.dg) { w.dg.x = x - w.dg.ox; w.dg.y = y - w.dg.oy; }
      else if ((kind === "up" || kind === "cancel") && w.dg) { n = w.dg.n; u = [w.dg.x, w.dg.y]; w.dg = null; if (kind === "up") dropStick(n, moved ? u : null); }
    } else if (id === "arcs" || id === "try" || id === "grow") {
      if (kind === "down" && (name === "pa" || name === "pb")) { w.drag = name; w.act = name; w.mode = id === "grow" && name === "pb" ? "" : "swing"; w.str = { p: [x, y], u: unitP(subP(pencilPos(G, w, name), name === "pa" ? G.A : G.B)), len: w.rb }; }
      else if (kind === "move" && w.drag && w.a && w.b) {
        if (!w.mode && dist([x, y], w.str.p) > 22) {   /* one handle, two verbs: a pull along the stick lengthens it, a sweep sideways swings it */
          d = subP([x, y], w.str.p); rad = dotP(d, w.str.u); w.mode = Math.abs(rad) > Math.hypot(d[0] - rad * w.str.u[0], d[1] - rad * w.str.u[1]) ? "len" : "swing";
        }
        if (w.mode === "len") stretch(w, G, r, x, y); else if (w.mode === "swing") swing(w, G, w.drag, x, y);
      } else if (kind === "up" || kind === "cancel") { w.drag = null; w.mode = ""; w.str = null; }
    } else if (id === "set") {
      if (kind === "down" && (name === "sa" || name === "sb")) w.str = { n: name, p: [x, y], u: polar([0, 0], 1, SDIR[name]), len: name === "sa" ? w.ra : w.rb };
      else if (kind === "move" && w.str) setLen(w, G, r, x, y);
      else if (kind === "up" || kind === "cancel") w.str = null;
    } else if (id === "vertex" || id === "vtx2") {
      if (kind === "down" && name.indexOf("tk") === 0) w.dg = { n: name.slice(2), x: x, y: y };
      else if (kind === "move" && w.dg) { w.dg.x = x; w.dg.y = y; }
      else if ((kind === "up" || kind === "cancel") && w.dg) { n = w.dg.n; w.dg = null; if (kind === "up" && moved) placeTok(n, x, y); else if (kind === "up") say(tr("mNoCross"), "info"); }
      else if (kind === "up" && !moved && name === "") { n = w.tk.C < 0 ? "C" : id === "vtx2" && w.tk.D < 0 ? "D" : null; if (n) placeTok(n, x, y); }
    }
  },
  draw: function (g, bw, bh, sd) {
    var r = roundOf(), w = S.w, id = stepId(), G = G1(r, w, bw, bh, id), pk = isPick(id), k = G.k, i, A = G.A, B = G.B, stk = stkOf(r, w);
    LAY = G;
    var ink = id === "arcs" || id === "try" || id === "grow";
    if (ink && (!w.a || !w.b)) initInk(G, w);
    var cp = el("clipPath", { id: "clipS" }, sd); el("rect", { x: G.sx, y: G.sy, width: G.sw, height: G.sh, rx: 12 }, cp);
    paperSheet(g, G.sx, G.sy, G.sw, G.sh);
    legend(g, G, w, r);
    /* the base: the dashed slot until a stick is laid on it (only the first round lays it; Check says whether it was the right stick) */
    var lb = w.base ? (id === "base" ? stk[w.bi] : { len: r.L, col: COL.base }) : null;
    if (!lb || lb.len < r.L) gline(g, A, B, "#9AA7B8", 6, "4 14");
    if (lb) gline(g, A, [A[0] + lb.len * k, A[1]], lb.col, 16);
    /* inked arcs */
    if (w.a || w.b) {
      var ig = grp(g, { "clip-path": "url(#clipS)" });
      if (w.a && span(w.a) > 0.3) el("path", { d: arcXY(A, w.ra * k, -w.a[1], -w.a[0]), fill: "none", stroke: COL.a, "stroke-width": 7, "stroke-linecap": "round" }, ig);
      if (w.b && span(w.b) > 0.3) el("path", { d: arcXY(B, w.rb * k, 180 + w.b[0], 180 + w.b[1]), fill: "none", stroke: COL.b, "stroke-width": 7, "stroke-linecap": "round" }, ig);
    }
    /* the triangles; the green "it lands" outline appears only once the flip step is over */
    var C1 = w.tk.C >= 0 ? G.cr[w.tk.C] : null, D1 = w.tk.D >= 0 ? G.cr[w.tk.D] : null, both = !!(C1 && D1), ok = false;
    if (C1) { ok = (S.closed || id !== "flip") && landedCm(r, w) && !(w.t0 && now() - w.t0 < ANIM_MS); }
    if (C1) { if (ok) poly(g, [A, B, C1], "none", C.good, 14); poly(g, [A, B, C1], "rgba(31,143,134,.22)", INK, 6); }
    var cpy = null;
    if (D1) { cpy = [A, B, D1].map(function (p) { return copyXf(G, w, p); }); poly(g, cpy, "rgba(196,132,29,.30)", COL.copy, 6, ok ? null : "16 10"); }
    if (C1 && id !== "flip") sideChips(g, G, [A, B, C1], both);
    else if (C1) sideChips(g, G, [A, B, C1], true);
    if (D1 && !C1) sideChips(g, G, [A, B, D1], false);
    else if (D1 && id === "vtx2") sideChips(g, G, [A, B, D1], true, true);
    if (C1 && r.ra === r.rb && w.base) { equalTicks(g, A, C1, 1, C.accentDark); equalTicks(g, B, C1, 1, C.accentDark); }
    if (!C1 && !D1 && w.base && !ink && id !== "set" && (!lb || lb.len === r.L)) chip(g, G.M[0], A[1] + 46, cmS(r.L), { size: "micro" });
    /* the points */
    var up = function (p) { return p[1] < G.cy; };
    pointDot(g, A, "A", { dx: -26, dy: 11, anchor: "end" }); pointDot(g, B, "B", { dx: 26, dy: 11 });
    if (C1) pointDot(g, C1, "C", { dx: 26, dy: up(C1) ? -12 : 44 });
    if (D1) { var Dp = cpy[2]; if (!C1 || dist(Dp, C1) > 60) pointDot(g, Dp, "D", { dx: 26, dy: up(Dp) ? -12 : 44, fill: COL.copy, ink: C.warmDark }); }
    /* the sticks / compass while the child is swinging them */
    if (ink) {
      var act = w.act || "pa", oth = act === "pa" ? "pb" : "pa";
      stickDraw(g, G, w, oth, false, act === "pa" ? A : B); stickDraw(g, G, w, act, true, act === "pa" ? B : A);
      [["pa", w.ra], ["pb", w.rb]].forEach(function (s) { var m = midP(s[0] === "pa" ? A : B, pencilPos(G, w, s[0])); chip(g, m[0], m[1], cmS(s[1]), { size: "micro", fill: "#fff", stroke: s[0] === "pa" ? COL.a : COL.b }); });
    }
    if (id === "set") {
      [["sa", A, COL.a], ["sb", B, COL.b]].forEach(function (s) {
        var Q = polar(s[1], (s[0] === "sa" ? w.ra : w.rb) * k, SDIR[s[0]]); gline(g, s[1], Q, "#fff", 18); gline(g, s[1], Q, s[2], 11);
        el("circle", { cx: s[1][0], cy: s[1][1], r: 13, fill: "#fff", stroke: INK, "stroke-width": 4 }, g);
      });
    }
    /* the sticks lying on the sheet (first round): the one being dragged leaves a dashed outline behind and follows the finger at full size */
    if (id === "base") {
      stk.forEach(function (s, j) {
        var P = stkPos(G, j), x0 = P[0] - s.len * k / 2, gone = (w.dg && w.dg.n === j) || (w.base && w.bi === j);
        if (gone) el("rect", { x: x0 - 14, y: P[1] - 20, width: s.len * k + 28, height: 40, rx: 20, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "5 9" }, g);
        else { gline(g, [x0, P[1]], [x0 + s.len * k, P[1]], "#fff", 24); gline(g, [x0, P[1]], [x0 + s.len * k, P[1]], s.col, 16); chip(g, P[0], P[1], cmS(s.len), { size: "micro", stroke: s.col }); }
      });
      if (w.dg) { var ds = stk[w.dg.n], dx0 = w.dg.x - ds.len * k / 2; gline(g, [dx0, w.dg.y], [dx0 + ds.len * k, w.dg.y], "#fff", 24); gline(g, [dx0, w.dg.y], [dx0 + ds.len * k, w.dg.y], ds.col, 16); chip(g, w.dg.x, w.dg.y, cmS(ds.len), { size: "micro", stroke: ds.col }); }
    }
    if (pk && S.closed && r.pick[0] === "pWhy") chip(g, G.M[0], A[1] - 70, w.ra + " + " + w.rb + " = " + (w.ra + w.rb) + " < " + r.L, { size: "label", fill: C.goodPale, stroke: C.good });
    if (id === "flip") rail(g, G, w);
    /* handles LAST, so nothing drawn after them can swallow a press */
    if (ink && !S.closed) {   /* the pencil just swung is drawn first, so where the two meet the OTHER one takes the press */
      var ho = w.act === "pb" ? ["pb", "pa"] : ["pa", "pb"];
      ho.forEach(function (n) { var P = n === "pa" ? A : B, Q = pencilPos(G, w, n), an = angOf(P, Q); penKnob(g, Q, n, n === "pa" ? COL.a : COL.b, an + 90, id === "grow" && n === "pb" ? an : null); });
    }
    if (id === "set") [["sa", A, w.ra, COL.a], ["sb", B, w.rb, COL.b]].forEach(function (s) {
      var Q = polar(s[1], s[2] * k, SDIR[s[0]]); if (S.closed) chip(g, Q[0], Q[1], cmS(s[2]), { size: "micro", stroke: s[3] }); else endPill(g, s[0], Q, s[3], cmS(s[2]));
    });
    if (id === "base" && !S.closed) stk.forEach(function (s, j) {
      if (w.base && w.bi === j) return;
      var P = stkPos(G, j), hh = grp(g, { "data-drag": "stk" + j }); el("rect", { x: P[0] - s.len * k / 2 - 12, y: P[1] - 54, width: s.len * k + 24, height: 108, rx: 20, fill: "transparent" }, hh);
    });
    if ((id === "vertex" || id === "vtx2") && !S.closed) ["D", "C"].forEach(function (n) {
      if (n === "D" && id === "vertex") return;
      var dg = w.dg && w.dg.n === n, p = dg ? [w.dg.x, w.dg.y] : tokHome(G, n);
      if (w.tk[n] < 0 || dg) tokenDraw(g, p, n);
    });
  },
  geo: function () {
    var G = LAY, w = S.w, o = { A: G.A, B: G.B, M: G.M, k: G.k, cr: G.cr, stk: [0, 1, 2].map(function (i) { return stkPos(G, i); }), tokC: tokHome(G, "C"), tokD: tokHome(G, "D"), eA: G.eA, eB: G.eB, limA: G.limA, limB: G.limB,
      sa: polar(G.A, w.ra * G.k, SDIR.sa), sb: polar(G.B, w.rb * G.k, SDIR.sb) };
    if (w.a && w.b) { o.pa = pencilPos(G, w, "pa"); o.pb = pencilPos(G, w, "pb"); }
    return o;
  },
  onChoose: function () { fresh(); },   /* the first tap on an answer replaces the previous step's praise too */
  pillKeys: { sayBase: { a: 8 }, sayArcs: 0, sayVertex: 0, sayVtx2: 0, sayFlip: 0, saySet: 0, sayTry: 0, sayGrow: 0, sayPick: 0, mBase: { a: 8 }, mWrong: { a: 6, b: 8 }, mLaidN: { a: 6 }, mDrop: 0, mPlace: { n: "C", a: 6, b: 4 }, mNoCross: 0, mLandTurn: 0, mCrook: 0,
    rSet: { a: 5, b: 6 }, rArcs: 0, rArcs2: 0, rVertex: { a: 8, b: 6, c: 4 }, rVtx2: 0, rFlip: 0, rFlipOn: 0, rTry: 0, rGrow: { a: 2, b: 8, c: 9 }, rHow: 0, rKind: 0, rWhy: { a: 2, b: 3, c: 9 }, rTwin: 0,
    missSet: { a: 5, b: 6 }, missArcs1: 0, missArcs2: 0, missGrow: 0, missPick: 0, ansBase: 0, ansSet: 0, ansArcs: 0, ansVertex: 0, ansVtx2: 0, ansFlip: 0, ansGrow: 0, ansPick: 0,
    hBs1: 0, hBs2: { a: 8 }, hAr1: 0, hAr2: 0, hAr3: 0, hVx1: 0, hVx2: 0, hV21: 0, hV22: 0, hV23: 0, hFl1: 0, hFl2: 0, hFl3: 0, hSt1: 0, hSt2: { a: 5 }, hSt3: { b: 6 }, hTr1: 0, hTr2: 0, hTr3: { a: 2, b: 3 }, hGr1: 0, hGr2: 0, hGr3: { a: 2, c: 9 }, hHw1: 0, hHw2: 0, hHw3: 0, hKd1: 0, hKd2: 0, hKd3: 0, hWy1: 0, hWy2: 0, hWy3: { a: 2, b: 3, c: 9 }, hTw1: 0, hTw2: 0, hTw3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "three_sticks" });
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
