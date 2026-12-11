// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch2_viral_newtools/class6_ch2_which_angle_is_greater.html ("Which Angle Is Greater?", M2.S8.T8.C47.2D1; the HTML's own id was class6_ch2_which_angle_is_greater).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S8.T8.C47.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Which Angle Is Greater? board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Which Angle Is Greater?"></svg>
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
/* Which Angle Is Greater? · M2.S8.T8.C47.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 2 Lines and Angles.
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
var TOOL_ID = "M2.S8.T8.C47.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "ch2:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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


/* ---------------------------------------------------------------- constructions kit (shared by all eight ch 2 tools)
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
// TITLE: Which Angle Is Greater?
// KEY: which_angle_is_greater
// PICS: hero_greater

/* NCERT Ganita Prakash Grade 6 ch 2, "Comparing Angles": two angles are compared by SUPERIMPOSITION.
   Learning object: a blue TRACING of one angle that the child drags (by its vertex) and turns (by the purple dot) onto the fixed orange angle.
   Vertex on vertex, one arm on one arm; then the second arms say which angle is greater. Arm LENGTH never matters. Six cards:
   long/short arms · looks equal · turned the other way · three angles in order (two lay-ups, then three slots) · equal but drawn differently ·
   very close, with a transparent circle that marks where the arms cross. */
