// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch4_viral_newtools/class8_ch4_angle_sum_folder.html ("Angle Sum Folder", M3.S11.T11.C46.2D1; the HTML's own id was class8_ch4_angle_sum_folder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S11.T11.C46.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Angle Sum Folder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Angle Sum Folder"></svg>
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
/* Angle Sum Folder · M3.S11.T11.C46.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 4 Quadrilaterals.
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
var TOOL_ID = "M3.S11.T11.C46.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch4:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Angle Sum Folder
// KEY: angle_sum_folder
// PICS: hero_anglefold

/* NCERT Ganita Prakash Grade 8 ch 4, "The Angle Sum of a Quadrilateral". Learning object: TEARING THE CORNERS and fitting them round a point.
   Six rounds: (1) predict, tear four corners, read 360 · (2) three corners placed, the open gap IS the fourth corner · (3) a diagonal cuts two triangles ·
   (4) bend a corner inward (reflex), the total holds, the inside diagonal · (5) reshape: tearing must be redone, the triangles still hold ·
   (6) challenge: a refused set, the fourth angle, a ratio. Every figure is built from two triangles on the diagonal AC with whole-degree angles, so every
   number on the board is MEASURED from the drawn points (never typed in). */
Object.assign(STR, {
  title: ["Angle Sum Folder", "कोण योग फ़ोल्डर", "ખૂણા સરવાળો ફોલ્ડર"],
  blurb: ["Tear the four corners. Fit them round one point.", "चारों कोने फाड़ो। उन्हें एक बिंदु के चारों ओर जोड़ो।", "ચારેય ખૂણા ફાડો. તેમને એક બિંદુ ફરતે ગોઠવો."],
  finishTitle: ["Four angles, one full turn: 360°", "चार कोण, एक पूरा चक्कर: 360°", "ચાર ખૂણા, એક પૂરું ચક્કર: 360°"],
  /* tasks */
  tPred: ["Will the four angles fill the turn, leave a gap or overlap?", "क्या चारों कोण पूरा चक्कर भरेंगे, खाली जगह छोड़ेंगे या एक-दूसरे पर चढ़ेंगे?", "શું ચારેય ખૂણા પૂરું ચક્કર ભરશે, ખાલી જગ્યા છોડશે કે એકબીજા પર ચઢશે?"],
  tTear: ["Tear each corner and drag it to the dot O, edge to edge.", "हर कोना फाड़कर बिंदु O तक खींचो, किनारे से किनारा मिलाकर।", "દરેક ખૂણો ફાડીને બિંદુ O સુધી ખેંચો, કિનારી સાથે કિનારી મેળવીને."],
  tTot: ["The turn is closed. What do the four angles add up to?", "चक्कर बंद हो गया। चारों कोणों का योग कितना है?", "ચક્કર પૂરું થયું. ચારેય ખૂણાનો સરવાળો કેટલો છે?"],
  tPlace3: ["Tear A, B and C only. Leave D on the figure.", "सिर्फ़ A, B और C फाड़ो। D को आकृति पर रहने दो।", "ફક્ત A, B અને C ફાડો. D ને આકૃતિ પર રહેવા દો."],
  tGap: ["Look at the gap. Which corner is exactly that big?", "खाली जगह देखो। कौन-सा कोना ठीक उतना बड़ा है?", "ખાલી જગ્યા જુઓ. કયો ખૂણો બરાબર તેટલો મોટો છે?"],
  tCut: ["Tap the diagonal to cut the figure into two triangles.", "विकर्ण पर दबाओ और आकृति को दो त्रिभुजों में काटो।", "વિકર્ણ પર ટેપ કરો અને આકૃતિને બે ત્રિકોણમાં કાપો."],
  tTri: ["Each triangle is 180°. What do the four angles add up to?", "हर त्रिभुज 180° का है। चारों कोणों का योग कितना है?", "દરેક ત્રિકોણ 180° નો છે. ચારેય ખૂણાનો સરવાળો કેટલો છે?"],
  tBend: ["Push corner C inward until it points into the figure.", "कोने C को अंदर धकेलो, जब तक वह आकृति के अंदर न मुड़ जाए।", "ખૂણા C ને અંદર ધકેલો, જ્યાં સુધી તે આકૃતિની અંદર ન વળે."],
  tDiag2: ["Tap the diagonal that lies inside the figure.", "आकृति के अंदर वाले विकर्ण पर दबाओ।", "આકૃતિની અંદરના વિકર્ણ પર ટેપ કરો."],
  tBendPick: ["Corner C reads {c}°. What do all four angles add up to?", "कोना C {c}° है। चारों कोणों का योग कितना है?", "ખૂણો C {c}° છે. ચારેય ખૂણાનો સરવાળો કેટલો છે?"],
  tReshape: ["Reshape the figure twice. See what must be done again.", "आकृति को दो बार बदलो। देखो, क्या फिर से करना पड़ता है।", "આકૃતિને બે વાર બદલો. જુઓ, શું ફરીથી કરવું પડે છે."],
  tRoute: ["Which route shows 360° for every quadrilateral?", "कौन-सा तरीका हर चतुर्भुज के लिए 360° दिखाता है?", "કયો રસ્તો દરેક ચતુષ્કોણ માટે 360° બતાવે છે?"],
  tSet: ["Can {a}°, {b}°, {c}° and {d}° be the angles of a quadrilateral?", "क्या {a}°, {b}°, {c}° और {d}° किसी चतुर्भुज के कोण हो सकते हैं?", "શું {a}°, {b}°, {c}° અને {d}° કોઈ ચતુષ્કોણના ખૂણા હોઈ શકે?"],
  tFourth: ["Three angles are {a}°, {b}° and {c}°. Type the fourth angle.", "तीन कोण {a}°, {b}° और {c}° हैं। चौथा कोण लिखो।", "ત્રણ ખૂણા {a}°, {b}° અને {c}° છે. ચોથો ખૂણો લખો."],
  tRatio: ["The angles are in the ratio {a} : {b} : {c} : {d}. Type the largest.", "कोण {a} : {b} : {c} : {d} के अनुपात में हैं। सबसे बड़ा कोण लिखो।", "ખૂણા {a} : {b} : {c} : {d} ના ગુણોત્તરમાં છે. સૌથી મોટો ખૂણો લખો."],
  /* options */
  oFill: ["Fill it exactly", "ठीक भर देंगे", "બરાબર ભરાશે"], oGapO: ["Leave a gap", "खाली जगह बचेगी", "ખાલી જગ્યા રહેશે"], oOver: ["Overlap", "एक-दूसरे पर चढ़ेंगे", "એકબીજા પર ચઢશે"],
  oTear: ["Tearing the corners", "कोने फाड़ना", "ખૂણા ફાડવા"], oTri: ["Two triangles", "दो त्रिभुज", "બે ત્રિકોણ"], oBoth: ["Both the same", "दोनों बराबर", "બંને સરખા"],
  oYes: ["Yes, it can", "हाँ, हो सकते हैं", "હા, હોઈ શકે"], oMany: ["No: {x}° too many", "नहीं: {x}° ज़्यादा", "ના: {x}° વધારે"], oFew: ["No: {x}° too few", "नहीं: {x}° कम", "ના: {x}° ઓછા"],
  /* panel words */
  totW: ["Total", "योग", "સરવાળો"], gapW: ["Gap", "खाली जगह", "ખાલી જગ્યા"], angW: ["Angle", "कोण", "ખૂણો"], tearW: ["Tearing", "फाड़ना", "ફાડવું"], triW: ["Triangle", "त्रिभुज", "ત્રિકોણ"], triS: ["Triangles", "त्रिभुज", "ત્રિકોણ"],
  nOf4: ["{n} of 4", "4 में से {n}", "4 માંથી {n}"], pushIn: ["Push C in", "C अंदर करो", "C અંદર કરો"], pullOut: ["Pull out", "बाहर करो", "બહાર કરો"], reshapeW: ["Reshape", "आकृति बदलो", "આકૃતિ બદલો"],
  partsNote: ["The whole bar is 360°", "पूरी पट्टी 360° है", "આખી પટ્ટી 360° છે"],
  /* what the pill says while a step is open */
  sayPred: ["Look at the angles, then pick a guess.", "कोण देखो, फिर अपना अनुमान चुनो।", "ખૂણા જુઓ, પછી તમારું અનુમાન પસંદ કરો."],
  sayTear: ["Drag a corner to O. Its angle stays.", "कोना O तक खींचो। उसका कोण वही रहता है।", "ખૂણો O સુધી ખેંચો. તેનું માપ એ જ રહે છે."],
  sayPlace3: ["Place A, B and C. Leave D alone.", "A, B और C रखो। D को मत छुओ।", "A, B અને C મૂકો. D ને ન અડો."],
  sayPick: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  sayCut: ["Tap the dashed diagonal.", "बिंदीदार विकर्ण पर दबाओ।", "ટપકાંવાળા વિકર્ણ પર ટેપ કરો."],
  sayBend: ["Press Push C in. Watch the total.", "C अंदर करो दबाओ। योग देखो।", "C અંદર કરો દબાવો. સરવાળો જુઓ."],
  sayDiag2: ["One diagonal goes outside. Find the other.", "एक विकर्ण बाहर जाता है। दूसरा ढूँढो।", "એક વિકર્ણ બહાર જાય છે. બીજો શોધો."],
  sayReshape: ["Press Reshape. See what is redone.", "आकृति बदलो दबाओ। देखो क्या दोबारा होता है।", "આકૃતિ બદલો દબાવો. શું ફરી થાય તે જુઓ."],
  sayKey: ["Type the angle with the keys.", "कुंजियों से कोण लिखो।", "કી વડે ખૂણો લખો."],
  /* moments */
  mTorn: ["Torn off! Its angle is {a}°.", "फट गया! इसका कोण {a}° है।", "ફાટ્યો! તેનો ખૂણો {a}° છે."],
  mBack: ["Corner put back in its place.", "कोना अपनी जगह लौट गया।", "ખૂણો પોતાની જગ્યાએ પાછો ગયો."],
  mFloat: ["Bring it to the dot O.", "इसे बिंदु O के पास लाओ।", "તેને બિંદુ O પાસે લાવો."],
  mPlaced: ["{t}° placed. {g}° still open.", "{t}° रखे। {g}° खाली है।", "{t}° મૂક્યા. {g}° ખાલી છે."],
  mHalf: ["{t}° so far. Half a turn is still open.", "अब तक {t}°। आधा चक्कर खाली है।", "અત્યાર સુધી {t}°. અડધું ચક્કર ખાલી છે."],
  mClosed: ["All four fit: the turn closes at {t}°!", "चारों फिट: चक्कर {t}° पर बंद!", "ચારેય બેઠા: ચક્કર {t}° પર પૂરું!"],
  mLeaveD: ["Leave D on the figure for now.", "अभी D को आकृति पर रहने दो।", "હમણાં D ને આકૃતિ પર રહેવા દો."],
  mCut: ["Cut! Two triangles of 180° each.", "कट गया! दो त्रिभुज, हर एक 180° का।", "કપાયું! બે ત્રિકોણ, દરેક 180° નો."],
  mOut: ["That diagonal is outside the figure.", "यह विकर्ण आकृति के बाहर है।", "આ વિકર્ણ આકૃતિની બહાર છે."],
  mBent: ["C is {c}°. The total is still {t}°.", "C {c}° है। योग अब भी {t}° है।", "C {c}° છે. સરવાળો હજુ {t}° છે."],
  mReshaped: ["New figure. Tearing must be redone.", "नई आकृति। फाड़ना फिर से करना होगा।", "નવી આકૃતિ. ફાડવાનું ફરી કરવું પડશે."],
  mNot: ["{v}° + {s}° is not 360°.", "{v}° + {s}° = 360° नहीं है।", "{v}° + {s}° = 360° નથી."],
  mRatioMiss: ["Share 360° into {p} equal parts first.", "पहले 360° को {p} बराबर भागों में बाँटो।", "પહેલા 360° ને {p} સરખા ભાગમાં વહેંચો."],
  /* right / miss / answer shown */
  rPred: ["Good guess! Now tear and test it.", "बढ़िया अनुमान! अब फाड़कर जाँचो।", "સરસ અનુમાન! હવે ફાડીને ચકાસો."],
  missPred: ["Not sure? Look at the angles again.", "पक्का नहीं? कोणों को फिर देखो।", "ખાતરી નથી? ખૂણા ફરી જુઓ."],
  rTear: ["The four corners fill the turn exactly.", "चारों कोने पूरा चक्कर ठीक भर देते हैं।", "ચારેય ખૂણા પૂરું ચક્કર બરાબર ભરે છે."],
  rTot: ["Right! The four angles add up to {t}°.", "सही! चारों कोणों का योग {t}° है।", "સાચું! ચારેય ખૂણાનો સરવાળો {t}° છે."],
  rPlace3: ["Three placed. See the gap: {g}°.", "तीन रखे। खाली जगह देखो: {g}°।", "ત્રણ મૂક્યા. ખાલી જગ્યા જુઓ: {g}°."],
  rGap: ["Yes! The {g}° gap is exactly corner {c}.", "हाँ! {g}° की खाली जगह ठीक कोना {c} है।", "હા! {g}° ની ખાલી જગ્યા બરાબર ખૂણો {c} છે."],
  rCut: ["Two triangles hold all four corners.", "दो त्रिभुजों में चारों कोने आ गए।", "બે ત્રિકોણમાં ચારેય ખૂણા આવી ગયા."],
  rTri: ["Right! 180° + 180° = {t}°.", "सही! 180° + 180° = {t}°।", "સાચું! 180° + 180° = {t}°."],
  rBend: ["C points inward, yet the total is {t}°.", "C अंदर मुड़ा है, फिर भी योग {t}° है।", "C અંદર વળ્યો છે, છતાં સરવાળો {t}° છે."],
  rDiag2: ["Yes, AC is inside. Two triangles again.", "हाँ, AC अंदर है। फिर दो त्रिभुज।", "હા, AC અંદર છે. ફરી બે ત્રિકોણ."],
  rBendPick: ["Right! A reflex corner counts too.", "सही! प्रतिवर्ती कोण भी गिना जाता है।", "સાચું! પ્રતિવર્તી ખૂણો પણ ગણાય છે."],
  rReshape: ["Tearing starts over; triangles still hold.", "फाड़ना फिर शुरू; त्रिभुज वही रहे।", "ફાડવું ફરી શરૂ; ત્રિકોણ એ જ રહ્યા."],
  rRoute: ["Right! Triangles never used one figure.", "सही! त्रिभुजों में एक आकृति नहीं चाहिए।", "સાચું! ત્રિકોણમાં એક આકૃતિની જરૂર નથી."],
  rSet: ["Right! They total {t}°, not 360°.", "सही! योग {t}° है, 360° नहीं।", "સાચું! સરવાળો {t}° છે, 360° નહીં."],
  rKey: ["Right! 360° − {s}° = {v}°.", "सही! 360° − {s}° = {v}°।", "સાચું! 360° − {s}° = {v}°."],
  rRatio: ["Right! {p} parts = 360°. Largest: {v}°.", "सही! {p} भाग = 360°। सबसे बड़ा: {v}°।", "સાચું! {p} ભાગ = 360°. સૌથી મોટો: {v}°."],
  missPick: ["Look at the board again.", "बोर्ड को फिर देखो।", "બોર્ડને ફરી જુઓ."],
  missSet: ["Add them up. Compare with 360°.", "जोड़ो। 360° से तुलना करो।", "ઉમેરો. 360° સાથે સરખાવો."],
  ansPick: ["The right answer is shown in green.", "सही उत्तर हरे रंग में है।", "સાચો જવાબ લીલા રંગમાં છે."],
  ansTear: ["The corners are placed. Total {t}°.", "कोने रख दिए। योग {t}°।", "ખૂણા મૂકી દીધા. સરવાળો {t}°."],
  ansKey: ["The answer is {v}°.", "उत्तर {v}° है।", "જવાબ {v}° છે."],
  /* hints */
  hP1: ["Look at the four angles on the figure.", "आकृति के चारों कोण देखो।", "આકૃતિના ચારેય ખૂણા જુઓ."],
  hP2: ["Corners that meet at a point make a turn.", "एक बिंदु पर मिलते कोने चक्कर बनाते हैं।", "એક બિંદુએ મળતા ખૂણા ચક્કર બનાવે છે."],
  hP3: ["Any guess is fine. Tearing will test it.", "कोई भी अनुमान ठीक है। फाड़कर जाँचेंगे।", "કોઈ પણ અનુમાન ચાલે. ફાડીને ચકાસીશું."],
  hT1: ["Press a coloured corner and pull it.", "रंगीन कोने को दबाकर खींचो।", "રંગીન ખૂણાને દબાવીને ખેંચો."],
  hT2: ["Drop its tip on the dot O.", "इसकी नोक बिंदु O पर छोड़ो।", "તેની અણી બિંદુ O પર મૂકો."],
  hT3: ["The next corner starts where one stops.", "अगला कोना वहीं शुरू होता है जहाँ पिछला रुका।", "આગળનો ખૂણો પાછલાની બાજુમાં મૂકો."],
  hP31: ["Place only A, B and C.", "सिर्फ़ A, B और C रखो।", "ફક્ત A, B અને C મૂકો."],
  hS1: ["Read the total box on the board.", "बोर्ड का योग वाला डिब्बा पढ़ो।", "બોર્ડ પરનું સરવાળાનું ખાનું વાંચો."],
  hS2: ["The corners fill one whole turn.", "कोने मिलकर एक पूरा चक्कर भरते हैं।", "ખૂણા મળીને એક પૂરું ચક્કર ભરે છે."],
  hAdd: ["Add them: {s}.", "जोड़ो: {s}।", "ઉમેરો: {s}."],
  hG1: ["Read the gap box on the board.", "बोर्ड का खाली जगह वाला डिब्बा पढ़ो।", "બોર્ડ પરનું ખાલી જગ્યાનું ખાનું વાંચો."],
  hG2: ["Placed corners plus the gap make a turn.", "रखे कोने और खाली जगह मिलकर चक्कर हैं।", "મૂકેલા ખૂણા અને ખાલી જગ્યા મળીને ચક્કર છે."],
  hG3: ["What is 360° take away {t}°?", "360° में से {t}° घटाओ।", "360° માંથી {t}° બાદ કરો."],
  hC1: ["A diagonal joins two opposite corners.", "विकर्ण दो आमने-सामने के कोनों को जोड़ता है।", "વિકર્ણ સામસામેના બે ખૂણાને જોડે છે."],
  hC2: ["Look for the dashed line.", "बिंदीदार रेखा ढूँढो।", "ટપકાંવાળી રેખા શોધો."],
  hC3: ["Press right on the dashed line.", "बिंदीदार रेखा पर ही दबाओ।", "ટપકાંવાળી રેખા પર જ દબાવો."],
  hTr1: ["Each triangle has its own angle total.", "हर त्रिभुज का अपना कोण योग है।", "દરેક ત્રિકોણનો પોતાનો ખૂણા-સરવાળો છે."],
  hTr2: ["How many triangles are there?", "कितने त्रिभुज बने हैं?", "કેટલા ત્રિકોણ બન્યા છે?"],
  hTr3: ["Add 180° + 180°.", "180° + 180° जोड़ो।", "180° + 180° ઉમેરો."],
  hB1: ["Press the Push C in button.", "C अंदर करो बटन दबाओ।", "C અંદર કરો બટન દબાવો."],
  hB2: ["Keep pushing until C is over 180°.", "C के 180° से बड़ा होने तक धकेलो।", "C 180° થી મોટો થાય ત્યાં સુધી ધકેલો."],
  hB3: ["Watch the total as C changes.", "C बदलने पर योग देखो।", "C બદલાય ત્યારે સરવાળો જુઓ."],
  hD1: ["Both diagonals are dashed.", "दोनों विकर्ण बिंदीदार हैं।", "બંને વિકર્ણ ટપકાંવાળા છે."],
  hD2: ["One of them leaves the figure.", "उनमें से एक आकृति से बाहर जाता है।", "તેમાંનો એક આકૃતિની બહાર જાય છે."],
  hD3: ["Try the diagonal that starts at A.", "A से शुरू होने वाला विकर्ण आज़माओ।", "A થી શરૂ થતો વિકર્ણ અજમાવો."],
  hBp1: ["Read all four angles on the board.", "बोर्ड पर चारों कोण पढ़ो।", "બોર્ડ પર ચારેય ખૂણા વાંચો."],
  hBp2: ["C is more than 180°, still an angle.", "C, 180° से बड़ा है, फिर भी कोण है।", "C, 180° થી મોટો છે, છતાં ખૂણો છે."],
  hReshape1: ["Press the Reshape button.", "आकृति बदलो बटन दबाओ।", "આકૃતિ બદલો બટન દબાવો."],
  hReshape2: ["Do it twice. Compare the two routes.", "दो बार करो। दोनों तरीकों की तुलना करो।", "બે વાર કરો. બંને રસ્તા સરખાવો."],
  hReshape3: ["Torn corners go back. Triangles stay.", "फटे कोने लौटते हैं। त्रिभुज वही रहते हैं।", "ફાટેલા ખૂણા પાછા જાય છે. ત્રિકોણ એ જ રહે છે."],
  hRt1: ["Which route had to be redone?", "कौन-सा तरीका दोबारा करना पड़ा?", "કયો રસ્તો ફરી કરવો પડ્યો?"],
  hRt2: ["One route worked on every new figure.", "एक तरीका हर नई आकृति पर चला।", "એક રસ્તો દરેક નવી આકૃતિ પર ચાલ્યો."],
  hRt3: ["Think: which one used a diagonal?", "सोचो: किसमें विकर्ण था?", "વિચારો: કોનામાં વિકર્ણ હતો?"],
  hSe1: ["Add the four angles.", "चारों कोण जोड़ो।", "ચારેય ખૂણા ઉમેરો."],
  hSe2: ["One full turn is 360°. Compare.", "एक पूरा चक्कर 360° है। तुलना करो।", "એક પૂરું ચક્કર 360° છે. સરખાવો."],
  hSe3: ["The total is {s}°. The turn is 360°.", "योग {s}° है। चक्कर 360° का है।", "સરવાળો {s}° છે. ચક્કર 360° નું છે."],
  hF1: ["Add the three angles first.", "पहले तीनों कोण जोड़ो।", "પહેલા ત્રણેય ખૂણા ઉમેરો."],
  hF2: ["All four together make a full turn.", "चारों मिलकर पूरा चक्कर बनाते हैं।", "ચારેય મળીને પૂરું ચક્કર બનાવે છે."],
  hF3: ["Take {s}° away from 360°.", "360° में से {s}° घटाओ।", "360° માંથી {s}° બાદ કરો."],
  hQ1: ["Add the parts: {s}.", "भाग जोड़ो: {s}।", "ભાગ ઉમેરો: {s}."],
  hQ2: ["All the parts together make 360°.", "सारे भाग मिलकर 360° बनाते हैं।", "બધા ભાગ મળીને 360° બનાવે છે."],
  hQ3: ["One part is 360° ÷ {p} = {u}°.", "एक भाग 360° ÷ {p} = {u}° है।", "એક ભાગ 360° ÷ {p} = {u}° છે."],
  /* working card */
  wTurn: ["Four corners fit round a point: one full turn, 360°.", "चार कोने एक बिंदु पर बैठते हैं: एक पूरा चक्कर, 360°।", "ચાર ખૂણા એક બિંદુએ બેસે છે: એક પૂરું ચક્કર, 360°."],
  wGap: ["Placed corners + gap = 360°, so the gap is the missing corner.", "रखे कोने + खाली जगह = 360°, इसलिए खाली जगह ही छूटा कोना है।", "મૂકેલા ખૂણા + ખાલી જગ્યા = 360°, એટલે ખાલી જગ્યા એ જ બાકી ખૂણો છે."],
  wTri: ["A diagonal makes two triangles: 180° + 180° = 360°.", "विकर्ण से दो त्रिभुज बनते हैं: 180° + 180° = 360°।", "વિકર્ણથી બે ત્રિકોણ બને છે: 180° + 180° = 360°."],
  wBend: ["Bending a corner inward changes the angles, not the total.", "कोना अंदर मोड़ने से कोण बदलते हैं, योग नहीं।", "ખૂણો અંદર વાળવાથી ખૂણા બદલાય છે, સરવાળો નહીં."],
  wRoute: ["Tearing shows one figure. The diagonal works for all.", "फाड़ना एक आकृति दिखाता है। विकर्ण सब पर चलता है।", "ફાડવું એક આકૃતિ બતાવે છે. વિકર્ણ બધા પર ચાલે છે."],
  wSet: ["A set of four angles must total exactly 360°.", "चार कोणों का योग ठीक 360° होना चाहिए।", "ચાર ખૂણાનો સરવાળો બરાબર 360° હોવો જોઈએ."]
});

