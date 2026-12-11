// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch2_viral_newtools/class8_ch2_code_lock_counter.html ("Code Lock Counter", M3.S12.T12.C81.2D1; the HTML's own id was class8_ch2_code_lock_counter).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S12.T12.C81.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Code Lock Counter board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Code Lock Counter"></svg>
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
/* Code Lock Counter · M3.S12.T12.C81.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 14 Area.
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
var TOOL_ID = "M3.S12.T12.C81.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch2:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Code Lock Counter
// KEY: code_lock_counter
// PICS: hero_lock

/* NCERT Ganita Prakash Grade 8 ch 2 "Power Play": how many combinations? (plan v34, slot C59, six cards).
   Learning object: a COMBINATION LOCK whose slots the child sets (digits 10, letters 26, either 36) and a TREE OF CHOICES that opens under it one
   slot at a time. Each opened slot shows the count before it and the count after it; equal slots are grouped and written as one power. The child
   predicts the count BEFORE the last slot opens. Misconception M_COMB_ADD: "Try adding" draws the sum of the choices beside the product. */
Object.assign(STR, {
  title: ["Code Lock Counter", "कोड लॉक काउंटर", "કોડ લૉક કાઉન્ટર"],
  blurb: ["Set the slots. Predict. Open the tree. Count the codes.", "स्लॉट लगाओ। अंदाज़ा लगाओ। पेड़ खोलो। कोड गिनो।", "સ્લોટ ગોઠવો. અંદાજ લગાવો. વૃક્ષ ખોલો. કોડ ગણો."],
  finishTitle: ["Codes counted by multiplying", "गुणा करके कोड गिने", "ગુણાકારથી કોડ ગણ્યા"],
  sShirts: ["shirts", "कमीज़ें", "શર્ટ"], sTrousers: ["trousers", "पैंट", "પેન્ટ"], sShoes: ["shoes", "जूते", "જૂતાં"],
  /* controls */
  cOpen: ["Open next slot", "अगला स्लॉट खोलो", "આગળનો સ્લોટ ખોલો"], cTry: ["Try adding", "जोड़कर देखो", "સરવાળો કરી જુઓ"],
  cDig: ["Digit slot", "अंक स्लॉट", "અંક સ્લોટ"], cLet: ["Letter slot", "अक्षर स्लॉट", "અક્ષર સ્લોટ"], cEit: ["Letter or digit", "अक्षर या अंक", "અક્ષર કે અંક"],
  lAdd: ["Add", "जोड़", "સરવાળો"], lMul: ["Multiply", "गुणा", "ગુણાકાર"],
  pw: ["{b} to the power {e}", "{b} की घात {e}", "{b} ની ઘાત {e}"],
  pD: ["{n} digit slots", "{n} अंक स्लॉट", "{n} અંક સ્લોટ"], pL: ["{n} letter slots", "{n} अक्षर स्लॉट", "{n} અક્ષર સ્લોટ"],
  pX: ["{n} letter-or-digit slots", "{n} अक्षर-या-अंक स्लॉट", "{n} અક્ષર-કે-અંક સ્લોટ"],
  /* task card */
  tOpen: ["Open the shirts slot, then the trousers slot.", "पहले कमीज़ों का स्लॉट खोलो, फिर पैंट का।", "પહેલાં શર્ટનો સ્લોટ ખોલો, પછી પેન્ટનો."],
  tBuild: ["Build a lock: {p}.", "ताला बनाओ: {p}।", "તાળું બનાવો: {p}."],
  tAdd: ["A 5 digit lock. Add one more digit slot.", "5 अंक का ताला। एक और अंक स्लॉट जोड़ो।", "5 અંકનું તાળું. એક વધુ અંક સ્લોટ ઉમેરો."],
  tOut: ["Predict: how many outfits once shoes open?", "अंदाज़ा लगाओ: जूते खुलने पर कितनी पोशाकें?", "અંદાજ લગાવો: જૂતાં ખુલે ત્યારે કેટલા પોશાક?"],
  tCodes: ["Predict: how many codes when the last slot opens?", "अंदाज़ा लगाओ: आख़िरी स्लॉट खुलने पर कितने कोड?", "અંદાજ લગાવો: છેલ્લો સ્લોટ ખુલે ત્યારે કેટલા કોડ?"],
  tPow10: ["Predict the codes as 10 to the power what?", "कोड 10 की कौन-सी घात होंगे? अंदाज़ा लगाओ।", "કોડ 10 ની કઈ ઘાત હશે? અંદાજ લગાવો."],
  tPow: ["Predict the codes as a power: base and exponent.", "कोड को घात में लिखो: आधार और घातांक।", "કોડને ઘાતમાં લખો: આધાર અને ઘાતાંક."],
  tFac: ["The new slot opens. Codes grow by what factor?", "नया स्लॉट खुलता है। कोड कितने गुना बढ़ेंगे?", "નવો સ્લોટ ખુલે છે. કોડ કેટલા ગણા વધશે?"],
  q1: ["Adding gives {s}. The tree has {p}. Which is right?", "जोड़ने पर {s}। पेड़ में {p}। कौन-सा सही है?", "સરવાળાથી {s}. વૃક્ષમાં {p}. કયું સાચું?"],
  q2: ["In 10 to the power {e}, what does the {e} count?", "10 की घात {e} में {e} क्या गिनता है?", "10 ની ઘાત {e} માં {e} શું ગણે છે?"],
  q3: ["Which gives the codes of 3 letter slots?", "3 अक्षर स्लॉट के कोड कौन-सा देता है?", "3 અક્ષર સ્લોટના કોડ કયું આપે?"],
  q4: ["The 2 digit slots give {a} codes. And 2 letter slots?", "2 अंक स्लॉट से {a} कोड। 2 अक्षर स्लॉट से?", "2 અંક સ્લોટથી {a} કોડ. 2 અક્ષર સ્લોટથી?"],
  q5: ["Why does each slot have 36 choices?", "हर स्लॉट में 36 विकल्प क्यों हैं?", "દરેક સ્લોટમાં 36 વિકલ્પ કેમ છે?"],
  q6: ["How many codes does the new 6 slot lock have?", "नए 6 स्लॉट वाले ताले के कितने कोड हैं?", "નવા 6 સ્લોટવાળા તાળાના કેટલા કોડ છે?"],
  oMulN: ["Multiply: {p}", "गुणा: {p}", "ગુણાકાર: {p}"], oAddN: ["Add: {s}", "जोड़: {s}", "સરવાળો: {s}"], oBoth: ["Both are right", "दोनों सही हैं", "બંને સાચા છે"],
  oSl: ["Slots in the lock", "ताले के स्लॉट", "તાળાના સ્લોટ"], oChs: ["Choices in a slot", "एक स्लॉट के विकल्प", "એક સ્લોટના વિકલ્પ"], oCds: ["All the codes", "सभी कोड", "બધા કોડ"],
  oPlus: ["Digits plus letters", "अंक और अक्षर जोड़कर", "અંક વત્તા અક્ષર"],
  /* the pill: what to do */
  sOpen: ["Open the slots, one at a time.", "स्लॉट एक-एक करके खोलो।", "સ્લોટ એક પછી એક ખોલો."],
  sBuild: ["Pick a slot type. Watch the tree grow.", "स्लॉट चुनो। पेड़ को बढ़ते देखो।", "સ્લોટ પસંદ કરો. વૃક્ષને વધતું જુઓ."],
  sType: ["Predict first. Then the tree opens.", "पहले अंदाज़ा लगाओ। फिर पेड़ खुलेगा।", "પહેલાં અંદાજ લગાવો. પછી વૃક્ષ ખુલશે."],
  sPick: ["Look at the tree. Pick an answer.", "पेड़ को देखो। उत्तर चुनो।", "વૃક્ષ જુઓ. જવાબ પસંદ કરો."],
  /* the pill: what happened */
  mOpen: ["{b} × {c} = {a} so far", "{b} × {c} = {a} अब तक", "{b} × {c} = {a} અત્યાર સુધી"],
  mLast: ["Last slot added. Now predict!", "आख़िरी स्लॉट लग गया। अब अंदाज़ा लगाओ!", "છેલ્લો સ્લોટ લાગ્યો. હવે અંદાજ લગાવો!"],
  mEnough: ["Enough! Press Check.", "बस! अब जाँचें दबाओ।", "બસ! હવે તપાસો દબાવો."],
  mFull: ["All the slots are in.", "सारे स्लॉट लग गए।", "બધા સ્લોટ લાગી ગયા."],
  mSum: ["Adding gives {s}. Multiplying gives {p}.", "जोड़ने पर {s}। गुणा करने पर {p}।", "સરવાળાથી {s}. ગુણાકારથી {p}."],
  rO: ["Good. Now predict the last slot!", "बढ़िया। अब आख़िरी का अंदाज़ा लगाओ!", "સરસ. હવે છેલ્લાનો અંદાજ લગાવો!"],
  rB: ["The lock is built. Predict next!", "ताला बन गया। अब अंदाज़ा लगाओ!", "તાળું બની ગયું. હવે અંદાજ લગાવો!"],
  rAdd: ["Six slots now. Predict the growth!", "अब छह स्लॉट हैं। बढ़त का अंदाज़ा लगाओ!", "હવે છ સ્લોટ છે. વધારાનો અંદાજ લગાવો!"],
  rNum: ["{e} = {p}. The tree agrees!", "{e} = {p}। पेड़ भी सहमत!", "{e} = {p}. વૃક્ષ પણ સહમત!"],
  rPow: ["{b} to the power {e} = {p}!", "{b} की घात {e} = {p}!", "{b} ની ઘાત {e} = {p}!"],
  rFac: ["Yes! The codes grow {f} times.", "हाँ! कोड {f} गुना बढ़ते हैं।", "હા! કોડ {f} ગણા વધે છે."],
  rK1: ["Yes! Choices multiply: {e} = {p}.", "हाँ! विकल्प गुणा होते हैं: {e} = {p}।", "હા! વિકલ્પો ગુણાય છે: {e} = {p}."],
  rK2: ["Yes! {n} slots with {c} choices each.", "हाँ! {n} स्लॉट, हर एक में {c} विकल्प।", "હા! {n} સ્લોટ, દરેકમાં {c} વિકલ્પ."],
  rK3: ["Yes! Each slot multiplies by 26.", "हाँ! हर स्लॉट 26 से गुणा करता है।", "હા! દરેક સ્લોટ 26 વડે ગુણે છે."],
  rK4: ["Yes! 26 × 26 = {b} for the letters.", "हाँ! अक्षरों के लिए 26 × 26 = {b}।", "હા! અક્ષરો માટે 26 × 26 = {b}."],
  rK5: ["Yes! 10 digits + 26 letters = 36.", "हाँ! 10 अंक + 26 अक्षर = 36।", "હા! 10 અંક + 26 અક્ષર = 36."],
  rK6: ["Yes! {f} × {a} = {p} codes.", "हाँ! {f} × {a} = {p} कोड।", "હા! {f} × {a} = {p} કોડ."],
  mB: ["Check the kind of each slot.", "हर स्लॉट का प्रकार जाँचो।", "દરેક સ્લોટનો પ્રકાર તપાસો."],
  mAddX: ["The new slot must be a digit slot.", "नया स्लॉट अंक का होना चाहिए।", "નવો સ્લોટ અંકનો હોવો જોઈએ."],
  mT: ["Not yet. Multiply slot by slot.", "अभी नहीं। स्लॉट-दर-स्लॉट गुणा करो।", "હજી નહીં. સ્લોટ પ્રમાણે ગુણાકાર કરો."],
  mTs: ["That is the sum. Multiply instead!", "यह जोड़ है। गुणा करो!", "આ સરવાળો છે. ગુણાકાર કરો!"],
  mTp: ["Count the slots with the same choices.", "समान विकल्प वाले स्लॉट गिनो।", "સરખા વિકલ્પવાળા સ્લોટ ગણો."],
  mTf: ["Same value! Write it from the slots.", "मान वही है! स्लॉट से लिखो।", "કિંમત એ જ! સ્લોટ પરથી લખો."],
  mTfac: ["How many choices does the new slot have?", "नए स्लॉट में कितने विकल्प हैं?", "નવા સ્લોટમાં કેટલા વિકલ્પ છે?"],
  mK: ["Look at the tree again.", "पेड़ को फिर देखो।", "વૃક્ષને ફરી જુઓ."],
  mKadd: ["Adding gives {s}. The tree has {p}.", "जोड़ने पर {s}। पेड़ में {p}।", "સરવાળાથી {s}. વૃક્ષમાં {p}."],
  aO: ["These slots are now open.", "ये स्लॉट अब खुल गए हैं।", "આ સ્લોટ હવે ખુલ્યા છે."],
  aB: ["Here is the lock that was asked for.", "यह रहा माँगा गया ताला।", "આ રહ્યું માગેલું તાળું."],
  aNum: ["The tree shows {e} = {p}.", "पेड़ में {e} = {p}।", "વૃક્ષમાં {e} = {p}."],
  aPow: ["It is {b} to the power {e} = {p}.", "यह {b} की घात {e} = {p} है।", "આ {b} ની ઘાત {e} = {p} છે."],
  aFac: ["Codes grow {f} times: {a} to {b}.", "कोड {f} गुना: {a} से {b}।", "કોડ {f} ગણા: {a} થી {b}."],
  aPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting, strategic, specific */
  hO1: ["How many choices does each slot have?", "हर स्लॉट में कितने विकल्प हैं?", "દરેક સ્લોટમાં કેટલા વિકલ્પ છે?"],
  hO2: ["Opening a slot multiplies by its choices.", "स्लॉट खोलने पर विकल्पों से गुणा होता है।", "સ્લોટ ખોલતાં તેના વિકલ્પોથી ગુણાકાર થાય છે."],
  hO3: ["Shirts: 1 × 5. Then trousers: 5 × 4.", "कमीज़ें: 1 × 5। फिर पैंट: 5 × 4।", "શર્ટ: 1 × 5. પછી પેન્ટ: 5 × 4."],
  hB1: ["How many slots? What can each hold?", "कितने स्लॉट? हर एक में क्या आता है?", "કેટલા સ્લોટ? દરેકમાં શું આવે?"],
  hB2: ["Digits 0–9: 10 choices. Letters A–Z: 26.", "अंक 0–9: 10 विकल्प। अक्षर A–Z: 26।", "અંક 0–9: 10 વિકલ્પ. અક્ષર A–Z: 26."],
  hB3: ["Add: {p}.", "जोड़ो: {p}।", "ઉમેરો: {p}."],
  hT2: ["Each choice pairs with all the next ones.", "हर विकल्प अगले सभी विकल्पों से जुड़ता है।", "દરેક વિકલ્પ આગળના બધા સાથે જોડાય છે."],
  hT3: ["Multiply: {e}.", "गुणा करो: {e}।", "ગુણાકાર કરો: {e}."],
  hT3p: ["{e}. Same slots make a power.", "{e}। समान स्लॉट घात बनाते हैं।", "{e}. સરખા સ્લોટ ઘાત બનાવે છે."],
  hF1: ["Think of one more digit slot.", "एक और अंक स्लॉट के बारे में सोचो।", "એક વધુ અંક સ્લોટ વિશે વિચારો."],
  hF2: ["Each old code pairs with every new digit.", "हर पुराना कोड हर नए अंक से जुड़ता है।", "દરેક જૂનો કોડ દરેક નવા અંક સાથે જોડાય છે."],
  hF3: ["The new slot multiplies the codes by 10.", "नया स्लॉट कोड को 10 से गुणा करता है।", "નવો સ્લોટ કોડને 10 વડે ગુણે છે."],
  hK1: ["Look at the tree and its counts.", "पेड़ और उसकी गिनती देखो।", "વૃક્ષ અને તેની ગણતરી જુઓ."],
  hK2: ["Each slot multiplies by its choices.", "हर स्लॉट अपने विकल्पों से गुणा करता है।", "દરેક સ્લોટ પોતાના વિકલ્પોથી ગુણે છે."],
  hK3: ["Compare {s} with the {p} in the tree.", "{s} की तुलना पेड़ के {p} से करो।", "{s} ની સરખામણી વૃક્ષના {p} સાથે કરો."],
  hK4: ["Count the slots in the lock.", "ताले के स्लॉट गिनो।", "તાળાના સ્લોટ ગણો."],
  hK5: ["Three slots: multiply 26 three times.", "तीन स्लॉट: 26 को तीन बार गुणा करो।", "ત્રણ સ્લોટ: 26 ને ત્રણ વાર ગુણો."],
  hK6: ["Multiply 26 by 26 for the letters.", "अक्षरों के लिए 26 × 26 करो।", "અક્ષરો માટે 26 × 26 કરો."],
  hK7: ["Digits and letters together.", "अंक और अक्षर साथ में।", "અંક અને અક્ષર સાથે."],
  hK8: ["The new slot multiplies by 10.", "नया स्लॉट 10 से गुणा करता है।", "નવો સ્લોટ 10 વડે ગુણે છે."],
  w1: ["Each slot multiplies the codes by its choices.", "हर स्लॉट कोड को अपने विकल्पों से गुणा करता है।", "દરેક સ્લોટ કોડને પોતાના વિકલ્પોથી ગુણે છે."],
  w2: ["Equal slots are written as one power.", "समान स्लॉट एक घात के रूप में लिखे जाते हैं।", "સરખા સ્લોટ એક ઘાત તરીકે લખાય છે."]
});