Object.assign(STR, {
  title: ["Which Angle Is Greater?", "कौन-सा कोण बड़ा है?", "કયો ખૂણો મોટો છે?"],
  blurb: ["Lay one angle over the other. See which is greater.", "एक कोण को दूसरे पर रखो। देखो कौन-सा बड़ा है।", "એક ખૂણાને બીજા પર મૂકો. જુઓ કયો મોટો છે."],
  finishTitle: ["Angles compared by laying them together", "कोणों को साथ रखकर तुलना की", "ખૂણાઓને સાથે મૂકીને સરખામણી કરી"],
  gGreater: ["Greater", "बड़ा", "મોટો"], gSmaller: ["Smaller", "छोटा", "નાનો"], gEqual: ["Equal", "बराबर", "બરાબર"],
  tIs: ["Angle {m} is…", "कोण {m} है…", "ખૂણો {m} છે…"],
  tGuess: ["Angle {m} (blue) and angle {f} (orange). Guess: is {m} greater, smaller or equal?", "कोण {m} (नीला) और कोण {f} (नारंगी)। अनुमान लगाओ: {m} बड़ा, छोटा या बराबर?", "ખૂણો {m} (વાદળી) અને ખૂણો {f} (નારંગી). અનુમાન કરો: {m} મોટો, નાનો કે બરાબર?"],
  tLay: ["Lay {m} on {f}: vertex on vertex, one arm on one arm. Then press Greater, Smaller or Equal.", "{m} को {f} पर रखो: शीर्ष पर शीर्ष, एक भुजा पर एक भुजा। फिर बड़ा, छोटा या बराबर दबाओ।", "{m} ને {f} પર મૂકો: શિરોબિંદુ પર શિરોબિંદુ, એક ભુજા પર એક ભુજા. પછી મોટો, નાનો કે બરાબર દબાવો."],
  tLayC: ["Lay {m} on {f}. Does its other arm meet the circle beyond, on, or short of the mark?", "{m} को {f} पर रखो। क्या इसकी दूसरी भुजा वृत्त को निशान के आगे, उस पर या उससे पहले मिलती है?", "{m} ને {f} પર મૂકો. શું તેની બીજી ભુજા વર્તુળને નિશાનની આગળ, તેના પર કે તેની પહેલાં મળે છે?"],
  tCircle: ["Drag the circle. Put its centre on the vertex of {f}.", "वृत्त को खींचो। उसका केंद्र {f} के शीर्ष पर रखो।", "વર્તુળને ખેંચો. તેનું કેન્દ્ર {f} ના શિરોબિંદુ પર મૂકો."],
  tOrder: ["Order the angles, smallest first. Drag each one into a slot.", "कोणों को छोटे से बड़े क्रम में लगाओ। हर एक को खाने में खींचो।", "ખૂણાઓને નાનાથી મોટા ક્રમમાં ગોઠવો. દરેકને ખાનામાં ખેંચો."],
  sSmall: ["Smallest", "सबसे छोटा", "સૌથી નાનો"], sMid: ["Middle", "बीच का", "વચલો"], sLarge: ["Largest", "सबसे बड़ा", "સૌથી મોટો"],
  rTests: ["Your tests", "तुम्हारी जाँचें", "તમારી ચકાસણી"],
  cVertex: ["Vertices meet", "शीर्ष मिले", "શિરોબિંદુ મળ્યાં"], cArm: ["Arm on arm", "भुजा पर भुजा", "ભુજા પર ભુજા"],
  gChip: ["Guess: {g}", "अनुमान: {g}", "અનુમાન: {g}"], cApart: ["Vertices apart", "शीर्ष दूर", "શિરોબિંદુ દૂર"],
  tagOut: ["outside", "बाहर", "બહાર"], tagOn: ["same arm", "एक ही भुजा", "એ જ ભુજા"],
  nCircle: ["Put the centre dot on the vertex of {f}.", "केंद्र बिंदु को {f} के शीर्ष पर रखो।", "કેન્દ્રના ટપકાને {f} ના શિરોબિંદુ પર મૂકો."],
  nCircleOn: ["The arms cross the circle at A and B.", "भुजाएँ वृत्त को A और B पर काटती हैं।", "ભુજાઓ વર્તુળને A અને B પર કાપે છે."],
  sayGuess: ["Guess first. Tap Greater, Smaller or Equal.", "पहले अनुमान लगाओ: बड़ा, छोटा या बराबर?", "પહેલા અનુમાન કરો: મોટો, નાનો કે બરાબર?"],
  sayLay: ["Drag the vertex. Turn with the purple dot.", "शीर्ष खींचो। बैंगनी बिंदु से घुमाओ।", "શિરોબિંદુ ખેંચો. જાંબલી ટપકાથી ફેરવો."],
  sayCircle: ["Drag the circle onto the vertex.", "वृत्त को शीर्ष पर खींचो।", "વર્તુળને શિરોબિંદુ પર ખેંચો."],
  sayOrder: ["Drag each angle into a slot.", "हर कोण को खाने में खींचो।", "દરેક ખૂણાને ખાનામાં ખેંચો."],
  mApart: ["Vertices apart: cannot compare yet.", "शीर्ष दूर हैं: अभी तुलना नहीं।", "શિરોબિંદુ દૂર છે: હજી સરખામણી નહીં."],
  mNoArm: ["Now lay one arm on one arm.", "अब एक भुजा को एक भुजा पर रखो।", "હવે એક ભુજા પર એક ભુજા મૂકો."],
  mSide: ["Opposite ways. Try the other arm.", "उलटी ओर खुलते हैं। दूसरी भुजा आज़माओ।", "ઊલટી બાજુ ખૂલે છે. બીજી ભુજા અજમાવો."],
  mLaid: ["Laid together. Look at the other arms.", "साथ रख दिए। दूसरी भुजाएँ देखो।", "સાથે મૂક્યા. બીજી ભુજાઓ જુઓ."],
  mTrim: ["Longer arms trimmed. Angles unchanged.", "लंबी भुजाएँ छाँटीं। कोण वही हैं।", "લાંબી ભુજાઓ કાપી. ખૂણા એ જ છે."],
  mTapped: ["Guess marked. Press Check.", "अनुमान चुना। जाँचें दबाओ।", "અનુમાન પસંદ કર્યું. તપાસો દબાવો."],
  mAnsTap: ["Answer chosen. Press Check.", "उत्तर चुना। जाँचें दबाओ।", "જવાબ પસંદ કર્યો. તપાસો દબાવો."],
  mCircleOn: ["Circle is on the vertex. Press Check.", "वृत्त शीर्ष पर है। जाँचें दबाओ।", "વર્તુળ શિરોબિંદુ પર છે. તપાસો દબાવો."],
  mFilled: ["All placed. Press Check.", "सब लग गए। जाँचें दबाओ।", "બધા ગોઠવાયા. તપાસો દબાવો."],
  rGuess: ["Good. Now test your guess.", "ठीक है। अब अपना अनुमान जाँचो।", "સરસ. હવે તમારું અનુમાન ચકાસો."],
  rCircle: ["A and B are marked on the circle.", "वृत्त पर A और B अंकित हैं।", "વર્તુળ પર A અને B ચિહ્નિત છે."],
  rG: ["Yes! {m}'s other arm lies outside.", "हाँ! {m} की दूसरी भुजा बाहर है।", "હા! {m} ની બીજી ભુજા બહાર છે."],
  rS: ["Yes! {m}'s other arm lies inside.", "हाँ! {m} की दूसरी भुजा अंदर है।", "હા! {m} ની બીજી ભુજા અંદર છે."],
  rE: ["Yes! The arms fit exactly. Equal.", "हाँ! भुजाएँ ठीक बैठती हैं। बराबर।", "હા! ભુજાઓ બરાબર બેસે છે. બરાબર."],
  rOrder: ["In order, smallest to largest!", "छोटे से बड़े क्रम में!", "નાનાથી મોટા ક્રમમાં!"],
  missOut: ["{m}'s other arm is outside {f}'s arm.", "{m} की दूसरी भुजा {f} की भुजा के बाहर है।", "{m} ની બીજી ભુજા {f} ની ભુજાની બહાર છે."],
  missOn: ["The other arms lie exactly together.", "दूसरी भुजाएँ ठीक एक पर एक हैं।", "બીજી ભુજાઓ બરાબર એક પર એક છે."],
  missOrder: ["Not in order yet. Check two at a time.", "अभी क्रम सही नहीं। दो-दो की जाँच करो।", "હજી ક્રમ સાચો નથી. બે-બેની ચકાસણી કરો."],
  ansG: ["{m} is greater: its arm is outside.", "{m} बड़ा है: उसकी भुजा बाहर है।", "{m} મોટો છે: તેની ભુજા બહાર છે."],
  ansS: ["{m} is smaller: its arm is inside.", "{m} छोटा है: उसकी भुजा अंदर है।", "{m} નાનો છે: તેની ભુજા અંદર છે."],
  ansE: ["Equal: the angles fit exactly.", "बराबर: कोण ठीक बैठते हैं।", "બરાબર: ખૂણા બરાબર બેસે છે."],
  ansOrder: ["Smallest first: {l}", "सबसे छोटा पहले: {l}", "સૌથી નાનો પહેલાં: {l}"],
  hA1: ["What two things must meet first?", "पहले कौन-सी दो चीज़ें मिलनी चाहिए?", "પહેલાં કઈ બે વસ્તુ મળવી જોઈએ?"],
  hA2: ["Vertex on vertex, arm on arm. See the rest.", "शीर्ष पर शीर्ष, भुजा पर भुजा। बाकी देखो।", "શિરોબિંદુ અને ભુજા મેળવો. બાકી જુઓ."],
  hA3: ["The angle whose arm lies outside is greater.", "जिसकी भुजा बाहर हो, वह कोण बड़ा है।", "જેની ભુજા બહાર હોય તે ખૂણો મોટો છે."],
  hL3: ["Beyond the mark: greater. On it: equal.", "निशान के आगे: बड़ा। उस पर: बराबर।", "નિશાનની આગળ: મોટો. તેના પર: બરાબર."],
  hC1: ["The circle's centre goes on the vertex.", "वृत्त का केंद्र शीर्ष पर जाएगा।", "વર્તુળનું કેન્દ્ર શિરોબિંદુ પર જશે."],
  hC2: ["Drag it by the dot in the middle.", "बीच के बिंदु से खींचो।", "વચ્ચેના ટપકાથી ખેંચો."],
  hC3: ["Let go when the dot is on the vertex.", "बिंदु शीर्ष पर आए तब छोड़ो।", "ટપકું શિરોબિંદુ પર આવે ત્યારે છોડો."],
  hO1: ["Use your two tests.", "अपनी दो जाँचों का उपयोग करो।", "તમારી બે ચકાસણીનો ઉપયોગ કરો."],
  hO2: ["The smallest goes in the first slot.", "सबसे छोटा पहले खाने में जाएगा।", "સૌથી નાનો પહેલા ખાનામાં જશે."],
  hO3: ["Read each chip: the smaller one goes first.", "हर चिह्न पढ़ो: छोटा पहले जाएगा।", "દરેક ચિહ્ન વાંચો: નાનો પહેલાં જશે."],
  w1: ["Put the vertices together and one arm on one arm.", "शीर्ष को शीर्ष पर और एक भुजा को एक भुजा पर रखो।", "શિરોબિંદુને શિરોબિંદુ પર અને એક ભુજાને એક ભુજા પર મૂકો."],
  w2: ["The angle whose other arm lies outside is greater.", "जिस कोण की दूसरी भुजा बाहर हो, वह बड़ा है।", "જે ખૂણાની બીજી ભુજા બહાર હોય તે મોટો છે."],
  w3: ["Arm length does not change the size of an angle.", "भुजा की लंबाई से कोण का माप नहीं बदलता।", "ભુજાની લંબાઈથી ખૂણાનું માપ બદલાતું નથી."]
});