var RHO0 = 130;
var CLR = [{ f: "#F9D6CF", s: "#D9604C", d: "#A63E2E" }, { f: "#D3E3F4", s: "#4E81B6", d: "#1B3A5A" }, { f: "#D3EDD7", s: "#2E8540", d: "#1D5E2B" }, { f: "#FFE5AE", s: "#C4841D", d: "#8A5410" }];
var LET = ["A", "B", "C", "D"], GAPC = { f: "#E6E4FB", s: "#5B55E7", d: "#3B36B0" };
var KITE_X = [100, 80, 50, 30];
var PRESETS = [{ t: [44, 104, 32, 44, 107, 29], ab: null, rot: -6 }, { t: [35, 110, 35, 35, 110, 35], ab: null, rot: 0 }, { t: [30, 50, 100, 30, 50, 100], ab: 1, rot: 0 }];
var RR = [
  { id: "r1", steps: ["pickPred", "tear", "pickTot"], fig: PRESETS[0] },
  { id: "r2", steps: ["place3", "pickGap"], fig: { t: [34, 118, 28, 38, 86, 56], ab: null, rot: 5 } },
  { id: "r3", steps: ["cut", "pickTri"], fig: { t: [30, 120, 30, 35, 100, 45], ab: null, rot: -10 } },
  { id: "r4", steps: ["bend", "diag2", "pickBend"], kite: true },
  { id: "r5", steps: ["reshape", "pickRoute"], presets: true },
  { id: "r6", steps: ["pickSet", "keyFourth", "keyRatio"], set: [95, 95, 95, 90], three: [95, 85, 110], ratio: [2, 3, 4, 6] }
];
var GEO = { bw: 0, bh: 0, O: [0, 0], rho: 100, V: [], al: [], a0: [], snapR: 120, view: "" };