var CH = { d: 10, l: 26, x: 36 }, KLAB = { d: "0–9", l: "A–Z", x: "A–Z 0–9" };
var SHOP = [{ k: "s", c: 5, nm: "sShirts" }, { k: "s", c: 4, nm: "sTrousers" }, { k: "s", c: 2, nm: "sShoes" }];
var RR = [
  { shop: true, tgt: SHOP, steps: ["open", "type", "pick"], mode: "num", pick: "p1" },
  { tgt: ["d", "d", "d", "d"], steps: ["build", "type", "pick"], mode: "pow", base: 10, group: true, pick: "p2" },
  { tgt: ["l", "l", "l"], steps: ["build", "type", "pick"], mode: "num", group: true, pick: "p3" },
  { tgt: ["d", "d", "l", "l"], steps: ["build", "pick", "type"], mode: "num", group: true, pick: "p4" },
  { tgt: ["x", "x", "x"], steps: ["build", "type", "pick"], mode: "pow", group: true, pick: "p5" },
  { start: ["d", "d", "d", "d", "d"], tgt: ["d", "d", "d", "d", "d", "d"], steps: ["add", "type", "pick"], mode: "num", factor: true, group: true, pick: "p6" }
];
var PICKN = { p1: 1, p2: 2, p3: 3, p4: 4, p5: 5, p6: 6 };