/* ---- the cards. An angle: n = its letter, a = direction of arm 1 (degrees, y down, clockwise +), s = signed sweep to arm 2, L = [arm1, arm2] lengths, p = vertex as a
        FRACTION of the work area (so a longer task card, which shortens the board, cannot unplace anything). m = the blue tracing, f = the fixed orange angle. ---- */
function wgA(n, size, sg, a, L, p) { return { n: n, a: a, s: sg * size, L: L, p: p }; }
var RR = [
  { steps: ["guess", "lay"], pairs: [{ m: wgA("P", 58, -1, 60, [94, 94], [0.2, 0.6]), f: wgA("Q", 35, -1, -10, [168, 168], [0.7, 0.6]) }] },
  { steps: ["guess", "lay"], pairs: [{ m: wgA("P", 50, -1, 40, [94, 94], [0.2, 0.6]), f: wgA("Q", 50, -1, -20, [168, 168], [0.7, 0.62]) }] },
  { steps: ["guess", "lay"], pairs: [{ m: wgA("P", 32, 1, 250, [132, 132], [0.25, 0.62]), f: wgA("Q", 45, 1, 20, [132, 132], [0.72, 0.4]) }] },
  { steps: ["lay1", "lay2", "order"], cards: [{ n: "P", size: 38, L: [170, 170] }, { n: "Q", size: 64, L: [94, 94] }, { n: "R", size: 51, L: [130, 130] }],
    pairs: [{ m: wgA("P", 38, -1, 30, [170, 170], [0.2, 0.6]), f: wgA("Q", 64, -1, -15, [94, 94], [0.7, 0.6]) },
            { m: wgA("Q", 64, 1, 160, [94, 94], [0.2, 0.6]), f: wgA("R", 51, -1, -30, [130, 130], [0.7, 0.6]) }] },
  { steps: ["guess", "lay"], pairs: [{ m: wgA("P", 62, 1, 200, [96, 144], [0.22, 0.6]), f: wgA("Q", 62, -1, -30, [168, 108], [0.7, 0.6]) }] },
  { steps: ["guess", "circle", "lay"], circle: { rc: 118, p0: [0.47, 0.5] }, pairs: [{ m: wgA("P", 58, -1, 45, [150, 150], [0.2, 0.6]), f: wgA("Q", 50, -1, -20, [150, 150], [0.72, 0.62]) }] }
];

var WG_PW = 330, WG_VTOL = 22, WG_RTOL = 7, WG_BLUE = "#2F5D8A", WG_ORANGE = "#E8743B";
var WGA = { x0: 88, y0: 128, w: 930, h: 280 };   /* the work area on the sheet, set on every draw */
var WGD = null;                                   /* the drag in progress (not saved) */
var WGO = { slot: [], tray: [], cw: 0, ch: 0 };   /* the ordering step's boxes, set on every draw */