/* ---------------------------------------------------------------- geometry: built from two triangles on the diagonal AC ---- */
function sinD(x) { return Math.sin(x * D2R); }
function quadPts(t, ab, rot) {   /* t = [A1, B, C1, A2, D, C2]: triangle ABC has angles (A1, B, C1), triangle ACD has (A2, D, C2); y points down, A left, C right, B above, D below */
  var AC = ab ? ab * sinD(t[1]) / sinD(t[2]) : 1, AB = AC * sinD(t[2]) / sinD(t[1]), AD = AC * sinD(t[5]) / sinD(t[4]);
  return [[0, 0], polar([0, 0], AB, -t[0]), [AC, 0], polar([0, 0], AD, t[3])].map(function (p) { return rotP(p, rot || 0); });
}
function figRaw(r, w, k) {
  if (r.kite) { var x = KITE_X[k == null ? w.k : k]; return quadPts([30, x, 150 - x, 30, x, 150 - x], 1, 0); }
  var f = r.presets ? PRESETS[w.p] : r.fig; return quadPts(f.t, f.ab, f.rot);
}
function fitT(P, bx) {
  var xs = P.map(function (p) { return p[0]; }), ys = P.map(function (p) { return p[1]; });
  var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
  var s = Math.min(bx.w / (x1 - x0), bx.h / (y1 - y0));
  return { s: s, ox: bx.x + (bx.w - (x1 - x0) * s) / 2 - x0 * s, oy: bx.y + (bx.h - (y1 - y0) * s) / 2 - y0 * s };
}
function applyT(P, T) { return P.map(function (p) { return [T.ox + T.s * p[0], T.oy + T.s * p[1]]; }); }
function rhoOf(V) { var m = 1e9, i; for (i = 0; i < 4; i++) m = Math.min(m, dist(V[i], V[(i + 1) % 4])); return clampN(0.49 * m, 56, RHO0); }
function setFigure(r, w, bx) {
  var P, T, rho, k;
  if (r.kite) { T = fitT(figRaw(r, w, 0), bx); P = applyT(figRaw(r, w), T); rho = 1e9; for (k = 0; k < KITE_X.length; k++) rho = Math.min(rho, rhoOf(applyT(figRaw(r, w, k), T))); }
  else { T = fitT(figRaw(r, w), bx); P = applyT(figRaw(r, w), T); rho = rhoOf(P); }
  GEO.V = P; GEO.rho = rho; GEO.al = []; GEO.a0 = [];
  P.forEach(function (v, i) { var a0 = angOf(v, P[(i + 1) % 4]); GEO.a0[i] = a0; GEO.al[i] = nrm360(angOf(v, P[(i + 3) % 4]) - a0); });   /* the interior angle, MEASURED from the points */
}
function angAt(p, q, s) { return Math.abs(angDiff(angOf(p, q), angOf(p, s))); }
function triAngles() {   /* the two triangles cut by the diagonal AC, measured */
  var V = GEO.V; return [[angAt(V[0], V[1], V[2]), angAt(V[1], V[0], V[2]), angAt(V[2], V[0], V[1])], [angAt(V[0], V[2], V[3]), angAt(V[3], V[0], V[2]), angAt(V[2], V[0], V[3])]];
}
function sumOf(a) { return a.reduce(function (s, x) { return s + x; }, 0); }
function f0(x) { return fmt(x, 0); }
function sectD(c, rho, a0, a1) {   /* a pie slice from a0 to a1 degrees (clockwise) round c */
  var p0 = polar(c, rho, a0), p1 = polar(c, rho, a1);
  return "M" + c[0].toFixed(1) + " " + c[1].toFixed(1) + " L" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + rho.toFixed(1) + " " + rho.toFixed(1) + " 0 " + (a1 - a0 > 180 ? 1 : 0) + " 1 " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " Z";
}
function sect(g, c, rho, a0, a1, attrs) {
  if (a1 - a0 >= 359.9) return el("circle", Object.assign({ cx: c[0], cy: c[1], r: rho }, attrs), g);
  return el("path", Object.assign({ d: sectD(c, rho, a0, a1) }, attrs), g);
}
function haloTxt(g, s, x, y, fill, o) {
  var t = txt(g, s, x, y, { size: (o && o.size) || "micro", anchor: (o && o.anchor) || "middle", fill: fill, maxw: o && o.maxw });
  t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t;
}