/* ---- the numbers: everything shown is computed from the slots (integers, exact far below 2^53) ---- */
function nOf(r) { return r.tgt.length; }
function tgtList(r) { return r.shop ? r.tgt : r.tgt.map(function (k) { return { k: k, c: CH[k] }; }); }
function slotAt(r, w, i) { return r.shop ? r.tgt[i] : { k: w.sl[i], c: CH[w.sl[i]] }; }
function cumOf(list, upto) { var p = 1, i; for (i = 0; i < upto; i++) p *= list[i].c; return p; }
function totalOf(r) { var l = tgtList(r); return cumOf(l, l.length); }
function sumOf(r) { return tgtList(r).reduce(function (a, s) { return a + s.c; }, 0); }
function exprOf(list) { return list.map(function (s) { return s.c; }).join(" × "); }
function runsOf(list) { var out = [], i; for (i = 0; i < list.length; i++) { var l = out[out.length - 1]; if (l && l.c === list[i].c && !list[i].nm) l.to = i; else out.push({ c: list[i].c, from: i, to: i }); } return out; }
function groupsOf(list) { var out = []; list.forEach(function (s) { var g = out.filter(function (x) { return x.c === s.c; })[0]; if (g) g.e++; else out.push({ c: s.c, e: 1 }); }); return out; }
function powWords(list) { return groupsOf(list).map(function (g) { return g.e === 1 ? String(g.c) : tr("pw", { b: g.c, e: g.e }); }).join(" × "); }
function partsText(r) {
  var cnt = { d: 0, l: 0, x: 0 }, out = []; r.tgt.forEach(function (k) { cnt[k]++; });
  if (cnt.d) out.push(tr("pD", { n: cnt.d })); if (cnt.l) out.push(tr("pL", { n: cnt.l })); if (cnt.x) out.push(tr("pX", { n: cnt.x })); return out.join(", ");
}
function isBuild(id) { return id === "build" || id === "add"; }
function finOf(r) { var ti = r.steps.indexOf("type"); return S.si > ti || (S.si === ti && S.closed); }   /* the last slot has opened: the prediction is settled */
function openedOf(r, w, fin) { var n = nOf(r); return fin ? n : Math.min(r.shop ? w.open : w.sl.length, n - 1); }
function facOf(r) { return totalOf(r) / cumOf(tgtList(r), nOf(r) - 1); }
function powSpec(r) { var g = groupsOf(tgtList(r))[0]; return { b: g.c, e: g.e }; }
function listNow(r, w) { var l = [], i; for (i = 0; i < w.sl.length; i++) l.push(slotAt(r, w, i)); return l; }
function pickInfo(r) {
  var l = tgtList(r), T = totalOf(r), s = sumOf(r), a = cumOf(l, 2);
  switch (r.pick) {
    case "p1": return { q: tr("q1", { s: s, p: T }), opts: [tr("oAddN", { s: s }), tr("oMulN", { p: T }), tr("oBoth")], ai: 1 };
    case "p2": return { q: tr("q2", { e: l.length }), opts: [tr("oSl"), tr("oChs"), tr("oCds")], ai: 0 };
    case "p3": return { q: tr("q3"), opts: ["26 + 26 + 26", "26 × 3", "26 × 26 × 26"], ai: 2 };
    case "p4": return { q: tr("q4", { a: a }), opts: ["52", String(T / a), "26"], ai: 1 };
    case "p5": return { q: tr("q5"), opts: [tr("oPlus"), "10 × 26", "26 − 10"], ai: 0 };
    default: return { q: tr("q6"), opts: [String(6 * cumOf(l, 5)), String(cumOf(l, 5) + 10), String(T)], ai: 2 };
  }
}