function wgAbs(fr) { return [WGA.x0 + fr[0] * WGA.w, WGA.y0 + fr[1] * WGA.h]; }
function wgFrac(ab) { return [clampN((ab[0] - WGA.x0) / WGA.w, 0, 1), clampN((ab[1] - WGA.y0) / WGA.h, 0, 1)]; }
function wgSize(a) { return Math.abs(a.s); }
function wgTruth(m, f) { var d = wgSize(m) - wgSize(f); return Math.abs(d) < 0.5 ? "e" : d > 0 ? "g" : "s"; }
function wgPair(r, id) { return r.pairs[id === "lay2" ? 1 : 0]; }
function wgIsLay(id) { return id === "lay" || id === "lay1" || id === "lay2"; }
function wgSame(p) { return p.m.s * p.f.s > 0; }
function wgCands(p, bad) {   /* the two turns (degrees) that put one blue arm on one orange arm with both angles opening the same way (bad = the two that open opposite ways) */
  var m1 = p.m.a, m2 = p.m.a + p.m.s, f1 = p.f.a, f2 = p.f.a + p.f.s, a = [f1 - m1, f2 - m2], b = [f2 - m1, f1 - m2];
  return (wgSame(p) !== !!bad) ? a : b;
}
function wgLaid(w) { return !!(w.vs && w.rs); }
function wgPlace(p, w, raw) {   /* the vertex follows the finger, and sticks to the orange vertex when it comes near */
  var Vf = wgAbs(p.f.p);
  if (dist(raw, Vf) < (w.vs ? 36 : WG_VTOL)) { w.mp = p.f.p.slice(); w.vs = true; }
  else { w.vs = false; w.mp = wgFrac(raw); }
  wgAim(p, w, w.rot);
}
function wgAim(p, w, raw) {   /* the turn: sticks to a laid-arm position when it is within a few degrees */
  var tol = w.rs ? 11 : WG_RTOL, c = wgCands(p), bad = wgCands(p, true), i, d;
  w.rot = raw; w.rs = false; w.opp = false;
  if (!w.vs) return;
  for (i = 0; i < 2; i++) { d = angDiff(raw, c[i]); if (Math.abs(d) < tol) { w.rot = raw - d; w.rs = true; w.rk = i; return; } }
  for (i = 0; i < 2; i++) if (Math.abs(angDiff(raw, bad[i])) < WG_RTOL) w.opp = true;
}
function wgLayNow(p, w) { w.mp = p.f.p.slice(); w.rot = wgCands(p)[0]; w.vs = true; w.rs = true; w.rk = 0; w.opp = false; w.apart = false; }
function wgKnob(p, w) { var V = wgAbs(w.mp); return polar(V, 118, p.m.a + w.rot + p.m.s / 2); }
function wgInfo(p, w) { var k = w.rk || 0, same = wgSame(p), fi = same ? k : 1 - k; return { mi: k, mo: 1 - k, fi: fi, fo: 1 - fi }; }
function wgTrim(p, w) {   /* once laid, the longer of each pair of arms is cut to the shorter, to show the angle did not change */
  var Lm = p.m.L.slice(), Lf = p.f.L.slice(), cut = false;
  if (wgLaid(w)) {
    var q = wgInfo(p, w), t = Math.min(p.m.L[q.mi], p.f.L[q.fi]), u = Math.min(p.m.L[q.mo], p.f.L[q.fo]);
    Lm[q.mi] = t; Lm[q.mo] = u; Lf[q.fi] = t; Lf[q.fo] = u;
    cut = t !== p.m.L[q.mi] || t !== p.f.L[q.fi] || u !== p.m.L[q.mo] || u !== p.f.L[q.fo];
  }
  return { Lm: Lm, Lf: Lf, cut: cut };
}
function wgCards(r) { return r.cards || []; }
function wgOrderIdx(r) {
  var cs = wgCards(r), ix = cs.map(function (c, i) { return i; });
  ix.sort(function (x, y) { return cs[x].size - cs[y].size; }); return ix;
}
function wgOrderOk(r, w) { var o = wgOrderIdx(r); return w.slots.every(function (v, i) { return v === o[i]; }); }
function wgWord(k) { return tr(k === "g" ? "gGreater" : k === "s" ? "gSmaller" : "gEqual"); }

/* ---- drawing ---- */
function wgAngle(g, V, a1, s, Ls, col, o) {
  o = o || {}; var a2 = a1 + s, R = Math.min(Ls[0], Ls[1]), p1 = polar(V, Ls[0], a1), p2 = polar(V, Ls[1], a2), q1 = polar(V, R, a1), q2 = polar(V, R, a2);
  el("path", { d: "M" + V[0].toFixed(1) + " " + V[1].toFixed(1) + " L" + q1[0].toFixed(1) + " " + q1[1].toFixed(1) + " A" + R.toFixed(1) + " " + R.toFixed(1) + " 0 0 " + (s > 0 ? 1 : 0) + " " + q2[0].toFixed(1) + " " + q2[1].toFixed(1) + " Z", fill: col, "fill-opacity": o.fop == null ? 0.16 : o.fop }, g);
  if (o.full) {   /* the part that was trimmed away, faint and dashed */
    [[a1, 0], [a2, 1]].forEach(function (z) { if (o.full[z[1]] > Ls[z[1]] + 0.5) gline(g, polar(V, Ls[z[1]], z[0]), polar(V, o.full[z[1]], z[0]), col, 4, "3 11").setAttribute("opacity", 0.5); });
  }
  gline(g, V, p1, col, o.w || 8); gline(g, V, p2, col, o.w || 8);
  el("path", { d: arcXY(V, o.arcR || 42, a1, a2), fill: "none", stroke: col, "stroke-width": 5 }, g);
  el("circle", { cx: p1[0], cy: p1[1], r: 7, fill: col }, g); el("circle", { cx: p2[0], cy: p2[1], r: 7, fill: col }, g);
}
function wgBadge(g, c, text, col) {
  el("circle", { cx: c[0], cy: c[1], r: 25, fill: col, stroke: "#fff", "stroke-width": 3 }, g);
  txt(g, text, c[0], c[1] + 11, { size: "label", anchor: "middle", fill: "#fff" });
}
function wgStatus(g, x, y, text, on) {   /* a tick chip: x = its left edge, y = its centre; returns its width */
  var tw = measure(text, T.micro), w = tw + 70, h = 52;
  el("rect", { x: x, y: y - h / 2, width: w, height: h, rx: h / 2, fill: on ? C.goodPale : "#fff", stroke: on ? C.good : C.hair, "stroke-width": 3 }, g);
  if (on) { el("circle", { cx: x + 28, cy: y, r: 15, fill: C.good }, g); tickMark(g, x + 28, y + 1, 14, "#fff"); }
  else el("circle", { cx: x + 28, cy: y, r: 14, fill: "none", stroke: "#B8C4D4", "stroke-width": 3 }, g);
  txt(g, text, x + 54, y + T.micro * 0.35, { size: "micro", fill: on ? C.goodDark : C.inkSoft });
  return w;
}
function wgPanelButtons(g, bw, bh, p, w, sel, onTap) {   /* Greater / Smaller / Equal in the right-hand column */
  var px = bw - 44 - WG_PW, gap = clampN((bh - 84 - 34 - 312) / 2, 6, 16), keys = ["g", "s", "e"];
  txt(g, tr("tIs", { m: p.m.n }), px, 66, { size: "micro", weight: REG, fill: C.inkSoft, maxw: WG_PW });
  keys.forEach(function (k, i) {
    var isTruth = S.closed && sel === k && stepId() !== "guess";
    bbtn(g, "ans:" + k, wgWord(k), px, 84 + i * (104 + gap), WG_PW, 104, wgWord(k), function () { wgAnswer(k); },
      { kind: isTruth ? "good" : "ghost", selected: sel === k && !isTruth, size: "prompt", disabled: S.closed, dim: false });
  });
}
function wgAnswer(k) {
  var w = S.w, id = stepId(), p = wgPair(roundOf(), id);
  if (id === "guess") { w.guess = k; sfx.tick(); say(tr("mTapped")); return; }
  if (!wgLaid(w)) { w.apart = true; softMiss(tr(!w.vs ? "mApart" : w.opp ? "mSide" : "mNoArm")); return; }
  w.ans = k; sfx.tick(); say(tr("mAnsTap"));
}