/* ---------------------------------------------------------------- the torn corners (state lives in w) ---- */
function isGather(id) { return id === "tear" || id === "place3" || id === "reshape"; }
function totPlaced(w) { return sumOf(w.order.map(function (i) { return GEO.al[i]; })); }
function cumTo(w, j) { var s = 0, m; for (m = 0; m < j; m++) s += GEO.al[w.order[m]]; return s; }
function xfOf(i, w) {   /* where corner i is drawn: apex position and how far it has been turned */
  var d = w.wd[i], V = GEO.V[i], O = GEO.O;
  if (d.st === "home") return { x: V[0], y: V[1], rot: 0 };
  if (d.st === "float") return { x: d.x, y: d.y, rot: 0 };
  var j = w.order.indexOf(i), rt = angDiff(-90 + cumTo(w, j), GEO.a0[i]);
  if (d.st === "snap") {
    var t = (now() - d.t0) / 220; if (t >= 1) { d.st = "placed"; return { x: O[0], y: O[1], rot: rt }; }
    var e = ease(t); return { x: d.fx + (O[0] - d.fx) * e, y: d.fy + (O[1] - d.fy) * e, rot: rt * e };
  }
  return { x: O[0], y: O[1], rot: rt };
}
function cornerLabel(g, i, xf, a0, al, rho, ink, out) {
  var inside = !out && al >= 60 && rho >= 90, rl = inside ? rho * 0.62 : rho + 30, p = polar([xf.x, xf.y], rl, a0 + xf.rot + al / 2);
  haloTxt(g, f0(al) + "°", p[0], p[1] + 11, ink);
}
function drawCorner(g, i, xf, o) {   /* the coloured wedge of corner i at xf */
  o = o || {}; var c = CLR[i], rho = GEO.rho, a0 = GEO.a0[i] + xf.rot, al = GEO.al[i];
  if (o.lift) sect(g, [xf.x + 7, xf.y + 9], rho, a0, a0 + al, { fill: "#1D2330", "fill-opacity": 0.16 });
  sect(g, [xf.x, xf.y], rho, a0, a0 + al, { fill: c.f, "fill-opacity": o.op == null ? 0.9 : o.op, stroke: c.s, "stroke-width": 4.5, "stroke-linejoin": "round" });
}
function placeCorner(i) {
  var w = S.w, d = w.wd[i], tot, gap, n;
  d.st = "snap"; d.t0 = now(); d.fx = d.x; d.fy = d.y; w.order.push(i); sfx.pop(); tween(300);
  tot = totPlaced(w); gap = 360 - tot; n = w.order.length;
  if (n >= 4) say(tr("mClosed", { t: f0(tot) }), "good");
  else if (Math.abs(tot - 180) < 1e-6) say(tr("mHalf", { t: f0(tot) }), "good");
  else say(tr("mPlaced", { t: f0(tot), g: f0(gap) }), "good");
}
function wDown(i, x, y) {
  var w = S.w, d = w.wd[i], id = stepId();
  if (d.st === "placed" || d.st === "snap") return;
  if (id === "place3" && i === 3) { softMiss(tr("mLeaveD")); return; }
  if (d.st === "home") { d.st = "float"; d.x = GEO.V[i][0]; d.y = GEO.V[i][1]; sfx.fold(); say(tr("mTorn", { a: f0(GEO.al[i]) }), "info"); }
  w.drag = i; w.off = [x - d.x, y - d.y];
}
function wDrop(moved) {
  var w = S.w, i = w.drag, d; w.drag = null; if (i == null) return; d = w.wd[i];
  if (dist([d.x, d.y], GEO.O) < GEO.snapR) placeCorner(i);
  else if (moved && dist([d.x, d.y], GEO.V[i]) < 60) { d.st = "home"; sfx.tick(); say(tr("mBack"), "info"); }
  else if (moved) say(tr("mFloat"), "info");
}
function undoCorner() { var w = S.w; if (!w.order.length) return; var i = w.order.pop(); w.wd[i] = { st: "home" }; sfx.tick(); say(stageSay()); }
function resetCorners() { var w = S.w; w.wd = [{ st: "home" }, { st: "home" }, { st: "home" }, { st: "home" }]; w.order = []; w.drag = null; sfx.tick(); say(stageSay()); }
function doReshape() { var w = S.w; w.p = (w.p + 1) % PRESETS.length; w.nre++; w.wd = [{ st: "home" }, { st: "home" }, { st: "home" }, { st: "home" }]; w.order = []; w.drag = null; sfx.fold(); say(tr("mReshaped"), "info"); }
function doBend(dk) {
  var w = S.w, k = clampN(w.k + dk, 0, KITE_X.length - 1); if (k === w.k) return; w.k = k; sfx.fold();
  setFigure(roundOf(), w, GEO.fbox); say(tr("mBent", { c: f0(GEO.al[2]), t: f0(sumOf(GEO.al)) }), "info");
}