/* ---- actions ---- */
function openNext() {
  var w = S.w, r = roundOf(), n = nOf(r);
  if (w.open >= n - 1) { sfx.tick(); say(tr("mEnough")); return; }
  w.open++; sfx.pop(); say(tr("mOpen", { b: cumOf(r.tgt, w.open - 1), c: r.tgt[w.open - 1].c, a: cumOf(r.tgt, w.open) }));
}
function addSlot(kind) {
  var w = S.w, r = roundOf(), n = nOf(r);
  if (w.sl.length >= n) { sfx.tick(); say(tr("mFull")); return; }
  w.sl.push(kind); sfx.pop(); var k = w.sl.length, l = listNow(r, w);
  if (k <= n - 1) say(tr("mOpen", { b: cumOf(l, k - 1), c: l[k - 1].c, a: cumOf(l, k) })); else say(tr("mLast"));
}
function undoSlot() { var w = S.w, r = roundOf(); if (w.sl.length > (r.start ? r.start.length : 0)) { w.sl.pop(); sfx.tick(); say(stageSay()); } }
function typeDigit(d) {
  var w = S.w, r = roundOf(); sfx.tick();
  if (r.mode === "num") { if (w.a.length < 7 && !(w.a === "" && d === "0")) w.a += d; return; }
  if (w.act === 0 && !r.base) { if (w.a.length < 2 && !(w.a === "" && d === "0")) w.a += d; if (w.a.length >= 2) w.act = 1; }
  else if (w.b.length < 2 && !(w.b === "" && d === "0")) w.b += d;
}
function backspace() {
  var w = S.w, r = roundOf(); sfx.tick();
  if (r.mode === "num") { w.a = w.a.slice(0, -1); return; }
  if (w.act === 1) { if (w.b === "" && !r.base) { w.act = 0; w.a = w.a.slice(0, -1); } else w.b = w.b.slice(0, -1); } else w.a = w.a.slice(0, -1);
}
function trySum() {
  var w = S.w, r = roundOf(); w.sum = !w.sum; sfx.tick(); R.lastAct = now();
  if (w.sum) say(tr("mSum", { s: sumOf(r), p: totalOf(r) }), "info"); else say(S.closed ? tr("aPick") : stageSay());
  invalidate();
}