function wgDrawRig(g, bw, bh, r, id, w) {
  var p = wgPair(r, id), lay = wgIsLay(id), act = lay && !S.closed, sx = 44, sy = 44, sw = bw - 88 - WG_PW - 24, sh = bh - 80, i;
  WGA = { x0: sx + 44, y0: sy + 84, w: sw - 88, h: sh - 84 - 20 };
  paperSheet(g, sx, sy, sw, sh);
  var Vf = wgAbs(p.f.p), Vm = wgAbs(w.mp), home = wgAbs(p.m.p), laid = wgLaid(w), tr2 = wgTrim(p, w), mA = p.m.a + w.rot, circ = r.circle;
  /* the status chips */
  if (lay) {
    var cx0 = sx + 18, cw1 = wgStatus(g, cx0, sy + 38, tr("cVertex"), !!w.vs);
    wgStatus(g, cx0 + cw1 + 14, sy + 38, tr("cArm"), laid);
    if (w.guess && !circ) { var gt = tr("gChip", { g: wgWord(w.guess) }), gw = measure(gt, T.micro) + 40; pill2(g, sx + sw - 16 - gw, sy + 12, gw, 52, gt, { size: "micro", fill: C.warmPale, stroke: C.warm, ink: C.warmDark }); }
  }
  /* the ghost copy: where the tracing started */
  if (lay && (dist(Vm, home) > 30 || Math.abs(w.rot) > 1)) {
    [p.m.a, p.m.a + p.m.s].forEach(function (d, k) { gline(g, home, polar(home, p.m.L[k], d), WG_BLUE, 5, "3 11").setAttribute("opacity", 0.38); });
    el("path", { d: arcXY(home, 42, p.m.a, p.m.a + p.m.s), fill: "none", stroke: WG_BLUE, "stroke-width": 4, "stroke-dasharray": "3 9", opacity: 0.38 }, g);
  }
  /* the transparent circle (card 6) */
  if (circ && (id === "circle" || id === "lay")) {
    var cc = w.cOn ? Vf : wgAbs(w.cp);
    el("circle", { cx: cc[0], cy: cc[1], r: circ.rc, fill: C.purple, "fill-opacity": 0.07, stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "4 12", "stroke-linecap": "round", "pointer-events": "none" }, g);
  }
  /* the orange (fixed) and blue (tracing) angles */
  wgAngle(g, Vf, p.f.a, p.f.s, tr2.Lf, WG_ORANGE, { w: laid ? 13 : 8, full: laid ? p.f.L : null });
  wgAngle(g, Vm, mA, p.m.s, tr2.Lm, WG_BLUE, { w: laid ? 6 : 8, fop: 0.14, full: laid ? p.m.L : null, arcR: 54 });
  /* circle marks A, B and the point where the blue arm meets the circle */
  if (circ && w.cOn && (id === "lay" || (id === "circle"))) {
    [[p.f.a, "A"], [p.f.a + p.f.s, "B"]].forEach(function (z) {
      pointDot(g, polar(Vf, circ.rc, z[0]), z[1], { r: 11, fill: WG_ORANGE, ink: C.brand, dx: 18, dy: -14 });
    });
    if (laid && id === "lay") { var q = wgInfo(p, w), X = polar(Vf, circ.rc, mA + (q.mo ? p.m.s : 0)); el("circle", { cx: X[0], cy: X[1], r: 13, fill: WG_BLUE, stroke: "#fff", "stroke-width": 4 }, g); }
  }
  /* vertices and the names */
  pointDot(g, Vf, "", { r: 10, fill: WG_ORANGE });
  pointDot(g, Vm, "", { r: 10, fill: WG_BLUE });
  wgBadge(g, polar(Vf, 52, p.f.a + p.f.s / 2 + 180), p.f.n, WG_ORANGE);   /* each name sits behind its own vertex, outside its own angle */
  wgBadge(g, polar(Vm, laid ? 112 : 52, mA + p.m.s / 2 + 180), p.m.n, WG_BLUE);
  /* "the vertices are apart" */
  if (lay && w.apart && !w.vs) {
    gline(g, Vm, Vf, C.coral, 5, "2 12");
    chip(g, clampN((Vm[0] + Vf[0]) / 2, sx + 130, sx + sw - 130), clampN((Vm[1] + Vf[1]) / 2 - 56, sy + 110, sy + sh - 40), tr("cApart"), { size: "micro", fill: "#FDECE8", stroke: C.coral, ink: C.coralDark });
  }
  /* a solved card: the outside arm is marked */
  if (S.closed && lay && laid) {
    var q2 = wgInfo(p, w), t = wgTruth(p.m, p.f), dm = mA + (q2.mo ? p.m.s : 0), df = p.f.a + (q2.fo ? p.f.s : 0);
    if (t === "e") chip(g, clampN(polar(Vf, tr2.Lf[q2.fo] + 56, df)[0], sx + 110, sx + sw - 110), clampN(polar(Vf, tr2.Lf[q2.fo] + 56, df)[1], sy + 110, sy + sh - 36), tr("tagOn"), { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
    else { var od = t === "g" ? dm : df, ol = t === "g" ? tr2.Lm[q2.mo] : tr2.Lf[q2.fo], tp = polar(Vf, ol + 56, od); chip(g, clampN(tp[0], sx + 90, sx + sw - 90), clampN(tp[1], sy + 110, sy + sh - 36), tr("tagOut"), { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark }); }
  }
  /* the right-hand column */
  var px = bw - 44 - WG_PW;
  if (id === "circle") {
    el("rect", { x: px, y: 66, width: WG_PW, height: 290, rx: 24, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    wrapTxt(g, w.cOn ? tr("nCircleOn") : tr("nCircle", { f: p.f.n }), px + 20, 118, WG_PW - 40, { size: "micro", lh: 42, max: 6, fill: C.ink });
  } else wgPanelButtons(g, bw, bh, p, w, id === "guess" ? w.guess : w.ans, null);
  if (S.closed && lay) {   /* nothing to press once the card is closed; the buttons stay as a record */ }
  /* the handles go LAST, so nothing drawn later sits on top of a press */
  if (act) {
    var K = wgKnob(p, w), tl = gline(g, Vm, K, C.purple, 3, "2 9"), hm = grp(g, { "data-drag": "move" }), hk = grp(g, { "data-drag": "turn" });
    tl.setAttribute("opacity", 0.6); tl.setAttribute("pointer-events", "none");
    el("circle", { cx: Vm[0], cy: Vm[1], r: 32, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, hm);
    el("circle", { cx: Vm[0], cy: Vm[1], r: 46, fill: "transparent" }, hm);
    el("circle", { cx: K[0], cy: K[1], r: 27, fill: C.purple, stroke: "#fff", "stroke-width": 4 }, hk);
    turnIcon(hk, K[0], K[1], "#fff", true, 0.95);
    el("circle", { cx: K[0], cy: K[1], r: 46, fill: "transparent" }, hk);
  }
  if (id === "circle" && !w.cOn) {
    var cp = wgAbs(w.cp), hc = grp(g, { "data-drag": "circ" });
    el("circle", { cx: cp[0], cy: cp[1], r: 14, fill: C.purple, stroke: "#fff", "stroke-width": 3 }, hc);
    el("circle", { cx: cp[0], cy: cp[1], r: 30, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, hc);
    el("circle", { cx: cp[0], cy: cp[1], r: 48, fill: "transparent" }, hc);
  }
}

function wgCardArt(g, x, y, cw, ch, c, o) {   /* a card: the letter and the angle drawn from its own numbers (arm 1 along the base, arm 2 turned up) */
  o = o || {}; var V = [x + 62, y + ch - 28], k = 0.78;
  el("rect", { x: x, y: y, width: cw, height: ch, rx: 20, fill: "#fff", stroke: o.sel ? C.accent : C.hair, "stroke-width": 3, opacity: o.op == null ? 1 : o.op }, g);
  wgAngle(g, V, 0, -c.size, [c.L[0] * k, c.L[1] * k], WG_BLUE, { w: 7, fop: 0.18, arcR: 34 });
  wgBadge(g, [x + 38, y + 38], c.n, WG_BLUE);
}
function wgDrawOrder(g, bw, bh, r, w) {
  var px = bw - 44 - WG_PW, areaW = px - 24 - 44, gap = 28, cw = Math.floor((areaW - 2 * gap) / 3), ch = 140, top = 40 + Math.max(0, Math.round((bh - 464) / 2));
  var ty = top + 10, ly = ty + ch + 46, sy2 = ly + 16, cs = r.cards, i, names = [sSmallK, sMidK, sLargeK];
  WGO = { slot: [], tray: [], cw: cw, ch: ch };
  for (i = 0; i < 3; i++) {
    var xx = 44 + i * (cw + gap);
    WGO.tray.push([xx, ty]); WGO.slot.push([xx, sy2]);
    txt(g, tr(names[i]), xx + cw / 2, ly, { size: "micro", anchor: "middle", fill: C.inkSoft, maxw: cw - 10 });
    el("rect", { x: xx, y: sy2, width: cw, height: ch, rx: 20, fill: "#fff", "fill-opacity": 0.6, stroke: "#B8C4D4", "stroke-width": 3, "stroke-dasharray": "6 10" }, g);
    el("rect", { x: xx, y: ty, width: cw, height: ch, rx: 20, fill: "none", stroke: C.hair, "stroke-width": 2.5, "stroke-dasharray": "3 9" }, g);
  }
  var placed = {}; w.slots.forEach(function (v, j) { if (v != null) placed[v] = j; });
  cs.forEach(function (c, k) {
    var home = placed[k] != null ? WGO.slot[placed[k]] : WGO.tray[k], dragging = WGD && WGD.k === "card" && WGD.i === k && WGD.moved;
    if (dragging) return;
    var cg = grp(g, { "data-drag": "c" + k }); wgCardArt(cg, home[0], home[1], cw, ch, c, {});
    el("rect", { x: home[0], y: home[1], width: cw, height: ch, fill: "transparent" }, cg);
  });
  /* the two tests, as chips */
  txt(g, tr("rTests"), px, 66, { size: "micro", weight: REG, fill: C.inkSoft, maxw: WG_PW });
  r.pairs.forEach(function (p, k) {
    var t = wgTruth(p.m, p.f), sym = t === "g" ? ">" : t === "s" ? "<" : "=";
    pill2(g, px, 84 + k * 118, WG_PW, 104, p.m.n + " " + sym + " " + p.f.n, { size: "xl", fill: C.accentPale, stroke: C.accent, ink: C.accentDark });
  });
  if (WGD && WGD.k === "card" && WGD.moved) {   /* the card in the hand, drawn last */
    var hg = grp(g, { "pointer-events": "none" }); wgCardArt(hg, WGD.x - cw / 2, WGD.y - ch / 2, cw, ch, cs[WGD.i], { sel: true, op: 0.94 });
  }
}
var sSmallK = "sSmall", sMidK = "sMid", sLargeK = "sLarge";

/* ---- pointer ---- */
function wgDrop(r, w, x, y, moved) {
  var i = WGD.i, j = -1, k, bestD = 1e9;
  for (k = 0; k < 3; k++) { var s = WGO.slot[k], d = dist([x, y], [s[0] + WGO.cw / 2, s[1] + WGO.ch / 2]); if (x > s[0] - 20 && x < s[0] + WGO.cw + 20 && y > s[1] - 20 && y < s[1] + WGO.ch + 20 && d < bestD) { bestD = d; j = k; } }
  var from = w.slots.indexOf(i);
  if (!moved) {   /* a tap: a card in a slot goes back; a card in the tray takes the first empty slot */
    if (from >= 0) w.slots[from] = null; else { var e = w.slots.indexOf(null); if (e >= 0) w.slots[e] = i; }
  } else if (j >= 0) { if (from >= 0) w.slots[from] = null; w.slots[j] = i; }
  else if (from >= 0) w.slots[from] = null;
  sfx.pop(); if (w.slots.indexOf(null) < 0) say(tr("mFilled"));
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    WGD = null; var p = r.pairs[0];
    return { guess: null, ans: null, mp: p.m.p.slice(), rot: 0, vs: false, rs: false, rk: 0, opp: false, apart: false, cp: r.circle ? r.circle.p0.slice() : null, cOn: false, slots: [null, null, null] };
  },
  onStep: function (r, id, w) {
    WGD = null;
    if (id === "lay2") { var p = wgPair(r, id); w.mp = p.m.p.slice(); w.rot = 0; w.vs = false; w.rs = false; w.rk = 0; w.opp = false; w.apart = false; w.ans = null; }
  },
  task: function (r, id) {
    var p = wgPair(r, id), a = { m: p.m.n, f: p.f.n };
    if (id === "guess") return tr("tGuess", a);
    if (id === "circle") return tr("tCircle", a);
    if (id === "order") return tr("tOrder");
    return tr(r.circle ? "tLayC" : "tLay", a);
  },
  say: function (r, id) { return tr(id === "guess" ? "sayGuess" : id === "circle" ? "sayCircle" : id === "order" ? "sayOrder" : "sayLay"); },
  ready: function (r, id, w) {
    if (id === "guess") return w.guess != null;
    if (id === "circle") return !!w.cOn;
    if (id === "order") return w.slots.indexOf(null) < 0;
    return w.ans != null && wgLaid(w);
  },
  judge: function (r, id, w) {
    if (id === "guess" || id === "circle") return null;
    if (id === "order") return wgOrderOk(r, w) ? null : { kind: "order" };
    var p = wgPair(r, id), t = wgTruth(p.m, p.f); return w.ans === t ? null : { kind: t };
  },
  reveal: function (r, id, w) {
    var p = wgPair(r, id);
    if (id === "order") w.slots = wgOrderIdx(r);
    else if (id === "circle") { w.cp = p.f.p.slice(); w.cOn = true; }
    else if (id === "lay" || id === "lay1" || id === "lay2") { wgLayNow(p, w); w.ans = wgTruth(p.m, p.f); }
  },
  pts: function (id) { return id === "guess" ? [0, 0] : id === "circle" ? [30, 15] : [60, 30]; },
  truth: function (r) {
    if (r.cards) return wgOrderIdx(r).map(function (i) { return r.cards[i].n; }).join(", ");
    var p = r.pairs[r.pairs.length - 1]; return wgWord(wgTruth(p.m, p.f));
  },
  msg: function (r, id, kind) {
    var p = wgPair(r, id), a = { m: p.m.n, f: p.f.n };
    if (id === "guess") return tr("rGuess");
    if (id === "circle") return tr("rCircle");
    if (id === "order") return kind === "right" ? tr("rOrder") : kind === "ans" ? tr("ansOrder", { l: wgOrderIdx(r).map(function (i) { return r.cards[i].n; }).join(", ") }) : tr("missOrder");
    var t = wgTruth(p.m, p.f);
    if (kind === "right") return tr(t === "g" ? "rG" : t === "s" ? "rS" : "rE", a);
    if (kind === "ans") return tr(t === "g" ? "ansG" : t === "s" ? "ansS" : "ansE", a);
    return t === "e" ? tr("missOn") : t === "g" ? tr("missOut", a) : tr("missOut", { m: p.f.n, f: p.m.n });
  },
  hints: function (r, id) {
    if (id === "circle") return [tr("hC1"), tr("hC2"), tr("hC3")];
    if (id === "order") return [tr("hO1"), tr("hO2"), tr("hO3")];
    return [tr("hA1"), tr("hA2"), tr(r.circle && id === "lay" ? "hL3" : "hA3")];
  },
  working: function () { return [tr("w1"), tr("w2"), tr("w3")]; },
  snap: function (r, w, id) {
    return { guess: w.guess, answer: w.ans, verticesTogether: !!w.vs, armOnArm: wgLaid(w), blueTurnDegrees: Math.round(w.rot), circleOnVertex: !!w.cOn,
      slots: w.slots.map(function (v) { return v == null || !r.cards ? null : r.cards[v].n; }) };
  },
  solve: function (r, id, w) {
    var p = wgPair(r, id);
    if (id === "guess") w.guess = wgTruth(p.m, p.f);
    else if (id === "circle") { w.cp = p.f.p.slice(); w.cOn = true; }
    else if (id === "order") w.slots = wgOrderIdx(r);
    else { wgLayNow(p, w); w.ans = wgTruth(p.m, p.f); }
  },
  wrong: function (r, id, w) {
    var p = wgPair(r, id);
    if (id === "order") w.slots = wgOrderIdx(r).reverse();
    else if (wgIsLay(id)) { wgLayNow(p, w); w.ans = wgTruth(p.m, p.f) === "g" ? "s" : "g"; }
  },
  introArt: function (g, x, y, w, h) { var V = [x + w / 2 - 80, y + h / 2 + 50]; wgAngle(g, V, 0, -60, [170, 170], WG_ORANGE, {}); wgAngle(g, V, -20, -35, [110, 110], WG_BLUE, {}); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, r = roundOf(), id = stepId(), p = wgPair(r, id), V;
    if (wgIsLay(id)) {
      V = wgAbs(w.mp);
      if (kind === "down" && (name === "move" || name === "turn")) {
        WGD = { k: name, off: subP(V, [x, y]), last: angOf(V, [x, y]), rot0: w.rot, was: wgLaid(w) }; w.apart = false;
      } else if (kind === "move" && WGD && (WGD.k === "move" || WGD.k === "turn")) {
        if (WGD.k === "move") {
          var raw = addP([x, y], WGD.off); wgPlace(p, w, [clampN(raw[0], WGA.x0, WGA.x0 + WGA.w), clampN(raw[1], WGA.y0, WGA.y0 + WGA.h)]);
        } else {
          var cur = angOf(V, [x, y]); WGD.rot0 += angDiff(cur, WGD.last); WGD.last = cur; wgAim(p, w, WGD.rot0);
        }
        if (WGD.was && !wgLaid(w)) w.ans = null;
      } else if ((kind === "up" || kind === "cancel") && WGD && (WGD.k === "move" || WGD.k === "turn")) {
        var d = WGD; WGD = null;
        if (wgLaid(w) && !d.was) { sfx.ok(); say(wgTrim(p, w).cut ? tr("mTrim") : tr("mLaid")); }
        else if (w.vs && !w.rs) say(tr(w.opp ? "mSide" : "mNoArm"));
        else if (!w.vs && d.k === "move") w.ans = null;
      }
    } else if (id === "circle") {
      if (kind === "down" && name === "circ" && !w.cOn) WGD = { k: "circ", off: subP(wgAbs(w.cp), [x, y]) };
      else if (kind === "move" && WGD && WGD.k === "circ") { var q = addP([x, y], WGD.off); w.cp = wgFrac(q); }
      else if ((kind === "up" || kind === "cancel") && WGD && WGD.k === "circ") {
        WGD = null;
        if (dist(wgAbs(w.cp), wgAbs(p.f.p)) < 46) { w.cp = p.f.p.slice(); w.cOn = true; sfx.ok(); say(tr("mCircleOn")); }
      }
    } else if (id === "order") {
      if (kind === "down" && /^c\d$/.test(name)) WGD = { k: "card", i: +name.slice(1), x: x, y: y, moved: false };
      else if (kind === "move" && WGD && WGD.k === "card") { WGD.x = x; WGD.y = y; WGD.moved = moved; }
      else if ((kind === "up" || kind === "cancel") && WGD && WGD.k === "card") { var dd = WGD; if (kind === "up") wgDrop(r, w, x, y, moved); WGD = null; }
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), id = stepId(), w = S.w;
    if (id === "order") wgDrawOrder(g, bw, bh, r, w); else wgDrawRig(g, bw, bh, r, id, w);
  },
  geo: function () {
    var r = roundOf(), id = stepId(), p = wgPair(r, id), w = S.w, o = { step: id, rot: w.rot, vs: w.vs, rs: w.rs, ans: w.ans, guess: w.guess, cOn: w.cOn, slots: w.slots, slotBox: WGO.slot, trayBox: WGO.tray, cw: WGO.cw, ch: WGO.ch };
    if (p) { o.Vf = wgAbs(p.f.p); o.Vm = wgAbs(w.mp); o.K = wgKnob(p, w); o.cands = wgCands(p); o.circ = w.cp ? wgAbs(w.cp) : null; }
    return o;
  },
  pillKeys: { sayGuess: 0, sayLay: 0, sayCircle: 0, sayOrder: 0, mApart: 0, mNoArm: 0, mSide: 0, mLaid: 0, mTrim: 0, mTapped: 0, mAnsTap: 0, mCircleOn: 0, mFilled: 0,
    rGuess: 0, rCircle: 0, rG: { m: "P" }, rS: { m: "P" }, rE: 0, rOrder: 0, missOut: { m: "P", f: "Q" }, missOn: 0, missOrder: 0, ansG: { m: "P" }, ansS: { m: "P" }, ansE: 0,
    ansOrder: { l: "P, Q, R" }, hA1: 0, hA2: 0, hA3: 0, hL3: 0, hC1: 0, hC2: 0, hC3: 0, hO1: 0, hO2: 0, hO3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "which_angle_is_greater" });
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