/* ---------------------------------------------------------------- board pieces ---- */
function infoCard(g, x, y, w, h, label, value, o) {
  o = o || {}; el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: o.fill || "#fff", stroke: o.stroke || C.hair, "stroke-width": 3 }, g);
  txt(g, label, x + 20, y + 34, { size: "micro", weight: REG, fill: C.inkSoft, maxw: w - 40 });
  txt(g, value, x + 20, y + h - 18, { size: "xl", fill: o.ink || C.ink, maxw: w - 40, sizes: ["xl", "prompt", "label"] });
}
function drawRing(g, w, hideTot, setMode) {   /* the meeting point O: a ring, the open gap in the second colour, then the placed corners */
  var O = GEO.O, rho = GEO.rho, tot = totPlaced(w), gap = 360 - tot;
  el("circle", { cx: O[0], cy: O[1], r: rho + 8, fill: "#fff", stroke: "#B8C4D4", "stroke-width": 3, "stroke-dasharray": "3 10", "stroke-linecap": "round" }, g);
  if (gap > 1e-6) {
    sect(g, O, rho, -90 + tot, 270, { fill: GAPC.f, "fill-opacity": 0.9, stroke: GAPC.s, "stroke-width": 4, "stroke-dasharray": "10 10", "stroke-linejoin": "round" });
    if (!hideTot && gap >= 55 && gap < 359.9 && rho >= 90) { var gp = polar(O, rho * 0.55, -90 + tot + gap / 2); haloTxt(g, f0(gap) + "°", gp[0], gp[1] + 11, GAPC.d); }
  }
  w.order.forEach(function (i) { var xf = xfOf(i, w); drawCorner(g, i, xf); });
  w.order.forEach(function (i) { var xf = xfOf(i, w); cornerLabel(g, i, xf, GEO.a0[i], GEO.al[i], rho, CLR[i].d); });
  ringO(g, O, rho);
}
function ringO(g, O, rho) {
  el("line", { x1: O[0], y1: O[1], x2: O[0], y2: O[1] - rho - 20, stroke: "#8794A6", "stroke-width": 3, "stroke-dasharray": "2 8", "stroke-linecap": "round" }, g);
  pointDot(g, O, "", { r: 10, fill: C.pill }); txt(g, "O", O[0], O[1] - rho - 34, { size: "label", anchor: "middle", fill: C.pill });
}
function drawFigureBase(g, r, w, id, split) {
  var V = GEO.V, rho = GEO.rho, i, cutStep = id === "cut" || id === "diag2", showDiag = w.cut || cutStep, op = split ? 0.5 : 0.92;
  el("path", { d: pathOf(V), fill: "#fff", stroke: "#2B2F3A", "stroke-width": 6, "stroke-linejoin": "round" }, g);
  if (w.cut) {
    el("path", { d: pathOf([V[0], V[1], V[2]]), fill: CLR[1].f, "fill-opacity": 0.55 }, g);
    el("path", { d: pathOf([V[0], V[2], V[3]]), fill: CLR[2].f, "fill-opacity": 0.55 }, g);
    el("path", { d: pathOf(V), fill: "none", stroke: "#2B2F3A", "stroke-width": 6, "stroke-linejoin": "round" }, g);
  }
  for (i = 0; i < 4; i++) {
    if (w.wd && w.wd[i].st !== "home") {   /* the notch the torn corner left behind */
      sect(g, V[i], rho, GEO.a0[i], GEO.a0[i] + GEO.al[i], { fill: "none", stroke: CLR[i].s, "stroke-width": 3.5, "stroke-dasharray": "5 9", "stroke-linecap": "round" });
    } else drawCorner(g, i, { x: V[i][0], y: V[i][1], rot: 0 }, { op: op });
  }
  if (showDiag) gline(g, V[0], V[2], w.cut ? "#2B2F3A" : "#5B6475", w.cut ? 6 : 5, w.cut ? null : "10 12");
  if (id === "diag2" && !w.cut) gline(g, V[1], V[3], "#5B6475", 5, "10 12");
  for (i = 0; i < 4; i++) {
    var v = V[i], bis = GEO.a0[i] + GEO.al[i] / 2, u = [Math.cos((bis + 180) * D2R), Math.sin((bis + 180) * D2R)], torn = w.wd && w.wd[i].st !== "home";
    pointDot(g, v, "", { r: 9, fill: CLR[i].s });
    if (Math.abs(u[0]) >= 0.5) {   /* a corner on the left or right: the letter with its measure stacked under it, outside the corner */
      var lx = v[0] + u[0] * (34 + 36 * Math.abs(u[0])), ly = v[1] + u[1] * 26 - 12;
      haloTxt(g, LET[i], lx, ly + 2, CLR[i].d, { size: "label" }); if (!torn) haloTxt(g, f0(GEO.al[i]) + "°", lx, ly + 48, CLR[i].d);
    } else haloTxt(g, LET[i] + (torn ? "" : "  " + f0(GEO.al[i]) + "°"), v[0] + u[0] * 30, v[1] + u[1] * 46 + 11, CLR[i].d, { size: "label" });
  }
}
function drawHandles(g, r, w, id) {   /* LAST in draw order, so nothing drawn later swallows a press */
  var i, V = GEO.V;
  if (isGather(id) && !S.closed) {
    for (i = 0; i < 4; i++) {
      var d = w.wd[i]; if (d.st === "placed" || d.st === "snap") continue;
      var xf = xfOf(i, w), hp = polar([xf.x, xf.y], GEO.rho * 0.5, GEO.a0[i] + GEO.al[i] / 2), h = grp(g, { "data-drag": "w" + i });
      el("circle", { cx: hp[0], cy: hp[1], r: 52, fill: "transparent" }, h);
      if (d.st === "home") el("circle", { cx: hp[0], cy: hp[1], r: 15, fill: "#fff", "fill-opacity": 0.85, stroke: CLR[i].s, "stroke-width": 3 }, h);
    }
  }
  if ((id === "cut" || id === "diag2") && !w.cut && !S.closed) {
    var hh = grp(g, { "data-drag": "dAC" }); el("line", { x1: V[0][0], y1: V[0][1], x2: V[2][0], y2: V[2][1], stroke: "transparent", "stroke-width": 104, "stroke-linecap": "round" }, hh);
    if (id === "diag2") { var h2 = grp(g, { "data-drag": "dBD" }); el("line", { x1: V[1][0], y1: V[1][1], x2: V[3][0], y2: V[3][1], stroke: "transparent", "stroke-width": 104, "stroke-linecap": "round" }, h2); }
  }
}
function triCard(g, x, y, w, name, angs) {
  el("rect", { x: x, y: y, width: w, height: 150, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, tr("triW") + " " + name, x + 20, y + 36, { size: "micro", weight: REG, fill: C.inkSoft, maxw: w - 40 });
  txt(g, angs.map(f0).join(" + "), x + 20, y + 84, { size: "label", maxw: w - 40 });
  txt(g, "= " + f0(sumOf(angs)) + "°", x + 20, y + 130, { size: "prompt", fill: C.accentDark });
}
function angleChips(g, px, py, pw, showTot) {
  var cw = (pw - 10) / 2, i;
  for (i = 0; i < 4; i++) chip(g, px + (i % 2) * (cw + 10) + cw / 2, py + 30 + Math.floor(i / 2) * 66, LET[i] + "  " + f0(GEO.al[i]) + "°", { size: "micro", minw: cw, h: 56, fill: CLR[i].f, stroke: CLR[i].s, ink: CLR[i].d });
  if (showTot) chip(g, px + pw / 2, py + 30 + 2 * 66 + 6, tr("totW") + "  " + f0(sumOf(GEO.al)) + "°", { size: "label", minw: pw, h: 60, fill: C.goodPale, stroke: C.good, ink: C.goodDark });
}
function splitPanel(g, r, w, id, px, pw) {
  if (w.cut) {
    var T = triAngles(); triCard(g, px, 44, pw, "ABC", T[0]); triCard(g, px, 44 + 160, pw, "ACD", T[1]);
    var line = "180° + 180° = " + f0(sumOf(T[0]) + sumOf(T[1])) + "°";
    chip(g, px + pw / 2, 44 + 160 + 150 + 42, line, { size: "label", minw: pw, h: 60, fill: C.goodPale, stroke: C.good, ink: C.goodDark });
  } else angleChips(g, px, 44, pw, r.kite);
  if (id === "bend" && !S.closed) {
    var by = 44 + 2 * 66 + 6 + 60 + 24, bw2 = (pw - 10) / 2;
    bbtn(g, "push", "push in", px, by, bw2, TOUCH, tr("pushIn"), function () { doBend(1); }, { kind: "primary", size: "prompt", disabled: w.k >= KITE_X.length - 1 });
    bbtn(g, "pull", "pull out", px + bw2 + 10, by, bw2, TOUCH, tr("pullOut"), function () { doBend(-1); }, { kind: "ghost", size: "prompt", disabled: w.k <= 0 });
  }
}
function gatherPanel(g, r, w, id, px, pw, hideTot) {
  var tot = totPlaced(w), gap = 360 - tot, cut = id === "reshape" || id === "pickRoute", btnY = 44 + 2 * 124 + 26;
  if (cut) {
    infoCard(g, px, 44, pw, 124, tr("tearW"), tr("nOf4", { n: w.order.length }), { fill: w.order.length >= 4 ? C.goodPale : C.warmPale, stroke: w.order.length >= 4 ? C.good : C.warm });
    infoCard(g, px, 178, pw, 124, tr("triS"), "180 + 180", { fill: C.goodPale, stroke: C.good, ink: C.goodDark });
    if (id === "reshape" && !S.closed) bbtn(g, "reshape", "reshape", px, btnY, pw, TOUCH, tr("reshapeW"), doReshape, { kind: "primary", size: "prompt" });
    return;
  }
  infoCard(g, px, 44, pw, 124, tr("totW"), hideTot ? "?" : f0(tot) + "°", { fill: hideTot ? "#fff" : C.accentPale, stroke: hideTot ? C.hair : C.accentLight });
  infoCard(g, px, 178, pw, 124, tr("gapW"), hideTot ? "?" : f0(gap) + "°", { fill: hideTot ? "#fff" : GAPC.f, stroke: hideTot ? C.hair : GAPC.s, ink: GAPC.d });
  if (isGather(id) && !S.closed) {
    var bw2 = (pw - 10) / 2;
    bbtn(g, "undo", "undo", px, btnY, bw2, TOUCH, tr("undo"), undoCorner, { kind: "ghost", size: "prompt", disabled: !w.order.length });
    bbtn(g, "reset", "reset", px + bw2 + 10, btnY, bw2, TOUCH, tr("reset"), resetCorners, { kind: "ghost", size: "prompt", disabled: !w.order.length && w.wd.every(function (d) { return d.st === "home"; }) });
  }
}
function narrowChips(g, w, id, hideTot, cx, bot) {   /* on a pick step the answer buttons take the right side: the two readouts sit as chips under the ring */
  var tot = totPlaced(w), cut = id === "pickRoute", a, b, ca, cb;
  if (cut) { a = tr("tearW") + "  " + tr("nOf4", { n: w.order.length }); b = tr("triS") + "  180 + 180"; ca = w.order.length >= 4 ? [C.goodPale, C.good, C.goodDark] : [C.warmPale, C.warm, C.warmDark]; cb = [C.goodPale, C.good, C.goodDark]; }
  else { a = tr("totW") + "  " + (hideTot ? "?" : f0(tot) + "°"); b = tr("gapW") + "  " + (hideTot ? "?" : f0(360 - tot) + "°"); ca = hideTot ? ["#fff", C.hair, C.ink] : [C.accentPale, C.accentLight, C.accentDark]; cb = hideTot ? ["#fff", C.hair, C.ink] : [GAPC.f, GAPC.s, GAPC.d]; }
  chip(g, cx, bot - 112, a, { size: "label", minw: 300, h: 56, fill: ca[0], stroke: ca[1], ink: ca[2] });
  chip(g, cx, bot - 46, b, { size: "label", minw: 300, h: 56, fill: cb[0], stroke: cb[1], ink: cb[2] });
}
function keyBoard(g, w, bw, bh, tx) {   /* the on-board number keypad: every key 104 units */
  var kw = TOUCH, gp = 8, x = bw - 40 - (6 * kw + 5 * gp), y = 52, off = S.closed, ry = y + 84 + 12, rows = [[1, 2, 3, 4, 5, 6], [7, 8, 9, 0]], ri, ci;
  el("rect", { x: x, y: y, width: 6 * kw + 5 * gp, height: 84, rx: 24, fill: "#fff", stroke: C.accent, "stroke-width": 4 }, g);
  txt(g, tr("angW"), x + 22, y + 52, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 230 });
  if (w.ent) txt(g, w.ent + "°", x + 6 * kw + 5 * gp - 22, y + 84 / 2 + T.xl * 0.35, { size: "xl", anchor: "end", fill: C.ink });
  else el("line", { x1: x + 6 * kw + 5 * gp - 110, x2: x + 6 * kw + 5 * gp - 22, y1: y + 62, y2: y + 62, stroke: C.hair, "stroke-width": 6, "stroke-linecap": "round" }, g);
  rows.forEach(function (row, rj) { row.forEach(function (d, cj) {
    bbtn(g, "k" + d, String(d), x + cj * (kw + gp), ry + rj * (kw + gp), kw, kw, String(d), function () { if (w.ent.length < 3 && !(w.ent === "" && d === 0)) { w.ent += d; sfx.tick(); } }, { kind: "ghost", size: "xl", disabled: off });
  }); });
  var dx = x + 4 * (kw + gp), dy = ry + (kw + gp), dw = 2 * kw + gp, dl = bbtn(g, "kdel", "delete", dx, dy, dw, kw, null, function () { w.ent = w.ent.slice(0, -1); sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: off || !w.ent });
  var cx = dx + dw / 2, cy = dy + kw / 2;
  el("path", { d: "M" + (cx + 26) + " " + (cy - 18) + " h-34 l-24 18 l24 18 h34 z", fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linejoin": "round" }, dl);
  el("path", { d: "M" + (cx - 2) + " " + (cy - 8) + " l16 16 M" + (cx + 14) + " " + (cy - 8) + " l-16 16", stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round" }, dl);
}
function ringOf(g, O, rho, angs, colIdx, gapQ) {   /* a static ring: corners placed one after another from the top, any overshoot in coral */
  var a = -90, i, over = 0;
  el("circle", { cx: O[0], cy: O[1], r: rho + 8, fill: "#fff", stroke: "#B8C4D4", "stroke-width": 3, "stroke-dasharray": "3 10", "stroke-linecap": "round" }, g);
  angs.forEach(function (al, k) {
    var c = CLR[colIdx[k]], end = a + al; if (end > 270) { over = end - 270; end = 270; }
    sect(g, O, rho, a, end, { fill: c.f, stroke: c.s, "stroke-width": 4.5, "stroke-linejoin": "round" });
    var p = polar(O, rho * 0.62, a + al / 2); haloTxt(g, f0(al) + "°", p[0], p[1] + 11, c.d); a += al;
  });
  if (a < 270 - 1e-6) { sect(g, O, rho, a, 270, { fill: GAPC.f, stroke: GAPC.s, "stroke-width": 4, "stroke-dasharray": "10 10", "stroke-linejoin": "round" }); if (gapQ) { var gp = polar(O, rho * 0.55, a + (270 - a) / 2); haloTxt(g, "?", gp[0], gp[1] + 11, GAPC.d, { size: "prompt" }); } }
  if (over > 1e-6) { sect(g, O, rho, -90, -90 + over, { fill: "#D9604C", "fill-opacity": 0.55, stroke: "#A63E2E", "stroke-width": 4, "stroke-dasharray": "6 6" }); chip(g, polar(O, rho + 52, -90 + over / 2)[0] + 78, polar(O, rho + 52, -90 + over / 2)[1], "+" + f0(over) + "°", { size: "micro", fill: "#FBE4DF", stroke: "#D9604C", ink: "#A63E2E" }); }
  ringO(g, O, rho);
}

/* ---------------------------------------------------------------- answers ---- */
function setGap(r) { return sumOf(r.set) - 360; }
function ansNum(r, id) {
  if (id === "keyFourth") return 360 - sumOf(r.three);
  return Math.round(360 * Math.max.apply(null, r.ratio) / sumOf(r.ratio));
}
function viewKind(r, id) { return r.id === "r6" ? (id === "pickSet" ? "set" : "key") : (r.id === "r3" || r.id === "r4") ? "split" : "gather"; }
function rot3(arr, n) { var k = n % arr.length; return arr.slice(k).concat(arr.slice(0, k)); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var w = { wd: [{ st: "home" }, { st: "home" }, { st: "home" }, { st: "home" }], order: [], drag: null, off: [0, 0], cut: false, k: 0, p: 0, nre: 0, ent: "" };
    if (r.id === "r5") { w.wd = [{ st: "placed" }, { st: "placed" }, { st: "placed" }, { st: "placed" }]; w.order = [0, 1, 2, 3]; w.cut = true; }
    return w;
  },
  onStep: function (r, id, w) { w.wd.forEach(function (d, i) { if (d.st === "float") w.wd[i] = { st: "home" }; }); w.drag = null; w.ent = ""; },
  task: function (r, id, w) {
    switch (id) {
      case "pickPred": return tr("tPred");
      case "tear": return tr("tTear");
      case "pickTot": return tr("tTot");
      case "place3": return tr("tPlace3");
      case "pickGap": return tr("tGap");
      case "cut": return tr("tCut");
      case "pickTri": return tr("tTri");
      case "bend": return tr("tBend");
      case "diag2": return tr("tDiag2");
      case "pickBend": return tr("tBendPick", { c: f0(GEO.al[2] || 0) });
      case "reshape": return tr("tReshape");
      case "pickRoute": return tr("tRoute");
      case "pickSet": return tr("tSet", { a: r.set[0], b: r.set[1], c: r.set[2], d: r.set[3] });
      case "keyFourth": return tr("tFourth", { a: r.three[0], b: r.three[1], c: r.three[2] });
      default: return tr("tRatio", { a: r.ratio[0], b: r.ratio[1], c: r.ratio[2], d: r.ratio[3] });
    }
  },
  say: function (r, id) {
    if (id === "pickPred") return tr("sayPred");
    if (id === "tear") return tr("sayTear");
    if (id === "place3") return tr("sayPlace3");
    if (id === "cut") return tr("sayCut");
    if (id === "bend") return tr("sayBend");
    if (id === "diag2") return tr("sayDiag2");
    if (id === "reshape") return tr("sayReshape");
    if (id.indexOf("key") === 0) return tr("sayKey");
    return tr("sayPick");
  },
  ready: function (r, id, w) {
    if (id === "tear") return w.order.length >= 4;
    if (id === "place3") return w.order.length === 3 && w.wd[3].st === "home";
    if (id === "cut" || id === "diag2") return w.cut;
    if (id === "bend") return w.k >= 2;
    if (id === "reshape") return w.nre >= 2;
    if (id.indexOf("key") === 0) return w.ent.length > 0;
    return true;
  },
  judge: function (r, id, w) {
    if (id.indexOf("key") === 0) { var v = parseInt(w.ent, 10); return v === ansNum(r, id) ? null : { v: v }; }
    return null;
  },
  reveal: function (r, id, w) {
    if (id.indexOf("key") === 0) w.ent = String(ansNum(r, id));
    if (id === "tear") { w.order = [0, 1, 2, 3]; w.wd = [{ st: "placed" }, { st: "placed" }, { st: "placed" }, { st: "placed" }]; }
  },
  pick: function (r, id) {
    var o, ans, i;
    if (id === "pickPred") { var ps = sumOf(GEO.al); o = [tr("oFill"), tr("oGapO"), tr("oOver")]; return { opts: o, ans: Math.abs(ps - 360) < 1e-6 ? o[0] : ps < 360 ? o[1] : o[2] }; }
    if (id === "pickTot") { var t = sumOf(GEO.al.length ? GEO.al : [360]); o = rot3([f0(t) + "°", f0(t / 2) + "°", f0(t * 1.5) + "°"], 1); return { opts: o, ans: f0(t) + "°" }; }
    if (id === "pickGap") { var gp0 = 360 - totPlaced(S.w), hit = 3; for (i = 0; i < 4; i++) if (Math.abs(GEO.al[i] - gp0) < 1e-6) hit = i; return { opts: LET.slice(), ans: LET[hit] }; }
    if (id === "pickTri") { var tt = sumOf(GEO.al); o = rot3([f0(tt) + "°", "180°", f0(tt * 1.5) + "°"], 0); return { opts: o, ans: f0(tt) + "°" }; }
    if (id === "pickBend") {
      var A = GEO.al, tot = sumOf(A), wrong1 = A[0] + A[1] + (360 - A[2]) + A[3]; o = rot3([f0(wrong1) + "°", f0(tot) + "°", "180°"], 2);
      return { opts: o, ans: f0(tot) + "°" };
    }
    if (id === "pickRoute") { o = rot3([tr("oTear"), tr("oTri"), tr("oBoth")], 1); return { opts: o, ans: tr("oTri") }; }
    /* pickSet */
    var d = setGap(r), x = Math.abs(d) || 15; o = [tr("oYes"), tr("oMany", { x: x }), tr("oFew", { x: x })];
    ans = d === 0 ? o[0] : d > 0 ? o[1] : o[2]; return { opts: o, ans: ans };
  },
  truth: function (r) {
    if (r.id === "r1" || r.id === "r3" || r.id === "r4") return "360";
    if (r.id === "r2") return f0(GEO.al[3] || 0);
    if (r.id === "r5") return tr("oTri");
    return String(ansNum(r, "keyRatio"));
  },
  msg: function (r, id, kind, j) {
    var w = S.w;
    if (id === "pickPred") return kind === "right" ? tr("rPred") : kind === "ans" ? tr("ansPick") : tr("missPred");
    if (id === "tear") return kind === "ans" ? tr("ansTear", { t: 360 }) : tr("rTear");
    if (id === "pickTot") return kind === "right" ? tr("rTot", { t: f0(sumOf(GEO.al)) }) : kind === "ans" ? tr("ansPick") : tr("missPick");
    if (id === "place3") return tr("rPlace3", { g: f0(360 - totPlaced(w)) });
    if (id === "pickGap") return kind === "right" ? tr("rGap", { g: f0(360 - totPlaced(w)), c: "D" }) : kind === "ans" ? tr("ansPick") : tr("missPick");
    if (id === "cut") return tr("rCut");
    if (id === "pickTri") return kind === "right" ? tr("rTri", { t: f0(sumOf(GEO.al)) }) : kind === "ans" ? tr("ansPick") : tr("missPick");
    if (id === "bend") return tr("rBend", { t: f0(sumOf(GEO.al)) });
    if (id === "diag2") return tr("rDiag2");
    if (id === "pickBend") return kind === "right" ? tr("rBendPick") : kind === "ans" ? tr("ansPick") : tr("missPick");
    if (id === "reshape") return tr("rReshape");
    if (id === "pickRoute") return kind === "right" ? tr("rRoute") : kind === "ans" ? tr("ansPick") : tr("missPick");
    if (id === "pickSet") return kind === "right" ? tr("rSet", { t: f0(sumOf(r.set)) }) : kind === "ans" ? tr("ansPick") : tr("missSet");
    var a = ansNum(r, id);
    if (kind === "right") return id === "keyFourth" ? tr("rKey", { s: sumOf(r.three), v: a }) : tr("rRatio", { p: sumOf(r.ratio), v: a });
    if (kind === "ans") return tr("ansKey", { v: a });
    return id === "keyFourth" ? tr("mNot", { v: j ? j.v : 0, s: sumOf(r.three) }) : tr("mRatioMiss", { p: sumOf(r.ratio) });
  },
  hints: function (r, id, w) {
    var t = totPlaced(w);
    switch (id) {
      case "pickPred": return [tr("hP1"), tr("hP2"), tr("hP3")];
      case "tear": return [tr("hT1"), tr("hT2"), tr("hT3")];
      case "pickTot": return [tr("hS1"), tr("hS2"), tr("hAdd", { s: GEO.al.map(f0).join(" + ") })];
      case "place3": return [tr("hT1"), tr("hP31"), tr("hT2")];
      case "pickGap": return [tr("hG1"), tr("hG2"), tr("hG3", { t: f0(t) })];
      case "cut": return [tr("hC1"), tr("hC2"), tr("hC3")];
      case "pickTri": return [tr("hTr1"), tr("hTr2"), tr("hTr3")];
      case "bend": return [tr("hB1"), tr("hB2"), tr("hB3")];
      case "diag2": return [tr("hD1"), tr("hD2"), tr("hD3")];
      case "pickBend": return [tr("hBp1"), tr("hBp2"), tr("hAdd", { s: GEO.al.map(f0).join(" + ") })];
      case "reshape": return [tr("hReshape1"), tr("hReshape2"), tr("hReshape3")];
      case "pickRoute": return [tr("hRt1"), tr("hRt2"), tr("hRt3")];
      case "pickSet": return [tr("hSe1"), tr("hSe2"), tr("hSe3", { s: sumOf(r.set) })];
      case "keyFourth": return [tr("hF1"), tr("hF2"), tr("hF3", { s: sumOf(r.three) })];
      default: return [tr("hQ1", { s: r.ratio.join(" + ") }), tr("hQ2"), tr("hQ3", { p: sumOf(r.ratio), u: 360 / sumOf(r.ratio) })];
    }
  },
  working: function (r) {
    var id = r.id, L2 = [];
    if (id === "r1") L2 = [GEO.al.map(f0).join("° + ") + "° = " + f0(sumOf(GEO.al)) + "°", tr("wTurn")];
    else if (id === "r2") L2 = [tr("wGap"), f0(360 - (sumOf(GEO.al) - GEO.al[3])) + "° = " + f0(GEO.al[3]) + "°"];
    else if (id === "r3") L2 = [tr("wTri")];
    else if (id === "r4") L2 = [tr("wBend"), tr("wTri")];
    else if (id === "r5") L2 = [tr("wRoute")];
    else L2 = [tr("wSet"), "360° − " + sumOf(r.three) + "° = " + (360 - sumOf(r.three)) + "°", sumOf(r.ratio) + " → 360° ÷ " + sumOf(r.ratio) + " = " + 360 / sumOf(r.ratio) + "° → " + ansNum(r, "keyRatio") + "°"];
    return L2;
  },
  snap: function (r, w, id) {
    return { cornersPlaced: w.order.length, diagonalCut: !!w.cut, bendStep: w.k, shapeIndex: w.p, reshapes: w.nre, typed: w.ent, anglesDeg: (id.indexOf("key") === 0 || r.id === "r6") ? [] : GEO.al.map(function (a) { return Math.round(a); }) };
  },
  solve: function (r, id, w) {
    var i;
    if (id === "tear") { for (i = 0; i < 4; i++) if (w.order.indexOf(i) < 0) { w.order.push(i); w.wd[i] = { st: "placed" }; } }
    else if (id === "place3") { for (i = 0; i < 3; i++) if (w.order.indexOf(i) < 0) { w.order.push(i); w.wd[i] = { st: "placed" }; } }
    else if (id === "cut" || id === "diag2") w.cut = true;
    else if (id === "bend") { w.k = 3; setFigure(r, w, GEO.fbox); }
    else if (id === "reshape") w.nre = 2;
    else if (id.indexOf("key") === 0) w.ent = String(ansNum(r, id));
  },
  wrong: function (r, id, w) { if (id.indexOf("key") === 0) w.ent = "7"; },
  introArt: function (g, x, y, w, h) {
    var O = [x + w / 2, y + h / 2 + 10], k;
    [[-90, -10, 0], [-10, 80, 1], [80, 170, 2], [170, 270, 3]].forEach(function (a, i) { sect(g, O, 100, a[0], a[1], { fill: CLR[i].f, stroke: CLR[i].s, "stroke-width": 5 }); });
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), i;
    if (isGather(id)) {
      if (kind === "down" && /^w\d$/.test(name)) wDown(+name.charAt(1), x, y);
      else if (kind === "move" && w.drag != null) { var d = w.wd[w.drag]; d.x = clampN(x - w.off[0], 30, GEO.bw - 30); d.y = clampN(y - w.off[1], 40, GEO.bh - 30); }
      else if ((kind === "up" || kind === "cancel") && w.drag != null) wDrop(moved);
    } else if ((id === "cut" || id === "diag2") && kind === "up" && !moved && !w.cut) {
      if (name === "dAC") { w.cut = true; sfx.fold(); say(tr("mCut"), "good"); }
      else if (name === "dBD") softMiss(tr("mOut"));
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), id = stepId(), w = S.w, kind = viewKind(r, id), top = 44, bot = bh - 28, gx0 = 44, gw, O, rho, px, pw, hideTot = id === "pickPred";
    GEO.bw = bw; GEO.bh = bh; GEO.view = kind;
    if (kind === "gather" || kind === "split") {
      gw = Math.round(bw * (kind === "split" ? 0.60 : (bw > 1200 ? 0.44 : 0.46)));
      paperSheet(g, gx0, top, gw, bot - top);
      GEO.fbox = { x: gx0 + 104, y: top + 72, w: gw - 208, h: bot - top - 144 };
      setFigure(r, w, GEO.fbox); rho = GEO.rho;
      drawFigureBase(g, r, w, id, kind === "split");
      if (kind === "gather") {
        var narrow = bw < 1200, near = rho >= 76 ? 36 : 100;
        O = narrow ? [gx0 + gw + (bw - 40 - gx0 - gw) / 2, top + (bot - 150 - top) / 2 + 24] : [gx0 + gw + 40 + rho, (top + bot) / 2]; GEO.O = O; GEO.snapR = rho + 40;
        drawRing(g, w, hideTot);
        if (narrow) narrowChips(g, w, id, hideTot, O[0], bot);
        else { px = O[0] + rho + near; pw = bw - 40 - px; gatherPanel(g, r, w, id, px, pw, hideTot); }
        for (var i = 0; i < 4; i++) { var d = w.wd[i]; if (d.st === "float") { var xf = xfOf(i, w); drawCorner(g, i, xf, { lift: true }); cornerLabel(g, i, xf, GEO.a0[i], GEO.al[i], rho, CLR[i].d, true); } }
      } else { px = gx0 + gw + 26; pw = bw - 40 - px; splitPanel(g, r, w, id, px, pw); }
      drawHandles(g, r, w, id);
    } else if (kind === "set") {
      gw = Math.round(bw * 0.40); paperSheet(g, gx0, top, gw, bot - top);
      var s = r.set; rho = Math.min(RHO0, (bot - top) / 2 - 50); O = [gx0 + gw + 50 + rho, (top + bot) / 2];
      s.forEach(function (a, i) { haloTxt(g, (i ? "+ " : "") + a + "°", gx0 + gw / 2, top + 110 + i * 58, CLR[i].d, { size: "prompt" }); });
      el("line", { x1: gx0 + 60, x2: gx0 + gw - 60, y1: top + 110 + 4 * 58 - 36, y2: top + 110 + 4 * 58 - 36, stroke: "#2B2F3A", "stroke-width": 4, "stroke-linecap": "round" }, g);
      txt(g, "= " + sumOf(s) + "°", gx0 + gw / 2, top + 110 + 4 * 58 + 18, { size: "xl", anchor: "middle", fill: C.ink });
      ringOf(g, O, rho, s, [0, 1, 2, 3], false);
    } else {   /* key: a picture on the left, the keypad on the right */
      var left = 44, lw = bw - 40 - (6 * TOUCH + 5 * 8) - 40 - left;
      if (id === "keyFourth") {
        rho = Math.min(RHO0, (bot - top) / 2 - 50); O = [left + lw / 2, (top + bot) / 2 + 6]; ringOf(g, O, rho, r.three, [0, 1, 2], true);
      } else {
        var bwid = Math.min(lw - 20, 15 * 44), u = bwid / 15, x0 = left + (lw - bwid) / 2, y0 = (top + bot) / 2 - 30, n = 0;
        r.ratio.forEach(function (p, k) {
          el("rect", { x: x0 + n * u, y: y0, width: p * u - 4, height: 84, rx: 12, fill: CLR[k].f, stroke: CLR[k].s, "stroke-width": 4 }, g);
          txt(g, String(p), x0 + n * u + (p * u - 4) / 2, y0 + 84 / 2 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: CLR[k].d });
          txt(g, LET[k], x0 + n * u + (p * u - 4) / 2, y0 - 16, { size: "label", anchor: "middle", fill: CLR[k].d }); n += p;
        });
        txt(g, tr("partsNote"), x0 + bwid / 2, y0 + 84 + 56, { size: "label", anchor: "middle", fill: C.inkSoft, weight: REG, maxw: lw - 20 });
      }
      keyBoard(g, w, bw, bh);
    }
  },
  geo: function () { return { O: GEO.O, V: GEO.V, rho: GEO.rho, al: GEO.al, a0: GEO.a0, view: GEO.view, bw: GEO.bw, bh: GEO.bh, snapR: GEO.snapR }; },
  pillKeys: { sayPred: 0, sayTear: 0, sayPlace3: 0, sayPick: 0, sayCut: 0, sayBend: 0, sayDiag2: 0, sayReshape: 0, sayKey: 0,
    mTorn: { a: 107 }, mBack: 0, mFloat: 0, mPlaced: { t: 192, g: 168 }, mHalf: { t: 180 }, mClosed: { t: 360 }, mLeaveD: 0, mCut: 0, mOut: 0, mBent: { c: 240, t: 360 }, mReshaped: 0, mNot: { v: 290, s: 290 }, mRatioMiss: { p: 15 },
    rPred: 0, missPred: 0, rTear: 0, rTot: { t: 360 }, rPlace3: { g: 107 }, rGap: { g: 107, c: "D" }, rCut: 0, rTri: { t: 360 }, rBend: { t: 360 }, rDiag2: 0, rBendPick: 0, rReshape: 0, rRoute: 0, rSet: { t: 375 }, rKey: { s: 290, v: 70 }, rRatio: { p: 15, v: 144 },
    missPick: 0, missSet: 0, ansPick: 0, ansTear: { t: 360 }, ansKey: { v: 144 },
    hP1: 0, hP2: 0, hP3: 0, hT1: 0, hT2: 0, hT3: 0, hP31: 0, hS1: 0, hS2: 0, hAdd: { s: "88 + 104 + 61 + 107" }, hG1: 0, hG2: 0, hG3: { t: 253 }, hC1: 0, hC2: 0, hC3: 0, hTr1: 0, hTr2: 0, hTr3: 0,
    hB1: 0, hB2: 0, hB3: 0, hD1: 0, hD2: 0, hD3: 0, hBp1: 0, hBp2: 0, hReshape1: 0, hReshape2: 0, hReshape3: 0, hRt1: 0, hRt2: 0, hRt3: 0, hSe1: 0, hSe2: 0, hSe3: { s: 375 }, hF1: 0, hF2: 0, hF3: { s: 290 }, hQ1: { s: "2 + 3 + 4 + 6" }, hQ2: 0, hQ3: { p: 15, u: 24 } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "angle_sum_folder" });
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