/* ---- drawing helpers ---- */
function powTxt(g, base, exp, cx, y, size, fill) {   /* base with a proper raised exponent */
  var es = Math.max(28, Math.round(size * 0.6)), bwid = measure(String(base), size), ew = measure(String(exp), es), x = cx - (bwid + 4 + ew) / 2;
  txt(g, String(base), x, y, { size: "xl", fill: fill }).setAttribute("font-size", size);
  txt(g, String(exp), x + bwid + 4, y - size * 0.44, { size: "label", fill: fill }).setAttribute("font-size", es);
}
function chipW(s) { return Math.max(64, measure(s, T.micro) + 34); }
function arrowH(g, x1, x2, y, col) {
  if (x2 - x1 < 14) return; el("line", { x1: x1, y1: y, x2: x2 - 5, y2: y, stroke: col, "stroke-width": 4, "stroke-linecap": "round" }, g);
  el("path", { d: "M" + (x2 - 14) + " " + (y - 8) + " L" + x2 + " " + y + " L" + (x2 - 14) + " " + (y + 8), fill: "none", stroke: col, "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
}
function padlock(g, cx, cy) {
  el("path", { d: "M" + (cx - 13) + " " + (cy - 4) + " v-10 a13 13 0 0 1 26 0 v10", fill: "none", stroke: C.accentDark, "stroke-width": 6, "stroke-linecap": "round" }, g);
  el("rect", { x: cx - 22, y: cy - 4, width: 44, height: 34, rx: 8, fill: C.accent }, g);
  el("circle", { cx: cx, cy: cy + 11, r: 5, fill: "#fff" }, g); el("rect", { x: cx - 2.5, y: cy + 12, width: 5, height: 10, rx: 2, fill: "#fff" }, g);
}
function keypad(g, bw, py) {
  var x0 = 44, tot = bw - 88, kg = 8, kw = (tot - 10 * kg) / 11, keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "back"];
  keys.forEach(function (key, n) {
    var x = x0 + n * (kw + kg);
    if (key === "back") mkIconBtn(g, "k:back", "delete", x, py, kw, 104, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
      el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
    }, null, backspace, { kind: "ghost" });
    else bbtn(g, "k:" + key, key, x, py, kw, 104, key, function () { typeDigit(key); }, { kind: "ghost", size: "xl" });
  });
}
function drawCompare(g, x, y, wd, ht, list, tot, sum) {   /* the sum of the choices against the product, as two bars */
  card(g, x, y, wd, ht, { flat: true, fill: "#fff" });
  txt(g, list.map(function (s) { return s.c; }).join(" + ") + " = " + sum, x + 30, y + 46, { size: "label", fill: C.ink, maxw: wd - 60, sizes: ["label", "micro"] });
  var rh = clampN((ht - 74) / 2 - 8, 34, 46), lx = x + 30, bx = x + 30 + 200, maxL = wd - 60 - 200 - 190, rows = [["lAdd", sum, C.coral], ["lMul", tot, C.good]], i;
  for (i = 0; i < 2; i++) {
    var by = y + 66 + i * (rh + 10), len = Math.max(10, rows[i][1] / tot * maxL);
    txt(g, tr(rows[i][0]), lx, by + rh / 2 + 11, { size: "micro", fill: C.inkSoft, weight: REG });
    el("rect", { x: bx, y: by, width: len, height: rh, rx: 10, fill: rows[i][2] }, g);
    txt(g, String(rows[i][1]), bx + len + 14, by + rh / 2 + 11, { size: "micro", fill: C.ink });
  }
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { sl: r.shop ? ["s", "s", "s"] : (r.start || []).slice(), open: 0, a: r.base ? String(r.base) : "", b: "", act: r.base ? 1 : 0, sum: false, finAt: 0 }; },
  task: function (r, id) {
    if (id === "open") return tr("tOpen");
    if (id === "build") return tr("tBuild", { p: partsText(r) });
    if (id === "add") return tr("tAdd");
    if (id === "type") return r.shop ? tr("tOut") : r.factor ? tr("tFac") : r.mode === "pow" ? tr(r.base ? "tPow10" : "tPow") : tr("tCodes");
    return pickInfo(r).q;
  },
  say: function (r, id) { return id === "open" ? tr("sOpen") : isBuild(id) ? tr("sBuild") : id === "type" ? tr("sType") : tr("sPick"); },
  ready: function (r, id, w) {
    if (id === "open") return w.open >= nOf(r) - 1;
    if (isBuild(id)) return w.sl.length === nOf(r);
    if (id === "type") return r.mode === "num" ? w.a.length > 0 : (w.a.length > 0 && w.b.length > 0);
    return true;
  },
  judge: function (r, id, w) {
    if (id === "open") return null;
    if (isBuild(id)) return r.tgt.slice().sort().join("") === w.sl.slice().sort().join("") ? null : { kind: "slots" };
    var T = totalOf(r);
    if (r.factor) return +w.a === facOf(r) ? null : { kind: "fac" };
    if (r.mode === "num") { var v = +w.a; return v === T ? null : { kind: v === sumOf(r) ? "sum" : "num" }; }
    var sp = powSpec(r), b = +w.a, e = +w.b;
    if (b === sp.b && e === sp.e) return null;
    return { kind: Math.pow(b, e) === T ? "form" : "pow" };
  },
  reveal: function (r, id, w) {
    if (id === "open") w.open = nOf(r) - 1;
    if (isBuild(id)) w.sl = r.tgt.slice();
    if (id === "type") {
      if (r.mode === "num") w.a = String(r.factor ? facOf(r) : totalOf(r)); else { var sp = powSpec(r); w.a = String(sp.b); w.b = String(sp.e); }
    }
  },
  pick: function (r) { var p = pickInfo(r); return { opts: p.opts, ans: p.opts[p.ai] }; },
  truth: function (r) { return String(r.factor ? facOf(r) : totalOf(r)); },
  msg: function (r, id, kind, j) {
    var T = totalOf(r), l = tgtList(r), e = exprOf(l), pw;
    if (id === "open") return kind === "right" ? tr("rO") : tr("aO");
    if (isBuild(id)) return kind === "right" ? tr(r.start ? "rAdd" : "rB") : kind === "ans" ? tr("aB") : tr(r.start ? "mAddX" : "mB");
    if (id === "type") {
      if (r.factor) { var f = facOf(r); return kind === "right" ? tr("rFac", { f: f }) : kind === "ans" ? tr("aFac", { f: f, a: T / f, b: T }) : tr("mTfac"); }
      if (r.mode === "pow") { pw = powSpec(r); return kind === "right" ? tr("rPow", { b: pw.b, e: pw.e, p: T }) : kind === "ans" ? tr("aPow", { b: pw.b, e: pw.e, p: T }) : tr(j && j.kind === "form" ? "mTf" : "mTp"); }
      return kind === "right" ? tr("rNum", { e: e, p: T }) : kind === "ans" ? tr("aNum", { e: e, p: T }) : tr(j && j.kind === "sum" ? "mTs" : "mT");
    }
    if (kind === "ans") return tr("aPick");
    if (kind === "miss") return r.pick === "p1" ? tr("mKadd", { s: sumOf(r), p: T }) : tr("mK");
    var a = cumOf(l, 2);
    return tr("rK" + PICKN[r.pick], { e: e, p: T, n: l.length, c: l[0].c, a: r.pick === "p6" ? cumOf(l, 5) : a, b: T / a, f: facOf(r) });
  },
  hints: function (r, id) {
    var l = tgtList(r);
    if (id === "open") return [tr("hO1"), tr("hO2"), tr("hO3")];
    if (isBuild(id)) return [tr("hB1"), tr("hB2"), tr("hB3", { p: partsText(r) })];
    if (id === "type") return r.factor ? [tr("hF1"), tr("hF2"), tr("hF3")] : [tr("hO1"), tr("hT2"), tr(r.mode === "pow" ? "hT3p" : "hT3", { e: exprOf(l) })];
    return [tr("hK1"), tr("hK2"), tr(r.pick === "p1" ? "hK3" : "hK" + (PICKN[r.pick] + 2), { s: sumOf(r), p: totalOf(r) })];
  },
  working: function (r) {
    var l = tgtList(r), T = totalOf(r), out = [tr("w1"), exprOf(l) + " = " + T];
    if (r.group) out.push(powWords(l) + " = " + T, tr("w2")); return out;
  },
  snap: function (r, w, id) {
    var fin = finOf(r), op = openedOf(r, w, fin), l = listNow(r, w);
    return { slots: l.map(function (s) { return s.k; }), choicesPerSlot: l.map(function (s) { return s.c; }), codes: l.length ? cumOf(l, Math.min(op, l.length)) : 1,
      prediction: w.b ? w.a + "^" + w.b : w.a, cardIndex: S.i, slotsOpened: op };
  },
  solve: function (r, id, w) { if (id !== "pick" && id !== "pick2") this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (isBuild(id)) { w.sl = r.tgt.slice(); w.sl[w.sl.length - 1] = r.tgt[w.sl.length - 1] === "l" ? "d" : "l"; }
    if (id === "type") { if (r.mode === "num") w.a = "7"; else { w.a = r.base ? String(r.base) : "7"; w.b = "9"; } }
  },
  onStep: function (r, id, w) { var ti = r.steps.indexOf("type"); if (r.steps.indexOf(id) > ti && !w.finAt) w.finAt = now(); },
  introArt: function (g, x, y, w, h) {
    var i, sx = x + w / 2 - 150; padlock(g, x + w / 2, y + 34);
    for (i = 0; i < 3; i++) { el("rect", { x: sx + i * 104, y: y + h / 2 + 10, width: 92, height: 80, rx: 14, fill: "#fff", stroke: C.accent, "stroke-width": 4 }, g); txt(g, "×10", sx + i * 104 + 46, y + h / 2 + 62, { size: "label", anchor: "middle", fill: C.accentDark }); }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), n = nOf(r), fin = finOf(r), op = openedOf(r, w, fin), i, j, k;
    var ctrl = id !== "pick" || fin, top = 40, cy0 = bh - 148, bot = ctrl ? cy0 - 14 : bh - 40, slotH = 88, grpH = r.group ? 66 : 0;
    var rootW = 88, x0 = 44 + rootW, colW = (bw - 44 - x0) / n, rootX = 44 + rootW / 2 - 6, list = listNow(r, w), full = tgtList(r), tot = totalOf(r);
    function cx(c) { return x0 + colW * (c + 0.5); }
    var ty0 = top + slotH + grpH + 12, chipY = bot - 24, dotTop = ty0 + 8, dotBot = chipY - 24 - 10, dotH = Math.max(30, dotBot - dotTop), dotMid = dotTop + dotH / 2;
    var cmp = w.sum && fin;
    /* the lock: a plate with the slots in it */
    el("rect", { x: 44, y: top - 8, width: bw - 88, height: slotH + 16, rx: 24, fill: C.accentPale, stroke: C.accentLight, "stroke-width": 3 }, g);
    padlock(g, rootX, top + slotH / 2 - 16);
    var sw = Math.min(colW - 18, 220);
    for (i = 0; i < n; i++) {
      var built = i < list.length, lit = i < op, X = cx(i);
      if (!built) { el("rect", { x: X - sw / 2, y: top, width: sw, height: slotH, rx: 16, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "10 8" }, g); continue; }
      el("rect", { x: X - sw / 2, y: top, width: sw, height: slotH, rx: 16, fill: lit ? C.goodPale : "#fff", stroke: lit ? C.good : C.accent, "stroke-width": 4 }, g);
      txt(g, "×" + list[i].c, X, top + 30, { size: "label", anchor: "middle", fill: lit ? C.goodDark : C.accentDark });
      txt(g, list[i].nm ? tr(list[i].nm) : KLAB[list[i].k], X, top + 77, { size: "micro", anchor: "middle", fill: C.inkSoft, weight: REG, maxw: sw - 12, sizes: ["micro"] });
    }
    if (cmp) drawCompare(g, 44, top + slotH + 16, bw - 88, bot - (top + slotH + 16), full, tot, sumOf(r));
    else {
      /* equal slots are written as one power */
      if (grpH) runsOf(list).forEach(function (ru) {
        if (ru.to === ru.from) return; var xa = cx(ru.from) - sw / 2, xb = cx(ru.to) + sw / 2, yb = top + slotH + 14;
        el("path", { d: "M" + xa + " " + yb + " v10 H" + xb + " v-10", fill: "none", stroke: C.accentDark, "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
        powTxt(g, ru.c, ru.to - ru.from + 1, (xa + xb) / 2, yb + 62, 56, C.accentDark);
      });
      /* the tree of choices: root, then one column per opened slot (level 1 in full when small, later levels fold into a branch) */
      el("circle", { cx: rootX, cy: dotMid, r: 9, fill: C.accent }, g);
      var chips = [{ x: rootX, w: chipW("1"), t: "1" }], prevFull = false, cnt;
      for (k = 1; k <= op; k++) {
        cnt = cumOf(list, k); var X = cx(k - 1), isFull = k === 1 && cnt <= 12;
        if (isFull) {
          var two = cnt > 6, rows = two ? Math.ceil(cnt / 2) : cnt, sp = Math.min(26, dotH / rows), dr = Math.min(8, sp * 0.36), pts = [];
          for (j = 0; j < cnt; j++) pts.push([X + (two ? (j % 2 ? 13 : -13) : 0), dotMid + ((two ? Math.floor(j / 2) : j) - (rows - 1) / 2) * sp]);
          pts.forEach(function (p) { gline(g, [rootX, dotMid], p, C.accentLight, 2.5); });
          pts.forEach(function (p) { el("circle", { cx: p[0], cy: p[1], r: dr, fill: C.accent, stroke: "#fff", "stroke-width": 1.5 }, g); });
          prevFull = { x: X, top: dotMid - (rows - 1) / 2 * sp, bot: dotMid + (rows - 1) / 2 * sp };
        } else {
          var ax = k === 1 ? rootX + 12 : cx(k - 2) + 18, bx = X - 18, hh = Math.max(9, dotH / 2 * Math.min(1, 0.4 + 0.15 * k)), lastK = k === op;
          if (prevFull) { var bxs = prevFull.x + 22; el("path", { d: "M" + bxs + " " + prevFull.top + " h7 V" + prevFull.bot + " h-7", fill: "none", stroke: C.good, "stroke-width": 3 }, g); gline(g, [bxs + 7, dotMid], [ax, dotMid], C.good, 3); ax = Math.max(ax, bxs + 7); }
          else if (k >= 2) gline(g, [cx(k - 2) - 18, dotMid], [ax, dotMid], C.good, 3);
          el("path", { d: pathOf([[ax, dotMid], [bx, dotMid - hh], [bx, dotMid + hh]]), fill: C.goodPale, stroke: C.good, "stroke-width": lastK ? 4 : 3, "stroke-linejoin": "round" }, g);
          for (j = 1; j <= 3; j++) gline(g, [ax, dotMid], [bx, dotMid - hh + hh * 2 * j / 4], C.good, 2);
          prevFull = false;
        }
        chips.push({ x: X, w: chipW(String(cnt)), t: String(cnt), last: k === op });
      }
      /* the chain of counts: the count before a slot, an arrow, the count after it */
      var pk = op === n - 1 && !fin && list.length >= n;
      if (pk) chips.push({ x: cx(n - 1), w: 0, t: "?", ph: true });
      chips.forEach(function (c, ci) {
        if (c.ph) {
          if (id === "type") { c.w = r.mode === "pow" ? 272 : Math.max(150, measure((r.factor ? "×" : "") + (w.a || "?"), T.prompt) + 48); }
          else c.w = 70;
        }
      });
      for (i = 1; i < chips.length; i++) { var a0 = chips[i - 1], b0 = chips[i]; arrowH(g, a0.x + a0.w / 2 + 6, b0.x - b0.w / 2 - 4, chipY, C.pill); }
      chips.forEach(function (c) {
        if (c.ph) {
          if (id !== "type") { el("rect", { x: c.x - 35, y: chipY - 24, width: 70, height: 48, rx: 24, fill: "none", stroke: C.pill, "stroke-width": 3, "stroke-dasharray": "8 7" }, g); txt(g, "?", c.x, chipY + 11, { size: "label", anchor: "middle", fill: C.pill }); }
          return;
        }
        chip(g, c.x, chipY, c.t, c.last ? { fill: C.goodPale, stroke: C.good, ink: C.goodDark, minw: 64 } : { minw: 64 });
      });
      if (fin) {   /* the last column: the count the child predicted, now drawn in the tree */
        var fp = anim(w.finAt, 500), lc = chips[chips.length - 1];
        if (fp) { var gp = grp(g, { class: "np-pop", style: fp }); el("rect", { x: lc.x - lc.w / 2 - 4, y: chipY - 28, width: lc.w + 8, height: 56, rx: 28, fill: "none", stroke: C.good, "stroke-width": 5 }, gp); }
      }
      /* the prediction box (typing step, before the last slot opens) */
      if (pk && id === "type") {
        var bxC = cx(n - 1);
        if (r.mode === "num") {
          var wd = Math.max(150, measure((r.factor ? "×" : "") + (w.a || "?"), T.prompt) + 48);
          el("rect", { x: bxC - wd / 2, y: chipY - 32, width: wd, height: 64, rx: 18, fill: "#fff", stroke: C.purple, "stroke-width": 5 }, g);
          txt(g, (r.factor ? "×" : "") + (w.a || "?"), bxC, chipY + 14, { size: "prompt", anchor: "middle", fill: w.a ? C.ink : C.inkSoft });
        } else {
          var bxA = bxC - 136, bxB = bxC - 24, editA = !r.base;
          [[bxA, chipY - 32, 104, 64, w.a, 0, "prompt"], [bxB, chipY - 58, 104, 52, w.b, 1, "label"]].forEach(function (b) {
            var act = w.act === b[5], hit = grp(g, {});
            el("rect", { x: b[0], y: b[1], width: b[2], height: b[3], rx: 16, fill: b[5] === 0 && !editA ? C.accentPale : "#fff", stroke: act && (b[5] === 1 || editA) ? C.purple : C.hair, "stroke-width": act && (b[5] === 1 || editA) ? 5 : 3 }, hit);
            txt(hit, b[4] || "?", b[0] + b[2] / 2, b[1] + b[3] / 2 + T[b[6]] * 0.35, { size: b[6], anchor: "middle", fill: b[4] ? C.ink : C.inkSoft });
            el("rect", { x: b[0], y: b[1] + b[3] / 2 - 52, width: b[2], height: 104, fill: "transparent" }, hit);
            if (b[5] === 1 || editA) mkTap(hit, "box:" + (b[5] ? "b" : "a"), b[5] ? "exponent" : "base", A((function (q) { return function () { w.act = q; sfx.tick(); }; })(b[5])), false);
          });
        }
      }
    }
    /* the control row */
    if (id === "open") {
      bbtn(g, "open", "Open next slot", 44, cy0, 520, 104, tr("cOpen"), openNext, { kind: "primary", size: "prompt" });
      bbtn(g, "reset", "Reset", 580, cy0, 300, 104, tr("reset"), function () { w.open = 0; sfx.tick(); say(stageSay()); }, { kind: "ghost", size: "prompt", disabled: w.open === 0 });
    } else if (isBuild(id)) {
      var bwid = Math.min(340, (bw - 88 - 3 * 14) / 4), done = w.sl.length >= n;
      [["d", "cDig"], ["l", "cLet"], ["x", "cEit"]].forEach(function (p, q) { bbtn(g, "pal:" + p[0], p[0], 44 + q * (bwid + 14), cy0, bwid, 104, tr(p[1]), function () { addSlot(p[0]); }, { kind: "primary", size: "prompt", disabled: done }); });
      bbtn(g, "undo", "Undo", 44 + 3 * (bwid + 14), cy0, bwid, 104, tr("undo"), undoSlot, { kind: "ghost", size: "prompt", disabled: w.sl.length <= (r.start ? r.start.length : 0) });
    } else if (id === "type" && !fin) keypad(g, bw, cy0);
    if (fin) button(g, "try", "Try adding", 44, cy0, 380, 104, tr("cTry"), trySum, { kind: w.sum ? "selected" : "ghost", size: "prompt" });
  },
  geo: function () { var r = roundOf(), n = nOf(r), x0 = 132, bw = 1472, colW = (bw - 44 - x0) / n, c = []; for (var i = 0; i < n; i++) c.push(x0 + colW * (i + 0.5)); return { n: n, cols: c, w: S.w }; },
  pillKeys: {
    sOpen: 0, sBuild: 0, sType: 0, sPick: 0, mOpen: { b: 100000, c: 10, a: 1000000 }, mLast: 0, mEnough: 0, mFull: 0, mSum: { s: 60, p: 1000000 }, rO: 0, rB: 0, rAdd: 0,
    rNum: { e: "10 × 10 × 26 × 26", p: 67600 }, rPow: { b: 36, e: 3, p: 46656 }, rFac: { f: 10 }, rK1: { e: "5 × 4 × 2", p: 40 }, rK2: { n: 4, c: 10 }, rK3: 0, rK4: { b: 676 },
    rK5: 0, rK6: { f: 10, a: 100000, p: 1000000 }, mB: 0, mAddX: 0, mT: 0, mTs: 0, mTp: 0, mTf: 0, mTfac: 0, mK: 0, mKadd: { s: 11, p: 40 }, aO: 0, aB: 0,
    aNum: { e: "10 × 10 × 26 × 26", p: 67600 }, aPow: { b: 36, e: 3, p: 46656 }, aFac: { f: 10, a: 100000, b: 1000000 }, aPick: 0,
    hO1: 0, hO2: 0, hO3: 0, hB1: 0, hB2: 0, hB3: { p: "2 अंक स्लॉट, 2 अक्षर स्लॉट" }, hT2: 0, hT3: { e: "10 × 10 × 26 × 26" }, hT3p: { e: "10 × 10 × 10 × 10" },
    hF1: 0, hF2: 0, hF3: 0, hK1: 0, hK2: 0, hK3: { s: 11, p: 40 }, hK4: 0, hK5: 0, hK6: 0, hK7: 0, hK8: 0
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "code_lock_counter" });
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
